/* ============================================================
   Ergenler İnşaat — Static page generator
   Run:  node tools/generate.js
   Generates every HTML page from tools/data.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const { SITE, SERVICES, PROJECTS } = require('./data.js');

const ROOT = path.resolve(__dirname, '..');

/* ---------- Helpers ---------- */
const enc = (s) =>
  encodeURI(s).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');

const img = (folder, file) => `assets/img/${enc(folder)}/${enc(file)}`;
const imgAbs = (folder, file, prefix = '') => `${prefix}${img(folder, file)}`;

function escapeHTML(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function writeFile(rel, content) {
  const full = path.join(ROOT, rel);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, content, 'utf8');
  console.log('  wrote', rel);
}

// SVG icons
const ICONS = {
  building:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2M13 9h2M9 13h2M13 13h2M9 17h2M13 17h2"/></svg>',
  home:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2V10z"/></svg>',
  villa:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 21h20M4 21V11l8-6 8 6v10M9 21v-6h6v6"/></svg>',
  store:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l2-5h14l2 5M3 9v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9M3 9h18M9 21v-6h6v6"/></svg>',
  beam:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18M7 6v12M17 6v12"/></svg>',
  tools:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 6l4-4 3 3-4 4-3-3zM8 12l-6 6 3 3 6-6M11 9l5 5"/></svg>',
  paint:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 11V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6h15a2 2 0 0 1 0 4h-3v4h-3v-4"/></svg>',
  facade:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16v16H4zM4 9h16M4 14h16M9 4v16M15 4v16"/></svg>',
  plan:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 4h18v16H3zM3 9h12M9 4v16M15 9v11"/></svg>',
  key:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M15 4l3 3M13 6l3 3"/></svg>',
  handshake:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12l4-4 5 5 5-5 4 4M7 14l4 4 4-4"/></svg>',
  steel:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3l18 18M21 3L3 21M3 3h18v18H3z"/></svg>',
  site:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 18h20M5 18V8l5-3 5 3v10M15 18V11l5-2v9M9 14v4"/></svg>',
  ground:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 15h20M4 18h16M6 21h12M8 9l4-6 4 6M10 9v6M14 9v6"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6"/></svg>',
  pin:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  ig:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  in:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.11 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0zM7.5 8h4.79v2.18h.07c.67-1.26 2.3-2.59 4.73-2.59 5.06 0 6 3.33 6 7.66V24h-5v-7.05c0-1.68-.03-3.84-2.34-3.84-2.35 0-2.71 1.83-2.71 3.71V24h-5z"/></svg>',
  yt:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
  wa:
    '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 .4C7.4.4.4 7.4.4 16c0 2.8.7 5.5 2.1 7.9L0 32l8.4-2.2a15.6 15.6 0 0 0 7.6 1.9c8.6 0 15.6-7 15.6-15.6S24.6.4 16 .4zm0 28.3c-2.5 0-4.9-.7-7-1.9l-.5-.3-5 1.3 1.3-4.9-.3-.5a12.7 12.7 0 1 1 23.3-7c0 7-5.7 12.7-12.7 12.7zm7-9.5c-.4-.2-2.3-1.1-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.2-.4.3-.8.1-2.3-1.2-3.9-2.1-5.4-4.7-.4-.7.4-.6 1.1-2.1.1-.2.1-.4 0-.6 0-.2-.9-2.1-1.2-2.9-.3-.8-.6-.6-.9-.7H10c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9 0 1.7 1.2 3.4 1.4 3.6.2.2 2.4 3.7 5.9 5.2 2.2.9 3.1 1 4.2.8.7-.1 2.3-.9 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.1-.3-.2-.7-.4z"/></svg>',
  arrow:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>'
};

const TESTIMONIALS = [
  {
    name: "Murat Yıldız",
    role: "Yatırımcı, Konut Projesi",
    quote:
      "Sözleşmeden teslime kadar her aşamada şeffaf bilgi paylaşımı bulduk. Takvime sadık kaldılar, bütçede sürprizle karşılaşmadık. Bir sonraki yatırımımızda da Ergenler İnşaat ile çalışacağız."
  },
  {
    name: "Ayşe Kılıç",
    role: "Genel Müdür, Üretim Tesisi",
    quote:
      "Endüstriyel ölçekli tesisimizin yapımı boyunca sahada mühendislik disiplini ve iş güvenliği üst seviyede tutuldu. Üretime planlanan günde başladık; bu bizim için en önemli kriterdi."
  },
  {
    name: "Ahmet Demir",
    role: "Villa Sahibi, Bodrum",
    quote:
      "Kişiye özel detayların bu kadar titizlikle uygulandığı bir süreci ilk kez yaşadım. Doğal taş, ahşap ve peyzaj uygulamaları gerçekten beklediğimden iyi oldu."
  }
];

const FAQS = [
  {
    q: "Anahtar teslim inşaat süreci genelde ne kadar sürer?",
    a: "Süre projenin metrekaresine, fonksiyonuna ve ruhsat sürecine göre değişir. Apartman ölçeğinde bir konut için ortalama 12-18 ay; villa ve butik projelerde 8-14 ay; endüstriyel tesislerde 10-20 ay arasında planlama yapıyoruz. İlk görüşmenin ardından size projeye özel bir takvim sunarız."
  },
  {
    q: "Kat karşılığı inşaatta süreç nasıl ilerler?",
    a: "Önce arsanızın fizibilite çalışmasını ve değerleme analizini yapıyoruz. Ardından pay dağılımı, sözleşme ve noter tescili adımlarını tamamlıyoruz. Ruhsat alımının ardından yapım başlıyor ve süreç boyunca arsa sahiplerine düzenli ilerleme raporu paylaşıyoruz."
  },
  {
    q: "Maliyet artışlarına karşı nasıl önlem alıyorsunuz?",
    a: "Detaylı keşif ve metrajla başlayarak öngörülebilir bir bütçe oluşturuyoruz. Kritik malzemeleri proje başında satın alma anlaşması ile sabitliyoruz. Olası fiyat farklarını sözleşmede açıkça düzenleyerek sürprizleri en aza indiriyoruz."
  },
  {
    q: "Şantiyede iş güvenliği nasıl sağlanıyor?",
    a: "Her şantiyede İSG uzmanı görevlidir; günlük denetimler, eğitimler ve kişisel koruyucu ekipman kullanımı zorunludur. Yüksekte çalışma, kazı ve elektrik işleri gibi riskli operasyonlar için ayrı prosedürlerimiz vardır."
  },
  {
    q: "Garanti süreniz nedir?",
    a: "Yapısal işlerde yasal olarak 5 yıllık garanti veriyoruz. Mekanik, elektrik ve dekoratif imalatlarda ürün ve sözleşme tipine göre 2 yıla kadar ek garanti uyguluyoruz. Garanti kapsamı sözleşmede ayrıntılı olarak belirtilir."
  },
  {
    q: "Bütçe ve takvim raporlarını nasıl paylaşıyorsunuz?",
    a: "Aylık (büyük projelerde haftalık) yazılı ilerleme raporları paylaşıyoruz. Bu raporlarda fiziki ilerleme, harcama özeti, kritik konular ve sonraki iş kalemleri yer alır. Talep edilirse saha ziyaretleri ile süreci yerinde gösteriyoruz."
  }
];

const BRANDS = [
  "Şişecam", "Turkcell", "Petrol İş Sendikası", "YG-1", "Genpark", "Bof", "Quattro İstanbul", "Vernus"
];

const SERVICE_ICON = {
  'muteahhitlik-hizmetleri': 'handshake',
  'konut-projeleri': 'home',
  'villa-insaati': 'villa',
  'ticari-yapilar': 'store',
  'kaba-insaat': 'beam',
  'ince-insaat': 'tools',
  'tadilat-ve-yenileme': 'paint',
  'dis-cephe-uygulamalari': 'facade',
  'mimari-proje-yonetimi': 'plan',
  'anahtar-teslim-insaat': 'key',
  'kat-karsiligi-insaat': 'handshake',
  'celik-ve-betonarme-yapilar': 'steel',
  'santiye-yonetimi': 'site',
  'altyapi-ve-zemin-isleri': 'ground'
};

/* ---------- URL prefix helper (for pages in sub-dirs) ---------- */
const prefixFor = (depth) => (depth ? '../'.repeat(depth) : '');

