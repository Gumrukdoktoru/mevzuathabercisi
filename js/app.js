/* mevzuathabercisi.com — arayüz (gazete düzeni) */
(function () {
"use strict";
const M = window.MH, ART = window.MHART;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── ikonlar ── */
const P = {
  arr: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>',
  alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5M12 17.3v.2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  play: '<path d="M8 5.5v13l11-6.5z"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
  kayit: '<path d="M6.5 4h11v16.5L12 16.6l-5.5 3.9z"/>',
  indir: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>'
};
const ic = (k, cls) => '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + P[k] + "</svg>";

/* ── tarih ── */
const MON = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const MONS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const DAYL = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const DAYS3 = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
const pd = d => new Date(d + "T00:00:00");
const fD = d => { const x = pd(d); return x.getDate() + " " + MON[x.getMonth()] + " " + x.getFullYear(); };
const fDs = d => { const x = pd(d); return x.getDate() + " " + MONS[x.getMonth()]; };
const fDm = d => { const x = pd(d); return x.getDate() + " " + MON[x.getMonth()]; };
const dayName = d => DAYL[pd(d).getDay()];
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const until = d => Math.round((pd(d) - today()) / 864e5);
const cdLabel = n => n < 0 ? "Geçti" : n === 0 ? "Bugün" : n === 1 ? "Yarın" : n + " gün kaldı";

/* ── veri ── */
const CAT = Object.fromEntries(M.CATS.map(c => [c.k, c]));
const byId = Object.fromEntries(M.ITEMS.map(x => [x.id, x]));
const order = new Map(M.ITEMS.map((x, i) => [x.id, i]));
const sorted = list => list.slice().sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : order.get(a.id) - order.get(b.id)));
const ALL = sorted(M.ITEMS);
const inWeek = x => x.d >= M.WEEK.from && x.d <= M.WEEK.to;
const WEEKM = ALL.filter(x => inWeek(x) && x.kind === "m");
/* Sonucu başka bir haberde açıklanan haber (veride sonrasi: "<id>") ana sayfada ve önerilerde gösterilmez; sayfası ve arşivdeki yeri durur. */
const asildi = x => !!(x.sonrasi && byId[x.sonrasi]);
/* Taze haber: sitenin son güncellendiği gün ve önceki iki gün. Manşet slaytı ve kayan bant yalnızca bunlardan kurulur. */
const TAZE_GUN = 3;
const tazeSinir = pd(M.WEEK.to); tazeSinir.setDate(tazeSinir.getDate() - (TAZE_GUN - 1));
/* Son dakika: haberde sonDakika varsa kırmızı bantta görünür. "SS:DD" haberin kendi günü demektir; Resmî Gazete
   günü ile siteye giriş günü farklıysa "YYYY-AA-GG SS:DD" yazılır. Giriş gününden sonraki günün güncellemesiyle
   kendiliğinden kalkar. Birden çok haberde varsa yalnızca en son giren gösterilir. */
const sdGun = x => x.sonDakika.length > 5 ? x.sonDakika.slice(0, 10) : x.d, sdSaat = x => x.sonDakika.slice(-5);
const SD = M.ITEMS.filter(x => x.sonDakika && sdGun(x) >= M.WEEK.to && !asildi(x)).sort((a, b) => sdGun(a) + sdSaat(a) < sdGun(b) + sdSaat(b) ? 1 : -1)[0];
const sonDakika = x => x === SD;
const GUNCEL = ALL.filter(x => !asildi(x)), TAZE = GUNCEL.filter(x => pd(x.d) >= tazeSinir);
const cv = k => "var(--c-" + k + ")";
const c0 = x => x.cat[0];
const LASTDAY = M.DAYS[M.DAYS.length - 1];
const NEWFROM = M.DAYS.length > 1 ? M.DAYS[M.DAYS.length - 2].d : M.WEEK.to;
const isNew = x => x.d >= NEWFROM;
const rgNo = d => String(d.rg || "").split(" ")[0];

/* ── parçalar ── */
const href = x => "#haber-" + x.id;
const figTxt = key => key.old ? "<s>" + esc(key.old) + "</s>" + esc(key.neu) : esc(key.kv);
const kc = (x, k) => (k && x.cat.indexOf(k) >= 0) ? k : c0(x);
const badge = (x, sm) => '<span class="badge' + (sm ? " sm" : "") + '"><b>' + figTxt(x.key) + "</b><small>" + esc(x.key.ks) + "</small></span>";
const kick = (x, k) => { k = kc(x, k); return '<a class="kick" style="--c:' + cv(k) + '" href="#kategori-' + k + '">' + esc(CAT[k].ad) + "</a>"; };
const impP = x => x.kind === "g" ? '<span class="gd">Ekonomi gündemi</span>' : '<span class="imp imp-' + x.imp + '">' + M.IMP[x.imp] + "</span>";
/* Haber görselleri: seçim kuralları js/gorsel.js içindedir. Sayfa çizilirken gosterilen, o sayfada
   kullanılmış görselleri tutar; aynı fotoğraf bir sayfada ikinci kez görünmez (render() sıfırlar). */
const GRS = window.MHGORSEL.kur(ALL);
let gosterilen = new Map();
const imgTag = (photo, priority) => '<img class="news-photo" src="media/haber/' + photo + '.webp" alt="" ' +
  (priority ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">';
function visual(x, k, priority = false) {
  const photo = GRS.sec(x, k, gosterilen);
  return photo ? imgTag(photo, priority) : ART.scene(k, x.id, { label: CAT[k].ad + " için temsili çizim" });
}
/* Canlı video döngüleri: media/haber/video/<görsel adı>.mp4 dosyası olan görseller manşet slaytında,
   gümrük masasının başında ve alan bölümlerinin başında sessiz video olarak oynar. Hareket azaltma ya da
   veri tasarrufu açıksa yalnızca görsel gösterilir. Yeni video eklerken adını bu listeye yazın. */
const VIDS = ["alan/distic-1", "alan/distic-2", "alan/lojistik-1", "alan/depolama-2", "alan/finans-3"];
const SAVE = !!(navigator.connection && navigator.connection.saveData);
const vidSrc = p => "media/haber/video/" + p.replace("/", "-") + ".mp4";
function media(x, k, first) {
  const v = GRS.sec(x, k, gosterilen);
  if (!v) return ART.scene(k, x.id, { label: CAT[k].ad + " için temsili çizim" });
  if (!RM && !SAVE && VIDS.indexOf(v) >= 0)
    return '<video class="news-photo" muted loop playsinline preload="' + (first ? "auto" : "metadata") + '" poster="media/haber/' + v + '.webp" aria-hidden="true" tabindex="-1"><source src="' + vidSrc(v) + '" type="video/mp4"></video>';
  return imgTag(v, first);
}
const art = (x, cls, withBadge, k, vid) => { k = kc(x, k); return '<a class="img' + (cls ? " " + cls : "") + '" href="' + href(x) + '" tabindex="-1" aria-hidden="true" style="--c:' + cv(k) + '">' + (vid ? media(x, k, false) : visual(x, k, withBadge)) + (withBadge ? badge(x) : "") + "</a>"; };
/* Listelerde yalnızca karar verdiren etiket görünür: yükümlülük ve kolaylık. Tür ve etki, haber sayfasındaki künyededir. */
const impT = x => x.kind !== "g" && (x.imp === "yuk" || x.imp === "kolay") ? '<span class="impt impt-' + x.imp + '">' + M.IMP[x.imp] + "</span>" : "";
const newT = x => isNew(x) ? '<span class="new">Yeni</span>' : "";
const meta = (x, full) => '<div class="meta"><span>' + (full ? fD(x.d) : fDs(x.d)) + "</span>" + (full ? '<span class="mk">' + esc(x.kurum) + "</span>" : "") + impT(x) + newT(x) + "</div>";
const head = (x, tag) => "<" + tag + ' class="hl"><a href="' + href(x) + '">' + esc(x.title) + "</a></" + tag + ">";

const stLead = (x, k) => '<article class="st st-lead">' + art(x, "", true, k) + '<div class="kk">' + kick(x, k) + "</div>" + head(x, "h2") + '<p class="spot">' + esc(x.spot) + "</p>" + meta(x, true) + "</article>";
const stMd = (x, o) => '<article class="st st-md">' + art(x, "", false, o && o.k, o && o.video) + (o && o.k ? "" : '<div class="kk">' + kick(x) + "</div>") + head(x, "h3") + (o && o.spot ? '<p class="spot">' + esc(x.spot) + "</p>" : "") + meta(x) + "</article>";
const stSm = (x, k) => '<article class="st st-sm">' + (typeof k === "string" ? "" : '<div class="kk">' + kick(x) + "</div>") + head(x, "h3") + meta(x) + "</article>";
const stRow = (x, k) => { k = typeof k === "string" ? k : null; return '<article class="st-row"><div class="txt">' + (k ? "" : '<div class="kk">' + kick(x) + "</div>") + head(x, "h3") + '<p class="spot">' + esc(x.spot) + "</p>" + meta(x, true) + "</div>" + art(x, "r43", false, k) + "</article>"; };

const sech = (title, sub, more, c) => '<div class="sech"' + (c ? ' style="--c:' + c + '"' : "") + "><div><h2>" + title + "</h2>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>" + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + "</a>" : "") + "</div>";

