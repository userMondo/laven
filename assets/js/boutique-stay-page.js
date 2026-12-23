// LAVEN Studio — Boutique Stay Direct Reservation Demo (UTC+7 safe dates, strict CSP, zero innerHTML)

// ============================================================
// EDIT THIS SINGLE OBJECT TO CUSTOMIZE FOR ANY HOTEL / CLINIC / SPA
// ============================================================
const PROPERTY = {
  name: {
    en: 'Chanthabouly Garden Villa',
    lo: 'ເຮືອນພັກສວນຈັນທະບູລີ',
    zh: '占塔布里花园柚木别墅',
  },
  whatsappNumber: '', // Put client's WhatsApp digits here (e.g. '8562022015759'); blank uses STUDIO_CONFIG
  pickups: {
    none:    { fee: 0,  short: { en: 'None',    lo: 'ບໍ່ຮັບ',      zh: '不需要' }, name: { en: 'No Transfer',      lo: 'ບໍ່ຮັບ',               zh: '不需要接送' } },
    airport: { fee: 10, short: { en: 'Airport', lo: 'ສະໜາມບິນ',   zh: '机场' },   name: { en: 'Airport Transfer', lo: 'ລົດຮັບສະໜາມບິນ',       zh: '机场接机' } },
    railway: { fee: 15, short: { en: 'Railway', lo: 'ລົດໄຟ',      zh: '铁路站' }, name: { en: 'Railway Transfer', lo: 'ລົດຮັບສະຖານີລົດໄຟ',   zh: '铁路站接站' } },
  },
  rooms: [
    {
      id: 'deluxe',
      usd: 42,
      maxGuests: 2,
      img: '../assets/stay/room-deluxe.webp',
      name: { en: 'Garden Deluxe King', lo: 'ຫ້ອງດີລັກ ວິວສວນ', zh: '花园豪华大床房' },
      meta: {
        en: '28 m² · King Bed · Up to 2 Guests · Breakfast included',
        lo: '28 ຕາແມັດ · ຕຽງໃຫຍ່ · ສູງສຸດ 2 ຄົນ · ລວມອາຫານເຊົ້າ',
        zh: '28㎡ · 大床 · 最多2人 · 含早餐',
      },
    },
    {
      id: 'twin',
      usd: 46,
      maxGuests: 3,
      img: '../assets/stay/room-twin.webp',
      name: { en: 'Teak Twin Suite', lo: 'ຫ້ອງຕຽງຄູ່ ໄມ້ສັກ', zh: '柚木双床套房' },
      meta: {
        en: '32 m² · Two Queen Beds · Up to 3 Guests · Breakfast included',
        lo: '32 ຕາແມັດ · 2 ຕຽງ · ສູງສຸດ 3 ຄົນ · ລວມອາຫານເຊົ້າ',
        zh: '32㎡ · 两张双人床 · 最多3人 · 含早餐',
      },
    },
    {
      id: 'family',
      usd: 68,
      maxGuests: 4,
      img: '../assets/stay/room-family.webp',
      name: { en: 'Mekong Family Loft', lo: 'ຫ້ອງຄອບຄົວ 2 ຊັ້ນ', zh: '湄公河家庭复式房' },
      meta: {
        en: '48 m² · Up to 4 Guests · Private Lounge · Late Checkout',
        lo: '48 ຕາແມັດ · ສູງສຸດ 4 ຄົນ · ຫ້ອງນັ່ງຫຼິ້ນ · ເຊັກເອົາຊ້າຟຣີ',
        zh: '48㎡ · 最多4人 · 宽敞客厅 · 免费延迟退房',
      },
    },
  ],
};

