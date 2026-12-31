#!/usr/bin/env node
/* Arama motorları için kalıcı sayfalar üretir.
   Kullanım: node araclar/seo.js            (depo kökünden ya da araclar/ içinden)
   Üretilenler (her çalıştırmada baştan yazılır, elle düzenlenmez):
     haber/<id>/index.html     her haber için ayrı, JavaScript gerektirmeyen sayfa
     alan/<alan>/index.html    sekiz alanın haber listesi
     haberler/index.html       bütün haberlerin arşivi
     haber/son-dakika.json     o an geçerli son dakika haberi; mağaza uygulaması bildirim için bunu okur
     sitemap.xml               ana sayfa, liste sayfaları ve bütün haberler
   Sayfalar js/data.js'ten okunur; haber görseli js/gorsel.js kurallarıyla seçilir. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://mevzuathabercin.com";
const AD = "Mevzuat Habercisi";

/* ── veri ── */
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "js/data.js"), "utf8"), ctx);
const M = ctx.window.MH;
if (!M || !Array.isArray(M.ITEMS)) { console.error("HATA: js/data.js okunamadı"); process.exit(1); }

vm.runInContext(fs.readFileSync(path.join(ROOT, "js/gorsel.js"), "utf8"), ctx);

const CAT = {};
M.CATS.forEach(c => { CAT[c.k] = c.ad; });
const order = new Map(M.ITEMS.map((x, i) => [x.id, i]));
const ALL = M.ITEMS.slice().sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : order.get(a.id) - order.get(b.id)));

const GRS = ctx.window.MHGORSEL.kur(ALL);
/* Sonucu başka bir haberde açıklanan haber: önerilerde gösterilmez, sayfasında yeni habere yönlendirilir (js/app.js ile aynı kural). */
const ID = Object.fromEntries(ALL.map(x => [x.id, x]));
const asildi = x => !!(x.sonrasi && ID[x.sonrasi]);
const photoOf = x => GRS.asil(x);

/* ── yardımcılar ── */
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const fD = d => { const [y, m, g] = String(d).split("-").map(Number); return g + " " + AYLAR[m - 1] + " " + y; };
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s));
const fDx = s => (isDate(s) ? fD(s) : s);
const iso = d => d + "T07:00:00+03:00";
const kisalt = (s, n) => { s = String(s).replace(/\s+/g, " ").trim(); if (s.length <= n) return s; const c = s.slice(0, n - 1); return c.slice(0, c.lastIndexOf(" ")).replace(/[,;:.]$/, "") + "…"; };
const haberUrl = x => SITE + "/haber/" + x.id + "/";
const alanUrl = k => SITE + "/alan/" + k + "/";
const figTxt = key => key.old ? "<s>" + esc(key.old) + "</s>" + esc(key.neu) : esc(key.kv);
const ldJson = o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, "\\u003c") + "</script>";

function shareImg(x) {
  const p = photoOf(x);
  if (p) {
    const jpg = "media/paylas/" + p.replace("/", "-") + ".jpg";
    if (fs.existsSync(path.join(ROOT, jpg))) return { url: SITE + "/" + jpg, w: 1280, h: 720 };
  }
  return { url: SITE + "/media/poster.jpg", w: 1280, h: 720 };
}
function photoTag(x) {
  const p = photoOf(x);
  if (!p) return "";
  const file = path.join(ROOT, "media/haber", p + ".webp");
  if (!fs.existsSync(file)) return "";
  const wh = /^(alan|konu)\//.test(p) ? 'width="1280" height="720"' : 'width="768" height="512"';
  return '<figure><img src="/media/haber/' + p + '.webp" ' + wh + ' alt="" fetchpriority="high" decoding="async"><figcaption>Temsili görsel</figcaption></figure>';
}

const PUBLISHER = {
  "@type": "NewsMediaOrganization",
  name: AD,
  url: SITE + "/",
  logo: { "@type": "ImageObject", url: SITE + "/media/logo-512.png", width: 512, height: 512 },
  email: "iletisim@mevzuathabercin.com"
};

