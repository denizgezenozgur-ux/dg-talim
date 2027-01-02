const C="dg-talim-v10";
const CORE=["./","index.html","manifest.webmanifest","icons/icon-32.png","icons/icon-180.png","icons/icon-192.png"];
const LATER=["jszip.min.js","forms/fire.docx","forms/abandon.docx","forms/steering.docx","forms/oil.docx","forms/enclosed.docx","forms/mob.docx","forms/generic.docx","forms/training.docx"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("dg-talim-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>caches.open(C).then(c=>Promise.all(LATER.map(u=>c.add(u).catch(()=>{}))))))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const url=new URL(e.request.url); if(url.origin!==location.origin)return;
 if(e.request.mode==="navigate"){
  // open instantly from cache, refresh the cached page in the background
  e.respondWith(caches.open(C).then(c=>c.match("index.html").then(hit=>{
    const net=fetch(e.request).then(res=>{if(res.ok)c.put("index.html",res.clone());return res}).catch(()=>hit);
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net})));
  return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})))});
