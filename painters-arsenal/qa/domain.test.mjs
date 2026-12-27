import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {cards,records,groups,indexById,resolveLegacyCardId,filterCatalogue} from '../js/catalogue.js?v=3';
import {MAX,cleanCollectorName,validObject} from '../js/domain-utils.js?v=1';
import {tradeData,formatTradeMessage,matchTrade,parseTrade,parseTradeInput} from '../js/trade.js?v=4';

const first=cards[0].id,second=cards[1].id,third=cards[2].id;
const countFrom=counts=>id=>counts[id]||0;
const trade=(wanted=[],duplicates={})=>({type:'painters-arsenal-trade',version:3,wanted,duplicates});
const normalize=parsed=>({wanted:[...parsed.wanted],duplicates:[...parsed.duplicates],collectorName:parsed.collectorName,exportedAt:parsed.exportedAt});
test('catalogue data, order, group slots and index mapping match the approved v1.0.0 fingerprint',()=>{
 // Map the five corrected titles back for comparison with the frozen v1.0.0 data.
 const original=cards.map(c=>c.id.includes('-armour--')?{...c,name:c.name.replace(/Armor$/,'Armour')}:c);
 const sha=createHash('sha256').update(JSON.stringify({cards:original,groups,index:[...indexById]})).digest('hex');
 assert.equal(sha,'76510bbf939090e69bcb1c3907193359596b1364c5903a7546a0f0708fa55e20');
 assert.equal(cards.length,60);assert.equal(records.size,60);assert.equal(groups.length,24);
 assert.equal(new Set(cards.map(c=>c.id)).size,60);
 cards.forEach((card,i)=>{assert.equal(indexById.get(card.id),i+1);assert.equal(records.get(card.id),card);});
});
test('legacy aliases preserve stable IDs; other IDs are unchanged',()=>{
 assert.equal(resolveLegacyCardId('quick-purple-skin--unverified'),'purple-skin--angel-giraldez');
 assert.equal(resolveLegacyCardId('quick-pale-skin--unverified'),'pale-skin--angel-giraldez');
 for(const card of cards)assert.equal(resolveLegacyCardId(card.id),card.id);
 assert.equal(resolveLegacyCardId('no-such-card'),'no-such-card');
});
test('catalogue default fallback, query, artist and all status intersections',()=>{
 const count=countFrom({[first]:3,[second]:1});
 const filter=(query='',selected='all',status='all')=>filterCatalogue({query,selected,status,count});
 assert.deepEqual(filter().matching,cards);assert.equal(filter().filtered,false);
 assert.equal(filter('unknown-nonexistent').matching.length,0);
 assert.deepEqual(filter('','all','duplicate').matching.map(c=>c.id),[first]);
 assert.deepEqual(filter('','all','owned').matching.map(c=>c.id),[first,second]);
 assert.equal(filter('','all','missing').matching.length,58);
 const card=cards.find(c=>c.name==='Basic Fur'),group=groups.find(g=>g.id!=='base'&&g.slots.flat().includes(card.id));
 assert.deepEqual(filter('basic fur',group.id).matching.map(c=>c.id),[card.id]);
 assert.equal(filter('basic fur',group.id,'owned').matching.length,0);
 assert.deepEqual(filter('','unknown').matching,cards);
});
test('trade payload: empty, partial, fully owned and maximum ownership',()=>{
 assert.deepEqual(tradeData(()=>0),trade(cards.map(c=>c.id),{}));
 const partial=tradeData(countFrom({[first]:3,[second]:1}));
 assert.equal(partial.wanted.length,58);assert.deepEqual(partial.duplicates,{[first]:2});
 assert.deepEqual(tradeData(()=>1),trade());
 const max=tradeData(()=>MAX);assert.equal(max.wanted.length,0);assert.equal(Object.keys(max.duplicates).length,60);assert(Object.values(max.duplicates).every(n=>n===MAX-1));
});
test('trade metadata sanitation and valid export timestamps',()=>{
 const parsed=parseTrade({...trade([first],{[second]:2}),collectorName:'  QA\u0000  Žiga ',exportedAt:'2026-12-21T11:00:00Z'});
 assert.deepEqual(normalize(parsed),{wanted:[first],duplicates:[[second,2]],collectorName:'QA Žiga',exportedAt:'2026-12-21T11:00:00Z'});
 assert.equal(cleanCollectorName('a'.repeat(50)).length,40);
 assert.equal(cleanCollectorName(123),'');
 assert.equal(parseTrade({...trade(),exportedAt:'invalid'}).exportedAt,null);
 assert.equal(validObject([]),false);assert.equal(validObject(null),false);
});
test('JSON v3 invalid identity, duplicate, overlap and quantities are rejected',()=>{
 for(const bad of [null,[],{...trade(),version:2},trade(['unknown']),trade([first,first]),trade([first],{[first]:1}),trade([],{unknown:1}),trade([],{[second]:0}),trade([],{[second]:MAX}),trade([],{[second]:1.5}),trade([],{[second]:'1'}),{...trade(),duplicates:[]}]){
  assert.throws(()=>parseTrade(bad),Error);
 }
});
test('text generated from a collection round-trips with nickname and exact spare counts',()=>{
 const data=tradeData(countFrom({[first]:3,[second]:1}));
 const message=formatTradeMessage(data,'QA Žiga');
 assert(message.startsWith('Painters Arsenal - looking to trade! (QA Žiga)\n\nDUPLICATES (2 spare copies)\n'));
 assert(message.includes(' ×2\n'));assert(message.includes('WANTED (58 cards)'));
 const p=parseTradeInput(message);
 assert.deepEqual([...p.wanted],data.wanted);assert.deepEqual(Object.fromEntries(p.duplicates),data.duplicates);assert.equal(p.collectorName,'QA Žiga');assert.equal(p.source,'message');
});
test('singular trade headings round-trip and legacy plurals still import',()=>{
 const data=tradeData(id=>id===first?0:id===second?2:1);
 const message=formatTradeMessage(data,'');
 assert(message.includes('DUPLICATES (1 spare copy)'));
 assert(message.includes('WANTED (1 card)'));
 const legacy=message.replace('1 spare copy','1 spare copies').replace('1 card)','1 cards)');
 for(const input of [message,legacy]){
  const result=parseTradeInput(input);
  assert.deepEqual([...result.wanted],[first]);
  assert.deepEqual(Object.fromEntries(result.duplicates),{[second]:1});
 }
});
test('quoted, fenced text, JSON and fenced JSON trade messages parse equivalently',()=>{
 const data=tradeData(countFrom({[first]:2,[second]:1})),message=formatTradeMessage(data,'');
 const expected=normalize(parseTradeInput(message));
 assert.deepEqual(normalize(parseTradeInput('> '+message.replaceAll('\n','\n> '))),expected);
 assert.deepEqual(normalize(parseTradeInput('\uFEFF```text\n'+message+'\n```')),expected);
 assert.deepEqual(normalize(parseTradeInput(JSON.stringify(data))),expected);
 assert.deepEqual(normalize(parseTradeInput('```json\n'+JSON.stringify(data)+'\n```')),expected);
});
test('empty sections and maximum valid duplicate quantity are preserved',()=>{
 const full=tradeData(()=>1),fullMessage=formatTradeMessage(full,'');
 assert(fullMessage.includes('DUPLICATES (0 spare copies)\n- None'));
 assert(fullMessage.includes('WANTED (0 cards)\n- None'));
 assert.deepEqual(normalize(parseTradeInput(fullMessage)),normalize(parseTrade(full)));
 const max=tradeData(id=>id===first?MAX:1);assert.deepEqual(normalize(parseTradeInput(formatTradeMessage(max,''))),normalize(parseTrade(max)));
});
test('invalid text, total mismatch, repeated section, malformed JSON and oversize inputs reject',()=>{
 const message=formatTradeMessage(tradeData(countFrom({[first]:3,[second]:1})),'');
 for(const value of ['', 'not a trade message','{bad-json', 'x'.repeat(1024*1024+1),message.replace('DUPLICATES (2','DUPLICATES (3'),message.replace('WANTED (58','WANTED (59'),message.replace(' ×2',' ×0'),message.replace('WANTED (58 cards)','DUPLICATES (58 spare copies)'),message+'\nunexpected'])assert.throws(()=>parseTradeInput(value),Error);
});
test('reciprocal matching distinguishes spare and owned copies, and recomputes on updates',()=>{
 const peer=parseTrade(trade([first,second],{[third]:4}));
 const counts={[first]:3,[second]:1};
 const match=matchTrade(peer,countFrom(counts));
 assert.deepEqual(match.receive,[{card:records.get(third),amount:'4 available'}]);assert.deepEqual(match.give,[{card:records.get(first),amount:'2 available'}]);
 const next=matchTrade(peer,countFrom({...counts,[first]:1,[third]:1}));
 assert.deepEqual(next,{receive:[],give:[]});assert.deepEqual(counts,{[first]:3,[second]:1});
});

