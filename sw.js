// Verdeja: funciona sense connexió.
// Quan canviïs index.html o les imatges, puja el número de VERSIO perquè els mòbils agafin la versió nova.
const VERSIO='verdeja-7';
const APP=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];
const PLANTES=["img/plantes/agapant.webp", "img/plantes/alfabrega.webp", "img/plantes/aloe-vera.webp", "img/plantes/anturi.webp", "img/plantes/areca.webp", "img/plantes/atzavara.webp", "img/plantes/azalea.webp", "img/plantes/baladre.webp", "img/plantes/begonia.webp", "img/plantes/buguenvillea.webp", "img/plantes/cactus-de-nadal.webp", "img/plantes/cactus.webp", "img/plantes/calathea.webp", "img/plantes/cica.webp", "img/plantes/ciclamen.webp", "img/plantes/cinta.webp", "img/plantes/clavell.webp", "img/plantes/crisantem-lila.webp", "img/plantes/cua-de-burro.webp", "img/plantes/dracena.webp", "img/plantes/echeveria.webp", "img/plantes/espatifil.webp", "img/plantes/farigola.webp", "img/plantes/fenestraria.webp", "img/plantes/ficus-benjamina.webp", "img/plantes/ficus-de-goma.webp", "img/plantes/ficus-ginseng-bonsai.webp", "img/plantes/ficus-lira.webp", "img/plantes/figuera-de-moro.webp", "img/plantes/flor-de-pasqua.webp", "img/plantes/gerani.webp", "img/plantes/gerbera.webp", "img/plantes/gessami.webp", "img/plantes/haworthia.webp", "img/plantes/hibisc.webp", "img/plantes/hortensia.webp", "img/plantes/hoya.webp", "img/plantes/jade.webp", "img/plantes/julivert.webp", "img/plantes/kalanchoe.webp", "img/plantes/lavanda.webp", "img/plantes/llimoner.webp", "img/plantes/llorer.webp", "img/plantes/maduixera.webp", "img/plantes/margarida.webp", "img/plantes/marialluisa.webp", "img/plantes/menta-sense-test.webp", "img/plantes/monstera-adansonii.webp", "img/plantes/olivera.webp", "img/plantes/orquidia.webp", "img/plantes/oxalis-morada.webp", "img/plantes/pebrotera.webp", "img/plantes/pedres-vives.webp", "img/plantes/pensament.webp", "img/plantes/peperomia.webp", "img/plantes/petunia.webp", "img/plantes/potus.webp", "img/plantes/romani.webp", "img/plantes/roser.webp", "img/plantes/salvia.webp", "img/plantes/sansevieria.webp", "img/plantes/siempreviva.webp", "img/plantes/singoni.webp", "img/plantes/xeflera.webp", "img/plantes/zamioculca.webp"];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSIO).then(c=>c.addAll(APP).then(()=>c.addAll(PLANTES).catch(()=>{}))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSIO&&k!=='verdeja-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // El temps (Open-Meteo) sempre de la xarxa: l'app ja en guarda una còpia.
  if(u.hostname.endsWith('open-meteo.com'))return;
  // Lletres de Google: es guarden la primera vegada.
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('verdeja-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{c.put(r,x.clone());return x;}))));return;
  }
  if(u.origin!==location.origin)return;
  // La pàgina: primer la xarxa (per tenir la darrera versió), si no n'hi ha, la guardada.
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(VERSIO).then(c=>c.put(r,y));return x;}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return;
  }
  // Imatges i la resta: primer la guardada.
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(VERSIO).then(c=>c.put(r,y));}return x;})));
});
