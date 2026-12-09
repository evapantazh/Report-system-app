const C='rmu-b1796801799';
const FILES=['./','index.html','exceljs.min.js','jszip.min.js','manifest.json','icon-180.png','icon-512.png','logo.png','data.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET')return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(n=>{ if(n&&n.ok) c.put(e.request,n.clone()); return n; }).catch(()=>hit||c.match('index.html'));
    return hit||net; })));});
