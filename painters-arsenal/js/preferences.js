import {cleanCollectorName} from './domain-utils.js?v=1';

const COLLECTOR_STORAGE='painters-arsenal.collector-name.v1';
const THEME_STORAGE='painters-arsenal.theme.v1';

// The early-paint theme bootstrap remains in index.html. This owns runtime preferences.
function createPreferences({document,getStorage,notify,onCollectorChange}){
 const $=id=>document.getElementById(id);
 let collectorName='';
 // A failed local write must not bring back the previously saved name on export.
 let memoryOnly=false;
 function readCollectorName(){
  // If a saved name cannot be verified, omit it from shared data.
  try{return cleanCollectorName(getStorage().getItem(COLLECTOR_STORAGE));}catch(e){return '';}
 }
 function refreshCollectorName(){
  if(memoryOnly)return collectorName;
  const latest=readCollectorName();
  if(latest!==collectorName){
   collectorName=latest;
   $('collector-name').value=latest;
   onCollectorChange();
  }
  return collectorName;
 }
 function saveCollectorName(){
  collectorName=cleanCollectorName($('collector-name').value);
  try{
   if(collectorName)getStorage().setItem(COLLECTOR_STORAGE,collectorName);
   else getStorage().removeItem(COLLECTOR_STORAGE);
   if(memoryOnly)notify('Nickname preference saved.');
   memoryOnly=false;
  }catch(e){
   if(!memoryOnly)notify('Nickname change applies only to this tab. The previous name may still appear in other tabs or after reload.',true);
   memoryOnly=true;
  }
  onCollectorChange();
 }
 function bindCollector(window){
  collectorName=readCollectorName();
  $('collector-name').value=collectorName;
  window?.addEventListener('storage',event=>{
   if(event.key!==COLLECTOR_STORAGE&&event.key!==null)return;
   // Re-read storage instead of applying a potentially delayed event value.
   memoryOnly=false;
   refreshCollectorName();
  });
  window?.addEventListener('pageshow',refreshCollectorName);
  window?.addEventListener('focus',refreshCollectorName);
  $('collector-name').addEventListener('input',saveCollectorName);
  $('collector-name').addEventListener('blur',()=>{$('collector-name').value=collectorName;});
 }
 function bindTheme(){
  const themeButton=$('theme-toggle');
  function syncThemeButton(){
   const dark=document.documentElement.dataset.theme==='dark';
   themeButton.setAttribute('aria-pressed',String(dark));
   themeButton.title=dark?'Switch to light mode':'Switch to dark mode';
  }
  themeButton.addEventListener('click',()=>{
   const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
   document.documentElement.dataset.theme=next;
   syncThemeButton();
   try{getStorage().setItem(THEME_STORAGE,next);}
   catch(e){notify('Theme preference could not be saved on this device.',true);}
  });
  syncThemeButton();
 }
 return Object.freeze({bindCollector,bindTheme,refreshCollectorName,get collectorName(){return collectorName;}});
}
export {createPreferences,COLLECTOR_STORAGE,THEME_STORAGE};
