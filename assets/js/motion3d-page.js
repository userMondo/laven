// LAVEN Studio — Full-Screen Obsidian Sanctuary 60FPS Scroll-Driven Controller (strict CSP)
import { createCyclesWebGLStage } from './laven-motion-gl.js';

const TOTAL_FRAMES = 72;
const FILM_DURATION_SEC = 4.8;
const PORTAL_START = 0.85;

// Monotonic cinema pacing knots [scrollProgress, blenderFilmU]:
// Lets Act I breathe, expands Act II OLED ignition & Act III 3-layer wet-basalt orbit,
// and glides gently into the Act IV portal lockup without ever feeling rushed.
const FILM_KNOTS = [
  [0.00, 0.00],
  [0.14, 0.09],
  [0.44, 0.37],
  [0.80, 0.84],
  [0.93, 0.98],
  [1.00, 1.00],
];

// Fritsch-Carlson monotonic cubic Hermite tangents (C1 smooth, strictly non-decreasing)
const FILM_TANGENTS = (() => {
  const n = FILM_KNOTS.length;
  const d = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((FILM_KNOTS[i + 1][1] - FILM_KNOTS[i][1]) / (FILM_KNOTS[i + 1][0] - FILM_KNOTS[i][0]));
  }
  const m = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) * 0.5;
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(d[i]) < 1e-6) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const s = 3 / h;
        m[i] = s * a * d[i];
        m[i + 1] = s * b * d[i];
      }
    }
  }
  return m;
})();

function scrollToFilmU(p) {
  const x = Math.max(0, Math.min(1, p));
  for (let i = 0; i < FILM_KNOTS.length - 1; i++) {
    const [x0, y0] = FILM_KNOTS[i];
    const [x1, y1] = FILM_KNOTS[i + 1];
    if (x <= x1 || i === FILM_KNOTS.length - 2) {
      const h = x1 - x0;
      const t = Math.max(0, Math.min(1, (x - x0) / h));
      const t2 = t * t;
      const t3 = t2 * t;
      const h00 = 2 * t3 - 3 * t2 + 1;
      const h10 = t3 - 2 * t2 + t;
      const h01 = -2 * t3 + 3 * t2;
      const h11 = t3 - t2;
      return Math.max(0, Math.min(1, h00 * y0 + h10 * h * FILM_TANGENTS[i] + h01 * y1 + h11 * h * FILM_TANGENTS[i + 1]));
    }
  }
  return x;
}

