// Kas Masjid Arrahman — service worker (ganti VERSI setiap kali index.html diperbarui)
const VERSI='kas-masjid-v3';
const FILE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSI).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kas-masjid')&&n!==VERSI).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/tv/'))return; // layar TV punya service worker sendiri
  if(e.request.mode==='navigate'){
    // halaman: ambil versi terbaru bila online, pakai simpanan bila offline
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSI).then(x=>x.put('./index.html',c));return r}).catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
