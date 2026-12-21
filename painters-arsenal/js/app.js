'use strict';
import {cards,records,groups,indexById,label,resolveLegacyCardId,filterCatalogue} from './catalogue.js?v=1';
import {MAX,validObject,cleanCollectorName} from './domain-utils.js?v=1';
import {tradeData,formatTradeMessage,matchTrade,parseTrade,parseTradeInput} from './trade.js?v=1';
import {initAnalytics} from '../analytics.js?v=3';

const STORAGE='painters-arsenal.collection.v1';
const COLLECTOR_STORAGE='painters-arsenal.collector-name.v1';
let collectorName='';
function exportFilename(kind,name,iso,unique){const safe=cleanCollectorName(name).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40).replace(/-+$/g,'');const stamp=iso.slice(0,19).replace('T','-').replace(/:/g,'')+'Z';return ['painters-arsenal',kind,safe,stamp,unique].filter(Boolean).join('-')+'.json';}
function loadCollectorName(){try{collectorName=cleanCollectorName(localStorage.getItem(COLLECTOR_STORAGE));}catch(e){}$('collector-name').value=collectorName;}
function saveCollectorName(){collectorName=cleanCollectorName($('collector-name').value);try{if(collectorName)localStorage.setItem(COLLECTOR_STORAGE,collectorName);else localStorage.removeItem(COLLECTOR_STORAGE);}catch(e){}renderTrade();}
const $=id=>document.getElementById(id);
let counts=Object.create(null), peer=null, openGroups=new Set(['base']), activeTab='catalogue';
const count=id=>counts[id]||0;
const spare=id=>Math.max(0,count(id)-1);
const plural=(n,s)=>n===1?s:s+'s';
function parseBackup(data){
 if(!validObject(data)||data.type!=='painters-arsenal-collection'||data.version!==1||!validObject(data.counts))throw Error('Not a supported collection backup (version 1).');
 const clean=Object.create(null);
 for(const [oldId,n] of Object.entries(data.counts)){
  const id=resolveLegacyCardId(oldId);
  if(!records.has(id))throw Error('Unknown card ID: '+id+'. Use the same catalogue version.');
  if(!Number.isSafeInteger(n)||n<0||n>MAX)throw Error('Invalid copy count for '+id+'.');
  if(n)clean[id]=Math.max(clean[id]||0,n);
 }return clean;
}
function snapshot(){return {type:'painters-arsenal-collection',version:1,counts:{...counts}};}