const BEATS = [
  { max: 0.20, jump: 0.00, in0: -0.05, in1: 0.00, out0: 0.11, out1: 0.19, en: '01 · ARRIVAL',       lo: '01 · ເປີດສາກ' },
  { max: 0.47, jump: 0.32, in0: 0.19,  in1: 0.26, out0: 0.40, out1: 0.47, en: '02 · IGNITION',      lo: '02 · ເມນູ QR 4 ພາສາ' },
  { max: 0.84, jump: 0.62, in0: 0.47,  in1: 0.54, out0: 0.76, out1: 0.83, en: '03 · ARCHITECTURE',  lo: '03 · ຄົບຊຸດທັງໂຕະ & ມືຖື' },
  { max: 1.01, jump: 0.94, in0: 0.84,  in1: 0.91, out0: 1.05, out1: 1.10, en: '04 · 24H PREVIEW',   lo: '04 · ລອງເບິ່ງກ່ອນ 24 ຊມ.' },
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
    ed1: 'EDITION I · FAST ENTRY',
    f1: 'QR Menu & Brand Hub',
    f1Sub: '≈ $55 USD · 24H TURNAROUND',
    f1a: 'Bilingual mobile menu or link-in-bio flagship',
    f1b: 'WhatsApp, Call & Google Maps one-tap actions',
    f1c: 'Print-ready A6 QR table cards · Zero monthly fees',
    ed2: 'EDITION II · MOST POPULAR',
    f2: 'Business Flagship Site',
    f2Sub: '≈ $100 USD · 48H TURNAROUND',
    f2a: 'Up to 4 languages (EN · ລາວ · ไทย · 中文)',
    f2b: 'Direct WhatsApp booking, cart or brand storefront',
    f2c: 'Cafes, hotels, clinics, spas & Gen Z brands + 30d updates',
    ed3: 'EDITION III · 3D INTERACTIVE',
    f3: 'Signature 3D Flagship',
    f3Sub: '≈ $290+ USD · 5–7 DAYS',
    f3a: 'Bespoke Cycles 3D scroll-driven film & interactive web',
    f3b: 'Custom-coded speed (<1s load, zero WordPress bloat)',
    f3c: 'Built for flagship brands, real estate, clinics & launches',
    fCta: 'Request Preview ↗',
    fCta2: 'Discuss Project ↗',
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
    pageTitle: 'LAVEN — ສະຕູດິໂອອອກແບບເວັບ & 3D, ວຽງຈັນ',
    loc: 'ວຽງຈັນ · LAOS',
    navStudies: 'ຜົນງານ',
    navMethod: 'ຂັ້ນຕອນ',
    navFees: 'ລາຄາ',
    navMenu: 'ເມນູ',
    navClose: 'ປິດ',
    inquire: 'ທັກແຊັດ',
    loadingFrames: 'ກຳລັງໂຫຼດ 3D',
    scrollCue: 'ເລື່ອນເບິ່ງ',
    b1k: 'LAVEN · ວຽງຈັນ',
    b1h: ['ອອກແບບເວັບໃຫ້ ', 'ຫຼູ', ' ແບບບໍ່ຊ້ຳໃຜ.'],
    b2k: '02 / ເມນູ QR 4 ພາສາ',
    b2h: ['4 ພາສາ. ', 'ສະແກນ', ' ແລ້ວສັ່ງເລີຍ.'],
    b2p: 'ລູກຄ້າສະແກນ QR ເທິງໂຕະເທື່ອດຽວ ປ່ຽນພາສາລາວ, ອັງກິດ, ໄທ, ຈີນ ແລ້ວສັ່ງຜ່ານພະນັກງານ ຫຼື WhatsApp ໄດ້ເລີຍ.',
    b3k: '03 / ປ້າຍ QR + ຈອງຕົງຜ່ານ WhatsApp',
    b3h: ['ບໍ່ຕ້ອງເສຍຄ່າຄອມ ', '15–20%', '.'],
    b3p: 'ປ້າຍ QR ຕັ້ງໂຕະແບບຄລີນໆ ຄູ່ກັບໜ້າຈອງຫ້ອງພັກ, ຄາເຟ່ ຫຼື ສະປາ ເຂົ້າ WhatsApp ຕົງ ຄິດໄລ່ LAK + USD ໃຫ້ອໍໂຕ້.',
    b4k: '04 / ເບິ່ງກ່ອນ ຄ່ອຍຕັດສິນໃຈ',
    b4h: ['ລອງຫຼິ້ນເວັບຈິງໃນ ', '24 ຊົ່ວໂມງ', '.'],
    b4p: 'ຖືກໃຈຕົວຢ່າງຈິງແລ້ວຄ່ອຍມັດຈຳ 50% — ໂອນ BCEL One, ເງິນສົດ ຫຼື USDT ກໍໄດ້.',
    cta1: 'ທັກຂໍຕົວຢ່າງຟຣີ (24 ຊມ.) ↗',
    cta2: 'ລອງຫຼິ້ນຕົວຢ່າງຈິງ ↓',
    stKicker: 'ຕົວຢ່າງຈິງ · ກົດຫຼິ້ນໄດ້ເລີຍ',
    stTitle: 'ລອງກົດຫຼິ້ນເບິ່ງເທິງມືຖື.',
    zeroFees: 'ຈ່າຍເທື່ອດຽວຈົບ · ບໍ່ມີຄ່າລາຍເດືອນ',
    s1Tag: 'ເມນູ QR',
    s1p: 'ເມນູຄາເຟ່ 4 ພາສາ ກົດເລືອກເຂົ້າກະຕ່າ, ຍື່ນໜ້າຈໍໃຫ້ພະນັກງານເບິ່ງ ຫຼື ກົດກັອບລະຫັດ Wi-Fi ໄດ້ໃນປຸ່ມດຽວ.',
    s2Tag: 'ຈອງຕົງ WHATSAPP',
    s2p: 'ໜ້າຈອງຫ້ອງພັກ ແລະ ລົດຮັບ-ສົ່ງສະໜາມບິນ ເຂົ້າ WhatsApp ຕົງ ຄິດໄລ່ລາຄາ LAK + USD ໃຫ້ອໍໂຕ້.',
    openDemo: 'ລອງກົດເຂົ້າເບິ່ງ ↗',
    mKicker: 'ເຮັດໄວ 48 ຊົ່ວໂມງ',
    mTitle: 'ສົ່ງຮູບມາທາງ WhatsApp, ທີ່ເຫຼືອເຮົາຈັດການໃຫ້.',
    m1t: '01 · ສົ່ງຮູບ & ເມນູມາເລີຍ',
    m1p: 'ສົ່ງປັກໝຸດ Google Maps, ເພຈ Facebook ຫຼື ຖ່າຍຮູບເມນູສົ່ງມາທາງ WhatsApp — ບໍ່ຕ້ອງກຽມຫຍັງໃຫ້ຍຸ່ງຍາກ.',
    m2t: '02 · ລອງຫຼິ້ນຕົວຢ່າງຟຣີ (24 ຊມ.)',
    m2p: 'ພາຍໃນ 24 ຊົ່ວໂມງ ຈະສົ່ງລິ້ງໃຫ້ລອງເປີດເບິ່ງເທິງມືຖືໂຕເອງກ່ອນ ຍັງບໍ່ຕ້ອງຈ່າຍຈັກກີບ.',
    m3t: '03 · ອອນລາຍ + ຮັບໄຟລ໌ປ້າຍ QR',
    m3p: 'ໂອນ BCEL One, ເງິນສົດ ຫຼື USDT ແລ້ວຮັບລິ້ງຖາວອນ (ບໍ່ມີຄ່າລາຍເດືອນ) ພ້ອມໄຟລ໌ປ້າຍ QR A6 ເອົາໄປປິ້ນວາງໂຕະໄດ້ເລີຍ.',
    feeKicker: 'ເຣດລາຄາ · ຊັດເຈນບໍ່ມີບວກເພີ່ມ',
    feeTitle: 'ຈ່າຍເທື່ອດຽວຈົບ. ເປັນເຈົ້າຂອງເລີຍ.',
    feeNote: 'ຖືກໃຈຕົວຢ່າງຄ່ອຍມັດຈຳ 50% · BCEL ONE / ເງິນສົດ / USDT',
    ed1: 'ແພັກ 01 · ເລີ່ມຕົ້ນໄວ',
    f1: 'ເມນູ QR & ໜ້າລິ້ງຮ້ານ',
    f1Sub: '≈ $55 USD · ໄດ້ງານໃນ 24 ຊມ.',
    f1a: 'ເມນູມືຖື 2 ພາສາ ຫຼື ໜ້າລິ້ງແບຣນແບບຄລີນໆ',
    f1b: 'ປຸ່ມທັກ WhatsApp, ໂທ ແລະ ນຳທາງ Google Maps',
    f1c: 'ໄຟລ໌ປ້າຍ QR A6 ພ້ອມປິ້ນ · ບໍ່ມີຄ່າລາຍເດືອນ',
    ed2: 'ແພັກ 02 · ຄົນເລືອກຫຼາຍສຸດ',
    f2: 'ເວັບໄຊຄົບຊຸດທຸລະກິດ',
    f2Sub: '≈ $100 USD · ໄດ້ງານໃນ 48 ຊມ.',
    f2a: 'ຮອງຮັບເຖິງ 4 ພາສາ (EN · ລາວ · ไทย · 中文)',
    f2b: 'ລະບົບຈອງຫ້ອງ/ຄິວ, ກະຕ່າສັ່ງ ຫຼື ໜ້າຂາຍເຄື່ອງເຂົ້າ WhatsApp',
    f2c: 'ເໝາະກັບຄາເຟ່, ໂຮງແຮມ, ຄລີນິກ, ສະປາ & ແບຣນ + ແກ້ຟຣີ 30 ມື້',
    ed3: 'ແພັກ 03 · 3D FLAGSHIP',
    f3: 'ເວັບ 3D Interactive ລະດັບແບຣນ',
    f3Sub: '≈ $290+ USD · 5–7 ມື້',
    f3a: 'ອອກແບບພາບ 3D ແທ້ + Scroll-Driven ສະເພາະແບຣນ',
    f3b: 'ຂຽນໂຄ້ດເອງທັງໝົດ ໂຫຼດໄວໃນ 1 ວິນາທີ (ບໍ່ໃຊ້ WordPress ໜັກໆ)',
    f3c: 'ເໝາະກັບແບຣນໃຫຍ່, ອະສັງຫາ, ຄລີນິກ & ໂປຣເຈັກເປີດໂຕ',
    fCta: 'ຂໍຕົວຢ່າງຟຣີ ↗',
    fCta2: 'ທັກລົມໂປຣເຈັກ ↗',
    footH2: 'ລອງເບິ່ງເວັບຮ້ານໂຕເອງພາຍໃນ 24 ຊົ່ວໂມງ.',
    footFb: 'Facebook ↗',
    metaFounder: 'FOUNDER',
    metaStudio: 'ສະຕູດິໂອ',
    metaWhatsapp: 'WHATSAPP',
    metaPay: 'ຊ່ອງທາງໂອນ',
    metaPayVal: 'BCEL One · ເງິນສົດ · USDT',
    footTop: 'ກັບຂຶ້ນໄປເບິ່ງ 3D ອີກຮອບ ↑',
    waDefault: 'ສະບາຍດີ Laven! ສົນໃຈຢາກຂໍເບິ່ງຕົວຢ່າງເວັບ / ເມນູ QR ຟຣີ 24 ຊມ. ໃຫ້ຮ້ານແດ່.',
    waPkgPrefix: 'ສະບາຍດີ Laven! ສົນໃຈແພັກນີ້ແດ່: ',
    langAria: 'ເລືອກພາສາ',
    chapterAria: 'ເລືອກຊ່ວງພາບ 3D',
    navAria: 'ເມນູຫຼັກ',
    canvasAria: 'ພາບ 3D ເຕັມຈໍສະແດງໂລໂກ້ Laven, ເມນູຄາເຟ່ 4 ພາສາ, ປ້າຍ QR ແລະ ໜ້າຈອງຫ້ອງພັກ',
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
const phoneDisplay = cfg.phoneDisplay || '+856 20 5781 8437';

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
const scrubberFill = document.getElementById('scrubberFill');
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
  lastTimecodeText = '';
  if (hudChapter) {
    lastTimecodeText = formatChapterReadout(activeBeat, currentProgress);
    hudChapter.textContent = lastTimecodeText;
  }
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

// --- 60FPS Video-Driven Scroll Cinema Choreography ---
let trackTop = 0;
let scrollableDist = 1;
let targetProgress = 0;
let currentProgress = 0;
let prevFilmU = 0;
let lastRenderedProg = -1;
let lastTimecodeText = '';
let stageVisible = true;
let rafId = null;
let lastTs = 0;

const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduced = reducedMq.matches;

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / Math.max(1e-5, e1 - e0)));
  return t * t * (3 - 2 * t);
}