const TEXT = {
  en: {
    back: '← Portfolio',
    demoTag: '02 / DIRECT RESERVATION STUDY',
    perkBase: 'DIRECT RATE · −15%',
    perkExt: ' + BREAKFAST',
    sub: 'Quiet teak boutique sanctuary three minutes from the Mekong Riverfront. Airport and Lao-China Railway transfers arranged directly.',
    h1: '3 MIN · MEKONG',
    h2: 'AIRPORT & RAILWAY',
    h3: 'CASH OR BCEL ONE',
    bookTitle: 'Direct Reservation',
    bookSub: 'No credit card required. Instant confirmation from reception.',
    ciLabel: 'Check-in',
    coLabel: 'Check-out',
    gLabel: 'Guests',
    maxPrefix: 'MAX ',
    decGuestAria: 'Decrease guests',
    incGuestAria: 'Increase guests',
    tLabel: 'Transfer',
    included: 'Free',
    nameLabel: 'Guest Name',
    namePh: 'e.g. Alex / Somchai',
    bookBtn: 'Reserve via WhatsApp',
    jumpReserve: 'Reserve ↓',
    micro: 'Average reply under 10 minutes · English, Lao & Chinese',
    perNight: '/ night',
    nightOne: 'night',
    nightMany: 'nights',
    selectValidDates: 'Select valid dates',
    selected: 'SELECTED',
    builtBy: 'BUILT BY',
    wantSite: 'COMMISSION FOR YOUR HOTEL, CLINIC OR SPA',
    dateError: 'Please choose valid check-in and check-out dates (check-out after check-in).',
    coAdjustedNotice: 'Check-out adjusted to minimum 1 night after check-in.',
    ciAdjustedNotice: 'Check-in cannot be in the past; adjusted to today.',
    guestClampedNotice: (max, room) => `Guests adjusted to ${max} (maximum for ${room}).`,
    langAria: 'Language switcher',
    jumpAria: 'Selected suite shortcut',
    titleSuffix: 'Direct Reservations',
    waIntro: `Hello ${PROPERTY.name.en}! Direct reservation inquiry:`,
    waGuestDefault: 'Guest',
    waTotal: 'Total',
    waAvail: 'Is this room available?',
    waStudio: `Hi Laven! I saw your ${PROPERTY.name.en} reservation study and want one for my business.`,
  },
  lo: {
    back: '← ໜ້າຫຼັກ',
    demoTag: '02 / ຕົວຢ່າງໜ້າຈອງຕົງ WHATSAPP',
    perkBase: 'ຈອງຕົງ · ຫຼຸດ 15%',
    perkExt: ' + ອາຫານເຊົ້າ',
    sub: 'ວິນລ່າໄມ້ສັກບັນຍາກາດງຽບສະຫງົບ ຍ່າງໄປແຄມຂອງພຽງ 3 ນາທີ. ມີລົດຮັບ-ສົ່ງສະໜາມບິນ ແລະ ສະຖານີລົດໄຟລາວ-ຈີນ.',
    h1: '3 ນາທີ · ແຄມຂອງ',
    h2: 'ສະໜາມບິນ & ລົດໄຟ',
    h3: 'ເງິນສົດ ຫຼື BCEL ONE',
    bookTitle: 'ຈອງຫ້ອງພັກຕົງ',
    bookSub: 'ບໍ່ຕ້ອງໃຊ້ບັດເຄຣດິດ · ຄອນເຟີມຫ້ອງວ່າງໄວທາງ WhatsApp.',
    ciLabel: 'ມື້ເຂົ້າພັກ',
    coLabel: 'ມື້ເຊັກເອົາ',
    gLabel: 'ຈຳນວນຄົນພັກ',
    maxPrefix: 'ສູງສຸດ ',
    decGuestAria: 'ຫຼຸດຈຳນວນຄົນພັກ',
    incGuestAria: 'ເພີ່ມຈຳນວນຄົນພັກ',
    tLabel: 'ລົດຮັບ-ສົ່ງ',
    included: '—',
    nameLabel: 'ຊື່ຜູ້ຈອງ',
    namePh: 'ເຊັ່ນ: ສົມຊາຍ / Alex',
    bookBtn: 'ຈອງຜ່ານ WHATSAPP',
    jumpReserve: 'ຈອງຫ້ອງ ↓',
    micro: 'ຕອບໄວພາຍໃນ 10 ນາທີ · ລາວ, ອັງກິດ & ຈີນ',
    perNight: '/ ຄືນ',
    nightOne: 'ຄືນ',
    nightMany: 'ຄືນ',
    selectValidDates: 'ເລືອກວັນທີໃຫ້ຖືກກ່ອນ',
    selected: 'ເລືອກແລ້ວ',
    builtBy: 'ອອກແບບໂດຍ',
    wantSite: 'ຢາກໄດ້ໜ້າຈອງແບບນີ້ໃຫ້ໂຮງແຮມ, ຄລີນິກ ຫຼື ສະປາ',
    dateError: 'ເລືອກມື້ເຂົ້າພັກ ແລະ ມື້ເຊັກເອົາໃຫ້ຖືກກ່ອນ (ມື້ເຊັກເອົາຕ້ອງຢູ່ຫຼັງມື້ເຂົ້າພັກ).',
    coAdjustedNotice: 'ປັບມື້ເຊັກເອົາໃຫ້ຢ່າງໜ້ອຍ 1 ຄືນຫຼັງມື້ເຂົ້າພັກແລ້ວ.',
    ciAdjustedNotice: 'ເລືອກວັນທີຍ້ອນຫຼັງບໍ່ໄດ້; ປັບເປັນມື້ນີ້ໃຫ້ແລ້ວ.',
    guestClampedNotice: (max, room) => `ປັບຈຳນວນຄົນພັກເປັນ ${max} ຄົນ (ສູງສຸດສຳລັບ ${room}).`,
    langAria: 'ເລືອກພາສາ',
    jumpAria: 'ທາງລັດໄປຟອມຈອງຫ້ອງ',
    titleSuffix: 'ຈອງຫ້ອງພັກຕົງ',
    waIntro: `ສະບາຍດີ ${PROPERTY.name.en}! ຂໍເຊັກຫ້ອງວ່າງແດ່:`,
    waGuestDefault: 'ແຂກ',
    waTotal: 'ລວມທັງໝົດ',
    waAvail: 'ຫ້ອງນີ້ຍັງວ່າງຢູ່ບໍ?',
    waStudio: `ສະບາຍດີ Laven! ເຫັນຕົວຢ່າງໜ້າຈອງ ${PROPERTY.name.en} ແລ້ວມັກຫຼາຍ ຢາກເຮັດໃຫ້ຮ້ານແດ່.`,
  },
  zh: {
    back: '← 作品集',
    demoTag: '02 / 酒店直订演示',
    perkBase: '官网直订 · 立省 15%',
    perkExt: ' 含双早',
    sub: '万象湄公河畔静谧柚木精品别墅，步行 3 分钟即达夜市。提供机场及中老铁路万象站专车接送。',
    h1: '3 分钟 · 湄公河',
    h2: '机场及中老铁路',
    h3: '到店或 BCEL ONE',
    bookTitle: 'WhatsApp 直订',
    bookSub: '无需信用卡，前台快速确认房态。',
    ciLabel: '入住日期',
    coLabel: '退房日期',
    gLabel: '入住人数',
    maxPrefix: '最多 ',
    decGuestAria: '减少人数',
    incGuestAria: '增加人数',
    tLabel: '接送服务',
    included: '—',
    nameLabel: '您的姓名',
    namePh: '例如：张伟 / Alex',
    bookBtn: '通过 WHATSAPP 预订',
    jumpReserve: '立即预订 ↓',
    micro: '通常 10 分钟内回复 · 中文、英语及老挝语',
    perNight: '/ 晚',
    nightOne: '晚',
    nightMany: '晚',
    selectValidDates: '请选择有效日期',
    selected: '已选择',
    builtBy: '制作',
    wantSite: '为您的酒店、诊所或水疗定制直订页',
    dateError: '请选择有效的入住和退房日期（退房日期需晚于入住日期）。',
    coAdjustedNotice: '退房日期已自动调整为入住次日（最少 1 晚）。',
    ciAdjustedNotice: '入住日期不可早于今日，已为您调整为今天。',
    guestClampedNotice: (max, room) => `入住人数已调整为 ${max} 位（${room} 最多入住人数）。`,
    langAria: '语言切换',
    jumpAria: '快速跳转至预订表单',
    titleSuffix: '官网直订',
    waIntro: `您好 ${PROPERTY.name.en}，我想咨询官网直订：`,
    waGuestDefault: '宾客',
    waTotal: '总计',
    waAvail: '请问这些日期还有空房吗？',
    waStudio: `您好 Laven！我看到了 ${PROPERTY.name.en} 直订演示，想为我的业务定制。`,
  },
};

