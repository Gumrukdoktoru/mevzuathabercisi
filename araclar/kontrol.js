// Kullanım: node kontrol.js <site/js/data.js>
// data.js'in yayımlanmadan önce tutarlı olduğunu denetler. Hata varsa çıkış kodu 1.
const fs = require("fs"), vm = require("vm");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(process.argv[2], "utf8"), ctx);
const M = ctx.window.MH, err = [], warn = [];
const by = {}, CAT = new Set(M.CATS.map(c => c.k)), KIND = new Set(["m", "d", "g"]);
const isD = s => /^\d{4}-\d{2}-\d{2}$/.test(s);
M.ITEMS.forEach(x => {
  if (by[x.id]) err.push("Yinelenen id: " + x.id);
  by[x.id] = x;
  ["id", "d", "kind", "cat", "imp", "kurum", "tur", "title", "spot", "body", "src"].forEach(k => { if (x[k] === undefined || x[k] === "") err.push(x.id + ": eksik alan " + k); });
  if (!isD(x.d)) err.push(x.id + ": tarih biçimi YYYY-AA-GG olmalı");
  if (!KIND.has(x.kind)) err.push(x.id + ": kind m, d ya da g olmalı");
  if (!M.IMP[x.imp]) err.push(x.id + ": imp geçersiz (" + x.imp + ")");
  (x.cat || []).forEach(c => { if (!CAT.has(c)) err.push(x.id + ": kategori geçersiz " + c); });
  if (!Array.isArray(x.src) || !x.src.length || x.src.some(s => !/^https?:\/\//.test(s[1]))) err.push(x.id + ": en az bir kaynak bağlantısı gerekli");
  if ((x.src || []).some(s => /mevzuat\.net/i.test(s.join(" ")))) err.push(x.id + ": mevzuat.net kaynak olarak gösterilmez; asıl kurum duyurusunu ya da metni bağlayın");
  if (x.sonrasi !== undefined) {
    const y = M.ITEMS.find(o => o.id === x.sonrasi);
    if (!y || y === x) err.push(x.id + ": sonrasi bulunamayan id: " + x.sonrasi);
    else if (y.d < x.d) err.push(x.id + ": sonrasi daha eski bir habere bağlanamaz: " + x.sonrasi);
    else if (y.sonrasi) err.push(x.id + ": sonrasi en son habere bağlanmalı, " + y.id + " de aşılmış");
    if ([M.LEAD, M.GUMRUK_LEAD].concat(M.TOP, M.ARCHIVE_PICKS, M.TILES.map(t => t.id)).indexOf(x.id) >= 0) err.push(x.id + ": sonrasi olan haber LEAD, TOP, GUMRUK_LEAD, ARCHIVE_PICKS ya da TILES içinde olamaz");
  }
  if (x.sonDakika !== undefined && !/^(\d{4}-\d{2}-\d{2} )?([01]\d|2[0-3]):[0-5]\d$/.test(x.sonDakika)) err.push(x.id + ": sonDakika \"SS:DD\" ya da \"YYYY-AA-GG SS:DD\" biçiminde olmalı");
  else if (x.sonDakika && x.sonDakika.length > 5 && x.sonDakika.slice(0, 10) < x.d) err.push(x.id + ": sonDakika günü haberin gününden önce olamaz");
  if (x.key && !x.key.ks) warn.push(x.id + ": key.ks boş");
  if (x.tbl && x.tbl.r.some(r => r.length !== x.tbl.h.length)) err.push(x.id + ": tablo satırı sütun sayısıyla uyuşmuyor");
  (x.dates || []).forEach(dd => { if (!isD(dd[0])) err.push(x.id + ": dates biçimi hatalı"); });
});
(M.SOURCES || []).forEach(g => g.items.forEach(i => { if (/mevzuat\.net/i.test(i.join(" "))) err.push("SOURCES: mevzuat.net kaynaklar listesinde yer almaz"); }));
const W = M.WEEK;
if (M.DAYS.length !== 7) err.push("DAYS tam 7 gün olmalı (şu an " + M.DAYS.length + ")");
if (M.DAYS[0].d !== W.from) err.push("DAYS ilk günü WEEK.from ile aynı olmalı");
if (M.DAYS[M.DAYS.length - 1].d !== W.to) err.push("DAYS son günü WEEK.to ile aynı olmalı");
const inW = x => x.d >= W.from && x.d <= W.to;
[["LEAD", [M.LEAD]], ["GUMRUK_LEAD", [M.GUMRUK_LEAD]], ["TOP", M.TOP], ["ARCHIVE_PICKS", M.ARCHIVE_PICKS], ["TILES", M.TILES.map(t => t.id)]].forEach(([n, ids]) =>
  ids.forEach(i => { if (!by[i]) err.push(n + " bulunamayan id: " + i); }));
if (by[M.LEAD] && !inW(by[M.LEAD])) warn.push("LEAD son 7 günün dışında");
M.TOP.forEach(i => { if (by[i] && !inW(by[i])) warn.push("TOP öğesi son 7 günün dışında: " + i); });
if (M.TILES.length !== 4) err.push("TILES tam 4 kart olmalı");
M.TILES.forEach(t => { if (!CAT.has(t.c)) err.push("TILES kategori geçersiz: " + t.c); });
M.DATES.forEach(x => {
  if (!isD(x.d)) err.push("DATES tarih biçimi hatalı: " + x.t);
  if (x.id && !by[x.id]) err.push("DATES bulunamayan id: " + x.id);
  if (!x.id && !/^https?:\/\//.test(x.u || "")) err.push("DATES kaydında id ya da u (bağlantı) olmalı: " + x.t);
  if (!CAT.has(x.c)) err.push("DATES kategori geçersiz: " + x.c + " (" + x.t + ")");
  if (x.ay !== undefined && x.ay !== true) err.push("DATES ay alanı yalnızca true olabilir: " + x.t);
  if (x.ay && isD(x.d) && new Date(Date.UTC(+x.d.slice(0, 4), +x.d.slice(5, 7), 0)).getUTCDate() !== +x.d.slice(8)) err.push("DATES ay: true kaydında d ayın son günü olmalı: " + x.t);
});
const sdg = {};
M.ITEMS.filter(x => x.sonDakika).forEach(x => { const g = x.sonDakika.length > 5 ? x.sonDakika.slice(0, 10) : x.d; if (sdg[g]) err.push("Aynı gün yalnızca bir haberde sonDakika olabilir: " + sdg[g] + ", " + x.id); sdg[g] = x.id; });
const w = M.ITEMS.filter(inW);
console.log("Pencere:", W.label, "| öğe:", w.length, "| mevzuat değişikliği:", w.filter(x => x.kind === "m").length);
console.log("Günlere göre:", M.DAYS.map(o => o.d.slice(8) + ":" + w.filter(x => x.kind === "m" && x.d === o.d).length).join(" "));
console.log("Toplam öğe:", M.ITEMS.length, "| dosya boyutu:", fs.statSync(process.argv[2]).size, "bayt");
warn.forEach(s => console.log("UYARI:", s));
err.forEach(s => console.log("HATA:", s));
process.exit(err.length ? 1 : 0);