/* Takvim satırı. ay: true olan kayıtlarda yalnızca ay bellidir (ör. "Mart 2027, bayram sonrası");
   kutuda gün yerine ay ve yıl, geri sayım yerine "Mart 2027 içinde" yazar. Bu kayıtlarda d ayın son günüdür. */
function dlItem(x, long) {
  const n = until(x.d), h = x.id ? "#haber-" + x.id : x.u, ext = !x.id, dt = pd(x.d);
  const box = x.ay ? "<b>" + MONS[dt.getMonth()] + "</b><span>" + dt.getFullYear() + "</span>" : "<b>" + dt.getDate() + "</b><span>" + MONS[dt.getMonth()] + "</span>";
  const cd = x.ay ? (n < 0 ? "Geçti" : MON[dt.getMonth()] + " " + dt.getFullYear() + " içinde") : cdLabel(n);
  return '<li><a href="' + esc(h) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ' style="--c:' + cv(x.c) + '"><span class="dd' + (x.ay ? " ay" : "") + '">' + box + '</span><span><span class="tt">' + esc(x.t) + "</span>" +
    (long ? '<span class="cd" style="display:block;font-weight:500">' + esc(x.s) + "</span>" : "") + '<span class="cd' + (!x.ay && n <= 7 ? " soon" : "") + '">' + cd + "</span>" + (ext ? '<span class="sr"> (yeni sekmede açılır)</span>' : "") + "</span></a></li>";
}

function bars(active) {
  const cnt = M.DAYS.map(d => WEEKM.filter(x => x.d === d.d).length);
  const max = Math.max(1, Math.max.apply(null, cnt));
  return '<div class="bars anim" role="group" aria-label="Günlere göre değişiklik sayısı">' +
    M.DAYS.map((d, i) => {
      const n = cnt[i], dt = pd(d.d);
      const lbl = fDm(d.d) + " " + DAYL[dt.getDay()] + ": " + (n ? n + " değişiklik" : "değişiklik yok");
      return '<button type="button" class="bar' + (n === max && n ? " top" : "") + '" data-day="' + d.d + '" aria-pressed="' + (active === d.d) + '" aria-label="' + lbl + '" title="' + lbl + '">' +
        '<span class="col' + (n ? "" : " zero") + '" style="height:' + (n ? "calc((100% - 44px) * " + (n / max).toFixed(3) + ")" : "5px") + '"><span class="n">' + (n || "") + "</span></span>" +
        '<span class="d"><b>' + dt.getDate() + "</b>" + DAYS3[dt.getDay()] + "</span></button>";
    }).join("") + "</div>";
}
function growBars(root) {
  const b = $(".bars.anim", root);
  if (!b) return;
  if (RM) { b.classList.remove("anim"); return; }
  requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add("go")));
}
function chartHTML(ch) {
  const mx = Math.max.apply(null, ch.rows.map(r => Math.max(r[1], r[2]))) * 1.18;
  const pc = v => "%" + String(v).replace(".", ",");
  return '<div class="gchart"><div class="gleg"><span><i style="background:var(--rule-2)"></i>' + esc(ch.a) + '</span><span><i style="background:var(--c-distic)"></i>' + esc(ch.b) + "</span></div>" +
    '<div class="gplot">' + ch.rows.map(r => '<div class="ggrp"><span class="gb a" style="height:' + (r[1] / mx * 100) + '%" title="' + r[0] + " sonu, " + esc(ch.a) + ": " + pc(r[1]) + '"><span>' + pc(r[1]) + '</span></span><span class="gb b" style="height:' + (r[2] / mx * 100) + '%" title="' + r[0] + " sonu, " + esc(ch.b) + ": " + pc(r[2]) + '"><span>' + pc(r[2]) + "</span></span></div>").join("") + "</div>" +
    '<div class="gx">' + ch.rows.map(r => "<span>" + r[0] + " sonu</span>").join("") + "</div></div>";
}
function contact() {
  return '<div class="nl"><div><h3>Gözden kaçan bir düzenleme mi var?</h3><p>Duyurmamızı istediğiniz mevzuat değişikliğini ya da düzeltmenizi yazın.</p></div><a class="cta" href="mailto:iletisim@mevzuathabercin.com">iletisim@mevzuathabercin.com</a></div>';
}
const crumb = parts => '<nav class="crumb" aria-label="Konum"><a href="#ana">Ana sayfa</a>' + parts.map(p => ic("chev") + (p[1] ? '<a href="' + p[1] + '">' + esc(p[0]) + "</a>" : "<span>" + esc(p[0]) + "</span>")).join("") + "</nav>";

/* ── Bugünün Resmî Gazetesi ── */
function rgPanel() {
  const sayida = (x, d) => x.rg && String(x.rg).split(" ")[0] === rgNo(d);
  const tracked = M.DAYS.slice().reverse().map(d => ({ d: d, items: ALL.filter(x => sayida(x, d) && !asildi(x)) }));
  const today = tracked[0];
  const lastFull = tracked.find(t => t.items.length);
  const groupOf = x => { const t = String(x.tur || ""); if (/cumhurba/i.test(t)) return "Cumhurbaşkanı kararları"; if (/yönetmelik/i.test(t)) return "Yönetmelikler"; if (/tebliğ/i.test(t)) return "Tebliğler"; if (/genelge/i.test(t)) return "Genelgeler"; if (/karar/i.test(t)) return "Kararlar"; return "Diğer düzenlemeler"; };
  const list = items => {
    const groups = {};
    items.forEach(x => { const g = groupOf(x); (groups[g] = groups[g] || []).push(x); });
    return Object.keys(groups).map(g => '<h3 class="rgh">' + g + '</h3><ul class="rgl">' + groups[g].map(x => '<li style="--c:' + cv(c0(x)) + '"><a href="' + href(x) + '"><span class="rgt">' + esc(x.tur) + '<span class="sr">, ' + esc(CAT[c0(x)].ad) + '</span></span><span class="rgn">' + esc(x.title) + "</span></a></li>").join("") + "</ul>").join("");
  };
  let body;
  const notu = t => today.d.note ? '<details class="rgdet"><summary>' + t + '</summary><p class="rgnote">' + esc(today.d.note) + "</p></details>" : "";
  if (today.items.length) body = list(today.items) + notu("Sayıda başka neler var?");
  else body = (ALL.some(x => sayida(x, today.d)) ? "" : '<p class="rgnone">Bugünkü sayıda takip alanlarına giren düzenleme yok.</p>') +
    notu("Sayıda neler var?") +
    (lastFull ? '<h3 class="rgh rgprev">Son düzenlemeler: ' + fDm(lastFull.d.d) + ", sayı " + esc(rgNo(lastFull.d)) + "</h3>" + list(lastFull.items.slice(0, 3)) : "");
  return '<section class="rgp" aria-labelledby="rg-h"><div class="rgtop"><span class="rgseal" aria-hidden="true">RG</span><div><h2 id="rg-h">Bugünün Resmî Gazetesi</h2><p>' + fD(today.d.d) + ", " + dayName(today.d.d) + ', <b>sayı ' + esc(rgNo(today.d)) + "</b></p></div></div>" + body +
    '<a class="more rgmore" href="#bu-hafta">Son 7 günün sayıları</a></section>';
}

/* ── sayfalar ── */
const state = { cat: null, day: null, tcat: null, list: "all", q: "" };