function formatChapterReadout(idx, progress) {
  const sec = Math.max(0, Math.min(FILM_DURATION_SEC, progress * FILM_DURATION_SEC));
  const whole = Math.floor(sec);
  const tenths = Math.floor((sec - whole) * 10);
  const tc = `00:0${whole}.${tenths}`;
  return `${BEATS[idx][currentLang]} · ${tc}`;
}

function measureTrack() {
  const rect = track.getBoundingClientRect();
  trackTop = rect.top + window.scrollY;
  scrollableDist = Math.max(1, track.offsetHeight - stageEl.offsetHeight);
}

function updateScrollTarget() {
  const scrolled = Math.max(0, Math.min(scrollableDist, window.scrollY - trackTop));
  targetProgress = scrolled / scrollableDist;
  if (siteHeader) siteHeader.classList.toggle('solid', window.scrollY > scrollableDist * 0.94);
  if (scrollCueEl) scrollCueEl.classList.toggle('fade', targetProgress > 0.025);
  if (reduced && stageVisible && !document.hidden) renderOnce();
}

function setBeat(idx) {
  if (idx === activeBeat) return;
  activeBeat = idx;
  tlSteps.forEach((s, i) => {
    const on = i === idx;
    s.classList.toggle('active', on);
    s.setAttribute('aria-current', on ? 'step' : 'false');
  });
}

