/* Uygulama katmanı: telefona kurulum, çevrimdışı kullanım, yeni haber denetimi, geri ve paylaş düğmeleri.
   Sayfa ana ekrandan ya da mağaza uygulamasından açıldıysa <html> öğesinde "uyg" sınıfı vardır (index.html başındaki betik koyar);
   alt sekme çubuğu ve üst çubuk yalnızca o zaman görünür. Tarayıcıdaki site bundan etkilenmez. */
(function () {
"use strict";
const $ = s => document.querySelector(s), kok = document.documentElement, UYG = kok.classList.contains("uyg");
const cap = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() ? window.Capacitor : null;
const eklenti = ad => cap && cap.Plugins ? cap.Plugins[ad] : null;

/* ── hizmet çalışanı ── */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost"))
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));

/* ── kurulum ── */
let istem = null;
const tur = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "ios" : /Android/.test(navigator.userAgent) ? "android" : "masa";
kok.dataset.cihaz = tur;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); istem = e; kok.classList.add("kurulur"); });
window.addEventListener("appinstalled", () => { istem = null; kok.classList.remove("kurulur"); });
document.addEventListener("click", async e => {
  if (!e.target.closest("[data-kur]") || !istem) return;
  const i = istem; istem = null; kok.classList.remove("kurulur");
  i.prompt();
  try { await i.userChoice; } catch (h) {}
});

/* ── yeni haber denetimi: uygulama arka plandan dönünce data.js'in yalnızca başı okunur ── */
let son = Date.now(), bekleyen = false;
async function denetle() {
  if (document.hidden || bekleyen || Date.now() - son < 5 * 60e3) return;
  son = Date.now(); bekleyen = true;
  try {
    const y = await fetch("/js/data.js", { cache: "no-store", headers: { Range: "bytes=0-8191" } });
    const m = /updated:\s*"([^"]+)"/.exec((await y.text()).slice(0, 8192));
    if (m && m[1] !== window.MH.WEEK.updated) {
      if (scrollY < 200 && /^(#ana)?$/.test(location.hash)) { location.reload(); return; }
      $("#yenile").hidden = false;
    }
  } catch (h) {} finally { bekleyen = false; }
}
document.addEventListener("visibilitychange", denetle);
window.addEventListener("focus", denetle);
$("#yenile").addEventListener("click", () => location.reload());

/* ── bağlantı durumu ── */
const cev = $("#cevrimdisi");
const durum = () => { cev.hidden = navigator.onLine !== false; if (!cev.hidden) cev.textContent = "İnternet yok. " + window.MH.WEEK.updated + " tarihli haberler gösteriliyor."; };
window.addEventListener("online", () => { durum(); denetle(); });
window.addEventListener("offline", durum);
durum();

if (!UYG) return;

