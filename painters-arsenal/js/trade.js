import {cards,records,tradeLabel} from './catalogue.js?v=3';
import {MAX,validObject,cleanCollectorName} from './domain-utils.js?v=1';

const spare=(count,id)=>Math.max(0,count(id)-1);
function readExportMetadata(data){const collectorName=cleanCollectorName(data.collectorName);const raw=data.exportedAt;const exportedAt=typeof raw==='string'&&raw.length<=30&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(raw)&&Number.isFinite(Date.parse(raw))?raw:null;return {collectorName,exportedAt};}
function tradeData(count){return {type:'painters-arsenal-trade',version:3,wanted:cards.filter(c=>count(c.id)===0).map(c=>c.id),duplicates:Object.fromEntries(cards.filter(c=>spare(count,c.id)>0).map(c=>[c.id,spare(count,c.id)]))};}
function formatTradeMessage(data,collectorName){
 const wanted=data.wanted.map(id=>({card:records.get(id)})),dupes=cards.filter(c=>data.duplicates[c.id]).map(c=>({card:c,amount:'×'+data.duplicates[c.id]}));
 const spares=Object.values(data.duplicates).reduce((s,n)=>s+n,0);
 return ['Painters Arsenal - looking to trade!'+(collectorName?' ('+collectorName+')':''),'','DUPLICATES ('+spares+(spares===1?' spare copy)':' spare copies)'),...(dupes.length?dupes.map(({card,amount})=>'- '+tradeLabel(card)+' '+amount):['- None']),'','WANTED ('+wanted.length+(wanted.length===1?' card)':' cards)'),...(wanted.length?wanted.map(({card})=>'- '+tradeLabel(card)):['- None']),'','Let me know if you have a match.'].join('\n');
}
function matchTrade(peer,count){
 const receive=cards.filter(c=>count(c.id)===0&&peer.duplicates.has(c.id)).map(c=>({card:c,amount:peer.duplicates.get(c.id)+' available'}));
 const give=cards.filter(c=>spare(count,c.id)>0&&peer.wanted.has(c.id)).map(c=>({card:c,amount:spare(count,c.id)+' available'}));
 return {receive,give};
}
function parseTrade(data){if(!validObject(data)||data.type!=='painters-arsenal-trade'||data.version!==3||!Array.isArray(data.wanted)||!validObject(data.duplicates))throw Error('Not a supported trade list (version 3). Ask the collector to export a new trade list using the updated app.');const wanted=new Set(),duplicates=new Map();for(const id of data.wanted){if(typeof id!=='string'||!records.has(id)||wanted.has(id))throw Error('Unknown or repeated wanted card ID.');wanted.add(id);}for(const [id,n] of Object.entries(data.duplicates)){if(!records.has(id)||wanted.has(id)||!Number.isSafeInteger(n)||n<1||n>=MAX)throw Error('Invalid duplicate entry: '+id);duplicates.set(id,n);}return {wanted,duplicates,...readExportMetadata(data)};}
function parseTradeMessage(input){
 // Accept earlier copied lists with British spelling as well as printed titles.
 const normalize=value=>value.replace(/\bArmour\b/gi,'Armor').normalize('NFKC').replace(/\s+/g,' ').trim().toLowerCase();
 const lines=input.replace(/^\uFEFF/,'').split(/\r\n?|\n/).map(line=>{
  let t=line.trim().replace(/^(?:>\s*)+/,'').replace(/\\([\\_*~`|>])/g,'$1').trim();
  if(t.startsWith('**')&&t.endsWith('**'))t=t.slice(2,-2).trim();
  return t;
 }).filter(Boolean);
 if(/^```(?:[a-z0-9_-]+)?$/i.test(lines[0]||'')&&lines[lines.length-1]==='```'){lines.shift();lines.pop();}
 const greeting=(lines.shift()||'').match(/^Painters Arsenal\s*[-–—]\s*looking to trade!\s*(?:\((.*)\))?$/i);
 if(!greeting)throw Error('Paste a complete Painters Arsenal trade message, or valid trade JSON.');
 const collectorName=cleanCollectorName(greeting[1]);
 const payload={type:'painters-arsenal-trade',version:3,wanted:[],duplicates:Object.create(null)};
 if(collectorName)payload.collectorName=collectorName;
 const lookup=new Map();
 for(const card of cards){
  const names=card.artist?[card.name+' by '+card.artist,...['—','–','-'].map(d=>card.name+' '+d+' '+card.artist)]:[card.name+' (artist not listed)',...['—','–','-'].map(d=>card.name+' '+d+' Artist not listed')];
  for(const name of names){const key=normalize(name);if(!lookup.has(key))lookup.set(key,new Set());lookup.get(key).add(card.id);}
 }
 let section='',expectedDup=null,expectedWanted=null,none=false,finished=false;
 const seen=new Set();
 for(const line of lines){
  if(finished)throw Error('Unexpected text after the trade message.');
  if(/^Let me know if you have a match\.$/i.test(line)){if(section!=='wanted')throw Error('Trade message is missing the WANTED section.');finished=true;continue;}
  const heading=line.replace(/\*\*/g,'').trim();
  const dup=heading.match(/^DUPLICATES\s*\((\d+)\s+spare\s+cop(?:y|ies)\)$/i);
  const wanted=heading.match(/^WANTED\s*\((\d+)\s+cards?\)$/i);
  if(dup||wanted){
   if(dup){if(section)throw Error('Unexpected or repeated DUPLICATES section.');section='duplicates';expectedDup=Number(dup[1]);}
   else{if(section!=='duplicates')throw Error('Missing or repeated trade section.');section='wanted';expectedWanted=Number(wanted[1]);}
   none=false;continue;
  }
  const item=line.match(/^[-*•]\s+(.+)$/);
  if(!section||!item)throw Error('Unrecognised trade message line: '+line.slice(0,120));
  let title=item[1].trim();
  const currentCount=section==='duplicates'?Object.keys(payload.duplicates).length:payload.wanted.length;
  if(/^none$/i.test(title)){if(none||currentCount)throw Error('A section marked None cannot contain cards.');none=true;continue;}
  if(none)throw Error('A section marked None cannot contain cards.');
  let quantity=0;
  if(section==='duplicates'){
   const match=title.match(/^(.+?)\s+[×x]\s*(\d+)$/i);
   if(!match)throw Error('Missing spare quantity: '+title.slice(0,120));
   title=match[1];quantity=Number(match[2]);
   if(!Number.isSafeInteger(quantity)||quantity<1||quantity>=MAX)throw Error('Invalid spare quantity: '+title.slice(0,120));
  }
  const ids=lookup.get(normalize(title));
  if(!ids||ids.size!==1)throw Error('Unknown or ambiguous card/artist: '+title.slice(0,120));
  const id=[...ids][0];
  if(seen.has(id))throw Error('Repeated or conflicting card: '+title.slice(0,120));
  seen.add(id);
  if(section==='duplicates')payload.duplicates[id]=quantity;else payload.wanted.push(id);
 }
 if(expectedDup===null||expectedWanted===null)throw Error('The message must include both DUPLICATES and WANTED sections.');
 const total=Object.values(payload.duplicates).reduce((a,b)=>a+b,0);
 if(total!==expectedDup||payload.wanted.length!==expectedWanted)throw Error('Trade message totals do not match the listed cards. Copy the full message and try again.');
 return {...parseTrade(payload),source:'message'};
}
function parseTradeInput(input){
 const value=input.trim();
 if(!value)throw Error('Paste a trade message or JSON first.');
 if(value.length>1024*1024)throw Error('Trade input is too large (maximum 1 MB).');
 const raw=value.replace(/^```(?:json)?\s*\n([\s\S]*?)\n```\s*$/i,'$1').trim();
 if(raw.startsWith('{')||raw.startsWith('['))return parseTrade(JSON.parse(raw));
 return parseTradeMessage(value);
}

export {tradeData,formatTradeMessage,matchTrade,parseTrade,parseTradeMessage,parseTradeInput};