let zhFontLoaded = false;
function ensureZhFont() {
  if (zhFontLoaded) return;
  zhFontLoaded = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&display=swap';
  document.head.appendChild(link);
}

// --- Timezone-safe local calendar arithmetic (100% immune to UTC+7 & DST shifts) ---
function pad2(n) { return String(n).padStart(2, '0'); }

function formatYMD(y, m, d) {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

function todayYMD() {
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

function addCalendarDays({ y, m, d }, deltaDays) {
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}

function parseYMD(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || '').trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() + 1 !== mo || check.getUTCDate() !== d) {
    return null;
  }
  return { y, m: mo, d };
}

function diffCalendarDays(a, b) {
  if (!a || !b) return 0;
  const msA = Date.UTC(a.y, a.m - 1, a.d);
  const msB = Date.UTC(b.y, b.m - 1, b.d);
  return Math.round((msB - msA) / 86400000);
}

function getRate() {
  return typeof window.getExchangeRate === 'function' ? window.getExchangeRate() : 22500;
}

function waLink(msg, phoneOverride) {
  return typeof window.buildWhatsAppLink === 'function'
    ? window.buildWhatsAppLink(msg, phoneOverride)
    : '#';
}

function openExternalSafe(url) {
  const safe = typeof window.safeHttpUrl === 'function' ? window.safeHttpUrl(url) : '';
  if (!safe) return;
  const a = document.createElement('a');
  a.href = safe;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.click();
}

