const MAX=999999; // Practical bound for validation; no real collection should hit this.
const validObject=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
function cleanCollectorName(value){return typeof value==='string'?value.replace(/[\u0000-\u001f\u007f-\u009f]/g,' ').replace(/\s+/g,' ').trim().slice(0,40).trim():'';}

export {MAX,validObject,cleanCollectorName};