function updateKineticBeats(progress, isReduced) {
  for (let i = 0; i < beats.length; i++) {
    const el = beats[i];
    const b = BEATS[i];
    if (isReduced) {
      const on = i === activeBeat;
      el.classList.toggle('active', on);
      el.classList.toggle('interactive', on);
      el.style.opacity = on ? '1' : '0';
      el.style.visibility = on ? 'visible' : 'hidden';
      el.style.setProperty('--beat-y', '0px');
      if (i === beats.length - 1) el.style.setProperty('--beat-scale', '1');
      continue;
    }

    const fadeIn = b.in1 <= b.in0 ? 1 : smoothstep(b.in0, b.in1, progress);
    const fadeOut = b.out1 <= b.out0 ? 1 : 1 - smoothstep(b.out0, b.out1, progress);
    const op = Math.max(0, Math.min(1, fadeIn * fadeOut));
    const visible = op > 0.01;

    // Continuous scroll-linked rise-in (+28px -> 0) and drift-out (0 -> -28px)
    const enterDrift = (1 - fadeIn) * 28;
    const exitDrift = -(1 - fadeOut) * 30;
    const dy = enterDrift + exitDrift;

    el.classList.toggle('active', visible);
    el.classList.toggle('interactive', op > 0.35);
    el.style.opacity = op.toFixed(3);
    el.style.visibility = visible ? 'visible' : 'hidden';
    el.style.setProperty('--beat-y', `${dy.toFixed(1)}px`);
    if (i === beats.length - 1) {
      const sc = 0.96 + 0.04 * fadeIn;
      el.style.setProperty('--beat-scale', sc.toFixed(4));
    }
  }
}

