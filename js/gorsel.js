/* Haber fotoğrafı seçimi. Hem site (js/app.js) hem de arama motoru sayfaları (araclar/seo.js) bu dosyayı kullanır.

   Bir haberin fotoğrafı şu sırayla aranır:
   1. OZEL   : yalnızca o habere ait görsel (haber kimliği → dosya adı).
   2. KONULAR: haberin kimliği, başlığı ve türünde geçen kelimeye göre konu görseli (media/haber/konu/).
   3. HAVUZ  : hiçbir konu tutmazsa haberin alanındaki genel görseller; haberler havuzu sırayla dolaşır.

   Sayfa çizilirken sec() daha önce o sayfada kullanılmamış ilk adayı seçer; böylece aynı ya da
   çok benzer (AILE) fotoğraf bir sayfada iki kez görünmez. Yeni görsel eklerken 1280x720 WebP olarak koyun, KONULAR'a kelimesini
   yazın ve aynı adla JPEG kopyasını media/paylas/ altına ekleyin ("/" yerine "-" ile). */
(function () {
"use strict";
const OZEL = {
  "gumruk-musavirligi-asgari-ucret-tarifesi-2027": "alan/muhasebe-1",
  "tarife-cetveli-2026-2027-karsilastirma": "konu/sarj-istasyonu",
  "ihale-borc-siniri": "kamu-1",
  "sgk-ihale-borc-genelgesi": "kamu-2",
  "deniz-hava-muafiyet-genelgesi": "konteyner-limani",
  "iplik-damping-surdurme": "iplik",
  "dir-kumas-kirpinti-gozetim": "iplik",
  "yabanci-yatirimci-ikamet": "istanbul",
  "ab-soguk-celik-antidamping": "celik",
  "lisansli-depo-tarife": "depo",
  "tio-tehlikeli-madde-cezalari": "nakliye",
  "ncts-ihracat-kapatma": "nakliye",
  "vuk-597-borclu-listesi": "mali-kayit",
  "kdv-beyannamesi-511": "mali-kayit",
  "bm-malvarligi-listesi": "mali-kayit",
  "kgk-surdurulebilirlik-tfrs18": "mali-kayit"
};
/* Kelimeler Türkçe harfsiz ve küçük yazılır (ş → s, ı → i). Sıra önemlidir: özelden genele. */
const KONULAR = [
  ["konu/laboratuvar", /laboratuvar|tahlil/],
  ["konu/tarife-cetveli", /tarife cetvel|baglayici tarife|\bbtb\b/],
  ["konu/sarj-istasyonu", /sarj istasyon/],
  ["konu/sinav", /\bsinav/],
  ["konu/akaryakit", /akaryakit|motorin|benzin|\blpg\b/],
  ["konu/taksi", /\btaksi(?!t)|dolmus/],
  ["konu/yazar-kasa", /yazar.kasa|\bokc\b|adisyon/],
  ["konu/kart", /kredi kart|kredi-kart|banka kart|parampos|\bpos\b/],
  ["konu/mobil-banka", /\beft\b|havale|\bfast\b|acik bankacilik|mobil odeme|mevduat|zorunlu.karsilik/],
  ["konu/isciler", /asgari ucret|\bsgk\b|\bgss\b|istihdam|issizlik|calisma izni|prim borc/],
  ["konu/e-ticaret", /\be.ticaret|\be.ihracat|elektronik ticaret|perakende|mesafeli|reklam|alisveris/],
  ["konu/geri-donusum", /poset|geri kazanim|gekap|geri donusum|ambalaj|plastik|\bpet\b/],
  ["konu/cevre", /cevre|atik|emisyon|karbon|yesil(?! mercimek)|iklim|\bskdm\b|enerji verimliligi/],
  ["konu/trafik", /trafik|kasko|motorlu bisiklet|yolcu arac/],
  ["konu/otomobil-liman", /elektrikli arac|otomobil|otomotiv|arac kiralama/],
  ["konu/sinir-kapisi", /gecis belge|sinir kapi|\bubak\b|on beyan|esendere|kapikoy|kapikule|\btir\b|transit/],
  ["konu/mahkeme", /\baym\b|danistay|mahkeme|\byargi|\bdava/],
  ["konu/celik-yapi", /hafif celik|\bbina|insaat|yangin/],
  ["celik", /celik|\bsac\b|paslanmaz|aluminyum/],
  ["konu/silo", /lisansli depo|hububat|bugday|mercimek|nohut|\btarim|\bhal hakem|\btmo\b/],
  ["konu/gida", /moah|\bgida|sebze|meyve|\bsut\b|yumurta|hayvansal|cicek|narenciye|zeytin|\bcay\b/],
  ["iplik", /iplik|kumas|tekstil|\bhali\b/],
  ["konu/kimya", /kimyasal|kompozit|polimer|krom|\basit|\bilac|trioksit|cips/],
  ["konu/ab-bayrak", /\bab\b|made in eu|avrupa birligi/],
  ["konu/anlasma", /\bsta\b|anlasma|muzakere|mutabakat metni|protokol|\bheyet/],
  ["konu/sanayi", /kapasite|sanayi|\buretim|uretici|imalat|reel kesim/],
  ["konu/piyasa", /\bspk\b|borsa|tahvil|\bfon\b|reeskont|\bfaiz|enflasyon|para politika|endeks|cari denge|cari islem|borc stoku|finansman|\btcmb\b/],
  ["konu/gemi", /\bliman|\bgemi|\bdeniz|navlun|konteyner|ihracat/],
  ["konteyner-limani", /dis ticaret|ithalat|gozetim|damping|korunma onlem/],
  ["mali-kayit", /beyanname|\bkdv\b|kurumlar vergisi|\bvuk\b|\bvergi/]
];
const HAVUZ = {
  gumruk: ["alan/gumruk-1", "konteyner-limani", "alan/gumruk-2", "konu/gemi", "alan/gumruk-3"],
  distic: ["alan/distic-1", "konu/gemi", "konteyner-limani", "alan/distic-2"],
  vergi: ["alan/vergi-1", "mali-kayit", "alan/vergi-2", "kamu-1", "alan/vergi-3"],
  muhasebe: ["alan/muhasebe-1", "mali-kayit", "alan/muhasebe-2", "kamu-2", "alan/muhasebe-3"],
  finans: ["alan/finans-1", "konu/mobil-banka", "istanbul", "alan/finans-2", "konu/piyasa", "alan/finans-3"],
  lojistik: ["alan/lojistik-1", "konu/trafik", "alan/lojistik-2", "nakliye", "alan/lojistik-3"],
  depolama: ["alan/depolama-1", "konu/silo", "depo", "alan/depolama-2", "alan/depolama-3"],
  denetim: ["alan/denetim-1", "kamu-2", "alan/denetim-2", "mali-kayit"]
};
/* Birbirine çok benzeyen kareler bir aile sayılır; aynı sayfada aileden bir kare gösterilir. */
const AILE = { "nakliye": "lojistik", "depo": "depolama", "konteyner-limani": "distic" };
const aile = p => AILE[p] || (/^alan\/(gumruk)/.test(p) ? p : p.replace(/^alan\//, "").replace(/^(kamu|finans|vergi|muhasebe|denetim|distic|lojistik|depolama)-\d+$/, "$1"));

const sade = s => String(s || "").toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u");

/* items: en yeniden eskiye sıralı haber listesi */
function kur(items) {
  const sira = {};
  Object.keys(HAVUZ).forEach(k => { let i = 0; items.forEach(x => { if (x.cat.indexOf(k) >= 0) sira[k + "|" + x.id] = i++; }); });
  const bellek = {};
  /* haberin aday görselleri, en uygun olandan başlayarak; k: haberin gösterildiği alan */
  function adaylar(x, k) {
    const alan = k && x.cat.indexOf(k) >= 0 ? k : x.cat[0], key = alan + "|" + x.id;
    if (bellek[key]) return bellek[key];
    const L = [], ekle = p => { if (p && L.indexOf(p) < 0) L.push(p); };
    ekle(OZEL[x.id]);
    const metin = sade(x.id.replace(/-/g, " ") + " " + x.title + " " + x.tur);
    KONULAR.forEach(t => { if (t[1].test(metin)) ekle(t[0]); });
    [alan].concat(x.cat.filter(c => c !== alan)).forEach(c => {
      const h = HAVUZ[c] || [], i = sira[c + "|" + x.id] || 0;
      for (let j = 0; j < h.length; j++) ekle(h[(i + j) % h.length]);
    });
    return (bellek[key] = L);
  }
  const asil = (x, k) => adaylar(x, k)[0] || null;
  /* gosterilen: o sayfada kullanılan görsellerin ve ailelerin Map'i (ad → kaç kez) */
  function sec(x, k, gosterilen) {
    const L = adaylar(x, k);
    if (!L.length) return null;
    const kez = a => gosterilen.get(a) || 0;
    const p = L.find(a => !kez(a) && !kez("aile:" + aile(a))) || L.find(a => !kez(a)) || L.slice().sort((a, b) => kez(a) - kez(b))[0];
    gosterilen.set(p, kez(p) + 1);
    gosterilen.set("aile:" + aile(p), kez("aile:" + aile(p)) + 1);
    return p;
  }
  return { adaylar: adaylar, asil: asil, sec: sec };
}
window.MHGORSEL = { kur: kur };
})();
