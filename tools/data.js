// Single source of truth for the entire website
// Edit this file and re-run `node tools/generate.js` to rebuild all pages.

const SITE = {
  name: "Ergenler İnşaat",
  legalName: "Ergenler İnşaat",
  tagline: "Anahtar Teslim İnşaat ve Müteahhitlik Hizmetleri",
  url: "https://www.ergenlerinsaatyapi.com",
  description:
    "Ergenler İnşaat; konut, villa, otel, plaza, üretim tesisi ve endüstriyel yapı projelerinde anahtar teslim müteahhitlik hizmeti sunan, deneyimli ve güvenilir bir inşaat firmasıdır.",
  phone: "+90 532 608 34 36",
  phoneRaw: "+905326083436",
  whatsapp: "+90 532 608 34 36",
  whatsappRaw: "+905326083436",
  whatsappMessage: "Merhaba",
  email: "info@ergenlerinsaatyapi.com",
  address: "Şerifali Mah. Kıble Sk. No: 32/2 Ümraniye / İstanbul",
  workingHours: "Pazartesi – Cumartesi: 09:00 – 18:00",
  social: {
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    youtube: "https://www.youtube.com/"
  },
  founded: "1998",
  // Brand
  primaryColor: "#0F1B2D",
  accentColor: "#C8A45C"
};

