// v4: pide la versión nueva a internet; si no responde en 3 segundos (o no hay conexión) abre la copia guardada
const V="mondrian-v4",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
const red=r=>fetch(new Request(r.url||r,{cache:"no-cache"}));
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>red(new URL(u,self.registration.scope).href).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith((async()=>{const c=await caches.open(V);
  try{const r=await Promise.race([red(e.request),new Promise((_,no)=>setTimeout(no,3000))]);
   if(r&&r.ok)c.put(e.request,r.clone()).catch(()=>{});return r}
  catch(x){return (await c.match(e.request))||(await c.match("./"))||fetch(e.request)}})())});
