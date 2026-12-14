// LAVEN Studio — Full-Screen Obsidian Sanctuary 60FPS Scroll-Driven Controller (strict CSP)
import { createCyclesWebGLStage } from './laven-motion-gl.js';

const TOTAL_FRAMES = 72;
const PORTAL_START = 0.75;

const BEATS = [
  { max: 0.22, jump: 0.00, en: '01 · ARRIVAL',       lo: '01 · ການເປີດຕົວ' },
  { max: 0.50, jump: 0.30, en: '02 · IGNITION',      lo: '02 · ເມນູ QR 4 ພາສາ' },
  { max: 0.76, jump: 0.56, en: '03 · ARCHITECTURE',  lo: '03 · ສະຖາປັດຕະຍະກຳ 3 ຊັ້ນ' },
  { max: 1.01, jump: 0.88, en: '04 · 24H PREVIEW',   lo: '04 · ຕົວຢ່າງ 24 ຊມ.' },
];

const I18N = {
  en: {
    pageTitle: 'LAVEN — Digital Architecture & Luxury Web Systems, Vientiane',
    loc: 'VIENTIANE · LAOS',
    navStudies: 'Studies',
    navMethod: 'Process',
    navFees: 'Pricing',
    navMenu: 'Menu',
    navClose: 'Close',
    inquire: 'Inquire',
    loadingFrames: 'LOADING FILM',
    scrollCue: 'SCROLL',
    b1k: 'VIENTIANE · DIGITAL ARCHITECTURE',
    b1h: ['Websites crafted like ', 'luxury', ' objects.'],
    b2k: '02 / BLACK GLASS IGNITION',
    b2h: ['Four languages. ', 'Zero', ' apps.'],
    b2p: 'Guests scan once on your table, switch effortlessly across EN, Lao, Thai, and Chinese, and order straight to staff or WhatsApp.',
    b3k: '03 / PHYSICAL + DIGITAL CRAFT',
    b3h: ['Keep the ', '15–20%', ' commission.'],
    b3p: 'Laser-etched table plaques paired with direct WhatsApp room, cafe, and spa reservations in instant LAK + USD.',
    b4k: '04 / ZERO UPFRONT RISK',
    b4h: ['Test your live site in ', '24 hours', '.'],
    b4p: 'Pay 50% via BCEL One, cash, or USDT only after approving your working mobile preview.',
    cta1: 'Request 24h Preview ↗',
    cta2: 'Explore Live Studies ↓',
    stKicker: 'INTERACTIVE LIVE STUDIES',
    stTitle: 'Tap to experience on your phone.',
    zeroFees: 'ZERO MONTHLY HOSTING FEES',
    s1Tag: 'QR MENU',
    s1p: 'Four-language specialty cafe menu with persistent order folio, staff-view summary modal, and one-tap Wi-Fi copy.',
    s2Tag: 'DIRECT BOOKING',
    s2p: 'Direct WhatsApp suite & transfer reservations with automatic night and airport transfer totals in USD + LAK.',
    openDemo: 'OPEN LIVE STUDY ↗',
    mKicker: '48-HOUR DELIVERY',
    mTitle: 'From WhatsApp brief to launch.',
    m1t: '01 · Send Photos & Menu',
    m1p: 'Share your Google Maps pin, Facebook page, or paper menu photos on WhatsApp. Zero technical setup required.',
    m2t: '02 · Approve 24h Preview',
    m2p: 'Test your working multilingual site on your own phone within 24 hours before paying a single kip.',
    m3t: '03 · Launch & QR Table Kit',
    m3p: 'Settle via BCEL One, cash, or USDT. Receive your permanent zero-fee live URL and print-ready A6 QR table plaques.',
    feeKicker: 'TRANSPARENT RATE CARD',
    feeTitle: 'One-time fee. Permanent ownership.',
    feeNote: '50% ONLY AFTER PREVIEW APPROVAL · BCEL ONE / CASH / USDT',
    ed1: 'EDITION I',
    f1: 'Digital QR Menu',
    f1Sub: '≈ $55 USD · 24H TURNAROUND',
    f1a: 'Bilingual mobile menu (EN + Lao)',
    f1b: 'WhatsApp, Call & Google Maps links',
    f1c: 'Print-ready A6 QR table cards',
    ed2: 'EDITION II · SIGNATURE',
    f2: 'Full Multilingual Site',
    f2Sub: '≈ $90 USD · 48H TURNAROUND',
    f2a: 'Up to 4 languages (EN · ລາວ · ไทย · 中文)',
    f2b: 'Live order folio or WhatsApp reservations',
    f2c: 'QR table kit + 30 days free updates',
    ed3: 'EDITION III',
    f3: 'Bespoke Systems',
    f3Sub: '≈ $35+ USD · FAST TURNAROUND',
    f3a: 'Excel / Sheets invoicing & inventory',
    f3b: 'Existing site speed & luxury redesigns',
    f3c: 'Settled via BCEL One, Cash or USDT',
    fCta: 'Request Preview ↗',
    fCta2: 'Discuss Scope ↗',
    footH2: 'See your business live in 24 hours.',
    footFb: 'Facebook ↗',
    metaFounder: 'FOUNDER',
    metaStudio: 'STUDIO',
    metaWhatsapp: 'WHATSAPP',
    metaPay: 'SETTLEMENT',
    metaPayVal: 'BCEL One · Cash · USDT',
    footTop: 'Replay 3D Film ↑',
    waDefault: "Hi Laven! I'd like a free 24-hour preview for my business in Vientiane.",
    waPkgPrefix: "Hi Laven! I'm interested in: ",
    langAria: 'Language switcher',
    chapterAria: 'Jump to film chapter',
    navAria: 'Primary navigation',
    canvasAria: 'Interactive full-screen 3D film showcasing Laven obsidian monolith, Mekong Roast 4-language cafe menu, gold-foil QR plaque, and Chanthabouly Villa booking system',
  },
  lo: {
    pageTitle: 'LAVEN — ສະຕູດິໂອອອກແບບເວັບໄຊລະດັບພຣີມຽມ ວຽງຈັນ',
    loc: 'ນະຄອນຫຼວງວຽງຈັນ',
    navStudies: 'ຜົນງານ',
    navMethod: 'ຂັ້ນຕອນ',
    navFees: 'ລາຄາ',
    navMenu: 'ເມນູ',
    navClose: 'ປິດ',
    inquire: 'ສອບຖາມ',
    loadingFrames: 'ກຳລັງໂຫຼດພາບ 3D',
    scrollCue: 'ເລື່ອນລົງ',
    b1k: 'ສະຕູດິໂອດິຈິຕອນ · ນະຄອນຫຼວງວຽງຈັນ',
    b1h: ['ເວັບໄຊລະດັບ', 'ພຣີມຽມ', ' ສ້າງເພື່ອປິດການຂາຍ'],
    b2k: '02 / ເມນູ QR 4 ພາສາ',
    b2h: ['4 ພາສາ. ', 'ບໍ່ຕ້ອງ', ' ໂຫຼດແອັບ.'],
    b2p: 'ນັກທ່ອງທ່ຽວສະແກນຄັ້ງດຽວ ປ່ຽນໄດ້ທັງລາວ, ອັງກິດ, ໄທ, ຈີນ ແລະ ສັ່ງຜ່ານພະນັກງານ ຫຼື WhatsApp ທັນທີ.',
    b3k: '03 / ປ້າຍ QR + ລະບົບຈອງໂດຍກົງ',
    b3h: ['ປະຢັດຄ່າຄອມມິດຊັນ ', '15–20%', ''],
    b3p: 'ປ້າຍ QR ວາງໂຕະລະດັບຫຼູ ຄູ່ກັບໜ້າຈອງຫ້ອງພັກ, ຄາເຟ່ ຫຼື ສະປາຜ່ານ WhatsApp ພ້ອມລາຄາ LAK + USD.',
    b4k: '04 / ບໍ່ມີຄວາມສ່ຽງ',
    b4h: ['ເຫັນເວັບຈິງພາຍໃນ ', '24 ຊົ່ວໂມງ', ''],
    b4p: 'ມັດຈຳ 50% ຜ່ານ BCEL One, ເງິນສົດ ຫຼື USDT ເມື່ອທ່ານພໍໃຈຕົວຢ່າງຈິງເທົ່ານັ້ນ.',
    cta1: 'ຂໍຕົວຢ່າງຟຣີ 24 ຊມ. ↗',
    cta2: 'ເປີດເບິ່ງຜົນງານຈິງ ↓',
    stKicker: 'ຜົນງານຕົວຢ່າງທີ່ໃຊ້ງານໄດ້ຈິງ',
    stTitle: 'ກົດທົດລອງໃຊ້ເທິງມືຖື',
    zeroFees: 'ບໍ່ມີຄ່າເຊົ່າໂຮສຕິ້ງລາຍເດືອນ',
    s1Tag: 'ເມນູ QR',
    s1p: 'ເມນູຮ້ານກາເຟ 4 ພາສາ ພ້ອມກະຕ່າເລືອກເມນູ, ໜ້າສະແດງໃຫ້ພະນັກງານ ແລະ ກ໋ອບປີ້ Wi-Fi.',
    s2Tag: 'ລະບົບຈອງໂດຍກົງ',
    s2p: 'ໜ້າຈອງຫ້ອງພັກ ແລະ ລົດຮັບ-ສົ່ງຜ່ານ WhatsApp ພ້ອມຄຳນວນລາຄາ LAK + USD ອັດຕະໂນມັດ.',
    openDemo: 'ເປີດທົດລອງໃຊ້ ↗',
    mKicker: 'ສົ່ງງານພາຍໃນ 48 ຊົ່ວໂມງ',
    mTitle: 'ຈາກຂໍ້ຄວາມ WhatsApp ສູ່ເວັບໄຊຈິງ',
    m1t: '01 · ສົ່ງຮູບ ແລະ ເມນູຮ້ານ',
    m1p: 'ສົ່ງລິ້ງ Google Maps, ເພຈ Facebook ຫຼື ຮູບເມນູຜ່ານ WhatsApp ບໍ່ຕ້ອງກຽມຂໍ້ມູນຍາກ.',
    m2t: '02 · ກວດຕົວຢ່າງຈິງຟຣີ',
    m2p: 'ພາຍໃນ 24 ຊົ່ວໂມງ ທົດລອງເປີດເວັບໄຊຈິງເທິງມືຖືທ່ານກ່ອນຊຳລະເງິນ.',
    m3t: '03 · ເປີດໃຊ້ງານ & ຮັບປ້າຍ QR',
    m3p: 'ຊຳລະຜ່ານ BCEL One, ເງິນສົດ ຫຼື USDT. ຮັບລິ້ງຖາວອນບໍ່ມີຄ່າລາຍເດືອນ ແລະ ໄຟລ໌ປ້າຍ QR ພ້ອມປິ້ນ A6.',
    feeKicker: 'ອັດຕາຄ່າບໍລິການ',
    feeTitle: 'ຈ່າຍຄັ້ງດຽວ ໃຊ້ງານໄດ້ຕະຫຼອດ',
    feeNote: 'ມັດຈຳ 50% ເມື່ອພໍໃຈຕົວຢ່າງ · BCEL ONE / ເງິນສົດ / USDT',
    ed1: 'ແພັກເກັດ I',
    f1: 'ເມນູ QR ດິຈິຕອນ',
    f1Sub: '≈ $55 USD · ສົ່ງງານ 24 ຊມ.',
    f1a: 'ເມນູມືຖື 2 ພາສາ (ລາວ + ອັງກິດ)',
    f1b: 'ປຸ່ມ WhatsApp, ໂທ ແລະ ແຜນທີ່',
    f1c: 'ໄຟລ໌ປ້າຍ QR ພ້ອມປິ້ນ A6',
    ed2: 'ແພັກເກັດ II · ນິຍົມສຸດ',
    f2: 'ເວັບໄຊຫຼາຍພາສາ',
    f2Sub: '≈ $90 USD · ສົ່ງງານ 48 ຊມ.',
    f2a: '4 ພາສາ (EN · ລາວ · ไทย · 中文)',
    f2b: 'ກະຕ່າສັ່ງເມນູ ຫຼື ຟອມຈອງ WhatsApp',
    f2c: 'ປ້າຍ QR + ອັບເດດຟຣີ 30 ວັນ',
    ed3: 'ແພັກເກັດ III',
    f3: 'ງານລະບົບພິເສດ',
    f3Sub: '≈ $35+ USD · ສົ່ງງານໄວ',
    f3a: 'ລະບົບບັນຊີ/ສະຕັອກ Excel & Sheets',
    f3b: 'ປັບປຸງເວັບໄຊເກົ່າໃຫ້ພຣີມຽມ',
    f3c: 'ຊຳລະຜ່ານ BCEL One, ເງິນສົດ ຫຼື USDT',
    fCta: 'ຂໍຕົວຢ່າງຟຣີ ↗',
    fCta2: 'ສອບຖາມລາຍລະອຽດ ↗',
    footH2: 'ເຫັນເວັບໄຊຮ້ານທ່ານພາຍໃນ 24 ຊົ່ວໂມງ',
    footFb: 'Facebook ↗',
    metaFounder: 'ຜູ້ກໍ່ຕັ້ງ',
    metaStudio: 'ສະຕູດິໂອ',
    metaWhatsapp: 'WHATSAPP',
    metaPay: 'ການຊຳລະເງິນ',
    metaPayVal: 'BCEL One · ເງິນສົດ · USDT',
    footTop: 'ກັບຂຶ້ນໄປຊົມ 3D ↑',
    waDefault: 'ສະບາຍດີ Laven! ຂ້ອຍສົນໃຈຂໍຕົວຢ່າງເວັບໄຊ / ເມນູ QR ຟຣີພາຍໃນ 24 ຊົ່ວໂມງ.',
    waPkgPrefix: 'ສະບາຍດີ Laven! ຂ້ອຍສົນໃຈ: ',
    langAria: 'ເລືອກພາສາ',
    chapterAria: 'ເລືອກບົດຮູບເງົາ 3D',
    navAria: 'ເມນູຫຼັກ',
    canvasAria: 'ຮູບເງົາ 3D ເຕັມຈໍສະແດງປ້າຍ QR ຄຳແທ້, ເມນູຮ້ານກາເຟ 4 ພາສາ ແລະ ໜ້າຈອງໂຮງແຮມຂອງ Laven',
  },
};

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