function formatPickupFull(pickup, code) {
  const base = pickup.name[code] || pickup.name.en;
  return pickup.fee > 0 ? `${base} (+$${pickup.fee})` : base;
}

function formatPickupNote(pickup, code) {
  const base = pickup.name[code] || pickup.name.en;
  return `+ ${base} ($${pickup.fee})`;
}

const roomListEl = document.getElementById('roomList');
const ciInput = document.getElementById('checkin');
const coInput = document.getElementById('checkout');
const guestsDecBtn = document.getElementById('guestsDec');
const guestsIncBtn = document.getElementById('guestsInc');
const guestsValEl = document.getElementById('guestsVal');
const guestsCapEl = document.getElementById('guestsCap');
const transferGroupEl = document.getElementById('transferGroup');
const guestNameInput = document.getElementById('guestName');
const formNoticeEl = document.getElementById('formNotice');
const dateErrorEl = document.getElementById('dateError');
const formEl = document.getElementById('bookingForm');
const bookBtn = document.getElementById('bookBtn');
const mobileJumpBar = document.getElementById('mobileJumpBar');
const studioFoot = document.getElementById('studioFoot');

let lang = 'en';
let selectedId = PROPERTY.rooms[0].id;
let guestCount = 2;
let selectedTransfer = 'none';
let activeNotice = null;
const roomRefs = new Map();
const transferRefs = new Map();

function readInitialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && Object.prototype.hasOwnProperty.call(TEXT, q)) return q;
    const s = sessionStorage.getItem('laven_lang_chosen');
    if (s && Object.prototype.hasOwnProperty.call(TEXT, s)) return s;
  } catch (_) { /* ignore storage errors */ }
  return 'en';
}

// Initialize default dates: tomorrow -> +2 nights (strictly local calendar)
const todayCal = todayYMD();
const d1 = addCalendarDays(todayCal, 1);
const d2 = addCalendarDays(todayCal, 3);
ciInput.min = formatYMD(todayCal.y, todayCal.m, todayCal.d);
ciInput.value = formatYMD(d1.y, d1.m, d1.d);
const minCoInit = addCalendarDays(d1, 1);
coInput.min = formatYMD(minCoInit.y, minCoInit.m, minCoInit.d);
coInput.value = formatYMD(d2.y, d2.m, d2.d);

