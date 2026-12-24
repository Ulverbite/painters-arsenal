import test from 'node:test';
import assert from 'node:assert/strict';
import {createBrowserIO,exportFilename,MAX_FILE_BYTES} from '../js/browser-io.js';
import {createPreferences,COLLECTOR_STORAGE as N,THEME_STORAGE as T} from '../js/preferences.js';
import {createFeedback} from '../js/feedback.js';

function fixture(){
 const elements=new Map(),notices=[],timers=new Map(),downloads=[],revoked=[];
 const document={documentElement:{dataset:{theme:'dark'}},activeElement:null,
  getElementById(id){if(!elements.has(id))elements.set(id,element(id));return elements.get(id);},
  body:{append(e){e.isConnected=true;}},createElement:element,execCommand:()=>false};
 function element(id){
  const attributes=new Map(),classes=new Set(),handlers=new Map();
  return {id,value:'',hidden:true,scrollHeight:100,clientHeight:100,isConnected:true,style:{},attributes,classes,
   setAttribute(k,v){attributes.set(k,v);},removeAttribute(k){attributes.delete(k);},
   classList:{toggle:(k,on)=>on?classes.add(k):classes.delete(k)},
   addEventListener:(k,fn)=>handlers.set(k,fn),fire:k=>handlers.get(k)?.(),
   click(){downloads.push({name:this.download,href:this.href});},focus(){document.activeElement=this;},
   select(){this.selected=true;},remove(){this.isConnected=false;}};
 }
 let id=0;const setTimer=(fn,ms)=>{timers.set(++id,{fn,ms});return id;},clearTimer=id=>timers.delete(id);
 const notify=(...args)=>notices.push(args);
 return {document,e:document.getElementById.bind(document),notices,notify,timers,setTimer,clearTimer,downloads,revoked};
}
function ioFixture(clipboard){
 const f=fixture(),blobs=[];
 const io=createBrowserIO({...f,getClipboard:()=>clipboard,crypto:{getRandomValues:a=>{a[0]=42;return a;}},Blob,
  URL:{createObjectURL:b=>{blobs.push(b);return 'blob:qa';},revokeObjectURL:u=>f.revoked.push(u)},now:()=>new Date('2026-12-21T11:00:00Z')});
 return {...f,io,blobs};
}
test('Export filename normalizes nickname and optional empty name',()=>{
 assert.equal(exportFilename('collection',' Žiga  Painter ','2026-12-21T11:00:00.000Z','0000002a'),'painters-arsenal-collection-ziga-painter-2026-12-21-110000Z-0000002a.json');
 assert.equal(exportFilename('trade','','2026-12-21T11:00:00.000Z','abcdef12'),'painters-arsenal-trade-2026-12-21-110000Z-abcdef12.json');
});
test('Export bytes, metadata, source immutability and object-URL cleanup',async()=>{
 const f=ioFixture(),data={version:1,counts:{a:3}};f.io.exportFile(data,'collection','QA');
 assert.deepEqual(JSON.parse(await f.blobs[0].text()),{...data,collectorName:'QA',exportedAt:'2026-12-21T11:00:00.000Z'});
 assert.deepEqual(data,{version:1,counts:{a:3}});assert.equal(f.blobs[0].type,'application/json');
 assert.equal(f.downloads[0].name,'painters-arsenal-collection-qa-2026-12-21-110000Z-0000002a.json');
 const timer=[...f.timers.values()][0];assert.equal(timer.ms,1000);timer.fn();assert.deepEqual(f.revoked,['blob:qa']);
});
test('Recovery download preserves raw bytes',async()=>{const f=ioFixture();f.io.downloadText('{broken\n','raw.json');assert.equal(await f.blobs[0].text(),'{broken\n');});
test('Read valid JSON, clear input, and await asynchronous handler',async()=>{
 const f=ioFixture(),input={files:[new Blob(['{"version":1}'])],value:'qa.json'};let result;
 await f.io.readFile(input,async value=>{await Promise.resolve();result=value;});assert.deepEqual(result,{version:1});assert.equal(input.value,'');assert.equal(f.notices.length,0);
});
test('No file is a no-op; invalid JSON reaches error notification',async()=>{
 const f=ioFixture();let calls=0;const handler=()=>calls++;
 await f.io.readFile({files:[],value:''},handler);await f.io.readFile({files:[new Blob(['{bad'])],value:'qa.json'},handler,'Restore failed: ');
 assert.equal(calls,0);assert.match(f.notices[0][0],/^Restore failed: /);assert.equal(f.notices[0][1],true);
});
test('Oversize import rejected without reading bytes',async()=>{
 const f=ioFixture();await f.io.readFile({files:[{size:MAX_FILE_BYTES+1,text(){assert.fail('read oversize file');}}],value:'qa.json'},()=>assert.fail('accepted oversize file'));
 assert.deepEqual(f.notices,[['Import failed: File is too large (maximum 1 MB).',true]]);
});
test('Rejected asynchronous import handler is reported',async()=>{
 const f=ioFixture();await f.io.readFile({files:[new Blob(['{}'])],value:'qa.json'},async()=>{throw Error('handler failure');});
 assert.deepEqual(f.notices,[['Import failed: handler failure',true]]);
});
test('Primary clipboard gets exact message',async()=>{
 let copied;const f=ioFixture({writeText:async text=>{copied=text;}});const t=f.e('share');t.value='Trade\nmessage';
 await f.io.copyField(t,()=>assert.fail('fallback used'));assert.equal(copied,t.value);assert.deepEqual(f.notices,[['Trade message copied.']]);
});
test('Legacy clipboard success restores focus and removes temporary field',async()=>{
 const f=ioFixture({writeText:async()=>{throw Error('denied');}}),t=f.e('share'),button=f.e('copy');t.value='QA';button.focus();let temp;
 f.document.execCommand=cmd=>{assert.equal(cmd,'copy');temp=f.document.activeElement;assert.equal(temp.value,'QA');assert.equal(temp.selected,true);return true;};
 await f.io.copyField(t,()=>assert.fail('manual fallback'));assert.equal(f.document.activeElement,button);assert.equal(temp.isConnected,false);
});
test('Manual clipboard fallback focuses and selects original field',async()=>{
 const f=ioFixture(),t=f.e('share');t.value='QA';let shown=false,temp;f.document.execCommand=()=>{temp=f.document.activeElement;return false;};
 await f.io.copyField(t,()=>{shown=true;});assert.ok(shown&&t.selected&&!temp.isConnected);assert.equal(f.document.activeElement,t);assert.match(f.notices[0][0],/^Message selected/);
});
test('Theme persistence, label and error without reverting visual choice',()=>{
 const f=fixture(),saved=new Map();let fail=false;
 const p=createPreferences({...f,getStorage:()=>({setItem(k,v){if(fail)throw Error();saved.set(k,v);}})});
 p.bindTheme();assert.equal(f.e('theme-toggle').attributes.get('aria-pressed'),'true');f.e('theme-toggle').fire('click');
 assert.equal(saved.get(T),'light');assert.equal(f.e('theme-toggle').title,'Switch to dark mode');
 fail=true;f.e('theme-toggle').fire('click');assert.equal(f.document.documentElement.dataset.theme,'dark');assert.equal(saved.get(T),'light');assert.equal(f.notices[0][1],true);
});
test('Nickname load, normalization, blur and removal',()=>{
 const f=fixture(),saved=new Map([[N,'  QA  Žiga ']]);let changes=0;
 const p=createPreferences({...f,getStorage:()=>({getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)}),onCollectorChange:()=>changes++});
 p.bindCollector();assert.equal(f.e('collector-name').value,'QA Žiga');f.e('collector-name').value='  New  Name  ';f.e('collector-name').fire('input');f.e('collector-name').fire('blur');
 assert.equal(p.collectorName,'New Name');assert.equal(f.e('collector-name').value,'New Name');assert.equal(saved.get(N),'New Name');f.e('collector-name').value=' ';f.e('collector-name').fire('input');assert.equal(saved.has(N),false);assert.equal(changes,2);
});
test('Unavailable nickname storage preserves in-memory preference',()=>{
 const f=fixture();let changes=0;const p=createPreferences({...f,getStorage:()=>{throw Error();},onCollectorChange:()=>changes++});
 p.bindCollector();f.e('collector-name').value=' QA ';f.e('collector-name').fire('input');assert.equal(p.collectorName,'QA');assert.equal(changes,1);
});
test('Feedback information expiry, error persistence and clearing',()=>{
 const f=fixture(),feedback=createFeedback({...f,window:{addEventListener(){}}}),notice=f.e('notice');
 feedback.notify('Info');assert.equal(notice.hidden,false);assert.equal([...f.timers.values()][0].ms,3500);
 feedback.notify('Error',true);assert.equal(f.timers.size,0);assert.ok(notice.classes.has('error'));
 feedback.notify('New info');[...f.timers.values()][0].fn();assert.equal(notice.hidden,true);assert.equal(notice.classes.has('error'),false);
 feedback.notify('');assert.equal(notice.hidden,true);
});
test('Scrollable notice is focusable and storage recovery state renders',()=>{
 const f=fixture();let resize;const feedback=createFeedback({...f,window:{addEventListener(_,fn){resize=fn;}}}),notice=f.e('notice');
 notice.scrollHeight=200;feedback.notify('Long',true);assert.equal(notice.tabIndex,0);notice.clientHeight=200;resize();
 feedback.renderStorageStatus({message:'Not saved',warningVisible:true,recoveryVisible:false});
 assert.equal(f.e('save-state').textContent,'Not saved');assert.equal(f.e('storage-warning').hidden,false);assert.equal(f.e('storage-recovery').hidden,true);
 feedback.renderStorageStatus({message:'Recovery',warningVisible:false,recoveryVisible:true});assert.equal(f.e('storage-warning').textContent,'');assert.equal(f.e('storage-recovery').hidden,false);
});

