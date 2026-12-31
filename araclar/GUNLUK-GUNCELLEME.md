# Mevzuat Habercisi: günlük güncelleme talimatı

Bu dosya, her sabah çalışan zamanlanmış görevin izleyeceği adımları anlatır. Görev kendi başına çalışır; kullanıcıya soru sormaz, makul olanı yapar ve sonunda Türkçe bir özet gönderir.

- Canlı site: https://mevzuathabercin.com (GitHub Pages, `main` dalından yayımlanır; eski https://gumrukdoktoru.github.io/mevzuathabercisi/ adresi buraya yönlenir). Depodaki `CNAME` dosyasına dokunma.
- Depo: https://github.com/Gumrukdoktoru/mevzuathabercisi
- Önizleme kopyası (isteğe bağlı): Claude artifact `e5fcacbf-119f-4f76-a72b-1d94b0a99639`
- Marka: Mevzuat Habercisi, Can'lı 7/24 Eğitim Merkezi'nin haber sitesi. Siteyi yöneten: Ufuk Çetintaş, Gümrük Eğitim Koçu (Gümrük Koçu, Can'lı 7/24 Eğitim Merkezi'nin bir parçasıdır). “Eğitim ortağı” ifadesi kullanılmaz.
- Dil: kullanıcıya ve siteye yazılan her şey Türkçe. İngilizce yazma.

Site `main` dalına giren her değişiklikle birkaç dakika içinde kendiliğinden güncellenir. Bu yüzden günün işi, `js/data.js` ve giriş videosunu depoda güncelleyip arama motoru sayfalarını yeniden ürettikten sonra günün çekme isteğini `main` dalına almaktır.

## 1. Depoyu al

1. `mcp__claude-code-remote__add_repo` ile `Gumrukdoktoru/mevzuathabercisi` deposunu `access: "push"` ile ekle, verdiği klonlama komutunu çalıştır, ardından `mcp__claude-code-remote__register_repo_root` ile klasörü kaydet. Erişim reddedilirse dur ve raporda bunu yaz; sonuç uydurma.
2. Klonda `git config user.name "Gumrukdoktoru"` ve `git config user.email "noreply@users.noreply.github.com"` ayarlı değilse ayarla.
3. `git fetch origin` ve `git checkout -B gunluk/YYYY-AA-GG origin/main` (bugünün İstanbul tarihi). Uzakta aynı adlı dal varsa onun üzerinden devam et.
4. Düzenlemeden önce `js/data.js` dosyasını depo dışına `is/onceki-data.js` olarak kopyala.

Gerekli araçlar depodadır: `araclar/kontrol.js`, `araclar/make_vdata.js`, `araclar/render.py`, `araclar/intro.html`, `araclar/fonts/`. Chrome (`/usr/bin/google-chrome`), python playwright ve ffmpeg ortamda hazırdır; eksikse yükle.

## 2. Bugünü tara

