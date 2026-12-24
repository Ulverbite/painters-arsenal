import {tradeData,parseTrade,parseTradeInput} from './trade.js?v=3';
import {parseBackup} from './collection.js?v=2';
import {STORAGE} from './storage.js?v=2';

function createInteractions({document,window,collection,storage,renderer,feedback,io,preferences,getPeer,setPeer}){
 const $=id=>document.getElementById(id);
 const {count,snapshot}=collection;
 const {refreshStored,editCount,restoreCollection}=storage;
 const {render,renderCatalogue,renderCompare}=renderer;
 const {notify}=feedback;
 const {downloadText,exportFile,readFile}=io;
 function switchTab(tab){for(const b of document.querySelectorAll('[data-tab]')){const active=b.dataset.tab===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$(b.dataset.tab).hidden=!active;}notify('');}
 function bind(){
  document.addEventListener('click',e=>{const b=e.target.closest('button[data-action][data-card]');if(!b||b.disabled)return;const {card,action}=b.dataset;editCount(card,action);});
  $('sets').addEventListener('change',e=>{const b=e.target;if(b.dataset.action==='check')editCount(b.dataset.card,'check',b.checked);});
  $('search').addEventListener('input',renderCatalogue);$('set-filter').addEventListener('change',renderCatalogue);$('status-filter').addEventListener('change',renderCatalogue);
  for(const b of document.querySelectorAll('[data-tab]')){b.addEventListener('click',()=>switchTab(b.dataset.tab));b.addEventListener('keydown',e=>{const tabs=[...document.querySelectorAll('[data-tab]')];let i=tabs.indexOf(b);if(e.key==='ArrowRight')i=(i+1)%tabs.length;else if(e.key==='ArrowLeft')i=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();switchTab(tabs[i].dataset.tab);tabs[i].focus();});}
  $('backup').onclick=()=>{refreshStored();render();if(storage.issue==='unreadable'&&!storage.unsaved){notify('Use Download original data in the recovery notice to save the unreadable collection, or Restore a valid backup.',true);return;}exportFile(snapshot(),'collection',preferences.refreshCollectorName());};
  $('download-recovery').onclick=()=>{if(storage.recoveryRaw!==null)downloadText(storage.recoveryRaw,'painters-arsenal-recovery-'+Date.now()+'.json');};
  $('reset-recovery').onclick=()=>restoreCollection(Object.create(null),true);$('restore').onclick=()=>$('backup-file').click();$('backup-file').onchange=()=>readFile($('backup-file'),data=>restoreCollection(parseBackup(data)),'Restore failed: ');
  $('export-trade').onclick=()=>exportFile(tradeData(count),'trade',preferences.refreshCollectorName());
  function copyTradeMessage(){
   preferences.refreshCollectorName();
   return io.copyField($('share-text'),()=>switchTab('compare'));
  }
  $('copy-share').onclick=copyTradeMessage;
  $('import-trade').onclick=()=>$('trade-file').click();$('trade-file').onchange=()=>readFile($('trade-file'),data=>{setPeer(parseTrade(data));$('other-trade-input').value=JSON.stringify(data,null,2);renderCompare();notify('Trade list imported. Your collection is unchanged.');});$('clear-trade').onclick=()=>{setPeer(null);$('other-trade-input').value='';renderCompare();$('other-trade-input').focus();notify('Comparison cleared.');};
  for(const chip of document.querySelectorAll('.chip[data-status]')){chip.setAttribute('aria-pressed',String(chip.dataset.status==='all'));chip.addEventListener('click',()=>{$('status-filter').value=chip.dataset.status;for(const c of document.querySelectorAll('.chip[data-status]')){const active=c===chip;c.classList.toggle('is-active',active);c.setAttribute('aria-pressed',String(active));}renderCatalogue();});}
  $('btn-copy-quick-trade').onclick=copyTradeMessage;
  $('other-trade-input').addEventListener('input',()=>{if(getPeer()){setPeer(null);renderCompare();}});
  $('btn-run-compare').onclick=()=>{try{setPeer(parseTradeInput($('other-trade-input').value));renderCompare();notify('Trade list imported. Your collection is unchanged.');}catch(e){notify('Import failed: '+e.message,true);}};
  document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();switchTab('catalogue');window.scrollTo({top:0});});
 }
 function bindResponsiveSearch(){
  const compactSearch=window.matchMedia('(max-width: 820px)');
  function syncSearchPlaceholder(){
   $('search').placeholder=compactSearch.matches?'Search cards':'Search cards or artists...';
  }
  if(compactSearch.addEventListener)compactSearch.addEventListener('change',syncSearchPlaceholder);
  else if(compactSearch.addListener)compactSearch.addListener(syncSearchPlaceholder);
  syncSearchPlaceholder();
 }
 function bindStorageSync(){window.addEventListener('storage',e=>{if(e.key===STORAGE||e.key===null){refreshStored();render();}});}
 return Object.freeze({bind,bindResponsiveSearch,bindStorageSync,switchTab});
}
export {createInteractions};