/* Manşet slaytı: haftanın manşeti ve öne çıkan haberler sırayla geçer. */
const CINE_MS = 7000;
function cine(slides) {
  const n = slides.length;
  return '<section class="cover cine" aria-roledescription="carousel" aria-label="Manşetler" style="--cine-ms:' + CINE_MS + 'ms">' +
    '<div class="cine-track">' + slides.map((x, i) => {
      const k = c0(x), H = i === 0 ? "h1" : "h2";
      return '<article class="cine-slide' + (i === 0 ? " on" : "") + '" aria-roledescription="slide" aria-label="' + (i + 1) + " / " + n + '"' + (i ? ' aria-hidden="true"' : "") + '>' +
        '<a href="' + href(x) + '"' + (i ? ' tabindex="-1"' : "") + '><span class="cover-image kb' + (i % 2) + '" aria-hidden="true">' + media(x, k, i === 0) + "</span>" +
        '<div class="cover-copy"><div class="cover-kind">' + (sonDakika(x) ? "Son dakika" : i === 0 ? "Manşet" : "Öne çıkan") + "<span>" + esc(CAT[k].ad) + "</span></div>" +
        "<" + H + ' class="cine-h">' + esc(x.title) + "</" + H + "><p>" + esc(x.spot) + '</p><div class="cover-foot"><time datetime="' + esc(x.d) + '">' + fD(x.d) + "</time><span>Haberi oku</span></div></div></a></article>";
    }).join("") + "</div>" +
    (n > 1 ? '<div class="cine-bars">' + slides.map((x, i) => '<button type="button" class="cine-bar' + (i === 0 ? " on" : "") + '" data-go="' + i + '" aria-label="' + (i + 1) + ". manşet: " + esc(x.title) + '"' + (i === 0 ? ' aria-current="true"' : "") + "><i></i></button>").join("") + "</div>" +
      '<div class="cine-ctl"><button type="button" class="cine-btn" data-prev aria-label="Önceki manşet">' + ic("chev", "flip") + "</button>" +
      (RM ? "" : '<button type="button" class="cine-btn" data-pause aria-label="Manşetleri durdur">' + ic("pause") + "</button>") +
      '<button type="button" class="cine-btn" data-next aria-label="Sonraki manşet">' + ic("chev") + "</button></div>" : "") +
    "</section>";
}
function initCine() {
  const root = $(".cine");
  if (!root) return;
  const slides = $$(".cine-slide", root), bs = $$(".cine-bar", root), n = slides.length;
  const vid = s => $("video", s);
  const playV = (s, on) => { const v = vid(s); if (!v) return; if (on) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); };
  playV(slides[0], true);
  if (n < 2) return;
  const pb = $("[data-pause]", root);
  let i = 0, userPaused = false, hold = false;
  const sync = () => root.classList.toggle("paused", userPaused || hold);
  function go(k) {
    k = (k + n) % n;
    if (k === i) return;
    const a = slides[i], b = slides[k];
    a.classList.remove("on"); a.setAttribute("aria-hidden", "true"); $("a", a).tabIndex = -1; playV(a, false);
    bs[i].classList.remove("on"); bs[i].removeAttribute("aria-current");
    bs.forEach((x, j) => x.classList.toggle("done", j < k));
    i = k;
    b.classList.add("on"); b.removeAttribute("aria-hidden"); $("a", b).removeAttribute("tabindex"); playV(b, true);
    void bs[i].offsetWidth;
    bs[i].classList.add("on"); bs[i].setAttribute("aria-current", "true");
  }
  bs.forEach((b, j) => {
    b.addEventListener("click", () => go(j));
    $("i", b).addEventListener("animationend", () => { if (b.classList.contains("on") && !root.classList.contains("paused")) go(i + 1); });
  });
  $("[data-prev]", root).addEventListener("click", () => go(i - 1));
  $("[data-next]", root).addEventListener("click", () => go(i + 1));
  if (pb) pb.addEventListener("click", () => {
    userPaused = !userPaused;
    pb.setAttribute("aria-label", userPaused ? "Manşetleri oynat" : "Manşetleri durdur");
    pb.innerHTML = ic(userPaused ? "play" : "pause");
    sync();
  });
  root.addEventListener("mouseenter", () => { hold = true; sync(); });
  root.addEventListener("mouseleave", () => { hold = false; sync(); });
  root.addEventListener("focusin", () => { hold = true; sync(); });
  root.addEventListener("focusout", e => { if (!root.contains(e.relatedTarget)) { hold = false; sync(); } });
  root.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
  });
  let x0 = null;
  root.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

function pageHome() {
  const lead = byId[M.LEAD] || ALL[0];
  const tops = M.TOP.map(id => byId[id]).filter(x => x && x !== lead);
  /* Slayt: taze haberler, yeni gün önde; aynı günde önce günlük güncellemenin seçtikleri, sonra düzenlemeler. Taze haber azsa slayt kısalır ki "Son eklenenler" de yeni kalsın. */
  const secki = [lead].concat(tops), agir = x => secki.indexOf(x) >= 0 ? 0 : x.kind === "m" ? 1 : x.kind === "g" ? 3 : 2;
  const slides = TAZE.slice().sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : agir(a) - agir(b) || secki.indexOf(a) - secki.indexOf(b) || order.get(a.id) - order.get(b.id)).slice(0, Math.min(5, Math.max(3, TAZE.length - 4)));
  if (!slides.length) slides.push(GUNCEL[0]); /* üç gün hiç haber yoksa manşet boş kalmasın */
  /* Bir haber ana sayfada bir kez görünür: her bölüm, kendinden öncekilerin göstermediği haberleri alır. */
  const used = new Set(slides.map(x => x.id));
  const al = (list, n) => { const r = []; for (const x of list) { if (r.length >= n) break; if (used.has(x.id) || asildi(x)) continue; used.add(x.id); r.push(x); } return r; };
  let gLead = byId[M.GUMRUK_LEAD];
  if (!gLead || used.has(gLead.id)) gLead = ALL.find(x => x.cat.includes("gumruk") && !used.has(x.id) && !asildi(x));
  if (gLead) used.add(gLead.id);
  const flow = al(ALL, 4);
  const under = al(secki.filter(inWeek).concat(WEEKM), 3);
  while (under.length < 3) { const n = al(ALL, 1); if (!n.length) break; under.push(n[0]); }
  const gList = al(ALL.filter(x => inWeek(x) && x.kind !== "g" && (x.cat.includes("gumruk") || x.cat.includes("distic"))), 5);
  const gCount = ALL.filter(x => inWeek(x) && x.kind !== "g" && (x.cat.includes("gumruk") || x.cat.includes("distic"))).length;
  const up = M.DATES.filter(x => until(x.d) >= 0).sort((a, b) => a.d < b.d ? -1 : 1);
  const cats6 = M.CATS.filter(c => c.k !== "gumruk" && c.k !== "distic");
  const gItems = ALL.filter(x => x.kind === "g" && !asildi(x));
  const chartItem = gItems.find(x => x.chart) || ALL.find(x => x.chart && !asildi(x));
  const archive = M.ARCHIVE_PICKS.map(id => byId[id]).filter(x => x && !used.has(x.id) && !asildi(x));
  archive.forEach(x => used.add(x.id));
  if (chartItem) used.add(chartItem.id);
  const ecoList = al(gItems, 3);

  let h = '<div class="wrap"><div class="edition">' +
    cine(slides) +
    '<section class="latest"><div class="boxh"><h2>Son eklenenler</h2><a class="more" href="#haberler">Tümü</a></div><ol class="flow">' +
      flow.map(x => '<li><a href="' + href(x) + '" style="--c:' + cv(c0(x)) + '"><span class="flow-meta"><span class="k">' + esc(CAT[c0(x)].ad) + '</span><time datetime="' + x.d + '">' + fDs(x.d) + '</time></span><span class="t">' + esc(x.title) + "</span></a></li>").join("") + "</ol></section>" +
    '<section class="picks"><div class="boxh"><h2>Haftanın öne çıkanları</h2></div><div class="under">' + under.map(x => stMd(x)).join("") + '</div></section>' +
    '<aside class="issue-rail" aria-label="Resmî Gazete ve piyasalar">' + rgPanel() +
      '<section class="mkt" aria-labelledby="mk-h"><h2 id="mk-h">Piyasa kapanışı</h2><dl>' + M.MARKET.items.map(m => "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>").join("") + '</dl><p class="mnote">' + esc(M.MARKET.asof) + "</p></section>" +
    "</aside></div></div>";

  if (gLead) h += '<section class="blk wrap">' + sech('<a href="#kategori-gumruk">Gümrük ve dış ticaret</a>', "Son 7 günde " + gCount + " gelişme", ["#kategori-gumruk", "Tümü"], cv("gumruk")) +
    '<div class="desk">' + stMd(gLead, { spot: true, video: true }) + "<div>" + gList.map(stSm).join("") + "</div>" +
    '<div class="dates"><h3>Yaklaşan tarihler</h3><ul class="dl">' + up.slice(0, 5).map(x => dlItem(x)).join("") + '</ul><p style="margin:10px 0 8px"><a class="more" href="#takvim">Takvimin tamamı</a></p></div></div></section>';

  h += '<section class="blk wrap">' + sech("Haftanın rakamları", M.WEEK.label + ": " + WEEKM.length + " mevzuat değişikliği, " + M.WEEK.rgCount + " Resmî Gazete sayısı", ["#bu-hafta", "Son 7 günün panosu"]) +
    '<div class="nums">' + M.TILES.map(t => '<a class="num" href="#haber-' + t.id + '"><span class="kick" style="--c:' + cv(t.c) + '">' + esc(CAT[t.c].ad) + "</span><b>" + (t.old ? "<s>" + esc(t.old) + "</s>" : "") + esc(t.v) + "</b><span>" + esc(t.l) + "</span></a>").join("") + "</div>" +
    '<div class="week2"><div><div class="wcap"><b>Günlere göre mevzuat değişikliği</b><span>Bir güne dokunun, o günün haberleri açılsın</span></div>' + bars() + "</div>" +
    '<button class="vcard" id="vplay" type="button" aria-label="Günün özeti videosunu tam ekran izle"><img src="media/poster.jpg" alt=""><span class="vp"><i>' + ic("play") + "</i><span><b>Günün özeti videosu</b><small>Son 7 gün, 15 saniyede</small></span></span></button></div></section>";

  h += '<section class="blk wrap" aria-label="Haber alanları"><div class="cgrid snap" tabindex="0" role="group" aria-label="Alanlara göre haberler; telefonda yana kaydırılır">' + cats6.map(c => {
    const list = ALL.filter(x => x.cat.includes(c.k)), wk = list.filter(inWeek).length;
    const top = al(list.filter(x => c0(x) === c.k), 1)[0] || al(list, 1)[0] || list.find(x => !asildi(x));
    const rest = al(list, 3);
    return '<div class="csec">' + sech('<a href="#kategori-' + c.k + '">' + esc(c.ad) + "</a>", wk ? "Son 7 günde " + wk + " haber" : "Son 7 günde haber yok; son düzenlemeler", ["#kategori-" + c.k, "Tümü"], cv(c.k)) +
      (top ? stMd(top, { k: c.k, video: true }) + rest.map(x => stSm(x, c.k)).join("") : '<p class="cempty">Bu alanda henüz haber yok.</p>') + "</div>";
  }).join("") + "</div></section>";

  if (chartItem) h += '<section class="blk wrap">' + sech("Ekonomi gündemi", "Mevzuatın arka planındaki rakamlar", ["#haberler", "Tüm haberler"], cv("finans")) +
    '<div class="eco"><a class="chartbox" href="' + href(chartItem) + '" style="--c:' + cv(c0(chartItem)) + '"><span class="kick" style="--c:' + cv(c0(chartItem)) + '">' + esc(CAT[c0(chartItem)].ad) + '</span><h3 class="hl">' + esc(chartItem.title) + "</h3><p>" + esc(chartItem.spot) + "</p>" + (chartItem.chart ? chartHTML(chartItem.chart) : "") + "</a>" +
    "<div>" + ecoList.map(x => stRow(x)).join("") + "</div></div></section>";

  if (archive.length) h += '<section class="blk wrap">' + sech("Önceki haftalardan", "Hâlâ gündemde olan düzenlemeler", ["#haberler", "Arşiv"]) + '<div class="row4 snap" tabindex="0" role="group" aria-label="Önceki haftalardan haberler; telefonda yana kaydırılır">' + archive.map(x => stMd(x)).join("") + "</div></section>";

  h += '<section class="blk wrap">' + contact() + "</section>";
  return h;
}