/* ---------- Header ---------- */
function renderHeader(depth = 0, options = {}) {
  const p = prefixFor(depth);
  const isLight = options.isLight || false;
  const waLink = `https://wa.me/${SITE.whatsappRaw.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

  const navItems = `
    <li class="nav__item" data-nav="index"><a class="nav__link" href="${p}index.html">Anasayfa</a></li>
    <li class="nav__item" data-nav="hakkimizda"><a class="nav__link" href="${p}hakkimizda.html">Hakkımızda</a></li>
    <li class="nav__item nav__item--has-dropdown" data-nav="hizmetler">
      <a class="nav__link" href="${p}hizmetler.html">Hizmetler</a>
      <ul class="dropdown">
        ${SERVICES.map(
          (s) => `
        <li><a class="dropdown__link" href="${p}hizmetler/${s.slug}.html">
          <span>${s.title}</span>
          <small>${escapeHTML(s.shortTitle)}</small>
        </a></li>`
        ).join('')}
      </ul>
    </li>
    <li class="nav__item" data-nav="projeler"><a class="nav__link" href="${p}projeler.html">Projeler</a></li>
    <li class="nav__item" data-nav="iletisim"><a class="nav__link" href="${p}iletisim.html">İletişim</a></li>
  `;

  return `
<header class="header${isLight ? ' is-light' : ''}" id="header" data-depth="${depth}">
  <div class="header__inner">
    <a class="header__logo" href="${p}index.html" aria-label="${SITE.name} ana sayfa">
      <img class="logo-light" src="${p}assets/logo/logo-white-ergenler.png" alt="${SITE.name} logo">
      <img class="logo-dark" src="${p}assets/logo/logo-black-ergenler.png" alt="${SITE.name} logo">
    </a>
    <nav class="header__nav" aria-label="Ana menü">
      <ul class="nav__list">${navItems}</ul>
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="tel:${SITE.phoneRaw}" aria-label="Telefonla ara">
        ${ICONS.phone}<span>${SITE.phone}</span>
      </a>
      <a class="btn btn--primary btn--sm nav__cta" href="${p}iletisim.html">Teklif Al</a>
      <button class="menu-toggle" type="button" aria-label="Menü" aria-controls="mobileMenu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<div class="mobile-backdrop" id="mobileBackdrop" aria-hidden="true"></div>

<aside class="mobile-menu" id="mobileMenu" aria-label="Mobil menü">
  <div class="mobile-menu__head">
    <a class="mobile-menu__logo" href="${p}index.html">
      <img src="${p}assets/logo/logo-black-ergenler.png" alt="${SITE.name}">
    </a>
    <button class="mobile-menu__close" type="button" aria-label="Menüyü kapat">&times;</button>
  </div>

  <div class="mobile-menu__quick">
    <a href="tel:${SITE.phoneRaw}" class="mobile-quick mobile-quick--call">
      ${ICONS.phone}<span>Ara</span>
    </a>
    <a href="${waLink}" target="_blank" rel="noopener" class="mobile-quick mobile-quick--wa">
      ${ICONS.wa}<span>WhatsApp</span>
    </a>
  </div>

  <ul class="mobile-menu__list">
    <li class="mobile-menu__item"><a class="mobile-menu__link" href="${p}index.html">Anasayfa</a></li>
    <li class="mobile-menu__item"><a class="mobile-menu__link" href="${p}hakkimizda.html">Hakkımızda</a></li>
    <li class="mobile-menu__item">
      <button class="mobile-menu__sub-toggle" type="button" aria-expanded="false">
        <span>Hizmetler</span>
        <span class="chev"></span>
      </button>
      <ul class="mobile-menu__sub">
        <li><a href="${p}hizmetler.html"><strong>Tüm Hizmetler</strong></a></li>
        ${SERVICES.map(
          (s) => `<li><a href="${p}hizmetler/${s.slug}.html">${s.title}</a></li>`
        ).join('')}
      </ul>
    </li>
    <li class="mobile-menu__item"><a class="mobile-menu__link" href="${p}projeler.html">Projeler</a></li>
    <li class="mobile-menu__item"><a class="mobile-menu__link" href="${p}iletisim.html">İletişim</a></li>
  </ul>

  <div class="mobile-menu__foot">
    <a class="btn btn--primary" style="width:100%" href="${p}iletisim.html">Ücretsiz Teklif Al</a>
    <div class="mobile-menu__contact">
      <div>${ICONS.pin}<span>${escapeHTML(SITE.address)}</span></div>
      <div>${ICONS.mail}<a href="mailto:${SITE.email}">${SITE.email}</a></div>
    </div>
  </div>
</aside>
`;
}

/* ---------- Footer ---------- */
function renderFooter(depth = 0) {
  const p = prefixFor(depth);
  const featuredServices = SERVICES.slice(0, 6);
  return `
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer__top">
      <div>
        <div class="footer__logo">
          <img src="${p}assets/logo/logo-white-ergenler.png" alt="${SITE.name}">
        </div>
        <p class="footer__desc">${escapeHTML(SITE.description)}</p>
        <div class="footer__social">
          <a href="${SITE.social.instagram}" aria-label="Instagram" target="_blank" rel="noopener">${ICONS.ig}</a>
          <a href="${SITE.social.linkedin}" aria-label="LinkedIn" target="_blank" rel="noopener">${ICONS.in}</a>
          <a href="${SITE.social.youtube}" aria-label="YouTube" target="_blank" rel="noopener">${ICONS.yt}</a>
        </div>
      </div>
      <div>
        <h4 class="footer__title">Hızlı Erişim</h4>
        <ul class="footer__list">
          <li><a href="${p}index.html">Anasayfa</a></li>
          <li><a href="${p}hakkimizda.html">Hakkımızda</a></li>
          <li><a href="${p}hizmetler.html">Hizmetler</a></li>
          <li><a href="${p}projeler.html">Projeler</a></li>
          <li><a href="${p}iletisim.html">İletişim</a></li>
        </ul>
      </div>
      <div>
        <h4 class="footer__title">Hizmetler</h4>
        <ul class="footer__list">
          ${featuredServices
            .map(
              (s) =>
                `<li><a href="${p}hizmetler/${s.slug}.html">${s.title}</a></li>`
            )
            .join('')}
        </ul>
      </div>
      <div>
        <h4 class="footer__title">İletişim</h4>
        <div class="footer__contact-item">${ICONS.pin}<span>${escapeHTML(SITE.address)}</span></div>
        <div class="footer__contact-item">${ICONS.phone}<a href="tel:${SITE.phoneRaw}">${SITE.phone}</a></div>
        <div class="footer__contact-item">${ICONS.mail}<a href="mailto:${SITE.email}">${SITE.email}</a></div>
        <div class="footer__contact-item">${ICONS.clock}<span>${escapeHTML(SITE.workingHours)}</span></div>
      </div>
    </div>
    <div class="footer__bottom">
      <span>&copy; <span data-year>2025</span> ${SITE.name}. Tüm hakları saklıdır.</span>
      <span>Profesyonel müteahhitlik ve inşaat hizmetleri</span>
    </div>
  </div>
</footer>

<a class="wa-float" href="https://wa.me/${SITE.whatsappRaw.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(SITE.whatsappMessage)}" target="_blank" rel="noopener" aria-label="WhatsApp ile iletişime geç">
  ${ICONS.wa}
</a>

<button class="scroll-top" id="scrollTop" type="button" aria-label="Yukarı çık">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
</button>
`;
}

/* ---------- Hero slider ---------- */
function renderHero({ slides, eyebrow, title, subtitle, ctas = [], compact = false }) {
  return `
<section class="hero ${compact ? 'hero--compact' : ''}" data-slider data-interval="6500" aria-label="Tanıtım slayt">
  <div class="hero__slides">
    ${slides
      .map(
        (s) =>
          `<div class="hero__slide" style="background-image:url('${s}')" role="img" aria-label="Slayt görseli"></div>`
      )
      .join('')}
  </div>
  <div class="hero__content">
    <div class="hero__container">
      <div class="hero__inner">
        ${eyebrow ? `<span class="hero__eyebrow">${escapeHTML(eyebrow)}</span>` : ''}
        <h1 class="hero__title">${title}</h1>
        ${subtitle ? `<p class="hero__subtitle">${subtitle}</p>` : ''}
        ${
          ctas.length
            ? `<div class="hero__cta">${ctas
                .map(
                  (c) =>
                    `<a class="btn ${c.style || 'btn--primary'}" href="${c.href}">${c.label}</a>`
                )
                .join('')}</div>`
            : ''
        }
      </div>
    </div>
  </div>
  <div class="hero__dots" role="tablist" aria-label="Slayt göstergeleri"></div>
</section>
`;
}

/* ---------- HTML shell ---------- */
function renderHTML({ depth = 0, title, description, slug = '', body, schema = '', isLight = false }) {
  const p = prefixFor(depth);
  const url = `${SITE.url}${slug ? '/' + slug : ''}`;
  const og = `${SITE.url}/assets/logo/logo-black-ergenler.png`;
  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="${SITE.primaryColor}">
  <title>${escapeHTML(title)}</title>
  <meta name="description" content="${escapeHTML(description)}">
  <meta name="author" content="${SITE.name}">
  <link rel="canonical" href="${url}">
  <link rel="icon" type="image/png" href="${p}assets/logo/logo-black-ergenler.png">
  <link rel="apple-touch-icon" href="${p}assets/logo/logo-black-ergenler.png">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${escapeHTML(title)}">
  <meta property="og:description" content="${escapeHTML(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${og}">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHTML(title)}">
  <meta name="twitter:description" content="${escapeHTML(description)}">
  <meta name="twitter:image" content="${og}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap">
  <link rel="stylesheet" href="${p}css/main.css">

  ${schema}
</head>
<body${isLight ? ' class="no-hero"' : ''}>
  <div class="preloader">
    <img src="${p}assets/logo/logo-white-ergenler.png" alt="${SITE.name}">
    <div class="preloader__bar"></div>
  </div>

  ${renderHeader(depth, { isLight })}

  <main>
${body}
  </main>

  ${renderFooter(depth)}

  <script src="${p}js/main.js"></script>
</body>
</html>`;
}