function getSelectedRoom() {
  return PROPERTY.rooms.find((r) => r.id === selectedId) || PROPERTY.rooms[0];
}

function renderNotice() {
  if (!activeNotice) {
    formNoticeEl.hidden = true;
    return;
  }
  const t = TEXT[lang];
  if (activeNotice.type === 'coAdjusted') {
    formNoticeEl.textContent = t.coAdjustedNotice;
  } else if (activeNotice.type === 'ciAdjusted') {
    formNoticeEl.textContent = t.ciAdjustedNotice;
  } else if (activeNotice.type === 'guestClamped') {
    const rName = activeNotice.room.name[lang] || activeNotice.room.name.en;
    formNoticeEl.textContent = t.guestClampedNotice(activeNotice.max, rName);
  }
  formNoticeEl.hidden = false;
}

function setNotice(notice) {
  activeNotice = notice;
  renderNotice();
}

function buildTransferButtonsOnce() {
  const frag = document.createDocumentFragment();
  Object.keys(PROPERTY.pickups).forEach((key) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'transfer-opt';
    btn.setAttribute('role', 'radio');
    btn.dataset.transfer = key;

    const labelSpan = document.createElement('span');
    const feeSmall = document.createElement('small');
    btn.append(labelSpan, feeSmall);
    frag.appendChild(btn);
    transferRefs.set(key, { btn, labelSpan, feeSmall });
  });
  transferGroupEl.textContent = '';
  transferGroupEl.appendChild(frag);
}

function syncTransferButtons() {
  const t = TEXT[lang];
  Object.entries(PROPERTY.pickups).forEach(([key, p]) => {
    const ref = transferRefs.get(key);
    if (!ref) return;
    const on = selectedTransfer === key;
    ref.btn.setAttribute('aria-checked', String(on));
    ref.labelSpan.textContent = p.short[lang] || p.short.en;
    ref.feeSmall.textContent = p.fee > 0 ? `+$${p.fee}` : t.included;
  });
}

function syncGuestStepper(room, notifyIfClamped) {
  const t = TEXT[lang];
  const maxG = room.maxGuests || 4;
  const prevVal = guestCount;
  guestCount = Math.min(maxG, Math.max(1, guestCount));
  guestsValEl.textContent = String(guestCount);
  guestsCapEl.textContent = `${t.maxPrefix}${maxG}`;
  guestsDecBtn.disabled = guestCount <= 1;
  guestsIncBtn.disabled = guestCount >= maxG;
  guestsDecBtn.setAttribute('aria-label', t.decGuestAria);
  guestsIncBtn.setAttribute('aria-label', t.incGuestAria);

  if (notifyIfClamped && prevVal > maxG) {
    setNotice({ type: 'guestClamped', max: maxG, room });
  }
}

function buildRoomsDomOnce() {
  const rate = getRate();
  const frag = document.createDocumentFragment();

  PROPERTY.rooms.forEach((r) => {
    const card = document.createElement('article');
    card.className = 'room-card';
    card.dataset.id = r.id;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    const media = document.createElement('div');
    media.className = 'room-media';
    const img = document.createElement('img');
    img.src = r.img;
    img.width = 720;
    img.height = 405;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = r.name.en;
    const flag = document.createElement('span');
    flag.className = 'selected-flag mono';
    media.append(img, flag);

    const top = document.createElement('div');
    top.className = 'room-top';
    const titleEl = document.createElement('h2');
    titleEl.className = 'room-name';
    const priceBox = document.createElement('div');
    priceBox.className = 'room-price';
    const strong = document.createElement('strong');
    const usdTxt = document.createTextNode(`$${r.usd} `);
    const perNightSmall = document.createElement('small');
    strong.append(usdTxt, perNightSmall);
    const lakSmall = document.createElement('small');
    lakSmall.className = 'mono';
    lakSmall.textContent = `≈ ${(r.usd * rate).toLocaleString('en-US')} LAK`;
    priceBox.append(strong, lakSmall);
    top.append(titleEl, priceBox);

    const metaEl = document.createElement('p');
    metaEl.className = 'room-meta';

    card.append(media, top, metaEl);
    frag.appendChild(card);

    roomRefs.set(r.id, { card, img, flag, titleEl, perNightSmall, metaEl });
  });

  roomListEl.appendChild(frag);
}

