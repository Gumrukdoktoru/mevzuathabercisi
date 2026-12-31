# Çalışma kuralları (Claude, ChatGPT/Codex ve diğer yapay zekâ ajanları için)

Bu dosya, depoda çalışan her ajanın uyacağı kuralları anlatır. Önce `README.md` dosyasını okuyun.

## Dil

- Sitedeki her metin, kod yorumları, commit mesajları ve çekme isteği açıklamaları Türkçe yazılır.
- Kullanıcıya verilen yanıtlar da Türkçedir. İngilizce yazılmaz.

## Neye dokunulur, neye dokunulmaz

- Tasarım ve arayüz değişiklikleri: `index.html` (CSS), `js/app.js`, `js/uygulama.js` (telefon uygulaması) ve `js/gorsel.js` (haber fotoğrafı seçimi).
- `js/data.js`, `media/intro.mp4` ve `media/poster.jpg` her sabah otomatik güncellenir. Bu dosyaları tasarım çalışmasında değiştirmeyin; aksi hâlde ertesi sabahki güncellemeyle çakışır.
- `js/data.js` içindeki veri yapısını (alan adları: `WEEK`, `DAYS`, `ITEMS`, `LEAD`, `TOP`, `GUMRUK_LEAD`, `ARCHIVE_PICKS`, `TILES`, `DATES`, `MARKET`, `SOURCES`, `CATS`, `IMP`) değiştirmeyin. Yeni bir alana ihtiyaç varsa önce çekme isteğinde önerin; `araclar/kontrol.js`, `araclar/make_vdata.js` ve `araclar/GUNLUK-GUNCELLEME.md` birlikte güncellenmelidir.
- `araclar/` klasöründeki dosyalar günlük güncellemenin parçasıdır; değiştirirseniz nedenini çekme isteğinde açıkça yazın.
- `haber/`, `alan/`, `haberler/` ve `sitemap.xml` arama motorları için `node araclar/seo.js` ile `js/data.js`'ten üretilir; elle düzenlenmez. Sayfaların görünümü `css/statik.css` ve `araclar/seo.js` içindedir; bunları değiştiren tasarım çalışması üreticiyi yeniden çalıştırıp çıktıyı da çekme isteğine ekler. `404.html`, henüz sayfası üretilmemiş `/haber/<id>/` adreslerini `#haber-<id>` görünümüne yönlendirir. `media/paylas/` sosyal medya paylaşım görsellerinin (1280x720 JPEG) kopyalarıdır; `media/haber/` altına yeni görsel eklenirse aynı adla buraya da JPEG kopyası konur.

## Teknik sınırlar

- Dış kütüphane, çerçeve, derleme adımı veya CDN yok. Site düz HTML, CSS ve JavaScript'tir; dosyalar olduğu gibi yayınlanır.
- Harici kaynaktan yazı tipi, görsel ya da betik yüklenmez. Görseller SVG olarak koda gömülür veya depoya eklenir.
- Tarayıcı depolaması (`localStorage`, `sessionStorage`) yalnızca `try/catch` içinde kullanılır.
- Gezinme hash ile çalışır: `#ana`, `#bu-hafta`, `#haberler`, `#kategori-<alan>`, `#haber-<id>`, `#takvim`, `#kaydedilenler`, `#alanlar`, `#uygulama`, `#kaynaklar`. Bu adresler korunmalıdır; `#kaynaklar` artık ana sayfayı açar.

## Tasarım ilkeleri

