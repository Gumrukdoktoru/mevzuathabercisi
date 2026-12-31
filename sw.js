/* Mevzuat Habercisi hizmet çalışanı: siteyi telefona kurulabilir yapar ve son açılan hâlini internet yokken gösterir.
   Kural: haber her zaman önce ağdan gelir. Önbellek yalnızca bağlantı yoksa ya da sayfa 6 saniyede açılmazsa kullanılır;
   bu yüzden günlük güncellemede burada hiçbir şey değiştirilmez.
   Kapatmak gerekirse: bu dosyanın yerine yalnızca şu iki satırı koyun, ziyaretçilerdeki kayıt kendini siler.
     self.addEventListener("install", () => self.skipWaiting());
     self.addEventListener("activate", e => e.waitUntil(self.registration.unregister())); */
const KABUK = "mh-kabuk-1", GORSEL = "mh-gorsel-1", GORSEL_SINIR = 160, BEKLE = 6000;
const ILK = ["/", "/js/data.js", "/js/art.js", "/js/gorsel.js", "/js/app.js", "/js/uygulama.js", "/uygulama.webmanifest",
  "/fonts/nr-latin-400.woff2", "/fonts/nr-latin-ext-400.woff2", "/fonts/nr-latin-600.woff2", "/fonts/nr-latin-ext-600.woff2",
  "/fonts/nr-latin-700.woff2", "/fonts/nr-latin-ext-700.woff2", "/fonts/nr-latin-400i.woff2", "/fonts/nr-latin-ext-400i.woff2",
  "/fonts/px-latin-400.woff2", "/fonts/px-latin-ext-400.woff2", "/fonts/px-latin-500.woff2", "/fonts/px-latin-ext-500.woff2",
  "/fonts/px-latin-600.woff2", "/fonts/px-latin-ext-600.woff2", "/fonts/px-latin-700.woff2", "/fonts/px-latin-ext-700.woff2",
  "/media/logo/canli-724.webp", "/media/logo/uc.webp", "/media/logo/ufuk-cetintas.webp", "/media/uygulama/simge-192.png"];
/* Sayfası önbellekten açılan sekmeler: betikleri de önbellekten alır ki yeni sayfa eski betikle karışmasın. */
const eski = new Set();

self.addEventListener("install", e => {
  e.waitUntil(caches.open(KABUK).then(c => c.addAll(ILK.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(a => Promise.all(a.filter(k => k.startsWith("mh-") && k !== KABUK && k !== GORSEL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const anahtar = u => u.pathname === "/index.html" ? "/" : u.pathname;
async function agdan(istek, ad) {
  const y = await fetch(istek.mode === "navigate" ? new Request(istek.url, { cache: "no-cache", credentials: "same-origin", redirect: "manual" }) : new Request(istek, { cache: "no-cache" }));
  if (y.ok && y.type === "basic") { const c = await caches.open(KABUK); await c.put(ad, y.clone()); }
  return y;
}

async function sayfa(e, u) {
  const ad = anahtar(u), kopya = async () => (await caches.match(ad)) || (await caches.match("/"));
  const ag = agdan(e.request, ad);
  e.waitUntil(ag.catch(() => {}));
  const gec = new Promise(r => setTimeout(r, BEKLE, null));
  try {
    const y = await Promise.race([ag, gec]);
    if (y) return y;
    const k = await kopya();
    if (k) { eski.add(e.resultingClientId); return k; }
    return await ag;
  } catch (h) {
    const k = await kopya();
    if (!k) throw h;
    eski.add(e.resultingClientId);
    return k;
  }
}

async function betik(e, u) {
  if (eski.has(e.clientId)) { const k = await caches.match(u.pathname); if (k) return k; }
  try { return await agdan(e.request, u.pathname); }
  catch (h) { const k = await caches.match(u.pathname); if (k) return k; throw h; }
}

/* Yazı tipi, logo ve fotoğraf: önbellekte varsa oradan. */
async function durgun(e, u) {
  const k = await caches.match(u.pathname);
  if (k) return k;
  const y = await fetch(e.request);
  if (y.ok && y.type === "basic") {
    const y2 = y.clone();
    e.waitUntil((async () => {
      const c = await caches.open(GORSEL);
      await c.put(u.pathname, y2);
      const a = await c.keys();
      await Promise.all(a.slice(0, Math.max(0, a.length - GORSEL_SINIR)).map(r => c.delete(r)));
    })());
  }
  return y;
}

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin || r.headers.has("range")) return;
  if (r.mode === "navigate") return e.respondWith(sayfa(e, u));
  if (/^\/(js|css)\//.test(u.pathname) || u.pathname === "/uygulama.webmanifest") return e.respondWith(betik(e, u));
  if (/^\/(fonts|media\/(logo|haber|uygulama))\//.test(u.pathname)) return e.respondWith(durgun(e, u));
});