function syncRoomsState() {
  const t = TEXT[lang];
  PROPERTY.rooms.forEach((r) => {
    const ref = roomRefs.get(r.id);
    if (!ref) return;
    const isSel = r.id === selectedId;
    ref.card.classList.toggle('selected', isSel);
    ref.card.setAttribute('aria-pressed', String(isSel));
    ref.flag.hidden = !isSel;
    ref.flag.textContent = t.selected;
    const localizedName = r.name[lang] || r.name.en;
    ref.titleEl.textContent = localizedName;
    ref.img.alt = localizedName;
    ref.perNightSmall.textContent = t.perNight;
    ref.metaEl.textContent = r.meta[lang] || r.meta.en;
  });
}

function onCheckinChange() {
  const t = TEXT[lang];
  const ci = parseYMD(ciInput.value);
  if (!ci) {
    setNotice(null);
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    return;
  }
  const minAllowed = todayYMD();
  let adjusted = null;
  let clampedCi = ci;
  if (diffCalendarDays(minAllowed, ci) < 0) {
    clampedCi = minAllowed;
    ciInput.value = formatYMD(clampedCi.y, clampedCi.m, clampedCi.d);
    adjusted = { type: 'ciAdjusted' };
  }
  const nextDay = addCalendarDays(clampedCi, 1);
  coInput.min = formatYMD(nextDay.y, nextDay.m, nextDay.d);
  const co = parseYMD(coInput.value);
  if (!co) {
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    setNotice(adjusted);
    return;
  }
  if (diffCalendarDays(clampedCi, co) <= 0) {
    coInput.value = formatYMD(nextDay.y, nextDay.m, nextDay.d);
    adjusted = { type: 'coAdjusted' };
  }
  dateErrorEl.hidden = true;
  setNotice(adjusted);
}

function onCheckoutChange() {
  const t = TEXT[lang];
  const ci = parseYMD(ciInput.value);
  const co = parseYMD(coInput.value);
  if (!co || !ci) {
    setNotice(null);
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    return;
  }
  if (diffCalendarDays(ci, co) <= 0) {
    const nextDay = addCalendarDays(ci, 1);
    coInput.value = formatYMD(nextDay.y, nextDay.m, nextDay.d);
    dateErrorEl.hidden = true;
    setNotice({ type: 'coAdjusted' });
    return;
  }
  dateErrorEl.hidden = true;
  setNotice(null);
}

function getBookingState() {
  const room = getSelectedRoom();
  const ciCal = parseYMD(ciInput.value);
  const coCal = parseYMD(coInput.value);
  const today = todayYMD();
  const ciValid = Boolean(ciCal && diffCalendarDays(today, ciCal) >= 0);
  const rawNights = diffCalendarDays(ciCal, coCal);
  const validDates = Boolean(ciValid && coCal && rawNights > 0);
  const nights = validDates ? rawNights : 0;
  const pickupKey = Object.prototype.hasOwnProperty.call(PROPERTY.pickups, selectedTransfer)
    ? selectedTransfer
    : 'none';
  const pickup = PROPERTY.pickups[pickupKey];
  const rate = getRate();
  const totalUsd = validDates ? room.usd * nights + pickup.fee : 0;
  const totalLak = totalUsd * rate;

  return {
    room,
    ciStr: ciInput.value,
    coStr: coInput.value,
    ciValid,
    validDates,
    nights,
    guests: String(guestCount),
    pickupKey,
    pickup,
    totalUsd,
    totalLak,
  };
}

