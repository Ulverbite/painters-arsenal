// Notification lifetime, scroll focus and collection-status presentation.
function createFeedback({document,window,setTimer=setTimeout,clearTimer=clearTimeout}){
 const $=id=>document.getElementById(id);
 const notice=$('notice');
 let noticeTimer;
 function updateNoticeScrollAccess(){
  if(!notice.hidden&&notice.scrollHeight>notice.clientHeight+1)notice.tabIndex=0;
  else notice.removeAttribute('tabindex');
 }
 if(typeof window.ResizeObserver==='function'){
  const observer=new window.ResizeObserver(updateNoticeScrollAccess);observer.observe(notice);
 }else window.addEventListener('resize',updateNoticeScrollAccess);
 function notify(message,error=false){
  clearTimer(noticeTimer);notice.hidden=!message;notice.textContent=message;
  notice.classList.toggle('error',error);updateNoticeScrollAccess();
  if(message&&!error)noticeTimer=setTimer(()=>{notice.hidden=true;updateNoticeScrollAccess();},3500);
 }
 function renderStorageStatus({message,warningVisible,recoveryVisible}){
  $('save-state').textContent=message;
  const warning=$('storage-warning');warning.hidden=!warningVisible;
  warning.textContent=warningVisible?message:'';
  $('storage-recovery').hidden=!recoveryVisible;
 }
 return Object.freeze({notify,renderStorageStatus});
}
export {createFeedback};
