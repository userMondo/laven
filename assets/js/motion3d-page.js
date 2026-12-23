// LAVEN Studio — Page Orchestrator (Config Hydration, Language Switcher, Drawer & Cinema Init)
import { buildI18n } from './motion3d-i18n.js?v=20261223b';
import { createCinemaController, loadSequenceManifest } from './cinema-controller.js?v=20261223b';

const hasOwn = Object.prototype.hasOwnProperty;
const EMAIL_RE = /^[a-zA-Z0-9.!$%'*+/=^_`{|}~-]{1,64}@[a-zA-Z0-9-]{1,63}(?:\.[a-zA-Z0-9-]{1,63})+$/;

function safeWaLink(msg) {
  return typeof window.buildWhatsAppLink === 'function' ? window.buildWhatsAppLink(msg) : '#';
}
function safeUrl(u) {
  return typeof window.safeHttpUrl === 'function' ? window.safeHttpUrl(u) : '';
}
function renderEmTuple(el, tuple) {
  if (!Array.isArray(tuple)) return;
  el.textContent = '';
  if (tuple[0]) el.appendChild(document.createTextNode(tuple[0]));
  if (tuple[1]) {
    const em = document.createElement('em');
    em.textContent = tuple[1];
    el.appendChild(em);
  }
  if (tuple[2]) el.appendChild(document.createTextNode(tuple[2]));
}

const cfg = window.STUDIO_CONFIG || {};
const pricing = cfg.pricing || {};
const I18N = buildI18n(cfg);
const brand = (cfg.brandName || 'Laven').toUpperCase();
const owner = cfg.ownerName || 'Phetmeexay';
const city = cfg.city || 'Vientiane, Laos';
const phoneDisplay = cfg.phoneDisplay || '+856 20 5781 8437';

function formatLak(amount, plus = false) {
  if (typeof window.formatLak === 'function') return window.formatLak(amount, plus);
  const n = Number(amount);
  if (!Number.isFinite(n) || n <= 0) return '';
  return `${Math.round(n).toLocaleString('en-US')}${plus ? '+' : ''} LAK`;
}

// --- Hydrate STUDIO_CONFIG (Brand, Contact & Single-Source LAK Pricing) ---
document.querySelectorAll('[data-brand-name]').forEach((el) => { el.textContent = brand; });
document.querySelectorAll('[data-price-lak]').forEach((el) => {
  const key = el.dataset.priceLak;
  if (key && hasOwn.call(pricing, key)) {
    const formatted = formatLak(pricing[key], el.dataset.pricePlus === 'true');
    if (formatted) el.textContent = formatted;
  }
});
const colophon = document.getElementById('footerColophon');
if (colophon) colophon.textContent = `${brand} STUDIO · ${owner.toUpperCase()} · ${city.toUpperCase()}`;
const metaOwnerEl = document.getElementById('metaFounderVal');
if (metaOwnerEl) metaOwnerEl.textContent = owner;
const metaCityEl = document.getElementById('metaStudioVal');
if (metaCityEl) metaCityEl.textContent = city;
const metaWaEl = document.getElementById('metaWaVal');
if (metaWaEl) metaWaEl.textContent = phoneDisplay;
const footWa = document.getElementById('foot-wa');
if (footWa) footWa.textContent = `WhatsApp · ${phoneDisplay} ↗`;

const fbUrl = safeUrl(cfg.facebookUrl);
const footFb = document.getElementById('foot-fb');
if (footFb && fbUrl && fbUrl !== 'https://facebook.com/') {
  footFb.href = fbUrl;
  footFb.hidden = false;
}

const footEmail = document.getElementById('foot-email');
if (footEmail && typeof cfg.email === 'string') {
  const cleanEmail = cfg.email.trim();
  if (cleanEmail.length <= 254 && EMAIL_RE.test(cleanEmail)) {
    footEmail.href = `mailto:${cleanEmail}`;
    footEmail.textContent = cleanEmail;
    footEmail.hidden = false;
  }
}

// --- Elements & UI State ---
let currentLang = 'en';
let controller = null;
let pageUnloaded = false;

const langGroup = document.getElementById('langGroup');
const chapterGroup = document.getElementById('chapterGroup');
const primaryNav = document.getElementById('primaryNav');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const langGate = document.getElementById('langGate');
const gateProgressFill = document.getElementById('gateProgressFill');
const gateProgressTxt = document.getElementById('gateProgressTxt');
let gateDismissTimer = null;

function readQueryLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    return q === 'en' || q === 'lo' ? q : '';
  } catch (_) {
    return '';
  }
}