function syncHud(progress, isReduced) {
  const bIdx = BEATS.findIndex((b) => progress < b.max);
  const resolvedIdx = bIdx === -1 ? BEATS.length - 1 : bIdx;
  setBeat(resolvedIdx);

  if (Math.abs(progress - lastRenderedProg) > 1e-4) {
    if (progRail) progRail.style.transform = `scaleY(${progress.toFixed(4)})`;
    if (scrubberFill) scrubberFill.style.transform = `scaleX(${progress.toFixed(4)})`;
    updateKineticBeats(progress, isReduced);
    lastRenderedProg = progress;
  }

  if (hudChapter) {
    const label = formatChapterReadout(resolvedIdx, progress);
    if (label !== lastTimecodeText) {
      hudChapter.textContent = label;
      lastTimecodeText = label;
    }
  }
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
  const filmU = scrollToFilmU(currentProgress);
  prevFilmU = filmU;
  const portal = smoothstep(PORTAL_START, 0.96, currentProgress);
  lastRenderedProg = -1;
  syncHud(currentProgress, true);
  stage.render(filmU, 0, true, portal);
}

function loop(ts) {
  rafId = null;
  if (document.hidden || !stageVisible || reduced) return;

  const dt = lastTs ? Math.min(0.05, (ts - lastTs) * 0.001) : 1 / 60;
  lastTs = ts;

  // Heavyweight 35mm cinema liquid inertia (deliberate, tactile video-driven scrub)
  const alpha = 1 - Math.exp(-3.8 * dt);
  currentProgress += (targetProgress - currentProgress) * alpha;

  const filmU = scrollToFilmU(currentProgress);
  const vel = ((filmU - prevFilmU) / Math.max(dt, 0.001)) * 1.45;
  prevFilmU = filmU;

  const portal = smoothstep(PORTAL_START, 0.96, currentProgress);
  syncHud(currentProgress, false);
  stage.render(filmU, vel, false, portal);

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