// ---------- SERVICES ----------
const SERVICES = [
  {
    slug: "muteahhitlik-hizmetleri",
    title: "Müteahhitlik Hizmetleri",
    shortTitle: "Müteahhitlik",
    intro:
      "Projenin başlangıcından teslim anına kadar tüm süreçleri tek elden, sözleşmeli ve şeffaf bir biçimde yürüten kurumsal müteahhitlik hizmetleri.",
    metaTitle: "Müteahhitlik Hizmetleri | Profesyonel Müteahhit Firma",
    metaDescription:
      "Ergenler İnşaat; konut, ticari ve endüstriyel yapılarda anahtar teslim müteahhitlik hizmetleri sunar. Şeffaf sözleşme, zamanında teslim, kaliteli işçilik.",
    cover: "Bof plaza Ataşehir/1.jpeg",
    gallery: [
      "Bof plaza Ataşehir/1.jpeg",
      "Quattro Istanbul Şerifali projesi/1.jpeg"
    ],
    scope: [
      "Fizibilite, ön proje ve maliyet analizi",
      "Sözleşmeli ana yüklenicilik (general contracting)",
      "Saha organizasyonu, ekip ve ekipman yönetimi",
      "Tedarikçi koordinasyonu ve malzeme tedariği",
      "İş güvenliği, kalite kontrol ve denetim",
      "Geçici ve kesin kabul süreçlerinin yürütülmesi"
    ],
    why:
      "Her ölçekteki projede tek bir muhatap üzerinden bütünleşik bir yapım hizmeti sunarız. Bu yaklaşım; öngörülebilir bütçe, ölçülebilir takvim ve tek noktadan kalite sorumluluğu anlamına gelir.",
    related: ["anahtar-teslim-insaat", "kat-karsiligi-insaat", "santiye-yonetimi"]
  },
  {
    slug: "konut-projeleri",
    title: "Konut Projeleri",
    shortTitle: "Konut",
    intro:
      "Aileler için yaşanabilir, dayanıklı ve değerini koruyan konut projeleri; mimari kaliteyi mühendislik disipliniyle birleştirir.",
    metaTitle: "Konut Projeleri | Apartman ve Site Müteahhitlik Hizmetleri",
    metaDescription:
      "Apartman, site ve rezidans projelerinde anahtar teslim konut inşaatı. Modern mimari, deprem yönetmeliğine uygun mühendislik ve kaliteli işçilik.",
    cover: "Bof şehr-i zade konutları Ümraniye/1.jpeg",
    gallery: [
      "Bof şehr-i zade konutları Ümraniye/1.jpeg",
      "Quattro Istanbul Şerifali projesi/1.jpeg",
      "İstanbul Sancaktepe ATAK APT 1 projesi/1.jpeg"
    ],
    scope: [
      "Tek bina, blok ve site ölçeğinde konut yapımı",
      "Yatay ve dikey mimari konsept uygulamaları",
      "Otopark, peyzaj ve sosyal alan koordinasyonu",
      "Akıllı bina ve enerji verimli sistem entegrasyonu",
      "Daire teslim öncesi ince işçilik kontrolleri"
    ],
    why:
      "Konut, içinde yaşanacak bir alandır; bu yüzden konfor, güvenlik ve değer korumayı aynı anda gözeten bir mühendislik anlayışıyla çalışırız.",
    related: ["villa-insaati", "anahtar-teslim-insaat", "kat-karsiligi-insaat"]
  },
  {
    slug: "villa-insaati",
    title: "Villa İnşaatı",
    shortTitle: "Villa",
    intro:
      "Tatil bölgelerinden butik yerleşkelere kadar her ölçekte özgün mimariye sahip villaları, kişiye özel detaylarla hayata geçiriyoruz.",
    metaTitle: "Villa İnşaatı | Özel Tasarım Villa Yapımı",
    metaDescription:
      "Bodrum, İstanbul ve diğer lokasyonlarda kişiye özel villa inşaatı hizmetleri. Mimari tasarımdan anahtar teslime kadar tek bir profesyonel ekiple.",
    cover: "Bodrum gümüşlük vernus villaları/1.jpeg",
    gallery: [
      "Bodrum gümüşlük vernus villaları/1.jpeg",
      "Bodrum gümüşlük vernus villaları/2.jpeg",
      "Bodrum gümüşlük vernus villaları/3.jpeg"
    ],
    scope: [
      "Kişiye özel mimari ve iç mekan tasarımı",
      "Doğal taş, ahşap ve yüksek standartlı kaplamalar",
      "Havuz, peyzaj ve dış mekan uygulamaları",
      "Akıllı ev sistemleri ve güvenlik altyapısı",
      "Bütçe ve takvim disiplininde anahtar teslim süreç"
    ],
    why:
      "Bir villa; konfor, mahremiyet ve estetik beklentilerin en üst seviyede karşılanmasını gerektirir. Detaylara verdiğimiz önemle bu beklentiyi karşılarız.",
    related: ["konut-projeleri", "anahtar-teslim-insaat", "mimari-proje-yonetimi"]
  },
  {
    slug: "ticari-yapilar",
    title: "Ticari Yapılar",
    shortTitle: "Ticari Yapı",
    intro:
      "Plaza, ofis, AVM, otel ve mağaza gibi ticari yapılarda; verimli kullanım, marka kimliği ve operasyonel sürdürülebilirlik önceliğimizdir.",
    metaTitle: "Ticari Yapılar | Plaza, Ofis, AVM ve Otel İnşaatı",
    metaDescription:
      "Plaza, AVM, otel ve mağaza gibi ticari yapı projelerinde profesyonel müteahhitlik. Marka kimliğine uygun, fonksiyonel ve sürdürülebilir çözümler.",
    cover: "Bof plaza Ataşehir/1.jpeg",
    gallery: [
      "Bof plaza Ataşehir/1.jpeg",
      "Malatya city Avm projesi/1.jpeg",
      "Petrol iş sendikası Gebze şubesi/1.jpeg"
    ],
    scope: [
      "Plaza, ofis kuleleri ve karma kullanım yapıları",
      "AVM ve perakende projeleri",
      "Otel, butik otel ve konaklama yapıları",
      "Showroom, mağaza ve şube açılışları",
      "Yangın, mekanik ve elektrik altyapısı koordinasyonu"
    ],
    why:
      "Ticari yapılarda her gün binlerce kullanıcıyı ağırlayan bir performans gerekir. Mühendislik kararlarımızı bu uzun vadeli operasyonel ihtiyaçlara göre veririz.",
    related: ["anahtar-teslim-insaat", "celik-ve-betonarme-yapilar", "santiye-yonetimi"]
  },
  {
    slug: "kaba-insaat",
    title: "Kaba İnşaat",
    shortTitle: "Kaba İnşaat",
    intro:
      "Temelden çatıya kadar yapının ana taşıyıcı sistemini; betonarme, kalıp, demir ve beton işçiliğinde yüksek standartlarda inşa ediyoruz.",
    metaTitle: "Kaba İnşaat | Betonarme, Kalıp, Demir ve Beton Uygulamaları",
    metaDescription:
      "Kaba inşaat hizmetlerinde; betonarme, kalıp, demir ve beton işçiliği. Deprem yönetmeliğine uygun, mühendislik kontrollü uygulamalar.",
    cover: "İstanbul Sancaktepe ATAK APT 1 projesi/2.jpeg",
    gallery: [
      "İstanbul Sancaktepe ATAK APT 1 projesi/1.jpeg",
      "İstanbul Sancaktepe ATAK APT 1 projesi/2.jpeg",
      "İstanbul Sancaktepe ATAK APT 2 projesi/1.jpeg"
    ],
    scope: [
      "Hafriyat, iksa ve temel kazısı koordinasyonu",
      "Donatı, kalıp ve beton döküm işleri",
      "Perde, kolon, kiriş ve döşeme uygulamaları",
      "Şaft, merdiven ve çatı kaba imalatları",
      "Beton sınıfı kontrolü ve kalite testleri"
    ],
    why:
      "Bir binanın ömrü kaba inşaatın disiplininde gizlidir. Her dökümde malzeme, ekipman ve işçilik üzerinde tam kontrol sağlarız.",
    related: ["ince-insaat", "celik-ve-betonarme-yapilar", "altyapi-ve-zemin-isleri"]
  },
  {
    slug: "ince-insaat",
    title: "İnce İnşaat",
    shortTitle: "İnce İnşaat",
    intro:
      "Sıva, şap, mekanik ve elektrik tesisatı, kapı-pencere, kaplama ve boya gibi tüm bitiş işlerini bütünleşik bir disiplinde uyguluyoruz.",
    metaTitle: "İnce İnşaat | Sıva, Şap, Kaplama ve Boya Uygulamaları",
    metaDescription:
      "İnce inşaat hizmetlerinde; mekanik, elektrik, sıva, şap, kaplama, boya ve montaj işlerinin koordineli olarak yürütülmesi.",
    cover: "Damla apartmanı Kadıköy Erenköy/2.jpeg",
    gallery: [
      "Damla apartmanı Kadıköy Erenköy/1.jpeg",
      "Damla apartmanı Kadıköy Erenköy/2.jpeg",
      "Kadıköy merdivenköy okay apartmanı/1.jpeg"
    ],
    scope: [
      "Sıva, alçı ve şap uygulamaları",
      "Elektrik ve sıhhi tesisat işleri",
      "Doğrama, cam, kapı ve dolap montajları",
      "Seramik, parke ve duvar kaplamaları",
      "Boya, dekorasyon ve son rötuş işleri"
    ],
    why:
      "İnce iş, kullanıcının ilk anda göreceği her detaydır. Tek bir milimetrik hizalama, projenin algılanan kalitesini doğrudan belirler.",
    related: ["tadilat-ve-yenileme", "dis-cephe-uygulamalari", "anahtar-teslim-insaat"]
  },
  {
    slug: "tadilat-ve-yenileme",
    title: "Tadilat ve Yenileme",
    shortTitle: "Tadilat",
    intro:
      "Konut, ofis, mağaza ve otel gibi mekanların tasarım, fonksiyon ve mühendislik açısından yeniden yapılandırılması.",
    metaTitle: "Tadilat ve Yenileme | Profesyonel Renovasyon Hizmetleri",
    metaDescription:
      "Daire, ofis, mağaza ve otel tadilatlarında anahtar teslim renovasyon hizmetleri. Plan, uygulama ve teslim süreci tek elden.",
    cover: "Damla apartmanı Kadıköy Erenköy/3.jpeg",
    gallery: [
      "Damla apartmanı Kadıköy Erenköy/3.jpeg",
      "Damla apartmanı Kadıköy Erenköy/4.jpeg",
      "Kadıköy merdivenköy okay apartmanı/2.jpeg"
    ],
    scope: [
      "Mekan analizi ve renovasyon konsept çalışması",
      "Yıkım, taşıma ve atık yönetimi",
      "Mekanik ve elektrik altyapı yenileme",
      "Mutfak, banyo ve ıslak hacim renovasyonu",
      "Modern kaplamalar, aydınlatma ve son işlemler"
    ],
    why:
      "Tadilat; mevcut mekanın değerini, fonksiyonunu ve estetiğini hızlı bir şekilde yeniden tanımlamanın en etkili yoludur.",
    related: ["ince-insaat", "dis-cephe-uygulamalari", "mimari-proje-yonetimi"]
  },
  {
    slug: "dis-cephe-uygulamalari",
    title: "Dış Cephe Uygulamaları",
    shortTitle: "Dış Cephe",
    intro:
      "Mantolama, kompozit panel, doğal taş ve cam giydirme cephe sistemleriyle yapının dış kimliğini ve enerji performansını güçlendiririz.",
    metaTitle: "Dış Cephe Uygulamaları | Mantolama ve Giydirme Cephe",
    metaDescription:
      "Mantolama, kompozit, doğal taş ve giydirme cephe sistemleri. Yapının estetiğini ve enerji performansını artıran dış cephe çözümleri.",
    cover: "Bof Nevpark sitesi Şerifali/1.jpeg",
    gallery: [
      "Bof Nevpark sitesi Şerifali/1.jpeg",
      "Quattro Istanbul Şerifali projesi/1.jpeg"
    ],
    scope: [
      "Mantolama ve ısı yalıtım uygulamaları",
      "Kompozit, alüminyum ve metal kaplama sistemleri",
      "Doğal taş, granit ve mermer cepheler",
      "Giydirme cam cephe (curtain wall) montajı",
      "Cephe aydınlatma ve aksesuar entegrasyonu"
    ],
    why:
      "Bir yapının ilk izlenimi cephesinden başlar. Doğru malzeme ve detay seçimi; estetik, enerji verimliliği ve uzun ömür açısından kritiktir.",
    related: ["ince-insaat", "tadilat-ve-yenileme", "ticari-yapilar"]
  },
  {
    slug: "mimari-proje-yonetimi",
    title: "Mimari Proje Yönetimi",
    shortTitle: "Proje Yönetimi",
    intro:
      "Konsept, avan, uygulama ve teslim süreçlerini disiplinli bir proje yönetimi metoduyla bütünleşik şekilde yürütüyoruz.",
    metaTitle: "Mimari Proje Yönetimi | Konseptten Uygulamaya Süreç Yönetimi",
    metaDescription:
      "Mimari proje yönetimi hizmetleriyle; konsept, ruhsat, uygulama ve teslim aşamalarını tek elden yöneterek projeleri zamanında tamamlıyoruz.",
    cover: "Quattro Istanbul Şerifali projesi/1.jpeg",
    gallery: [
      "Quattro Istanbul Şerifali projesi/1.jpeg",
      "Bof Plaza Ataşehir 2/1.jpeg"
    ],
    scope: [
      "Konsept ve fizibilite çalışmaları",
      "Mimari, statik, mekanik ve elektrik proje koordinasyonu",
      "Ruhsat ve resmi süreçlerin yürütülmesi",
      "Bütçe, takvim ve risk yönetimi",
      "Tedarikçi ve yüklenici koordinasyonu"
    ],
    why:
      "İyi bir mimari fikir, ancak iyi bir proje yönetimiyle gerçeğe dönüşür. Süreci öngörülebilir kılmak en önemli sorumluluğumuzdur.",
    related: ["anahtar-teslim-insaat", "santiye-yonetimi", "muteahhitlik-hizmetleri"]
  },
  {
    slug: "anahtar-teslim-insaat",
    title: "Anahtar Teslim İnşaat",
    shortTitle: "Anahtar Teslim",
    intro:
      "Arsadan teslime kadar tüm süreçleri planlayan, yöneten ve tamamlayan tek noktadan anahtar teslim inşaat hizmeti.",
    metaTitle: "Anahtar Teslim İnşaat | Tek Elden Tüm Süreçler",
    metaDescription:
      "Arsadan teslime kadar tüm süreçleri kapsayan anahtar teslim inşaat hizmeti. Tek muhatap, tek sözleşme, tek sorumluluk.",
    cover: "Bof otel Ataşehir/1.jpeg",
    gallery: [
      "Bof otel Ataşehir/1.jpeg",
      "Bof palas Ataşehir/WhatsApp Image 2025-08-01 at 16.49.56.jpeg",
      "Quattro Istanbul Şerifali projesi/1.jpeg"
    ],
    scope: [
      "Konsept tasarım ve fizibilite",
      "Ruhsat, iskan ve resmi süreç yönetimi",
      "Kaba ve ince inşaatın tamamı",
      "Mekanik, elektrik, asansör ve özel sistemler",
      "İç mimari, dekorasyon ve teslim hazırlığı"
    ],
    why:
      "İşveren için en sade çözümdür: süreç, sözleşme ve sorumluluk tek bir profesyonel firmada toplanır. Yatırımın geri dönüşü hızlanır.",
    related: ["muteahhitlik-hizmetleri", "kat-karsiligi-insaat", "santiye-yonetimi"]
  },
  {
    slug: "kat-karsiligi-insaat",
    title: "Kat Karşılığı İnşaat",
    shortTitle: "Kat Karşılığı",
    intro:
      "Arsa sahipleri için şeffaf sözleşme, adil paylaşım ve takvim güvencesi sunan kat karşılığı inşaat çözümleri.",
    metaTitle: "Kat Karşılığı İnşaat | Arsa Sahipleri İçin Güvenli Süreç",
    metaDescription:
      "Şeffaf sözleşme, noter tescili ve mühendislik güvencesiyle kat karşılığı inşaat. İstanbul ve çevresinde arsa sahibi dostu süreçler.",
    cover: "İstanbul Sancaktepe ATAK APT 2 projesi/1.jpeg",
    gallery: [
      "İstanbul Sancaktepe ATAK APT 1 projesi/1.jpeg",
      "İstanbul Sancaktepe ATAK APT 2 projesi/1.jpeg",
      "Damla apartmanı Kadıköy Erenköy/1.jpeg"
    ],
    scope: [
      "Arsa değerleme ve fizibilite çalışmaları",
      "Pay dağılımı ve sözleşme yönetimi",
      "Mimari, mühendislik ve ruhsat süreçleri",
      "Yapım, teslim ve iskan süreçlerinin tamamlanması",
      "Arsa sahibine düzenli ilerleme raporları"
    ],
    why:
      "Kat karşılığı inşaatta güven, en az inşaat kalitesi kadar önemlidir. Şeffaf bir süreç ve net taahhütlerle çalışıyoruz.",
    related: ["anahtar-teslim-insaat", "konut-projeleri", "muteahhitlik-hizmetleri"]
  },
  {
    slug: "celik-ve-betonarme-yapilar",
    title: "Çelik ve Betonarme Yapılar",
    shortTitle: "Çelik & Betonarme",
    intro:
      "Endüstriyel ve ticari yapılar için çelik konstrüksiyon ve betonarme sistemleri; tasarım, üretim ve montaj olarak bütünleşik biçimde sunuyoruz.",
    metaTitle: "Çelik ve Betonarme Yapılar | Endüstriyel ve Ticari Çözümler",
    metaDescription:
      "Fabrika, depo, AVM ve plaza gibi yapılarda çelik konstrüksiyon ve betonarme uygulamaları. Mühendislik hesapları ve montaj denetimi dahil.",
    cover: "Manisa YG-1 cnc üretim tesisi/1.jpeg",
    gallery: [
      "Manisa YG-1 cnc üretim tesisi/1.jpeg",
      "Balıkesir şişecam üretim tesisi/1.jpeg",
      "Malatya Genpark jeneratör ve conax pano üretim fabrikası/1.jpeg"
    ],
    scope: [
      "Çelik konstrüksiyon tasarım ve üretimi",
      "Betonarme taşıyıcı sistemler",
      "Hibrit (çelik + betonarme) çözümler",
      "Endüstriyel zemin, kanal ve teknik altyapı",
      "Statik raporlama ve uygunluk denetimi"
    ],
    why:
      "Doğru taşıyıcı sistem seçimi; maliyet, hız ve güvenlik üçgeninde verilen en kritik karardır. Bunu projeye özel mühendislikle belirleriz.",
    related: ["kaba-insaat", "ticari-yapilar", "altyapi-ve-zemin-isleri"]
  },
  {
    slug: "santiye-yonetimi",
    title: "Şantiye Yönetimi",
    shortTitle: "Şantiye",
    intro:
      "İş güvenliği, kalite, takvim ve maliyet disiplinini sahada bütünleşik bir şantiye yönetimi modeliyle uyguluyoruz.",
    metaTitle: "Şantiye Yönetimi | Profesyonel Saha Organizasyonu",
    metaDescription:
      "Şantiye organizasyonu, iş güvenliği, kalite ve takvim yönetimi. Büyük ölçekli inşaat projelerinde profesyonel saha koordinasyonu.",
    cover: "Malatya Genpark jeneratör ve conax pano üretim fabrikası/2.jpeg",
    gallery: [
      "Malatya Genpark jeneratör ve conax pano üretim fabrikası/1.jpeg",
      "Manisa YG-1 cnc üretim tesisi/2.jpeg",
      "Balıkesir şişecam üretim tesisi/2.jpeg"
    ],
    scope: [
      "Şantiye kurulumu ve lojistik planlama",
      "İş güvenliği uzmanı ve İSG yönetimi",
      "Kalite kontrol ve test prosedürleri",
      "Takvim ve nakit akışı yönetimi",
      "Günlük, haftalık ve aylık ilerleme raporları"
    ],
    why:
      "Sahada doğru yönetim, projenin görünen tek farkıdır. Sistemli ve denetlenebilir bir şantiye, hem maliyeti hem riski düşürür.",
    related: ["muteahhitlik-hizmetleri", "anahtar-teslim-insaat", "mimari-proje-yonetimi"]
  },
  {
    slug: "altyapi-ve-zemin-isleri",
    title: "Altyapı ve Zemin İşleri",
    shortTitle: "Altyapı & Zemin",
    intro:
      "Hafriyat, iksa, temel, drenaj ve altyapı imalatları; sağlam bir yapının görünmeyen fakat en kritik adımlarıdır.",
    metaTitle: "Altyapı ve Zemin İşleri | Hafriyat, İksa ve Temel İmalatları",
    metaDescription:
      "Hafriyat, iksa, kazık, drenaj ve altyapı çalışmaları. Zemin etüdüne dayalı, mühendislik denetimli temel ve altyapı uygulamaları.",
    cover: "Malatya Avrupa temper 3,2 megawatt GES projesi/1.jpeg",
    gallery: [
      "Malatya Avrupa temper 3,2 megawatt GES projesi/1.jpeg",
      "Malatya Avrupa temper 3,2 megawatt GES projesi/2.jpeg"
    ],
    scope: [
      "Zemin etüdü ve raporlama",
      "Hafriyat, dolgu ve taşıma işlemleri",
      "İksa, fore kazık, ankraj uygulamaları",
      "Drenaj, su yalıtımı ve kanal işleri",
      "Saha altyapısı (su, elektrik, kanalizasyon)"
    ],
    why:
      "Sağlam bir yapı, sağlam bir zeminde başlar. Yapının ömrünü belirleyen ilk kararlar bu aşamada alınır.",
    related: ["kaba-insaat", "celik-ve-betonarme-yapilar", "santiye-yonetimi"]
  }
];

