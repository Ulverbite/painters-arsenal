import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cards} from '../js/catalogue.js?v=1';
import {MAX} from '../js/domain-utils.js?v=1';
import {createCollection,parseBackup} from '../js/collection.js?v=1';
import {STORAGE,createCollectionStorage} from '../js/storage.js?v=1';

const first=cards[0].id,second=cards[1].id;
const backup=counts=>({type:'painters-arsenal-collection',version:1,counts});
const raw=counts=>JSON.stringify(backup(counts));
const RECOVERY=STORAGE+'.recovery.';
function memory(seed={}){
 const data=new Map(Object.entries(seed)),writes=[];
 const m={data,writes,reads:0,failRead:false,failWrite:()=>false,beforeRead:null,
  getItem(key){
   if(key===STORAGE)m.reads++;
   m.beforeRead?.(key,m.reads);
   if(m.failRead)throw Error('QA read unavailable');
   return data.get(key)??null;
  },
  setItem(key,value){
   if(m.failWrite(key))throw Error('QA write unavailable');
   data.set(key,String(value));writes.push([key,String(value)]);
  }
 };
 return m;
}
function fixture({mem=memory(),locks,clock=()=>12345,access=()=>mem}={}){
 const collection=createCollection(),statuses=[],prompts=[],notices=[];
 const opts={accept:true,onConfirm:null};let changes=0;
 const storage=createCollectionStorage({collection,getStorage:access,getLocks:()=>locks,now:clock,
  confirmAction:message=>{prompts.push(message);opts.onConfirm?.();return opts.accept;},
  onStatus:status=>statuses.push({...status}),onChange:()=>changes++,onNotice:(message,error=false)=>notices.push({message,error})});
 return {mem,collection,storage,statuses,prompts,notices,opts,get changes(){return changes;},get status(){return statuses.at(-1);},get notice(){return notices.at(-1);}};
}
const counts=f=>f.collection.snapshot().counts;
const load=f=>f.storage.refreshStored();
const edit=(f,id=first,action='plus',checked)=>f.storage.editCount(id,action,checked);
const restore=(f,next,startFresh=false)=>f.storage.restoreCollection(next,startFresh);
const recoveries=f=>[...f.mem.data].filter(([key])=>key.startsWith(RECOVERY));
function assertSaved(f,expected){assert.deepEqual(counts(f),expected);assert.deepEqual(JSON.parse(f.mem.data.get(STORAGE)),backup(expected));assert.equal(f.storage.unsaved,false);assert.equal(f.storage.issue,'');}