function pageWeek() {
  const f = state.cat, d = state.day;
  const pool = ALL.filter(inWeek);
  const counts = Object.fromEntries(M.CATS.map(c => [c.k, pool.filter(x => x.cat.includes(c.k)).length]));
  const vis = pool.filter(x => (!f || x.cat.includes(f)) && (!d || x.d === d));
  const nM = vis.filter(x => x.kind === "m").length, nD = vis.filter(x => x.kind === "d").length, nG = vis.filter(x => x.kind === "g").length;
  const status = (f || d)
    ? (vis.length ? vis.length + " haber gösteriliyor" + (f ? ", alan: " + CAT[f].ad : "") + (d ? ", gün: " + fDm(d) : "") + "." : "Bu seçimle eşleşen haber yok.")
    : nM + " mevzuat değişikliği, " + nD + " kurum duyurusu ve " + nG + " ekonomi gündemi haberi.";
  let feed = "";
  M.DAYS.slice().reverse().filter(x => !d || x.d === d).forEach(day => {
    const its = vis.filter(x => x.d === day.d);
    if (!its.length && f) return;
    feed += '<div class="day"><div class="dayh"><h3>' + fDm(day.d) + ", " + dayName(day.d) + '</h3><span class="rg">Resmî Gazete ' + esc(day.rg) + "</span></div>" +
      (its.length ? its.map(stRow).join("") : '<div class="emptyday">' + esc(day.note || "Takip alanlarına giren düzenleme yayımlanmadı.") + "</div>") + "</div>";
  });
  if (f && !vis.length) {
    const last = ALL.find(x => x.cat.includes(f));
    feed = '<div class="empty" style="margin-top:20px">Son 7 günde ' + esc(CAT[f].ad) + " alanında değişiklik yayımlanmadı." + (last ? ' Bu alandaki son haber: <a href="' + href(last) + '">' + esc(last.title) + "</a> (" + fD(last.d) + ")." : "") + "</div>";
  }
  return '<section class="phead wrap">' + crumb([["Son 7 gün"]]) + '<h1><span class="cb"></span>Son 7 gün</h1><p class="lede">' + M.WEEK.label + ": " + WEEKM.length + " mevzuat değişikliği. " + M.WEEK.rgCount + " Resmî Gazete sayısı, " + M.WEEK.kurumCount + " kurum ve " + M.WEEK.srcCount + " kaynak tarandı." + (M.WEEK.note ? " " + esc(M.WEEK.note) : "") + '</p><div class="hr"></div></section>' +
    '<section class="wrap" style="margin-top:22px"><div class="nums">' + M.TILES.map(t => '<a class="num" href="#haber-' + t.id + '"><span class="kick" style="--c:' + cv(t.c) + '">' + esc(CAT[t.c].ad) + "</span><b>" + (t.old ? "<s>" + esc(t.old) + "</s>" : "") + esc(t.v) + "</b><span>" + esc(t.l) + "</span></a>").join("") + "</div>" +
    '<div style="margin-top:22px"><div class="wcap"><b>Günlere göre mevzuat değişikliği</b><span>Bir güne dokunarak süzün</span></div>' + bars(d) + "</div></section>" +
    '<section class="wrap"><div class="filters" role="group" aria-label="Alana göre süz">' +
      '<button type="button" class="fbtn" data-cat="" aria-pressed="' + (!f) + '">Tümü <small>' + pool.length + "</small></button>" +
      M.CATS.map(c => '<button type="button" class="fbtn" data-cat="' + c.k + '" aria-pressed="' + (f === c.k) + '" style="--c:' + cv(c.k) + '"><i></i>' + esc(c.ad) + " <small>" + counts[c.k] + "</small></button>").join("") +
      (d ? '<button type="button" class="fbtn" data-clearday="1" aria-pressed="true">' + fDm(d) + " ×</button>" : "") +
    '</div><p class="status" role="status" aria-live="polite">' + status + "</p>" + feed + "</section>";
}

function pageList() {
  const q = state.q.trim().toLocaleLowerCase("tr");
  const L = state.list;
  const match = x => !q || (x.title + " " + x.spot + " " + x.kurum + " " + x.tur + " " + x.cat.map(k => CAT[k].ad).join(" ") + " " + (x.body || []).join(" ")).toLocaleLowerCase("tr").includes(q);
  const pass = x => L === "all" || (L === "gundem" ? x.kind === "g" : x.cat.includes(L));
  const vis = ALL.filter(x => pass(x) && match(x));
  const btn = (k, label, n, c) => '<button type="button" class="fbtn" data-list="' + k + '" aria-pressed="' + (L === k) + '"' + (c ? ' style="--c:' + cv(c) + '"' : "") + ">" + (c ? "<i></i>" : "") + label + " <small>" + n + "</small></button>";
  return '<section class="phead wrap">' + crumb([["Tüm haberler"]]) + '<h1><span class="cb"></span>Tüm haberler</h1><p class="lede">' + M.ITEMS.length + ' haber, en yeniden eskiye.</p><div class="hr"></div></section>' +
    '<section class="wrap"><div class="filters" role="group" aria-label="Alana göre süz">' +
    btn("all", "Tümü", M.ITEMS.length) + M.CATS.map(c => btn(c.k, esc(c.ad), M.ITEMS.filter(x => x.cat.includes(c.k)).length, c.k)).join("") + btn("gundem", "Ekonomi gündemi", M.ITEMS.filter(x => x.kind === "g").length) +
    '</div><p class="status" role="status" aria-live="polite">' + (q ? "“" + esc(state.q.trim()) + "” için " : "") + vis.length + " haber</p>" +
    (vis.length ? '<div style="margin-top:6px">' + vis.map(stRow).join("") + "</div>" : '<div class="empty">Aramanızla eşleşen haber yok. <a href="#haberler" id="clearq">Aramayı temizleyin</a> ya da başka bir alan seçin.</div>') +
    "</section>";
}