// ---------- PROJECTS ----------
const PROJECTS = [
  {
    slug: "balikesir-sisecam-uretim-tesisi",
    title: "Balıkesir Şişecam Üretim Tesisi",
    location: "Balıkesir",
    category: "Üretim Tesisi",
    year: "2022",
    folder: "Balıkesir şişecam üretim tesisi",
    images: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg"],
    summary:
      "Endüstriyel ölçekli cam üretim tesisinde; çelik konstrüksiyon, betonarme taşıyıcı sistem ve teknik altyapı imalatları.",
    description:
      "Balıkesir'de hayata geçirilen Şişecam üretim tesisi projesi, yüksek kapasiteli ve hassas mühendislik gerektiren endüstriyel yapı türünün önemli bir örneğidir. Proje kapsamında ağır çelik konstrüksiyon, geniş açıklıklı betonarme imalatlar, endüstriyel zemin ve teknik altyapı sistemleri uçtan uca yürütülmüştür.",
    scope: [
      "Ağır çelik konstrüksiyon üretim ve montajı",
      "Betonarme taşıyıcı sistem imalatı",
      "Endüstriyel zemin ve yük dağılım çözümleri",
      "Mekanik ve elektrik altyapı koordinasyonu",
      "İş güvenliği ve kalite denetim süreçleri"
    ],
    related: ["manisa-yg1-cnc-uretim-tesisi", "malatya-genpark-uretim-fabrikasi"]
  },
  {
    slug: "bodrum-gumusluk-vernus-villalari",
    title: "Bodrum Gümüşlük Vernus Villaları",
    location: "Bodrum, Gümüşlük",
    category: "Villa Projesi",
    year: "2023",
    folder: "Bodrum gümüşlük vernus villaları",
    images: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg"],
    summary:
      "Ege'nin estetik mimarisini modern detaylarla buluşturan, butik ölçekli özel villa yerleşkesi.",
    description:
      "Bodrum Gümüşlük'te konumlanan Vernus Villaları, doğal dokunun korunduğu bir alanda kişiye özel yaşam alanları sunar. Doğal taş, ahşap ve cam gibi kaliteli malzemelerin öne çıktığı projede; iç-dış mekan bütünlüğü, özel havuzlar ve peyzaj çözümleri detaylı bir biçimde uygulanmıştır.",
    scope: [
      "Mimari konsept ve uygulama projeleri",
      "Doğal taş ve ahşap detayları",
      "Özel havuz ve dış mekan teras uygulamaları",
      "Peyzaj ve çevre düzenlemesi",
      "Akıllı ev ve güvenlik sistemleri"
    ],
    related: ["quattro-istanbul-serifali-projesi", "bof-sehr-i-zade-konutlari-umraniye"]
  },
  {
    slug: "bof-nevpark-sitesi-serifali",
    title: "Bof Nevpark Sitesi Şerifali",
    location: "Şerifali, İstanbul",
    category: "Konut Projesi",
    year: "2021",
    folder: "Bof Nevpark sitesi Şerifali",
    images: ["1.jpeg"],
    summary:
      "Şerifali bölgesinde, modern mimari ve sosyal yaşam alanlarıyla öne çıkan konut projesi.",
    description:
      "Bof Nevpark Sitesi, Şerifali bölgesinde modern bir konut yaşamı sunmak üzere planlanmıştır. Geniş ortak alanlar, otopark çözümleri ve sosyal donatılarıyla şehir içi yaşam standartlarını yükselten bir proje olarak öne çıkar.",
    scope: [
      "Konut blokları kaba ve ince inşaatı",
      "Sosyal donatı ve ortak alan uygulamaları",
      "Peyzaj ve çevre düzenlemesi",
      "Otopark ve trafik akış düzenlemeleri"
    ],
    highlights: [
      { icon: "home", title: "Modern Konut Yaşamı", text: "Geniş daire planları, doğal aydınlatma ve verimli mekan tasarımı." },
      { icon: "villa", title: "Sosyal Donatı Alanları", text: "Çocuk oyun alanları, kapalı otopark ve yeşil ortak yaşam alanları." },
      { icon: "ground", title: "Peyzaj ve Çevre", text: "Profesyonel peyzaj çalışmasıyla doğa ile iç içe yaşam atmosferi." },
      { icon: "handshake", title: "Profesyonel Site Yönetimi", text: "Teslim sonrası kolay yönetilebilen, sürdürülebilir altyapı tasarımı." }
    ],
    facts: [
      { label: "Toplam Blok", value: "Çoklu Blok" },
      { label: "Sosyal Alan", value: "Çocuk Parkı + Otopark" },
      { label: "Konum Avantajı", value: "Şerifali Merkez" },
      { label: "Yapım Standardı", value: "A Sınıfı Konut" }
    ],
    related: ["quattro-istanbul-serifali-projesi", "bof-sehr-i-zade-konutlari-umraniye"]
  },
  {
    slug: "bof-otel-atasehir",
    title: "Bof Otel Ataşehir",
    location: "Ataşehir, İstanbul",
    category: "Otel Projesi",
    year: "2020",
    folder: "Bof otel Ataşehir",
    images: ["1.jpeg"],
    summary:
      "Ataşehir'in iş merkezinde, kurumsal misafirlere yönelik modern bir otel projesi.",
    description:
      "Ataşehir'in merkezinde konumlanan Bof Otel, iş seyahatleri ve etkinlikler için modern bir konaklama deneyimi sunar. Mimari kalite, kullanıcı konforu ve operasyonel verimlilik proje sürecinde öne çıkan kriterler olmuştur.",
    scope: [
      "Otel taşıyıcı sistem ve cephe imalatı",
      "Lobi, restoran ve oda dekorasyonu",
      "Mekanik, elektrik ve özel sistemler",
      "Operasyonel teslime hazır anahtar teslim süreç"
    ],
    highlights: [
      { icon: "store", title: "Şehir Merkezi Konumu", text: "Ataşehir iş merkezinin tam ortasında, ulaşım avantajı yüksek bir konum." },
      { icon: "key", title: "İş Seyahatlerine Özel", text: "Toplantı odaları, lobi, restoran ve hızlı check-in altyapısıyla iş misafirlerine özel." },
      { icon: "plan", title: "Modern Oda Konsepti", text: "Konfor, akustik yalıtım ve sade-modern dekorasyon ile her odada üst seviye konaklama." },
      { icon: "tools", title: "Operasyonel Verimlilik", text: "Mutfak, çamaşırhane, mekanik ve elektrik altyapısı işletme verimliliği için optimize edildi." }
    ],
    facts: [
      { label: "Kullanım", value: "Şehir Oteli" },
      { label: "Hedef Misafir", value: "Kurumsal / İş" },
      { label: "Konum", value: "Ataşehir Finans Merkezi" },
      { label: "Teslim Tipi", value: "Anahtar Teslim" }
    ],
    related: ["bof-otel-uludag", "bof-plaza-atasehir"]
  },
  {
    slug: "bof-palas-atasehir",
    title: "Bof Palas Ataşehir",
    location: "Ataşehir, İstanbul",
    category: "Konut / Rezidans Projesi",
    year: "2021",
    folder: "Bof palas Ataşehir",
    images: ["WhatsApp Image 2025-08-01 at 16.49.56.jpeg"],
    summary:
      "Ataşehir'in prestijli noktalarından birinde konumlanan modern rezidans projesi.",
    description:
      "Bof Palas, Ataşehir'in merkezinde modern rezidans yaşamı sunmak için planlanmıştır. Şehir manzarasına açılan geniş cepheleri ve özenle tasarlanmış ortak alanları ile öne çıkar.",
    scope: [
      "Rezidans kaba ve ince inşaat süreçleri",
      "Cephe ve mimari detay uygulamaları",
      "Lobi ve sosyal alan dekorasyonu",
      "Mekanik ve elektrik altyapı koordinasyonu"
    ],
    highlights: [
      { icon: "villa", title: "Şehir Manzaralı Daireler", text: "Geniş cam cepheler ile Ataşehir manzarasına açılan modern daire planları." },
      { icon: "key", title: "Prestijli Lobi ve Ortak Alanlar", text: "Doğal taş ve özenli aydınlatma ile her gün konuğunu ağırlayan bir karşılama alanı." },
      { icon: "plan", title: "Akıllı Ev Sistemleri", text: "Akıllı aydınlatma, perde, ısıtma ve güvenlik altyapısı tüm dairelere entegre edilmiştir." },
      { icon: "site", title: "7/24 Güvenlik", text: "Kontrol noktaları, kamera sistemi ve dijital geçiş kontrolü ile üst düzey güvenlik." }
    ],
    facts: [
      { label: "Tip", value: "Rezidans" },
      { label: "Konum", value: "Ataşehir" },
      { label: "Manzara", value: "Şehir Panoramik" },
      { label: "Standart", value: "Premium" }
    ],
    related: ["bof-plaza-atasehir", "bof-otel-atasehir"]
  },
  {
    slug: "bof-plaza-atasehir",
    title: "Bof Plaza Ataşehir",
    location: "Ataşehir, İstanbul",
    category: "Plaza Projesi",
    year: "2019",
    folder: "Bof plaza Ataşehir",
    images: ["1.jpeg"],
    summary:
      "Kurumsal markalara hizmet veren, modern mimariye sahip A sınıfı plaza projesi.",
    description:
      "Bof Plaza Ataşehir; modern ofis kullanıcılarına yönelik geniş ofis katları, prestijli giriş holü ve verimli teknik altyapısıyla iş dünyasına hitap eden bir A sınıfı plaza projesidir.",
    scope: [
      "Plaza taşıyıcı sistem ve cephe imalatı",
      "Ofis kat planları ve teknik altyapı",
      "Lobi ve ortak alan kaplamaları",
      "Yangın, mekanik ve elektrik sistemleri"
    ],
    highlights: [
      { icon: "store", title: "A Sınıfı Ofis Standardı", text: "Geniş açıklıklı kolonsuz ofis katları ile kurumsal markalara uygun esnek planlar." },
      { icon: "facade", title: "Geniş Cam Cepheler", text: "Modern giydirme cam cephe ile yüksek doğal ışık ve panoramik şehir manzarası." },
      { icon: "plan", title: "Akıllı Bina Yönetim Sistemi", text: "Enerji, iklimlendirme ve güvenlik tek bir merkezi sistemden yönetilir." },
      { icon: "tools", title: "Yüksek Hız Asansör", text: "Yoğun kullanım için planlanmış, kısa bekleme süreli asansör grupları." }
    ],
    facts: [
      { label: "Tip", value: "A Sınıfı Plaza" },
      { label: "Konum", value: "Ataşehir İş Merkezi" },
      { label: "Cephe", value: "Giydirme Cam" },
      { label: "Hedef Kullanıcı", value: "Kurumsal Markalar" }
    ],
    related: ["bof-plaza-atasehir-2", "bof-otel-atasehir"]
  },
  {
    slug: "bof-plaza-atasehir-2",
    title: "Bof Plaza Ataşehir 2",
    location: "Ataşehir, İstanbul",
    category: "Plaza Projesi",
    year: "2022",
    folder: "Bof Plaza Ataşehir 2",
    images: ["1.jpeg"],
    summary:
      "Modern ofis kullanıcılarına hitap eden yeni nesil plaza projesi.",
    description:
      "Bof Plaza Ataşehir 2, ilk projenin başarısının ardından planlanan yeni nesil bir A sınıfı plaza projesidir. Sürdürülebilirlik kriterlerine uygun teknik altyapı ve kullanıcı dostu mimarisi ile dikkat çeker.",
    scope: [
      "Plaza taşıyıcı sistem ve cephe imalatı",
      "Esnek ofis kat planlamaları",
      "Akıllı bina sistemleri",
      "Otopark ve teknik altyapı"
    ],
    highlights: [
      { icon: "store", title: "Yeni Nesil Plaza Tasarımı", text: "Modern mimari diliyle bölgede dikkat çeken, prestijli ofis kullanıcılarına yönelik tasarım." },
      { icon: "plan", title: "Esnek Ofis Kat Planları", text: "Tek kullanıcı veya bölünmüş ofis kullanımına uygun esnek planlama." },
      { icon: "ground", title: "Enerji Verimli Sistemler", text: "Yalıtım, gölgeleme ve verimli HVAC sistemleri ile düşük işletme maliyeti." },
      { icon: "tools", title: "Premium Otopark", text: "Yüksek tavan, geniş manevra alanı ve yönlendirme sistemli kapalı otopark." }
    ],
    facts: [
      { label: "Tip", value: "A Sınıfı Plaza" },
      { label: "Yapım Yılı", value: "2022" },
      { label: "Konsept", value: "Yeni Nesil" },
      { label: "Verimlilik", value: "Enerji Sertifikalı Standart" }
    ],
    related: ["bof-plaza-atasehir", "bof-otel-atasehir"]
  },
  {
    slug: "bof-sehr-i-zade-konutlari-umraniye",
    title: "Bof Şehr-i Zade Konutları Ümraniye",
    location: "Ümraniye, İstanbul",
    category: "Konut Projesi",
    year: "2022",
    folder: "Bof şehr-i zade konutları Ümraniye",
    images: ["1.jpeg", "2.jpeg"],
    summary:
      "Aileler için modern yaşam alanları sunan, sosyal donatılarla zengin konut projesi.",
    description:
      "Bof Şehr-i Zade Konutları, Ümraniye'nin gelişen bölgesinde aile odaklı yaşam alanları sunar. Geniş ortak alanları, çocuk oyun alanları ve modern mimarisiyle öne çıkar.",
    scope: [
      "Konut blokları kaba ve ince inşaatı",
      "Sosyal donatı alanları",
      "Peyzaj ve çevre düzenlemesi",
      "Otopark ve teknik altyapı"
    ],
    related: ["quattro-istanbul-serifali-projesi", "bof-nevpark-sitesi-serifali"]
  },
  {
    slug: "bof-otel-uludag",
    title: "Bof Otel Uludağ",
    location: "Uludağ",
    category: "Otel Projesi",
    year: "2023",
    folder: "Bunlar Bof otel Uludağ",
    images: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg"],
    summary:
      "Uludağ'ın eşsiz manzarasında, kış turizmine hitap eden butik otel projesi.",
    description:
      "Bof Otel Uludağ; doğanın içinde, kış turizmine yönelik özel olarak tasarlanmış bir butik otel projesidir. Yüksek konfor standartları, modern dekorasyon ve operasyonel verimlilik proje boyunca öne çıkan kriterler olmuştur.",
    scope: [
      "Otel kaba ve ince inşaat süreçleri",
      "Doğa dostu mimari ve cephe çözümleri",
      "Lobi, restoran ve oda dekorasyonu",
      "Isıtma ve enerji sistemleri",
      "Operasyonel teslim süreçleri"
    ],
    related: ["bof-otel-atasehir", "bodrum-gumusluk-vernus-villalari"]
  },
  {
    slug: "damla-apartmani-kadikoy-erenkoy",
    title: "Damla Apartmanı Kadıköy Erenköy",
    location: "Kadıköy, Erenköy",
    category: "Apartman Projesi",
    year: "2020",
    folder: "Damla apartmanı Kadıköy Erenköy",
    images: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg"],
    summary:
      "Kadıköy Erenköy'de, modern mimari ve kaliteli işçilikle hayata geçirilen butik apartman projesi.",
    description:
      "Damla Apartmanı; Erenköy'ün prestijli sokaklarından birinde, modern mimari anlayışıyla planlanmış bir butik konut projesidir. Geniş daire planları ve kaliteli kaplamalar projenin öne çıkan özelliklerindendir.",
    scope: [
      "Apartman kaba ve ince inşaat süreçleri",
      "Cephe ve mimari detay uygulamaları",
      "Daire içi ince işçilik ve kaplamalar",
      "Mekanik ve elektrik altyapı"
    ],
    related: ["kadikoy-merdivenkoy-okay-apartmani", "istanbul-sancaktepe-atak-apt-1"]
  },
  {
    slug: "istanbul-bati-marmara-turkcell-magazalari",
    title: "İstanbul Batı Marmara Turkcell Mağazaları",
    location: "İstanbul, Batı Marmara",
    category: "Mağaza / Kurumsal Alan Projesi",
    year: "2021",
    folder: "İstanbul batı Marmara tüm Turkcell mağazaları",
    images: ["1.jpeg", "2.jpeg"],
    summary:
      "Kurumsal kimliğe uygun çoklu mağaza açılış ve renovasyon projeleri.",
    description:
      "İstanbul ve Batı Marmara bölgesindeki çok sayıda Turkcell mağazası için kurumsal kimliğe uygun açılış ve renovasyon süreçleri yürütülmüştür. Planlama, lojistik ve teslim disiplini projenin başarısında belirleyici olmuştur.",
    scope: [
      "Mağaza içi ince işçilik ve dekorasyon",
      "Kurumsal kimlik uygulamaları",
      "Mekanik, elektrik ve aydınlatma sistemleri",
      "Çoklu lokasyon lojistik koordinasyonu"
    ],
    related: ["petrol-is-sendikasi-gebze-subesi"]
  },
  {
    slug: "istanbul-sancaktepe-atak-apt-1",
    title: "İstanbul Sancaktepe ATAK APT 1 Projesi",
    location: "Sancaktepe, İstanbul",
    category: "Apartman Projesi",
    year: "2022",
    folder: "İstanbul Sancaktepe ATAK APT 1 projesi",
    images: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg"],
    summary:
      "Sancaktepe'de modern apartman yaşamı sunan, aile odaklı konut projesi.",
    description:
      "ATAK APT 1; Sancaktepe'nin gelişen bölgesinde, aileler için modern apartman yaşamı sunan bir konut projesidir. Deprem yönetmeliğine uygun mühendislik, kaliteli işçilik ve modern mimari öne çıkar.",
    scope: [
      "Apartman kaba ve ince inşaat süreçleri",
      "Modern cephe uygulamaları",
      "Otopark ve sosyal alanlar",
      "İskan ve teslim süreçleri"
    ],
    related: ["istanbul-sancaktepe-atak-apt-2", "damla-apartmani-kadikoy-erenkoy"]
  },
  {
    slug: "istanbul-sancaktepe-atak-apt-2",
    title: "İstanbul Sancaktepe ATAK APT 2 Projesi",
    location: "Sancaktepe, İstanbul",
    category: "Apartman Projesi",
    year: "2023",
    folder: "İstanbul Sancaktepe ATAK APT 2 projesi",
    images: ["1.jpeg", "2.jpeg", "3.jpeg"],
    summary:
      "ATAK serisi'nin ikinci projesi; modern mimari ve dayanıklı mühendisliği bir araya getiren konut projesi.",
    description:
      "ATAK APT 2, ilk projenin başarısının ardından aynı bölgede planlanan yeni nesil bir apartman projesidir. Güncel deprem yönetmeliğine uygun mühendislik ve modern yaşam beklentilerine cevap veren mimari öne çıkar.",
    scope: [
      "Apartman kaba ve ince inşaat süreçleri",
      "Modern cephe uygulamaları",
      "Sosyal alan ve ortak mekan tasarımı",
      "İskan ve teslim süreçleri"
    ],
    related: ["istanbul-sancaktepe-atak-apt-1", "kadikoy-merdivenkoy-okay-apartmani"]
  },
  {
    slug: "kadikoy-merdivenkoy-okay-apartmani",
    title: "Kadıköy Merdivenköy Okay Apartmanı",
    location: "Kadıköy, Merdivenköy",
    category: "Apartman Projesi",
    year: "2021",
    folder: "Kadıköy merdivenköy okay apartmanı",
    images: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg"],
    summary:
      "Merdivenköy'de butik ölçekli, modern bir apartman projesi.",
    description:
      "Okay Apartmanı; Kadıköy Merdivenköy bölgesinde butik ölçekli, modern bir apartman projesidir. Geniş daire planları ve detaylı işçilik öne çıkan özelliklerindendir.",
    scope: [
      "Apartman kaba ve ince inşaat süreçleri",
      "Cephe ve mimari detay uygulamaları",
      "Daire içi kaplama ve dekorasyon",
      "Mekanik ve elektrik altyapı"
    ],
    related: ["damla-apartmani-kadikoy-erenkoy", "istanbul-sancaktepe-atak-apt-1"]
  },
  {
    slug: "malatya-avrupa-temper-ges-projesi",
    title: "Malatya Avrupa Temper 3.2 Megawatt GES Projesi",
    location: "Malatya",
    category: "GES / Enerji Projesi",
    year: "2022",
    folder: "Malatya Avrupa temper 3,2 megawatt GES projesi",
    images: ["1.jpeg", "2.jpeg", "3.jpeg"],
    summary:
      "3.2 MW kurulu güçte güneş enerjisi santrali; tasarım, altyapı ve montaj süreçleri.",
    description:
      "Malatya'da hayata geçirilen 3.2 MW kurulu güçteki GES projesi; tasarım, zemin etüdü, altyapı ve panel montaj süreçlerinin entegre biçimde yürütüldüğü bir yenilenebilir enerji yatırımıdır.",
    scope: [
      "Zemin etüdü ve saha altyapı çalışmaları",
      "Konstrüksiyon, panel ve invertör montajı",
      "Trafo, kablolama ve şebeke bağlantısı",
      "Test, devreye alma ve teslim süreçleri"
    ],
    related: ["malatya-genpark-uretim-fabrikasi", "malatya-city-avm-projesi"]
  },
  {
    slug: "malatya-city-avm-projesi",
    title: "Malatya City AVM Projesi",
    location: "Malatya",
    category: "AVM Projesi",
    year: "2020",
    folder: "Malatya city Avm projesi",
    images: ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg"],
    summary:
      "Malatya'nın merkezinde, bölgenin önemli alışveriş ve sosyal yaşam merkezlerinden biri.",
    description:
      "Malatya City AVM; bölgenin önde gelen alışveriş ve sosyal yaşam merkezlerinden biri olarak planlanmıştır. Geniş açıklıklı taşıyıcı sistem, yüksek kullanıcı kapasiteli teknik altyapı ve modern dekorasyon süreçleri uçtan uca yürütülmüştür.",
    scope: [
      "Geniş açıklıklı betonarme ve çelik taşıyıcı sistem",
      "AVM dekorasyon ve giydirme cephe uygulamaları",
      "Yangın, mekanik ve elektrik altyapısı",
      "Otopark ve trafik akış düzenlemeleri"
    ],
    related: ["bof-plaza-atasehir", "malatya-avrupa-temper-ges-projesi"]
  },
  {
    slug: "malatya-genpark-uretim-fabrikasi",
    title: "Malatya Genpark Jeneratör ve Conax Pano Üretim Fabrikası",
    location: "Malatya",
    category: "Üretim Tesisi",
    year: "2021",
    folder: "Malatya Genpark jeneratör ve conax pano üretim fabrikası",
    images: ["1.jpeg", "2.jpeg", "3.jpeg"],
    summary:
      "Jeneratör ve elektrik pano üretimi için hayata geçirilen endüstriyel üretim tesisi.",
    description:
      "Malatya Genpark; jeneratör ve Conax marka elektrik panolarının üretimi için planlanan endüstriyel bir tesistir. Üretim hattı verimliliği ve teknik altyapı koordinasyonu projenin öne çıkan özelliklerindendir.",
    scope: [
      "Çelik konstrüksiyon ve geniş açıklıklı çatı sistemi",
      "Endüstriyel zemin ve teknik altyapı",
      "Üretim hattı için elektrik ve mekanik tesisat",
      "İdari ofis bölümü ince işçiliği"
    ],
    related: ["manisa-yg1-cnc-uretim-tesisi", "balikesir-sisecam-uretim-tesisi"]
  },
  {
    slug: "manisa-yg1-cnc-uretim-tesisi",
    title: "Manisa YG-1 CNC Üretim Tesisi",
    location: "Manisa",
    category: "Üretim Tesisi",
    year: "2022",
    folder: "Manisa YG-1 cnc üretim tesisi",
    images: ["1.jpeg", "2.jpeg", "3.jpeg"],
    summary:
      "CNC kesici takım üretimi için yüksek hassasiyetli endüstriyel üretim tesisi.",
    description:
      "Manisa YG-1 CNC Üretim Tesisi; hassas CNC kesici takım üretimi için tasarlanmış bir endüstriyel tesistir. Yüksek mühendislik standartları ve titreşim hassasiyeti gerektiren zemin ve taşıyıcı sistem uygulamaları öne çıkar.",
    scope: [
      "Yüksek hassasiyetli zemin çözümleri",
      "Çelik ve betonarme taşıyıcı sistem",
      "Üretim hattı altyapısı (elektrik, mekanik, basınçlı hava)",
      "İdari ve sosyal alan ince işçiliği"
    ],
    related: ["balikesir-sisecam-uretim-tesisi", "malatya-genpark-uretim-fabrikasi"]
  },
  {
    slug: "petrol-is-sendikasi-gebze-subesi",
    title: "Petrol İş Sendikası Gebze Şubesi",
    location: "Gebze",
    category: "Kurumsal Yapı Projesi",
    year: "2020",
    folder: "Petrol iş sendikası Gebze şubesi",
    images: ["1.jpeg", "2.jpeg", "3.jpeg"],
    summary:
      "Gebze'de hayata geçirilen modern kurumsal hizmet binası.",
    description:
      "Petrol İş Sendikası Gebze Şubesi; sendika üyelerine modern bir hizmet binası sağlamak amacıyla planlanmıştır. Çok amaçlı salonlar, ofis alanları ve kurumsal kimliğe uygun dekorasyon süreçleri tamamlanmıştır.",
    scope: [
      "Bina kaba ve ince inşaat süreçleri",
      "Çok amaçlı salon ve ofis dekorasyonu",
      "Cephe ve mimari detay uygulamaları",
      "Mekanik ve elektrik altyapı"
    ],
    related: ["istanbul-bati-marmara-turkcell-magazalari", "bof-plaza-atasehir"]
  },
  {
    slug: "quattro-istanbul-serifali-projesi",
    title: "Quattro İstanbul Şerifali Projesi",
    location: "Şerifali, İstanbul",
    category: "Konut / Karma Yaşam Projesi",
    year: "2023",
    folder: "Quattro Istanbul Şerifali projesi",
    images: ["1.jpeg", "23.jpeg"],
    summary:
      "Şerifali'de konut ve sosyal yaşam alanlarını bir araya getiren karma yaşam projesi.",
    description:
      "Quattro İstanbul; Şerifali bölgesinde konut, ticari ve sosyal yaşam fonksiyonlarını bir arada sunan karma bir yaşam projesidir. Modern mimari diline sahip cephe tasarımı ve geniş ortak yaşam alanları öne çıkar.",
    scope: [
      "Karma kullanım blokları kaba ve ince inşaatı",
      "Mimari cephe ve detay uygulamaları",
      "Sosyal donatı ve ticari alan koordinasyonu",
      "Otopark, peyzaj ve teknik altyapı"
    ],
    related: ["bof-nevpark-sitesi-serifali", "bof-sehr-i-zade-konutlari-umraniye"]
  }
];

module.exports = { SITE, SERVICES, PROJECTS };