function buildBookingMessage(st) {
  const t = TEXT[lang];
  const name = guestNameInput.value.trim().slice(0, 80) || t.waGuestDefault;
  const nightWord = st.nights === 1 ? t.nightOne : t.nightMany;
  const roomName = st.room.name[lang] || st.room.name.en;
  const staffEn = lang !== 'en' ? ` (${st.room.name.en})` : '';
  return [
    t.waIntro,
    `${t.nameLabel}: ${name}`,
    `${roomName}${staffEn} ($${st.room.usd}${t.perNight})`,
    `${st.ciStr} → ${st.coStr} (${st.nights} ${nightWord})`,
    `${t.gLabel}: ${st.guests}`,
    `${t.tLabel}: ${formatPickupFull(st.pickup, lang)}`,
    `${t.waTotal}: $${st.totalUsd} (≈ ${st.totalLak.toLocaleString('en-US')} LAK)`,
    t.waAvail,
  ].join('\n');
}

function updateEstimate() {
  const t = TEXT[lang];
  const st = getBookingState();
  const roomName = st.room.name[lang] || st.room.name.en;
  const estLabelEl = document.getElementById('estLabel');
  const estRoomEl = document.getElementById('estRoom');
  const pNote = document.getElementById('estPickup');
  const estUsdEl = document.getElementById('estUsd');
  const estLakEl = document.getElementById('estLak');

  estRoomEl.textContent = roomName;
  if (!st.validDates) {
    estLabelEl.textContent = t.selectValidDates;
    pNote.hidden = true;
    estUsdEl.textContent = '—';
    estLakEl.hidden = true;
    bookBtn.classList.add('disabled');
    bookBtn.setAttribute('aria-disabled', 'true');
    bookBtn.href = '#';
  } else {
    const nightWord = st.nights === 1 ? t.nightOne : t.nightMany;
    estLabelEl.textContent = `${st.nights} ${nightWord}`;
    if (st.pickup.fee > 0) {
      pNote.textContent = formatPickupNote(st.pickup, lang);
      pNote.hidden = false;
    } else {
      pNote.hidden = true;
    }
    estUsdEl.textContent = `$${st.totalUsd}`;
    estLakEl.textContent = `≈ ${st.totalLak.toLocaleString('en-US')} LAK`;
    estLakEl.hidden = false;
    bookBtn.classList.remove('disabled');
    bookBtn.removeAttribute('aria-disabled');
    bookBtn.href = waLink(buildBookingMessage(st), PROPERTY.whatsappNumber);
  }

  // Sync mobile sticky jump shortcut
  document.getElementById('jumpRoom').textContent = roomName;
  document.getElementById('jumpRate').textContent = `$${st.room.usd} ${t.perNight}`;
}

function applyLang(nextLang) {
  lang = Object.prototype.hasOwnProperty.call(TEXT, nextLang) ? nextLang : 'en';
  if (lang === 'zh') ensureZhFont();
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  const propName = PROPERTY.name[lang] || PROPERTY.name.en;
  document.getElementById('propertyTitle').textContent = propName;
  document.title = `${propName} — ${t.titleSuffix} | ${brandUpper}`;

  const kicker = document.getElementById('propKicker');
  if (kicker) {
    kicker.textContent = '';
    kicker.appendChild(document.createTextNode(t.perkBase));
    const ext = document.createElement('span');
    ext.className = 'kicker-ext';
    ext.textContent = t.perkExt;
    kicker.appendChild(ext);
  }

  document.querySelectorAll('.lang-btn').forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (t[k] !== undefined) el.textContent = t[k];
  });
  guestNameInput.placeholder = t.namePh;
  document.getElementById('langGroup').setAttribute('aria-label', t.langAria);
  if (mobileJumpBar) mobileJumpBar.setAttribute('aria-label', t.jumpAria);
  document.getElementById('wantSite').href = waLink(t.waStudio);
  const studioLang = lang === 'lo' ? 'lo' : 'en';
  try { sessionStorage.setItem('laven_lang_chosen', studioLang); } catch (_) { /* ignore */ }
  document.querySelectorAll('.back-link, #creditName').forEach((a) => {
    a.href = `../?lang=${studioLang}`;
  });
  if (!dateErrorEl.hidden) dateErrorEl.textContent = t.dateError;
  renderNotice();

  syncGuestStepper(getSelectedRoom(), false);
  syncTransferButtons();
  syncRoomsState();
  updateEstimate();
}