const ALAN_ACIKLAMA = {
  gumruk: "Gümrük Kanunu ve Gümrük Yönetmeliği değişiklikleri, Gümrükler Genel Müdürlüğü genelge ve yazıları, gümrük vergileri, yetkilendirilmiş yükümlü ve beyanname usulleri.",
  distic: "İthalat ve ihracat rejimi, damping ve korunma önlemleri, menşe kuralları, ticaret anlaşmaları, yabancı ülke önlemleri ve ihracatçı birliği duyuruları.",
  vergi: "Vergi kanunları, Gelir İdaresi tebliğ ve sirkülerleri, KDV, ÖTV, damga vergisi, yeniden değerleme, gecikme zammı ve vergi takvimi.",
  muhasebe: "Muhasebe ve raporlama standartları, SGK prim ve bildirge düzenlemeleri, çalışma hayatı ve insan kaynaklarını ilgilendiren değişiklikler.",
  finans: "TCMB, BDDK ve SPK kararları, kredi ve kur düzenlemeleri, KKDF, ihracat finansmanı ve ekonomi verileri.",
  lojistik: "Karayolu, denizyolu ve havayolu taşımacılığı düzenlemeleri, sınır kapıları, taşıma belgeleri ve nakliye maliyetlerini etkileyen kararlar.",
  depolama: "Antrepo, geçici depolama yeri, lisanslı depoculuk ve serbest bölge düzenlemeleri.",
  denetim: "Bağımsız denetim, uyum, kara paranın aklanmasının önlenmesi, yaptırım listeleri, kamu ihale ve idari para cezası düzenlemeleri."
};

