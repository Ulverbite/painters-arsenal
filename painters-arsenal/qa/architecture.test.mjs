import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';

const root=new URL('../',import.meta.url);
const moduleNames=['analytics.js',...readdirSync(new URL('js/',root)).filter(p=>p.endsWith('.js')).map(p=>'js/'+p)];
const source=new Map(moduleNames.map(p=>[p,readFileSync(new URL(p,root),'utf8')]));
const html=readFileSync(new URL('index.html',root),'utf8');
// Static import convention used by the unbundled app; not a general JavaScript parser.
const imports=code=>Array.from(code.matchAll(/^\s*import\s+[^;\n]*?\sfrom\s+['"]([^'"]+)['"]\s*;?/gm),m=>m[1]);
const resolve=(owner,spec)=>new URL(spec,new URL(owner,root));
const nameOf=url=>decodeURIComponent(url.pathname.slice(root.pathname.length));
const graph=new Map(moduleNames.map(p=>[p,imports(source.get(p)).map(spec=>nameOf(resolve(p,spec)))]));
const entry=Array.from(html.matchAll(/<script\b[^>]*type=["']module["'][^>]*src=["']([^"']+)["'][^>]*>/gi),m=>m[1]);

test('One cache-versioned module entry in index.html, with no external imports',()=>{
 assert.equal(entry.length,1);assert.match(entry[0],/^\.\/js\/app\.js\?v=\d+$/);
 for(const [owner,code] of source){
  for(const spec of imports(code)){
   assert.match(spec,/^\.\.?\/.+\.js\?v=\d+$/,owner+' imports '+spec);
   const target=resolve(owner,spec);
   assert.ok(target.href.startsWith(root.href),owner+' import escapes application');
   assert.ok(source.has(nameOf(target)),owner+' import target missing: '+spec);
  }
  assert.doesNotMatch(code,/\bimport\s*\(/,owner+' introduces a dynamic import; review architecture guard');
 }
});
test('Every runtime module is reachable from app.js, without circular imports',()=>{
 const visited=new Set(),active=new Set();
 function visit(p){assert.ok(!active.has(p),'Circular dependency: '+[...active,p].join(' -> '));if(visited.has(p))return;
  active.add(p);for(const q of graph.get(p))visit(q);active.delete(p);visited.add(p);
 }
 visit('js/app.js');assert.deepEqual([...visited].sort(),[...moduleNames].sort());
});
test('Every module uses exactly one URL version throughout the import graph',()=>{
 const versions=new Map();
 for(const [owner,code] of source)for(const spec of imports(code)){
  const target=resolve(owner,spec),name=nameOf(target),v=target.search;
  if(versions.has(name))assert.equal(v,versions.get(name),'Conflicting cache keys for '+name);
  versions.set(name,v);
 }
});
test('Domain, storage, presentation and entry-point dependency boundaries',()=>{
 const pure=['js/domain-utils.js','js/catalogue.js','js/collection.js','js/trade.js'];
 const domainLeaves=['js/domain-utils.js','js/catalogue.js'];
 const layers=new Map([
  ...domainLeaves.map(p=>[p,[]]),
  ...pure.filter(p=>!domainLeaves.includes(p)).map(p=>[p,domainLeaves]),
  ['js/storage.js',['js/catalogue.js','js/collection.js','js/domain-utils.js']],
  ['js/render.js',pure],['js/browser-io.js',pure],['js/preferences.js',pure],['js/feedback.js',[]],
  ['js/interactions.js',[...pure,'js/storage.js']],['analytics.js',[]],
  ['js/app.js',moduleNames.filter(p=>p!=='js/app.js')]
 ]);
 for(const [p,targets] of graph){
  assert.ok(layers.has(p),'Declare new module boundary: '+p);
  for(const q of targets)assert.ok(layers.get(p).includes(q),p+' -> '+q+' crosses its declared boundary');
 }
});
test('Domain and injected adapter modules import in a DOM-free Node environment',async()=>{
 assert.equal(typeof globalThis.document,'undefined');
 for(const p of moduleNames.filter(p=>p!=='js/app.js')){
  const mod=await import(new URL(p,root));assert.ok(Object.keys(mod).length>0,p+' exports an API');
 }
});