function pageCat(k) {
  const c = CAT[k];
  const list = ALL.filter(x => x.cat.includes(k));
  const wk = list.filter(inWeek);
  const guncel = list.filter(x => !asildi(x)), ust = (guncel.length ? guncel : list).slice(0, 4), alt = list.filter(x => ust.indexOf(x) < 0);
  const dts = M.DATES.filter(x => x.c === k && until(x.d) >= 0);
  let h = '<section class="phead wrap" style="--c:' + cv(k) + '">' + crumb([[c.ad]]) + '<h1><span class="cb"></span>' + esc(c.ad) + '</h1><p class="lede">' + list.length + " haber. " + (wk.length ? "Son 7 günde " + wk.length + " gelişme var." : "Son 7 günde bu alanda değişiklik yayımlanmadı; aşağıda son düzenlemeler yer alıyor.") + '</p><div class="hr"></div></section>';
  if (!list.length) return h + '<section class="wrap" style="margin-top:24px"><div class="empty">Bu alanda henüz haber yok.</div></section>';
  h += '<div class="wrap"><div class="front"><div>' + stLead(ust[0], k) + (ust.length > 1 ? '<div class="under">' + ust.slice(1).map(x => stMd(x, { k: k })).join("") + "</div>" : "") + "</div>" +
    '<aside class="side">' + (dts.length ? '<section><div class="boxh"><h2>Bu alanda yaklaşan tarihler</h2></div><ul class="dl">' + dts.map(x => dlItem(x)).join("") + "</ul></section>" : "") +
    '<section><div class="boxh"><h2>Diğer alanlar</h2></div><ul class="mini">' + M.CATS.filter(o => o.k !== k).map(o => '<li><a href="#kategori-' + o.k + '" style="font-family:var(--sans);font-size:15px;display:flex;align-items:center;gap:8px"><span style="width:9px;height:9px;border-radius:2px;background:' + cv(o.k) + '"></span>' + esc(o.ad) + "</a></li>").join("") + "</ul></section></aside></div></div>";
  if (alt.length) h += '<section class="blk wrap" style="--c:' + cv(k) + '">' + sech("Daha önceki haberler", "", null, cv(k)) + alt.map(x => stRow(x, k)).join("") + "</section>";
  return h;
}

function pageArticle(id) {
  const x = byId[id];
  const k = c0(x);
  const idx = ALL.indexOf(x), prev = ALL[idx + 1], next = ALL[idx - 1];
  const rel = ALL.filter(o => o !== x && !asildi(o) && o.cat.some(c => x.cat.includes(c))).slice(0, 3);
  const same = ALL.filter(o => o !== x && !asildi(o) && o.cat.includes(k) && rel.indexOf(o) < 0).slice(0, 5);
  const t0 = today();
  let nowMarked = false;
  const tl = (x.dates || []).map(dd => {
    let cls = "";
    if (!nowMarked && pd(dd[0]) >= t0) { cls = ' class="now"'; nowMarked = true; }
    return "<li" + cls + "><b>" + fD(dd[0]) + "</b><span>" + esc(dd[1]) + (until(dd[0]) >= 0 ? " (" + cdLabel(until(dd[0])).toLocaleLowerCase("tr") + ")" : "") + "</span></li>";
  }).join("");
  const tbl = tablo(x.tbl);
  return '<article class="art wrap" style="--c:' + cv(k) + '">' + crumb([[CAT[k].ad, "#kategori-" + k], [x.kind === "g" ? "Ekonomi gündemi" : "Mevzuat"]]) +
    '<div class="agrid"><div>' +
      '<header class="ahead"><div class="tags">' + x.cat.map(c => '<a class="kick" style="--c:' + cv(c) + '" href="#kategori-' + c + '">' + esc(CAT[c].ad) + "</a>").join("") + impP(x) + (sonDakika(x) ? '<span class="sdk">Son dakika</span>' : isNew(x) ? '<span class="new">Yeni</span>' : "") + "</div>" +
        "<h1>" + esc(x.title) + '</h1><p class="spot">' + esc(x.spot) + "</p>" + (asildi(x) ? '<p class="sonrasi"><b>Bu haberden sonra sonuç açıklandı</b><a href="' + href(byId[x.sonrasi]) + '">' + esc(byId[x.sonrasi].title) + "</a></p>" : "") + "</header>" +
      '<div class="ameta"><span>Yayım <b>' + fD(x.d) + "</b></span><span>Kurum <b>" + esc(x.kurum) + "</b></span>" +
        '<div class="article-actions"><button type="button" id="copy">' + ic("link") + "Bağlantıyı kopyala</button></div></div>" +
      '<figure class="hero-img"><span class="img">' + visual(x, k, true) + badge(x) + "</span><figcaption>" + (GRS.asil(x, k) ? "Yapay zekâ ile oluşturulmuş temsili görsel." : "Temsili çizim.") + "</figcaption></figure>" +
      '<div class="prose' + (/^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(x.body[0]) ? "" : " nodc") + '">' +
        "<h2>" + (x.kind === "g" ? "Ayrıntılar" : "Ne değişti?") + "</h2>" + x.body.map(p => "<p>" + esc(p) + "</p>").join("") +
        (x.chart ? '<div style="font-family:var(--sans);margin:10px 0 24px"><b style="font-size:15px">' + esc(x.chart.cap || "") + "</b>" + chartHTML(x.chart) + "</div>" : "") + tbl +
        (x.warn ? '<div class="warn">' + ic("alert") + "<div><b>Dikkat</b>" + esc(x.warn) + "</div></div>" : "") +
        "<h2>Kimleri etkiliyor?</h2>" + '<div class="who">' + x.who.map(w => "<span>" + ic("user") + esc(w) + "</span>").join("") + "</div>" +
        (x.todo && x.todo.length ? '<h2>Ne yapmalısınız?</h2><ul class="todo" id="todo">' + x.todo.map((t, i) => '<li><label><input type="checkbox" data-i="' + i + '"><span>' + esc(t) + "</span></label></li>").join("") + '</ul><p class="prog" id="prog">' + x.todo.length + " adımdan 0 tamamlandı.</p>" : "") +
      "</div></div>" +
      '<aside class="aside" aria-label="Haber künyesi"><div class="abox"><h3>Künye</h3><dl class="kv"><dt>Kurum</dt><dd>' + esc(x.kurum) + "</dd><dt>Tür</dt><dd>" + esc(x.tur) + "</dd><dt>Yayım</dt><dd>" + fD(x.d) + "</dd>" + (x.rg ? "<dt>Resmî Gazete</dt><dd>Sayı " + esc(x.rg) + "</dd>" : "") + "<dt>" + (x.kind === "g" ? "Tarih" : "Yürürlük") + "</dt><dd>" + esc(x.yur) + "</dd><dt>Etki</dt><dd>" + (x.kind === "g" ? "Ekonomi gündemi" : M.IMP[x.imp]) + "</dd></dl></div>" +
        (tl ? '<div class="abox"><h3>Önemli tarihler</h3><ul class="tl">' + tl + "</ul></div>" : "") +
        (same.length ? '<div class="abox"><h3>' + esc(CAT[k].ad) + ' alanında son haberler</h3><ul class="mini">' + same.map(o => '<li><a href="' + href(o) + '">' + esc(o.title) + "<small>" + fD(o.d) + "</small></a></li>").join("") + "</ul></div>" : "") +
      "</aside></div>" +
      (rel.length ? '<section class="blk">' + sech("İlgili haberler", "", null, cv(k)) + '<div class="under" style="border-top:0;padding-top:0;margin-top:0">' + rel.map(o => stMd(o)).join("") + "</div></section>" : "") +
      '<nav class="pn blk" aria-label="Önceki ve sonraki haber">' +
        (prev ? '<a href="' + href(prev) + '"><small>Önceki haber</small><b>' + esc(prev.title) + "</b></a>" : "<span></span>") +
        (next ? '<a class="nx" href="' + href(next) + '"><small>Sonraki haber</small><b>' + esc(next.title) + "</b></a>" : "<span></span>") +
      "</nav></article>";
}