/* ── ortak sayfa iskeleti ── */
function head(o) {
  return '<!DOCTYPE html>\n<html lang="tr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(o.title) + "</title>\n" +
    '<meta name="description" content="' + esc(o.desc) + '">\n' +
    '<link rel="canonical" href="' + o.url + '">\n' +
    '<meta name="robots" content="index, follow, max-image-preview:large">\n' +
    '<meta property="og:site_name" content="' + AD + '">\n<meta property="og:locale" content="tr_TR">\n' +
    '<meta property="og:type" content="' + (o.type || "website") + '">\n' +
    '<meta property="og:title" content="' + esc(o.ogTitle || o.title) + '">\n' +
    '<meta property="og:description" content="' + esc(o.desc) + '">\n' +
    '<meta property="og:url" content="' + o.url + '">\n' +
    '<meta property="og:image" content="' + o.img.url + '">\n<meta property="og:image:width" content="' + o.img.w + '">\n<meta property="og:image:height" content="' + o.img.h + '">\n' +
    (o.extraMeta || "") +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<link rel="icon" type="image/png" sizes="192x192" href="/media/logo-192.png">\n<link rel="apple-touch-icon" href="/media/logo-192.png">\n' +
    '<link rel="preload" href="/fonts/nr-latin-600.woff2" as="font" type="font/woff2" crossorigin>\n' +
    '<link rel="stylesheet" href="/css/statik.css">\n' +
    o.ld.map(ldJson).join("\n") + "\n</head>\n<body>\n";
}
/* Ana logo Can'lı 7/24 Eğitim Merkezi, siteyi yöneten Ufuk Çetintaş. Ana sayfadaki (index.html) düzenin aynısıdır; 404.html da bu başlığı kullanır. */
const UST = `<a class="brand" href="/" aria-label="Can'lı 7/24 Eğitim Merkezi, Mevzuat Habercisi, ana sayfa"><img class="lg" src="/media/logo/canli-724.webp" width="486" height="279" alt=""><b>Mevzuat <i>Habercisi</i></b></a><a class="yon" href="https://gumrukkocu.com" target="_blank" rel="noopener"><img class="lg" src="/media/logo/uc.webp" width="215" height="160" alt=""><span><small>Siteyi yöneten</small> <b>Ufuk Çetintaş</b> <i>Gümrük Eğitim Koçu</i></span></a>`;
const KUNYE = `<div class="kunye"><div class="k-kurum"><img class="lg" src="/media/logo/canli-724.webp" width="486" height="279" alt="Can Yılmaz, Can'lı 7/24 Eğitim Merkezi" loading="lazy" decoding="async"><p>Mevzuat Habercisi, Can'lı 7/24 Eğitim Merkezi'nin haber sitesidir.</p></div><div class="k-yon"><img class="lg" src="/media/logo/ufuk-cetintas.webp" width="720" height="396" alt="Ufuk Çetintaş, Gümrük Eğitim Koçu" loading="lazy" decoding="async"><p><b>Siteyi yöneten</b>Gümrük Koçu, Can'lı 7/24 Eğitim Merkezi'nin bir parçasıdır. <a href="https://gumrukkocu.com" target="_blank" rel="noopener">gumrukkocu.com</a></p></div></div>`;
function mast(cur) {
  const links = [["/", "Ana sayfa", "ana"], ["/haberler/", "Tüm haberler", "haberler"]].concat(M.CATS.slice(0, 4).map(c => ["/alan/" + c.k + "/", c.ad, c.k]));
  return '<a class="skip" href="#icerik">İçeriğe geç</a>\n<header class="mast"><div class="wrap">' +
    UST +
    '<nav aria-label="Ana menü">' + links.map(l => '<a href="' + l[0] + '"' + (l[2] === cur ? ' aria-current="page"' : "") + ">" + esc(l[1]) + "</a>").join("") + "</nav>" +
    "</div></header>\n";
}
function foot() {
  return '<footer class="foot"><div class="wrap">' + KUNYE +
    "<p><b>Mevzuat Habercisi</b> gümrük, dış ticaret, vergi, muhasebe, finansman, lojistik, depolama ve denetim mevzuatındaki değişiklikleri her sabah sade bir dille özetler.</p>" +
    "<p>Özetler bilgilendirme amaçlıdır; işlemlerde Resmî Gazete'de ve kurumun sitesinde yayımlanan metni esas alın.</p>" +
    '<p>İletişim: <a href="mailto:iletisim@mevzuathabercin.com">iletisim@mevzuathabercin.com</a></p>' +
    "<p>Alanlar: " + M.CATS.map(c => '<a href="/alan/' + c.k + '/">' + esc(c.ad) + "</a>").join(", ") + "</p>" +
    "</div></footer>\n</body>\n</html>\n";
}
const crumbsLd = list => ({ "@type": "BreadcrumbList", itemListElement: list.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: c[1] })) });

