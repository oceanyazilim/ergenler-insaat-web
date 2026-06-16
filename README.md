# Ergenler İnşaat — Kurumsal Web Sitesi

Modern, SEO odaklı, çok sayfalı statik HTML inşaat firması web sitesi.

## Yapı

```
/
├── index.html               (Anasayfa)
├── hakkimizda.html          (Hakkımızda)
├── hizmetler.html           (Hizmetler listesi)
├── projeler.html            (Projeler portföyü)
├── iletisim.html            (İletişim)
├── 404.html                 (Sayfa bulunamadı)
├── sitemap.xml / robots.txt
├── hizmetler/               (14 adet hizmet detay sayfası)
├── projeler/                (20 adet proje detay sayfası)
├── assets/
│   ├── img/                 (Tüm proje görselleri — değiştirmeyin)
│   └── logo/                (Logo varyantları)
├── css/main.css
├── js/main.js
└── tools/
    ├── data.js              (Tek doğruluk kaynağı — site içeriği)
    └── generate.js          (Statik HTML üretici)
```

## İçeriği Güncelleme

Tüm sayfalar `tools/data.js` dosyasından üretilir. İçerikte değişiklik yaptıktan sonra şu komutu çalıştırın:

```bash
node tools/generate.js
```

Komut, kök dizindeki tüm HTML sayfalarını, `sitemap.xml` ve `robots.txt` dosyalarını yeniden oluşturur.

### Yeni proje eklemek

`tools/data.js` içindeki `PROJECTS` dizisine yeni bir nesne ekleyin:

```js
{
  slug: "yeni-proje-slug",
  title: "Yeni Proje Adı",
  location: "İstanbul",
  category: "Konut Projesi",
  year: "2025",
  folder: "Asset klasör adı",
  images: ["1.jpeg", "2.jpeg"],
  summary: "Kısa açıklama",
  description: "Detaylı açıklama",
  scope: ["Madde 1", "Madde 2"],
  related: ["mevcut-bir-slug"]
}
```

Ardından `node tools/generate.js` çalıştırın.

### Yeni hizmet eklemek

`SERVICES` dizisine benzer biçimde ekleme yapın ve generator'ı çalıştırın. Header dropdown'u, footer ve hizmetler listesi otomatik olarak güncellenir.

## Yayına Alma

Tüm dosyalar statik HTML olduğu için herhangi bir statik hosting üzerinde (Netlify, Vercel, GitHub Pages, klasik shared hosting, vb.) doğrudan yayınlanabilir. Kök dizini olduğu gibi yükleyin.

## SEO

- Sayfa başlıkları, meta açıklamalar, canonical URL'ler tüm sayfalar için ayrı ayrı tanımlıdır.
- Open Graph ve Twitter Card etiketleri yerleştirilmiştir.
- JSON-LD ile `GeneralContractor`, `Service` ve `BreadcrumbList` yapısal verisi sağlanır.
- `sitemap.xml` ve `robots.txt` üretilir.
- `assets/img` görselleri `loading="lazy"` ile geç yüklemeli olarak çağrılır.

## Yer Tutucular

Tek görseli olan projelerde, galeri alanında "İÇERİK EKLENECEK ALAN" başlıklı bir yer tutucu görüntülenir. Daha fazla görsel eklendiğinde `data.js` içindeki `images` dizisine eklenir, sayfa otomatik güncellenir.