function readSessionLang() {
  try {
    const s = sessionStorage.getItem('laven_lang_chosen');
    return s === 'en' || s === 'lo' ? s : '';
  } catch (_) {
    return '';
  }
}

function saveSessionLang(lang) {
  try { sessionStorage.setItem('laven_lang_chosen', lang); } catch (_) { /* private mode */ }
}

function dismissLangGate(immediate) {
  if (!langGate) return;
  document.body.classList.remove('gate-open');
  if (immediate) {
    langGate.hidden = true;
    langGate.classList.remove('closing');
    return;
  }
  langGate.classList.add('closing');
  if (gateDismissTimer) clearTimeout(gateDismissTimer);
  gateDismissTimer = setTimeout(() => {
    gateDismissTimer = null;
    if (langGate) langGate.hidden = true;
  }, 560);
}

function updateGateProgress(pct, settled) {
  const clamped = Math.max(0, Math.min(1, pct));
  if (gateProgressFill) gateProgressFill.style.transform = `scaleX(${clamped.toFixed(3)})`;
  if (gateProgressTxt) {
    gateProgressTxt.textContent = settled || clamped >= 0.999
      ? '3D STUDIO READY · ພ້ອມແລ້ວ'
      : `PREPARING 3D · ກຳລັງກຽມ 3D · ${Math.round(clamped * 100)}%`;
  }
}

function setMobileNavOpen(open, restoreFocus = false) {
  if (!mobileMenuBtn || !mobileNav) return;
  mobileNav.hidden = !open;
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  const t = I18N[currentLang];
  mobileMenuBtn.textContent = open ? t.navClose : t.navMenu;
  if (!open) {
    if (restoreFocus) mobileMenuBtn.focus();
    else if (document.activeElement === mobileMenuBtn) mobileMenuBtn.blur();
  }
}

const onEscKey = (e) => {
  if (e.key !== 'Escape') return;
  if (langGate && !langGate.hidden && !langGate.classList.contains('closing')) {
    saveSessionLang(currentLang || 'en');
    dismissLangGate(false);
    return;
  }
  if (mobileNav && !mobileNav.hidden) {
    setMobileNavOpen(false, true);
  }
};

const onDesktopResize = () => {
  if (window.innerWidth > 960 && mobileNav && !mobileNav.hidden) {
    setMobileNavOpen(false);
  }
};

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const nextOpen = mobileNav.hidden;
    setMobileNavOpen(nextOpen);
  });
  mobileNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMobileNavOpen(false);
  });
  document.addEventListener('keydown', onEscKey);
  window.addEventListener('resize', onDesktopResize, { passive: true });
}

function updateWhatsAppLinks(lang) {
  const t = hasOwn.call(I18N, lang) ? I18N[lang] : I18N.en;
  const defHref = safeWaLink(t.waDefault);
  ['nav-wa', 'hero-wa', 'foot-wa', 'metaWaVal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = defHref;
  });
  document.querySelectorAll('.pkg-wa').forEach((a) => {
    const i18nKey = a.dataset.pkgI18n;
    const label = (i18nKey && hasOwn.call(t, i18nKey)) ? t[i18nKey] : '';
    const tier = a.dataset.pkgTier;
    const lak = tier && hasOwn.call(pricing, tier) ? formatLak(pricing[tier], a.dataset.pkgPlus === 'true') : '';
    const detail = lak ? `${label} (${lak})` : label;
    a.href = safeWaLink(`${t.waPkgPrefix}${detail}`);
  });
}

