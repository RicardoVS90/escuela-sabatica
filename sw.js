// Service worker: guarda la app completa para usarla sin internet.
// Al publicar lecciones nuevas, sube la versión de CACHE (v2, v3...) para que los usuarios reciban los cambios.
const CACHE="esab-v1";
const FILES=[
 "./",
 "./data/L11.json",
 "./data/L12.json",
 "./data/L13.json",
 "./data/bible.json",
 "./data/catalogo.json",
 "./favicon.png",
 "./fonts/fira-sans-latin-400-normal.woff2",
 "./fonts/fira-sans-latin-500-normal.woff2",
 "./fonts/fira-sans-latin-600-normal.woff2",
 "./fonts/fira-sans-latin-700-normal.woff2",
 "./fonts/source-serif-4-latin-400-italic.woff2",
 "./fonts/source-serif-4-latin-400-normal.woff2",
 "./fonts/source-serif-4-latin-600-normal.woff2",
 "./fonts/source-serif-4-latin-700-normal.woff2",
 "./icons/apple-touch-icon.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/maskable-512.png",
 "./img/cover11.jpg",
 "./img/cover12.jpg",
 "./img/cover13.jpg",
 "./index.html",
 "./manifest.webmanifest"
];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  // Lecciones y catálogo: primero la red (para recibir actualizaciones), si no hay conexión, la copia guardada.
  if(url.pathname.includes("/data/")&&!url.pathname.endsWith("bible.json")){
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
    return;
  }
  // Todo lo demás: primero la copia guardada.
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