// --- Hydrate STUDIO_CONFIG ---
const cfg = window.STUDIO_CONFIG || {};
const brand = (cfg.brandName || 'Laven').toUpperCase();
const owner = cfg.ownerName || 'Phetmeexay';
const city = cfg.city || 'Vientiane, Laos';
const phoneDisplay = cfg.phoneDisplay || '+856 20 5628 0572';

document.querySelectorAll('[data-brand-name]').forEach((el) => { el.textContent = brand; });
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

const EMAIL_RE = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/;
const footEmail = document.getElementById('foot-email');
if (footEmail && typeof cfg.email === 'string') {
  const cleanEmail = cfg.email.trim();
  if (EMAIL_RE.test(cleanEmail)) {
    footEmail.href = `mailto:${cleanEmail}`;
    footEmail.textContent = cleanEmail;
    footEmail.hidden = false;
  }
}

// --- State & Elements ---
let currentLang = 'en';
let activeBeat = 0;
let framesLoaded = 0;
let framesExpected = TOTAL_FRAMES;
let framesSettled = false;

const siteHeader = document.getElementById('siteHeader');
const stageLoadEl = document.getElementById('stageLoad');
const stageLoadText = document.getElementById('stageLoadText');
const stageLoadFill = document.getElementById('stageLoadFill');
const scrollCueEl = document.getElementById('scrollCue');
const hudChapter = document.getElementById('hudChapter');
const canvas = document.getElementById('cyclesCanvas');
const langGroup = document.getElementById('langGroup');
const chapterGroup = document.getElementById('chapterGroup');
const primaryNav = document.getElementById('primaryNav');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const stageEl = document.querySelector('.cinema-sticky');
const track = document.querySelector('.cinema-track');
const progRail = document.getElementById('progRail');
const beats = Array.from(document.querySelectorAll('.overlay-beat'));
const tlSteps = Array.from(document.querySelectorAll('.rail-step'));

