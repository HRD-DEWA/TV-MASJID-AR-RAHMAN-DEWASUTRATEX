// Layar TV Masjid Arrahman — service worker (ganti VERSI setiap kali file tv diperbarui)
const VERSI='layar-masjid-v4';
const FILE=['./','./index.html','./config.js','./sholat.js','./latar.js','./manifest.json','../icon-192.png','../icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSI).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('layar-masjid')&&n!==VERSI).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // data Firebase selalu langsung dari internet
  // file layar: ambil versi terbaru bila online, pakai simpanan bila offline
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(VERSI).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
