// 離線可用：有網路就拿最新版，沒網路或太慢就用上次存下的版本
const C='furu-pos-v2',F=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('furu-pos-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;const key=r.mode==='navigate'?'./':r;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key),net=fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache'}):r).then(async x=>{if(x.ok)await c.put(key,x.clone());return x});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));return Promise.race([net.then(x=>x.ok?x:old).catch(()=>old),new Promise(k=>setTimeout(()=>k(old),4000))])})())});
