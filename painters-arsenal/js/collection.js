import {cards,records,resolveLegacyCardId} from './catalogue.js?v=2';
import {MAX,validObject} from './domain-utils.js?v=1';

// Backup v1 validation stays independent of browser storage and DOM.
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

function createCollection(){
 let counts=Object.create(null);
 const count=id=>counts[id]||0;
 const spare=id=>Math.max(0,count(id)-1);
 const hasCopies=()=>Object.keys(counts).length>0;
 function snapshot(){return {type:'painters-arsenal-collection',version:1,counts:{...counts}};}
 function replaceCounts(next){
  // Validate and defensively copy before changing the current collection.
  counts=parseBackup({type:'painters-arsenal-collection',version:1,counts:next});
 }
 function edit(id,action,checked){
  if(!records.has(id))return false;
  const n=count(id);
  const next=Math.max(0,Math.min(MAX,action==='check'?(checked?Math.max(n,1):0):n+(action==='plus'?1:-1)));
  if(next)counts[id]=next;else delete counts[id];
  return true;
 }
 function stats(){
  const owned=cards.filter(c=>count(c.id)>0).length;
  return {owned,missing:cards.length-owned,spares:cards.reduce((s,c)=>s+spare(c.id),0),total:cards.reduce((s,c)=>s+count(c.id),0)};
 }
 return Object.freeze({count,spare,hasCopies,snapshot,replaceCounts,edit,stats});
}

export {createCollection,parseBackup};