/* ── uygulama sayfaları: kaydedilenler, alanlar ve kurulum (bkz. js/uygulama.js) ── */
const KAYIT = "mh-kayit";
function kayitlar() { try { const a = JSON.parse(localStorage.getItem(KAYIT) || "[]"); return Array.isArray(a) ? a.filter(i => byId[i]) : []; } catch (e) { return []; } }
function kaydetDegis(id) {
  const a = kayitlar(), var_ = a.includes(id), y = var_ ? a.filter(i => i !== id) : [id].concat(a);
  try { localStorage.setItem(KAYIT, JSON.stringify(y)); } catch (e) { toast("Kaydedilemedi; telefonun depolama izni kapalı"); return; }
  toast(var_ ? "Kaydedilenlerden çıkarıldı" : "Kaydedildi");
}
function pageKayit() {
  const L = kayitlar().map(i => byId[i]);
  return '<section class="phead wrap">' + crumb([["Kaydedilenler"]]) + '<h1><span class="cb"></span>Kaydedilenler</h1><p class="lede">' + (L.length ? L.length + " haber. İnternet yokken de açılır." : "Sonra okumak istediğiniz haberler burada durur.") + '</p><div class="hr"></div></section>' +
    '<section class="wrap" style="margin-top:6px">' + (L.length ? L.map(stRow).join("") : '<div class="empty" style="margin-top:20px">Henüz haber kaydetmediniz. Bir haberi açıp sağ üstteki yer imi düğmesine dokunun. <a href="#haberler">Haberlere git</a></div>') + "</section>";
}
function pageAlanlar() {
  return '<section class="phead wrap">' + crumb([["Alanlar"]]) + '<h1><span class="cb"></span>Alanlar</h1><p class="lede">Son 7 gündeki gelişme sayısıyla.</p><div class="hr"></div></section>' +
    '<section class="wrap"><ul class="alanlar">' + M.CATS.map(c => { const n = M.ITEMS.filter(x => x.cat.includes(c.k) && inWeek(x)).length; return '<li><a href="#kategori-' + c.k + '" style="--c:' + cv(c.k) + '"><i aria-hidden="true"></i><b>' + esc(c.ad) + "</b>" + (n ? "<small>" + n + " yeni</small>" : "") + ic("chev") + "</a></li>"; }).join("") +
    '<li><a href="#bu-hafta" style="--c:var(--ink)"><i aria-hidden="true"></i><b>Son 7 gün panosu</b>' + ic("chev") + "</a></li></ul></section>";
}
function pageKurulum() {
  const adim = L => '<ol class="kadim">' + L.map(t => "<li>" + t + "</li>").join("") + "</ol>";
  const ios = '<section class="kur kur-ios"><h2>iPhone ve iPad</h2>' + adim(["Bu sayfayı <b>Safari</b> ile açın.", "<b>Paylaş</b> simgesine dokunun. Yeni iPhone\'larda önce adres çubuğunun yanındaki <b>üç nokta</b>, sonra <b>Paylaş</b>.", "Listeyi kaydırıp <b>Ana Ekrana Ekle</b>\'yi seçin.", "<b>Ekle</b>\'ye dokunun. Simge ana ekranınıza gelir."]) + "</section>";
  const and = '<section class="kur kur-android"><h2>Android</h2><button type="button" class="kbtn" data-kur>' + ic("indir") + 'Uygulamayı yükle</button><div class="kelle">' + adim(["Bu sayfayı <b>Chrome</b> ile açın.", "Sağ üstteki <b>üç nokta</b>ya dokunun.", "<b>Ana ekrana ekle</b>\'yi, ardından <b>Yükle</b>\'yi seçin."]) + "</div></section>";
  return '<section class="phead wrap">' + crumb([["Uygulama"]]) + '<h1><span class="cb"></span>Telefonunuza yükleyin</h1><p class="lede">Haberler ana ekranınızdaki simgeden açılır, internet yokken de okunur. Ücretsizdir, üyelik istemez.</p><div class="hr"></div></section>' +
    '<section class="wrap kurlar">' + and + ios + '<p class="kdip">Bağlantıyı WhatsApp ya da Instagram içinde açtıysanız önce sayfayı Safari ya da Chrome\'da açın; yükleme seçeneği yalnızca orada çıkar.</p></section>';
}

/* Haber tablosu. Yalnızca ilk hücresi dolu satır ara başlıktır. Uzun tablo ilk satırlarıyla açılır, kalanı düğmeyle gelir.
   12'li gümrük tarife kodu tek satırda durur; telefonda altıncı rakamdan sonra bölünür ki tablo yana taşmasın. */
const KOD12 = /^\d{4}\.\d\d(\.\d\d){3}$/;
const TABLO_KISA = 14, TABLO_UZUN = 20;
function tablo(t) {
  if (!t) return "";
  const uzun = t.r.length > TABLO_UZUN;
  const satir = (r, i) => {
    const c = uzun && i >= TABLO_KISA ? "fz" : "";
    return r.length > 1 && r.slice(1).every(v => v === "")
      ? '<tr class="grp ' + c + '"><th scope="colgroup" colspan="' + r.length + '">' + esc(r[0]) + "</th></tr>"
      : "<tr" + (c ? ' class="' + c + '"' : "") + ">" + r.map(v => KOD12.test(v) ? '<td class="gtip">' + v.slice(0, 8) + "<wbr>" + v.slice(8) + "</td>" : (/^%?\d[\d.,]*$/.test(v) ? '<td class="say">' : "<td>") + esc(v) + "</td>").join("") + "</tr>";
  };
  return '<div class="tblw' + (uzun ? " kisa" : "") + '"><table class="tbl">' + (t.cap ? "<caption>" + esc(t.cap) + "</caption>" : "") +
    "<thead><tr>" + t.h.map(v => '<th scope="col">' + esc(v) + "</th>").join("") + "</tr></thead><tbody>" + t.r.map(satir).join("") + "</tbody></table>" +
    (uzun ? '<button type="button" class="tbl-ac" aria-expanded="false">Tablonun tamamını göster</button>' : "") + "</div>";
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest(".tbl-ac");
  if (!b) return;
  const acik = !b.parentNode.classList.toggle("kisa");
  b.setAttribute("aria-expanded", acik);
  b.textContent = acik ? "Tabloyu kısalt" : "Tablonun tamamını göster";
  if (!acik) b.parentNode.scrollIntoView({ block: "start" });
});

/* Takvim: önce yaklaşan tarihler; altı aydan uzak olanlar ve geçenler en altta kapalı durur. Aynı güne sekizden fazla tarih yığılırsa ilk altısı görünür; bir iki tarih için kapalı bölüm açılmaz. */
const GUNLUK_SINIR = 6, YIGILMA = 8, UZAK_GUN = 180;
function pageTakvim() {
  const f = state.tcat, sira = Object.fromEntries(M.CATS.map((c, i) => [c.k, i]));
  const hepsi = M.DATES.slice().sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : sira[a.c] - sira[b.c]);
  const gelen = hepsi.filter(x => until(x.d) >= 0), vis = gelen.filter(x => !f || x.c === f);
  const gecen = hepsi.filter(x => until(x.d) < 0 && (!f || x.c === f)).reverse();
  const btn = (k, label, n) => '<button type="button" class="fbtn" data-tcat="' + k + '" aria-pressed="' + ((f || "") === k) + '"' + (k ? ' style="--c:' + cv(k) + '"' : "") + ">" + (k ? "<i></i>" : "") + label + " <small>" + n + "</small></button>";
  const ul = l => '<ul class="dl dgrid">' + l.map(x => dlItem(x, true)).join("") + "</ul>";
  const aylar = l => { const r = {}; l.forEach(x => { const m = pd(x.d), key = MON[m.getMonth()] + " " + m.getFullYear(); (r[key] = r[key] || []).push(x); }); return r; };
  const months = aylar(vis.filter(x => until(x.d) <= UZAK_GUN)), uzakL = vis.filter(x => until(x.d) > UZAK_GUN), uzak = aylar(uzakL);
  const ay = m => {
    const gun = {}; months[m].forEach(x => { const g = x.d + (x.ay ? "ay" : ""); (gun[g] = gun[g] || []).push(x); });
    const ilk = [], fazla = [];
    Object.keys(gun).forEach(g => { const l = gun[g], cok = l.length > YIGILMA; ilk.push(...(cok ? l.slice(0, GUNLUK_SINIR) : l)); if (cok) fazla.push(l.slice(GUNLUK_SINIR)); });
    return '<section class="blk wrap">' + sech(m, months[m].length + " tarih") + ul(ilk) +
      fazla.map(l => '<details class="tdet"><summary>' + fD(l[0].d) + " için " + l.length + " tarih daha</summary>" + ul(l) + "</details>").join("") + "</section>";
  };
  return '<section class="phead wrap">' + crumb([["Takvim"]]) + '<h1><span class="cb"></span>Yaklaşan tarihler</h1><p class="lede">Yürürlük tarihleri, son başvuru günleri ve ilanlar. Her tarih, ayrıntısını anlatan habere bağlanır.</p><div class="hr"></div></section>' +
    '<section class="wrap"><div class="filters" role="group" aria-label="Alana göre süz">' + btn("", "Tümü", gelen.length) +
      M.CATS.map(c => [c, gelen.filter(x => x.c === c.k).length]).filter(o => o[1]).map(o => btn(o[0].k, esc(o[0].ad), o[1])).join("") + '</div><p class="status" role="status" aria-live="polite">' + vis.length + " yaklaşan tarih</p></section>" +
    Object.keys(months).map(ay).join("") +
    (uzakL.length ? '<section class="blk wrap"><details class="tdet"><summary>Altı aydan uzak tarihler, ' + uzakL.length + "</summary>" + Object.keys(uzak).map(m => '<h3 class="tay">' + m + "</h3>" + ul(uzak[m])).join("") + "</details></section>" : "") +
    (gecen.length ? '<section class="' + (uzakL.length ? "" : "blk ") + 'wrap"><details class="tdet"><summary>Geçen tarihler, ' + gecen.length + "</summary>" + ul(gecen) + "</details></section>" : "");
}

