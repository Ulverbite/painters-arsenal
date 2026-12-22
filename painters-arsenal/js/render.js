import {cards,records,groups,indexById,label,filterCatalogue} from './catalogue.js?v=1';
import {MAX} from './domain-utils.js?v=1';
import {tradeData,formatTradeMessage,matchTrade} from './trade.js?v=2';

// Presentation only: reads the collection and current comparison, never persists them.
function createRenderer({document,collection,getPeer,getCollectorName}){
 const $=id=>document.getElementById(id);
 const {count,spare,stats}=collection;
 const plural=(n,s)=>n===1?s:s+'s';
 function renderStats(){const s=stats(),pct=Math.round(s.owned/cards.length*100);$('owned-stat').textContent=s.owned;$('stat-denom').textContent='/ '+cards.length;$('missing-stat').textContent=s.missing;$('spare-stat').textContent=s.spares;$('spare-label').textContent=s.spares===1?'Spare copy':'Spare copies';$('spare-stat').classList.toggle('is-spare',s.spares>0);$('stat-percent').textContent=pct+'%';$('total-stat').textContent=s.total+' physical '+plural(s.total,'card');$('progress-ring-circle').dataset.empty=String(s.owned===0);$('progress-ring-circle').style.strokeDashoffset=(2*Math.PI*22*(1-s.owned/cards.length)).toFixed(2);for(const opt of $('set-filter').options){if(opt.value==='all')continue;const g=groups.find(g=>g.id===opt.value);if(g){const ids=g.slots.flat(),owned=ids.filter(id=>count(id)>0).length;opt.textContent=g.name+' · '+owned+'/'+ids.length;}}}
 function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
 function stepperIcon(action){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');for(const [key,value] of Object.entries({width:'16',height:'16',viewBox:'0 0 16 16',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'}))svg.setAttribute(key,value);path.setAttribute('d',action==='plus'?'M8 3v10M3 8h10':'M3 8h10');svg.append(path);return svg;}
 function makeStepper(card){const n=count(card.id),step=node('div',undefined,'stepper');step.setAttribute('aria-label','Quantity for '+card.name);for(const [action,txt,disabled] of [['minus','−',n===0],['count',String(n),false],['plus','+',n===MAX]]){if(action==='count'){step.append(node('output',txt,'stepper-val'));continue;}const b=node('button',undefined,'stepper-btn');b.append(stepperIcon(action));b.type='button';b.disabled=disabled;b.dataset.action=action;b.dataset.card=card.id;b.setAttribute('aria-label',(action==='plus'?'Add copy of ':'Remove copy of ')+label(card));step.append(b);}return step;}
 function renderCard(card){const n=count(card.id),row=node('article',undefined,'recipe-card'+(n>0?' is-owned':'')),top=node('div',undefined,'recipe-card-top'),info=node('div',undefined,'recipe-info');info.append(node('h3',card.name,'recipe-title'),node('p',card.artist,'recipe-artist'));const status=node('span',n===0?'Missing':n===1?'Owned':'+'+spare(card.id)+' '+plural(spare(card.id),'spare'),'status-pill '+(n>1?'spare':n?'owned':'missing'));top.append(info,status);const bottom=node('div',undefined,'recipe-card-bottom'),index=node('label',undefined,'card-index'),check=node('input');check.type='checkbox';check.checked=n>0;check.dataset.card=card.id;check.dataset.action='check';check.setAttribute('aria-label','Own '+label(card));index.append(check,node('span','#'+String(indexById.get(card.id)).padStart(2,'0')));bottom.append(index,makeStepper(card));row.append(top,bottom);return row;}
 function renderCatalogue(){const container=$('sets'),query=$('search').value.trim().toLowerCase(),selected=$('set-filter').value,status=$('status-filter').value;
  const focus=document.activeElement;
  const key=container.contains(focus)&&focus.dataset.card
   ? {id:focus.dataset.card,action:focus.dataset.action,index:[...container.children].indexOf(focus.closest('.recipe-card'))}
   : null;
  const {matching,filtered}=filterCatalogue({query,selected,status,count});const fragment=document.createDocumentFragment();for(const c of matching)fragment.append(renderCard(c));if(!matching.length){const e=node('div','No matching recipe cards.','empty-state');e.style.gridColumn='1/-1';fragment.append(e);}container.replaceChildren(fragment);$('result').textContent=matching.length+' '+plural(matching.length,'card')+(filtered?' shown':'');
  if(!key)return;
  // A removed card's successor takes its index. At the end, use the previous card.
  const same=matching.findIndex(card=>card.id===key.id);
  const row=container.children[same>=0?same:Math.min(key.index,matching.length-1)];
  const controls=row?[...row.querySelectorAll('[data-card]:enabled')]:[];
  const target=controls.find(control=>control.dataset.action===key.action)||controls[0]||$('search');
  target.focus({preventScroll:true});
  const rect=target.getBoundingClientRect();
  const top=document.querySelector('.app-header').getBoundingClientRect().bottom;
  const bottom=document.documentElement.clientHeight;
  const panel=$('analytics-panel');
  const overlay=!panel.hidden&&panel.getBoundingClientRect();
  if(overlay&&rect.left<overlay.right&&rect.right>overlay.left){
   const covered=rect.top<overlay.bottom&&rect.bottom>overlay.top;
   if(covered||rect.top<top||rect.bottom>bottom){
    // Leave room for the focus outline while moving only as far as necessary.
    const delta=rect.top<top?rect.top-top-8:rect.bottom-overlay.top+8;
    document.defaultView.scrollBy(0,delta);
   }
  }else if(rect.top<top||rect.bottom>bottom){
   target.scrollIntoView({block:'center'});
  }
 }
 function fillList(id,items,empty){const list=$(id);list.replaceChildren();const match=id==='receive-list'||id==='give-list';if(!items.length){list.append(node('div',empty,match?'match-empty':'empty-state'));return;}for(const {card,amount} of items){if(match){list.append(node('span',card.name+(amount?' · '+amount:''),'match-chip'));continue;}const row=node('div',undefined,'compact-row'),info=node('div',undefined,'compact-row-info');info.append(node('div',card.name,'compact-row-title'),node('div',card.artist+(amount?' · '+spare(card.id)+' '+plural(spare(card.id),'spare'):''),'compact-row-artist'));row.append(info);if(id==='spares-list')row.append(makeStepper(card));else{const b=node('button',undefined,'btn btn-secondary');b.append(stepperIcon('plus'),document.createTextNode('Add'));b.type='button';b.dataset.action='plus';b.dataset.card=card.id;b.setAttribute('aria-label','Add copy of '+label(card));row.append(b);}list.append(row);}}
 function captureListFocus(list){const el=document.activeElement;if(!list.contains(el)||!el?.dataset?.card)return null;const rows=[...list.querySelectorAll('.compact-row')];return {card:el.dataset.card,action:el.dataset.action,index:rows.indexOf(el.closest('.compact-row'))};}
 function restoreListFocus(list,key){if(!key)return;const controls=[...list.querySelectorAll('button[data-card]')].filter(b=>!b.disabled);const exact=controls.find(b=>b.dataset.card===key.card&&b.dataset.action===key.action);const same=controls.find(b=>b.dataset.card===key.card);const rows=[...list.querySelectorAll('.compact-row')];const row=rows[Math.max(0,Math.min(key.index,rows.length-1))];const nearby=row&&[...row.querySelectorAll('button[data-card]')].find(b=>!b.disabled&&b.dataset.action===key.action)||row&&[...row.querySelectorAll('button[data-card]')].find(b=>!b.disabled);(exact||same||nearby||list).focus({preventScroll:true});}
 function renderTrade(){const wantedList=$('wanted-list'),sparesList=$('spares-list'),wantedFocus=captureListFocus(wantedList),sparesFocus=captureListFocus(sparesList);const data=tradeData(count),wanted=data.wanted.map(id=>({card:records.get(id)})),dupes=cards.filter(c=>data.duplicates[c.id]).map(c=>({card:c,amount:'×'+data.duplicates[c.id]}));$('wanted-heading').textContent=wanted.length;$('spares-heading').textContent=dupes.length;fillList('wanted-list',wanted,'No missing cards.');fillList('spares-list',dupes,'No spare copies yet.');restoreListFocus(wantedList,wantedFocus);restoreListFocus(sparesList,sparesFocus);
  const message=formatTradeMessage(data,getCollectorName());
  $('share-text').value=message;
  const warning=message.length>2000
   ? 'This message exceeds Discord’s standard 2,000-character limit. Use Export trade JSON in Compare trades to share the full list.'
   : '';
  for(const id of ['trade-length-warning','quick-trade-length-warning']){
   const notice=$(id);
   if(notice.textContent!==warning)notice.textContent=warning;
   notice.hidden=!warning;
  }
 }
 function renderCompare(){const peer=getPeer();const visible=!!peer;$('clear-trade').hidden=!visible;$('peer-identity').classList.toggle('is-empty',!peer||!peer.collectorName);$('peer-name').textContent=peer?(peer.collectorName||'Unnamed collector'):'No trader loaded';$('peer-export-date').textContent=peer?(peer.exportedAt?'Exported '+new Date(peer.exportedAt).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):(peer.source==='message'?'Imported from a trade message':'Export date unavailable.')):'Import JSON or paste a trade message to identify the trader.';if(!peer){$('trade-info').textContent='No trade list loaded.';$('match-they-count').textContent='0';$('match-i-count').textContent='0';fillList('receive-list',[],'No matching cards yet.');fillList('give-list',[],'No matching cards yet.');return;}const {receive,give}=matchTrade(peer,count),copies=[...peer.duplicates.values()].reduce((a,b)=>a+b,0);$('trade-info').textContent='Trade list loaded · '+peer.wanted.size+' wanted · '+peer.duplicates.size+' duplicate '+plural(peer.duplicates.size,'title')+' · '+copies+(copies===1?' spare copy':' spare copies')+'. Matches update as you edit your collection.';$('match-they-count').textContent=receive.length;$('match-i-count').textContent=give.length;fillList('receive-list',receive,'No matching cards.');fillList('give-list',give,'No matching cards.');}
 function render(){renderStats();renderCatalogue();renderTrade();renderCompare();}
 function populateArtistFilter(){
  for(const g of groups.filter(g=>g.id!=='base').sort((a,b)=>a.name.localeCompare(b.name,'en'))){const opt=node('option',g.name);opt.value=g.id;$('set-filter').append(opt);}
 }
 return Object.freeze({render,renderCatalogue,renderTrade,renderCompare,populateArtistFilter});
}
export {createRenderer};