/* ---------- Structured data ---------- */
function schemaOrganization() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/assets/logo/logo-black-ergenler.png`,
    image: `${SITE.url}/assets/logo/logo-black-ergenler.png`,
    description: SITE.description,
    telephone: SITE.phone,
    email: SITE.email,
    foundingDate: SITE.founded,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Şerifali Mah. Kıble Sk. No: 32/2',
      addressLocality: 'Ümraniye',
      addressRegion: 'İstanbul',
      addressCountry: 'TR',
      postalCode: '34775'
    },
    sameAs: [SITE.social.instagram, SITE.social.linkedin, SITE.social.youtube],
    areaServed: 'Türkiye'
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function schemaBreadcrumb(items) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      item: `${SITE.url}/${it.href}`
    }))
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function schemaService(s) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: s.title,
    provider: {
      '@type': 'GeneralContractor',
      name: SITE.name,
      url: SITE.url
    },
    name: s.title,
    description: s.intro,
    areaServed: 'Türkiye'
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

/* ---------- Breadcrumb component ---------- */
function renderBreadcrumb(items, depth = 0) {
  const p = prefixFor(depth);
  return `
<nav class="breadcrumb" aria-label="Site yolu">
  <div class="container">
    <ol>
      ${items
        .map((it, i) => {
          const isLast = i === items.length - 1;
          return isLast
            ? `<li aria-current="page">${escapeHTML(it.label)}</li>`
            : `<li><a href="${p}${it.href}">${escapeHTML(it.label)}</a></li>`;
        })
        .join('')}
    </ol>
  </div>
</nav>
`;
}

/* ---------- Project highlights (replaces placeholder) ---------- */
function renderProjectHighlights(p, depth = 1) {
  const cover = `${prefixFor(depth)}${img(p.folder, p.images[0])}`;
  const highlights =
    p.highlights ||
    [
      { icon: 'building', title: 'Mühendislik Disiplini', text: 'Statik, mekanik ve elektrik projeleri tek elden koordine edilmiştir.' },
      { icon: 'site', title: 'Şeffaf Süreç', text: 'Aylık ilerleme raporları ile süreç boyunca tam görünürlük.' },
      { icon: 'key', title: 'Anahtar Teslim', text: 'Fizibiliteden teslim anına kadar tek noktadan sorumluluk.' },
      { icon: 'handshake', title: 'Sözleşmeli Garanti', text: 'Yapısal işlerde 5 yıl garanti, bitiş işlerinde 2 yıl sözleşmeli garanti.' }
    ];
  const facts =
    p.facts ||
    [
      { label: 'Kategori', value: p.category },
      { label: 'Lokasyon', value: p.location },
      { label: 'Yıl', value: p.year },
      { label: 'Durum', value: 'Tamamlandı' }
    ];

  return `