Bugün = görevin çalıştığı gün (Europe/Istanbul). Resmî Gazete gece yarısı yayımlandığı için bugünün sayısı sabah hazırdır. Bir önceki günün akşamı yayımlanan kurum duyurularını da kontrol et (data.js'te yoksa önceki günün tarihiyle ekle).

Bakılacak yerler (WebSearch ve WebFetch ile):

- Resmî Gazete içindekiler: "Resmi Gazete'de bugün GG.AA.YYYY" araması (Bloomberg HT, NTV, Lexpera, alomaliye sayfaları). resmigazete.gov.tr doğrudan okunamıyor; arama özetlerini ve aynalarını kullan.
- https://www.mevzuat.net/Guncellik.aspx ve https://www.mevzuat.net/ yalnızca haber bulmak için taranabilir (GGM yazıları, genelgeler, ithalatta haksız rekabet tebliğleri, AB önlemleri, BTB). mevzuat.net haberde kaynak olarak gösterilmez ve Kaynaklar listesine eklenmez; bilgiyi asıl kurumun duyurusundan, yazısından ya da Resmî Gazete metninden doğrulayıp onu bağla. Asıl kaynağı bulunamayan haber eklenmez.
- Ticaret Bakanlığı ve Gümrükler Genel Müdürlüğü duyuruları; İhracatçı birlikleri (https://oaib.org.tr/duyurular-ve-bilgilendirme, https://immib.org.tr).
- Vergi ve muhasebe: GİB duyuru ve sirkülerleri (alomaliye.com aynaları), SGK, KGK, TÜRMOB.
- Finansman: TCMB, BDDK, SPK bülteni, SEDDK genelgeleri.
- Lojistik ve depolama: Ulaştırma ve Altyapı Bakanlığı, gümrüklü antrepo ve geçici depolama düzenlemeleri.
- Teyit ve ayrıntı için: Anadolu Ajansı, Foreks, Endeks24, Dünya, Ekonomim, CNBC-e haberleri. Tablo ve oranları birden fazla kaynakla karşılaştır.
- Piyasa: Bloomberg HT "Piyasalarda günün özeti <dün>" sayfası (USD/TRY, EUR/TRY, gram altın, ons, BIST 100 kapanışı).

Takip alanları: gümrük, dış ticaret, vergi, muhasebe/SGK/İK, finansman, lojistik ve nakliye, depolama, denetim ve uyum. Üniversite yönetmelikleri, atamalar, imar planları gibi alan dışı kalemler haber yapılmaz; günün notuna sayıca yazılır.

**Bugün zaten eklenmişse:** `WEEK.to` bugünse gece ya da gün içinde bir son dakika haberi girilmiş ve pencere kaydırılmış demektir. Pencereyi bir daha kaydırma, eklenmiş haberi yeniden yazma; o günün kalan haberlerini ekle, `DAYS` içindeki bugünün notunu ve `WEEK` özetini tamamla, `updated` saatini yenile.

**Eksik günler:** `WEEK.to` dünden eskiyse önceki çalışmalar yapılamamış demektir. Yeni pencerenin (bugün − 6 gün ile bugün arası) eksik kalan her günü için Resmî Gazete sayısını ve takip alanlarındaki gelişmeleri ayrı ayrı tara ve ekle. Pencerenin dışında kalan eski eksik günleri geriye dönük doldurma.

## 3. data.js'i güncelle

`window.MH` içindeki yapılar:

- `WEEK`: `from` = bugün − 6 gün, `to` = bugün, `label` = "12–18 Kasım 2026" biçimi (aylar farklıysa "28 Kasım – 4 Aralık 2026"), `rgCount` = DAYS içindeki Resmî Gazete sayısı (normalde 7), `kurumCount` ve `srcCount` = son 7 günde haberi çıkan kurum ve kullanılan kaynak sayısı (yaklaşık olabilir), `updated` = "18 Kasım 2026, 07:10" biçiminde İstanbul saati, `note` = isteğe bağlı tek cümle (boş bırakılabilir).
- `DAYS`: her zaman tam 7 gün. En eski günü çıkar, bugünü `{ d: "YYYY-AA-GG", rg: "33435" }` olarak sona ekle. Sayıyı yayımlanan nüshadan doğrula. Mükerrer sayı varsa `rg: "33435 ve mükerrer"` yaz. Alan dışı kalemler varsa `note: "3 üniversite yönetmeliği yayımlandı; takip alanlarının dışında."` gibi bir not ekle.
- `ITEMS`: yeni haberleri dosyada ilgili gün başlığının altına ekle (`/* ───────── 19 KASIM ───────── */` gibi). Eski haberleri silme; pencereden çıkanlar sitede "Önceki haftalardan" ve arşivde görünmeye devam eder. data.js 1 MB'ı geçerse 90 günden eski ve hiçbir listede kullanılmayan haberleri silebilirsin.
- `LEAD`: son 7 günün en geniş etkili değişikliği. `GUMRUK_LEAD`: son 7 günün en önemli gümrük ya da dış ticaret haberi. `TOP`: son 7 günden 4 haber (LEAD hariç). Bu iki seçki özet videosunu ve ana sayfadaki “Haftanın öne çıkanları” bölümünü belirler. Manşet slaytı ve kayan bant ise son 3 günün haberlerinden kendiliğinden kurulur; `LEAD` ya da `TOP` içindeki bir haber son 3 gün içindeyse kendi gününün başına geçer. Bu yüzden son 3 günün en önemli haberi varsa `TOP` içine mutlaka alın. `ARCHIVE_PICKS`: pencereden yeni çıkmış, hâlâ gündemde olan 4 haber.
- `TILES`: tam 4 kart, son 7 günün en çarpıcı rakamları: `{ id, c, v, l, old? }`. `v` kısa olsun (en çok 12 karakter idealdir, ör. "50.000 TL", "%3 – %7,8", "12 ay", "0,80 $/kg"). Eski değer varsa `old: "5.000"`. `l` en çok 60 karakter.
- `DATES`: yaklaşan son tarihler `{ d, t, s, c, id?, u?, ay? }`. Her kayıtta ya `id` (habere bağlanır) ya da `u` (dış bağlantı, yeni sekmede açılır) bulunur. `ay: true` yalnızca ayı belli olan kayıtlar içindir (ör. "Mart 2027, bayram sonrası"); bu kayıtlarda `d` ayın son günüdür ve takvimde gün yerine ay gösterilir. Yeni haberlerde son tarih varsa ekle; 30 günden eski tarihleri temizle. `u` bağlantılı eğitim ve kurs duyurularını (Can'lı 7/24, Gümrük Koçu, Altınsoy gibi) kullanıcı ekletir; tarihleri geçmeden silme, değiştirme.
- `MARKET`: dünkü kapanış değerleri ve `asof` metni ("17 Kasım kapanışı, kaynak Bloomberg HT" gibi). Bulunamazsa olduğu gibi bırak.

Haber şeması:

```
{ id: "kisa-kebab-id", d: "YYYY-AA-GG", kind: "m" | "d" | "g", cat: ["gumruk", "distic"], imp: "yuk" | "usul" | "bilgi" | "kolay",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ 2026/32", rg: "33434" ya da null, yur: "Yayım günü" ya da tarih,
  title: "Sade, en çok 90 karakterlik başlık",
  spot: "Ne değişti, kimi etkiliyor: 1–2 cümle.",
  key: { kv: "5 yıl", ks: "Kısa açıklama" }  ya da  { old: "5.000 TL", neu: "50.000 TL", ks: "..." },
  body: ["2–4 kısa paragraf"],
  tbl: { cap: "isteğe bağlı", h: ["Sütun", ...], r: [["satır", ...]] },   (isteğe bağlı)
  who: ["Etkilenenler"], todo: ["Yapılacaklar, emir kipiyle"], warn: "isteğe bağlı dikkat notu",
  dates: [["YYYY-AA-GG", "Yayım ve yürürlük"]],
  sonrasi: "yeni-haberin-idsi",   (isteğe bağlı; aşağıya bakın)
  sonDakika: "00:40",   (isteğe bağlı; aşağıya bakın)
  src: [["Kaynak adı, tarih", "https://..."]] }
```

`sonrasi`: Yeni bir haber, sitedeki eski bir haberin sonucunu açıklıyorsa (toplantı bekleniyordu, karar çıktı; taslak görüşteydi, yayımlandı; süre uzatıldı) eski habere `sonrasi: "<yeni haberin id'si>"` ekleyin. Eski haber ana sayfadan ve önerilerden kalkar; sayfası, arşivdeki yeri ve metni durur, üstünde yeni habere yönlendiren bir not çıkar. Her sabah yeni haberleri yazdıktan sonra son 15 günün haberlerine bu gözle bakın. Yalnızca gerçekten geçerliliğini yitiren haberde kullanın; aynı konudaki ayrı bir gelişme için kullanmayın.

`sonDakika`: Haberin siteye girdiği İstanbul saati, "SS:DD". Haber o gün boyunca menünün altındaki kırmızı bantta görünür, ertesi günün güncellemesiyle kendiliğinden kalkar. Resmî Gazete günü ile siteye giriş günü farklıysa (akşam çıkan mükerrer sayı gece yarısından sonra girildiyse) `d` Resmî Gazete günü kalır, `sonDakika: "YYYY-AA-GG SS:DD"` yazılır; pencere ve `DAYS` bu yüzden kaydırılmaz. Bant giriş gününün sonuna kadar durur. Sabah güncellemesinde kendiliğinden kullanma; yalnızca kullanıcı bir haberi son dakika olarak istediğinde ekle, gün içinde eklenmişi silme. Bir günde tek haberde olur. Bu alan, uygulamayı kuranların telefonuna bildirim de gönderir (`node araclar/seo.js` çalışınca `haber/son-dakika.json` yazılır); yayımlandıktan sonra haberin `id` değeri değiştirilmez, değişirse aynı haber için ikinci bildirim gider.

Tabloda (`tbl.r`) yalnızca ilk hücresi dolu, kalanları `""` olan satır ara başlık olarak çizilir.

- `kind`: `m` = bağlayıcı düzenleme (Resmî Gazete'de yayımlanan kanun, karar, yönetmelik, tebliğ; genelge; GGM yazısı ve talimatı; kurul kararı; Türk ihracatçısını doğrudan bağlayan yabancı ülke önlemi). `d` = kurum duyurusu ve bilgilendirme (sınav sonucu, birlik duyurusu, yabancı ülke soruşturması bildirimi). `g` = ekonomi gündemi (rapor, veri, destek paketi).
- `imp`: `yuk` yeni yükümlülük ya da maliyet, `usul` usul ve süreç değişikliği, `bilgi` bilgilendirme, `kolay` kolaylık ya da süre uzatımı.
- `cat` anahtarları: gumruk, distic, vergi, muhasebe, finans, lojistik, depolama, denetim.

Yazım kuralları:

- Yalnızca kaynakta yazan bilgiyi kullan. Oran, tutar, tarih ve firma adlarını kaynaktan aynen al; tahmin etme. Emin olamadığın ayrıntıyı yazma. Her haberde en az bir çalışan bağlantı olsun.
- Kaynak metinden uzun alıntı yapma; kendi cümlelerinle, kısa ve sade yaz.
- Fıkra numarasıyla atıf yapma ("Md. 3/2" gibi yazma).
- "Yapılacaklar" maddeleri kaynağa dayanmalı; kaynağın söylemediği bir yükümlülük uydurma.
- Aynı düzenlemeyi iki kez ekleme: id ve başlıklara bakarak mevcut haberleri kontrol et.
- Bugün takip alanlarında hiçbir değişiklik yoksa yine de DAYS ve WEEK'i kaydır, `updated`'ı yenile, günün notunu yaz.

## 4. Denetle

```
node araclar/kontrol.js js/data.js        # HATA satırı varsa düzelt, tekrar çalıştır
```

## 5. ChatGPT ile birlikte kontrol et (GitHub çekme isteği)

Her günün haberleri ChatGPT'nin (Codex) incelemesine sunulur. Codex, çekme isteğini `AGENTS.md` içindeki "Code Review Rules" bölümüne göre inceler.

1. Önce bir önceki günün çekme isteğine sonradan gelmiş Codex yorumlarına bak. Geçerli düzeltmeleri bugünkü taslağa ekle.
2. Denetlenmiş `js/data.js` dosyasını günün dalına commit edip gönder. `main` hedefli, "Günlük güncelleme: GG Ay YYYY" başlıklı bir çekme isteği aç (varsa açık olanı kullan): `gh api repos/Gumrukdoktoru/mevzuathabercisi/pulls -f title=... -f head=gunluk/YYYY-AA-GG -f base=main -f body=...`. Açıklamada eklenen ve değişen haberlerin kimliklerini, başlıklarını ve kaynak bağlantılarını ver.
3. Çekme isteğine yalnızca `@codex review` yazan bir yorum bırak; bu yorumun içine başka cümle ekleme. Açıklamalı çağrılar 16–21 Aralık 2026'da beş gün yanıtsız kaldı, yalın çağrıya 15 saniyede yanıt geldi. Codex'in neyi denetleyeceği `AGENTS.md` içinde yazılıdır; güne özgü istekleri (haber kimlikleri, doğrulanacak sayılar) çekme isteğinin açıklamasına yaz. Dört dakika içinde Codex'ten "Codex Review Summary" yorumu gelmezse yalın çağrıyı bir kez daha yaz.
4. En çok 15 dakika boyunca iki dakikada bir incelemeleri ve yorumları kontrol et (`.../pulls/N/reviews`, `.../pulls/N/comments`, `.../issues/N/comments`; yazar adında codex ya da chatgpt geçenler). Gelen her bulguyu kaynağından kendin doğrula, haklı olanları düzelt, sonucu çekme isteğine Türkçe yorum olarak yaz.
5. İnceleme gelmezse yayını bekletme: kendi kaynak denetimini tamamla, çekme isteğine "Codex incelemesi süresinde gelmedi; haberler kaynaklarıyla tek tek karşılaştırıldı" notunu yaz ve devam et. Ortamda yetkilendirilmiş Codex CLI varsa `node araclar/ortak-kontrol.js is/onceki-data.js js/data.js` ile ek bir bağımsız denetim de çalıştırabilirsin.
6. Bir haberin kaynağı doğrulanamıyorsa o haberi taslaktan çıkar; günün geri kalanını yayımla.

## 6. Videoyu üret

```
cd araclar
node make_vdata.js ../js/data.js /tmp/vdata.json
python3 render.py all /tmp/vdata.json ../media      # media/intro.mp4 + media/poster.jpg
python3 render.py stills /tmp/vdata.json 5.6 9.8     # still_05.60.png ve still_09.80.png (araclar/ altına)
```

Kareleri Read ile aç ve bak: sayı, gün çubukları ve dört kart taşmadan görünmeli. Gerekiyorsa TILES metinlerini kısaltıp yeniden üret. Ara dosyaları (still_*.png, out/) commit etme.

## 7. Yayınla ve birleştir

1. `js/data.js` son hâlini aldıktan sonra (Codex düzeltmeleri dâhil) arama motoru sayfalarını üret: `node araclar/seo.js`. Bu komut `haber/<id>/index.html` (her haber için kalıcı sayfa), `alan/<alan>/index.html`, `haberler/index.html` ve `sitemap.xml` dosyalarını baştan yazar. Google haberleri bu sayfalardan dizine ekler; bu adım atlanırsa yeni haberler aramada görünmez. Üretilen dosyaları elle düzenleme.
2. `media/intro.mp4`, `media/poster.jpg` ve üretilen `haber/`, `alan/`, `haberler/`, `sitemap.xml` değişikliklerini günün dalına commit edip gönder (`git add js/data.js media/intro.mp4 media/poster.jpg haber alan haberler sitemap.xml`).
3. Çekme isteğini birleştir: `gh api -X PUT repos/Gumrukdoktoru/mevzuathabercisi/pulls/<numara>/merge -f merge_method=squash`. `main` ilerlediği için birleşmezse dalı `git rebase origin/main` ile güncelle, `git push --force-with-lease` yap ve yeniden dene (en çok 3 kez). Yine olmazsa çekme isteğini açık bırak ve raporda belirt.
4. Birleşen değişiklik GitHub Pages'te birkaç dakika içinde yayına girer.
5. İsteğe bağlı önizleme kopyası: `mcp__claude-artifacts__publish_files` aracı varsa artifact'a yalnızca `js/data.js`, `media/intro.mp4` ve `media/poster.jpg` dosyalarını yayınla (önce `list_files` ile base_version al). Araç yoksa ya da hata verirse bu adımı atla; canlı site GitHub Pages'tir.

**Kesin kural:** Günlük çekme isteği yalnızca `js/data.js`, `media/intro.mp4`, `media/poster.jpg` dosyalarını ve `node araclar/seo.js` komutunun ürettiği `haber/`, `alan/`, `haberler/`, `sitemap.xml` dosyalarını değiştirir. `index.html`, `js/app.js`, `js/art.js`, `css/`, `fonts/`, `media/haber/`, `media/paylas/`, `araclar/`, `robots.txt`, `404.html`, `CNAME` ve diğer dosyalara dokunma. Artifact'a da yalnızca bu üç dosyayı yayınla; `read_file` ile okunan bir HTML kopyasını asla yayınlama. Tasarım değişiklikleri ayrı çekme istekleriyle gelir ve Claude ile yapılan sohbette yayına alınır.

## 8. Raporla

SendUserMessage ile kullanıcıya Türkçe, kısa bir özet gönder: bugünün Resmî Gazete sayısı, eklenen haberler (başlık ve alan), ChatGPT incelemesinin sonucu (geldi mi, kaç bulgu, kaçı düzeltildi), çekme isteğinin bağlantısı, son 7 günün toplam mevzuat değişikliği sayısı ve site bağlantısı (https://mevzuathabercin.com). Doldurulan eksik günleri, yapılamayan adımları ve açık konuları açıkça yaz.
