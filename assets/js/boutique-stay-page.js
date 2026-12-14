// LAVEN Studio — Boutique Stay Direct Reservation Demo (UTC+7 safe dates, strict CSP, zero innerHTML)

// ============================================================
// EDIT THIS SINGLE OBJECT TO CUSTOMIZE FOR ANY HOTEL / CLINIC / SPA
// ============================================================
const PROPERTY = {
  name: 'Chanthabouly Garden Villa',
  whatsappNumber: '', // Put client's WhatsApp digits here (e.g. '8562022015759'); blank uses STUDIO_CONFIG
  pickups: {
    none:    { fee: 0,  name: { en: 'None',             lo: 'ບໍ່ຮັບ',             zh: '不需要' } },
    airport: { fee: 10, name: { en: 'Airport Transfer', lo: 'ລົດຮັບສະໜາມບິນ',     zh: '机场接机' } },
    railway: { fee: 15, name: { en: 'Railway Transfer', lo: 'ລົດຮັບສະຖານີລົດໄຟ', zh: '铁路站接站' } },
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
    perk: 'DIRECT RATE · SAVE 15% + BREAKFAST',
    sub: 'Quiet teak boutique sanctuary three minutes from the Mekong Riverfront. Airport and Lao-China Railway transfers arranged directly.',
    h1: '3 MIN · MEKONG RIVERFRONT',
    h2: 'TRANSFERS · AIRPORT & RAILWAY',
    h3: 'PAYMENT · ARRIVAL OR BCEL ONE',
    bookTitle: 'Direct Reservation',
    bookSub: 'No credit card required. Instant confirmation from reception.',
    ciLabel: 'Check-in',
    coLabel: 'Check-out',
    gLabel: 'Guests',
    tLabel: 'Transfer',
    nameLabel: 'Guest Name',
    namePh: 'e.g. Alex / Somchai',
    bookBtn: 'Reserve via WhatsApp',
    micro: 'Average reply under 10 minutes · English, Lao & Thai',
    perNight: '/ night',
    nightOne: 'night',
    nightMany: 'nights',
    selected: 'SELECTED',
    builtBy: 'BUILT BY',
    wantSite: 'COMMISSION FOR YOUR HOTEL, CLINIC OR SPA',
    dateError: 'Please choose valid check-in and check-out dates (check-out after check-in).',
    langAria: 'Language switcher',
    titleSuffix: 'Direct Reservations',
    waIntro: `Hello ${PROPERTY.name}! Direct reservation inquiry:`,
    waGuestDefault: 'Guest',
    waTotal: 'Total',
    waAvail: 'Is this room available?',
    waStudio: `Hi Laven! I saw your ${PROPERTY.name} reservation study and want one for my business.`,
  },
  lo: {
    back: '← ໜ້າຫຼັກ',
    demoTag: '02 / ຕົວຢ່າງລະບົບຈອງໂດຍກົງ',
    perk: 'ຈອງໂດຍກົງ · ປະຢັດ 15% + ອາຫານເຊົ້າ',
    sub: 'ຫ້ອງພັກບູຕິກໄມ້ສັກງຽບສະຫງົບ ຫ່າງຈາກແຄມຂອງພຽງ 3 ນາທີ. ມີລົດຮັບ-ສົ່ງສະໜາມບິນ ແລະ ສະຖານີລົດໄຟລາວ-ຈີນ.',
    h1: '3 ນາທີ · ແຄມຂອງ',
    h2: 'ລົດຮັບ-ສົ່ງ · ສະໜາມບິນ & ລົດໄຟ',
    h3: 'ຊຳລະ · ເຊັກອິນ ຫຼື BCEL ONE',
    bookTitle: 'ຈອງຫ້ອງພັກໂດຍກົງ',
    bookSub: 'ບໍ່ຕ້ອງໃຊ້ບັດເຄຣດິດ ຢືນຢັນຫ້ອງວ່າງທັນທີ.',
    ciLabel: 'ວັນເຂົ້າພັກ',
    coLabel: 'ວັນອອກ',
    gLabel: 'ຈຳນວນແຂກ',
    tLabel: 'ລົດຮັບ-ສົ່ງ',
    nameLabel: 'ຊື່ຂອງທ່ານ',
    namePh: 'ເຊັ່ນ: ສົມຊາຍ / Alex',
    bookBtn: 'ຈອງຜ່ານ WHATSAPP',
    micro: 'ຕອບກັບພາຍໃນ 10 ນາທີ · ລາວ, ອັງກິດ & ໄທ',
    perNight: '/ ຄືນ',
    nightOne: 'ຄືນ',
    nightMany: 'ຄືນ',
    selected: 'ເລືອກແລ້ວ',
    builtBy: 'ສ້າງໂດຍ',
    wantSite: 'ຕ້ອງການລະບົບຈອງແບບນີ້ສຳລັບທຸລະກິດຂອງທ່ານ',
    dateError: 'ກະລຸນາເລືອກວັນເຂົ້າພັກ ແລະ ວັນອອກໃຫ້ຖືກຕ້ອງ (ວັນອອກຕ້ອງຫຼັງວັນເຂົ້າພັກ).',
    langAria: 'ເລືອກພາສາ',
    titleSuffix: 'ຈອງຫ້ອງພັກໂດຍກົງ',
    waIntro: `ສະບາຍດີ ${PROPERTY.name}! ຂໍສອບຖາມຈອງຫ້ອງພັກ:`,
    waGuestDefault: 'ແຂກ',
    waTotal: 'ຍອດລວມ',
    waAvail: 'ຫ້ອງນີ້ຍັງວ່າງບໍ?',
    waStudio: `ສະບາຍດີ Laven! ຂ້ອຍເຫັນຕົວຢ່າງລະບົບຈອງ ${PROPERTY.name} ແລະ ສົນໃຈເຮັດໃຫ້ທຸລະກິດຂອງຂ້ອຍ.`,
  },
  zh: {
    back: '← 作品集',
    demoTag: '02 / 酒店直订演示',
    perk: '官网直订 · 立省 15% 含双人早餐',
    sub: '万象湄公河畔静谧柚木精品别墅，步行 3 分钟即达夜市。提供机场及中老铁路万象站专车接送。',
    h1: '步行 3 分钟 · 湄公河夜市',
    h2: '专车接送 · 机场及中老铁路',
    h3: '付款方式 · 到店或 BCEL ONE',
    bookTitle: 'WhatsApp 直订',
    bookSub: '无需信用卡，前台快速确认房态。',
    ciLabel: '入住日期',
    coLabel: '退房日期',
    gLabel: '入住人数',
    tLabel: '接送服务',
    nameLabel: '您的姓名',
    namePh: '例如：张伟 / Alex',
    bookBtn: '通过 WHATSAPP 预订',
    micro: '通常 10 分钟内回复',
    perNight: '/ 晚',
    nightOne: '晚',
    nightMany: '晚',
    selected: '已选择',
    builtBy: '制作',
    wantSite: '为您的酒店、诊所或水疗定制直订页',
    dateError: '请选择有效的入住和退房日期（退房日期需晚于入住日期）。',
    langAria: '语言切换',
    titleSuffix: '官网直订',
    waIntro: `您好 ${PROPERTY.name}，我想咨询官网直订：`,
    waGuestDefault: '宾客',
    waTotal: '总计',
    waAvail: '请问这些日期还有空房吗？',
    waStudio: `您好 Laven！我看到了 ${PROPERTY.name} 直订演示，想为我的业务定制。`,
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

function formatPickupOption(pickup, code) {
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
const guestsSelect = document.getElementById('guests');
const transferSelect = document.getElementById('transfer');
const guestNameInput = document.getElementById('guestName');
const dateErrorEl = document.getElementById('dateError');
const formEl = document.getElementById('bookingForm');

let lang = 'en';
let selectedId = PROPERTY.rooms[0].id;
const roomRefs = new Map();

// Initialize default dates: tomorrow -> +2 nights (strictly local calendar)
const todayCal = todayYMD();
const d1 = addCalendarDays(todayCal, 1);
const d2 = addCalendarDays(todayCal, 3);
ciInput.min = formatYMD(todayCal.y, todayCal.m, todayCal.d);
ciInput.value = formatYMD(d1.y, d1.m, d1.d);
const minCoInit = addCalendarDays(d1, 1);
coInput.min = formatYMD(minCoInit.y, minCoInit.m, minCoInit.d);
coInput.value = formatYMD(d2.y, d2.m, d2.d);

function buildTransferOptionsOnce() {
  const frag = document.createDocumentFragment();
  Object.keys(PROPERTY.pickups).forEach((key) => {
    const opt = document.createElement('option');
    opt.value = key;
    frag.appendChild(opt);
  });
  transferSelect.textContent = '';
  transferSelect.appendChild(frag);
}

function syncGuestCapacity(room) {
  const maxG = room.maxGuests || 4;
  const current = Math.min(maxG, Math.max(1, Number(guestsSelect.value) || 2));
  guestsSelect.textContent = '';
  for (let i = 1; i <= maxG; i++) {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = String(i);
    if (i === current) opt.selected = true;
    guestsSelect.appendChild(opt);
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
    flag.className = 'selected-flag';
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

function syncDates() {
  const ci = parseYMD(ciInput.value);
  if (!ci) return;
  const minAllowed = todayYMD();
  const clampedCi = diffCalendarDays(minAllowed, ci) < 0 ? minAllowed : ci;
  if (clampedCi !== ci) {
    ciInput.value = formatYMD(clampedCi.y, clampedCi.m, clampedCi.d);
  }
  const nextDay = addCalendarDays(clampedCi, 1);
  coInput.min = formatYMD(nextDay.y, nextDay.m, nextDay.d);
  const co = parseYMD(coInput.value);
  if (!co || diffCalendarDays(clampedCi, co) <= 0) {
    coInput.value = formatYMD(nextDay.y, nextDay.m, nextDay.d);
  }
  dateErrorEl.hidden = true;
}

function getBookingState() {
  const room = PROPERTY.rooms.find((r) => r.id === selectedId) || PROPERTY.rooms[0];
  const ciCal = parseYMD(ciInput.value);
  const coCal = parseYMD(coInput.value);
  const today = todayYMD();
  const rawNights = diffCalendarDays(ciCal, coCal);
  const validDates = Boolean(ciCal && coCal && diffCalendarDays(today, ciCal) >= 0 && rawNights > 0);
  const nights = validDates ? rawNights : 1;
  const pickupKey = Object.prototype.hasOwnProperty.call(PROPERTY.pickups, transferSelect.value)
    ? transferSelect.value
    : 'none';
  const pickup = PROPERTY.pickups[pickupKey];
  const rate = getRate();
  const totalUsd = room.usd * nights + pickup.fee;
  const totalLak = totalUsd * rate;

  return {
    room,
    ciStr: ciInput.value,
    coStr: coInput.value,
    validDates,
    nights,
    guests: guestsSelect.value || '2',
    pickupKey,
    pickup,
    totalUsd,
    totalLak,
  };
}

function updateEstimate() {
  const t = TEXT[lang];
  const st = getBookingState();
  const nightWord = st.nights === 1 ? t.nightOne : t.nightMany;
  document.getElementById('estLabel').textContent = `${st.nights} ${nightWord}`;
  document.getElementById('estRoom').textContent = st.room.name[lang] || st.room.name.en;
  const pNote = document.getElementById('estPickup');
  if (st.pickup.fee > 0) {
    pNote.textContent = formatPickupNote(st.pickup, lang);
    pNote.hidden = false;
  } else {
    pNote.hidden = true;
  }
  document.getElementById('estUsd').textContent = `$${st.totalUsd}`;
  document.getElementById('estLak').textContent = `≈ ${st.totalLak.toLocaleString('en-US')} LAK`;
}

function applyLang(nextLang) {
  lang = Object.prototype.hasOwnProperty.call(TEXT, nextLang) ? nextLang : 'en';
  if (lang === 'zh') ensureZhFont();
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = `${PROPERTY.name} — ${t.titleSuffix} | ${brandUpper}`;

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
  document.getElementById('wantSite').href = waLink(t.waStudio);
  if (!dateErrorEl.hidden) dateErrorEl.textContent = t.dateError;

  Array.from(transferSelect.options).forEach((opt) => {
    const p = PROPERTY.pickups[opt.value];
    if (p) opt.textContent = formatPickupOption(p, lang);
  });

  syncRoomsState();
  updateEstimate();
}

function selectRoom(id) {
  const room = PROPERTY.rooms.find((r) => r.id === id);
  if (!room) return;
  selectedId = room.id;
  syncGuestCapacity(room);
  syncRoomsState();
  updateEstimate();
}

// Delegated room click & keyboard selection (never wipes DOM or steals focus)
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

document.getElementById('langGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (btn) applyLang(btn.dataset.lang);
});

ciInput.addEventListener('change', () => { syncDates(); updateEstimate(); });
coInput.addEventListener('change', () => { syncDates(); updateEstimate(); });
transferSelect.addEventListener('change', updateEstimate);

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const t = TEXT[lang];
  const st = getBookingState();
  if (!st.validDates) {
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    ciInput.focus();
    return;
  }
  dateErrorEl.hidden = true;
  const name = guestNameInput.value.trim().slice(0, 80) || t.waGuestDefault;
  const nightWord = st.nights === 1 ? t.nightOne : t.nightMany;
  const roomName = st.room.name[lang] || st.room.name.en;
  const staffEn = lang !== 'en' ? ` (${st.room.name.en})` : '';
  const msg = [
    t.waIntro,
    `${t.nameLabel}: ${name}`,
    `${roomName}${staffEn} ($${st.room.usd}${t.perNight})`,
    `${st.ciStr} → ${st.coStr} (${st.nights} ${nightWord})`,
    `${t.gLabel}: ${st.guests}`,
    `${t.tLabel}: ${formatPickupOption(st.pickup, lang)}`,
    `${t.waTotal}: $${st.totalUsd} (≈ ${st.totalLak.toLocaleString('en-US')} LAK)`,
    t.waAvail,
  ].join('\n');

  openExternalSafe(waLink(msg, PROPERTY.whatsappNumber));
});

// Hydrate property & studio labels
document.getElementById('propertyTitle').textContent = PROPERTY.name;
const cfg = window.STUDIO_CONFIG || {};
const brandUpper = (cfg.brandName || 'Laven').toUpperCase();
document.getElementById('creditName').textContent = brandUpper;

buildTransferOptionsOnce();
buildRoomsDomOnce();
syncGuestCapacity(PROPERTY.rooms[0]);
applyLang('en');