let lastRaw=null,hasReadStorage=false,unsaved=false,storageIssue='',recoveryRaw=null;
function storageStatus(issue){
 storageIssue=issue;
 const message=issue==='unreadable'?'Unreadable saved collection — use recovery notice above':issue==='conflict'?'Collection changed in another tab — Backup your unsaved edits before reloading or restoring':issue==='unavailable'||unsaved?'Not saved — use Backup':'Stored on this device';
 $('save-state').textContent=message;
 const warning=$('storage-warning');warning.hidden=issue==='unreadable'||!(issue==='conflict'||issue==='unavailable'||unsaved);
 warning.textContent=warning.hidden?'':message;
 $('storage-recovery').hidden=recoveryRaw===null;
}
function refreshStored(){
 let raw;
 try{raw=localStorage.getItem(STORAGE);}catch(e){storageStatus(recoveryRaw!==null?'unreadable':'unavailable');return storageIssue;}
 let parsed;
 try{parsed=raw===null?Object.create(null):parseBackup(JSON.parse(raw));}
 catch(e){recoveryRaw=raw;storageStatus('unreadable');return storageIssue;}
 recoveryRaw=null;
 if(unsaved&&raw!==(hasReadStorage?lastRaw:null)){storageStatus('conflict');return storageIssue;}
 if(!unsaved&&(!hasReadStorage||raw!==lastRaw))counts=parsed;
 lastRaw=raw;hasReadStorage=true;storageStatus('');return '';
}
function save(){
 try{
  const raw=localStorage.getItem(STORAGE);
  if(raw!==(hasReadStorage?lastRaw:null)){unsaved=true;storageStatus('conflict');return false;}
  const next=JSON.stringify(snapshot());localStorage.setItem(STORAGE,next);
  lastRaw=next;hasReadStorage=true;unsaved=false;recoveryRaw=null;storageStatus('');
  $('save-state').textContent='Saved on this device';return true;
 }catch(e){unsaved=true;storageStatus('unavailable');return false;}
}
function load(){refreshStored();}
function withCollectionLock(work){
 if(typeof navigator!=='undefined'&&navigator.locks&&typeof navigator.locks.request==='function'){
  return navigator.locks.request(STORAGE,()=>work()).catch(()=>notify('Collection update failed. Please try again or use Backup.',true));
 }
 return work();
}
function editCount(id,action,checked){
 if(!records.has(id))return;
 return withCollectionLock(()=>{
  const issue=refreshStored();
  if(issue==='unreadable'||issue==='conflict'){render();notify(issue==='unreadable'?'Saved collection could not be read. Use the recovery options or Restore.':'Collection changed elsewhere. Back up your unsaved edits before reloading or restoring.',true);return;}
  const n=count(id);
  if(action==='check'&&!checked&&n>1&&!confirm('Remove all '+n+' copies of this card?')){render();return;}
  const next=Math.max(0,Math.min(MAX,action==='check'?(checked?Math.max(n,1):0):n+(action==='plus'?1:-1)));
  if(next)counts[id]=next;else delete counts[id];
  const ok=save();render();if(!ok)notify('Collection changes are in memory only. Use Backup to download a copy.',true);
 });
}
function restoreCollection(next,startFresh=false){
 return withCollectionLock(()=>{
  const issue=refreshStored();let raw;
  try{raw=localStorage.getItem(STORAGE);}catch(e){if(recoveryRaw!==null){notify('Cannot safely replace unreadable data while storage is unavailable.',true);return;}raw=undefined;}
  if(startFresh&&issue!=='unreadable'){render();return;}
  const prompt=startFresh?'Start a new empty collection? The unreadable original will be preserved for recovery.':issue==='unreadable'?'Replace the unreadable saved collection with this backup? The original will be preserved for recovery.': 'Replace your current collection with this backup?';
  if((startFresh||Object.keys(counts).length||issue==='conflict'||issue==='unreadable')&&!confirm(prompt)){render();return;}
  if(raw!==undefined){
   try{
    if(localStorage.getItem(STORAGE)!==raw){refreshStored();render();notify('Saved data changed during recovery. Please try again.',true);return;}
    if(issue==='unreadable'&&raw!==null){localStorage.setItem(STORAGE+'.recovery.'+Date.now(),raw);}
   }catch(e){notify('Could not preserve the original saved data. Nothing was replaced.',true);return;}
   lastRaw=raw;hasReadStorage=true;
  }
  counts=next;unsaved=true;const ok=save();render();
  notify(ok?(startFresh?'New collection started. Original data preserved.':'Collection restored.'):'Collection restored in memory only. Use Backup to download a copy.',!ok);
 });
}
// Only a scrollable notification enters the keyboard tab order.
const notice=$('notice');
function updateNoticeScrollAccess(){if(!notice.hidden&&notice.scrollHeight>notice.clientHeight+1)notice.tabIndex=0;else notice.removeAttribute('tabindex');}
if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(updateNoticeScrollAccess);observer.observe(notice);}else window.addEventListener('resize',updateNoticeScrollAccess);
let noticeTimer;function notify(message,error=false){clearTimeout(noticeTimer);notice.hidden=!message;notice.textContent=message;notice.classList.toggle('error',error);updateNoticeScrollAccess();if(message&&!error)noticeTimer=setTimeout(()=>{notice.hidden=true;updateNoticeScrollAccess();},3500);}
function stats(){const owned=cards.filter(c=>count(c.id)>0).length;return {owned,missing:cards.length-owned,spares:cards.reduce((s,c)=>s+spare(c.id),0),total:cards.reduce((s,c)=>s+count(c.id),0)};}
function renderStats(){const s=stats(),pct=Math.round(s.owned/cards.length*100);$('owned-stat').textContent=s.owned;$('stat-denom').textContent='/ '+cards.length;$('missing-stat').textContent=s.missing;$('spare-stat').textContent=s.spares;$('spare-stat').classList.toggle('is-spare',s.spares>0);$('stat-percent').textContent=pct+'%';$('total-stat').textContent=s.total+' physical cards';$('progress-ring-circle').dataset.empty=String(s.owned===0);$('progress-ring-circle').style.strokeDashoffset=(2*Math.PI*22*(1-s.owned/cards.length)).toFixed(2);for(const opt of $('set-filter').options){if(opt.value==='all')continue;const g=groups.find(g=>g.id===opt.value);if(g){const ids=g.slots.flat(),owned=ids.filter(id=>count(id)>0).length;opt.textContent=g.name+' · '+owned+'/'+ids.length;}}}
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function stepperIcon(action){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');for(const [key,value] of Object.entries({width:'16',height:'16',viewBox:'0 0 16 16',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'}))svg.setAttribute(key,value);path.setAttribute('d',action==='plus'?'M8 3v10M3 8h10':'M3 8h10');svg.append(path);return svg;}
function makeStepper(card){const n=count(card.id),step=node('div',undefined,'stepper');step.setAttribute('aria-label','Quantity for '+card.name);for(const [action,txt,disabled] of [['minus','−',n===0],['count',String(n),false],['plus','+',n===MAX]]){if(action==='count'){step.append(node('output',txt,'stepper-val'));continue;}const b=node('button',undefined,'stepper-btn');b.append(stepperIcon(action));b.type='button';b.disabled=disabled;b.dataset.action=action;b.dataset.card=card.id;b.setAttribute('aria-label',(action==='plus'?'Add copy of ':'Remove copy of ')+label(card));step.append(b);}return step;}
function renderCard(card){const n=count(card.id),row=node('article',undefined,'recipe-card'+(n>0?' is-owned':'')),top=node('div',undefined,'recipe-card-top'),info=node('div',undefined,'recipe-info');info.append(node('h3',card.name,'recipe-title'),node('p',card.artist,'recipe-artist'));const status=node('span',n===0?'Missing':n===1?'Owned':'+'+spare(card.id)+' '+plural(spare(card.id),'spare'),'status-pill '+(n>1?'spare':n?'owned':'missing'));top.append(info,status);const bottom=node('div',undefined,'recipe-card-bottom'),index=node('label',undefined,'card-index'),check=node('input');check.type='checkbox';check.checked=n>0;check.dataset.card=card.id;check.dataset.action='check';check.setAttribute('aria-label','Own '+label(card));index.append(check,node('span','#'+String(indexById.get(card.id)).padStart(2,'0')));bottom.append(index,makeStepper(card));row.append(top,bottom);return row;}
function renderCatalogue(){const container=$('sets'),query=$('search').value.trim().toLowerCase(),selected=$('set-filter').value,status=$('status-filter').value;const focus=document.activeElement,focusKey=container.contains(focus)&&focus?.dataset?.card?{id:focus.dataset.card,action:focus.dataset.action}:null;const {matching,filtered}=filterCatalogue({query,selected,status,count});const fragment=document.createDocumentFragment();for(const c of matching)fragment.append(renderCard(c));if(!matching.length){const e=node('div','No matching recipe cards.','empty-state');e.style.gridColumn='1/-1';fragment.append(e);}container.replaceChildren(fragment);$('result').textContent=matching.length+' '+plural(matching.length,'card')+(filtered?' shown':'');if(focusKey){const next=[...container.querySelectorAll('[data-card]')].find(e=>e.dataset.card===focusKey.id&&e.dataset.action===focusKey.action);if(next&&!next.disabled)next.focus({preventScroll:true});else{const alternative=[...container.querySelectorAll('[data-card]')].find(e=>e.dataset.card===focusKey.id&&!e.disabled);(alternative||$('search')).focus({preventScroll:true});}}}
function fillList(id,items,empty){const list=$(id);list.replaceChildren();const match=id==='receive-list'||id==='give-list';if(!items.length){list.append(node('div',empty,match?'match-empty':'empty-state'));return;}for(const {card,amount} of items){if(match){list.append(node('span',card.name+(amount?' · '+amount:''),'match-chip'));continue;}const row=node('div',undefined,'compact-row'),info=node('div',undefined,'compact-row-info');info.append(node('div',card.name,'compact-row-title'),node('div',card.artist+(amount?' · '+spare(card.id)+' '+plural(spare(card.id),'spare'):''),'compact-row-artist'));row.append(info);if(id==='spares-list')row.append(makeStepper(card));else{const b=node('button',undefined,'btn btn-secondary');b.append(stepperIcon('plus'),document.createTextNode('Add'));b.type='button';b.dataset.action='plus';b.dataset.card=card.id;b.setAttribute('aria-label','Add copy of '+label(card));row.append(b);}list.append(row);}}
function captureListFocus(list){const el=document.activeElement;if(!list.contains(el)||!el?.dataset?.card)return null;const rows=[...list.querySelectorAll('.compact-row')];return {card:el.dataset.card,action:el.dataset.action,index:rows.indexOf(el.closest('.compact-row'))};}
function restoreListFocus(list,key){if(!key)return;const controls=[...list.querySelectorAll('button[data-card]')].filter(b=>!b.disabled);const exact=controls.find(b=>b.dataset.card===key.card&&b.dataset.action===key.action);const same=controls.find(b=>b.dataset.card===key.card);const rows=[...list.querySelectorAll('.compact-row')];const row=rows[Math.max(0,Math.min(key.index,rows.length-1))];const nearby=row&&[...row.querySelectorAll('button[data-card]')].find(b=>!b.disabled&&b.dataset.action===key.action)||row&&[...row.querySelectorAll('button[data-card]')].find(b=>!b.disabled);(exact||same||nearby||list).focus({preventScroll:true});}
function renderTrade(){const wantedList=$('wanted-list'),sparesList=$('spares-list'),wantedFocus=captureListFocus(wantedList),sparesFocus=captureListFocus(sparesList);const data=tradeData(count),wanted=data.wanted.map(id=>({card:records.get(id)})),dupes=cards.filter(c=>data.duplicates[c.id]).map(c=>({card:c,amount:'×'+data.duplicates[c.id]}));$('wanted-heading').textContent=wanted.length;$('spares-heading').textContent=dupes.length;fillList('wanted-list',wanted,'No missing cards.');fillList('spares-list',dupes,'No spare copies yet.');restoreListFocus(wantedList,wantedFocus);restoreListFocus(sparesList,sparesFocus);
 $('share-text').value=formatTradeMessage(data,collectorName);}
