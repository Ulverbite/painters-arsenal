import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {cards,records,resolveLegacyCardId} from '../js/catalogue.js?v=1';
import {MAX,validObject} from '../js/domain-utils.js?v=1';
import {createCollection} from '../js/collection.js?v=1';
import {STORAGE,createCollectionStorage} from '../js/storage.js?v=1';
if(!process.argv[2])throw Error('Usage: node qa/compare-collection-baseline.mjs /path/to/phase-2-app.js');
const bytes=fs.readFileSync(process.argv[2]);
assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),'a1349c69c896b903316e06987dbf87da99d0dfdd','Use the exact phase 2 app.js Git blob');
const old=bytes.toString('utf8');
const previous=old.slice(old.indexOf('let counts=Object.create(null)'),old.indexOf('// Only a scrollable notification'))+old.split('\n').find(l=>l.startsWith('function stats()'))+'\n({refreshStored,editCount,restoreCollection,snapshot,stats,getState:()=>({issue:storageIssue,unsaved,recoveryRaw})})';
const raw=counts=>JSON.stringify({type:'painters-arsenal-collection',version:1,counts});
const normalize=x=>JSON.stringify(x);
function createMemory(initial){
 let data=new Map(initial===null?[]:[[STORAGE,initial]]),reads=0,readHook=null;
 return {data,get reads(){return reads;},set readHook(v){readHook=v;},getItem(key){if(key===STORAGE){reads++;readHook?.(reads,data);}return data.get(key)??null;},setItem(key,value){data.set(key,String(value));}};
}
function legacy(memory,ctx){
 const nodes=Object.fromEntries(['save-state','storage-warning','storage-recovery'].map(id=>[id,{textContent:'',hidden:true}]));
 const controller=vm.runInNewContext(previous,{cards,records,resolveLegacyCardId,MAX,validObject,STORAGE,$:id=>nodes[id],localStorage:memory,navigator:{},render:()=>ctx.renders++,notify:(m,error=false)=>ctx.notices.push([m,error]),confirm:m=>{ctx.prompts.push(m);return ctx.accept;},Date:{now:()=>12345}});
 return {...controller,view:()=>({message:nodes['save-state'].textContent,warningVisible:!nodes['storage-warning'].hidden,recoveryVisible:!nodes['storage-recovery'].hidden})};
}
function current(memory,ctx){
 const collection=createCollection();let view;
 const storage=createCollectionStorage({collection,getStorage:()=>memory,confirmAction:m=>{ctx.prompts.push(m);return ctx.accept;},now:()=>12345,onStatus:s=>view=s,onChange:()=>ctx.renders++,onNotice:(m,e=false)=>ctx.notices.push([m,e])});
 return {...storage,snapshot:collection.snapshot,stats:collection.stats,getState:()=>({issue:storage.issue,unsaved:storage.unsaved,recoveryRaw:storage.recoveryRaw}),view:()=>view};
}
const ctx=()=>({renders:0,notices:[],prompts:[],accept:true});
let steps=0;
for(let seed=0;seed<24;seed++){
 const initial=Object.fromEntries(cards.map((c,i)=>[c.id,(i*13+seed*7+i*seed)%6]).filter(([,n])=>n));
 const a=createMemory(raw(initial)),b=createMemory(raw(initial)),x=ctx(),y=ctx(),before=legacy(a,x),after=current(b,y);
 const same=label=>{for(const key of ['snapshot','stats','getState','view'])assert.equal(normalize(before[key]()),normalize(after[key]()),label+' '+key);assert.equal(normalize([...a.data]),normalize([...b.data]),label+' persisted bytes');assert.equal(normalize(x),normalize(y),label+' callbacks');steps++};
 before.refreshStored();after.refreshStored();same('load');
 for(let i=0;i<cards.length;i++){
  const id=cards[i].id,action=['plus','minus','check'][(seed+i)%3],checked=(seed+i)%2===0;x.accept=y.accept=(seed+i)%5!==0;
  before.editCount(id,action,checked);after.editCount(id,action,checked);same('edit '+seed+'/'+i);
 }
 x.accept=y.accept=false;before.restoreCollection({[cards[0].id]:2});after.restoreCollection({[cards[0].id]:2});same('cancel restore');
 x.accept=y.accept=true;before.restoreCollection({[cards[1].id]:3});after.restoreCollection({[cards[1].id]:3});same('confirm restore');
 const external=raw({[cards[2].id]:4});a.data.set(STORAGE,external);b.data.set(STORAGE,external);before.refreshStored();after.refreshStored();same('external update');
 a.data.set(STORAGE,'invalid raw');b.data.set(STORAGE,'invalid raw');before.refreshStored();after.refreshStored();same('invalid raw');
 before.restoreCollection({},true);after.restoreCollection({},true);same('recovery');
}
console.log('Equivalent ordinary collection/storage state transitions:',steps);
// Reproduce the intentional phase 3 safety difference using disposable storage only.
const original=raw({[cards[0].id]:1}),changed='new corrupt bytes';
const oldMemory=createMemory(original),newMemory=createMemory(original),x=ctx(),y=ctx(),before=legacy(oldMemory,x),after=current(newMemory,y);
before.refreshStored();after.refreshStored();oldMemory.readHook=(n,data)=>{if(n===3)data.set(STORAGE,changed);};newMemory.readHook=(n,data)=>{if(n===3)data.set(STORAGE,changed);};
before.restoreCollection({[cards[1].id]:2});after.restoreCollection({[cards[1].id]:2});
assert.equal(oldMemory.data.get(STORAGE),raw({[cards[1].id]:2}));assert.equal(newMemory.data.get(STORAGE),changed);assert.equal(after.getState().recoveryRaw,changed);assert.equal(y.prompts.length,0);
console.log('Safety change verified: phase 2 overwrote newly corrupt bytes; phase 3 aborts and exposes exact original for recovery.');
