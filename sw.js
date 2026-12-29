const V='mi35-1ad2fcaa68',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mi35-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(new URL(r.url).pathname.endsWith('.pdf')||r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
const net=fetch(r).then(res=>{if(!res||!res.ok)throw new Error('net');c.put(r,res.clone());return res;});
if(!hit)return net.catch(()=>c.match('index.html'));
return Promise.race([net,new Promise(ok=>setTimeout(()=>ok(hit),4000))]).catch(()=>hit);}));});