/* ── geri ve paylaş ── */
/* Her adımın sırası geçmiş kaydına yazılır; geri dönülünce liste kaldığı yerden açılır. */
let sira = history.state && history.state.mh || 0;
const yer = new Map();
try { history.scrollRestoration = "manual"; } catch (h) {}
history.replaceState({ mh: sira }, "");
window.addEventListener("scroll", () => yer.set(sira, scrollY), { passive: true });
window.addEventListener("hashchange", () => {
  if (history.state && history.state.mh != null) { sira = history.state.mh; window.scrollTo(0, yer.get(sira) || 0); }
  else { sira++; history.replaceState({ mh: sira }, ""); }
});
const geri = () => { if (sira > 0) history.back(); else location.hash = "#ana"; };
$("#ub-geri").addEventListener("click", geri);
$("#ub-paylas").addEventListener("click", async () => {
  const id = location.hash.slice(7), x = window.MH.ITEMS.find(i => i.id === id);
  if (!x) return;
  const v = { title: x.title, text: x.title, url: "https://mevzuathabercin.com/haber/" + id + "/" }, P = eklenti("Share");
  try { if (P) await P.share({ title: v.title, text: v.title, url: v.url, dialogTitle: "Haberi paylaş" }); else if (navigator.share) await navigator.share({ title: v.title, url: v.url }); else $("#copy").click(); }
  catch (h) { if (h && h.name !== "AbortError" && !cap) $("#copy").click(); }
});
/* Aynı sekmeye yeniden dokununca sayfa başına çık. */
$("#sekmeler").addEventListener("click", e => {
  const a = e.target.closest("a");
  if (a && a.getAttribute("aria-current") === "page" && a.hash === (location.hash || "#ana")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
});

/* ── son dakika bildirimi: yalnızca mağaza uygulamasında ──
   Uygulama arka planda /haber/son-dakika.json dosyasına bakar ve yeni bir son dakika haberi varsa bildirim gösterir. Sunucuya hiçbir bilgi gitmez. */
function bildirim(B) {
  if (!B) return;
  const kart = $("#bildirim"), soru = $("#bil-soru"), dug = $("#bil-dugme"), notu = $("#bil-not"), HAYIR = "mh-bildirim";
  const reddetti = () => { try { return localStorage.getItem(HAYIR) === "hayir"; } catch (h) { return false; } };
  const reddet = () => { try { localStorage.setItem(HAYIR, "hayir"); } catch (h) {} };
  const bant = () => { const a = $("#sondakika a"); return a ? a.hash.slice(7) : ""; };
  let d = { acik: false, izin: "sor" }, yeniAcildi = false;
  const ciz = () => {
    dug.setAttribute("aria-checked", d.acik);
    notu.textContent = !d.acik && d.izin === "yok" ? "Bildirimler telefonun ayarlarından kapalı. Düğmeye dokununca ayarlar açılır." : "Önemli bir karar yayımlanınca telefonunuza haber gelir. Telefonun güç ayarına göre bildirim biraz gecikebilir.";
    if (!yeniAcildi) kart.hidden = d.acik || d.izin === "yok" || reddetti();
    $("#bil-ayar").hidden = false;
  };
  const iste = async f => { try { d = await f() || d; } catch (h) {} ciz(); };
  const ac = () => iste(() => B.ac({ id: bant() }));
  $("#bil-ac").addEventListener("click", async () => {
    await ac();
    if (!d.acik) return;
    yeniAcildi = true; kart.hidden = false; soru.nextElementSibling.hidden = true;
    soru.textContent = "Bildirimler açıldı. Alanlar sekmesinden kapatabilirsiniz.";
    setTimeout(() => { yeniAcildi = false; ciz(); }, 6000);
  });
  $("#bil-hayir").addEventListener("click", () => { reddet(); ciz(); });
  dug.addEventListener("click", () => {
    if (d.acik) { reddet(); iste(() => B.kapat()); }
    else if (d.izin === "yok") B.ayarlar();
    else ac();
  });
  /* Uygulamada zaten görülen son dakika haberi için ayrıca bildirim gelmez. */
  const bak = () => { if (document.hidden) return; if (bant()) B.goruldu({ id: bant() }).catch(() => {}); iste(() => B.durum()); };
  document.addEventListener("visibilitychange", bak);
  bak();
  /* Bildirime dokununca haber açılır; açık duran sayfada o haber henüz yoksa sayfa yeniden yüklenir. */
  B.addListener("haberAc", v => {
    const id = String(v && v.id || "");
    if (!/^[a-z0-9-]+$/.test(id)) return;
    if (window.MH.ITEMS.some(x => x.id === id)) location.hash = "#haber-" + id;
    else if (new URLSearchParams(location.search).get("b") !== id) location.replace("/?kaynak=uygulama&b=" + id + "#haber-" + id);
  });
}

/* ── mağaza uygulaması (Capacitor) ── */
if (cap) {
  const App = eklenti("App"), Perde = eklenti("SplashScreen");
  if (App) App.addListener("backButton", () => { if (/^(#ana)?$/.test(location.hash)) App.minimizeApp(); else geri(); });
  if (Perde) Perde.hide();
  bildirim(eklenti("SonDakika"));
}
})();