function setMobileNavOpen(open) {
  if (!mobileMenuBtn || !mobileNav) return;
  mobileNav.hidden = !open;
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  const t = I18N[currentLang];
  mobileMenuBtn.textContent = open ? t.navClose : t.navMenu;
}

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => setMobileNavOpen(mobileNav.hidden));
  mobileNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMobileNavOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNav.hidden) {
      setMobileNavOpen(false);
      mobileMenuBtn.focus();
    }
  });
}

function syncLoadPill() {
  if (!stageLoadEl || !stageLoadText || !stageLoadFill) return;
  const t = I18N[currentLang];
  const pct = framesExpected > 0 ? Math.min(1, framesLoaded / framesExpected) : 1;
  stageLoadFill.style.transform = `scaleX(${pct.toFixed(3)})`;
  if (framesSettled) {
    stageLoadEl.hidden = true;
  } else {
    stageLoadEl.hidden = false;
    stageLoadText.textContent = `${t.loadingFrames} ${framesLoaded}/${framesExpected}`;
  }
}

function updateWhatsAppLinks(lang) {
  const t = I18N[lang] || I18N.en;
  const defHref = safeWaLink(t.waDefault);
  ['nav-wa', 'hero-wa', 'foot-wa', 'metaWaVal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = defHref;
  });
  document.querySelectorAll('.pkg-wa').forEach((a) => {
    const pkg = lang === 'lo' ? a.dataset.pkgLo : a.dataset.pkgEn;
    a.href = safeWaLink(`${t.waPkgPrefix}${pkg || ''}`);
  });
}

