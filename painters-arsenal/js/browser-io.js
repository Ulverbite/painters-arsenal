import {cleanCollectorName} from './domain-utils.js?v=1';

const MAX_FILE_BYTES=1024*1024;
function exportFilename(kind,name,iso,unique){const safe=cleanCollectorName(name).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40).replace(/-+$/g,'');const stamp=iso.slice(0,19).replace('T','-').replace(/:/g,'')+'Z';return ['painters-arsenal',kind,safe,stamp,unique].filter(Boolean).join('-')+'.json';}

function createBrowserIO({document,getClipboard,crypto,URL,Blob,setTimer=setTimeout,now=()=>new Date(),notify}){
 function downloadText(text,name){
  const blob=new Blob([text],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
  setTimer(()=>URL.revokeObjectURL(url),1000);
 }
 function download(data,name){downloadText(JSON.stringify(data,null,2)+'\n',name);}
 function exportFile(data,kind,collectorName){
  const exportedAt=now().toISOString();
  const unique=crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8,'0');
  const payload={...data,exportedAt};if(collectorName)payload.collectorName=collectorName;
  download(payload,exportFilename(kind,collectorName,exportedAt,unique));
 }
 async function readFile(input,handler,errorPrefix='Import failed: '){
  const file=input.files[0];input.value='';if(!file)return;
  try{
   if(file.size>MAX_FILE_BYTES)throw Error('File is too large (maximum 1 MB).');
   const data=JSON.parse(await file.text());
   await handler(data);
  }catch(e){notify(errorPrefix+e.message,true);}
 }
 async function copyField(t,showManualFallback){
  try{
   const clipboard=getClipboard();if(!clipboard)throw Error();
   await clipboard.writeText(t.value);notify('Trade message copied.');return;
  }catch(e){}
  const previous=document.activeElement,temp=document.createElement('textarea');
  temp.value=t.value;temp.readOnly=true;
  temp.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
  document.body.append(temp);
  let copied=false;
  try{temp.focus({preventScroll:true});temp.select();copied=document.execCommand('copy');}
  catch(e){}finally{temp.remove();}
  if(copied){if(previous&&previous.isConnected)previous.focus({preventScroll:true});notify('Trade message copied.');return;}
  showManualFallback();t.focus();t.select();notify('Message selected. Press Ctrl+C or Cmd+C to copy.');
 }
 return Object.freeze({downloadText,exportFile,readFile,copyField});
}
export {createBrowserIO,exportFilename,MAX_FILE_BYTES};
