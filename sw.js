const version='comp-prep4-'+self.registration.scope+'-2fa880e4dc5a';
const folder=self.registration.scope;
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const c=await caches.open(version);
 await c.addAll(files.map(p=>new Request(new URL(p,folder),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate', e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('comp-prep4-'+folder+'-')&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||!u.href.startsWith(folder))return;
 if(req.mode==='navigate')e.respondWith((async()=>{
   const c=await caches.open(version);
   try{const r=await fetch(req,{cache:'no-cache'});if(r.ok)return r}catch{}
   return await c.match(folder+'index.html')||Response.error()
 })());
 else if(files.includes(u.href.slice(folder.length)))e.respondWith(caches.open(version).then(async c=>await c.match(req)||fetch(req)));
});
