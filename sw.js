/* Dorsino service worker: network-first so updates always show up; fonts are pre-cached for offline use */
const V='dorsino-v14';
const FONTS=['IRANSansX-Light.woff2','IRANSansX-Medium.woff2','IRANSansX-DemiBold.woff2','IRANSansX-Bold.woff2','IRANSansX-ExtraBold.woff2','IRANSansX-Heavy.woff2','IRANSansX-Black.woff2','IRANSansX-ExtraBlack.woff2','Peyda-Medium.woff','Peyda-Bold.woff','Doran-Medium.woff','Doran-Bold.woff','Plasma-Circle-Dots.woff'].map(f=>'./fonts/'+f);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(['./','./index.html','./app.js','./app.css','./manifest.webmanifest'].concat(FONTS).map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const isFont=/\/fonts\//.test(u.pathname);
  if(isFont){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));return}
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
});