let stage = null;

function applyLang(lang) {
  const nextLang = Object.prototype.hasOwnProperty.call(I18N, lang) ? lang : 'en';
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
    if (t[k] !== undefined) el.textContent = t[k];
  });
  document.querySelectorAll('[data-i18n-em]').forEach((el) => {
    const k = el.dataset.i18nEm;
    if (t[k] !== undefined) renderEmTuple(el, t[k]);
  });
  if (hudChapter) hudChapter.textContent = BEATS[activeBeat][nextLang];
  if (langGroup) langGroup.setAttribute('aria-label', t.langAria);
  if (chapterGroup) chapterGroup.setAttribute('aria-label', t.chapterAria);
  if (primaryNav) primaryNav.setAttribute('aria-label', t.navAria);
  if (mobileNav) mobileNav.setAttribute('aria-label', t.navAria);
  if (mobileMenuBtn && mobileNav) mobileMenuBtn.textContent = mobileNav.hidden ? t.navMenu : t.navClose;
  if (canvas) canvas.setAttribute('aria-label', t.canvasAria);
  syncLoadPill();
  updateWhatsAppLinks(nextLang);
  if (stage) {
    measureTrack();
    updateScrollTarget();
  }
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

// --- 60FPS Scroll-Driven Cinema Choreography ---
let trackTop = 0;
let scrollableDist = 1;
let targetProgress = 0;
let currentProgress = 0;
let prevProgress = 0;
let lastRenderedProg = -1;
let stageVisible = true;
let rafId = null;
let lastTs = 0;