/* ── çerçeve: üst şerit, menü, alt bilgi ── */
const NAVN = { muhasebe: "Muhasebe ve SGK", lojistik: "Lojistik", denetim: "Denetim" };
function frame() {
  $("#tbdate").innerHTML = "<b>" + fD(M.WEEK.to) + '</b> <span class="dn">' + dayName(M.WEEK.to) + "</span>";
  $("#tbrg").innerHTML = '<i aria-hidden="true"></i>Resmî Gazete ' + esc(rgNo(LASTDAY));
  ticker();
  const links = M.CATS.map(c => '<a href="#kategori-' + c.k + '" data-r="kategori-' + c.k + '" style="--c:' + cv(c.k) + '"><i aria-hidden="true"></i>' + esc(NAVN[c.k] || c.ad) + '</a>').join("");
  const extra = '<a href="#takvim" data-r="takvim">Takvim</a>', kur = '<a href="#uygulama" data-r="uygulama">Uygulamayı yükle</a>';
  $("#catnav").innerHTML = '<a href="#ana" data-r="ana">Ana sayfa</a><a href="#haberler" data-r="haberler">Tüm haberler</a><a href="#bu-hafta" data-r="bu-hafta">Son 7 gün</a>' +
    '<span class="nav-topics">' + M.CATS.filter(c => ["gumruk", "distic", "vergi"].includes(c.k)).map(c => '<a href="#kategori-' + c.k + '" data-r="kategori-' + c.k + '">' + esc(c.ad) + '</a>').join("") + '</span><span class="nav-extra">' + extra + '</span><details class="areas"><summary><span class="wide-label">Haber alanları</span><span class="narrow-label">Menü</span></summary>' +
    '<div class="areas-panel">' + links + '<div class="mobile-links">' + extra + kur + '</div></div></details>';
  const areas = $(".areas");
  areas.addEventListener("click", e => { if (e.target.closest("a")) areas.open = false; });
  document.addEventListener("click", e => { if (!areas.contains(e.target)) areas.open = false; });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && areas.open) { areas.open = false; $("summary", areas).focus(); }
  });
  $("#fcats").innerHTML = M.CATS.map(c => '<li><a href="#kategori-' + c.k + '">' + esc(c.ad) + "</a></li>").join("");
}

/* Son dakika bandı: her sayfada, menünün altında; haberin kendi sayfasında gizlenir. */
function sonDakikaBandi() {
  const el = $("#sondakika"), x = SD;
  if (!el) return;
  el.hidden = !x || location.hash === href(x);
  if (x && !el.firstChild) el.innerHTML = '<a class="wrap" href="' + href(x) + '"><b>Son dakika</b><time datetime="' + esc(sdGun(x) + "T" + sdSaat(x) + "+03:00") + '">' + esc(sdSaat(x).replace(":", ".")) + "</time><span>" + esc(x.title) + "</span></a>";
}

/* Kayan bant: son gelişmeler ve piyasa kapanışları. Üzerine gelince ya da düğmeyle durur. */
function ticker() {
  const el = $("#ticker");
  if (!el) return;
  const mk = M.MARKET.items.map(m => '<span class="tk-m">' + esc(m[0]) + " <b>" + esc(m[1]) + "</b></span>").join("");
  const news = TAZE.slice(0, 10).map(x => '<a class="tk-n" href="' + href(x) + '" style="--c:' + cv(c0(x)) + '"><i aria-hidden="true"></i><time datetime="' + esc(x.d) + '">' + (until(x.d) === 0 ? "Bugün" : fDs(x.d)) + "</time>" + esc(x.title) + "</a>").join("");
  const group = '<div class="tk-g">' + mk + news + "</div>";
  el.innerHTML = '<div class="wrap tk-wrap"><span class="tk-label">Son gelişmeler</span><div class="tk-view"><div class="tk-track">' + group +
    (RM ? "" : group.replace('<div class="tk-g">', '<div class="tk-g" aria-hidden="true">').replace(/<a /g, '<a tabindex="-1" ')) + "</div></div>" +
    (RM ? "" : '<button type="button" class="tk-btn" aria-label="Kayan bandı durdur">' + ic("pause") + "</button>") + "</div>";
  if (RM) return;
  const tr = $(".tk-track", el), g = $(".tk-g", el), btn = $(".tk-btn", el);
  const setSpeed = () => { tr.style.animationDuration = Math.max(30, g.offsetWidth / 55) + "s"; };
  setSpeed();
  window.addEventListener("resize", setSpeed);
  btn.addEventListener("click", () => {
    const off = el.classList.toggle("stop");
    btn.setAttribute("aria-label", off ? "Kayan bandı oynat" : "Kayan bandı durdur");
    btn.innerHTML = ic(off ? "play" : "pause");
  });
}

/* Kaydırınca beliren bölümler, sayarak artan rakamlar ve görünürken oynayan videolar */
const TRNUM = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g;
function fmtTR(v, dec, group) {
  const s = v.toFixed(dec).split(".");
  const a = group ? s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") : s[0];
  return s[1] ? a + "," + s[1] : a;
}
function countUp(b) {
  if (!b || b.dataset.cu) return;
  b.dataset.cu = "1";
  const nodes = [];
  const walk = n => n.childNodes.forEach(c => { if (c.nodeType === 3) { if (TRNUM.test(c.nodeValue)) nodes.push([c, c.nodeValue]); TRNUM.lastIndex = 0; } else if (c.nodeName !== "S") walk(c); });
  walk(b);
  if (!nodes.length) return;
  const t0 = performance.now(), dur = 1100;
  const step = now => {
    const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
    nodes.forEach(([node, txt]) => {
      node.nodeValue = t >= 1 ? txt : txt.replace(TRNUM, m => {
        const dec = (m.split(",")[1] || "").length, group = m.indexOf(".") >= 0;
        return fmtTR(parseFloat(m.replace(/\./g, "").replace(",", ".")) * e, dec, group);
      });
    });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
let rvIO = null, vIO = null;
function initMotion(root) {
  if (rvIO) rvIO.disconnect();
  if (vIO) vIO.disconnect();
  const vids = $$("video", root).filter(v => !v.closest(".cine"));
  if (vids.length && "IntersectionObserver" in window) {
    vIO = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
    }), { threshold: 0.25 });
    vids.forEach(v => vIO.observe(v));
  }
  if (RM || !("IntersectionObserver" in window)) { $$(".num b", root).forEach(b => b.dataset.cu = "1"); return; }
  const els = $$(".blk", root);
  $$(".nums .num, .cgrid .csec, .row4 .st", root).forEach((el, j, arr) => {
    const sib = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty("--rd", sib * 90 + "ms");
    els.push(el);
  });
  els.forEach(el => el.classList.add("rv"));
  rvIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add("in");
    rvIO.unobserve(el);
    if (el.classList.contains("num")) countUp($("b", el));
    const bs = $(".bars.anim", el);
    if (bs) setTimeout(() => bs.classList.add("go"), 150);
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  els.forEach(el => rvIO.observe(el));
}

