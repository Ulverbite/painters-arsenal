/* Optional Cloudflare Web Analytics. No external request before explicit opt-in. */
export function initAnalytics(canReload){
 'use strict';
 const KEY='painters-arsenal.analytics-consent.v1';
 const $=id=>document.getElementById(id);
 const panel=$('analytics-panel'),status=$('analytics-status'),settings=$('privacy-settings'),title=$('analytics-title');
 let beacon=null,blocked=false,choice=null,opener=null;
 function read(){try{const v=localStorage.getItem(KEY);return v==='allow'||v==='decline'?v:null;}catch(e){return null;}}
 function write(v){try{localStorage.setItem(KEY,v);return read()===v;}catch(e){return false;}}
 function focusPanel(){
  title.focus({preventScroll:true});
  window.scrollTo({top:0});
 }
 function show(message='',focus=false){status.textContent=message;status.hidden=!message;panel.hidden=false;settings.setAttribute('aria-expanded','true');if(focus)focusPanel();}
 function close(){
  // Cross-tab changes must leave focus alone when the user is working elsewhere.
  const restore=panel.contains(document.activeElement);
  panel.hidden=true;
  settings.setAttribute('aria-expanded','false');
  if(restore){
   const target=opener?.isConnected?opener:document.querySelector('[role="tab"][aria-selected="true"]');
   target?.focus();
  }
  opener=null;
 }
 function start(){
  if(beacon||blocked||choice!=='allow'||read()!=='allow')return;
  beacon=document.createElement('script');beacon.type='module';beacon.src='https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon',JSON.stringify({token:'4446ddee3db64152afc21cbba4b00305',spa:false}));
  document.body.append(beacon);
 }
 function stop(){
  if(!beacon||blocked)return;
  // Removing the script alone cannot remove listeners already registered.
  // Block further beacon requests (including same-origin RUM endpoints).
  const policy=document.createElement('meta');
  policy.httpEquiv='Content-Security-Policy';
  policy.content="connect-src 'none'; img-src 'self' data: blob:; script-src 'self' 'unsafe-inline'";
  document.head.append(policy);blocked=true;beacon.remove();
 }
 function safeReload(){
  return canReload();
 }
 function finishWithdrawal(saved){
  stop();
  if(!saved){show('Analytics is off for this page. Your choice could not be saved. Check browser storage settings before reloading.',true);return;}
  if(blocked){
   if(safeReload()){location.reload();return;}
   show('Analytics is off. Save unsaved collection changes and keep any trade message you need before reloading to unload analytics completely.',true);return;
  }
  close();
 }
 function choose(v){
  const saved=write(v);choice=saved?v:null;
  if(v==='decline'){finishWithdrawal(saved);return;}
  if(!saved){stop();show('Your choice could not be saved. Analytics stays off. You can continue using the tracker.',true);return;}
  if(blocked){
   if(safeReload()){location.reload();return;}
   show('Your choice is saved. Reload when you have saved your work to enable analytics.',true);return;
  }
  start();close();
 }
 function sync(){
  const next=read();
  if(next===choice){if(next==='allow')start();return;}
  choice=next;
  if(next==='allow'){if(!blocked){start();close();}else show('Your preference changed in another tab. Reload to enable analytics.');return;}
  if(beacon&&!blocked){stop();if(safeReload()){location.reload();return;}show('Analytics is off. Save your work before reloading to unload analytics completely.');return;}
  if(next===null)show();else close();
 }
 function preference(){return choice==='allow'?'Current preference: analytics allowed.':choice==='decline'?'Current preference: analytics declined.':'No preference saved.';}
 settings.addEventListener('click',()=>{opener=settings;show(preference(),true);});
 $('analytics-decline').addEventListener('click',()=>choose('decline'));
 $('analytics-allow').addEventListener('click',()=>choose('allow'));
 panel.addEventListener('keydown',e=>{if(e.key==='Escape'&&choice!==null)close();});
 window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null)sync();});
 window.addEventListener('pageshow',sync);
 choice=read();if(choice==='allow')start();else if(choice===null)show();
 if(location.hash==='#privacy-settings'){
  opener=settings;show(preference(),true);
  // Native fragment navigation can focus the footer anchor after initial script execution.
  // Restore the heading after fragment scrolling unless focus has moved elsewhere.
  window.addEventListener('pageshow',()=>requestAnimationFrame(()=>{
    if(!panel.hidden&&[settings,title].includes(document.activeElement))focusPanel();
  }),{once:true});
 }
}
