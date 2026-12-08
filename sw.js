const CACHE='pella-sales-demo-v12';
const ROOT=new URL('./',self.location).href;
const FILES=['./','./index.html','./styles.css?v=12','./app.mjs?v=12','./data.mjs?v=8','./assets/fonts/almarai-regular.woff2','./assets/fonts/almarai-bold.woff2','./analytics.mjs?v=4','./xlsx.mjs?v=1','./assets/pella-logo.png','./assets/icon-192.png','./assets/icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pella-sales-demo-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT))return;
 e.respondWith(fetch(e.request).then(r=>{
   if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}
   return r;
 }).catch(async()=>{const c=await caches.open(CACHE);return (await c.match(e.request))||(e.request.mode==='navigate'?await c.match('./index.html'):null)||Response.error()}));
});