<section class="section section--soft">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Proje Detayları</span>
      <h2>${escapeHTML(p.title)} - Öne Çıkan Özellikler</h2>
      <p>Bu projeyi diğerlerinden ayıran teknik ve mimari detaylar.</p>
    </div>

    <div class="highlight-grid">
      <div class="highlight-grid__visual reveal" style="background-image:url('${cover}')">
        <div class="highlight-grid__facts">
          ${facts
            .map(
              (f) => `
            <div class="highlight-fact">
              <div class="highlight-fact__label">${escapeHTML(f.label)}</div>
              <div class="highlight-fact__value">${escapeHTML(f.value)}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>
      <div class="highlight-grid__list">
        ${highlights
          .map(
            (h, i) => `
          <div class="highlight-item reveal">
            <div class="highlight-item__icon">${ICONS[h.icon] || ICONS.building}</div>
            <div>
              <h3 class="highlight-item__title">${escapeHTML(h.title)}</h3>
              <p class="highlight-item__text">${escapeHTML(h.text)}</p>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- Testimonials ---------- */
function renderTestimonials() {
  return `
<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Müşteri Yorumları</span>
      <h2>Birlikte çalıştığımız yatırımcıların bizden bahsedişleri</h2>
      <p>Anahtar teslim teslim ettiğimiz projelerin sahiplerinden referans cümleler.</p>
    </div>
    <div class="testimonials">
      ${TESTIMONIALS.map(
        (t) => `
        <figure class="testimonial reveal">
          <div class="testimonial__stars">★★★★★</div>
          <blockquote>“${escapeHTML(t.quote)}”</blockquote>
          <figcaption>
            <div class="testimonial__avatar">${escapeHTML(t.name.charAt(0))}</div>
            <div>
              <div class="testimonial__name">${escapeHTML(t.name)}</div>
              <div class="testimonial__role">${escapeHTML(t.role)}</div>
            </div>
          </figcaption>
        </figure>`
      ).join('')}
    </div>
  </div>
</section>`;
}

/* ---------- Brands strip ---------- */
function renderBrands() {
  return `
<section class="brands">
  <div class="container">
    <div class="brands__head reveal">
      <span class="eyebrow">Birlikte Çalıştığımız Kurumlar</span>
      <h2 class="brands__title">Türkiye'nin önde gelen markaları için inşa ettik</h2>
    </div>
    <div class="brands__list">
      ${BRANDS.map(
        (b) => `<div class="brand-chip">${escapeHTML(b)}</div>`
      ).join('')}
    </div>
  </div>
</section>`;
}

/* ---------- FAQ ---------- */
function renderFAQ() {
  return `
<section class="section section--soft">
  <div class="container container--narrow">
    <div class="section-header reveal">
      <span class="eyebrow">Sıkça Sorulan Sorular</span>
      <h2>İnşaat ve müteahhitlik süreçleri hakkında merak edilenler</h2>
    </div>
    <div class="faq">
      ${FAQS.map(
        (f, i) => `
        <div class="faq__item reveal">
          <button class="faq__q" type="button" aria-expanded="${i === 0 ? 'true' : 'false'}">
            <span>${escapeHTML(f.q)}</span>
            <span class="faq__icon" aria-hidden="true"></span>
          </button>
          <div class="faq__a"${i === 0 ? ' style="display:block"' : ''}>
            <p>${escapeHTML(f.a)}</p>
          </div>
        </div>`
      ).join('')}
    </div>
  </div>
</section>

<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  })}</script>
`;
}

/* ---------- Certifications (about) ---------- */
function renderCertifications() {
  const items = [
    { icon: 'building', title: 'ISO 9001 Kalite Yönetimi', text: 'Uluslararası kalite yönetim standartlarına uygun süreç yönetimi.' },
    { icon: 'site', title: 'İSG / İş Sağlığı ve Güvenliği', text: 'OHSAS 18001 / ISO 45001 standartlarında iş güvenliği uygulamaları.' },
    { icon: 'ground', title: 'Çevre Yönetimi', text: 'ISO 14001 çerçevesinde sürdürülebilir, çevreye duyarlı şantiye yönetimi.' },
    { icon: 'handshake', title: 'TÜRKAK Akreditasyonları', text: 'Akredite test, kalibrasyon ve uygunluk belgelendirme süreçleri ile uyumlu çalışıyoruz.' }
  ];
  return `
<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Sertifikalar ve Standartlar</span>
      <h2>Kalite, güvenlik ve çevre standartları</h2>
      <p>İnşaat süreçlerimizi uluslararası standartlara uygun olarak planlıyor ve uyguluyoruz.</p>
    </div>
    <div class="cards">
      ${items
        .map(
          (it) => `
        <div class="service-card reveal" style="cursor:default">
          <div class="service-card__icon">${ICONS[it.icon]}</div>
          <h3 class="service-card__title">${it.title}</h3>
          <p class="service-card__text">${it.text}</p>
        </div>`
        )
        .join('')}
    </div>
  </div>
</section>`;
}

/* ---------- CTA strip ---------- */
function renderCtaStrip(depth = 0) {
  const p = prefixFor(depth);
  return `
<section class="cta-strip">
  <div class="container">
    <div class="cta-strip__inner">
      <div>
        <h2>Bir sonraki projenizi birlikte hayata geçirelim</h2>
        <p>Fizibiliteden anahtar teslime kadar tüm süreçleri profesyonel ekibimizle planlayalım.</p>
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn--primary" href="${p}iletisim.html">Teklif Al</a>
        <a class="btn btn--ghost" href="tel:${SITE.phoneRaw}">${SITE.phone}</a>
      </div>
    </div>
  </div>
</section>
`;
}

/* ============================================================
   PAGES
   ============================================================ */

/* ---------- HOME ---------- */
function pageHome() {
  const heroSlides = [
    img('Bunlar Bof otel Uludağ', '1.jpeg'),
    img('Bodrum gümüşlük vernus villaları', '1.jpeg')
  ];
  const featured = [
    PROJECTS.find((p) => p.slug === 'bof-otel-uludag'),
    PROJECTS.find((p) => p.slug === 'bodrum-gumusluk-vernus-villalari'),
    PROJECTS.find((p) => p.slug === 'quattro-istanbul-serifali-projesi'),
    PROJECTS.find((p) => p.slug === 'bof-plaza-atasehir'),
    PROJECTS.find((p) => p.slug === 'malatya-city-avm-projesi'),
    PROJECTS.find((p) => p.slug === 'balikesir-sisecam-uretim-tesisi')
  ].filter(Boolean);

  const homeServices = SERVICES.slice(0, 6);

  const body = `
${renderHero({
    slides: heroSlides,
    eyebrow: 'Ergenler İnşaat',
    title:
      'İnşaatta <span style="color:var(--color-accent)">güven</span>, mühendislikte mükemmellik',
    subtitle:
      'Konut, villa, otel, plaza ve endüstriyel yapı projelerinde; tasarımdan teslime kadar tüm süreçleri tek elden yürüten profesyonel müteahhitlik hizmeti.',
    ctas: [
      { label: 'Projelerimizi İnceleyin', href: 'projeler.html', style: 'btn--primary' },
      { label: 'Bize Ulaşın', href: 'iletisim.html', style: 'btn--ghost' }
    ]
  })}

<section class="stats" aria-label="Şirket istatistikleri">
  <div class="container">
    <div class="stats__grid">
      <div class="stat"><div class="stat__num">25+</div><div class="stat__label">Yıllık Deneyim</div></div>
      <div class="stat"><div class="stat__num">120+</div><div class="stat__label">Tamamlanan Proje</div></div>
      <div class="stat"><div class="stat__num">15</div><div class="stat__label">Hizmet Alanı</div></div>
      <div class="stat"><div class="stat__num">100%</div><div class="stat__label">Müşteri Memnuniyeti</div></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Hizmetler</span>
      <h2>Profesyonel müteahhitlik hizmetlerimiz</h2>
      <p>Konut projelerinden endüstriyel yapılara, anahtar teslim inşaattan tadilat çözümlerine kadar tüm süreçleri profesyonel ekibimizle yönetiyoruz.</p>
    </div>
    <div class="cards">
      ${homeServices
        .map(
          (s) => `
        <a class="service-card reveal" href="hizmetler/${s.slug}.html">
          <div class="service-card__icon">${ICONS[SERVICE_ICON[s.slug] || 'building']}</div>
          <h3 class="service-card__title">${s.title}</h3>
          <p class="service-card__text">${escapeHTML(s.intro)}</p>
          <span class="service-card__more">Detay ${ICONS.arrow}</span>
        </a>
      `
        )
        .join('')}
    </div>
    <div style="text-align:center;margin-top:48px" class="reveal">
      <a class="btn btn--outline" href="hizmetler.html">Tüm Hizmetler</a>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Öne Çıkan Projeler</span>
      <h2>Tamamlanan ve devam eden projelerimiz</h2>
      <p>Konut, villa, otel, plaza, endüstriyel yapı ve enerji projelerinde imzamızı taşıyan eserlerden bazıları.</p>
    </div>
    <div class="cards">
      ${featured
        .map(
          (pr) => `
        <a class="project-card reveal" href="projeler/${pr.slug}.html" data-project-card data-category="${escapeHTML(pr.category)}">
          <div class="project-card__image" style="background-image:url('${img(pr.folder, pr.images[0])}')"></div>
          <div class="project-card__body">
            <span class="project-card__tag">${escapeHTML(pr.category)}</span>
            <h3 class="project-card__title">${escapeHTML(pr.title)}</h3>
            <p class="project-card__meta">${escapeHTML(pr.location)}</p>
            <span class="project-card__more">Projeyi İncele ${ICONS.arrow}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
    <div style="text-align:center;margin-top:48px" class="reveal">
      <a class="btn btn--outline" href="projeler.html">Tüm Projeler</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="split">
      <div class="split__media reveal">
        <img src="${img('Quattro Istanbul Şerifali projesi', '1.jpeg')}" alt="Ergenler İnşaat referans projesi">
        <div class="split__badge"><strong>${SITE.founded}</strong><span>Kuruluş Yılı</span></div>
      </div>
      <div class="reveal">
        <span class="eyebrow" style="color:var(--color-accent);font-family:var(--font-display);font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-size:.78rem;display:inline-block;margin-bottom:14px;border-bottom:1px solid var(--color-accent);padding-bottom:6px;">Hakkımızda</span>
        <h2>Çeyrek asrı aşan deneyimle Türkiye'nin dört bir yanında</h2>
        <p>Ergenler İnşaat; konut, villa, otel, plaza ve endüstriyel yapı projelerinde anahtar teslim inşaat ve müteahhitlik hizmetleri sunan, mühendislik disiplini ve sahada gösterdiği titizlikle bilinen bir firmadır.</p>
        <ul class="feature-list">
          <li>Anahtar teslim, tek noktadan sorumluluk</li>
          <li>Şeffaf sözleşme, öngörülebilir bütçe</li>
          <li>Saha güvenliği ve kalite denetimi</li>
          <li>Zamanında teslim, sürdürülebilir kalite</li>
        </ul>
        <a class="btn btn--dark" href="hakkimizda.html">Hakkımızda Daha Fazla</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Neden Biz</span>
      <h2>Ergenler İnşaat farkı</h2>
      <p>İşinizi profesyonel ellere emanet etmek için somut nedenler.</p>
    </div>
    <div class="why-grid">
      <div class="why-card reveal">
        <div class="why-card__num">01</div>
        <h3 class="why-card__title">Mühendislik Disiplini</h3>
        <p class="why-card__text">Statik, mekanik ve elektrik projelerinin koordineli yürütülmesi, kalite ve güvenliği garanti eder.</p>
      </div>
      <div class="why-card reveal">
        <div class="why-card__num">02</div>
        <h3 class="why-card__title">Şeffaf Süreç</h3>
        <p class="why-card__text">Sözleşme öncesi, sırası ve sonrasında net bilgi paylaşımı ile öngörülebilir bir süreç sunarız.</p>
      </div>
      <div class="why-card reveal">
        <div class="why-card__num">03</div>
        <h3 class="why-card__title">Zamanında Teslim</h3>
        <p class="why-card__text">Planlı şantiye yönetimi ile sözleşme takvimine sadık kalır, ek maliyet ve gecikmeleri önleriz.</p>
      </div>
      <div class="why-card reveal">
        <div class="why-card__num">04</div>
        <h3 class="why-card__title">Anahtar Teslim Çözüm</h3>
        <p class="why-card__text">Konsept, ruhsat, yapım ve teslim aşamalarını tek bir muhatap üzerinden yürütürüz.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Çalışma Sürecimiz</span>
      <h2>Fikirden teslime; net adımlarla ilerleyen bir süreç</h2>
    </div>
    <div class="process">
      <div class="process__step reveal" data-step="01 — Görüşme">
        <h3>Keşif ve İhtiyaç Analizi</h3>
        <p>Projenizi yerinde inceleyerek ihtiyaçlarınızı detaylı şekilde belirleriz.</p>
      </div>
      <div class="process__step reveal" data-step="02 — Tasarım">
        <h3>Konsept ve Bütçe</h3>
        <p>Mimari, mühendislik ve maliyet çalışmalarıyla projenizi netleştiririz.</p>
      </div>
      <div class="process__step reveal" data-step="03 — Yapım">
        <h3>Şantiye ve Uygulama</h3>
        <p>Sahada deneyimli ekiplerle planlı, denetimli ve güvenli yapım süreci.</p>
      </div>
      <div class="process__step reveal" data-step="04 — Teslim">
        <h3>Test, İskan ve Teslim</h3>
        <p>Tüm sistem testleri, resmi süreçler ve teslim aşamasını tamamlarız.</p>
      </div>
    </div>
  </div>
</section>

${renderTestimonials()}

${renderBrands()}

<section class="section section--soft">
  <div class="container">
    <div class="seo-block">
      <div class="reveal">
        <img src="${img('Bof plaza Ataşehir', '1.jpeg')}" alt="İstanbul inşaat firması Ergenler İnşaat" style="border-radius:var(--radius);box-shadow:var(--shadow-md);width:100%;height:auto;">
      </div>
      <div class="seo-block__text prose reveal">
        <span class="eyebrow" style="color:var(--color-accent);font-family:var(--font-display);font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-size:.78rem;display:inline-block;margin-bottom:14px;border-bottom:1px solid var(--color-accent);padding-bottom:6px;">İnşaat ve Müteahhitlik Hizmetleri</span>
        <h2>İstanbul ve Türkiye genelinde profesyonel inşaat firması</h2>
        <p><strong>Ergenler İnşaat</strong>; konut projeleri, villa inşaatı, ticari yapılar, kaba inşaat, ince inşaat, tadilat ve yenileme, dış cephe uygulamaları, mimari proje yönetimi, anahtar teslim inşaat, kat karşılığı inşaat, çelik ve betonarme yapılar, şantiye yönetimi ile altyapı ve zemin işleri alanlarında bütünleşik hizmet sunar.</p>
        <p>Türkiye'nin önde gelen müteahhit firmaları arasında yer alan ekibimiz; deprem yönetmeliğine uygun mühendislik, kaliteli işçilik ve şeffaf süreç yönetimi ile yatırımınızın değerini en üst seviyede korur.</p>
        <p>Konut, otel, plaza, AVM, üretim tesisi ve GES projelerinde edindiğimiz deneyimle, her ölçekte projeyi profesyonel disiplinle yönetiyoruz.</p>
      </div>
    </div>
  </div>
</section>

${renderCtaStrip(0)}
`;

  return renderHTML({
    depth: 0,
    title: `${SITE.name} | İstanbul İnşaat Firması ve Müteahhitlik Hizmetleri`,
    description:
      `${SITE.name}; konut, villa, otel, plaza ve endüstriyel yapı projelerinde anahtar teslim müteahhitlik hizmetleri sunan, İstanbul merkezli kurumsal bir inşaat firmasıdır.`,
    slug: '',
    body,
    schema: schemaOrganization()
  });
}

/* ---------- ABOUT ---------- */
function pageAbout() {
  const heroSlides = [
    img('Quattro Istanbul Şerifali projesi', '1.jpeg'),
    img('Bof plaza Ataşehir', '1.jpeg')
  ];

  const body = `
${renderHero({
    slides: heroSlides,
    eyebrow: 'Hakkımızda',
    title: 'Türkiye genelinde güvenilir bir müteahhit firma',
    subtitle:
      'Konut, ticari ve endüstriyel projelerde sahip olduğumuz deneyimi; mühendislik disiplini, şeffaf süreç yönetimi ve kaliteli işçilikle birleştiriyoruz.',
    ctas: [
      { label: 'Projelerimiz', href: 'projeler.html', style: 'btn--primary' },
      { label: 'İletişime Geçin', href: 'iletisim.html', style: 'btn--ghost' }
    ]
  })}

${renderBreadcrumb(
    [
      { label: 'Anasayfa', href: 'index.html' },
      { label: 'Hakkımızda', href: 'hakkimizda.html' }
    ],
    0
  )}

<section class="section">
  <div class="container">
    <div class="split">
      <div class="split__media reveal">
        <img src="${img('Bodrum gümüşlük vernus villaları', '1.jpeg')}" alt="Ergenler İnşaat referans projesi">
        <div class="split__badge"><strong>${SITE.founded}</strong><span>Kuruluş Yılı</span></div>
      </div>
      <div class="reveal">
        <span class="eyebrow" style="color:var(--color-accent);font-family:var(--font-display);font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-size:.78rem;display:inline-block;margin-bottom:14px;border-bottom:1px solid var(--color-accent);padding-bottom:6px;">Biz Kimiz</span>
        <h2>İnşaat sektöründe çeyrek asrı aşan kurumsal bir hikaye</h2>
        <p>${SITE.name}; konut, villa, otel, plaza ve endüstriyel yapı projelerinde anahtar teslim inşaat ve müteahhitlik hizmeti sunan, Türkiye genelinde faaliyet gösteren kurumsal bir firmadır.</p>
        <p>Bugüne kadar tamamladığımız onlarca projede; mühendislik disiplinini sahadaki uygulama becerisiyle, modern mimari yaklaşımları kaliteli işçilikle birleştiren bir ekip kurduk.</p>
        <ul class="feature-list">
          <li>Konut, villa, otel, plaza, AVM ve endüstriyel yapı deneyimi</li>
          <li>Şeffaf sözleşme ve öngörülebilir bütçe yaklaşımı</li>
          <li>İş güvenliği, kalite kontrol ve takvim disiplini</li>
          <li>Müşteri odaklı, çözüm üreten profesyonel hizmet</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Misyon & Vizyon</span>
      <h2>Değerlerimizle inşa ediyoruz</h2>
    </div>
    <div class="cards" style="grid-template-columns:repeat(3,1fr)">
      <div class="service-card reveal">
        <div class="service-card__icon">${ICONS.building}</div>
        <h3 class="service-card__title">Misyonumuz</h3>
        <p class="service-card__text">Yatırımcılarımızın projelerini; mühendislik kalitesi, güvenlik ve şeffaflık temelinde, sözleşme takvimine sadık kalarak anahtar teslim biçimde hayata geçirmek.</p>
      </div>
      <div class="service-card reveal">
        <div class="service-card__icon">${ICONS.plan}</div>
        <h3 class="service-card__title">Vizyonumuz</h3>
        <p class="service-card__text">Türkiye'de adını ilk akla gelen, kurumsal ve güvenilir inşaat firmaları arasına yazdırmak; her projede sürdürülebilir kaliteyi standart haline getirmek.</p>
      </div>
      <div class="service-card reveal">
        <div class="service-card__icon">${ICONS.handshake}</div>
        <h3 class="service-card__title">Değerlerimiz</h3>
        <p class="service-card__text">Şeffaflık, mühendislik disiplini, müşteri odaklılık, iş güvenliği ve sürdürülebilirlik; verdiğimiz her kararın temelidir.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Neden Ergenler İnşaat</span>
      <h2>Sizi seçen değil, sizi gerçekten temsil eden bir ekip</h2>
    </div>
    <div class="why-grid">
      <div class="why-card reveal">
        <div class="why-card__num">01</div>
        <h3 class="why-card__title">Bütünleşik Hizmet</h3>
        <p class="why-card__text">Fizibilite, tasarım, ruhsat, yapım ve teslimi tek bir profesyonel ekiple yürütürüz.</p>
      </div>
      <div class="why-card reveal">
        <div class="why-card__num">02</div>
        <h3 class="why-card__title">Şeffaf Bütçe</h3>
        <p class="why-card__text">Net keşif, açık metraj ve düzenli ilerleme raporlarıyla bütçenizi kontrol altında tutarız.</p>
      </div>
      <div class="why-card reveal">
        <div class="why-card__num">03</div>
        <h3 class="why-card__title">Kalite Denetimi</h3>
        <p class="why-card__text">Her aşamada malzeme, işçilik ve mühendislik kontrolleriyle kaliteden ödün vermeyiz.</p>
      </div>
      <div class="why-card reveal">
        <div class="why-card__num">04</div>
        <h3 class="why-card__title">Sürdürülebilirlik</h3>
        <p class="why-card__text">Enerji verimli sistemler ve uzun ömürlü malzemelerle yatırımınızın değerini koruruz.</p>
      </div>
    </div>
  </div>
</section>

${renderCertifications()}

${renderBrands()}

${renderCtaStrip(0)}
`;

  return renderHTML({
    depth: 0,
    title: `Hakkımızda | ${SITE.name} | Kurumsal Müteahhit Firma`,
    description: `${SITE.name} hakkında: konut, villa, otel, plaza ve endüstriyel yapı projelerinde anahtar teslim müteahhitlik hizmetleri sunan kurumsal inşaat firması.`,
    slug: 'hakkimizda',
    body,
    schema:
      schemaOrganization() +
      schemaBreadcrumb([
        { label: 'Anasayfa', href: '' },
        { label: 'Hakkımızda', href: 'hakkimizda.html' }
      ])
  });
}

/* ---------- SERVICES OVERVIEW ---------- */
function pageServices() {
  const heroSlides = [
    img('Bof plaza Ataşehir', '1.jpeg'),
    img('Manisa YG-1 cnc üretim tesisi', '1.jpeg')
  ];

  const body = `
${renderHero({
    slides: heroSlides,
    eyebrow: 'Hizmetlerimiz',
    title: 'Tek elden, uçtan uca inşaat ve müteahhitlik hizmetleri',
    subtitle:
      'Konuttan endüstriyel yapıya kadar her ölçekte projede; mimari, mühendislik ve uygulamayı birlikte yöneten bir profesyonel ekip.',
    ctas: [
      { label: 'Teklif Al', href: 'iletisim.html', style: 'btn--primary' },
      { label: 'Projelerimiz', href: 'projeler.html', style: 'btn--ghost' }
    ]
  })}

${renderBreadcrumb(
    [
      { label: 'Anasayfa', href: 'index.html' },
      { label: 'Hizmetler', href: 'hizmetler.html' }
    ],
    0
  )}

<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Hizmet Alanlarımız</span>
      <h2>Profesyonel inşaat hizmetlerinin tamamı</h2>
      <p>${SITE.name} olarak; konut, ticari ve endüstriyel yapılarda mimari proje yönetiminden anahtar teslim teslime kadar bütünleşik hizmet sunuyoruz.</p>
    </div>
    <div class="cards">
      ${SERVICES.map(
        (s) => `
        <a class="service-card reveal" href="hizmetler/${s.slug}.html">
          <div class="service-card__icon">${ICONS[SERVICE_ICON[s.slug] || 'building']}</div>
          <h3 class="service-card__title">${s.title}</h3>
          <p class="service-card__text">${escapeHTML(s.intro)}</p>
          <span class="service-card__more">Detay ${ICONS.arrow}</span>
        </a>
      `
      ).join('')}
    </div>
  </div>
</section>

${renderFAQ()}

${renderCtaStrip(0)}
`;

  return renderHTML({
    depth: 0,
    title: `Hizmetlerimiz | ${SITE.name} | İnşaat ve Müteahhitlik`,
    description:
      'Konut, villa, ticari, endüstriyel projeler, kaba ve ince inşaat, tadilat, dış cephe, anahtar teslim ve kat karşılığı inşaat hizmetlerinin tamamı tek bir profesyonel firmadan.',
    slug: 'hizmetler',
    body,
    schema:
      schemaOrganization() +
      schemaBreadcrumb([
        { label: 'Anasayfa', href: '' },
        { label: 'Hizmetler', href: 'hizmetler.html' }
      ])
  });
}

/* ---------- SERVICE DETAIL ---------- */
function pageServiceDetail(s) {
  const slides = [img('Bof plaza Ataşehir', '1.jpeg'), img(s.cover.split('/')[0], s.cover.split('/').slice(1).join('/'))];

  const related = s.related
    .map((sl) => SERVICES.find((x) => x.slug === sl))
    .filter(Boolean);

  const relatedProjects = PROJECTS.filter(
    (p) =>
      p.category &&
      (p.category.toLowerCase().includes(s.shortTitle.toLowerCase()) ||
        s.title.toLowerCase().includes(p.category.toLowerCase()))
  ).slice(0, 3);

  const galleryHTML =
    s.gallery && s.gallery.length > 1
      ? `
<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Galeri</span>
      <h2>${escapeHTML(s.title)} uygulamalarımızdan görüntüler</h2>
    </div>
    <div class="gallery ${s.gallery.length === 2 ? 'gallery--2' : ''}" data-gallery>
      ${s.gallery
        .map((g) => {
          const parts = g.split('/');
          const folder = parts[0];
          const file = parts.slice(1).join('/');
          const src = `../${img(folder, file)}`;
          return `<div class="gallery__item" data-full="${src}"><img src="${src}" alt="${escapeHTML(s.title)} - galeri görseli" loading="lazy"></div>`;
        })
        .join('')}
    </div>
  </div>
</section>`
      : `
<section class="section">
  <div class="container">
    <div class="placeholder-area reveal">
      <h1>İÇERİK EKLENECEK ALAN</h1>
      <p>Bu hizmete ait galeri görselleri en kısa sürede yayınlanacaktır.</p>
    </div>
  </div>
</section>`;

  const body = `
${renderHero({
    slides: [`../${slides[0]}`, `../${slides[1]}`],
    eyebrow: 'Hizmet',
    title: escapeHTML(s.title),
    subtitle: escapeHTML(s.intro),
    ctas: [
      { label: 'Teklif Al', href: '../iletisim.html', style: 'btn--primary' },
      { label: 'Tüm Hizmetler', href: '../hizmetler.html', style: 'btn--ghost' }
    ],
    compact: true
  })}

${renderBreadcrumb(
    [
      { label: 'Anasayfa', href: 'index.html' },
      { label: 'Hizmetler', href: 'hizmetler.html' },
      { label: s.title, href: `hizmetler/${s.slug}.html` }
    ],
    1
  )}

<section class="section">
  <div class="container">
    <div class="detail">
      <div class="detail__main prose">
        <h2>${escapeHTML(s.title)} hakkında</h2>
        <p>${escapeHTML(s.intro)}</p>
        <p>${SITE.name} olarak ${escapeHTML(s.title.toLowerCase())} alanında; konuttan ticari yapılara, butik tadilatlardan endüstriyel projelere kadar farklı ölçekte deneyime sahibiz. Her projeyi mühendislik disiplini ve sahada kanıtlanmış bir yapım organizasyonu ile yönetiyoruz.</p>

        <h2>Hizmet kapsamı</h2>
        <ul>
          ${s.scope.map((x) => `<li>${escapeHTML(x)}</li>`).join('')}
        </ul>

        <h2>Bu hizmet neden önemlidir?</h2>
        <p>${escapeHTML(s.why)}</p>

        <h3>Çalışma yaklaşımımız</h3>
        <p>İlk görüşmeden teslime kadar; analiz, planlama, uygulama ve teslim aşamalarını ayrı ayrı belgeleyerek ilerleriz. Sözleşmede tanımlı kapsam ve takvim, projenin standart referansıdır.</p>
      </div>
      <aside class="detail__sidebar">
        <h4>Hizmet Bilgileri</h4>
        <ul>
          <li><span>Kategori</span><span>${escapeHTML(s.shortTitle)}</span></li>
          <li><span>Süreç</span><span>Anahtar Teslim</span></li>
          <li><span>Bölge</span><span>Türkiye Geneli</span></li>
          <li><span>Garanti</span><span>Sözleşmeli</span></li>
        </ul>
        <a class="btn btn--primary" style="width:100%" href="../iletisim.html">Teklif Al</a>
        <p class="form__note" style="margin-top:12px;text-align:center">veya <a href="tel:${SITE.phoneRaw}">${SITE.phone}</a></p>
      </aside>
    </div>
  </div>
</section>

${galleryHTML}

${
  related.length
    ? `
<section class="section section--soft">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">İlgili Hizmetler</span>
      <h2>Sizi ilgilendirebilecek diğer hizmetlerimiz</h2>
    </div>
    <div class="cards">
      ${related
        .map(
          (r) => `
        <a class="service-card reveal" href="${r.slug}.html">
          <div class="service-card__icon">${ICONS[SERVICE_ICON[r.slug] || 'building']}</div>
          <h3 class="service-card__title">${r.title}</h3>
          <p class="service-card__text">${escapeHTML(r.intro)}</p>
          <span class="service-card__more">Detay ${ICONS.arrow}</span>
        </a>
      `
        )
        .join('')}
    </div>
  </div>
</section>`
    : ''
}

${
  relatedProjects.length
    ? `
<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">İlgili Projeler</span>
      <h2>Bu kategorideki uygulamalarımızdan örnekler</h2>
    </div>
    <div class="cards">
      ${relatedProjects
        .map(
          (pr) => `
        <a class="project-card reveal" href="../projeler/${pr.slug}.html">
          <div class="project-card__image" style="background-image:url('../${img(pr.folder, pr.images[0])}')"></div>
          <div class="project-card__body">
            <span class="project-card__tag">${escapeHTML(pr.category)}</span>
            <h3 class="project-card__title">${escapeHTML(pr.title)}</h3>
            <p class="project-card__meta">${escapeHTML(pr.location)}</p>
            <span class="project-card__more">Projeyi İncele ${ICONS.arrow}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </div>
</section>`
    : ''
}

${renderCtaStrip(1)}
`;

  return renderHTML({
    depth: 1,
    title: `${s.metaTitle} | ${SITE.name}`,
    description: s.metaDescription,
    slug: `hizmetler/${s.slug}`,
    body,
    schema:
      schemaOrganization() +
      schemaService(s) +
      schemaBreadcrumb([
        { label: 'Anasayfa', href: '' },
        { label: 'Hizmetler', href: 'hizmetler.html' },
        { label: s.title, href: `hizmetler/${s.slug}.html` }
      ])
  });
}

/* ---------- PROJECTS OVERVIEW ---------- */
function pageProjects() {
  const heroSlides = [
    img('Bunlar Bof otel Uludağ', '2.jpeg'),
    img('Malatya city Avm projesi', '1.jpeg')
  ];

  const categories = Array.from(new Set(PROJECTS.map((p) => p.category))).sort();

  const body = `
${renderHero({
    slides: heroSlides,
    eyebrow: 'Portföyümüz',
    title: 'Tamamlanan ve devam eden projelerimiz',
    subtitle:
      'Konut, villa, otel, plaza, AVM, endüstriyel tesis ve enerji projelerinde imzamızı taşıyan referans çalışmalar.',
    ctas: [
      { label: 'Bize Ulaşın', href: 'iletisim.html', style: 'btn--primary' }
    ]
  })}

${renderBreadcrumb(
    [
      { label: 'Anasayfa', href: 'index.html' },
      { label: 'Projeler', href: 'projeler.html' }
    ],
    0
  )}

<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Tüm Projeler</span>
      <h2>Referans portföyümüz</h2>
      <p>Aşağıdaki listeden kategori seçerek projelerimiz arasında filtreleme yapabilirsiniz.</p>
    </div>
    <div class="filter-bar" data-filter-bar>
      <button class="filter-btn is-active" data-filter="all">Tümü</button>
      ${categories
        .map(
          (c) => `<button class="filter-btn" data-filter="${escapeHTML(c)}">${escapeHTML(c)}</button>`
        )
        .join('')}
    </div>
    <div class="cards">
      ${PROJECTS.map(
        (pr) => `
        <a class="project-card reveal" href="projeler/${pr.slug}.html" data-project-card data-category="${escapeHTML(pr.category)}">
          <div class="project-card__image" style="background-image:url('${img(pr.folder, pr.images[0])}')"></div>
          <div class="project-card__body">
            <span class="project-card__tag">${escapeHTML(pr.category)}</span>
            <h3 class="project-card__title">${escapeHTML(pr.title)}</h3>
            <p class="project-card__meta">${escapeHTML(pr.location)}</p>
            <span class="project-card__more">Projeyi İncele ${ICONS.arrow}</span>
          </div>
        </a>
      `
      ).join('')}
    </div>
  </div>
</section>

${renderCtaStrip(0)}
`;

  return renderHTML({
    depth: 0,
    title: `Projelerimiz | ${SITE.name} | Konut, Otel, Plaza ve Endüstriyel Yapı Referansları`,
    description:
      'Ergenler İnşaat tarafından gerçekleştirilen konut, villa, otel, plaza, AVM, üretim tesisi ve GES projelerinden oluşan referans portföyümüz.',
    slug: 'projeler',
    body,
    schema:
      schemaOrganization() +
      schemaBreadcrumb([
        { label: 'Anasayfa', href: '' },
        { label: 'Projeler', href: 'projeler.html' }
      ])
  });
}

/* ---------- PROJECT DETAIL ---------- */
function pageProjectDetail(p) {
  const cover = img(p.folder, p.images[0]);
  const secondImage = p.images[1] ? img(p.folder, p.images[1]) : cover;

  const galleryImages = p.images.length > 1 ? p.images.slice(1) : [];
  const related = p.related
    .map((sl) => PROJECTS.find((x) => x.slug === sl))
    .filter(Boolean);

  const galleryHTML =
    galleryImages.length
      ? `
<section class="section section--soft">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Proje Galerisi</span>
      <h2>${escapeHTML(p.title)} görselleri</h2>
    </div>
    <div class="gallery ${galleryImages.length === 2 ? 'gallery--2' : ''}" data-gallery>
      ${galleryImages
        .map(
          (g) => {
            const src = `../${img(p.folder, g)}`;
            return `<div class="gallery__item" data-full="${src}"><img src="${src}" alt="${escapeHTML(p.title)} - galeri görseli" loading="lazy"></div>`;
          }
        )
        .join('')}
    </div>
  </div>
</section>`
      : renderProjectHighlights(p, 1);

  const body = `
${renderHero({
    slides: [`../${cover}`, `../${secondImage}`],
    eyebrow: p.category,
    title: escapeHTML(p.title),
    subtitle: `${escapeHTML(p.location)} • ${escapeHTML(p.summary)}`,
    ctas: [
      { label: 'Bize Ulaşın', href: '../iletisim.html', style: 'btn--primary' },
      { label: 'Tüm Projeler', href: '../projeler.html', style: 'btn--ghost' }
    ],
    compact: true
  })}

${renderBreadcrumb(
    [
      { label: 'Anasayfa', href: 'index.html' },
      { label: 'Projeler', href: 'projeler.html' },
      { label: p.title, href: `projeler/${p.slug}.html` }
    ],
    1
  )}

<section class="section">
  <div class="container">
    <div class="detail">
      <div class="detail__main prose">
        <h2>Proje hakkında</h2>
        <p>${escapeHTML(p.description)}</p>

        <h2>Kapsam</h2>
        <ul>
          ${p.scope.map((s) => `<li>${escapeHTML(s)}</li>`).join('')}
        </ul>

        <h2>Teknik notlar</h2>
        <p>Mühendislik tasarımı, malzeme kalitesi ve uygulama disiplini; projenin uzun ömürlü ve sürdürülebilir olmasının temel garantisidir. ${escapeHTML(p.title)} kapsamında tüm imalatlar mühendislik denetimi altında yürütülmüştür.</p>

        <h3>İşbirliği yapabileceğiniz alanlar</h3>
        <p>Benzer ölçekte bir proje planlıyorsanız; fizibilite, tasarım, ruhsat, yapım ve teslim süreçlerinin tamamında profesyonel ekibimizle yanınızdayız.</p>
      </div>
      <aside class="detail__sidebar">
        <h4>Proje Bilgileri</h4>
        <ul>
          <li><span>Kategori</span><span>${escapeHTML(p.category)}</span></li>
          <li><span>Lokasyon</span><span>${escapeHTML(p.location)}</span></li>
          <li><span>Yıl</span><span>${escapeHTML(p.year)}</span></li>
          <li><span>Durum</span><span>Tamamlandı</span></li>
        </ul>
        <a class="btn btn--primary" style="width:100%" href="../iletisim.html">Bize Ulaşın</a>
        <p class="form__note" style="margin-top:12px;text-align:center">veya <a href="tel:${SITE.phoneRaw}">${SITE.phone}</a></p>
      </aside>
    </div>
  </div>
</section>

${galleryHTML}

${
  related.length
    ? `
<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <span class="eyebrow">Benzer Projeler</span>
      <h2>Benzer kategoride tamamlanan projelerimiz</h2>
    </div>
    <div class="cards">
      ${related
        .map(
          (r) => `
        <a class="project-card reveal" href="${r.slug}.html">
          <div class="project-card__image" style="background-image:url('../${img(r.folder, r.images[0])}')"></div>
          <div class="project-card__body">
            <span class="project-card__tag">${escapeHTML(r.category)}</span>
            <h3 class="project-card__title">${escapeHTML(r.title)}</h3>
            <p class="project-card__meta">${escapeHTML(r.location)}</p>
            <span class="project-card__more">Projeyi İncele ${ICONS.arrow}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </div>
</section>`
    : ''
}

${renderCtaStrip(1)}
`;

  return renderHTML({
    depth: 1,
    title: `${p.title} | ${p.category} | ${SITE.name}`,
    description: `${p.title} (${p.location}) projesi hakkında detaylar, kapsam ve görseller. ${p.summary}`,
    slug: `projeler/${p.slug}`,
    body,
    schema:
      schemaOrganization() +
      schemaBreadcrumb([
        { label: 'Anasayfa', href: '' },
        { label: 'Projeler', href: 'projeler.html' },
        { label: p.title, href: `projeler/${p.slug}.html` }
      ])
  });
}

/* ---------- CONTACT ---------- */
function pageContact() {
  const heroSlides = [
    img('Bof palas Ataşehir', 'WhatsApp Image 2025-08-01 at 16.49.56.jpeg'),
    img('Bof plaza Ataşehir', '1.jpeg')
  ];

  const body = `
${renderHero({
    slides: heroSlides,
    eyebrow: 'İletişim',
    title: 'Projeniz için profesyonel bir görüşme',
    subtitle:
      'Konut, ticari veya endüstriyel projeleriniz için bizimle iletişime geçin; size en uygun çözüm için yanıt verelim.',
    ctas: [
      { label: 'WhatsApp', href: `https://wa.me/${SITE.whatsappRaw.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(SITE.whatsappMessage)}`, style: 'btn--primary' },
      { label: 'Hemen Ara', href: `tel:${SITE.phoneRaw}`, style: 'btn--ghost' }
    ],
    compact: true
  })}

${renderBreadcrumb(
    [
      { label: 'Anasayfa', href: 'index.html' },
      { label: 'İletişim', href: 'iletisim.html' }
    ],
    0
  )}

<section class="section">
  <div class="container">
    <div class="contact-grid">
      <div class="reveal">
        <span class="eyebrow" style="color:var(--color-accent);font-family:var(--font-display);font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-size:.78rem;display:inline-block;margin-bottom:14px;border-bottom:1px solid var(--color-accent);padding-bottom:6px;">Bize Ulaşın</span>
        <h2>Profesyonel inşaat çözümleri için iletişim</h2>
        <p>Her projeyi farklı bir mühendislik problemi olarak ele alıyoruz. Bizimle iletişime geçtiğinizde; ihtiyacınızı dinler, en uygun yaklaşımı paylaşırız.</p>

        <div class="contact-info">
          <div class="contact-info__item">
            <div class="contact-info__icon">${ICONS.pin}</div>
            <div>
              <div class="contact-info__label">Adres</div>
              <div class="contact-info__value">${escapeHTML(SITE.address)}</div>
            </div>
          </div>
          <div class="contact-info__item">
            <div class="contact-info__icon">${ICONS.phone}</div>
            <div>
              <div class="contact-info__label">Telefon</div>
              <div class="contact-info__value"><a href="tel:${SITE.phoneRaw}">${SITE.phone}</a></div>
            </div>
          </div>
          <div class="contact-info__item">
            <div class="contact-info__icon">${ICONS.mail}</div>
            <div>
              <div class="contact-info__label">E-posta</div>
              <div class="contact-info__value"><a href="mailto:${SITE.email}">${SITE.email}</a></div>
            </div>
          </div>
          <div class="contact-info__item">
            <div class="contact-info__icon">${ICONS.clock}</div>
            <div>
              <div class="contact-info__label">Çalışma Saatleri</div>
              <div class="contact-info__value">${escapeHTML(SITE.workingHours)}</div>
            </div>
          </div>
        </div>

        <a class="btn btn--primary" style="margin-top:24px" href="https://wa.me/${SITE.whatsappRaw.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(SITE.whatsappMessage)}" target="_blank" rel="noopener">WhatsApp ile Hızlı İletişim</a>
      </div>

      <div class="reveal">
        <span class="eyebrow" style="color:var(--color-accent);font-family:var(--font-display);font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-size:.78rem;display:inline-block;margin-bottom:14px;border-bottom:1px solid var(--color-accent);padding-bottom:6px;">Teklif Formu</span>
        <h2>Projeniz için teklif alın</h2>
        <form class="form" data-contact-form>
          <div class="form__feedback" role="status"></div>
          <div class="form__row">
            <div class="form__field">
              <label for="name">Adınız Soyadınız</label>
              <input type="text" id="name" name="name" required placeholder="Adınız ve soyadınız">
            </div>
            <div class="form__field">
              <label for="phone">Telefon</label>
              <input type="tel" id="phone" name="phone" required placeholder="(0xxx) xxx xx xx">
            </div>
          </div>
          <div class="form__row">
            <div class="form__field">
              <label for="email">E-posta</label>
              <input type="email" id="email" name="email" required placeholder="ornek@eposta.com">
            </div>
            <div class="form__field">
              <label for="service">İlgilendiğiniz Hizmet</label>
              <select id="service" name="service">
                <option value="">Seçiniz</option>
                ${SERVICES.map((s) => `<option value="${escapeHTML(s.title)}">${escapeHTML(s.title)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form__field">
            <label for="message">Mesajınız</label>
            <textarea id="message" name="message" required placeholder="Projeniz hakkında kısa bilgi"></textarea>
          </div>
          <p class="form__note">Bilgileriniz yalnızca teklif sürecimiz için kullanılır.</p>
          <button class="btn btn--primary" type="submit">Teklif Gönder</button>
        </form>
      </div>
    </div>

    <div class="map-wrap" style="margin-top:60px">
      <iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://www.openstreetmap.org/export/embed.html?bbox=29.110%2C40.992%2C29.165%2C41.020&amp;layer=mapnik&amp;marker=41.0060%2C29.1380"
        title="Ergenler İnşaat - Şerifali Mah. Kıble Sk. lokasyon haritası"></iframe>
    </div>
  </div>
</section>

${renderCtaStrip(0)}
`;

  return renderHTML({
    depth: 0,
    title: `İletişim | ${SITE.name} | İnşaat ve Müteahhitlik`,
    description:
      'Ergenler İnşaat ile iletişime geçin. Konut, villa, ticari ve endüstriyel projeleriniz için ücretsiz teklif alın.',
    slug: 'iletisim',
    body,
    schema:
      schemaOrganization() +
      schemaBreadcrumb([
        { label: 'Anasayfa', href: '' },
        { label: 'İletişim', href: 'iletisim.html' }
      ])
  });
}

/* ---------- 404 ---------- */
function page404() {
  const body = `
<section class="notfound">
  <div class="container">
    <h1>404</h1>
    <h2>Aradığınız sayfa bulunamadı</h2>
    <p>Bu sayfa taşınmış, kaldırılmış veya hiç var olmamış olabilir. Aşağıdaki hızlı bağlantılardan devam edebilirsiniz.</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:48px">
      <a class="btn btn--primary" href="index.html">Anasayfaya Dön</a>
      <a class="btn btn--outline" href="iletisim.html">Bize Ulaşın</a>
    </div>

    <div class="notfound__links">
      <div class="notfound__col">
        <h4>Sayfalar</h4>
        <ul>
          <li><a href="index.html">Anasayfa</a></li>
          <li><a href="hakkimizda.html">Hakkımızda</a></li>
          <li><a href="hizmetler.html">Hizmetler</a></li>
          <li><a href="projeler.html">Projeler</a></li>
          <li><a href="iletisim.html">İletişim</a></li>
        </ul>
      </div>
      <div class="notfound__col">
        <h4>Popüler Hizmetler</h4>
        <ul>
          ${SERVICES.slice(0, 6)
            .map((s) => `<li><a href="hizmetler/${s.slug}.html">${s.title}</a></li>`)
            .join('')}
        </ul>
      </div>
      <div class="notfound__col">
        <h4>Öne Çıkan Projeler</h4>
        <ul>
          ${['bof-otel-uludag', 'bodrum-gumusluk-vernus-villalari', 'quattro-istanbul-serifali-projesi', 'malatya-city-avm-projesi', 'bof-plaza-atasehir', 'balikesir-sisecam-uretim-tesisi']
            .map((slug) => {
              const pr = PROJECTS.find((x) => x.slug === slug);
              return pr ? `<li><a href="projeler/${pr.slug}.html">${pr.title}</a></li>` : '';
            })
            .join('')}
        </ul>
      </div>
    </div>
  </div>
</section>
`;
  return renderHTML({
    depth: 0,
    title: `404 - Sayfa Bulunamadı | ${SITE.name}`,
    description: 'Aradığınız sayfa bulunamadı.',
    slug: '404',
    body,
    isLight: true
  });
}

/* ---------- Sitemap + robots ---------- */
function sitemap() {
  const today = new Date().toISOString().split('T')[0];
  const urls = [
    'index.html',
    'hakkimizda.html',
    'hizmetler.html',
    'projeler.html',
    'iletisim.html',
    ...SERVICES.map((s) => `hizmetler/${s.slug}.html`),
    ...PROJECTS.map((p) => `projeler/${p.slug}.html`)
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE.url}/${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${u === 'index.html' ? '1.0' : '0.7'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
}

function robots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml`;
}

/* ============================================================
   RUN
   ============================================================ */
console.log('Generating pages...');

writeFile('index.html', pageHome());
writeFile('hakkimizda.html', pageAbout());
writeFile('hizmetler.html', pageServices());
writeFile('projeler.html', pageProjects());
writeFile('iletisim.html', pageContact());
writeFile('404.html', page404());

SERVICES.forEach((s) => {
  writeFile(`hizmetler/${s.slug}.html`, pageServiceDetail(s));
});

PROJECTS.forEach((p) => {
  writeFile(`projeler/${p.slug}.html`, pageProjectDetail(p));
});

writeFile('sitemap.xml', sitemap());
writeFile('robots.txt', robots());

console.log('\nDone. Generated', 6 + SERVICES.length + PROJECTS.length, 'HTML pages + sitemap.xml + robots.txt');
