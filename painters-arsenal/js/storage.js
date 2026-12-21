import {records} from './catalogue.js?v=1';
import {parseBackup} from './collection.js?v=1';

const STORAGE='painters-arsenal.collection.v1';

// The collection and browser adapters are injected; this service never accesses the DOM.
function createCollectionStorage({
 collection,getStorage,getLocks=()=>undefined,confirmAction=()=>false,
 now=Date.now,onStatus=()=>{},onChange=()=>{},onNotice=()=>{}
}){
 let lastRaw=null,hasReadStorage=false,unsaved=false,storageIssue='',recoveryRaw=null;
 let lastObservedRaw;
 const readRaw=()=>getStorage().getItem(STORAGE);
 const writeRaw=(key,raw)=>getStorage().setItem(key,raw);
 function preserveOriginal(raw){
  const base=STORAGE+'.recovery.'+now();
  // Retain every original, even if a recovery key already exists for this timestamp.
  let key=base,suffix=0;
  while(getStorage().getItem(key)!==null){
   if(++suffix>1000)throw Error('Recovery key collision limit');
   key=base+'.'+suffix;
  }
  writeRaw(key,raw);
 }

 function storageStatus(issue,saved=false){
  storageIssue=issue;
  const message=issue==='unreadable'?'Unreadable saved collection — use recovery notice above':issue==='conflict'?'Collection changed in another tab — Backup your unsaved edits before reloading or restoring':issue==='unavailable'||unsaved?'Not saved — use Backup':saved?'Saved on this device':'Stored on this device';
  const warningVisible=issue!=='unreadable'&&(issue==='conflict'||issue==='unavailable'||unsaved);
  onStatus({message,warningVisible,recoveryVisible:recoveryRaw!==null});
 }
 function refreshStored(){
  let raw;
  lastObservedRaw=undefined;
  try{raw=readRaw();lastObservedRaw=raw;}
  catch(e){storageStatus(recoveryRaw!==null?'unreadable':'unavailable');return storageIssue;}
  let parsed;
  try{parsed=raw===null?Object.create(null):parseBackup(JSON.parse(raw));}
  catch(e){recoveryRaw=raw;storageStatus('unreadable');return storageIssue;}
  recoveryRaw=null;
  if(unsaved&&raw!==(hasReadStorage?lastRaw:null)){storageStatus('conflict');return storageIssue;}
  if(!unsaved&&(!hasReadStorage||raw!==lastRaw))collection.replaceCounts(parsed);
  lastRaw=raw;hasReadStorage=true;storageStatus('');return '';
 }
 function save(){
  try{
   const raw=readRaw();
   if(raw!==(hasReadStorage?lastRaw:null)){unsaved=true;storageStatus('conflict');return false;}
   const next=JSON.stringify(collection.snapshot());writeRaw(STORAGE,next);
   lastRaw=next;hasReadStorage=true;unsaved=false;recoveryRaw=null;storageStatus('',true);
   return true;
  }catch(e){unsaved=true;storageStatus('unavailable');return false;}
 }
 function withCollectionLock(work){
  const failed=()=>onNotice('Collection update failed. Please try again or use Backup.',true);
  let locks;
  try{locks=getLocks();}
  catch(e){failed();return;}
  if(locks&&typeof locks.request==='function'){
   try{return locks.request(STORAGE,()=>work()).catch(failed);}
   catch(e){failed();return;}
  }
  return work();
 }
 function editCount(id,action,checked){
  if(!records.has(id))return;
  return withCollectionLock(()=>{
   const issue=refreshStored();
   if(issue==='unreadable'||issue==='conflict'){
    onChange();
    onNotice(issue==='unreadable'?'Saved collection could not be read. Use the recovery options or Restore.':'Collection changed elsewhere. Back up your unsaved edits before reloading or restoring.',true);
    return;
   }
   const n=collection.count(id);
   if(action==='check'&&!checked&&n>1&&!confirmAction('Remove all '+n+' copies of this card?')){onChange();return;}
   collection.edit(id,action,checked);
   const ok=save();onChange();if(!ok)onNotice('Collection changes are in memory only. Use Backup to download a copy.',true);
  });
 }
 function restoreCollection(next,startFresh=false){
  // A restore must never apply a raw value that was not classified during refresh.
  // Validate the incoming snapshot before any storage or recovery write.
  const validated=parseBackup({type:'painters-arsenal-collection',version:1,counts:next});
  return withCollectionLock(()=>{
   const issue=refreshStored();
   const observed=lastObservedRaw;
   let raw;
   try{raw=readRaw();}
   catch(e){if(recoveryRaw!==null){onNotice('Cannot safely replace unreadable data while storage is unavailable.',true);return;}raw=undefined;}
   if(startFresh&&issue!=='unreadable'){onChange();return;}
   if(raw!==undefined&&raw!==observed){
    refreshStored();onChange();onNotice('Saved data changed during recovery. Please try again.',true);return;
   }
   const prompt=startFresh?'Start a new empty collection? The unreadable original will be preserved for recovery.':issue==='unreadable'?'Replace the unreadable saved collection with this backup? The original will be preserved for recovery.': 'Replace your current collection with this backup?';
   if((startFresh||collection.hasCopies()||issue==='conflict'||issue==='unreadable')&&!confirmAction(prompt)){onChange();return;}
   if(raw!==undefined){
    try{
     if(readRaw()!==raw){refreshStored();onChange();onNotice('Saved data changed during recovery. Please try again.',true);return;}
     if(issue==='unreadable'&&raw!==null){preserveOriginal(raw);}
    }catch(e){onNotice('Could not preserve the original saved data. Nothing was replaced.',true);return;}
    lastRaw=raw;hasReadStorage=true;
   }
   collection.replaceCounts(validated);unsaved=true;const ok=save();onChange();
   onNotice(ok?(startFresh?'New collection started. Original data preserved.':'Collection restored.'):'Collection restored in memory only. Use Backup to download a copy.',!ok);
  });
 }
 return Object.freeze({
  refreshStored,editCount,restoreCollection,
  get issue(){return storageIssue;},
  get unsaved(){return unsaved;},
  get recoveryRaw(){return recoveryRaw;}
 });
}

export {STORAGE,createCollectionStorage};