test('Nickname refresh uses current storage, including removal and clear, without writing back',()=>{
 const f=fixture(),events=new Map(),saved=new Map([[N,'One']]);
 const p=createPreferences({...f,getStorage:()=>({getItem:k=>saved.get(k)}),onCollectorChange:()=>{}});
 p.bindCollector({addEventListener:(key,handler)=>events.set(key,handler)});
 saved.set(N,'Two');
 events.get('storage')({key:N,newValue:'Outdated'});
 assert.equal(f.e('collector-name').value,'Two');
 saved.delete(N);events.get('storage')({key:null});
 assert.equal(p.collectorName,'');
 for(const event of ['focus','pageshow']){
  saved.set(N,event);events.get(event)();assert.equal(p.collectorName,event);
 }
 saved.clear();assert.equal(p.refreshCollectorName(),'');
 assert.equal(f.e('collector-name').value,'');
});

test('Failed reads omit cached nicknames and failed removal cannot restore the old name on export',()=>{
 const f=fixture();let blocked=false;
 const p=createPreferences({...f,getStorage:()=>({getItem(){if(blocked)throw Error();return 'Old';},removeItem(){throw Error();}}),onCollectorChange:()=>{}});
 p.bindCollector();blocked=true;assert.equal(p.refreshCollectorName(),'');
 blocked=false;assert.equal(p.refreshCollectorName(),'Old');
 f.e('collector-name').value='';f.e('collector-name').fire('input');
 assert.match(f.notices.at(-1)[0],/only to this tab/);
 assert.equal(f.notices.at(-1)[1],true);
 assert.equal(p.refreshCollectorName(),'');
});