function selectRoom(id) {
  const room = PROPERTY.rooms.find((r) => r.id === id);
  if (!room) return;
  selectedId = room.id;
  syncGuestStepper(room, true);
  syncRoomsState();
  updateEstimate();
}

// Delegated room click & keyboard selection
roomListEl.addEventListener('click', (e) => {
  const card = e.target.closest('.room-card');
  if (card) selectRoom(card.dataset.id);
});
roomListEl.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.room-card');
  if (!card) return;
  e.preventDefault();
  selectRoom(card.dataset.id);
});

guestsDecBtn.addEventListener('click', () => {
  guestCount = Math.max(1, guestCount - 1);
  setNotice(null);
  syncGuestStepper(getSelectedRoom(), false);
  updateEstimate();
});
guestsIncBtn.addEventListener('click', () => {
  const maxG = getSelectedRoom().maxGuests || 4;
  guestCount = Math.min(maxG, guestCount + 1);
  setNotice(null);
  syncGuestStepper(getSelectedRoom(), false);
  updateEstimate();
});

transferGroupEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.transfer-opt');
  if (!btn) return;
  const key = btn.dataset.transfer;
  if (!Object.prototype.hasOwnProperty.call(PROPERTY.pickups, key)) return;
  selectedTransfer = key;
  syncTransferButtons();
  updateEstimate();
});

document.getElementById('langGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (btn) applyLang(btn.dataset.lang);
});

let lastCiVal = ciInput.value;
let lastCoVal = coInput.value;
const handleCi = (e) => {
  if (e && e.type === 'change' && ciInput.value === lastCiVal) return;
  onCheckinChange();
  lastCiVal = ciInput.value;
  lastCoVal = coInput.value;
  updateEstimate();
};
const handleCo = (e) => {
  if (e && e.type === 'change' && coInput.value === lastCoVal) return;
  onCheckoutChange();
  lastCoVal = coInput.value;
  updateEstimate();
};
ciInput.addEventListener('change', handleCi);
ciInput.addEventListener('input', handleCi);
coInput.addEventListener('change', handleCo);
coInput.addEventListener('input', handleCo);
guestNameInput.addEventListener('input', updateEstimate);

bookBtn.addEventListener('click', (e) => {
  const t = TEXT[lang];
  const st = getBookingState();
  if (!st.validDates) {
    e.preventDefault();
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    (st.ciValid ? coInput : ciInput).focus();
    return;
  }
  dateErrorEl.hidden = true;
  bookBtn.href = waLink(buildBookingMessage(st), PROPERTY.whatsappNumber);
});

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const t = TEXT[lang];
  const st = getBookingState();
  if (!st.validDates) {
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    (st.ciValid ? coInput : ciInput).focus();
    return;
  }
  dateErrorEl.hidden = true;
  openExternalSafe(waLink(buildBookingMessage(st), PROPERTY.whatsappNumber));
});

// Hide mobile sticky jump shortcut whenever #bookingForm OR footer enters viewport
if ('IntersectionObserver' in window && mobileJumpBar) {
  let formInView = false;
  let footInView = false;
  const syncJumpVisibility = () => {
    mobileJumpBar.classList.toggle('off', formInView || footInView);
  };
  const jumpObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.target === formEl) formInView = entry.isIntersecting;
        if (entry.target === studioFoot) footInView = entry.isIntersecting;
      });
      syncJumpVisibility();
    },
    { threshold: 0.05 }
  );
  jumpObserver.observe(formEl);
  if (studioFoot) jumpObserver.observe(studioFoot);
}

// Hydrate studio labels
const cfg = window.STUDIO_CONFIG || {};
const brandUpper = (cfg.brandName || 'Laven').toUpperCase();
document.getElementById('creditName').textContent = brandUpper;

buildTransferButtonsOnce();
buildRoomsDomOnce();
applyLang(readInitialLang());
