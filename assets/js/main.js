/* ==========================================================================
   UGC Estudio — Lógica del sitio (JavaScript vanilla, sin dependencias)
   --------------------------------------------------------------------------
   Todo el contenido se lee desde config.js (window.SITE_CONFIG). Este archivo
   renderiza las secciones e implementa las interacciones:

   01. Utilidades
   02. Iconos SVG
   03. WhatsApp, avisos y estado compartido
   04. Cabecera y menú móvil
   05. Hero
   06. Portafolio (filtros, tarjetas y vista previa)
   07. Servicios, proceso, precios, FAQ, contacto y pie
   08. Visor de video (lightbox)
   09. Scroll, navegación activa, revelado y SEO estructurado
   10. Inicialización
   ========================================================================== */

(() => {
  'use strict';

  const CFG = window.SITE_CONFIG;
  if (!CFG) {
    console.error('[UGC] No se encontró config.js. Revisa que exista y no tenga errores de sintaxis.');
    return;
  }

  /* ========================================================================
     01. Utilidades
     ======================================================================== */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad2 = (n) => String(n).padStart(2, '0');
  const motionOK = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const hoverOK = window.matchMedia('(hover: hover) and (pointer: fine)');

  /**
   * Crea un elemento DOM de forma segura (sin innerHTML para datos de config).
   * h('a', { class: 'btn', href: '#', text: 'Hola' }, hijo1, hijo2)
   */
  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'dataset') {
          for (const [dk, dv] of Object.entries(v)) {
            if (dv != null && dv !== false) el.dataset[dk] = dv;
          }
        } else if (k === 'style' && typeof v === 'object') {
          for (const [sk, sv] of Object.entries(v)) {
            if (sk.startsWith('--')) el.style.setProperty(sk, sv);
            else el.style[sk] = sv;
          }
        } else if (k === 'attrs' && typeof v === 'object') {
          for (const [ak, av] of Object.entries(v)) {
            if (av === true) el.setAttribute(ak, '');
            else if (av !== false && av != null) el.setAttribute(ak, av);
          }
        } else if (k.startsWith('on') && typeof v === 'function') {
          el.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (!k.includes('-') && !k.startsWith('aria') && k in el) {
          try { el[k] = v; } catch (_) { el.setAttribute(k, v); }
        } else {
          el.setAttribute(k, v === true ? '' : v);
        }
      }
    }
    appendChildren(el, children);
    return el;
  }

  function appendChildren(el, children) {
    for (const child of children.flat(Infinity)) {
      if (child == null || child === false) continue;
      el.append(child.nodeType ? child : document.createTextNode(String(child)));
    }
  }

  const setInert = (el, on) => {
    if (!el) return;
    if (on) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  };

  /* ========================================================================
     02. Iconos SVG (constantes propias del proyecto)
     ======================================================================== */
  const WHATSAPP_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';

  const ICONS = {
    whatsapp: `<svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="${WHATSAPP_PATH}"/></svg>`,
    play: '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.6 4.9v14.2a.7.7 0 0 0 1.07.6l11.3-7.1a.7.7 0 0 0 0-1.2L8.67 4.3a.7.7 0 0 0-1.07.6Z"/></svg>',
    expand: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M9.5 4.5h-5v5M14.5 4.5h5v5M9.5 19.5h-5v-5M14.5 19.5h5v-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg class="icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M2.8 8.4l3.4 3.4 7-8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowUp: '<svg class="icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /** Devuelve un nodo SVG a partir de una constante propia. */
  function icon(name) {
    const tpl = document.createElement('template');
    tpl.innerHTML = ICONS[name] || '';
    return tpl.content.firstElementChild;
  }

  /* ========================================================================
     03. WhatsApp, avisos y estado compartido
     ======================================================================== */
  const waNumber = String((CFG.whatsapp && CFG.whatsapp.number) || '').replace(/\D/g, '');
  const durations = {}; // duración real leída de cada MP4 (id → "mm:ss")

  const lb = { root: null, video: null, current: null, lastFocus: null, open: false, token: 0 };
  const menu = { el: null, btn: null, open: false, timer: null };
  let heroVideos = [];

  function getCategory(id) {
    const list = (CFG.portfolio && CFG.portfolio.categories) || [];
    return list.find((c) => c.id === id) || { id, name: id || '' };
  }

  function getItem(id) {
    const items = (CFG.portfolio && CFG.portfolio.items) || [];
    return items.find((it) => it.id === id) || null;
  }

  function formatSeconds(sec) {
    if (!isFinite(sec) || sec <= 0) return '';
    const s = Math.round(sec);
    return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
  }

  function normalizeDuration(value) {
    if (typeof value === 'number') return formatSeconds(value);
    if (typeof value === 'string') {
      const t = value.trim();
      if (/^\d+(\.\d+)?$/.test(t)) return formatSeconds(parseFloat(t));
      return t;
    }
    return '';
  }

  function getDuration(item) {
    return durations[item.id] || normalizeDuration(item.duration) || '';
  }

  function formatPrice(plan) {
    try {
      return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: plan.currency || 'CLP',
        maximumFractionDigits: 0
      }).format(plan.price);
    } catch (_) {
      return '$' + plan.price;
    }
  }

  function buildMessage(key, vars = {}) {
    const wa = CFG.whatsapp || {};
    const messages = wa.messages || {};
    const tpl = messages[key] || wa.message || messages.general || '';
    return String(tpl).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  }

  function waUrl(key, vars) {
    if (!waNumber) return null;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(buildMessage(key, vars))}`;
  }

  /** Configura un enlace de WhatsApp. Si no hay número, muestra un aviso al pulsarlo. */
  function setWa(el, key, vars) {
    el.dataset.wa = key;
    const url = waUrl(key, vars);
    if (url) {
      el.dataset.waUrl = url;
      el.href = url;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    } else {
      delete el.dataset.waUrl;
      el.removeAttribute('target');
      el.removeAttribute('rel');
      el.href = '#';
    }
    return el;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4500);
  }

  /* ========================================================================
     04. Cabecera y menú móvil
     ======================================================================== */
  function syncMeta() {
    const seo = CFG.seo || {};
    if (seo.title) document.title = seo.title;
    const set = (sel, attr, val) => {
      const el = $(sel);
      if (el && val) el.setAttribute(attr, val);
    };
    set('meta[name="description"]', 'content', seo.description);
    set('meta[property="og:title"]', 'content', seo.title);
    set('meta[property="og:description"]', 'content', seo.description);
    set('meta[property="og:site_name"]', 'content', CFG.brand.name);
    set('meta[name="twitter:title"]', 'content', seo.title);
    set('meta[name="twitter:description"]', 'content', seo.description);
    if (seo.locale) document.documentElement.lang = seo.locale.replace('_', '-');

    // Si se configuró la URL pública (seo.siteUrl), se agregan canonical y URLs absolutas
    if (seo.siteUrl) {
      const base = String(seo.siteUrl).replace(/\/+$/, '') + '/';
      const abs = (u) => (/^https?:\/\//i.test(u) ? u : base + String(u || '').replace(/^\/+/, ''));
      let canonical = $('link[rel="canonical"]');
      if (!canonical) {
        canonical = h('link', { rel: 'canonical' });
        document.head.append(canonical);
      }
      canonical.href = base;
      let ogUrl = $('meta[property="og:url"]');
      if (!ogUrl) {
        ogUrl = h('meta', { property: 'og:url' });
        document.head.append(ogUrl);
      }
      ogUrl.setAttribute('content', base);
      const ogImage = $('meta[property="og:image"]');
      if (ogImage) ogImage.setAttribute('content', abs(ogImage.getAttribute('content')));
      const twImage = $('meta[name="twitter:image"]');
      if (twImage) twImage.setAttribute('content', abs(twImage.getAttribute('content')));
    }
  }

  function buildBrand(tag = 'a', className = 'brand') {
    return h(tag, { class: className, href: '#inicio', attrs: { 'aria-label': `${CFG.brand.name} — Inicio` } },
      h('span', { class: 'brand__name', text: CFG.brand.name }),
      h('span', { class: 'brand__dot', attrs: { 'aria-hidden': 'true' } })
    );
  }

  function renderHeader() {
    syncMeta();

    const brand = $('#brand');
    brand.setAttribute('aria-label', `${CFG.brand.name} — Inicio`);
    appendChildren(brand, [
      h('span', { class: 'brand__name', text: CFG.brand.name }),
      h('span', { class: 'brand__dot', attrs: { 'aria-hidden': 'true' } })
    ]);

    const navList = $('#nav-list');
    (CFG.nav || []).forEach((item) => {
      navList.append(h('li', {}, h('a', { class: 'nav__link', href: item.href, text: item.label })));
    });

    const cta = $('#header-cta');
    cta.textContent = CFG.navCta || 'Hablemos';
    setWa(cta, 'general');
  }

  function renderMobileMenu() {
    const el = $('#mobile-menu');
    const inner = h('div', { class: 'mobile-menu__inner container' });
    const list = h('ul', { class: 'mobile-menu__list' });

    (CFG.nav || []).forEach((item, i) => {
      list.append(h('li', { class: 'mobile-menu__item', style: { '--i': i } },
        h('a', { class: 'mobile-menu__link', href: item.href },
          h('span', { class: 'mobile-menu__num', attrs: { 'aria-hidden': 'true' }, text: pad2(i + 1) }),
          h('span', { text: item.label })
        )
      ));
    });

    const cta = setWa(h('a', { class: 'btn btn--signal btn--lg mobile-menu__cta', href: '#' }), 'general');
    cta.append(icon('whatsapp'), h('span', { text: `${CFG.navCta || 'Hablemos'} por WhatsApp` }));

    const foot = h('div', { class: 'mobile-menu__foot' },
      h('p', { class: 'mobile-menu__note', text: CFG.brand.descriptor || '' }),
      cta
    );

    inner.append(h('nav', { attrs: { 'aria-label': 'Navegación móvil' } }, list), foot);
    el.append(inner);
  }

  function setupMobileMenu() {
    menu.el = $('#mobile-menu');
    menu.btn = $('#menu-toggle');
    if (!menu.el || !menu.btn) return;

    menu.btn.addEventListener('click', () => (menu.open ? closeMobileMenu() : openMobileMenu()));

    // Cerrar al pulsar cualquier enlace del menú
    menu.el.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMobileMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (!menu.open) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMobileMenu();
        menu.btn.focus();
      } else if (e.key === 'Tab') {
        trapMenuFocus(e);
      }
    });

    window.addEventListener('resize', () => {
      if (menu.open && window.innerWidth >= 980) closeMobileMenu(true);
    });
  }

  function openMobileMenu() {
    if (menu.open) return;
    menu.open = true;
    clearTimeout(menu.timer);
    menu.el.classList.remove('is-closing');
    menu.el.hidden = false;

    const header = $('#site-header');
    header.classList.remove('is-hidden');
    header.classList.add('is-menu-open');

    menu.btn.setAttribute('aria-expanded', 'true');
    menu.btn.setAttribute('aria-label', (CFG.ui && CFG.ui.menuClose) || 'Cerrar menú');
    lockScroll(true);
    syncInert();

    const first = $('.mobile-menu__link', menu.el);
    if (first) requestAnimationFrame(() => first.focus({ preventScroll: true }));
  }

  function closeMobileMenu(instant = false) {
    if (!menu.open) return;
    menu.open = false;
    clearTimeout(menu.timer);

    $('#site-header').classList.remove('is-menu-open');
    menu.btn.setAttribute('aria-expanded', 'false');
    menu.btn.setAttribute('aria-label', (CFG.ui && CFG.ui.menuOpen) || 'Abrir menú');
    menu.el.classList.remove('is-closing');
    lockScroll(false);
    syncInert();

    const finish = () => {
      if (menu.open) return;
      menu.el.hidden = true;
      menu.el.classList.remove('is-closing');
    };
    if (instant || !motionOK.matches) {
      finish();
    } else {
      menu.el.classList.add('is-closing');
      menu.timer = setTimeout(finish, 320);
    }
  }

  function trapMenuFocus(e) {
    const focusables = [$('#brand'), menu.btn, ...$$('a[href], button', menu.el)].filter((el) => el && !el.hidden);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !focusables.includes(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !focusables.includes(active))) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ========================================================================
     05. Hero
     ======================================================================== */
  function heroTileLabel(item, cat, dur) {
    const base = `Abrir video: ${item.title || cat.name}${item.demo ? ' (demostración)' : ''}`;
    return dur ? `${base} — ${dur}` : base;
  }

  function buildHeroTile(item) {
    const cat = getCategory(item.category);
    const dur = getDuration(item);

    const video = h('video', {
      class: 'hero-tile__video',
      muted: true, loop: true, playsInline: true, preload: 'metadata',
      poster: item.poster || '',
      attrs: { tabindex: '-1', 'aria-hidden': 'true', disablepictureinpicture: '' }
    });
    if (item.src) video.append(h('source', { src: item.src, type: 'video/mp4' }));

    const btn = h('button', {
      class: 'hero-tile', type: 'button',
      dataset: { project: item.id },
      attrs: { 'aria-label': heroTileLabel(item, cat, dur) }
    },
      video,
      item.demo ? h('span', { class: 'tile-badge', text: 'Demo' }) : null,
      h('span', { class: 'hero-tile__expand', attrs: { 'aria-hidden': 'true' } }, icon('expand')),
      h('span', { class: 'hero-tile__foot' },
        h('span', { class: 'hero-tile__cat', text: item.shortTitle || item.title || cat.name }),
        h('span', { class: 'hero-tile__dur', text: dur })
      )
    );

    // Sincroniza la duración real cuando el navegador lee los metadatos del MP4
    video.addEventListener('loadedmetadata', () => onVideoMetadata(item, video));
    return btn;
  }

  function renderHero() {
    const hero = CFG.hero || {};

    $('#hero-real').textContent = hero.line1 || '';
    $('#hero-virtual').textContent = hero.line2 || '';
    $('#hero-subtitle').textContent = hero.subtitle || '';
    $('#hero-caption').textContent = hero.caption || '';

    const actions = $('#hero-actions');
    actions.append(
      h('a', { class: 'btn btn--ink btn--lg', href: '#portafolio', text: hero.primaryCta || 'Ver nuestros trabajos' }),
      setWa(h('a', { class: 'btn btn--ghost btn--lg', href: '#' }, icon('whatsapp'), h('span', { text: hero.secondaryCta || 'Solicitar presupuesto' })), 'hero')
    );

    // Piezas destacadas en la portada (máximo 3)
    const tiles = $('#hero-tiles');
    const featured = (hero.featured || []).map(getItem).filter(Boolean).slice(0, 3);
    featured.forEach((item) => tiles.append(buildHeroTile(item)));

    // Índice de categorías: lleva al portafolio y aplica el filtro
    const index = $('#hero-index');
    ((CFG.portfolio && CFG.portfolio.categories) || []).forEach((cat, i) => {
      index.append(h('a', { class: 'hero__index-link', href: '#portafolio', dataset: { filterLink: cat.id } },
        h('span', { class: 'hero__index-num', attrs: { 'aria-hidden': 'true' }, text: pad2(i + 1) }),
        h('span', { text: cat.name })
      ));
    });
  }

  function isInViewport(el, ratio = 0.15) {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    return visible > 0 && visible >= Math.min(r.height, vh) * ratio;
  }

  function attemptPlay(video) {
    try {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) { /* el póster permanece visible */ }
  }

  function setupHeroVideos() {
    heroVideos = $$('.hero-tile__video');
    if (!heroVideos.length) return;
    heroVideos.forEach((v) => { v.muted = true; });

    // Con "reducir movimiento" solo se muestran los pósters
    if (!motionOK.matches) return;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (entry.isIntersecting && !document.hidden && !lb.open && !menu.open) attemptPlay(v);
          else v.pause();
        });
      }, { threshold: 0.2 });
      heroVideos.forEach((v) => io.observe(v));
    } else {
      heroVideos.forEach((v) => { if (!document.hidden) attemptPlay(v); });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        heroVideos.forEach((v) => v.pause());
      } else if (!lb.open && !menu.open && motionOK.matches) {
        heroVideos.forEach((v) => { if (isInViewport(v, 0.2)) attemptPlay(v); });
      }
    });
  }

  function pauseHeroVideos() { heroVideos.forEach((v) => v.pause()); }

  function resumeHeroVideos() {
    if (!motionOK.matches || lb.open || menu.open) return;
    heroVideos.forEach((v) => { if (isInViewport(v, 0.2)) attemptPlay(v); });
  }

  /* ========================================================================
     06. Portafolio
     ======================================================================== */
  let activeFilter = 'all';

  function openLabel(item) {
    const cat = getCategory(item.category);
    const labels = (CFG.portfolio && CFG.portfolio.labels) || {};
    const dur = getDuration(item);
    return `${labels.play || 'Ver video'}: ${item.title || cat.name}${item.demo ? ' (demo)' : ''}${dur ? ' — ' + dur : ''}`;
  }

  function buildReel(item, index) {
    const cat = getCategory(item.category);
    const labels = (CFG.portfolio && CFG.portfolio.labels) || {};
    const dur = getDuration(item);

    const video = h('video', {
      class: 'reel__video',
      muted: true, loop: true, playsInline: true, preload: 'metadata',
      poster: item.poster || '',
      attrs: { tabindex: '-1', 'aria-hidden': 'true', disablepictureinpicture: '' }
    });
    if (item.src) video.append(h('source', { src: item.src, type: 'video/mp4' }));
    video.addEventListener('loadedmetadata', () => onVideoMetadata(item, video));

    const openBtn = h('button', {
      class: 'reel__open', type: 'button',
      dataset: { openProject: item.id },
      attrs: { 'aria-label': openLabel(item) }
    }, h('span', { class: 'reel__play', attrs: { 'aria-hidden': 'true' } },
      icon('play'),
      h('span', { class: 'reel__play-text', text: labels.play || 'Ver video' })
    ));

    return h('article', {
      class: 'reel',
      dataset: { id: item.id, category: item.category, demo: item.demo ? 'true' : 'false' },
      style: { '--i': Math.min(index, 8) }
    },
      h('div', { class: 'reel__media' },
        video,
        item.demo ? h('span', { class: 'tile-badge', text: 'Demo' }) : null,
        h('span', { class: 'reel__progress', attrs: { 'aria-hidden': 'true' } }),
        h('span', { class: 'reel__duration', text: dur }),
        openBtn
      ),
      h('div', { class: 'reel__info' },
        h('p', { class: 'reel__kicker', text: cat.name }),
        h('h3', { class: 'reel__title', text: item.title || cat.name }),
        h('p', { class: 'reel__desc', text: item.description || '' })
      )
    );
  }

  /** Se ejecuta cuando el navegador conoce la duración real del MP4. */
  function onVideoMetadata(item, video) {
    const text = formatSeconds(video.duration);
    if (!text || durations[item.id] === text) return;
    durations[item.id] = text;
    refreshDurationUI(item.id);
  }

  function refreshDurationUI(itemId) {
    const item = getItem(itemId);
    if (!item) return;
    const dur = getDuration(item);

    $$('.reel').forEach((card) => {
      if (card.dataset.id !== itemId) return;
      const d = $('.reel__duration', card);
      if (d) d.textContent = dur;
      const btn = $('.reel__open', card);
      if (btn) btn.setAttribute('aria-label', openLabel(item));
    });

    $$('.hero-tile').forEach((tile) => {
      if (tile.dataset.project !== itemId) return;
      const d = $('.hero-tile__dur', tile);
      if (d) d.textContent = dur;
      tile.setAttribute('aria-label', heroTileLabel(item, getCategory(item.category), dur));
    });

    if (lb.open && lb.current && lb.current.id === itemId) {
      const d = $('#lightbox-duration');
      if (d) d.textContent = dur;
    }
  }

  function renderPortfolio() {
    const p = CFG.portfolio || {};
    const items = p.items || [];
    const categories = p.categories || [];

    // Encabezado
    const head = $('#portfolio-head');
    head.dataset.reveal = '';
    head.append(
      h('h2', { class: 'section-head__title', id: 'portfolio-title', text: p.heading || 'Portafolio' }),
      h('p', { class: 'section-head__lede', text: p.lede || '' })
    );

    // Barra de filtros + contador
    const bar = $('#portfolio-bar');
    const filters = h('div', { class: 'filters', attrs: { role: 'group', 'aria-label': 'Filtrar portafolio por categoría' } });
    const mkFilter = (id, label) => h('button', {
      class: 'filter', type: 'button', dataset: { filter: id }, attrs: { 'aria-pressed': 'false' }, text: label
    });
    filters.append(mkFilter('all', p.allLabel || 'Todos'));
    categories.forEach((cat) => filters.append(mkFilter(cat.id, cat.name)));
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter');
      if (btn) applyFilter(btn.dataset.filter, { animate: true });
    });
    bar.append(filters, h('p', { class: 'portfolio__count', id: 'portfolio-count', attrs: { 'aria-live': 'polite' } }));

    // Aviso de piezas demo
    const notice = $('#portfolio-notice');
    notice.textContent = p.demoNotice || '';

    // Rejilla de videos
    const grid = $('#portfolio-grid');
    items.forEach((item, i) => grid.append(buildReel(item, i)));

    const empty = $('#portfolio-empty');
    empty.textContent = p.emptyMessage || 'Todavía no hay piezas en esta categoría.';

    applyFilter('all', { animate: false });

    // Enlaces de categorías fuera del portafolio (índice del hero y pie de página).
    // No se hace preventDefault: el enlace lleva a #portafolio de forma nativa.
    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-filter-link]');
      if (!link) return;
      applyFilter(link.dataset.filterLink, { animate: true });
    });
  }

  function applyFilter(id, { animate = true } = {}) {
    const p = CFG.portfolio || {};
    const categories = p.categories || [];
    const known = id === 'all' || categories.some((c) => c.id === id);
    activeFilter = known ? id : 'all';

    $$('.filter').forEach((btn) => {
      const on = btn.dataset.filter === activeFilter;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    let visible = 0;
    let demoVisible = false;
    $$('.reel').forEach((card) => {
      const show = activeFilter === 'all' || card.dataset.category === activeFilter;
      card.hidden = !show;
      card.classList.remove('is-entering');
      if (!show) {
        stopPreview(card);
        return;
      }
      if (card.dataset.demo === 'true') demoVisible = true;
      card.style.setProperty('--i', Math.min(visible, 8));
      if (animate && motionOK.matches) {
        void card.offsetWidth; // reinicia la animación de entrada
        card.classList.add('is-entering');
      }
      visible++;
    });

    const count = $('#portfolio-count');
    if (count) count.textContent = `${visible} ${visible === 1 ? 'pieza' : 'piezas'}`;

    const empty = $('#portfolio-empty');
    if (empty) empty.hidden = visible !== 0;

    const notice = $('#portfolio-notice');
    if (notice) {
      const text = p.demoNotice || '';
      notice.textContent = text;
      notice.hidden = !(demoVisible && text);
    }
  }

  /* --- Vista previa de las tarjetas al pasar el cursor --- */
  function startPreview(card) {
    if (!hoverOK.matches || !motionOK.matches || lb.open || menu.open) return;
    const video = $('.reel__video', card);
    if (!video) return;
    card.classList.add('is-previewing');
    if (video.preload !== 'auto') video.preload = 'auto';
    attemptPlay(video);

    const progress = $('.reel__progress', card);
    cancelAnimationFrame(card._raf);
    const tick = () => {
      if (!card.classList.contains('is-previewing')) return;
      const d = video.duration;
      if (progress) progress.style.setProperty('--p', isFinite(d) && d > 0 ? (video.currentTime / d).toFixed(4) : 0);
      card._raf = requestAnimationFrame(tick);
    };
    card._raf = requestAnimationFrame(tick);
  }

  function stopPreview(card) {
    if (!card) return;
    const was = card.classList.contains('is-previewing');
    card.classList.remove('is-previewing');
    cancelAnimationFrame(card._raf);
    const progress = $('.reel__progress', card);
    if (progress) progress.style.setProperty('--p', 0);
    if (!was) return;
    const video = $('.reel__video', card);
    if (video) {
      video.pause();
      try { video.currentTime = 0; } catch (_) { /* sin metadatos aún */ }
    }
  }

  function stopAllPreviews() { $$('.reel.is-previewing').forEach(stopPreview); }

  function setupReelPreview() {
    $$('.reel').forEach((card) => {
      card.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        startPreview(card);
      });
      card.addEventListener('pointerleave', () => stopPreview(card));
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAllPreviews();
    });
  }

  /* ========================================================================
     07. Servicios, proceso, precios, FAQ, contacto y pie de página
     ======================================================================== */
  function buildSectionHead(mount, id, heading, lede) {
    mount.dataset.reveal = '';
    mount.append(
      h('h2', { class: 'section-head__title', id, text: heading || '' }),
      h('p', { class: 'section-head__lede', text: lede || '' })
    );
  }

  function renderServices() {
    const s = CFG.services || {};
    buildSectionHead($('#services-head'), 'services-title', s.heading, s.lede);
    const list = $('#services-list');
    (s.items || []).forEach((item, i) => {
      list.append(h('li', {
        class: 'service',
        dataset: { reveal: '' },
        style: { '--d': `${(i % 5) * 60}ms` }
      },
        h('h3', { class: 'service__title', text: item.title }),
        h('p', { class: 'service__text', text: item.text })
      ));
    });
  }

  function renderProcess() {
    const pr = CFG.process || {};
    buildSectionHead($('#process-head'), 'process-title', pr.heading, pr.lede);
    const steps = $('#process-steps');
    (pr.steps || []).forEach((step, i) => {
      steps.append(h('li', {
        class: 'step',
        dataset: { reveal: '' },
        style: { '--d': `${(i % 4) * 90}ms` }
      },
        h('span', { class: 'step__num', attrs: { 'aria-hidden': 'true' }, text: pad2(i + 1) }),
        h('h3', { class: 'step__title', text: step.title }),
        h('p', { class: 'step__text', text: step.text })
      ));
    });
  }

  function renderPricing() {
    const pr = CFG.pricing || {};
    buildSectionHead($('#pricing-head'), 'pricing-title', pr.heading, pr.lede);

    const wrap = $('#plans');
    (pr.plans || []).forEach((plan, i) => {
      const priceText = formatPrice(plan);
      const currency = plan.currency || 'CLP';

      const cta = setWa(h('a', {
        class: 'btn plan__cta ' + (plan.featured ? 'btn--signal' : 'btn--ghost'),
        href: '#'
      }, h('span', { text: String(pr.ctaLabel || 'Contratar {plan}').replace('{plan}', plan.name) })), 'plan', {
        plan: plan.name,
        price: `${priceText} ${currency}`
      });

      const head = h('div', { class: 'plan__head' },
        h('div', {},
          h('h3', { class: 'plan__name', text: plan.name }),
          plan.tagline ? h('p', { class: 'plan__tagline', text: plan.tagline }) : null
        ),
        plan.featured && plan.badge ? h('span', { class: 'plan__badge', text: plan.badge }) : null
      );

      const features = h('ul', { class: 'plan__features' },
        (plan.features || []).map((f) => h('li', {}, icon('check'), h('span', { text: f })))
      );

      wrap.append(h('article', {
        class: 'plan' + (plan.featured ? ' plan--featured' : ''),
        dataset: { plan: plan.id, reveal: '' },
        style: { '--d': `${i * 110}ms` }
      },
        head,
        h('p', { class: 'plan__price' },
          h('span', { class: 'plan__amount', text: priceText }),
          h('span', { class: 'plan__currency', text: currency })
        ),
        features,
        cta
      ));
    });

    const foot = $('#pricing-foot');
    if (pr.note) foot.append(h('p', { class: 'pricing__note', text: pr.note }));
    if (pr.closing) {
      foot.append(setWa(h('a', { class: 'pricing__closing', href: '#' }, icon('whatsapp'), h('span', { text: pr.closing })), 'faq'));
    }
  }

  function renderFaq() {
    const f = CFG.faq || {};
    buildSectionHead($('#faq-head'), 'faq-title', f.heading, f.lede);

    const aside = $('#faq-aside');
    if (f.asideText) aside.append(h('p', { class: 'faq__contact-text', text: f.asideText }));
    if (f.asideCta) {
      aside.append(setWa(h('a', { class: 'link-underline', href: '#' }, h('span', { text: f.asideCta })), 'faq'));
    }

    const list = $('#faq-list');
    (f.items || []).forEach((item, i) => {
      const triggerId = `faq-trigger-${i}`;
      const panelId = `faq-panel-${i}`;

      const trigger = h('button', {
        class: 'faq-item__trigger', type: 'button', id: triggerId,
        attrs: { 'aria-expanded': 'false', 'aria-controls': panelId }
      },
        h('span', { class: 'faq-item__q', text: item.q }),
        h('span', { class: 'faq-item__icon', attrs: { 'aria-hidden': 'true' } })
      );

      const panel = h('div', {
        class: 'faq-item__panel', id: panelId,
        attrs: { role: 'region', 'aria-labelledby': triggerId }
      }, h('div', { class: 'faq-item__inner' }, h('p', { class: 'faq-item__a', text: item.a })));

      list.append(h('div', {
        class: 'faq-item',
        dataset: { reveal: '' },
        style: { '--d': `${(i % 6) * 45}ms` }
      }, h('h3', { class: 'faq-item__heading' }, trigger), panel));
    });

    // La primera pregunta queda abierta por defecto
    const first = $('.faq-item', list);
    if (first) setFaqOpen(first, true);

    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-item__trigger');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const willOpen = !item.classList.contains('is-open');
      $$('.faq-item', list).forEach((it) => { if (it !== item) setFaqOpen(it, false); });
      setFaqOpen(item, willOpen);
    });
  }

  function setFaqOpen(item, open) {
    item.classList.toggle('is-open', open);
    const btn = $('.faq-item__trigger', item);
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function renderContact() {
    const c = CFG.contact || {};
    $('#contact-line1').textContent = c.line1 || '';
    $('#contact-line2').textContent = c.line2 || '';

    const title = $('#contact-title');
    title.dataset.reveal = '';

    const action = $('#contact-action');
    action.dataset.reveal = '';
    action.style.setProperty('--d', '120ms');

    const cta = setWa(h('a', { class: 'btn btn--signal btn--xl', href: '#' }, icon('whatsapp'), h('span', { text: c.cta || 'Escribir por WhatsApp' })), 'general');
    const message = (CFG.whatsapp && CFG.whatsapp.message) || buildMessage('general');

    action.append(
      h('div', { class: 'contact__cta-wrap' },
        cta,
        c.hint ? h('p', { class: 'contact__hint', text: c.hint }) : null
      ),
      h('div', { class: 'contact__preview' },
        c.previewLabel ? h('span', { class: 'contact__preview-label', text: c.previewLabel }) : null,
        h('p', { class: 'contact__preview-text', text: `“${message}”` })
      )
    );
  }

  function renderFooter() {
    const f = CFG.footer || {};
    const columns = f.columns || {};
    const year = new Date().getFullYear();

    const explore = h('ul', {}, (CFG.nav || []).map((item) =>
      h('li', {}, h('a', { class: 'footer__link', href: item.href, text: item.label }))
    ));

    const categories = h('ul', {}, ((CFG.portfolio && CFG.portfolio.categories) || []).map((cat) =>
      h('li', {}, h('a', { class: 'footer__link', href: '#portafolio', dataset: { filterLink: cat.id }, text: cat.name }))
    ));

    const contactLink = setWa(h('a', { class: 'footer__link', href: '#' }, icon('whatsapp'), h('span', { text: f.contactCta || 'Escríbenos por WhatsApp' })), 'general');

    const grid = h('div', { class: 'footer__grid' },
      h('div', { class: 'footer__brand' },
        buildBrand(),
        h('p', { class: 'footer__blurb', text: f.blurb || CFG.brand.descriptor || '' })
      ),
      h('nav', { class: 'footer__col', attrs: { 'aria-label': columns.explore || 'Explorar' } },
        h('p', { class: 'footer__title', text: columns.explore || 'Explorar' }), explore),
      h('nav', { class: 'footer__col', attrs: { 'aria-label': columns.categories || 'Categorías' } },
        h('p', { class: 'footer__title', text: columns.categories || 'Categorías' }), categories),
      h('div', { class: 'footer__col footer__col--contact' },
        h('p', { class: 'footer__title', text: columns.contact || 'Contacto' }),
        h('ul', {}, h('li', {}, contactLink)))
    );

    const bottom = h('div', { class: 'footer__bottom' },
      h('p', { text: `© ${year} ${CFG.brand.name}. ${f.rights || ''}`.trim() }),
      h('a', { class: 'footer__top', href: '#inicio' }, h('span', { text: f.backToTop || 'Volver arriba' }), icon('arrowUp'))
    );

    $('#site-footer').append(h('div', { class: 'container' }, grid, bottom));
  }

  /* ========================================================================
     08. Visor de video (lightbox)
     ======================================================================== */
  let lockCount = 0;

  function lockScroll(lock) {
    const html = document.documentElement;
    if (lock) {
      if (lockCount === 0) {
        const sbw = Math.max(0, window.innerWidth - html.clientWidth);
        html.style.setProperty('--sbw', `${sbw}px`);
        html.classList.add('is-locked');
      }
      lockCount++;
    } else {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) html.classList.remove('is-locked');
    }
  }

  function syncInert() {
    const header = $('#site-header');
    const main = $('main');
    const footer = $('#site-footer');
    const blocked = menu.open || lb.open;
    setInert(main, blocked);
    setInert(footer, blocked);
    setInert(header, lb.open);
    setInert(menu.el, lb.open);
  }

  function setupLightbox() {
    lb.root = $('#lightbox');
    lb.video = $('#lightbox-video');
    if (!lb.root || !lb.video) return;

    // Cerrar con el fondo oscuro o el botón X
    lb.root.addEventListener('click', (e) => {
      if (e.target.closest('[data-lightbox-close]')) closeLightbox();
    });

    // Teclado: Escape cierra, Tab queda atrapado dentro del diálogo
    document.addEventListener('keydown', (e) => {
      if (!lb.open) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'Tab') {
        trapLightboxFocus(e);
      }
    });

    // Abrir desde las tarjetas del portafolio ([data-open-project]) y del hero ([data-project])
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-project], .hero-tile[data-project]');
      if (!trigger) return;
      const id = trigger.dataset.openProject || trigger.dataset.project;
      if (id) openLightbox(id, trigger);
    });
  }

  function openLightbox(id, trigger) {
    const item = getItem(id);
    if (!item || !lb.root) return;
    const p = CFG.portfolio || {};
    const labels = p.labels || {};
    const cat = getCategory(item.category);

    // Si el menú móvil estaba abierto, se cierra antes de bloquear el scroll
    if (menu.open) closeMobileMenu(true);
    stopAllPreviews();
    pauseHeroVideos();

    lb.token++;
    lb.current = item;
    lb.lastFocus = trigger || document.activeElement;

    // Panel de información
    const title = item.title || cat.name;
    $('#lightbox-title').textContent = title;
    $('#lightbox-desc').textContent = item.description || '';
    $('#lightbox-duration').textContent = getDuration(item);
    $('#lightbox-badge').hidden = !item.demo;
    const catEl = $('#lightbox-cat');
    if (catEl) catEl.textContent = cat.name;

    const cta = $('#lightbox-cta');
    setWa(cta, 'project', { category: cat.name });
    const ctaText = labels.cta || 'Quiero un video así';
    $('#lightbox-cta-label').textContent = ctaText;
    cta.setAttribute('aria-label', `${ctaText}: ${title}`);
    $('#lightbox-hint').textContent = labels.hint || '';

    // Video: se limpia la fuente anterior para liberar recursos
    const v = lb.video;
    v.pause();
    while (v.firstChild) v.removeChild(v.firstChild);
    if (item.poster) v.poster = item.poster; else v.removeAttribute('poster');
    if (item.src) v.append(h('source', { src: item.src, type: 'video/mp4' }));
    v.load();

    // Mostrar con transición
    lb.root.hidden = false;
    lb.open = true;
    void lb.root.offsetWidth;
    lb.root.classList.add('is-open');
    lockScroll(true);
    syncInert();
    attemptPlay(v);

    const closeBtn = $('.lightbox__close', lb.root);
    if (closeBtn) setTimeout(() => closeBtn.focus({ preventScroll: true }), 60);
  }

  function closeLightbox() {
    if (!lb.open) return;
    lb.open = false;
    const token = ++lb.token;
    lb.root.classList.remove('is-open');

    const v = lb.video;
    if (v) v.pause();

    const finish = () => {
      if (token !== lb.token || lb.open) return;
      lb.root.hidden = true;
      if (v) {
        while (v.firstChild) v.removeChild(v.firstChild);
        v.removeAttribute('poster');
        v.load();
      }
      lb.current = null;
      lockScroll(false);
      syncInert();
      const target = lb.lastFocus;
      lb.lastFocus = null;
      if (target && document.contains(target) && typeof target.focus === 'function') {
        target.focus({ preventScroll: true });
      }
      resumeHeroVideos();
    };

    if (motionOK.matches) setTimeout(finish, 320);
    else finish();
  }

  function trapLightboxFocus(e) {
    const dialog = $('.lightbox__dialog', lb.root);
    if (!dialog) return;
    const focusables = $$('button, a[href], video[controls], [tabindex]:not([tabindex="-1"])', dialog)
      .filter((el) => !el.hidden && !el.disabled && (el.offsetWidth > 0 || el.offsetHeight > 0));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !dialog.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ========================================================================
     09. Scroll, navegación activa, revelado y SEO estructurado
     ======================================================================== */
  function setupWhatsAppGuard() {
    // Si no hay número configurado, los botones de WhatsApp muestran un aviso
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-wa]');
      if (!el || el.dataset.waUrl) return;
      e.preventDefault();
      showToast((CFG.ui && CFG.ui.whatsappMissing) || 'El número de WhatsApp aún no está configurado.');
    });
  }

  function setupHeaderScroll() {
    const header = $('#site-header');
    if (!header) return;
    let lastY = window.scrollY;
    let ticking = false;
    // Tras pulsar un enlace interno (nav, hero, pie) la cabecera no debe esconderse
    // mientras dura el desplazamiento suave hacia la sección de destino. El bloqueo
    // se libera cuando el scroll se detiene (o enseguida si no hubo desplazamiento).
    let navLock = false;
    let idleTimer = null;

    const releaseLockSoon = (ms) => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        navLock = false;
        lastY = window.scrollY;
      }, ms);
    };

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.length < 2) return;
      navLock = true;
      header.classList.remove('is-hidden');
      releaseLockSoon(220);
    });

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 16);
      if (!menu.open && !lb.open) {
        if (navLock) {
          header.classList.remove('is-hidden');
          releaseLockSoon(140);
        } else if (y > 640 && y > lastY + 2) {
          header.classList.add('is-hidden');
        } else if (y < lastY - 2 || y <= 640) {
          header.classList.remove('is-hidden');
        }
      }
      lastY = y;
      updateActiveNav();
    };

    window.addEventListener('scroll', () => {
      if (navLock) releaseLockSoon(140);
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function updateActiveNav() {
    const links = $$('.nav__link');
    if (!links.length) return;
    const sections = links
      .map((l) => document.getElementById((l.getAttribute('href') || '').slice(1)))
      .filter(Boolean);
    if (!sections.length) return;

    // Línea imaginaria al 42% de la ventana: la sección que la cruza es la activa
    const line = window.scrollY + window.innerHeight * 0.42;
    let current = null;
    sections.forEach((sec) => {
      const top = sec.getBoundingClientRect().top + window.scrollY;
      const bottom = top + sec.offsetHeight;
      if (top <= line && line < bottom) current = sec;
    });

    links.forEach((l) => {
      const on = !!current && l.getAttribute('href') === '#' + current.id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'location');
      else l.removeAttribute('aria-current');
    });
  }

  function setupReveal() {
    if (!motionOK.matches || !('IntersectionObserver' in window)) return;
    const targets = $$('[data-reveal]');
    if (!targets.length) return;
    const vh = window.innerHeight || document.documentElement.clientHeight;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

    targets.forEach((el) => {
      // Lo que ya está en pantalla al cargar no se oculta (evita parpadeos)
      if (el.getBoundingClientRect().top < vh * 0.95) return;
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  function injectStructuredData() {
    const plans = ((CFG.pricing && CFG.pricing.plans) || []).map((p) => ({
      '@type': 'Offer',
      name: `Plan ${p.name}`,
      price: String(p.price),
      priceCurrency: p.currency || 'CLP',
      description: (p.features || []).join(', '),
      itemOffered: { '@type': 'Service', name: `Videos publicitarios UGC con IA — Plan ${p.name}` }
    }));

    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          name: CFG.brand.name,
          description: (CFG.seo && CFG.seo.description) || '',
          slogan: `${(CFG.hero && CFG.hero.line1) || ''} ${(CFG.hero && CFG.hero.line2) || ''}`.trim(),
          ...((CFG.seo && CFG.seo.siteUrl) ? { url: CFG.seo.siteUrl } : {}),
          makesOffer: plans
        },
        {
          '@type': 'FAQPage',
          mainEntity: ((CFG.faq && CFG.faq.items) || []).map((it) => ({
            '@type': 'Question',
            name: it.q,
            acceptedAnswer: { '@type': 'Answer', text: it.a }
          }))
        }
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.append(script);
  }

  function handleInitialHash() {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    let target = null;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (_) { target = null; }
    if (!target) return;
    // El contenido se acaba de renderizar: reubicamos el scroll en la sección pedida
    requestAnimationFrame(() => {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }));
    });
  }

  /* ========================================================================
     10. Inicialización
     ======================================================================== */
  function init() {
    try {
      renderHeader();
      renderMobileMenu();
      renderHero();
      renderPortfolio();
      renderServices();
      renderProcess();
      renderPricing();
      renderFaq();
      renderContact();
      renderFooter();
      injectStructuredData();

      setupWhatsAppGuard();
      setupMobileMenu();
      setupLightbox();
      setupHeroVideos();
      setupReelPreview();
      setupHeaderScroll();
      setupReveal();
      handleInitialHash();
    } catch (err) {
      console.error('[UGC] Error al renderizar el sitio:', err);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
