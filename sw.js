// İnternetsiz açılış: önce telefondaki kopya, arka planda yenisi indirilir (sonraki açılışta gelir)
const C='namaz-3',F=['./','manifest.json','ikon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('namaz-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{
    const k=e.request.mode==='navigate'?'./':e.request,old=await c.match(k);
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(k,r.clone());return r});
    if(old){e.waitUntil(net.catch(()=>{}));return old}
    return net}))});
