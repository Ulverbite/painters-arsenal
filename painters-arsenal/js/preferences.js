import {cleanCollectorName} from './domain-utils.js?v=1';

const COLLECTOR_STORAGE='painters-arsenal.collector-name.v1';
const THEME_STORAGE='painters-arsenal.theme.v1';

// The early-paint theme bootstrap remains in index.html. This owns runtime preferences.
function createPreferences({document,getStorage,notify,onCollectorChange}){
 const $=id=>document.getElementById(id);
 let collectorName='';
 function loadCollectorName(){
  try{collectorName=cleanCollectorName(getStorage().getItem(COLLECTOR_STORAGE));}catch(e){}
  $('collector-name').value=collectorName;
 }
 function saveCollectorName(){
  collectorName=cleanCollectorName($('collector-name').value);
  try{
   if(collectorName)getStorage().setItem(COLLECTOR_STORAGE,collectorName);
   else getStorage().removeItem(COLLECTOR_STORAGE);
  }catch(e){}
  onCollectorChange();
 }
 function bindCollector(){
  loadCollectorName();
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
 return Object.freeze({bindCollector,bindTheme,get collectorName(){return collectorName;}});
}
export {createPreferences,COLLECTOR_STORAGE,THEME_STORAGE};