test('collection derives exact empty, ownership, spare and physical-card totals',()=>{
 const c=createCollection();assert.deepEqual(c.stats(),{owned:0,missing:60,spares:0,total:0});
 c.edit(first,'check',true);c.edit(first,'plus');c.edit(second,'plus');
 assert.deepEqual(c.stats(),{owned:2,missing:58,spares:1,total:3});
 assert.equal(c.count(first),2);assert.equal(c.spare(first),1);
 c.edit(first,'check',false);assert.deepEqual(c.snapshot(),backup({[second]:1}));
});
test('collection bounds, checkbox preservation, unknown IDs and zero entries',()=>{
 const c=createCollection();c.edit(first,'minus');assert.deepEqual(c.snapshot(),backup({}));
 c.replaceCounts({[first]:MAX});c.edit(first,'plus');c.edit(first,'check',true);assert.equal(c.count(first),MAX);
 assert.equal(c.edit('invalid','plus'),false);assert.equal(c.count('invalid'),0);
 c.edit(first,'check',false);assert.deepEqual(c.snapshot(),backup({}));assert.equal(c.hasCopies(),false);
});
test('backup v1 validates, maps legacy aliases and keeps the larger duplicate quantity',()=>{
 assert.deepEqual({...parseBackup(backup({'quick-purple-skin--unverified':3,'purple-skin--angel-giraldez':2,'quick-pale-skin--unverified':1,[first]:0}))},{'purple-skin--angel-giraldez':3,'pale-skin--angel-giraldez':1});
 for(const value of [null,[],{...backup({}),version:2},{type:'wrong',version:1,counts:{}},backup([]),backup({unknown:1}),backup({[first]:-1}),backup({[first]:MAX+1}),backup({[first]:1.1}),backup({[first]:'1'}),backup(JSON.parse('{"__proto__":1}'))]){
  assert.throws(()=>parseBackup(value),Error);
 }
});
test('replace validates and copies; caller mutations and bad input cannot change live counts',()=>{
 const c=createCollection(),next={[first]:2};c.replaceCounts(next);next[first]=9;
 const snap=c.snapshot();snap.counts[first]=8;assert.equal(c.count(first),2);
 assert.throws(()=>c.replaceCounts({unknown:1}));assert.equal(c.count(first),2);
});
test('empty startup is read-only and edits persist exact backup v1 bytes after reload',()=>{
 const f=fixture();load(f);assert.equal(f.mem.writes.length,0);assert.equal(f.status.message,'Stored on this device');
 edit(f);edit(f,first);edit(f,second);assertSaved(f,{[first]:2,[second]:1});
 assert.equal(f.mem.data.get(STORAGE),raw({[first]:2,[second]:1}));
 assert.equal(f.status.message,'Saved on this device');
 const reloaded=fixture({mem:f.mem});load(reloaded);assert.deepEqual(counts(reloaded),counts(f));
});
test('invalid edit ID does not read, write, render or prompt',()=>{
 const f=fixture();edit(f,'unrecognized');assert.equal(f.mem.reads,0);assert.equal(f.mem.writes.length,0);assert.equal(f.changes,0);assert.equal(f.prompts.length,0);
});
test('remove-all confirmation cancellation preserves every copy and confirmation clears only target',()=>{
 const f=fixture({mem:memory({[STORAGE]:raw({[first]:3,[second]:1})})});load(f);
 f.opts.accept=false;edit(f,first,'check',false);assertSaved(f,{[first]:3,[second]:1});assert.equal(f.mem.writes.length,0);assert.match(f.prompts[0],/Remove all 3 copies/);
 f.opts.accept=true;edit(f,first,'check',false);assertSaved(f,{[second]:1});
});
test('clean collection refresh adopts other-tab changes and external deletion, without writes',()=>{
 const f=fixture({mem:memory({[STORAGE]:raw({[first]:2})})});load(f);
 f.mem.data.set(STORAGE,raw({[second]:4}));load(f);assert.deepEqual(counts(f),{[second]:4});
 f.mem.data.delete(STORAGE);load(f);assert.deepEqual(counts(f),{});assert.equal(f.mem.writes.length,0);
});
test('fallback without Web Locks rereads current storage before each edit',()=>{
 const mem=memory(),a=fixture({mem}),b=fixture({mem});load(a);load(b);edit(a);edit(b,second);edit(a);
 assertSaved(a,{[first]:2,[second]:1});load(b);assert.deepEqual(counts(b),counts(a));
});
test('shared asynchronous lock serializes simultaneous edits using the exact storage key',async()=>{
 const mem=memory();let queue=Promise.resolve(),requested=[];
 const locks={request(key,work){requested.push(key);const result=queue.then(()=>work());queue=result.catch(()=>{});return result;}};
 const a=fixture({mem,locks}),b=fixture({mem,locks});await Promise.all([edit(a),edit(b,second),edit(a)]);
 assert.deepEqual(requested,[STORAGE,STORAGE,STORAGE]);assertSaved(a,{[first]:2,[second]:1});load(b);assert.deepEqual(counts(b),counts(a));
});
test('lock request rejection reports error and performs no mutation',async()=>{
 const f=fixture({locks:{request:()=>Promise.reject(Error('denied'))}});await edit(f);assert.deepEqual(counts(f),{});assert.equal(f.mem.reads,0);assert.equal(f.mem.writes.length,0);assert.match(f.notice.message,/Collection update failed/);assert.equal(f.notice.error,true);
});
test('synchronous lock failure fails closed without writes',()=>{
 const f=fixture({locks:{request:()=>{throw Error('denied');}}});edit(f);assert.deepEqual(counts(f),{});assert.equal(f.mem.reads,0);assert.equal(f.mem.writes.length,0);assert.match(f.notice.message,/Collection update failed/);
});
test('write failure keeps memory-only edits, later retry writes all edits if unchanged',()=>{
 const f=fixture();load(f);f.mem.failWrite=k=>k===STORAGE;edit(f);
 assert.deepEqual(counts(f),{[first]:1});assert.equal(f.storage.unsaved,true);assert.equal(f.storage.issue,'unavailable');assert.equal(f.status.warningVisible,true);assert.equal(f.mem.data.has(STORAGE),false);
 f.mem.failWrite=()=>false;edit(f,second);assertSaved(f,{[first]:1,[second]:1});assert.equal(f.status.warningVisible,false);
});
test('storage read and property-access failure cannot erase an existing stored collection',()=>{
 const original=raw({[second]:2});const mem=memory({[STORAGE]:original});let blocked=true;
 const f=fixture({mem,access:()=>{if(blocked)throw Error('access denied');return mem;}});
 load(f);assert.equal(f.storage.issue,'unavailable');edit(f);assert.equal(f.storage.unsaved,true);assert.equal(mem.data.get(STORAGE),original);
 blocked=false;load(f);assert.equal(f.storage.issue,'conflict');assert.deepEqual(counts(f),{[first]:1});edit(f,second);assert.equal(mem.data.get(STORAGE),original);assert.deepEqual(counts(f),{[first]:1});
});
test('unsaved conflict retains memory backup and leaves newer external bytes untouched',()=>{
 const f=fixture({mem:memory({[STORAGE]:raw({[first]:1})})});load(f);
 f.mem.failWrite=k=>k===STORAGE;edit(f);f.mem.failWrite=()=>false;const newer=raw({[second]:7});f.mem.data.set(STORAGE,newer);
 load(f);assert.equal(f.storage.issue,'conflict');assert.equal(f.storage.unsaved,true);assert.deepEqual(counts(f),{[first]:2});
 edit(f,second);assert.deepEqual(counts(f),{[first]:2});assert.equal(f.mem.data.get(STORAGE),newer);assert.match(f.notice.message,/changed elsewhere/);
});
test('explicit restore during conflict prompts, cancellation and confirmed replacement preserve expected states',()=>{
 const f=fixture();load(f);f.mem.failWrite=k=>k===STORAGE;edit(f);f.mem.failWrite=()=>false;f.mem.data.set(STORAGE,raw({[second]:4}));
 f.opts.accept=false;restore(f,{[first]:2});assert.deepEqual(counts(f),{[first]:1});assert.equal(f.mem.data.get(STORAGE),raw({[second]:4}));assert.equal(f.storage.issue,'conflict');
 f.opts.accept=true;restore(f,{[first]:2});assertSaved(f,{[first]:2});
});
test('cancel and confirm restoring valid backup, validation before mutation, clean reset no-op',()=>{
 const f=fixture({mem:memory({[STORAGE]:raw({[first]:2})})});load(f);
 assert.throws(()=>restore(f,{[first]:-1}));assertSaved(f,{[first]:2});assert.equal(f.mem.writes.length,0);
 f.opts.accept=false;restore(f,{[second]:3});assertSaved(f,{[first]:2});assert.equal(f.mem.writes.length,0);
 f.opts.accept=true;restore(f,{[second]:3});assertSaved(f,{[second]:3});
 restore(f,{},true);assertSaved(f,{[second]:3});
});
test('corrupt data is exposed exactly for download; edit and cancelled reset never overwrite it',()=>{
 const malformed='{ malformed original\n';const f=fixture({mem:memory({[STORAGE]:malformed})});load(f);
 assert.equal(f.storage.issue,'unreadable');assert.equal(f.storage.recoveryRaw,malformed);assert.equal(f.status.recoveryVisible,true);assert.equal(f.status.warningVisible,false);
 edit(f);assert.deepEqual(counts(f),{});assert.equal(f.mem.writes.length,0);f.opts.accept=false;restore(f,{},true);
 assert.equal(f.mem.data.get(STORAGE),malformed);assert.equal(recoveries(f).length,0);
});
test('confirmed Start fresh preserves original bytes before writing a valid empty collection',()=>{
 const malformed='\uFEFF{invalid\n';const f=fixture({mem:memory({[STORAGE]:malformed})});load(f);restore(f,{},true);
 assertSaved(f,{});assert.deepEqual(recoveries(f),[[RECOVERY+'12345',malformed]]);
 assert.deepEqual(f.mem.writes,[[RECOVERY+'12345',malformed],[STORAGE,raw({})]]);assert.equal(f.storage.recoveryRaw,null);
 assert.match(f.notice.message,/Original data preserved/);
});
test('valid restore from corruption preserves exact original and canonical counts',()=>{
 const malformed='{"type":"unknown"}';const f=fixture({mem:memory({[STORAGE]:malformed})});load(f);
 restore(f,{'quick-purple-skin--unverified':2});assertSaved(f,{'purple-skin--angel-giraldez':2});
 assert.deepEqual(recoveries(f),[[RECOVERY+'12345',malformed]]);
});
test('preservation write failure aborts recovery with original storage intact',()=>{
 const malformed='not json';const f=fixture({mem:memory({[STORAGE]:malformed})});load(f);
 f.mem.failWrite=k=>k.startsWith(RECOVERY);restore(f,{[first]:3});
 assert.equal(f.mem.data.get(STORAGE),malformed);assert.deepEqual(counts(f),{});assert.equal(f.mem.writes.length,0);assert.match(f.notice.message,/Nothing was replaced/);
});
test('a same-timestamp recovery key is never overwritten',()=>{
 const existing='previous original',malformed='current original';
 const f=fixture({mem:memory({[STORAGE]:malformed,[RECOVERY+'12345']:existing,[RECOVERY+'12345.1']:'second original'})});load(f);restore(f,{[first]:1});
 assertSaved(f,{[first]:1});assert.deepEqual(recoveries(f),[[RECOVERY+'12345',existing],[RECOVERY+'12345.1','second original'],[RECOVERY+'12345.2',malformed]]);
});
test('unreadable storage becomes unavailable: recovery is blocked, original retained',()=>{
 const malformed='bad';const f=fixture({mem:memory({[STORAGE]:malformed})});load(f);f.mem.failRead=true;
 restore(f,{[first]:1});assert.equal(f.mem.data.get(STORAGE),malformed);assert.equal(f.storage.recoveryRaw,malformed);assert.equal(f.mem.writes.length,0);assert.match(f.notice.message,/Cannot safely replace/);
});
test('new data between first and second restore reads aborts before confirmation or writes',()=>{
 const f=fixture({mem:memory({[STORAGE]:raw({[first]:1})})});load(f);let read=f.mem.reads;
 const newest='new malformed bytes';f.mem.beforeRead=(key,n)=>{if(key===STORAGE&&n===read+2)f.mem.data.set(STORAGE,newest);};
 restore(f,{[second]:4});
 assert.equal(f.mem.data.get(STORAGE),newest);assert.equal(f.mem.writes.length,0);assert.equal(f.prompts.length,0);assert.equal(f.storage.recoveryRaw,newest);assert.equal(f.storage.issue,'unreadable');assert.match(f.notice.message,/changed during recovery/);
});
test('intermittent first-read failure then new valid saved data cannot trigger unconfirmed restore',()=>{
 const newest=raw({[second]:8});const f=fixture({mem:memory({[STORAGE]:newest})});
 f.mem.beforeRead=(key,n)=>{if(key===STORAGE)f.mem.failRead=n===1;};
 restore(f,{[first]:1});assert.equal(f.mem.data.get(STORAGE),newest);assert.deepEqual(counts(f),{[second]:8});assert.equal(f.prompts.length,0);assert.equal(f.mem.writes.length,0);assert.match(f.notice.message,/changed during recovery/);
});
test('data changed while confirmation dialog is open aborts post-confirmation recovery',()=>{
 const f=fixture({mem:memory({[STORAGE]:raw({[first]:2})})});load(f);const newer=raw({[second]:9});
 f.opts.onConfirm=()=>f.mem.data.set(STORAGE,newer);restore(f,{[first]:4});
 assert.equal(f.mem.data.get(STORAGE),newer);assert.deepEqual(counts(f),{[second]:9});assert.equal(f.mem.writes.length,0);assert.match(f.notice.message,/changed during recovery/);
});
test('data changes between recovery approval and save: newer storage survives',()=>{
 const f=fixture({mem:memory({[STORAGE]:raw({[first]:2})})});load(f);let before=f.mem.reads;
 const newer=raw({[second]:9});f.mem.beforeRead=(key,n)=>{if(key===STORAGE&&n===before+4)f.mem.data.set(STORAGE,newer);};
 restore(f,{[first]:4});assert.equal(f.mem.data.get(STORAGE),newer);assert.deepEqual(counts(f),{[first]:4});assert.equal(f.storage.issue,'conflict');assert.equal(f.storage.unsaved,true);assert.match(f.notice.message,/memory only/);
});
test('restore write failure after successful recovery retains both original bytes and in-memory backup',()=>{
 const malformed='original';const f=fixture({mem:memory({[STORAGE]:malformed})});load(f);f.mem.failWrite=k=>k===STORAGE;
 restore(f,{[first]:5});assert.equal(f.mem.data.get(STORAGE),malformed);assert.deepEqual(recoveries(f),[[RECOVERY+'12345',malformed]]);assert.deepEqual(counts(f),{[first]:5});assert.equal(f.storage.unsaved,true);assert.match(f.notice.message,/memory only/);
});
test('permanently unavailable storage permits in-memory restore only without touching saved bytes',()=>{
 const original=raw({[second]:2});const f=fixture({mem:memory({[STORAGE]:original})});f.mem.failRead=true;restore(f,{[first]:3});
 assert.deepEqual(counts(f),{[first]:3});assert.equal(f.storage.unsaved,true);assert.equal(f.mem.data.get(STORAGE),original);assert.equal(f.mem.writes.length,0);assert.match(f.notice.message,/memory only/);
});
test('legacy saved data is read without automatic rewriting; later edit persists canonical v1 only',()=>{
 const legacy=raw({'quick-purple-skin--unverified':2,'quick-pale-skin--unverified':1});const f=fixture({mem:memory({[STORAGE]:legacy})});load(f);
 assert.deepEqual(counts(f),{'purple-skin--angel-giraldez':2,'pale-skin--angel-giraldez':1});assert.equal(f.mem.data.get(STORAGE),legacy);edit(f,first);
 assertSaved(f,{'purple-skin--angel-giraldez':2,'pale-skin--angel-giraldez':1,[first]:1});
});
