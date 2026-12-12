/* Lowkeys service worker: offline-first, refreshes files in the background */
const CACHE='lowkeys-v4.4.1';
const ASSETS=[
  './','index.html','app.css','app.js','content.js','quotes.js','vendor/matter.min.js','manifest.webmanifest','fonts/fonts.css',
  'icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-192.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png',
  'fonts/be-vietnam-pro-latin-400-normal.woff2',
  'fonts/be-vietnam-pro-latin-500-normal.woff2',
  'fonts/be-vietnam-pro-latin-600-normal.woff2',
  'fonts/be-vietnam-pro-latin-ext-400-normal.woff2',
  'fonts/be-vietnam-pro-latin-ext-500-normal.woff2',
  'fonts/be-vietnam-pro-latin-ext-600-normal.woff2',
  'fonts/be-vietnam-pro-vietnamese-400-normal.woff2',
  'fonts/be-vietnam-pro-vietnamese-500-normal.woff2',
  'fonts/be-vietnam-pro-vietnamese-600-normal.woff2',
  'fonts/lora-latin-ext-wght-italic.woff2',
  'fonts/lora-latin-ext-wght-normal.woff2',
  'fonts/lora-latin-wght-italic.woff2',
  'fonts/lora-latin-wght-normal.woff2',
  'fonts/lora-vietnamese-wght-italic.woff2',
  'fonts/lora-vietnamese-wght-normal.woff2',
  'fonts/newsreader-latin-ext-wght-italic.woff2',
  'fonts/newsreader-latin-ext-wght-normal.woff2',
  'fonts/newsreader-latin-wght-italic.woff2',
  'fonts/newsreader-latin-wght-normal.woff2',
  'fonts/newsreader-vietnamese-wght-italic.woff2',
  'fonts/newsreader-vietnamese-wght-normal.woff2',
  'fonts/nunito-latin-ext-wght-normal.woff2',
  'fonts/nunito-latin-wght-normal.woff2',
  'fonts/nunito-vietnamese-wght-normal.woff2',
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  const key=req.mode==='navigate'?'index.html':req;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(req).then(r=>{if(r&&r.ok&&r.type==='basic')c.put(key,r.clone());return r}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||c.match('index.html')||new Response('Offline',{status:503});
  }));
});