const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduced = reducedMq.matches;

function measureTrack() {
  const rect = track.getBoundingClientRect();
  trackTop = rect.top + window.scrollY;
  scrollableDist = Math.max(1, track.offsetHeight - stageEl.offsetHeight);
}

function updateScrollTarget() {
  const scrolled = Math.max(0, Math.min(scrollableDist, window.scrollY - trackTop));
  targetProgress = scrolled / scrollableDist;
  if (siteHeader) siteHeader.classList.toggle('solid', window.scrollY > scrollableDist * 0.92);
  if (scrollCueEl) scrollCueEl.classList.toggle('fade', targetProgress > 0.04);
  if (reduced && stageVisible && !document.hidden) renderOnce();
}

function setBeat(idx) {
  if (idx === activeBeat) return;
  activeBeat = idx;
  beats.forEach((b, i) => b.classList.toggle('active', i === idx));
  tlSteps.forEach((s, i) => {
    const on = i === idx;
    s.classList.toggle('active', on);
    s.setAttribute('aria-current', on ? 'step' : 'false');
  });
  if (hudChapter) hudChapter.textContent = BEATS[idx][currentLang];
}

function syncHud(progress) {
  if (progRail && Math.abs(progress - lastRenderedProg) > 1e-4) {
    progRail.style.transform = `scaleY(${progress.toFixed(4)})`;
    lastRenderedProg = progress;
  }
  const bIdx = BEATS.findIndex((b) => progress < b.max);
  setBeat(bIdx === -1 ? BEATS.length - 1 : bIdx);
}

