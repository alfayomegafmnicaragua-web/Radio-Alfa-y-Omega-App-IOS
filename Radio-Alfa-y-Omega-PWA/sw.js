const CACHE="alfa-omega-pwa-v1";
const FILES=["./","./index.html","./config.js","./manifest.webmanifest","./portada.webp","./logo.png","./favicon.png","./icono-180.png","./icono-192.png","./icono-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET" || u.origin!==self.location.origin || !u.href.startsWith(self.registration.scope)) return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request).then(r=>r || (e.request.mode==="navigate"?caches.match("./index.html"):Response.error()))));
});