- Açık zemin ve rahat okuma esastır. Sayfa geneline koyu arka plan konmaz; koyu görünüm yalnızca sağ üstteki düğmeyle seçilir.
- Yazı yığını yapılmaz: kısa başlık, bir iki cümlelik özet, büyük ana rakam.
- Alan renkleri sabittir (`--c-gumruk`, `--c-distic`, `--c-vergi`, `--c-muhasebe`, `--c-finans`, `--c-lojistik`, `--c-depolama`, `--c-denetim`); bir alan her yerde aynı renkle görünür.
- Düzen: ekonomi gazetesi. Büyük manşet ve yanında "Son eklenenler" akışı, altında alan bölümleri; bölüm başlıkları alan renginde üst çizgiyle ayrılır.
- Yazı tipleri: başlıklar ve haber metni Newsreader (serif), arayüz ve rakamlar IBM Plex Sans. Dosyalar `fonts/` klasöründe (`nr-*`, `px-*`); `sg-*` dosyaları yalnızca giriş videosu için.
- Haber görselleri yapay zekâ ile üretilmiş temsili fotoğraflardır (`media/haber/`); fotoğrafı olmayan alanlarda `js/art.js` çizim sahneleri kullanılır. Yeni görsel lisanslı ya da üretilmiş olmalı ve hangi haberle ya da alanla eşleştiği belirtilmelidir.
- Sekiz alanın renk şeridi sayfanın en üstünde ve alt bilgide durur.
- Ana logo her sayfanın sol üstünde Can'lı 7/24 Eğitim Merkezi logosudur; ondan büyük ya da önce gelen başka logo konmaz. Ufuk Çetintaş (Gümrük Eğitim Koçu) logosu “Siteyi yöneten” olarak sağda ve daha küçük durur. Alt bilgideki künye bandında ikisi bu sırayla yer alır. “Eğitim ortağı” yazılmaz. Logolar `media/logo/` klasöründedir; renkleri değiştirilmez, koyu zeminde beyaz plaka üzerinde gösterilir (`.lg`).
- Ana renk koyu yeşildir (`--brand`), vurgu altın sarısıdır (`--signal`); turuncu ve lacivert yalnızca logolarda ve alan renklerinde görünür.
- Listelerde etiket azdır: bölüm başlığı alanı söylüyorsa haberin üstünde alan adı yinelenmez; yalnızca “Yükümlülük” ve “Kolaylık” yazılır. Tür ve etki haber sayfasındaki künyededir.
- Telefonda ana sayfa kısa tutulur: alan bölümleri ve arşiv yana kaydırılır (`.snap`).
- Manşet slaytı ve kayan bant yalnızca taze haberi gösterir: sitenin son güncellendiği gün ve önceki iki gün (`js/app.js` içinde `TAZE_GUN`). Haber azsa eski haberle tamamlanmaz, daha az öğe görünür. Yeni gün önde gelir; kayan bantta her haberin günü yazar. Haftanın büyük haberi eskidiyse manşette değil, “Haftanın öne çıkanları” bölümünde durur.
- Son dakika bandı (`#sondakika`) menünün altında, her sayfada görünür. Yalnızca `js/data.js` içinde isteğe bağlı `sonDakika` alanı olan haber içindir: `"SS:DD"` haberin kendi gününü, `"YYYY-AA-GG SS:DD"` Resmî Gazete gününden sonraki giriş gününü belirtir. Bir günde tek haberde kullanılır, giriş gününü izleyen günün güncellemesiyle kendiliğinden kalkar; birden çok haberde varsa en son giren görünür. Haberin kendi sayfasında bant yerine etiket çıkar.
- Yirmi satırdan uzun tablolar ilk on dört satırla açılır, kalanı “Tablonun tamamını göster” düğmesiyle gelir. Yalnızca ilk hücresi dolu satır ara başlık olarak çizilir. 12'li tarife kodları masaüstünde bölünmez, telefonda altıncı rakamdan sonra bölünür.
- Sonucu başka bir haberde açıklanan haber (`js/data.js` içinde isteğe bağlı `sonrasi` alanı) ana sayfada ve önerilerde gösterilmez; sayfası ve arşivdeki yeri durur.
- Takvim sayfası yaklaşan tarihlerle başlar; altı aydan uzak tarihler ve geçenler en altta kapalı durur, aynı güne sekizden fazla tarih yığılırsa ilk altısı görünür.
- Ana sayfanın imzası "Bugünün Resmî Gazetesi" panelidir (günün sayısı ve takip alanına giren kalemler, Gazete'nin içindekiler düzeninde). § işaretli mühür yalnızca tarayıcı sekmesi simgesidir.
- Şablon izlerinden kaçının: bağlantı metinlerine ok (→) eklemeyin, bilgileri orta nokta (·) ile birleştirmeyin, başlıklara büyük harfli etiket koymayın.
- Mevzuat metinleri fıkra numarasıyla ("Md. 3/2" gibi) gösterilmez.
- Kaynaklar bölümü sitede hiçbir yerde gösterilmez: üst menüde, alt bilgide, haber sayfalarında ve `araclar/seo.js`'in ürettiği sayfalarda kaynak listesi, kaynak ağı sayfası ya da “Kaynakları gör” düğmesi yoktur. Kaynak bağlantıları yalnızca doğrulama için `js/data.js` içindeki `src` ve `SOURCES` alanlarında tutulur.
- Telefonda (390 px) yatay taşma olmamalı; klavyeyle gezinme ve odak görünürlüğü korunmalı; `prefers-reduced-motion` dikkate alınmalı.

## Telefon uygulaması

Site telefona uygulama olarak kurulur (`uygulama.webmanifest`, `sw.js`, `js/uygulama.js`); mağaza uygulaması da aynı canlı siteyi açar. Bu yüzden sitede yapılan her değişiklik uygulamaya kendiliğinden yansır, ayrı sürüm gerekmez.

- Ana ekrandan ya da mağaza uygulamasından açılınca `<html>` öğesine `uyg` sınıfı gelir. Alt sekme çubuğu, üst çubuk, kaydet ve paylaş düğmeleri yalnızca `.uyg` altında görünür; tarayıcıdaki site bunlardan etkilenmez. Yeni bir arayüz parçası ikisinde de denenir: tarayıcı kimliğine `MevzuatHabercisiApp` eklenince uygulama düzeni açılır.
- `sw.js` haberi her zaman önce ağdan ister; önbellek yalnızca bağlantı yokken ya da sayfa 6 saniyede açılmazsa kullanılır. Günlük güncellemede `sw.js` değiştirilmez. Yeni bir betik ya da yazı tipi dosyası eklenirse `ILK` listesine yazılır ve `KABUK` adındaki sayı artırılır.
- Uygulama öne gelince `js/data.js` dosyasının ilk 8 KB'ındaki `updated` alanı okunur ve değiştiyse sayfa yenilenir. Bu yüzden gün içinde haber eklenince `WEEK.updated` mutlaka yeni saatle değiştirilir ve `WEEK` dosyanın başında kalır.
- Uygulama simgesi `media/uygulama/` klasöründedir: koyu yeşil zeminde “MH”, altında altın çizgi. § işareti uygulama simgesi olarak kullanılmaz.
- Kaydedilen haberler yalnızca kullanıcının telefonunda durur (`mh-kayit`).
- Son dakika bildirimi yalnızca mağaza uygulamasında vardır ve kullanıcı açarsa çalışır. Uygulama arka planda `haber/son-dakika.json` dosyasını okur; dosyayı `araclar/seo.js` üretir, içinde o an kırmızı bantta duran haber vardır. Bildirim yalnızca `sonDakika` alanı olan haber için gider. Düğmeler `index.html` içinde `#bildirim` ve `#bil-ayar`, davranış `js/uygulama.js` içindedir; mağaza uygulamasının kaynağı `uygulama` dalındadır.

## İçerik kuralları (haber eklenecekse)

- Yalnızca kaynakta yazan bilgi kullanılır; oran, tutar, tarih ve firma adları uydurulmaz.
- Her haberde en az bir çalışan kaynak bağlantısı bulunur.
- Ayrıntılı şema ve kurallar: `araclar/GUNLUK-GUNCELLEME.md`.

## Değişiklikten önce ve sonra

1. Yeni bir dal açın (ör. `tasarim/manset-duzeni`).
2. Değişikliği yapın, ardından denetleyin:
   - `node --check js/app.js`
   - `node araclar/kontrol.js js/data.js`
   - `python3 -m http.server 8000` ile ana sayfayı, bir haber sayfasını ve telefon görünümünü açıp tarayıcı konsolunda hata olmadığını kontrol edin.
3. Çekme isteği açın; açıklamada neyi neden değiştirdiğinizi ve mümkünse önce/sonra ekran görüntüsünü Türkçe yazın.
4. `main` dalına doğrudan yazmayın.

Her sabahki otomatik güncelleme `gunluk/YYYY-AA-GG` dalında "Günlük güncelleme: GG Ay YYYY" başlıklı bir çekme isteği açar; yalnızca `js/data.js`, `media/intro.mp4`, `media/poster.jpg` ve `araclar/seo.js`'in ürettiği `haber/`, `alan/`, `haberler/`, `sitemap.xml` dosyalarını değiştirir. ChatGPT incelemesini en çok 15 dakika bekler; inceleme gelirse bulguları kaynağından doğrulayıp düzeltir, gelmezse kendi kaynak denetimiyle devam eder ve isteği kendisi birleştirir. Canlı site GitHub Pages'tir (`main` dalı): https://mevzuathabercin.com (eski adres https://gumrukdoktoru.github.io/mevzuathabercisi/ buraya yönlenir)

Yayına alma: tasarım değişiklikleri (`index.html`, `js/app.js`, `js/gorsel.js`, `js/art.js`, `fonts/`, `media/haber/`) ayrı bir çekme isteğiyle gelir; Claude dener, `main` dalına alır ve canlı siteye taşır.

Haber fotoğrafları: seçim kuralları `js/gorsel.js` içindedir; hem site hem `araclar/seo.js` bu dosyayı kullanır. Sıra: habere özel görsel (`OZEL`), haberin kimliği, başlığı ve türünde geçen kelimeye göre konu görseli (`KONULAR`, `media/haber/konu/`), hiçbiri yoksa alanın genel havuzu (`HAVUZ`). Aynı ya da çok benzer (`AILE`) fotoğraf bir sayfada iki kez gösterilmez; bir haber de ana sayfada bir kez görünür. Yeni konu görseli eklerken 1280x720 WebP olarak `media/haber/konu/` altına, JPEG kopyasını `media/paylas/konu-<ad>.jpg` olarak koyun ve kelimesini `KONULAR`'a yazın; görselde okunur yazı, marka ya da logo bulunmamalı.


## Code Review Rules

<!-- Bu bölümün başlığı Codex'in tanıdığı addır; içerik Türkçedir. Codex, çekme isteklerini bu kurallara göre inceler. -->

### Günlük haber doğrulama

"Günlük güncelleme: …" başlıklı çekme istekleri haber doğrulama incelemesidir. Bu isteklerde yalnızca `js/data.js` içindeki yeni ve değişen haberleri incele (`haber/`, `alan/`, `haberler/` ve `sitemap.xml` bu dosyadan üretilir; ayrıca inceleme):

- Her haberin `title`, `spot`, `key`, `body`, `tbl`, `dates`, `rg`, `kurum` ve `tur` alanlarını, aynı haberin `src` listesindeki bağlantılarla karşılaştır; mümkünse kaynak sayfayı aç.
- P0 say: kaynakla çelişen ya da yanlış yazılmış oran, tutar, tarih, Resmî Gazete sayısı, karar veya tebliğ numarası, firma ya da ülke adı.
- P1 say: listelenen kaynakların hiçbirinde bulunmayan iddia; kaynağın söylemediği bir yükümlülüğü yazan `todo` maddesi; eksik ya da çalışmayan kaynak bağlantısı; aynı düzenlemenin iki kez eklenmesi; yanlış alan (`cat`) ya da tür (`kind`); fıkra numarasıyla atıf; Türkçe olmayan metin.
- Üslup tercihlerini ve tasarım önerilerini bu isteklerde bulgu olarak yazma.
- Bulguları Türkçe yaz; her bulguda haberin `id` değerini ve dayandığın kaynağı belirt.

### Tasarım değişiklikleri

- `js/data.js`, `media/intro.mp4` ve `media/poster.jpg` dosyalarının değiştirilmesini P1 say.
- Telefonda (390 px) yatay taşma, konsol hatası, kırık hash adresi (`#ana`, `#bu-hafta`, `#haberler`, `#kategori-<alan>`, `#haber-<id>`, `#takvim`, `#kaydedilenler`, `#alanlar`, `#uygulama`, `#kaynaklar`) ya da dış kaynaktan yüklenen dosya P1'dir.

## Review guidelines

Codex'in eski sürümleri bu başlığı okur; kurallar yukarıdaki "Code Review Rules" bölümüyle aynıdır.
