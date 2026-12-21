import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as C from '../js/catalogue.js?v=1';
import * as T from '../js/trade.js?v=1';
if(!process.argv[2])throw Error('Usage: node qa/compare-baseline.mjs /path/to/phase-1-app.js');
const bytes=fs.readFileSync(process.argv[2]);
const blob=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
assert.equal(blob,'bd7f433028c718174314709a7be8ec997ff46bc6','Use the exact phase 1 app.js Git blob');
const old=bytes.toString('utf8');
const line=(prefix)=>old.split('\n').find(l=>l.startsWith(prefix));
const segment=(a,b)=>old.slice(old.indexOf(a),old.indexOf(b,old.indexOf(a)));
const share=line(" $('share-text').value=").trim().replace("$('share-text').value=","return ").slice(0,-1);
const oldRenderCatalogue=line('function renderCatalogue()');
const filter=oldRenderCatalogue.slice(oldRenderCatalogue.indexOf('const g=groups.find'),oldRenderCatalogue.indexOf('const fragment='));
const oldCompare=line('function renderCompare()');
const matches=oldCompare.slice(oldCompare.indexOf('const receive=cards.filter'),oldCompare.indexOf("$('trade-info').textContent='Trade list loaded"));
const legacy=vm.runInNewContext(segment('// Titles are deliberately','const STORAGE=')+[
 line('function cleanCollectorName('),line('function readExportMetadata('),line('const MAX='),line('const validObject='),line('const label='),line('const tradeLabel='),line('const indexById='),
 'let counts={};const count=id=>counts[id]||0;const spare=id=>Math.max(0,count(id)-1);',line('function stats('),line('function statusMatch('),line('function tradeData('),segment('function parseTrade(data)','function renderCompare()'),
 'function formatTradeMessage(data,collectorName){const wanted=data.wanted.map(id=>({card:records.get(id)})),dupes=cards.filter(c=>data.duplicates[c.id]).map(c=>({card:c,amount:"×"+data.duplicates[c.id]}));'+share+'}',
 'function matchTrade(peer){'+matches+'return {receive,give};}',
 'function filterCatalogue({query,selected,status}){'+filter+'return {matching,filtered:!!query||status!=="all"||g.id!=="base"};}',
 '({cards,groups,indexById,tradeData,formatTradeMessage,parseTradeInput,parseTrade,matchTrade,filterCatalogue, setCounts:c=>counts=c})'
 ].join('\n'));
const canon=v=>JSON.stringify(v,(_k,val)=>Object.prototype.toString.call(val)==='[object Set]'?[...val]:Object.prototype.toString.call(val)==='[object Map]'?[...val]:val);
const eq=(a,b,where)=>assert.equal(canon(a),canon(b),where);
eq(C.cards,legacy.cards,'catalogue contents & IDs');eq(C.groups,legacy.groups,'group contents');eq(C.indexById,legacy.indexById,'index mapping');
const fingerprint=createHash('sha256').update(canon({cards:legacy.cards,groups:legacy.groups,index:[...legacy.indexById]})).digest('hex');
console.log('catalogue baseline fingerprint:',fingerprint,'cards:',C.cards.length,'groups:',C.groups.length);
let filterCases=0,tradeCases=0;
for(let pattern=0;pattern<24;pattern++){
 const counts=Object.fromEntries(C.cards.map((c,i)=>[c.id,pattern===0?0:pattern===1?1:pattern===2?999999:(i*17+pattern*11+i*pattern)%8]));
 const count=id=>counts[id]||0;legacy.setCounts(counts);
 for(const selected of [...C.groups.map(g=>g.id),'all','nonexistent'])for(const status of ['all','owned','missing','duplicate'])for(const query of ['','blue','basic','angel','green','quick','unknown']){
 const input={query,selected,status,count};eq(C.filterCatalogue(input),legacy.filterCatalogue(input),'filter '+JSON.stringify({pattern,selected,status,query}));filterCases++;
 }
 let actual=T.tradeData(count),expected=legacy.tradeData();eq(actual,expected,'trade export');
 for(const name of ['','QA Žiga']){
 let msg=T.formatTradeMessage(actual,name);eq(msg,legacy.formatTradeMessage(expected,name),'trade message');eq(T.parseTradeInput(msg),legacy.parseTradeInput(msg),'message parse');eq(T.parseTradeInput('> '+msg.replaceAll('\n','\n> ')),legacy.parseTradeInput('> '+msg.replaceAll('\n','\n> ')),'quoted parse');tradeCases+=3;
 }
 let peers=Object.fromEntries(C.cards.map((c,i)=>[c.id,(i*3+pattern*5)%9]));const peer=T.tradeData(id=>peers[id]||0);const withMetadata={...peer,collectorName:'  QA   Žiga ',exportedAt:'2026-12-21T11:00:00Z'};
 const parsed=T.parseTrade(withMetadata),expectedParsed=legacy.parseTrade(withMetadata);eq(parsed,expectedParsed,'peer parse');eq(T.matchTrade(parsed,count),legacy.matchTrade(expectedParsed),'reciprocal match');tradeCases+=3;
}
console.log('Equivalent filter scenarios:',filterCases,'trade scenarios/assertions:',tradeCases);