/* ── haber sayfası ── */
function haberSayfasi(x) {
  const k = x.cat[0], url = haberUrl(x), img = shareImg(x);
  const desc = kisalt(x.spot, 158);
  const crumbs = [["Ana sayfa", SITE + "/"], [CAT[k], alanUrl(k)], [x.title, url]];
  const news = {
    "@context": "https://schema.org", "@type": "NewsArticle",
    headline: kisalt(x.title, 110), description: desc,
    image: [img.url], datePublished: iso(x.d), dateModified: iso(x.d),
    inLanguage: "tr-TR", articleSection: x.cat.map(c => CAT[c]),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: AD, url: SITE + "/" },
    publisher: PUBLISHER,
    isAccessibleForFree: true
  };
  const meta = '<meta property="article:published_time" content="' + iso(x.d) + '">\n' +
    x.cat.map(c => '<meta property="article:section" content="' + esc(CAT[c]) + '">\n').join("");
  const rel = ALL.filter(y => y.id !== x.id && !asildi(y) && y.cat.indexOf(k) >= 0).slice(0, 6);
  const kv = [["Kurum", x.kurum], ["Tür", x.tur], ["Yayım", fD(x.d)]];
  if (x.rg) kv.push(["Resmî Gazete", "Sayı " + x.rg]);
  kv.push([x.kind === "g" ? "Tarih" : "Yürürlük", fDx(x.yur)]);
  kv.push(["Etki", x.kind === "g" ? "Ekonomi gündemi" : M.IMP[x.imp]]);

  let h = head({ title: x.title + " | " + AD, ogTitle: x.title, desc, url, img, type: "article", extraMeta: meta, ld: [news, Object.assign({ "@context": "https://schema.org" }, crumbsLd(crumbs))] });
  h += mast(k);
  h += '<main id="icerik" class="wrap">\n<nav class="crumbs" aria-label="Konum"><a href="/">Ana sayfa</a> / <a href="/alan/' + k + '/">' + esc(CAT[k]) + "</a></nav>\n";
  h += '<div class="page"><article style="--c:var(--c-' + k + ')">\n';
  h += '<p class="kick">' + x.cat.map(c => '<a style="--c:var(--c-' + c + ')" href="/alan/' + c + '/">' + esc(CAT[c]) + "</a>").join("") + "</p>\n";
  h += "<h1>" + esc(x.title) + "</h1>\n";
  h += '<p class="spot">' + esc(x.spot) + "</p>\n";
  if (asildi(x)) h += '<p class="sonrasi"><b>Bu haberden sonra sonuç açıklandı</b> <a href="/haber/' + x.sonrasi + '/">' + esc(ID[x.sonrasi].title) + "</a></p>\n";
  h += '<p class="meta"><time datetime="' + x.d + '">' + fD(x.d) + "</time>, <b>" + esc(x.kurum) + "</b>" + (x.rg ? ", Resmî Gazete sayı " + esc(x.rg) : "") + "</p>\n";
  h += photoTag(x) + "\n";
  if (x.key) h += '<div class="key"><b>' + figTxt(x.key) + "</b><span>" + esc(x.key.ks) + "</span></div>\n";
  h += '<div class="body">' + (x.body || []).map(p => "<p>" + esc(p) + "</p>").join("\n") + "</div>\n";
  if (x.tbl && x.tbl.h) {
    h += '<div class="tbl"><table>' + (x.tbl.cap ? "<caption>" + esc(x.tbl.cap) + "</caption>" : "") +
      "<thead><tr>" + x.tbl.h.map(c => '<th scope="col">' + esc(c) + "</th>").join("") + "</tr></thead><tbody>" +
      x.tbl.r.map(r => r.length > 1 && r.slice(1).every(c => c === "") ? '<tr><th scope="colgroup" colspan="' + r.length + '">' + esc(r[0]) + "</th></tr>" : "<tr>" + r.map(c => "<td>" + esc(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>\n";
  }
  if (x.who && x.who.length) h += "<h2>Kimleri etkiliyor</h2>\n<ul class=\"l\">" + x.who.map(w => "<li>" + esc(w) + "</li>").join("") + "</ul>\n";
  if (x.todo && x.todo.length) h += "<h2>Yapılacaklar</h2>\n<ol class=\"l\">" + x.todo.map(w => "<li>" + esc(w) + "</li>").join("") + "</ol>\n";
  if (x.warn) h += '<div class="warn"><h2>Dikkat</h2><p>' + esc(x.warn) + "</p></div>\n";
  if (x.dates && x.dates.length) h += "<h2>Tarihler</h2>\n<dl class=\"kv\">" + x.dates.map(d => '<dt><time datetime="' + esc(d[0]) + '">' + esc(fDx(d[0])) + "</time></dt><dd>" + esc(d[1]) + "</dd>").join("") + "</dl>\n";
  h += "<h2>Künye</h2>\n<dl class=\"kv\">" + kv.map(r => "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>").join("") + "</dl>\n";
  h += '<p class="live">Bu haberi yapılacaklar listesi ve son 7 günün panosuyla birlikte <a href="/#haber-' + x.id + '">sitenin etkileşimli görünümünde açın</a>.</p>\n';
  h += "</article>\n";
  h += '<aside class="rel" style="--c:var(--c-' + k + ')"><h2>' + esc(CAT[k]) + " alanında diğer haberler</h2><ul>" +
    rel.map(y => '<li><a href="/haber/' + y.id + '/">' + esc(y.title) + '</a><time datetime="' + y.d + '">' + fD(y.d) + "</time></li>").join("") +
    '</ul><p><a href="/alan/' + k + '/">' + esc(CAT[k]) + " alanındaki bütün haberler</a></p></aside>\n";
  h += "</div>\n</main>\n" + foot();
  return h;
}

/* ── liste sayfaları ── */
function listeOgesi(x, tag) {
  const k = x.cat[0];
  return '<li style="--c:var(--c-' + k + ')"><span class="k">' + esc(CAT[k]) + '</span><time datetime="' + x.d + '">' + fD(x.d) + "</time>" +
    "<" + tag + '><a href="/haber/' + x.id + '/">' + esc(x.title) + "</a></" + tag + "><p>" + esc(x.spot) + "</p></li>";
}
function listeLd(name, url, items) {
  return {
    "@context": "https://schema.org", "@type": "CollectionPage", name, url, inLanguage: "tr-TR",
    isPartOf: { "@type": "WebSite", name: AD, url: SITE + "/" },
    mainEntity: { "@type": "ItemList", itemListElement: items.slice(0, 50).map((x, i) => ({ "@type": "ListItem", position: i + 1, url: haberUrl(x), name: x.title })) }
  };
}
function alanSayfasi(k) {
  const items = ALL.filter(x => x.cat.indexOf(k) >= 0);
  const url = alanUrl(k), title = CAT[k] + " mevzuatı haberleri ve son değişiklikler | " + AD;
  const desc = kisalt(CAT[k] + " alanındaki mevzuat değişiklikleri her sabah: " + ALAN_ACIKLAMA[k], 158);
  const img = items.length ? shareImg(items[0]) : { url: SITE + "/media/poster.jpg", w: 1280, h: 720 };
  let h = head({ title, ogTitle: CAT[k] + " mevzuatı haberleri", desc, url, img, ld: [listeLd(CAT[k] + " haberleri", url, items), Object.assign({ "@context": "https://schema.org" }, crumbsLd([["Ana sayfa", SITE + "/"], [CAT[k], url]]))] });
  h += mast(k);
  h += '<main id="icerik" class="wrap" style="--c:var(--c-' + k + ')">\n<nav class="crumbs" aria-label="Konum"><a href="/">Ana sayfa</a> / <a href="/haberler/">Tüm haberler</a></nav>\n';
  h += '<p class="kick"><a style="--c:var(--c-' + k + ')" href="/alan/' + k + '/">' + esc(CAT[k]) + "</a></p>\n";
  h += "<h1>" + esc(CAT[k]) + " mevzuatı haberleri</h1>\n";
  h += '<p class="lede">' + esc(ALAN_ACIKLAMA[k]) + " Bu sayfada alandaki " + items.length + " haber yeniden eskiye sıralı. Son haber: " + (items[0] ? fD(items[0].d) : "yok") + ".</p>\n";
  h += '<nav class="cats" aria-label="Diğer alanlar">' + M.CATS.filter(c => c.k !== k).map(c => '<a style="--c:var(--c-' + c.k + ')" href="/alan/' + c.k + '/">' + esc(c.ad) + "</a>").join("") + "</nav>\n";
  h += '<ul class="list">' + items.map(x => listeOgesi(x, "h2")).join("\n") + "</ul>\n</main>\n" + foot();
  return h;
}
function arsivSayfasi() {
  const url = SITE + "/haberler/", title = "Tüm mevzuat haberleri: gümrük, dış ticaret, vergi ve finansman | " + AD;
  const desc = "Gümrük, dış ticaret, vergi, muhasebe, finansman, lojistik, depolama ve denetim mevzuatındaki değişikliklerin tam arşivi.";
  let h = head({ title, ogTitle: "Tüm mevzuat haberleri", desc, url, img: { url: SITE + "/media/poster.jpg", w: 1280, h: 720 }, ld: [listeLd("Tüm haberler", url, ALL), Object.assign({ "@context": "https://schema.org" }, crumbsLd([["Ana sayfa", SITE + "/"], ["Tüm haberler", url]]))] });
  h += mast("haberler");
  h += '<main id="icerik" class="wrap">\n<nav class="crumbs" aria-label="Konum"><a href="/">Ana sayfa</a></nav>\n';
  h += "<h1>Tüm haberler</h1>\n";
  h += '<p class="lede">Takip ettiğimiz sekiz alandaki ' + ALL.length + " haber, yeniden eskiye. Son güncelleme: " + esc(M.WEEK.updated) + ".</p>\n";
  h += '<nav class="cats" aria-label="Alanlar">' + M.CATS.map(c => '<a style="--c:var(--c-' + c.k + ')" href="/alan/' + c.k + '/">' + esc(c.ad) + "</a>").join("") + "</nav>\n";
  let ay = "";
  const parts = [];
  ALL.forEach(x => {
    const a = x.d.slice(0, 7);
    if (a !== ay) { if (ay) parts.push("</ul>"); ay = a; const [y, m] = a.split("-").map(Number); parts.push('<h2 class="month">' + AYLAR[m - 1] + " " + y + '</h2>\n<ul class="list">'); }
    parts.push(listeOgesi(x, "h3"));
  });
  if (ay) parts.push("</ul>");
  h += parts.join("\n") + "\n</main>\n" + foot();
  return h;
}

/* ── yaz ── */
function temizle(dir) { fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true }); }
function yaz(rel, html) { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }

