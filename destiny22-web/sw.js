'use strict';
const prefix='codora-destiny22-offline-';
const cacheName=prefix+'20261215-lovepreview1';
const base=self.registration.scope;
const main=new URL('index.html',base).href;
const staticFiles=new Set(['app.webmanifest','icon-180.png','icon-192.png','icon-512.png','matrix-readings-v1.js','free-readings-v1.js','pair-map-v1.js?v=pairpop1','matrix-topics-v1.js','personal-map-v1.js?v=pairpop1'].map(x=>new URL(x,base).href));
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const shell=await fetch(main,{cache:'reload',credentials:'omit',redirect:'error'});
  if(!shell.ok||!(await shell.clone().text()).includes('<meta name="destiny22-shell" content="pwa-20261215-lovepreview1">'))throw Error('Shell not ready');
  const mapUrl=new URL('personal-map-v1.js?v=pairpop1',base).href;
  const map=await fetch(mapUrl,{cache:'reload',credentials:'omit',redirect:'error'});
  if(!map.ok||!(await map.clone().text()).includes("text(reference?70:65.2,reference?52.8:54.3,'$',"))throw Error('Map not ready');
  const pairUrl=new URL('pair-map-v1.js?v=pairpop1',base).href;
  const pair=await fetch(pairUrl,{cache:'reload',credentials:'omit',redirect:'error'});
  if(!pair.ok||!(await pair.clone().text()).includes('pair-popup-description'))throw Error('Pair map not ready');
  const cache=await caches.open(cacheName);
  await cache.addAll([...staticFiles].filter(u=>u!==mapUrl&&u!==pairUrl).map(u=>new Request(u,{cache:'reload',credentials:'omit',redirect:'error'})));
  await cache.put(mapUrl,map);
  await cache.put(pairUrl,pair);
  await cache.put(main,shell);
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin)return;
 if(r.mode==='navigate'&&(u.href===base||u.href===main)){
  event.respondWith(fetch(r).catch(async()=>await (await caches.open(cacheName)).match(main)||Response.error()));
 }else if(staticFiles.has(u.href)){
  event.respondWith((async()=>await (await caches.open(cacheName)).match(u.href)||fetch(r))());
 }
});