test('British and American title searches respect artist, ownership and spares',()=>{
 const count=cardId=>({'Blue Armor':2,'Alien Blue Armor':1,'Colourful Leather':0}[records.get(cardId).name]??0);
 const names=(query,selected='base',status='all')=>filterCatalogue({query,selected,status,count}).matching.map(c=>c.name);
 const allArmour=['Alien Blue Armor','Blue Armor','Metal Armor','NMM Golden Armor','Worn Armor','Yellow Armor'];
 for(const query of ['armor','armour','armou'])assert.deepEqual(names(query),allArmour);
 for(const query of ['blue armor','Blue Armour','BLUE ARMOR','color','colour','colorful leather','colourful leather','colou']){
  const expected=query.toLowerCase().startsWith('blue')?allArmour.slice(0,2):query.includes('leather')?['Colourful Leather']:['Colourful Leather','Wooden Shield'];
  for(const group of groups){
   for(const status of ['all','owned','missing','duplicate']){
    const wanted=expected.filter(name=>{
     const card=cards.find(c=>c.name===name);
     const n=count(card.id);
     return group.slots.flat().includes(card.id)&&({all:true,owned:n>0,missing:n===0,duplicate:n>1})[status];
    });
    assert.deepEqual(names(query,group.id,status),wanted,[query,group.id,status].join(' / '));
   }
  }
 }
});

test('printed Armor titles preserve IDs and accept old copied trade lists',()=>{
 const ids=cards.filter(c=>c.id.includes('-armour--')).map(c=>c.id);
 assert.equal(ids.length,5);
 for(const id of ids){
  const payload=tradeData(countFrom({[id]:2}));
  const message=formatTradeMessage(payload,'Alex');
  assert.match(message,/Armor by /);
  assert.doesNotMatch(message,/Armour/);
  const old=message.replace(/Armor by /g,'Armour by ').replace('Blue Armour by Lillegend','Blue Armor by Lillegend');
  assert.deepEqual(normalize(parseTradeInput(old)),normalize(parseTradeInput(message)));
  assert.equal(parseTradeInput(old).duplicates.get(id),1);
 }
});