["haber", "alan", "haberler"].forEach(temizle);
ALL.forEach(x => {
  if (!/^[a-z0-9-]+$/.test(x.id)) { console.error("HATA: geçersiz haber kimliği: " + x.id); process.exit(1); }
  yaz("haber/" + x.id + "/index.html", haberSayfasi(x));
});
/* Son dakika bildirimi: kural js/app.js'teki kırmızı bantla aynıdır; geçerli haber yoksa "haber" alanı null olur. */
const sdGun = x => x.sonDakika.length > 5 ? x.sonDakika.slice(0, 10) : x.d;
const SD = ALL.filter(x => x.sonDakika && sdGun(x) >= M.WEEK.to && !asildi(x)).sort((a, b) => (sdGun(a) + a.sonDakika.slice(-5) < sdGun(b) + b.sonDakika.slice(-5) ? 1 : -1))[0];
yaz("haber/son-dakika.json", JSON.stringify({ haber: SD ? { id: SD.id, baslik: SD.title, zaman: sdGun(SD) + "T" + SD.sonDakika.slice(-5) + ":00+03:00" } : null }) + "\n");
M.CATS.forEach(c => yaz("alan/" + c.k + "/index.html", alanSayfasi(c.k)));
yaz("haberler/index.html", arsivSayfasi());

const son = ALL.length ? ALL[0].d : M.WEEK.to;
const urls = [[SITE + "/", M.WEEK.to, "daily", "1.0"], [SITE + "/haberler/", son, "daily", "0.8"]]
  .concat(M.CATS.map(c => { const f = ALL.find(x => x.cat.indexOf(c.k) >= 0); return [alanUrl(c.k), f ? f.d : son, "daily", "0.7"]; }))
  .concat(ALL.map(x => [haberUrl(x), x.d, "monthly", "0.6"]));
yaz("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => "  <url><loc>" + u[0] + "</loc><lastmod>" + u[1] + "</lastmod><changefreq>" + u[2] + "</changefreq><priority>" + u[3] + "</priority></url>").join("\n") + "\n</urlset>\n");

console.log("Tamam: " + ALL.length + " haber sayfası, " + M.CATS.length + " alan sayfası, arşiv ve sitemap.xml (" + urls.length + " adres) üretildi.");