function applyLang(lang) {
  const nextLang = hasOwn.call(I18N, lang) ? lang : 'en';
  currentLang = nextLang;
  const t = I18N[nextLang];
  document.documentElement.lang = nextLang;
  document.title = t.pageTitle;
  document.querySelectorAll('.lang-btn').forEach((b) => {
    const on = b.dataset.lang === nextLang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (k && hasOwn.call(t, k)) el.textContent = t[k];
  });
  document.querySelectorAll('[data-i18n-em]').forEach((el) => {
    const k = el.dataset.i18nEm;
    if (k && hasOwn.call(t, k)) renderEmTuple(el, t[k]);
  });
  if (langGroup) langGroup.setAttribute('aria-label', t.langAria);
  if (chapterGroup) chapterGroup.setAttribute('aria-label', t.chapterAria);
  if (primaryNav) primaryNav.setAttribute('aria-label', t.navAria);
  if (mobileNav) mobileNav.setAttribute('aria-label', t.navAria);
  if (mobileMenuBtn && mobileNav) mobileMenuBtn.textContent = mobileNav.hidden ? t.navMenu : t.navClose;
  const activeCanvas = controller ? controller.getCanvas() : document.getElementById('cyclesCanvas');
  if (activeCanvas) activeCanvas.setAttribute('aria-label', t.canvasAria);
  document.querySelectorAll('a[data-study-href]').forEach((a) => {
    const base = a.dataset.studyHref;
    if (base) a.href = `${base}?lang=${nextLang}`;
  });
  updateWhatsAppLinks(nextLang);
  if (controller) {
    controller.syncLanguage();
    controller.measureAndSync();
  }
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const chosen = btn.dataset.lang;
    saveSessionLang(chosen);
    applyLang(chosen);
  });
});

document.querySelectorAll('[data-enter-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const chosen = btn.dataset.enterLang;
    saveSessionLang(chosen);
    applyLang(chosen);
    dismissLangGate(false);
  });
});

const onAnchorClick = (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.length < 2) return;
  if (href === '#top') {
    e.preventDefault();
    if (controller) controller.replayFromStart();
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const target = document.querySelector(href);
  if (target) {
    e.preventDefault();
    if (mobileNav && !mobileNav.hidden) setMobileNavOpen(false);
    if (controller) controller.unlockForSection();
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
};
document.addEventListener('click', onAnchorClick);

const onPageShow = (e) => {
  if (e.persisted && controller) controller.resume();
};
const onPageHide = (e) => {
  if (controller) controller.pause();
  if (e.persisted) return;
  pageUnloaded = true;
  if (gateDismissTimer) clearTimeout(gateDismissTimer);
  document.removeEventListener('click', onAnchorClick);
  document.removeEventListener('keydown', onEscKey);
  window.removeEventListener('resize', onDesktopResize);
  window.removeEventListener('pageshow', onPageShow);
  window.removeEventListener('pagehide', onPageHide);
  if (controller) controller.destroy();
};
window.addEventListener('pageshow', onPageShow);
window.addEventListener('pagehide', onPageHide);

const urlLang = readQueryLang();
const savedLang = readSessionLang();
if (urlLang) {
  saveSessionLang(urlLang);
  applyLang(urlLang);
  dismissLangGate(true);
} else if (savedLang) {
  applyLang(savedLang);
  dismissLangGate(true);
} else {
  applyLang('en');
  if (langGate && !langGate.hidden) {
    document.body.classList.add('gate-open');
  }
}

loadSequenceManifest(cfg.activeSequence).then((manifest) => {
  if (pageUnloaded) return;
  controller = createCinemaController({
    manifest,
    elements: {
      canvas: document.getElementById('cyclesCanvas'),
      stageEl: document.querySelector('.cinema-sticky'),
      track: document.querySelector('.cinema-track'),
      siteHeader: document.getElementById('siteHeader'),
      stageLoadEl: document.getElementById('stageLoad'),
      stageLoadText: document.getElementById('stageLoadText'),
      stageLoadFill: document.getElementById('stageLoadFill'),
      scrollCueEl: document.getElementById('scrollCue'),
      hudChapter: document.getElementById('hudChapter'),
      railLabel: document.getElementById('railLabel'),
      progRail: document.getElementById('progRail'),
      scrubberFill: document.getElementById('scrubberFill'),
      beats: Array.from(document.querySelectorAll('.overlay-beat')),
      tlSteps: Array.from(document.querySelectorAll('.rail-step')),
    },
    getDictionary: () => I18N[currentLang] || I18N.en,
    onBootProgress: updateGateProgress,
  });
  const activeCanvas = controller.getCanvas();
  if (activeCanvas) activeCanvas.setAttribute('aria-label', I18N[currentLang].canvasAria);
  controller.syncLanguage();
});