/* ── yönlendirme ── */
function route() {
  let h = (location.hash || "#ana").slice(1);
  if (h === "hafta") h = "bu-hafta";
  /* Kaynaklar bölümü sitede gösterilmiyor; eski #kaynaklar adresi ana sayfayı açar. */
  if (["takvim", "haberler", "bu-hafta", "ana", "kaydedilenler", "alanlar", "uygulama"].indexOf(h) >= 0) return { r: h };
  if (h.indexOf("haber-") === 0 && byId[h.slice(6)]) return { r: "haber", id: h.slice(6) };
  if (h.indexOf("kategori-") === 0 && CAT[h.slice(9)]) return { r: "kategori", k: h.slice(9) };
  return { r: "ana" };
}
let lastKey = "";
function render(keepScroll) {
  const R = route();
  $(".areas").open = false;
  const main = $("#icerik");
  gosterilen = new Map();
  let html, title;
  if (R.r === "bu-hafta") { html = pageWeek(); title = "Son 7 gün, " + M.WEEK.label + " | Mevzuat Habercisi"; }
  else if (R.r === "haberler") { html = pageList(); title = "Tüm haberler | Mevzuat Habercisi"; }
  else if (R.r === "takvim") { html = pageTakvim(); title = "Yaklaşan tarihler | Mevzuat Habercisi"; }
  else if (R.r === "kaydedilenler") { html = pageKayit(); title = "Kaydedilenler | Mevzuat Habercisi"; }
  else if (R.r === "alanlar") { html = pageAlanlar(); title = "Alanlar | Mevzuat Habercisi"; }
  else if (R.r === "uygulama") { html = pageKurulum(); title = "Telefonunuza yükleyin | Mevzuat Habercisi"; }
  else if (R.r === "kategori") { html = pageCat(R.k); title = CAT[R.k].ad + " haberleri | Mevzuat Habercisi"; }
  else if (R.r === "haber") { html = pageArticle(R.id); title = byId[R.id].title + " | Mevzuat Habercisi"; }
  else { html = pageHome(); title = "Mevzuat Habercisi | Gümrük, dış ticaret, vergi ve finansman mevzuatı"; }
  main.innerHTML = html;
  sonDakikaBandi();
  document.title = title;
  const navKey = R.r === "kategori" ? "kategori-" + R.k : R.r === "haber" ? "kategori-" + c0(byId[R.id]) : R.r;
  $$("#catnav a").forEach(a => a.getAttribute("data-r") === navKey ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.body.dataset.r = R.r;
  const sekme = R.r === "kategori" || R.r === "bu-hafta" ? "alanlar" : R.r;
  $$("#sekmeler a").forEach(a => a.hash === "#" + sekme ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  kaydetDurum(R);
  const pr = $("#progress");
  pr.style.display = R.r === "haber" ? "block" : "none";
  if (R.r === "haber") pr.style.setProperty("--c", cv(c0(byId[R.id])));
  const key = location.hash;
  if (!keepScroll && key !== lastKey) { window.scrollTo(0, 0); try { if (!(R.r === "haberler" && document.activeElement === $("#q"))) main.focus({ preventScroll: true }); } catch (e) {} }
  lastKey = key;
  if (RM || !("IntersectionObserver" in window) || !$(".bars.anim", main) || !$(".bars.anim", main).closest(".blk")) growBars(main);
  wire(R);
  initCine();
  initMotion(main);
  onScroll();
}

function kaydetDurum(R) {
  const b = $("#ub-kaydet"), v = R.r === "haber" && kayitlar().includes(R.id);
  b.setAttribute("aria-pressed", v); b.setAttribute("aria-label", v ? "Kaydedilenlerden çıkar" : "Haberi kaydet");
}
$("#ub-kaydet").addEventListener("click", () => { const R = route(); if (R.r === "haber") { kaydetDegis(R.id); kaydetDurum(R); } });

function wire(R) {
  const vp = $("#vplay");
  if (vp) vp.addEventListener("click", showSplash);
  $$(".bar[data-day]").forEach(b => b.addEventListener("click", () => {
    const d = b.getAttribute("data-day");
    if (R.r === "bu-hafta") { state.day = state.day === d ? null : d; render(true); }
    else { state.day = d; state.cat = null; location.hash = "#bu-hafta"; }
  }));
  $$(".fbtn[data-cat]").forEach(b => b.addEventListener("click", () => { state.cat = b.getAttribute("data-cat") || null; render(true); }));
  $$(".fbtn[data-clearday]").forEach(b => b.addEventListener("click", () => { state.day = null; render(true); }));
  $$(".fbtn[data-tcat]").forEach(b => b.addEventListener("click", () => { state.tcat = b.getAttribute("data-tcat") || null; render(true); }));
  $$(".fbtn[data-list]").forEach(b => b.addEventListener("click", () => { state.list = b.getAttribute("data-list"); render(true); }));
  const cq = $("#clearq");
  if (cq) cq.addEventListener("click", e => { e.preventDefault(); state.q = ""; state.list = "all"; $("#q").value = ""; render(true); });
  const cp = $("#copy");
  /* Paylaşılan bağlantı, arama motorlarının da okuduğu kalıcı haber sayfasıdır (araclar/seo.js üretir;
     sayfası henüz üretilmemiş bir haberde 404.html etkileşimli görünüme yönlendirir). */
  if (cp) cp.addEventListener("click", () => { const R = route(); copyLink(R.r === "haber" ? "https://mevzuathabercin.com/haber/" + R.id + "/" : location.href); });
  const td = $("#todo");
  if (td) td.addEventListener("change", () => {
    const all = $$("input", td), n = all.filter(i => i.checked).length;
    $("#prog").textContent = all.length + " adımdan " + n + " tamamlandı.";
  });
}

/* okuma çubuğu */
function onScroll() {
  const pr = $("#progress");
  if (!pr || pr.style.display === "none") return;
  const h = document.documentElement.scrollHeight - innerHeight;
  $("i", pr).style.transform = "scaleX(" + (h > 0 ? Math.min(1, scrollY / h) : 0) + ")";
}
window.addEventListener("scroll", onScroll, { passive: true });

function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove("on"), 2200); }
function copyLink(u) {
  const ok = () => toast("Bağlantı kopyalandı");
  try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(u).then(ok, fallback); return; } } catch (e) {}
  fallback();
  function fallback() {
    try { const ta = document.createElement("textarea"); ta.value = u; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); const r = document.execCommand("copy"); ta.remove(); toast(r ? "Bağlantı kopyalandı" : "Kopyalanamadı; adres çubuğundan kopyalayın"); }
    catch (e) { toast("Kopyalanamadı; adres çubuğundan kopyalayın"); }
  }
}

/* arama */
const qi = $("#q");
qi.addEventListener("input", () => {
  state.q = qi.value;
  if (route().r !== "haberler") { state.list = "all"; location.hash = "#haberler"; }
  else render(true);
});
qi.addEventListener("keydown", e => { if (e.key === "Escape") { qi.value = ""; state.q = ""; if (route().r === "haberler") render(true); } });

/* giriş videosu */
const sp = $("#splash"), sv = $("#sv"), sbar = $("#sbar");
let raf = 0, splashOn = false, lastFocus = null;
function tickBar() { if (!splashOn) return; if (sv.duration) sbar.style.transform = "scaleX(" + Math.min(1, sv.currentTime / sv.duration) + ")"; raf = requestAnimationFrame(tickBar); }
function showSplash() {
  splashOn = true; lastFocus = document.activeElement;
  sp.hidden = false; sp.classList.remove("out"); document.body.classList.add("locked");
  try { sv.currentTime = 0; } catch (e) {}
  const pr = sv.play();
  if (pr && pr.catch) pr.catch(() => hideSplash());
  $("#skip").focus();
  raf = requestAnimationFrame(tickBar);
  clearTimeout(showSplash.t);
  showSplash.t = setTimeout(() => { if (splashOn && sv.currentTime < 0.05) hideSplash(); }, 3500);
}
function hideSplash() {
  if (!splashOn) return;
  splashOn = false; cancelAnimationFrame(raf);
  sp.classList.add("out"); document.body.classList.remove("locked");
  setTimeout(() => { sp.hidden = true; sv.pause(); }, 460);
  if (lastFocus && lastFocus.focus && lastFocus !== document.body) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
}
sv.addEventListener("ended", hideSplash);
sv.addEventListener("error", hideSplash);
$("#skip").addEventListener("click", hideSplash);
document.addEventListener("keydown", e => { if (splashOn && (e.key === "Escape" || e.key === "Enter")) { e.preventDefault(); hideSplash(); } if (splashOn && e.key === "Tab") { e.preventDefault(); $("#skip").focus(); } });

/* başlat */
frame();
$(".skip").addEventListener("click", e => {
  e.preventDefault();
  const main = $("#icerik");
  main.focus({ preventScroll: true });
  main.scrollIntoView();
});
window.addEventListener("hashchange", () => render(false));
render(false);
})();
