/* ============================================================
   Ergenler İnşaat — main.js
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Preloader ---------- */
  window.addEventListener('load', function () {
    const pre = document.querySelector('.preloader');
    if (pre) {
      setTimeout(function () {
        pre.classList.add('is-hidden');
        setTimeout(function () { pre.remove(); }, 600);
      }, 250);
    }
  });

  /* ---------- Header scroll behavior ---------- */
  const header = document.querySelector('.header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 60) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector('.menu-toggle');
  const mobile = document.querySelector('.mobile-menu');
  const backdrop = document.querySelector('.mobile-backdrop');
  const closeBtn = document.querySelector('.mobile-menu__close');

  function openMenu() {
    if (!mobile) return;
    mobile.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-open');
    if (toggle) {
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    if (!mobile) return;
    mobile.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    if (toggle) {
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }
  function toggleMenu() {
    if (!mobile) return;
    if (mobile.classList.contains('is-open')) closeMenu();
    else openMenu();
  }

  if (toggle) toggle.addEventListener('click', toggleMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobile && mobile.classList.contains('is-open')) closeMenu();
  });

  // Submenu accordion
  if (mobile) {
    mobile.querySelectorAll('.mobile-menu__sub-toggle').forEach(function (st) {
      st.addEventListener('click', function () {
        const sub = st.nextElementSibling;
        const isOpen = st.classList.toggle('is-open');
        st.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (sub) sub.classList.toggle('is-open', isOpen);
      });
    });

    // Close menu when navigating to same-page anchor
    mobile.querySelectorAll('a[href]').forEach(function (a) {
      a.addEventListener('click', function () {
        if (a.getAttribute('target') === '_blank') return;
        setTimeout(closeMenu, 50);
      });
    });
  }

  /* ---------- Active nav link detection ---------- */
  function basename(href) {
    if (!href) return '';
    try {
      const u = new URL(href, window.location.href);
      const parts = u.pathname.split('/').filter(Boolean);
      return parts[parts.length - 1] || 'index.html';
    } catch (e) {
      return href.split('/').pop() || 'index.html';
    }
  }
  function pathDir(href) {
    try {
      const u = new URL(href, window.location.href);
      const parts = u.pathname.split('/').filter(Boolean);
      return parts.length > 1 ? parts[parts.length - 2] : '';
    } catch (e) {
      return '';
    }
  }
  const currentBase = basename(window.location.pathname || '/') || 'index.html';
  const currentDir = pathDir(window.location.pathname);

  document.querySelectorAll('.nav__item').forEach(function (item) {
    const link = item.querySelector('.nav__link');
    if (!link) return;
    const linkBase = basename(link.getAttribute('href'));
    if (linkBase === currentBase) {
      link.classList.add('is-active');
    }
    // Service detail pages should also activate the "Hizmetler" parent
    if (item.dataset.nav === 'hizmetler' && currentDir === 'hizmetler') {
      link.classList.add('is-active');
    }
    if (item.dataset.nav === 'projeler' && currentDir === 'projeler') {
      link.classList.add('is-active');
    }
  });

  document.querySelectorAll('.mobile-menu__link').forEach(function (a) {
    const linkBase = basename(a.getAttribute('href'));
    if (linkBase === currentBase) a.classList.add('is-active');
  });

  /* ---------- Hero slider ---------- */
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    const slides = slider.querySelectorAll('.hero__slide');
    const dotsWrap = slider.querySelector('.hero__dots');
    if (!slides.length) return;
    slides[0].classList.add('is-active');
    if (slides.length < 2) return;

    let i = 0;
    const interval = parseInt(slider.dataset.interval || '6500', 10);
    let timer = null;

    if (dotsWrap) {
      slides.forEach(function (_, idx) {
        const b = document.createElement('button');
        b.className = 'hero__dot' + (idx === 0 ? ' is-active' : '');
        b.setAttribute('aria-label', 'Slayt ' + (idx + 1));
        b.addEventListener('click', function () { go(idx); restart(); });
        dotsWrap.appendChild(b);
      });
    }

    function go(n) {
      slides[i].classList.remove('is-active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active');
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.hero__dot').forEach(function (d, idx) {
          d.classList.toggle('is-active', idx === i);
        });
      }
    }
    function next() { go(i + 1); }
    function restart() {
      if (timer) clearInterval(timer);
      timer = setInterval(next, interval);
    }
    timer = setInterval(next, interval);

    // Touch swipe on mobile
    let touchStartX = null;
    slider.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (touchStartX === null) return;
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 50) {
        if (diff < 0) go(i + 1);
        else go(i - 1);
        restart();
      }
      touchStartX = null;
    }, { passive: true });
  });

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Animated stat counters ---------- */
  if ('IntersectionObserver' in window) {
    const statObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        const el = e.target;
        const text = el.textContent.trim();
        const m = text.match(/(\d+)([^\d]*)$/);
        if (!m) return;
        const target = parseInt(m[1], 10);
        const suffix = m[2] || '';
        let cur = 0;
        const steps = 40;
        const inc = Math.max(1, Math.ceil(target / steps));
        const tick = setInterval(function () {
          cur += inc;
          if (cur >= target) { cur = target; clearInterval(tick); }
          el.textContent = cur + suffix;
        }, 28);
        statObs.unobserve(el);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('.stat__num').forEach(function (el) { statObs.observe(el); });
  }

  /* ---------- Project filters ---------- */
  const filterBar = document.querySelector('[data-filter-bar]');
  if (filterBar) {
    const cards = document.querySelectorAll('[data-project-card]');
    filterBar.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterBar.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      const f = btn.dataset.filter;
      cards.forEach(function (c) {
        if (f === 'all' || c.dataset.category === f) c.classList.remove('is-hidden');
        else c.classList.add('is-hidden');
      });
    });
  }

  /* ---------- Lightbox ---------- */
  const galleries = document.querySelectorAll('[data-gallery]');
  if (galleries.length) {
    let lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML =
        '<button class="lightbox__close" aria-label="Kapat">&times;</button>' +
        '<button class="lightbox__prev" aria-label="Önceki">&#8249;</button>' +
        '<button class="lightbox__next" aria-label="Sonraki">&#8250;</button>' +
        '<img alt="">';
      document.body.appendChild(lightbox);
    }
    const lbImg = lightbox.querySelector('img');
    let current = [], idx = 0;

    function open(images, startIdx) {
      current = images; idx = startIdx || 0;
      lbImg.src = current[idx];
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    function prev() { idx = (idx - 1 + current.length) % current.length; lbImg.src = current[idx]; }
    function next() { idx = (idx + 1) % current.length; lbImg.src = current[idx]; }

    lightbox.addEventListener('click', function (e) {
      if (e.target.classList.contains('lightbox__close') || e.target === lightbox) close();
      if (e.target.classList.contains('lightbox__prev')) prev();
      if (e.target.classList.contains('lightbox__next')) next();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    });

    galleries.forEach(function (g) {
      const items = g.querySelectorAll('.gallery__item');
      const images = Array.from(items).map(function (it) {
        return it.dataset.full || it.querySelector('img').src;
      });
      items.forEach(function (it, i) {
        it.addEventListener('click', function () { open(images, i); });
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq__q').forEach(function (q) {
    q.addEventListener('click', function () {
      const a = q.nextElementSibling;
      const open = q.getAttribute('aria-expanded') === 'true';
      // Close siblings within same .faq
      const root = q.closest('.faq');
      if (root) {
        root.querySelectorAll('.faq__q').forEach(function (other) {
          if (other !== q) {
            other.setAttribute('aria-expanded', 'false');
            if (other.nextElementSibling) other.nextElementSibling.style.display = 'none';
          }
        });
      }
      q.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (a) a.style.display = open ? 'none' : 'block';
    });
  });

  /* ---------- Scroll to top ---------- */
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 420) scrollBtn.classList.add('is-visible');
      else scrollBtn.classList.remove('is-visible');
    }, { passive: true });
    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Contact form ---------- */
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const fb = form.querySelector('.form__feedback');
      if (fb) {
        fb.classList.add('is-visible');
        fb.textContent = 'Talebiniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.';
      }
      form.reset();
      setTimeout(function () { if (fb) fb.classList.remove('is-visible'); }, 6000);
    });
  }

  /* ---------- Year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