stage = createCyclesWebGLStage(canvas, stageEl, {
  totalFrames: TOTAL_FRAMES,
  frameUrl: (idx) => new URL(`../sanctuary-seq/f${String(idx + 1).padStart(2, '0')}.webp`, import.meta.url).href,
  onLoadProgress: (loaded, expected) => {
    framesLoaded = loaded;
    framesExpected = expected;
    syncLoadPill();
  },
  onReadyCount: (loaded, expected) => {
    framesLoaded = loaded;
    framesExpected = expected;
    framesSettled = true;
    syncLoadPill();
  },
  onFrameAvailable: () => {
    if (stageVisible && !document.hidden && (reduced || !rafId)) renderOnce();
  },
});

function renderOnce() {
  if (!stage) return;
  currentProgress = targetProgress;
  prevProgress = currentProgress;
  const portal = Math.max(0, Math.min(1, (currentProgress - PORTAL_START) / (1 - PORTAL_START)));
  syncHud(currentProgress);
  stage.render(currentProgress, 0, true, portal);
}

function loop(ts) {
  rafId = null;
  if (document.hidden || !stageVisible || reduced) return;

  const dt = lastTs ? Math.min(0.05, (ts - lastTs) * 0.001) : 1 / 60;
  lastTs = ts;

  // Heavy liquid-mercury cinema damping (60fps smooth inertia)
  const alpha = 1 - Math.exp(-7.8 * dt);
  currentProgress += (targetProgress - currentProgress) * alpha;
  const vel = (currentProgress - prevProgress) / Math.max(dt, 0.001) * 1.15;
  prevProgress = currentProgress;

  const portal = Math.max(0, Math.min(1, (currentProgress - PORTAL_START) / (1 - PORTAL_START)));
  syncHud(currentProgress);
  stage.render(currentProgress, vel, false, portal);

  rafId = requestAnimationFrame(loop);
}

function syncLoopState() {
  const shouldRun = !document.hidden && stageVisible && !reduced;
  stage.setActive(shouldRun);
  if (shouldRun && !rafId) {
    lastTs = 0;
    rafId = requestAnimationFrame(loop);
  } else if (!shouldRun && rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (reduced && stageVisible && !document.hidden) renderOnce();
}

const onResize = () => {
  measureTrack();
  updateScrollTarget();
};
const onReducedChange = (e) => {
  reduced = e.matches;
  syncLoopState();
};
window.addEventListener('scroll', updateScrollTarget, { passive: true });
window.addEventListener('resize', onResize, { passive: true });
document.addEventListener('visibilitychange', syncLoopState);
if (reducedMq.addEventListener) reducedMq.addEventListener('change', onReducedChange);

let trackObserver = null;
if ('IntersectionObserver' in window) {
  trackObserver = new IntersectionObserver(
    (entries) => {
      stageVisible = entries[0].isIntersecting;
      syncLoopState();
    },
    { rootMargin: '160px 0px' }
  );
  trackObserver.observe(track);
}

tlSteps.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    measureTrack();
    const targetY = trackTop + Math.round(BEATS[i].jump * scrollableDist);
    setBeat(i);
    window.scrollTo({ top: targetY, behavior: reduced ? 'auto' : 'smooth' });
  });
});

const onPageShow = (e) => {
  if (!e.persisted) return;
  measureTrack();
  updateScrollTarget();
  syncLoopState();
};
const onPageHide = (e) => {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (stage) stage.setActive(false);
  if (e.persisted) return;
  if (trackObserver) trackObserver.disconnect();
  window.removeEventListener('scroll', updateScrollTarget);
  window.removeEventListener('resize', onResize);
  document.removeEventListener('visibilitychange', syncLoopState);
  window.removeEventListener('pageshow', onPageShow);
  window.removeEventListener('pagehide', onPageHide);
  if (reducedMq.removeEventListener) reducedMq.removeEventListener('change', onReducedChange);
  if (stage) stage.destroy();
};
window.addEventListener('pageshow', onPageShow);
window.addEventListener('pagehide', onPageHide);

applyLang('en');
syncLoopState();