function renderCompare(){const visible=!!peer;$('clear-trade').hidden=!visible;$('peer-identity').classList.toggle('is-empty',!peer||!peer.collectorName);$('peer-name').textContent=peer?(peer.collectorName||'Unnamed collector'):'No trader loaded';$('peer-export-date').textContent=peer?(peer.exportedAt?'Exported '+new Date(peer.exportedAt).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):(peer.source==='message'?'Imported from a trade message':'Export date unavailable.')):'Import JSON or paste a trade message to identify the trader.';if(!peer){$('trade-info').textContent='No trade list loaded.';$('match-they-count').textContent='0';$('match-i-count').textContent='0';fillList('receive-list',[],'No matching cards yet.');fillList('give-list',[],'No matching cards yet.');return;}const {receive,give}=matchTrade(peer,count);$('trade-info').textContent='Trade list loaded · '+peer.wanted.size+' wanted · '+peer.duplicates.size+' duplicate titles · '+[...peer.duplicates.values()].reduce((a,b)=>a+b,0)+' spare copies. Matches update as you edit your collection.';$('match-they-count').textContent=receive.length;$('match-i-count').textContent=give.length;fillList('receive-list',receive,'No matching cards.');fillList('give-list',give,'No matching cards.');}
function render(){renderStats();renderCatalogue();renderTrade();renderCompare();}
function downloadText(text,name){const blob=new Blob([text],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function download(data,name){downloadText(JSON.stringify(data,null,2)+'\n',name);}
function exportFile(data,kind){const exportedAt=new Date().toISOString();const unique=crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8,'0');const payload={...data,exportedAt};if(collectorName)payload.collectorName=collectorName;download(payload,exportFilename(kind,collectorName,exportedAt,unique));}
async function readFile(input,handler,errorPrefix='Import failed: '){const file=input.files[0];input.value='';if(!file)return;try{if(file.size>1024*1024)throw Error('File is too large (maximum 1 MB).');const data=JSON.parse(await file.text());handler(data);}catch(e){notify(errorPrefix+e.message,true);}}
function switchTab(tab){activeTab=tab;for(const b of document.querySelectorAll('[data-tab]')){const active=b.dataset.tab===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$(b.dataset.tab).hidden=!active;}notify('');}
for(const g of groups.filter(g=>g.id!=='base').sort((a,b)=>a.name.localeCompare(b.name,'en'))){const opt=node('option',g.name);opt.value=g.id;$('set-filter').append(opt);}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-action][data-card]');if(!b||b.disabled)return;const {card,action}=b.dataset;editCount(card,action);});
$('sets').addEventListener('change',e=>{const b=e.target;if(b.dataset.action==='check')editCount(b.dataset.card,'check',b.checked);});
$('search').addEventListener('input',renderCatalogue);$('set-filter').addEventListener('change',renderCatalogue);$('status-filter').addEventListener('change',renderCatalogue);
for(const b of document.querySelectorAll('[data-tab]')){b.addEventListener('click',()=>switchTab(b.dataset.tab));b.addEventListener('keydown',e=>{const tabs=[...document.querySelectorAll('[data-tab]')];let i=tabs.indexOf(b);if(e.key==='ArrowRight')i=(i+1)%tabs.length;else if(e.key==='ArrowLeft')i=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();switchTab(tabs[i].dataset.tab);tabs[i].focus();});}
$('backup').onclick=()=>{refreshStored();render();if(storageIssue==='unreadable'&&!unsaved){notify('Use Download original data in the recovery notice to save the unreadable collection, or Restore a valid backup.',true);return;}exportFile(snapshot(),'collection');};
$('download-recovery').onclick=()=>{if(recoveryRaw!==null)downloadText(recoveryRaw,'painters-arsenal-recovery-'+Date.now()+'.json');};
$('reset-recovery').onclick=()=>restoreCollection(Object.create(null),true);$('restore').onclick=()=>$('backup-file').click();$('backup-file').onchange=()=>readFile($('backup-file'),data=>restoreCollection(parseBackup(data)),'Restore failed: ');
$('export-trade').onclick=()=>exportFile(tradeData(count),'trade');async function copyTradeMessage(){
 const t=$('share-text');
 try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(t.value);notify('Trade message copied.');return;}catch(e){}
 const previous=document.activeElement,temp=node('textarea');temp.value=t.value;temp.readOnly=true;temp.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';document.body.append(temp);
 let copied=false;
 try{temp.focus({preventScroll:true});temp.select();copied=document.execCommand('copy');}catch(e){}finally{temp.remove();}
 if(copied){if(previous&&previous.isConnected)previous.focus({preventScroll:true});notify('Trade message copied.');return;}
 switchTab('compare');t.focus();t.select();notify('Message selected. Press Ctrl+C or Cmd+C to copy.');
}
$('copy-share').onclick=copyTradeMessage;
$('import-trade').onclick=()=>$('trade-file').click();$('trade-file').onchange=()=>readFile($('trade-file'),data=>{peer=parseTrade(data);$('other-trade-input').value=JSON.stringify(data,null,2);renderCompare();notify('Trade list imported. Your collection is unchanged.');});$('clear-trade').onclick=()=>{peer=null;$('other-trade-input').value='';renderCompare();notify('Comparison cleared.');};
for(const chip of document.querySelectorAll('.chip[data-status]')){chip.setAttribute('aria-pressed',String(chip.dataset.status==='all'));chip.addEventListener('click',()=>{$('status-filter').value=chip.dataset.status;for(const c of document.querySelectorAll('.chip[data-status]')){const active=c===chip;c.classList.toggle('is-active',active);c.setAttribute('aria-pressed',String(active));}renderCatalogue();});}
$('btn-copy-quick-trade').onclick=copyTradeMessage;
$('other-trade-input').addEventListener('input',()=>{if(peer){peer=null;renderCompare();}});
$('btn-run-compare').onclick=()=>{try{peer=parseTradeInput($('other-trade-input').value);renderCompare();notify('Trade list imported. Your collection is unchanged.');}catch(e){notify('Import failed: '+e.message,true);}};
document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();switchTab('catalogue');window.scrollTo({top:0});});
const themeButton=$('theme-toggle');
function syncThemeButton(){
 const dark=document.documentElement.dataset.theme==='dark';
 themeButton.setAttribute('aria-pressed',String(dark));
 themeButton.title=dark?'Switch to light mode':'Switch to dark mode';
}
themeButton.addEventListener('click',()=>{
 const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=next;
 syncThemeButton();
 try{localStorage.setItem('painters-arsenal.theme.v1',next);}catch(e){notify('Theme preference could not be saved on this device.',true);}
});
syncThemeButton();
const compactSearch=window.matchMedia('(max-width: 820px)');
function syncSearchPlaceholder(){
 $('search').placeholder=compactSearch.matches?'Search cards':'Search cards or artists...';
}
if(compactSearch.addEventListener)compactSearch.addEventListener('change',syncSearchPlaceholder);
else if(compactSearch.addListener)compactSearch.addListener(syncSearchPlaceholder);
syncSearchPlaceholder();
load();window.addEventListener('storage',e=>{if(e.key===STORAGE||e.key===null){refreshStored();render();}});loadCollectorName();$('collector-name').addEventListener('input',saveCollectorName);$('collector-name').addEventListener('blur',()=>{$('collector-name').value=collectorName;});switchTab('catalogue');render();

// Consent is initialized after rendering; only the reload-safety predicate crosses the boundary.
initAnalytics(()=>!unsaved&&!peer&&!$('other-trade-input')?.value?.trim());
