// Guarda o app no aparelho para funcionar sem internet.
const VERSAO="punk-v1";
const ARQUIVOS=[
"./",
"index.html",
"manifest.webmanifest",
"data/cap-afro.js",
"data/cap-alt.js",
"data/cap-anar.js",
"data/cap-br80.js",
"data/cap-brind.js",
"data/cap-cow.js",
"data/cap-cross.js",
"data/cap-crust.js",
"data/cap-dance.js",
"data/cap-egg.js",
"data/cap-emo.js",
"data/cap-emobr.js",
"data/cap-emopop.js",
"data/cap-emorap.js",
"data/cap-emorev.js",
"data/cap-folk.js",
"data/cap-garage.js",
"data/cap-goth.js",
"data/cap-grind.js",
"data/cap-hc.js",
"data/cap-jhc.js",
"data/cap-latino.js",
"data/cap-math.js",
"data/cap-mathcore.js",
"data/cap-mc.js",
"data/cap-mwemo.js",
"data/cap-noise.js",
"data/cap-nowave.js",
"data/cap-nw.js",
"data/cap-oi.js",
"data/cap-p77.js",
"data/cap-pop.js",
"data/cap-pos.js",
"data/cap-posthc.js",
"data/cap-prog.js",
"data/cap-proto.js",
"data/cap-psy.js",
"data/cap-pv.js",
"data/cap-queer.js",
"data/cap-riot.js",
"data/cap-scr.js",
"data/cap-ska.js",
"data/cap-skate.js",
"data/cap-sxe.js",
"data/ep-1.js",
"data/ep-2.js",
"data/ep-3.js",
"data/ep-4.js",
"data/ep-5.js",
"data/ep-6.js",
"data/ep-7.js",
"data/ep-8.js",
"data/marcos-emo.js",
"data/marcos.js",
"data/under.js",
"data/vertentes-a.js",
"data/vertentes-b.js",
"data/vertentes-c.js",
"data/vertentes-d.js",
"icons/apple-touch-icon.png",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/maskable-192.png",
"icons/maskable-512.png"
];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  // arquivos do app: usa a internet se tiver (pega atualizações) e cai no cache se não tiver
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(VERSAO).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));
 }else if(u.hostname.endsWith("fonts.googleapis.com")||u.hostname.endsWith("fonts.gstatic.com")){
  // fontes: guarda na primeira vez que carregar
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(VERSAO).then(x=>x.put(r,c));return res})));
 }
});
