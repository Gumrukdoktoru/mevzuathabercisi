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

/* Ağ yanıtını en çok BEKLE kadar bekler; gecikirse ya da hata verirse önbellekteki kopyayı, o da yoksa ağın sonucunu verir. */
async function yaris(e, ag, kopya, kopyada) {
  e.waitUntil(ag.catch(() => {}));
  let k = null;
  try {
    const y = await Promise.race([ag, new Promise(r => setTimeout(r, BEKLE, null))]);
    if (y) return y;
    k = await kopya();
  } catch (h) {
    k = await kopya();
    if (!k) throw h;
  }
  if (!k) return ag;
  if (kopyada) kopyada();
  return k;
}

/* Kaydı olmayan alt sayfa çevrimdışıyken uygulamadaki karşılığına yönlenir: /haber/<id>/ → /#haber-<id>, /alan/<alan>/ → /#kategori-<alan>. */
async function sayfaKopyasi(u) {
  const k = await caches.match(anahtar(u));
  if (k || u.pathname === "/") return k;
  const m = /^\/(haber|alan)\/([^/]+)/.exec(u.pathname);
  return Response.redirect(new URL("/#" + (m ? (m[1] === "haber" ? "haber-" : "kategori-") + m[2] : "haberler"), self.location.origin).href, 302);
}
const sayfa = (e, u) => yaris(e, agdan(e.request, anahtar(u)), () => sayfaKopyasi(u), () => eski.add(e.resultingClientId));

async function betik(e, u) {
  const kopya = () => caches.match(u.pathname);
  if (eski.has(e.clientId)) { const k = await kopya(); if (k) return k; }
  return yaris(e, agdan(e.request, u.pathname), kopya);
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
