import {createCollection} from './collection.js?v=2';
import {createCollectionStorage} from './storage.js?v=2';
import {createRenderer} from './render.js?v=4';
import {createFeedback} from './feedback.js?v=1';
import {createPreferences} from './preferences.js?v=2';
import {createBrowserIO} from './browser-io.js?v=1';
import {createInteractions} from './interactions.js?v=4';
import {initAnalytics} from '../analytics.js?v=4';

// Compose services and browser adapters. No collection or rendering logic lives here.
const collection=createCollection();
let peer=null;
const getPeer=()=>peer;
const setPeer=value=>{peer=value;};
const feedback=createFeedback({document,window});
const preferences=createPreferences({
 document,getStorage:()=>localStorage,notify:feedback.notify,
 onCollectorChange:()=>renderer.renderTrade()
});
const renderer=createRenderer({document,collection,getPeer,getCollectorName:()=>preferences.collectorName});
const storage=createCollectionStorage({
 collection,getStorage:()=>localStorage,getLocks:()=>navigator.locks,
 confirmAction:message=>confirm(message),onStatus:feedback.renderStorageStatus,
 onChange:renderer.render,onNotice:feedback.notify
});
const io=createBrowserIO({document,getClipboard:()=>navigator.clipboard,crypto,URL,Blob,notify:feedback.notify});
const interactions=createInteractions({document,window,collection,storage,renderer,feedback,io,preferences,getPeer,setPeer});

// Keep the existing initialization order and initialize consent after the first render.
renderer.populateArtistFilter();
interactions.bind();
preferences.bindTheme();
interactions.bindResponsiveSearch();
storage.refreshStored();
interactions.bindStorageSync();
preferences.bindCollector(window);
interactions.switchTab('catalogue');
renderer.render();
// Reveal the actual collection only after the first successful render.
document.dispatchEvent(new Event('painters-arsenal:ready'));
initAnalytics(()=>!storage.unsaved&&!peer&&!document.getElementById('other-trade-input')?.value?.trim());

// Leave room for the focus ring between the sticky header and any visible notice.
const header=document.querySelector('.app-header');
const notice=document.getElementById('notice');
function revealFocus(){
 const target=document.activeElement;
 if(!target||!target.matches(':focus-visible')||target===document.body||header.contains(target)||notice.contains(target))return;
 const rect=target.getBoundingClientRect();
 const top=header.getBoundingClientRect().bottom+8;
 let bottom=document.documentElement.clientHeight-8;
 if(!notice.hidden){
  const box=notice.getBoundingClientRect();
  if(rect.left<box.right&&rect.right>box.left)bottom=box.top-8;
 }
 // Align the start of controls taller than the available space.
 if(rect.top<top||rect.height>bottom-top)window.scrollBy(0,rect.top-top);
 else if(rect.bottom>bottom)window.scrollBy(0,rect.bottom-bottom);
}
document.addEventListener('focusin',revealFocus);
if(typeof ResizeObserver==='function'){
 const observer=new ResizeObserver(()=>{
  if(!notice.hidden)revealFocus();
 });
 observer.observe(notice);
}
