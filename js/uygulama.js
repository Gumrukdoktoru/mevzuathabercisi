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

/* ── mağaza uygulaması (Capacitor) ── */
if (cap) {
  const App = eklenti("App"), Perde = eklenti("SplashScreen");
  if (App) App.addListener("backButton", () => { if (/^(#ana)?$/.test(location.hash)) App.minimizeApp(); else geri(); });
  if (Perde) Perde.hide();
}
})();
