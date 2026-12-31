# Mevzuat Habercisi: Android ve iOS uygulaması

Bu dal yalnızca mağaza uygulamasını içerir; sitenin kendisi `main` dalındadır.

Uygulama canlı siteyi (https://mevzuathabercin.com) açar. Haberler ve tasarım değişiklikleri siteden kendiliğinden gelir, uygulamanın yeniden yayımlanması gerekmez. Uygulama düzeni (alt sekmeler, kaydet, paylaş, internetsiz okuma) sitenin `js/uygulama.js`, `sw.js` ve `index.html` dosyalarındadır.

- Uygulama kimliği: `com.mevzuathabercin.app`. Mağazada yayımlandıktan sonra değiştirilemez.
- `capacitor.config.json`: açılan adres, açılış ekranı ve sistem çubukları.
- `www/baglanti.html`: ilk açılışta internet yoksa görünen ekran.
- Son dakika bildirimi: Android'de `SonDakika*.java`, iPhone'da `SonDakika.swift`. Kullanıcı açarsa uygulama arka planda sitedeki `haber/son-dakika.json` dosyasını okur. Android yaklaşık 15 dakikada bir, iPhone sistemin uygun gördüğü zamanlarda çalıştırır; anında gönderim yoktur.
- `araclar/`: sanal telefonda deneme betikleri.
- Her gönderimde GitHub uygulamayı derler, sanal Android telefonda ve iPhone'da açıp ekran görüntüsü alır. Android paketi ve görüntüleri `uygulama-cikti`, iPhone görüntüleri `uygulama-cikti-ios` dalına konur.

İmza dosyaları (`.jks`, `.keystore`, `.p12`, `.p8`) bu depoya konmaz; depo herkese açıktır.
