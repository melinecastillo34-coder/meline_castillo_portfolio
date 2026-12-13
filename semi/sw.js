const V="semi-v10";
const FILES=["./","index.html","manifest.webmanifest","logo.svg","icon-180.png","icon-192.png","icon-512.png","img/avatar.jpg","img/asc.jpg","img/langue.jpg","img/entree.jpg","img/hall.jpg","img/barbe.jpg","img/galets.jpg","img/galets2.jpg","img/miroirs.jpg","img/nuit.jpg","img/flemme.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
