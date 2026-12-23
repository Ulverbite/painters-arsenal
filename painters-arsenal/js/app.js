import {createCollection} from './collection.js?v=2';
import {createCollectionStorage} from './storage.js?v=2';
import {createRenderer} from './render.js?v=4';
import {createFeedback} from './feedback.js?v=1';
import {createPreferences} from './preferences.js?v=1';
import {createBrowserIO} from './browser-io.js?v=1';
import {createInteractions} from './interactions.js?v=3';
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
preferences.bindCollector();
interactions.switchTab('catalogue');
renderer.render();
// Reveal the actual collection only after the first successful render.
document.dispatchEvent(new Event('painters-arsenal:ready'));
initAnalytics(()=>!storage.unsaved&&!peer&&!document.getElementById('other-trade-input')?.value?.trim());

// Reverse tabbing can leave focus behind the sticky header, especially when it wraps.
const header=document.querySelector('.app-header');
document.addEventListener('focusin',({target})=>{
 if(header.contains(target)||!target.matches(':focus-visible'))return;
 const offset=target.getBoundingClientRect().top-header.getBoundingClientRect().bottom-8;
 if(offset<0)window.scrollBy(0,offset);
});
