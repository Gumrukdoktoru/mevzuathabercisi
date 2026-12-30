/* mevzuathabercisi.com — içerik verisi (24–30 Aralık 2026 haftası ve arşiv) */
window.MH = (function () {

/* Kayan 7 günlük pencere. Günlük güncellemede from/to/label/updated ve DAYS birlikte güncellenir. */
const WEEK = { from: "2026-12-24", to: "2026-12-30", label: "24–30 Aralık 2026", rgCount: 7, kurumCount: 16, srcCount: 89,
  updated: "30 Aralık 2026, 06:10", note: "Gümrük müşavirliği asgari ücret tarifesinin 2027 için genel olarak %30, mali müşavirlik asgari ücret tarifesinin %27,83 artırılması, imalatta 5 puanlık SGK prim indiriminin 2027 sonuna uzatılması, geçici vergi beyannamelerinin 1 Ocak'tan itibaren yalnızca e-Beyan'dan alınacak olması, ikinci el araç satışında bekleme süresinin 4 aya inip kilometre şartının kalkması, BDDK'nın kullanılmayan kart limitlerinin azaltılması hükmünü kaldırması, taksi işletmelerine KDV'de %1,5 oranlı hasılat esaslı usul getirilmesi, Birleşik Krallık'ın sınırda karbon düzenlemesinin 1 Ocak'ta mali yükümlülükle başlaması, tasfiye edilecek ithal eşyaya nispi ek mali yükümlülük uygulanması, gümrüksüz satış mağazalarında sevkin elektronik bildirime bağlanması, A.TR ve menşe ispat belgesi bedellerinin 2027'de 40 TL'ye çıkması, PET cipste korunma önleminden muaf 10.926 tonluk kontenjanın kullanım usulünün belirlenmesi, Çevre Kanunu ve İklim Kanunu cezalarının %27,83 artması, basit usul ve işletme esasında bütün faturaların 1 Ocak'tan itibaren e-Arşiv'e geçmesi, tüketici hakem heyeti sınırının 237 bin TL'ye çıkması, Macaristan ve Polonya geçiş belgelerinde yaptırımın beş kat artırılması ve restoran ve kahve zincirlerinde 27 teşebbüse rekabet soruşturması açılması haftanın öne çıkanları." };

const CATS = [
  { k: "gumruk",   ad: "Gümrük" },
  { k: "distic",   ad: "Dış ticaret" },
  { k: "vergi",    ad: "Vergi" },
  { k: "muhasebe", ad: "Muhasebe, SGK ve İK" },
  { k: "finans",   ad: "Finansman" },
  { k: "lojistik", ad: "Lojistik ve nakliye" },
  { k: "depolama", ad: "Depolama" },
  { k: "denetim",  ad: "Denetim ve uyum" }
];

const IMP = { yuk: "Yükümlülük", usul: "Usul", bilgi: "Bilgi", kolay: "Kolaylık" };

const DAYS = [
  { d: "2026-12-24", rg: "33470", note: "Hazine ve Maliye Bakanlığında atamalar, doğum yardımı tutarının yeniden belirlenmesi, devlet memurlarına zam ve tazminat cetvellerinin 2027'de de uygulanması, EİT Kültür Enstitüsü Şartının Türkiye bakımından sona erdirilmesi, Ankara Kızılcahamam'da Türkiye Sağlık Vadisi Endüstri Bölgesi ilanı, Yataklı Tedavi Kurumları İşletme Yönetmeliği ile tasarım gözetimi, planlı alanlar imar, trafik görevleri, sayaç muayenesi, ölçü aletleri muayene ve damgalama ücretleri ve odalar ve borsalar bütçe ve muhasebe yönetmeliklerinde değişiklik, su, elektrik ve gaz sayaçları tamir ve ayar ücret tarifesi ile bir Danıştay Onüçüncü Daire kararı yayımlandı; takip alanlarının dışında. Türkiye Ürün İhtisas Borsası aracılık yönetmeliğindeki geçiş süresi de 31 Aralık 2028'e uzatıldı." },
  { d: "2026-12-25", rg: "33471", note: "Enerji nakil hatları ve Palandöken GİS projesi için acele kamulaştırma, İzmir'de arazi toplulaştırması ve Fatih'te yenileme alanına ilişkin Cumhurbaşkanı kararları, atamalar, İşkolları Yönetmeliği ile Binalarda Enerji Performansı Yönetmeliği değişiklikleri, elektrik ve doğal gaz iletim yatırımlarına ilişkin 2026/16 sayılı Cumhurbaşkanlığı Genelgesi, yurt dışı tebligat ve istinabe tebliği, enerji kimlik belgesi uzmanlarına ilişkin tebliğ değişikliği ile doğal gaz, petrol, LPG ve elektrik piyasalarında 2027 idari para cezalarını belirleyen dört tebliğ yayımlandı; takip alanlarının dışında." },
  { d: "2026-12-26", rg: "33472", note: "İzmir'de kentsel dönüşüm kapsamında yapım yardımına ilişkin Cumhurbaşkanı kararı, bir atama kararı, Orman Kanunu ek 15. maddesinin uygulanmasına dair yönetmelik, iki Sayıştay yönetmeliği değişikliği, 2027 bilirkişilik asgari ücret tarifesi, Hukuk Muhakemeleri Kanunu gider avansı ve tanık ücret tarifeleri ile içme suyu arıtma tesislerini işletecek personelin eğitimi ve sertifikalandırılmasına ilişkin tebliğ yayımlandı; takip alanlarının dışında." },
  { d: "2026-12-27", rg: "33473", note: "Özyeğin Üniversitesi Yabancı Diller Yüksekokulu İngilizce Hazırlık Programı Eğitim ve Öğretim Yönetmeliği, Sivas Bilim ve Teknoloji Üniversitesi Alaşım Geliştirme ve Eklemeli İmalat Uygulama ve Araştırma Merkezi Yönetmeliği ile EPDK'nın 17 ve 24 Aralık tarihli kurul kararları (organize sanayi bölgelerinin elektrik dağıtım bedelleri, 2027 serbest tüketici limiti ve doğal gaz iletim tarifesi gibi enerji piyasası kararları) yayımlandı; takip alanlarının dışında." },
  { d: "2026-12-28", rg: "33474", note: "Ankara Hacı Bayram Veli Üniversitesi Yapay Zeka Hukuku Uygulama ve Araştırma Merkezi Yönetmeliği, Ankara Yıldırım Beyazıt Üniversitesi Kariyer Planlaması ve Yönetimi Uygulama ve Araştırma Merkezi Yönetmeliği, İstanbul Arel Üniversitesi Ana Yönetmeliğinde değişiklik ile ön lisans ve lisans yönetmeliği ve Orta Doğu Teknik Üniversitesi Lisansüstü Eğitim Öğretim Yönetmeliği yayımlandı; takip alanlarının dışında." },
  { d: "2026-12-29", rg: "33475", note: "İcra ve İflâs Kanunu uyarınca elektronik ortamda yapılacak satışlara ilişkin yönetmelikte değişiklik, Sağlık Hizmetlerinin Denetimine İlişkin Usul ve Esaslar Hakkında Yönetmelik, uluslararası sağlık turizmi yönetmeliğinde değişiklik, 2027 Yılı Arabuluculuk Asgari Ücret Tarifesi ve kamu konutlarının 2027 kira bedellerini belirleyen Milli Emlak Genel Tebliği (Sıra No: 429) yayımlandı; takip alanlarının dışında. Yargı bölümünde Danıştay Dördüncü Dairesine ait bir karar yer aldı." },
  { d: "2026-12-30", rg: "33476", note: "Yurt dışından getirilen bazı cihazlardan alınan TRT maktu ücretlerinin 2027'de değişmeden uygulanmasına, kamu kurumlarının anlaşma yapmadan alabileceği mal ve hizmetlerin parasal limitlerine ve kamu kurumlarının mal ve hizmetlerinden ücretsiz ya da indirimli yararlanmaya ilişkin üç Cumhurbaşkanı kararı; taşınmaz değerleme raporu verilerinin Tapu ve Kadastro Genel Müdürlüğüne elektronik gönderimi, Hasta Hakları Yönetmeliği, oda ve borsa disiplin cezaları ile TOBB genel kurul ve organ seçimi yönetmeliklerindeki değişiklikler; enerji verimliliği yetki belgesi ve sertifika bedelleri, Enerji Verimliliği Kanunu, sivil havacılık ve Helal Akreditasyon Kurumu idari para cezalarına ilişkin tebliğler ile iki Özelleştirme İdaresi kararı yayımlandı; takip alanlarının dışında." }
];

/* kind: m = mevzuat değişikliği, g = ekonomi gündemi */
const ITEMS = [
/* ───────── 11 KASIM ───────── */
{ id: "kore-implant-damping", d: "2026-11-11", kind: "m", cat: ["gumruk", "distic"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ", rg: "33427", yur: "Yayım günü",
  title: "Kore implant parçalarında damping önlemi brüt kilograma göre uygulanacak",
  spot: "Ticaret Bakanlığı, Kore menşeli protez diş bağlantı parçalarına uygulanan damping önleminin tablosunu yeniden düzenledi. Kilogram başına uygulanan tutarlar artık brüt ağırlık üzerinden hesaplanacak.",
  key: { old: "$/kg", neu: "$/kg brüt", ks: "Kilogram bazlı önlemlerde ölçü birimi" },
  body: [
    "Değişiklik, 2025/4 sayılı İthalatta Haksız Rekabetin Önlenmesine İlişkin Tebliğ'deki önlem tablosunu yeniden düzenliyor. Önlem, GTİP 9021.29.00.00.00 altında sınıflandırılan protez dişlere ait bağlantı parçalarını kapsıyor.",
    "Kilogram bazında uygulanan önlemlerin ölçü birimi 'ABD doları/kg' yerine 'ABD doları/kg/brüt' oldu. Dio Corporation için kilogram başına 140 dolar, Evidence ve Megagen için 320 dolar artık brüt ağırlık üzerinden hesaplanıyor.",
    "ACH Medical, Biotem, Cowellmedi, Dentis ve Dentium'un da aralarında olduğu sekiz üretici için önlem CIF bedelin %15'i. Tabloda adı geçmeyen üreticiler için oran %25."
  ],
  tbl: { cap: "Firma bazında önlem", h: ["Üretici", "Önlem"], r: [["ACH Medical, Biotem, Cowellmedi, Dentis, Dentium ve tebliğde sayılan diğer üç firma", "CIF bedelin %15'i"], ["Dio Corporation", "140 $/kg brüt"], ["Evidence ve Megagen", "320 $/kg brüt"], ["Diğer tüm üreticiler", "%25"]] },
  who: ["İthalatçılar", "Gümrük müşavirleri", "Dental ürün tedarikçileri"],
  todo: ["Kilogram bazlı önlemde beyannamedeki brüt ağırlığı esas alın", "Üretici unvanını fatura ve menşe belgesinden doğrulayın", "Fiyat tekliflerini %25 genel oran ihtimaliyle yeniden hesaplayın"],
  warn: "Brüt ağırlık ambalajı da içerdiğinden, kilogram bazlı önlemde ödenecek tutar net ağırlığa göre hesaplanandan yüksek çıkar.",
  dates: [["2026-11-11", "Yayım ve yürürlük"]],
  src: [["Resmî Gazete, 11.11.2026", "https://www.resmigazete.gov.tr/eskiler/2026/11/20261111-3.htm"], ["orgtr.org, tebliğ metni", "https://orgtr.org/?p=34788"]] },

{ id: "tcmb-e-para-iptal", d: "2026-11-11", kind: "m", cat: ["finans"], imp: "usul",
  kurum: "TCMB", tur: "Karar", rg: "33427", yur: "Yayım günü",
  title: "TCMB iki elektronik para kuruluşunun faaliyet iznini iptal etti",
  spot: "Merkez Bankası, Ozan Elektronik Para A.Ş. ile A Ödeme ve Elektronik Para Hizmetleri A.Ş.'nin faaliyet izinlerini iptal etti. Kararlar 11 Kasım'da Resmî Gazete'de yayımlandı.",
  key: { kv: "2 kuruluş", ks: "Faaliyet izni iptal edildi" },
  body: [
    "Kararlar, ödeme hizmetleri ve elektronik para kuruluşlarını düzenleyen 6493 sayılı Kanun'a dayanıyor.",
    "Ozan Elektronik Para A.Ş.'ye 2019'da verilen izin 12111/21710 sayılı kararla, A Ödeme ve Elektronik Para Hizmetleri A.Ş.'ye 2022'de verilen izin 12113/21712 sayılı kararla iptal edildi."
  ],
  tbl: { h: ["Kuruluş", "İzin yılı", "İptal kararı"], r: [["Ozan Elektronik Para A.Ş.", "2019", "12111/21710"], ["A Ödeme ve Elektronik Para Hizmetleri A.Ş.", "2022", "12113/21712"]] },
  who: ["Bu kuruluşlarla çalışan işletmeler", "E-ticaret satıcıları", "Muhasebe ve finans birimleri"],
  todo: ["Tahsilat veya ödeme altyapınızda bu kuruluşlar varsa başka bir kanala geçin", "Bekleyen bakiye ve iadeler için kuruluşla yazılı iletişim kurun", "Bu kuruluşlardaki bakiyeleri muhasebede ayrıca izleyin"],
  dates: [["2026-11-11", "Yayım"]],
  src: [["Foreks", "https://www.foreks.com/haber/detay/6af3a16195131d72027db360/PICNEWS/tr/tcmb-ozan-elektronik-para-nin-faaliyet-iznini-iptal-etti-11-11-26/"], ["Endeks24", "https://www.endeks24.com/tcmb-iki-elektronik-para-kurulusunun-faaliyet-iznini-iptal-etti"]] },

{ id: "bm-malvarligi-listesi", d: "2026-11-11", kind: "m", cat: ["denetim", "finans"], imp: "usul",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı", rg: "33427", yur: "Yayım günü",
  title: "BM yaptırım listesine dayalı malvarlığı dondurma listesi güncellendi",
  spot: "BM Güvenlik Konseyi yaptırım kararlarına dayanan malvarlığı dondurma listesinde değişiklik yapıldı. Tarama listelerinin güncellenmesi gerekiyor.",
  key: { kv: "Karar 11959", ks: "BMGK 1267, 1988, 1989 ve 2253" },
  body: [
    "11959 sayılı Cumhurbaşkanı Kararı ile 2013/5428 sayılı kararın eki (1) sayılı listede değişiklik yapıldı.",
    "Liste, BM Güvenlik Konseyi'nin 1267, 1988, 1989 ve 2253 sayılı kararları kapsamında belirlenen kişi ve kuruluşları içeriyor ve bu kararlarla uyumlu tutuluyor."
  ],
  who: ["Bankalar ve ödeme kuruluşları", "MASAK yükümlüleri", "Dış ticaret şirketleri"],
  todo: ["Müşteri ve karşı taraf tarama listelerinizi güncelleyin", "Güncellemeden sonra mevcut müşteri portföyünü yeniden taratın"],
  dates: [["2026-11-11", "Yayım ve yürürlük"]],
  src: [["Lexpera, 11.11.2026 Resmî Gazete", "https://www.lexpera.com.tr/resmi-gazete/yayintarihi/11-11-2026"], ["Politikam", "https://www.politikam.com/11-kasim-2026-resmi-gazete-kararlari-faaliyet-izni-iptalleri"]] },

{ id: "trafik-sigortasi-aralik", d: "2026-11-11", kind: "m", cat: ["finans", "lojistik"], imp: "bilgi",
  kurum: "SEDDK", tur: "Genelge 2026/31", rg: null, yur: "1 Aralık 2026",
  title: "Trafik sigortasında Aralık tavanı: genel %1, taksi ve otobüste %3",
  spot: "SEDDK, zorunlu trafik sigortası azami primlerinin Aralık 2026'da Kasım'a göre %1 artırılmasına karar verdi. Taksi, minibüs ve belirli otobüs gruplarında artış %3.",
  key: { kv: "%1 / %3", ks: "Aralık azami prim artışı: genel / taksi, minibüs, otobüs" },
  body: [
    "11 Kasım 2026 tarihli ve 2026/31 sayılı Genelge ile Kasım 2026'da araç grubu ve kullanım türüne göre uygulanan azami primler Aralık için yeniden belirlendi.",
    "Genel artış %1; taksi, minibüs ve genelgede sayılan otobüs gruplarında oran %3. Yeni tavanlar 1 Aralık'tan itibaren geçerli.",
    "Kasım için de aynı yöntem uygulanmıştı: 2026/30 sayılı Genelge ile azami primler Kasım'da %1, taksi, minibüs ve otobüslerde %3 artırılmıştı."
  ],
  tbl: { cap: "Aralık 2026 azami prim artışı", h: ["Araç grubu", "Artış"], r: [["Diğer araçlar (genel)", "%1"], ["Taksi", "%3"], ["Minibüs", "%3"], ["Genelgede sayılan otobüs grupları", "%3"]] },
  who: ["Taşımacılık şirketleri", "Taksi ve servis işletmeleri", "Filo sahipleri", "Sigorta acenteleri"],
  todo: ["Aralık'ta yenilenecek poliçeleri listeleyip primleri yeni tavana göre bütçeleyin", "Aldığınız teklifin azami primi aşmadığını kontrol edin"],
  dates: [["2026-11-11", "Genelge"], ["2026-12-01", "Yeni tavanlar geçerli"]],
  src: [["Alomaliye, 2026/31 sayılı Genelge", "https://www.alomaliye.com/?p=194263"], ["Alomaliye, Kasım artışı (2026/30)", "https://www.alomaliye.com/2026/10/09/trafik-sigortasi-tavanina-kasim-artisi/"]] },

/* ───────── 12 KASIM ───────── */
{ id: "butunlesik-sigorta", d: "2026-11-12", kind: "m", cat: ["finans"], imp: "yuk",
  kurum: "SEDDK", tur: "Yönetmelik", rg: "33428", yur: "Yayım günü",
  title: "Alışverişte satılan sigortalara prim tavanı ve yeni kurallar",
  spot: "Bütünleşik Sigortalar Hakkında Yönetmelik yürürlüğe girdi. Ürün veya hizmetle birlikte sunulan sigortalara yıllık prim tavanı ve süre sınırı geldi; sigorta artık satışın şartı yapılamayacak.",
  key: { kv: "33.030 TL", ks: "2026 için yıllık brüt prim tavanı" },
  body: [
    "Yönetmelik, perakende ve e-ticarette ürün ya da hizmetle birlikte sunulan sigortaların kapsamını, prim tutarlarını, teminat sürelerini ve sözleşmenin sona erdirilmesini düzenliyor.",
    "Sigorta, mal veya hizmet alımının şartı yapılamaz. Satış sırasında ya da sözleşmeden sonraki 14 gün içinde sunulabilir.",
    "Yıllık prim, aylık brüt asgari ücreti aşamaz; bu tutar 2026 için 33.030 TL. Teminat süresi, uzatılmış garanti kapsamındaki ürünler dışında 2 yılı geçemez. SEDDK, tavanı yarıya indirme ya da iki katına çıkarma yetkisine sahip.",
    "Yetkili kuruluşlar, uygulamaya geçmeden en az bir ay önce SEDDK'yı bilgilendirecek; Kurum gerekli gördüğünde değişiklik isteyebilecek. Düzenlemeden yaklaşık 10 milyon kişinin faydalanması bekleniyor."
  ],
  tbl: { cap: "Yeni kurallar bir bakışta", h: ["Konu", "Kural"], r: [["Satışın şartı yapılabilir mi?", "Hayır"], ["Ne zaman sunulabilir?", "Satış sırasında veya sonraki 14 gün içinde"], ["Yıllık prim tavanı", "Aylık brüt asgari ücret (2026: 33.030 TL)"], ["Azami süre", "2 yıl (uzatılmış garanti hariç)"], ["SEDDK'ya bildirim", "Uygulamadan en az 1 ay önce"], ["Kapsam dışı", "Nakliyat, zorunlu, konut ve işyeri ile birikimli sigortalar"]] },
  who: ["Perakende ve e-ticaret", "Sigorta şirketleri ve acenteler", "Elektronik ve beyaz eşya satıcıları"],
  todo: ["Ödeme ekranında sigortanın ön seçili ya da zorunlu görünmediğini kontrol edin", "Sigortayı satıştan sonraki 14 gün içinde de sunabileceğiniz bir süreç kurun", "Prim hesaplarını 33.030 TL yıllık tavana göre güncelleyin", "Uygulamaya başlamadan en az 1 ay önce SEDDK'ya bildirim yapın"],
  warn: "Sigortayı alışverişin şartı hâline getiren satış akışları yönetmeliğe aykırı.",
  dates: [["2026-11-12", "Yayım ve yürürlük"]],
  src: [["Forbes Türkiye", "https://www.forbes.com.tr/haberler/tuketiciye-sunulan-sigortalarda-prim-ve-sure-sinirlari-yeniden-belirlendi"], ["Endeks24", "https://www.endeks24.com/seddk-butunlesik-sigortada-yillik-prim-tavanini-33-bin-lirayla-sinirladi"], ["Ekonomi Gazetesi", "https://www.ekonomigazetesi.com/sektor-haberleri/alisveriste-dogrudan-sigorta-aciklamasi-10-milyon-kisinin-faydalanmasi-bekleniyor-92164"], ["Alomaliye, yönetmelik metni", "https://www.alomaliye.com/2026/11/12/butunlesik-sigortalar-hakkinda-yonetmelik/"]] },

{ id: "mesafeli-sigorta", d: "2026-11-12", kind: "m", cat: ["finans"], imp: "bilgi",
  kurum: "SEDDK", tur: "Yönetmelik değişikliği", rg: "33428", yur: "Yayım günü",
  title: "Mesafeli sigorta sözleşmeleri yönetmeliği yeni düzene uyarlandı",
  spot: "Bütünleşik sigortaya ilişkin eski madde kaldırıldı; yönetmelik, aynı gün yayımlanan yeni düzenlemeye atıf yapacak şekilde güncellendi.",
  key: { kv: "1 madde", ks: "Kaldırıldı, atıf yeni yönetmeliğe" },
  body: [
    "Sigortacılık Kapsamında Değerlendirilecek Faaliyetler ve Mesafeli Akdedilen Sigorta Sözleşmeleri Hakkında Yönetmelik'te değişiklik yapıldı.",
    "Tüketici lehine yapılan sigorta sözleşmeleri amaç maddesine eklendi; üçüncü bölümün adı Mesafeli Akdedilen Sigorta Sözleşmeleri oldu.",
    "Bütünleşik sigortayı düzenleyen 10. madde yürürlükten kaldırıldı. 9. maddedeki atıf, Bütünleşik Sigortalar Hakkında Yönetmelik'e çevrildi."
  ],
  who: ["Sigorta şirketleri", "Acenteler"],
  todo: ["İç prosedürlerdeki eski 10. madde atıflarını yeni yönetmeliğe göre güncelleyin"],
  dates: [["2026-11-12", "Yayım ve yürürlük"]],
  src: [["Foreks", "https://www.foreks.com/haber/detay/6af531ad4b185239144611ab/FRKS/tr/sigorta-sozlesmelerine-iliskin-yonetmelik-degisti-12-11-26/"]] },

{ id: "tcmb-enflasyon-raporu", d: "2026-11-12", kind: "g", cat: ["finans", "distic"], imp: "bilgi",
  kurum: "TCMB", tur: "Enflasyon Raporu 2026-IV", rg: null, yur: "12 Kasım 2026",
  title: "TCMB yıl sonu enflasyon tahminini %29,5'e yükseltti",
  spot: "Merkez Bankası, yılın son Enflasyon Raporu'nda 2026 sonu tahminini %28'den %29,5'e, 2027 sonu tahminini %15'ten %21'e çıkardı.",
  key: { old: "%28", neu: "%29,5", ks: "2026 yıl sonu enflasyon tahmini" },
  body: [
    "TCMB Başkanı Fatih Karahan, Enflasyon Raporu 2026-IV'ü 12 Kasım'da İstanbul'da açıkladı. 2028 sonu tahmini %9'dan %13,5'e yükseldi; 2029 sonu için tahmin %9.",
    "2026 gıda enflasyonu tahmini %28,5'ten %31,3'e çıktı. Ortalama petrol varsayımı 2026 için 87,8 dolardan 97,2 dolara, 2027 için 76,4 dolardan 86,7 dolara yükseltildi.",
    "2026 ara hedefi %24'te korundu; 2027 ve 2028 ara hedefleri %21 ve %13,5 oldu. APİ portföyüne ilişkin yol haritası, Aralık'ta yayımlanacak 2027 Para Politikası metninde paylaşılacak."
  ],
  chart: { cap: "Yıl sonu enflasyon tahmini (%)", a: "Ağustos raporu", b: "Kasım raporu", rows: [["2026", 28, 29.5], ["2027", 15, 21], ["2028", 9, 13.5]] },
  tbl: { cap: "Tahminler", h: ["Yıl sonu", "Ağustos raporu", "Kasım raporu"], r: [["2026", "%28", "%29,5"], ["2027", "%15", "%21"], ["2028", "%9", "%13,5"], ["2029", "–", "%9"]] },
  who: ["Finans ve bütçe birimleri", "Dış ticaret şirketleri", "Fiyatlama ekipleri"],
  todo: ["2027 bütçe ve fiyatlama varsayımlarınızı yeni tahminlerle karşılaştırın"],
  dates: [["2026-11-12", "Rapor açıklandı"]],
  src: [["Bloomberg HT", "https://bloomberght.com/yilin-son-enflasyon-raporu-3794290"], ["Endeks24", "https://www.endeks24.com/tcmb-2027-enflasyon-tahminini-yuzde-15ten-21e-cikardi-2028-de-yukseldi"], ["Alomaliye", "https://www.alomaliye.com/2026/11/12/tcmbnin-yil-sonu-enflasyon-tahmini-yuzde-29-5/"]] },

{ id: "osb-yesil-donusum", d: "2026-11-12", kind: "g", cat: ["finans"], imp: "kolay",
  kurum: "Sanayi ve Teknoloji Bakanlığı", tur: "Destek paketi", rg: null, yur: "12 Kasım 2026",
  title: "OSB'lerdeki şirketlere özel yeşil dönüşüm destek paketi imzalandı",
  spot: "COP31 kapsamında imzalanan paket, organize sanayi bölgelerindeki işletmelerin yeşil dönüşüm yatırımları için finansmana erişimini kolaylaştırmayı hedefliyor.",
  key: { kv: "5 milyar €+", ks: "2030'a kadar hedeflenen uluslararası finansman" },
  body: [
    "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, OSB'lerdeki Şirketlere Özel Yeşil Dönüşüm Destek Paketi'nin tanıtım ve imza törenine COP31 kapsamında katıldı.",
    "Paketin amacı, OSB'lerde faaliyet gösteren işletmelerin yeşil dönüşüm yatırımları için finansmana erişimini kolaylaştırmak.",
    "Kacır, 2030'a kadar Türkiye'nin yeşil dönüşüm hedefleri için 5 milyar avronun üzerinde uluslararası finansman sağlanmasını hedeflediklerini söyledi."
  ],
  who: ["OSB'deki sanayi işletmeleri", "Finans birimleri", "Enerji yöneticileri"],
  todo: ["Başvuru koşulları açıklandığında OSB müdürlüğünüzden bilgi alın"],
  dates: [["2026-11-12", "İmza töreni"]],
  src: [["Milliyet", "https://www.milliyet.com.tr/haber/7699464/"]] },

/* ───────── 13 KASIM ───────── */
{ id: "taksi-mali-cihaz", d: "2026-11-13", kind: "m", cat: ["vergi"], imp: "kolay",
  kurum: "GİB", tur: "Duyuru", rg: null, yur: "13 Kasım 2026",
  title: "Taksi mali cihaza geçiş süresi 25 Aralık'a uzatıldı",
  spot: "GİB, taksilerde mali cihaz kullanımına geçiş için son tarihi 16 Kasım'dan 25 Aralık 2026'ya erteledi. Zorunluluk sürüyor; yalnızca süre değişti.",
  key: { old: "16 Kasım", neu: "25 Aralık", ks: "Geçiş için son tarih" },
  body: [
    "591 Sıra No.lu VUK Genel Tebliği (RG 13.02.2026, 33167) ile getirilen geçiş takvimi ikinci kez uzatıldı.",
    "İlk son tarih 1 Eylül 2026'ydı; ardından 16 Kasım'a ertelenmişti. Yeni son tarih 25 Aralık 2026."
  ],
  tbl: { cap: "Takvim", h: ["Aşama", "Tarih"], r: [["591 Sıra No.lu tebliğin yayımı", "13 Şubat 2026"], ["İlk geçiş tarihi", "1 Eylül 2026"], ["Birinci uzatma", "16 Kasım 2026"], ["Yeni son tarih", "25 Aralık 2026"]] },
  who: ["Taksi işletmecileri", "Mali müşavirler", "Cihaz tedarikçileri"],
  todo: ["Cihaz siparişini ve kurulumunu 25 Aralık'tan önce tamamlayın", "Mükellef listenizdeki taksi işletmelerini ayrıca takip edin"],
  warn: "Süre iki kez uzatıldı. Yeni bir erteleme beklentisiyle planlama yapmayın.",
  dates: [["2026-11-13", "Duyuru"], ["2026-12-25", "Geçiş son günü"]],
  src: [["Alomaliye, GİB duyurusu", "https://www.alomaliye.com/?p=194269"], ["Hukukçular Evi", "https://hukukcularevi.com/hukuk-gundemi/taksi-mali-cihaz-sure-uzatimi-25-aralik-2026-gib-duyurusu-591-sira-no-lu-vuk-genel-tebligi-13-kasim-2026/"]] },

{ id: "spk-2026-80", d: "2026-11-13", kind: "m", cat: ["denetim", "finans"], imp: "bilgi",
  kurum: "SPK", tur: "Bülten 2026/80", rg: null, yur: "13 Kasım 2026",
  title: "SPK bülteni: üç payda 65 kişiye suç duyurusu ve işlem yasağı",
  spot: "SPK'nın 2026/80 sayılı bülteninde üç paydaki incelemeler sonucunda 65 kişi hakkında suç duyurusu ve 2 yıllık işlem yasağı kararı yer aldı.",
  key: { kv: "65 kişi", ks: "2 yıl işlem yasağı" },
  body: [
    "KARCL, GRTHO ve EDATA paylarında yürütülen incelemeler sonuçlandı.",
    "Kişiler hakkında suç duyurusunda bulunulmasına ve 2 yıl süreyle pay piyasalarında işlem yasağı getirilmesine karar verildi. Bültende A1 Capital, Pardus ve Tera kurumlarına ilişkin yasaklar da yer aldı."
  ],
  who: ["Aracı kurumlar", "Halka açık şirketler"],
  todo: ["Aracı kurumlar: işlem yasağı listesini müşteri sistemlerine işleyin"],
  dates: [["2026-11-13", "Bülten"]],
  src: [["Hukukçular Evi", "https://hukukcularevi.com/hukuk-gundemi/spk-2026-80-bulteni-karcl-grtho-edata-suc-duyurusu-islem-yasagi-a1-tera-pardus-2026/"]] },

/* ───────── 14 KASIM ───────── */
{ id: "jetco-singapur", d: "2026-11-14", kind: "m", cat: ["distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Protokol", rg: null, yur: "14 Kasım 2026",
  title: "Türkiye ile Singapur arasında JETCO Protokolü imzalandı",
  spot: "Ekonomi ve Ticaret Ortak Komitesi (JETCO) Protokolü İstanbul'da imzalandı. İki ülke arasında düzenli istişare mekanizması kuruldu.",
  key: { kv: "1,4 milyar $", ks: "2026 sonu için beklenen ticaret hacmi (üst sınır)" },
  body: [
    "Protokolle iki ülke arasında ticaret ve yatırım konularında düzenli istişare mekanizması kuruldu.",
    "İkili ticaret hacmi 2025'te 1,1 milyar dolar oldu; 2026 sonunda 1,3–1,4 milyar dolar bekleniyor. İki ülke arasındaki serbest ticaret anlaşması 14 Kasım 2015'te imzalanmıştı."
  ],
  tbl: { h: ["Gösterge", "Değer"], r: [["Ticaret hacmi, 2025", "1,1 milyar $"], ["Beklenti, 2026 sonu", "1,3–1,4 milyar $"], ["Serbest ticaret anlaşması", "14 Kasım 2015"]] },
  who: ["İhracatçılar", "Asya pazarındaki firmalar", "Lojistik firmaları"],
  todo: ["Singapur'a ihracatta STA kapsamındaki tercihli tarifeyi ve menşe kurallarını kontrol edin"],
  dates: [["2026-11-14", "İmza"]],
  src: [["Bloomberg HT", "https://www.bloomberght.com/turkiye-ile-singapur-arasinda-jetco-protokolu-imzalandi-3794657"], ["Politikam", "https://www.politikam.com/turkiye-singapur-jetco-protokolu-imzalandi-ticaret-hacmi-1-4-milyar-dolar"]] },

{ id: "adil-gecis-genelgesi", d: "2026-11-14", kind: "m", cat: ["muhasebe"], imp: "bilgi",
  kurum: "Cumhurbaşkanlığı", tur: "Genelge 2026/13", rg: "33430", yur: "Yayım günü",
  title: "Ulusal Adil Geçiş Stratejisi (2027–2029) genelgesi yayımlandı",
  spot: "Yeşil ve dijital dönüşümün çalışma hayatına etkilerini yönetmeyi hedefleyen strateji 17 sektörü ve 33 temayı kapsıyor.",
  key: { kv: "17 sektör", ks: "33 tema, 3 politika alanı" },
  body: [
    "Strateji, dönüşümden etkilenecek sektörlerde istihdamı korumayı ve çalışanların yeni becerilere uyumunu hedefliyor. Beceri uyumu ve sosyal koruma öne çıkan başlıklar.",
    "33 tema üç politika alanı altında toplanıyor. İlk pilot uygulamalar 2027'de dört sektörde başlayacak."
  ],
  who: ["İK ve bordro birimleri", "Sanayi işletmeleri", "Mesleki eğitim kurumları"],
  todo: ["Pilot sektörler açıklandığında işletmenizin kapsama girip girmediğini kontrol edin"],
  dates: [["2026-11-14", "Yayım"], ["2027-01-01", "Strateji dönemi başlıyor"]],
  src: [["Alomaliye, genelge metni", "https://www.alomaliye.com/?p=194284"], ["CNBC-e", "https://www.cnbce.com/haberler/17-sektor-belirlendi-bakan-isikhandan-2053-net-sifir-emisyon-hedefi-aciklamasi-h41809"]] },

/* ───────── 15 KASIM ───────── */
{ id: "ihale-borc-siniri", d: "2026-11-15", kind: "m", cat: ["vergi", "muhasebe"], imp: "kolay",
  kurum: "Kamu İhale Kurumu", tur: "Tebliğ yürürlüğü", rg: "33402", yur: "15 Kasım 2026",
  title: "Kamu ihalelerinde vergi ve SGK borcu sınırı 50.000 TL oldu",
  spot: "İhaleye katılımda engel sayılan kesinleşmiş SGK prim ve vergi borcu sınırı 5.000 TL'den 50.000 TL'ye çıktı. Değişiklik 15 Kasım'da yürürlüğe girdi.",
  key: { old: "5.000 TL", neu: "50.000 TL", ks: "Kesinleşmiş borç sınırı" },
  body: [
    "16 Ekim 2026 tarihli ve 33402 sayılı Resmî Gazete'de yayımlanan tebliğ değişikliği, yayımından bir ay sonra, 15 Kasım'da yürürlüğe girdi.",
    "Kamu İhale Genel Tebliği'nin 17.3.2 ve 17.4.1 maddelerinde yer alan sınır, 1 Mart 2018'den bu yana 5.000 TL olarak uygulanıyordu.",
    "Yeni sınır 15 Kasım'dan itibaren ilan edilen ihalelerde geçerli. Daha önce ilan edilen ihalelerde eski 5.000 TL sınırı uygulanıyor."
  ],
  tbl: { cap: "Önce ve sonra", h: ["", "Önce", "Sonra"], r: [["SGK prim borcu sınırı", "5.000 TL", "50.000 TL"], ["Vergi borcu sınırı", "5.000 TL", "50.000 TL"], ["Uygulandığı ihaleler", "15 Kasım'dan önce ilan edilenler", "15 Kasım'dan itibaren ilan edilenler"]] },
  who: ["İhaleye giren firmalar", "Muhasebe ve finans birimleri", "Mali müşavirler"],
  todo: ["Hangi sınırın geçerli olduğunu ihalenin ilan tarihinden belirleyin", "SGK ve vergi dairesi borç durumu belgelerini teklif öncesi güncelleyin", "Sınıra yaklaşan borçlar için ödeme planını ihale takvimine göre ayarlayın"],
  warn: "Sınır kesinleşmiş borçlar için geçerli ve ilan tarihine göre belirleniyor.",
  dates: [["2026-10-16", "Tebliğ yayımı"], ["2026-11-15", "Yürürlük"]],
  src: [["Alomaliye", "https://www.alomaliye.com/2026/10/16/kamu-ihalelerinde-sgk-ve-vergi-borcu-siniri-50-bin-tl/"], ["CottGroup", "https://www.cottgroup.com/tr/mevzuat/item/kamu-ihalelerinde-vergi-ve-sgk-prim-borcu-siniri-50000-tlye-yukseltildi"]] },

{ id: "spk-tasfiye-geri-alim", d: "2026-11-15", kind: "m", cat: ["finans"], imp: "bilgi",
  kurum: "SPK", tur: "Basın duyurusu", rg: null, yur: "15 Kasım 2026",
  title: "Tasfiyedeki fon payları şirketlere kapanış fiyatından satılabiliyor",
  spot: "SPK, olağanüstü tasfiyedeki fonların portföyündeki payların ilgili halka açık şirketlere geri alım yoluyla satılabileceğini açıkladı.",
  key: { kv: "Kapanış fiyatı", ks: "Borsadaki son işlem günü esas" },
  body: [
    "Olağanüstü tasfiyedeki fonların payları, ilgili halka açık şirketlere geri alım yoluyla satılabiliyor.",
    "Satış fiyatı, payın borsada işlem gördüğü son günün kapanış fiyatı. Amaç, varlıkların objektif bir fiyatla nakde çevrilmesi ve fon yatırımcılarının korunması."
  ],
  who: ["Halka açık şirketler", "Fon yatırımcıları", "Portföy yönetim şirketleri"],
  todo: [],
  dates: [["2026-11-15", "Duyuru"]],
  src: [["Bloomberg HT", "https://www.bloomberght.com/spk-dan-olaganustu-tasfiyedeki-pay-geri-alimlarina-iliskin-aciklama-3794681"], ["CNBC-e", "https://www.cnbce.com/borsa/spkdan-tasfiye-edilen-fonlardaki-hisseler-icin-yeni-aciklama-h41854"]] },

/* ───────── GÜMRÜK VE DIŞ TİCARET (11–17 KASIM) ───────── */
{ id: "ab-soguk-celik-antidamping", d: "2026-11-16", kind: "m", cat: ["distic", "gumruk"], imp: "yuk",
  kurum: "Avrupa Komisyonu", tur: "Uygulama Tüzüğü (AB) 2026/2547", rg: null, yur: "17 Kasım 2026",
  title: "AB, Türk soğuk haddelenmiş çeliğine kesin antidamping vergisi getirdi",
  spot: "Avrupa Komisyonu; Hindistan, Japonya, Tayvan, Türkiye ve Vietnam menşeli soğuk haddelenmiş yassı çeliğe kesin antidamping vergisi uyguluyor. Türk üreticiler için oranlar %3 ile %7,8 arasında; uygulama 17 Kasım'da başladı.",
  key: { kv: "%3 – %7,8", ks: "Türkiye menşeli ürünlerde AB antidamping vergisi" },
  body: [
    "AB Resmî Gazetesi'nde 16 Kasım'da yayımlanan 2026/2547 sayılı Uygulama Tüzüğü ile kesin antidamping vergisi 17 Kasım'dan itibaren uygulanıyor. Kapsamda 7209, 7211 ve 7225/7226 alt pozisyonlarındaki soğuk haddelenmiş yassı ürünler var.",
    "Türkiye için oranlar: Borçelik %7,8, Tatmetal %3,0, soruşturmada iş birliği yapan diğer firmalar %4,9, diğer tüm ithalat %7,8. Vergi, AB sınırındaki CIF fiyat üzerinden ve gümrük vergisinden önce hesaplanıyor.",
    "Komisyon Ağustos'ta Borçelik için %9,7, Tatmetal için %5,6, iş birliği yapan diğer firmalar için %7,3 önermişti; firmaların itirazlarından sonra oranlar düşürüldü. Diğer ülkelerde oranlar Hindistan için %9,5, Vietnam için %16, Tayvan için %20,7–%27, Japonya için %27,9.",
    "Soruşturma 18 Eylül 2025'te başlatılmıştı."
  ],
  tbl: { cap: "Türkiye menşeli ürünler", h: ["Üretici", "Vergi", "TARIC ek kodu"], r: [["Borçelik Çelik Sanayi Ticaret A.Ş.", "%7,8", "88GI"], ["Tatmetal Çelik Sanayi ve Ticaret A.Ş.", "%3,0", "88GJ"], ["İş birliği yapan diğer firmalar", "%4,9", "–"], ["Diğer tüm ithalat", "%7,8", "8999"]] },
  who: ["Çelik ihracatçıları", "AB'deki alıcılar", "Gümrük müşavirleri"],
  todo: ["AB'ye kesilen faturanın tüzükteki ticari fatura şartlarını karşıladığını kontrol edin", "Fiyat tekliflerinizi yeni vergi oranına göre güncelleyin"],
  warn: "Firmaya özel oran, AB gümrüğüne geçerli bir ticari fatura sunulduğunda uygulanır; aksi hâlde 'diğer tüm ithalat' oranı devreye girer.",
  dates: [["2025-09-18", "Soruşturma başladı"], ["2026-11-16", "Tüzük yayımlandı"], ["2026-11-17", "Vergi uygulanmaya başladı"]],
  src: [["Eurometal", "https://eurometal.net/?p=44083"], ["GMK Center", "https://gmk.center/?p=130784"], ["KPMG, soruşturma duyurusu", "https://kpmgvergi.com/yayinlar/mali-bultenler/gumruk/ab-tarafindan-soguk-haddelenmis-sac-cinsi-esyalara-yonelik-anti-damping-sorusturmasi-duyurusu-yayimlanmistir/3244"]] },

{ id: "gm-sinavi-cevap-anahtari", d: "2026-11-16", kind: "d", cat: ["gumruk"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı / Hacettepe Üniversitesi", tur: "Sınav duyurusu", rg: null, yur: "15 Kasım 2026 (sınav)",
  title: "Gümrük müşavirliği ve yardımcılığı sınavlarının cevap anahtarları yayımlandı",
  spot: "15 Kasım'da Ankara'da yapılan gümrük müşavirliği ve gümrük müşavir yardımcılığı yazılı sınavlarının soru kitapçıkları ve cevap anahtarları yayımlandı.",
  key: { kv: "15 Kasım", ks: "Yazılı sınav, Ankara" },
  body: [
    "Sınavlar 15 Kasım 2026 Pazar günü Ankara'da Hacettepe Üniversitesi tarafından yapıldı. Soru kitapçıkları ve cevap anahtarları Hacettepe'nin sınav sayfasında (sinav.hacettepe.edu.tr) yayımlandı.",
    "Sınavın uygulama kılavuzu Ticaret Bakanlığı'nın 5 Ekim tarihli duyurusuyla aynı adreste yayımlanmıştı. Ön kayıt başvuruları 4 Mayıs–22 Haziran 2026 arasında alınmıştı.",
    "Geçen yıl yazılı sınav 30 Kasım 2025'te yapılmış, sözlü sınava katılmaya hak kazananlar Mart 2026'da duyurulmuştu."
  ],
  who: ["Gümrük müşavirliği adayları", "Gümrük müşavir yardımcılığı adayları", "Hazırlık kursları"],
  todo: ["Cevap anahtarıyla doğru ve yanlışlarınızı sayıp tahmini puanınızı hesaplayın", "Sonuç ve itiraz takvimi için Hacettepe sınav sayfasını takip edin"],
  dates: [["2026-10-05", "Uygulama kılavuzu"], ["2026-11-15", "Yazılı sınav"], ["2026-11-16", "Cevap anahtarları"]],
  src: [["Ticaret Bakanlığı, sınav duyurusu", "https://ticaret.gov.tr/duyurular/2026-yili-gumruk-musavirligi-ve-gumruk-musavir-yardimciligi-sinavi-duyurusu"], ["Gümrükler GM ön kayıt yazısı", "https://orgtr.org/?p=33818"], ["Ticaret Bakanlığı, 2025 sözlü sınav duyurusu", "https://ticaret.gov.tr/duyurular/2025-yili-gumruk-musavirligi-sozlu-sinavina-katilmaya-hak-kazanan-adaylara-iliskin-duyuruguncelleme"]] },

{ id: "dir-kumas-kirpinti-gozetim", d: "2026-11-17", kind: "d", cat: ["gumruk", "distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Yazı 128536369", rg: null, yur: "Yazı tarihi: 13 Kasım 2026",
  title: "DİR'de oluşan kumaş kırpıntıları gözetim kaydından muaf tutulmadı",
  spot: "Dahilde işleme rejimi kapsamında oluşan kumaş kırpıntılarının gözetim kaydından muaf tutulması ya da kayıt işlemlerinin kolaylaştırılması talebi uygun görülmedi.",
  key: { kv: "Talep reddedildi", ks: "2020/9 sayılı Tebliğ uygulanmaya devam ediyor" },
  body: [
    "Ticaret Bakanlığı'nın 13 Kasım tarihli yazısına göre, DİR kapsamında oluşan kumaş kırpıntılarının ithalatında kayda alma uygulamasından muafiyet ya da kolaylık talebi kabul edilmedi.",
    "İthalat işlemleri, bazı tekstil, konfeksiyon ve deri ürünlerinde kayda alma uygulamasını düzenleyen İthalatta Gözetim Uygulanmasına İlişkin Tebliğ (2020/9) hükümlerine göre yürütülecek."
  ],
  who: ["Tekstil ve konfeksiyon üreticileri", "DİR kullanan firmalar", "Gümrük müşavirleri"],
  todo: ["Kırpıntı ithalatlarında kayıt belgesi sürecini olağan şekilde planlayın"],
  dates: [["2026-11-13", "Yazı"], ["2026-11-17", "Duyuru"]],
  src: [["Ticaret Bakanlığı, 2020/9 sayılı Tebliğ", "https://ticaret.gov.tr/haberler/ithalatta-gozetim-uygulanmasina-iliskin-teblig-teblig-no2020-9de-degisiklik-yapilmasina-dair-teblig-yayimlandi"]] },

{ id: "ihracatci-birlikleri-ticaret-savunma", d: "2026-11-17", kind: "d", cat: ["distic", "gumruk"], imp: "bilgi",
  kurum: "Orta Anadolu İhracatçı Birlikleri", tur: "Sirküler özeti", rg: null, yur: "Son bir hafta",
  title: "İhracatçı birliklerinden: Ukrayna, ABD ve İngiltere'den ticaret savunma duyuruları",
  spot: "OAİB'nin son bir haftada yayımladığı sirkülerler arasında Türk ihracatını ilgilendiren ticaret savunma soruşturmaları, önlemler ve iki JETCO toplantısı öne çıkıyor.",
  key: { kv: "6 sirküler", ks: "Ticaret savunması ve ikili ticaret" },
  body: [
    "OAİB'nin sirküler sayfasında son bir haftada yayımlanan ve dış ticaret ile ticaret savunmasına ilişkin başlıklar aşağıda. Sayfa yalnızca başlıkları gösteriyor; ayrıntılar ilgili sirkülerlerde.",
    "AB'nin manganez ve silikon bazlı ferro-alaşımlara yönelik korunma önlemi 18 Kasım 2025'te üç yıllığına yürürlüğe girmişti; yeni sirküler bu önlemle ilgili."
  ],
  tbl: { cap: "Sirküler başlıkları", h: ["Konu", "Birim", "Sirküler no"], r: [["AB manganez ve silikon bazlı alaşımlarda korunma önlemi", "Ankara Demir ve Demir Dışı Metaller İB", "2026/220-11276"], ["Kablo ve iletken ürünlerine anti-damping soruşturması (Ukrayna)", "Sirküler Birimi", "2026/1796-11182"], ["ABD anti-damping soruşturması", "Ankara Demir ve Demir Dışı Metaller İB", "2026/217-11145"], ["Birleşik Krallık telafi edici vergi nihai kararı", "Sirküler Birimi", "2026/1752-10981"], ["Türkiye-Irak JETCO III. Dönem Toplantısı", "Sirküler Birimi", "2026/1808-11255"], ["Türkiye-Güney Afrika 1. Dönem JETCO Toplantısı", "Sirküler Birimi", "2026/1797-11183"]] },
  who: ["Çelik ve metal ihracatçıları", "Kablo üreticileri", "Irak ve Güney Afrika'ya ihracat yapan firmalar"],
  todo: ["Ürününüz bu soruşturmaların kapsamındaysa birliğinizle iletişime geçip soruşturma takvimini takip edin"],
  dates: [["2025-11-18", "AB ferro-alaşım korunma önlemi başladı"]],
  src: [["OAİB sirkülerleri", "https://oaib.org.tr/duyurular-ve-bilgilendirme"], ["Reed Smith, AB ferro-alaşım önlemi", "https://www.reedsmith.com/our-insights/blogs/trade-compliance-resource-hub/4827/eu-introduces-safeguard-measures-on-ferro-alloys-imports/"]] },

{ id: "dir-maden-metal-genelgesi", d: "2026-11-12", kind: "m", cat: ["gumruk", "distic"], imp: "kolay",
  kurum: "Ticaret Bakanlığı İhracat Genel Müdürlüğü", tur: "Genelge değişikliği", rg: null, yur: "10 Kasım 2026 (onay)",
  title: "Dahilde işleme: rüzgâr kulesi ihracatında DİİB süresi 12 ay olabilecek",
  spot: "Maden, metal ve orman ürünleri sektörlerine ilişkin dahilde işleme rejimi genelgesinde üç değişiklik yapıldı. Değişiklik, Bakanlık Makamının 10 Kasım tarihli onayıyla uygun görüldü.",
  key: { kv: "12 ay", ks: "Rüzgâr türbini kulesi ihracatında DİİB süresi" },
  body: [
    "Değişiklik, Bakanlık Makamının 10 Kasım 2026 tarihli ve 128418291 sayılı onayıyla uygun görüldü; ihracatçı birlikleri 12 Kasım'da duyurdu.",
    "Boru şeklindeki rüzgâr türbini çelik kuleleri ve kule bölümleri ihracatına yönelik düzenlenen dahilde işleme izin belgelerinin (DİİB) süresi 12 ay olarak belirlenebilecek.",
    "Bu belgeler kapsamında ithal edilen levha hâlindeki sıcak saclar (GTP 7208) için asgari yurt içi alım zorunluluğu uygulanmayacak.",
    "Genelgenin Ek-2 listesindeki 'Çelik filmaşin (GTP: 7213, 7221 ve 7227)' ifadesi 'Demir veya alaşımsız çelikten filmaşin (GTP: 7213)' olarak değiştirildi."
  ],
  tbl: { cap: "Üç değişiklik", h: ["Konu", "Değişiklik"], r: [["DİİB süresi", "Rüzgâr kulesi ihracatında 12 ay belirlenebilir"], ["Asgari yurt içi alım", "Bu DİİB'lerde ithal edilen sıcak saclar (7208) için uygulanmaz"], ["Ek-2 listesi", "Filmaşin kapsamı yalnızca 7213 pozisyonuna indirildi"]] },
  who: ["Rüzgâr kulesi üreticileri ve ihracatçıları", "Çelik ithalatçıları", "DİR kullanan firmalar ve müşavirleri"],
  todo: ["Yeni DİİB başvurularında 12 aylık süre talebini değerlendirin", "Ek-2 kapsamındaki filmaşin ithalatlarınızı yeni GTP sınırına göre kontrol edin"],
  dates: [["2026-11-10", "Makam onayı"], ["2026-11-12", "Birliklerin duyurusu"]],
  src: [["LinkedIn, Murat Yıldız paylaşımı", "https://www.linkedin.com/in/murat-yildiz-1509158a/"], ["OAİB sirkülerleri", "https://oaib.org.tr/duyurular-ve-bilgilendirme"]] },

{ id: "kdv-beyannamesi-511", d: "2026-11-11", kind: "m", cat: ["vergi"], imp: "usul",
  kurum: "GİB", tur: "Duyuru", rg: null, yur: "Ekim 2026 dönemi",
  title: "KDV beyannamesine 511 'Vergiye Tabi Olmayan İşlemler' satırı eklendi",
  spot: "GİB, 1 No.lu KDV beyannamesinde Ekim 2026 döneminden itibaren geçerli iki değişiklik yaptı.",
  key: { kv: "511", ks: "Yeni işlem türü: Vergiye Tabi Olmayan İşlemler" },
  body: [
    "Beyannamenin Matrah sayfasındaki Diğer İşlemler tablosuna 511 'Vergiye Tabi Olmayan İşlemler' işlem türü eklendi. Bu satırdaki matrah Toplam Matrah'ı etkilemeyecek, vergi ise Hesaplanan KDV alanına eklenecek.",
    "Sonuç Hesapları sayfasındaki 'Teslim ve Hizmetlerin Karşılığını Teşkil Eden Bedel (Kümülatif)' alanı beyannameden ve beyanname PDF'inden kaldırıldı."
  ],
  who: ["KDV mükellefleri", "Mali müşavirler", "Muhasebe yazılımı sağlayıcıları"],
  todo: ["Ekim dönemi beyannamesinde 511 satırına girecek işlemleri belirleyin", "Muhasebe programınızın beyanname aktarımını güncelleyin"],
  dates: [["2026-11-11", "Duyuru"]],
  src: [["Alomaliye, GİB duyurusu", "https://www.alomaliye.com/2026/11/11/kdv-beyannamesinde-degisiklik-11-11-2026/"]] },

{ id: "kayda-bagli-ihracat-bakliyat", d: "2026-11-11", kind: "m", cat: ["distic", "gumruk"], imp: "usul",
  kurum: "OAİB / UİB", tur: "Duyuru", rg: null, yur: "Duyuru tarihi",
  title: "Nohut, yeşil mercimek ve fasulye ihracatında kayıt işlemleri değişti",
  spot: "Kayda bağlı ihracat listesindeki nohut, yeşil mercimek ve adi fasulyede kayıt işlemlerinin usulü değişti; kaydı yalnızca OAİB Genel Sekreterliği yapıyor.",
  key: { kv: "3 ürün", ks: "Kayıt yalnızca OAİB Genel Sekreterliği'nden" },
  body: [
    "Duyuru, OAİB'nin 30 Ekim 2026 tarihli ve 10713 sayılı yazısına dayanıyor; Uludağ İhracatçı Birlikleri 11 Kasım'da üyelerine duyurdu.",
    "OAİB Genel Sekreterliği koordinatör birlik olarak belirlendi ve kayıt işlemlerini yapan tek kurum.",
    "Ürünler, İhracı Kayda Bağlı Mallar Listesi'ne (İhracat: 2006/7) 2021 ve 2023'teki değişikliklerle eklenmişti."
  ],
  tbl: { h: ["Ürün", "GTİP", "Listeye eklenme"], r: [["Nohut (tohumluk olmayan)", "0713.20.00.00.19", "2021/09 değişikliği"], ["Yeşil mercimek", "0713.40.00.00.12", "2023/06 değişikliği"], ["Adi fasulye (beyaz fasulye dahil)", "0713.33.90.00.19", "2023/06 değişikliği"]] },
  who: ["Bakliyat ihracatçıları", "Gümrük müşavirleri"],
  todo: ["Kayıt taleplerinizi OAİB Genel Sekreterliği'ne yönlendirin: 0312 447 27 40 (dahili 1402–1408)"],
  dates: [["2026-10-30", "OAİB yazısı"], ["2026-11-11", "Birlik duyurusu"]],
  src: [["OAİB sirkülerleri", "https://oaib.org.tr/duyurular-ve-bilgilendirme"]] },

{ id: "bugday-karantina-tilletia", d: "2026-11-11", kind: "m", cat: ["gumruk", "distic"], imp: "yuk",
  kurum: "Tarım ve Orman Bakanlığı / Ticaret Bakanlığı", tur: "Yönetmelik eki değişikliği", rg: null, yur: "Duyuru tarihi",
  title: "Buğday ithalatında iki karantina etmeni bulaşık sevkiyatlar kabul edilmeyecek",
  spot: "Bitki Karantinası Yönetmeliği'nin ek listelerindeki değişiklikle, laboratuvar analizinde Tilletia indica veya Tilletia barclayana bulaşık çıkan buğday sevkiyatları ülkeye kabul edilmeyecek.",
  key: { kv: "2 etmen", ks: "Tilletia indica ve Tilletia barclayana" },
  body: [
    "Ticaret Bakanlığı, Tarım ve Orman Bakanlığı'nın yazısına atıfla buğday ithalatındaki analizlere ilişkin değişikliği ihracatçı birlikleri üzerinden duyurdu.",
    "Dayanak, 6 Mayıs 2026 tarihli ve 33245 sayılı Resmî Gazete'de yayımlanan Bitki Karantinası Yönetmeliği'nin Ek-1 ve Ek-2 listeleri.",
    "Bu iki etmen Türkiye'de bulunmuyor. Laboratuvar analizinde bulaşık olduğu tespit edilen sevkiyatlar kabul edilmeyecek."
  ],
  who: ["Buğday ithalatçıları", "Un ve makarna sanayicileri", "Gümrük müşavirleri"],
  todo: ["Tedarikçi ülkenin bitki sağlık sertifikasında bu etmenlere ilişkin beyanı kontrol edin", "Alım sözleşmelerinize ret durumunda sorumluluk hükmü ekleyin"],
  dates: [["2026-05-06", "Yönetmelik"], ["2026-11-11", "Duyuru"]],
  src: [["OAİB sirkülerleri", "https://oaib.org.tr/duyurular-ve-bilgilendirme"]] },

{ id: "cin-ihracat-kontrolleri", d: "2026-11-11", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı / OAİB", tur: "Duyuru", rg: null, yur: "Ekim 2026 (Çin)",
  title: "Çin 40 kritik teknolojide ihracat kontrolü getiriyor",
  spot: "Ticaret Bakanlığı, Çin Ticaret Bakanlığı'nın (MOFCOM) 16 ve 19 Ekim'de yayımladığı ihracat kontrolü duyurularını ihracatçı birlikleri üzerinden paylaştı.",
  key: { kv: "40 teknoloji", ks: "Planlanan: 14'ü tamamen yasak, 26'sı lisansa bağlı" },
  body: [
    "Duyurular, Çin'in 1 Aralık 2020 tarihli İhracat Kontrol Kanunu'na dayanıyor ve 2026/48–52 numaralı beş ayrı duyurudan oluşuyor.",
    "2026/48 ile yapay zekâ, biyotıp ve fotovoltaik/güneş alanlarında 40 kritik teknoloji belirlendi; bunlardan 14'ünün ihracatının tamamen yasaklanması, 26'sının lisansa bağlanması planlanıyor.",
    "2026/49 sivil insansız hava araçlarını, 2026/50 tünel açma makinelerini ilgili teknoloji ve bileşenleriyle kapsıyor. 2026/51 ile tarak başlıkları, pompalar ve parçaları MOFCOM lisansına bağlandı; 2026/52 ile çift kullanımlı eşyanın sınıflandırma kuralları revize edildi."
  ],
  tbl: { h: ["Duyuru", "Kapsam"], r: [["2026/48", "Yapay zekâ, biyotıp, güneş: 40 kritik teknoloji"], ["2026/49", "Sivil İHA, teknoloji ve bileşenler"], ["2026/50", "Tünel açma makineleri"], ["2026/51", "Tarak başlıkları, pompalar ve parçaları (lisans)"], ["2026/52", "Çift kullanımlı eşya sınıflandırma kuralları"]] },
  who: ["Çin'den teknoloji ve makine tedarik eden ithalatçılar", "Güneş enerjisi yatırımcıları", "İnşaat ve madencilik firmaları"],
  todo: ["Çin'den tedarik ettiğiniz ürünlerin bu listelerde olup olmadığını tedarikçinizle teyit edin"],
  dates: [["2026-10-16", "MOFCOM duyuruları"], ["2026-10-19", "MOFCOM duyuruları"], ["2026-11-11", "Türkiye'de duyuru"]],
  src: [["OAİB sirkülerleri", "https://oaib.org.tr/duyurular-ve-bilgilendirme"]] },

{ id: "ab-e-imza-karsilikli-tanima", d: "2026-11-11", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Niyet Beyanı", rg: null, yur: "Henüz yürürlükte değil",
  title: "Türkiye ile AB arasında e-imzaların karşılıklı tanınması için süreç başladı",
  spot: "Elektronik imza ve mühürlerin karşılıklı tanınmasına yönelik Niyet Beyanı 9 Kasım'da Kişinev'de Avrupa Komisyonu ile teati edildi. İlk teknik toplantı Kasım içinde yapılacak.",
  key: { kv: "Niyet Beyanı", ks: "9 Kasım, Kişinev" },
  body: [
    "Niyet Beyanı, 9 Kasım'da Moldova'nın başkenti Kişinev'de düzenlenen AB-Orta Asya Dijital Bağlantısallık Platformu toplantısında teati edildi. Türkiye'yi Ticaret Bakanlığı koordinatör, BTK icracı kurum olarak temsil etti.",
    "Türkiye'de ilgili kurumların katılımıyla Ulusal Çalışma Grubu kurulacak ve karşılıklı tanıma için gereken hukuki, idari ve teknik koşulları değerlendirecek.",
    "Amaç; kamu ihalelerine uzaktan katılım, süreçlerin uzaktan takibi ve ticaretin finansmanında sınır ötesi dijital işlemleri kolaylaştırmak. Uygulama henüz yürürlükte değil."
  ],
  who: ["AB ile ticaret yapan firmalar", "AB kamu ihalelerine katılan firmalar", "Bankalar"],
  todo: [],
  dates: [["2026-10-13", "Yüksek Düzeyli Ticaret Diyaloğu"], ["2026-11-09", "Niyet Beyanı"], ["2026-11-11", "Bakanlık duyurusu"]],
  src: [["Ticaret Bakanlığı", "https://ticaret.gov.tr/haberler/turkiye-ab-ticaretinde-dijital-entegrasyon-icin-onemli-adim-elektronik-imzalarin-karsilikli-taninmasina-yonelik-is-birligi-sureci-basliyor"], ["Alomaliye", "https://www.alomaliye.com/2026/11/11/turkiye-ab-ticaretinde-e-imza-adimi/"], ["CNBC-e", "https://www.cnbce.com/haberler/e-imza-avrupaya-aciliyor-turkiye-ile-ab-arasinda-yeni-surec-basladi-h41745"]] },

/* ───────── 17 KASIM ───────── */
{ id: "sgk-ihale-borc-genelgesi", d: "2026-11-17", kind: "m", cat: ["muhasebe"], imp: "usul",
  kurum: "SGK", tur: "Genelge 2026/23", rg: null, yur: "15 Kasım ve sonrası ilan edilen ihaleler",
  title: "SGK, ihalelerde 50.000 TL prim borcu sınırının nasıl uygulanacağını açıkladı",
  spot: "SGK'nın 2026/23 sayılı Genelgesi, kamu ihalelerinde istenen borcu yoktur belgesinde yeni 50.000 TL sınırının uygulamasını düzenliyor. Hangi sınırın geçerli olacağı ihalenin ilan tarihine göre belirleniyor.",
  key: { old: "5.000 TL", neu: "50.000 TL", ks: "Borcu yoktur belgesinde kesinleşmiş prim borcu sınırı" },
  body: [
    "Sigorta Primleri Genel Müdürlüğü'nün 13 Kasım tarihli genelgesi 2020/5 sayılı Genelge'yi değiştiriyor ve 17 Kasım'da yayımlandı. Dayanağı, 16 Ekim'de Resmî Gazete'de yayımlanan Kamu İhale Genel Tebliği değişikliği.",
    "15 Kasım 2026'dan önce ilanı veya duyurusu yapılan ihalelerde 5.000 TL, 15 Kasım ve sonrasında ilan edilenlerde 50.000 TL sınırı uygulanıyor. Borç sınırın altında ya da sınıra eşitse Ek-1 (borcu yoktur), üzerindeyse borç tutarını gösteren Ek-2 belgesi veriliyor.",
    "Tüzel kişi işverenlerde Türkiye genelindeki borçlar toplanıyor; alt işveren olunan işyerlerinin borçları da hesaba katılıyor. 4/a ve 4/c kapsamındaki borçlar ayrı ayrı değerlendiriliyor. Gerçek kişilerde 4/b ve genel sağlık sigortası borçları birlikte, ortağı veya yöneticisi olunan şirketin borçlarından sorumlu olunan tutar ayrıca dikkate alınıyor.",
    "Yapılandırılmış ve taksitleri düzenli ödenen borçlar ile takibi durduran bir yargı kararı bulunan borçlar hesaba katılmıyor. Yapılandırması bozulan işverenlerde vadesi geçmiş taksitler geç ödeme zammıyla birlikte değerlendiriliyor."
  ],
  tbl: { cap: "Hangi belge verilir?", h: ["Durum", "Sonuç"], r: [["İlan tarihi 15 Kasım'dan önce", "5.000 TL sınırı"], ["İlan tarihi 15 Kasım ve sonrası", "50.000 TL sınırı"], ["Borç sınırın altında veya sınıra eşit", "Ek-1: borcu yoktur"], ["Borç sınırın üzerinde", "Ek-2: borç tutarı gösterilir"], ["Düzenli ödenen yapılandırılmış borç", "Hesaba katılmaz"]] },
  who: ["İhaleye giren işverenler", "Mali müşavirler", "Bordro ve SGK birimleri"],
  todo: ["Belge için ihale tarihini belirterek SGK il müdürlüğüne veya sosyal güvenlik merkezine başvurun", "Alt işveren olduğunuz işyerlerinin borçlarını da toplama ekleyerek sınırı önceden hesaplayın", "Yapılandırma taksitlerinizi ihale öncesinde aksatmayın"],
  warn: "Tüzel kişilerde Türkiye genelindeki borçlar ve alt işveren borçları toplanarak sınırla karşılaştırılıyor; tek bir işyerinin borcuna bakmak yanıltıcı olur.",
  dates: [["2026-11-13", "Genelge tarihi"], ["2026-11-15", "Yeni sınırın başlangıcı"], ["2026-11-17", "Yayım"]],
  src: [["Alomaliye, genelge metni", "https://www.alomaliye.com/2026/11/17/sgk-genelgesi-2026-23/"], ["Muhasebetr", "https://www.muhasebetr.com/muhasebeyazilari/guncelmevzuat/mevzuat_oku.php?mevzuat_id=7261"]] },

{ id: "seddk-broker-ic-denetim", d: "2026-11-17", kind: "m", cat: ["finans", "denetim"], imp: "yuk",
  kurum: "SEDDK", tur: "Genelge 2026/32 ve 2026/33", rg: null, yur: "Yayım günü",
  title: "Sigorta brokerlerine iç denetim birimi zorunluluğu, destek hizmetlerine izin şartı",
  spot: "SEDDK'nın iki yeni genelgesiyle tüzel kişi sigorta ve reasürans brokerleri iç denetim birimi kuracak; sigorta şirketleri yönetmelik kapsamı dışındaki destek hizmetlerini yalnızca Kurumdan izinli sağlayıcılardan alabilecek.",
  key: { kv: "2 ay", ks: "Brokerlerin iç denetim birimi için Kuruma başvuru süresi" },
  body: [
    "16 Kasım tarihli 2026/33 sayılı Genelge'ye göre ruhsatlı ve faaliyetteki tüm tüzel kişi brokerler iç denetim sistemi kurmak ve iç denetim birimi oluşturmakla yükümlü. Birimde bir iç denetim sorumlusu ve en az bir iç denetim personeli bulunacak; çalışma esaslarını yönetim kurulunun onaylayacağı iç denetim yönetmeliği belirleyecek. Kuruma başvuru süresi genelgenin yayımından itibaren 2 ay.",
    "13 Kasım tarihli 2026/32 sayılı Genelge, Sigortacılık Destek Hizmetleri Hakkında Yönetmelik'in uygulamasını düzenliyor. Yönetmeliğin saydığı hizmetler dışındaki destek hizmetleri için Kurumdan izin alınması gerekiyor; şirketler yalnızca izinli sağlayıcılardan hizmet alabilecek ve Kurum izinleri internet sitesinde ilan edecek.",
    "Hizmet alan şirketler sağlayıcı listesini ve yıllık değerlendirme raporunu en geç izleyen yılın Mart ayı sonuna kadar Kuruma gönderecek. Sağlayıcı ve hasar araştırmacılarındaki değişiklikler 15 gün içinde bildirilecek. Hasar araştırmacılığında en az 2 yıllık mesleki deneyim aranıyor."
  ],
  tbl: { h: ["Genelge", "Kimi bağlıyor", "Ana yükümlülük"], r: [["2026/33 (16 Kasım)", "Tüzel kişi sigorta ve reasürans brokerleri", "İç denetim birimi; 2 ay içinde Kuruma başvuru"], ["2026/32 (13 Kasım)", "Sigorta şirketleri ve destek hizmeti sağlayıcıları", "Yönetmelik dışındaki hizmetlerde Kurum izni; yıllık raporlama"]] },
  who: ["Sigorta ve reasürans brokerleri", "Sigorta şirketleri", "Destek hizmeti sağlayıcıları ve hasar araştırmacıları"],
  todo: ["Brokerler: iç denetim sorumlusu ve personelini belirleyip 2 aylık süre içinde Kuruma başvurun", "Sigorta şirketleri: destek hizmeti aldığınız firmaların Kurum iznini kontrol edin", "Sağlayıcı ve hasar araştırmacılarındaki değişiklikleri 15 gün içinde bildirin"],
  dates: [["2026-11-13", "Genelge 2026/32"], ["2026-11-16", "Genelge 2026/33"]],
  src: [["Alomaliye, 17.11.2026", "https://www.alomaliye.com/?p=194418"]] },

/* ───────── 18 KASIM ───────── */
{ id: "iplik-damping-surdurme", d: "2026-11-18", kind: "m", cat: ["gumruk", "distic"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ 2026/32", rg: "33434", yur: "Yayım günü",
  title: "Yedi ülkeden kesik elyaf ipliğinde damping önlemi 5 yıl daha sürecek",
  spot: "Ticaret Bakanlığı, Çin, Endonezya, Hindistan, Malezya, Pakistan, Tayland ve Vietnam menşeli sentetik ve suni devamsız lif ipliklerine uygulanan damping önlemini, nihai gözden geçirme sonunda mevcut oranlarla sürdürdü.",
  key: { kv: "5 yıl", ks: "Önlem mevcut ülke ve firma oranlarıyla devam ediyor" },
  body: [
    "2026/32 sayılı İthalatta Haksız Rekabetin Önlenmesine İlişkin Tebliğ, 18 Kasım'da Resmî Gazete'de yayımlanarak yürürlüğe girdi. Nihai gözden geçirme soruşturmasında, önlem kaldırılırsa dampingin ve yerli üreticinin zararının sürmesinin ya da yeniden ortaya çıkmasının muhtemel olduğu tespit edildi.",
    "Haberlere göre kapsam, 55.08, 55.09, 55.10 ve 55.11 pozisyonlarındaki sentetik ve suni devamsız lif iplikleri. Önlem bazı ülkelerde kilogram başına dolar, bazılarında CIF bedelin yüzdesi olarak uygulanıyor: Çin'de 0,49–0,80 $/kg, Hindistan'da 0,29–0,39 $/kg, Vietnam'da %19,48–%26,25.",
    "Önlem yürürlük tarihinden itibaren 5 yıl geçerli. Süre dolmadan yeni bir nihai gözden geçirme açılırsa, soruşturma bitene kadar uygulanmaya devam ediyor."
  ],
  tbl: { cap: "Ülke ve firma bazında önlem", h: ["Ülke / üretici", "Önlem"], r: [
    ["Çin – Nantong A-Z Textile", "0,49 $/kg"], ["Çin – diğerleri", "0,80 $/kg"],
    ["Hindistan – RSWM Limited", "0,29 $/kg"], ["Hindistan – diğerleri", "0,39 $/kg"],
    ["Endonezya – PT Apac Inti Corpora", "0,23 $/kg"], ["Endonezya – PT Kamaltex", "0,25 $/kg"],
    ["Endonezya – PT Elegant Textile Industry", "CIF %3,62"], ["Endonezya – PT Sunrise Bumi Textiles", "CIF %5,03"], ["Endonezya – diğerleri", "0,40 $/kg"],
    ["Malezya – Penfabric", "CIF %17,03"], ["Malezya – Recron", "CIF %11,26"], ["Malezya – diğerleri", "CIF %18,32"],
    ["Pakistan – Din Textile Mills", "CIF %10,02"], ["Pakistan – Margalla ve Monnoowal Textile Mills", "CIF %6,62"], ["Pakistan – diğerleri", "CIF %12,18"],
    ["Tayland – Indo-Thai Synthetic", "CIF %7,79"], ["Tayland – Lucky Spinning", "CIF %14,02"], ["Tayland – diğerleri", "CIF %20,24"],
    ["Vietnam – tebliğde adı geçen firmalar", "CIF %19,48 – %23,91"], ["Vietnam – diğerleri", "CIF %26,25"]] },
  who: ["İplik ve dokuma ithalatçıları", "Tekstil üreticileri", "Gümrük müşavirleri"],
  todo: ["Tedarikçinin tabloda adı geçen üretici olup olmadığını fatura ve menşe belgesiyle doğrulayın", "Maliyeti kilogram bazlı önlemlerde miktar, yüzde bazlı önlemlerde CIF bedel üzerinden yeniden hesaplayın", "Uzun vadeli alım sözleşmelerinde önlemin Kasım 2031'e kadar sürebileceğini hesaba katın"],
  warn: "Tabloda adı geçmeyen üreticiler için en yüksek oranlar uygulanır: Vietnam'da %26,25, Tayland'da %20,24, Çin'de 0,80 $/kg.",
  dates: [["2026-11-18", "Yayım ve yürürlük"], ["2031-11-18", "5 yıllık sürenin sonu"]],
  src: [["Anadolu Ajansı, 18.11.2026", "https://www.aa.com.tr/tr/ekonomi/kesik-elyaf-ipligi-ithalatina-yonelik-dampinge-karsi-onlemin-devam-etmesi-kararlastirildi/4128545"], ["CNBC-e, oranlar tablosu", "https://www.cnbce.com/haberler/7-ulkeden-iplik-ithalatina-5-yil-daha-damping-vergisi-oranlar-belli-oldu-h42055"], ["SON TV, kapsam pozisyonları", "https://www.son.tv/thalatta-yeni-karar-ticaret-bakanligi-8-ulkeden-ithal-edilen-ipliklere-yonelik-damping-onlemlerini-surdurecek/"]] },

{ id: "yabanci-yatirimci-ikamet", d: "2026-11-18", kind: "m", cat: ["finans"], imp: "kolay",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 11994", rg: "33434", yur: "Yayım günü",
  title: "Yabancı yatırımcıya 150 bin dolara 3 yıl, 200 bin dolara 5 yıl ikamet izni",
  spot: "Türkiye'de çalışmayan ve belirli finansal araçlara yatırım yapan yabancılara, yatırım tutarına göre 3 veya 5 yıllık ikamet izni verilebilecek. Yatırımcının yabancı eşi ve çocukları da kapsamda.",
  key: { old: "En fazla 2 yıl", neu: "3 / 5 yıl", ks: "Kısa dönem ikamet izni süresi: önceki genel kural / yatırımcı izni" },
  body: [
    "Yabancı Yatırımcılara Düzenlenecek İkamet İzinlerine Dair Karar, 6458 sayılı Yabancılar ve Uluslararası Koruma Kanunu'nun 31. maddesine dayanıyor ve yayımı günü yürürlüğe girdi.",
    "Yatırım; bankalardaki mevduat, devlet borçlanma araçları, gayrimenkul veya girişim sermayesi yatırım fonu katılma payları ve bireysel emeklilik katkı payı olarak yapılabiliyor. Tutarı ve süresini sırasıyla BDDK, Hazine ve Maliye Bakanlığı, SPK ve SEDDK tespit edecek.",
    "Yatırımın, verilen izin süresinin en az yarısı boyunca korunması gerekiyor. Başvuru ve hizmetlere ilişkin usul ve esasları İçişleri Bakanlığı belirleyecek."
  ],
  tbl: { h: ["Asgari yatırım", "İkamet izni", "Yatırımın korunma süresi"], r: [["150.000 $ veya karşılığı döviz", "3 yıl", "18 ay"], ["200.000 $ veya karşılığı döviz", "5 yıl", "30 ay"]] },
  who: ["Yabancı ortaklı şirketler ve yöneticileri", "Bankalar ve portföy yönetim şirketleri", "Yabancı müşterilere hizmet veren mali müşavirler"],
  todo: ["Yabancı müşterinin yatırım aracını kararın saydığı türlerle eşleştirin", "Yatırımın korunma süresini (18 veya 30 ay) takvime işleyin", "Başvuru adımları için İçişleri Bakanlığının usul ve esaslarını takip edin"],
  warn: "Bu yolla alınan ikamet izni, Türk Vatandaşlığı Kanunu'nun 12. maddesindeki istisnai vatandaşlık kapsamında değerlendirilmez.",
  dates: [["2026-11-18", "Yayım ve yürürlük"]],
  src: [["Habere Güven, 18.11.2026", "https://www.habereguven.com/yabanci-yatirimcilara-150-bin-dolara-3-yil-200-bin-dolara-5-yil-ikamet-izni"], ["Gazete Kamu", "https://gazetekamu.com/yabanci-yatirimcilara-ikamet-izni-mujdesi/"], ["Gün Haber", "https://www.gunhaber.com.tr/haber/erdogan-imzaladi-yabancilara-yeni-ikamet-izni/578148"]] },

{ id: "adil-katilim-tmsf", d: "2026-11-18", kind: "m", cat: ["finans"], imp: "bilgi",
  kurum: "BDDK", tur: "Kurul Kararı 11601", rg: "33434", yur: "Yayım günü",
  title: "Adil Katılım Bankası'nın yönetimi ve denetimi TMSF'ye devredildi",
  spot: "BDDK, Adil Katılım Bankası'nın temettü hariç ortaklık hakları ile yönetim ve denetimini Tasarruf Mevduatı Sigorta Fonu'na devretti. 17 Kasım tarihli karar 18 Kasım'da Resmî Gazete'de yayımlandı.",
  key: { kv: "TMSF", ks: "Temettü hariç ortaklık hakları, yönetim ve denetim devredildi" },
  body: [
    "Bankacılık Düzenleme ve Denetleme Kurulu'nun 17 Kasım 2026 tarihli ve 11601 sayılı kararı, 5411 sayılı Bankacılık Kanunu'nun 71. maddesine dayanıyor. Bu madde; mali yapıyı güçlendirme tedbirlerinin yetersiz kalması, yükümlülüklerin zamanında yerine getirilememesi ya da borçların varlıkları aşması gibi durumlarda BDDK'ya müdahale yetkisi veriyor.",
    "Banka, 2024'te BDDK'dan kuruluş izni, 2025'te faaliyet izni almıştı. Haberlere göre karar metninde faaliyet izninin kaldırıldığına dair bir hüküm yok.",
    "Kararda müşteri hesaplarının kullanımı ve katılım fonlarının ödenmesine ilişkin bir takvim yer almıyor; bu konuda TMSF'nin sonraki açıklamaları belirleyici olacak."
  ],
  who: ["Bankanın bireysel ve kurumsal müşterileri", "Bankayla çalışan işletmelerin finans birimleri", "Muhasebe birimleri"],
  todo: ["Bu bankada hesabınız veya alacağınız varsa BDDK ve TMSF'nin resmî açıklamalarını takip edin", "Bankadaki bakiyeleri ve bekleyen işlemleri muhasebede ayrıca izleyin"],
  dates: [["2026-11-17", "Kurul kararı"], ["2026-11-18", "Resmî Gazete'de yayım"]],
  src: [["Malatya Söz, 18.11.2026", "https://www.malatyasoz.com/adil-katilim-bankasi-kimin-neden-tmsfye-devredildi"], ["Ekonomist, 18.11.2026", "https://www.ekonomist.com.tr/ekonomi-haberleri/bddk-kararini-verdi-adil-katilim-bankasi-nin-yonetimi-tmsf-ye-devredildi-81013"], ["Bloomberg HT, faaliyet izni (2025)", "https://www.bloomberght.com/bddk-dan-adil-katilim-bankasi-na-faaliyet-izni-3757592"]] },

{ id: "ukrayna-sta-yururluk", d: "2026-11-18", kind: "m", cat: ["distic", "gumruk"], imp: "bilgi",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 11992", rg: "33434", yur: "1 Ekim 2026",
  title: "Ukrayna STA'nın yürürlük tarihi Resmî Gazete'de: indirimler 1 Ocak 2027'de",
  spot: "Türkiye-Ukrayna Serbest Ticaret Anlaşması'nın 1 Ekim 2026'da yürürlüğe girdiği Resmî Gazete'de ilan edildi. Ticaret Bakanlığına göre ürün listelerindeki gümrük vergisi indirimleri 1 Ocak 2027'den itibaren uygulanacak.",
  key: { kv: "1 Ocak 2027", ks: "Gümrük vergisi indirimlerinin başlangıcı" },
  body: [
    "17 Kasım tarihli ve 11992 sayılı Cumhurbaşkanı Kararı ile beş milletlerarası anlaşmanın yürürlük tarihleri 18 Kasım'da Resmî Gazete'de yayımlandı. Bunlardan dış ticareti doğrudan ilgilendireni, 3 Şubat 2022'de Kiev'de imzalanan Türkiye-Ukrayna Serbest Ticaret Anlaşması.",
    "Ticaret Bakanlığına göre onay süreci Türkiye'de 4 Ekim 2024 tarihli Cumhurbaşkanı Kararı, Ukrayna'da 31 Temmuz 2026 tarihli onayla tamamlandı ve anlaşma 1 Ekim 2026'da yürürlüğe girdi. Mal ticaretine ilişkin ürün listelerindeki gümrük vergisi indirimleri 1 Ocak 2027'den itibaren uygulanacak.",
    "Haberlere göre anlaşma mal ticaretinin yanı sıra hizmetler, yatırımlar, elektronik ticaret, ticaretin kolaylaştırılması ve gümrük işbirliğini de kapsıyor. Aynı kararla yürürlük tarihleri ilan edilen diğer anlaşmalar AB mali işbirliği, COP31 toplantıları ve Katar ile bir savunma düzenlemesine ilişkin."
  ],
  tbl: { cap: "Anlaşmanın takvimi", h: ["Adım", "Tarih"], r: [["İmza (Kiev)", "3 Şubat 2022"], ["Türkiye'de onay kararı", "4 Ekim 2024"], ["Ukrayna'da onay", "31 Temmuz 2026"], ["Yürürlük", "1 Ekim 2026"], ["Gümrük vergisi indirimleri", "1 Ocak 2027"]] },
  who: ["Ukrayna ile ticaret yapan ihracatçı ve ithalatçılar", "Gümrük müşavirleri", "Lojistik firmaları"],
  todo: ["Ürünlerinizin GTİP'lerini anlaşmanın ürün listelerinde kontrol edin", "Anlaşma metnini Ticaret Bakanlığının STA sayfasından inceleyin", "Ocak 2027 ve sonrası sevkiyatların fiyatlamasını indirimli vergiye göre gözden geçirin"],
  warn: "Anlaşma 1 Ekim'den beri yürürlükte olsa da ürün listelerindeki gümrük vergisi indirimleri 1 Ocak 2027'den itibaren uygulanıyor.",
  dates: [["2026-10-01", "Yürürlük"], ["2026-11-18", "Yürürlük tarihinin Resmî Gazete'de yayımı"], ["2027-01-01", "Gümrük vergisi indirimleri başlıyor"]],
  src: [["Ticaret Bakanlığı, Ukrayna STA sayfası", "https://ticaret.gov.tr/dis-iliskiler/serbest-ticaret-anlasmalari/yururlukte-bulunan-stalar/ukrayna"], ["RayHaber, 18.11.2026", "https://rayhaber.com/2026/11/turkiyenin-5-uluslararasi-anlasmasi-resmi-gazetede-ukrayna-katar/"], ["BirGün, 18.11.2026", "https://www.birgun.net/haber/ukrayna-ile-serbest-ticaret-katar-ile-askeri-duzenleme-5-anlasma-resmi-gazete-de-747040"], ["Endeks24, kapsam", "https://www.endeks24.com/turkiye-ukrayna-serbest-ticaret-anlasmasi-yururluge-girdi"]] },

{ id: "uk-skdm-seminer", d: "2026-11-18", kind: "d", cat: ["distic", "denetim"], imp: "bilgi",
  kurum: "Orta Anadolu İhracatçı Birlikleri", tur: "Sirküler 2026/303", rg: null, yur: "Kayıt: 24 Kasım",
  title: "İngiltere'nin sınırda karbon düzenlemesi için Ankara ve İstanbul'da seminer",
  spot: "Birleşik Krallık'ın 1 Ocak 2027'de uygulamaya koymayı planladığı Sınırda Karbon Düzenleme Mekanizması için 7 Aralık'ta Ankara'da, 8 Aralık'ta İstanbul'da İngiliz yetkililerin katılacağı bilgilendirme toplantıları yapılacak.",
  key: { kv: "24 Kasım", ks: "Katılım formu ve soruların gönderilmesi için son gün" },
  body: [
    "Çimento, Cam, Seramik ve Toprak Ürünleri İhracatçıları Birliği'nin 18 Kasım tarihli sirkülerine göre Birleşik Krallık, Sınırda Karbon Düzenleme Mekanizması'nı (UK SKDM) 1 Ocak 2027'de uygulamaya koymayı planlıyor. Sirkülerde kapsamdaki sektörler sayılmıyor.",
    "Ankara'daki toplantı 7 Aralık Pazartesi saat 11.00'de Ticaret Bakanlığı zemin kat konferans salonunda, İstanbul'daki toplantı 8 Aralık Salı saat 13.30'da TİM Dış Ticaret Kompleksi konferans salonunda yapılacak. Katılımcılar uygulamaya ilişkin soru ve görüşlerini doğrudan iletebilecek.",
    "Katılmak isteyen üyelerin ekteki formu ve varsa sorularını 24 Kasım mesai bitimine kadar yesilekonomi@oaib.org.tr adresine göndermesi isteniyor. Aynı başlıkla ikinci bir sirküler (2026/302-11319) de yayımlandı."
  ],
  tbl: { h: ["Şehir", "Tarih ve saat", "Yer"], r: [["Ankara", "7 Aralık 2026, 11.00", "Ticaret Bakanlığı konferans salonu"], ["İstanbul", "8 Aralık 2026, 13.30", "TİM Dış Ticaret Kompleksi"]] },
  who: ["Birleşik Krallık'a ihracat yapan firmalar", "Çimento, cam, seramik ve toprak ürünleri ihracatçıları", "Sürdürülebilirlik ve uyum birimleri"],
  todo: ["Katılım formunu ve sorularınızı 24 Kasım mesai bitimine kadar yesilekonomi@oaib.org.tr adresine gönderin", "Ürünlerinizin UK SKDM kapsamında olup olmadığını toplantıda İngiliz yetkililere sorun"],
  dates: [["2026-11-24", "Kayıt son günü"], ["2026-12-07", "Ankara toplantısı"], ["2026-12-08", "İstanbul toplantısı"], ["2027-01-01", "UK SKDM'nin planlanan başlangıcı"]],
  src: [["OAİB sirküleri 2026/303-11323", "https://oaib.org.tr/Uploads/Sirkuler/2026303-11323.pdf"], ["OAİB duyurular", "https://oaib.org.tr/duyurular-ve-bilgilendirme"]] },

{ id: "avustralya-biyoguvenlik-firma", d: "2026-11-17", kind: "d", cat: ["distic", "gumruk"], imp: "bilgi",
  kurum: "Orta Anadolu İhracatçı Birlikleri", tur: "Sirküler 2026/469", rg: null, yur: "12 Kasım 2026",
  title: "Avustralya, iki Türk ilaçlama firmasının biyogüvenlik sertifikalarını kabul etmiyor",
  spot: "Avustralya Tarım Bakanlığı, sevkiyat öncesi işlem yapan iki Türk firmasının yetkisini 'uygunluk incelemesi altında' olarak güncelledi. Bu firmaların düzenlediği sertifikalar 12 Kasım'dan itibaren kabul edilmiyor.",
  key: { kv: "2 firma", ks: "Sertifikaları 12 Kasım'dan itibaren kabul edilmiyor" },
  body: [
    "Orta Anadolu Hububat, Bakliyat, Yağlı Tohumlar İhracatçı Birlikleri'nin 17 Kasım tarihli sirkülerine göre Avustralya Federal Hükümeti Tarım, Balıkçılık ve Orman Bakanlığı, 12 Kasım 2026 tarihli ve 194-2026 sayılı duyurusuyla Türkiye'deki iki işlem sağlayıcının yetkisini güncelledi.",
    "Avustralya'ya gönderilen bazı ürünlerin ihracattan önce sevk ülkesinde Avustralya'nın onayladığı firmalarca işleme tabi tutulması gerekiyor. Onaylı firmaların güncel listesi Avustralya Tarım Bakanlığının internet sitesinde yer alıyor.",
    "Epcon Çevre Sağlığı Sistemleri ile ABM Pest İlaçlama'nın yetkileri, tespit edilen biyogüvenlik endişeleri nedeniyle incelemeye alındı. Bu firmaların sertifikaları, işlem ve sertifika tarihine bakılmaksızın 12 Kasım'dan itibaren kabul edilmiyor."
  ],
  tbl: { cap: "Yetkisi incelemeye alınan firmalar", h: ["Firma", "AEI kodu"], r: [["Epcon Çevre Sağlığı Sistemleri San. ve Tic. Ltd. Şti.", "TR4011SB"], ["ABM Pest İlaçlama İç ve Dış Tic. Nak. Ltd. Şti.", "TR4019SB"]] },
  who: ["Avustralya'ya ihracat yapan firmalar", "İlaçlama ve fumigasyon hizmeti alan ihracatçılar", "Lojistik firmaları"],
  todo: ["Avustralya sevkiyatlarınızda işlem yapan firmanın onaylı listede olduğunu kontrol edin", "Bu iki firmanın sertifikasıyla yolda olan sevkiyatlarınızı belirleyip birliğinizle iletişime geçin"],
  warn: "Sertifikanın düzenlendiği tarih fark etmiyor: bu iki firmanın sertifikaları 12 Kasım'dan itibaren kabul edilmiyor.",
  dates: [["2026-11-12", "Sertifikalar kabul edilmiyor"], ["2026-11-17", "Birlik sirküleri"]],
  src: [["OAİB sirküleri 2026/469-11312", "https://oaib.org.tr/Uploads/Sirkuler/2026469-11312.pdf"], ["OAİB duyurular", "https://oaib.org.tr/duyurular-ve-bilgilendirme"]] },

{ id: "e-ihracat-genelge-guncelleme", d: "2026-11-18", kind: "m", cat: ["distic"], imp: "usul",
  kurum: "Ticaret Bakanlığı", tur: "Genelge değişikliği (16.11.2026)", rg: null, yur: "Yayım günü",
  title: "E-ihracat desteklerinde mağaza eşiği 500 bin dolara indi, yıllık destek sınırı geliyor",
  spot: "Ticaret Bakanlığı, E-İhracat Desteklerine İlişkin Genelge'yi 16 Kasım tarihli değişiklikle güncelledi. Çevrim içi mağaza desteğinin eşiği düştü; 1 Ocak 2027'den itibaren yıllık destek toplamı e-ihracat değerinin yarısını geçemeyecek.",
  key: { old: "1.000.000 $", neu: "500.000 $", ks: "Çevrim içi mağaza desteği için önceki yıl e-ticaret ihracatı eşiği" },
  body: [
    "Genelge, 5986 sayılı E-İhracat Destekleri Hakkında Karar'a dayanıyor; 16.11.2026 tarihli metin Bakanlığın destek sayfasında yayımlandı ve yayımı tarihinde yürürlüğe giriyor. Çevrim içi mağaza desteği artık önceki yıl gümrük beyannamesi ve basitleştirilmiş gümrük beyannamesiyle yapılan e-ticaret ihracatı toplamı 500.000 doları aşan şirketlere açık; 13 Nisan 2026 tarihli önceki metinde eşik 1.000.000 dolardı.",
    "Yeni eklenen hükme göre bir yararlanıcıya verilen desteklerin yıllık toplamı, toplam e-ihracat değerinin yarısını geçemeyecek. Bu sınır, 1 Ocak 2027'den itibaren gerçekleştirilen faaliyetlere ilişkin başvurularda uygulanacak.",
    "Dijital pazaryeri tanıtımı, e-ihracat tanıtımı, sipariş karşılama, yurt dışı pazaryeri entegrasyonu, çevrim içi mağaza ve pazaryeri komisyon gideri desteklerinde, hiçbir ödemeye konu edilmediği tespit edilen destek yılları bir defaya mahsus destek süresinin sonuna eklenebilecek. Ön onay ve ödeme başvurularının elektronik ortamda incelenmesi için Dijital Teşvik Takip Modülü (DTTM) tanımlandı.",
    "E-İhracat Değerlendirme Beyanı izleyen yılın şubat ayının son iş gününe kadar verilecek. Şirket ortaklarının ve ticaret sicilinde harcama yetkisi bulunan kişilerin kartlarıyla yapılan ödemeler de destek başvurusunda kabul ediliyor."
  ],
  tbl: { cap: "Başlıca değişiklikler", h: ["Konu", "Önceki metin", "16 Kasım değişikliği"], r: [
    ["Çevrim içi mağaza desteği eşiği", "1.000.000 $", "500.000 $"],
    ["Yıllık toplam destek", "–", "E-ihracat değerinin yarısı (2027 faaliyetlerinden itibaren)"],
    ["Kullanılmayan destek yılları", "–", "Bir defaya mahsus süre sonuna eklenebilir"],
    ["E-İhracat Değerlendirme Beyanı", "Nisan ayının ilk iş günü", "Şubat ayının son iş günü"],
    ["Kartla yapılan ödemeler", "Tüzel kişiye ait kartlar", "Ortak ve harcama yetkilisi kartları da kabul"]] },
  who: ["E-ihracat yapan şirketler", "Pazaryerleri ve e-ticaret sitesi işletenler", "Destek başvurusu hazırlayan danışmanlar"],
  todo: ["Önceki yıl e-ticaret ihracatınız 500.000 doları aştıysa çevrim içi mağaza desteğini değerlendirin", "2027 faaliyetleri için alacağınız destek toplamını e-ihracat değerinizin yarısıyla karşılaştırarak planlayın", "E-İhracat Değerlendirme Beyanının yeni son tarihini (şubat ayının son iş günü) takviminize işleyin"],
  warn: "Yıllık toplam destek sınırı 2026 faaliyetlerine uygulanmıyor; 1 Ocak 2027'den itibaren gerçekleştirilen faaliyetlere ilişkin başvurularda devreye giriyor.",
  dates: [["2026-11-16", "Genelge değişikliği"], ["2026-11-18", "Bakanlığın genelge sayfasındaki tarih"], ["2027-01-01", "Yıllık destek sınırının başlangıcı"]],
  src: [["Ticaret Bakanlığı, genelge sayfası", "https://ticaret.gov.tr/destekler/e-ihracat-destekleri/karara-iliskin-genelge"], ["Ticaret Bakanlığı, genelge metni (PDF)", "https://ticaret.gov.tr/data/6447baf113b8761694f892bb/E-%C4%B0HRACAT%20DESTEKLER%C4%B0NE%20%C4%B0L%C4%B0%C5%9EK%C4%B0N%20GENELGE%2016.11.2026.pdf"], ["Apsis Danışmanlık, önceki metinle karşılaştırma", "https://www.apsisdanismanlik.com/blog/e-ihracat-genelgesi-degisiklikleri-16-kasim-2026/"]] },

{ id: "eximbank-nexi-reasurans", d: "2026-11-18", kind: "d", cat: ["finans", "distic"], imp: "bilgi",
  kurum: "Türk Eximbank", tur: "Reasürans anlaşması", rg: null, yur: "İmza: Berne Union toplantısı, Tokyo",
  title: "Türk Eximbank ile Japonya'nın NEXI kurumu arasında reasürans anlaşması",
  spot: "Türk Eximbank, Japonya'nın resmî ihracat destek kuruluşlarından NEXI ile reasürans anlaşması imzaladı. İki kurum, Türk ve Japon firmalarının üçüncü ülkelerdeki ortak projelerine tek başvuru noktasından destek verebilecek.",
  key: { kv: "16 kurum", ks: "Türk Eximbank'ın reasürans anlaşması bulunan yabancı kuruluş sayısı" },
  body: [
    "Anlaşma, 16–19 Kasım'da Tokyo'da düzenlenen Berne Union Yıllık Toplantısı sırasında imzalandı ve 18 Kasım'da duyuruldu. Dayanağı, iki kurum arasında 2017'de imzalanan ve üçüncü ülkelerdeki ortak projelerde reasürans dahil iş birliğini öngören mutabakat zaptı.",
    "Kurulan mekanizmayla Türk ve Japon ihracatçıların üçüncü ülkelerde birlikte yürüttüğü projeler, tek bir başvuru noktası üzerinden iki kurumun ortak desteğinden yararlanabilecek.",
    "Bu anlaşmayla Türk Eximbank'ın reasürans anlaşması bulunan yabancı kuruluş sayısı 16'ya çıktı. Haberlerde destek tutarı, şartlar ve süreye ilişkin bilgi yer almıyor."
  ],
  who: ["Üçüncü ülkelerde proje üstlenen müteahhit ve ihracatçılar", "Japon firmalarıyla ortak proje yürüten şirketler", "İhracat kredi sigortası kullanan firmalar"],
  todo: ["Japon ortaklı üçüncü ülke projelerinizde sigorta ve finansman desteği için Türk Eximbank ile görüşün"],
  dates: [["2026-11-18", "Duyuru"]],
  src: [["Bloomberg HT, 18.11.2026", "https://www.bloomberght.com/turk-eximbank-ve-nexi-den-reasurans-anlasmasi-3795003"], ["Alomaliye, 19.11.2026", "https://www.alomaliye.com/2026/11/19/turk-eximbank-ve-nexi-reasurans-anlasmasi-imzaladi/"], ["Foreks, 18.11.2026", "https://www.foreks.com/haber/detay/6afd93f25642be689ea21d19/FRKS/tr/yenileme-turk-eximbank-ve-nexi-arasinda-reasurans-anlasmasi-imzalandi-18-11-26/"]] },

/* ───────── 19 KASIM ───────── */
{ id: "deniz-hava-muafiyet-genelgesi", d: "2026-11-19", kind: "m", cat: ["gumruk", "lojistik"], imp: "usul",
  kurum: "Ticaret Bakanlığı", tur: "Genelge 2026/12", rg: null, yur: "19 Kasım 2026 (duyuru)",
  title: "Deniz ve hava ulaştırmacılığında gümrük muafiyeti yeni kodlarla yeniden düzenlendi",
  spot: "Ticaret Bakanlığı, gemi ve hava taşıtlarında kullanılan donatım ve işletme malzemesinin gümrük muafiyetini 2026/12 sayılı Genelge ile yeniden düzenledi. Muafiyet kodları sektöre ve yararlanıcıya göre ayrıldı; denizcilik malzemesi de GTİP bazında listelendi.",
  key: { kv: "5 kod", ks: "97DNZ, BK97A, BK97B, BK972 ve 97AKS" },
  body: [
    "Genelge, Ulaştırma ve Altyapı Bakanlığı ile birlikte hazırlandı ve 4458 sayılı Gümrük Kanunu'na dayanıyor. Bakanlık 19 Kasım'daki açıklamasında gerekli teknik düzenlemelerin BİLGE sisteminde tamamlanarak uygulamaya alındığını bildirdi; firmalar ve gümrük müşavirleri için bir uygulama broşürü de yayımlandı.",
    "Denizcilikteki donatım ve işletme malzemeleri, havacılıkta olduğu gibi GTİP bazında belirlendi. Muafiyet için eşyanın listede yer alması ve firmanın yetkilendirilmiş olması gerekiyor: denizcilik firmaları Tersaneler ve Kıyı Yapıları Genel Müdürlüğü'ne, havacılık firmaları Sivil Havacılık Genel Müdürlüğü'ne başvuruyor. Uygun bulunan firmaların vergi numaraları yıllık izin yazısına göre BİLGE'de ilgili kodla tanımlanıyor; ithalat yalnızca tanımlı GTİP'ler için ve izin süresi içinde yapılabiliyor.",
    "97DNZ koduyla ithal edilen eşya için ayrıca DENTV kodu kullanılamayacak. Yolcu taşımacılığında kullanılacak hava taşıtlarında koltuk kapasitesinin en az 20 olması gerekiyor; yük taşımacılığında böyle bir sınır yok.",
    "Genelge metnine göre 2014/17 sayılı Genelge ve onu değiştiren genelgeler yürürlükten kaldırıldı."
  ],
  tbl: { cap: "Muafiyet kodları", h: ["Kod", "Kapsam", "Yetkili kurum"], r: [
    ["97DNZ", "Deniz ulaşım araçlarının donatım ve işletme malzemesi (Ek-1)", "Tersaneler ve Kıyı Yapıları GM"],
    ["BK97A", "Hava ulaşım araçlarının donatım ve işletme malzemesi (Ek-2)", "Sivil Havacılık GM"],
    ["BK97B", "Yetkili bakım, tedarik, tasarım ve üretim kuruluşlarının kullandığı Ek-2 malzemesi", "Ulaştırma ve Altyapı Bakanlığı"],
    ["BK972", "Havayolu şirketlerinin ithal ettiği hava taşıtları ve motorları (Ek-3)", "Sivil Havacılık GM"],
    ["97AKS", "Ek-2'de yer almayan hava taşıtı ve motor aksam ve parçaları", "Sivil Havacılık GM"]] },
  who: ["Denizcilik ve havacılık şirketleri", "Hava aracı bakım ve tedarik kuruluşları", "Gümrük müşavirleri"],
  todo: ["Vergi numaranızın BİLGE'de doğru muafiyet koduyla tanımlandığını kontrol edin", "Beyannamede eşyaya uygun muafiyet kodunu seçin; 97DNZ ile DENTV kodunu birlikte kullanmayın", "İthalatı izin yazısındaki süre ve GTİP listesi içinde yapın", "Muaf eşyayı devretmeden, satmadan veya kiralamadan önce gümrük idaresine yazılı başvurun"],
  warn: "Muafiyetle ithal edilen eşyanın muafiyet hakkı olmayanlara devri, satışı veya kiralanması gümrük idaresinin iznine bağlı; bu durumda doğması gereken gümrük vergileri tahsil ediliyor.",
  dates: [["2026-11-19", "Bakanlık açıklaması"]],
  src: [["Takvim, 19.11.2026", "https://www.takvim.com.tr/ekonomi/2026/11/19/ticaret-bakanligi-deniz-ve-hava-ulasiminda-gumruk-muafiyetini-yeniden-duzenledi"], ["Ticaret Bakanlığı, genelge metni (PDF)", "https://ticaret.gov.tr/data/695e56a213b8762ee8546909/2026-12%20Say%C4%B1l%C4%B1%20Genelge-Deniz%20ve%20Hava%20Ula%C5%9Ft%C4%B1rmac%C4%B1l%C4%B1%C4%9F%C4%B1nda%20Kullan%C4%B1lan%20E%C5%9Fya.pdf"], ["Aeroportist", "https://www.aeroportist.com/deniz-ve-hava-ulastirmasinda-gumruk-muafiyeti-yeniden-duzenlendi-2026-12-sayili-genelge/"], ["ANKA, 19.11.2026", "https://ankahaber.net/haber/ticaret-bakanligi-deniz-ve-hava-ulastirmasinda-gumruk-muafiyeti-uygulamalarini-yeniden-duzenledi-bcb81774"]] },

/* ───────── 20 KASIM ───────── */
{ id: "ykts-abonman-police-onay", d: "2026-11-20", kind: "m", cat: ["gumruk"], imp: "kolay",
  kurum: "Gümrükler Genel Müdürlüğü", tur: "Yazı 128777556", rg: null, yur: "Yazı tarihi: 20 Kasım 2026",
  title: "YKTS'de abonmana bağlı poliçeler memur onayı beklemeden onaylanacak",
  spot: "Gümrükler Genel Müdürlüğü, Yükümlü Kayıt ve Takip Sistemi'nde nakliyat abonman sözleşmelerine bağlı poliçe kayıtlarının memur onayı olmadan doğrudan 'Onaylanmış' statüsüne geçmesi için teknik düzenleme yaptı.",
  key: { kv: "Onaylanmış", ks: "Abonmana bağlı poliçe kayıtları memur onayı beklemeden bu statüye geçiyor" },
  body: [
    "20 Kasım tarihli ve 128777556 sayılı yazıya göre nakliyat abonman sözleşmelerinin YKTS'deki kaydı memur onayına tabi olmaya devam ediyor. Bu sözleşmelere bağlı poliçe kayıtları ise yapılan teknik düzenlemeyle memur onayı olmaksızın doğrudan 'Onaylanmış' statüsüne geçiyor.",
    "Yazı aynı gün gümrük müşavirleri derneklerince de üyelere duyuruldu. Bir önceki YKTS yazısıyla aynı poliçe kayıtlarında gönderici, alıcı ve brüt ağırlık veya miktar alanları zorunlu hâle getirilmişti."
  ],
  who: ["Gümrük müşavirleri", "Sigorta şirketleri ve acenteleri", "İthalatçı ve ihracatçılar"],
  todo: ["Abonman sözleşmesi kayıtlarının hâlâ memur onayına tabi olduğunu iş planınızda dikkate alın", "Poliçe kayıtlarında gönderici, alıcı ve brüt ağırlık veya miktar alanlarını eksiksiz doldurun"],
  warn: "Onay beklemeden geçiş yalnızca abonmana bağlı poliçe kayıtları için geçerli; nakliyat abonman sözleşmesinin kendisi memur onayına tabi olmaya devam ediyor.",
  dates: [["2026-11-20", "Yazı tarihi"]],
  src: [["İGMD duyurusu, 20.11.2026", "https://www.igmd.org.tr/ykts-nakliyat-abonman-police-kayit-islemleri-hakkinda_haberi"]] },

/* ───────── 22–26 KASIM (ARŞİV İÇİN) ───────── */
{ id: "vuk-599-yeniden-degerleme", d: "2026-11-24", kind: "m", cat: ["vergi", "muhasebe"], imp: "bilgi",
  kurum: "Gelir İdaresi Başkanlığı", tur: "VUK Genel Tebliği 599", rg: "33440", yur: "Yayım günü",
  title: "2026 yılı yeniden değerleme oranı %27,83 oldu",
  spot: "Gelir İdaresi, 599 Sıra No.lu VUK Genel Tebliği ile 2026 yılı yeniden değerleme oranını %27,83 olarak açıkladı. Oran, 2026'nın son geçici vergi döneminde de kullanılacak.",
  key: { old: "%25,49", neu: "%27,83", ks: "Yeniden değerleme oranı (2025 → 2026)" },
  body: [
    "Oran, Vergi Usul Kanunu'nun mükerrer 298. maddesi uyarınca Yİ-ÜFE'nin Ekim ayı dâhil on iki aylık ortalama artışına göre belirleniyor. Tebliğ 24 Kasım 2026 tarihli ve 33440 sayılı Resmî Gazete'de yayımlandı.",
    "Yeniden değerleme oranı, maktu vergi, harç ve ceza tutarlarının yeni yıla güncellenmesinde esas alınıyor. 2025 için açıklanan %25,49'luk oran, 2026'da MTV, damga vergisi ve harçlarda %18,95 olarak uygulanmıştı."
  ],
  who: ["Mükellefler", "Mali müşavirler", "Muhasebe birimleri"],
  todo: ["Son geçici vergi dönemindeki yeniden değerleme hesaplarında %27,83 oranını kullanın", "2027 harç, damga vergisi ve MTV tutarlarını yıl sonunda yayımlanacak tebliğlerden teyit edin"],
  dates: [["2026-11-24", "Yayım ve yürürlük"]],
  src: [["TÜRMOB, Resmî Gazete metni (PDF)", "https://www.turmob.org.tr/arsiv/mbs/resmigazete/33440-vuk-599.pdf"], ["MuhasebeTR, tebliğ metni", "https://www.muhasebetr.com/muhasebeyazilari/guncelmevzuat/mevzuat_oku.php?mevzuat_id=7263"], ["TÜRMOB, 2026 oranları sirküleri", "https://www.turmob.org.tr/ekutuphane/Read/d41567c1-b27d-40cf-9514-20029867b376"]] },

/* ───────── 27 KASIM ───────── */
{ id: "gecikme-zammi-tecil-faizi", d: "2026-11-27", kind: "m", cat: ["vergi", "muhasebe"], imp: "kolay",
  kurum: "Cumhurbaşkanlığı ve Gelir İdaresi Başkanlığı", tur: "CB Kararı 12028 ve Tahsilat Genel Tebliği C-10", rg: "33443", yur: "Yayım günü",
  title: "Kamu alacaklarında gecikme zammı %3,2'ye, tecil faizi %29'a indi",
  spot: "Süresinde ödenmeyen kamu alacaklarına uygulanan aylık gecikme zammı %3,7'den %3,2'ye, tecil ve taksitlendirmede uygulanan yıllık tecil faizi %39'dan %29'a düşürüldü. İki düzenleme de 27 Kasım'da yürürlüğe girdi.",
  key: { old: "%3,7", neu: "%3,2", ks: "Aylık gecikme zammı" },
  body: [
    "12028 sayılı Cumhurbaşkanı Kararı, 6183 sayılı Kanun'un 51. maddesindeki gecikme zammı oranını, her ay için ayrı ayrı uygulanmak üzere %3,2 olarak belirledi.",
    "Tahsilat Genel Tebliği (Seri: C Sıra No: 10) ile 27 Kasım'dan itibaren yapılan başvurular üzerine tecil edilen alacaklara yıllık %29 tecil faizi uygulanıyor. Daha önceki başvurularda başvuru tarihinden yayım tarihine kadar eski oran, yayım tarihinden sonra %29 uygulanacak.",
    "Yayımdan önce tecil edilip şartlara uygun ödenen borçların kalan taksitlerine yeni oranın nasıl uygulanacağı, Seri: A Sıra No: 1 Tahsilat Genel Tebliği'ndeki açıklamalara göre belirleniyor. 3 Aralık'ta yayımlanan Seri: B Sıra No: 21 Tebliğ ise vadesi 30 Kasım'a kadar gelen borçlar için ayrıca %18 faizli bir taksit imkânı getirdi."
  ],
  tbl: { h: ["Oran", "Önceki", "Yeni"], r: [["Gecikme zammı (aylık)", "%3,7", "%3,2"], ["Tecil faizi (yıllık)", "%39", "%29"]] },
  who: ["Vergi borcu bulunan mükellefler", "Mali müşavirler", "Şirketlerin finans birimleri"],
  todo: ["27 Kasım'dan sonraki gecikme zammı hesaplarında %3,2 oranını kullanın", "Sonuçlanmamış tecil başvurularınızda faizi yayım tarihi öncesi ve sonrası için ayrı hesaplayın"],
  dates: [["2026-11-27", "Yayım ve yürürlük"]],
  src: [["Resmî Gazete, Tahsilat Genel Tebliği C-10", "https://resmigazete.gov.tr/eskiler/2026/11/20261127-22.htm"], ["Borsagündem", "https://www.borsagundem.com.tr/kamu-borclarinda-gecikme-zammi-ve-tecil-faizi-dusuruldu"], ["NTV, 27.11.2026", "https://www.ntv.com.tr/ntvpara/vergi-borcu-olanlara-iyi-haber-faiz-oranlari-dustu-1752794"]] },

{ id: "ab-yys-karsilikli-tanima", d: "2026-11-27", kind: "m", cat: ["gumruk", "distic", "lojistik"], imp: "kolay",
  kurum: "Cumhurbaşkanlığı ve Ticaret Bakanlığı", tur: "CB Kararı 12025", rg: "33443", yur: "Tarafların bildirimine bağlı",
  title: "AB ile YYS karşılıklı tanıma kararı Türkiye'de onaylandı",
  spot: "AB-Türkiye Gümrük İşbirliği Komitesinin yetkilendirilmiş yükümlü programlarının karşılıklı tanınmasına ilişkin kararı Resmî Gazete'de onaylandı. Kolaylıklar, taraflar işlemlerini tamamladıklarını birbirine bildirdikten sonra uygulanmaya başlayacak.",
  key: { kv: "1/2026", ks: "Komitenin 16 Temmuz 2026 tarihli karşılıklı tanıma kararı" },
  body: [
    "12025 sayılı Cumhurbaşkanı Kararı, AB-Türkiye Gümrük İşbirliği Komitesinin 16 Temmuz 2026 tarihli ve 1/2026 sayılı kararını onayladı. Karar AB tarafında 13 Ekim'de AB Resmî Gazetesi'nde yayımlanmıştı.",
    "Karşılıklı tanımayla bir tarafta verilen statü, diğer tarafın gümrük idaresince güvenlik ve emniyet risk değerlendirmesinde olumlu unsur olarak dikkate alınacak. Muayeneye seçilen sevkiyatlar öncelikli incelenebilecek; yeni YYS veya AEO başvurularında karşı taraftaki statü sahibi iş ortakları da hesaba katılabilecek.",
    "Kolaylıklar kendiliğinden başlamıyor. Uygulama, tarafların gerekli işlemleri tamamladıklarını birbirine bildirdiği tarihi izleyen ayın ilk gününe bağlı. Firmaların ayrıca YYS E-Başvuru Sistemi'nde sertifika bilgilerinin paylaşımına onay vermesi gerekiyor."
  ],
  who: ["YYS belgeli ihracatçı ve ithalatçılar", "Gümrük müşavirleri", "Taşımacılar"],
  todo: ["YYS E-Başvuru Sistemi'nde veri paylaşım onayını verin", "Sertifikadaki unvan, adres ve statü bilgilerinin güncel olduğunu kontrol edin"],
  warn: "Veri paylaşım onayı verilmeyen firmalar karşılıklı tanıma kolaylıklarından yararlanamıyor. Kolaylıklar gümrük vergisini kaldırmıyor ve kontrolden muafiyet anlamına gelmiyor.",
  dates: [["2026-07-16", "Gümrük İşbirliği Komitesi kararı"], ["2026-11-27", "Türkiye'de onay ve yayım"]],
  src: [["FFK Partner Hukuk değerlendirmesi", "https://www.ffkpartnerhukuk.com.tr/?p=42771"], ["Lexpera, 27.11.2026 Resmî Gazete", "https://www.lexpera.com.tr/resmi-gazete/yayintarihi/27-11-2026"], ["KPMG, GGM veri paylaşım yazısı", "https://kpmgvergi.com/yayinlar/mali-bultenler/gumruk/yetkilendirilmis-yukumlulere-iliskin-veri-paylasim-onay-islemleri-hakkinda-yazi-yayimlanmistir/4525"]] },

{ id: "kkdf-aiib-kredileri", d: "2026-11-27", kind: "m", cat: ["finans"], imp: "kolay",
  kurum: "Cumhurbaşkanlığı", tur: "CB Kararı 12027", rg: "33443", yur: "Yayım günü",
  title: "Asya Altyapı Yatırım Bankası kredilerinde KKDF kesintisi sıfırlandı",
  spot: "Bankalar ve finansman şirketleri dışında Türkiye'de yerleşik kişilerin Asya Altyapı Yatırım Bankası'ndan sağladığı kredilerde Kaynak Kullanımını Destekleme Fonu kesintisi %0 olarak belirlendi.",
  key: { kv: "%0", ks: "AIIB kredilerinde KKDF kesinti oranı" },
  body: [
    "26 Kasım'da imzalanan 12027 sayılı Karar, 4684 sayılı Kanun'un geçici 3. maddesine dayanıyor ve yayımı günü yürürlüğe girdi. Karar kredinin türü, tutarı ya da vadesi için ayrıca bir sınır koymuyor.",
    "Benzer bir düzenleme Nisan 2026'da Asya Kalkınma Bankası kredileri için yapılmış, 11205 sayılı Kararla bu kredilerde de oran %0 olarak belirlenmişti."
  ],
  who: ["AIIB kaynaklı kredi kullanan şirketler", "Proje finansmanı yapan firmalar", "Finans birimleri"],
  todo: ["AIIB kaynaklı kredilerinizde KKDF hesaplamasını yeni orana göre güncelleyin"],
  dates: [["2026-11-27", "Yayım ve yürürlük"]],
  src: [["CNBC-e", "https://www.cnbce.com/haberler/asya-altyapi-yatirim-bankasi-kredilerinde-kkdf-kesintisi-sifirlandi-h42736"], ["Endeks24", "https://www.endeks24.com/asya-altyapi-yatirim-bankasi-kredilerinde-kkdf-kesintisi-sifirlandi"], ["Lexpera, 11205 sayılı Karar", "https://www.lexpera.com.tr/mevzuat/cumhurbaskani-kararlari/kaynak-kullanimini-destekleme-fonu-kesintisi-hakkinda-karar-11205"]] },

{ id: "bina-yangin-yonetmeligi", d: "2026-11-27", kind: "m", cat: ["depolama", "denetim"], imp: "yuk",
  kurum: "Cumhurbaşkanlığı", tur: "Yönetmelik (CB Kararı 12041)", rg: "33443", yur: "1 Ocak 2028",
  title: "Yeni Bina Yangın Yönetmeliği yayımlandı, 1 Ocak 2028'de yürürlüğe girecek",
  spot: "2007 tarihli Binaların Yangından Korunması Hakkında Yönetmelik'in yerini alan Bina Yangın Yönetmeliği yayımlandı. Elektrikli araç şarj sistemleri için yeni sınırlar getirildi; tehlikeli madde bulunduran depolama tesislerinde yeni hükümler uygulanacak.",
  key: { kv: "1 Ocak 2028", ks: "Yürürlük tarihi" },
  body: [
    "26 Kasım tarihli ve 12041 sayılı Cumhurbaşkanı Kararı ile yürürlüğe konulan yönetmelik, tüm yapı, bina, tesis ve işletmelerin yangın güvenliği kurallarını yeniden düzenliyor.",
    "Kapalı otoparklarda doğrudan dışarı çıkışı olan katlarda araç kapasitesinin en fazla %20'sine, diğer katlarda %10'una kadar şarj ünitesi kurulabilecek. Asansörle araç alınan otoparklarda şarj sistemi kurulamayacak; müstakil konutlar dışında ev tipi prizle şarj bağlantısı yasaklandı.",
    "Mevcut yapılarda eksiklik tespiti veya esaslı tadilat hâlinde bazı istisnalarla eski yönetmelik uygulanabilecek. Tehlikeli madde bulundurulan sanayi ve depolama tesisleri gibi yapılarda ise bu hâllerde yeni yönetmelik uygulanacak."
  ],
  who: ["Depo ve antrepo işletmecileri", "Sanayi tesisleri", "Otopark ve AVM işletmecileri", "Yangın güvenliği sorumluları"],
  todo: ["Depolama tesislerinizin yangın güvenliği önlemlerini yeni yönetmeliğe göre gözden geçirin", "Otoparklardaki şarj ünitesi sayısını kat bazındaki kapasite sınırlarıyla karşılaştırın"],
  dates: [["2026-11-27", "Yayım"], ["2028-01-01", "Yürürlük"]],
  src: [["Arkitera", "https://www.arkitera.com/haber/bina-yangin-yonetmeligi-resmi-gazetede-yayinlandi/"], ["Hergüner Avukatlık", "https://herguner.av.tr/yeni-bina-yangin-yonetmeligi-yayimlandi/"], ["itfaiye.org özeti", "https://www.itfaiye.org/yeni-bina-yangin-yonetmeligi-neler-degisti/"]] },

{ id: "ab-dosek-damping-sorusturmasi", d: "2026-11-27", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Avrupa Komisyonu", tur: "Soruşturma bildirimi C/2026/6281", rg: null, yur: "27 Kasım 2026",
  title: "AB, Türkiye ve Çin menşeli yataklara damping soruşturması açtı",
  spot: "Avrupa Komisyonu, AB'li üreticilerin şikâyeti üzerine Türkiye ve Çin menşeli döşek (yatak) ithalatına anti-damping soruşturması başlattı. Damping ve zarar tespit edilirse ek vergi uygulanabilecek.",
  key: { kv: "9404.21 / 9404.29", ks: "Soruşturma kapsamındaki tarife pozisyonları" },
  body: [
    "Açılış bildirimi 27 Kasım 2026 tarihli AB Resmî Gazetesi'nde C/2026/6281 sayısıyla yayımlandı. Soruşturma, AB'li yatak üreticilerinin 16 Ekim'de yaptığı şikâyete dayanıyor.",
    "Kapsamda ex 9404 21 10, ex 9404 21 90, ex 9404 29 10 ve ex 9404 29 90 KN kodlarındaki döşekler var. Dampinge ilişkin inceleme dönemi 1 Temmuz 2025 – 30 Haziran 2026.",
    "Avrupa Yatak Sanayicileri Birliği verilerine göre Çin'in AB yatak pazarındaki payı 2022'deki %5'ten inceleme döneminde %17'ye çıktı. Türkiye'nin AB'ye yatak ihracatı 2025'te yaklaşık 114 milyon avro oldu.",
    "15 Aralık güncellemesi: Komisyon, başvuran Türk firmalarından ikisini örnekleme seçti. Örnekleme alınmayan başvuru sahipleri, 11 Aralık 2026 tarihli bildirimden itibaren 30 gün içinde ihracatçı soru formunu vererek kendileri için ayrı marj hesaplanmasını isteyebiliyor; Komisyon bu isteği kabul etmeyebilir.",
    "25 Aralık güncellemesi: Komisyon, 21 Aralık tarihli notunda Türkiye'den altı firmanın görüşü doğrultusunda, bitmiş yatak üretiminde kullanılmak üzere ayrı satılan paket yay ve bonel yay ünitelerinin soruşturma kapsamında olmadığını bildirdi. 23 Aralık tarihli notta ise örneklemdeki Çinli üreticinin görüşü üzerine yatak pedlerini (topper) tanımladı ve bu tanıma uyan pedleri kapsam dışında tuttu. Taraflar bu notlara 4 Ocak 2027'ye kadar görüş iletebilecek."
  ],
  who: ["Yatak ve döşek ihracatçıları", "Mobilya sektörü", "İhracatçı birlikleri"],
  todo: ["Örnekleme başvurup seçilmediyseniz bireysel marj için ihracatçı soru formunu 11 Aralık tarihli bildirimden itibaren 30 gün içinde verin", "Yay ünitesi ve yatak pedi kapsam notlarına görüş bildirecekseniz 4 Ocak 2027'ye kadar iletin"],
  dates: [["2026-10-16", "Şikâyet"], ["2026-11-27", "Soruşturma açılışı"], ["2026-12-11", "Örneklem bildirimi"], ["2026-12-21", "Yay üniteleri kapsam notu"], ["2026-12-23", "Yatak pedi kapsam notu"], ["2027-01-04", "Kapsam notlarına görüş bildirme son günü"]],
  src: [["DAİB duyurusu", "https://daib.org.tr/ab-anti-damping-sorusturmasi-dosekler/"], ["GAİB duyurusu, örneklem, 15.12.2026", "https://gaib.org.tr/tr/duyurular/ab-anti-damping-sorusturmasi-dosekler-9375.html"], ["OAİB sirküleri 2026/525, kapsam notları, 25.12.2026", "https://oaib.org.tr/Uploads/Sirkuler/2026525-12558.pdf"], ["Dünya", "https://www.dunya.com/ekonomi/abden-turk-yatak-ureticilerine-damping-sorusturmasi-ek-vergi-riski-haberi-849469"], ["Tek Referans", "https://tekreferans.com/haber/turk-yatak-ureticisine-ab-soku-114-milyon-euroluk-ihracat-cin-yuzunden-tehlikede"]] },

/* ───────── 28 KASIM ───────── */
{ id: "konaklama-vergisi-2027", d: "2026-11-28", kind: "m", cat: ["vergi"], imp: "kolay",
  kurum: "Cumhurbaşkanlığı", tur: "CB Kararı 12059", rg: "33444", yur: "1 Ocak 2027",
  title: "Konaklama vergisinde %1 oran 2027 sonuna kadar uzatıldı",
  spot: "Kanunda %2 olan konaklama vergisinin %1 uygulanmasına ilişkin süre 31 Aralık 2026'dan 31 Aralık 2027'ye uzatıldı.",
  key: { old: "31.12.2026", neu: "31.12.2027", ks: "İndirimli %1 oranın son günü" },
  body: [
    "12059 sayılı Cumhurbaşkanı Kararı, 11263 sayılı Kararın 1. maddesindeki '31/12/2026' ibaresini '31/12/2027' olarak değiştirdi. Değişiklik 1 Ocak 2027'de yürürlüğe giriyor.",
    "Konaklama vergisi Gider Vergileri Kanunu'nun 34. maddesinde %2 olarak belirleniyor; oran 1 Mayıs 2026'dan bu yana %1 uygulanıyordu. Yeni kararla indirimli oran 2027 boyunca da sürecek."
  ],
  who: ["Otel ve konaklama işletmeleri", "Turizm acenteleri", "Mali müşavirler"],
  todo: ["2027 fiyatlandırmasında konaklama vergisini %1 üzerinden hesaplayın"],
  dates: [["2026-11-28", "Yayım"], ["2027-01-01", "Yürürlük"], ["2027-12-31", "İndirimli oranın sonu"]],
  src: [["Foreks, 28.11.2026", "https://www.foreks.com/haber/detay/6b0a315b95131d72027e56ae/PICNEWS/tr/gider-vergilerine-iliskin-duzenlemenin-suresi-2027-sonuna-uzatildi-28-11-26/"], ["Hukukçular Evi", "https://hukukcularevi.com/hukuk-gundemi/konaklama-vergisi-yuzde-1-31-12-2027-uzatildi-12059-11263-6802-34-2026/"], ["CNBC-e", "https://www.cnbce.com/gayrimenkul/resmi-gazetede-yayimlandi-konaklama-vergisinde-yuzde-1lik-uygulama-2027-sonuna-kadar-uzatildi-h42822"]] },

{ id: "fintlix-e-para-iptal", d: "2026-11-28", kind: "m", cat: ["finans"], imp: "bilgi",
  kurum: "TCMB", tur: "Tebliğ", rg: "33444", yur: "Yayım günü",
  title: "TCMB, Fintlix Elektronik Para'nın faaliyet iznini iptal etti",
  spot: "Merkez Bankası'nın Fintlix Elektronik Para ve Ödeme Hizmetleri A.Ş.'nin faaliyet izninin iptaline ilişkin kararı 28 Kasım'da Resmî Gazete'de yayımlandı.",
  key: { kv: "1 kuruluş", ks: "Faaliyet izni iptal edildi" },
  body: [
    "Karar, Resmî Gazete'nin tebliğler bölümünde yer aldı. TCMB 11 Kasım'da da iki elektronik para kuruluşunun faaliyet iznini iptal etmişti."
  ],
  who: ["Kuruluşla çalışan üye işyerleri", "Ödeme hizmeti kullanıcıları"],
  todo: ["Bu kuruluş üzerinden ödeme alıyorsanız başka bir ödeme altyapısına geçişi planlayın"],
  dates: [["2026-11-28", "Yayım"]],
  src: [["Bloomberg HT, 28.11.2026 Resmî Gazete özeti", "https://www.bloomberght.com/resmi-gazete-de-bugun-28112026-3795990"]] },

/* ───────── 30 KASIM ───────── */
{ id: "diib-ekim-2026-listeleri", d: "2026-11-30", kind: "d", cat: ["distic", "gumruk"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ (listeler)", rg: "33446", yur: "Yayım günü",
  title: "Ekim ayına ait dahilde işleme izin belgesi listeleri yayımlandı",
  spot: "2026 Ekim ayında düzenlenen dahilde işleme izin belgeleri (D1), yurt içi satış ve teslim belgeleri (D3) ile firma talebiyle ve resen iptal edilen belgelerin listeleri Resmî Gazete'de yayımlandı.",
  key: { kv: "4 liste", ks: "D1, D3 ve iki iptal listesi" },
  body: [
    "Listeler 30 Kasım 2026 tarihli ve 33446 sayılı Resmî Gazete'nin tebliğler bölümünde yer aldı. Firmalar belge bilgilerini ve iptal kayıtlarını bu listelerden kontrol edebiliyor."
  ],
  who: ["Dahilde işleme rejimini kullanan ihracatçılar", "Gümrük müşavirleri"],
  todo: ["Belgenizin listede doğru unvan ve numarayla yer aldığını kontrol edin"],
  dates: [["2026-11-30", "Yayım"]],
  src: [["Politikam, 30.11.2026 Resmî Gazete", "https://www.politikam.com/30-kasim-2026-resmi-gazete-kararlari-yayimlandi-tam-liste"]] },

{ id: "gurcistan-transit-hizmet-bedeli", d: "2026-11-30", kind: "m", cat: ["distic", "lojistik"], imp: "yuk",
  kurum: "Gürcistan Hükümeti", tur: "Hükümet kararları 508 ve 530", rg: null, yur: "Kasım 2026",
  title: "Gürcistan, karayoluyla transit ve reeksportta otomobil, LPG ve kömüre hizmet bedeli getirdi",
  spot: "Gürcistan, karayoluyla transit geçen ya da reeksport edilen binek otomobillerden araç başına 450 lari, sıvılaştırılmış gazdan ton başına 90 lari, kömürden ton başına 40 lari hizmet bedeli alıyor. Bedel, eşya Gürcistan gümrük bölgesinden çıkmadan ödenmek zorunda.",
  key: { kv: "450 GEL", ks: "Transit ve reeksportta binek otomobil başına hizmet bedeli" },
  body: [
    "DAİB'in 30 Kasım tarihli sirkülerine göre bedeller, Gürcistan Hükümeti'nin 26 Ekim 2026 tarihli 508 sayılı kararnamesi ile 10 Kasım 2026 tarihli 530 sayılı kararına dayanıyor. 508 sayılı kararname sıvılaştırılmış gaz ve kömür için ton başına bedel getirdi; 530 sayılı karar, Gelirler İdaresi'nin hizmet ücretlerini belirleyen 2010 tarihli kararı değiştirerek kapsamı binek otomobiller ile sigara ve tütün ürünlerine genişletti.",
    "Bedel GTİP 2711'deki sıvılaştırılmış gazda ton başına 90 lari, 27. fasıldaki kömür ürünlerinde ton başına 40 lari, GTİP 8703'teki binek otomobillerde araç başına 450 lari. Sigara ve tütün ürünleri için kilogram başına bedel öngörülüyor; tutarı sirkülerde yer almıyor.",
    "Boru hattıyla taşınan eşya, yalnızca demiryolu ya da denizyoluyla taşınan eşya ve beyanda EUR.1 dolaşım belgesi ya da menşe beyanı sunulan eşya bedelin dışında. Gürcistan haber sitesi JNews'e göre otomobil bedeli 16 Kasım'da uygulanmaya başladı; geçici ithalattan sonra yapılan reeksport bu bedele tabi değil."
  ],
  tbl: { cap: "Hizmet bedelleri", h: ["Eşya", "GTİP", "Bedel"], r: [["Sıvılaştırılmış gaz", "2711", "90 GEL/ton"], ["Kömür ürünleri", "27. fasıl", "40 GEL/ton"], ["Binek otomobil", "8703", "450 GEL/araç"], ["Sigara ve tütün ürünleri", "Belirtilmedi", "Kilogram başına, tutar açıklanmadı"]] },
  who: ["Gürcistan üzerinden karayoluyla transit taşıma yapan nakliyeciler", "Otomobil, LPG ve kömür ticareti yapan firmalar"],
  todo: ["Gürcistan üzerinden karayoluyla taşınan otomobil, LPG ve kömür sevkiyatlarında bedelin eşya Gürcistan gümrük bölgesinden çıkmadan ödenmesini planlayın"],
  dates: [["2026-10-26", "508 sayılı kararname"], ["2026-11-10", "530 sayılı karar"], ["2026-11-30", "DAİB sirküleri"]],
  src: [["DAİB sirküleri 2026-626, 30.11.2026", "https://daib.org.tr/gurcistan-transit-gecislerinde-yeni-hizmet-bedeli-uygulamasi/"], ["DenizHaber, 1.12.2026", "https://www.denizhaber.com/gurcistandan-transit-gecislere-yeni-hizmet-bedeli/127976"], ["JNews, 16.11.2026", "https://jnews.ge/165470/"]] },

/* ───────── 1 ARALIK ───────── */
{ id: "ab-hibrit-otomobil-kotasi", d: "2026-12-01", kind: "m", cat: ["distic"], imp: "yuk",
  kurum: "Avrupa Komisyonu", tur: "Uygulama Tüzüğü 2026/2614", rg: null, yur: "1 Aralık 2026",
  title: "AB, Türkiye'den hibrit otomobil ithalatına 126.320 araçlık geçici kota uyguluyor",
  spot: "Avrupa Komisyonu'nun geçici korunma önlemiyle Türkiye menşeli belirli yeni hibrit binek otomobillerin AB'ye girişi 1 Aralık 2026 – 18 Haziran 2027 arasında üç dönemde toplam 126.320 araçla sınırlandı. Kota dolarsa kapsamdaki araçların AB'ye ithalatına izin verilmeyecek.",
  key: { kv: "126.320 araç", ks: "200 günlük dönemde Türkiye menşeli hibritlere ayrılan toplam kota" },
  body: [
    "Komisyon, yolcu taşımaya yönelik belirli yeni hibrit araçların ithalatına 30 Ekim'de korunma önlemi soruşturması açmıştı. 23 Kasım tarihli ve 2026/2614 sayılı Uygulama Tüzüğü, soruşturma sürerken uygulanacak geçici kotaları belirliyor; tüzük 24 Kasım'da AB Resmî Gazetesi'nde yayımlandı.",
    "Önlem Türkiye'ye özgü değil, AB dışındaki başlıca tedarikçileri kapsıyor. Çin ve Japonya'dan sonra en yüksek ülke kotası Türkiye'ye ayrıldı. Ticaret Bakanlığı İthalat Genel Müdürlüğü kararı 26 Kasım tarihli yazısıyla ihracatçı birliklerine duyurdu."
  ],
  tbl: { cap: "Türkiye menşeli hibritler için dönemsel kota", h: ["Dönem", "Kota (araç)"], r: [["1 Aralık 2026 – 28 Şubat 2027", "56.844"], ["1 Mart – 31 Mayıs 2027", "58.107"], ["1 – 18 Haziran 2027", "11.369"], ["Toplam", "126.320"]] },
  who: ["Otomotiv ihracatçıları", "Otomotiv yan sanayi", "Lojistik firmaları"],
  todo: ["AB'ye hibrit araç sevkiyat planınızı dönemsel kotalara göre yeniden yapın", "Kota doluluk durumunu AB'deki ithalatçınız ve ihracatçı birliğinizle düzenli takip edin"],
  warn: "Bir dönemin kotası dolduğunda kapsamdaki araçların AB'ye ithalatına izin verilmeyecek.",
  dates: [["2026-11-24", "AB Resmî Gazetesi'nde yayım"], ["2026-12-01", "Geçici önlemin başlangıcı"], ["2027-06-18", "Geçici önlemin sonu"]],
  src: [["Doğu Anadolu İhracatçılar Birliği duyurusu", "https://daib.org.tr/ab-hibrit-araclar-korunma-onlemi-sorusturmasi-2/"], ["Dünya", "https://www.dunya.com/ekonomi/abden-turkiyeye-hibrit-otomobil-kotasi-200-gunde-126-bin-320-araclik-ihracat-siniri-haberi-848748"], ["Endeks24", "https://www.endeks24.com/ab-turkiye-den-hibrit-otomobil-ithalatina-126-bin-320-arac-kotasi-getirdi"]] },

{ id: "gurcistan-tekstil-hizmet-bedeli", d: "2026-12-01", kind: "m", cat: ["distic"], imp: "yuk",
  kurum: "Gürcistan Gelir İdaresi", tur: "Hizmet tarifesi değişikliği", rg: null, yur: "25 Kasım 2026",
  title: "Gürcistan, giyim ve ayakkabı ithalatına kilogram başına 3 lari bedel getirdi",
  spot: "Gürcistan'da giyim, ayakkabı ve tekstil ürünlerinin ithalatında kilogram başına 3 lari gümrük işlem bedeli alınmaya başlandı. AB, EFTA ve Birleşik Krallık menşeli eşya menşe belgesiyle muaf tutulurken Türkiye menşeli eşya için muafiyet yok.",
  key: { kv: "3 GEL/kg", ks: "Giyim, ayakkabı ve tekstil ithalatında işlem bedeli" },
  body: [
    "Düzenleme 25 Kasım 2026'da yürürlüğe girdi. Daha önce ağırlıktan bağımsız olarak en fazla 500 lari olan sabit bedelin yerine artık ağırlık esas alınıyor; bir ton ürün için bedel 3.000 lariye ulaşıyor. Yeni yöntemle hesaplanan tutar eski bedelden düşük kalırsa eski yöntem uygulanıyor.",
    "İkinci el giyim kapsam dışında. EUR.1 sertifikası ya da menşe beyanıyla gelen AB, EFTA ve Birleşik Krallık menşeli eşya muaf tutuluyor; Türkiye menşeli eşya için ayrı bir muafiyet bulunmuyor."
  ],
  who: ["Gürcistan'a hazır giyim ve ayakkabı ihraç eden firmalar", "Taşımacılar"],
  todo: ["Yeni bedelin hangi tarafça üstleneceğini Gürcistan'daki alıcınızla netleştirin", "Fiyat tekliflerinizi kilogram başına 3 lari maliyeti ekleyerek yeniden hesaplayın"],
  dates: [["2026-11-25", "Yürürlük"]],
  src: [["JAMnews", "https://jam-news.net/georgia-raises-customs-duties-on-clothing-and-textiles-how-will-this-affect-consumers/"], ["Gruziya Online", "https://www.apsny.ge/economics/1796111610/"], ["JNews", "https://jnews.ge/165962/"]] },

{ id: "rusya-meyve-sebze-analiz-sikligi", d: "2026-12-01", kind: "d", cat: ["distic"], imp: "kolay",
  kurum: "DAİB", tur: "Sirküler", rg: null, yur: "27 Ekim 2026'dan itibaren",
  title: "Rusya'ya taze meyve sebze ihracatında kalıntı analizi sıklığı azaltıldı",
  spot: "Türkiye-Rusya tarım görüşmelerinin ardından Rusya'ya ihraç edilen taze meyve ve sebzede pestisit kalıntı analizlerinin sıklığı ürün ve risk durumuna göre düşürüldü.",
  key: { kv: "Sıklık tablosu", ks: "Analizler ürün ve riske göre belirlenen sıklıkla yapılıyor" },
  body: [
    "DAİB'in 1 Aralık sirkülerine göre karar, 4 Ağustos 2026 tarihli 4. Türkiye-Rusya Tarım Karma Komitesi tutanağı ile 27 Ağustos 2026'da Rosselkhoznadzor ile yapılan görüşmeye dayanıyor. 27 Ekim 2026'dan itibaren analizler sirküler ekindeki sıklık tablosuna göre yapılıyor.",
    "Rusya'da azami kalıntı limiti belirlenmemiş maddelerde Codex değerleri esas alınıyor. Rusya'dan bir ürün için bildirim alan üretici ya da ihracatçının o ürünü, bildirim tarihinden itibaren bir yıl boyunca %100 kalıntı analizine tabi tutuluyor."
  ],
  who: ["Yaş meyve sebze ihracatçıları", "Laboratuvarlar"],
  todo: ["Ürününüze uygulanacak analiz sıklığını DAİB sirkülerinin ekindeki tablodan kontrol edin"],
  dates: [["2026-10-27", "Yeni sıklık tablosunun başlangıcı"], ["2026-12-01", "DAİB sirküleri"]],
  src: [["DAİB sirküleri 2026-635, 1.12.2026", "https://daib.org.tr/rf-taze-meyve-ve-sebze-ihracati-yeni-uygulama/"]] },

{ id: "bulgaristan-yeni-sinir-kapisi", d: "2026-12-01", kind: "d", cat: ["lojistik", "gumruk"], imp: "bilgi",
  kurum: "İçişleri Bakanlığı", tur: "Mutabakat zaptı", rg: null, yur: "Belirlenmedi",
  title: "Kapıkule'nin kuzeyine yalnızca yük taşımacılığına hizmet verecek yeni sınır kapısı açılacak",
  spot: "Türkiye ile Bulgaristan, Kapıkule-Kapitan Andreevo'nun kuzeyinde yalnızca yük taşımacılığına hizmet verecek yeni bir sınır kapısı açılması için mutabakat zaptı imzaladı. Kapının ne zaman hizmete gireceği henüz belli değil.",
  key: { kv: "Yalnızca yük", ks: "Kapıkule-Kapitan Andreevo-Kuzey kapısının hizmet vereceği trafik" },
  body: [
    "Mutabakat zaptı 1 Aralık'ta İstanbul'daki Türkiye-Bulgaristan-Yunanistan Üçlü Mekanizma toplantısında İçişleri Bakanı Mustafa Çiftçi ile Bulgaristan İçişleri Bakanı Ivan Demerdzhiev tarafından imzalandı. Kapının Türkiye tarafı Edirne'de, Bulgaristan tarafı Svilengrad Belediyesi sınırlarında yer alacak.",
    "Yol bağlantıları, güzergâh, çalışma saatleri, şerit sayısı, teknik özellikler ve yatırım takvimini iki ülkenin kurumlarından oluşan ortak komisyon belirleyecek. Komisyonun ilk toplantısı mutabakat zaptı yürürlüğe girdikten sonra en geç iki ay içinde yapılacak. Her ülke altyapıyı kendi topraklarında ve kendi imkânlarıyla inşa edecek.",
    "Bakan Çiftçi, Kapıkule ve Hamzabeyli kapılarında her gün binlerce tırın işlem gördüğünü, mutabakatın mevcut kapılardaki yoğunluğu azaltmaya katkı sağlayacağını söyledi."
  ],
  who: ["Uluslararası karayolu taşımacıları", "Avrupa'ya ihracat yapan firmalar", "Gümrük müşavirleri"],
  todo: [],
  dates: [["2026-12-01", "Mutabakat zaptının imzalanması"]],
  src: [["Euronews, 1.12.2026", "https://tr.euronews.com/2026/12/01/turkiye-ve-bulgaristan-kapikule-yakinlarinda-yeni-sinir-kapisi-acilmasi-icin-anlasti"], ["CNBC-e, 1.12.2026", "https://www.cnbce.com/haberler/kapikuleye-alternatif-geliyor-yeni-sinir-kapisi-icin-imzalar-atildi-h43042"], ["UND duyurusu, 1.12.2026", "https://www.und.org.tr/medya-detay/duyurular/turkiye-bulgaristan-arasinda-yeni-sinir-kapisi-icin-mutabakat-zapti-imzalandi"]] },

/* ───────── 2 ARALIK ───────── */
{ id: "gurbulak-tir-on-beyan", d: "2026-12-02", kind: "m", cat: ["gumruk", "lojistik"], imp: "yuk",
  kurum: "Gümrükler Genel Müdürlüğü", tur: "Bilgilendirme (UND duyurusu)", rg: null, yur: "1 Ocak 2027",
  title: "Gürbulak'a 1 Ocak'tan itibaren ön beyansız gelen araçlar sahaya alınmayacak",
  spot: "İran yönünden Gürbulak'a gelen ticari taşıtlarda transit beyannamesi ve TIR ön beyan verileri araç kapıya ulaşmadan gönderilecek. 1 Ocak 2027'den itibaren bu şartı yerine getirmeyen araçlar Gürbulak gümrük sahasına hiçbir şekilde alınmayacak.",
  key: { kv: "1 Ocak 2027", ks: "Uygulamanın başlangıç tarihi" },
  body: [
    "Gümrükler Genel Müdürlüğünün bilgilendirmesini UND 2 Aralık'ta üyelerine duyurdu. Buna göre CMR belgesiyle gelip Gürbulak'ta NCTS kapsamında transit işlemi başlatılacak taşımalarda transit beyannamesi araç sınır kapısına ulaşmadan sisteme gönderilerek Yerel Referans Numarası (LRN) oluşturulacak. TIR karnesiyle yapılan taşımalarda yük ve taşıma bilgileri TIRCUS veya TIR-EPD üzerinden araç sahaya gelmeden iletilecek.",
    "Uygulamanın amacı, Türkiye-İran karayolu taşımalarının ana geçiş noktası olan Gürbulak'taki yoğunluğu azaltmak ve risk analizi ile X-ray ya da fiziki muayene sevk kararlarını eşya kapıya ulaşmadan alınan verilerle vermek. Yazıda dayanak olarak Gümrük Kanunu'nun 35/A maddesindeki özet beyan yükümlülüğü ile Gümrük Yönetmeliği'nin 64. ve 67. maddeleri gösteriliyor.",
    "UND'ye göre kapıda ithalat yönündeki günlük araç girişi, Türk ve İran gümrük idareleri ile iki ülkenin taşımacılık dernekleri arasındaki iş birliğiyle 180'den 400'e yükseldi."
  ],
  who: ["Uluslararası taşımacılar", "İran'dan ithalat yapan firmalar", "Gümrük müşavirleri"],
  todo: ["NCTS transitinde beyannameyi araç kapıya varmadan gönderip LRN'yi oluşturun", "TIR karnesi taşımalarında yük ve taşıma bilgilerini TIRCUS veya TIR-EPD ile önceden iletin", "Sürücülerinizi 1 Ocak 2027'den itibaren ön beyansız sahaya alınmayacakları konusunda bilgilendirin"],
  warn: "1 Ocak 2027'den itibaren LRN oluşturulmadığı ya da TIR ön beyan verisi iletilmediği anlaşılan araçlar Gürbulak gümrük sahasına alınmayacak.",
  dates: [["2026-12-02", "UND duyurusu"], ["2027-01-01", "Uygulamanın başlangıcı"]],
  src: [["UND duyurusu, 2.12.2026", "https://www.und.org.tr/medya-detay/duyurular/on-beyan-uygulamasi-araclar-gurbulak-gumruk-sahasina-gelmeden-once-lrn-nin-olusturulmasi-ve-tir-on-beyan-verilerinin-iletilmesi-hakkinda"], ["Ekonomi Politikası, 1.12.2026", "https://ekonomipolitikasi.com.tr/gurbulakta-gunluk-arac-girisi-180den-400e-yukseldi/"], ["TIR Ön Beyan Programı kılavuzu", "https://uygulama.gtb.gov.tr/TIRCUS/Content/Manuals/UserManual_TR.pdf"]] },

{ id: "doviz-donusum-destegi-100-milyon", d: "2026-12-02", kind: "m", cat: ["finans", "distic"], imp: "kolay",
  kurum: "TCMB", tur: "Uygulama talimatı değişikliği", rg: null, yur: "30 Kasım 2026",
  title: "Döviz dönüşüm desteğinde son çeyrek üst sınırı 25 milyon TL'den 100 milyon TL'ye çıktı",
  spot: "Merkez Bankası, ihracatçıların yurt dışı kaynaklı dövizlerini Türk lirasına çevirmesine verilen desteğin uygulama talimatını 30 Kasım'da değiştirdi. 1 Ekim–31 Aralık 2026 döneminde firma başına azami destek 25 milyon TL'den 100 milyon TL'ye yükseldi.",
  key: { old: "25 milyon TL", neu: "100 milyon TL", ks: "1 Ekim–31 Aralık 2026 döneminde firma başına azami destek" },
  body: [
    "Değişiklik, Firmaların Yurt Dışı Kaynaklı Dövizlerinin Türk Lirasına Dönüşümünün Desteklenmesi Hakkında Tebliğ'e ilişkin uygulama talimatında yapıldı; Doğu Anadolu İhracatçılar Birliği 2 Aralık'ta üyelerine duyurdu. Talimata göre bir firmanın limit kullanım döneminde yararlanabileceği destek en çok 100 milyon TL. Son çeyreğe uygulanan kıst dönem sınırlaması kaldırıldığından bu tutar 1 Ekim–31 Aralık 2026 dönemi için de geçerli oldu.",
    "Katma değer esaslı firma satış limitinde firma kârlılığı ve iş gücü maliyeti kalemleri 30 Kasım'dan itibaren 1,5 katsayısıyla çarpılacak. Hesaplanan satış limitine 1 Ekim–31 Aralık 2026 dönemi için 0,25 katsayısı uygulanmaya devam ediyor.",
    "Tedarikçi ya da imalatçı hesabına gelen peşin ihracat bedellerinde, belgelerin süresi içinde aracı bankaya sunulması şartıyla destekten yararlanılabilecek. Aracı ihracatçı dış ticaret sermaye şirketi ya da sektörel dış ticaret şirketiyse ya da tedarikçi ürünü üretebildiğini kapasite raporuyla belgelerse ihraç kayıtlı fatura şartı aranmayacak; destek aracı bankaca doğrudan tedarikçi ya da imalatçının hesabına aktarılacak.",
    "Birliğin hatırlattığı önceki değişikliklere göre döviz pozisyonu bildirim formu belge tarihinden itibaren üç ay geçerli ve destekten yararlanmak için firmanın döviz pozisyonu oranı %10'u aşmamalı. Form ve belgeler e-imzalı ya da mevzuata uygun dijital onaylı olarak kabul edilebiliyor."
  ],
  tbl: { cap: "Değişen başlıca hükümler", h: ["Hüküm", "Yeni durum"], r: [
    ["Firma başına azami destek, 1 Ekim–31 Aralık 2026", "25 milyon TL'den 100 milyon TL'ye çıktı"],
    ["Satış limitinde kârlılık ve iş gücü maliyeti", "30 Kasım'dan itibaren 1,5 katsayısıyla çarpılıyor"],
    ["Hesaplanan satış limiti, 1 Ekim–31 Aralık 2026", "0,25 katsayısı sürüyor"],
    ["DTSŞ ya da SDŞ aracılığıyla ihracatta tedarikçi faturası", "İhraç kayıtlı olma şartı aranmıyor"]] },
  who: ["İhracatçılar", "Dış ticaret sermaye şirketleri ve sektörel dış ticaret şirketleri", "İhracatçıya mal veren tedarikçi ve imalatçılar", "Bankaların dış ticaret birimleri"],
  todo: ["Son çeyrekte yararlanabileceğiniz destek tutarını 100 milyon TL'lik üst sınıra göre yeniden hesaplayın", "Tedarikçi ya da imalatçı olarak destek alacaksanız belgeleri öngörülen süre içinde aracı bankaya sunun", "Döviz pozisyonu bildirim formunun üç aylık geçerlilik süresini ve %10'luk döviz pozisyonu oranı şartını kontrol edin"],
  dates: [["2026-11-30", "Uygulama talimatı değişikliği"], ["2026-12-02", "İhracatçı birliğinin duyurusu"], ["2026-12-31", "1 Ekim–31 Aralık 2026 döneminin sonu"]],
  src: [["DAİB duyurusu, 2.12.2026", "https://daib.org.tr/doviz-donusum-destegi-uygulama-talimatinda-yapilan-degisiklik/"], ["TCMB uygulama talimatı, 30.11.2026 (DAİB eki)", "https://daib.org.tr/wp-content/uploads/2026/12/TCMB-30.11.2026-TARIHLI-TEBLIGE-ILISKIN-UYGULAMA-TALIMATI.pdf"], ["Rayhaber, 5.12.2026", "https://rayhaber.com/2026/12/merkez-bankasindan-ihracatcilara-100-milyon-tllik-doviz-donusum-destegi/"]] },

/* ───────── 3 ARALIK ───────── */
{ id: "tahsilat-b21-72-taksit", d: "2026-12-03", kind: "m", cat: ["vergi", "muhasebe"], imp: "kolay",
  kurum: "Gelir İdaresi Başkanlığı", tur: "Tahsilat Genel Tebliği B-21", rg: "33449", yur: "Yayım günü",
  title: "Vergi borçlarına %18 faizle 72 aya kadar taksit: başvuru 5 Şubat 2027'ye kadar",
  spot: "Vadesi 30 Kasım 2026'ya kadar gelmiş ve ödenmemiş vergi dairesi alacakları, yıllık %18 tecil faiziyle 36 ila 72 eşit taksitte ödenebilecek. Başvurular 5 Şubat 2027'ye kadar yapılabilecek; ilk taksit Şubat 2027'de ödenecek.",
  key: { kv: "72 taksit", ks: "Azami taksit sayısı; tecil faizi yıllık %18" },
  body: [
    "Tahsilat Genel Tebliği (Seri: B Sıra No: 21), 6183 sayılı Kanun'un 48. maddesindeki tecil ve taksitlendirme yetkisine dayanıyor. Kapsamda Hazine ve Maliye Bakanlığı'na bağlı vergi dairelerince takip edilen, vadesi 30 Kasım 2026'ya kadar gelmiş ve yayım tarihine kadar ödenmemiş alacaklar var.",
    "Özel tüketim vergisi, banka ve sigorta muameleleri vergisi, 2026 yılı gelir veya kurumlar vergisine mahsup edilecek geçici vergi ile bunlara bağlı ceza, faiz ve gecikme zamları kapsam dışında.",
    "10 milyon TL'ye kadar borçlar için teminat aranmıyor; aşan kısmın yarısı kadar teminat isteniyor. Yayım tarihinde tecilli olan ve şartlara uygun ödenen borçların kalan taksitlerine, Seri: B Sıra No: 20 kapsamındakiler dâhil, başvuru aranmadan %18 faiz uygulanacak.",
    "Başvurular gib.gov.tr, Dijital Vergi Dairesi veya e-Devlet üzerinden ya da vergi dairesine dilekçeyle yapılabiliyor. Birden fazla vergi dairesine borcu olanlar her biri için ayrı başvuru yapacak ve tüm borçları için tecil isteyecek."
  ],
  tbl: { cap: "Taksit sayıları", h: ["Borçlu veya alacak türü", "Taksit"], r: [
    ["Defter tutan faal mükellef, likidite oranı 0,50 ve üzeri", "48"],
    ["Likidite oranı 0,30 ile 0,50 arasında", "60"],
    ["Likidite oranı 0,30 ve altı", "72"],
    ["Bu kapsama girmeyen diğer borçlular", "60"],
    ["KDV aslı ile buna ilişkin ceza, faiz, gecikme zammı ve beyanname damga vergisi", "36"],
    ["Belediyeler, il özel idareleri, YİKOB'lar ve bağlı şirketler", "72"]] },
  who: ["Vergi borcu bulunan mükellefler", "Mali müşavirler", "Belediye şirketleri"],
  todo: ["Başvuruyu 5 Şubat 2027'ye kadar tebliğ ekindeki EK:1 veya EK:2 dilekçesiyle yapın", "Likidite oranınızı hesaplayarak yararlanabileceğiniz taksit sayısını belirleyin", "İlk taksiti Şubat 2027'de ödemeyi nakit planınıza ekleyin"],
  warn: "Bir takvim yılında en fazla iki taksit, izleyen taksit süresinde ödenirse tecil bozulmuyor. Bunun dışında süresinde ödenmeyen veya eksik ödenen taksit tecili ihlal ediyor.",
  dates: [["2026-12-03", "Yayım ve yürürlük"], ["2027-02-05", "Başvuru son günü"]],
  src: [["MuhasebeTR, tebliğ metni", "https://www.muhasebetr.com/guncelmevzuat/mevzuat_oku.php?mevzuat_id=7270"], ["Endeks24", "https://www.endeks24.com/vadesi-gecmis-vergi-borcu-72-aya-kadar-yuzde-18-faizle-odenebilecek"], ["Hukukçular Evi rehberi", "https://hukukcularevi.com/vergi-borcu-yuzde-18-faizle-taksit-tahsilat-teblig-b-21-likidite-orani-48-60-72-taksit-kdv-36-mevcut-tecil-6183-48-2026/"]] },

{ id: "atik-tasima-yas-siniri", d: "2026-12-03", kind: "m", cat: ["lojistik"], imp: "kolay",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Tebliğ", rg: "33449", yur: "Yayım günü",
  title: "Atık taşıma araçlarında 10 yaş sınırı kaldırıldı",
  spot: "Atık taşıma lisansı başvurusunda araçların ilk tescil tarihinden itibaren 10 yaşından büyük olmaması şartı yürürlükten kaldırıldı.",
  key: { old: "10 yaş", neu: "Sınır yok", ks: "Lisans başvurusunda araç yaşı şartı" },
  body: [
    "Değişiklik, 20 Mart 2015 tarihli Atıkların Karayolunda Taşınmasına İlişkin Tebliğ'deki araç yaşı şartını düzenleyen hükmü kaldırdı ve yayımı günü yürürlüğe girdi.",
    "Kocaeli Ticaret Odası, bakım ve kontrolleri düzenli yapılan, teknik yeterliliği bulunan araçların yalnızca yaş nedeniyle faaliyet dışında kalmasının sektöre ekonomik ve operasyonel zorluk yarattığını belirterek Nisan'da bu değişikliği talep etmişti."
  ],
  who: ["Atık taşıma firmaları", "Atık işleme tesisleri", "Filo yöneticileri"],
  todo: ["Yaş nedeniyle lisans dışında kalan araçlarınız için yeniden başvuru planlayın"],
  dates: [["2026-12-03", "Yayım ve yürürlük"]],
  src: [["Müşavirler Kulübü, tebliğ metni", "https://musavirlerkulubu.com.tr/mevzuat/atiklarin-karayolunda-tasinmasina-iliskin-tebligde-degisiklik-yapilmasina-dair-teblig-QgIV4"], ["Kocaeli Gazetesi", "https://www.kocaeligazetesi.com.tr/haber/29270549/kocaeli-ticaret-odasi-talep-etmisti-atik-tasima-araclarinda-10-yas-siniri-kaldirildi"], ["Marmaris Manşet", "https://marmarismanset.com/haber/29267649/atik-tasima-araclarinda-10-yas-siniri-kaldirildi"]] },

{ id: "kasim-2026-enflasyon", d: "2026-12-03", kind: "g", cat: ["finans", "muhasebe"], imp: "bilgi",
  kurum: "TÜİK", tur: "Veri", rg: null, yur: "3 Aralık 2026",
  title: "Kasım'da yıllık enflasyon %30,08 oldu, aralık kira artış oranı %31,13",
  spot: "TÜFE kasımda aylık %1,11, yıllık %30,08 arttı. On iki aylık ortalamalara göre artış %31,13 oldu; Yİ-ÜFE yıllık %28,00 yükseldi.",
  key: { kv: "%30,08", ks: "Kasım'da yıllık TÜFE" },
  body: [
    "TÜİK verilerine göre TÜFE bir önceki yılın Aralık ayına göre %28,94 arttı. Ekim'de %29,77 olan yıllık enflasyon yeniden %30'un üzerine çıktı.",
    "Yurt içi üretici fiyatları kasımda aylık %1,31, yıllık %28,00 arttı. On iki aylık ortalama TÜFE değişimi olan %31,13, Aralık'ta yenilenen konut kira sözleşmelerinde artış için esas alınıyor."
  ],
  tbl: { h: ["Gösterge", "Aylık", "Yıllık"], r: [["TÜFE", "%1,11", "%30,08"], ["Yİ-ÜFE", "%1,31", "%28,00"]] },
  who: ["Kira sözleşmesi tarafları", "Bordro ve İK birimleri", "Finans birimleri"],
  todo: ["Aralık'ta yenilenen konut kiralarında artışı %31,13 sınırıyla hesaplayın"],
  dates: [["2026-12-03", "Veri açıklaması"]],
  src: [["Forbes Türkiye", "https://www.forbes.com.tr/ekonomi/kasim-ayi-enflasyonu-yuzde-1-11-yillik-enflasyon-yuzde-30-08-oldu"], ["Cumhuriyet", "https://www.cumhuriyet.com.tr/ekonomi/kasim-ayi-enflasyon-orani-aciklandi-mi-2026-kasim-ayi-enflasyon-orani-yuzde-kac-oldu-2561580"], ["Haber3", "https://www.haber3.com/ekonomi/tuik-kasim-2026-enflasyon-rakamlarini-acikladi-yillik-tufe-yuzde-3008-yi-ufe-yuzde-2800-oldu-haberi-6270310"]] },

{ id: "kasim-2026-ihracat", d: "2026-12-03", kind: "g", cat: ["distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Veri", rg: null, yur: "3 Aralık 2026",
  title: "Kasım ihracatı %9,1 artışla 24,6 milyar dolar oldu",
  spot: "Kasım'da ihracat 24 milyar 562 milyon dolar, ithalat %14,7 artışla 34 milyar 988 milyon dolar oldu. Ocak-kasım ihracatı %5,9 artışla 261,4 milyar dolara ulaştı.",
  key: { kv: "24,6 mlr $", ks: "Kasım ihracatı, yıllık %9,1 artış" },
  body: [
    "Veriler Ticaret Bakanı Ömer Bolat ve TİM Başkanı Mustafa Gültepe'nin katılımıyla İzmir'de açıklandı. Dış ticaret hacmi kasımda %12,3 artışla 59 milyar 550 milyon dolar oldu.",
    "Bolat'a göre son 12 aylık hizmet ihracatı 127,3 milyar dolara yükseldi; yıllıklandırılmış mal ve hizmet ihracatı toplamı 415 milyar dolarla 410 milyar dolarlık hedefi aştı."
  ],
  tbl: { h: ["Kasım 2026", "Tutar", "Değişim"], r: [["İhracat", "24,56 milyar $", "%9,1"], ["İthalat", "34,99 milyar $", "%14,7"], ["Dış ticaret hacmi", "59,55 milyar $", "%12,3"], ["Ocak-kasım ihracatı", "261,40 milyar $", "%5,9"]] },
  who: ["İhracatçılar", "Dış ticaret birimleri"],
  todo: [],
  dates: [["2026-12-03", "Veri açıklaması"]],
  src: [["Ekonomi Gazetesi", "https://www.ekonomigazetesi.com/ekonomi/bolat-ihracat-rakamlarini-acikladi-cumhuriyet-tarihinin-en-yuksek-seviyesi-93690"], ["Manisa Manşet", "https://www.manisamansetgazetesi.com/ekonomi/turkiyeden-kasim-ayinda-ihracat-rekoru/624505"], ["Haberler.com", "https://www.haberler.com/politika/ticaret-bakani-bolat-kasim-ihracat-rekorunun-24-6-20487708-haberi/"]] },

{ id: "gss-prim-borcu-silinmesi", d: "2026-12-03", kind: "g", cat: ["muhasebe"], imp: "kolay",
  kurum: "TBMM", tur: "Kanun teklifi, Genel Kurulda kabul edildi", rg: null, yur: "Resmî Gazete'de yayımlanınca",
  title: "2017 öncesi GSS prim borçlarının silinmesini öngören teklif Meclis'ten geçti",
  spot: "TBMM Genel Kurulu, 1 Ocak 2017'den önceki dönemlere ait ödenmemiş genel sağlık sigortası primlerinin gecikme cezası ve gecikme zammıyla birlikte silinmesini öngören teklifi kabul etti. Düzenleme Resmî Gazete'de yayımlanınca uygulanmaya başlayacak.",
  key: { kv: "2,2 milyon", ks: "Borcu silinecek kişi sayısı; toplam tutar 5,63 milyar TL" },
  body: [
    "Düzenleme, Yenilenebilir Enerji Kaynaklarının Elektrik Enerjisi Üretimi Amaçlı Kullanımına İlişkin Kanun ile Bazı Kanunlarda Değişiklik Yapılmasına Dair Kanun Teklifi içinde yer alıyor ve 3 Aralık'ta TBMM Genel Kurulunda kabul edildi.",
    "Kapsamda, herhangi bir sosyal güvencesi bulunmadığı için adına GSS primi tahakkuk ettirilen ve 31 Aralık 2016 ve öncesine ait borcunu ödemeyen kişiler var. Borç aslıyla birlikte gecikme cezası ve gecikme zammı da silinecek. AK Parti Grup Başkanı Abdullah Güler'in açıkladığı verilere göre düzenlemeden 2 milyon 199 bin 869 kişi yararlanacak; silinecek tutar 5 milyar 627 milyon 666 bin TL.",
    "1 Ocak 2017 ve sonrasına ait GSS borçları ile Bağ-Kur prim borçları kapsam dışında. Daha önce ödenen tutarlar iade edilmeyecek ve sonraki yılların borçlarından düşülmeyecek. Teklifte ayrıca başvuru yapılmasını gerektiren bir hüküm yok."
  ],
  who: ["2017 öncesi GSS prim borcu bulunanlar", "Mali müşavirler"],
  todo: ["GSS borcunuzu e-Devlet'teki Genel Sağlık Sigortası Tescil ve Prim Borcu Sorgulama hizmetinden kontrol edin"],
  warn: "Düzenleme 10 Aralık 2026 tarihli Resmî Gazete'de 7599 sayılı Kanun olarak yayımlanıp yürürlüğe girdi.",
  dates: [["2026-12-03", "TBMM Genel Kurulunda kabul"], ["2026-12-10", "Resmî Gazete'de yayım ve yürürlük"]],
  src: [["Habertürk, 3.12.2026", "https://www.haberturk.com/gundem/enerji-duzenlemelerini-ve-gss-prim-borclarinin-silinmesini-iceren-teklif-kabul-edildi-3932193"], ["CNBC-e, 3.12.2026", "https://www.cnbce.com/haberler/milyonlari-ilgilendiren-karar-gss-prim-borclari-siliniyor-teklif-tbmmden-gecti-h43256"], ["Milli Gazete, kapsam", "https://www.milligazete.com.tr/2017-sonrasi-gss-borclari-silinecek-mi-meclisten-gecen-prim-affinin-kapsami"], ["Avrupa Gazete", "https://www.avrupagazete.co.uk/tbmmde-gss-prim-borclarinin-silinmesini-ongoren-duzenleme-kabul-edildi-22-milyon-kisi-yararlanacak"], ["Endeks24, yayım ve yürürlük, 10.12.2026", "https://www.endeks24.com/2017-oncesi-gss-prim-borclarinin-tahsilinden-vazgecen-kanun-yururluge-girdi"]] },

{ id: "ab-skdm-beyan-taslak-istisare", d: "2026-12-03", kind: "d", cat: ["distic", "denetim"], imp: "bilgi",
  kurum: "Avrupa Komisyonu", tur: "Taslak uygulama tüzüğü, kamu istişaresi", rg: null, yur: "Taslak; henüz kabul edilmedi",
  title: "AB, SKDM beyanının biçimini ve sertifika teslimini düzenleyen taslağı görüşe açtı",
  spot: "Avrupa Komisyonu, SKDM beyanının standart formatını, SKDM Kayıt Sistemi üzerinden sunulmasını ve sertifika teslimini düzenleyen taslak uygulama tüzüğünü istişareye açtı. Görüşler 17 Aralık 2026'ya kadar verilebilecek.",
  key: { kv: "17 Aralık", ks: "Taslak uygulama tüzüğüne görüş bildirme için son gün" },
  body: [
    "Çimento, Cam, Seramik ve Toprak Ürünleri İhracatçıları Birliği'nin 3 Aralık tarihli yazısına göre taslak; SKDM beyanının ayrıntılı bilgileri de içeren standart formatını, beyanın SKDM Kayıt Sistemi üzerinden sunulma usulünü, teslim edilecek toplam SKDM sertifikası miktarının hesaplanmasında kullanılacak bilgileri ve sertifikaların teslimini düzenliyor.",
    "Customs Manager'ın aktardığına göre Komisyon taslağı 19 Kasım 2026'da yayımladı; taslak henüz kabul edilmediği için içerdiği usuller kesinleşmiş değil. 2026 ithalatını kapsayan ilk yıllık SKDM beyanı için son tarih 30 Eylül 2027.",
    "Görüşler Avrupa Komisyonu'nun internet sitesindeki istişare sayfasından iletilebiliyor. Beyanı AB'deki yetkili SKDM beyan sahipleri verecek; gömülü emisyon verisini sağlayan AB dışındaki üreticiler de süreçten etkileniyor."
  ],
  who: ["SKDM kapsamındaki ürünleri AB'ye ihraç eden üreticiler", "AB'deki yetkili SKDM beyan sahipleri"],
  todo: ["Taslakla ilgili görüşünüz varsa Avrupa Komisyonu'nun istişare sayfasından 17 Aralık 2026'ya kadar iletin"],
  dates: [["2026-11-19", "Taslağın yayımı"], ["2026-12-17", "Görüş bildirme için son gün"], ["2027-09-30", "2026 ithalatı için ilk yıllık SKDM beyanı"]],
  src: [["OAİB, Çimento, Cam, Seramik ve Toprak Ürünleri İhracatçıları Birliği yazısı, 3.12.2026", "https://oaib.org.tr/Uploads/Sirkuler/2026333-11845.pdf"], ["Customs Manager, taslak SKDM beyan kuralları", "https://www.customsmanager.info/post/eu-cbam-declaration-rules-new-proposal"]] },

/* ───────── 4 ARALIK ───────── */
{ id: "sonradan-kontrol-veri-analitigi", d: "2026-12-04", kind: "m", cat: ["gumruk", "denetim"], imp: "usul",
  kurum: "Ticaret Bakanlığı", tur: "Yönetmelik", rg: "33450", yur: "Yayım günü",
  title: "Gümrükte sonradan kontrol için riskli işlemler ileri veri analitiğiyle seçilecek",
  spot: "Ticaret Bakanlığı, sonradan kontrol edilecek riskli kişi ve işlemlerin yapay zekâ ve makine öğrenmesini de kapsayan ileri veri analitiğiyle belirlenmesini düzenledi. Bu yolla seçilen işlemlerde denetim süresi gümrük idaresince tespit sayılacak.",
  key: { kv: "10 gün", ks: "Müfettişin yazıyla bildirdiği tespitlere görüş bildirme süresi; yazılı talepte 10 güne kadar ek süre" },
  body: [
    "Sonradan Kontrol ve Riskli İşlemlerin Kontrolü Yönetmeliği'nde yapılan değişiklik 4 Aralık'ta yayımlandı ve aynı gün yürürlüğe girdi. İleri veri analitiği, veri madenciliği, yapay zekâ, makine öğrenmesi, büyük veri analizi ve karar destek sistemleri gibi bilgisayar tabanlı teknikler olarak tanımlandı. Ticaret Araştırmaları ve Risk Değerlendirme Genel Müdürlüğü, yıllık kontrol planını Rehberlik ve Teftiş Başkanlığının görüşünü alarak belirleyecek ve riskli kişi ya da işlemleri bu tekniklerle saptayacak.",
    "Eşyanın tesliminden sonra gümrük beyannamesi ve ilgili belgelerin Genel Müdürlük ya da bölge kontrol şubelerince incelenmesi ikincil kontrol olarak tanımlandı; Bakanlığa bu konuda düzenleme yapma yetkisi verildi. Kontrol programları, Bakan Yardımcısı başkanlığında yılda en az bir kez toplanacak sonradan kontrol komisyonunun olumlu görüşü ve Bakan onayıyla yürürlüğe girecek.",
    "İleri veri analitiğiyle seçilen kişi veya işlemlerde, denetimin ilgiliye yazıyla bildirildiği tarihten nihai bilgilendirme yazısının tebliğine kadar geçen süre, Gümrük Kanunu'nun 234. ve 235. maddeleri bakımından gümrük idaresince tespit sayılacak. Memurlar.net'in değerlendirmesine göre bu firmalar kontrol süresince kendiliğinden bildirime bağlı ceza indiriminden yararlanamayacak.",
    "Müfettiş, vergilendirme için önemli tespitleri ve muhtemel vergi tutarı değişikliklerini görüş alınmak üzere yazıyla bildirecek; kişiler görüşlerini 10 gün içinde iletecek, yazılı talep hâlinde 10 güne kadar ek süre verilebilecek. Önemli bir tespit yoksa görüş isteme yazısı gönderilmeyebilecek. Birimler rapora ilişkin görüşlerini en geç bir ayda Genel Müdürlüğe bildirecek, bölge müdürlükleri rapordaki işlemleri en geç üç ayda tamamlayacak. Zamanaşımına dört aydan az kalan tespitler için cevaplı rapor düzenlenebilecek."
  ],
  who: ["İthalatçılar ve ihracatçılar", "Gümrük müşavirleri"],
  todo: ["Müfettişin tespitlere ilişkin görüş isteme yazısını aldığınızda görüşlerinizi 10 gün içinde iletin; daha fazla süre gerekiyorsa yazılı olarak isteyin"],
  warn: "İleri veri analitiğiyle seçilen işlemlerde, denetim bildiriminden nihai bilgilendirme yazısına kadar kendiliğinden bildirime bağlı ceza indirimi kullanılamayacak.",
  dates: [["2026-12-04", "Yayım ve yürürlük"]],
  src: [["Müşavirler Kulübü, yönetmelik metni", "https://musavirlerkulubu.com.tr/mevzuat/sonradan-kontrol-ve-riskli-islemlerin-kontrolu-yonetmeliginde-degisiklik-yapilmasina-dair-yonetmelik-CiigE"], ["Hukuki Haber, yönetmelik metni", "https://www.hukukihaber.net/sonradan-kontrol-ve-riskli-islemlerin-kontrolu-yonetmeliginde-degisiklik"], ["Memurlar.net, 4.12.2026", "https://www.memurlar.net/haber/1186076/gumrukte-yapay-zeka-donemi-pismanlik-indirimi-daraldi.html"], ["Gerçek Haberci, 4.12.2026", "https://www.gercekhaberci.com/gundem/gumruklerde-yapay-zek-donemi-riskli-islemler-tek-tek-tespit-edilecek/272019"]] },

{ id: "hayvan-nakli-gps-2028", d: "2026-12-04", kind: "m", cat: ["lojistik"], imp: "kolay",
  kurum: "Tarım ve Orman Bakanlığı", tur: "Yönetmelik", rg: "33450", yur: "Yayım günü",
  title: "Hayvan nakil araçlarında GPS şartı ve uzun yolculuk kuralları 2028 sonuna ertelendi",
  spot: "Hayvanların Nakilleri Sırasında Refahı ve Korunması Yönetmeliği'ndeki 31 Aralık 2026 tarihli iki geçiş süresi 31 Aralık 2028'e uzatıldı. Nakil araçlarının GPS ile donatılması ve uzun yolculuklara ilişkin kurallar bu tarihe ertelendi.",
  key: { old: "31.12.2026", neu: "31.12.2028", ks: "Ertelenen hükümlerin tarihi" },
  body: [
    "Değişiklikle 24 Aralık 2011 tarihli yönetmeliğin geçici 1. maddesindeki ve 62. maddesindeki '31/12/2026' ibaresi '31/12/2028' olarak değiştirildi. Yönetmelik yayımı günü yürürlüğe girdi.",
    "Gerçek Haberci'nin aktardığına göre ertelenen hükümler arasında mevcut ve ilk kez trafiğe çıkacak nakil araçlarının yolculuk bilgilerini kaydeden ve yükleme kapağının açılıp kapanmasını izleyen GPS sistemiyle donatılması, uzun yol nakliyecilerinin yetkilendirilmesi, yolculuk kayıtları, araç onay belgeleri ve belirli türler için 8 saatlik azami yolculuk süresi bulunuyor.",
    "Bu hükümler 2024'te de 31 Aralık 2024'ten 31 Aralık 2026'ya ertelenmişti."
  ],
  who: ["Canlı hayvan taşıyan nakliyeciler", "Hayvancılık işletmeleri"],
  todo: ["Nakil araçlarınızın GPS donanımını 31 Aralık 2028'e kadar tamamlamayı planlayın"],
  dates: [["2026-12-04", "Yayım ve yürürlük"], ["2028-12-31", "Ertelenen hükümlerin yeni tarihi"]],
  src: [["Müşavirler Kulübü, yönetmelik metni", "https://musavirlerkulubu.com.tr/mevzuat/hayvanlarin-nakilleri-sirasinda-refahi-ve-korunmasi-yonetmeliginde-degisiklik-yapilmasina-dair-yonetmelik-sFGAx"], ["Gerçek Haberci, 4.12.2026", "https://www.gercekhaberci.com/gundem/hayvan-nakil-araclarinda-gps-zorunlulugu-2028e-ertelendi/272018"], ["Yeni Şafak, 2024 ertelemesi", "https://www.yenisafak.com/ekonomi/resmi-gazetede-yayimlandi-hayvan-nakillerine-iliskin-duzenleme-2-yil-daha-ertelendi-4642487"]] },

{ id: "sgk-tecil-72-ay-genelge", d: "2026-12-04", kind: "m", cat: ["muhasebe"], imp: "kolay",
  kurum: "Sosyal Güvenlik Kurumu", tur: "Genelge 2026/24", rg: null, yur: "3 Aralık 2026",
  title: "SGK prim borçlarına %18 faizle 72 aya kadar taksit: başvuru 1 Şubat 2027'ye kadar",
  spot: "SGK, Kasım 2026 dahil önceki dönemlere ait prim borçlarının yıllık %18 tecil faiziyle 72 aya kadar taksitlendirilmesine ilişkin genelgeyi yayımladı. Başvuru ve ilk taksit için son gün 1 Şubat 2027.",
  key: { old: "%29", neu: "%18", ks: "SGK borçlarında yıllık tecil faizi" },
  body: [
    "2026/24 sayılı genelge, 3 Aralık'ta Resmî Gazete'de yayımlanan Tahsilat Genel Tebliği (Seri: B Sıra No: 21) üzerine hazırlandı. Kapsamda işverenler ile Bağ-Kur'lu sigortalıların Kasım 2026 dahil önceki dönemlere ait prim ve işsizlik sigortası primi borçları, 31 Ocak 2027'ye (tatil nedeniyle 1 Şubat 2027) kadar tebliğ edilip kesinleşmiş idari para cezaları ve bunlara bağlı gecikme cezası ve gecikme zammı var. Özel kanunla yapılandırması süren borçlar kapsam dışında.",
    "Likidite oranı 0,50'nin üzerinde olanlar en fazla 48 ay, 0,50 ve altında olanlar 72 aya kadar taksit kullanabilecek. 48 aydan uzun taksit isteyen işverenler Çok Zor Durum Raporu ya da Mali Durum Bildirim Formu sunacak; Bağ-Kur'lularda çok zor durum tespiti Mali Durum Bildirim Formu üzerinden yapılacak. Belge sunulmazsa en fazla 48 eşit taksit uygulanacak. 48 aydan uzun planlarda kademeli tecil yapılmayacak.",
    "İşverenler Tecil Talep Formu ile işyerinin icra takibini yürüten SGK ünitesine başvuracak; Bağ-Kur'luların başvurularını sigortalı dosyasının işlem gördüğü ünitedeki sigortalı tescil ve hizmet servisi alacak. İki tür borcu olanlar her biri için ayrı yazılı başvuru yapacak. İlk taksitin tamamı en geç 1 Şubat 2027'de ödenmeli; ödenmezse %18 oranından yararlanılamıyor.",
    "İlk taksit ödenince icra takibi ve haciz işlemleri duruyor, araçlardaki yakalama şerhleri kalkıyor; mevcut hacizler ise devam ediyor. Satış ilanına çıkılmış mallarda satışın iptali için ilk taksitle birlikte satışa ilişkin tüm masrafların da satış tarihinden önce ödenmesi gerekiyor.",
    "Devam eden tecillerde 3 Aralık'tan sonraki dönem için başvuru aranmadan %18 uygulanacak; daha önce %29 üzerinden ödenen faiz iade edilmeyecek. Likidite oranı 0,50'nin üzerinde olanlar ile çok zor durum raporu olmadan 36 aya kadar tecil yaptıranlar, 1 Şubat 2027'ye kadar başvurarak kalan taksitlerine en fazla 12 taksit ekleyebilecek."
  ],
  tbl: { cap: "Azami taksit süreleri", h: ["Durum", "Azami süre"], r: [["Likidite oranı 0,50'nin üzerinde", "48 ay"], ["Likidite oranı 0,50 ve altında", "72 ay"], ["Çok zor durum belgesi sunulmazsa", "48 eşit taksit"]] },
  who: ["SGK prim borcu bulunan işverenler", "Bağ-Kur'lu sigortalılar", "Mali müşavirler"],
  todo: ["İşverenseniz Tecil Talep Formu ile işyerinizin icra takibini yürüten SGK ünitesine, Bağ-Kur'luysanız sigortalı dosyanızın işlem gördüğü ünitenin sigortalı tescil ve hizmet servisine en geç 1 Şubat 2027'de başvurun", "Hem işveren hem Bağ-Kur borcunuz varsa her biri için ayrı yazılı başvuru yapın", "48 aydan uzun taksit için işverenseniz Çok Zor Durum Raporu ya da Mali Durum Bildirim Formunu, Bağ-Kur'luysanız Mali Durum Bildirim Formunu sunun", "İlk taksitin tamamını 1 Şubat 2027'ye kadar ödeyin; satış ilanına çıkılmış malınız varsa satış masraflarını da satış tarihinden önce ödeyin"],
  warn: "İlk taksit 1 Şubat 2027'ye kadar tamamen ödenmezse %18 tecil faizinden yararlanılamıyor. Aralık 2026 ve sonrasına ait prim borçları bu kapsama girmiyor.",
  dates: [["2026-12-03", "%18 faizin uygulanmaya başlaması"], ["2027-02-01", "Başvuru ve ilk taksit son günü"]],
  src: [["MuhasebeTR, SGK Genelgesi 2026/24", "https://www.muhasebetr.com/guncelmevzuat/mevzuat_oku.php?mevzuat_id=7273"], ["Alomaliye, SGK Genelgesi 2026/24", "https://www.alomaliye.com/2026/12/04/sgk-genelgesi-2026-24-taksitlendirme/"], ["Cumhuriyet, 4.12.2026", "https://www.cumhuriyet.com.tr/ekonomi/sgk-prim-borclarina-72-ay-taksit-imkani-basvurular-icin-son-tarih-aciklandi-2561919"]] },

{ id: "uk-kaplamali-celik-damping", d: "2026-12-04", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Birleşik Krallık Ticari Çareler Kurumu (TRA)", tur: "Anti-damping soruşturması", rg: null, yur: "2 Aralık 2026",
  title: "Birleşik Krallık, Türkiye menşeli kaplamalı çeliğe damping soruşturması açtı",
  spot: "Birleşik Krallık Ticari Çareler Kurumu (TRA), Türkiye, Hindistan, Tayvan ve Vietnam menşeli çinko ve alüminyum kaplı yassı çelik ürünlerine anti-damping soruşturması başlattı. İhracatçıların soruşturmaya kaydı için son gün 17 Aralık 2026.",
  key: { kv: "17 Aralık", ks: "Soruşturmaya kayıt (işbirliği bildirimi) için son gün" },
  body: [
    "Soruşturma 2 Aralık 2026'da yerli üretici Tata Steel UK'nin başvurusu üzerine açıldı. Kapsamda çinko ve/veya alüminyumla kaplanmış alaşımlı ve alaşımsız yassı haddelenmiş çelik ürünler var. Ankara Demir ve Demir Dışı Metaller İhracatçıları Birliği'nin 4 Aralık tarihli yazısında 7210.41, 7210.49, 7210.61, 7210.69, 7210.70, 7210.90, 7212.30, 7212.40, 7212.50, 7225.92, 7225.99 ve 7226.99 pozisyonları sayılıyor.",
    "Damping inceleme dönemi 1 Ekim 2025 – 30 Eylül 2026, zarar inceleme dönemi 1 Ekim 2022 – 30 Eylül 2026. Kayıt olan ihracatçı sayısı fazla olursa TRA soruşturmaya dahil edilecek firmaları seçebilecek ve seçilen firmalara soru formu gönderecek.",
    "SteelOrbis'in aktardığına göre Birleşik Krallık gelir ve gümrük idaresi (HMRC) bu ürünlerin ithalatını 4 Aralık 2026'dan itibaren kayıt altına alıyor; kesin vergi konulursa geçici önlemlerden önceki 90 güne kadar geriye dönük uygulanabilecek. Elektrolitik galvanizli çelik, paslanmaz çelik ve bazı sandviç paneller kapsam dışında."
  ],
  who: ["Kaplamalı yassı çelik ihracatçıları", "Demir-çelik üreticileri"],
  todo: ["Birleşik Krallık'a bu ürünleri ihraç ediyorsanız TRA bildirimindeki bağlantıdan 17 Aralık 2026'ya kadar soruşturmaya kaydolun"],
  dates: [["2026-12-02", "Soruşturmanın açılışı"], ["2026-12-04", "İthalatın kayıt altına alınmaya başlaması"], ["2026-12-17", "Soruşturmaya kayıt için son gün"]],
  src: [["OAİB, Ankara Demir ve Demir Dışı Metaller İhracatçıları Birliği yazısı, 4.12.2026", "https://oaib.org.tr/Uploads/Sirkuler/2026227-11883.pdf"], ["GOV.UK, TRA duyurusu, 3.12.2026", "https://www.gov.uk/government/news/tra-to-investigate-imported-coated-steel-products"], ["SteelOrbis, 3.12.2026", "https://www.steelorbis.com/steel-news/latest-news/uk-launches-ad-probe-on-coated-steel-imports-from-four-countries-1495361.htm"]] },

{ id: "suudi-celik-profil-damping", d: "2026-12-04", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Suudi Arabistan Dış Ticaret Genel İdaresi (GAFT)", tur: "Anti-damping soruşturması, duyuru 15", rg: null, yur: "9 Kasım 2026",
  title: "Suudi Arabistan, Türkiye menşeli çelik profillere damping soruşturması açtı",
  spot: "Suudi Arabistan, Türkiye ve Çin menşeli sıcak haddelenmiş hafif ve orta sınıf demir ya da çelik profil, köşebent ve yapısal şekilli ürünlere anti-damping soruşturması başlattı. İhracatçı birliği soruşturmayı 4 Aralık'ta üyelerine duyurdu.",
  key: { kv: "7216", ks: "Soruşturma kapsamındaki tarife pozisyonu; GAFT tarifesinde 10 alt kod" },
  body: [
    "Ankara Demir ve Demir Dışı Metaller İhracatçıları Birliği'nin 4 Aralık tarihli yazısına ekli Suudi Arabistan Dış Ticaret Genel İdaresi (GAFT) notasına göre 15 sayılı soruşturma duyurusu 9 Kasım 2026'da Ümmü'l-Kura Gazetesi'nde yayımlandı.",
    "Kapsamda GAFT tarifesinin 7216.21.00, 7216.31.10, 7216.32.10, 7216.33.10 ve 7216.40.10 pozisyonlarına bağlı 10 alt kod var. Şikâyetin gizli olmayan nüshası, açılış duyurusu, örnekleme soru formu ve yabancı üretici-ihracatçılara yönelik soru formu GAFT'ın sitesinde yayımlandı.",
    "Notaya göre firmalar bildirim tarihinden itibaren 15 gün içinde GAFT'ın TRES sistemi üzerinden kayıt olacak ve taahhüt ile yetkilendirme formlarını eksiksiz dolduracak. Soru formlarının cevap süreleri soruşturma duyurusunda yer alıyor."
  ],
  who: ["Çelik profil ve köşebent ihracatçıları", "Demir-çelik üreticileri"],
  todo: ["Suudi Arabistan'a bu ürünleri ihraç ediyorsanız TRES sistemindeki kaydınızı ve soruşturma duyurusundaki cevap sürelerini kontrol edin"],
  warn: "Birlik yazısında 15 günlük kayıt süresinin başladığı bildirim tarihi yer almıyor. Kayıt ya da belge sunumunda sorun yaşayanlar için GAFT'ın verdiği adres ad-26-iss@gaft.gov.sa.",
  dates: [["2026-11-09", "Soruşturma duyurusunun yayımı"], ["2026-12-04", "İhracatçı birliğinin duyurusu"]],
  src: [["OAİB, Ankara Demir ve Demir Dışı Metaller İhracatçıları Birliği yazısı, 4.12.2026", "https://oaib.org.tr/Uploads/Sirkuler/2026228-11895.pdf"]] },

{ id: "abd-krom-trioksit-damping", d: "2026-12-04", kind: "m", cat: ["distic"], imp: "yuk",
  kurum: "ABD Ticaret Bakanlığı", tur: "Anti-damping vergisi kararı", rg: null, yur: "4 Aralık 2026",
  title: "ABD, Türkiye menşeli krom trioksite %40,88 anti-damping vergisi uyguluyor",
  spot: "ABD Ticaret Bakanlığı, Türkiye ve Hindistan menşeli krom trioksite anti-damping vergisi kararını 4 Aralık'ta Federal Register'da yayımladı. Şişecam dahil bütün Türk üretici ve ihracatçılar için oran %40,88.",
  key: { kv: "%40,88", ks: "Türkiye menşeli krom trioksitte Şişecam ve diğer tüm üreticiler için damping marjı" },
  body: [
    "Karar, American Chrome & Chemicals'ın başvurusuyla 30 Aralık 2025'te açılan soruşturmanın son adımı. ABD Ticaret Bakanlığı nihai damping kararlarını 8 Ekim'de yayımlamıştı; ABD Uluslararası Ticaret Komisyonu (ITC) da Türkiye ve Hindistan'dan yapılan ithalatın ABD sanayisine maddi zarar verdiği yönündeki nihai kararını 23 Kasım'da Bakanlığa bildirdi.",
    "Türkiye Şişe ve Cam Fabrikaları A.Ş. ile kararda adı geçmeyen diğer Türk üreticiler için oran %40,88; oran olumsuz çıkarımlı mevcut veriler kullanılarak belirlendi. Hindistan'da Vishnu Chemicals ve diğer üreticiler için damping marjı %14,44, sübvansiyon düzeltmesiyle nakit teminat oranı %11,82.",
    "Kapsamda kuru ya da çözelti hâldeki krom trioksit ile ağırlıkça en az %90 krom trioksit içeren karışımlar var; ürün ABD tarifesinde 2819.10.0000 alt pozisyonunda yer alıyor. Üçüncü ülkede karıştırma, pul hâline getirme, suyla karıştırma ya da ambalajlama ürünü kapsam dışına çıkarmıyor.",
    "Ön kararlar 22 Mayıs 2026'da yayımlanmış, geçici önlemlerin süresi ihracatçıların talebiyle altı aya uzatılmıştı. Geçici önlemlerin sona erdiği 18 Kasım ile ITC kararının Federal Register'da yayımlanmasından önceki gün arasında yapılan girişlere damping vergisi uygulanmayacak. Endeks24'e göre nakit teminat tahsilatı 27 Kasım'da yeniden başladı."
  ],
  tbl: { cap: "Damping marjları", h: ["Ülke", "Üretici", "Damping marjı"], r: [
    ["Türkiye", "Türkiye Şişe ve Cam Fabrikaları A.Ş.", "%40,88"],
    ["Türkiye", "Diğer tüm üreticiler", "%40,88"],
    ["Hindistan", "Vishnu Chemicals Limited", "%14,44"],
    ["Hindistan", "Diğer tüm üreticiler", "%14,44"]] },
  who: ["Krom kimyasalları üreticileri ve ihracatçıları", "ABD'ye kimyasal ihraç eden firmalar"],
  todo: ["ABD'ye sattığınız ürünün 2819.10.0000 alt pozisyonunda ve kararın kapsam tanımında olup olmadığını kontrol edin", "Üçüncü ülkede karıştırılan ya da ambalajlanan sevkiyatların da kapsamda kalabileceğini hesaba katın"],
  warn: "Muafiyet yalnızca 18 Kasım ile ITC kararının yayımından önceki gün arasındaki girişleri kapsıyor; 22 Mayıs 2026'dan bu yana yapılan ve henüz tasfiye edilmemiş diğer girişler vergi hesabına tabi.",
  dates: [["2026-05-22", "Ön karar ve geçici önlem"], ["2026-11-18", "Geçici önlemlerin sona ermesi"], ["2026-12-04", "Anti-damping vergisi kararının yayımı ve yürürlüğü"]],
  src: [["Federal Register, 4.12.2026 (91 FR 79655)", "https://www.federalregister.gov/documents/2026/12/04/2026-24568/chromium-trioxide-from-india-and-the-republic-of-trkiye-antidumping-duty-orders"], ["Endeks24, 5.12.2026", "https://www.endeks24.com/abd-turk-krom-trioksitine-yuzde-40-88-anti-damping-vergisi-getirdi"]] },

/* ───────── 5 ARALIK ───────── */
{ id: "tek-kullanimlik-plastik-yasagi", d: "2026-12-05", kind: "m", cat: ["denetim", "distic", "lojistik"], imp: "yuk",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Yönetmelik", rg: "33451", yur: "Kademeli: 2028 ve 2029",
  title: "Plastik çatal, kaşık, pipet ve tabakların piyasaya arzı 1 Temmuz 2029'da yasaklanıyor",
  spot: "Tek Kullanımlık Plastiklere İlişkin Yönetmelik yayımlandı. Okso-bozunur plastik, karıştırıcı ve pamuklu çubukta yasak 1 Temmuz 2028'de, çatal-bıçak-kaşık, pipet, tabak ve EPS kaplarda 1 Temmuz 2029'da başlıyor; ithal edenler de üretici sayılıyor.",
  key: { kv: "1 Temmuz 2028", ks: "İlk piyasaya arz yasaklarının ve takılı kapak şartının başlangıcı" },
  body: [
    "Yönetmelik 2019/904/AB sayılı Direktif dikkate alınarak hazırlandı. Yurt içinde üreten, dolduran, satan veya ithal edenler ile Türkiye'deki hanelere doğrudan satış yapan yurt dışı yerleşik satıcılar üretici sayılıyor. Biyobozunur plastikler ile pişirme, kaynatma veya ısıtma gerektiren gıdaların kap ve ambalajları kapsam dışında.",
    "Okso-bozunur plastik ürünler ile içecek karıştırıcısı, pamuklu çubuk, yemek çubuğu ve balon çubuğunun piyasaya arzı 1 Temmuz 2028'de; çatal-bıçak-kaşık, pipet, tabak ve genleştirilmiş polistiren (EPS) gıda ve içecek kaplarının piyasaya arzı 1 Temmuz 2029'da yasaklanıyor. Tıbbi Cihaz Yönetmeliği kapsamındaki pipet ve pamuklu çubuklar ile tüketiciye dağıtılmayan endüstriyel ya da profesyonel balonlar yasağın dışında.",
    "1 Temmuz 2028'den itibaren 3 litreye kadar plastik kapaklı içecek şişeleri ve kompozit içecek ambalajları, kapak kullanım süresince ambalaja takılı kalıyorsa piyasaya sunulabilecek. 1 Ocak 2028'den itibaren ıslak mendil, hijyenik ped, tampon, filtreli tütün mamulü ve içecek bardaklarında atık yönetimi seçeneklerini ve plastiğin çevreye zararını anlatan işaretleme zorunlu olacak.",
    "Otel, kafe ve restoranların çok kullanımlık seçenekleri öncelikli sunması, müşterinin kendi termosuyla içecek alabilmesi ve ıslak mendilin yalnızca talep edilince verilmesi öngörülüyor. Kargo şirketlerinden gereğinden büyük ve ağır poşet kullanmamaları isteniyor. Piyasa gözetimini Çevre, Şehircilik ve İklim Değişikliği Bakanlığı ile Ticaret Bakanlığı, tütün ürünlerinde Tarım ve Orman Bakanlığı yapacak; aykırılıklarda Çevre Kanunu ile Ürün Güvenliği ve Teknik Düzenlemeler Kanunu'ndaki idari yaptırımlar uygulanacak."
  ],
  tbl: { cap: "Yürürlük takvimi", h: ["Hüküm", "Tarih"], r: [
    ["Otel, kafe, restoran ve kargo şirketleri için tüketimi azaltma hükümleri", "5 Aralık 2026"],
    ["Islak mendil, ped, tampon, tütün filtresi ve bardakta işaretleme", "1 Ocak 2028"],
    ["Okso-bozunur plastik, karıştırıcı, pamuklu çubuk, yemek ve balon çubuğu yasağı", "1 Temmuz 2028"],
    ["3 litreye kadar şişelerde takılı kapak şartı", "1 Temmuz 2028"],
    ["Çatal-bıçak-kaşık, pipet, tabak ve EPS kap yasağı", "1 Temmuz 2029"]] },
  who: ["Plastik ürün üreticileri ve ithalatçıları", "İçecek ve ambalaj üreticileri", "Otel, kafe ve restoranlar", "Kargo şirketleri"],
  todo: ["Ürettiğiniz ya da ithal ettiğiniz ürünlerin yasak listesinde olup olmadığını ve hangi tarihte yasaklandığını kontrol edin", "3 litreye kadar içecek şişelerinde kapağın 1 Temmuz 2028'den itibaren takılı kalmasını sağlayın", "Islak mendil, ped, tampon ve bardaklarda işaretlemeyi 1 Ocak 2028'e kadar tamamlayın"],
  warn: "Otel, kafe, restoran ve kargo şirketlerine yönelik tüketimi azaltma hükümleri yayım günü yürürlüğe girdi; yasaklar ise 2028 ve 2029'da başlıyor.",
  dates: [["2026-12-05", "Yayım; tüketimi azaltma hükümlerinin yürürlüğü"], ["2028-01-01", "İşaretleme zorunluluğu"], ["2028-07-01", "İlk yasaklar ve takılı kapak şartı"], ["2029-07-01", "Çatal-bıçak-kaşık, pipet, tabak ve EPS kap yasağı"]],
  src: [["Alomaliye, yönetmelik metni", "https://www.alomaliye.com/2026/12/05/tek-kullanimlik-plastiklere-iliskin-yonetmelik/"], ["Müşavirler Kulübü, yönetmelik metni", "https://musavirlerkulubu.com.tr/mevzuat/tek-kullanimlik-plastiklere-iliskin-yonetmelik-N91lr"], ["Memurlar.net, 5.12.2026", "https://www.memurlar.net/haber/1186196/yonetmelik-cikti-plastik-catal-kasik-pipet-ve-tabaklar-yasaklaniyor.html"]] },

{ id: "dis-ticaret-denetim-11-ay-2026", d: "2026-12-05", kind: "g", cat: ["gumruk", "denetim"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Bakanlık açıklaması", rg: null, yur: "5 Aralık 2026",
  title: "Gümrükte sonradan ve ikincil kontrollerde 11 ayda 18,6 milyar TL ek tahakkuk ve ceza",
  spot: "Ticaret Bakanlığı, 2026'nın ilk 11 ayında sonradan ve ikincil kontrol denetimleri sonucunda iptaller hariç 18,6 milyar TL ek tahakkuk ve ceza kararı düzenlendiğini açıkladı. Tutar geçen yılın aynı dönemine göre %71 arttı.",
  key: { kv: "18,6 milyar TL", ks: "2026'nın ilk 11 ayında ek tahakkuk ve ceza, iptaller hariç" },
  body: [
    "Bakanlığın 5 Aralık'taki açıklamasına göre 18 bölge müdürlüğünün kontrol şubelerince yürütülen ikincil kontrolde 183.887 gümrük beyannamesi denetlendi. İhlal saptanan firma sayısı 4.452, bu firmaların tescil ettirdiği beyanname sayısı 34.626 oldu; 972 ikincil kontrol raporu düzenlendi ve 16,9 milyar TL ek tahakkuk ve ceza kararı alındı.",
    "Bakanlık müfettişlerinin yaptığı sonradan kontrol firma denetimlerinde ise ihlal belirlenen 206 firmaya toplam 1,7 milyar TL ek tahakkuk ve ceza uygulandı. Çalışmaları Ticaret Araştırmaları ve Risk Değerlendirme Genel Müdürlüğü koordine ediyor.",
    "Açıklamada 4 Aralık'ta yayımlanan Sonradan Kontrol ve Riskli İşlemlerin Kontrolü Yönetmeliği değişikliğine de yer verildi. Bakanlık; yapay zekâ ve makine öğrenmesi gibi ileri veri analitiği tekniklerinin ilk kez mevzuatta anıldığını, ikincil kontrolün ilk kez yönetmelikle tanımlandığını ve her yıl toplanan Sonradan Kontrol Komisyonu'nun katılımcı sayısının artırılacağını bildirdi."
  ],
  tbl: { cap: "2026'nın ilk 11 ayında denetim sonuçları", h: ["Denetim", "Kapsam", "Ek tahakkuk ve ceza"], r: [
    ["İkincil kontrol (bölge müdürlükleri)", "183.887 beyanname denetlendi; 4.452 firmada ihlal", "16,9 milyar TL"],
    ["Sonradan kontrol (müfettişler)", "206 firmada ihlal", "1,7 milyar TL"],
    ["Toplam, iptaller hariç", "Geçen yılın aynı dönemine göre %71 artış", "18,6 milyar TL"]] },
  who: ["İthalatçılar ve ihracatçılar", "Gümrük müşavirleri"],
  dates: [["2026-12-05", "Bakanlık açıklaması"]],
  src: [["Anadolu Ajansı, 5.12.2026", "https://www.aa.com.tr/tr/ekonomi/dis-ticaret-mevzuatina-aykiri-davranan-firmalara-11-ayda-18-6-milyar-lira-ek-tahakkuk-ve-ceza-uygulandi/4148587"], ["Manşet Haber, 5.12.2026", "https://mansethaber.com/haber/ticaret-bakanligi-2026-yili-dis-ticaret-denetim-sonuclarini-acikladi"], ["Habermeydan, 5.12.2026", "https://www.habermeydan.com/ekonomi/gumruk-denetiminde-yapay-zeka-donemi-11-ayda-186-milyar-tllik-ceza-ve-ek-tahakkuk-karari-h232238/"]] },

/* ───────── 7 ARALIK ───────── */
{ id: "arac-kiralama-yonetmeligi-yururluk", d: "2026-12-07", kind: "d", cat: ["lojistik", "denetim"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Bakanlık açıklaması", rg: null, yur: "1 Ocak 2027",
  title: "Araç kiralama yönetmeliği 1 Ocak'ta yürürlüğe giriyor; yetki belgesi için süre 1 Temmuz",
  spot: "Ticaret Bakanlığı, 15 Ağustos'ta yayımlanan Motorlu Kara Taşıtlarının Kiralanması Hakkında Yönetmelik'in 1 Ocak 2027'de yürürlüğe gireceğini duyurdu. Faaliyetteki işletmeler yetki belgesini 1 Temmuz 2027'ye kadar almalı; yaş, kilometre ve asgari filo şartlarına uyum için 1 Ocak 2028'e kadar süre var.",
  key: { kv: "1 Ocak 2027", ks: "Tüketiciyi koruyan hükümlerin ve Kiralama Bilgi Sistemi'nin başlangıcı" },
  body: [
    "Yönetmelik 15 Ağustos 2026 tarihli ve 33341 sayılı Resmî Gazete'de yayımlandı. Bakanlık 7 Aralık'taki açıklamasında tüketiciyi koruyan hükümlerin ve Motorlu Kara Taşıtı Kiralama Bilgi Sistemi'nin 1 Ocak 2027'de devreye gireceğini bildirdi; işletmelerden uyum süreçlerini bu takvime göre planlamalarını istedi.",
    "Tüketiciye yapılan kiralamalarda depozito süreyle sınırlanıyor: 6 gün ve daha kısa kiralamalarda en çok 3 günlük, 7 ile 29 gün arasındaki kiralamalarda en çok 7 günlük kira bedeli alınabilecek ve depozito araç tesliminden sonra en geç 7 gün içinde iade edilecek. Ön ödemeli rezervasyonda teslimden önceki son 24 saat dışında yapılan iptallerden kesinti yapılamayacak. Zorunlu mali sorumluluk sigortası ile kasko ya da işletme güvencesi kira bedeline dahil olacak.",
    "Hasar bedeli istenebilmesi için hasarın bağımsız bir ekspertiz raporuyla belgelenmesi gerekecek; işletme personelinin hazırladığı rapor kabul edilmeyecek. Olağan kullanımdan doğan yıpranma ile tahkim ya da yargı kararına dayanmayan değer kaybı tüketiciye yansıtılamayacak.",
    "Model yılına göre 6 yaşını aşan araçlar ile benzinli ve dizel araçlarda 180 bin, elektrikli araçlarda 300 bin kilometreyi aşanlar kiraya verilemeyecek. Büyükşehirlerin nüfusu 30 bini geçen ilçelerinde filoda en az 10 araç ve biri yerli üretim olmak üzere en az 2 hibrit ya da elektrikli araç aranacak; diğer yerlerde asgari filo 5 araç. Elektronik platformlar da kapsama alındı."
  ],
  tbl: { cap: "Geçiş takvimi", h: ["Hüküm", "Tarih"], r: [
    ["Tüketiciyi koruyan hükümler ve Kiralama Bilgi Sistemi", "1 Ocak 2027"],
    ["Faaliyetteki işletmelerin yetki belgesi alması ve platform sözleşmelerinin uyumu", "1 Temmuz 2027"],
    ["Faaliyetteki işletmeler için yaş, kilometre ve asgari filo şartları", "1 Ocak 2028"]] },
  who: ["Araç kiralama işletmeleri", "Araç ilan ve aracı platformları", "Kısa süreli araç kiralayan tüketiciler"],
  todo: ["Depozito, iptal, hasar ve sigorta koşullarınızı 1 Ocak 2027'ye kadar yönetmeliğe göre güncelleyin", "Faaliyetteki bir işletmeyseniz yetki belgesini 1 Temmuz 2027'ye kadar alın", "Filonuzu yaş, kilometre ve asgari araç şartlarına 1 Ocak 2028'e kadar uyumlu hâle getirin"],
  warn: "Yetki belgesi olmayan işletmeler araç ilan ve aracı platformlarında yer alamayacak; mevcut platform sözleşmelerinin de 1 Temmuz 2027'ye kadar uyumlu hâle getirilmesi gerekiyor.",
  dates: [["2026-08-15", "Yönetmeliğin yayımı"], ["2026-12-07", "Bakanlık açıklaması"], ["2027-01-01", "Yürürlük"], ["2027-07-01", "Yetki belgesi için son gün"], ["2028-01-01", "Yaş, kilometre ve filo şartlarına uyum süresinin sonu"]],
  src: [["Ekonomist, 7.12.2026", "https://www.ekonomist.com.tr/gundem/arac-kiralamada-yeni-donem-basliyor-1-ocak-2027-den-itibaren-neler-degisecek--81672"], ["Son Dakika, 7.12.2026", "https://www.sondakika.com/guncel/haber-ticaret-bakanligi-arac-kiralama-yonetmeligi-1-ocak-20498448/"], ["Anka Haber, 7.12.2026", "https://ankahaber.net/haber/arac-kiralanmasina-iliskin-yeni-yonetmelik-1-ocak-2027-de-yururluge-giriyor-55d3d410"]] },

/* ───────── 8 ARALIK ───────── */
{ id: "irak-tek-oranli-gumruk-tarifesi", d: "2026-12-08", kind: "m", cat: ["distic", "gumruk"], imp: "bilgi",
  kurum: "Irak Hükümeti", tur: "Bakanlar Kurulu kararı", rg: null, yur: "1 Aralık 2026",
  title: "Irak, ithalatta %30'a kadar çıkan gümrük oranlarını 1 Aralık'ta %5'te birleştirdi",
  spot: "Ticaret Bakanlığı'nın ihracatçı birliklerine ilettiği yazıya göre Irak, 1 Aralık 2026'dan itibaren ithalatta tek oran olarak %5 gümrük vergisi uyguluyor; %5'in üzerindeki oranlar otomobiller dahil bu orana indirildi. Sanayi yatırımlarının hammadde ve üretim hatlarında %1 oran sürüyor; sofralık yumurta, tavuk, canlı hayvan ve ilaçta oran yıl sonuna kadar %0.",
  key: { old: "%0,5 – %30", neu: "%5", ks: "Irak'ta %5'in üzerindeki gümrük oranları 1 Aralık'tan beri tek oranda; hammadde ve bazı gıdalar hariç" },
  body: [
    "Doğu Anadolu İhracatçılar Birliği'nin 8 Aralık'ta duyurduğu Ticaret Bakanlığı İhracat Genel Müdürlüğü yazısına göre Irak Başbakanlık Basın Ofisi 27 Kasım'da, 1 Aralık 2026'dan itibaren ithal edilen mallara tek oran olarak %5 gümrük vergisi uygulanacağını açıkladı; istisnalar aşağıda. Irak 2026 başında ürün grubuna göre %0,5 ile %30 arasında değişen kademeli bir tarifeye geçmişti.",
    "Irak Gümrükler Genel Kurumu Genel Müdürü Thamer Qasim Dawood, 2026 yılı 677 sayılı Bakanlar Kurulu kararına dayanan oranın 1 Aralık'tan itibaren ASYCUDA sistemi üzerinden bütün gümrük kapılarında aynı anda uygulandığını, %5'in üzerindeki bütün oranların otomobiller dahil yeni orana indirildiğini ve %10 ile %30'luk oranların kalmadığını söyledi.",
    "Orta Anadolu İhracatçı Birlikleri'nin 15 Aralık sirkülerine göre kuruluş aşamasındaki sanayi projeleri ile mevcut tesislerin genişleme yatırımlarında kullanılan hammadde, üretim hattı ve girdilerde %1 oran uygulanmaya devam ediyor. Sofralık yumurta, taze ve soğutulmuş tavuk parçaları, sakatat, dondurulmuş tavuk eti, canlı sığır, dana ve koyun ile ilaçlarda oran 31 Aralık 2026'ya kadar %0.",
    "Bakanlık yazısına göre mevcut oranı %5'in altında olan ürünlerde nasıl bir uygulama yapılacağı ve Irak Kürt Bölgesel Yönetimi'ndeki gümrük idarelerinin talimatı ne zaman alacağı henüz belli değil. Irak Gümrükler Genel Kurumu ise %5'lik tarifenin tüm sınır kapılarında uygulanacağını bildirdi. Bölgesel yönetim otomobillerde gümrüğü daha önce %15 olarak belirlemişti; bölgede hangi oranın uygulanacağı belirsiz."
  ],
  who: ["Irak'a ihracat yapan firmalar", "Irak pazarına fiyat teklifi veren üreticiler"],
  warn: "Mevcut oranı %5'in altında olan ürünlerde uygulama ile Irak Kürt Bölgesel Yönetimi gümrüklerinde başlangıç zamanı ve otomobillerde bölgenin belirlediği %15 yerine hangi oranın uygulanacağı henüz netleşmedi.",
  dates: [["2026-11-27", "Irak Başbakanlığının açıklaması"], ["2026-12-01", "Tek oranlı tarifenin uygulanmaya başlaması"], ["2026-12-08", "İhracatçı birliklerinin duyurusu"], ["2026-12-15", "OAİB'nin istisnalara ilişkin sirküleri"], ["2026-12-31", "Yumurta, tavuk, canlı hayvan ve ilaçta %0 oranının sonu"]],
  src: [["DAİB, Sirküler 2026-646, 8.12.2026", "https://daib.org.tr/irak-yeni-gumruk-tarifesi/"], ["OAİB sirküleri 2026/2024, 15.12.2026", "https://oaib.org.tr/Uploads/Sirkuler/20262024-12219.pdf"], ["964media, 1.12.2026", "https://en.964media.com/56652/"], ["Rudaw, 27.11.2026", "https://www.rudaw.net/english/categories/iraq/1080353"]] },

{ id: "spk-ytm-aidat-artisi", d: "2026-12-08", kind: "m", cat: ["finans", "denetim"], imp: "yuk",
  kurum: "SPK", tur: "Kurul Kararı 93/2182", rg: null, yur: "2027 aidatları",
  title: "SPK, Yatırımcı Tazmin Merkezi aidatlarını 2027'den itibaren %50 artırdı",
  spot: "SPK'nın 8 Aralık tarihli 2026/89 sayılı bülteninde yer alan kararla yatırım kuruluşlarının Yatırımcı Tazmin Merkezi'ne ödediği yıllık aidatın hesabındaki katsayı ve tutarlar 2027'den itibaren %50 artırıldı. Aynı bültende TFG İstanbul Menkul Değerler'in faaliyetleri geçici olarak durduruldu.",
  key: { kv: "%50", ks: "Yatırımcı Tazmin Merkezi yıllık aidat katsayı ve tutarlarındaki artış, 2027'den itibaren" },
  body: [
    "Kurulun 8 Aralık 2026 tarihli ve 93/2182 sayılı kararıyla Yatırımcı Tazmin Merkezi Yönetmeliği'nde yıllık aidat yükümlülüğünü düzenleyen hükümlerdeki katsayı ve tutarlar %50 artırıldı. Artış, aracı kurum ve bankaların 2027'den itibaren hesaplanacak aidatlarına yansıyacak.",
    "Aynı bültenle TFG İstanbul Menkul Değerler AŞ'nin sermaye piyasası faaliyetleri 8 Aralık itibarıyla geçici olarak durduruldu. Karar Sermaye Piyasası Kanunu ile yatırım kuruluşlarının faaliyet esaslarına ve aracı kurumların sermaye yeterliliğine ilişkin tebliğ hükümlerine dayandırıldı; haberlerde kararın gerekçesine yer verilmedi.",
    "Bültende Anel Elektrik, Onur Yüksek Teknoloji, Kervansaray Yatırım Holding ve Hun Yenilenebilir Enerji ortaklarının pay satış başvuruları reddedildi. Ak Yatırım (22 milyar TL), Ziraat Yatırım (20 milyar TL), Gedik Yatırım (8 milyar TL) ve Fasdat Gıda (1 milyar TL) için borçlanma aracı ihraç tavanı ile üç varlık kiralama şirketinin toplam 4,5 milyar TL'lik kira sertifikası ihracı onaylandı."
  ],
  who: ["Aracı kurumlar", "Yatırım kuruluşu faaliyeti yürüten bankalar", "TFG İstanbul Menkul Değerler müşterileri"],
  todo: ["2027'den itibaren ödenecek Yatırımcı Tazmin Merkezi aidatını %50 artırılmış katsayı ve tutarlarla hesaplayın"],
  dates: [["2026-12-08", "SPK bülteni 2026/89; TFG İstanbul Menkul Değerler'in faaliyetlerinin durdurulması"]],
  src: [["Endeks24, 8.12.2026", "https://www.endeks24.com/spk-dort-sirketin-pay-satisini-reddetti-55-65-milyar-tl-ihraci-onayladi"], ["Ekotürk, 8.12.2026", "https://www.ekoturk.com/sektorler/spk-yatirim-kuruluslarinin-ytm-aidat-hesabinda-artisa-gitti"], ["Foreks, 8.12.2026", "https://www.foreks.com/haber/detay/6b1850255623134edb2d8a61/PICNEWS/tr/spk-yatirim-kuruluslarinin-ytm-aidatlarini-yuzde-50-artirdi-08-12-26/"], ["CNN Türk, 8.12.2026", "https://www.cnnturk.com/ekonomi/spkdan-pes-pese-kararlar-4-sirketin-ortaklarina-ret-bir-araci-kurumun-faaliyetleri-durduruldu-3504104"]] },

/* ───────── 10 ARALIK ───────── */
{ id: "kanun-7599-gss-istihdam-tesviki", d: "2026-12-10", kind: "m", cat: ["muhasebe"], imp: "kolay",
  kurum: "TBMM", tur: "Kanun 7599", rg: "33456", yur: "Yayım günü",
  title: "Torba kanun yürürlükte: 2017 öncesi GSS borçları silindi, istihdam teşviki 2028'e uzadı",
  spot: "7599 sayılı Kanun 10 Aralık'ta yayımlanarak yürürlüğe girdi. 1 Ocak 2017'den önceki ödenmemiş genel sağlık sigortası primlerinin gecikme cezası ve zammıyla birlikte tahsilinden vazgeçildi; kadın, genç ve mesleki yeterlilik belgeli işsizlerin istihdamına verilen teşvikin süresi 31 Aralık 2028'e uzatıldı.",
  key: { old: "31 Aralık 2025", neu: "31 Aralık 2028", ks: "İşsizlik Sigortası Kanunu'ndaki istihdam teşvikinin kanuni süresi; Cumhurbaşkanı 2029 sonuna kadar uzatabilecek" },
  body: [
    "Yenilenebilir Enerji Kaynaklarının Elektrik Enerjisi Üretimi Amaçlı Kullanımına İlişkin Kanun ile Bazı Kanunlarda Değişiklik Yapılmasına Dair 7599 sayılı Kanun, TBMM'de 3 Aralık'ta kabul edildi ve 10 Aralık 2026 tarihli, 33456 sayılı Resmî Gazete'de yayımlandı. Kanunun hükümlerinin çoğu yayım günü yürürlüğe girdi.",
    "Kanuna eklenen geçici maddeyle, herhangi bir sosyal güvencesi bulunmadığı için adına genel sağlık sigortası primi tahakkuk ettirilen kişilerin 1 Ocak 2017'den önceki dönemlere ait ödenmemiş primleri ile gecikme cezası ve gecikme zammının tahsilinden vazgeçildi. Daha önce ödenen primler iade edilmeyecek ve başka borçlara mahsup edilmeyecek.",
    "İşsizlik Sigortası Kanunu'nun geçici 10. maddesindeki istihdam teşvikinin kanuni süresi 31 Aralık 2025'ten 31 Aralık 2028'e, Cumhurbaşkanının süreyi uzatma yetkisinin sınırı 31 Aralık 2026'dan 31 Aralık 2029'a çekildi. Teşvik, özel sektör işverenlerinin mevcut çalışan sayısına ek olarak işe aldığı 18 yaşından büyük kadınlar, 18–29 yaş arası gençler ve mesleki yeterlilik belgesi sahibi işsizler için işveren payı primlerin İşsizlik Sigortası Fonu'ndan karşılanmasını öngörüyor.",
    "Mesleki Eğitim Kanunu'ndaki devlet katkısının uzatılabileceği azami süre 10 yıldan 15 yıla çıkarıldı; her uzatma bir eğitim öğretim yılı için yapılabilecek ve uzatma yetkisi Cumhurbaşkanına geçti. Bu değişiklik 14 Eylül 2026'dan geçerli. Kanun ayrıca BOTAŞ'ın 31 Aralık 2026 ile 31 Aralık 2027 arasında ödemesi gereken vergi, fon ve payların Hazine'den olan görevlendirme alacaklarıyla mahsup edilmesini ve yenilenebilir enerji alanlarının yarışmayla tahsisini düzenliyor."
  ],
  tbl: { cap: "İşletmeleri ve çalışanları ilgilendiren hükümler", h: ["Hüküm", "Değişiklik"], r: [
    ["1 Ocak 2017 öncesi GSS primleri", "Gecikme cezası ve zammıyla birlikte tahsilinden vazgeçildi"],
    ["İşsizlik Sigortası Kanunu'ndaki istihdam teşviki", "Süre 31 Aralık 2028'e, Cumhurbaşkanının uzatma yetkisi 31 Aralık 2029'a uzadı"],
    ["Mesleki eğitimde devlet katkısı", "Azami uzatma süresi 10 yıldan 15 yıla çıktı"]] },
  who: ["2017 öncesi GSS prim borcu bulunanlar", "Kadın, genç ve mesleki belgeli işsiz istihdam eden işverenler", "Mesleki eğitim öğrencisi çalıştıran işletmeler", "Mali müşavirler"],
  todo: ["GSS borcunuzu e-Devlet'teki Genel Sağlık Sigortası Tescil ve Prim Borcu Sorgulama hizmetinden kontrol edin"],
  dates: [["2026-12-03", "TBMM'de kabul"], ["2026-12-10", "Yayım ve yürürlük"], ["2028-12-31", "İstihdam teşvikinin yeni kanuni süresi"], ["2029-12-31", "Cumhurbaşkanının uzatabileceği son tarih"]],
  src: [["Endeks24, 10.12.2026", "https://www.endeks24.com/2017-oncesi-gss-prim-borclarinin-tahsilinden-vazgecen-kanun-yururluge-girdi"], ["12punto, 10.12.2026", "https://12punto.com.tr/kamu-gundemi/torba-kanun-yururlukte-2017-oncesi-gss-borclari-silindi-istihdam-tesvikleri-uzatildi-161761"], ["Sözcü, 10.12.2026", "https://www.sozcu.com.tr/istihdam-tesviki-uc-yil-uzatildi-p388288"], ["Habertürk, 10.12.2026", "https://www.haberturk.com/gundem/bircok-degisiklik-resmi-gazete-de-yayimlandi-3933758"], ["Gazete Memur, teşvikin kapsamı", "https://gazetememur.com/ekonomi/genc-ve-kadin-istihdaminda-220-5-milyar-liralik-tesvik-uzuyor,6MSpY71DOkWujd0yF-wWvQ"]] },

{ id: "uretim-kurumlar-vergisi-indirimi-kapsam", d: "2026-12-10", kind: "m", cat: ["vergi"], imp: "yuk",
  kurum: "TBMM", tur: "Kanun 7599", rg: "33456", yur: "2027 kazançları",
  title: "Rafineriler, tütün ve alkollü içki üreticileri %12,5'lik üretim indiriminden çıkarıldı",
  spot: "7599 sayılı Kanun'la üretim kazançlarına 2027'den itibaren uygulanacak indirimli kurumlar vergisinin kapsamı değişti. Kıymetli maden ve petrol rafinerileri ile tütün mamulü ve alkollü içki üreticileri indirimden yararlanamayacak; elektrik enerjisi üreticileri kapsama alındı.",
  key: { kv: "%12,5", ks: "Sanayi sicil belgeli üreticilerin 2027'den itibaren üretim kazancına uygulanacak oran; dört sektör kapsam dışı" },
  body: [
    "4 Haziran 2026'da yayımlanan 7582 sayılı Kanun, sanayi sicil belgesine sahip ve fiilen üretim yapan kurumların üretim faaliyetinden elde ettiği kazançlara 2027'den itibaren %25 yerine %12,5 kurumlar vergisi uygulanmasını öngörmüştü. 10 Aralık'ta yayımlanan 7599 sayılı Kanun, Kurumlar Vergisi Kanunu'ndaki bu hükme kıymetli maden rafinerileri, petrol rafinerileri, tütün mamulleri ve alkollü içki üreticilerini kapsam dışında bırakan bir ibare ekledi.",
    "Daha önce indirimli uygulamanın dışında tutulan elektrik enerjisi üreticileri ise kapsama alındı. Değişiklik 2027 ve sonraki vergilendirme dönemlerinde elde edilen kazançlara, özel hesap dönemine tabi kurumlarda 2027'de başlayan özel hesap döneminden itibaren uygulanacak; 2026 kazançlarına geriye dönük uygulanmayacak.",
    "Kocaeli Barış Gazetesi'nin hesabına göre diğer indirim ve istisnalar dikkate alınmadığında 1 milyar TL üretim kaynaklı matrahı olan bir şirket indirimden yararlanırsa 125 milyon TL, kapsam dışında kalırsa 250 milyon TL kurumlar vergisi ödeyecek."
  ],
  tbl: { cap: "2027'den itibaren üretim kazancında indirimli oran", h: ["Sektör", "Durum"], r: [
    ["Kıymetli maden ve petrol rafinerileri", "Kapsam dışı"],
    ["Tütün mamulü ve alkollü içki üreticileri", "Kapsam dışı"],
    ["Elektrik enerjisi üreticileri", "Kapsama alındı"],
    ["Diğer sanayi sicil belgeli üreticiler", "%12,5"]] },
  who: ["Petrol ve kıymetli maden rafinerileri", "Tütün mamulü ve alkollü içki üreticileri", "Elektrik enerjisi üreticileri", "Mali müşavirler"],
  dates: [["2026-12-03", "TBMM'de kabul"], ["2026-12-10", "Yayım"], ["2027-01-01", "2027 kazançlarına uygulanmanın başlangıcı"]],
  src: [["Kocaeli Barış Gazetesi, 10.12.2026", "https://www.kocaelibarisgazetesi.com/gundem/tuprasi-da-ilgilendiren-vergi-duzenlemesi-resmi-gazetede-2027de-baslayacak-h164700"], ["Endeks24, 10.12.2026", "https://www.endeks24.com/2017-oncesi-gss-prim-borclarinin-tahsilinden-vazgecen-kanun-yururluge-girdi"], ["Gazete Memur, 10.12.2026", "https://gazetememur.com/ekonomi/vergi-yasasi-degisti-elektrik-uretimine-indirim-4-sektore-iptal,h3LJ-Xxo5Em07U44bxLkGg"], ["Ekotürk, 10.12.2026", "https://www.ekoturk.com/gundem/resmi-gazetede-enerji-vergi-ve-tarim-sigortasina-iliskin-yeni-duzenlemeler"]] },

{ id: "bahamalar-curacao-vergi-kesintisi", d: "2026-12-10", kind: "m", cat: ["vergi"], imp: "yuk",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 12107", rg: "33456", yur: "1 Ocak 2027",
  title: "Bahamalar ve Curaçao'ya yapılan ödemelerde 1 Ocak'tan itibaren %30 vergi kesintisi",
  spot: "Zararlı vergi rekabetine yol açan ülkelere yapılan ödemeler için kanunda 2006'dan beri bulunan %30'luk kesinti ilk kez uygulanacak. Bahamalar ve Curaçao'daki kişi ve kurumlara yapılan ödemelerde 1 Ocak 2027'den itibaren %30 vergi kesilecek; emsaline uygun mal alımlarında ve iştirak hisselerinde oran %0.",
  key: { kv: "%30", ks: "Bahamalar ve Curaçao'ya yapılan ödemelerde vergi kesintisi, 1 Ocak 2027'den itibaren" },
  body: [
    "9 Aralık 2026 tarihli ve 12107 sayılı Cumhurbaşkanı Kararı, Kurumlar Vergisi Kanunu'nun 30. maddesi ile Gelir Vergisi Kanunu'nun 94. maddesindeki yetkiye dayanıyor. Bu hükümler zararlı vergi rekabetine yol açan ülkelere yapılan ödemelerden %30 kesinti yapılmasını öngörüyor; ülkeleri belirleme yetkisi Cumhurbaşkanında. Kurumlar Vergisi Kanunu'nun yürürlüğe girdiği 2006'dan bu yana ilk kez bir liste belirlendi.",
    "Kararda iki ülkenin vergi sistemi ve bilgi değişimi kriterleri dikkate alınarak belirlendiği belirtiliyor. Bu ülkelerde yerleşik olan veya faaliyette bulunan kişi ve kuruluşlara nakden veya hesaben yapılan ya da tahakkuk ettirilen her türlü ödeme kesintiye tabi. Türkiye'de yerleşik kişilerin ve tam mükellef kurumların bu ülkelerdeki işyerlerine yapılan ödemeler de kapsamda.",
    "Emsaline uygun fiyatlarla satın alınan mallar ile iştirak hisseleri için yapılan ödemelerde oran %0. Yurt dışındaki finans kuruluşlarından sağlanan borçlanmalara ilişkin ana para, faiz ve kâr payı ödemeleri ile sigorta ve reasürans ödemeleri kesinti dışında tutuldu. Kararı Hazine ve Maliye Bakanı yürütecek."
  ],
  tbl: { cap: "Kesinti oranları", h: ["Ödeme", "Oran"], r: [
    ["Emsaline uygun fiyatla mal ve iştirak hissesi alımı", "%0"],
    ["Diğer bütün ödemeler", "%30"],
    ["Yurt dışı finans kuruluşlarından borçlanmalar ile sigorta ve reasürans ödemeleri", "Kesinti dışında"]] },
  who: ["Bahamalar ve Curaçao'daki kişi ve kurumlara ödeme yapan şirketler", "Bu ülkelerde işyeri bulunan Türk şirketleri", "Mali müşavirler"],
  todo: ["Bahamalar ve Curaçao'daki kişi ve kurumlara 1 Ocak 2027'den itibaren yapacağınız ödemelerde, emsaline uygun mal ve iştirak hissesi alımları (%0) ile kesinti dışındaki finansman, sigorta ve reasürans ödemeleri hariç %30 kesinti uygulayın"],
  dates: [["2026-12-09", "Karar tarihi"], ["2026-12-10", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Memurlar.net, 10.12.2026", "https://www.memurlar.net/haber/1186721/20-yil-sonra-ilk-bahamalar-ve-curacao-ya-odemelerde-yuzde-30-vergi-kesintisi.html"], ["Ekonomim, 10.12.2026", "https://www.ekonomim.com/ekonomi/iki-ulkeye-yapilan-belirli-odemelere-yuzde-30-vergi-kesintisi-uygulanacak-haberi-936525"], ["Ekotürk, 10.12.2026", "https://www.ekoturk.com/gundem/resmi-gazetede-enerji-vergi-ve-tarim-sigortasina-iliskin-yeni-duzenlemeler"]] },

{ id: "gumruk-2027-usulsuzluk-fazla-calisma", d: "2026-12-10", kind: "m", cat: ["gumruk"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Gümrük Genel Tebliği (Gümrük İşlemleri) Seri No: 219", rg: "33456", yur: "1 Ocak 2027",
  title: "Gümrükte 2027 usulsüzlük cezası 1.909 TL oldu; fazla çalışma ücretleri %27,83 arttı",
  spot: "Ticaret Bakanlığı, gümrük usulsüzlük cezası ile fazla çalışma ücretlerini 2026 yeniden değerleme oranı olan %27,83 oranında artırdı. Usulsüzlük cezası 1.494 TL'den 1.909 TL'ye, ihracat işlemlerinde saat başına fazla çalışma ücreti 138 TL'den 176 TL'ye çıkıyor; yeni tutarlar 1 Ocak 2027'de yürürlüğe girecek.",
  key: { old: "1.494 TL", neu: "1.909 TL", ks: "Gümrük usulsüzlük cezası, 1 Ocak 2027'den itibaren" },
  body: [
    "Gümrük Genel Tebliği (Gümrük İşlemleri) Seri No: 219, 10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete'de yayımlandı. Tebliğ, 24 Kasım'da yayımlanan 599 Sıra No.lu VUK Genel Tebliği ile 2026 için %27,83 olarak belirlenen yeniden değerleme oranına dayanıyor; 4458 sayılı Gümrük Kanunu, bu kanunun bazı maddelerinin uygulanmasına ilişkin karar ve Gümrük Yönetmeliği'ndeki parasal tutarları güncelliyor.",
    "Gümrük Kanunu ve Gümrük Yönetmeliği'ndeki usulsüzlük cezası 1.909 TL oldu. Saat başına fazla çalışma ücreti ihracat işlemlerinde 176 TL, diğer işlemlerde 415 TL olarak uygulanacak. Türk plakalı kamyonlarda kamyon başına ücret ihracat işlemlerinde 415 TL, diğer işlemlerde 651 TL'ye yükseldi.",
    "Gümrük Yönetmeliği'nde geri verme ve kaldırma işlemlerine ilişkin yetki sınırları da güncellendi: gümrük müdürlerinin yetki sınırı 4.730.000 TL'den 6.046.000 TL'ye, diğer iki sınır 47.397.000 TL'den 60.587.000 TL'ye çıktı. 2026 tutarları 17 Aralık 2025'te yayımlanan Seri No: 217 Tebliğ ile belirlenmişti."
  ],
  tbl: { cap: "Usulsüzlük cezası ve fazla çalışma ücretleri", h: ["Kalem", "2026", "2027"], r: [
    ["Usulsüzlük cezası", "1.494 TL", "1.909 TL"],
    ["Fazla çalışma, ihracat işlemleri (saat başına)", "138 TL", "176 TL"],
    ["Fazla çalışma, diğer işlemler (saat başına)", "325 TL", "415 TL"],
    ["Türk plakalı kamyon, ihracat işlemleri (kamyon başına)", "325 TL", "415 TL"],
    ["Türk plakalı kamyon, diğer işlemler (kamyon başına)", "510 TL", "651 TL"]] },
  who: ["İthalatçılar ve ihracatçılar", "Gümrük müşavirleri", "Türk plakalı kamyonla taşıma yapan nakliyeciler"],
  todo: ["Mesai dışında yaptıracağınız gümrük işlemlerinin maliyetini 1 Ocak 2027'den itibaren yeni ücretlerle hesaplayın"],
  dates: [["2026-12-10", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/10/gumruk-genel-tebligi-gumruk-islemleri-seri-no-219/"], ["Müşavirler Kulübü, tebliğ metni", "https://musavirlerkulubu.com.tr/mevzuat/gumruk-genel-tebligi-gumruk-islemleri-seri-no-219-kfx89"], ["İlkses, 10.12.2026", "https://ilkses.com.tr/ekonomi/2027-yili-gumruk-cezalari-ve-fazla-calisma-ucretleri-belli-oldu-iste-yeni-tutarlar-470579"], ["KPMG, 2026 tutarları (Seri No: 217)", "https://kpmgvergi.com/yayinlar/mali-bultenler/gumruk/2026-yili-icin-gumruk-islemlerine-iliskin-bazi-tutarlarin-guncellendigi-bildirilmistir/3320"]] },

{ id: "ttk-idari-para-cezalari-2027", d: "2026-12-10", kind: "m", cat: ["muhasebe", "denetim"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ", rg: "33456", yur: "1 Ocak 2027",
  title: "Türk Ticaret Kanunu cezaları 2027'de %27,83 artıyor; en yüksek tutar 222.169 TL",
  spot: "Ticaret Bakanlığı, Türk Ticaret Kanunu'ndaki idari para cezalarını 2027 için %27,83 artırdı. Ticaret siciline geç başvurudan defter tutma ihlallerine kadar uygulanan cezalar 28.370 TL ile 222.169 TL arasında olacak.",
  key: { old: "173.801 TL", neu: "222.169 TL", ks: "Hamiline yazılı paylarda MKK'ya bildirim yükümlülüğüne uymama cezası, 2027" },
  body: [
    "6102 Sayılı Türk Ticaret Kanununa Göre 2027 Yılında Uygulanacak Olan İdari Para Cezalarına İlişkin Tebliğ 10 Aralık'ta yayımlandı. Tutarlar 2026 için %27,83 olarak belirlenen yeniden değerleme oranıyla artırıldı; yeni cezalar 1 Ocak ile 31 Aralık 2027 arasında uygulanacak.",
    "Sicil müdürünün verdiği süre içinde gerekçe göstermeden tescil başvurusu yapmayanlara 28.370 TL; tescil ve kayıt işlemlerinde gerçeğe aykırı beyanda bulunanlar ile ticaret unvanını kullanmayan, işyerinde göstermeyen ya da iş belgelerinde zorunlu bilgilere yer vermeyenlere 56.811 TL ceza verilecek.",
    "Mali durumu göstermeyen defter tutmak, belge suretlerini saklamamak, defterlerin açılış ve kapanış onaylarını yaptırmamak ve finansal tabloları KGK standartlarına aykırı hazırlamak gibi ihlallerde ceza 113.764 TL'ye çıktı. Anonim şirketlerde hamiline yazılı paylara ilişkin Merkezi Kayıt Kuruluşu'na bildirim yükümlülüğüne uymamanın cezası 222.169 TL oldu."
  ],
  tbl: { cap: "Türk Ticaret Kanunu idari para cezaları", h: ["İhlal", "2026", "2027"], r: [
    ["Süresinde tescil başvurusu yapmama", "22.194 TL", "28.370 TL"],
    ["Tescil ve kayıtta gerçeğe aykırı beyan", "44.443 TL", "56.811 TL"],
    ["Ticaret unvanı ve iş belgesi yükümlülükleri", "44.443 TL", "56.811 TL"],
    ["Defter tutma, saklama ve finansal tablo yükümlülükleri", "88.997 TL", "113.764 TL"],
    ["Hamiline yazılı paylarda MKK'ya bildirim", "173.801 TL", "222.169 TL"]] },
  who: ["Şirketler ve tacirler", "Mali müşavirler", "Anonim şirket yönetim kurulları"],
  todo: ["Defterlerinizin açılış ve kapanış onaylarını süresinde yaptırın", "Hamiline yazılı paylara ilişkin bildirimleri Merkezi Kayıt Kuruluşu'na eksiksiz yapın"],
  dates: [["2026-12-10", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Foreks, 10.12.2026", "https://www.foreks.com/haber/detay/6b19c3c902cc4f6e734a0059/PICNEWS/tr/turk-ticaret-kanunu-kapsamindaki-para-cezalarina-27-83-zam-10-12-26/"], ["Endeks24, 10.12.2026", "https://www.endeks24.com/ticaret-kanunu-cezalari-yuzde-27-83-artiyor-en-yuksek-222-169-lira"], ["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/10/turk-ticaret-kanunu-2027-yili-idari-para-cezalari/"]] },

{ id: "tcmb-aralik-2026-faiz-sabit", d: "2026-12-10", kind: "g", cat: ["finans"], imp: "bilgi",
  kurum: "TCMB", tur: "Para Politikası Kurulu kararı", rg: null, yur: "10 Aralık 2026",
  title: "Merkez Bankası yılın son toplantısında politika faizini %36'da sabit tuttu",
  spot: "TCMB Para Politikası Kurulu, bir hafta vadeli repo ihale faizini %36'da bıraktı; gecelik borç verme faizi %39, gecelik borçlanma faizi %34,5 olarak korundu. Kurul, fiyat istikrarı sağlanana kadar sıkı para politikasının süreceğini bildirdi.",
  key: { kv: "%36", ks: "Politika faizi; Ekim'de %37'den indirilmişti" },
  body: [
    "Kurul 10 Aralık'taki yılın son toplantısında politika faizini değiştirmedi. Faiz, Ekim toplantısında 100 baz puan indirilerek %37'den %36'ya çekilmişti. AA Finans'ın anketine katılan 20 ekonomistten 19'u faizin sabit kalmasını bekliyordu.",
    "Karar metninde son verilerin enflasyonun ana eğilimindeki gerilemeyi doğruladığı ve iç talepteki zayıflığın belirginleştiği belirtildi. Enerji fiyatlarındaki kısmi düşüşe karşın süren jeopolitik gerilimlerin enflasyon üzerindeki yukarı yönlü riskleri koruduğu, küresel finans piyasalarında belirsizliğin arttığı ve risk iştahının zayıfladığı vurgulandı.",
    "Kurul, enflasyon görünümünde belirgin ve kalıcı bir bozulma olması hâlinde para politikasının sıkılaştırılacağını, kredi ve mevduat piyasalarında öngörülmeyen gelişmeler olursa ek makroihtiyati tedbirler alınacağını bildirdi. Bloomberg HT'nin anketine katılan 16 kurumdan 15'i bir sonraki indirimi Mart 2027'de bekliyor."
  ],
  tbl: { cap: "TCMB faiz oranları, 10 Aralık 2026", h: ["Oran", "Düzey"], r: [
    ["Politika faizi (bir hafta vadeli repo)", "%36"],
    ["Gecelik borç verme faizi", "%39"],
    ["Gecelik borçlanma faizi", "%34,5"]] },
  who: ["Kredi kullanan işletmeler", "Finans ve hazine birimleri"],
  dates: [["2026-12-10", "PPK kararı"]],
  src: [["Forbes Türkiye, 10.12.2026", "https://www.forbes.com.tr/ekonomi/merkez-bankasi-yilin-son-toplantisinda-politika-faizini-yuzde-36-da-sabit-tuttu"], ["GZT, 10.12.2026", "https://www.gzt.com/ekonomi/tcmb-aralik-2026-faiz-karari-aciklandi-politika-faizi-yuzde-36da-4288108"]] },

{ id: "fas-celik-boru-korunma-onlemi", d: "2026-12-10", kind: "m", cat: ["distic"], imp: "yuk",
  kurum: "Fas Sanayi ve Ticaret Bakanlığı", tur: "Korunma önlemi uzatması", rg: null, yur: "6 Kasım 2026",
  title: "Fas, demir-çelik boru ithalatına korunma önlemini 3 yıl uzattı; ilk yıl ek vergi %19",
  spot: "Fas'ın demir veya çelikten tüp ve boru ithalatına uyguladığı korunma önlemi 5 Kasım 2029'a kadar sürecek. Türkiye önlemden muaf ülkeler arasında yer almıyor.",
  key: { kv: "%19", ks: "6 Kasım 2026'da başlayan ilk yılın ek vergi oranı" },
  body: [
    "Doğu Anadolu İhracatçılar Birliği, Fas gümrük idaresinin genelgesini 10 Aralık'ta üyelerine duyurdu. Ek vergi birer yıllık dönemler hâlinde uygulanacak: ilk yıl %19, ikinci yıl %18, üçüncü yıl %17.",
    "Fas sanayi idaresince onaylanmış faturayla yapılan ithalat ile genelgenin ekinde sayılan gelişmekte olan ülkelerden yapılan ithalat önlemin dışında. Türkiye bu listede bulunmuyor.",
    "Tek Referans'ın aktardığı Türkiye İhracatçılar Meclisi verilerine göre Türkiye'den Fas'a 2026'nın ilk 10 ayında 585 milyon dolarlık demir, demir dışı metal ve çelik ihraç edildi."
  ],
  tbl: { cap: "Ek vergi takvimi", h: ["Dönem", "Oran"], r: [["1. yıl (6 Kasım 2026'dan itibaren)", "%19"], ["2. yıl", "%18"], ["3. yıl (5 Kasım 2029'a kadar)", "%17"]] },
  who: ["Demir-çelik boru ve profil ihracatçıları", "Fas'a satış yapan dış ticaret şirketleri"],
  todo: ["Fas'a boru satışlarında teklif ve sözleşmelerinizi dönemin ek vergi oranına göre kontrol edin"],
  dates: [["2026-11-06", "Uzatılan önlemin başlangıcı"], ["2026-12-10", "DAİB duyurusu"], ["2029-11-05", "Önlemin son günü"]],
  src: [["DAİB duyurusu, 10.12.2026", "https://daib.org.tr/fas-demir-ve-celikten-tup-ve-boru-ithalatina-yonelik-korunma-onleminin-uzatilmasi-2/"], ["Tek Referans, 11.11.2026", "https://tekreferans.com/haber/turk-demir-celikcinin-radarindaki-fas-tan-boru-ihracatina-ek-vergi-darbesi"]] },

/* ───────── 11 ARALIK ───────── */
{ id: "pet-cips-korunma-onlemi-uzatma", d: "2026-12-11", kind: "m", cat: ["gumruk", "distic"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Cumhurbaşkanı Kararı 12117 ve Tebliğ 2026/7", rg: "33457", yur: "13 Aralık 2026",
  title: "PET cips ithalatında korunma önlemi 3 yıl uzatıldı; ilk yıl kilogram başına 0,048 dolar",
  spot: "PET cips ithalatına uygulanan korunma önlemi, ikinci uzatma soruşturmasının ardından üç yıl daha sürdürülecek. 13 Aralık 2026'dan itibaren kilogram başına 0,048 dolar ek mali yükümlülük alınacak; tutar sonraki iki dönemde 0,046 ve 0,044 dolara inecek.",
  key: { kv: "0,048 $/kg", ks: "13 Aralık 2026 – 12 Aralık 2027 döneminde ek mali yükümlülük" },
  body: [
    "İthalatta Korunma Önlemlerine İlişkin Tebliğ (No: 2026/7), 11 Temmuz 2026'da 2026/5 sayılı Tebliğ ile açılan ikinci uzatma soruşturmasının sonucunu içeriyor. İthalatta Korunma Önlemlerini Değerlendirme Kurulu, GTİP 3907.69.00.00.00 altında sınıflandırılan PET cips ithalatındaki önlemin üç yıl süreyle uzatılmasına oy birliğiyle karar verdi. Önlem, aynı gün yayımlanan 12117 sayılı Cumhurbaşkanı Kararı ile 13 Aralık 2026'da uygulanmaya başlıyor.",
    "Ek mali yükümlülük gümrük vergileri ve diğer mali yükümlülüklerden ayrı tahsil edilecek ve genel bütçeye gelir kaydedilecek. Tescil, tahakkuk, tahsil, geri verme, takip ve teminatta gümrük vergilerine ilişkin usuller uygulanacak.",
    "Kararla, aralarında Rusya, Brezilya, Mısır, İran, Pakistan, Vietnam, Tayland, Kazakistan ve Güney Afrika'nın da bulunduğu yaklaşık 140 ülke ve gümrük bölgesi menşeli ürünler için her uygulama döneminde toplam 10.926 ton tarife kontenjanı açıldı; tek bir ülke ya da gümrük bölgesine bir dönemde en çok 3.642 ton verilebilecek. Kurul, DTÖ Korunma Önlemleri Anlaşması uyarınca gelişmekte olan ülkelere muafiyet tanınmasını da kararlaştırdı. Kontenjanın kullanım usul ve esasları Ticaret Bakanlığı tebliğiyle belirlenecek.",
    "Ekotürk'ün aktardığına göre soruşturma SASA Polyester'in başvurusu üzerine yürütüldü; Koza Polyester başvuruya destek verdi."
  ],
  tbl: { cap: "Ek mali yükümlülük (ABD doları/kg)", h: ["Dönem", "Tutar"], r: [
    ["13 Aralık 2026 – 12 Aralık 2027", "0,048"],
    ["13 Aralık 2027 – 12 Aralık 2028", "0,046"],
    ["13 Aralık 2028 – 12 Aralık 2029", "0,044"]] },
  who: ["PET cips ithalatçıları", "PET cipsi girdi olarak kullanan üreticiler", "Gümrük müşavirleri"],
  todo: ["GTİP 3907.69.00.00.00 kapsamındaki PET cips ithalatında 13 Aralık 2026'dan itibaren kilogram başına 0,048 dolar ek mali yükümlülüğü maliyet hesabına katın", "Kontenjan listesindeki bir ülke menşeli ithalat yapacaksanız Ticaret Bakanlığı'nın yayımlayacağı kullanım usul ve esaslarını takip edin"],
  dates: [["2026-07-11", "Uzatma soruşturmasının açılması"], ["2026-12-11", "Yayım"], ["2026-12-13", "Önlemin uygulanmaya başlaması"], ["2029-12-12", "Üçüncü dönemin sonu"]],
  src: [["Müşavirler Kulübü, tebliğ metni", "https://musavirlerkulubu.com.tr/mevzuat/ithalatta-korunma-onlemlerine-iliskin-teblig-no-20267-nviyY"], ["Bloomberg HT, 11.12.2026 Resmî Gazete içindekiler", "https://www.bloomberght.com/resmi-gazete-de-bugun-11122026-3797387"], ["Ekonomim, 11.12.2026", "https://www.ekonomim.com/ekonomi/pet-cips-ithalatina-uc-yil-sureyle-ek-vergi-getirildi-haberi-936826"], ["CNBC-e, 11.12.2026", "https://www.cnbce.com/haberler/pet-cips-ithalatina-3-yil-daha-koruma-onlemi-ton-basina-ek-maliyet-uygulanacak-h43780"], ["Gazete Memur, 11.12.2026", "https://gazetememur.com/ekonomi/resmi-gazetede-yayimlandi-pet-cips-ithalatina-3-yil-ek-vergi,baiEyV331E-Xfoa0u-pH9g"], ["Ekotürk, 11.12.2026", "https://www.ekoturk.com/ekonomi-verileri/resmi-gazetede-bugun-ithalat-idari-para-cezalari-ve-atama-kararlari"]] },

{ id: "motorlu-arac-sigortasi-hasar-tazminat", d: "2026-12-11", kind: "m", cat: ["finans", "lojistik"], imp: "usul",
  kurum: "SEDDK", tur: "Yönetmelik", rg: "33457", yur: "Yayım günü; bazı hükümler 6 ay sonra",
  title: "Trafik sigortası ve kaskoda hasar dosyası ihbarı izleyen ilk iş günü açılacak",
  spot: "SEDDK'nın Motorlu Araç Sigortalarında Hasar ve Tazminat İşlemlerine İlişkin Yönetmeliği yayımlandı. Belgeler ilk başvuruda topluca istenecek, nakit tazminat KDV dahil ve kural olarak tek seferde ödenecek; tam hasarlı aracın tazminatı satış ya da ihaleye bağlanamayacak.",
  key: { kv: "1 iş günü", ks: "Hasar ihbarından sonra dosyanın açılması gereken süre" },
  body: [
    "Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumu'nun hazırladığı yönetmelik zorunlu trafik sigortası, ihtiyari mali sorumluluk sigortası ve kaskoyu, ayrıca Güvence Hesabı'nın trafik işlemleri ile Türkiye Motorlu Taşıt Bürosu'nun Yeşil Kart işlemlerini kapsıyor. Sigorta şirketleri hasar dosyasını ihbarı izleyen ilk iş günü içinde, Sigorta Bilgi ve Gözetim Merkezi'nden alınan referans numarasıyla açacak; acenteye yapılan ihbarlar aynı gün şirkete iletilecek ve şirketler 7 gün 24 saat ulaşılabilen bir çağrı merkezi kuracak.",
    "Gerekli belgeler ilk başvuruda ve topluca istenecek; sonradan istenen belgenin gerekçesi kayda geçirilecek, hasar ve tazminatla ilgisi olmayan belge istenemeyecek. Belge taleplerini zamana yayarak ödemeyi geciktirmek iyi niyet kurallarına aykırı sayılacak. Reasürörün incelemesi ya da görüşü, ödemeyi mevzuattaki sürelerin ötesine taşımak için gerekçe olamayacak.",
    "Nakit tazminat KDV dahil tutar üzerinden ve kural olarak tek seferde ödenecek; tazminatta indirim yapılırsa gerekçesi ve hukuki dayanağı hak sahibine yazılı bildirilecek. Onarılamayan araçta hasar tarihindeki rayiç değer ödenecek. Hak sahibi aracı kendisinde bırakmaya ya da satış, ihale veya sovtaj işlemlerini yürütmeye zorlanamayacak; tazminat aracın satılmasına veya ihalenin tamamlanmasına bağlanamayacak ve ihaleyi yürüten kuruluşlar hak sahibinden hizmet bedeli ya da komisyon isteyemeyecek.",
    "Hükümlerin çoğu yayım günü yürürlüğe girdi. Kayıt sistemi, bilgi işlem altyapısı ve çağrı merkezi ile bazı belge ve raporlama hükümleri yayımdan 6 ay sonra uygulanacak. Hasar ve tazminat belgeleri en az 10 yıl saklanacak."
  ],
  who: ["Araç sahipleri ve filo işletmeleri", "Nakliye ve lojistik şirketleri", "Sigorta şirketleri ve acenteler", "Eksperler"],
  todo: ["Hasar ihbarından sonra size bildirilen dosya numarasını saklayın ve dosyanın durumunu sigorta şirketinin internet sitesinden ya da mobil uygulamasından izleyin", "Tazminattan indirim yapılırsa gerekçesinin ve hukuki dayanağının yazılı bildirildiğini kontrol edin"],
  dates: [["2026-12-11", "Yayım ve hükümlerin çoğunun yürürlüğü"], ["2027-06-11", "Kayıt sistemi, çağrı merkezi ve bazı raporlama hükümlerinin yürürlüğü"]],
  src: [["Alomaliye, yönetmelik metni", "https://www.alomaliye.com/2026/12/11/motorlu-arac-sigortalarinda-hasar-ve-tazminat-islemlerine-iliskin-yonetmelik/"], ["Müşavirler Kulübü, yönetmelik metni", "https://musavirlerkulubu.com.tr/mevzuat/motorlu-arac-sigortalarinda-hasar-ve-tazminat-islemlerine-iliskin-yonetmelik-mXRp7"], ["CNBC-e, 11.12.2026", "https://www.cnbce.com/otomotiv/arac-sahipleri-dikkat-trafik-sigortasi-ve-kaskoda-yeni-donem-hasar-odemelerinde-kurallar-degisti-g43777"], ["Ekotürk, 11.12.2026", "https://www.ekoturk.com/ekonomi-verileri/resmi-gazetede-bugun-ithalat-idari-para-cezalari-ve-atama-kararlari"]] },

{ id: "lisansli-depoculuk-cezalari-2027", d: "2026-12-11", kind: "m", cat: ["depolama", "denetim"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ", rg: "33457", yur: "1 Ocak 2027",
  title: "Lisanslı depoculuk cezaları 2027'de %27,83 artıyor; üst sınır 2.308.836 TL",
  spot: "Ticaret Bakanlığı, Tarım Ürünleri Lisanslı Depoculuk Kanunu'ndaki idari para cezalarını 2027 için %27,83 artırdı. Kayıt ve defter ihlallerinde ceza 113.764 TL, diğer ihlallerde 461.766 TL ile 2.308.836 TL arasında olacak.",
  key: { kv: "2.308.836 TL", ks: "Lisanslı depoculuk ihlallerinde 2027'deki en yüksek ceza" },
  body: [
    "5300 sayılı Tarım Ürünleri Lisanslı Depoculuk Kanunu'nun 34. maddesine göre 2027 yılında uygulanacak idari para cezalarına ilişkin tebliğ 11 Aralık'ta yayımlandı. Tutarlar, 599 Sıra No.lu VUK Genel Tebliği ile 2026 için belirlenen %27,83 yeniden değerleme oranıyla artırıldı ve 1 Ocak ile 31 Aralık 2027 arasında uygulanacak.",
    "Zorunlu kayıt ve defterlerin tutulması, noter tasdiki ve belgelerin saklanmasına ilişkin ihlallerde ceza 113.764 TL. Tarife dışı ya da tarifeyi aşan ücret alınması, mevzuata aykırı kesinti, ürün senedi ve teslim yükümlülüklerinin ihlali, müşteriler arasında ayrım yapılması ile depolama, tartım, analiz, sınıflandırma, numune ve ekipman kontrollerine ilişkin ihlallerde ceza 461.766 TL ile 2.308.836 TL arasında belirlenecek."
  ],
  tbl: { cap: "2027 idari para cezaları", h: ["İhlal", "Ceza"], r: [
    ["Kayıt ve defter tutma, noter tasdiki ve belge saklama", "113.764 TL"],
    ["Ücret tarifesi, kesinti, ürün senedi, teslim ve müşteriler arasında ayrım", "461.766 – 2.308.836 TL"],
    ["Depolama, tartım, analiz, sınıflandırma, numune ve ekipman kontrolleri", "461.766 – 2.308.836 TL"]] },
  who: ["Lisanslı depo işletmeleri", "Lisanslı depolarda ürün saklayan üreticiler ve tüccarlar"],
  todo: ["Zorunlu kayıt ve defterleri tutun, noter tasdiklerini yaptırın ve belgeleri saklayın", "Depolama ücretlerini onaylı tarifenin üzerine çıkarmayın"],
  dates: [["2026-12-11", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Bloomberg HT, 11.12.2026", "https://www.bloomberght.com/tarim-urunleri-lisansli-depoculugunda-para-cezalari-artirildi-3797383"], ["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/11/lisansli-depoculuk-kanununun-34-uncu-maddesi-2027-yili-idari-para-cezalari/"], ["Müşavirler Kulübü, tebliğ metni", "https://musavirlerkulubu.com.tr/mevzuat/5300-sayili-tarim-urunleri-lisansli-depoculuk-kanununun-34-uncu-maddesine-gore-2027-yilinda-uygulanacak-olan-idari-para-cezalarina-iliskin-teblig-p9Y7C"]] },

{ id: "rekabet-ceza-alt-siniri-2027", d: "2026-12-11", kind: "m", cat: ["denetim"], imp: "yuk",
  kurum: "Rekabet Kurumu", tur: "Tebliğ 2027/1", rg: "33457", yur: "1 Ocak 2027",
  title: "Rekabet Kanunu'ndaki idari para cezasının alt sınırı 2027'de 386.666,40 TL oldu",
  spot: "Rekabet Kurumu, 4054 sayılı Kanun'un 16. maddesinde öngörülen idari para cezasının alt sınırını yeniden değerleme oranı olan %27,83 oranında artırdı. Yeni alt sınır 1 Ocak – 31 Aralık 2027 döneminde uygulanacak.",
  key: { kv: "386.666,40 TL", ks: "Rekabet Kanunu'ndaki idari para cezası alt sınırı, 2027" },
  body: [
    "4054 sayılı Rekabetin Korunması Hakkında Kanun'un 16. maddesinde öngörülen idari para cezası alt sınırının 31 Aralık 2027'ye kadar geçerli olmak üzere artırılmasına ilişkin 2027/1 sayılı Tebliğ 11 Aralık'ta yayımlandı. Alt sınır, 599 Sıra No.lu VUK Genel Tebliği ile 2026 için belirlenen %27,83 yeniden değerleme oranıyla artırılarak 386.666,40 TL'ye çıkarıldı.",
    "Yeni tutar 1 Ocak 2027'de yürürlüğe girecek ve yıl sonuna kadar uygulanacak. Tebliği Rekabet Kurumu Başkanı yürütecek."
  ],
  who: ["Şirketler ve teşebbüs birlikleri", "Hukuk ve uyum birimleri"],
  dates: [["2026-12-11", "Yayım"], ["2027-01-01", "Yürürlük"], ["2027-12-31", "Geçerlilik süresinin sonu"]],
  src: [["Bloomberg HT, 11.12.2026", "https://www.bloomberght.com/rekabet-cezalarinin-alt-siniri-artirildi-3797381"], ["CNBC-e, 11.12.2026", "https://www.cnbce.com/haberler/rekabet-cezalarinda-alt-sinir-386-bin-tlyi-asti-2027-yili-tarifesi-belli-oldu-h43779"], ["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/11/rekabetin-korunmasi-hakkinda-kanunun-16-nci-maddesi-birinci-fikrasi-2027-ipc/"]] },

{ id: "gemi-atik-alim-ucretleri", d: "2026-12-11", kind: "m", cat: ["lojistik"], imp: "usul",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Tebliğ", rg: "33457", yur: "Yayım günü",
  title: "Limanlarda gemilerden atık alım ücretleri yenilendi; sabit ücret 120 ile 1.080 avro",
  spot: "Gemilerden atık alımında uygulanacak ücret ve esasları belirleyen yeni tebliğ 2009 tarihli tebliğin yerini aldı. Gemi büyüklüğüne göre sabit ücret üst sınırı 120 ile 1.080 avro arasında; açıkta alımda %40, mesai saatleri dışında %25 artış uygulanacak.",
  key: { kv: "120 – 1.080 €", ks: "Gemi büyüklüğüne (GRT) göre sabit atık alım ücreti üst sınırı" },
  body: [
    "Gemilerden Atık Alınması ve Atıkların Kontrolü Yönetmeliği uyarınca atık alım hizmetlerinde uygulanacak ücretler ve esaslar hakkındaki tebliğ 11 Aralık'ta yayımlanarak yürürlüğe girdi ve 2009/3 sayılı tebliği yürürlükten kaldırdı. Tebliğdeki ücretler üst sınır; tarifede olmayan atıkların ücreti taraflarca belirlenecek, anlaşmazlıkta valiliğin belirlediği ücret uygulanacak.",
    "Sabit ücret, gemi büyüklüğüne göre 1.000 GRT'ye kadar 120 avro, 60.001 GRT ve üzerinde 1.080 avro. Sabit ücretle teslim edilebilen miktar aşıldığında metreküp başına slopta 10, kirli balastta 3, sintine suyu, slaç ve atık yağda 70, evsel atık suda 30, MARPOL Ek-V kapsamındaki atıklarda 35 avro alınacak. Mavi Kart kapsamındaki deniz araçlarında metreküp başına ücret evsel atık suda 9,75, katı atıkta 16,25, sintine suyu, slaç ve atık yağda 22,75 avro.",
    "Açıkta yapılan alımda ücretler %40, mesai saatleri dışında, hafta sonu ve resmî tatillerde sabit ücret dışındaki tarifeler %25 artırılacak. Ücret, gemi limandan ayrılmadan banka aracılığıyla ödenecek; TL ile ödemede ödeme günündeki TCMB efektif döviz satış kuru esas alınacak. Devlete ait ve ticari amaçla kullanılmayan gemilerden atık alım ücreti alınmayacak."
  ],
  tbl: { cap: "Sabit ücret üst sınırları (avro)", h: ["Gemi büyüklüğü (GRT)", "Sabit ücret"], r: [
    ["1.000'e kadar", "120"], ["1.001 – 5.000", "210"], ["5.001 – 10.000", "315"], ["10.001 – 15.000", "375"], ["15.001 – 20.000", "450"],
    ["20.001 – 25.000", "560"], ["25.001 – 35.000", "600"], ["35.001 – 60.000", "810"], ["60.001 ve üzeri", "1.080"]] },
  who: ["Armatörler ve gemi işletmecileri", "Gemi acenteleri", "Atık alım tesisi işletmecileri"],
  todo: ["Atık alım ücretini gemi limandan ayrılmadan önce banka aracılığıyla ödeyin"],
  dates: [["2026-12-11", "Yayım ve yürürlük"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/11/gemilerden-atik-alim-hizmetlerinde-ucretler-ve-uygulama-esaslari-tebligi/"], ["7deniz Haber, ücret tarifesi", "https://www.7deniz.net/gemilerde-atik-yonetimi-icin-yeni-donem-basladi"], ["Yeşil Haber, ücret tarifesi", "https://yesilhaber.net/gemi-atik-alim-tarifesi-mavi-kart/"]] },

{ id: "ekim-2026-cari-denge", d: "2026-12-11", kind: "g", cat: ["finans", "distic"], imp: "bilgi",
  kurum: "TCMB", tur: "Ödemeler dengesi verisi", rg: null, yur: "11 Aralık 2026",
  title: "Cari denge ekimde 1 milyar 43 milyon dolar fazla verdi; yıllık açık 38,4 milyar dolar",
  spot: "Merkez Bankası'nın ekim ayı ödemeler dengesi verilerine göre cari işlemler hesabı 1 milyar 43 milyon dolar fazla verdi. Altın ve enerji hariç fazla 8 milyar 151 milyon dolar oldu; son 12 aylık cari açık 38,4 milyar dolar.",
  key: { kv: "1,04 mlr $", ks: "Ekim 2026 cari işlemler fazlası" },
  body: [
    "Ödemeler dengesi tanımlı dış ticaret açığı ekimde 5 milyar 220 milyon dolar, son 12 ayda 76,1 milyar dolar oldu. Hizmetler kaleminden net giriş 8 milyar 545 milyon dolar; seyahatten 5 milyar 948 milyon, taşımacılıktan 3 milyar 104 milyon dolar net gelir elde edildi. Son 12 aylık hizmetler fazlası 66,8 milyar dolar.",
    "Doğrudan yatırımlarda ekimde 135 milyon dolar net giriş, portföy yatırımlarında 2 milyar 242 milyon dolar net çıkış görüldü. Resmî rezervler ekimde 2 milyar 636 milyon dolar azaldı."
  ],
  tbl: { cap: "Ekim 2026 ödemeler dengesi", h: ["Kalem", "Ekim 2026", "Son 12 ay"], r: [
    ["Cari denge", "1,043 milyar $ fazla", "38,4 milyar $ açık"],
    ["Altın ve enerji hariç cari denge", "8,151 milyar $ fazla", "–"],
    ["Dış ticaret dengesi", "5,220 milyar $ açık", "76,1 milyar $ açık"],
    ["Hizmetler", "8,545 milyar $ net giriş", "66,8 milyar $ fazla"]] },
  who: ["İhracatçılar ve ithalatçılar", "Şirketlerin finans birimleri"],
  todo: [],
  dates: [["2026-12-11", "Veri açıklaması"]],
  src: [["Forbes Türkiye, 11.12.2026", "https://www.forbes.com.tr/ekonomi/tcmb-acikladi-ekimde-cari-fazla-1-milyar-43-milyon-dolar-oldu"], ["CNBC-e, 11.12.2026", "https://www.cnbce.com/veriler/cari-dengede-ust-uste-4-fazla-merkez-bankasi-ekim-verisini-duyurdu-h43801"], ["Alomaliye, 11.12.2026", "https://www.alomaliye.com/2026/12/11/ekimde-cari-fazla-1-milyar-dolari-asti/"]] },

{ id: "gana-tema-limani-konteyner-teslimi", d: "2026-12-11", kind: "d", cat: ["lojistik", "distic"], imp: "bilgi",
  kurum: "Güneydoğu Anadolu İhracatçı Birlikleri", tur: "Birlik duyurusu", rg: null, yur: "1 Aralık 2026",
  title: "Gana'nın Tema Limanı'nda konteyner, orijinal konşimento olmadan teslim edilebilecek",
  spot: "Gana Maliye Bakanlığı'nın geçici önlemleriyle 1 Aralık'tan itibaren gümrük işlemi biten konteynerlerin tesliminde orijinal konşimento ibrazı şart olmaktan çıktı. İhracatçı birliği, bedeli teslimden sonra alınacak satışlarda tahsilat riskine dikkat çekiyor.",
  key: { kv: "1 Aralık 2026", ks: "Yeni teslim uygulamasının başlangıcı" },
  body: [
    "Güneydoğu Anadolu İhracatçı Birlikleri, denizcilik şirketlerinden aldığı bilgiyi 11 Aralık'ta üyeleriyle paylaştı. Limanlardaki yoğunluğu azaltmak için alınan önlemlere göre hat acentesinin ordino düzenlemesi, orijinal konşimentonun ibrazı ve taşıyıcının kendi teslim işlemlerini tamamlaması zorunlu değil.",
    "Mal, bedeli ödenmeden alıcıya teslim edilebileceği için orijinal konşimentoyu elde tutmak tek başına yeterli güvence sağlamayabilir. Uygulamanın 1 Aralık'ta yolda olan yüklere nasıl uygulanacağı henüz netleşmedi."
  ],
  who: ["Gana'ya deniz yoluyla ihracat yapanlar", "Vesaik karşılığı ya da vadeli satış yapan ihracatçılar", "Taşıma işleri organizatörleri"],
  todo: ["Yola çıkmış olanlar dahil Gana'ya açık sevkiyatlarınızı gözden geçirin", "Tahsil edilmemiş ihracat bedellerini alıcıdan bir an önce tahsil etmeye çalışın", "Yeni yüklemelerden önce ödeme şekli ile teslim ve belge düzenini bankanız ve alıcıyla yeniden değerlendirin"],
  dates: [["2026-12-01", "Uygulamanın başlangıcı"], ["2026-12-11", "GAİB duyurusu"]],
  src: [["GAİB duyurusu, 11.12.2026", "https://gaib.org.tr/tr/duyurular/ganaya-tema-limani-yapilan-ihracatlarda-konteyner-teslimine-iliskin-yeni-uygulama-9371.html"]] },

{ id: "kayda-bagli-yumurta-sut-krema", d: "2026-12-11", kind: "d", cat: ["distic", "gumruk"], imp: "usul",
  kurum: "Orta Anadolu İhracatçı Birlikleri", tur: "Sirküler 12149", rg: null, yur: "11 Aralık 2026 (sirküler tarihi)",
  title: "Sofralık yumurta ile süt ve krema ihracatında kayıt uygulaması değişti",
  spot: "Orta Anadolu İhracatçı Birlikleri, ihracı kayda bağlı sofralık yumurta ile süt ve krema ürünlerinde kayıt usulünün değiştiğini duyurdu. Sirkülerlerde yeni usulün ayrıntısı verilmiyor; firmalar Birliğin Kayda Bağlı İhracat Şubesi'ne yönlendiriliyor.",
  key: { kv: "0407.21", ks: "Sofralık yumurtanın tarife pozisyonu; süt ve kremada 0402" },
  body: [
    "Sofralık yumurta (GTİP 0407.21.00.00.00) Temmuz 2025'te İhracı Kayda Bağlı Mallar Listesi'ne alınmıştı. Bu üründe koordinatör birlik olan Orta Anadolu İhracatçı Birlikleri Genel Sekreterliği, kayıt işlemlerini tek başına yapıyor.",
    "Süt ve kremada değişiklik 0402.91, 0402.99 ve 0402.29.11.00.00 tarife kodlarındaki konsantre edilmiş ya da şeker ve diğer tatlandırıcı eklenmiş ürünleri kapsıyor. Bu ürünler Mart 2023'ten beri kayda bağlı listede.",
    "Bilgi için Kayda Bağlı İhracat Şubesi: 0312 447 27 40 (dahili 1403, 1404, 1405, 1408); WhatsApp hattı 0534 592 04 12."
  ],
  who: ["Yumurta ihracatçıları", "Süt ve süt ürünleri ihracatçıları", "Gümrük müşavirleri"],
  todo: ["İhracattan önce güncel kayıt usulünü Orta Anadolu İhracatçı Birlikleri Kayda Bağlı İhracat Şubesi'nden öğrenin"],
  warn: "Duyurular değişikliğin ayrıntısını içermiyor; eski usule göre hazırlanan başvurular için önce Birlikten bilgi alın.",
  dates: [["2026-12-10", "Süt ve krema duyurusu"], ["2026-12-11", "Sofralık yumurta sirküleri"]],
  src: [["OAİB sirküleri, sofralık yumurta, 11.12.2026", "https://oaib.org.tr/Uploads/Sirkuler/2026948-12149.pdf"], ["GAİB duyurusu, sofralık yumurta, 15.12.2026", "https://gaib.org.tr/tr/duyurular/kayda-bagli-ihracat-sofralik-yumurta-ihracati-9381.html"], ["GAİB duyurusu, süt ve krema, 10.12.2026", "https://gaib.org.tr/tr/duyurular/kayda-bagli-ihracat-sut-ve-krema-9369.html"]] },

/* ───────── 12 ARALIK ───────── */
{ id: "danistay-ortak-sorumlulugu-kanun-yararina-bozma", d: "2026-12-12", kind: "d", cat: ["vergi", "muhasebe"], imp: "bilgi",
  kurum: "Danıştay", tur: "Kanun yararına bozma kararı", rg: "33458", yur: "Yayım günü",
  title: "Danıştay: Ortağa gidilmeden önce şirket borcu usulüne uygun kesinleşmeli",
  spot: "Danıştay Yedinci Dairesi, limited şirketten tahsil edilemeyen vergi için ortağa gönderilen ödeme emirlerini hukuka uygun bulan vergi mahkemesi kararını kanun yararına bozdu. Ortağın sorumlu tutulabilmesi için borcun önce şirket adına kesinleşmesi ve şirketten tahsil edilemediğinin somut olarak ortaya konması gerekiyor.",
  key: { kv: "2 şart", ks: "Borç şirket adına usulüne uygun kesinleşmeli ve şirketten tahsil edilemediği somut olarak gösterilmeli" },
  body: [
    "Danıştay Başsavcısının istemi üzerine verilen karar 30 Eylül 2026'da oy birliğiyle alındı (E. 2026/2648, K. 2026/3181) ve 12 Aralık 2026 tarihli, 33458 sayılı Resmî Gazete'de yayımlandı. Bozulan karar İzmir 3. Vergi Mahkemesinin 15 Ocak 2026 tarihli kararı; İzmir Bölge İdare Mahkemesi 3. Vergi Dava Dairesi istinaf başvurusunu incelemeksizin reddetmişti.",
    "Olayda İzmir'deki bir limited şirketin dört aracına ait 2020–2024 yılları motorlu taşıtlar vergisi ile 2023 yılı ek motorlu taşıtlar vergisi şirketten tahsil edilemeyince, şirketin yüzde 50 hissesine sahip ortağı adına ödeme emirleri düzenlendi. Vergi mahkemesi ortağın açtığı davayı reddetmişti.",
    "Daire, şirkete düzenlenen 11 ödeme emrinden 8'inin şirketin 31 Aralık 2010'da resen terk edildiği gerekçesiyle tebliğe çıkarılmadığını, kalan 3'ünün tebliğ alındılarının ise dosyaya sunulmadığını belirledi ve tebligat araştırması yapılmadan ortak hakkındaki takibin hukuka uygun sayılmasını yerinde bulmadı. Kanun yararına bozma, kesinleşmiş mahkeme hükmünün hukuki sonuçlarını ortadan kaldırmıyor."
  ],
  who: ["Limited şirket ortakları", "Mali müşavirler ve vergi avukatları", "Vergi daireleri"],
  todo: ["Şirket borcu nedeniyle ortak sıfatıyla ödeme emri alırsanız borcun önce şirket adına usulüne uygun tebliğ edilip kesinleştiğini ve şirketten tahsil edilemediğinin ortaya konduğunu kontrol edin"],
  dates: [["2026-01-15", "İzmir 3. Vergi Mahkemesi kararı"], ["2026-09-30", "Danıştay kararı"], ["2026-12-12", "Resmî Gazete'de yayım"]],
  src: [["ABC Hukuk, karar ayrıntıları", "https://www.abchukuk.com/index.php/2026/12/11/vergide-emsal-karar-danistaydan-limited-sirket-ortaklarini-ilgilendiren-onemli-karar/"], ["Ekotürk, 12.12.2026 Resmî Gazete özeti", "https://www.ekoturk.com/gundem/resmi-gazetede-bugun-enerji-saglik-ve-egitimde-yeni-duzenlemeler"], ["Gazeteniz Olsun, 12.12.2026", "https://www.gazetenizolsun.com/12-aralik-resm-gazete-kararlari-okul-guvenligi-sgk-enerji-sehit-aileleri-ve-gazileri-ilgilendiren-duzenleme/703747"], ["Bloomberg HT, 12.12.2026 Resmî Gazete içindekiler", "https://www.bloomberght.com/resmi-gazete-de-bugun-12122026-3797525"]] },

{ id: "simsek-vergi-harc-artisi-enflasyon-hedefi", d: "2026-12-12", kind: "g", cat: ["vergi"], imp: "bilgi",
  kurum: "Hazine ve Maliye Bakanlığı", tur: "TBMM bütçe görüşmelerinde açıklama", rg: null, yur: "12 Aralık 2026",
  title: "Şimşek: 2027'de vergi ve harç artışlarında enflasyon hedefleri esas alınabilir",
  spot: "Hazine ve Maliye Bakanı Mehmet Şimşek, 2027'de vergi ve harç güncellemesinin %27,83'lük yeniden değerleme oranı yerine enflasyon hedefleri dikkate alınarak yapılmasını bütçe imkânları çerçevesinde değerlendireceklerini söyledi. Henüz bir karar, oran ya da tarih açıklanmadı.",
  key: { kv: "%27,83", ks: "Yeniden değerleme oranı; yerine enflasyon hedeflerinin esas alınması değerlendiriliyor" },
  body: [
    "Şimşek açıklamayı 12 Aralık akşamı TBMM Genel Kurulu'nda Hazine ve Maliye Bakanlığı'nın 2027 bütçesi görüşülürken yaptı. Bakan, vergi ve harç artışının yeniden değerleme oranı yerine enflasyon hedefleri dikkate alınarak yapılmasının değerlendirildiğini söyledi; bir oran ya da tarih vermedi.",
    "Harçlar Kanunu'na göre maktu harçlar her yıl başında yeniden değerleme oranında artıyor; Cumhurbaşkanı maktu harçlarda ve motorlu taşıtlar vergisinde farklı bir oran belirleyebiliyor. 2027 artışlarında esas alınacak oran, 599 Sıra No.lu VUK Genel Tebliği ile %27,83 olarak ilan edildi. Endeks24'e göre 2026'da bu yetkiyle artış, 10783 sayılı Cumhurbaşkanı Kararı ile %18,95 olarak uygulanmıştı.",
    "Şimşek aynı konuşmada 2026 sonunda enflasyonun %29,5 olmasını, 2027'de %21'e gerilemesini beklediklerini söyledi."
  ],
  who: ["Mükellefler", "Mali müşavirler", "Araç sahipleri", "Pasaport ve ehliyet harcı ödeyenler"],
  todo: [],
  dates: [["2026-12-12", "Açıklama"]],
  src: [["Endeks24, 12.12.2026", "https://www.endeks24.com/vergi-ve-harc-zamminda-yuzde-27-83-yerine-enflasyon-hedefi-degerlendiriliyor"], ["Milli Gazete, 12.12.2026", "https://www.milligazete.com.tr/vergii-ve-harclara-zam-yolda-bakan-simsek-yeni-artis-yontemini-duyurdu"], ["Haberler.com, 12.12.2026", "https://www.haberler.com/haberler/vergi-ve-harclara-zamda-koklu-degisim-yolda-bakan-20519929-haberi/"]] },

/* ───────── 13 ARALIK ───────── */
{ id: "bira-otv-asgari-maktu-aralik-2026", d: "2026-12-13", kind: "m", cat: ["vergi"], imp: "yuk",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 12129", rg: "33459", yur: "Yayım günü",
  title: "Birada asgari maktu ÖTV %23 artışla 17,8270 TL oldu; %63 oran değişmedi",
  spot: "Malttan üretilen biralarda asgari maktu ÖTV tutarı 14,4937 TL'den 17,8270 TL'ye çıkarıldı. 12129 sayılı Cumhurbaşkanı Kararı 13 Aralık'ta yayımlanarak yürürlüğe girdi; %63'lük vergi oranı aynı kaldı.",
  key: { old: "14,4937 TL", neu: "17,8270 TL", ks: "Malttan üretilen biralarda asgari maktu ÖTV tutarı" },
  body: [
    "12 Aralık 2026 tarihli 12129 sayılı Cumhurbaşkanı Kararı, 4760 sayılı Özel Tüketim Vergisi Kanunu'nun 12. maddesine dayanılarak (III) sayılı listenin (A) cetvelinde GTİP 2203.00 altında yer alan malttan üretilen biraların asgari maktu vergi tutarını yeniden belirledi. Karar 13 Aralık 2026 tarihli, 33459 sayılı Resmî Gazete'de yayımlandı ve aynı gün yürürlüğe girdi.",
    "Asgari maktu tutar, 3 Temmuz 2026'dan beri uygulanan 14,4937 TL'den 17,8270 TL'ye çıktı; artış yaklaşık %23. Vergi oranı %63'te kaldı. Şarap, rakı, viski ve alkolsüz bira için bir değişiklik yapılmadı.",
    "Üretici ve ithalatçı, %63 oranla hesaplanan vergi ile asgari maktu tutara göre hesaplanan vergiden yüksek olanı öder. Endeks24'ün hesabına göre %5 alkollü 50 cl'lik bir birada asgari ÖTV 36,23 TL'den 44,57 TL'ye çıkıyor (KDV hariç)."
  ],
  who: ["Bira üreticileri ve ithalatçıları", "Alkollü içki dağıtıcıları ve satıcıları"],
  todo: ["13 Aralık 2026'dan itibaren bira teslim ve ithalatında ÖTV'yi %63 oranla hesaplanan vergi ile 17,8270 TL'lik yeni asgari maktu tutara göre hesaplanan vergiden yüksek olanı esas alarak hesaplayın"],
  dates: [["2026-07-03", "Önceki tutarın (14,4937 TL) uygulanmaya başlaması"], ["2026-12-13", "Yayım ve yürürlük"]],
  src: [["Alomaliye, karar metni", "https://www.alomaliye.com/2026/12/13/bazi-mallarda-asgari-maktu-otv-tutari-yeniden-belirlendi-karar-sayisi-12129/"], ["NTV Para (AA), 13.12.2026", "https://www.ntv.com.tr/ntvpara/biraya-otv-artirildi-1755241"], ["Endeks24, 13.12.2026", "https://www.endeks24.com/birada-asgari-maktu-otv-yuzde-23-artisla-17-8270-liraya-cikti"], ["Ekonomim, 13.12.2026", "https://www.ekonomim.com/ekonomi/biraya-zam-yolda-asgari-maktu-otv-tutari-artirildi-haberi-937193"]] },

{ id: "bm-malvarligi-listesi-12128", d: "2026-12-13", kind: "m", cat: ["denetim", "finans"], imp: "usul",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 12128", rg: "33459", yur: "Yayım günü",
  title: "BM yaptırım listesinde DEAŞ ve El Kaide bağlantılı 10 kişinin bilgileri güncellendi",
  spot: "BM Güvenlik Konseyi kararlarına dayanan malvarlığı dondurma listesinde 10 kişinin ad, doğum, adres, uyruk ve belge bilgileri değiştirildi. Değişiklik mevcut kayıtların güncellenmesiyle sınırlı.",
  key: { kv: "10 kişi", ks: "Listede bilgileri güncellenen gerçek kişi sayısı" },
  body: [
    "12 Aralık 2026 tarihli 12128 sayılı Cumhurbaşkanı Kararı ile BM Güvenlik Konseyi'nin 1267, 1988, 1989 ve 2253 sayılı kararları kapsamındaki kişi ve kuruluşların malvarlıklarının dondurulmasına ilişkin 2013/5428 sayılı Bakanlar Kurulu Kararı'nın eki (1) sayılı listede değişiklik yapıldı. Karar 13 Aralık 2026 tarihli, 33459 sayılı Resmî Gazete'de yayımlandı.",
    "Değişiklik, listenin DEAŞ ve El Kaide ile bağlantılı gerçek kişiler bölümündeki 10 kaydı kapsıyor; ad yazımı, bilinen diğer adlar, doğum yeri ve tarihi, adres, uyruk, pasaport ve seyahat belgesi bilgileri güncellendi. Karar 6415 sayılı Terörizmin Finansmanının Önlenmesi Hakkında Kanun'a dayanıyor ve yayım günü yürürlüğe girdi; karara karşı yayımı izleyen 60 gün içinde Danıştay'da dava açılabiliyor."
  ],
  who: ["Bankalar ve ödeme kuruluşları", "MASAK yükümlüleri", "Dış ticaret şirketleri"],
  todo: [],
  dates: [["2026-12-13", "Yayım ve yürürlük"]],
  src: [["Gündem Atlas, 13.12.2026", "https://www.gundematlas.com/turkiye/bm-yaptirim-listesindeki-10-kisinin-bilgileri-guncellendi/21400"], ["Türkgün, 13.12.2026 Resmî Gazete", "https://www.turkgun.com/gundem/resmi-gazete-bugun-13-aralik-2026-kararlari-yayimlandi/425542"], ["Ekotürk, 13.12.2026", "https://www.ekoturk.com/ekonomi-verileri/resmi-gazetede-bugun"]] },

/* ───────── 14 ARALIK ───────── */
{ id: "diib-kasim-2026-listeleri", d: "2026-12-14", kind: "d", cat: ["distic", "gumruk"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ (listeler)", rg: "33460", yur: "Yayım günü",
  title: "Kasımda 604 dahilde işleme izin belgesi düzenlendi; listeler Resmî Gazete'de",
  spot: "Ticaret Bakanlığı'nın Kasım 2026'da düzenlediği 604 dahilde işleme izin belgesi (D1), 20 yurt içi satış ve teslim belgesi (D3) ve 2 hariçte işleme izin belgesi (H1) ile iptal edilen belgelerin listeleri yayımlandı.",
  key: { kv: "604", ks: "Kasım 2026'da düzenlenen dahilde işleme izin belgesi (D1)" },
  body: [
    "Listeler 14 Aralık 2026 tarihli, 33460 sayılı Resmî Gazete'nin tebliğler bölümünde beş ayrı tebliğ olarak yer aldı: D1, D3 ve H1 belgeleri ile firma talebiyle ve resen iptal edilen dahilde işleme izin belgeleri. Listelerde firma unvanları, belge numaraları ve tarihleri, sektörler ile öngörülen ihracat ve ithalat tutarları bulunuyor.",
    "İptal listelerine göre Bakanlık 3 belgeyi resen iptal etti; diğer iptaller firmaların talebine dayanıyor. Ekim ayına ait listeler 30 Kasım'da yayımlanmıştı.",
    "Endeks24 ve Ekonomim'in hesabına göre Borsa İstanbul'da işlem gören 21 şirket adına 32 belge düzenlendi. Bu belgelerde öngörülen ihracat 891,4 milyon dolar, ithalat 410,9 milyon dolar; en yüksek ihracat taahhüdü 387,4 milyon dolarla Otokar'a ait."
  ],
  who: ["Dahilde işleme rejimini kullanan ihracatçılar", "Hariçte işleme rejimini kullanan firmalar", "Gümrük müşavirleri"],
  todo: [],
  dates: [["2026-12-14", "Yayım"]],
  src: [["Ekotürk, 14.12.2026", "https://www.ekoturk.com/gundem/resmi-gazetede-bugun-dis-ticarete-iliskin-kasim-ayi-izin-belgeleri-yayimlandi"], ["Endeks24, 14.12.2026", "https://www.endeks24.com/borsa-sirketleri-kasimda-891-milyon-dolarlik-ihracat-taahhudu-ustlendi"], ["Ekonomim, 14.12.2026", "https://www.ekonomim.com/finans/haberler/borsa/borsada-18-sirkete-dahilde-isleme-izni-otokar-borusan-boru-ve-lila-kagit-ilk-ucte-haberi-937318"], ["Bloomberg HT, 14.12.2026 Resmî Gazete içindekiler", "https://www.bloomberght.com/resmi-gazete-de-bugun-14122026-3797561"]] },

{ id: "serbest-bolgeler-11-ay-2026", d: "2026-12-14", kind: "g", cat: ["distic", "gumruk"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Veri", rg: null, yur: "14 Aralık 2026",
  title: "Serbest bölgelerin ihracatı 11 ayda %6,8 artışla 12,08 milyar dolar oldu",
  spot: "Türkiye'deki 19 serbest bölgeden ocak-kasım döneminde yapılan ihracat 12 milyar 80 milyon dolara ulaştı. Bu, 11 aylık dönemler içindeki en yüksek tutar; bölgelerin toplam ticaret hacmi 26,9 milyar dolar.",
  key: { kv: "12,08 milyar $", ks: "Serbest bölgelerden ihracat, Ocak–Kasım 2026" },
  body: [
    "Ticaret Bakanlığı verilerine göre ihracat, geçen yılın aynı dönemindeki 11 milyar 306 milyon dolara göre %6,8 arttı. İhracat, bölgelerin toplam ticaretinin yaklaşık %45'ini oluşturdu.",
    "Aynı dönemde yurt dışından bölgelere 7 milyar 593 milyon dolarlık, Türkiye'den bölgelere 3 milyar 494 milyon dolarlık mal girdi. Bölgelerden Türkiye'ye satış 3 milyar 751 milyon dolar oldu.",
    "Kasım sonu itibarıyla serbest bölgelerde 88 bin 274 kişi çalışıyor."
  ],
  tbl: { cap: "Serbest bölgeler, Ocak–Kasım 2026", h: ["Kalem", "Tutar"], r: [["Yurt dışına satış (ihracat)", "12.080 milyon $"], ["Yurt dışından alım", "7.593 milyon $"], ["Türkiye'ye satış", "3.751 milyon $"], ["Türkiye'den alım", "3.494 milyon $"], ["Toplam ticaret hacmi", "26.918 milyon $"]] },
  who: ["Serbest bölge kullanıcıları", "İhracatçılar", "Gümrük müşavirleri"],
  todo: [],
  dates: [["2026-12-14", "Açıklandı"]],
  src: [["Anadolu Ajansı, 14.12.2026", "https://www.aa.com.tr/tr/ekonomi/serbest-bolgelerden-11-ayda-12-milyar-dolari-asan-rekor-ihracat/4157953"], ["Endeks24, 14.12.2026", "https://www.endeks24.com/serbest-bolgelerden-ihracat-11-ayda-12-08-milyar-dolarla-zirveye-cikti"]] },

{ id: "kapikoy-esendere-on-beyan", d: "2026-12-14", kind: "m", cat: ["gumruk", "lojistik"], imp: "yuk",
  kurum: "Gümrükler Genel Müdürlüğü", tur: "Yazı 129572008", rg: null, yur: "1 Ocak 2027",
  title: "Kapıköy ve Esendere'ye de 1 Ocak'tan itibaren ön beyansız araç alınmayacak",
  spot: "Gürbulak için duyurulan ön beyan şartı İran sınırındaki Kapıköy ve Esendere kapılarını da kapsıyor. Transit beyannamesi ya da TIR verisi önceden gönderilmemiş ticari araçlar 1 Ocak 2027'den itibaren bu iki kapının gümrük sahasına alınmayacak.",
  key: { kv: "1 Ocak 2027", ks: "Kapıköy ve Esendere'de uygulamanın başlangıcı" },
  body: [
    "Gümrükler Genel Müdürlüğü'nün 14 Aralık 2026 tarihli yazısını Ankara Gümrük Müşavirleri Derneği aynı gün üyelerine duyurdu. Yazı, İran yönünden Kapıköy ve Esendere gümrük kapılarına gelecek ticari taşıtları kapsıyor.",
    "CMR belgesiyle gelip NCTS kapsamında transit işlemi başlatılacak taşımalarda transit beyannamesi, araç sınır kapısına ulaşmadan sisteme gönderilerek Yerel Referans Numarası (LRN) oluşturulacak. TIR karnesiyle yapılan taşımalarda yük ve taşıma bilgileri araç sahaya gelmeden TIRCUS veya TIR-EPD üzerinden iletilecek.",
    "Amaç kapılardaki yoğunluğu azaltmak ve risk analizi ile X-ray ya da fiziki muayene kararlarını önceden alınan verilerle vermek. Aynı şart Gürbulak için aralık başında duyurulmuştu."
  ],
  who: ["Uluslararası taşımacılar", "İran'dan ithalat yapan firmalar", "Gümrük müşavirleri"],
  todo: ["NCTS transitinde beyannameyi araç kapıya varmadan gönderip LRN'yi oluşturun", "TIR karnesi taşımalarında yük ve taşıma bilgilerini TIRCUS veya TIR-EPD ile önceden iletin"],
  warn: "LRN oluşturulmamış ya da TIR bilgileri önceden iletilmemiş araçlar 1 Ocak 2027'den itibaren Kapıköy ve Esendere gümrük sahasına hiçbir şekilde alınmayacak.",
  dates: [["2026-12-14", "Gümrükler Genel Müdürlüğü yazısı"], ["2027-01-01", "Uygulamanın başlangıcı"]],
  src: [["Ankara Gümrük Müşavirleri Derneği duyurusu, 14.12.2026", "https://www.agm.org.tr/dernek-duyurulari/on-beyan-uygulamasi-araclar-kapikoy-ve-esendere-gumruk-sahasina-gelmeden-once-lrn-nin-olusturulmasi-ve-tir-onbeyan-verilerinin-iletilmesi"], ["Gümrükler Genel Müdürlüğü yazısı (PDF)", "https://www.agm.org.tr/uploads/agm.org.tr/files/n-beyan-uygulamasi-araclar-kapikoy-ve-esendere-gumruk-sahasina-gelmeden-once-lrn-nin-olusturulmasi-ve-tir-onbeyan-verilerinin-iletilmesi_1.pdf"]] },

{ id: "mersin-limani-2027-tarife", d: "2026-12-14", kind: "d", cat: ["lojistik", "depolama", "distic"], imp: "yuk",
  kurum: "Mersin Uluslararası Liman İşletmeciliği (MIP)", tur: "Liman tarifesi", rg: null, yur: "1 Ocak 2027",
  title: "Mersin Limanı'nın 2027 tarifesinde ithal konteyner ardiyesi %84'e varan oranda artıyor",
  spot: "Mersin Limanı'nın 1 Ocak 2027'de yürürlüğe girecek tarifesinde dolar bazında artışlar terminal hizmetlerinde %19'a, transit konteyner ardiyesinde %67'ye, ithal konteyner ardiyesinde %84'e ulaşıyor. Kentteki oda ve borsalar artışların geri çekilmesini istedi.",
  key: { kv: "%84", ks: "İthal konteyner ardiyesinde dolar bazında en yüksek artış" },
  body: [
    "Artış oranlarını, Mersin'deki dokuz oda ve borsanın ortak açıklaması duyurdu. Açıklamaya göre ihracat ve transit konteynerlerinde ücretsiz ardiye süreleri de kısalacak.",
    "Mersin Ticaret Borsası Başkanı Münir Şen 14 Aralık'ta yeni tarifenin oda ve borsalarla görüşülerek yeniden değerlendirilmesini istedi. Yürürlükteki tarifede 20 fitlik dolu ithalat konteynerinde ilk 2 gün ücretsiz; sonrasında günlük ücret 12 dolardan başlıyor, 21. günden itibaren 32 dolara çıkıyor.",
    "Oda ve borsalar, 2023'te geçici olarak başlatılan yanaşma penceresi ücretinin sürmesine de itiraz ediyor; Ulaştırma ve Altyapı Bakanlığı ile TCDD'den işletme hakkı sözleşmesinden doğan yetkilerini kullanmalarını istiyor."
  ],
  tbl: { cap: "2027 tarifesinde dolar bazında artış", h: ["Hizmet", "Artış (en çok)"], r: [["İthal konteyner ardiyesi", "%84"], ["Transit konteyner ardiyesi", "%67"], ["Soğutuculu konteyner elektrik ve ardiye", "%50"], ["Konteyner iç dolum ve boşaltım", "%28"], ["Konteyner terminal hizmetleri", "%19"]] },
  who: ["Mersin Limanı'nı kullanan ithalatçı ve ihracatçılar", "Taşıma işleri organizatörleri", "Gümrük müşavirleri"],
  todo: ["Mersin üzerinden 2027 sevkiyatlarınızın ardiye ve liman masraflarını yeni tarifeye göre yeniden hesaplayın"],
  warn: "Haberlerde yalnızca artış oranları yer alıyor; 2027'nin dolar tutarlarını liman işletmecisinin tarifesinden kontrol edin.",
  dates: [["2026-12-14", "Mersin Ticaret Borsası açıklaması"], ["2027-01-01", "Yeni tarifenin yürürlüğü"]],
  src: [["Haber Denizde, 14.12.2026", "https://www.haberdenizde.com/denizde-gundem/mersin-limaninin-zamlari-belli-oldu/"], ["Mersin Portal, 14.12.2026", "https://www.mersinportal.com/mtb-baskani-senden-mersin-limaninin-yeni-tarifesine-itiraz"], ["Mersin Portal, 10.12.2026", "https://www.mersinportal.com/mersin-is-dunyasindan-liman-zamlarina-ortak-itiraz"], ["Tek Referans, 9.12.2026", "https://tekreferans.com/haber/ihracatciya-liman-darbesi-dolar-bazinda-yuzde-84-artis"]] },

/* ───────── 15 ARALIK ───────── */
{ id: "trafik-sigortasi-2027-teminatlari", d: "2026-12-15", kind: "m", cat: ["finans", "lojistik"], imp: "usul",
  kurum: "SEDDK", tur: "Yönetmelik değişikliği", rg: "33461", yur: "1 Ocak 2027; bazı hükümler yayım günü",
  title: "Trafik sigortasında 2027 teminatı kişi başına 5 milyon TL'ye çıktı",
  spot: "SEDDK, zorunlu trafik sigortasında 1 Ocak 2027'den itibaren geçerli teminatları belirledi. Maddi teminat araç başına 550 bin TL oldu; tam elektrikli araçlara %10 indirim tanımlandı, sürücü takip sistemi bulunan araçlara %20'ye kadar ek indirimin yolu açıldı.",
  key: { old: "3,6 milyon TL", neu: "5 milyon TL", ks: "Kişi başına sağlık gideri ile sakatlanma ve ölüm teminatı" },
  body: [
    "Trafik sigortasında tarife uygulama esaslarını düzenleyen yönetmelikte yapılan değişiklikle kişi başına sağlık gideri ile sakatlanma ve ölüm teminatı 3,6 milyon TL'den 5 milyon TL'ye, araç başına maddi teminat 400 bin TL'den 550 bin TL'ye yükseldi. Kaza başına maddi teminat 1,1 milyon TL olacak.",
    "Kaza başına bedeni teminat yük taşıyan araçlar, römorklar ve iş makinelerinde 50 milyon TL, insan taşıyan araçlarda 25 milyon TL. 10 ve üzeri koltuklu araçlarda bu tutara koltuk sayısına göre ek teminat ekleniyor: minibüste 11,2 milyon TL, 31 ve üzeri koltuklu otobüste 58,4 milyon TL.",
    "Yeni tarifede tam elektrikli motorlu bisikletlere %20, diğer tam elektrikli araçlara %10 indirim öngörülüyor. En az üç sigorta dönemi boyunca 8. basamakta bulunan işletenin primi, ilk maddi tazminat ödemesi nedeniyle bir sonraki sözleşmede artırılmayacak.",
    "SEDDK'nın sürücü takip ve analiz sistemi bulunan araçlara mevcut oranlara ek olarak en çok %20 indirim uygulayabilmesine ve acente komisyonuna üst sınır getirilmesine ilişkin hükümler yayım günü yürürlüğe girdi."
  ],
  tbl: { cap: "2027'de kaza başına bedeni teminat (sağlık gideri ile sakatlanma ve ölüm için ayrı ayrı)", h: ["Araç grubu", "Teminat"], r: [["İnsan taşıyan araçlar", "25 milyon TL"], ["Yük taşıyan araçlar, römorklar, iş makineleri", "50 milyon TL"], ["Tarım ve özel amaçlı araçlar", "25 milyon TL"], ["Motosiklet, yük motosikleti, motorlu bisiklet", "15 milyon TL"], ["Ek: 10–17 koltuklu minibüs", "11.222.000 TL"], ["Ek: 18–30 koltuklu otobüs", "29.176.000 TL"], ["Ek: 31 ve üzeri koltuklu otobüs", "58.351.000 TL"]] },
  who: ["Araç sahipleri ve filo işletmeleri", "Nakliye ve yolcu taşıma şirketleri", "Sigorta şirketleri ve acenteler"],
  todo: ["1 Ocak'tan sonra düzenlenecek poliçelerde yeni teminat tutarlarının yer aldığını kontrol edin", "Tam elektrikli araçlarınız için aldığınız tekliflerde %10 indirimin uygulandığına bakın"],
  warn: "Sürücü takip sistemi indirimi kendiliğinden uygulanmaz; kapsamı ve esasları SEDDK belirleyecek.",
  dates: [["2026-12-15", "Yayım; sürücü takip indirimi ve acente komisyonu hükümlerinin yürürlüğü"], ["2027-01-01", "Teminatlar, tarife tabloları ve elektrikli araç indirimlerinin yürürlüğü"]],
  src: [["Alomaliye, yönetmelik metni", "https://www.alomaliye.com/2026/12/15/zorunlu-trafik-sigortasi-tarife-yonetmeliginde-degisiklik/"], ["Patronlar Dünyası, 15.12.2026", "https://www.patronlardunyasi.com/trafik-sigortasinda-2027-teminatlari-belli-oldu-kisi-basi-teminat-5-milyon-liraya-cikti-surucu-takip-sistemli-araclara-yuzde-20ye-kadar-ek-indirim"], ["Gazete Merhaba, 15.12.2026", "https://gazetemerhaba.com/gundem/15-aralik-resmi-gazete-zorunlu-trafik-sigortasinda-yuzde-40a-varan-indirim-ve-yeni-teminatlar-127662"], ["Haberler.com, 15.12.2026", "https://www.haberler.com/haberler/zorunlu-trafik-sigortasinda-yeni-donem-yuzde-20ye-20525863-haberi/"], ["Alomaliye, 2026 teminatları", "https://www.alomaliye.com/2025/12/30/trafik-sigortasinda-2026-yilinda-uygulanacak-teminat-tutarlari-belirlendi/"]] },

{ id: "motorlu-bisiklet-trafik-sigortasi-2027", d: "2026-12-15", kind: "m", cat: ["lojistik", "finans"], imp: "yuk",
  kurum: "SEDDK", tur: "Genel şart değişikliği", rg: "33461", yur: "1 Ocak 2027",
  title: "Motorlu bisikletler 1 Ocak'ta zorunlu trafik sigortası kapsamına giriyor",
  spot: "SEDDK, motorlu bisiklet kullanımından doğan zararları trafik sigortasının dışında bırakan hükmü kaldırdı. Motorlu bisikletler için azami prim, motosiklet grubunun azami priminin %40 altında olacak.",
  key: { kv: "%40 indirim", ks: "Motosiklet grubunun azami primi üzerinden" },
  body: [
    "27 Şubat 2026'da yayımlanan 7574 sayılı Kanun, Karayolları Trafik Kanunu'nun 103. maddesindeki motorlu bisiklet istisnasını 1 Ocak 2027'den itibaren kaldırıyor. Böylece hızı saatte 45 kilometreyi, içten yanmalı motoru 50 cc'yi ya da elektrikli motorunun gücü 4 kW'ı geçmeyen araçlar için de trafik sigortası zorunlu hâle geliyor.",
    "Sigorta tarafındaki uyum 15 Aralık'ta yayımlandı: genel şartlarda motorlu bisiklet zararlarını teminat dışında sayan bent kaldırıldı, tarife yönetmeliğine %40 indirimli azami prim kuralı eklendi. Tam elektrikli motorlu bisikletler için ayrıca %20 indirim öngörülüyor.",
    "Genel şartlara yeni bir rücu nedeni de eklendi. Motorlu araç, mevzuata göre kullanılmasına izin verilmeyen bir karayolunda kullanılırken kaza olursa sigorta şirketi ödediği tazminatı sigortalıdan isteyebilecek. Bu kural bütün motorlu araçlar için geçerli."
  ],
  who: ["Moto kurye çalıştıran işletmeler", "Motorlu bisiklet sahipleri", "Sigorta şirketleri ve acenteler"],
  todo: ["İşletmenizdeki motorlu bisikletleri (elektrikli olanlar dahil) listeleyip 1 Ocak 2027'den itibaren geçerli trafik sigortası yaptırın", "Sürücülerinizi, aracın girmesine izin verilmeyen yollarda olacak kazalarda tazminatın sigortalıdan istenebileceği konusunda bilgilendirin"],
  dates: [["2026-12-15", "Yayım"], ["2027-01-01", "Yürürlük; motorlu bisikletlerde sigorta zorunluluğu başlıyor"]],
  src: [["Alomaliye, genel şart değişikliği metni", "https://www.alomaliye.com/2026/12/15/zorunlu-trafik-sigortasi-genel-sartlarinda-degisiklik/"], ["Alomaliye, tarife yönetmeliği değişikliği", "https://www.alomaliye.com/2026/12/15/zorunlu-trafik-sigortasi-tarife-yonetmeliginde-degisiklik/"], ["Son Mühür, 15.12.2026", "https://www.sonmuhur.com/trafik-sigortasinda-2027-ayari-yasak-kara-yollarinda-arac-kullanan-tazminattan-sorumlu-olacak"], ["Milli Gazete, 7574 sayılı Kanun", "https://www.milligazete.com.tr/50-cc-motosikletlere-zorunlu-sigorta-geliyor-mu-2027-duzenlemesi-hangi-araclari-kapsiyor"]] },

{ id: "sigorta-sirketleri-yatirim-sinirlari", d: "2026-12-15", kind: "m", cat: ["finans", "denetim"], imp: "yuk",
  kurum: "SEDDK", tur: "Yönetmelik değişiklikleri (3)", rg: "33461", yur: "Yayım günü; iki yönetmelik 1 Ocak 2027",
  title: "Sigorta şirketlerinin grup içi işlemlerine %20, fon yatırımlarına %2–%40 sınır",
  spot: "SEDDK, sigorta, reasürans ve emeklilik şirketlerinin mali bünye, sermaye yeterliliği ve teknik karşılık yönetmeliklerini değiştirdi. Şirketler grup ortaklıklarının BIST 100 dışındaki hisselerini alamayacak; teknik karşılıklarda gösterilebilecek fonlara türüne göre tavan geliyor.",
  key: { kv: "%20", ks: "Sigortacılık dışı grup içi işlemlerde SEDDK izni için özsermaye eşiği" },
  body: [
    "Mali bünye yönetmeliğindeki değişiklik yayım günü yürürlüğe girdi. Aynı gruptaki ortaklıkların BIST 100'de işlem gören hisselerine yapılan yatırım, özsermayenin %20'sini ve hissenin ait olduğu şirketin piyasa değerinin %20'sini aşamayacak. Sigortacılık dışındaki grup içi işlemler bir yılda özsermayenin %20'sini aşarsa SEDDK izni gerekecek; Kurum 7 iş günü içinde yanıt vermezse izin verilmiş sayılacak.",
    "Tek bir gayrimenkulün net defter değeri özsermayenin %15'ini, gayrimenkullerin toplamı %30'unu geçemeyecek. Sınırları aşan mevcut varlıklar korunacak, ancak bu tutarları artıran yeni alım yapılamayacak.",
    "1 Ocak 2027'den itibaren teknik karşılıklarda gösterilebilecek yatırım fonlarına türüne göre %2 ile %40 arasında sınır uygulanacak. Portföy dağılım raporuna erişilemeyen fonlar alınamayacak, eldekiler 6 ay içinde çıkarılacak.",
    "Kredi ve kefalet branşlarının her biri için en az 200 milyon TL, prim üretimi eşiği aşan şirketlerde 300 milyon TL teminat tesis edilecek. Altın hesapları da toplamın en çok %30'u kadar teminat olarak gösterilebilecek."
  ],
  tbl: { cap: "Teknik karşılıklarda fon sınırları (brüt teknik karşılığa oranı), 1 Ocak 2027", h: ["Fon türü", "Sınır"], r: [["Kamu borçlanma araçları ve kamu kira sertifikası fonları", "%40"], ["Altın fonları", "%30"], ["BIST 30 hisse senedi fonları ve garantili fonlar", "%20"], ["Para piyasası ve kısa vadeli borçlanma araçları fonları", "%15"], ["Diğer borçlanma, hisse, kıymetli maden, karma ve değişken fonlar", "%5"], ["Serbest fonlar", "%2"]] },
  who: ["Sigorta, reasürans ve emeklilik şirketleri", "Portföy yönetim şirketleri", "Sigorta şirketi bulunan şirketler topluluğu"],
  todo: ["Grup içi işlemlerin yıllık brüt toplamını özsermayenin %20'sine göre izleyin", "Portföy dağılım raporuna erişilemeyen fonları belirleyip 6 ay içinde çıkarın", "Türev ürün politikanızı ve değişikliklerini 15 gün içinde SEDDK'ya bildirin"],
  dates: [["2026-12-15", "Yayım; mali bünye yönetmeliği değişikliğinin yürürlüğü"], ["2027-01-01", "Teknik karşılık ve sermaye yeterliliği değişikliklerinin yürürlüğü"]],
  src: [["Ekonomim, 15.12.2026", "https://www.ekonomim.com/sektorler/sigortacilik/sigorta-sirketlerine-yeni-yatirim-sinirlamalari-altin-hisse-senedi-ve-fonlarda-kurallar-degisti-haberi-937545"], ["CNBC-e, 15.12.2026", "https://www.cnbce.com/altin/sigorta-sirketlerinin-yatirimlarina-yeni-sinirlar-altin-hisse-ve-fonlarda-kurallar-degisti-h44029"], ["Patronlar Dünyası, 15.12.2026", "https://www.patronlardunyasi.com/seddk-sigorta-sirketlerinin-grup-sirketlerine-yatirimini-sinirladi-fon-yatirimlarina-turune-gore-yuzde-2-ile-40-arasinda-tavan-getirildi"]] },

{ id: "pil-aku-ithalati-otomotiv-gumrukleri", d: "2026-12-15", kind: "m", cat: ["gumruk", "distic"], imp: "kolay",
  kurum: "Ticaret Bakanlığı", tur: "Gümrük Genel Tebliği (Gümrük İşlemleri) 220", rg: "33461", yur: "Yayım günü",
  title: "Otomotivde pil ve akü ithalatına Tekirdağ ve Marmaraereğlisi gümrükleri de eklendi",
  spot: "Otomotiv sanayiinde faaliyet gösteren firmalar, imalat ve montajda kullanacakları pil ve akümülatörlerin serbest dolaşıma giriş işlemlerini artık Tekirdağ ve Marmaraereğlisi gümrük müdürlüklerinde de yapabilecek.",
  key: { old: "4", neu: "6", ks: "Otomotiv firmalarına ek olarak açık gümrük müdürlüğü sayısı" },
  body: [
    "Değişiklik, pil ve akümülatörlerin serbest dolaşıma giriş işlemlerini yapmaya yetkili gümrük müdürlüklerini belirleyen 102 seri numaralı Gümrük Genel Tebliği'nde yapıldı. Tebliğin 3. maddesindeki ikinci tabloya Tekirdağ ve Marmaraereğlisi eklendi.",
    "Bu tablo yalnızca otomotiv sanayiinde faaliyet gösteren firmaların imalat ve montajda kullanmak üzere getirdiği eşya için geçerli. Tabloda daha önce Aksaray, Halkalı Gar (yalnızca demiryoluyla gelen eşya), İzmit ve Yalova vardı.",
    "Diğer ithalatçılar pil ve akümülatör işlemlerini tebliğdeki genel listede yer alan gümrük müdürlüklerinde yapmayı sürdürecek."
  ],
  who: ["Otomotiv ana ve yan sanayii", "Pil ve akümülatör ithalatçıları", "Gümrük müşavirleri"],
  todo: ["Otomotiv imalatında kullanılacak pil ve akümülatörler için Tekirdağ ya da Marmaraereğlisi üzerinden işlem yapma seçeneğini müşavirinizle değerlendirin"],
  warn: "İki müdürlük yalnızca otomotiv imalat ve montajında kullanılacak eşya için eklendi; genel listede yer almıyorlar.",
  dates: [["2026-12-15", "Yayım ve yürürlük"]],
  src: [["Alomaliye, 220 seri numaralı tebliğ", "https://www.alomaliye.com/2026/12/15/gumruk-genel-tebliginde-degisiklik-gumruk-islemleri-seri-no-220/"], ["Alomaliye, 102 seri numaralı tebliğin güncel metni", "https://www.alomaliye.com/2013/01/28/gumruk-genel-tebligi-gumruk-islemleri-seri-no-102/"], ["Ekotürk, 15.12.2026", "https://www.ekoturk.com/ekonomi-verileri/resmi-gazetede-bugun-hazine-tasinmazlari-sebze-ve-meyve-ticareti-ile-gumruk-islemlerine-yeni-duzenleme"]] },

{ id: "hazine-tasinmazi-on-izin-dort-yil", d: "2026-12-15", kind: "m", cat: ["finans"], imp: "kolay",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Milli Emlak Genel Tebliği 427", rg: "33461", yur: "Yayım günü",
  title: "Yatırımcıya Hazine taşınmazı satışında ön izin toplam 4 yıla kadar uzatılabilecek",
  spot: "Hazine taşınmazlarının yatırımcılara satışında bir yıllık ön izin, işlemler kamudan kaynaklanan ya da idarenin kabul ettiği nedenlerle tamamlanamazsa her defasında en çok bir yıl uzatılabilecek. Toplam süre dört yılı geçemeyecek.",
  key: { kv: "4 yıl", ks: "Verilen ve uzatılan ön izin sürelerinin toplam üst sınırı" },
  body: [
    "Değişiklik 334 sıra numaralı Milli Emlak Genel Tebliği'nde yapıldı. Uzatma en çok üç yıl olabilecek; bir yıllık ilk süreyle birlikte toplam dört yılı aşamayacak.",
    "Kural eski ön izinleri de kapsıyor. Yürürlükten önce verilmiş ve dört yılını doldurmamış ön izinler, yatırımcının talebi ve geçerli bir neden bulunması hâlinde başlangıç tarihi esas alınarak toplam dört yıla kadar uzatılabilecek.",
    "Başvurular Çevre, Şehircilik ve İklim Değişikliği il müdürlüklerine, millî emlak müdürlüğü ya da şefliklerine veya Milli Emlak Genel Müdürlüğüne yapılacak. Yatırım teşvik mevzuatına yapılan atıflar da 9903 sayılı Cumhurbaşkanı Kararı'na göre güncellendi."
  ],
  who: ["Teşvik belgeli yatırımcılar", "Hazine taşınmazı için ön izin almış şirketler", "Yatırım danışmanları"],
  todo: ["Dört yılı dolmamış ön izniniz varsa uzatma talebinizi gecikmenin nedeniyle birlikte idareye iletin"],
  warn: "Uzatma kendiliğinden gerçekleşmez; yatırımcının talebi ve kamudan kaynaklanan ya da idarenin kabul ettiği bir neden gerekir.",
  dates: [["2026-12-15", "Yayım ve yürürlük"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/15/milli-emlak-genel-tebliginde-degisiklik-sira-no-427/"], ["Müşavirler Kulübü, tebliğ metni", "https://musavirlerkulubu.com.tr/mevzuat/milli-emlak-genel-tebligi-sira-no-334nde-degisiklik-yapilmasina-dair-teblig-sira-no-427-AqMWE"], ["Ekotürk, 15.12.2026", "https://www.ekoturk.com/ekonomi-verileri/resmi-gazetede-bugun-hazine-tasinmazlari-sebze-ve-meyve-ticareti-ile-gumruk-islemlerine-yeni-duzenleme"]] },

{ id: "hal-hakem-heyeti-siniri-2027", d: "2026-12-15", kind: "m", cat: ["denetim"], imp: "usul",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ", rg: "33461", yur: "1 Ocak 2027",
  title: "Hal hakem heyetine zorunlu başvuru sınırı 2027'de 1.422.886,56 TL olacak",
  spot: "Sebze ve meyve ticaretinde hal hakem heyetine başvurunun zorunlu olduğu uyuşmazlık sınırı %27,83 artırıldı. Bu tutarın altındaki uyuşmazlıklarda heyet kararı ilam hükmünde sayılıyor.",
  key: { old: "1.113.108,48 TL", neu: "1.422.886,56 TL", ks: "Zorunlu başvuru sınırı" },
  body: [
    "Ticaret Bakanlığı'nın tebliği, 5957 sayılı Kanun'un 10. maddesindeki parasal sınırı 2026 için belirlenen %27,83 yeniden değerleme oranıyla artırdı. Yeni tutar 1 Ocak 2027'de yürürlüğe girecek.",
    "Değeri sınırın altında kalan uyuşmazlıklarda önce hal hakem heyetine başvurmak zorunlu; heyetin kararı, mahkeme kararları gibi İcra ve İflas Kanunu hükümlerine göre yerine getiriliyor. Sınıra eşit ya da üzerindeki uyuşmazlıklarda heyet kararı asliye ticaret mahkemesinde delil olarak sunulabiliyor."
  ],
  who: ["Sebze ve meyve tüccarları ile komisyoncular", "Üreticiler ve üretici örgütleri", "Market zincirleri"],
  todo: ["1 Ocak 2027'den itibaren uyuşmazlık tutarınızı yeni sınırla karşılaştırıp başvuru yerini buna göre belirleyin"],
  dates: [["2026-12-15", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/15/5957-sayili-hal-kanununda-parasal-sinirlarin-artirilmasina-iliskin-teblig/"], ["Bloomberg HT, 15.12.2026", "https://www.bloomberght.com/hal-uyusmazliklarinda-parasal-sinir-artirildi-3797696"], ["Alomaliye, 2026 sınırı", "https://www.alomaliye.com/2025/12/17/sebze-ve-meyveler-ile-yeterli-arz-ve-talep-derinligi-bulunan-diger-mallar-2026-parasal-sinirlar/"]] },

{ id: "ab-urun-yasasi-taslagi", d: "2026-12-15", kind: "d", cat: ["distic", "denetim"], imp: "bilgi",
  kurum: "Avrupa Komisyonu", tur: "Tüzük taslağı", rg: null, yur: "Taslak; yürürlükte değil",
  title: "AB'nin ürün güvenliği kurallarını birleştiren Avrupa Ürün Yasası taslağı görüşe açıldı",
  spot: "Avrupa Komisyonu'nun 10 Aralık'ta açıkladığı taslak, AB'ye satılan ürünlere ortak bir Dijital Ürün Pasaportu ve AB'de yerleşik sorumlu temsilci şartı öngörüyor. Güneydoğu Anadolu İhracatçı Birlikleri, üyelerinin görüşlerini 4 Ocak 2027'ye kadar topluyor.",
  key: { kv: "4 Ocak 2027", ks: "GAİB üyeleri için görüş bildirme son günü" },
  body: [
    "Taslak, AB'nin ürün güvenliği sisteminin dayandığı 765/2008, 768/2008 ve 2019/1020 sayılı düzenlemelerin kaldırılmasını öngörüyor. İktisadi işletmecilerin yükümlülükleri, uygunluk değerlendirmesi, onaylanmış kuruluşlar, akreditasyon ve piyasa gözetimi tek metinde toplanıyor.",
    "Çevrim içi pazar yerlerinin yükümlülükleri artıyor; yasa dışı ürün ilanlarını engellemeleri ve kaldırmaları isteniyor. E-ticarette denetimi finanse etmek için bir ücret alınması ve yenilenmiş ürünlerin satış kurallarının netleştirilmesi de taslakta yer alıyor.",
    "Birliğin duyurusuna göre taslak, Gümrük Birliği'nin sanayi ürünlerindeki işleyişini etkileyebilir. Toplanan görüşler Ticaret Bakanlığı'nın Avrupa Komisyonu nezdindeki girişimlerinde kullanılacak."
  ],
  who: ["AB'ye sanayi ürünü satan ihracatçılar", "AB'ye e-ticaret yapan işletmeler", "Onaylanmış kuruluşlar ve belgelendirme firmaları"],
  todo: ["GAİB üyesiyseniz taslağa ilişkin görüşünüzü 4 Ocak 2027 mesai bitimine kadar Genel Sekreterliğe gönderin", "Başka bir birliğe üyeyseniz görüş bildirme süresini kendi birliğinizden öğrenin"],
  dates: [["2026-12-10", "Komisyon taslağı açıkladı"], ["2026-12-15", "GAİB duyurusu"], ["2027-01-04", "GAİB'e görüş bildirme son günü"]],
  src: [["GAİB duyurusu, 15.12.2026", "https://gaib.org.tr/tr/duyurular/avrupa-urun-yasasi-european-product-act-epa-taslagi-9373.html"], ["Eunews, 10.12.2026", "https://www.eunews.it/en/2026/12/10/commission-unveils-european-product-act-digital-passport-and-more-checks-to-stop-unsafe-goods/"]] },

{ id: "hayvansal-urun-ihracat-hbs", d: "2026-12-15", kind: "d", cat: ["distic"], imp: "usul",
  kurum: "Tarım ve Orman Bakanlığı", tur: "İl müdürlüğü yazısı", rg: null, yur: "1 Ocak 2027",
  title: "Gaziantep'ten hayvansal ürün ihracatı işlemleri 1 Ocak'ta çevrim içi sisteme geçiyor",
  spot: "Gaziantep'ten yapılacak hayvansal ürün ihracatının işlemleri 1 Ocak 2027'den itibaren Hayvan Bilgi Sistemi (HBS) üzerinden yürütülecek. Tarım ve Orman Bakanlığı sisteme bu iş için bir ihracat modülü ekledi.",
  key: { kv: "1 Ocak 2027", ks: "HBS ihracat modülüne geçiş" },
  body: [
    "Güneydoğu Anadolu İhracatçı Birlikleri'nin 15 Aralık duyurusu, Gaziantep İl Tarım ve Orman Müdürlüğü'nün yazısına dayanıyor. Yazıya göre modül, hayvansal ürün ihracat işlemlerinin kaydı ve çevrim içi yürütülmesi için Gıda ve Kontrol Genel Müdürlüğü tarafından hazırlandı.",
    "Duyuru Gaziantep'ten yapılacak işlemleri kapsıyor; diğer illerdeki geçiş tarihine ilişkin bilgi içermiyor."
  ],
  who: ["Gaziantep'teki hayvansal ürün ihracatçıları", "Gümrük müşavirleri"],
  todo: ["Gaziantep'ten yapacağınız hayvansal ürün ihracatında 1 Ocak 2027'den sonraki işlemleri HBS üzerinden planlayın"],
  dates: [["2026-12-15", "GAİB duyurusu"], ["2027-01-01", "HBS üzerinden işlem başlıyor"]],
  src: [["GAİB duyurusu, 15.12.2026", "https://gaib.org.tr/tr/duyurular/hayvansal-urun-ihracati-9379.html"]] },

{ id: "parampos-yuzde-8-odeme", d: "2026-12-15", kind: "d", cat: ["finans"], imp: "bilgi",
  kurum: "TMSF", tur: "Duyuru", rg: null, yur: "17 Aralık 2026 (ödeme günü)",
  title: "ParamPOS üye iş yerlerine hak edişlerinin %8'i 17 Aralık'ta ödenecek",
  spot: "TMSF, ParamPOS müşterisi üye iş yerlerinin doğmuş hak edişlerinin %8'ini 17 Aralık'ta ödeyeceğini açıkladı. Bu, Ağustos'tan beri yapılan beşinci ödeme olacak.",
  key: { kv: "%8", ks: "17 Aralık'ta ödenecek hak ediş oranı" },
  body: [
    "TMSF, Turk Elektronik Para A.Ş. (PARAM) ve grup şirketlerine 13 Temmuz 2026'da kayyım olarak atanmıştı. İlk iki ödemede 100.000 TL'ye ve 250.000 TL'ye kadar olan kısımlar, sonraki iki ödemede hak edişlerin %8'i ödendi.",
    "Kalan alacakların ne zaman tamamlanacağına ilişkin kesin bir tarih verilmedi; ödemeler şirketin mali imkânları ölçüsünde sürecek. Bireysel ParamCüzdan müşterilerinden Param İnternet Şubesi üzerinden talepte bulunanlara da ödeme yapılıyor."
  ],
  tbl: { cap: "ParamPOS ödeme takvimi", h: ["Tarih", "Ödeme"], r: [["12 Ağustos 2026", "100.000 TL'ye kadar olan kısım"], ["8 Eylül 2026", "250.000 TL'ye kadar olan kısım"], ["23 Eylül 2026", "%8"], ["3 Kasım 2026", "%8"], ["17 Aralık 2026", "%8"]] },
  who: ["ParamPOS kullanan üye iş yerleri", "ParamCüzdan müşterileri", "Muhasebe ve finans birimleri"],
  todo: ["17 Aralık'ta hesabınıza geçecek tutarı ParamPOS hak ediş kaydınızla karşılaştırın"],
  warn: "Önceki ödemelerde vadesi gelmiş hak edişlere ilişkin harcama itirazları ödemeye dahil edilmemişti.",
  dates: [["2026-12-15", "TMSF açıklaması"], ["2026-12-17", "Ödeme günü"]],
  src: [["Alomaliye, 15.12.2026", "https://www.alomaliye.com/2026/12/15/parampos-alacaklari-icin-yeni-odeme-tarihi-aciklandi/"]] },

{ id: "kimyasal-silahlar-tps-izni-serbest-dolasim", d: "2026-12-15", kind: "m", cat: ["gumruk", "depolama", "distic"], imp: "kolay",
  kurum: "Gümrükler Genel Müdürlüğü", tur: "Yazı 129366860", rg: null, yur: "Yazı tarihi",
  title: "Kimyasal madde ithalatında TPS izni serbest dolaşım beyannamesinde de kullanılabilecek",
  spot: "Kimyasal Silahlar Sözleşmesi ekindeki kimyasalların ithalinde alınan 0875 kodlu TPS izni bugüne kadar yalnızca antrepo beyannamesinin tescilinde kullanılabiliyordu. Yapılan teknik düzenlemeyle izin, serbest dolaşıma giriş beyannamesinde de beyan edilebiliyor.",
  key: { kv: "0875", ks: "Antrepo ve serbest dolaşım beyannamelerinde kullanılacak TPS-KSS izin kodu" },
  body: [
    "Gümrükler Genel Müdürlüğü yazısı, Kimyasal Silahlar Sözleşmesi Ekinde Yer Alan Kimyasal Maddelerin İthaline İlişkin Tebliğ (İthalat: 2026/17) kapsamındaki izinlerle ilgili. Yazı Ankara, Bursa, İstanbul, İzmir ve Mersin gümrük müşavirleri derneklerine gönderildi.",
    "Yazıya göre izin belgesi antrepo beyannamesinde kabul ediliyor, serbest dolaşım beyannamesinde ise kullanılamıyordu. 0875 kodlu iznin iki beyannamede de beyan edilebilmesi için sistemde düzenleme yapılarak uygulama devreye alındı."
  ],
  who: ["Sözleşme kapsamındaki kimyasalları ithal eden firmalar", "Gümrük müşavirleri", "Antrepo işleticileri"],
  todo: ["Antrepodan serbest dolaşıma giriş beyannamesinde de TPS iznini 0875 koduyla beyan edin"],
  dates: [["2026-12-15", "Gümrükler Genel Müdürlüğü yazısı"]],
  src: [["Ankara Gümrük Müşavirleri Derneği duyurusu, 15.12.2026", "https://www.agm.org.tr/dernek-duyurulari/kimyasal-silahlar-sozlesmesi-ekinde-yer-alan-kimyasal-maddelerin-ithaline-iliskin-teblig-ithalat_2026_17de-tps-izni-kullanimi"], ["Gümrükler Genel Müdürlüğü yazısı (PDF)", "https://www.agm.org.tr/uploads/agm.org.tr/files/kimyasal-silahlar-sozlesmesi-ekinde-yer-alan-kimyasal-maddelerin-ithaline-iliskin-teblig-ithalat_2026_17de-tps-izni-kullanimi.pdf"], ["İstanbul Gümrük Müşavirleri Derneği, 15.12.2026", "https://www.igmd.org.tr/kimyasal-silahlar-sozlesmesi-ekinde-yer-alan-kimyasal-maddelerin-ithali-hakkinda_haberi"]] },

{ id: "lisansli-depo-urun-acigi-bakanlik-aciklamasi", d: "2026-12-15", kind: "d", cat: ["depolama", "denetim"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Açıklama", rg: null, yur: "Açıklama günü",
  title: "Ticaret Bakanlığı: lisanslı depodaki 5.300 ton ürün açığında mudiler zarar görmedi",
  spot: "Ticaret Bakanlığı, Muş'un ardından Van'daki bir lisanslı depoda yaklaşık 80 milyon TL değerinde 5.300 ton ürün açığı tespit edildiğini açıkladı. Bakanlığa göre TMO dahil hiçbir mudi zarar görmedi; zararın büyük kısmı teminat mektuplarıyla karşılandı.",
  key: { kv: "5.300 ton", ks: "Van'daki tesiste tespit edilen ürün açığı; yaklaşık 80 milyon TL" },
  body: [
    "Açıklamaya göre Şevginler Tarım Ürünleri Lisanslı Depoculuk AŞ'nin Muş'un Bulanık ilçesindeki tesisinde Temmuz 2026'daki denetimde ürün eksikliği bulundu. Şirketin diğer depolarında yapılan özel denetimlerde Van'daki tesiste de açık tespit edildi. Sorumlular hakkında suç duyurusunda bulunuldu; yargı süreci sürüyor.",
    "Tazmin fonu, şirketin teminat mektuplarını nakde çevirerek zararın büyük bölümünü karşıladı; kalan kısım şirket ortaklarının mal varlıklarından tahsil edilecek. Bakanlık kamu zararı oluşmadığını bildirdi.",
    "Bakanlık, ruhsatlı 287 şirket ve 380 lisanslı depoda rutin denetimlerin sürdüğünü açıkladı. Lisanslı depoculuk sisteminin yıllık saklama kapasitesi 15,5 milyon ton, mevcut doluluk yaklaşık 12 milyon ton."
  ],
  who: ["Lisanslı depolarda ürün saklayan üreticiler ve tüccarlar", "Lisanslı depo işletmeleri"],
  todo: [],
  dates: [["2026-12-15", "Ticaret Bakanlığı açıklaması"]],
  src: [["Anadolu Ajansı, 15.12.2026", "https://www.aa.com.tr/tr/ekonomi/ticaret-bakanligindan-lisansli-depoculuk-faaliyetlerinde-tespit-edilen-urun-eksikligine-iliskin-aciklama/4160280"], ["Bloomberg HT, 15.12.2026", "https://www.bloomberght.com/ticaret-bakanligi-ndan-lisansli-depolardaki-urun-eksikligine-iliskin-aciklama-3797785"]] },

/* ───────── 16 ARALIK ───────── */
{ id: "akaryakit-otv-aralik-2026", d: "2026-12-16", kind: "m", cat: ["vergi", "lojistik"], imp: "yuk",
  kurum: "Cumhurbaşkanlığı", tur: "CB Kararı 12131", rg: "33462", yur: "Yayım günü",
  title: "Motorinde ÖTV litrede 12 TL'den 16,0166 TL'ye, 95 oktan benzinde 16,2777 TL'ye çıktı",
  spot: "Cumhurbaşkanı Kararı motorin ve benzinin litre başına ÖTV tutarlarını 16 Aralık'tan itibaren artırdı. Artış, aynı gün beklenen fiyat indirimini karşıladığı için pompa fiyatları değişmedi.",
  key: { old: "12,0000 TL", neu: "16,0166 TL", ks: "Motorinde litre başına ÖTV" },
  body: [
    "12131 sayılı karar, ÖTV Kanunu'na ekli (I) sayılı listedeki tutarları yeniden belirledi. Motorinde artış litrede 4,0166 TL, 95 ve 98 oktan benzinde 1,45 TL.",
    "Endeks24'ün hesabına göre artışın KDV dahil etkisi motorinde 4,82 TL, benzinde 1,74 TL. Aynı tutarda indirim beklendiği için pompa fiyatları yerinde kaldı; İstanbul Avrupa Yakası'nda benzin 74,90 TL, motorin 85,90 TL.",
    "Karar, ÖTV'nin her ay kademeli artırılmasını öngören 11606 ve 11822 sayılı kararları yürürlükten kaldırdı. Eski takvimde motorinin ÖTV'si 1 Ocak 2027'de 13,9006 TL olacaktı."
  ],
  tbl: { cap: "Litre başına ÖTV", h: ["Ürün", "Eski", "Yeni"], r: [["Motorin", "12,0000 TL", "16,0166 TL"], ["95 oktan benzin", "14,8277 TL", "16,2777 TL"], ["98 oktan benzin", "15,5437 TL", "16,9937 TL"]] },
  who: ["Nakliye ve filo işletmeleri", "Akaryakıt dağıtıcıları ve bayiler", "Araç sahipleri"],
  todo: ["Maliyet ve navlun hesaplarınızda eski kademeli ÖTV takvimini kullanıyorsanız yeni tutarlarla güncelleyin"],
  dates: [["2026-12-16", "Yayım ve yürürlük"]],
  src: [["Alomaliye, karar metni", "https://www.alomaliye.com/2026/12/16/bazi-mallarin-otv-tutarlari-yeniden-belirlendi-karar-sayisi-12131/"], ["Endeks24, 16.12.2026", "https://www.endeks24.com/otv-artisi-motorinde-beklenen-4-82-liralik-indirimin-tamamini-goturdu"], ["Gazete Merhaba, 16.12.2026", "https://gazetemerhaba.com/ekonomi/16-aralik-resmi-gazete-akaryakit-market-e-ticaret-ve-esnafa-5-yeni-duzenleme-127725"]] },

{ id: "yazar-kasa-e-belge-kagit-cikti", d: "2026-12-16", kind: "m", cat: ["vergi", "muhasebe"], imp: "yuk",
  kurum: "Gelir İdaresi Başkanlığı", tur: "VUK Genel Tebliği 600", rg: "33462", yur: "1 Ocak 2027",
  title: "Yazar kasadan ödenen e-Belgenin kâğıt çıktısı 1 Ocak'tan itibaren müşteriye verilecek",
  spot: "Yeni nesil yazar kasadan düzenlenen e-Belgenin ödemesi e-Belge düzenleyebilen bir yazar kasadan alınıyorsa, ödeme türüne bakılmadan cihazdan kâğıt çıktı alınıp müşteriye verilmesi zorunlu olacak.",
  key: { kv: "1 Ocak 2027", ks: "Kâğıt çıktı zorunluluğunun başlangıcı" },
  body: [
    "Değişiklik, yeni nesil ödeme kaydedici cihazlara ilişkin 435 sıra numaralı Vergi Usul Kanunu Genel Tebliği'nin cihaz fişleri bölümünde yapıldı.",
    "Çıktının biçimi, Gelir İdaresi Başkanlığı'nın ynokc.gib.gov.tr adresinde yayımlayacağı teknik kılavuzlara uygun olacak."
  ],
  who: ["Yeni nesil yazar kasadan e-Belge düzenleyen işletmeler", "Mali müşavirler", "Yazar kasa üreticileri ve yazılım firmaları"],
  todo: ["Kasa görevlilerinizi 1 Ocak'tan itibaren e-Belge çıktısını müşteriye vermeleri konusunda bilgilendirin", "Çıktı biçimi için ynokc.gib.gov.tr adresindeki teknik kılavuzları takip edin"],
  dates: [["2026-12-16", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/16/vergi-usul-kanunu-genel-tebligi-sira-no-600/"], ["Bloomberg HT, 16.12.2026", "https://www.bloomberght.com/yazar-kasalarda-e-belge-ve-servis-islemlerine-yeni-duzenleme-3797824"]] },

{ id: "yazar-kasa-on-gun-onarim", d: "2026-12-16", kind: "m", cat: ["vergi", "muhasebe"], imp: "usul",
  kurum: "Gelir İdaresi Başkanlığı", tur: "VUK Genel Tebliği 601", rg: "33462", yur: "Yayım günü",
  title: "Yerel serviste onarılamayan yazar kasayı üretici en çok 10 günde onaracak",
  spot: "Yeni nesil yazar kasa yerel serviste onarılamayacak durumdaysa yetkili servis gerekçeli raporla cihaz firmasına başvuracak; firma arızayı en çok 10 gün içinde giderecek.",
  key: { kv: "10 gün", ks: "Cihaz firmasının onarım için üst süresi" },
  body: [
    "Değişiklik 465 sıra numaralı Vergi Usul Kanunu Genel Tebliği'nde yapıldı. Cihazların geçici kapatma ve hurdaya ayırma işlemlerinde yetkili servislerin yanında ÖKC TSM Merkezleri de görev alabilecek.",
    "Yazar kasa firmaları, onaylı cihazların marka, model, firma kodu ve sicil numarasını içeren kayıt listesini bu merkezler aracılığıyla Gelir İdaresi Başkanlığı'na elektronik ortamda gönderecek. İşlem Başkanlığın web servisi üzerinden yapılırsa kâğıt çıktı alınmayacak."
  ],
  who: ["Yeni nesil yazar kasa kullanan işletmeler", "Yazar kasa üreticileri ve ithalatçıları", "Yetkili servisler ve ÖKC TSM Merkezleri"],
  todo: ["Yerel serviste onarılamayan cihazınız için servisin gerekçeli raporla üretici firmaya başvurup başvurmadığını takip edin"],
  dates: [["2026-12-16", "Yayım ve yürürlük"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/16/vergi-usul-kanunu-genel-tebligi-sira-no-601/"], ["Bloomberg HT, 16.12.2026", "https://www.bloomberght.com/yazar-kasalarda-e-belge-ve-servis-islemlerine-yeni-duzenleme-3797824"]] },

{ id: "perakende-ticaret-cezalari-2027", d: "2026-12-16", kind: "m", cat: ["denetim"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ", rg: "33462", yur: "1 Ocak 2027",
  title: "2027'de fahiş fiyata 2,3 milyon TL'ye, stokçuluğa 27,7 milyon TL'ye kadar ceza",
  spot: "Perakende ticaret cezaları 1 Ocak 2027'de %27,83 artıyor. Büyük ölçekli işletmelere kesilecek cezaların toplamında üst sınır 2 milyar 308,8 milyon TL oldu.",
  key: { old: "1.806.177 TL", neu: "2.308.836 TL", ks: "Fahiş fiyat artışında tek ihlal için en yüksek ceza" },
  body: [
    "Ticaret Bakanlığı'nın tebliği, 6585 sayılı Perakende Ticaretin Düzenlenmesi Hakkında Kanun'un 18. maddesindeki cezaları 2026 yılı yeniden değerleme oranıyla artırdı. Yeni tutarlar 2027 yılı boyunca uygulanacak.",
    "Kanunda sabit tutarla belirlenen diğer cezalar 22.994 TL ile 1.153.353 TL arasında değişiyor."
  ],
  tbl: { cap: "Seçilmiş tutarlar (TL)", h: ["Kalem", "2026", "2027"], r: [["Fahiş fiyat artışı", "180.617 – 1.806.177", "230.882 – 2.308.836"], ["Stokçuluk", "1.806.177 – 21.674.130", "2.308.836 – 27.706.040"], ["Toplam üst sınır, küçük ölçekli işletme", "36.123.551", "46.176.735"], ["Toplam üst sınır, orta ölçekli işletme", "361.235.514", "461.767.357"], ["Toplam üst sınır, büyük ölçekli işletme", "1.806.177.570", "2.308.836.787"]] },
  who: ["Market zincirleri ve mağazalar", "Üretici ve tedarikçiler"],
  todo: ["Uyum ve risk belgelerinizdeki ceza tutarlarını 1 Ocak 2027'ye göre güncelleyin"],
  dates: [["2026-12-16", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/16/6585-sayili-kanun-kapsaminda-2027-yili-perakende-ticaret-idari-para-cezalari-tebligi/"], ["Bloomberg HT, 16.12.2026", "https://www.bloomberght.com/elektronik-ve-perakende-ticarette-idari-para-cezalari-artirildi-3797825"], ["Ekotürk, 16.12.2026", "https://www.ekoturk.com/ekonomi-verileri/elektronik-ve-perakende-ticarette-2027-yili-para-cezalari-belli-oldu"], ["Lexpera, 2026 tutarları", "https://www.lexpera.com.tr/mevzuat/tebligler/6585-sayili-perakende-ticaretin-duzenlenmesi-hakkinda-kanunun-18-inci-maddesine-gore-2026-yilinda-1"]] },

{ id: "e-ticaret-cezalari-2027", d: "2026-12-16", kind: "m", cat: ["denetim"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ", rg: "33462", yur: "1 Ocak 2027",
  title: "E-ticaret cezaları 2027'de %27,83 artıyor; en düşük ceza 3.654 TL",
  spot: "Elektronik ticaret cezaları 1 Ocak 2027'de yeniden değerleme oranında artıyor. İşlem hacmi kanundaki eşiğin altında kalan işletmelere bir takvim yılında kesilecek cezaların toplamı 1 milyar 829,3 milyon TL'yi aşamayacak.",
  key: { kv: "%27,83", ks: "6563 sayılı Kanun'daki cezalarda 2027 artışı" },
  body: [
    "Ticaret Bakanlığı'nın tebliği, 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun'un 12. maddesindeki cezaları kapsıyor. Tutarlar 1 Ocak – 31 Aralık 2027 arasında uygulanacak.",
    "Alt ve üst sınırı bulunan cezalar ihlalin türüne göre 3.654 TL ile 914.644 TL arasında. Kanunda ayrıca düzenlenen en yüksek sabit cezalar 36.585.825 TL, 73.171.653 TL ve 146.343.309 TL oldu.",
    "1.829.291.386 TL'lik yıllık toplam sınırdan, Bakanlığı yanıltmaya yönelik işlemler nedeniyle yaptırım uygulananlar yararlanamıyor."
  ],
  tbl: { cap: "Alt ve üst sınırlı cezalar, 2027", h: ["Kademe", "Alt sınır", "Üst sınır"], r: [["1", "3.654 TL", "18.291 TL"], ["2", "3.654 TL", "36.584 TL"], ["3", "7.315 TL", "54.877 TL"], ["4", "36.584 TL", "365.857 TL"], ["5", "182.927 TL", "914.644 TL"]] },
  who: ["E-ticaret pazar yerleri", "İnternetten satış yapan işletmeler"],
  todo: ["Uyum ve risk belgelerinizdeki ceza tutarlarını 1 Ocak 2027'ye göre güncelleyin"],
  dates: [["2026-12-16", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/16/6563-sayili-kanun-kapsaminda-2027-yili-elektronik-ticaret-idari-para-cezalari-tebligi/"], ["Ekotürk, 16.12.2026", "https://www.ekoturk.com/ekonomi-verileri/elektronik-ve-perakende-ticarette-2027-yili-para-cezalari-belli-oldu"], ["Bloomberg HT, 16.12.2026", "https://www.bloomberght.com/elektronik-ve-perakende-ticarette-idari-para-cezalari-artirildi-3797825"], ["CNBC-e, 16.12.2026", "https://www.cnbce.com/haberler/e-ticaret-sirketlerine-2027de-uygulanacak-idari-para-cezalari-belli-oldu-h44123"]] },

{ id: "av-spor-silahlari-ihracat-tse", d: "2026-12-16", kind: "m", cat: ["distic"], imp: "kolay",
  kurum: "İçişleri Bakanlığı", tur: "Yönetmelik değişikliği", rg: "33462", yur: "Yayım günü",
  title: "İhracat için üretilen av tüfeği ve spor silahlarında TSE belgesi ve test şartı kalktı",
  spot: "Yalnızca ihraç edilmek üzere üretilen yivsiz av tüfekleri ile sporda kullanılan nişan tüfek ve tabancalarında TSE Standart Uygunluk Belgesi ve standardizasyon testi aranmayacak.",
  key: { kv: "TSE şartı yok", ks: "Yalnızca ihraç kaydıyla üretilen ürünlerde" },
  body: [
    "2521 sayılı Kanun'un uygulama yönetmeliğine eklenen hüküm, üreticinin faaliyet izin belgesinde ürünlerin ihraç kaydıyla imal edileceğinin belirtilmesini öngörüyor.",
    "Hüküm yalnızca ihraç edilecek ürünler için geçerli; yurt içinde satılacak ürünleri kapsamıyor. Yönetmeliği İçişleri, Millî Savunma, Tarım ve Orman, Sanayi ve Teknoloji ile Gençlik ve Spor bakanları birlikte yürütecek."
  ],
  who: ["Av ve spor silahı üreticileri", "Savunma ve av malzemesi ihracatçıları"],
  todo: ["Kolaylıktan yararlanmak için faaliyet izin belgenizde ihraç kaydıyla imalat ibaresinin yer almasını sağlayın"],
  dates: [["2026-12-16", "Yayım ve yürürlük"]],
  src: [["Alomaliye, yönetmelik metni", "https://www.alomaliye.com/2026/12/16/2521-sayili-av-ve-spor-silahlari-kanunu-uygulama-yonetmeliginde-degisiklik/"], ["Ekonomim, 16.12.2026", "https://www.ekonomim.com/ekonomi/ihrac-edilecek-av-ve-spor-silahlarinda-tse-zorunlulugu-kaldirildi-haberi-937780"]] },

{ id: "zorunlu-karsilik-kredi-buyumesi-2028", d: "2026-12-16", kind: "m", cat: ["finans"], imp: "usul",
  kurum: "TCMB", tur: "Tebliğ 2026/13", rg: "33462", yur: "Yayım günü",
  title: "Kredi büyümesine bağlı zorunlu karşılık uygulaması 28 Ocak 2028'e uzatıldı",
  spot: "Merkez Bankası, belirlenen sınırın üzerinde kredi ve kredili mevduat hesabı limiti artıran bankalardan zorunlu karşılık alınmasını öngören uygulamayı uzattı. Uygulama 31 Aralık 2026'da sona erecekti.",
  key: { old: "31.12.2026", neu: "28.01.2028", ks: "Uygulamanın son tarihi" },
  body: [
    "Tebliğ, 2013/15 sayılı Zorunlu Karşılıklar Hakkında Tebliğ'in iki geçici maddesindeki tarihi değiştirdi; oranlara dokunmadı.",
    "Uygulamada kredilerini sekiz haftalık dönemde sınırın üzerinde büyüten banka ve finansman şirketleri, aşan tutar kadar Türk lirası karşılık ayırıyor."
  ],
  tbl: { cap: "Geçerli büyüme sınırları (kredilerde sekiz haftalık)", h: ["Kalem", "Sınır"], r: [["İhtiyaç kredisi", "%3,5"], ["Taşıt kredisi", "%3,5"], ["KOBİ'lere TL kredi", "%5,5"], ["KOBİ dışı işletmelere TL kredi", "%2,5"], ["Tüketici kredili mevduat hesabı limiti", "%1"]] },
  who: ["Bankalar ve finansman şirketleri", "Kredi kullanan işletmeler"],
  todo: [],
  dates: [["2026-12-16", "Yayım ve yürürlük"], ["2028-01-28", "Uygulamanın yeni son tarihi"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/16/zorunlu-karsiliklar-tebliginde-degisiklik-sayi-2026-13/"], ["Bloomberg HT, 16.12.2026", "https://www.bloomberght.com/tcmb-kredi-buyumesine-bagli-zorunlu-karsilik-uygulamalarini-uzatti-3797823"], ["Endeks24, 16.12.2026", "https://www.endeks24.com/tcmb-kredi-buyume-sinirina-bagli-zorunlu-karsiligi-ocak-2028-e-uzatti"]] },

{ id: "sigorta-finansal-raporlama-2028", d: "2026-12-16", kind: "m", cat: ["muhasebe", "finans"], imp: "kolay",
  kurum: "SEDDK", tur: "Yönetmelik ve 2 tebliğ değişikliği", rg: "33462", yur: "Yayım günü",
  title: "Sigorta şirketlerinde yeni finansal tablo ve hesap planı 1 Ocak 2028'e ertelendi",
  spot: "Sigorta, reasürans ve emeklilik şirketleri 2027 yılında da mevcut finansal raporlama düzenini kullanacak. Yeni tablo biçimleri ile tekdüzen hesap planının uygulanması bir yıl ertelendi.",
  key: { old: "01.01.2027", neu: "01.01.2028", ks: "Yeni raporlama düzeninin başlangıcı" },
  body: [
    "SEDDK, finansal raporlama yönetmeliği ile finansal tabloların sunumuna ve sigortacılık tekdüzen hesap planına ilişkin tebliğlerdeki tarihleri değiştirdi.",
    "Finansal tabloların biçimini, içeriğini ve hesap planını yenileyen düzenlemeler 2023'te yayımlanmıştı. Başlangıç geçen yıl 1 Ocak 2026'dan 1 Ocak 2027'ye alınmıştı; bu ikinci erteleme oldu."
  ],
  who: ["Sigorta, reasürans ve emeklilik şirketleri", "Bağımsız denetim kuruluşları", "Finansal raporlama yazılımı sağlayıcıları"],
  todo: ["2027 raporlama takviminizi mevcut hesap planı ve tablo biçimlerine göre hazırlayın"],
  dates: [["2026-12-16", "Yayım ve yürürlük"], ["2028-01-01", "Yeni raporlama düzeninin başlangıcı"]],
  src: [["Foreks, 16.12.2026", "https://www.foreks.com/haber/detay/6b21ba6202cc4f6e734a3698/PICNEWS/tr/sigorta-sirketlerinde-yeni-finansal-raporlama-duzenine-gecis-bir-yil-ertelendi-16-12-26/"], ["Alomaliye, yönetmelik metni", "https://www.alomaliye.com/2026/12/16/sigorta-reasurans-ve-emeklilik-sirketlerinin-finansal-raporlama-yonetmeliginde-degisiklik/"], ["Alomaliye, finansal tablolar tebliği", "https://www.alomaliye.com/2026/12/16/sigorta-reasurans-ve-emeklilik-sirketlerinin-finansal-tablolarinin-sunumu-tebliginde-degisiklik/"]] },

{ id: "dis-finansman-para-birimi", d: "2026-12-16", kind: "m", cat: ["finans"], imp: "usul",
  kurum: "Hazine ve Maliye Bakanlığı", tur: "Yönetmelik değişikliği", rg: "33462", yur: "Yayım günü",
  title: "Kamu projelerinin dış finansmanında para birimi şartının istisnaları yeniden düzenlendi",
  spot: "4749 sayılı Kanun kapsamındaki dış finansmanın ticari sözleşmeyle aynı para biriminden olması kuralı korundu. Dört durumda farklı para birimi kullanılabilecek.",
  key: { kv: "4 istisna", ks: "Ticari sözleşmeden farklı para birimiyle dış finansman" },
  body: [
    "Farklı para birimine izin verilen durumlar: resmî finansman fonları; uluslararası ve bölgesel kuruluşlardan sağlanan finansman; geçmişte yapılmış harcama ve ödemelerin finansmanında kullanılan kısım; finansman tutarına eklenen ihracat kredisi sigorta primleri.",
    "Değişiklik, dış finansman sağlanmasına ilişkin usul ve esasları belirleyen 2014 tarihli yönetmelikte yapıldı."
  ],
  who: ["Dış finansmanla proje yürüten kamu kurumları", "Bu projelerde ticari sözleşme imzalayan yükleniciler"],
  todo: [],
  dates: [["2026-12-16", "Yayım ve yürürlük"]],
  src: [["Alomaliye, yönetmelik metni", "https://www.alomaliye.com/2026/12/16/4749-sayili-kanun-kapsaminda-dis-finansman-yonetmeliginde-degisiklik/"], ["Foreks, 16.12.2026", "https://www.foreks.com/haber/detay/6b21bc345623134edb2dcebd/PICNEWS/tr/hazine-den-dis-finansmanda-para-birimi-duzenlemesi-16-12-26/"]] },

{ id: "e-beyan-kurumlar-vergisi-test", d: "2026-12-16", kind: "d", cat: ["vergi", "muhasebe"], imp: "bilgi",
  kurum: "Gelir İdaresi Başkanlığı", tur: "Duyuru", rg: null, yur: "Planlanan: 1 Nisan 2027",
  title: "Yeni sistemdeki kurumlar vergisi beyannamesi teste açıldı; kullanım 1 Nisan 2027'de",
  spot: "Gelir İdaresi Başkanlığı, 0010 kodlu Kurumlar Vergisi Beyannamesi'ni Dijital Vergi Dairesi'ndeki e-Beyan Test ortamında kullanıma açtı. 2026 dönemine ait beyanname için uygulamanın 1 Nisan 2027'de açılması planlanıyor.",
  key: { kv: "1 Nisan 2027", ks: "Beyannamenin açılması planlanan tarih" },
  body: [
    "e-Beyanname yetkisi bulunan mükellefler ve meslek mensupları mevcut kullanıcı kodu ve şifreleriyle teste girebiliyor. Beyanname, Dijital Vergi Dairesi'nde 'e-Beyan Test' modülündeki 'Yeni Beyanname' adımından açılıyor.",
    "Test isteğe bağlı. Sonuç ve öneriler duyurudaki e-posta adresine iletilebiliyor; tablolara ilişkin kılavuzlar Dijital Vergi Dairesi'nin 'Kılavuzlar' bölümünde bulunuyor."
  ],
  who: ["Kurumlar vergisi mükellefleri", "Mali müşavirler ve yeminli mali müşavirler"],
  todo: ["Yeni ekranları 1 Nisan'dan önce tanımak isterseniz beyannameyi e-Beyan Test ortamında deneyin"],
  dates: [["2026-12-16", "Duyuru"], ["2027-04-01", "Planlanan uygulamaya açılış"]],
  src: [["Alomaliye, GİB duyurusu, 16.12.2026", "https://www.alomaliye.com/2026/12/16/0010-vergi-kodlu-kurumlar-vergisi-beyannamesine-iliskin-onemli-duyuru/"]] },

{ id: "vergi-borclulari-listesi-2026", d: "2026-12-16", kind: "d", cat: ["vergi"], imp: "bilgi",
  kurum: "Gelir İdaresi Başkanlığı", tur: "Duyuru", rg: null, yur: "16–30 Aralık 2026",
  title: "Vergi borçluları listesi açıklandı: 79.211 mükellefin borcu 2 trilyon 275 milyar TL",
  spot: "Gelir İdaresi Başkanlığı, bir vergi dairesine 5 milyon TL'yi aşan vadesi geçmiş borcu bulunan mükelleflerin listesini internet sitesinde yayımladı. Liste 30 Aralık'a kadar açık kalacak.",
  key: { old: "56.086", neu: "79.211", ks: "Listedeki mükellef sayısı, geçen yıl ve bu yıl" },
  body: [
    "Listede 17.870 gerçek kişi ile 61.341 tüzel kişi var. Toplam borç geçen yıl 1 trilyon 507 milyar TL idi.",
    "Faaliyetini sürdüren 19.218 mükellefin borcu 451,3 milyar TL. Kalan 1 trilyon 823 milyar TL, mükellefiyeti sona ermiş 59.993 kişi ve kuruluşa ait.",
    "1 Haziran 2025 ile 31 Mayıs 2026 arasında kesinleşen vergi ve cezası 5 milyon TL'yi aşan 6.798 mükellef ayrı bir listede yer alıyor; bu listenin toplamı 206,2 milyar TL."
  ],
  tbl: { cap: "Vadesi geçmiş borçlar listesi", h: ["Grup", "Mükellef", "Borç"], r: [["Faaliyetini sürdürenler", "19.218", "451,3 milyar TL"], ["Mükellefiyeti sona erenler", "59.993", "1 trilyon 823 milyar TL"], ["Toplam", "79.211", "2 trilyon 275 milyar TL"]] },
  who: ["Mükellefler", "Mali müşavirler", "Kredi ve tedarikçi riski izleyen finans birimleri"],
  todo: [],
  dates: [["2026-11-20", "Borç durumuna esas tarih"], ["2026-12-16", "GİB sitesinde ilan"], ["2026-12-30", "İlanın son günü"]],
  src: [["Ekonomi Gazetesi, 16.12.2026", "https://www.ekonomigazetesi.com/ekonomi/gib-vergi-borclularini-acikladi-94633"], ["Milli Nizam, 16.12.2026", "https://www.millinizam.com/ekonomi/vergi-borclulari-listesi-2026-79-bin-mukellef/49632/"], ["Kocatepe Gazetesi, 16.12.2026", "https://www.kocatepegazetesi.com/vergi-yuzsuzleri-listesi-aciklandi-tek-bir-sirketin-borcu-21-milyar-lirayi-asti/414666/"]] },

{ id: "potansiyel-ihracatci-2-milyar-avro", d: "2026-12-16", kind: "g", cat: ["finans", "distic"], imp: "kolay",
  kurum: "Ticaret Bakanlığı", tur: "Finansman projesi", rg: null, yur: "Başvuru takvimi açıklanmadı",
  title: "Henüz ihracat yapmayan imalatçılara 2 milyar avroya kadar uzun vadeli kaynak",
  spot: "Dünya Bankası, ihracat potansiyeli yüksek ama henüz ihracat yapmayan imalat firmalarına VakıfBank aracılığıyla 2 milyar avroya kadar finansman sağlayacak projeyi onayladı. Firmalar kaynağı Türk lirası olarak kullanacak.",
  key: { kv: "2 milyar €", ks: "VakıfBank aracılığıyla sağlanacak kaynağın üst sınırı" },
  body: [
    "İmalat ve İstihdam İçin Özel Sermaye Projesi'nde Hazine ve Maliye Bakanlığı karşı garanti, Dünya Bankası 1 milyar avroya kadar kısmi garanti veriyor. Uluslararası kaynağın vadesi 10 yıl ve üzeri; Dünya gazetesi vadeyi 12 yıl olarak aktarıyor.",
    "Firmaları Ticaret Bakanlığı veri analitiği ve saha çalışmalarıyla belirleyecek, VakıfBank bu firmalara doğrudan ulaşarak finansman ihtiyacını değerlendirecek. Proje koşullarını ve bankacılık kriterlerini karşılamak gerekiyor.",
    "Finansmana erişen firmalar İhracat Akademisi eğitimlerine, hedef pazar araştırmasına, pazara giriş, belgelendirme ve e-ihracat desteklerine de yönlendirilecek. Faiz oranı ve firma başına üst limit açıklanmadı."
  ],
  who: ["İhracata başlamak isteyen imalatçılar", "Finans birimleri"],
  todo: [],
  dates: [["2026-12-16", "Açıklandı"]],
  src: [["Alomaliye, 16.12.2026", "https://www.alomaliye.com/2026/12/16/potansiyel-ihracatcilara-2-milyar-avroluk-finansman/"], ["Dünya, 16.12.2026", "https://www.dunya.com/ekonomi/turk-bankacilik-tarihinde-rekor-dev-finansmana-onay-cikti-haberi-851142"], ["Türkiye Ajansı, 16.12.2026", "https://www.turkiyeajansi.com/haber/imalat-firmalarina-10-yil-vadeli-ihracat-finansmani-962179"]] },

/* ───────── 17 ARALIK ───────── */
{ id: "ab-paslanmaz-sicak-hadde-damping-turkiye", d: "2026-12-17", kind: "m", cat: ["distic"], imp: "yuk",
  kurum: "Avrupa Komisyonu", tur: "Uygulama Tüzüğü (AB) 2026/2756", rg: null, yur: "18 Aralık 2026",
  title: "AB, Türkiye'den gelen sıcak haddelenmiş paslanmaz çelikte %17,3 vergiyi sürdürüyor",
  spot: "Avrupa Komisyonu; Endonezya, Çin ve Tayvan menşeli sıcak haddelenmiş paslanmaz sac ve rulolara uyguladığı damping vergisini uzattı. Türkiye'den sevk edilen aynı ürünler de menşei ne beyan edilirse edilsin %17,3 vergi ödemeye devam edecek.",
  key: { kv: "%17,3", ks: "Türkiye'den sevk edilen ürünlere uygulanan damping vergisi" },
  body: [
    "16 Aralık tarihli tüzük 17 Aralık'ta AB Resmî Gazetesi'nde yayımlandı. Karar, Avrupa çelik üreticileri birliği EUROFER'in talebiyle 3 Ekim 2025'te açılan süre sonu incelemesinin ardından alındı; önlemler beş yıl daha uygulanacak.",
    "Vergi 2020'de getirilmiş, etkisiz kılma soruşturmasının ardından Nisan 2023'te Türkiye'den sevk edilen ürünlere genişletilmişti. Yeni tüzükte Türk üreticilere tanınmış bir muafiyet yer almıyor.",
    "Kapsamda 7219 ve 7220 pozisyonlarındaki, sıcak haddelemeden ileri işlem görmemiş paslanmaz yassı ürünler var. Rulo hâlinde olmayan, genişliği 600 mm ve üzeri ile kalınlığı 10 mm'yi aşan ürünler kapsam dışında."
  ],
  tbl: { cap: "Uygulanan damping vergisi oranları", h: ["Menşe ya da sevk ülkesi", "Oran"], r: [["Türkiye'den sevk edilen ürünler", "%17,3"], ["Endonezya", "%17,3"], ["Çin", "%9,2 – %19,0"], ["Tayvan", "%4,1 – %7,5"]] },
  who: ["AB'ye paslanmaz çelik ihraç eden firmalar", "Paslanmaz çelik üreticileri"],
  todo: ["AB'ye sevk edeceğiniz sıcak haddelenmiş paslanmaz ürünlerde %17,3 vergiyi fiyat teklifine yansıtın"],
  dates: [["2023-04-18", "Önlemin Türkiye'ye genişletilmesi"], ["2026-12-17", "Tüzüğün yayımı"], ["2026-12-18", "Yürürlük"]],
  src: [["EUR-Lex, Tüzük (AB) 2026/2756", "https://eur-lex.europa.eu/eli/reg_impl/2026/2756/oj"], ["SteelOrbis", "https://www.steelorbis.com/steel-news/latest-news/eu-maintains-ad-duties-on-hot-rolled-stainless-steel-imports-from-three-countries-including-shipments-from-turkey-1499011.htm"], ["Ticaret Bakanlığı, 2023 kararı", "https://ticaret.gov.tr/ithalat/ticaret-politikasi-savunma-araclari/turk-ihrac-urunlerine-yonelik-tpsa-onlemleri/tpsa-onlemlerine-iliskin-son-gelismeler/ab-tarafindan-bazi-sicak-haddelenmis-paslanmaz-celik-sac-ve-rulolarin-ithalatinda-onlemlerin-etkisiz-kilinmasi-sorusturmasi-sonuclandi"], ["SMM", "https://news.metal.com/newscontent/7JYZ4CS4NE6WJW2A5ZJNLQVOBOBZXNTW5F3REFY-smm-stainless-steel-flash-eu-extends-duties-on-hot-rolled-stainless-steel-from-indonesia-chinese-mainland-and-taiwan"]] },

{ id: "reeskont-avans-faizi-aralik-2026", d: "2026-12-17", kind: "m", cat: ["finans", "muhasebe"], imp: "kolay",
  kurum: "TCMB", tur: "Tebliğ", rg: "33463", yur: "Yayım günü",
  title: "Merkez Bankası reeskont faizini %36,75'e, avans faizini %37,75'e indirdi",
  spot: "Vadesine en çok üç ay kalan senetler karşılığında yapılan reeskont işlemlerinde iskonto oranı yıllık %38,75'ten %36,75'e, avans işlemlerinde faiz oranı %39,75'ten %37,75'e düştü. Oranlar ticari temerrüt faizini ve kanuni faizi de belirliyor.",
  key: { old: "%38,75", neu: "%36,75", ks: "Reeskont işlemlerinde yıllık iskonto oranı" },
  body: [
    "Merkez Bankası'nın tebliği 17 Aralık 2026 tarihli, 33463 sayılı Resmî Gazete'de yayımlandı ve aynı gün yürürlüğe girdi. İki oran da 2'şer puan indi; önceki oranlar 20 Aralık 2025'te belirlenmişti.",
    "Kanuni faiz, önceki yılın 31 Aralık günü geçerli reeskont oranının %80'i üzerinden hesaplanıyor; ticari temerrüt faizinde avans oranı esas alınıyor. Ekotürk'ün hesabına göre oranlar yıl sonuna kadar değişmezse 2027'de kanuni faiz %31'den %29,4'e, ticari temerrüt faizi %39,75'ten %37,75'e inecek."
  ],
  tbl: { h: ["İşlem", "Önceki", "Yeni"], r: [["Reeskont (iskonto oranı)", "%38,75", "%36,75"], ["Avans (faiz oranı)", "%39,75", "%37,75"]] },
  who: ["Senet karşılığı finansman kullanan işletmeler", "Alacak takibi yapan şirketler", "Mali müşavirler ve avukatlar"],
  todo: ["17 Aralık'tan itibaren reeskont ve avans hesaplarında yeni oranları kullanın", "2027 faiz hesaplarınız için 31 Aralık 2026'da geçerli oranları kontrol edin"],
  dates: [["2026-12-17", "Yayım ve yürürlük"], ["2026-12-31", "2027 kanuni faizine esas gün"]],
  src: [["CNBC-e, 17.12.2026", "https://www.cnbce.com/faiz/merkez-bankasindan-yeni-faiz-hamlesi-reeskont-ve-avans-oranlari-degisti-h44220"], ["Ekotürk, 17.12.2026", "https://www.ekoturk.com/ekonomi-verileri/tcmb-reeskont-ve-avans-faizlerini-dusurdu"], ["Demiray Din Hukuk, kanuni faiz hesabı", "https://www.demiraydinhukuk.com/post/yasal-faiz-orani"]] },

{ id: "dogal-cicek-soganlari-2027-ihracat", d: "2026-12-17", kind: "m", cat: ["distic"], imp: "usul",
  kurum: "Tarım ve Orman Bakanlığı", tur: "Tebliğ 2026/32", rg: "33463", yur: "1 Ocak 2027",
  title: "Doğal çiçek soğanlarının 2027 ihracat listesi ve kotaları belli oldu",
  spot: "Tarım ve Orman Bakanlığı, 2027'de ihracı yasak, kotaya bağlı ve yalnızca üretimden ihraç edilebilecek doğal çiçek soğanlarını belirledi. Kota kapsamındaki altı türden dördü doğadan toplanamayacak.",
  key: { kv: "6 tür", ks: "2027'de ihracatı kotaya bağlı doğal çiçek soğanı" },
  body: [
    "Salepgillerin tamamı ile Allium, Crocus, Fritillaria, Lilium, Muscari, Tulipa ve Sternbergia'nın da aralarında olduğu cinsler doğadan toplanarak ihraç edilemeyecek. Salepgillerin yumruları ve drogları toz, tablet ya da başka bir biçimde de ihraç edilemiyor.",
    "Kotalı türlerde firmaların payını Teknik Komite belirleyecek, paylar Bakanlık onayıyla kesinleşecek ve firmalar arasında devredilemeyecek. Akzambak, Adıyaman lalesi ve safranın da bulunduğu bir grup tür yalnızca üretimden ihraç edilebilecek.",
    "Tebliğ, GTİP 0601.10.90.10.00'da yer alan doğal çiçek soğanlarını kapsıyor ve 2026 listesini belirleyen 2025/32 sayılı tebliğin yerini alıyor. İhracatta yanlış beyana Tohumculuk Kanunu ile Kaçakçılıkla Mücadele Kanunu, izinsiz doğadan toplamaya Çevre Kanunu uygulanacak."
  ],
  tbl: { cap: "2027 ihracat kotaları (adet)", h: ["Tür", "Doğadan", "Üretimden"], r: [["Galanthus elwesii", "Yok", "7.000.000"], ["Galanthus woronowii", "1.500.000", "6.500.000"], ["Cyclamen hederifolium", "Yok", "3.000.000"], ["Cyclamen coum", "150.000", "800.000"], ["Cyclamen cilicium", "Yok", "500.000"], ["Eranthis hyemalis", "Yok", "500.000"]] },
  who: ["Çiçek soğanı ihracatçıları", "Çiçek soğanı üreticileri", "Gümrük müşavirleri"],
  todo: ["Kotalı türlerde Teknik Komite'nin firma bazındaki tahsisini takip edin", "Yalnızca üretimden ihraç edilebilen türlerde Hasat Belgesi'ni, CITES kapsamındaki türlerde CITES iznini ihracattan önce alın"],
  dates: [["2026-12-17", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Hukuki Haber, tebliğ metni", "https://www.hukukihaber.net/dogal-cicek-soganlarinin-2027-yili-ihracat-listesi-hakkinda-teblig-no-202632"], ["CNBC-e, 17.12.2026", "https://www.cnbce.com/tarim/salepgillerden-kardelene-2027de-ihracati-yasaklanan-cicek-soganlari-belli-oldu-h44221"], ["Endeks24, 17.12.2026", "https://www.endeks24.com/17-aralik-resmi-gazete-si-cicek-sogani-ihracati-imar-ve-kdv-kararlari"]] },

{ id: "aym-karsi-vekalet-ucreti-kdv", d: "2026-12-17", kind: "d", cat: ["vergi", "muhasebe"], imp: "bilgi",
  kurum: "Anayasa Mahkemesi", tur: "Bireysel başvuru kararı", rg: "33463", yur: "Yayım günü",
  title: "AYM: Karşı vekâlet ücretinden KDV kesilmesi mülkiyet hakkını ihlal etmiyor",
  spot: "Sigorta şirketinin karşı tarafın avukatına ödediği vekâlet ücretinden KDV kesmesini Anayasa Mahkemesi mülkiyet hakkına aykırı bulmadı. Mahkemeye göre kesintinin belirli ve öngörülebilir bir yasal temeli var.",
  key: { kv: "1.078,67 TL", ks: "Başvuruya konu KDV kesintisi" },
  body: [
    "Başvurucu avukat, karşı vekâlet ücretinin yargılama gideri olduğunu ve hizmet almayan tarafın ödemesinin KDV'ye tabi tutulamayacağını savunuyordu. İstanbul 12. Vergi Mahkemesi, kesintinin iptali için açılan davayı 30 Eylül 2024'te kesin olarak reddetmişti.",
    "Vergi mahkemesi, sigorta şirketlerinin karşı vekâlet ücretinden 5/10 oranında KDV tevkifatı yapması gerektiğini; ücretin, avukatın kazanan tarafa verdiği hizmetin karşılığı olduğunu belirtmişti. Anayasa Mahkemesi bu yorumun Danıştay içtihadıyla uyumlu olduğunu kaydetti.",
    "17 Haziran 2026 tarihli karar (Başvuru No: 2024/59944) oy birliğiyle alındı ve 17 Aralık'ta Resmî Gazete'de yayımlandı."
  ],
  who: ["Avukatlar", "Sigorta şirketleri", "Mali müşavirler"],
  todo: [],
  dates: [["2026-06-17", "Anayasa Mahkemesi kararı"], ["2026-12-17", "Resmî Gazete'de yayım"]],
  src: [["Medya Haber, 17.12.2026", "https://www.medyahaber.com/ekonomi/anayasa-mahkemesinden-karsi-veklet-ucretinde-kdv-kesintisi-karari/26771"], ["Endeks24, 17.12.2026", "https://www.endeks24.com/17-aralik-resmi-gazete-si-cicek-sogani-ihracati-imar-ve-kdv-kararlari"], ["Genç Gazete, 17.12.2026 Resmî Gazete içindekiler", "https://www.gencgazete.net/17-aralik-2026-resmi-gazete-yayimlandi-faiz-oranlari-hsk-ve-anayasa-mahkemesi-kararlari"]] },

{ id: "bddk-kredi-yapilandirma-48-ay", d: "2026-12-17", kind: "m", cat: ["finans"], imp: "kolay",
  kurum: "BDDK", tur: "Kurul Kararı 11619", rg: null, yur: "17 Aralık 2026",
  title: "Kredi kartı ve ihtiyaç kredisi borçları 48 aya kadar yapılandırılabilecek",
  spot: "BDDK, ödenmemiş kredi kartı borçları ile 30 günden fazla gecikmiş ihtiyaç kredilerinin 48 aya kadar vadeyle yeniden yapılandırılmasına izin verdi. Başvuru için karar tarihinden itibaren üç ay süre var.",
  key: { kv: "48 ay", ks: "Yapılandırmada azami vade" },
  body: [
    "17 Aralık 2026 tarihli ve 11619 sayılı karar, son ödeme tarihinde dönem borcu kısmen ya da tamamen ödenmemiş bireysel kredi kartlarını ve karar tarihi itibarıyla anapara veya faizi 30 günden fazla gecikmiş ihtiyaç kredilerini kapsıyor. Daha önce yapılandırılmış borçlar ve kredili mevduat hesapları da kapsamda.",
    "Yapılandırma borçlunun başvurusuna bağlı ve başvuru tarihindeki bakiye üzerinden yapılıyor. Yapılandırılan kart borcunun yarısı ödenene kadar kart limiti artırılamıyor; ihtiyaç kredisi yapılandırılırken ek kredi kullandırılmıyor.",
    "Yapılandırılan kart borçlarında aylık akdi faiz, 18 Aralık'ta yayımlanan Merkez Bankası tebliğine göre Aralık 2026 referans oranı olan %2,94'ü aşamayacak. BDDK aynı gün açıkladığı ayrı kararlarla tüketici kredilerinde vade sınırlarını ve taksitli nakit avans kurallarını da değiştirdi. 11620 sayılı kararla 36 ay vade uygulanabilen kredi tutarı 125 bin TL'den 250 bin TL'ye çıktı; bu tutarı aşan kredilerde azami vade 12 aydan 24 aya uzadı."
  ],
  tbl: { cap: "Aynı gün açıklanan kurallar", h: ["Konu", "Kural"], r: [["Yapılandırmada azami vade", "48 ay"], ["Başvuru süresi", "17 Aralık 2026'dan itibaren 3 ay"], ["Yapılandırılan kart borcunda aylık akdi faiz", "En çok %2,94"], ["Tüketici kredisinde azami vade (Karar 11620)", "250 bin TL ve altı 36 ay, üzeri 24 ay"], ["Kredi kartıyla taksitli nakit avans (ayrı karar)", "En çok 3 ay; kart limitinin %25'i ve 40 bin TL ile sınırlı"]] },
  who: ["Kredi kartı ve ihtiyaç kredisi borcu olanlar", "Bankalar ve finansman şirketleri"],
  todo: ["Yapılandırma için borcunuzun bulunduğu bankaya 17 Mart 2027'ye kadar başvurun", "Teklifi kabul etmeden önce taksit tutarını, faiz oranını ve toplam geri ödemeyi inceleyin"],
  warn: "Yapılandırma borç silme değildir; başvuru süresi kaçırılırsa yararlanılamayabilir.",
  dates: [["2026-12-17", "BDDK kararı"], ["2027-03-17", "Başvuru süresinin sonu"]],
  src: [["Endeks24, 18.12.2026", "https://www.endeks24.com/bddk-kredi-karti-ve-ihtiyac-kredisi-borclarina-48-ay-yapilandirma-getirdi"], ["Haberton, 18.12.2026", "https://haberton.com/kredi-karti-ve-ihtiyac-kredisi-borclarina-48-ay-yapilandirma-kimler-basvurabilir-sartlar-neler/"], ["Yeniçağ, 18.12.2026", "https://www.yenicaggazetesi.com/bddkdan-kredi-karti-ve-ihtiyac-kredisi-borclarina-48-aya-kadar-yapilandirma-imkani-1098917h.htm"], ["YatırımX, 11620 sayılı karar", "https://www.yatirimx.com.tr/ekonomi/bddk-ihtiyac-kredisi-vadelerini-uzatti-250-bin-tlye-36-ay-vade/29941"]] },

{ id: "indirimli-satis-reklam-cezalari-2026", d: "2026-12-17", kind: "d", cat: ["denetim"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Reklam Kurulu duyurusu", rg: null, yur: "17 Aralık 2026",
  title: "Reklam Kurulu indirim reklamlarında 159 dosyada aykırılık buldu",
  spot: "Reklam Kurulu 2026'da indirimli satış reklamlarına ilişkin 167 dosyayı karara bağladı. Aykırı bulunan 159 dosyada reklamlar durduruldu ve toplam 47 milyon TL'yi aşan idari para cezası verildi.",
  key: { kv: "159 dosya", ks: "İndirim reklamlarında aykırılık bulunan dosya" },
  body: [
    "Ticaret Bakanlığı'nın 17 Aralık açıklamasına göre cezalar, reklamların yayımlandığı mecralara göre belirlendi. Kasım indirim kampanyalarına ilişkin Reklam Kurulu incelemeleri henüz tamamlanmadı.",
    "1 Ağustos 2026'da yürürlüğe giren yönetmelik değişikliğiyle belirli şartlara bağlı indirimler ile sadakat programlarına ilişkin reklamlar da kapsama alınmıştı. Bakanlık, gerçek dışı indirim vaatlerine karşı denetimlerin süreceğini bildirdi."
  ],
  who: ["Perakende ve e-ticaret işletmeleri", "Reklam veren markalar ve ajanslar"],
  todo: [],
  dates: [["2026-08-01", "Koşullu indirim ve sadakat programı reklamlarını kapsayan değişikliğin yürürlüğü"], ["2026-12-17", "Bakanlık açıklaması"]],
  src: [["Gazete26, 17.12.2026", "https://www.gzt26.com/aldatici-indirim-reklamlarina-rekor-miktarda-ceza"], ["Yeni Ankara, 17.12.2026", "https://www.yeniankara.com.tr/ekonomi/sahte-indirimin-faturasi-agir-oldu-159-reklam-durduruldu-194236"]] },

/* ───────── 18 ARALIK ───────── */
{ id: "gm-gmy-yazili-sinav-sonuclari-2026", d: "2026-12-18", kind: "d", cat: ["gumruk"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı / Hacettepe Üniversitesi", tur: "Sınav duyurusu", rg: null, yur: "18 Aralık 2026",
  title: "Gümrük müşavirliği ve yardımcılığı yazılı sınav sonuçları açıklandı",
  spot: "15 Kasım 2026'da yapılan gümrük müşavirliği ve gümrük müşavir yardımcılığı yazılı sınavlarının sonuçları 18 Aralık'ta duyuruldu. Adaylar sonuçlarını Hacettepe Üniversitesi'nin sınav sitesinden öğreniyor.",
  key: { kv: "18 Aralık", ks: "Sonuçların duyurulduğu gün" },
  body: [
    "Ticaret Bakanlığı'nın duyurusuna göre sonuçlara sinav.hacettepe.edu.tr adresinden ulaşılıyor. Sınavların soru kitapçıkları ve cevap anahtarları kasımda aynı sitede yayımlanmıştı.",
    "Gümrük Yönetmeliği'nin 566. maddesine göre gümrük müşavirliği yazılı sınavını kazananlar, Bakanlığın belirleyeceği yer ve zamanda sözlü sınava alınıyor. Geçen dönemin sözlü sınavı 25–26 Mart 2026'da yapılmıştı."
  ],
  who: ["Gümrük müşavirliği adayları", "Gümrük müşavir yardımcılığı adayları"],
  todo: ["Sonucunuzu sinav.hacettepe.edu.tr adresinden öğrenin", "Gümrük müşavirliği yazılı sınavını kazandıysanız sözlü sınav duyurusu için Ticaret Bakanlığı'nın duyurular sayfasını takip edin"],
  dates: [["2026-11-15", "Yazılı sınav"], ["2026-12-18", "Sonuçların açıklanması"]],
  src: [["Ticaret Bakanlığı, sınav sonuçları duyurusu", "https://ticaret.gov.tr/duyurular/gumruk-musavirligi-ve-gumruk-musavir-yardimciligi-yazili-sinav-sonuclari"], ["İstanbul Gümrük Müşavirleri Derneği, 18.12.2026", "https://www.igmd.org.tr/gumruk-musavirligi-ve-gumruk-musavir-yardimciligi-yazili-sinav-sonuclari_haberi"], ["Ticaret Bakanlığı, 2025 sözlü sınav duyurusu", "https://ticaret.gov.tr/duyurular/2025-yili-gumruk-musavirligi-sozlu-sinavina-katilmaya-hak-kazanan-adaylara-iliskin-duyuruguncelleme"]] },

{ id: "abd-iran-yaptirim-dort-turk-sirketi", d: "2026-12-18", kind: "d", cat: ["distic", "denetim"], imp: "bilgi",
  kurum: "ABD Hazine Bakanlığı (OFAC)", tur: "Yaptırım kararı", rg: null, yur: "18 Aralık 2026",
  title: "ABD, İran petrolü ticareti gerekçesiyle dört Türk şirketini yaptırım listesine aldı",
  spot: "ABD, 18 Aralık'ta İran'ın petrol ve petrokimya ticaretini hedef alan yeni yaptırımlar açıkladı. Yedi ülkeden 12 şirket, dört kişi ve bir tankerin eklendiği listede Türkiye'den dört şirket ile bir yönetici var.",
  key: { kv: "4 şirket", ks: "Türkiye'den OFAC yaptırım listesine eklenenler" },
  body: [
    "Listeye Gaziantep'ten Ekonet Tekstil ve Ambalaj, İstanbul'dan Sonic Petrokimya ve BHD Dış Ticaret, İzmir'den AGS Parafin eklendi. ABD makamları, şirketlerin 2023 ve 2024'te İran menşeli petrol ya da petrokimya ürünü ticareti yaptığını ileri sürüyor. Karar 13846 sayılı ABD başkanlık kararnamesine dayanıyor.",
    "Listedekilerin ABD yetki alanındaki mal varlıkları donduruluyor, ABD'li kişi ve kuruluşların onlarla izinsiz işlem yapması yasaklanıyor. Bu kişilerin %50 ya da daha fazlasına sahip olduğu şirketler de kapsama giriyor.",
    "Yaptırım, Türkiye'deki banka hesaplarını kendiliğinden dondurmuyor; ancak uluslararası transfer, muhabir banka, akreditif ve teminat mektubu işlemlerinde güçlük doğurabiliyor."
  ],
  who: ["Petrol ve petrokimya ürünü ticareti yapan firmalar", "Dolarla ödeme yapan ithalatçı ve ihracatçılar", "Bankaların uyum birimleri"],
  todo: ["Tedarikçi ve müşterilerinizi OFAC yaptırım listesinde, ortaklık yapısıyla birlikte kontrol edin"],
  dates: [["2026-12-18", "Yaptırım kararı"]],
  src: [["Endeks24", "https://www.endeks24.com/abd-iran-petrol-ve-petrokimya-ticaretinde-17-hedefe-yaptirim-koydu"], ["BankaVitrini, 21.12.2026", "https://bankavitrini.com/abdden-dort-turk-sirketine-daha-yaptirim/"], ["Haber Ekspres", "https://www.haberekspres.com.tr/abdden-iran-petrolu-yaptirimi-turkiyeden-4-sirket-ve-1-yonetici-listede"]] },

{ id: "kredi-karti-faiz-esikleri-2027", d: "2026-12-18", kind: "m", cat: ["finans"], imp: "usul",
  kurum: "TCMB", tur: "Tebliğ 2026/14", rg: "33464", yur: "1 Ocak 2027; yapılandırma hükmü yayım günü",
  title: "Kredi kartında faiz eşikleri 1 Ocak'ta 40 bin ve 200 bin TL'ye çıkıyor",
  spot: "Merkez Bankası, kredi kartı azami faizinin belirlenmesinde esas alınan dönem borcu sınırlarını 30 bin ve 180 bin TL'den 40 bin ve 200 bin TL'ye yükseltti. Yapılandırılan kart borçlarında aylık akdi faiz %2,94'ü aşamayacak.",
  key: { old: "30 bin TL", neu: "40 bin TL", ks: "En düşük faiz diliminin üst sınırı" },
  body: [
    "Tebliğ 18 Aralık'ta 33464 sayılı Resmî Gazete'de yayımlandı. Dönem borcu sınırlarına ilişkin değişiklik 1 Ocak 2027'de, diğer hükümler yayım günü yürürlüğe girdi.",
    "BDDK kararıyla yapılandırılan kart borçlarında aylık akdi faiz, 1–31 Aralık 2026 için geçerli aylık referans oran olan %2,94'ü geçemeyecek; gecikme faizinde tebliğdeki en yüksek gecikme oranı esas alınacak.",
    "Tebliğ yeni eşikler için oran belirlemiyor; azami oranlar Merkez Bankası tarafından her ay ilan ediliyor. Aralık 2026'da eski eşiklere göre uygulanan azami aylık akdi faiz %3,08 ile %4,08 arasında; Ocak oranları ayrıca ilan edilecek."
  ],
  tbl: { cap: "Faiz dilimlerine esas dönem borcu sınırları", h: ["Dilim", "31 Aralık 2026'ya kadar", "1 Ocak 2027'den itibaren"], r: [["Birinci dilim", "30 bin TL'nin altı", "40 bin TL'nin altı"], ["İkinci dilim", "30 bin – 180 bin TL", "40 bin – 200 bin TL"], ["Üçüncü dilim", "180 bin TL'nin üzeri", "200 bin TL'nin üzeri"]] },
  who: ["Kredi kartı kullanan işletmeler ve kişiler", "Kurumsal kart kullanan şirketler", "Bankalar"],
  todo: ["Ocak ekstrelerinde dönem borcunuza uygulanan faiz dilimini yeni sınırlara göre kontrol edin"],
  dates: [["2026-12-18", "Yayım; yapılandırma faiz sınırının yürürlüğü"], ["2027-01-01", "Yeni dönem borcu sınırları"]],
  src: [["Endeks24, 18.12.2026", "https://www.endeks24.com/tcmb-kredi-karti-faiz-esiklerini-40-bin-ve-200-bin-liraya-cikardi"], ["Habertürk, 18.12.2026", "https://www.haberturk.com/ekonomi/merkez-bankasi-ndan-kredi-karti-azami-faiz-oranlari-duzenlemesi-3935862"], ["Sputnik Türkiye, 18.12.2026", "https://anlatilaninotesi.com.tr/20261218/merkez-bankasindan-kredi-karti-faizleri-ile-eft-ve-havale-ucretlerinde-yeni-duzenleme-1111108763.html"], ["Türkgün, 18.12.2026 Resmî Gazete", "https://www.turkgun.com/gundem/18-aralik-2026-resmi-gazete-kararlari-kredi-karti-faizleri/427237"]] },

{ id: "eft-havale-ucretleri-2027", d: "2026-12-18", kind: "m", cat: ["finans", "muhasebe"], imp: "yuk",
  kurum: "TCMB", tur: "Tebliğ 2026/15 ve 2026/16", rg: "33464", yur: "Yayım günü; 2027 ücretleri 1 Ocak 2027",
  title: "EFT, FAST ve havalede 2027 azami ücretleri %21 arttı",
  spot: "Merkez Bankası, banka ücretlerinin her yıl Aralık'ta bir sonraki yılın enflasyon hedefi dikkate alınarak belirlenmesine karar verdi. Para transferlerinde parasal sınırlar ve azami ücretler 2027 için %21 artırıldı.",
  key: { kv: "%21", ks: "2027'de para transferi ücret ve sınırlarındaki artış" },
  body: [
    "Finansal tüketicilerden ve ticari müşterilerden alınacak ücretlere ilişkin iki tebliğde yapılan değişiklikle, parasal sınırlar ve azami ücretlerin artışında TÜFE yerine Merkez Bankası'nın bir sonraki yıla ilişkin enflasyon hedefi esas alınacak. Tutarlar her yıl Aralık'ta belirlenip TCMB'nin internet sitesinde ilan edilecek ve izleyen yılın ilk gününden uygulanacak.",
    "Ticari müşteri tebliği esnaf, KOBİ ve şirketler dahil bankaların ticari müşterilerini kapsıyor. 2027 için açıklanan tabloya göre mobil ve internet bankacılığında 10.100 TL'ye kadar EFT ve FAST ücreti en çok 9,64 TL, aynı dilimde havale ücreti en çok 4,82 TL olacak."
  ],
  tbl: { cap: "2027 EFT ve FAST azami ücretleri (TL)", h: ["Kanal", "10.100 TL'ye kadar", "10.100,01 – 482.800 TL", "482.800 TL üzeri"], r: [["Mobil, internet, düzenli ödeme", "9,64", "19,31", "241,29"], ["ATM ve kiosk", "33,69", "67,38", "482,58"], ["Diğer kanallar", "48,24", "96,51", "965,19"]] },
  who: ["Bankalar", "Şirketlerin finans ve muhasebe birimleri", "Esnaf ve KOBİ'ler"],
  todo: ["2027 banka masrafı bütçenizi yeni azami ücretlere göre güncelleyin"],
  dates: [["2026-12-18", "Yayım ve yürürlük"], ["2027-01-01", "2027 ücret ve sınırlarının uygulanması"]],
  src: [["TGRT Haber (AA), 18.12.2026", "https://www.tgrthaber.com/ekonomi/tcmbden-kredi-karti-faizleri-ve-eftfast-ucretlerinde-yeni-duzenleme-1-ocak-2027den-3377842"], ["Sputnik Türkiye, 18.12.2026", "https://anlatilaninotesi.com.tr/20261218/merkez-bankasindan-kredi-karti-faizleri-ile-eft-ve-havale-ucretlerinde-yeni-duzenleme-1111108763.html"], ["Gazete Merhaba, 18.12.2026", "https://gazetemerhaba.com/ekonomi/18-aralik-resmi-gazete-kredi-karti-faizleri-borc-yapilandirmasi-ve-banka-ucretlerinde-yeni-duzenleme-127830"]] },

{ id: "mevduat-sigorta-limiti-2027", d: "2026-12-18", kind: "m", cat: ["finans"], imp: "bilgi",
  kurum: "TMSF", tur: "Fon Kurulu Kararı 2026/880", rg: "33464", yur: "1 Ocak 2027",
  title: "Mevduat ve katılım fonunda sigorta limiti 2027'de 1,6 milyon TL",
  spot: "TMSF, sigortaya tabi mevduat ve katılım fonu tutarını 1 Ocak 2027'den itibaren 1,2 milyon TL'den 1,6 milyon TL'ye çıkardı.",
  key: { old: "1,2 milyon TL", neu: "1,6 milyon TL", ks: "Sigorta kapsamındaki mevduat ve katılım fonu tutarı" },
  body: [
    "Fon Kurulu'nun 3 Aralık 2026 tarihli ve 2026/880 sayılı kararı 18 Aralık'ta Resmî Gazete'de yayımlandı. Yeni tutar, 24 Kasım 2026'da ilan edilen yeniden değerleme oranı dikkate alınarak belirlendi.",
    "Karar 5411 sayılı Bankacılık Kanunu'na dayanıyor; sigorta kapsamındaki tutar 400 bin TL artıyor."
  ],
  who: ["Mevduat ve katılım fonu sahipleri", "Bankalar ve katılım bankaları"],
  todo: [],
  dates: [["2026-12-18", "Yayım"], ["2027-01-01", "Yeni limitin uygulanması"]],
  src: [["Mynet Finans, 18.12.2026", "https://finans.mynet.com/haber/detay/ekonomi/resmi-gazete-de-yayimlandi-mevduatta-sigorta-limiti-2027-de-1-6-milyon-tl-ye-yukseldi/586931/"], ["Foreks, 18.12.2026", "https://www.foreks.com/haber/detay/6b2450e45623134edb2de6d8/PICNEWS/tr/tmsf-mevduat-sigortasi-limitini-yukseltti-18-12-26/"]] },

{ id: "taksi-hasilat-esasli-kazanc", d: "2026-12-18", kind: "m", cat: ["vergi", "muhasebe"], imp: "kolay",
  kurum: "Gelir İdaresi Başkanlığı", tur: "GVK Genel Tebliği 336", rg: "33464", yur: "Yayım günü",
  title: "Taksiciler hasılatın %10'unu kazanç sayan usule geçebilecek",
  spot: "Hasılatının tamamını taksi mali cihazla belgeleyen taksiciler, talep ederlerse gayrisafi hasılatın %10'u üzerinden vergilendirilebilecek. Usul en çok üç yıl uygulanıyor; 2027'de yararlanmak için son başvuru günü 31 Aralık.",
  key: { kv: "%10", ks: "Vergiye tabi kazanç sayılan hasılat payı" },
  body: [
    "Tebliğ, şehir içi yolcu taşımacılığında uygulanan hasılat esaslı kazanç tespitini taksiyle yolcu taşıyanları da kapsayacak şekilde genişletti. Gelir ve kurumlar vergisi mükellefleri yararlanabiliyor; hasılatın bir kısmını cihaz dışında tahsil edenler kapsam dışında.",
    "Bu kazançta akaryakıt ve bakım gibi giderler düşülmüyor, indirim ya da istisna uygulanmıyor. Usul, talep tarihini izleyen yılın başından itibaren en çok üç yıl sürüyor ve iki yıl dolmadan çıkılamıyor. Vergi Usul Kanunu'nun 353. maddesine göre bir takvim yılında iki kez ceza kesilenler o yıl ve izleyen iki yıl yararlanamıyor.",
    "Yıllık hasılatı 1 milyon TL olan bir taksicinin vergiye tabi kazancı 100 bin TL kabul ediliyor. Başvuru bağlı olunan vergi dairesine yazılı olarak ya da Dijital Vergi Dairesi üzerinden yapılıyor."
  ],
  who: ["Taksi işletmecileri", "Mali müşavirler"],
  todo: ["2027'den itibaren yararlanmak için 31 Aralık 2026'ya kadar bağlı olduğunuz vergi dairesine yazılı başvurun", "Hasılatın tamamının taksi mali cihazla belgelendiğinden emin olun"],
  dates: [["2026-12-18", "Yayım ve yürürlük"], ["2026-12-25", "Taksi mali cihaza geçiş son günü"], ["2026-12-31", "2027'de yararlanmak için başvuru son günü"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/18/gelir-vergisi-genel-tebligi-seri-no-336/"], ["Memurlar.net, 18.12.2026", "https://www.memurlar.net/haber/1187581/taksicinin-vergisinde-yeni-usul-hasilatin-yuzde-10-u-esas.html"], ["Ekotürk, 18.12.2026", "https://www.ekoturk.com/ekonomi-verileri/resmi-gazetede-yeni-duzenlemeler-vergilendirme-geri-kazanim-paylari-ve-para-cezalari-degisti"], ["Haberton, 18.12.2026", "https://haberton.com/gelir-vergisinde-yeni-donem-taksiciler-icin-yuzde-10-duzenlemesi-31-aralika-kadar-basvuru-yapilabilecek/"]] },

{ id: "gekap-2027-tutarlari", d: "2026-12-18", kind: "m", cat: ["vergi", "denetim"], imp: "yuk",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Tebliğ 2027/1", rg: "33464", yur: "1 Ocak 2027",
  title: "Geri kazanım katılım payları 2027'de %27,83 artıyor; poşette pay 1,30 TL",
  spot: "Lastik, akü, pil, yağ, elektrikli eşya, ilaç ve ambalajlar için alınan geri kazanım katılım payları 1 Ocak 2027'den itibaren 2026 yeniden değerleme oranı kadar artırıldı. Plastik alışveriş poşetinde pay 1 TL'den 1,30 TL'ye çıkıyor.",
  key: { old: "1 TL", neu: "1,30 TL", ks: "Plastik alışveriş poşeti başına katılım payı" },
  body: [
    "Tutarlar, Çevre Kanunu gereği her yıl bir önceki yılın yeniden değerleme oranıyla artırılıyor; 2026 için bu oran %27,83. Yeni tutarlar 1 Ocak – 31 Aralık 2027 arasında uygulanacak.",
    "Lityum içeren araç bataryalarında pay kilogram başına 310 TL, madeni yağda 10 TL, beyaz eşyada 5,40 TL. Plastik içecek ambalajlarında adet başına pay hacme göre 13 ile 53 kuruş arasında değişiyor."
  ],
  tbl: { cap: "Seçilmiş 2027 tutarları", h: ["Ürün", "Katılım payı"], r: [["Plastik alışveriş poşeti", "1,30 TL/adet"], ["Binek araç lastiği", "42 TL/adet"], ["Otobüs, kamyon ve kamyonet lastiği", "89 TL/adet"], ["İş makinesi lastiği", "210 TL/adet"], ["Kurşun asitli akü", "4,20 TL/kg"], ["Lityum içeren araç bataryası", "310 TL/kg"], ["Madeni yağ", "10 TL/kg"], ["Buzdolabı, soğutucu ve iklimlendirme cihazları", "6,70 TL/kg"], ["İlaç", "0,21 TL/kutu veya şişe"], ["Kâğıt-karton ambalaj", "4,20 TL/kg"]] },
  who: ["Lastik, akü, elektrikli eşya ve ambalajlı ürün piyasaya süren işletmeler", "Market ve perakende işletmeleri", "Mali müşavirler"],
  todo: ["1 Ocak 2027'den itibaren geri kazanım katılım payı hesaplarında yeni tutarları kullanın"],
  dates: [["2026-12-18", "Yayım"], ["2027-01-01", "Yeni tutarların uygulanması"]],
  src: [["Ekonomim, 18.12.2026", "https://www.ekonomim.com/ekonomi/lastikten-beyaz-esyaya-elektronikten-ilaca-2027-yili-geri-kazanim-katilim-paylari-belli-oldu-haberi-938308"], ["Ekotürk, 18.12.2026", "https://www.ekoturk.com/ekonomi-verileri/resmi-gazetede-yeni-duzenlemeler-vergilendirme-geri-kazanim-paylari-ve-para-cezalari-degisti"], ["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/12/18/geri-kazanim-katilim-payi-tutarlari-tebligi-2027-1/"], ["Türkgün, 17.12.2026, poşet bedeli", "https://www.turkgun.com/ekonomi/2027de-plastik-poset-fiyati-1-lira-30-kurus-olacak/426848"]] },

{ id: "afyon-urun-guvenligi-grup-baskanligi", d: "2026-12-18", kind: "m", cat: ["denetim", "distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Yönetmelik değişikliği", rg: "33464", yur: "Yayım günü",
  title: "Afyonkarahisar'a ürün güvenliği denetimleri grup başkanlığı eklendi",
  spot: "Ticaret Bakanlığı Taşra Teşkilatı Yönetmeliği'nde yapılan değişiklikle Ege Gümrük ve Dış Ticaret Bölge Müdürlüğü'ne bağlı ürün güvenliği denetimi birimlerine Afyonkarahisar eklendi.",
  key: { kv: "Afyonkarahisar", ks: "Ege'de yeni ürün güvenliği denetimleri grup başkanlığı" },
  body: [
    "Değişiklik, yönetmeliğin ekindeki teşkilat tablosunda İzmir'deki Ege Gümrük ve Dış Ticaret Bölge Müdürlüğü satırına, Denizli'den sonra Afyonkarahisar Ürün Güvenliği Denetimleri Grup Başkanlığı'nı ekliyor. Yönetmelik yayım günü yürürlüğe girdi."
  ],
  who: ["Afyonkarahisar ve çevresindeki üreticiler ve ithalatçılar", "Gümrük müşavirleri"],
  todo: [],
  dates: [["2026-12-18", "Yayım ve yürürlük"]],
  src: [["Müşavirler Kulübü, yönetmelik metni", "https://musavirlerkulubu.com.tr/mevzuat/ticaret-bakanligi-tasra-teskilati-hakkinda-yonetmelikte-degisiklik-yapilmasina-dair-yonetmelik-eYbxx"], ["Kurtalan Gazetesi, 18.12.2026 Resmî Gazete içindekiler", "https://www.kurtalangazetesi.com/haber/bugunku-resmi-gazete-de-neler-var-18-aralik-2026-kararlari-aciklandi-107922.html"]] },

{ id: "made-in-eu-ticaret-bakanligi-aciklama", d: "2026-12-18", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Açıklama", rg: null, yur: "Taslak; yürürlükte değil",
  title: "Ticaret Bakanlığı: AB'nin Made in EU düzenlemesi henüz yasalaşmadı, girişimler sürüyor",
  spot: "Avrupa Parlamentosu'nun 17 Aralık'ta müzakere pozisyonunu kabul etmesinin ardından Bakanlık, Sanayi Hızlandırma Yasası'nın henüz yasalaşmadığını ve üçlü müzakerelerin gerektiğini açıkladı. Türkiye, Türkiye'de monte edilen araçların ve üretilen parçaların AB üretimiyle eşdeğer sayılmasını istiyor.",
  key: { kv: "2027 ilk yarı", ks: "Bakanlığa göre sürecin en erken sonuçlanabileceği dönem" },
  body: [
    "Avrupa Komisyonu'nun 4 Mart 2026'da önerdiği Sanayi Hızlandırma Yasası, stratejik sektörlerde üçüncü ülke yatırımlarına şart getirmeyi, sanayi yatırımlarında izinleri hızlandırmayı ve belirli sektörlerde kamu alımları ile desteklerde AB menşeli ürünlere öncelik vermeyi öngörüyor. Avrupa Parlamentosu 17 Aralık'ta müzakere pozisyonunu 318 kabul, 185 ret ve 20 çekimser oyla kabul etti; üye ülkelerin daimi temsilcileri aynı gün ortak pozisyonda uzlaşamadı.",
    "Bakanlık, Parlamento oylamasının nihai kabul anlamına gelmediğini, yasalaşma için Komisyon, Parlamento ve Konsey arasında üçlü müzakere gerektiğini ve sürecin en erken 2027'nin ilk yarısında sonuçlanabileceğini bildirdi. Parlamento komitelerinde kabul edilen metinde AB, EFTA ve İngiltere'de monte edilen belirli araçlar Avrupa menşeli sayılırken Türkiye bu listede yer almıyor.",
    "Açıklamaya göre Türkiye, AB kurumları ve üye ülkelerle temaslarını sürdürecek, Gümrük Birliği'nden doğan hakları ve sanayinin çıkarlarını korumak için gerekli tedbirleri alacak; sanayiciye ve ihracatçıya yönelik destekler de sürecek. Ticaret Bakanı Bolat, kısıtlayıcı bir kararın Bakanlığın hesaplarına göre Avrupa'da 250 bin kişinin işini kaybetmesine yol açacağını söyledi."
  ],
  who: ["AB'ye ihracat yapan otomotiv ve yan sanayi firmaları", "AB'deki kamu alımlarına ürün veren ihracatçılar"],
  todo: [],
  dates: [["2026-03-04", "Komisyon önerisi"], ["2026-12-17", "Avrupa Parlamentosu müzakere pozisyonu"], ["2026-12-18", "Ticaret Bakanlığı açıklaması"]],
  src: [["Ekonomi Gazetesi, 18.12.2026", "https://www.ekonomigazetesi.com/ekonomi/ticaret-bakanligi-made-in-eu-henuz-yasalasmadi-girisimlerimiz-suruyor-94797"], ["Ekonomist, 18.12.2026", "https://www.ekonomist.com.tr/gundem/ticaret-bakanligindan-made-in-eu-aciklamasi-duzenleme-henuz-yasalasmadi-82064"], ["Ekovitrin", "https://www.ekovitrin.com/made-in-eu-cikmaza-girdi-turkiye-icin-kritik-gorusme-ertelendi"], ["Posta (AA), 19.12.2026", "https://www.posta.com.tr/ekonomi/bakan-bolattan-abye-made-in-eu-uyarisi-avrupada-250-bin-istihdam-kaybolur-3077496"]] },

{ id: "kgk-e-sinav-yeni-konular", d: "2026-12-18", kind: "d", cat: ["denetim", "muhasebe"], imp: "bilgi",
  kurum: "KGK", tur: "Duyuru 2026-52", rg: null, yur: "21 Aralık 2026",
  title: "Bağımsız denetçilik e-sınavına sermaye piyasası mevzuatı ve sürdürülebilirlik eklendi",
  spot: "KGK, elektronik ortamda yapılan bağımsız denetçilik sınavına iki yeni konu ekledi. Başvurular 18 Aralık'ta açıldı, bu konulardaki sınavlar 21 Aralık Pazartesi başlıyor.",
  key: { kv: "21 Aralık", ks: "Yeni konularda e-sınavların başlangıcı" },
  body: [
    "E-sınav sistemine Sermaye Piyasası Mevzuatı ile Kurumsal Sürdürülebilirlik Raporlaması ve Sürdürülebilirlik Denetimi konularını kapsayan Sürdürülebilirlik modülü eklendi. KGK, SPL ile iş birliği içinde 23 Kasım'da başlattığı e-sınav uygulamasına konuların kademeli olarak ekleneceğini duyurmuştu.",
    "Başvurular SPL Başvuru Sistemi'ndeki Bağımsız Denetçilik Sınavları bölümünden yapılıyor. Aday modülü seçtikten sonra kontenjanı uygun sınav merkezi ve seanslardan birini tercih ediyor."
  ],
  who: ["Bağımsız denetçi adayları", "Bağımsız denetim kuruluşları", "Mali müşavirler"],
  todo: ["Yeni konulardan sınava girecekseniz SPL Başvuru Sistemi'nden modül, sınav merkezi ve seans seçerek başvurun"],
  dates: [["2026-12-18", "Duyuru; başvuruların açılması"], ["2026-12-21", "Yeni konularda sınavların başlangıcı"]],
  src: [["KGK duyurular sayfası, 18.12.2026", "https://www.kgk.gov.tr/Assignments/1/0/Duyurular-"], ["Alomaliye, 18.12.2026", "https://www.alomaliye.com/2026/12/18/kgk-bagimsiz-denetcilik-e-sinavi-yeni-moduller-ve-basvuru/"], ["Alomaliye, e-sınav dönemi, 05.11.2026", "https://www.alomaliye.com/2026/11/05/bagimsiz-denetcilik-ve-surdurulebilirlik-denetciliginde-e-sinav-donemi/"]] },

{ id: "ab-moah-azami-seviyeleri-2027", d: "2026-12-18", kind: "m", cat: ["distic"], imp: "yuk",
  kurum: "Avrupa Komisyonu", tur: "Tüzük (AB) 2026/2695", rg: null, yur: "1 Ocak 2027; bazı ürünlerde 2030'a kadar kademeli",
  title: "AB'de gıdalarda mineral yağ kalıntısı (MOAH) sınırları 1 Ocak'ta başlıyor",
  spot: "Avrupa Komisyonu, gıdalarda mineral yağ aromatik hidrokarbonları (MOAH) için ilk bağlayıcı azami seviyeleri belirledi. Sınırların çoğu 1 Ocak 2027'de uygulanmaya başlıyor; zeytinyağı, bazı bitkisel yağlar ve baharatta kademeli takvim var.",
  key: { kv: "4 mg/kg", ks: "Zeytinyağında 1 Mart 2027'den itibaren MOAH sınırı; 2028'de 2 mg/kg" },
  body: [
    "8 Aralık 2026 tarihli ve 2026/2695 sayılı Komisyon Tüzüğü, gıdalardaki bulaşanların azami seviyelerini düzenleyen (AB) 2023/915 sayılı Tüzüğü değiştiriyor ve 9 Aralık'ta AB Resmî Gazetesi'nde yayımlandı. Doğu Anadolu İhracatçılar Birliği tüzüğü 18 Aralık'ta üyelerine duyurdu. Sınırlar bitkisel ve hayvansal yağlar, tahıllar, baklagiller, sert kabuklu meyveler, baharatlar, süt ürünleri ve işlenmiş gıdaları kapsıyor.",
    "Zeytinyağında (pirina yağı hariç) sınır 1 Mart 2027'den itibaren 4 mg/kg, 1 Ocak 2028'den itibaren 2 mg/kg olacak. Bileşen olarak kullanılan baharat, kurutulmuş ot ve kuru çayda sınır 2027'de 10 mg/kg, 2030'da 5 mg/kg; yer fıstığı, susam ve hindistan cevizi yağında 6 mg/kg'dan başlayıp 2030'da 2 mg/kg'a iniyor. İşlenmiş ve bileşik gıdalarda sınırlar 1 Ocak 2030'da uygulanacak.",
    "Sınır uygulanmaya başlamadan önce mevzuata uygun olarak piyasaya arz edilen gıdalar, tavsiye edilen tüketim ya da son tüketim tarihine kadar piyasada kalabilecek."
  ],
  tbl: { cap: "Seçilmiş MOAH azami seviyeleri (mg/kg)", h: ["Ürün", "Sınır ve başlangıç"], r: [["Sert kabuklu meyveler", "2,0"], ["Yağlı tohumlar ve yağlı meyveler", "2,0"], ["Ayçiçeği, mısır, kolza, soya ve keten tohumu yağı; tereyağı", "2,0"], ["Zeytinyağı (pirina yağı hariç)", "4,0 (1 Mart 2027); 2,0 (1 Ocak 2028)"], ["Pirina yağı", "10,0 (1 Mart 2028); 5,0 (1 Mart 2029); 2,0 (1 Ocak 2030)"], ["Yer fıstığı, susam ve hindistan cevizi yağı", "6,0 (2027); 4,0 (2028); 2,0 (2030)"], ["Bileşen olarak kullanılan baharat, kurutulmuş ot ve kuru çay; hazır çay ve bitki çayı", "10,0 (2027); 5,0 (2030)"], ["Tahıl taneleri, baklagiller ve süt", "0,50"], ["Kakao tozu", "1,0"]] },
  who: ["AB'ye gıda ihraç eden firmalar", "Zeytinyağı, sert kabuklu meyve, baharat ve bitkisel yağ ihracatçıları"],
  todo: ["AB'ye ihraç ettiğiniz ürün için geçerli MOAH sınırını ve başlangıç tarihini tüzüğün ekinden kontrol edin"],
  dates: [["2026-12-09", "AB Resmî Gazetesi'nde yayım"], ["2026-12-18", "DAİB duyurusu"], ["2027-01-01", "Sınırların büyük bölümünün uygulanması"], ["2027-03-01", "Zeytinyağında 4 mg/kg"], ["2028-01-01", "Zeytinyağında 2 mg/kg"], ["2030-01-01", "İşlenmiş gıdalarda sınırlar ve son kademeler"]],
  src: [["DAİB sirküleri 2026-666, 18.12.2026", "https://daib.org.tr/moah-limitlerinin-belirlenmesine-iliskin-komisyon-tuzugu/"], ["AB Resmî Gazetesi, Tüzük (AB) 2026/2695 metni", "https://publications.europa.eu/resource/cellar/85e09d08-f371-11f1-a9c0-01aa75ed71a1.0006.01/DOC_1"], ["EUR-Lex, Tüzük (AB) 2026/2695", "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202602695"], ["FoodTimes, 11.12.2026", "https://www.foodtimes.eu/consumers-and-health/moah-food-eu-maximum-levels-2027/"]] },

{ id: "rusya-gecis-belgeleri-2026-tukendi", d: "2026-12-18", kind: "d", cat: ["lojistik", "distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "TİM yazısı (DAİB sirküleri 2026-665)", rg: null, yur: "Duyuru günü",
  title: "Rusya geçiş belgelerinin 2026 kotası tükendi; ek belge iki şarta bağlandı",
  spot: "Türkiye'ye 2026 için ayrılan 33 bin Rusya geçiş belgesi 23 Kasım itibarıyla tükendi. Rus tarafı ek belgeyi, Rus plakalı araçlara Türk limanlarından yükleme izni verilmesi ve fazla yakıta uygulanan verginin kaldırılması şartlarına bağladı.",
  key: { kv: "33 bin", ks: "2026 için Türkiye'ye ayrılan ve tükenen Rusya geçiş belgesi" },
  body: [
    "Ticaret Bakanlığı İhracat Genel Müdürlüğü'nün yazısını aktaran TİM bildirimine göre 2026 kotasındaki 20 bin ikili ve 13 bin üçüncü ülke ya da tek tip belge 23 Kasım itibarıyla tükendi. Doğu Anadolu İhracatçılar Birliği bildirimi 18 Aralık'ta üyelerine duyurdu.",
    "Rus tarafının ek geçiş izni için öne sürdüğü şartlar, Türk limanlarından Rus plakalı araçların yükleme yapmasına izin verilmesi ve 500 litrenin üzerinde yakıt taşıyan Rus plakalı araçlardan bu miktarın üzerindeki her litre için alınan verginin kaldırılması.",
    "Moskova Ticaret Müşavirliği, Türkiye'den taşıma yapabilecek Rus taşımacılık firmalarının listesini iletti. Tek Referans'ın aktardığına göre listedeki 39 firmadan 6'sı Türkiye ile çalışmaya hazır; 31 firmadan net yanıt alınamadı."
  ],
  who: ["Rusya'ya karayoluyla ihracat yapan firmalar", "Uluslararası nakliyeciler", "Yaş meyve ve sebze ihracatçıları"],
  todo: ["Rusya sevkiyatlarınız için Moskova Ticaret Müşavirliği'nin ilettiği Rus taşımacılık firmaları listesini inceleyin; sorularınızı moskova@ticaret.gov.tr adresine iletin"],
  dates: [["2026-11-23", "2026 kotasının tükendiği tarih"], ["2026-12-18", "DAİB duyurusu"]],
  src: [["DAİB sirküleri 2026-665, 18.12.2026", "https://daib.org.tr/rusya-gecis-izin-belgelerinin-dozvola-tukenmesi-rus-tasimacilik-firmalari/"], ["Tek Referans, 19.12.2026", "https://tekreferans.com/haber/rusya-ya-ihracatta-kritik-adim-ilave-gecis-belgesi-icin-iki-kosul"]] },

{ id: "avusturya-euro3-gecis-belgesi-transit", d: "2026-12-18", kind: "d", cat: ["lojistik"], imp: "kolay",
  kurum: "Ulaştırma ve Altyapı Bakanlığı", tur: "UHDGM yazısı (DAİB sirküleri 2026-663)", rg: null, yur: "Duyuru günü",
  title: "Avusturya transit geçiş belgeleri tükendi; 2.297 Euro3 belgesi transite açıldı",
  spot: "Transit taşımalar için ayrılan Avusturya geçiş belgeleri tükendi. Ulaştırma ve Altyapı Bakanlığı, elde kalan 2.297 Avusturya Euro3 geçiş belgesinin Avusturya'yı transit geçen taşımalarda da kullanılmasını uygun buldu.",
  key: { kv: "2.297", ks: "Transit taşımalara da tahsis edilen Avusturya Euro3 geçiş belgesi" },
  body: [
    "Ulaştırma Hizmetleri Düzenleme Genel Müdürlüğü'nün TİM aracılığıyla ihracatçı birliklerine iletilen yazısına göre kota kapsamında temin edilen Avusturya Euro3 geçiş belgelerinden 2.297 adet bulunuyor.",
    "Yazıda bu belgelerin mevcut dağıtım kapsamında yıl sonuna kadar kullanılamayacağı belirtildi; bu nedenle Avusturya'yı transit geçerek yapılacak taşımalara da tahsis edilmeleri uygun bulundu. Doğu Anadolu İhracatçılar Birliği yazıyı 18 Aralık'ta üyelerine duyurdu."
  ],
  who: ["Avrupa'ya karayoluyla taşıma yapan nakliyeciler", "Avusturya üzerinden sevkiyat yapan ihracatçılar"],
  todo: [],
  dates: [["2026-12-18", "DAİB duyurusu"]],
  src: [["DAİB sirküleri 2026-663, 18.12.2026", "https://daib.org.tr/avusturya-gecis-belgeleri/"]] },

{ id: "tcmb-2027-para-politikasi-metni", d: "2026-12-18", kind: "g", cat: ["finans"], imp: "bilgi",
  kurum: "TCMB", tur: "2027 Para Politikası Metni", rg: null, yur: "2027 yılı",
  title: "TCMB 2027 takvimini açıkladı: ilk faiz kararı 21 Ocak, kur rejimi aynı kalıyor",
  spot: "Merkez Bankası, 18 Aralık'ta yayımladığı 2027 Para Politikası Metni'nde sekiz Para Politikası Kurulu toplantısının tarihlerini duyurdu. İhracatçılara yönelik reeskont kredileri ve Yatırım Taahhütlü Avans Kredileri 2027'de sürecek; kur için seviye hedefi konmayacak.",
  key: { kv: "21 Ocak 2027", ks: "2027'nin ilk Para Politikası Kurulu toplantısı; yılda 8 toplantı" },
  body: [
    "Temel politika aracı bir haftalık repo ihale faizi olmaya devam edecek. Faiz kararı ve kısa gerekçe toplantı günü saat 14.00'te, ayrıntılı toplantı özeti 5 iş günü içinde yayımlanacak. Orta vadeli enflasyon hedefi %5, belirsizlik aralığı her iki yönde 2 puan.",
    "Mevcut kur rejimi korunacak; Merkez Bankası kurun düzeyini ya da yönünü belirlemek için döviz alım satımı yapmayacak. İhracatçılar ve döviz kazandırıcı hizmet firmalarına yönelik reeskont kredileri, para takası kaynaklı reeskont kredileri ve Yatırım Taahhütlü Avans Kredileri sürecek.",
    "Kredi büyüme sınırları ve düzenleme istisnaları 2027 içinde gözden geçirilecek. Açık piyasa işlemleri portföyünün 2027 için hedef büyüklüğü nominal 800 milyar lira; portföy 17 Aralık itibarıyla 594,6 milyar liraydı."
  ],
  tbl: { cap: "Merkez Bankası'nın 2027 takvimi", h: ["Yayın", "Tarihler"], r: [["Para Politikası Kurulu toplantıları", "21 Ocak, 18 Mart, 22 Nisan, 10 Haziran, 22 Temmuz, 16 Eylül, 21 Ekim, 16 Aralık"], ["Enflasyon Raporu", "11 Şubat, 13 Mayıs, 12 Ağustos, 18 Kasım"], ["Finansal İstikrar Raporu", "4 Haziran, 10 Aralık"]] },
  who: ["Reeskont kredisi kullanan ihracatçılar", "Bankalar", "Şirketlerin finans ve hazine birimleri"],
  todo: [],
  dates: [["2026-12-18", "Metnin yayımlanması"], ["2027-01-21", "2027'nin ilk Para Politikası Kurulu toplantısı"]],
  src: [["Bloomberg HT, 18.12.2026", "https://www.bloomberght.com/tcmb-2027-para-politikasi-metni-ni-yayimladi-3798289"], ["12punto, 18.12.2026", "https://12punto.com.tr/ekonomi/merkez-bankasi-2027-para-politikasi-metnini-acikladi-faizde-ihtiyatli-durus-kurda-seviye-hedefi-yok-172716"]] },

/* ───────── 19 ARALIK ───────── */
{ id: "ticari-yolcu-araci-kamera-takvimi-2028", d: "2026-12-19", kind: "m", cat: ["lojistik"], imp: "kolay",
  kurum: "İçişleri Bakanlığı", tur: "Yönetmelik değişikliği", rg: "33465", yur: "Yayım günü",
  title: "Taksi, dolmuş ve otobüslerde kamera şartı için model yılına göre 2028–2032 takvimi",
  spot: "Karayolları Trafik Yönetmeliği'nde yapılan değişiklikle araç takip ve kamera sistemi, görüntü kayıt cihazı ve acil durum butonu şartı, mevcut araçlarda model yılına göre 1 Ocak 2028 ile 1 Ocak 2032 arasındaki tarihlerden sonraki ilk muayenede aranacak. 1 Ocak 2028'den sonra ilk kez tescil edilecek araçlarda ise ilk tescilde aranacak.",
  key: { kv: "2028–2032", ks: "Mevcut araçlarda model yılına göre geçiş takvimi" },
  body: [
    "Değişiklik 19 Aralık'ta 33465 sayılı Resmî Gazete'de yayımlandı ve aynı gün yürürlüğe girdi. Yönetmeliğin 1 sayılı cetvelinde yer alan araç takip ve kamera sistemi, görüntü kayıt cihazı ve acil durum butonu için geçiş hükmünü yeniden düzenliyor.",
    "Şart; taksi, dolmuş, minibüs ve otobüs gibi ticari ve toplu taşıma araçlarını kapsıyor. Yeni araçlarda başlangıç da değişti: donanımlar, 1 Ocak 2028'den sonra ilk kez tescil edilecek araçlarda ilk tescil sırasında aranacak.",
    "Mevcut araçlarda donanımlar, tablodaki tarihlerden sonraki ilk muayeneye kadar aranmayacak. Şart kaldırılmadı; yalnızca geçiş süreleri uzatıldı."
  ],
  tbl: { cap: "Mevcut araçlarda şartın aranacağı muayene", h: ["Model yılı", "Şu tarihten sonraki ilk muayene"], r: [["2025–2027", "1 Ocak 2028"], ["2022–2024", "1 Ocak 2029"], ["2018–2021", "1 Ocak 2030"], ["2014–2017", "1 Ocak 2031"], ["2013 ve öncesi", "1 Ocak 2032"]] },
  who: ["Taksi ve dolmuş işletmecileri", "Otobüs ve minibüsle yolcu taşıyan firmalar", "Toplu taşıma işletmeleri"],
  todo: ["Araçlarınızın model yılına göre kamera, takip sistemi ve acil durum butonunun hangi muayenede aranacağını belirleyin", "1 Ocak 2028'den sonra ilk kez tescil ettireceğiniz araçlarda bu donanımların ilk tescilde aranacağını hesaba katın"],
  dates: [["2026-12-19", "Yayım ve yürürlük"], ["2028-01-01", "Yeni tescillerde şartın başlaması; 2025–2027 modellerde ilk eşik"], ["2032-01-01", "2013 ve öncesi modellerde eşik"]],
  src: [["Müşavirler Kulübü, yönetmelik metni", "https://musavirlerkulubu.com.tr/mevzuat/karayollari-trafik-yonetmeliginde-degisiklik-yapilmasina-dair-yonetmelik-cogNJ"], ["TGRT Haber, 19.12.2026", "https://www.tgrthaber.com/ekonomi/arac-ici-kamera-zorunlulugunda-takvim-degisikligi-taksi-dolmus-ve-otobusleri-kapsiy-3378036"], ["Taşıma Dünyası", "https://www.tasimadunyasi.com/arac-takip-sistemi-kamera-ve-acil-durum-butonu-zorunlulugunda-sure-uzatildi"], ["Malatya Cadde, 19.12.2026 Resmî Gazete içindekiler", "https://www.malatyacadde.com/19-aralik-2026-resmi-gazete-kararlari-yayimlandi-5-yonetmelikte-degisiklik-yapildi/119072"]] },

{ id: "plastik-poset-satis-bedeli-2027", d: "2026-12-19", kind: "m", cat: ["denetim"], imp: "yuk",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Usul ve esaslar değişikliği (Bakan Oluru)", rg: null, yur: "1 Ocak 2027",
  title: "Plastik poşet 2027'de 1,30 TL; zincir mağazalara alternatif taşıma ekipmanı şartı",
  spot: "Çevre Bakanlığı, ücretlendirmeye tabi plastik poşetlerin 2027 satış bedelini boyut ve içeriğe bakılmaksızın vergiler dahil adet başına 1,30 TL olarak belirledi. Zincir mağazalar kasalarda kâğıt torba, bez çanta ya da file gibi alternatif taşıma ekipmanı da bulunduracak.",
  key: { kv: "1,30 TL", ks: "2027'de plastik poşetin vergiler dahil adet başına satış bedeli" },
  body: [
    "Plastik Poşetlerin Ücretlendirilmesine İlişkin Usul ve Esaslar, 18 Aralık 2026 tarihli Bakan Oluru ile güncellendi ve 19 Aralık'ta duyuruldu. Yeni bedel 1 Ocak 2027'den itibaren uygulanacak; 2027 boyunca satış noktalarında bu tutarın altında ya da üzerinde ücret alınamayacak.",
    "Düzenleme 'zincir market' tanımını 'zincir mağaza' olarak değiştirdi; kâğıt torba, tekrar kullanılabilir bez çanta ve file gibi ürünleri 'alternatif taşıma ekipmanı' olarak tanımladı. Zincir mağazalar kasalarda plastik poşetle birlikte alternatif ekipman bulunduracak. Alternatif ekipman poşetle aynı ya da daha düşük fiyata veya ücretsiz sunulursa plastik poşet bulundurma zorunluluğu aranmayacak.",
    "Plastik poşetle gönderim yapılan uzaktan satışlarda tüketiciye alternatif taşıma ekipmanı seçeneği sunulacak; alternatif ekipman poşetle aynı ya da daha düşük fiyata veya ücretsiz sunulursa plastik poşetle gönderim zorunluluğu aranmayacak. Alternatif ekipmanın satın alınan ürünü taşıyabilecek boyut ve dayanıklılıkta olması gerekiyor."
  ],
  who: ["Zincir mağazalar ve marketler", "Plastik poşetle gönderim yapan uzaktan satış işletmeleri", "Perakende işletmeleri"],
  todo: ["1 Ocak 2027'den itibaren plastik poşeti adet başına vergiler dahil 1,30 TL'den satın", "Zincir mağazaysanız kasalarda plastik poşetin yanında kâğıt torba, bez çanta ya da file gibi alternatif taşıma ekipmanı bulundurun", "Uzaktan satışta plastik poşetle gönderim yapıyorsanız müşteriye alternatif taşıma ekipmanı seçeneği sunun"],
  dates: [["2026-12-18", "Bakan Oluru"], ["2026-12-19", "Duyuru"], ["2027-01-01", "Yeni satış bedelinin uygulanması"]],
  src: [["Alomaliye, usul ve esaslar metni, 19.12.2026", "https://www.alomaliye.com/2026/12/19/plastik-posetlerin-ucretlendirilmesine-iliskin-usul-ve-esaslar-2027/"], ["Akşam (İHA), 19.12.2026", "https://www.aksam.com.tr/guncel/plastik-posetlerin-satis-fiyati-guncellendi/haber-1723757"], ["Tekha, 19.12.2026", "https://tekha.com.tr/plastik-posetlerin-satis-fiyati-1-ocak-2027-itibariyla-1-lira-30-kurus-oldu"]] },

{ id: "enerji-verimliligi-destek-limitleri-2027", d: "2026-12-19", kind: "d", cat: ["finans"], imp: "bilgi",
  kurum: "Enerji ve Tabii Kaynaklar Bakanlığı", tur: "Açıklama", rg: null, yur: "2027",
  title: "Enerji verimliliği projelerinde 2027 destek üst limiti 34,6 milyon TL",
  spot: "Enerji ve Tabii Kaynaklar Bakanlığı, verimlilik artırıcı proje (VAP) ve enerji performans sözleşmesi (EPS) desteklerinde 2027 üst limitini 34.632.551 TL olarak açıkladı. Destek bedelleri 2026 yeniden değerleme oranı olan %27,83 kadar artırıldı.",
  key: { kv: "34,6 milyon TL", ks: "VAP ve EPS desteklerinde 2027 üst limiti" },
  body: [
    "Bakanlığın 19 Aralık'taki yazılı açıklamasına göre destek bedelleri, 5627 sayılı Enerji Verimliliği Kanunu'nun 8. maddesi gereği her yıl yeniden değerleme oranında artırılıyor. Enerji ve Karbon Azaltım (EKA) destek programındaki enerji gideri desteğinin üst limiti 23.088.366 TL oldu.",
    "VAP'ta daha önce başvurusu olmayan işletmelerin projeleri ile zorunlu enerji etüdü kapsamındaki projeler %30, diğer projeler %25 oranında destekleniyor. Süresi dolan ya da 2027'de yenilenen etütler onaylandıktan sonra yapılan başvurularda da %30 uygulanacak; işletmeler onayı beklemeden başvurabilecek.",
    "Başvurular evdes.enerji.gov.tr üzerinden elektronik ortamda alınıyor ve yatırım bedeli 5 milyon TL'yi aşan projeler değerlendiriliyor. Azami geri ödeme süresi kojenerasyon, atık ısıdan elektrik ve yenilenebilir ısı projelerinde 10 yıl, diğer projelerde 7 yıl."
  ],
  tbl: { cap: "2027 destek üst limitleri", h: ["Program", "Üst limit"], r: [["Verimlilik Artırıcı Proje (VAP)", "34.632.551 TL"], ["Enerji Performans Sözleşmeleri (EPS)", "34.632.551 TL"], ["Enerji ve Karbon Azaltım (EKA), enerji gideri desteği", "23.088.366 TL"]] },
  who: ["Enerji verimliliği yatırımı planlayan sanayi işletmeleri", "Zorunlu enerji etüdü kapsamındaki işletmeler", "Enerji verimliliği danışmanlık şirketleri"],
  todo: ["2027'de destekten yararlanmak için başvurunuzu evdes.enerji.gov.tr üzerinden yapın"],
  dates: [["2026-12-19", "Bakanlık açıklaması"]],
  src: [["Enerji Günlüğü, 19.12.2026", "https://www.enerjigunlugu.net/enerji-verimliligi-desteklerinde-2027-yili-ust-limitleri-belli-oldu-71055h.htm"], ["Sanayi Gazetesi (AA), 19.12.2026", "https://sanayigazetesi.com.tr/sanayi/enerji-verimliligi-desteklerinde-2027-limitleri-belli-oldu-273664"]] },

/* ───────── 20 ARALIK ───────── */
{ id: "hafif-celik-binalar-yururluk-2028", d: "2026-12-20", kind: "m", cat: ["depolama", "denetim"], imp: "kolay",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Yönetmelik değişikliği", rg: "33466", yur: "1 Ocak 2028",
  title: "Hafif çelik binalara ilişkin yönetmeliğin yürürlüğü 1 Ocak 2028'e ertelendi",
  spot: "Hafif Çelik Binaların Tasarım, Hesap ve Yapım Esasları Hakkında Yönetmelik 1 Ocak 2027'de değil, 1 Ocak 2028'de yürürlüğe girecek. Bir yıllık erteleme 20 Aralık'ta Resmî Gazete'de yayımlandı.",
  key: { old: "1 Ocak 2027", neu: "1 Ocak 2028", ks: "Yönetmeliğin yürürlük tarihi" },
  body: [
    "Yönetmelik 17 Mayıs 2026 tarihli ve 33256 sayılı Resmî Gazete'de yayımlanmış, yürürlük tarihi 1 Ocak 2027 olarak belirlenmişti. 20 Aralık tarihli ve 33466 sayılı Resmî Gazete'deki değişiklik bu tarihi 1 Ocak 2028 yaptı. Teknik esasların yer aldığı ek de yenilendi; yeni ek aynı tarihte yürürlüğe girecek.",
    "Yönetmelik ön üretimli, karma, modüler ve profille yerinde yapılan hafif çelik binaların tasarımını kapsıyor; tasarım, hesap ve yapımda uyulacak teknik esasları belirliyor."
  ],
  who: ["Hafif çelik bina yaptıracak işletmeler", "Hafif çelik yapı üreticileri ve müteahhitler", "Proje büroları"],
  todo: ["2027'de başlayacak hafif çelik bina projelerinizde yeni yürürlük tarihini dikkate alın"],
  dates: [["2026-05-17", "Yönetmeliğin yayımı"], ["2026-12-20", "Ertelemenin yayımı"], ["2028-01-01", "Yeni yürürlük tarihi"]],
  src: [["Türkgün, 20.12.2026 Resmî Gazete kararları", "https://www.turkgun.com/gundem/20-aralik-2026-resmi-gazete-kararlari/427745"], ["Alomaliye, 20.12.2026", "https://www.alomaliye.com/2026/12/20/hafif-celik-binalar-yonetmeligi-degisikligi/"], ["Alomaliye, yönetmelik metni, 17.05.2026", "https://www.alomaliye.com/2026/05/17/hafif-celik-binalarin-tasarim-hesap-ve-yapim-esaslari-hakkinda-yonetmelik/"]] },

/* ───────── 21 ARALIK ───────── */
{ id: "gumruk-laboratuvari-tahlil-ucretleri-2027", d: "2026-12-21", kind: "m", cat: ["gumruk"], imp: "yuk",
  kurum: "Gümrükler Genel Müdürlüğü", tur: "Genelge 2026/13", rg: null, yur: "1 Ocak 2027",
  title: "Gümrük laboratuvarlarında 2027 tahlil ücretleri belirlendi; ikinci tahlil 2.970 TL",
  spot: "Ticaret Bakanlığı, gümrük laboratuvarlarında yapılacak tahlillerin 2027 ücretlerini 2026/13 sayılı Genelge ile yeniledi. İkinci tahlilde numune başına ücret 2.330 TL'den 2.970 TL'ye çıkıyor.",
  key: { old: "2.330 TL", neu: "2.970 TL", ks: "İkinci tahlilde numune başına ücret" },
  body: [
    "18 Aralık 2026 tarihli Genelge, Gümrük Kanunu'nun 66. maddesi ile Gümrük Yönetmeliği'nin 197. maddesine dayanıyor. Yükümlülerden numune başına alınacak ücretleri gösteren Gümrük Laboratuvarları Tahlil Ücretleri Listesi (Gümrük Yönetmeliği Ek-24) 2027 için yeniden düzenlendi.",
    "Gümrük Yönetmeliği'nin 588. maddesi kapsamındaki ikinci tahlillerde numune başına 2.970 TL alınacak. 2026'da bu ücret 2026/2 sayılı Genelge ile 2.330 TL olarak uygulanıyordu.",
    "Diğer tahlillerde ücret, eşyanın gümrük tarife pozisyonuna göre değişiyor; 2027 tutarları Genelge ekindeki listede yer alıyor. Yeni ücretler 1 Ocak 2027'den itibaren geçerli."
  ],
  who: ["İthalatçılar ve ihracatçılar", "Gümrük müşavirleri"],
  todo: ["1 Ocak 2027'den itibaren tahlile gönderilecek eşyada ücreti Genelge ekindeki 2027 listesinden, tarife pozisyonuna göre kontrol edin", "İkinci tahlil talebinde numune başına 2.970 TL'yi hesaba katın"],
  dates: [["2026-12-18", "Genelge tarihi"], ["2026-12-21", "Duyuru"], ["2027-01-01", "Yeni ücretlerin uygulanması"]],
  src: [["Ticaret Bakanlığı, 2026 genelgeleri", "https://ticaret.gov.tr/gumruk-islemleri/mevzuat/genelge/2026"], ["Alomaliye, genelge metni, 21.12.2026", "https://www.alomaliye.com/2026/12/21/2027-yili-gumruk-laboratuvarlari-tahlil-ucretleri/"], ["AB Mevzuat, 2026/2 sayılı Genelge", "https://abmevzuat.com/genelge-2026-2-ek-24-gumruk-laboratuvarlari-tahlil-ucretleri-listesi-ggm"]] },

{ id: "made-in-eu-13-ocak-ertelendi", d: "2026-12-21", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "AB Konseyi / Cumhurbaşkanlığı", tur: "AB müzakeresi ve açıklama", rg: null, yur: "Taslak; yürürlükte değil",
  title: "AB ülkeleri Made in EU'da yine uzlaşamadı; görüşmeler 13 Ocak'a kaldı",
  spot: "AB üyesi ülkelerin daimi temsilcileri 21 Aralık'ta Sanayi Hızlandırma Yasası'nda anlaşamadı ve görüşmeler 13 Ocak 2027'ye ertelendi. Cumhurbaşkanı Erdoğan aynı gün, düzenleme bu hâliyle yasalaşırsa Türkiye'nin karşılık vereceğini söyledi.",
  key: { kv: "13 Ocak 2027", ks: "Üye ülkelerin görüşmelere yeniden başlayacağı tarih" },
  body: [
    "Brüksel'deki Daimi Temsilciler Komitesi (COREPER I) toplantısından sonuç çıkmadı. İrlanda dönem başkanlığının 17 Aralık'ta sunduğu uzlaşı teklifi 18 Aralık'ta da kabul görmemişti. Dönem başkanlığı 1 Ocak 2027'de Litvanya'ya geçiyor.",
    "Görüş ayrılığı, yerli üretim oranının ne olacağı ve hangi ülkelerdeki üretimin Avrupa menşeli sayılacağı konularında. Taslak, bazı kamu ihaleleri ile devlet desteklerinde Avrupa'da üretilen ürünlere öncelik verilmesini öngörüyor.",
    "Erdoğan, Kabine toplantısının ardından Türkiye'nin Gümrük Birliği'nden doğan haklarını ve sanayisinin çıkarlarını korumakta tereddüt etmeyeceğini belirtti. Açıklamaya göre Türkiye geçen yıl AB'ye 117 milyar dolarlık ihracat yaptı; iki yönlü ticaret hacmi 233 milyar dolar."
  ],
  who: ["AB'ye ihracat yapan otomotiv ve yan sanayi firmaları", "AB'deki kamu alımlarına ürün veren ihracatçılar"],
  todo: [],
  dates: [["2026-03-04", "Komisyon önerisi"], ["2026-12-17", "İrlanda'nın uzlaşı teklifi"], ["2026-12-21", "COREPER I toplantısı"], ["2027-01-13", "Görüşmelerin yeniden başlaması"]],
  src: [["NTV, 21.12.2026", "https://www.ntv.com.tr/dunya/made-in-eu-duzenlemesinde-yine-uzlasi-cikmadi-1756510"], ["TimeTürk, 21.12.2026", "https://www.timeturk.com/cumhurbaskani-erdogandan-made-in-eu-aciklamasi"], ["Sabah, 21.12.2026", "https://www.sabah.com.tr/gundem/2026/12/21/son-dakika-baskan-erdogandan-kabine-toplantisi-sonrasi-onemli-aciklamalar"]] },

{ id: "yn-okc-muafiyet-entegrasyon-taslagi", d: "2026-12-21", kind: "d", cat: ["vergi"], imp: "bilgi",
  kurum: "GİB", tur: "Tebliğ taslağı", rg: null, yur: "Taslak; görüşe açık",
  title: "Yazar kasa muafiyeti ve entegrasyon zorunluluğu taslağı 28 Aralık'a kadar görüşe açık",
  spot: "Gelir İdaresi Başkanlığı, yeni nesil ödeme kaydedici cihazlarda (YN ÖKC) muafiyet ile entegrasyon zorunluluğunu düzenleyen Vergi Usul Kanunu Genel Tebliği taslağını görüşe açtı. Görüşler 28 Aralık mesai bitimine kadar e-postayla gönderilebiliyor.",
  key: { kv: "28 Aralık", ks: "Taslağa görüş bildirme son günü, mesai bitimi" },
  body: [
    "Taslak GİB'in internet sitesindeki duyuruda yayımlandı. Görüş ve öneriler 65.sube@gelirler.gov.tr adresine iletilecek.",
    "Başkanlık aynı gün, Güvenli Mobil Ödeme ve Elektronik Belge Yönetim Sistemi'ni düzenleyen 507 sıra numaralı Tebliğ'de değişiklik öngören ikinci bir taslağı da duyurdu; onun için de görüşler 28 Aralık'a kadar alınıyor.",
    "Düzenlemeler taslak aşamasında; Resmî Gazete'de yayımlanmadan yükümlülük doğurmuyor."
  ],
  who: ["Yazar kasa kullanan işletmeler", "Yazar kasa üreticileri ve ödeme kuruluşları", "Mali müşavirler"],
  todo: ["Görüşünüz varsa 28 Aralık mesai bitimine kadar 65.sube@gelirler.gov.tr adresine gönderin"],
  dates: [["2026-12-21", "Duyuru"], ["2026-12-28", "Görüş bildirme son günü"]],
  src: [["GİB duyurusu", "https://www.gib.gov.tr/duyuru-arsivi/guncel/19809"], ["Müşavirler Kulübü, duyuru metni", "https://musavirlerkulubu.com.tr/mevzuat/vergi-usul-kanunu-genel-teblig-taslagi-hakkinda-duyuru-cki30"], ["Müşavirler Kulübü, 507 sıra numaralı Tebliğ taslağı", "https://musavirlerkulubu.com.tr/mevzuat/baskanligimizca-vergi-usul-kanunu-genel-tebliginde-degisiklik-yapilmasina-dair-tebligsira-no507-taslagi-hazirlanmistir-X63kQ"]] },

{ id: "asgari-ucret-2027-ucuncu-toplanti", sonrasi: "asgari-ucret-2027-36521", d: "2026-12-21", kind: "d", cat: ["muhasebe"], imp: "bilgi",
  kurum: "Çalışma ve Sosyal Güvenlik Bakanlığı", tur: "Bakan açıklaması", rg: null, yur: "Ücret henüz belirlenmedi",
  title: "2027 asgari ücreti için üçüncü toplantı bu hafta; günü henüz açıklanmadı",
  spot: "Asgari Ücret Tespit Komisyonu'nun üçüncü toplantısı 21–25 Aralık haftasında bekleniyor, ancak 21 Aralık itibarıyla gün ve saat duyurulmadı. Bakan Işıkhan, komisyonun yapısı için yeni yılın başında çalıştay yapılacağını söyledi.",
  key: { kv: "28.075,50 TL", ks: "2026'da uygulanan net asgari ücret" },
  body: [
    "Komisyon 9 ve 15 Aralık'ta toplandı; iki toplantıdan da rakam çıkmadı. 2027 asgari ücretinin aralık sonuna kadar belirlenmesi hedefleniyor.",
    "Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan, Türk-İş ve Hak-İş ziyaretlerinde ocak ayında ya da şubat başında komisyonun yapısını ele alan bir çalıştay düzenleyeceklerini, 2028 ücretinin yeni yapıyla belirlenebileceğini söyledi.",
    "İşçi, işveren ve hükümetten beşer temsilcinin yer aldığı 15 kişilik komisyon en az 10 üyeyle toplanıp oy çokluğuyla karar veriyor. Türk-İş bu yılki toplantılara katılmıyor; talebini Bakanlığa 46 bin TL ve temmuzda enflasyon farkı olarak iletti."
  ],
  who: ["İşverenler ve İK birimleri", "Mali müşavirler", "Çalışanlar"],
  todo: [],
  dates: [["2026-12-09", "Birinci toplantı"], ["2026-12-15", "İkinci toplantı"], ["2026-12-31", "Yeni ücretin belirlenmesi için hedeflenen son gün"]],
  src: [["Diken, 21.12.2026", "https://www.diken.com.tr/asgari-ucret-bu-hafta-belli-olabilir-komisyon-yapisi-degisecek/"], ["Cumhuriyet, 21.12.2026", "https://www.cumhuriyet.com.tr/ekonomi/asgari-ucret-3-toplanti-ne-zaman-hangi-gun-yapilacak-2027-asgari-ucret-ne-zaman-aciklanacak-2566739"]] },

{ id: "yd-ufe-kasim-2026", d: "2026-12-21", kind: "g", cat: ["distic", "finans"], imp: "bilgi",
  kurum: "TÜİK", tur: "Veri", rg: null, yur: "Kasım 2026 verisi",
  title: "Yurt dışı üretici fiyatları kasımda %0,59 düştü, yıllık artış %31,32",
  spot: "TÜİK'in Yurt Dışı Üretici Fiyat Endeksi (YD-ÜFE) kasımda aylık bazda geriledi. Enerjide aylık düşüş %15,10 oldu; ara malı, dayanıksız tüketim ve sermaye mallarında ise fiyatlar arttı.",
  key: { kv: "%31,32", ks: "YD-ÜFE'de kasım itibarıyla yıllık artış" },
  body: [
    "Endeks, geçen yılın aralık ayına göre %28,89, on iki aylık ortalamalara göre %33,14 arttı. İmalat sanayinde aylık düşüş %0,58, yıllık artış %31,29; madencilik ve taş ocakçılığında aylık düşüş %1,30, yıllık artış %32,67 oldu."
  ],
  tbl: { cap: "Ana sanayi gruplarında değişim, Kasım 2026", h: ["Grup", "Aylık", "Yıllık"], r: [["Ara malı", "%0,33 artış", "%31,91"], ["Dayanıklı tüketim malı", "%0,03 düşüş", "%22,97"], ["Dayanıksız tüketim malı", "%1,77 artış", "%28,36"], ["Enerji", "%15,10 düşüş", "%98,37"], ["Sermaye malı", "%1,32 artış", "%22,51"]] },
  who: ["İhracatçılar", "Finans birimleri"],
  todo: [],
  dates: [["2026-12-21", "Verinin açıklanması"]],
  src: [["Ticaret Gazetesi, 21.12.2026", "https://ticaretgazetesi.com.tr/2026/12/21/yurt-disi-uretici-fiyat-endeksi-kasimda-059-azaldi/"], ["İlkses, 21.12.2026", "https://ilkses.com.tr/ekonomi/yurt-disi-uretici-fiyatlari-kasimda-geriledi-472009"]] },

{ id: "reel-kesim-guveni-kapasite-aralik-2026", d: "2026-12-21", kind: "g", cat: ["finans"], imp: "bilgi",
  kurum: "TCMB", tur: "Veri", rg: null, yur: "Aralık 2026 verisi",
  title: "Reel kesim güveni aralıkta 97,5'e indi, kapasite kullanımı %73,3'e geriledi",
  spot: "Merkez Bankası'nın mevsimsellikten arındırılmış reel kesim güven endeksi aralıkta 3,8 puan azalarak 100 eşiğinin altına düştü. İmalat sanayinde kapasite kullanımı da 0,8 puan geriledi.",
  key: { old: "101,3", neu: "97,5", ks: "Mevsimsellikten arındırılmış reel kesim güven endeksi" },
  body: [
    "Son üç ayda üretim hacmi ve ihracat siparişinde azalış bildirenler öne geçti. Gelecek üç aya ilişkin üretim, ihracat siparişi, iç piyasa siparişi ve istihdam beklentileri de zayıfladı.",
    "Arındırılmamış verilerde yatırım malı üreten işletmelerin kapasite kullanımı %72,5'ten %69,5'e indi. Sektörler arasında en yüksek oran %84,8 ile kâğıtta, en düşük oran %61,5 ile deride.",
    "Veriler, 1–14 Aralık'ta anketi yanıtlayan 1.960 imalat sanayi iş yerine dayanıyor."
  ],
  tbl: { cap: "Kasım ve aralık karşılaştırması", h: ["Gösterge", "Kasım", "Aralık"], r: [["Güven endeksi, arındırılmış", "101,3", "97,5"], ["Güven endeksi, arındırılmamış", "99,2", "94,5"], ["Kapasite kullanımı, arındırılmış", "%74,1", "%73,3"], ["Kapasite kullanımı, arındırılmamış", "%74,4", "%73,4"]] },
  who: ["Sanayi işletmeleri", "Finans birimleri"],
  todo: [],
  dates: [["2026-12-21", "Verilerin açıklanması"]],
  src: [["Endeks24, 21.12.2026", "https://www.endeks24.com/reel-kesim-guveni-97-5-e-kapasite-kullanimi-yuzde-73-4-e-geriledi"], ["Sabah, 21.12.2026", "https://www.sabah.com.tr/ekonomi/son-dakika-merkez-bankasi-acikladi-reel-kesim-guven-endeksi-100-puanin-altina-indi-7726353"]] },

{ id: "merkezi-yonetim-borc-stoku-kasim-2026", d: "2026-12-21", kind: "g", cat: ["finans"], imp: "bilgi",
  kurum: "Hazine ve Maliye Bakanlığı", tur: "Veri", rg: null, yur: "30 Kasım 2026 verisi",
  title: "Merkezi yönetim brüt borç stoku kasım sonunda 16,65 trilyon TL",
  spot: "Hazine ve Maliye Bakanlığı verilerine göre merkezi yönetim brüt borç stoku 30 Kasım itibarıyla 16 trilyon 651 milyar TL oldu. Borcun yaklaşık yarısı döviz cinsinden.",
  key: { kv: "16,65 trilyon TL", ks: "30 Kasım 2026 itibarıyla brüt borç stoku" },
  body: [
    "Stokun 8 trilyon 338,2 milyar TL'si Türk lirası, 8 trilyon 312,9 milyar TL'si döviz cinsi borçlardan oluşuyor.",
    "Hazine alacak stoku aynı tarihte 255,2 milyar TL. Bunun 218,4 milyar TL'si Türkiye Varlık Fonu'na ait; yılbaşından bu yana 9,4 milyar TL tahsil edildi."
  ],
  who: ["Finans birimleri", "Bankalar ve yatırımcılar"],
  todo: [],
  dates: [["2026-11-30", "Verinin ait olduğu tarih"], ["2026-12-21", "Açıklanması"]],
  src: [["Dünya, 21.12.2026", "https://www.dunya.com/ekonomi/merkezi-yonetim-brut-borc-stoku-166-trilyon-lirayi-asti-haberi-851755"], ["Finans Hattı", "https://finanshatti.com/hazine-borc-stoku-16-65-trilyon-tlye-ulasti/"]] },

{ id: "rusya-gecis-belgeleri-2027-dagitim", d: "2026-12-21", kind: "d", cat: ["lojistik", "distic"], imp: "kolay",
  kurum: "Ulaştırma ve Altyapı Bakanlığı", tur: "UHDGM açıklaması (ATSO duyurusu)", rg: null, yur: "1 Ocak 2027",
  title: "Rusya geçiş belgelerinin 2027 dağıtımı başladı; sınırda 1 Ocak'tan önce kullanılmamalı",
  spot: "2027 yılına ait Rusya geçiş belgelerinin dağıtımına 21 Aralık'ta başlandı. Belgeler Rusya sınırında 1 Ocak 2027'den itibaren kullanılabilecek; daha önce kullanılırsa Rus makamları cezai işlem uygulayabilir.",
  key: { kv: "1 Ocak 2027", ks: "2027 belgelerinin Rusya sınırında kullanılabileceği ilk gün" },
  body: [
    "Ardahan Ticaret ve Sanayi Odası'nın, Ulaştırma Hizmetleri Düzenleme Genel Müdürlüğü'nün açıklamasına dayanan duyurusuna göre dağıtım ikili ve tek tip (ikili ya da üçüncü ülke) belgeleri kapsıyor. Firmalar ve sürücüler, mağduriyet yaşanmaması için belgelerin kullanım başlangıç tarihine dikkat etmeleri konusunda uyarıldı.",
    "Ulaştırma ve Altyapı Bakanı Abdulkadir Uraloğlu, TBMM Genel Kurulu'ndaki bütçe görüşmelerinde 2026 belgelerinin bittiğini ve bütün girişimlere rağmen yenilerinin alınamadığını söylemiş; 2027 belgelerinin alındığını ve 31 Aralık gece yarısı itibarıyla kullanıma açılacağını açıklamıştı.",
    "Uraloğlu, Karadeniz'de gemilerin vurulma riski nedeniyle Akdeniz'den deniz yoluyla Rusya'ya yapılan yaş sebze ve meyve ihracatının da durduğunu belirtti."
  ],
  who: ["Rusya'ya karayoluyla taşıma yapan nakliyeciler", "Rusya'ya ihracat yapan firmalar", "Yaş meyve ve sebze ihracatçıları"],
  todo: ["2027 Rusya geçiş belgelerini Rusya sınırında 1 Ocak 2027'den önce kullanmayın", "Sürücülerinizi belgelerin kullanım başlangıç tarihi konusunda bilgilendirin"],
  warn: "Belgeler 21 Aralık'tan itibaren dağıtılsa da 1 Ocak 2027'den önce Rusya sınırında kullanılması hâlinde Rus makamları cezai işlem uygulayabilir.",
  dates: [["2026-12-21", "2027 belgelerinin dağıtımının başlaması"], ["2027-01-01", "Belgelerin Rusya sınırında kullanılmaya başlanması"]],
  src: [["Ardahan Medya, ATSO duyurusu, 21.12.2026", "https://ardahanmedyagazetesi.com/haber/rusyaya-gecis-belgelerinde-yeni-donem-dagitim-basladi-15491"], ["Yeni Şafak, 20.12.2026", "https://www.yenisafak.com/ekonomi/rusyaya-ihracatta-2027-belgeleri-hazir-4884265"], ["Patronlar Dünyası, 19.12.2026", "https://www.patronlardunyasi.com/bakan-uraloglu-acikladi-rusyaya-kara-yolu-ihracatinda-bu-yilin-40-bin-gecis-belgesi-bitti-deniz-yoluyla-yas-meyve-ve-sebze-ihracati-da-durdu"]] },

/* ───────── 22 ARALIK ───────── */
{ id: "asgari-ucret-2027-36521", d: "2026-12-22", kind: "m", cat: ["muhasebe"], imp: "yuk",
  kurum: "Çalışma ve Sosyal Güvenlik Bakanlığı", tur: "Asgari Ücret Tespit Komisyonu kararı 2026/1", rg: "33471", yur: "1 Ocak 2027",
  title: "2027 asgari ücreti net 36.521 TL oldu; işverene maliyet 53.170 TL",
  spot: "Asgari Ücret Tespit Komisyonu, 1 Ocak 2027'den itibaren uygulanacak asgari ücreti brüt 42.966 TL, net 36.521,10 TL olarak belirledi. Artış yaklaşık %30; işverene ödenen aylık asgari ücret desteği 1.270 TL'den 2.270 TL'ye çıkarıldı.",
  key: { old: "28.075,50 TL", neu: "36.521,10 TL", ks: "Net asgari ücret: 2026 ve 2027" },
  body: [
    "Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan, rakamı 22 Aralık'ta komisyonun üçüncü toplantısının ardından açıkladı. Toplantıya hükümet ve TİSK temsilcileri katıldı, Türk-İş temsilcileri yer almadı. 2026'da brüt asgari ücret 33.030 TL, net asgari ücret 28.075,50 TL idi.",
    "Brüt ücretten 6.015,24 TL SGK primi ve 429,66 TL işsizlik sigortası primi kesiliyor. İşverenin ödediği 9.345,11 TL SGK payı ve 859,32 TL işsizlik sigortası primiyle, prim indirimi uygulanmayan işverene aylık maliyet 53.170,43 TL.",
    "Euronews'in aktardığı SGK verilerine göre 2025 itibarıyla yaklaşık 17 milyon sigortalı işçinin 6,9 milyonu asgari ücretle çalışıyor.",
    "Komisyonun 22 Aralık tarihli ve 2026/1 sayılı kararı 25 Aralık tarihli, 33471 sayılı Resmî Gazete'de yayımlandı. Karara göre günlük brüt asgari ücret 1.432,20 TL; ücret 1 Ocak–31 Aralık 2027 arasında uygulanacak."
  ],
  tbl: { cap: "2027'de asgari ücretlinin işverene aylık maliyeti (TL)", h: ["Durum", "Maliyet", "Asgari ücret desteği düşülünce"], r: [["Prim indirimi uygulanmayan işveren", "53.170,43", "50.900,43"], ["2 puan prim indirimi (imalat dışı)", "52.311,11", "50.041,11"], ["5 puan prim indirimi (imalat)", "51.022,13", "48.752,13"]] },
  who: ["İşverenler ve İK birimleri", "Mali müşavirler ve bordro hizmeti verenler", "Asgari ücretle çalışanlar"],
  todo: ["Ocak 2027 bordrolarını brüt 42.966 TL asgari ücret üzerinden hazırlayın", "2027 personel bütçesinde aylık asgari ücret desteğini 2.270 TL olarak hesaba katın"],
  dates: [["2026-12-22", "Komisyonun kararı ve açıklama"], ["2026-12-25", "Kararın Resmî Gazete'de yayımı"], ["2027-01-01", "Yeni asgari ücretin uygulanması"]],
  src: [["Anadolu Ajansı, 22.12.2026", "https://www.aa.com.tr/tr/gundem/asgari-ucret-2027-yili-icin-net-36-bin-521-lira-olarak-belirlendi/4167454"], ["Türkgün, 25.12.2026 Resmî Gazete kararları", "https://www.turkgun.com/gundem/25-aralik-2026-resmi-gazete-asgari-ucret-otomobil-atama-kararlari/429363"], ["Ekotürk, işveren maliyeti", "https://www.ekoturk.com/ekonomi-verileri/2027de-asgari-ucretin-isverene-maliyeti-belli-oldu"], ["Euronews, 22.12.2026", "https://tr.euronews.com/2026/12/22/2027-yilinda-asgari-ucret-36521-tl-olarak-belirlendi"], ["Sözcü, 2026 tutarları", "https://www.sozcu.com.tr/2027-asgari-ucrette-3-toplanti-basladi-milyonlarca-calisanin-gozu-cikacak-rakamda-p392765"]] },

{ id: "birlesik-krallik-sta-elektrikli-arac-mense", d: "2026-12-22", kind: "m", cat: ["distic", "gumruk"], imp: "kolay",
  kurum: "Ticaret Bakanlığı", tur: "Ortak Komite Kararı 1/2026", rg: null, yur: "Yönetmelikle iç hukuka aktarılacak",
  title: "Birleşik Krallık STA'da elektrikli araç ve pilde menşe kuralları 2029 sonuna kadar esnetildi",
  spot: "Türkiye ile Birleşik Krallık, serbest ticaret anlaşmasının menşe protokolünü değiştiren 1/2026 sayılı Ortak Komite Kararı'nı 21 Aralık'ta Ankara'da imzaladı. Elektrikli araçlar ile pil hücresi, modül ve paketlerinde esnek menşe uygulaması 31 Aralık 2029'a kadar geçerli olacak.",
  key: { kv: "31 Aralık 2029", ks: "Elektrikli araç ve pillerde esnek menşe uygulamasının son günü" },
  body: [
    "Ticaret Bakanlığı'nın 22 Aralık'taki açıklamasına göre karar, 9 Aralık 2020'de imzalanan anlaşmaya ekli Menşe Kuralları ve Menşe İşlemlerine İlişkin Protokol'ün EK-MENŞE 2B ve EK-4 bölümlerini değiştiriyor. Esneklik, ürüne özgü menşe kurallarının ve muhasebesel ayrım yönteminin uygulanmasını kapsıyor.",
    "2026'daki geçici kurallara uygun tedarikçi beyanına dayanılarak 2026, 2027 ve 2028'de düzenlenen menşe beyanları, çoklu sevkiyatlar dahil 31 Aralık 2028'e kadar geçerli kalacak. Aynı eşyanın 12 ay boyunca yapılacak tüm sevkiyatları için tek bir toplu menşe beyanı düzenlenebilecek.",
    "Bakanlık, değişikliğin iç hukuka aktarılması için yönetmelik çalışmasının sürdüğünü bildirdi."
  ],
  who: ["Birleşik Krallık'a elektrikli araç ihraç eden otomotiv firmaları", "Pil hücresi, modülü ve paketi üreticileri", "Gümrük müşavirleri"],
  todo: ["Kararı iç hukuka aktaracak yönetmeliğin yayımını takip edin"],
  dates: [["2026-12-21", "Kararın imzalanması"], ["2026-12-22", "Bakanlık açıklaması"], ["2028-12-31", "2026–2028 menşe beyanlarının geçerlilik sonu"], ["2029-12-31", "Esnek menşe uygulamasının sonu"]],
  src: [["Anadolu Ajansı, 22.12.2026", "https://www.aa.com.tr/tr/ekonomi/turkiye-ile-birlesik-krallik-arasindaki-stada-elektrikli-arac-ve-pil-kurallari-guncellendi/4166997"], ["Ekonomi Gazetesi, 22.12.2026", "https://www.ekonomigazetesi.com/sektor-haberleri/birlesik-krallik-ile-arac-ve-pil-kurallarinda-guncelleme-95065"], ["24 Saat, Ticaret Bakanlığı açıklaması", "https://www.24saatgazetesi.com/ticaret-bakanligi-turkiye-birlesik-krallik-sta-protokolunde-degisiklige-gidildi"]] },

{ id: "spk-yesil-borclanma-fon-kullanim-raporu", d: "2026-12-22", kind: "m", cat: ["finans", "denetim"], imp: "yuk",
  kurum: "SPK", tur: "İlke kararı (Bülten 2026/92)", rg: null, yur: "Bülten tarihi",
  title: "Yurt dışında yeşil tahvil ihraç edenler fon kullanım raporunu 3 ay içinde açıklayacak",
  spot: "SPK, yurt dışında yeşil, sürdürülebilir ya da sosyal borçlanma aracı ihraç eden kuruluşların fon kullanım raporlarını hazırlanmalarından itibaren üç ay içinde kamuya açıklamasını zorunlu tuttu. Karar 22 Aralık tarihli 2026/92 sayılı bültende yer aldı.",
  key: { kv: "3 ay", ks: "Fon kullanım raporunun hazırlanmasından itibaren açıklama süresi" },
  body: [
    "İlke kararı, yurt dışı ihraç başvurusu Kurulca onaylanan ihraççıları kapsıyor. Bu kuruluşlar ihraçtan sonra yabancı standartlara uygun olarak hazırladıkları fon kullanım raporlarını üç ay içinde yayımlayacak.",
    "Raporlar, ihraççı KAP üyesiyse KAP'ta ve/veya şirketin internet sitesinde, KAP üyesi değilse kendi internet sitesinde açıklanacak.",
    "Aynı bültende dört şirkete toplam 33.831.905,48 TL idari para cezası verildi; bunlardan biri GYO statüsü olmadığı hâlde unvanında ve ilanlarında GYO ibaresini kullanan bir şirket."
  ],
  who: ["Yurt dışında yeşil, sürdürülebilir veya sosyal tahvil ihraç eden bankalar ve şirketler", "Yatırımcı ilişkileri ve uyum birimleri"],
  todo: ["Yurt dışında ihraç ettiğiniz yeşil, sürdürülebilir veya sosyal borçlanma araçlarının fon kullanım raporlarını hazırlanmalarından itibaren üç ay içinde KAP'ta ya da internet sitenizde yayımlayın"],
  dates: [["2026-12-22", "SPK bülteni 2026/92"]],
  src: [["Foreks, 23.12.2026", "https://www.foreks.com/haber/detay/6b2af7e35623134edb2e0cc3/PICNEWS/tr/spk-dan-yesil-ve-surdurulebilir-borclanma-araclarina-iliskin-yeni-karar-23-12-26/"], ["Ekotürk, SPK bülteni", "https://www.ekoturk.com/borsa/spkdan-yeni-kararlar-milyarlarca-liralik-borclanmaya-onay-dort-sirkete-ceza"], ["Borsa Gündem, 23.12.2026", "https://www.borsagundem.com.tr/spk-fon-kullanim-raporlari-icin-uc-aylik-sure-belirledi"]] },

{ id: "ab-kompozit-girdileri-korunma-kapsam", d: "2026-12-22", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Avrupa Komisyonu / Ticaret Bakanlığı", tur: "Korunma önlemi soruşturması (OAİB sirküleri)", rg: null, yur: "Soruşturma sürüyor; önlem yok",
  title: "AB'nin kompozit girdileri korunma soruşturmasına izosiyanatlar da eklendi",
  spot: "Avrupa Komisyonu'nun 23 Kasım'da başlattığı kompozit girdileri korunma önlemi soruşturmasının kapsamı 17 Aralık'ta genişletildi; belirli alifatik izosiyanat ve poliizosiyanatlar da soruşturmaya alındı. OAİB, Ticaret Bakanlığı bildirimini 22 Aralık'ta ihracatçılara duyurdu.",
  key: { kv: "15 gün", ks: "AB bildiriminden itibaren ilgili taraf kaydı ve soru formu talebi süresi" },
  body: [
    "Soruşturma kırpılmış cam elyafı, fitil ve keçeler ile epoksi, doymamış polyester ve vinil ester reçinelerini ve bazı reçine girdilerini kapsıyor. Başvuru verilerine göre bu ürünlerin AB'ye tüm kaynaklardan ithalatı 2019'daki 697 bin tondan 2025'te 898 bin tona çıktı.",
    "17 Aralık tarihli AB Resmî Gazetesi bildirimiyle alifatik izosiyanat ve poliizosiyanatlar için ex 2929.10.00, ex 3824.99.92, ex 3824.99.93, ex 3909.50.90 ve ex 3911.90.19 CN kodları kapsama eklendi. Zaten kapsamda olan izoforon diaminin tanımı değişmedi; bu ürün için ex 3907.29.20, ex 3908.90.00 ve ex 3911.90.19 kodları da eklendi.",
    "Bildirimin yayımından itibaren ürünlerin kapsama alınmasına ilişkin görüşler 7 gün, ilgili taraf kaydı ve soru formu talepleri 15 gün, diğer yazılı görüşler ve dinlenme talepleri 21 gün içinde sunulabiliyor. İstanbul Kimyevi Maddeler ve Mamulleri İhracatçıları Birliği Başkan Yardımcısı Eralp Erdem, sektörün AB'ye yıllık ihracatının 250 milyon avro olduğunu söylemişti."
  ],
  who: ["Kompozit hammaddesi ve reçine ihracatçıları", "Cam elyafı üreticileri", "Kimya sektörü ihracatçıları"],
  todo: ["AB'ye ihraç ettiğiniz ürünlerin CN kodlarını soruşturma kapsamındaki kodlarla karşılaştırın", "İlgili taraf olarak kayıt yaptıracaksanız AB bildirimindeki sürelere uyun"],
  dates: [["2026-11-23", "Soruşturmanın başlaması"], ["2026-12-17", "Kapsamın genişletilmesi (AB Resmî Gazetesi)"], ["2026-12-22", "OAİB duyurusu"]],
  src: [["OAİB sirküleri 2026/2076, 22.12.2026", "https://oaib.org.tr/Uploads/Sirkuler/20262076-12452.pdf"], ["Yeşil Haber, soruşturmanın kapsamı", "https://yesilhaber.net/ab-kompozit-girdileri-korunma-sorusturmasi/"], ["EtikHaber, 29.11.2026", "https://www.etikhaber.com/abnin-kompozit-girdilerine-yonelik-korunma-onlemi-sorusturmasi-sektorde-endiseye-yolacti"]] },

/* ───────── 23 ARALIK ───────── */
{ id: "cevre-kanunu-idari-para-cezalari-2027", d: "2026-12-23", kind: "m", cat: ["denetim"], imp: "yuk",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Tebliğ 2027/1", rg: "33469", yur: "1 Ocak 2027",
  title: "Çevre Kanunu cezaları 2027'de %27,83 artıyor; tehlikeli atıkta 89,4 milyon TL'ye çıkıyor",
  spot: "2872 sayılı Çevre Kanunu'na göre verilecek idari para cezalarının 2027 tutarları 23 Aralık'ta Resmî Gazete'de yayımlandı. Cezalar %27,83 artırıldı ve 1 Ocak–31 Aralık 2027 arasında uygulanacak.",
  key: { kv: "%27,83", ks: "Çevre Kanunu idari para cezalarındaki artış" },
  body: [
    "2027/1 sayılı Tebliğ, 2026 için Vergi Usul Kanunu Genel Tebliği (Sıra No: 599) ile belirlenen %27,83'lük yeniden değerleme oranını esas alıyor.",
    "İzne tabi hava kirletici tesisi izinsiz kuran ya da işletenlere 1.072.649 TL, emisyon sınırlarını aşan tesislere 2.145.446 TL, zorunlu atık ve arıtma tesislerini kurmayan veya işletmeyenlere 2.681.869 TL ceza uygulanacak. ÇED taahhütlerine aykırılıkta her ihlal için 446.809 TL öngörülüyor.",
    "Sıfır atık yönetim sistemi yükümlülüğünü yerine getirmeyenlere 222.169 TL, ücretsiz plastik poşet veren kapalı satış alanlarına metrekare başına 183,76 TL ceza verilecek. Tehlikeli atık ve kimyasal yönetimine ilişkin cezalar 4.469.917 TL'den başlıyor, en ağır ihlallerde 89.401.676 TL'ye çıkıyor."
  ],
  tbl: { cap: "Seçilmiş 2027 cezaları (TL)", h: ["İhlal", "Ceza"], r: [["Kamuya açık alanı kirletmek", "11.104"], ["Egzoz emisyon ölçümü yaptırmamak", "22.954"], ["Sıfır atık yönetim sistemi yükümlülüğüne uymamak", "222.169"], ["ÇED taahhüdüne aykırılık (her ihlal için)", "446.809"], ["İzne tabi hava kirletici tesisi izinsiz kurmak ya da işletmek", "1.072.649"], ["Zorunlu atık ve arıtma tesislerini kurmamak ya da işletmemek", "2.681.869"], ["Tehlikeli atık ve kimyasal yönetimi ihlalleri", "4.469.917 – 44.700.721"], ["Tehlikeli atıklarda en ağır ihlaller", "89.401.676"]] },
  who: ["Sanayi tesisleri", "Atık toplama ve bertaraf firmaları", "Perakende ve zincir mağazalar", "Akaryakıt istasyonları ve terminaller"],
  todo: ["Çevre izni, emisyon ve sıfır atık yükümlülüklerinizi gözden geçirin; 1 Ocak 2027'den sonraki ihlallerde yeni tutarlar uygulanacak"],
  dates: [["2026-12-23", "Yayım"], ["2027-01-01", "Yeni tutarların uygulanması"], ["2027-12-31", "Tutarların geçerli olduğu son gün"]],
  src: [["Alomaliye, tebliğ metni, 23.12.2026", "https://www.alomaliye.com/2026/12/23/cevre-kanunu-idari-para-cezalari-tebligi-2027-1-2027/"], ["Ekotürk, 23.12.2026", "https://www.ekoturk.com/gundem/cevre-cezalarina-yuzde-27-83-artis-2027-tutarlari-belli-oldu"], ["Nokta Gazetesi, 23.12.2026", "https://www.noktagazetesi.com.tr/turkiye-gundemi/cevreyi-kirletenlere-agir-ceza-resmi-gazetede-yayimlandi-396993"], ["Ekonomim, 23.12.2026", "https://www.ekonomim.com/gundem/2027-yili-cevre-cezalari-belli-oldu-milyonlarca-liralik-yaptirimlar-uygulanacak-haberi-939226"]] },

{ id: "gurcistan-ortak-gumruk-komitesi-tiflis", d: "2026-12-23", kind: "d", cat: ["gumruk", "lojistik"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Ortak Gümrük Komitesi toplantısı", rg: null, yur: "Toplantı 22 Aralık",
  title: "Gürcistan ile gümrük komitesi toplandı; Sarp yoğunluğu ve YYS karşılıklı tanıma gündemde",
  spot: "Türkiye–Gürcistan Ortak Gümrük Komitesi 22 Aralık'ta Tiflis'te toplandı. Sarp ve Sarpi kapılarındaki yoğunluk, e-TIR, elektronik veri paylaşımı ve Yetkilendirilmiş Yükümlü Karşılıklı Tanıma Anlaşması müzakerelerinin başlaması ele alındı.",
  key: { kv: "3 milyar $", ks: "İki ülke arasındaki ticaret hacminin aştığı düzey" },
  body: [
    "Toplantıya Ticaret Bakan Yardımcısı Sezai Uçarmak ile Gürcistan Maliye Bakan Yardımcısı ve Gelir İdaresi Başkanı Mamuka Baratashvili eş başkanlık etti. Gündemde Ortak Transit Sözleşmesi ve kaçakçılıkla mücadelede iş birliği de vardı; Çıldır-Aktaş güzergâhındaki altyapı iyileştirmeleri ile Bakü-Tiflis-Kars Demiryolu ve Orta Koridor'un etkin kullanımı görüşüldü.",
    "Türk ihracatçılarının güzergâh yönlendirmelerinin adil yapılması, miktar esaslı alınan gümrük hizmet bedellerinin kaldırılması ve işlemlerin hızlandırılması talepleri Gürcistan tarafına iletildi. Muratlı-Maradidi Gümrük Kapısı'nın açılmasına ilişkin gelişmeler hakkında bilgi alındı; açılış için tarih verilmedi.",
    "Toplantı tutanağı eş başkanlarca imzalandı. Heyetler Gürcistan-Azerbaycan sınırındaki Kırmızı Köprü Gümrük Kapısı'nı da ziyaret etti."
  ],
  who: ["Gürcistan'a ve Gürcistan üzerinden ihracat yapan firmalar", "Uluslararası karayolu taşımacıları", "Gümrük müşavirleri"],
  dates: [["2026-12-22", "Ortak Gümrük Komitesi toplantısı, Tiflis"]],
  src: [["Anka Haber, 23.12.2026", "https://ankahaber.net/haber/turkiye-gurcistan-ortak-gumruk-komitesi-toplantisi-tiflis-te-gerceklestirildi-05a9076e"], ["Haberler.com, Ticaret Bakanlığı açıklaması, 23.12.2026", "https://www.haberler.com/guncel/turkiye-gurcistan-ortak-gumruk-komitesi-3-milyar-20552220-haberi/"]] },

{ id: "ymm-karsit-inceleme-tutanagi-elektronik-zorunlu-2027", d: "2026-12-23", kind: "d", cat: ["vergi", "denetim"], imp: "usul",
  kurum: "Gelir İdaresi Başkanlığı", tur: "Duyuru", rg: null, yur: "1 Ocak 2027",
  title: "YMM karşıt inceleme tutanaklarının elektronik gönderimi 1 Ocak'ta zorunlu oluyor",
  spot: "Yeminli mali müşavir tasdik raporlarına eklenen karşıt inceleme tutanaklarının Dijital Vergi Dairesi üzerinden gönderilmesi 1 Ocak 2027'de zorunlu hâle geliyor. GİB, zorunluluk öncesinde tutanak ekranlarına otomatik veri getirme ve iptal kolaylıkları ekledi.",
  key: { kv: "1 Ocak 2027", ks: "Karşıt inceleme tutanaklarının elektronik gönderiminin zorunlu olacağı tarih" },
  body: [
    "Tutanakların elektronik ortamda gönderilmesi, 24 Aralık 2025 tarihli ve 33117 sayılı Resmî Gazete'de yayımlanan tebliğle 1 Ocak 2026'da başladı. Zorunluluk önce 1 Temmuz 2026 olarak belirlenmişti; 21 Ağustos 2026 tarihli ve 33347 sayılı Resmî Gazete'deki Sıra No: 2 tebliğle 1 Ocak 2027'ye ertelendi.",
    "Alomaliye'nin 23 Aralık'ta yayımladığı duyuruya göre mükellefin ortaklık bilgileri vergi dairesi sicil kayıtlarından, muhtasar beyannamedeki çalışan sayıları ile KDV bilgileri de en son verilen beyannameden otomatik getirilebiliyor.",
    "YMM, karşıt incelemeye konu faturalar tablosuna defter kayıt tarihi, yevmiye numarası ve ödeme bilgilerini girebiliyor; tutanağı her aşamada, karşıt inceleme yapılan mükellefin onayı olmadan iptal edebiliyor. Sorun ve öneriler için duyuruda eymm_grup@gelirler.gov.tr adresi veriliyor."
  ],
  who: ["Yeminli mali müşavirler", "Karşıt incelemeye konu mükellefler"],
  todo: ["1 Ocak 2027'den itibaren tasdik raporlarına eklenecek karşıt inceleme tutanaklarını Dijital Vergi Dairesi üzerinden oluşturup gönderin"],
  dates: [["2026-12-23", "Duyuru"], ["2027-01-01", "Elektronik gönderimin zorunlu olması"]],
  src: [["Alomaliye, duyuru metni, 23.12.2026", "https://www.alomaliye.com/2026/12/23/ymm-tasdik-raporlarinda-karsit-inceleme-tutanaklari-elektronik-gonderilecek/"], ["Alomaliye, Sıra No: 2 tebliğ, 21.08.2026", "https://www.alomaliye.com/2026/08/21/ymm-karsit-inceleme-tutanaklarinin-elektronik-gonderiminde-degisiklik/"], ["Mizan, 25.12.2026", "https://www.mizan.com.tr/2026/12/25/ymm-tasdik-raporlarina-eklenecek-karsit-inceleme-tutanaklarinin-elektronik-ortamda-gonderilmesi-hakkinda-duyuru/"]] },

{ id: "endonezya-hali-korunma-onlemi-ikinci-uzatma-sorusturmasi", d: "2026-12-23", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Endonezya Ticaret Bakanlığı Korunma Önlemleri Komitesi (KPPI)", tur: "Gözden geçirme soruşturması (DAİB sirküleri 2026-676)", rg: null, yur: "17 Aralık 2026",
  title: "Endonezya, halı ithalatındaki korunma önlemini ikinci kez uzatmak için soruşturma açtı",
  spot: "Endonezya, 2021'den beri halı ve tekstilden yer kaplamalarına uyguladığı metrekare başına spesifik vergiyi ikinci kez uzatıp uzatmayacağını inceliyor. Dinleme toplantısı için yazılı görüş bildirmenin son günü 11 Ocak 2027.",
  key: { kv: "11 Ocak 2027", ks: "Dinleme toplantısı için yazılı görüş ve delil son günü" },
  body: [
    "Endonezya Ticaret Bakanlığı Korunma Önlemleri Komitesi (KPPI), 57. fasıldaki halılar ve tekstilden diğer yer kaplamalarına uygulanan korunma önleminin ikinci kez uzatılmasına yönelik gözden geçirme soruşturmasını 17 Aralık 2026'da bildirdi. Cakarta Ticaret Müşavirliği ve Ticaret Bakanlığı İthalat Genel Müdürlüğü üzerinden gelen bildirimi Doğu Anadolu İhracatçılar Birliği 23 Aralık'ta üyelerine duyurdu.",
    "Önlem 17 Şubat 2021'den beri uygulanıyor ve 2024'te tamamlanan gözden geçirmeyle üç yıl uzatıldı. Uzatma döneminde metrekare başına spesifik vergi birinci yıl 74.461, ikinci yıl 71.058, üçüncü yıl 67.811 Endonezya rupisi olarak uygulanıyor.",
    "Soruşturmaya taraf olmak isteyenler, soruşturmanın başlangıcından itibaren 21 gün içinde yazılı başvuru yapmalı. Kamuya açık dinleme toplantısına katılmak isteyenler yazılı delil ve görüşlerini en geç 11 Ocak 2027'ye kadar iletmeli."
  ],
  tbl: { cap: "2024 uzatmasında metrekare başına spesifik vergi", h: ["Dönem", "Tutar"], r: [["1. yıl", "74.461 rupi"], ["2. yıl", "71.058 rupi"], ["3. yıl", "67.811 rupi"]] },
  who: ["Endonezya'ya halı ve yer kaplaması ihraç edenler", "Halı sektörü ihracatçı birlikleri"],
  todo: ["Soruşturmaya taraf olmak istiyorsanız başlangıçtan itibaren 21 gün içinde KPPI'ya yazılı başvuru yapın", "Dinleme toplantısına katılacaksanız yazılı delil ve görüşlerinizi en geç 11 Ocak 2027'ye kadar iletin"],
  dates: [["2026-12-17", "KPPI bildirimi"], ["2026-12-23", "DAİB duyurusu"], ["2027-01-11", "Yazılı görüş ve delil son günü"]],
  src: [["DAİB sirküleri 2026-676, 23.12.2026", "https://daib.org.tr/endonezya-hali-ve-tekstilden-diger-yer-kaplamalari-korunma-onlemi-2/"]] },

/* ───────── 24 ARALIK ───────── */
{ id: "imalat-sgk-prim-indirimi-2027-uzatma", d: "2026-12-24", kind: "m", cat: ["muhasebe"], imp: "kolay",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 12145", rg: "33470", yur: "Yayım günü",
  title: "İmalatta 5 puanlık SGK prim indirimi 2027 sonuna kadar uzatıldı",
  spot: "İmalat sektöründeki işverenlerin malullük, yaşlılık ve ölüm sigortası primi işveren hissesinde yararlandığı 5 puanlık indirim, 31 Aralık 2026'dan 31 Aralık 2027'ye uzatıldı. Diğer sektörlerde indirim 2 puan olarak uygulanıyor.",
  key: { old: "31 Aralık 2026", neu: "31 Aralık 2027", ks: "İmalatta 5 puanlık prim indiriminin son günü" },
  body: [
    "12145 sayılı Cumhurbaşkanı Kararı, 5510 sayılı Kanun'un geçici 108. maddesinin uygulama süresini 31 Aralık 2027'ye uzattı. Bu madde, şartları sağlayan işverenlere diğer sektörlerde 2 puan olarak uygulanan prim indiriminin, imalat sektöründe faaliyet gösteren işverenler için 5 puan olarak uygulanmasını sağlıyor.",
    "İndirim tutarı Hazine tarafından karşılanıyor. Alomaliye'nin aktardığına göre sosyal güvenlik destek primine tabi çalışanlar ile yurt dışında çalışan sigortalılar için indirim uygulanmıyor.",
    "Kanun, Cumhurbaşkanına süreyi en çok 31 Aralık 2027'ye kadar uzatma yetkisi veriyordu; bu yetki kararla tamamen kullanıldı. Uygulamanın usul ve esaslarını Çalışma ve Sosyal Güvenlik Bakanlığı ile Hazine ve Maliye Bakanlığı birlikte belirliyor."
  ],
  who: ["İmalat sektöründeki işverenler", "Bordro ve İK birimleri", "Mali müşavirler"],
  todo: ["Şartları sağlayan imalat işyerlerinizde 2027 bordro ve maliyet hesaplarında 5 puanlık indirimi hesaba katın"],
  dates: [["2026-12-24", "Yayım"], ["2027-12-31", "İndirimin yeni son günü"]],
  src: [["Alomaliye, 24.12.2026", "https://www.alomaliye.com/2026/12/24/imalatta-5-puanlik-sgk-prim-indirimi-2027-sonuna-kadar-uzatildi/"], ["Alomaliye, karar metni", "https://www.alomaliye.com/2026/12/24/5510-sayili-kanunun-gecici-108-maddesinin-uygulama-suresi-uzatildi/"], ["Patronlar Dünyası, 24.12.2026", "https://www.patronlardunyasi.com/imalat-sektorundeki-isverenlere-uygulanan-5-puanlik-sgk-prim-indirimi-cumhurbaskani-karariyla-2027-sonuna-kadar-uzatildi"], ["Hukuksal Eğitim, geçici 108. madde metni", "https://www.hukuksalegitim.com/mevzuat/5510-sayili-sosyal-sigortalar-ve-genel-saglik-sigortasi-kanunu/gecici-madde-108"]] },

{ id: "taksi-kdv-hasilat-esasli-yuzde-1-5", d: "2026-12-24", kind: "m", cat: ["vergi"], imp: "usul",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 12144", rg: "33470", yur: "1 Ocak 2027",
  title: "Taksi işletmelerine KDV'de hasılat esaslı usul: taşıma hasılatına %1,5",
  spot: "Hasılatının tamamını taksi mali cihazıyla belgeleyen taksi işletmeleri, KDV Kanunu'ndaki hasılat esaslı vergilendirme usulünün kapsamına alındı. Taşıma hasılatına uygulanacak oran %1,5; karar 1 Ocak 2027'de yürürlüğe giriyor.",
  key: { kv: "%1,5", ks: "Taksi işletmelerinin taşıma hasılatına uygulanacak oran" },
  body: [
    "12144 sayılı Cumhurbaşkanı Kararı, KDV Kanunu'nun 38. maddesine göre hasılat esaslı vergilendirmenin uygulanacağı sektörleri ve oranları belirleyen 718 sayılı Kararın ekini değiştirdi. Taksiyle yolcu taşımacılığı yapan ve hasılatının tamamını kullanmak zorunda oldukları taksi mali cihazıyla tespit edip belgeleyen işletmeler kapsama eklendi.",
    "Usulden yalnızca kararda sayılan faaliyetleri yürüten mükellefler yararlanabiliyor. Bu faaliyetlerin birlikte yapılması engel değil; kapsam dışında başka bir faaliyeti olanlar yararlanamıyor.",
    "Aynı usul ve %1,5 oran 2019'dan beri il sınırları içinde şehir içi toplu taşıma yapan otobüs işletmelerine, 2023'ten beri de dolmuş işletmelerine uygulanıyor. Taksiciler için 18 Aralık'ta gelir vergisinde hasılatın %10'unu kazanç sayan usul de getirilmişti."
  ],
  who: ["Taksi işletmecileri", "Mali müşavirler"],
  todo: ["Hasılatın tamamının taksi mali cihazıyla tespit edilip belgelendiğinden emin olun", "Kararın kapsamı dışında kalan başka bir faaliyetiniz varsa bu usulden yararlanamayacağınızı hesaba katın"],
  dates: [["2026-12-24", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Alomaliye, karar metni, 24.12.2026", "https://www.alomaliye.com/2026/12/24/hasilat-esasli-vergilendirmede-sektor-ve-vergi-orani-12144-sayili-karar/"], ["Ekonomim, 24.12.2026", "https://www.ekonomim.com/ekonomi/taksicilere-yeni-vergi-duzenlemesi-1-ocakta-baslayacak-haberi-939477"], ["Ekotürk, 24.12.2026", "https://www.ekoturk.com/ekonomi-verileri/taksi-isletmelerine-yeni-vergilendirme-duzenlemesi"], ["Alomaliye, 718 sayılı Karar", "https://www.alomaliye.com/2019/02/07/hasilat-esasli-vergilendirme/"]] },

{ id: "bagkur-gss-prim-borcu-saglik-2027", d: "2026-12-24", kind: "m", cat: ["muhasebe"], imp: "kolay",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 12142", rg: "33470", yur: "1 Ocak 2027",
  title: "Prim borcu olan Bağ-Kur'lular devlet hastanelerinden 2027 sonuna kadar yararlanabilecek",
  spot: "60 günden fazla prim borcu bulunan Bağ-Kur'lular ile primini kendi ödeyen genel sağlık sigortalıları ve bakmakla yükümlü oldukları kişiler, Sağlık Bakanlığı hastaneleri ile devlet üniversitesi hastanelerinden 31 Aralık 2027'ye kadar sağlık hizmeti alabilecek. Önceki süre 2026 sonunda doluyordu.",
  key: { old: "31 Aralık 2026", neu: "31 Aralık 2027", ks: "Prim borcuna rağmen sağlık hizmeti alınabilecek son gün" },
  body: [
    "12142 sayılı Cumhurbaşkanı Kararı, 4736 sayılı Kanun'dan muaf tutulacakları belirleyen 2002/3654 sayılı Bakanlar Kurulu Kararı'nın geçici 77. maddesindeki 31 Aralık 2026 tarihini 31 Aralık 2027 olarak değiştirdi. Karar 1 Ocak 2027'de yürürlüğe giriyor.",
    "Kapsamda 4/b'li esnaf, sanatkâr ve serbest çalışanlar ile primini kendi ödeyen genel sağlık sigortalıları var. Hizmet Sağlık Bakanlığına bağlı sağlık tesisleri ile devlet üniversitelerinin sağlık uygulama ve araştırma merkezlerinde alınabiliyor; özel hastaneler ve vakıf üniversitesi hastaneleri kapsam dışında.",
    "Karar prim borçlarını silmiyor ve yapılandırma getirmiyor. Uygulama 2020'de getirilmiş, Ocak 2026'da 2026 sonuna uzatılmıştı."
  ],
  who: ["Prim borcu olan Bağ-Kur'lu esnaf ve serbest çalışanlar", "Primini kendi ödeyen genel sağlık sigortalıları", "Mali müşavirler"],
  todo: ["Sağlık hizmetini Sağlık Bakanlığı hastanelerinden ya da devlet üniversitesi hastanelerinden alın; özel ve vakıf üniversitesi hastaneleri kapsam dışında"],
  dates: [["2026-12-24", "Yayım"], ["2027-01-01", "Yürürlük"], ["2027-12-31", "Uzatılan sürenin sonu"]],
  src: [["Memurlar.net, 24.12.2026", "https://www.memurlar.net/haber/1188235/prim-borcu-olan-bag-kur-luya-saglik-hizmeti-2027-sonuna-uzatildi.html"], ["Taşıma Dünyası, 24.12.2026", "https://www.tasimadunyasi.com/bag-kur-prim-borcu-olan-tasimacilarin-saglik-hizmeti-hakki-2027-sonuna-kadar-uzatildi"]] },

{ id: "kuzey-makedonya-sta-mense-karari-onay", d: "2026-12-24", kind: "m", cat: ["gumruk", "distic"], imp: "bilgi",
  kurum: "Cumhurbaşkanlığı", tur: "Milletlerarası andlaşma onayı (Karar 12139)", rg: "33470", yur: "Revize kurallar 1 Ocak 2026'dan beri uygulanıyor",
  title: "Kuzey Makedonya STA'da menşe protokolünü değiştiren Ortak Komite kararı onaylandı",
  spot: "Türkiye–Kuzey Makedonya Serbest Ticaret Anlaşması Ortak Komitesi'nin, 2 No'lu Protokol'ü değiştiren 1/2025 sayılı kararı 12139 sayılı Cumhurbaşkanı Kararı ile onaylandı. Protokol, menşeli ürün kavramının tanımını ve idari iş birliği yöntemlerini düzenliyor.",
  key: { kv: "1/2025", ks: "Onaylanan Ortak Komite kararının sayısı" },
  body: [
    "Onay kararı 24 Aralık tarihli Resmî Gazete'nin Milletlerarası Andlaşma bölümünde yayımlandı. Ortak Komite kararı, anlaşmaya ekli menşe protokolünü değiştiriyor.",
    "Türkiye ile Kuzey Makedonya, anlaşmadaki menşe kurallarını Pan-Avrupa-Akdeniz Ortak Komitesi'nin 1/2023 sayılı kararıyla revize edilen kurallara uyumlu hâle getiren düzenlemeyi 22 Aralık 2025'te Üsküp'te imzalamıştı. Kurallar 1 Ocak 2026'dan beri uygulanıyor.",
    "İKV'nin bilgi notuna göre revize kurallarla menşeli olmayan girdi toleransı %10'dan %15'e çıktı, sanayi ürünlerinin büyük bölümünde tam kümülasyon genişletildi ve gümrük vergisi iadesi yasağı genel olarak kaldırıldı; tekstil ve konfeksiyonda ayrı hükümler uygulanıyor. Tarafların mutabakatıyla elektronik ispat ve ibraz seçenekleri de getirildi."
  ],
  who: ["Kuzey Makedonya ile ticaret yapan ihracatçı ve ithalatçılar", "Gümrük müşavirleri"],
  dates: [["2025-12-22", "Menşe değişikliğinin Üsküp'te imzalanması"], ["2026-01-01", "Revize kuralların uygulanmaya başlaması"], ["2026-12-24", "Onay kararının yayımı"]],
  src: [["İlkhaber, 24.12.2026 Resmî Gazete özeti", "https://www.ilkhaber-gazetesi.com/genel/resm-gazete-de-yayimlandi-dogum-yardimi-ve-bircok-duzenleme-degisti-476685"], ["Afyon Türkeli, 24.12.2026 Resmî Gazete özeti", "https://www.afyonturkeligazetesi.com/24-aralik-2026-resmi-gazete-yayimlandi/154490"], ["İKV bilgi notu, Kuzey Makedonya STA menşe güncellemesi", "https://www.ikv.org.tr/images/files/ikv_bilgi_notu_turkiye_kuzey_makedonya_stasinda_mense_kurallari_guncellemesi_ahmet_emre_usta.pdf"], ["İlgim Gümrük, Aralık 2025", "https://ilgimgumruk.com/turkiye-ile-kuzey-makedonya-arasinda-ticaret-anlasmasi-imzalandi/"]] },

{ id: "bddk-kredi-karti-limit-azaltimi-kaldirildi", d: "2026-12-24", kind: "m", cat: ["finans"], imp: "kolay",
  kurum: "BDDK", tur: "Kurul Kararı 11628", rg: null, yur: "Karar tarihi",
  title: "BDDK, kullanılmayan kredi kartı limitlerinin azaltılması hükmünü kaldırdı",
  spot: "BDDK, mevcut kredi kartlarındaki kullanılmayan limitlerin azaltılmasını öngören hükümleri 24 Aralık tarihli kararla yürürlükten kaldırdı. Bankalara, kart limitlerini belgelenebilir gelirle uyumlu hâle getirecek altyapıyı kurmaları için 1 Temmuz 2027'ye kadar süre verildi.",
  key: { old: "1 Ocak 2027", neu: "1 Temmuz 2027", ks: "Bankaların gelir tespiti ve teyidi altyapısını kurma süresi" },
  body: [
    "11628 sayılı Kurul Kararı, 29 Ocak 2026 tarihli ve 11367 sayılı kararın mevcut kartlardaki kullanılmayan limitlerin azaltılmasına ilişkin hükümlerini kaldırdı. Memurlar.net'in aktardığına göre önceki karar, toplam limiti 400 bin TL'yi aşıp 750 bin TL'yi geçmeyen kartlarda kullanılmayan limitin %50'si, 750 bin TL'nin üzerindeki kartlarda %80'i kadar azaltım öngörüyordu; gelirle uyum için bankalara tanınan süre de 1 Ocak 2027'de doluyordu.",
    "Geçiş sürecinde 400 bin TL'ye kadar limitlerde, müşterinin başlattığı yeni kart ve limit artışı talepleri bankaların mevcut değerlendirme süreçleriyle ele alınmaya devam edecek.",
    "Açıklamaya göre 1 Nisan 2027'de yürürlüğe girmesi planlanan Basel III standartlarıyla, bireysel müşterilerin kullanılmayan kart limitlerine sermaye yeterliliği hesabında %10 kredi dönüşüm oranı uygulanacak."
  ],
  who: ["Bankalar", "Kredi kartı kullanan bireysel müşteriler"],
  todo: [],
  dates: [["2026-01-29", "11367 sayılı karar"], ["2026-12-24", "11628 sayılı karar"], ["2027-04-01", "Basel III standartlarının planlanan yürürlüğü"], ["2027-07-01", "Gelir teyidi altyapısı için bankalara tanınan sürenin sonu"]],
  src: [["CNBC-e, 24.12.2026", "https://www.cnbce.com/haberler/bddkdan-kredi-karti-limitleri-icin-yeni-karar-bankalara-ek-sure-verildi-h44798"], ["Memurlar.net, 24.12.2026", "https://www.memurlar.net/haber/1188338/kredi-karti-limitleri-dusecek-mi-bddk-yeni-kararini-acikladi.html"], ["Ekotürk, 24.12.2026", "https://www.ekoturk.com/sektorler/bddk-kredi-karti-limitlerinde-takvimi-degistirdi-kullanilmayan-limitlerin-azaltilmasi-karari-kaldirildi"]] },
{ id: "taksi-mali-cihaz-31-aralik", d: "2026-12-24", kind: "m", cat: ["vergi"], imp: "kolay",
  kurum: "GİB", tur: "Duyuru", rg: null, yur: "24 Aralık 2026",
  title: "Taksi mali cihaza geçiş süresi yeniden uzatıldı; son gün 31 Aralık",
  spot: "Gelir İdaresi Başkanlığı, taksilerde onaylı mali cihaz kullanımına başlama süresini 25 Aralık'tan 31 Aralık 2026'ya uzattı. Basit usulde vergilendirilenler dahil taksiyle yolcu taşıyan mükellefleri kapsıyor.",
  key: { old: "25 Aralık", neu: "31 Aralık", ks: "Taksi mali cihazını kullanmaya başlama için son gün" },
  body: [
    "Zorunluluk, 13 Şubat 2026 tarihli ve 33167 sayılı Resmî Gazete'de yayımlanan 591 Sıra No.lu VUK Genel Tebliği ile getirildi. Tebliğdeki ilk tarih 1 Eylül 2026'ydı; süre 13 Kasım'daki duyuruyla 25 Aralık'a uzatılmıştı.",
    "GİB, tebliğin kendisine tanıdığı yetkiyle 24 Aralık'ta yayımladığı duyuruyla süreyi 31 Aralık 2026'ya uzattı. Değişiklik yalnızca cihazı kullanmaya başlama süresini kapsıyor; taksicilerin Bakanlıkça onaylanmış ve teknik özellikleri karşılayan cihaz kullanma zorunluluğu sürüyor."
  ],
  who: ["Taksi işletmecileri", "Basit usulde vergilendirilen taksiciler", "Mali müşavirler"],
  todo: ["Onaylı taksi mali cihazını 31 Aralık 2026'ya kadar kullanmaya başlayın"],
  dates: [["2026-12-24", "Duyuru"], ["2026-12-31", "Mali cihaz kullanımına başlama son günü"]],
  src: [["Alomaliye, GİB duyurusu, 24.12.2026", "https://www.alomaliye.com/2026/12/24/taksi-mali-cihaz-uygulamasinda-sure-uzatildi/"], ["Technologic, 25.12.2026", "https://www.technologic.com.tr/taksi-mali-cihazi-icin-sure-31-aralika-uzatildi/94374/.html"]] },

{ id: "birlesik-krallik-skdm-1-ocak-2027-basliyor", d: "2026-12-24", kind: "d", cat: ["distic", "denetim"], imp: "yuk",
  kurum: "Birleşik Krallık hükümeti", tur: "BK SKDM bilgilendirme notları", rg: null, yur: "1 Ocak 2027",
  title: "Birleşik Krallık'ın sınırda karbon düzenlemesi 1 Ocak'ta mali yükümlülükle başlıyor",
  spot: "Birleşik Krallık SKDM; demir-çelik, alüminyum, çimento, gübre ve hidrojende 1 Ocak 2027'de geçiş dönemi olmadan uygulanmaya başlıyor. Türkiye ETS, BK'nın uygun karbon fiyatlandırma sistemleri listesine eklendi; bu otomatik indirim sağlamıyor.",
  key: { kv: "50.000 £", ks: "AB'deki 50 tonluk ölçüt yerine uygulanacak ithalat değeri eşiği" },
  body: [
    "Ankara'da 7 Aralık'ta, İstanbul'da 8 Aralık'ta yapılan bilgilendirme toplantılarına ilişkin notlar 24 Aralık'ta paylaşıldı. Buna göre BK SKDM, AB'deki uygulamadan farklı olarak geçiş dönemi olmadan doğrudan mali yükümlülükle başlıyor. Kapsamdaki ürünler sekiz haneli GTİP kodlarıyla belirlenecek; elektrik ithalatı ve üretimde kullanılan elektriğin dolaylı emisyonları kapsam dışında.",
    "AB'deki 50 tonluk kütle ölçütü yerine 50.000 sterlinlik değer eşiği uygulanacak. Ödemeyi ithalatçılar AB'deki gibi sertifikayla değil, doğrudan HMRC'ye yapacak. 2027'de yükümlülüğü doğan ithalatçılar en geç 31 Mayıs 2028'e kadar raporlama yapacak; ilk yıl yıllık, sonraki yıllarda çeyreklik raporlama öngörülüyor.",
    "Doğrulanmış emisyon verisi yoksa 2027 ve 2028'de GTİP bazında tek bir varsayılan değer %10 ilaveyle uygulanacak. Hem AB'ye hem BK'ya ihracat yapan üreticiler için iki ayrı doğrulanmış rapor gerekecek; üreticiler ithalatçılarla tam rapor yerine ürüne özgü doğrulama özetini paylaşabilecek.",
    "BK'nın 15 Aralık'ta güncellediği rehberde Türkiye ETS uygun karbon fiyatlandırma sistemleri listesine alındı. Listede olmak otomatik muafiyet ya da indirim sağlamıyor; indirim, BK'daki yükümlünün başvurusuna ve belgelendirme şartlarına göre belirlenecek. SteelOrbis'in aktardığına göre indirim fiilen ödenen etkin karbon fiyatına bağlı; ücretsiz tahsisle karşılanan emisyonlar indirimden yararlanamıyor."
  ],
  who: ["Birleşik Krallık'a demir-çelik, alüminyum, çimento, gübre ve hidrojen ihraç eden üreticiler", "Birleşik Krallık'taki ithalatçılar", "Emisyon doğrulama kuruluşları"],
  todo: ["Hem AB'ye hem Birleşik Krallık'a ihracat yapıyorsanız iki ayrı doğrulanmış emisyon raporu gerekeceğini dikkate alın"],
  dates: [["2026-12-07", "Ankara bilgilendirme toplantısı"], ["2026-12-08", "İstanbul bilgilendirme toplantısı"], ["2026-12-15", "BK rehberinin güncellenmesi"], ["2027-01-01", "Uygulamanın başlangıcı"], ["2028-05-31", "2027 ithalatı için raporlama son günü"]],
  src: [["Çorum OSB, BK SKDM toplantıları ve bilgilendirme belgeleri, 24.12.2026", "https://www.corumosb.org.tr/birlesik-krallik-skdm-toplantilari-ve-bilgilendirme-belgeleri/"], ["SteelOrbis, 21.12.2026", "https://www.steelorbis.com/steel-news/latest-news/uk-publishes-list-of-qualifying-carbon-pricing-schemes-for-cbam-relief-1499385.htm"]] },

/* ───────── 25 ARALIK ───────── */
{ id: "tasfiye-esyasi-ek-mali-yukumluluk-12153", d: "2026-12-25", kind: "m", cat: ["gumruk", "distic"], imp: "yuk",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanı Kararı 12153", rg: "33471", yur: "Yayım günü",
  title: "Tasfiye edilecek ithal eşyaya İthalat Rejimi'ndeki nispi ek mali yükümlülük uygulanacak",
  spot: "Gümrük Kanunu'na göre tasfiye edilecek ve İthalat Rejimi Kararı'nın II sayılı listesinde yer alan eşyaya, bu kararda öngörülen ek mali yükümlülüğün nispi olanı uygulanacak. Karar yayımlandığı gün yürürlüğe girdi; tasfiyesi tamamlanmamış eşyayı da kapsıyor.",
  key: { kv: "II sayılı liste", ks: "Nispi ek mali yükümlülüğün uygulanacağı İthalat Rejimi Kararı listesi" },
  body: [
    "12153 sayılı Cumhurbaşkanı Kararı 24 Aralık'ta imzalandı ve 25 Aralık tarihli, 33471 sayılı Resmî Gazete'de yayımlandı. Dayanağı 474 sayılı Gümrük Giriş Tarife Cetveli Hakkında Kanun ile 2976 sayılı Dış Ticaretin Düzenlenmesi Hakkında Kanun.",
    "Kapsam, 4458 sayılı Gümrük Kanunu'na göre tasfiye edilecek ve 31 Aralık 2020 tarihli, 3350 sayılı İthalat Rejimi Kararı'nın II sayılı listesinde yer alan eşya. Bu eşyaya, İthalat Rejimi Kararı'nda öngörülen ek mali yükümlülüklerden nispi olanı uygulanacak.",
    "Geçiş hükmüne göre kararın yürürlüğe girdiği tarihte tasfiye işlemleri tamamlanmamış eşya da kapsamda. Uygulamanın usul ve esaslarını Ticaret Bakanlığı belirleyecek."
  ],
  who: ["Tasfiyelik eşyası bulunan ithalatçılar", "Gümrük müşavirleri"],
  todo: ["Tasfiye sürecindeki eşyanızın İthalat Rejimi Kararı'nın II sayılı listesinde olup olmadığını kontrol edin", "Ticaret Bakanlığı'nın belirleyeceği uygulama usul ve esaslarını takip edin"],
  dates: [["2026-12-24", "Kararın imzalanması"], ["2026-12-25", "Yayım ve yürürlük"]],
  src: [["Alomaliye, karar metni, 25.12.2026", "https://www.alomaliye.com/2026/12/25/tasfiye-edilecek-esyaya-ek-mali-yukumluluk-duzenlemesi/"], ["Son Mühür, 25.12.2026", "https://www.sonmuhur.com/resmi-gazetede-yeni-gumruk-karari-ek-mali-yukumluluk-getirildi"], ["BirGün, 25.12.2026", "https://birgun.net/haber/gumrukte-ek-mali-yukumluluk-karari-hangi-urunleri-kapsiyor-753930"]] },

{ id: "gumruksuz-satis-magazasi-sevk-elektronik-bildirim", d: "2026-12-25", kind: "m", cat: ["gumruk", "depolama"], imp: "usul",
  kurum: "Ticaret Bakanlığı", tur: "Yönetmelik değişikliği", rg: "33471", yur: "25 Ocak 2027",
  title: "Gümrüksüz satış mağazalarında depo ve mağazalar arası sevk elektronik bildirimle yapılacak",
  spot: "Gümrüksüz Satış Mağazaları Yönetmeliği'nde yapılan değişiklikle, aynı gümrük müdürlüğü denetimindeki depo ile mağaza arasındaki ve aynı firmanın mağazaları arasındaki sevkler gümrük müdürlüğüne elektronik bildirimle yapılacak. Değişiklik yayımdan bir ay sonra, 25 Ocak 2027'de yürürlüğe giriyor.",
  key: { kv: "1 iş günü", ks: "Gün içi sevklerin elektronik onayı için süre: takip eden iş günü sonu" },
  body: [
    "Değişiklik 25 Aralık tarihli, 33471 sayılı Resmî Gazete'de yayımlandı. Firmanın deposu ile aynı gümrük müdürlüğünün denetimindeki mağazası arasındaki eşya sevki, yönetmeliğin 16. maddesi kapsamında gümrük müdürlüğüne yapılacak elektronik bildirimle gerçekleştirilecek.",
    "Gün içinde yapılan sevkler gümrük müdürlüğünce en geç takip eden iş günü sonunda elektronik ortamda onaylanacak. Depodan eşya çıkışında ve depoya eşya girişinde yetkilendirilmiş gümrük müşaviri tespit yapacak, işletmeci de stok kayıtlarını düzeltecek.",
    "Aynı firmanın aynı gümrük müdürlüğü denetimindeki mağazaları arasındaki sevkler de elektronik bildirimle yapılacak ve aynı onay süresi uygulanacak; bu sevklerde mağaza stok kayıtları düzeltilecek, müşavir tespiti öngörülmüyor.",
    "BirGün'ün haberine göre bu sevklerde gümrük memuru refakatini öngören hükümler kaldırıldı."
  ],
  who: ["Gümrüksüz satış mağazası işletmecileri", "Gümrük müşavirleri"],
  todo: ["25 Ocak 2027'den itibaren depo ile mağaza ve mağazalar arası sevkleri gümrük müdürlüğüne elektronik bildirimle yapın", "Depodan çıkış ve depoya girişte yetkilendirilmiş gümrük müşavirinin tespitinden sonra stok kayıtlarını düzeltin"],
  dates: [["2026-12-25", "Yayım"], ["2027-01-25", "Yürürlük"]],
  src: [["Alomaliye, yönetmelik metni, 25.12.2026", "https://www.alomaliye.com/2026/12/25/gumruksuz-satis-magazalari-yonetmeligi-degisikligi/"], ["Müşavirler Kulübü, yönetmelik metni", "https://musavirlerkulubu.com.tr/mevzuat/gumruksuz-satis-magazalari-yonetmeliginde-degisiklik-yapilmasina-dair-yonetmelik-6a3Hx"], ["BirGün, 25.12.2026", "https://www.birgun.net/haber/gumruksuz-satis-magazalarinda-degisiklik-yeni-kurallar-yayimlandi-753934"]] },

{ id: "ikinci-el-arac-4-ay-km-sarti-kaldirildi", d: "2026-12-25", kind: "m", cat: ["denetim"], imp: "kolay",
  kurum: "Ticaret Bakanlığı", tur: "Yönetmelik değişikliği", rg: "33471", yur: "Yayım günü",
  title: "İkinci el araç satışında bekleme 4 aya indi, 6 bin kilometre şartı kalktı",
  spot: "Motorlu Kara Taşıtlarının Ticareti Hakkında Yönetmelik'te yapılan değişiklikle, ikinci el araç ticaretinde ilk tescilden sonra satış için aranan süre 6 aydan 4 aya indirildi ve 6 bin kilometre şartı kaldırıldı. Satış kısıtlaması ile ilan fiyatı sınırı 1 Temmuz 2027'ye kadar sürecek.",
  key: { old: "6 ay ve 6.000 km", neu: "4 ay", ks: "İlk tescilden sonra satışa sunulabilmek için aranan şart" },
  body: [
    "Değişiklik 25 Aralık tarihli, 33471 sayılı Resmî Gazete'de yayımlandı ve aynı gün yürürlüğe girdi. 27 Ağustos 2024 tarihli yönetmeliğin geçici 2. maddesindeki altı aylık süre dört ay oldu, altı bin kilometre şartı metinden çıkarıldı.",
    "Geçici 2. ve 3. maddelerdeki 1 Temmuz 2026 tarihi 1 Temmuz 2027 olarak değiştirildi. Böylece ikinci el araçların üretici ya da distribütörün tavsiye ettiği güncel satış fiyatının üzerinde ilana konulamaması kuralı da 1 Temmuz 2027'ye kadar uygulanacak.",
    "Kısıtlama otomobil, arazi taşıtı ve motosikletleri kapsıyor. Uygulama Ağustos 2022'de başlamış ve birçok kez uzatılmıştı."
  ],
  who: ["İkinci el araç ticareti yapan işletmeler ve galericiler", "Araç ilan platformları"],
  todo: ["İlk tescilinden bu yana 4 ay dolmayan araçları satışa sunmayın; kilometre şartı artık aranmıyor", "1 Temmuz 2027'ye kadar ilanlarda üretici ya da distribütörün tavsiye ettiği güncel satış fiyatını aşmayın"],
  dates: [["2026-12-25", "Yayım ve yürürlük"], ["2027-07-01", "Satış kısıtlaması ve ilan fiyatı sınırının sona ereceği tarih"]],
  src: [["Alomaliye, 25.12.2026", "https://www.alomaliye.com/2026/12/25/ikinci-el-aracta-6-ay-6-bin-km-kurali-degisti-sure-4-aya-indi-km-sarti-kalkti/"], ["Karar, 25.12.2026", "https://www.karar.com/guncel-haberler/ikinci-el-arac-satisinda-yeni-donem-6-bin-kilometre-sarti-kalkti-6-ay-2092391"], ["Müşavirler Kulübü, yönetmelik metni", "https://musavirlerkulubu.com.tr/mevzuat/motorlu-kara-tasitlarinin-ticareti-hakkinda-yonetmelikte-degisiklik-yapilmasina-dair-yonetmelik-1wL8b"]] },

{ id: "tuketici-hakem-heyeti-siniri-2027", d: "2026-12-25", kind: "m", cat: ["denetim"], imp: "usul",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğler (6502 sayılı Kanun)", rg: "33471", yur: "1 Ocak 2027",
  title: "Tüketici hakem heyeti sınırı 2027'de 237 bin TL; tüketici cezaları %27,83 artıyor",
  spot: "Ticaret Bakanlığı, tüketici hakem heyetlerinin görevli olduğu uyuşmazlık sınırını 186 bin TL'den 237 bin TL'ye çıkardı ve 2027'de uygulanacak tüketici mevzuatı cezalarını belirledi. Tutarlar %27,83 yeniden değerleme oranıyla artırıldı; 1 Ocak 2027'de uygulanmaya başlayacak.",
  key: { old: "186.000 TL", neu: "237.000 TL", ks: "Tüketici hakem heyetlerinin görevli olduğu uyuşmazlık sınırı" },
  body: [
    "Üç tebliğ 25 Aralık tarihli, 33471 sayılı Resmî Gazete'de yayımlandı. Değeri 237 bin TL'nin altındaki tüketici uyuşmazlıklarında il ve ilçe tüketici hakem heyetleri görevli olacak. Tüketici, ikamet ettiği ya da işlemin yapıldığı yerdeki heyete başvurabiliyor; heyet bulunmayan ilçelerde başvurular kaymakamlıklara yapılıyor.",
    "6502 sayılı Kanun'a göre 2027'de uygulanacak idari para cezaları da %27,83 artırıldı. Endeks24'ün aktardığına göre malı süresinde teslim etmeme ya da monte etmeme cezası işlem başına 3.973 TL'den 5.078 TL'ye çıktı; satıştan kaçınmada ceza ürün bedelinin %10'u, ancak 5.078 TL'den az olamıyor.",
    "İş Yeri Dışında Kurulan Sözleşmeler Yönetmeliği'ndeki parasal sınır da 400 TL oldu; bedeli bu tutarı aşmayan satışlara ilişkin sözleşmelere yönetmelik hükümleri uygulanmayacak."
  ],
  who: ["Perakendeciler ve e-ticaret firmaları", "Satıcı ve sağlayıcılar", "Tüketiciler"],
  todo: ["1 Ocak 2027'den itibaren tüketici uyuşmazlıklarında 237 bin TL hakem heyeti sınırını dikkate alın"],
  dates: [["2026-12-25", "Yayım"], ["2027-01-01", "Yeni sınırların ve cezaların uygulanması"]],
  src: [["Foreks, 25.12.2026", "https://www.foreks.com/haber/detay/6b2dd70b02cc4f6e734a8843/PICNEWS/tr/tuketici-hakem-heyetlerine-basvuru-siniri-237-bin-tl-ye-yukseltildi-25-12-26/"], ["Endeks24, 25.12.2026", "https://www.endeks24.com/tuketici-hakem-heyetine-basvuru-siniri-yilbasinda-237-bin-liraya-cikiyor"], ["Alomaliye, 2027 tüketici cezaları tebliği", "https://www.alomaliye.com/2026/12/25/2027-yilinda-tuketici-kanununa-gore-uygulanacak-idari-para-cezalari/"], ["Alomaliye, iş yeri dışında kurulan sözleşmelerde parasal sınır", "https://www.alomaliye.com/2026/12/25/2027-yili-is-yeri-disinda-kurulan-sozlesmeler-parasal-sinirin-artirilmasi/"]] },

{ id: "tehlikeli-madde-tup-gaz-sigorta-teminatlari-2027", d: "2026-12-25", kind: "m", cat: ["depolama", "lojistik", "finans"], imp: "yuk",
  kurum: "SEDDK", tur: "Tarife ve talimat değişikliği", rg: "33471", yur: "1 Ocak 2027",
  title: "Tehlikeli madde ve tüp gaz zorunlu sigortasında teminatlar yenilendi; her yıl TÜFE ile artacak",
  spot: "SEDDK, tehlikeli madde ve tehlikeli atıkların üretimi, depolanması, taşınması ve kullanımına ilişkin zorunlu mali sorumluluk sigortası ile tüp gaz zorunlu sigortasının asgari teminat tablolarını yeniden düzenledi. Tüp gazda kaza başına bedeni teminat 11.375.000 TL oldu; değişiklik 1 Ocak 2027'de yürürlüğe giriyor.",
  key: { kv: "11.375.000 TL", ks: "Tüp gaz sigortasında kaza başına tedavi, sakatlık ve ölüm teminatı" },
  body: [
    "Tarife ve talimat değişikliği 25 Aralık tarihli, 33471 sayılı Resmî Gazete'de yayımlandı. Tehlikeli maddeler ve tehlikeli atık zorunlu mali sorumluluk sigortası ile tüp gaz zorunlu mali sorumluluk sigortasındaki asgari teminat tabloları yeniden düzenlendi; tarife ve talimatın eki yürürlükten kaldırıldı.",
    "Tüp gaz sigortasında maddi zararlar için kaza başına teminat 1.950.000 TL; tedavi giderleri, daimi sakatlık ve ölüm için kişi başına 2.275.000 TL, kaza başına 11.375.000 TL oldu.",
    "Teminat tutarları ile satış hasılatı ve kullanım tutarları bundan sonra her yıl TÜİK'in aralıkta açıkladığı yıllık TÜFE oranında artırılacak. Oran sıfırın altında kalırsa sıfır esas alınacak; tutarlar bin TL'nin katlarına yuvarlanacak."
  ],
  tbl: { cap: "Tüp gaz zorunlu sigortasında 2027 asgari teminatları", h: ["Teminat", "Tutar"], r: [["Maddi zararlar, kaza başına", "1.950.000 TL"], ["Tedavi, daimi sakatlık ve ölüm, kişi başına", "2.275.000 TL"], ["Tedavi, daimi sakatlık ve ölüm, kaza başına", "11.375.000 TL"]] },
  who: ["Tehlikeli madde üreten, depolayan, taşıyan ve kullanan işletmeler", "Tüp gaz sektöründeki işletmeler", "Sigorta şirketleri ve acenteler"],
  todo: ["1 Ocak 2027'den sonra düzenlenecek poliçelerde teminat tutarlarını yeni asgari tablolara göre kontrol edin"],
  dates: [["2026-12-25", "Yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Ekonomim, 25.12.2026", "https://www.ekonomim.com/sektorler/sigortacilik/seddkdan-zorunlu-sorumluluk-sigortalarina-iliskin-yeni-duzenleme-haberi-939700"], ["Alomaliye, tarife ve talimat metni, 25.12.2026", "https://www.alomaliye.com/2026/12/25/tehlikeli-maddeler-sigortasi-tarife-ve-talimatinda-degisiklik/"], ["Türkiye'de İş Dünyası, 25.12.2026", "https://turkiyedeisdunyasi.com/ekonomi/tup-gaz-ve-tehlikeli-madde-sigortasinda-limitler-artti-28997"]] },
{ id: "e-beyan-gelir-vergisi-0001-test", d: "2026-12-25", kind: "d", cat: ["vergi", "muhasebe"], imp: "bilgi",
  kurum: "Gelir İdaresi Başkanlığı", tur: "Duyuru", rg: null, yur: "Planlanan: 1 Mart 2027",
  title: "Yeni sistemdeki yıllık gelir vergisi beyannamesi teste açıldı; kullanım 1 Mart 2027'de",
  spot: "Gelir İdaresi Başkanlığı, 0001 kodlu Yıllık Gelir Vergisi Beyannamesi'ni Dijital Vergi Dairesi'ndeki e-Beyan Test ortamında kullanıma açtı. 2026 dönemine ait beyanname için uygulamanın 1 Mart 2027'de açılması planlanıyor.",
  key: { kv: "1 Mart 2027", ks: "Beyannamenin uygulamaya açılması planlanan tarih" },
  body: [
    "Beyanname; ticari, zirai ve serbest meslek kazançları ile gayrimenkul ve menkul sermaye iratlarını, ücretleri ve diğer kazanç ve iratları kapsıyor.",
    "e-Beyanname yetkisi bulunan mükellefler ve meslek mensupları mevcut kullanıcı kodu ve şifreleriyle Dijital Vergi Dairesi'ndeki 'e-Beyan Test' modülünden beyannameyi deneyebiliyor. Test sonuçları ve öneriler duyurudaki e-posta adresine iletilebiliyor; kılavuzlara e-Beyan'daki 'Yardım' menüsünden ya da Dijital Vergi Dairesi'nin 'Kılavuzlar' bölümünden ulaşılabiliyor."
  ],
  who: ["Gelir vergisi mükellefleri", "Mali müşavirler ve yeminli mali müşavirler"],
  todo: ["Yeni ekranları 1 Mart'tan önce tanımak isterseniz beyannameyi e-Beyan Test ortamında deneyin"],
  dates: [["2026-12-25", "Duyuru"], ["2027-03-01", "Planlanan uygulamaya açılış"]],
  src: [["Alomaliye, GİB duyurusu, 25.12.2026", "https://www.alomaliye.com/2026/12/25/0001-vergi-kodlu-yillik-gelir-vergisi-beyannamesine-iliskin-onemli-duyuru/"]] },

{ id: "birlesik-krallik-pet-gecici-korunma-ret", d: "2026-12-25", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Birleşik Krallık hükümeti", tur: "Ticari koruma bildirimi 2026/36", rg: null, yur: "17 Aralık 2026",
  title: "Birleşik Krallık PET reçinesinde geçici korunma önlemi uygulamayacak; soruşturma sürüyor",
  spot: "Birleşik Krallık hükümeti, Ticari Koruma Otoritesi'nin (TRA) PET reçinesi ithalatı için önerdiği, kontenjanı aşan ithalata %65 ek vergili geçici önlemi reddetti. Soruşturma devam ediyor; TRA nihai tavsiyesini ayrıca sunacak.",
  key: { kv: "%65", ks: "Reddedilen öneride kontenjanı aşan ithalata öngörülen ek vergi" },
  body: [
    "Ticaret Bakanlığı'nın ihracatçı birlikleri aracılığıyla duyurduğu bilgiye göre TRA, 3907.61.00 ve 3907.69.00 pozisyonlarındaki bakire ve geri dönüştürülmüş PET reçinesine yönelik korunma soruşturmasını 5 Ağustos 2026'da başlattı. Kapsamda viskozite sayısı 74 ml/g ve üzeri olan ürünler var.",
    "TRA, 23 Ekim'de ciddi zarar tespit ederek en çok 200 gün süreli bir tarife kontenjanı önerdi. Yıllık 192.963,16 tonluk kontenjan ülkelere 2017–2019 ortalama ithalat paylarına göre dağıtılacak, kontenjanı aşan ithalata %65 ek vergi uygulanacaktı.",
    "Bakan, 17 Aralık'ta yayımlanan 2026/36 sayılı bildirimle öneriyi reddetti. Gerekçe olarak aşağı sektörlerden gelen yeni bilgiler ve önlemin enflasyon etkisinin ilk değerlendirmeden yüksek olabileceği gösterildi. TRA soruşturmayı sürdürecek ve sonunda nihai tavsiyesini Bakana sunacak."
  ],
  who: ["Birleşik Krallık'a PET reçinesi ihraç eden firmalar", "Ambalaj sektörü"],
  todo: [],
  dates: [["2026-08-05", "Soruşturmanın başlaması"], ["2026-10-23", "TRA'nın geçici önlem önerisi"], ["2026-12-17", "Önerinin reddedilmesi"]],
  src: [["OAİB sirküleri 2026/2101, 25.12.2026", "https://oaib.org.tr/Uploads/Sirkuler/20262101-12578.pdf"], ["Polyestertime, 21.12.2026", "https://www.polyestertime.com/uk-pet-import-safeguard-rejected/"]] },

{ id: "yunanistan-gecis-belgeleri-2027-erken-kullanim", d: "2026-12-25", kind: "d", cat: ["lojistik"], imp: "kolay",
  kurum: "Ulaştırma ve Altyapı Bakanlığı", tur: "Duyuru", rg: null, yur: "Belgelerin dağıtım ofisine ulaşması",
  title: "2026 kotası tükendi; 2027 Yunanistan geçiş belgeleri erken kullanıma açılıyor",
  spot: "2026 yılı Yunan ikili geçiş belgeleri tükendiği için Yunanistan, 2027 belgelerinin bu yıl kullanılmasına izin verdi. 2027 belgeleri dağıtım ofislerine ulaşır ulaşmaz kullanıma açılacak.",
  key: { kv: "Hemen", ks: "2027 Yunan ikili geçiş belgeleri dağıtım ofisine ulaşınca kullanılabilecek" },
  body: [
    "Türkiye İhracatçılar Meclisi'nin, Ulaştırma ve Altyapı Bakanlığı Ulaştırma Hizmetleri Düzenleme Genel Müdürlüğü'nün yazısına dayanarak ihracatçı birlikleri aracılığıyla duyurduğuna göre 2026 yılı Yunan ikili geçiş belgeleri tükendi.",
    "Yunanistan'ın 2027 belgelerinin 2026'da kullanılmasına izin vermesi üzerine Bakanlık, Geçiş Belgesi Dağıtım Esasları Yönergesi çerçevesinde 2027 yılı Yunan ikili geçiş belgelerini dağıtım ofislerine ulaştığı anda kullanıma açma kararı aldı. Duyuruda belge sayısı ve dağıtım takvimi yer almıyor."
  ],
  who: ["Uluslararası karayolu taşımacıları", "Yunanistan'a yük gönderen ihracatçılar"],
  todo: [],
  dates: [["2026-12-25", "Duyuru"]],
  src: [["DAİB sirküleri 2026-689, 25.12.2026", "https://daib.org.tr/2027-yili-yunanistan-gecis-belgeleri/"]] },

{ id: "yesil-pasaport-basvuru-arasi-2027", d: "2026-12-25", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Güneydoğu Anadolu İhracatçı Birlikleri", tur: "Duyuru", rg: null, yur: "1 Ocak 2027",
  title: "İhracatçılara yeşil pasaportta 1 Ocak–15 Şubat 2027 arasında yeni başvuru alınmayacak",
  spot: "GAİB'in duyurusuna göre ihracatçılara verilen hususi damgalı (yeşil) pasaport için 1 Ocak–15 Şubat 2027 arasında yeni başvuru alınmayacak. Bu dönemde yalnızca 2026'da yapılmış başvurular işleme alınacak.",
  key: { kv: "15 Şubat", ks: "Ticaret Bakanlığının 2027 pasaport kontenjanlarını belirleyeceği son tarih" },
  body: [
    "Güneydoğu Anadolu İhracatçı Birlikleri'nin 25 Aralık tarihli duyurusunu aktaran Malatya Haber Ajansı'na göre ara, kontenjanların Ticaret Bakanlığınca her yıl ihracat verilerine göre 15 Şubat'a kadar belirlenip sisteme tanımlanmasından kaynaklanıyor.",
    "Mal ihracatına yönelik hususi damgalı pasaport genelgesi de kontenjan alacak firmaların her yıl 15 Şubat'a kadar Bakanlıkça belirleneceğini, başvuruların bundan sonra alınabileceğini öngörüyor. Genelgeye göre resmî istatistikler kesinleşmeden başvurmasının zorunlu olduğunu belgeleyen firmalar için kontenjan daha önce belirlenebiliyor.",
    "Duyuruya göre 2026'da yapılan başvuruların istenen kayıt bilgileriyle 11 Ocak 2027 mesai bitimine kadar ilgili bölge müdürlüğüne iletilmesi gerekiyor; eksik ya da hatalı bilgiyle iletilen başvurular reddedilecek."
  ],
  who: ["Yeşil pasaport kontenjanından yararlanan ihracatçı firmalar"],
  todo: ["2026 kontenjanından yararlanmak istiyorsanız başvurunuzu yıl sonuna kadar tamamlayın", "Başvuru bilgilerinin eksiksiz ve doğru olduğunu kontrol edin; hatalı başvurular reddediliyor"],
  dates: [["2026-12-25", "Duyuru"], ["2027-01-01", "Yeni başvurulara aranın başlaması"], ["2027-01-11", "2026 başvurularının bölge müdürlüğüne iletilmesi için son gün"], ["2027-02-15", "2027 kontenjanlarının belirlenmesi için son gün"]],
  src: [["Malatya Cadde, MHA, 26.12.2026", "https://www.malatyacadde.com/malatyali-ihracatcilar-dikkat-yesil-pasaport-basvurularinda-tarih-belli-oldu/119314"], ["Pusula Malatya, MHA, 26.12.2026", "https://www.pusulamalatya.com/ihracatcilara-yesil-pasaport-uyarisi-basvurular-15-subat-a-kadar-durdurulacak/61531"], ["AKİB, hususi damgalı pasaport genelgesi", "https://www.akib.org.tr/files/documents/2026/MalIhracatinaYonelikHususi%20DamgaliPasaportVerilmesineDairMuracaatUygulamaUsulveEsaslarinaIliskinGenelge.pdf"]] },

{ id: "ukrayna-plakali-tasit-sure-uzatimi-haziran-2027", d: "2026-12-25", kind: "m", cat: ["gumruk"], imp: "kolay",
  kurum: "Ticaret Bakanlığı Gümrükler Genel Müdürlüğü", tur: "GGM yazısı ve duyurusu", rg: null, yur: "Yayım günü",
  title: "Ukrayna plakalı kişisel araçlara tanınan süre 30 Haziran 2027'ye uzatıldı",
  spot: "Savaşın başlamasından sonra Türkiye'ye getirilen, Ukrayna'da tescilli kişisel kullanıma mahsus taşıtlara tanınan süre 31 Aralık 2026'dan 30 Haziran 2027'ye uzatıldı. Uzatma için en yakın gümrük idaresine başvurmak gerekiyor.",
  key: { old: "31.12.2026", neu: "30.06.2027", ks: "Ukrayna plakalı kişisel taşıtlara tanınan süre" },
  body: [
    "Gümrükler Genel Müdürlüğü, savaş ve olağanüstü durumun sürmesi nedeniyle 24 Şubat 2022'den sonra Türkiye'ye getirilen Ukrayna'da tescilli kişisel kullanıma mahsus kara taşıtlarına 30 Haziran 2027 dahil süre uzatımı yapılmasını, gümrük ve dış ticaret bölge müdürlüklerine gönderdiği 24 Aralık 2026 tarihli yazıyla bildirdi; duyuru 25 Aralık'ta yayımlandı. Önceki uzatma 24 Haziran 2026 tarihli yazıyla 31 Aralık 2026'ya kadar verilmişti.",
    "Uzatmadan emniyet ya da jandarma birimlerince yakalanmamış taşıtlar yararlanabiliyor. Başvuruda taşıt ve oturum izni dahil gerekli kontroller yapılıyor; sahibinin Ukrayna'daki oturumunun sürdüğünü gösteren, Ukrayna'nın Türkiye'deki büyükelçiliği ya da konsolosluğundan alınmış resmi belge isteniyor. Başvuru tarihinde süre aşılmışsa cezai işlem uygulanıyor."
  ],
  who: ["Türkiye'de bulunan Ukrayna plakalı kişisel taşıt sahipleri", "Gümrük idareleri"],
  todo: ["Süre uzatımı için en yakın gümrük idaresine başvurun", "Ukrayna'daki oturumunuzun sürdüğünü gösteren resmi belgeyi Ukrayna'nın Türkiye'deki büyükelçiliği ya da konsolosluğundan alın"],
  dates: [["2026-12-24", "GGM yazısı"], ["2026-12-25", "Duyuru"], ["2027-06-30", "Uzatılan sürenin sonu"]],
  src: [["Gümrükler Genel Müdürlüğü duyurusu, 25.12.2026", "https://ggm.ticaret.gov.tr/duyurular/ukrayna-plakali-kisisel-kullanima-mahsus-tasitlara-sure-uzatimi-yapilmasi-hakkinda-duyuru"], ["Gümrükler Genel Müdürlüğü, önceki uzatma duyurusu", "https://ggm.ticaret.gov.tr/duyurular/ukrayna-plakali-kisisel-kullanima-mahsus-tasitlara-sure-uzatimi-yapilmasi-hakkinda-duyuru-24-06-2026"]] },

{ id: "ihracat-beyannameleri-yil-sonu-gumruk-acik-2026", d: "2026-12-25", kind: "m", cat: ["gumruk", "distic"], imp: "kolay",
  kurum: "Ticaret Bakanlığı Gümrükler Genel Müdürlüğü", tur: "GGM yazısı (DAİB sirküleri 2026-686)", rg: null, yur: "31 Aralık 2026'ya kadar",
  title: "Yıl sonu ihracatı için gümrük idareleri 31 Aralık'a kadar açık tutulacak",
  spot: "Gümrükler Genel Müdürlüğü, 31 Aralık sonuna kadar ihracat taleplerinin karşılanması için gümrük idarelerinin fazla mesai mevzuatı çerçevesinde açık tutulmasını ve ihracat beyannamelerinin kapatma işlemlerinin geciktirilmemesini istedi.",
  key: { kv: "31 Aralık 2026", ks: "İhracat ve bağlantılı gümrük taleplerinin karşılanacağı son gün" },
  body: [
    "Gümrükler Genel Müdürlüğü'nün Türkiye İhracatçılar Meclisi'ne ilettiği yazı, ihracatçı birlikleri aracılığıyla 25 Aralık'ta üyelere duyuruldu. Yazıda ihracat beyannamelerinin kapatma işlemlerinin gecikmeden yapılması istendi.",
    "Buna göre 31 Aralık 2026 sonuna kadar ihracat ve bağlantılı gümrük işlemlerine ilişkin talepleri karşılamak için ilgili gümrük idareleri, fazla mesaiye ilişkin mevzuat dikkate alınarak açık tutulacak. Bağlantılı gümrük müdürlüklerinde beyannamelerin tescili ile tescilli beyannamelerin muayene dahil bütün işlemleri hızla tamamlanacak."
  ],
  who: ["İhracatçılar", "Gümrük müşavirleri", "Gümrük idareleri"],
  todo: [],
  dates: [["2026-12-25", "İhracatçı birliği duyurusu"], ["2026-12-31", "Taleplerin karşılanacağı son gün"]],
  src: [["DAİB sirküleri 2026-686, 25.12.2026", "https://daib.org.tr/ihracat-beyannamelerinin-kapatilmasi-20/"]] },

{ id: "macaristan-polonya-gecis-belgesi-yaptirim-5-kat", d: "2026-12-25", kind: "m", cat: ["lojistik"], imp: "yuk",
  kurum: "Ulaştırma ve Altyapı Bakanlığı", tur: "UHDGM görüşü (DAİB sirküleri 2026-694)", rg: null, yur: "Başlangıç tarihi belirtilmedi",
  title: "Macaristan ve Polonya geçiş belgelerinde yaptırım beş kat artırılarak uygulanacak",
  spot: "Ulaştırma Hizmetleri Düzenleme Genel Müdürlüğü, kotası sınırlı Macaristan transit, Polonya transit ve Polonya üçüncü ülke geçiş belgelerinde Karayolu Taşıma Yönetmeliği'nde öngörülen yaptırımın beş kat artırılarak uygulanmasını uygun gördü. Polonya belgelerinde ayrıca 1 ceza puanı uygulanacak.",
  key: { kv: "5 kat", ks: "Üç geçiş belgesinde Karayolu Taşıma Yönetmeliği yaptırımının artırım katı" },
  body: [
    "Türkiye İhracatçılar Meclisi'nin yazısı, ihracatçı birlikleri aracılığıyla 25 Aralık'ta üyelere duyuruldu. Yazıya göre geçiş belgelerine ilişkin işlemler Geçiş Belgesi Dağıtım Esasları Yönergesi'ne, UBAK izin belgelerine ilişkin işlemler ise UBAK İzin Belgesi Dağıtım Esasları Yönergesi'ne göre yürütülüyor.",
    "Kotası sınırlı bu belgelerin daha verimli kullanılması için Geçiş Belgesi Dağıtım Esasları Yönergesi kapsamında Macaristan transit, Polonya transit ve Polonya üçüncü ülke geçiş belgelerinde Karayolu Taşıma Yönetmeliği'ndeki yaptırım beş kat artırılarak uygulanacak. UBAK İzin Belgesi Dağıtım Esasları Yönergesi kapsamında da Polonya transit ve Polonya üçüncü ülke geçiş belgeleri için 1 ceza puanı verilecek.",
    "Duyuruda uygulamanın başlangıç tarihi ve yaptırımın tutarı yer almıyor; taşımacılardan planlamalarını buna göre yapmaları isteniyor."
  ],
  who: ["Uluslararası karayolu taşımacıları", "Avrupa'ya karayoluyla ihracat yapan firmalar"],
  todo: ["Macaristan ve Polonya geçiş belgesi planlamanızı yeni yaptırımı dikkate alarak yapın"],
  dates: [["2026-12-25", "İhracatçı birliği duyurusu"]],
  src: [["DAİB sirküleri 2026-694, 25.12.2026", "https://daib.org.tr/gecis-belgesi-islemleri/"], ["DKİB 2026/356 Genel Sirküler, 25.12.2026", "https://dkib.org.tr/tr/faaliyetler-sirkuler-2026356-genel-sirkuler.html"]] },

{ id: "ab-litvanya-ticari-sorunlar-gorus-29-aralik", d: "2026-12-25", kind: "d", cat: ["distic"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "TİM yazısı (DAİB sirküleri 2026-690)", rg: null, yur: "Duyuru günü",
  title: "AB ve Litvanya ile ticarette yaşanan sorunlar için ihracatçı görüşü toplanıyor",
  spot: "Ticaret Bakanı'nın Ocak 2027'nin ilk yarısında, AB Konseyi Dönem Başkanlığını devralacak Litvanya'ya yapacağı ziyaret öncesinde ihracatçılardan gündeme getirilmesini istedikleri konular ve bu pazarlara girişte karşılaştıkları sorunlar isteniyor. DAİB duyurusuna göre görüşler 29 Aralık'a kadar TİM'e iletilecek.",
  key: { kv: "29 Aralık", ks: "DAİB duyurusuna göre görüşlerin TİM'e iletilmesi için son gün, mesai bitimi" },
  body: [
    "Ticaret Bakanlığı'nın yazısı, Türkiye İhracatçılar Meclisi aracılığıyla ihracatçı birliklerine iletildi ve 24–25 Aralık'ta üyelere duyuruldu. Litvanya, AB Konseyi Dönem Başkanlığını 1 Ocak 2027'de İrlanda'dan devralacak.",
    "Üyelerden AB ve Litvanya ile ticari ilişkilerde gündeme getirilmesi faydalı görülen konular ile pazara girişte karşılaşılan sorunlar, talep ve değerlendirmeler isteniyor. Doğu Anadolu İhracatçılar Birliği görüşlerin 29 Aralık mesai bitimine kadar doğrudan TİM'e e-postayla gönderilmesini istedi; Doğu Karadeniz İhracatçılar Birliği ise sorun bildirim formlarını 28 Aralık'a kadar kendi adresinden topluyor."
  ],
  who: ["AB'ye ihracat yapan firmalar", "Litvanya ile ticaret yapan firmalar"],
  todo: ["AB ya da Litvanya pazarında yaşadığınız sorunları, üyesi olduğunuz ihracatçı birliğinin duyurusundaki süre içinde iletin"],
  dates: [["2026-12-25", "İhracatçı birliği duyurusu"], ["2026-12-29", "DAİB duyurusuna göre görüş bildirme son günü"]],
  src: [["DAİB sirküleri 2026-690, 25.12.2026", "https://daib.org.tr/ab-ve-litvanya-ile-ticari-iliskilerde-gundeme-getirilecek-hususlar/"], ["DKİB sirküleri 2026/354, 24.12.2026", "https://dkib.org.tr/tr/faaliyetler-sirkuler-2026354-ab-ve-litvanya-ile-ticari-iliskilerde-gundeme-getirilecek-hususlar-hk.html"]] },

/* ───────── 26 ARALIK ───────── */
{ id: "malvarligi-dondurma-karari-2026-5", d: "2026-12-26", kind: "m", cat: ["denetim", "finans"], imp: "usul",
  kurum: "İçişleri Bakanlığı ve Hazine ve Maliye Bakanlığı", tur: "Karar 2026/5", rg: "33472", yur: "Yayım günü",
  title: "Terörizmin finansmanı kapsamında 9 kişi ve 11 kuruluşun malvarlığı donduruldu",
  spot: "6415 sayılı Kanun'a dayanan 2026/5 sayılı kararla 9 gerçek kişi ve 11 kuruluşun Türkiye'deki malvarlıkları donduruldu. Karar 26 Aralık'ta Resmî Gazete'de yayımlandı ve yayım günü yürürlüğe girdi.",
  key: { kv: "9 + 11", ks: "Malvarlığı dondurulan gerçek kişi ve kuruluş sayısı" },
  body: [
    "25 Aralık 2026 tarihli ve 2026/5 sayılı Malvarlığının Dondurulması Kararı, İçişleri Bakanı Mustafa Çiftçi ile Hazine ve Maliye Bakanı Mehmet Şimşek'in imzasıyla 26 Aralık 2026 tarihli, 33472 sayılı Resmî Gazete'de yayımlandı. Dondurma, 6415 sayılı Terörizmin Finansmanının Önlenmesi Hakkında Kanun kapsamında makul sebeplerin varlığına dayanıyor.",
    "Birinci listede FETÖ/PDY ile iltisaklı olduğu belirtilen 11 kuruluş bulunuyor; aralarında Kobenhavns Private Gymnasium, Ecole des Etoiles ve Het Hart voor Lucerna VZW de var. İkinci listede DHKP/C ile iltisaklı 5 kişi, üçüncü listede DEAŞ ile iltisaklı 4 kişi yer alıyor.",
    "Karar 48 saat içinde Ankara Ağır Ceza Mahkemesinin onayına sunulacak; mahkeme kararlarına Ceza Muhakemesi Kanunu'na göre itiraz edilebilecek, ilgililer dondurmanın kaldırılmasını da isteyebilecek. Aynı sayıda 2026/7 sayılı Malvarlığının Dondurulması Kararının Kaldırılması Hakkında Karar da yayımlandı."
  ],
  who: ["Bankalar ve ödeme kuruluşları", "MASAK yükümlüleri", "Dış ticaret şirketleri"],
  todo: [],
  dates: [["2026-12-25", "Karar tarihi"], ["2026-12-26", "Yayım ve yürürlük"]],
  src: [["Haber 7, 26.12.2026", "https://www.haber7.com/guncel/haber/3688039-resmi-gazetede-yayimlandi-11-kurulus-ve-9-kisinin-mal-varliklari-donduruldu"], ["Yirmidört, 26.12.2026", "https://www.yirmidort.tv/gundem/2-bakan-imzaladi-9-kisi-ve-11-kurulusun-turkiyedeki-malvarligi-donduruldu-305874"], ["Bloomberg HT, 26.12.2026 Resmî Gazete içindekiler", "https://www.bloomberght.com/resmi-gazete-de-bugun-26122026-3798979"]] },

{ id: "rekabet-yiyecek-icecek-27-tesebbus-sorusturma", d: "2026-12-26", kind: "d", cat: ["denetim"], imp: "bilgi",
  kurum: "Rekabet Kurumu", tur: "Soruşturma kararı 26-48/1271-M", rg: null, yur: "17 Aralık 2026",
  title: "Rekabet Kurulu, restoran ve kahve zincirlerinde 27 teşebbüse soruşturma açtı",
  spot: "Rekabet Kurulu, yiyecek ve içecek hizmetleri sektöründe 27 teşebbüs hakkında 4054 sayılı Kanun'un 4. maddesi kapsamında soruşturma açtı. Franchise işletmelerinin satış fiyatlarının merkezden belirlenmesi, tedarikçi zorunluluğu ve çevrim içi siparişlerde bölge kısıtı inceleniyor.",
  key: { kv: "27 teşebbüs", ks: "Soruşturma açılan yiyecek ve içecek işletmesi sayısı" },
  body: [
    "Kurul'un 17 Aralık tarihli ve 26-48/1271-M sayılı kararıyla açılan soruşturmayı Rekabet Kurumu 26 Aralık'ta duyurdu. Euronews'in aktardığına göre kapsamda Burger King, Domino's, Starbucks, Espressolab, Simit Sarayı, Tavuk Dünyası ve Baydöner gibi markaların işletmecileri bulunuyor.",
    "Ön araştırmada bazı zincirlerin bağımsız franchise işletmelerinin satış fiyatlarını merkezden belirlediği ve kasa, dijital menü ve internet siparişlerindeki fiyat değişikliklerini kısıtladığı yönünde bulgulara ulaşıldı. İşletmecilerin belirli tedarikçilerden alışverişe zorlanıp zorlanmadığı, kendi bölgeleri dışındaki çevrim içi siparişleri karşılamalarının engellenip engellenmediği ve rakiplerin geleceğe yönelik ticari bilgi paylaşıp paylaşmadığı da incelenecek.",
    "Burger King'in işletmecisi TAB Gıda 24 Aralık'ta, Baydöner 25 Aralık'ta KAP'a açıklama yaptı. Soruşturma açılması ihlal bulunduğu ya da yaptırım uygulanacağı anlamına gelmiyor; karar soruşturmanın sonunda verilecek."
  ],
  who: ["Franchise sistemiyle çalışan zincir işletmeler", "Franchise alan işletmeciler", "Gıda tedarikçileri"],
  todo: [],
  dates: [["2026-12-17", "Soruşturma kararı"], ["2026-12-26", "Rekabet Kurumu duyurusu"]],
  src: [["İHA, 26.12.2026", "https://www.iha.com.tr/ankara-haberleri/restoran-ve-kahve-zincirlerinde-tek-tip-fiyat-uygulamasi-mercek-altinda-27-sirkete-sorusturma-1000021017"], ["Euronews, 26.12.2026", "https://tr.euronews.com/2026/12/26/burger-king-ve-starbucks-dahil-27-tesebbuse-tek-tip-fiyat-sorusturmasi"], ["Endeks24, TAB Gıda KAP açıklaması, 24.12.2026", "https://www.endeks24.com/rekabet-kurulu-ndan-tab-gida-dahil-27-yeme-icme-sirketine-sorusturma"]] },

{ id: "envanter-defteri-2027-kagida-donus-tasdik", d: "2026-12-26", kind: "d", cat: ["muhasebe", "vergi"], imp: "bilgi",
  kurum: "İSMMMO", tur: "Bilgilendirme", rg: null, yur: "2027 hesap dönemi",
  title: "Elektronik envanter defteri zorunlu değil; kâğıda dönüşte tasdik 31 Aralık'a kadar",
  spot: "İstanbul SMMM Odası'nın bilgilendirmesine göre elektronik envanter defteri henüz hiçbir mükellef grubu için zorunlu değil; 2027'de defter elektronik ya da noter tasdikli kâğıt ortamda tutulabilecek. Elektronikten kâğıda dönecek takvim yılı mükelleflerine açılış tasdikini 31 Aralık 2026'ya kadar yaptırmaları öneriliyor.",
  key: { kv: "31 Aralık", ks: "Kâğıda dönüşte açılış tasdiki için önerilen son gün" },
  body: [
    "İSMMMO Başkanı Erol Demirel imzalı ve 26 Aralık'ta duyurulan bilgilendirmeye göre 2027 hesap döneminin başından itibaren mükellefler envanter defterini elektronik ortamda ya da noter tasdikli kâğıt ortamda tutabilecek.",
    "Elektronik envanter uygulamasına geçmiş mükellefler de 2027'den itibaren yeniden kâğıt defter tutabilecek. Bu durumda yapılacak noter tasdiki ara tasdik değil, yeni defterin açılış tasdiki sayılıyor; işlemin Ocak 2027'ye bırakılmaması öneriliyor.",
    "Kâğıda dönecek mükelleflerin ayrıca Dijital Vergi Dairesi üzerinden elektronik envanter uygulamasından çıkış ve kaydın iptali için dilekçe vermesi tavsiye ediliyor."
  ],
  who: ["Envanter defteri tutan mükellefler", "Mali müşavirler"],
  todo: ["2027'de kâğıt envanter defterine dönecekseniz açılış tasdikini Ocak'a bırakmadan, 31 Aralık 2026'ya kadar yaptırın", "Elektronik envanterden çıkıyorsanız Dijital Vergi Dairesi üzerinden uygulama kaydının iptali için dilekçe verin"],
  dates: [["2026-12-26", "Bilgilendirme"], ["2026-12-31", "Kâğıt defter açılış tasdiki için önerilen son gün"]],
  src: [["Alomaliye, İSMMMO bilgilendirmesi, 26.12.2026", "https://www.alomaliye.com/2026/12/26/2027-yili-envanter-defteri-kullanimina-iliskin-bilgilendirme/"], ["Muhasebe News", "https://www.muhasebenews.com/2027-envanter-defteri-nasil-tutulur-e-envanter-noter-tasdiki-ve-kagida-donus/"]] },

/* ───────── 28 ARALIK ───────── */
{ id: "atr-mense-ispat-belgeleri-bedelleri-2027", d: "2026-12-28", kind: "m", cat: ["gumruk", "distic"], imp: "yuk",
  kurum: "Gümrükler Genel Müdürlüğü", tur: "Genelge 2026/14", rg: null, yur: "1 Ocak 2027",
  title: "A.TR ve menşe ispat belgelerinde satış ve onay bedelleri 2027'de 40 TL oluyor",
  spot: "Gümrükler Genel Müdürlüğü, A.TR Dolaşım Belgesi ile menşe ispat belgelerinin 2027 bedellerini 2026/14 sayılı Genelge ile belirledi. Satış ve onay bedelleri 30 TL'den 40 TL'ye çıkıyor; onaylanmış ihracatçılar A.TR'de onay bedeli ödemiyor.",
  key: { old: "30 TL", neu: "40 TL", ks: "Belge başına satış bedeli; onay bedeli de aynı tutarda" },
  body: [
    "129807683 evrak sayılı Genelge, 1 Ocak 2027'den itibaren uygulanacak bedelleri gösteriyor. A.TR Dolaşım Belgesi ve menşe ispat belgelerinde satış bedeli 40 TL, onay bedeli 40 TL.",
    "Onaylanmış ihracatçı yetkisi bulunan firmalar A.TR Dolaşım Belgesi için yalnızca satış bedelini ödeyecek. Diğer firmalar ve gümrük müşavirleri hem satış hem onay bedelini ödeyecek.",
    "2026 bedellerini düzenleyen 2025/15 sayılı Genelge 1 Ocak 2027'de yürürlükten kalkıyor. Bu Genelge'de bedeller 30 TL olarak belirlenmişti."
  ],
  tbl: { cap: "2027 satış ve onay bedelleri", h: ["Belge", "Satış bedeli", "Onay bedeli"], r: [["A.TR, onaylanmış ihracatçılar", "40 TL", "Yok"], ["A.TR, diğer firmalar ve gümrük müşavirleri", "40 TL", "40 TL"], ["Menşe ispat belgeleri", "40 TL", "40 TL"]] },
  who: ["İhracatçılar", "Onaylanmış ihracatçılar", "Gümrük müşavirleri"],
  todo: ["1 Ocak 2027'den itibaren A.TR ve menşe ispat belgesi giderlerinizi yeni bedellerle hesaplayın"],
  dates: [["2026-12-28", "Duyuru"], ["2027-01-01", "Yeni bedellerin uygulanması"]],
  src: [["Alomaliye, Genelge 2026/14, 28.12.2026", "https://www.alomaliye.com/2026/12/28/2027-yili-a-tr-dolasim-belgesi-ve-mense-ispat-belgelerinin-satis-ve-onay-bedelleri/"], ["Alomaliye, 2026 bedelleri, Genelge 2025/15", "https://www.alomaliye.com/2025/12/22/2026-a-tr-dolasim-belgesi-ve-mense-belgeleri-ucretleri-belli-oldu/"]] },

{ id: "isg-ulusal-politika-belgesi-2027-2031-genelge", d: "2026-12-28", kind: "m", cat: ["muhasebe"], imp: "bilgi",
  kurum: "Cumhurbaşkanlığı", tur: "Cumhurbaşkanlığı Genelgesi 2026/17", rg: "33474", yur: "Yayım günü",
  title: "İş sağlığı ve güvenliğinde 2027–2031 ulusal politika belgesi için genelge yayımlandı",
  spot: "Cumhurbaşkanlığı Genelgesi, Çalışma ve Sosyal Güvenlik Bakanlığı koordinasyonunda hazırlanan IV. Ulusal İş Sağlığı ve Güvenliği Politika Belgesi'ndeki görevlerin ilgili kurumlarca özenle yerine getirilmesini istiyor. Genelgede işverenler için yeni bir yükümlülük ya da ceza yer almıyor.",
  key: { kv: "2027–2031", ks: "IV. Ulusal İş Sağlığı ve Güvenliği Politika Belgesi'nin kapsadığı dönem" },
  body: [
    "27 Aralık tarihli genelge, işyerlerinde sağlıklı ve güvenli çalışma ortamı sağlanarak iş kazaları ile meslek hastalıklarının önlenmesi ve çalışanların iyilik hâlinin korunması için kapsayıcı bir ulusal politikanın önemine dikkat çekiyor.",
    "Politika belgesi, Ulusal İş Sağlığı ve Güvenliği Konseyi'nin sosyal taraf üyeleri ile kamu kurum ve kuruluşlarının katkısıyla hazırlandı; vizyonu “sorumlu işveren, bilinçli çalışan ve etkin otorite” olarak belirlendi. Uygulamada gereken her türlü desteğin kamu kurumlarınca sağlanması isteniyor.",
    "Belgenin tam metni Çalışma ve Sosyal Güvenlik Bakanlığı'nın internet sitesinde yayımlanacak; hedefler ve eylemler bu metinle netleşecek."
  ],
  who: ["İşverenler", "İş sağlığı ve güvenliği profesyonelleri", "İK birimleri"],
  todo: [],
  dates: [["2026-12-28", "Yayım"]],
  src: [["Alomaliye, genelge metni, 28.12.2026", "https://www.alomaliye.com/2026/12/28/iv-ulusal-isg-politika-belgesi-2027-2031-cumhurbaskanligi-genelgesi-2026-17/"], ["Gazete Merhaba, 28.12.2026", "https://gazetemerhaba.com/gundem/28-aralik-2026-resmi-gazete-is-sagligi-ve-guvenliginde-2027-2031-donemi-icin-yeni-politika-128332"], ["Türkgün, 28 Aralık 2026 Resmî Gazete", "https://www.turkgun.com/gundem/28-aralik-2026-resmi-gazetesi-yayimlandi-resmi-gazetede-bugun-neler-var/430067"]] },

{ id: "gecici-vergi-e-beyan-zorunlu-2027", d: "2026-12-28", kind: "d", cat: ["vergi", "muhasebe"], imp: "usul",
  kurum: "Gelir İdaresi Başkanlığı", tur: "Duyuru", rg: null, yur: "1 Ocak 2027",
  title: "Geçici vergi beyannameleri 1 Ocak'tan itibaren yalnızca e-Beyan'dan alınacak",
  spot: "Gelir İdaresi Başkanlığı, gelir ve kurum geçici vergi beyannamelerinin 2026 Ekim-Aralık dönemi beyannamesinden başlayarak 1 Ocak 2027'den itibaren Türkiye genelinde yalnızca yeni e-Beyan uygulamasından alınacağını duyurdu.",
  key: { kv: "1 Ocak 2027", ks: "Geçici vergi beyannamelerinin yalnızca e-Beyan'dan alınmaya başlayacağı tarih" },
  body: [
    "28 Aralık'ta yayımlanan duyuruya göre e-Beyan, mevcut Elektronik Beyanname Uygulaması'nı yeni, güncel ve açık kaynak kodlu yazılımlarla yenilemek için geliştirildi. Gelir Geçici Vergi ve Kurum Geçici Vergi beyannameleri, 2026/Ekim-Aralık dönemiyle başlayarak 1 Ocak 2027'den itibaren yalnızca bu uygulamadan verilecek.",
    "Mükellefler beyannamelerini Dijital Vergi Dairesi'nde e-Beyan bölümüne girip “+ Yeni Beyanname” düğmesiyle ilgili beyannameyi seçerek verecek. Kullandıkları muhasebe programını e-Beyan'a entegre eden meslek mensupları, aynı tarihten itibaren web servis yoluyla da beyanname gönderebilecek; entegrasyon için gereken bilgi ve belgeler muhasebe programı firmalarıyla paylaşıldı.",
    "Ayrıntılı kullanım açıklamaları e-Beyan ana sayfasındaki Yardım menüsünde, e-Beyanname Dokümanlar bölümünde yer alıyor."
  ],
  who: ["Gelir ve kurumlar vergisi mükellefleri", "Mali müşavirler", "Muhasebe yazılımı firmaları"],
  todo: ["2026 Ekim-Aralık dönemi geçici vergi beyannamesini Dijital Vergi Dairesi'ndeki e-Beyan uygulamasından verin", "Beyannameyi muhasebe programınızdan gönderecekseniz programın e-Beyan'a entegre edilmiş olması gerektiğini dikkate alın"],
  dates: [["2026-12-28", "Duyuru"], ["2027-01-01", "Beyannamelerin yalnızca e-Beyan'dan alınmaya başlaması"]],
  src: [["Alomaliye, GİB duyurusu, 28.12.2026", "https://www.alomaliye.com/2026/12/28/gelir-ve-kurum-gecici-vergi-beyannamelerine-iliskin-onemli-duyuru-2/"], ["Bağımsız Denetim Türkiye, GİB duyurusu, 28.12.2026", "https://www.bdturkey.com/gelir-ve-kurum-gecici-vergi-beyannamelerine-iliskin-onemli-duyuru-28122026"]] },

{ id: "ekonomik-guven-endeksi-aralik-2026", d: "2026-12-28", kind: "g", cat: ["finans"], imp: "bilgi",
  kurum: "TÜİK", tur: "Veri", rg: null, yur: "Aralık 2026 verisi",
  title: "Ekonomik güven endeksi aralıkta %2,6 düşüşle 95,9'a geriledi",
  spot: "TÜİK verilerine göre ekonomik güven endeksi kasımdaki 98,4 seviyesinden aralıkta 95,9'a indi. En sert düşüş perakende ticaret ve reel kesim güveninde görüldü; hizmet ve inşaat güveni sınırlı arttı.",
  key: { old: "98,4", neu: "95,9", ks: "Ekonomik güven endeksi, kasımdan aralığa" },
  body: [
    "TÜİK'in 28 Aralık'ta açıkladığı verilere göre endeks bir önceki aya göre %2,6 azaldı. Forbes Türkiye'nin aktardığına göre bu, Eylül 2024'ten bu yana en düşük seviye; endeks Aralık 2025'te 99,4'tü.",
    "Alt endekslerde perakende ticaret güveni %4,8 düşüşle 108,2'ye, reel kesim güveni %3,8 düşüşle 97,5'e, tüketici güveni %1,4 düşüşle 85,6'ya geriledi. Hizmet sektörü güveni %0,5 artışla 110,5'e, inşaat sektörü güveni %0,5 artışla 80,6'ya yükseldi."
  ],
  tbl: { cap: "Güven endeksleri", h: ["Endeks", "Kasım", "Aralık"], r: [["Ekonomik güven", "98,4", "95,9"], ["Perakende ticaret", "113,6", "108,2"], ["Hizmet", "109,9", "110,5"], ["Reel kesim", "101,3", "97,5"], ["Tüketici", "86,8", "85,6"], ["İnşaat", "80,2", "80,6"]] },
  who: ["Finans ve planlama birimleri", "Perakende ve imalat işletmeleri"],
  todo: [],
  dates: [["2026-12-28", "Açıklama"]],
  src: [["ANKA, 28.12.2026", "https://ankahaber.net/haber/tuik-ekonomik-guven-endeksi-aralik-ayinda-yuzde-2-6-azalarak-95-9-oldu-78996364"], ["Forbes Türkiye, 28.12.2026", "https://www.forbes.com.tr/ekonomi/ekonomik-guven-endeksi-yili-95-9-ile-dususle-kapatti"]] },

/* ───────── 29 ARALIK ───────── */
{ id: "pet-cips-tarife-kontenjani-teblig-2026-11", d: "2026-12-29", kind: "m", cat: ["gumruk", "distic"], imp: "kolay",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ 2026/11", rg: "33475", yur: "Yayım günü; 13 Aralık 2026'dan geçerli",
  title: "PET cipste korunma önleminden muaf 10.926 tonluk kontenjanın kullanım usulü belli oldu",
  spot: "Ticaret Bakanlığı, PET cips ithalatında korunma önleminden muafiyet sağlayan tarife kontenjanının kullanım kurallarını yayımladı. Kontenjan ilk gelen ilk alır yöntemiyle dağıtılacak; bir ithal lisansıyla en çok 20 ton verilecek.",
  key: { kv: "10.926 ton", ks: "Her uygulama döneminde toplam kontenjan; tek ülkeye en çok 3.642 ton" },
  body: [
    "İthalatta Kota ve Tarife Kontenjanı İdaresine İlişkin Tebliğ (No: 2026/11), 29 Aralık 2026 tarihli ve 33475 sayılı Resmî Gazete'de yayımlandı ve 13 Aralık 2026'dan geçerli olmak üzere yürürlüğe girdi. Tebliğ, GTİP 3907.69.00.00.00 altındaki PET cips için 12117 sayılı Cumhurbaşkanı Kararı ile açılan kontenjanın nasıl kullanılacağını düzenliyor.",
    "Ek mali yükümlülük uygulanan her dönem için kontenjan toplam 10.926 ton; Karar ekindeki listede yer alan tek bir ülke ya da gümrük bölgesi menşeli eşyaya bir dönemde en çok 3.642 ton verilebilecek. Dağıtım ilk gelen ilk alır yöntemiyle yapılacak. Bir ithal lisansında en çok 20 ton yer alacak ve lisans yalnızca bir ülke ya da gümrük bölgesi için düzenlenecek.",
    "Başvurular Bakanlığın İthalat Belge İşlemleri uygulamasından elektronik imzayla, “TPS-0951-İthal Lisansı (Korunma)” belge türü seçilerek yapılacak; elektronik sistemde sorun yaşanırsa fiziksel başvuru da mümkün. Aynı başvuru sahibine yeni lisans verilmesi için son lisansın belge tarihinden en az 30 gün geçmiş ve önceki lisanstaki eşyanın ithalatı tamamlanmış olmalı.",
    "Lisans gümrük beyannamesinin tescilinde aranacak; belge numarası ve tarihi beyannamenin 44 numaralı kutusunda beyan edilecek. Lisans devredilemeyecek ve eşya yalnızca lisansın geçerlilik süresi içinde serbest dolaşıma girebilecek."
  ],
  who: ["PET cips ithalatçıları", "PET cipsi girdi olarak kullanan üreticiler", "Gümrük müşavirleri"],
  todo: ["Kontenjandan yararlanmak için İthalat Belge İşlemleri uygulamasından TPS-0951-İthal Lisansı (Korunma) başvurusu yapın", "Lisansın belge numarasını ve tarihini gümrük beyannamesinin 44 numaralı kutusunda beyan edin"],
  dates: [["2026-12-13", "Geçerlilik başlangıcı"], ["2026-12-29", "Yayım ve yürürlük"]],
  src: [["Hukuki Haber, Tebliğ 2026/11 metni", "https://www.hukukihaber.net/ithalatta-kota-ve-tarife-kontenjani-idaresine-iliskin-teblig-no-202611"], ["Müşavirler Kulübü, tebliğ metni", "https://musavirlerkulubu.com.tr/mevzuat/ithalatta-kota-ve-tarife-kontenjani-idaresine-iliskin-teblig-no-202611-D361g"], ["CNBC-e, 29.12.2026", "https://www.cnbce.com/haberler/pet-cips-ithalatinda-korunma-onlemine-muafiyet-kontenjan-dagitimi-basladi-h45014"], ["Ekonomim, 29.12.2026", "https://www.ekonomim.com/ekonomi/pet-cips-icin-tarife-kontenjani-acildi-haberi-940345"], ["Bloomberg HT, 29.12.2026 Resmî Gazete içindekiler", "https://www.bloomberght.com/resmi-gazete-de-bugun-29122026-3799102"]] },

/* ───────── ARŞİV: 1–10 KASIM VE EKİM ───────── */
{ id: "ncts-ihracat-kapatma", d: "2026-11-10", kind: "m", cat: ["gumruk", "lojistik"], imp: "kolay",
  kurum: "Gümrükler Genel Müdürlüğü", tur: "Yazı 128396161", rg: null, yur: "Yazı tarihi",
  title: "Aynı taşıttaki NCTS beyannamelerine bağlı ihracat beyannameleri birlikte kapanacak",
  spot: "Gümrükler Genel Müdürlüğü, aynı taşıttaki transit beyannamelerinin ihracat beyanlarının kapatılması için ilişkilendirilmesine yönelik yazı yayımladı. Kapanmayan ihracat beyannamesi sorununun azalması bekleniyor.",
  key: { kv: "Tek taşıt", ks: "Birden fazla NCTS beyannamesi birlikte ilişkilendiriliyor" },
  body: [
    "Aynı taşıtta bulunan birden fazla NCTS beyannamesinin MRN bilgileri sistemde ilişkilendirilecek; bunlara bağlı ihracat beyannameleri de otomatik olarak kapatılacak.",
    "NCTS beyannamelerindeki çekici plakası, eşyayı fiilen taşıyan araçla aynı olmalı. Hatalı plakalar araç sahadan çıkmadan düzeltilmeli.",
    "Onaylanmış gönderici tesislerinden yapılan sevkiyatlarda plaka güncellemesine ilişkin teknik çalışma sürüyor."
  ],
  who: ["İhracatçılar", "Gümrük müşavirleri", "Kara yolu taşımacıları"],
  todo: ["Transit beyannamelerindeki çekici plakasını yükleme öncesi kontrol edin", "Kapanmamış ihracat beyannamelerinizi listeleyip yeni uygulamayla eşleştirin"],
  dates: [["2026-11-10", "Yazı"]],
  src: [["LinkedIn, Fırat Yalçın paylaşımı", "https://www.linkedin.com/in/f%C4%B1rat-yal%C3%A7in-b6777b2b0/"], ["OAİB sirkülerleri", "https://oaib.org.tr/duyurular-ve-bilgilendirme"]] },


{ id: "yesil-mutabakat-2026-2030", d: "2026-11-10", kind: "m", cat: ["distic", "gumruk"], imp: "bilgi",
  kurum: "Cumhurbaşkanlığı / Ticaret Bakanlığı", tur: "Genelge 2026/12", rg: "33426", yur: "Yayım günü",
  title: "Yeşil Mutabakat Eylem Planı 2026–2030 yayımlandı",
  spot: "2021'den bu yana uygulanan plan güncellendi. Yeni plan 11 ana başlık, 41 hedef ve 142 eylem içeriyor; yeşil ve dijital dönüşümü birlikte ele alıyor.",
  key: { kv: "142 eylem", ks: "11 ana başlık, 41 hedef" },
  body: [
    "Plan, 2026/12 sayılı Cumhurbaşkanlığı Genelgesi ile 10 Kasım 2026 tarihli ve 33426 sayılı Resmî Gazete'de duyuruldu; Ticaret Bakanlığı koordinasyonunda hazırlandı.",
    "2021/15 sayılı Genelge ile yürürlüğe konan ilk planın yerini alıyor ve ikiz dönüşüm yaklaşımını esas alıyor.",
    "Başlıklar arasında karbon fiyatlandırma politikaları, yeşil ve döngüsel ekonomi, yeşil finansman, temiz ve güvenli enerji arzı ile sürdürülebilir tarım bulunuyor.",
    "Eylemlerin takibini, Ticaret Bakanı veya görevlendireceği bakan yardımcısı başkanlığındaki Yeşil Mutabakat Çalışma Grubu yapacak."
  ],
  who: ["AB'ye ihracat yapan firmalar", "Sanayi işletmeleri", "Gümrük müşavirleri"],
  todo: ["AB'ye ihracat yapıyorsanız planın karbon fiyatlandırma başlığını inceleyin", "Planın tam metnini Ticaret Bakanlığı sitesinden indirin"],
  dates: [["2026-11-10", "Yayım"]],
  src: [["Ticaret Bakanlığı", "https://ticaret.gov.tr/haberler/yesil-mutabakat-eylem-plani-20262030-yayimlandi"], ["Erdem & Erdem", "https://www.erdem-erdem.av.tr/bilgi-bankasi/yesil-mutabakat-eylem-plani-2026-2030-hakkinda-cumhurbaskanligi-genelgesi-yayimlandi"], ["Bengütürk", "https://www.benguturk.com/gundem/turkiyenin-yesil-mutabakat-eylem-plani-ile-41-hedef-icin-yol-haritasi-cizildi-288710h"]] },

{ id: "vuk-597-borclu-listesi", d: "2026-11-10", kind: "m", cat: ["vergi"], imp: "usul",
  kurum: "GİB", tur: "VUK Genel Tebliği 597", rg: "33426", yur: "Yayım günü",
  title: "5 milyon TL üzeri vergi borçluları Aralık'ta açıklanacak",
  spot: "597 Sıra No.lu VUK Genel Tebliği ile her vergi dairesine 5 milyon TL ve üzeri borcu olan mükelleflerin ilanı için takvim belirlendi. Esas tarih 20 Kasım.",
  key: { kv: "5 milyon TL", ks: "Her vergi dairesi için ayrı sınır" },
  body: [
    "Kapsama, her bir vergi dairesine 5 milyon TL ve daha fazla borcu olan ya da bu tutarda kesinleşmiş vergi ve cezası bulunan mükellefler giriyor.",
    "Sınır, Türkiye genelindeki toplam üzerinden değil, her vergi dairesi için ayrı değerlendiriliyor; tam 5 milyon TL de sınırın içinde. Eşik tutarı geçen yıla göre değişmedi.",
    "Listeler 1–15 Aralık'ta vergi dairelerinde, 16–30 Aralık'ta GİB'in internet sitesinde ilan edilecek."
  ],
  tbl: { cap: "Takvim", h: ["Adım", "Tarih"], r: [["Borç durumuna esas tarih", "20 Kasım 2026"], ["Vergi dairelerinde ilan", "1–15 Aralık 2026"], ["GİB internet sitesinde ilan", "16–30 Aralık 2026"]] },
  who: ["Mükellefler", "Mali müşavirler", "Finans birimleri"],
  todo: ["Her vergi dairesindeki borç bakiyenizi ayrı ayrı kontrol edin", "Ödeme, tecil veya yapılandırma işlemlerini 20 Kasım'dan önce tamamlayın"],
  warn: "Listeye esas tarih 20 Kasım. Hazırlığı bu tarihe göre yapın.",
  dates: [["2026-11-20", "Esas tarih"], ["2026-12-01", "Vergi dairelerinde ilan"], ["2026-12-16", "GİB sitesinde ilan"]],
  src: [["Alomaliye, tebliğ metni", "https://www.alomaliye.com/2026/11/10/vergi-usul-kanunu-genel-tebligi-sira-no-597/"], ["Hukukçular Evi", "https://hukukcularevi.com/hukuk-gundemi/vergi-borclulari-listesi-5-milyon-tl-vuk-genel-teblig-597-33426-2026/"], ["NTV", "https://www.ntv.com.tr/ntvpara/galeri-vergi-yuzsuzleri-aciklanacak-iste-tarihler-1750199"]] },

{ id: "bddk-golden-global", d: "2026-11-06", kind: "m", cat: ["finans"], imp: "bilgi",
  kurum: "BDDK", tur: "Kurul Kararı 11593", rg: "33422", yur: "Yayım günü",
  title: "BDDK, Golden Global Yatırım Bankası'nın faaliyet iznini kaldırdı",
  spot: "BDDK'nın 4 Kasım tarihli ve 11593 sayılı kararı 6 Kasım'da Resmî Gazete'de yayımlandı. Karar, yükümlülüklerin vadesinde yerine getirilememesine dayanıyor.",
  key: { kv: "Karar 11593", ks: "Faaliyet izni kaldırıldı" },
  body: [
    "Kurul, 4 Kasım 2026 tarihli toplantısında bankanın faaliyet izninin 5411 sayılı Bankacılık Kanunu'nun 71. maddesi çerçevesinde kaldırılmasına karar verdi. Dayanılan bent, yükümlülüklerin vadesinde yerine getirilememesi hâlini düzenliyor.",
    "Bu kapsamdaki kararlarda Resmî Gazete'deki yayım tarihi tebliğ tarihi sayılıyor; süreler 6 Kasım esas alınarak hesaplanıyor."
  ],
  who: ["Bankayla çalışan kurumsal müşteriler", "Finans birimleri"],
  todo: ["Bu bankada hesap, teminat mektubu veya kredi ilişkiniz varsa durumu yazılı olarak teyit edin"],
  dates: [["2026-11-04", "Kurul kararı"], ["2026-11-06", "Resmî Gazete"]],
  src: [["Hukukçular Evi", "https://hukukcularevi.com/hukuk-gundemi/bddk-golden-global-yatirim-bankasi-faaliyet-izni-kaldirildi-5411-71-1-c-11593-2026/"], ["24 Saat", "https://www.24saatgazetesi.com/bddk-golden-global-yatirim-bankasinin-faaliyet-izni-kaldirdi"], ["BDDK duyurusu", "https://www.bddk.org.tr/Duyuru/Detay/4320"]] },

{ id: "kgk-surdurulebilirlik-tfrs18", d: "2026-11-05", kind: "m", cat: ["denetim", "muhasebe"], imp: "kolay",
  kurum: "KGK", tur: "Kurul kararları", rg: "33421", yur: "Yayım günü",
  title: "KGK: sürdürülebilirlik denetiminde muafiyet uzadı, TFRS 18 tablo örnekleri yayımlandı",
  spot: "KGK'nın 30 Ekim tarihli iki kararı 5 Kasım'da yayımlandı. Biri sürdürülebilirlik denetim ekiplerine tanınan muafiyeti bir yıl uzatıyor, diğeri yeni finansal tablo örneklerini getiriyor.",
  key: { kv: "+1 yıl", ks: "Sürdürülebilirlik denetim ekibi muafiyeti" },
  body: [
    "Sürdürülebilirlik denetim ekiplerine ilişkin muafiyet bir yıl daha uzatıldı. Karar, 1 Ocak 2028'den önce biten hesap dönemlerinin denetimlerini kapsıyor.",
    "Muafiyetle, sorumlu denetçi ile en az bir denetçinin sürdürülebilirlik alanında yetkili olması şartıyla, bu alanda yetkisi olmayan bağımsız denetçiler de ekipte yer alabiliyor.",
    "İkinci kararla Finansal Tablo Örnekleri ve Kullanım Rehberi yayımlandı. TFRS 18 ile kâr veya zarar tablosu esas faaliyet, yatırım ve finansman olmak üzere üç bölüme ayrılıyor."
  ],
  who: ["Bağımsız denetim kuruluşları", "Sürdürülebilirlik raporu hazırlayan şirketler", "Muhasebe birimleri"],
  todo: ["Denetim ekibi planlamanızı uzatılan muafiyete göre gözden geçirin", "Kâr veya zarar tablosu sınıflandırmanızı yeni örneklerle karşılaştırın"],
  dates: [["2026-10-30", "Kurul kararları"], ["2026-11-05", "Resmî Gazete"]],
  src: [["Hukukçular Evi", "https://hukukcularevi.com/hukuk-gundemi/kgk-finansal-tablo-ornekleri-rehberi-tfrs-18-surdurulebilirlik-denetimi-33420-33421-2026/"], ["Bloomberg HT", "https://www.bloomberght.com/surdurulebilirlik-denetiminde-muafiyet-suresi-bir-yil-uzatildi-3793570"], ["KGK duyurusu", "https://www.kgk.gov.tr/Portalv2Uploads/files/Duyurular/v2/Diger/Duyuru%20-%2057_.pdf"]] },

{ id: "kgk-e-sinav", d: "2026-11-04", kind: "m", cat: ["denetim", "muhasebe"], imp: "usul",
  kurum: "KGK", tur: "Duyuru 2026-45", rg: null, yur: "23 Kasım 2026",
  title: "Bağımsız denetçilik sınavları 23 Kasım'dan itibaren elektronik ortamda",
  spot: "KGK, bağımsız denetçilik ve sürdürülebilirlik denetçiliği sınavlarını SPL ile iş birliği içinde e-sınav olarak yapacak.",
  key: { kv: "23 Kasım", ks: "E-sınav dönemi başlıyor" },
  body: [
    "Sınavların operasyonel ve teknik süreçlerini Sermaye Piyasası Lisanslama Sicil ve Eğitim Kuruluşu (SPL) yürütecek. İş birliği, KGK ile SPL arasında imzalanan protokole dayanıyor.",
    "İlk aşamada Türkiye Muhasebe Standartları, Türkiye Denetim Standartları ile Kurumsal Yönetim İlkeleri ve Finansal Yönetim konularında e-sınavlar başlıyor; diğer konular kademeli olarak eklenecek.",
    "Başvuru tarihleri, ücretler ve uygulama esaslarını içeren kılavuz Kasım içinde KGK ve SPL sitelerinde yayımlanacak."
  ],
  who: ["Denetçi adayları", "Bağımsız denetim kuruluşları", "Mali müşavirler"],
  todo: ["Kılavuz yayımlandığında başvuru tarihlerini ve ücretleri kontrol edin"],
  dates: [["2026-11-04", "Duyuru"], ["2026-11-23", "E-sınavlar başlıyor"]],
  src: [["Muhasebetr", "https://www.muhasebetr.com/muhasebeyazilari/guncelmevzuat/mevzuat_oku.php?mevzuat_id=7255"], ["Alomaliye", "https://www.alomaliye.com/2026/11/05/bagimsiz-denetcilik-ve-surdurulebilirlik-denetciliginde-e-sinav-donemi/"]] },

{ id: "tufe-ekim", d: "2026-11-03", kind: "g", cat: ["finans", "muhasebe"], imp: "bilgi",
  kurum: "TÜİK", tur: "Veri bülteni", rg: null, yur: "3 Kasım 2026",
  title: "Ekim'de yıllık enflasyon %29,77 oldu",
  spot: "TÜFE Ekim'de aylık %2,58, yıllık %29,77 arttı. On iki aylık ortalamalara göre artış %31,23.",
  key: { kv: "%29,77", ks: "Yıllık TÜFE, Ekim 2026" },
  body: [
    "Bir önceki yılın Aralık ayına göre artış %27,52 oldu.",
    "Gıda ve alkolsüz içecekler aylık %3,50 arttı. Yıllık enflasyona en büyük katkı gıdadan (6,81 puan), ulaştırmadan (6,10 puan) ve konuttan (4,71 puan) geldi.",
    "Özel kapsamlı TÜFE göstergesi (B) yıllık %28,46, aylık %2,00 arttı."
  ],
  tbl: { h: ["Gösterge", "Ekim 2026"], r: [["Aylık", "%2,58"], ["Yıllık", "%29,77"], ["Aralık ayına göre", "%27,52"], ["12 aylık ortalama", "%31,23"]] },
  who: ["Muhasebe ve bordro", "Kira ve sözleşme yönetimi", "Finans birimleri"],
  todo: ["Endekse bağlı sözleşme güncellemelerinde Ekim verisini kullanın"],
  dates: [["2026-11-03", "Açıklandı"]],
  src: [["Alomaliye, TÜİK bülteni", "https://www.alomaliye.com/2026/11/03/enflasyon-rakamlari-tufe-ekim-2026/"]] },

{ id: "istanbul-kdv-ebeyan", d: "2026-11-01", kind: "m", cat: ["vergi"], imp: "usul",
  kurum: "GİB", tur: "Duyuru", rg: null, yur: "1 Kasım 2026",
  title: "İstanbul'da KDV beyannameleri yeni e-Beyan sisteminde",
  spot: "İstanbul'daki mükellefler için 1 Kasım 2026'dan, Ekim 2026 döneminden itibaren KDV beyannameleri yeni e-Beyan sisteminden alınıyor.",
  key: { kv: "5 tür", ks: "KDV1, KDV2, KDV2B, KDV4, KDV9015" },
  body: [
    "GİB duyurusuna göre KDV1, KDV2, KDV2B, KDV4 ve KDV9015 beyannameleri İstanbul'da da yeni e-Beyan sisteminden alınmaya başlandı.",
    "İlk dönem Ekim 2026 vergilendirme dönemi. Yeni sistemde beyannamelere ilişkin ayrıntılı açıklamaların bulunduğu modüllere erişim sağlanıyor."
  ],
  who: ["İstanbul'daki mükellefler", "Mali müşavirler"],
  todo: ["Ekim dönemi KDV beyannamesini hazırlamadan önce yeni sistemdeki kullanıcı yetkilerini kontrol edin"],
  dates: [["2026-11-01", "Yeni sistem İstanbul'da"]],
  src: [["Alomaliye, GİB duyurusu", "https://www.alomaliye.com/2026/10/14/kdv-beyannamelerine-iliskin-onemli-duyuru-kdv1-kdv2-kdv2b-kdv4-kdv9015/"], ["Alomaliye, 2 Kasım", "https://www.alomaliye.com/2026/11/02/kvd-beyannamelerine-iliskin-onemli-duyuru-kdv1-kdv2-kdv2b-kdv4-kdv9015/"]] },

{ id: "ab-eihracat-urun-kodu", d: "2026-11-01", kind: "m", cat: ["gumruk", "distic", "lojistik"], imp: "yuk",
  kurum: "AB / Ticaret Bakanlığı uyarısı", tur: "Uygulama", rg: null, yur: "1 Kasım 2026",
  title: "AB'ye e-ihracatta ürün kodu beyanı zorunlu hâle geldi",
  spot: "1 Kasım 2026'dan itibaren AB gümrüklerinde satıcı ve üretici ürün kodlarının (M-PID ve NS-PID) beyanı zorunlu. Uygulama Temmuz'dan beri gönüllüydü.",
  key: { kv: "2 kod", ks: "M-PID ve NS-PID beyanı" },
  body: [
    "Batı Akdeniz İhracatçılar Birliği'nin duyurusu ve Ticaret Bakanlığı'nın uyarılarına göre, AB'ye e-ihracat yapan işletmelerin gümrük işlemlerinde iki ürün kodunun beyanı zorunlu oldu.",
    "Amaç, gümrükte ürün bilgilerinin doğrulanması ve sevkiyatların izlenebilirliğinin artırılması.",
    "Ticaret Bakanlığı, e-ihracatçılardan dijital satış ve beyan süreçlerini gözden geçirmelerini, ürün kodlarını doğru ürünlerle eşleştirmelerini istedi."
  ],
  who: ["E-ihracatçılar", "Kargo ve hızlı kargo firmaları", "Pazar yeri satıcıları"],
  todo: ["Ürün kataloğunuzda her ürün için iki kodu tanımlayın", "Satış platformu ile gümrük beyanı arasındaki veri akışını test edin", "Kargo firmanızdan beyan formatı için teyit alın"],
  warn: "Kodların ürünlerle doğru eşleşmemesi, AB gümrüğündeki doğrulamada sorun çıkarabilir.",
  dates: [["2026-11-01", "Zorunlu uygulama başladı"]],
  src: [["YatırımX", "https://www.yatirimx.com.tr/dunya/avrupa-birliginde-gumruk-kurallari-degisiyor-1-kasimda-donem-basliyor/26415"]] },

{ id: "gumruk-ek-tahakkuk", d: "2026-10-30", kind: "g", cat: ["gumruk", "denetim"], imp: "bilgi",
  kurum: "Ticaret Bakanlığı", tur: "Açıklama", rg: null, yur: "30 Ekim 2026",
  title: "Gümrükte 9 ayda 11,7 milyar TL ek tahakkuk ve ceza",
  spot: "Ticaret Bakanlığı, 2026'nın ilk dokuz ayında ikincil kontrol ve sonradan kontrol denetimleri sonucunda 11,7 milyar TL ek tahakkuk ve ceza kararı düzenledi. Tutar geçen yılın aynı dönemine göre %32 arttı.",
  key: { kv: "11,7 milyar TL", ks: "Ocak–Eylül 2026, yıllık %32 artış" },
  body: [
    "804 ikincil kontrol raporu kapsamında 155.270 gümrük beyannamesi yeniden incelendi. 3.947 firmanın tescil ettiği ve usulsüzlük tespit edilen 26.653 beyanname için 9,9 milyar TL ek tahakkuk ve ceza kararı düzenlendi. Yeniden incelenen beyannamelerin yaklaşık %17'sinde usulsüzlük bulundu.",
    "Sonradan kontrol kapsamında 180 firma denetlendi; bu denetimlerde 1,8 milyar TL ek tahakkuk ve ceza kararı düzenlendi.",
    "2025'in tamamında aynı kalemlerin toplamı 13,6 milyar TL olmuştu."
  ],
  tbl: { cap: "Ocak–Eylül 2026", h: ["Kontrol türü", "Tutar", "Yıllık artış"], r: [["İkincil kontrol (beyanname)", "9,9 milyar TL", "%37"], ["Sonradan kontrol (firma)", "1,8 milyar TL", "%11"], ["Toplam", "11,7 milyar TL", "%32"]] },
  who: ["İthalatçı ve ihracatçılar", "Gümrük müşavirleri", "İç denetim birimleri"],
  todo: ["Geçmiş dönem beyannamelerinde kıymet, menşe ve tarife pozisyonu tutarlılığını iç kontrolle tarayın", "Riskli kalemler için düzeltme imkânlarını müşavirinizle değerlendirin"],
  dates: [["2026-10-30", "Açıklama"]],
  src: [["Ticaret Bakanlığı", "https://ticaret.gov.tr/haberler/ticaret-bakanligi-2026-yilinin-ilk-9-ayinda-gerceklestirdigi-ikincil-kontrol-beyanname-incelemeleri-ve-sonradan-kontrol-amacli-firma-denetimleri-sonucunda-gecen-yila-gore-32-artisla-toplam-11-7-milyar-tl-ek-tahakkuk-ve-ceza-karari-duzenledi"], ["Alomaliye", "https://www.alomaliye.com/2026/10/30/gumrukte-11-7-milyar-tl-ek-tahakkuk-ve-ceza/"], ["Politikam", "https://www.politikam.com/ticaret-bakanligi-gumruk-denetimleri-11-7-milyar-tl-ceza-2026"], ["Ekonomist, 2025 verisi", "https://www.ekonomist.com.tr/haberler/bakanlik-acikladi-dis-ticaret-mevzuatina-aykiri-davranan-firmalara-13-6-milyar-lira-ceza-69991"]] },

{ id: "kasim-indirim-reklam-cezasi", d: "2026-10-28", kind: "m", cat: ["denetim"], imp: "yuk",
  kurum: "Ticaret Bakanlığı", tur: "Duyuru", rg: null, yur: "Kasım 2026",
  title: "Kasım indirimlerinde yanıltıcı reklama 39,9 milyon TL'ye kadar ceza",
  spot: "Ticaret Bakanlığı, Kasım kampanyalarını tüm mecralarda izlediğini ve yanıltıcı indirim reklamlarına ihlalin niteliğine göre 39.916.524 TL'ye kadar idari para cezası uygulanabileceğini duyurdu.",
  key: { kv: "39.916.524 TL", ks: "Azami idari para cezası" },
  body: [
    "Bakanlık, Kasım'da yoğunlaşan indirim kampanyalarında tüketicilerin yanıltılmasını önlemek için denetimlerini sürdürüyor.",
    "Reklam Kurulu, 2026'nın ilk dokuz ayında yanıltıcı reklam ve haksız ticari uygulamalara toplam 249 milyon TL idari para cezası uyguladı."
  ],
  who: ["E-ticaret ve perakende", "Pazarlama ekipleri", "Reklam ajansları"],
  todo: ["İndirim oranını hangi fiyata göre hesapladığınızı belgeleyin", "Kampanya görsellerinde süre ve stok koşullarını açıkça yazın"],
  dates: [["2026-10-28", "Duyuru"]],
  src: [["Alomaliye", "https://www.alomaliye.com/2026/10/28/kasim-indirimlerinde-aldatici-reklama-39-9-milyon-tl-ceza/"], ["Evrensel, 9 aylık toplam", "https://www.evrensel.net/haber/6005171/yaniltici-reklamlara-9-ayda-249-milyon-lira-ceza"]] },

{ id: "tio-tehlikeli-madde-cezalari", d: "2026-10-13", kind: "m", cat: ["lojistik"], imp: "yuk",
  kurum: "Ulaştırma ve Altyapı Bakanlığı", tur: "Yönetmelik değişiklikleri", rg: "33399", yur: "Yayım günü",
  title: "Taşıma işleri organizatörlüğü ve tehlikeli madde taşımacılığında cezalar güncellendi",
  spot: "13 Ekim'de yayımlanan değişikliklerle taşıma işleri organizatörlerine 3.187 TL'den 50.000 TL'ye kadar ceza öngörüldü; demiryoluyla tehlikeli madde taşımacılığında cezalar milyon TL düzeyine çıktı.",
  key: { kv: "50.000 TL", ks: "Taşıma işleri organizatörlüğünde en üst ceza" },
  body: [
    "Taşıma İşleri Organizatörlüğü Yönetmeliği'nin 21. maddesi tamamen yenilendi. Operasyonel şeffaflık, yetki ve bildirim kurallarını ihlal eden organizatörlere ihlalin niteliğine göre 3.187 TL ile 50.000 TL arasında ceza uygulanacak.",
    "Tehlikeli Maddelerin Demiryolu ile Taşınması Hakkında Yönetmelik'te belirli ihlallerde gönderene ve taşımacıya 4.263.586 TL ceza öngörüldü. Güvenlik danışmanı istihdam etmeyen veya hizmet almayan işletmelere 170.903 TL, faaliyet belgesi olmadan taşımacılık yapanlara 17.932 TL ceza uygulanacak.",
    "Cezalar her takvim yılı başında yeniden değerleme oranında artırılacak."
  ],
  tbl: { h: ["İhlal", "Ceza"], r: [["Taşıma işleri organizatörlüğü ihlalleri", "3.187 – 50.000 TL"], ["Demiryoluyla tehlikeli madde: belirli ihlaller", "4.263.586 TL"], ["Güvenlik danışmanı bulundurmamak", "170.903 TL"], ["Faaliyet belgesi olmadan taşımacılık", "17.932 TL"]] },
  who: ["Lojistik ve taşıma organizatörleri", "Demiryolu taşımacıları", "Tehlikeli madde gönderenleri"],
  todo: ["Yetki ve bildirim yükümlülüklerinizi yenilenen 21. maddeye göre kontrol edin", "Tehlikeli madde güvenlik danışmanı sözleşmenizin güncel olduğundan emin olun"],
  dates: [["2026-10-13", "Yayım ve yürürlük"]],
  src: [["24 Saat", "https://www.24saatgazetesi.com/tasima-isleri-organizatorlugu-yonetmeligi-degisti-ihlal-edene-50-bin-tl-ceza-kesilecek"], ["Yeni Bakış", "https://www.yenibakishaber.com/resmi-gazetede-yayimlandi-50-bin-tl-ceza-geliyor"], ["Alomaliye, demiryolu cezaları", "https://www.alomaliye.com/2026/10/13/demiryolunda-tehlikeli-madde-tasimaciligi-cezalari-guncellendi/"], ["Uzmanpara", "https://uzmanpara.milliyet.com.tr/uzmanpara/tasimacilikta-idari-para-cezalari-guncellendi-7678379"]] },

{ id: "lisansli-depo-tarife", d: "2026-10-03", kind: "m", cat: ["depolama"], imp: "kolay",
  kurum: "Ticaret Bakanlığı", tur: "Yönetmelik değişikliği", rg: "33389", yur: "Yayım günü",
  title: "Lisanslı depolar ücret tarifelerini yılda iki kez güncelleyebilecek",
  spot: "Tarım Ürünleri Lisanslı Depoculuk Yönetmeliği'nde yapılan değişiklikle bazı lisanslı depo ücret tarifelerinin yılda en fazla iki kez, farklı tarih ve oranlarda güncellenmesinin önü açıldı.",
  key: { kv: "Yılda 2 kez", ks: "Azami tarife güncellemesi" },
  body: [
    "Depo giriş ve çıkış ücretleri ile faaliyet konusu hububat, baklagiller ve yağlı tohumlar dışında olan lisanslı depo işletmelerinin tarifeleri, piyasa koşulları ve yöresel ihtiyaçlara göre yılda iki defadan fazla olmamak üzere güncellenebilecek.",
    "Yönetmeliğin 15. maddesindeki değişiklikle, poliçedeki teminatlara ilişkin sigorta bedellerindeki değişiklikler de düzenleme kapsamına alındı.",
    "Ücret tarifesi Bakanlıkça onaylanıyor ve Türkiye Ticaret Sicili Gazetesi'nde yayımlandığı tarihte yürürlüğe giriyor."
  ],
  who: ["Lisanslı depo işletmeleri", "Tarım ürünü tüccarları", "Ürün senedi yatırımcıları"],
  todo: ["Depolama sözleşmelerinizdeki tarife değişikliği hükümlerini güncelleyin"],
  dates: [["2026-10-03", "Yayım ve yürürlük"]],
  src: [["Foreks", "https://www.foreks.com/haber/detay/6ac0678195016b5817e6487b/PICNEWS/tr/lisansli-depoculukta-ucret-tarifeleri-ve-sigorta-bedellerine-yeni-duzenleme-03-10-26/"], ["Alomaliye, yönetmelik metni", "https://www.alomaliye.com/2026/10/03/tarim-urunleri-lisansli-depoculuk-yonetmeliginde-degisiklik-03-10-2026/"], ["Ekonomi Gazetesi", "https://www.ekonomigazetesi.com/sektor-haberleri/bakanlik-lisansli-depo-isletmelerinin-ucret-tarifelerini-yilda-2-defa-guncelleyebilecek-88930"]] },

/* ───────── 30 ARALIK ───────── */
{ id: "gumruk-musavirligi-asgari-ucret-tarifesi-2027", d: "2026-12-30", kind: "m", cat: ["gumruk", "distic"], imp: "yuk", sonDakika: "00:41",
  kurum: "Ticaret Bakanlığı", tur: "Tebliğ, asgari ücret tarifesi", rg: "33476", yur: "1 Ocak 2027",
  title: "2027 gümrük müşavirliği asgari ücret tarifesi belli oldu: genel artış %30",
  spot: "Yeni tarife 1 Ocak 2027'de başlıyor. Beyanname başına en az ücret, kara ve hava yoluyla kesin ihracatta 2.050 TL'den 2.670 TL'ye, kara yoluyla ithalatta 3.390 TL'den 4.410 TL'ye çıktı.",
  key: { kv: "%30", ks: "Tarifedeki ücretlerin çoğunda 2026'ya göre artış" },
  body: [
    "Ticaret Bakanlığı'nın tebliği 30 Aralık 2026 tarihli ve 33476 sayılı Resmî Gazete'de yayımlandı. Ücretlerin büyük bölümü %30 arttı. Gümrük müşavirliği ücretleri 70 TL ile 20.720 TL, yetkilendirilmiş gümrük müşavirliği (YGM) ücretleri 460 TL ile 432.850 TL arasında değişiyor.",
    "Bazı kalemlerde artış daha yüksek. Dahilde işleme kapsamındaki ihracat, kesin ihracattan ayrılıp kendi satırına alındı: kara ve havada 2.930 TL, denizde 3.820 TL; artış yaklaşık %43. YGM tarifesinde 5.000 m²/m³'e kadar olanların aylık ücreti AN6 tespitinde %50, AN8 tespitinde %66,5 arttı.",
    "TSE, tarım, ekspertiz ve laboratuvar gibi işlemleri toplayan ÖZ-4 satırına sözlü beyan formu, yükümlüden kaynaklanan beyanname düzeltme ve iptali ile üniversite raporu eklendi. Bu ücret aynı beyannamede ilk 10 kalem için tam, 11–100 arası için %50, 101 ve üzeri için %30 oranında uygulanacak. 2026'da 11 ve üzeri işlemin ücreti anlaşmayla belirleniyordu.",
    "Toplam ücret ithalatta (İTH-13) 101.400 TL'yi, antrepoda (ANT-1) 33.800 TL'yi aşarsa aşan kısmı taraflar belirleyecek; bu sınırlar 78.000 TL ve 26.000 TL'ydi. Sektörel dış ticaret şirketleri, dış ticaret sermaye şirketleri ve yetkilendirilmiş yükümlü sertifikası sahiplerinin ihracat işlemlerinde uygulanabilen indirim de %20'den %15'e indi."
  ],
  tbl: { cap: "2026 ve 2027 tarifeleri (TL)", h: ["Kod ve işlem", "2026", "2027", "Artış"], r: [
    ["Gümrük müşavirliği (Ek-1)", "", "", ""],
    ["İHR-1 Kesin ihracat, kara ve hava", "2.050", "2.670", "%30"],
    ["İHR-1 Kesin ihracat, deniz", "2.670", "3.470", "%30"],
    ["İHR-1-a Dahilde işleme kapsamında ihracat, kara ve hava", "2.050", "2.930", "%43"],
    ["İHR-1-a Dahilde işleme kapsamında ihracat, deniz", "2.670", "3.820", "%43"],
    ["İHR-2 Geçici ihracat (hariçte işleme dahil)", "4.100", "5.330", "%30"],
    ["İHR-3 ATA karneli ihracat", "4.100", "5.330", "%30"],
    ["İHR-4 Gayri ticari çıkış (bedelsiz)", "2.740", "3.560", "%30"],
    ["İHR-5 İkinci gümrük yoluyla ihracat (hava yolu hariç)", "5.470", "7.110", "%30"],
    ["İHR-6 İhrakiye ve kumanya, 25 faturaya kadar", "2.740", "3.560", "%30"],
    ["İHR-6 İhrakiye ve kumanya, 25 üzeri her fatura", "66", "90", "%36"],
    ["İHR-7 Dökme eşya ihracatı", "8.260", "10.740", "%30"],
    ["İHR-8 İhracatta ikinci ve sonraki her TIR, konteyner, araç, vagon", "690", "900", "%30"],
    ["İHR-9 İhracatta 11. ve sonraki her kalem", "50", "70", "%40"],
    ["İTH-1 İthalat, kara", "3.390", "4.410", "%30"],
    ["İTH-1 İthalat, hava", "3.320", "4.320", "%30"],
    ["İTH-2 İthalat, deniz yoluyla gelip limanda yapılan", "4.670", "6.070", "%30"],
    ["İTH-3 Tam beyanlı yaygın basitleştirilmiş usul (ayrıca)", "2.160", "2.810", "%30"],
    ["İTH-4 Dökme tarım ürünleri ithalatı", "12.900", "16.770", "%30"],
    ["İTH-5 Diğer dökme eşya ithalatı", "10.140", "13.180", "%30"],
    ["İTH-6 Geçici ithalat beyannamesi", "5.470", "7.110", "%30"],
    ["İTH-7 ATA karneli ithalat", "3.900", "5.070", "%30"],
    ["İTH-8 Dahilde işleme kapsamında ithalat", "4.670", "6.070", "%30"],
    ["İTH-9 Boru hattı ve elektrik telleriyle taşınan eşya", "8.140", "10.580", "%30"],
    ["İTH-10 Kıymetli maden, demir çelik, bakır, alüminyum: CIF 500.000 dolara kadar", "8.140", "10.580", "%30"],
    ["İTH-10 CIF 500.001–1.000.000 dolar", "10.740", "13.960", "%30"],
    ["İTH-10 CIF 1.000.001–1.500.000 dolar", "13.340", "17.340", "%30"],
    ["İTH-10 CIF 1.500.001 dolar ve üzeri", "15.940", "20.720", "%30"],
    ["İTH-11 Taahhütname ile ithalat, taahhütname başına", "2.090", "2.720", "%30"],
    ["İTH-12 Gayri ticari giriş (bedelsiz)", "3.410", "4.430", "%30"],
    ["İTH-14 İthalatta ikinci ve sonraki her TIR, konteyner, araç, vagon", "1.350", "1.760", "%30"],
    ["İTH-15 İthalatta 11. ve sonraki her kalem", "70", "90", "%29"],
    ["TR-1 Transit, serbest dolaşımda olmayan eşya", "3.670", "4.770", "%30"],
    ["TR-2 Transit, serbest dolaşımdaki eşya (ihracat refakat belgesi dahil)", "940", "1.220", "%30"],
    ["ANT-1 Antrepo beyannamesi, CIF 15.000 dolara kadar", "1.350", "1.760", "%30"],
    ["ANT-2 Antrepoda eşya devri", "3.670", "4.770", "%30"],
    ["ANT-3 Antrepoda ikinci ve sonraki her TIR, konteyner, araç, vagon", "1.000", "1.300", "%30"],
    ["SB-1 Serbest bölge işlem formu", "1.350", "1.760", "%30"],
    ["ÖZ-1 Teminat çözümü, geri verme ve kaldırma", "900", "1.170", "%30"],
    ["ÖZ-2 Müfrez işlemler", "2.160", "2.810", "%30"],
    ["ÖZ-3 Geçici ithalat, dahilde ve hariçte işleme, BTB, BMB, nihai kullanım gibi izinler", "1.590", "2.070", "%30"],
    ["ÖZ-4 TSE, tarım, ekspertiz, laboratuvar, TPS başvurusu gibi işlemler", "940", "1.220", "%30"],
    ["ÖZ-5 A.TR, EUR.1, EUR-MED, Form A düzenleme ve tasdik", "350", "460", "%31"],
    ["DAN-1 Büroda sözlü danışma, ilk saat", "2.670", "3.470", "%30"],
    ["DAN-1-1 Büroda danışma, sonraki her saat", "1.350", "1.760", "%30"],
    ["DAN-2 Gidilen yerde danışma, ilk saat", "6.720", "8.740", "%30"],
    ["DAN-2-1 Gidilen yerde danışma, sonraki her saat", "2.670", "3.470", "%30"],
    ["DAN-3 Yazılı görüş", "6.720", "8.740", "%30"],
    ["DAN-4 Sürekli danışma, aylık", "13.330", "17.330", "%30"],
    ["Yetkilendirilmiş gümrük müşavirliği (Ek-2)", "", "", ""],
    ["AN1 Genel antrepo (A, B tipi), rapor başına", "245.960", "319.750", "%30"],
    ["AN1 Özel antrepo (C, D tipi), rapor başına", "173.460", "225.500", "%30"],
    ["AN1 Özel antrepo (E tipi), rapor başına", "332.960", "432.850", "%30"],
    ["AN2, AN3, AN4 Genel antrepo (A, B tipi), rapor başına", "115.470", "150.110", "%30"],
    ["AN2, AN3, AN4 Özel antrepo (C, D tipi), rapor başına", "97.190", "126.350", "%30"],
    ["AN2, AN3, AN4 Özel antrepo (E tipi), rapor başına", "173.460", "225.500", "%30"],
    ["AN5 Genel antrepo (A, B tipi), rapor başına", "115.470", "150.110", "%30"],
    ["AN5 Özel antrepo (C, D tipi), rapor başına", "97.190", "126.350", "%30"],
    ["AN6 5.000 m²/m³ ve altı, aylık", "137.220", "205.990", "%50"],
    ["AN6 5.001–10.000 m²/m³, aylık", "176.060", "228.880", "%30"],
    ["AN6 10.001 m²/m³ ve üstü, aylık", "245.960", "319.750", "%30"],
    ["AN7 Genel antrepo, yıllık", "245.960", "319.750", "%30"],
    ["AN7 Özel antrepo, yıllık", "122.990", "159.890", "%30"],
    ["AN8 5.000 m²/m³ ve altı, aylık", "143.720", "239.290", "%66,5"],
    ["AN8 5.001–10.000 m²/m³, aylık", "204.520", "265.880", "%30"],
    ["AN8 10.001 m²/m³ ve üstü, aylık", "258.870", "336.530", "%30"],
    ["AN9 Tespit sözleşmesi başına", "12.300", "15.990", "%30"],
    ["AN9 Antrepo içinde elleçleme, rapor başına", "1.160", "1.510", "%30"],
    ["AN9 Antrepo dışında elleçleme, rapor başına", "2.520", "3.280", "%30"],
    ["AN9 Tamamlanmayan elleçlemede aylık tutanak", "1.000", "1.300", "%30"],
    ["GC1 En az tutar, rapor başına", "11.580", "15.050", "%30"],
    ["GC2 En az tutar, rapor başına", "58.010", "75.410", "%30"],
    ["NK1 Ayın ilk raporu", "33.680", "43.780", "%30"],
    ["NK1 Aynı ayda sonraki her rapor", "11.670", "15.170", "%30"],
    ["DR1, DR2 En az tutar, rapor başına", "24.620", "32.010", "%30"],
    ["GK1, GK2 En az tutar, rapor başına", "24.620", "32.010", "%30"],
    ["AT1 Belge başına", "24.620", "32.010", "%30"],
    ["EU2 Rapor başına", "50.540", "65.700", "%30"],
    ["OK1 Onaylanmış kişi başvurusu ön incelemesi", "19.440", "25.270", "%30"],
    ["SK1 Tespit sözleşmesi başına", "10.890", "14.160", "%30"],
    ["SK1 İlave her belge", "1.000", "1.300", "%30"],
    ["INF4 Kısa dönem tedarikçi beyanı, belge başına", "24.620", "32.010", "%30"],
    ["INF4 Uzun dönem tedarikçi beyanı, belge başına", "122.990", "159.890", "%30"],
    ["ZD1 Rapor başına", "12.950", "16.840", "%30"],
    ["BD1 Tespit sözleşmesi başına", "10.890", "14.160", "%30"],
    ["BD1 İlave her beyanname, 30 adede kadar", "2.210", "2.870", "%30"],
    ["TK1 En az tutar, sözleşme başına", "10.140", "13.180", "%30"],
    ["MH1 En az tutar, rapor başına", "24.620", "32.010", "%30"],
    ["TP1 Ayın ilk raporu", "24.620", "32.010", "%30"],
    ["TP1 Aynı ayda sonraki her rapor", "8.550", "11.120", "%30"],
    ["DK1 Aylık rapor", "17.550", "22.820", "%30"],
    ["DK1 Aynı raporda her bir beyanname", "350", "460", "%31"],
    ["Bu tutarların üstü tarafların anlaşmasına bağlı", "", "", ""],
    ["İTH-13 ithalatta toplam ücret", "78.000", "101.400", "%30"],
    ["ANT-1 antrepoda toplam ücret", "26.000", "33.800", "%30"],
    ["AN9 aylık toplam", "76.800", "99.840", "%30"],
    ["GC1 toplam", "122.990", "159.890", "%30"],
    ["GC2 toplam", "127.820", "166.170", "%30"],
    ["DR1, DR2, GK1, GK2, MH1 toplam", "94.510", "122.860", "%30"],
    ["TK1 toplam", "91.860", "119.420", "%30"],
    ["DK1 aylık toplam", "35.100", "45.630", "%30"]
  ] },
  who: ["Gümrük müşavirleri", "Yetkilendirilmiş gümrük müşavirleri", "İthalatçı ve ihracatçılar", "Antrepo işleticileri"],
  todo: ["1 Ocak'tan sonraki işler için teklif ve sözleşmelerinizi yeni tutarlarla güncelleyin", "Dahilde işleme kapsamındaki ihracatı ayrı satırdan (İHR-1-a) fiyatlandırın", "Tebliğdeki ihracat indirimini uyguladığınız müşterilerde oranı en çok %15 alın"],
  warn: "Tutarlar alt sınırdır ve KDV hariçtir. Tarifenin altında iş kabul edilemez; yalnızca tebliğde sayılan indirimler uygulanabilir.",
  dates: [["2026-12-30", "Resmî Gazete'de yayım"], ["2027-01-01", "Yeni tarifenin yürürlüğü"]],
  src: [["Resmî Gazete, 30.12.2026, sayı 33476", "https://www.resmigazete.gov.tr/eskiler/2026/12/20261230-10.htm"], ["Resmî Gazete, 2027 tarifesi (Ek-1 ve Ek-2)", "https://www.resmigazete.gov.tr/eskiler/2026/12/20261230-10-1.pdf"], ["İGMD, 2026 tarifesi, 30.12.2025, sayı 33123", "https://files.igmd.org.tr/doc/30122025-115638_2026-yili-asgari-ucretpdf.pdf"], ["Lexpera, ana tebliğin güncel metni", "https://www.lexpera.com.tr/mevzuat/tebligler/gumruk-musavirligi-ve-yetkilendirilmis-gumruk-musavirligi-asgari-ucret-tarifesine-iliskin-teblig"]] },

{ id: "smmm-ymm-asgari-ucret-tarifesi-2027", d: "2026-12-30", kind: "m", cat: ["muhasebe"], imp: "yuk",
  kurum: "Gelir İdaresi Başkanlığı", tur: "Asgari ücret tarifesi", rg: "33476", yur: "1 Ocak 2027",
  title: "Mali müşavirlerin 2027 asgari ücret tarifesi yayımlandı: tutarlar %27,83 arttı",
  spot: "Serbest muhasebeci mali müşavir ve yeminli mali müşavirlerin 2027'de uygulayacağı asgari ücretler 1 Ocak'ta yürürlüğe giriyor. Birinci grup illerde KDV ve muhtasar beyannamesi ücreti 2.604 TL'den 3.329 TL'ye çıktı.",
  key: { kv: "%27,83", ks: "2026 tarifesine göre artış; 2026 yeniden değerleme oranıyla aynı" },
  body: [
    "2027 Yılı Serbest Muhasebecilik, Serbest Muhasebeci Mali Müşavirlik ve Yeminli Mali Müşavirlik Asgari Ücret Tarifesi, 30 Aralık 2026 tarihli ve 33476 sayılı Resmî Gazete'de yayımlandı. Tarife 3568 sayılı Kanun ve meslek ücretlerinin esaslarına ilişkin yönetmeliğe dayanıyor; tutarlar asgari sınırdır, taraflar daha yüksek ücrette anlaşabilir.",
    "Birinci grup illerde işçi çalıştırmayan mükellefler için aylık defter tutma ücreti işletme defterinde 1.463 TL, hizmet işi yapan bilanço esaslı limited şirkette 4.610 TL, anonim şirkette 6.549 TL oldu. Ücretler il grubuna, işçi sayısına ve işin türüne göre değişiyor; aylık defter tutma ücretleri KDV dahil.",
    "Yıllık gelir ve kurumlar vergisi beyannamesi ücreti 4.939 TL, anonim şirket kuruluşu 8.232 TL. Yeminli mali müşavirlerin tam tasdik ücreti en az kurumlar vergisi mükelleflerinde 237.810 TL, gelir vergisi mükelleflerinde 215.877 TL.",
    "Dış ticaret işlemi olan işletmelerde tarifedeki ücrete %10 eklenecek. Nüfusu 50 binin altındaki ilçelerde maktu ücretlerde %25 indirim uygulanabilecek."
  ],
  tbl: { cap: "Seçilmiş kalemler, birinci grup iller (TL)", h: ["Hizmet", "2026", "2027"], r: [
    ["İşletme defteri, işçi çalıştırmayan, aylık", "1.145", "1.463"],
    ["Serbest meslek kazanç defteri, işçi çalıştırmayan, aylık", "1.773", "2.267"],
    ["Bilanço esaslı limited şirket (hizmet), işçi çalıştırmayan, aylık", "3.606", "4.610"],
    ["Bilanço esaslı anonim şirket (hizmet), işçi çalıştırmayan, aylık", "5.123", "6.549"],
    ["KDV, ÖTV ve muhtasar beyannamesi", "2.604", "3.329"],
    ["Yıllık gelir ve kurumlar vergisi beyannamesi", "3.864", "4.939"],
    ["Şahıs işletmesi kuruluşu, işçi çalıştırmayan", "1.288", "1.646"],
    ["Anonim şirket kuruluşu", "6.440", "8.232"],
    ["YMM tam tasdik, kurumlar vergisi mükellefi (en az)", "186.036", "237.810"],
    ["YMM tam tasdik, gelir vergisi mükellefi (en az)", "168.878", "215.877"]
  ] },
  who: ["Serbest muhasebeci mali müşavirler ve yeminli mali müşavirler", "Defter tutturan işletmeler ve şirketler", "Dış ticaret yapan firmalar"],
  todo: ["1 Ocak 2027'den sonraki hizmetler için muhasebe sözleşmelerinizi ve ücret tekliflerinizi yeni tarifeye göre güncelleyin", "Dış ticaret işlemi olan müşterilerde tarifedeki %10 ilaveyi hesaba katın"],
  dates: [["2026-12-30", "Resmî Gazete'de yayım"], ["2027-01-01", "Yürürlük"]],
  src: [["Resmî Gazete, 30.12.2026, sayı 33476", "https://www.resmigazete.gov.tr/eskiler/2026/12/20261230-9.htm"], ["Memurlar.net, 30.12.2026", "https://www.memurlar.net/haber/1188849/2027-mali-musavirlik-asgari-ucret-tarifesi-yuzde-27-83-artti.html"], ["Foreks, 30.12.2026", "https://www.foreks.com/haber/detay/6b34573d40c5af52fdc48cea/PICNEWS/tr/muhasebeci-ve-mali-musavirlerin-2027-yili-asgari-ucret-tarifesi-belli-oldu-30-12-26/"], ["Eğitim Sistem, 30.12.2026", "https://www.egitimsistem.com/2027-mali-musavir-ucretleri-smmm-ymm-asgari-ucret-tarifesi-116629h.htm"], ["Müşavirler Kulübü, tarife metni", "https://musavirlerkulubu.com.tr/mevzuat/2027-yili-serbest-muhasebecilik-serbest-muhasebeci-mali-musavirlik-ve-yeminli-mali-musavirlik-asgari-ucret-tarifesi-qjCrw"]] },

{ id: "iklim-kanunu-idari-para-cezalari-2027", d: "2026-12-30", kind: "m", cat: ["denetim"], imp: "yuk",
  kurum: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", tur: "Tebliğ 2027/1", rg: "33476", yur: "1 Ocak 2027",
  title: "İklim Kanunu cezaları 2027'de %27,83 artıyor; bir fiil için üst sınır 80,2 milyon TL",
  spot: "İklim Kanunu ve Türkiye Emisyon Ticaret Sistemi Yönetmeliği'ndeki idari para cezalarının 2027 tutarları yayımlandı. Doğrulanmış emisyon raporunu süresinde sunmamanın cezası 802.069 TL ile 8.020.693 TL arasında olacak.",
  key: { old: "62.745.000 TL", neu: "80.206.933 TL", ks: "Bir fiil için uygulanabilecek en yüksek ceza" },
  body: [
    "7552 sayılı İklim Kanunu uyarınca uygulanacak idari para cezalarına ilişkin 2027/1 sayılı Tebliğ, 30 Aralık 2026 tarihli ve 33476 sayılı Resmî Gazete'de yayımlandı. Cezalar, Vergi Usul Kanunu Genel Tebliği (Sıra No: 599) ile 2026 için belirlenen %27,83'lük yeniden değerleme oranıyla artırıldı ve 1 Ocak 2027'den itibaren uygulanacak.",
    "Doğrulanmış sera gazı emisyon raporunu süresinde sunmayanlara 802.069 TL ile 8.020.693 TL arasında ceza verilecek; 2026'da bu aralık 627.450 TL ile 6.274.500 TL idi. Bilgi ve belge verme yükümlülüğüne aykırılık ya da yanıltıcı beyanda ceza 213.333 TL'den 272.703 TL'ye çıktı.",
    "Emisyon izni olmadan faaliyet gösteren işletmelere, doğrulanmış emisyon raporu varsa ton karbondioksit eşdeğeri başına 8,02 TL, yoksa 1.604.138 TL ile 16.041.386 TL arasında ceza uygulanacak. Hidroflorokarbonların kotasız ya da kota aşılarak ithalinde ceza 1.604.138 TL.",
    "Ozon tabakasını incelten maddeler ile florlu sera gazlarının mevzuata aykırı kullanımı ve piyasaya arzında ceza 4.010.346 TL. Bir fiil için uygulanabilecek üst sınır 62.745.000 TL'den 80.206.933 TL'ye çıktı."
  ],
  tbl: { cap: "Seçilmiş 2027 cezaları (TL)", h: ["İhlal", "Ceza"], r: [
    ["Bilgi ve belge vermemek ya da yanıltıcı beyanda bulunmak", "272.703"],
    ["Doğrulanmış emisyon raporunu süresinde sunmamak", "802.069 – 8.020.693"],
    ["Emisyon izni olmadan faaliyet, doğrulanmış raporu olan işletme (ton CO2 eşdeğeri başına)", "8,02"],
    ["Emisyon izni olmadan faaliyet, doğrulanmış raporu olmayan işletme", "1.604.138 – 16.041.386"],
    ["Hidroflorokarbonların kotasız ya da kota aşılarak ithali", "1.604.138"],
    ["Ozon tabakasını incelten maddelerin mevzuata aykırı kullanımı, ithalatı ya da piyasaya arzı", "4.010.346"],
    ["Florlu sera gazlarının mevzuata aykırı kullanımı ya da piyasaya arzı", "4.010.346"],
    ["Bir fiil için üst sınır", "80.206.933"]
  ] },
  who: ["Emisyon ticaret sistemi kapsamındaki tesisler", "Sera gazı emisyonu raporlayan sanayi işletmeleri", "Soğutucu gaz ve hidroflorokarbon ithalatçıları"],
  todo: ["Emisyon izni, izleme ve raporlama yükümlülüklerinizi gözden geçirin; 1 Ocak 2027'den sonraki ihlallerde yeni tutarlar uygulanacak"],
  dates: [["2026-12-30", "Yayım"], ["2027-01-01", "Yeni tutarların uygulanması"]],
  src: [["Hukuki Haber, Tebliğ 2027/1 metni", "https://www.hukukihaber.net/7552-sayili-iklim-kanunu-uyarinca-uygulanacak-idari-para-cezalarina-iliskin-teblig-20271"], ["Eğitim Sistem, 30.12.2026", "https://www.egitimsistem.com/2027-iklim-kanunu-cezalari-emisyon-raporu-karbon-ceza-tutarlari-116633h.htm"], ["Ekotürk, 30.12.2026", "https://www.ekoturk.com/gundem/resmi-gazetede-bugun-2027-yili-ucret-tarifeleri-idari-para-cezalari-ve-yeni-duzenlemeler"]] },

{ id: "kgk-ucretleri-2027", d: "2026-12-30", kind: "m", cat: ["denetim"], imp: "yuk",
  kurum: "Kamu Gözetimi Kurumu", tur: "Kurul kararı, 28.12.2026", rg: "33476", yur: "1 Ocak 2027",
  title: "KGK'nın 2027 ücretleri belli oldu: denetçi belgesi 2.410 TL, kuruluş belgesi 24.096 TL",
  spot: "Kamu Gözetimi Kurumu, bağımsız denetçi ve sürdürülebilirlik denetçisi belgeleri, mühür, yetkilendirme ve sınavlar için 2027'de alınacak ücretleri belirledi. Ücretler 1 Ocak 2027'den itibaren uygulanacak.",
  key: { kv: "2.410 TL", ks: "Bağımsız denetçi ve sürdürülebilirlik denetçisi belgesi, ilk veriliş" },
  body: [
    "Kurulun 28 Aralık 2026 tarihli kararı 30 Aralık 2026 tarihli ve 33476 sayılı Resmî Gazete'de yayımlandı. Karar 660 sayılı Kanun Hükmünde Kararname, Bağımsız Denetim Yönetmeliği ve Sürdürülebilirlik Denetimi Yönetmeliği'ne dayanıyor; ücretler 1 Ocak 2027'den yeni bir karar alınıncaya kadar uygulanacak.",
    "Bağımsız denetçi belgesi ile sürdürülebilirlik denetçisi belgesinin ilk verilişi 2.410 TL. Mücbir sebeple yenilemede ya da eski belge iade edildiğinde 1.208 TL, belge zayi olup eskisi iade edilmediğinde 3.611 TL alınacak. Bağımsız denetçi kimliği 722 TL, mührü 2.812 TL; öteki belgelerde de yenileme ücreti eski belgenin iade edilip edilmemesine göre değişiyor.",
    "Kamu yararını ilgilendiren kuruluşları (KAYİK) da denetleyecek bağımsız denetim kuruluşlarının belgesi 24.096 TL, diğerlerininki 12.048 TL. Sürdürülebilirlik alanında yetkili bağımsız denetim kuruluşu belgesi 80.213 TL; denetimi üstlenen bağımsız denetçinin yetkilendirme ücreti 24.096 TL. KSRU lisanslama sınavı 1.534 TL, bu sınavın sorularına ve sonuçlarına itiraz 250 TL."
  ],
  tbl: { cap: "2027 ücretleri (TL); iadeli yenileme mücbir sebep hâlini de kapsar", h: ["Belge", "İlk veriliş", "Yenileme (iadeli)", "Yenileme (zayi, iadesiz)"], r: [
    ["Bağımsız denetçi kimliği", "722", "364", "1.208"],
    ["Bağımsız denetçi belgesi", "2.410", "1.208", "3.611"],
    ["Sürdürülebilirlik denetçisi belgesi", "2.410", "1.208", "3.611"],
    ["Bağımsız denetçi mührü", "2.812", "1.604", "4.014"],
    ["Bağımsız denetim kuruluşu belgesi (KAYİK dahil)", "24.096", "12.048", "36.112"],
    ["Bağımsız denetim kuruluşu belgesi (KAYİK hariç)", "12.048", "6.014", "18.050"],
    ["Sürdürülebilirlik alanında yetkili bağımsız denetim kuruluşu belgesi", "80.213", "40.107", "120.320"],
    ["KSRU lisans belgesi", "6.392", "3.196", "9.587"]
  ] },
  who: ["Bağımsız denetçiler", "Bağımsız denetim kuruluşları", "Sürdürülebilirlik denetçileri ve yetkili kuruluşlar"],
  todo: ["2027'de belge, mühür, yetkilendirme ve sınav başvurularında yeni ücretleri esas alın"],
  dates: [["2026-12-28", "Kurul kararı"], ["2026-12-30", "Yayım"], ["2027-01-01", "Yeni ücretlerin uygulanması"]],
  src: [["Alomaliye, karar metni, 30.12.2026", "https://www.alomaliye.com/2026/12/30/kgknin-28-12-2026-tarihli-ve-75935942-050-01-04-01-48700-sayili-karari/"], ["Son Mühür, 30.12.2026", "https://www.sonmuhur.com/kgk-2027-yili-ucret-tarifesi-aciklandi-yeni-bedeller-belli-oldu"], ["Ekotürk, 30.12.2026", "https://www.ekoturk.com/gundem/resmi-gazetede-bugun-2027-yili-ucret-tarifeleri-idari-para-cezalari-ve-yeni-duzenlemeler"]] },

{ id: "e-arsiv-basit-usul-isletme-esasi-2027", d: "2026-12-30", kind: "d", cat: ["vergi", "muhasebe"], imp: "yuk",
  kurum: "GİB", tur: "VUK Genel Tebliği 509 ve 589", rg: null, yur: "1 Ocak 2027",
  title: "Basit usul ve işletme esasında 3.000 TL'lik kâğıt fatura dönemi 31 Aralık'ta bitiyor",
  spot: "Basit usulde vergilendirilen esnaf ile işletme hesabı esasına göre defter tutanlar, 1 Ocak 2027'den itibaren faturalarını tutarına bakılmaksızın e-Arşiv fatura olarak düzenleyecek. Bu mükellefler 2026'da vergiler dahil 3.000 TL'yi aşmayan faturaları kâğıt olarak kesebiliyordu.",
  key: { kv: "1 Ocak 2027", ks: "Basit usul ve işletme esasında bütün faturalar e-Arşiv" },
  body: [
    "Vergi Usul Kanunu Genel Tebliği (Sıra No: 509)'daki e-Arşiv fatura takvimi, 31 Aralık 2025 tarihli Resmî Gazete'de yayımlanan 589 sıra no.lu Tebliğ ile basit usulde ticari kazancı tespit edilen mükellefler ve işletme hesabı esasına göre defter tutanlar için bir yıl ertelenmişti. Bu mükellefler için geçiş 1 Ocak 2027'de tamamlanıyor.",
    "2026 boyunca bu mükellefler vergiler dahil 3.000 TL'yi aşmayan faturaları kâğıt olarak düzenleyebiliyordu. 1 Ocak 2027'den itibaren fatura tutarına bakılmaksızın e-Arşiv fatura olarak düzenlenecek. Diğer mükelleflerde kâğıt fatura dönemi 1 Ocak 2026'da sona ermişti.",
    "Fatura düzenlenmesi gerekmeyen satışlarda yazar kasa fişi geçerliliğini koruyor."
  ],
  who: ["Basit usulde vergilendirilen esnaf", "İşletme hesabı esasına göre defter tutanlar", "Mali müşavirler"],
  todo: ["1 Ocak 2027'den itibaren faturaları tutarına bakmadan e-Arşiv fatura olarak düzenleyin"],
  dates: [["2025-12-31", "589 sıra no.lu Tebliğin yayımı"], ["2026-12-31", "Kâğıt fatura döneminin son günü"], ["2027-01-01", "Bütün faturaların e-Arşiv düzenlenmesi"]],
  src: [["Alomaliye, VUK Genel Tebliği 589 metni", "https://www.alomaliye.com/2025/12/31/vergi-usul-kanunu-genel-tebligi-sira-no-589/"], ["Endeks24, 27.12.2026", "https://www.endeks24.com/esnafin-faturasinda-3-000-liralik-e-arsiv-siniri-1-ocak-ta-kalkiyor"]] }
];

const LEAD = "imalat-sgk-prim-indirimi-2027-uzatma";
const TOP = ["gumruk-musavirligi-asgari-ucret-tarifesi-2027", "gecici-vergi-e-beyan-zorunlu-2027", "birlesik-krallik-skdm-1-ocak-2027-basliyor", "ikinci-el-arac-4-ay-km-sarti-kaldirildi"];
const GUMRUK_LEAD = "gumruk-musavirligi-asgari-ucret-tarifesi-2027";
const ARCHIVE_PICKS = ["asgari-ucret-2027-36521", "birlesik-krallik-sta-elektrikli-arac-mense", "rusya-gecis-belgeleri-2027-dagitim", "gumruk-laboratuvari-tahlil-ucretleri-2027"];

const TILES = [
  { id: "imalat-sgk-prim-indirimi-2027-uzatma", c: "muhasebe", v: "5 puan", l: "İmalatta SGK prim indirimi; 2027 sonuna kadar uzatıldı" },
  { id: "taksi-kdv-hasilat-esasli-yuzde-1-5", c: "vergi", v: "%1,5", l: "Taksi hasılatına KDV'de hasılat esaslı oran; 2027'den itibaren" },
  { id: "gumruk-musavirligi-asgari-ucret-tarifesi-2027", c: "gumruk", v: "%30", l: "Gümrük müşavirliği asgari ücretlerinde genel artış, 2027" },
  { id: "ikinci-el-arac-4-ay-km-sarti-kaldirildi", c: "denetim", v: "4 ay", old: "6 ay", l: "İkinci el araçta satış için bekleme; 6 bin km şartı kalktı" }
];

const DATES = [
  { d: "2026-12-01", t: "Trafik sigortasında Aralık tavanları", s: "Genel %1, taksi, minibüs ve otobüste %3", c: "lojistik", id: "trafik-sigortasi-aralik" },
  { d: "2026-12-01", t: "Borçlu listeleri vergi dairelerinde", s: "1–15 Aralık; GİB sitesinde 16–30 Aralık", c: "vergi", id: "vuk-597-borclu-listesi" },
  { d: "2026-12-07", t: "Birleşik Krallık SKDM bilgilendirme toplantıları", s: "Ankara 7 Aralık, İstanbul 8 Aralık", c: "distic", id: "uk-skdm-seminer" },
  { d: "2026-12-09", t: "Asgari Ücret Tespit Komisyonu ilk toplantısı", s: "Çalışma ve Sosyal Güvenlik Bakanlığı duyurusu; asgari ücretin 31 Aralık'a kadar belirlenmesi gerekiyor", c: "muhasebe", u: "https://www.ekonomigazetesi.com/ekonomi/asgari-ucret-tespit-komisyonu-9-aralikta-toplanacak-93582" },
  { d: "2026-12-10", t: "TCMB faiz kararı", s: "Politika faizi %36'da sabit tutuldu; gecelik borç verme faizi %39", c: "finans", id: "tcmb-aralik-2026-faiz-sabit" },
  { d: "2026-12-13", t: "PET cips ithalatında korunma önlemi uygulanmaya başlıyor", s: "İlk dönem kilogram başına 0,048 dolar; önlem 3 yıl", c: "distic", id: "pet-cips-korunma-onlemi-uzatma" },
  { d: "2026-12-15", t: "Asgari Ücret Tespit Komisyonu ikinci toplantısı", s: "Çalışma ve Sosyal Güvenlik Bakanlığı'nda; ilk toplantı 9 Aralık'ta yapıldı", c: "muhasebe", u: "https://www.ekonomigazetesi.com/ekonomi/asgari-ucret-tespit-komisyonunun-2-toplantisi-15-aralikta-94134" },
  { d: "2026-12-17", t: "Birleşik Krallık kaplamalı çelik soruşturmasına kayıt son günü", s: "TRA anti-damping soruşturması; Türkiye, Hindistan, Tayvan ve Vietnam", c: "distic", id: "uk-kaplamali-celik-damping" },
  { d: "2026-12-17", t: "AB SKDM beyan taslağına görüş bildirme son günü", s: "Avrupa Komisyonu taslak uygulama tüzüğü", c: "distic", id: "ab-skdm-beyan-taslak-istisare" },
  { d: "2026-12-17", t: "ParamPOS üye iş yerlerine %8 ödeme", s: "TMSF duyurusu; doğmuş hak edişler için beşinci ödeme", c: "finans", id: "parampos-yuzde-8-odeme" },
  { d: "2026-12-21", t: "Bağımsız denetçilik e-sınavında yeni konular başlıyor", s: "Sermaye piyasası mevzuatı ve sürdürülebilirlik; başvuru SPL üzerinden", c: "denetim", id: "kgk-e-sinav-yeni-konular" },
  { d: "2026-12-22", t: "İhracat süreçleri ve devlet destekleri eğitimi", s: "Ticaret Bakanlığı, 22–24 Aralık, çevrimiçi ve ücretsiz", c: "distic", u: "https://ticaret.gov.tr/duyurular/ticaret-bakanligi-ihracat-surecleri-ve-devlet-destekleri-egitim-programi-22-23-24-aralik-2026" },
  { d: "2026-12-28", t: "Yazar kasa muafiyeti ve entegrasyon taslağına görüş bildirme son günü", s: "GİB tebliğ taslağı; mesai bitimine kadar 65.sube@gelirler.gov.tr", c: "vergi", id: "yn-okc-muafiyet-entegrasyon-taslagi" },
  { d: "2026-12-29", t: "AB ve Litvanya ile ticarette yaşanan sorunlar için görüş bildirme son günü", s: "DAİB duyurusu; görüşler TİM'e, Ticaret Bakanı'nın Ocak'taki Litvanya ziyareti öncesi", c: "distic", id: "ab-litvanya-ticari-sorunlar-gorus-29-aralik" },
  { d: "2026-12-30", t: "Vergi borçluları listesinin ilanında son gün", s: "GİB internet sitesinde 16–30 Aralık; 79.211 mükellef", c: "vergi", id: "vergi-borclulari-listesi-2026" },
  { d: "2026-12-31", t: "Taksi mali cihazını kullanmaya başlama son günü", s: "GİB süreyi 25 Aralık'tan uzattı; 591 Sıra No.lu VUK Genel Tebliği", c: "vergi", id: "taksi-mali-cihaz-31-aralik" },
  { d: "2026-12-31", t: "Döviz dönüşüm desteğinde 100 milyon TL üst sınırlı son çeyrek sona eriyor", s: "Satış limitine 0,25 katsayısı bu döneme kadar uygulanıyor", c: "finans", id: "doviz-donusum-destegi-100-milyon" },
  { d: "2026-12-31", t: "2027 kanuni faizine esas reeskont oranının belirleneceği gün", s: "Oran değişmezse kanuni faiz %29,4, ticari temerrüt faizi %37,75", c: "finans", id: "reeskont-avans-faizi-aralik-2026" },
  { d: "2026-12-31", t: "Irak'ta yumurta, tavuk, canlı hayvan ve ilaçta %0 oranı sona eriyor", s: "Genel oran 1 Aralık'tan beri %5", c: "distic", id: "irak-tek-oranli-gumruk-tarifesi" },
  { d: "2026-12-31", t: "Taksicilerde hasılat esaslı kazanç için başvuru son günü", s: "2027'den itibaren yararlanmak için; GVK Genel Tebliği 336", c: "vergi", id: "taksi-hasilat-esasli-kazanc" },
  { d: "2026-12-31", t: "Kâğıt envanter defterine dönüşte açılış tasdiki için önerilen son gün", s: "İSMMMO bilgilendirmesi; elektronik envanter 2027'de de isteğe bağlı", c: "muhasebe", id: "envanter-defteri-2027-kagida-donus-tasdik" },
  { d: "2026-12-31", t: "Basit usul ve işletme esasında 3.000 TL'ye kadar kâğıt fatura döneminin son günü", s: "1 Ocak 2027'den itibaren bütün faturalar e-Arşiv; VUK Genel Tebliği 589", c: "vergi", id: "e-arsiv-basit-usul-isletme-esasi-2027" },
  { d: "2026-12-31", t: "Gümrük idareleri yıl sonu ihracat işlemleri için açık tutuluyor", s: "GGM yazısı; ihracat beyannamelerinin kapatma işlemleri geciktirilmeyecek", c: "gumruk", id: "ihracat-beyannameleri-yil-sonu-gumruk-acik-2026" },
  { d: "2027-01-01", t: "Gümrük Koçu 2027 çalışmaları başlıyor; kayıtlar sürüyor", s: "Gümrük Koçu - Ufuk Çetintaş ve Can'lı 7/24 Eğitim Merkezi: haftalık program takibi, görsel ders notları, mevzuat takibi, deneme ve performans analizi; iOS ve Android uygulaması. Bilgi ve kayıt: Can Yılmaz, 0538 456 45 35", c: "gumruk", u: "https://www.canliegitimmerkezi.com" },
  { d: "2027-01-01", t: "Gümrük müşavirliğinde 2027 asgari ücret tarifesi başlıyor", s: "Genel artış %30; kesin ihracatta kara ve hava yolu 2.670 TL", c: "gumruk", id: "gumruk-musavirligi-asgari-ucret-tarifesi-2027" },
  { d: "2027-01-01", t: "Mali müşavirlikte 2027 asgari ücret tarifesi başlıyor", s: "Tutarlar %27,83 arttı; KDV ve muhtasar beyannamesi 3.329 TL", c: "muhasebe", id: "smmm-ymm-asgari-ucret-tarifesi-2027" },
  { d: "2027-01-01", t: "2027 asgari ücreti uygulanmaya başlıyor", s: "Net 36.521,10 TL, brüt 42.966 TL; işverene aylık destek 2.270 TL", c: "muhasebe", id: "asgari-ucret-2027-36521" },
  { d: "2027-01-01", t: "Çevre Kanunu idari para cezaları %27,83 artıyor", s: "Tebliğ 2027/1; tehlikeli atıkta 89.401.676 TL'ye kadar", c: "denetim", id: "cevre-kanunu-idari-para-cezalari-2027" },
  { d: "2027-01-01", t: "İklim Kanunu idari para cezaları %27,83 artıyor", s: "Tebliğ 2027/1; bir fiil için üst sınır 80.206.933 TL", c: "denetim", id: "iklim-kanunu-idari-para-cezalari-2027" },
  { d: "2027-01-01", t: "A.TR ve menşe ispat belgelerinde yeni bedeller uygulanıyor", s: "Genelge 2026/14; satış ve onay bedelleri 30 TL'den 40 TL'ye çıkıyor", c: "gumruk", id: "atr-mense-ispat-belgeleri-bedelleri-2027" },
  { d: "2027-01-01", t: "Gümrük laboratuvarlarında 2027 tahlil ücretleri uygulanıyor", s: "Genelge 2026/13; ikinci tahlilde numune başına 2.970 TL", c: "gumruk", id: "gumruk-laboratuvari-tahlil-ucretleri-2027" },
  { d: "2027-01-01", t: "Gümrükte 2027 usulsüzlük cezası ve fazla çalışma ücretleri", s: "Usulsüzlük cezası 1.909 TL; ihracatta saat başına fazla çalışma 176 TL", c: "gumruk", id: "gumruk-2027-usulsuzluk-fazla-calisma" },
  { d: "2027-01-01", t: "Trafik sigortasında yeni teminatlar ve elektrikli araç indirimi", s: "Kişi başına 5 milyon TL, araç başına maddi 550 bin TL", c: "finans", id: "trafik-sigortasi-2027-teminatlari" },
  { d: "2027-01-01", t: "Yazar kasadan ödenen e-Belgede kâğıt çıktı zorunluluğu başlıyor", s: "VUK Genel Tebliği 600; ödeme türüne bakılmaksızın", c: "vergi", id: "yazar-kasa-e-belge-kagit-cikti" },
  { d: "2027-01-01", t: "Perakende ticaret cezaları %27,83 artıyor", s: "Fahiş fiyatta 2.308.836 TL'ye, stokçulukta 27.706.040 TL'ye kadar", c: "denetim", id: "perakende-ticaret-cezalari-2027" },
  { d: "2027-01-01", t: "E-ticaret cezaları %27,83 artıyor", s: "6563 sayılı Kanun; 31 Aralık 2027'ye kadar geçerli", c: "denetim", id: "e-ticaret-cezalari-2027" },
  { d: "2027-01-01", t: "Gaziantep'ten hayvansal ürün ihracatında HBS'ye geçiş", s: "İşlemler Hayvan Bilgi Sistemi üzerinden çevrim içi yapılacak", c: "distic", id: "hayvansal-urun-ihracat-hbs" },
  { d: "2027-01-01", t: "Motorlu bisikletlerde trafik sigortası zorunluluğu başlıyor", s: "Azami prim motosiklet grubunun %40 altında", c: "lojistik", id: "motorlu-bisiklet-trafik-sigortasi-2027" },
  { d: "2027-01-01", t: "Sigorta şirketlerinde fon ve sermaye yeterliliği sınırları", s: "Teknik karşılıklarda fon türüne göre %2 ile %40 arası tavan", c: "finans", id: "sigorta-sirketleri-yatirim-sinirlari" },
  { d: "2027-01-01", t: "Hal hakem heyetine zorunlu başvuru sınırı 1.422.886,56 TL", s: "5957 sayılı Kanun; %27,83 artış", c: "denetim", id: "hal-hakem-heyeti-siniri-2027" },
  { d: "2027-01-01", t: "Türk Ticaret Kanunu idari para cezaları %27,83 artıyor", s: "28.370 TL ile 222.169 TL arası", c: "muhasebe", id: "ttk-idari-para-cezalari-2027" },
  { d: "2027-01-01", t: "Lisanslı depoculuk cezaları %27,83 artıyor", s: "113.764 TL ile 2.308.836 TL arası", c: "depolama", id: "lisansli-depoculuk-cezalari-2027" },
  { d: "2027-01-01", t: "Rekabet Kanunu'nda idari para cezası alt sınırı 386.666,40 TL", s: "Tebliğ 2027/1; 31 Aralık 2027'ye kadar geçerli", c: "denetim", id: "rekabet-ceza-alt-siniri-2027" },
  { d: "2027-01-01", t: "Taksi işletmelerinde KDV'de hasılat esaslı usul başlıyor", s: "12144 sayılı Karar; taşıma hasılatına %1,5", c: "vergi", id: "taksi-kdv-hasilat-esasli-yuzde-1-5" },
  { d: "2027-01-01", t: "Bahamalar ve Curaçao'ya ödemelerde %30 vergi kesintisi başlıyor", s: "12107 sayılı Cumhurbaşkanı Kararı", c: "vergi", id: "bahamalar-curacao-vergi-kesintisi" },
  { d: "2027-01-01", t: "Üretim kazancında %12,5 oran; rafineriler, tütün ve alkollü içki kapsam dışı", s: "7599 sayılı Kanun; 2027 kazançlarına uygulanacak", c: "vergi", id: "uretim-kurumlar-vergisi-indirimi-kapsam" },
  { d: "2027-01-01", t: "Araç kiralama yönetmeliği yürürlüğe giriyor", s: "Depozito, iptal ve hasar kuralları; Kiralama Bilgi Sistemi devreye giriyor", c: "lojistik", id: "arac-kiralama-yonetmeligi-yururluk" },
  { d: "2027-01-01", t: "E-ihracat desteklerinde yıllık toplam sınır", s: "Destek toplamı e-ihracat değerinin yarısını geçemeyecek", c: "distic", id: "e-ihracat-genelge-guncelleme" },
  { d: "2027-01-01", t: "Ukrayna STA'da gümrük vergisi indirimleri başlıyor", s: "Ürün listelerindeki indirimler", c: "gumruk", id: "ukrayna-sta-yururluk" },
  { d: "2027-01-01", t: "Gürbulak'ta ön beyansız araç sahaya alınmayacak", s: "NCTS'de LRN, TIR'da TIRCUS veya TIR-EPD verisi şart", c: "gumruk", id: "gurbulak-tir-on-beyan" },
  { d: "2027-01-01", t: "2027 Rusya geçiş belgeleri sınırda kullanılabilir", s: "Dağıtım 21 Aralık'ta başladı; daha önce kullanımda Rus makamları ceza uygulayabilir", c: "lojistik", id: "rusya-gecis-belgeleri-2027-dagitim" },
  { d: "2027-01-01", t: "Kapıköy ve Esendere'de ön beyansız araç sahaya alınmayacak", s: "NCTS'de LRN, TIR'da TIRCUS veya TIR-EPD verisi şart", c: "gumruk", id: "kapikoy-esendere-on-beyan" },
  { d: "2027-01-01", t: "Mersin Limanı'nda 2027 tarifesi yürürlüğe giriyor", s: "İthal konteyner ardiyesinde artış %84'e varıyor", c: "lojistik", id: "mersin-limani-2027-tarife" },
  { d: "2027-01-01", t: "Doğal çiçek soğanlarında 2027 ihracat kotaları başlıyor", s: "Tebliğ 2026/32; altı tür kotaya bağlı", c: "distic", id: "dogal-cicek-soganlari-2027-ihracat" },
  { d: "2027-01-01", t: "Kredi kartında yeni faiz eşikleri: 40 bin ve 200 bin TL", s: "TCMB Tebliği 2026/14; oranlar her ay ayrıca ilan ediliyor", c: "finans", id: "kredi-karti-faiz-esikleri-2027" },
  { d: "2027-01-01", t: "EFT, FAST ve havalede 2027 azami ücretleri uygulanıyor", s: "Parasal sınırlar ve ücretler %21 arttı", c: "finans", id: "eft-havale-ucretleri-2027" },
  { d: "2027-01-01", t: "Mevduat sigorta limiti 1,6 milyon TL'ye çıkıyor", s: "TMSF Fon Kurulu Kararı 2026/880", c: "finans", id: "mevduat-sigorta-limiti-2027" },
  { d: "2027-01-01", t: "Geri kazanım katılım payları %27,83 artıyor", s: "Plastik poşette 1,30 TL; Tebliğ 2027/1", c: "vergi", id: "gekap-2027-tutarlari" },
  { d: "2027-01-01", t: "Plastik poşetin satış bedeli 1,30 TL oluyor", s: "Vergiler dahil, boyut ve içeriğe bakılmaksızın; zincir mağazalarda alternatif taşıma ekipmanı şartı", c: "denetim", id: "plastik-poset-satis-bedeli-2027" },
  { d: "2027-01-01", t: "AB'de gıdalarda MOAH sınırları uygulanmaya başlıyor", s: "Tüzük (AB) 2026/2695; sert kabuklu meyvede 2 mg/kg", c: "distic", id: "ab-moah-azami-seviyeleri-2027" },
  { d: "2027-01-01", t: "Tüketici hakem heyeti sınırı 237 bin TL oluyor", s: "Tüketici cezaları %27,83 artıyor; kapıdan satışta sınır 400 TL", c: "denetim", id: "tuketici-hakem-heyeti-siniri-2027" },
  { d: "2027-01-01", t: "Tehlikeli madde ve tüp gaz zorunlu sigortasında yeni teminatlar", s: "SEDDK; tüp gazda kaza başına bedeni teminat 11.375.000 TL", c: "depolama", id: "tehlikeli-madde-tup-gaz-sigorta-teminatlari-2027" },
  { d: "2027-01-01", t: "Geçici vergi beyannameleri yalnızca e-Beyan'dan alınıyor", s: "GİB duyurusu; 2026 Ekim-Aralık dönemi beyannamesinden başlayarak", c: "vergi", id: "gecici-vergi-e-beyan-zorunlu-2027" },
  { d: "2027-01-01", t: "Birleşik Krallık sınırda karbon düzenlemesi başlıyor", s: "Demir-çelik, alüminyum, çimento, gübre ve hidrojen; geçiş dönemi yok", c: "distic", id: "birlesik-krallik-skdm-1-ocak-2027-basliyor" },
  { d: "2027-01-01", t: "YMM karşıt inceleme tutanaklarında elektronik gönderim zorunlu oluyor", s: "Dijital Vergi Dairesi üzerinden; Sıra No: 2 tebliğle 1 Temmuz 2026'dan ertelenmişti", c: "vergi", id: "ymm-karsit-inceleme-tutanagi-elektronik-zorunlu-2027" },
  { d: "2027-01-04", t: "AB döşek soruşturmasında kapsam notlarına görüş bildirme son günü", s: "Ayrı satılan yay üniteleri ve tanıma uyan yatak pedleri kapsam dışı sayıldı", c: "distic", id: "ab-dosek-damping-sorusturmasi" },
  { d: "2027-01-04", t: "Avrupa Ürün Yasası taslağına görüş bildirme son günü", s: "GAİB üyeleri için; görüşler TİM'e iletilecek", c: "distic", id: "ab-urun-yasasi-taslagi" },
  { d: "2027-01-11", t: "2026 yeşil pasaport başvurularının bölge müdürlüğüne iletilmesi için son gün", s: "GAİB duyurusu; 1 Ocak–15 Şubat arasında yeni başvuru alınmıyor", c: "distic", id: "yesil-pasaport-basvuru-arasi-2027" },
  { d: "2027-01-11", t: "Endonezya halı korunma önlemi soruşturmasında yazılı görüş son günü", s: "Dinleme toplantısına katılmak isteyenler için; KPPI ikinci uzatmayı inceliyor", c: "distic", id: "endonezya-hali-korunma-onlemi-ikinci-uzatma-sorusturmasi" },
  { d: "2027-01-13", t: "AB ülkeleri Made in EU görüşmelerine yeniden başlıyor", s: "COREPER I; dönem başkanlığı 1 Ocak'tan itibaren Litvanya'da", c: "distic", id: "made-in-eu-13-ocak-ertelendi" },
  { d: "2027-01-18", t: "Altınsoy: gümrük müşavirleri için Mersin'de yüz yüze eğitim başlıyor", s: "18 Ocak Pazartesi, eğitmen Harun Altınsoy; kaçırılan derslerin tekrar videosu ücretsiz. Bilgi: 0543 386 58 73", c: "gumruk", u: "https://altinsoygumruk.com" },
  { d: "2027-01-19", t: "Altınsoy gümrük müşavir yardımcılığı kursu Mersin'de başlıyor", s: "19 Ocak Salı, yüz yüze, eğitmen Harun Altınsoy; kaçırılan derslerin tekrar videosu ücretsiz. Bilgi: 0543 386 58 73", c: "gumruk", u: "https://altinsoygumruk.com" },
  { d: "2027-01-21", t: "Merkez Bankası 2027'nin ilk faiz kararını açıklıyor", s: "Para Politikası Kurulu toplantısı; karar saat 14.00'te", c: "finans", id: "tcmb-2027-para-politikasi-metni" },
  { d: "2027-01-25", t: "Gümrüksüz satış mağazalarında elektronik sevk bildirimi başlıyor", s: "Depo ile mağaza ve mağazalar arası sevklerde; gün içi sevklere takip eden iş günü sonuna kadar onay", c: "gumruk", id: "gumruksuz-satis-magazasi-sevk-elektronik-bildirim" },
  { d: "2027-02-01", t: "SGK borçlarında %18 faizli tecil için başvuru ve ilk taksit son günü", s: "SGK Genelgesi 2026/24, 72 aya kadar taksit", c: "muhasebe", id: "sgk-tecil-72-ay-genelge" },
  { d: "2027-02-05", t: "72 aya kadar taksit için başvuru son günü", s: "Tahsilat Genel Tebliği B-21, yıllık %18 tecil faizi", c: "vergi", id: "tahsilat-b21-72-taksit" },
  { d: "2027-02-15", t: "2027 yeşil pasaport kontenjanlarının belirlenmesi için son gün", s: "Ticaret Bakanlığı; yeni başvurular kontenjanlar tanımlandıktan sonra alınacak", c: "distic", id: "yesil-pasaport-basvuru-arasi-2027" },
  { d: "2027-02-28", t: "AB hibrit kotasında ilk dönem sona eriyor", s: "Türkiye menşeli hibritlere 56.844 araç", c: "distic", id: "ab-hibrit-otomobil-kotasi" },
  { d: "2027-03-01", t: "AB'de zeytinyağında MOAH sınırı 4 mg/kg", s: "1 Ocak 2028'den itibaren 2 mg/kg; Tüzük (AB) 2026/2695", c: "distic", id: "ab-moah-azami-seviyeleri-2027" },
  { d: "2027-03-17", t: "Kredi kartı ve ihtiyaç kredisi yapılandırmasında başvuru son günü", s: "BDDK Kararı 11619; 48 aya kadar vade", c: "finans", id: "bddk-kredi-yapilandirma-48-ay" },
  { d: "2027-03-31", ay: true, t: "Can'lı 7/24 fiziki gümrük müşavirliği (GM) kursu başlıyor", s: "Tek dönem, Baset Temiz liderliğinde; başlangıç Mart 2027, kesin gün duyurulacak. Erken kayıt: Can Yılmaz, 0538 456 45 35", c: "gumruk", u: "https://www.canliegitimmerkezi.com" },
  { d: "2027-03-31", ay: true, t: "Can'lı 7/24 gümrük müşavir yardımcılığı fiziki kursu başlıyor", s: "1. dönem, Ramazan Bayramı sonrası; Gayrettepe, Altınbaş Üniversitesi, 09.00–14.00; eğitmen Erkan Yavuz; ders kitabı, soru bankası ve genel kültür videoları dahil. Bilgi: Can Yılmaz, 0538 456 45 35", c: "gumruk", u: "https://www.canliegitimmerkezi.com" },
  { d: "2027-03-31", ay: true, t: "Can'lı 7/24 gümrük müşavirliği online eğitimi başlıyor", s: "Ramazan Bayramı sonrası; Zoom üzerinden canlı dersler, eğitmen Harun Altınsoy; 2027'de yalnızca bir kez düzenlenecek. Ön kayıt: Can Yılmaz, 0538 456 45 35", c: "gumruk", u: "https://www.canliegitimmerkezi.com" },
  { d: "2027-04-01", t: "Kurumlar vergisi beyannamesi e-Beyan sisteminde açılıyor", s: "GİB'in planladığı tarih; 2026 vergilendirme dönemi", c: "vergi", id: "e-beyan-kurumlar-vergisi-test" },
  { d: "2027-04-30", ay: true, t: "Can'lı 7/24 gümrük müşavir yardımcılığı online eğitimi başlıyor", s: "Nisan 2027, bayram sonrası; Zoom üzerinden canlı dersler, eğitmen Harun Altınsoy; 2027'de yalnızca bir kez düzenlenecek. Ön kayıt: Can Yılmaz, 0538 456 45 35", c: "gumruk", u: "https://www.canliegitimmerkezi.com" },
  { d: "2027-06-11", t: "Araç sigortalarında çağrı merkezi ve kayıt sistemi hükümleri yürürlüğe giriyor", s: "SEDDK hasar ve tazminat yönetmeliği; yayımdan 6 ay sonra", c: "finans", id: "motorlu-arac-sigortasi-hasar-tazminat" },
  { d: "2027-06-30", t: "Ukrayna plakalı kişisel taşıtlara tanınan sürenin sonu", s: "GGM 24 Aralık 2026 tarihli yazısıyla uzatıldı; başvuru en yakın gümrük idaresine", c: "gumruk", id: "ukrayna-plakali-tasit-sure-uzatimi-haziran-2027" },
  { d: "2027-07-01", t: "Araç kiralama işletmeleri için yetki belgesi son günü", s: "Platform sözleşmelerinin uyumu da aynı tarihe kadar", c: "lojistik", id: "arac-kiralama-yonetmeligi-yururluk" },
  { d: "2027-07-01", t: "İkinci el araçta 4 ay kuralı ve ilan fiyatı sınırı sona eriyor", s: "Motorlu Kara Taşıtlarının Ticareti Hakkında Yönetmelik; km şartı kaldırıldı", c: "denetim", id: "ikinci-el-arac-4-ay-km-sarti-kaldirildi" },
  { d: "2027-07-01", t: "Bankalara kart limitlerinde gelir teyidi altyapısı için tanınan süre doluyor", s: "BDDK Kararı 11628; kullanılmayan limitlerin azaltılması kaldırıldı", c: "finans", id: "bddk-kredi-karti-limit-azaltimi-kaldirildi" },
  { d: "2027-12-31", t: "İmalatta 5 puanlık SGK prim indiriminin son günü", s: "12145 sayılı Karar; diğer sektörlerde indirim 2 puan", c: "muhasebe", id: "imalat-sgk-prim-indirimi-2027-uzatma" },
  { d: "2027-12-31", t: "Prim borcu olan Bağ-Kur'lulara devlet hastanelerinde sağlık hizmetinin son günü", s: "12142 sayılı Karar; özel ve vakıf hastaneleri kapsam dışında", c: "muhasebe", id: "bagkur-gss-prim-borcu-saglik-2027" },
  { d: "2027-12-31", t: "Konaklama vergisinde %1 oranının son günü", s: "12059 sayılı Kararla 2027 sonuna uzatıldı", c: "vergi", id: "konaklama-vergisi-2027" },
  { d: "2028-01-01", t: "Taksi, dolmuş ve otobüslerde kamera şartı yeni tescillerde başlıyor", s: "2025–2027 modellerde bu tarihten sonraki ilk muayenede aranacak", c: "lojistik", id: "ticari-yolcu-araci-kamera-takvimi-2028" },
  { d: "2028-01-01", t: "Bina Yangın Yönetmeliği yürürlüğe giriyor", s: "Depolama tesisleri ve otoparklarda yeni kurallar", c: "depolama", id: "bina-yangin-yonetmeligi" },
  { d: "2028-01-01", t: "Hafif çelik binalara ilişkin yönetmelik yürürlüğe giriyor", s: "1 Ocak 2027'den bir yıl ertelendi", c: "depolama", id: "hafif-celik-binalar-yururluk-2028" },
  { d: "2028-01-01", t: "Araç kiralamada yaş, kilometre ve filo şartlarına uyum süresi doluyor", s: "Faaliyetteki işletmeler için geçiş süresinin sonu", c: "lojistik", id: "arac-kiralama-yonetmeligi-yururluk" },
  { d: "2028-01-01", t: "Sigorta şirketlerinde yeni finansal tablo ve hesap planı başlıyor", s: "SEDDK bir yıl erteledi", c: "muhasebe", id: "sigorta-finansal-raporlama-2028" },
  { d: "2028-01-28", t: "Kredi büyümesine bağlı zorunlu karşılık uygulamasının son tarihi", s: "TCMB Tebliği 2026/13", c: "finans", id: "zorunlu-karsilik-kredi-buyumesi-2028" },
  { d: "2028-05-31", t: "Birleşik Krallık SKDM'de 2027 ithalatı için raporlama son günü", s: "Yükümlülüğü doğan ithalatçılar; ilk yıl yıllık raporlama", c: "distic", id: "birlesik-krallik-skdm-1-ocak-2027-basliyor" },
  { d: "2028-07-01", t: "İlk tek kullanımlık plastik yasakları ve takılı kapak şartı", s: "Okso-bozunur plastik, karıştırıcı, pamuklu çubuk, yemek ve balon çubuğu", c: "denetim", id: "tek-kullanimlik-plastik-yasagi" },
  { d: "2028-12-31", t: "Kadın, genç ve mesleki belgeli işsiz istihdamı teşvikinin kanuni süresi doluyor", s: "7599 sayılı Kanun; Cumhurbaşkanı 2029 sonuna kadar uzatabilir", c: "muhasebe", id: "kanun-7599-gss-istihdam-tesviki" },
  { d: "2028-12-31", t: "Hayvan nakil araçlarında ertelenen GPS ve uzun yolculuk hükümleri", s: "Tarım ve Orman Bakanlığı yönetmeliğiyle 2026 sonundan ertelendi", c: "lojistik", id: "hayvan-nakli-gps-2028" },
  { d: "2029-07-01", t: "Plastik çatal-bıçak-kaşık, pipet, tabak ve EPS kap yasağı", s: "Tek Kullanımlık Plastiklere İlişkin Yönetmelik", c: "denetim", id: "tek-kullanimlik-plastik-yasagi" },
  { d: "2029-12-31", t: "Birleşik Krallık STA'da elektrikli araç ve pilde esnek menşe uygulaması sona eriyor", s: "Ortak Komite Kararı 1/2026; muhasebesel ayrım yöntemi dahil", c: "distic", id: "birlesik-krallik-sta-elektrikli-arac-mense" }
];

const MARKET = {
  asof: "29 Aralık kapanışı, kaynak Bloomberg HT",
  items: [["USD/TRY", "51,68"], ["EUR/TRY", "55,21"], ["Gram altın", "5.941 TL"], ["BIST 100", "11.475,92", "29 Aralık kapanışı, %3,92 yükseliş"]]
};

const SOURCES = [
  { g: "Resmî kaynaklar", items: [
    ["RG", "Resmî Gazete", "resmigazete.gov.tr", "https://www.resmigazete.gov.tr", ["gumruk", "vergi", "finans", "muhasebe", "distic", "lojistik", "depolama", "denetim"]],
    ["GİB", "Gelir İdaresi Başkanlığı", "gib.gov.tr", "https://www.gib.gov.tr", ["vergi"]],
    ["TB", "Ticaret Bakanlığı", "ticaret.gov.tr", "https://ticaret.gov.tr", ["gumruk", "distic", "depolama"]],
    ["MB", "Merkez Bankası", "tcmb.gov.tr", "https://www.tcmb.gov.tr", ["finans", "distic"]],
    ["BD", "BDDK", "bddk.org.tr", "https://www.bddk.org.tr", ["finans"]],
    ["SPK", "Sermaye Piyasası Kurulu", "spk.gov.tr", "https://spk.gov.tr", ["finans", "denetim"]],
    ["SE", "SEDDK", "seddk.gov.tr", "https://www.seddk.gov.tr", ["finans"]],
    ["KGK", "Kamu Gözetimi Kurumu", "kgk.gov.tr", "https://www.kgk.gov.tr", ["denetim", "muhasebe"]],
    ["SGK", "Sosyal Güvenlik Kurumu", "sgk.gov.tr", "https://www.sgk.gov.tr", ["muhasebe"]],
    ["UAB", "Ulaştırma ve Altyapı Bakanlığı", "uab.gov.tr", "https://www.uab.gov.tr", ["lojistik"]],
    ["KİK", "Kamu İhale Kurumu", "kik.gov.tr", "https://www.kik.gov.tr", ["muhasebe", "vergi"]]
  ]},
  { g: "Meslek ve sektör kaynakları", items: [
    ["TM", "TÜRMOB", "turmob.org.tr", "https://www.turmob.org.tr", ["muhasebe", "vergi"]],
    ["UT", "UTİKAD", "utikad.org.tr", "https://www.utikad.org.tr", ["lojistik", "depolama"]],
    ["UND", "Uluslararası Nakliyeciler Derneği", "und.org.tr", "https://www.und.org.tr", ["lojistik"]],
    ["AM", "Alomaliye", "alomaliye.com", "https://www.alomaliye.com", ["vergi", "muhasebe", "finans"]],
    ["LX", "Lexpera Resmî Gazete", "lexpera.com.tr", "https://www.lexpera.com.tr", ["gumruk", "vergi", "finans"]],
    ["OR", "ORGTR", "orgtr.org", "https://orgtr.org", ["gumruk", "distic"]]
  ]},
  { g: "Gümrük ve dış ticaret kaynakları", items: [
    ["OAİB", "Orta Anadolu İhracatçı Birlikleri", "oaib.org.tr", "https://oaib.org.tr/duyurular-ve-bilgilendirme", ["distic", "gumruk"]],
    ["İMMİB", "İstanbul Maden ve Metal İhracatçı Birlikleri", "immib.org.tr", "https://immib.org.tr", ["distic", "gumruk"]],
    ["GGM", "Gümrükler Genel Müdürlüğü (LinkedIn)", "linkedin.com", "https://www.linkedin.com/in/ticaret-bakanl%C4%B1%C4%9F%C4%B1-g%C3%BCmr%C3%BCkler-genel-m%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC-92a976270/", ["gumruk"]],
    ["EH", "Evrim Haber", "evrimhaber.com", "https://www.evrimhaber.com", ["gumruk", "lojistik"]]
  ]}
];

return { WEEK, CATS, IMP, DAYS, ITEMS, LEAD, TOP, GUMRUK_LEAD, ARCHIVE_PICKS, TILES, DATES, MARKET, SOURCES };
})();
