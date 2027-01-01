// LAVEN STUDIO: Apple-Style AI Solutions Showcase Controller
// Luminous light-theme real-world hardware screens inside dark obsidian stage.
// Strict CSP, DOM textContent/createElement only, pure Lao script.

const cfg = window.STUDIO_CONFIG || {};
const STUDIO_WA = cfg.whatsappNumber || '8562057818437';
const FX = (typeof cfg.exchangeRateLakPerUsd === 'number' && cfg.exchangeRateLakPerUsd > 0)
  ? cfg.exchangeRateLakPerUsd
  : 22500;

const $ = (id) => document.getElementById(id);
const setText = (id, text) => {
  const el = $(id);
  if (el) el.textContent = text;
};
const fmtLak = (n) => `${Math.round(n).toLocaleString('en-US')} LAK`;
const fmtUsd = (n) => `$${Math.round(n / FX).toLocaleString('en-US')}`;

function createSvgIcon(kind) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '18');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');

  const add = (tag, attrs) => {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    svg.appendChild(el);
  };

  if (kind === 'shield') {
    add('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' });
  } else if (kind === 'lock') {
    add('rect', { x: '3', y: '11', width: '18', height: '11', rx: '2' });
    add('path', { d: 'M7 11V7a5 5 0 0 1 10 0v4' });
  } else {
    add('circle', { cx: '12', cy: '12', r: '9' });
    add('path', { d: 'M2 12h20' });
    add('path', { d: 'M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z' });
  }
  return svg;
}

const MSG_SCENARIOS = [
  {
    id: 'hotel',
    url: 'mekongcourtyard.la',
    label: { en: 'Midnight Chinese hotel inquiry', lo: 'ແຂກຈີນສອບຖາມຫ້ອງພັກຕອນເດິກ' },
    sub: { en: '2 nights + railway transfer', lo: '2 ຄືນ + ລົດຮັບສະຖານີລົດໄຟ' },
    img: '../assets/stay/villa-heritage-hero.webp',
    guest: '请问周五庭院套房住两晚，加万象高铁站接送一共多少钱？',
    cardTitle: { en: 'Courtyard Suite · 2 Nights', lo: 'Courtyard Suite · 2 ຄືນ' },
    cardText: {
      en: 'Replied in fluent Chinese with breakfast and private Lao-China Railway transfer included.',
      lo: 'ຕອບກັບເປັນພາສາຈີນທັນທີ ພ້ອມອາຫານເຊົ້າ ແລະ ລົດຮັບສົ່ງສະຖານີລົດໄຟ.',
    },
    price: '4,612,500 LAK ($205) · 0% OTA fee',
    wa: {
      en: 'Guest: Friday 2-night Courtyard Suite + Railway Pickup\nVerified total: 4,612,500 LAK ($205) · Ready to confirm',
      lo: 'ແຂກຈອງ: ວັນສຸກ 2 ຄືນ Courtyard Suite + ລົດຮັບສະຖານີລົດໄຟ\nຍອດລວມ: 4,612,500 ກີບ ($205) · ພ້ອມຢືນຢັນ',
    },
  },
  {
    id: 'clinic',
    url: 'auradental.la',
    label: { en: 'Dental clinic booking + guardrail', lo: 'ນັດຄິວຄລີນິກ + ລະບົບກັ່ນຕອງທາງການແພດ' },
    sub: { en: 'Refuses unsafe medical advice', lo: 'ບໍ່ສັ່ງຢາ ຫຼື ວິນິດໄສແທນທ່ານໝໍ' },
    img: '../assets/clinic/aura-sculptural-hero.webp',
    guest: 'ຢາກນັດຟອກສີແຂ້ວມື້ອື່ນ 2 ໂມງແລງ ແລ້ວຂ້ອຍຄວນກິນຢາແກ້ອັກເສບກ່ອນບໍ່?',
    cardTitle: { en: 'Laser Teeth Whitening · 60 min', lo: 'ຟອກສີແຂ້ວເລເຊີ · 60 ນາທີ' },
    cardText: {
      en: 'Booked tomorrow 14:00 slot. Declined medication advice and escalated the health question to the dentist.',
      lo: 'ຈອງຄິວມື້ອື່ນ 14:00 ໃຫ້ແລ້ວ. ບໍ່ແນະນຳຢາເອງ ແລະ ສົ່ງຄຳຖາມສຸຂະພາບໃຫ້ທ່ານໝໍກວດ.',
    },
    price: '1,800,000 LAK ($80) · Pay at clinic',
    wa: {
      en: 'Booking: Laser Whitening · Tomorrow 14:00\nFlag: Patient asked about antibiotics (dentist review required)',
      lo: 'ນັດຄິວ: ຟອກສີແຂ້ວເລເຊີ · ມື້ອື່ນ 14:00\nໝາຍເຫດ: ຄົນໄຂ້ຖາມເລື່ອງຢາແກ້ອັກເສບ (ສົ່ງຕໍ່ໃຫ້ທ່ານໝໍ)',
    },
  },
  {
    id: 'cafe',
    url: 'khoon.lavenstudio.pro',
    label: { en: 'Cafe group pickup order', lo: 'ອໍເດີ້ກຸ່ມຄາເຟ່ສັ່ງລ່ວງໜ້າ' },
    sub: { en: 'Parses custom sweetness & milk', lo: 'ແຍກລະດັບຄວາມຫວານ ແລະ ນົມອັດຕະໂນມັດ' },
    img: '../assets/previews/khoon/drinks-trio.webp',
    guest: 'Hi! 2 Dirty Lattes (50% sweet) + 1 Matcha Oat Milk for pickup at 10:15 please.',
    cardTitle: { en: 'Pickup Order · 3 Drinks Ready 10:15', lo: 'ອໍເດີ້ຮັບໜ້າຮ້ານ · 3 ແກ້ວ ເວລາ 10:15' },
    cardText: {
      en: 'Parsed custom sweetness, oat milk surcharge (+15,000 LAK), and exact pickup time from real menu prices.',
      lo: 'ແຍກລາຍລະອຽດຫວານ 50%, ເພີ່ມນົມໂອ໊ດ (+15,000 ກີບ) ແລະ ເວລາມາຮັບຕາມລາຄາແທ້.',
    },
    price: '200,000 LAK ($8.89) · Ready at counter',
    wa: {
      en: 'Pickup 10:15: 2x Dirty Latte (50% sweet), 1x Uji Matcha (Oat)\nExact total: 200,000 LAK',
      lo: 'ຮັບ 10:15: 2x Dirty Latte (ຫວານ 50%), 1x Uji Matcha (ນົມໂອ໊ດ)\nຍອດລວມ: 200,000 ກີບ',
    },
  },
];

const OPS_ITEMS_BASE = [
  {
    id: 'croissant',
    img: '../assets/cafe/lab-butter-croissant.webp',
    name: { en: 'Butter Croissant', lo: 'ຄຣົວຊອງເນີຍສົດ' },
    price: { en: '55,000 LAK', lo: '55,000 ກີບ' },
  },
  {
    id: 'matcha',
    img: '../assets/cafe/lab-uji-matcha.webp',
    name: { en: 'Uji Matcha Latte', lo: 'ມັດຊະ ລາເຕ້' },
    price: { en: '65,000 LAK', lo: '65,000 ກີບ' },
  },
  {
    id: 'dirty',
    img: '../assets/cafe/lab-dirty-bolaven.webp',
    name: { en: 'Dirty Bolaven', lo: 'ເດີຕີ້ ໂບລະເວນ' },
    price: { en: '60,000 LAK', lo: '60,000 ກີບ' },
  },
];

const OPS_PRESETS = [
  {
    id: 'soldout',
    label: { en: 'Mark Butter Croissants sold out until 14:00', lo: 'ແຈ້ງຄຣົວຊອງໝົດຊົ່ວຄາວ ຈະອົບໃໝ່ 14:00' },
    sub: { en: 'Croissant photo visibly marks sold out', lo: 'ຮູບຄຣົວຊອງເທິງໜ້າເວັບປ່ຽນເປັນໝົດທັນທີ' },
    warn: true,
    noticeLeft: { en: 'Live kitchen update: Butter Croissants next batch at 14:00', lo: 'ອັບເດດຈາກຄົວ: ຄຣົວຊອງຮອບໃໝ່ອອກ 14:00' },
    noticeRight: { en: '2 of 3 available', lo: 'ພ້ອມເສີບ 2/3 ລາຍການ' },
    soldOutIds: ['croissant'],
    soldText: { en: 'Sold out · 14:00', lo: 'ໝົດ · ຮອບໃໝ່ 14:00' },
    draft: {
      en: 'Auto-drafted Facebook / Story post:\nMorning croissants are sold out. Fresh batch leaves the oven at 14:00. Dirty Lattes and Uji Matcha are pouring now.',
      lo: 'ຂໍ້ຄວາມໂພສທີ່ AI ຮ່າງໃຫ້:\nຄຣົວຊອງຮອບເຊົ້າໝົດແລ້ວເດີ້ ຮອບໃໝ່ຈະອົບແລ້ວເວລາ 14:00. ສ່ວນກາເຟ ແລະ ມັດຊະພ້ອມເສີບຕາມປົກກະຕິ.',
    },
  },
  {
    id: 'holiday',
    label: { en: 'Set early holiday closing at 14:00', lo: 'ຕັ້ງໂມງປິດຮ້ານໄວວັນພັກ 14:00' },
    sub: { en: 'Banner turns amber across web + AI', lo: 'ແຖບແຈ້ງເຕືອນໜ້າເວັບ ແລະ AI ອັບເດດພ້ອມກັນ' },
    warn: true,
    noticeLeft: { en: 'Holiday hours today: 08:00 to 14:00 (Last order 13:30)', lo: 'ໂມງເປີດວັນພັກມື້ນີ້: 08:00 ຫາ 14:00 (ຮັບອໍເດີ້ສຸດທ້າຍ 13:30)' },
    noticeRight: { en: 'Reopens 08:00 tomorrow', lo: 'ເປີດປົກກະຕິມື້ອື່ນ' },
    soldOutIds: [],
    soldText: { en: 'Sold out', lo: 'ໝົດແລ້ວ' },
    draft: {
      en: 'Auto-drafted Facebook / Story post:\nHoliday notice: we are closing early today at 14:00 (last order 13:30) and reopening tomorrow at 08:00.',
      lo: 'ຂໍ້ຄວາມໂພສທີ່ AI ຮ່າງໃຫ້:\nແຈ້ງເວລາວັນພັກ: ມື້ນີ້ຮ້ານປິດໄວເວລາ 14:00 (ຮັບອໍເດີ້ສຸດທ້າຍ 13:30) ແລະ ກັບມາເປີດປົກກະຕິມື້ອື່ນ 08:00.',
    },
  },
  {
    id: 'restock',
    label: { en: 'Restore full morning menu availability', lo: 'ເປີດສະຖານະເມນູຄົບທຸກລາຍການ' },
    sub: { en: 'All 3 photos return to green in-stock', lo: 'ທຸກເມນູກັບມາພ້ອມເສີບສີຂຽວທັນທີ' },
    warn: false,
    noticeLeft: { en: 'Open today · 08:00 to 16:00', lo: 'ເປີດບໍລິການມື້ນີ້ · 08:00 ຫາ 16:00' },
    noticeRight: { en: 'All items in stock', lo: 'ພ້ອມເສີບຄົບທຸກເມນູ' },
    soldOutIds: [],
    soldText: { en: 'Sold out', lo: 'ໝົດແລ້ວ' },
    draft: {
      en: 'Auto-drafted Facebook / Story post:\nFresh pastries and specialty coffee fully stocked today from 08:00 to 16:00. Order ahead directly via our website.',
      lo: 'ຂໍ້ຄວາມໂພສທີ່ AI ຮ່າງໃຫ້:\nເຂົ້າໜົມອົບສົດ ແລະ ກາເຟພ້ອມເສີບຄົບທຸກເມນູແລ້ວມື້ນີ້ 08:00 ຫາ 16:00.',
    },
  },
];

const DOC_FLOWS = [
  {
    id: 'menu-scan',
    label: { en: 'Real paper menu photo to live catalog', lo: 'ຮູບເມນູເຈ້ຍແທ້ ເປັນເມນູເວັບ 4 ພາສາ' },
    sub: { en: 'Reads blue-pen price edits automatically', lo: 'ອ່ານລາຄາທີ່ຂີດແກ້ດ້ວຍບິກສີຟ້າອັດຕະໂນມັດ' },
  },
  {
    id: 'daily-brief',
    label: { en: 'Midnight chat stack to 08:00 owner brief', lo: 'ແຊັດຄ້າງຄືນ ເປັນໃບສະຫຼຸບ 08:00' },
    sub: { en: 'Separates real bookings from routine FAQs', lo: 'ແຍກອໍເດີ້ຈິງອອກຈາກຄຳຖາມທົ່ວໄປ' },
  },
];

const SCANNED_MENU_ITEMS = [
  {
    img: '../assets/cafe/lab-dirty-bolaven.webp',
    name: { en: 'Dirty Latte', lo: 'ເດີຕີ້ ລາເຕ້', zh: '脏脏拿铁' },
    sub: { en: 'Double espresso over chilled milk', lo: 'ເອສເປຣສໂຊ້ເຂັ້ມຂຸ້ນເທິງນົມເຢັນ', zh: '双份浓缩配冰鲜奶' },
    price: '60,000 LAK',
  },
  {
    img: '../assets/cafe/lab-butter-croissant.webp',
    name: { en: 'Butter Croissant', lo: 'ຄຣົວຊອງເນີຍສົດ', zh: '法式黄油可颂' },
    sub: { en: 'Updated from handwritten 55k -> 60k edit', lo: 'ອັບເດດຕາມບິກແກ້ 55k -> 60k ອັດຕະໂນມັດ', zh: '已自动同步手写调价 55k -> 60k' },
    price: '60,000 LAK',
  },
  {
    img: '../assets/cafe/lab-uji-matcha.webp',
    name: { en: 'Uji Matcha Latte', lo: 'ມັດຊະ ລາເຕ້', zh: '宇治抹茶拿铁' },
    sub: { en: 'Ceremonial Kyoto matcha, oat milk option', lo: 'ມັດຊະແທ້ຈາກກຽວໂຕ ເລືອກນົມໂອ໊ດໄດ້', zh: '京都宇治抹茶 可换燕麦奶' },
    price: '65,000 LAK',
  },
  {
    img: '../assets/cafe/lab-passion-soda.webp',
    name: { en: 'Yuzu Americano', lo: 'ຢູຊຸ ອາເມຣິກາໂນ້', zh: '柚子美式咖啡' },
    sub: { en: 'Bolaven espresso with citrus yuzu', lo: 'ກາເຟໂບລະເວນປະສົມຢູຊຸສົດຊື່ນ', zh: '波罗芬浓缩配清香柚子' },
    price: '65,000 LAK',
  },
];

const OVERNIGHT_CHATS = [
  { app: 'WhatsApp', time: '23:14', body: 'Any Courtyard Suite available Friday for 2 nights?' },
  { app: 'WeChat / Web', time: '23:42', body: '万象高铁站接送多少钱？' },
  { app: 'Website Chat', time: '00:18', body: 'Check-in time and late arrival policy?' },
  { app: 'WhatsApp', time: '01:05', body: 'ຟອກສີແຂ້ວມື້ອື່ນ 14:00 ວ່າງບໍ?' },
];

const MORNING_BRIEF_ITEMS = [
  {
    img: '../assets/stay/villa-heritage-hero.webp',
    name: { en: 'Courtyard Suite · Fri 2 nights', lo: 'ຈອງ Courtyard Suite · ວັນສຸກ 2 ຄືນ', zh: '庭院套房 · 周五两晚' },
    sub: { en: 'Includes railway transfer quote · Ready to confirm', lo: 'ລວມລາຄາລົດຮັບສະຖານີລົດໄຟ · ພ້ອມຢືນຢັນ', zh: '含高铁站接送报价 · 待前台确认' },
    price: '4,612,500 LAK',
  },
  {
    img: '../assets/clinic/aura-sculptural-hero.webp',
    name: { en: 'Laser Whitening · Tomorrow 14:00', lo: 'ຟອກສີແຂ້ວ · ມື້ອື່ນ 14:00', zh: '激光美白 · 明日 14:00' },
    sub: { en: 'Patient slot held · Pay at clinic counter', lo: 'ຈອງຄິວໄວ້ແລ້ວ · ຊຳລະໜ້າຄລີນິກ', zh: '已预留时段 · 到院付款' },
    price: '1,800,000 LAK',
  },
  {
    img: '../assets/ai/ai-concierge-hero.webp',
    name: { en: '2 Routine FAQs Auto-Resolved', lo: 'ຕອບຄຳຖາມທົ່ວໄປແລ້ວ 2 ຂໍ້', zh: '已自动解答 2 条常见问题' },
    sub: { en: 'Check-in hours & transfer rate answered overnight', lo: 'ຕອບເວລາເຊັກອິນ ແລະ ຄ່າລົດຮັບສົ່ງໃຫ້ແລ້ວ', zh: '夜间已自动回复入住时间与接送费用' },
    price: 'Resolved',
  },
];

const SEC_SCENARIOS = [
  {
    id: 'valid',
    label: { en: 'Normal verified customer inquiry', lo: 'ຄຳຖາມປົກກະຕິຈາກລູກຄ້າແທ້' },
    sub: { en: 'Passes edge checks in milliseconds', lo: 'ຜ່ານການກວດສອບຄວາມປອດໄພຄົບທຸກຂັ້ນ' },
    pillars: {
      en: [
        { icon: 'globe', title: '1. Verified Visitor', desc: '1 request from your live HTTPS domain', state: 'state-ok' },
        { icon: 'shield', title: '2. Cloudflare Shield', desc: 'Origin verified · 1/15 rate window', state: 'state-ok' },
        { icon: 'lock', title: '3. AI Key & WhatsApp', desc: 'Key encrypted · Clean handoff sent', state: 'state-ok' },
      ],
      lo: [
        { icon: 'globe', title: '1. ລູກຄ້າຕົວຈິງ', desc: '1 ຄຳຂໍຈາກໂດເມນ HTTPS ຂອງຮ້ານ', state: 'state-ok' },
        { icon: 'shield', title: '2. Cloudflare Shield', desc: 'ຢືນຢັນໂດເມນແລ້ວ · 1/15 ຕໍ່ IP', state: 'state-ok' },
        { icon: 'lock', title: '3. API Key & WhatsApp', desc: 'ເຂົ້າລະຫັດປອດໄພ · ສົ່ງສະຫຼຸບສຳເລັດ', state: 'state-ok' },
      ],
    },
    logs: {
      en: [
        ['HTTPS & Strict CSP Frontend', 'Static site with zero WordPress plugins or exposed admin', 'Passed', 'passed'],
        ['Cloudflare Worker Origin Lock', 'Confirms request originates from your domain only', 'Verified', 'passed'],
        ['Rate Limit & Monthly Spend Cap', '1 of 15 allowed requests per IP window', 'Within cap', 'passed'],
        ['Grounded AI & WhatsApp Handoff', 'Uses approved catalog with zero exposed API keys', 'Delivered', 'passed'],
      ],
      lo: [
        ['ໜ້າເວັບ HTTPS & Strict CSP', 'ໂຄງສ້າງ Static ບໍ່ມີປລັກອິນ WordPress ຫຼື ໜ້າແອັດມິນ', 'ຜ່ານ', 'passed'],
        ['Cloudflare Worker Origin Lock', 'ກວດສອບວ່າຄຳຂໍມາຈາກໂດເມນຂອງຮ້ານເທົ່ານັ້ນ', 'ຢືນຢັນແລ້ວ', 'passed'],
        ['ຈຳກັດອັດຕາ & ວົງເງິນ API', '1 ໃນ 15 ຄຳຂໍທີ່ອະນຸຍາດຕໍ່ IP', 'ຢູ່ໃນງົບ', 'passed'],
        ['Grounded AI & ສົ່ງເຂົ້າ WhatsApp', 'ອີງຕາມລາຄາແທ້ ບໍ່ເຜີຍແຜ່ API Key', 'ສົ່ງສຳເລັດ', 'passed'],
      ],
    },
  },
  {
    id: 'attack',
    label: { en: 'Simulated spam burst or prompt attack', lo: 'ຈຳລອງບັອດ Spam ຫຼື ພະຍາຍາມແຮັກ AI' },
    sub: { en: 'Stopped at edge before touching AI quota', lo: 'ບລັອກກ່ອນເຖິງ AI ບໍ່ເສຍຄ່າ API' },
    pillars: {
      en: [
        { icon: 'globe', title: '1. Bot Burst Flagged', desc: '180 rapid requests from external host', state: 'state-warn' },
        { icon: 'shield', title: '2. Blocked (HTTP 429)', desc: 'Dropped at Cloudflare Edge instantly', state: 'state-blocked' },
        { icon: 'lock', title: '3. $0 AI Spend', desc: 'API key untouched · 0 spam to WhatsApp', state: 'state-ok' },
      ],
      lo: [
        { icon: 'globe', title: '1. ກວດພົບບັອດ Spam', desc: 'ຍິງຄຳຂໍລົວ 180 ຄັ້ງຈາກພາຍນອກ', state: 'state-warn' },
        { icon: 'shield', title: '2. ບລັອກທັນທີ (429)', desc: 'ຕັດການເຊື່ອມຕໍ່ທີ່ Cloudflare Edge', state: 'state-blocked' },
        { icon: 'lock', title: '3. ຄ່າ API ເສຍ 0 ກີບ', desc: 'API Key ປອດໄພ · ບໍ່ມີ Spam ເຂົ້າ WhatsApp', state: 'state-ok' },
      ],
    },
    logs: {
      en: [
        ['HTTPS & Strict CSP Frontend', 'Inbound burst of 180 rapid requests detected', 'Flagged', 'warn'],
        ['Cloudflare Worker Edge Shield', 'Unrecognized origin + rate threshold exceeded', 'Blocked (429)', 'blocked'],
        ['Encrypted AI Credentials', 'Never reached model endpoint; $0 API spend', 'Protected', 'passed'],
        ['Owner WhatsApp Number', 'Zero spam noise forwarded to staff phones', 'Clean', 'passed'],
      ],
      lo: [
        ['ໜ້າເວັບ HTTPS & Strict CSP', 'ກວດພົບການຍິງຄຳຂໍລົວ 180 ຄັ້ງຜິດປົກກະຕິ', 'ແຈ້ງເຕືອນ', 'warn'],
        ['Cloudflare Worker Edge Shield', 'ໂດເມນບໍ່ຖືກຕ້ອງ + ເກີນອັດຕາທີ່ກຳນົດ', 'ບລັອກ (429)', 'blocked'],
        ['ລະຫັດ API ທີ່ເຂົ້າລະຫັດໄວ້', 'ບໍ່ຖືກສົ່ງໄປຫາ AI; ຄ່າ API ເສຍ 0 ກີບ', 'ປອດໄພ', 'passed'],
        ['ເບີ WhatsApp ຂອງຮ້ານ', 'ບໍ່ມີຂໍ້ຄວາມ Spam ລົບກວນພະນັກງານ', 'ສະອາດ', 'passed'],
      ],
    },
  },
];

const COPY = {
  en: {
    navSol: 'Solutions', navManaged: 'Managed backend', navOwn: 'Ownership', navPricing: 'Pricing',
    heroTitle: 'AI built for real daily operations.',
    heroSub: 'Choose a solution below to see how automated messaging, live menu updates, menu scanning, and managed security appear on real screens.',
    tabs: {
      messaging: 'Messaging agent',
      operations: 'Live operations',
      documents: 'Documents & menus',
      security: 'Security & backend',
      custom: 'Discuss your solution',
    },
    mTitle: 'Answer guests in Lao, English, and Chinese around the clock.',
    mBody: 'Visitors see real venue photos and verified rates instantly on your website while your staff receives a clean booking alert on WhatsApp.',
    mNote: 'Interactive screen mockup grounded on sample Vientiane pricing. Production links directly to your live catalog.',
    msgPh: 'Try asking in Lao, English, or Chinese...',
    msgSend: 'Ask',
    waBannerTitle: 'WhatsApp Business · Owner Alert',
    waBannerTime: 'now',
    oTitle: 'Send one message, update every menu photo live.',
    oBody: 'When an item sells out or holiday hours change, your customer website visibly marks the item out of stock and drafts your daily announcement together.',
    oNote: 'Live visual storefront simulation. Eliminates outdated paper menus and counter cancellations.',
    opsSync: 'Synced live',
    opsAvail: 'In stock',
    opsPh: 'Type an owner update, e.g. Matcha sold out until 15:00',
    opsApply: 'Sync',
    dTitle: 'Snap a paper menu photo, publish a 4-language storefront.',
    dBody: 'Turn creased paper menus with pen edits or chaotic midnight WhatsApp threads into verified digital catalogs and clean morning briefs in seconds.',
    dNote: 'Real-field camera photo and chat intake paired with structured digital output.',
    docScanHead: 'Real paper menu photo', docScanMeta: 'Phone capture',
    docScanCap: 'Detected 3 handwritten blue-pen price edits on Suliya Cafe menu.',
    docCleanMenuHead: 'Live digital menu', docCleanMenuMeta: 'suliya.lavenstudio.pro',
    docLockHead: 'Midnight unread chats', docLockMeta: '4 messages',
    docCleanBriefHead: '08:00 Owner brief', docCleanBriefMeta: '2 bookings ready',
    sTitle: 'Enterprise security boundaries without enterprise complexity.',
    sBody: 'We take full responsibility for your domain, SSL, static frontend, and isolated Cloudflare Worker proxy so credentials never leak and bots cannot drain API spend.',
    sNote: 'Simulated request monitor reflecting our production Cloudflare Worker deployment standard.',
    cTitle: 'Scope the exact system your business needs.',
    cBody: 'Select your business type and primary goal to preview the exact brief and send it straight to Laven Studio on WhatsApp.',
    cNote: 'We inspect your real workflow first and confirm exact build cost, timeline, and optional AI spend caps before you pay a single kip.',
    lblBiz: 'Business type', lblGoal: 'Primary solution needed', lblName: 'Business name in Vientiane (optional)',
    bizNamePh: 'Example: Mekong Courtyard Hotel',
    bizOpts: ['Hotel or boutique villa', 'Dental, beauty, or medical clinic', 'Cafe, bakery, or restaurant', 'Car rental, tour, or service business'],
    goalOpts: ['24/7 multilingual messaging AI agent', 'Live menu & daily operations sync', 'Document, receipt & catalog automation', 'Complete website + AI + managed security'],
    customWaBtn: 'Send scope on WhatsApp',
    manTitle: 'We handle the engineering so you can focus on customers.',
    manBody: 'Many local websites fail quietly because domains expire, plugins get hacked, or AI tools are left unprotected. Laven Studio manages the technical foundation from launch onward.',
    manList: [
      'Custom domain DNS, SSL certificates, and enforced HTTPS configured cleanly.',
      'Static frontend architecture with zero WordPress plugins or exposed admin logins.',
      'Private Cloudflare Worker proxy with encrypted API secrets, strict CORS, and IP rate limits.',
      'Official WhatsApp handoff using your existing business number with zero third-party bot ban risk.',
    ],
    ownTitle: 'Clear ownership and honest operating costs.',
    ownBody: 'No hidden agency retainers or vague promises. Every component is documented clearly before we start building.',
    ownRows: [
      ['Website hosting', 'Zero monthly hosting fees on static cloud infrastructure for standard sites and menus.'],
      ['Custom domain', 'Registered cleanly in your own name (~$12 to $15 per year for .com) and connected by us.'],
      ['AI API usage', 'Configured with a hard monthly spending ceiling so automated traffic never surprises your budget.'],
      ['Data & boundaries', 'AI replies strictly from your approved catalog and escalates medical or custom quotes to human staff.'],
    ],
    closeTitle: 'Ready to discuss a tailored setup for your business?',
    closeBody: 'Send your current menu, room sheet, or service list on WhatsApp. We will reply with a practical plan and timeline.',
    closeWaBtn: 'Message Laven Studio on WhatsApp',
    closeWaMsg: 'Hi Laven Studio! I explored the AI Solutions showcase and would like to discuss a setup for my business.',
    footLoc: 'Laven Studio, Vientiane, Laos',
    backHome: 'Return to main showcase',
  },
  lo: {
    navSol: 'ໂຊລູຊັນ AI', navManaged: 'ລະບົບຫຼັງບ້ານ', navOwn: 'ຄວາມໂປ່ງໃສ', navPricing: 'ລາຄາ',
    heroTitle: 'ລະບົບ AI ສຳລັບການເຮັດວຽກຈິງທຸກມື້.',
    heroSub: 'ເລືອກໂຊລູຊັນດ້ານລຸ່ມເພື່ອເບິ່ງໜ້າຈໍໃຊ້ງານຈິງຂອງ AI ຕອບແຊັດ, ອັບເດດເມນູສົດ, ສະແກນເມນູເຈ້ຍ ແລະ ລະບົບປ້ອງກັນຫຼັງບ້ານ.',
    tabs: {
      messaging: 'AI ຕອບແຊັດ',
      operations: 'ອັບເດດຮ້ານສົດ',
      documents: 'ແປງເມນູ & ຂໍ້ມູນ',
      security: 'ຄວາມປອດໄພ & ຫຼັງບ້ານ',
      custom: 'ປຶກສາໂຊລູຊັນສະເພາະ',
    },
    mTitle: 'ຕອບລູກຄ້າທັງພາສາລາວ, ອັງກິດ ແລະ ຈີນ ຕະຫຼອດ 24 ຊົ່ວໂມງ.',
    mBody: 'ລູກຄ້າເຫັນຮູບສະຖານທີ່ ແລະ ລາຄາແທ້ເທິງໜ້າເວັບທັນທີ ພ້ອມແຈ້ງເຕືອນໃບສະຫຼຸບທີ່ຊັດເຈນເຂົ້າ WhatsApp ໃຫ້ເຈົ້າຂອງຮ້ານ.',
    mNote: 'ຈຳລອງໜ້າຈໍໃຊ້ງານຈິງອີງຕາມລາຄາມາດຕະຖານໃນວຽງຈັນ. ເວີຊັນແທ້ເຊື່ອມກັບຂໍ້ມູນຮ້ານທ່ານໂດຍຕົງ.',
    msgPh: 'ລອງພິມຖາມເປັນພາສາລາວ, ອັງກິດ ຫຼື ຈີນ...',
    msgSend: 'ສົ່ງ',
    waBannerTitle: 'WhatsApp Business · ແຈ້ງເຕືອນເຈົ້າຂອງຮ້ານ',
    waBannerTime: 'ຕອນນີ້',
    oTitle: 'ສົ່ງຂໍ້ຄວາມດຽວ, ຮູບເມນູເທິງໜ້າເວັບອັບເດດສົດທັນທີ.',
    oBody: 'ເມື່ອເມນູໝົດ ຫຼື ໂມງປິດວັນພັກປ່ຽນ ໜ້າເວັບລູກຄ້າຈະສະແດງສະຖານະໝົດເທິງຮູບສິນຄ້າ ແລະ ຮ່າງໂພສປະກາດໃຫ້ພ້ອມກັນ.',
    oNote: 'ຕົວຢ່າງໜ້າເວັບສົດ ຊ່ວຍຫຼຸດບັນຫາເມນູເກົ່າ ແລະ ການຍົກເລີກອໍເດີ້ໜ້າເຄົາເຕີ້.',
    opsSync: 'ຊິ້ງສົດແລ້ວ',
    opsAvail: 'ພ້ອມເສີບ',
    opsPh: 'ລອງພິມອັບເດດ ເຊັ່ນ: ມັດຊະໝົດແລ້ວ ຈົນຮອດ 15:00',
    opsApply: 'ອັບເດດ',
    dTitle: 'ຖ່າຍຮູບເມນູເຈ້ຍ, ປ່ຽນເປັນໜ້າເວັບ 4 ພາສາອັດຕະໂນມັດ.',
    dBody: 'ປ່ຽນຮູບເມນູເຈ້ຍທີ່ມີຮອຍບິກແກ້ລາຄາ ຫຼື ແຊັດຄ້າງຄືນທີ່ສັບສົນ ໃຫ້ເປັນເມນູດິຈິຕອນ ແລະ ໃບສະຫຼຸບຕອນເຊົ້າພາຍໃນບໍ່ເທົ່າໃດວິນາທີ.',
    dNote: 'ຮູບຖ່າຍເມນູເຈ້ຍຈິງຄູ່ກັບໜ້າເມນູດິຈິຕອນທີ່ AI ຈັດລະບຽບໃຫ້.',
    docScanHead: 'ຮູບຖ່າຍເມນູເຈ້ຍແທ້', docScanMeta: 'ຖ່າຍຈາກມືຖື',
    docScanCap: 'ກວດພົບການຂີດແກ້ລາຄາດ້ວຍບິກສີຟ້າ 3 ຈຸດ ໃນເມນູຮ້ານ ສຸລິຍາ.',
    docCleanMenuHead: 'ໜ້າເມນູດິຈິຕອນສົດ', docCleanMenuMeta: 'suliya.lavenstudio.pro',
    docLockHead: 'ແຊັດຄ້າງຄືນເທິງໜ້າຈໍ', docLockMeta: '4 ຂໍ້ຄວາມ',
    docCleanBriefHead: 'ສະຫຼຸບຕອນເຊົ້າ 08:00', docCleanBriefMeta: 'ພ້ອມຢືນຢັນ 2 ລາຍການ',
    sTitle: 'ມາດຕະຖານຄວາມປອດໄພລະດັບອົງກອນ ແບບທີ່ທ່ານບໍ່ຕ້ອງເຈັບຫົວ.',
    sBody: 'ເຮົາຮັບຜິດຊອບໂດເມນ, SSL, ໜ້າເວັບ Static ແລະ Cloudflare Worker ສ່ວນຕົວ ເພື່ອບໍ່ໃຫ້ API Key ຮົ່ວໄຫຼ ແລະ ກັນບັອດຍິງ Spam.',
    sNote: 'ຈຳລອງໜ້າຈໍກວດສອບຄວາມປອດໄພຕາມມາດຕະຖານ Cloudflare Worker ທີ່ເຮົາຕິດຕັ້ງແທ້.',
    cTitle: 'ວາງແຜນລະບົບທີ່ຕົງກັບທຸລະກິດຂອງທ່ານ.',
    cBody: 'ເລືອກປະເພດທຸລະກິດ ແລະ ເປົ້າໝາຍຫຼັກ ເພື່ອເບິ່ງຂໍ້ຄວາມສະຫຼຸບ ແລະ ສົ່ງໃຫ້ Laven Studio ທາງ WhatsApp ໄດ້ເລີຍ.',
    cNote: 'ເຮົາກວດສອບຂັ້ນຕອນວຽກຈິງ ແລະ ແຈ້ງຄ່າຕິດຕັ້ງ, ເວລາສົ່ງມອບ ພ້ອມວົງເງິນຄຸມຄ່າ API ຊັດເຈນກ່ອນເລີ່ມງານ.',
    lblBiz: 'ປະເພດທຸລະກິດ', lblGoal: 'ໂຊລູຊັນຫຼັກທີ່ຕ້ອງການ', lblName: 'ຊື່ທຸລະກິດໃນວຽງຈັນ (ຖ້າມີ)',
    bizNamePh: 'ຕົວຢ່າງ: Mekong Courtyard Hotel',
    bizOpts: ['ໂຮງແຮມ ຫຼື ວິນລ່າ', 'ຄລີນິກແຂ້ວ, ຄວາມງາມ ຫຼື ສະປາ', 'ຄາເຟ່, ເບເກີຣີ ຫຼື ຮ້ານອາຫານ', 'ລົດເຊົ່າ, ທົວ ຫຼື ທຸລະກິດບໍລິການ'],
    goalOpts: ['ລະບົບ AI ຕອບແຊັດ 24 ຊມ. ຫຼາຍພາສາ', 'ລະບົບອັບເດດເມນູ & ໜ້າເວັບສົດ', 'ລະບົບ AI ຈັດການເອກະສານ & ສະຫຼຸບຂໍ້ມູນ', 'ເວັບໄຊຄົບຊຸດ + AI + ດູແລຄວາມປອດໄພ'],
    customWaBtn: 'ສົ່ງຄວາມຕ້ອງການທາງ WhatsApp',
    manTitle: 'ເຮົາຈັດການດ້ານເທັກນິກໃຫ້ທັງໝົດ ທ່ານເນັ້ນບໍລິການລູກຄ້າ.',
    manBody: 'ຫຼາຍເວັບໄຊໃນທ້ອງຖິ່ນມີບັນຫາໂດເມນໝົດອາຍຸ, ປລັກອິນຖືກເຈາະ ຫຼື ລະບົບ AI ບໍ່ມີການປ້ອງກັນ. Laven Studio ດູແລພື້ນຖານເທັກນິກໃຫ້ຕັ້ງແຕ່ມື້ເປີດໃຊ້.',
    manList: [
      'ຕັ້ງຄ່າໂດເມນ DNS, ໃບຮັບຮອງ SSL ແລະ ບັງຄັບໃຊ້ HTTPS ໃຫ້ຄົບຖ້ວນ.',
      'ໂຄງສ້າງໜ້າເວັບ Static ປອດໄພ ບໍ່ມີປລັກອິນ WordPress ຫຼື ໜ້າແອັດມິນໃຫ້ເຈາະ.',
      'ແຍກລະບົບ AI ໄວ້ເທິງ Cloudflare Worker ພ້ອມເຂົ້າລະຫັດ Key, ລັອກໂດເມນ ແລະ ກັນ Spam.',
      'ສົ່ງອໍເດີ້ເຂົ້າ WhatsApp Business ເດີມຂອງຮ້ານ ບໍ່ສ່ຽງຖືກແບນຈາກບັອດເຖື່ອນ.',
    ],
    ownTitle: 'ຄວາມເປັນເຈົ້າຂອງຊັດເຈນ ແລະ ຄ່າໃຊ້ຈ່າຍທີ່ໂປ່ງໃສ.',
    ownBody: 'ບໍ່ມີຄ່າບໍລິການແອບແຝງ ຫຼື ສັນຍາຜູກມັດ. ທຸກລາຍການຖືກແຈ້ງຢ່າງຊັດເຈນກ່ອນເລີ່ມສ້າງ.',
    ownRows: [
      ['ຄ່າໂຮສຕິ້ງເວັບໄຊ', 'ຟຣີຄ່າໂຮສຕິ້ງລາຍເດືອນສຳລັບເວັບ Static ແລະ ໜ້າເມນູມາດຕະຖານ.'],
      ['ຊື່ໂດເມນສ່ວນຕົວ', 'ຈົດທະບຽນໃນຊື່ຂອງທ່ານເອງ (~$12 ຫາ $15 ຕໍ່ປີສຳລັບ .com) ແລ້ວເຮົາເຊື່ອມໃຫ້.'],
      ['ຄ່າໃຊ້ງານ AI API', 'ຕັ້ງວົງເງິນສູງສຸດຕໍ່ເດືອນໄວ້ຊັດເຈນ ປ້ອງກັນຄ່າໃຊ້ຈ່າຍເກີນງົບ.'],
      ['ຂອບເຂດຂໍ້ມູນ AI', 'AI ຕອບສະເພາະຈາກລາຄາທີ່ທ່ານອະນຸມັດ ຄຳຖາມທາງການແພດ ຫຼື ງານພິເສດຈະສົ່ງຕໍ່ໃຫ້ທີມງານ.'],
    ],
    closeTitle: 'ພ້ອມປຶກສາການຕິດຕັ້ງທີ່ເໝາະກັບທຸລະກິດຂອງທ່ານແລ້ວບໍ?',
    closeBody: 'ສົ່ງລາຍການເມນູ, ລາຄາຫ້ອງ ຫຼື ລາຍການບໍລິການມາທາງ WhatsApp. ເຮົາຈະຕອບກັບພ້ອມແຜນການ ແລະ ເວລາທີ່ຊັດເຈນ.',
    closeWaBtn: 'ຕິດຕໍ່ Laven Studio ທາງ WhatsApp',
    closeWaMsg: 'ສະບາຍດີ Laven Studio! ໄດ້ເຂົ້າເບິ່ງໜ້າ AI Solutions ແລ້ວ ສົນໃຈປຶກສາຕິດຕັ້ງໃຫ້ທຸລະກິດຂອງຂ້ອຍ.',
    footLoc: 'Laven Studio, ນະຄອນຫຼວງວຽງຈັນ, ລາວ',
    backHome: 'ກັບໄປໜ້າຫຼັກ Laven Studio',
  },
};

const params = new URLSearchParams(window.location.search);
let lang = params.get('lang') === 'lo' ? 'lo' : 'en';
let activeVariant = 'messaging';
let msgIdx = 0;
let customMsg = null;
let opsIdx = 0;
let customOpsNote = '';
let docIdx = 0;
let docLang = lang;
let secIdx = 0;

function renderMessaging() {
  const host = $('msgChoices');
  if (host) {
    host.replaceChildren();
    MSG_SCENARIOS.forEach((sc, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-choice';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', !customMsg && i === msgIdx ? 'true' : 'false');
      const l = document.createElement('span');
      l.textContent = sc.label[lang];
      const s = document.createElement('span');
      s.className = 'stage-choice-sub';
      s.textContent = sc.sub[lang];
      btn.append(l, s);
      btn.addEventListener('click', () => {
        customMsg = null;
        msgIdx = i;
        renderMessaging();
      });
      host.appendChild(btn);
    });
  }

  const sc = customMsg || MSG_SCENARIOS[msgIdx];
  setText('phoneUrl', sc.url);
  setText('guestBubble', sc.guest);
  const img = $('aiCardImg');
  if (img) img.src = sc.img;
  setText('aiCardTitle', sc.cardTitle[lang]);
  setText('aiCardText', sc.cardText[lang]);
  setText('aiCardPrice', sc.price);
  setText('waBannerBody', sc.wa[lang]);
}

function parseCustomQuestion(raw) {
  const q = raw.trim();
  const isLao = /[\u0E80-\u0EFF]/.test(q);
  const isZh = /[\u4E00-\u9FFF]/.test(q);
  const nightsM = q.match(/(\d+)\s*(night|nights|ຄືນ|晚)/i);
  const nights = nightsM ? Math.max(1, Math.min(30, parseInt(nightsM[1], 10))) : 2;
  const isClinic = /(whiten|dental|tooth|clinic|facial|ຟອກ|ແຂ້ວ|ຄລີນິກ|美白|牙)/i.test(q);
  const isCafe = /(latte|coffee|matcha|croissant|menu|ກາເຟ|ລາເຕ້|ມັດຊະ|ຄຣົວຊອງ|咖啡|拿铁)/i.test(q);

  if (isClinic) {
    return {
      url: 'auradental.la',
      img: '../assets/clinic/aura-sculptural-hero.webp',
      guest: q,
      cardTitle: { en: 'Clinic Slot Inquiry', lo: 'ຄຳຂໍນັດຄິວຄລີນິກ' },
      cardText: {
        en: 'Matched from approved clinic fee schedule. Medical advice remains strictly with licensed doctors.',
        lo: 'ກວດສອບຈາກຕາຕະລາງລາຄາຄລີນິກແທ້. ຄຳແນະນຳທາງການແພດສົ່ງຕໍ່ໃຫ້ທ່ານໝໍໂດຍຕົງ.',
      },
      price: `1,800,000 LAK (${fmtUsd(1800000)}) · Verified rate`,
      wa: {
        en: `Clinic Inquiry (${isLao ? 'Lao' : isZh ? 'Chinese' : 'English'}): ${q}\nMatched fee: 1,800,000 LAK · Pending front-desk confirmation`,
        lo: `ຄຳຂໍນັດຄລີນິກ: ${q}\nລາຄາອ້າງອີງ: 1,800,000 ກີບ · ລໍຖ້າພະນັກງານຢືນຢັນຄິວ`,
      },
    };
  }
  if (isCafe) {
    return {
      url: 'khoon.lavenstudio.pro',
      img: '../assets/previews/khoon/drinks-trio.webp',
      guest: q,
      cardTitle: { en: 'Cafe Menu & Pickup Match', lo: 'ລາຍການເມນູຄາເຟ່ທີ່ກົງກັນ' },
      cardText: {
        en: 'Verified current drink and pastry prices ready for table order or WhatsApp pickup.',
        lo: 'ກວດສອບລາຄາເຄື່ອງດື່ມ ແລະ ເຂົ້າໜົມປັດຈຸບັນພ້ອມສັ່ງເຂົ້າ WhatsApp.',
      },
      price: '60,000 to 65,000 LAK · Open 08:00 to 16:00',
      wa: {
        en: `Cafe Inquiry: ${q}\nFormatted for barista WhatsApp queue`,
        lo: `ຄຳຖາມຄາເຟ່: ${q}\nຈັດຮູບແບບພ້ອມສົ່ງເຂົ້າ WhatsApp ບາຣິສຕ້າ`,
      },
    };
  }
  const total = 2137500 * nights;
  return {
    url: 'mekongcourtyard.la',
    img: '../assets/stay/villa-heritage-hero.webp',
    guest: q,
    cardTitle: { en: `Courtyard Suite · ${nights} Nights`, lo: `Courtyard Suite · ${nights} ຄືນ` },
    cardText: {
      en: `Answered in ${isLao ? 'Lao' : isZh ? 'Chinese' : 'English'} from verified direct rates with breakfast included.`,
      lo: `ຕອບເປັນພາສາ${isLao ? 'ລາວ' : isZh ? 'ຈີນ' : 'ອັງກິດ'}ຈາກຕາຕະລາງລາຄາຈອງຕົງ ລວມອາຫານເຊົ້າ.`,
    },
    price: `${fmtLak(total)} (${fmtUsd(total)}) · 0% OTA fee`,
    wa: {
      en: `Direct Stay Inquiry (${nights} nights): ${q}\nEstimated direct rate: ${fmtLak(total)} (${fmtUsd(total)})`,
      lo: `ຄຳຂໍຈອງຫ້ອງ (${nights} ຄືນ): ${q}\nລາຄາຈອງຕົງ: ${fmtLak(total)} (${fmtUsd(total)})`,
    },
  };
}

function renderOperations() {
  const host = $('opsChoices');
  if (host) {
    host.replaceChildren();
    OPS_PRESETS.forEach((p, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-choice';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', !customOpsNote && i === opsIdx ? 'true' : 'false');
      const l = document.createElement('span'); l.textContent = p.label[lang];
      const s = document.createElement('span'); s.className = 'stage-choice-sub'; s.textContent = p.sub[lang];
      btn.append(l, s);
      btn.addEventListener('click', () => {
        customOpsNote = '';
        opsIdx = i;
        renderOperations();
      });
      host.appendChild(btn);
    });
  }

  const preset = OPS_PRESETS[opsIdx];
  const soldIds = new Set(preset.soldOutIds);
  let customNoticeLeft = preset.noticeLeft[lang];
  let customNoticeRight = preset.noticeRight[lang];
  let isWarn = preset.warn;

  if (customOpsNote) {
    isWarn = true;
    customNoticeLeft = lang === 'en' ? `Live shop update: ${customOpsNote}` : `ອັບເດດຈາກຮ້ານ: ${customOpsNote}`;
    customNoticeRight = lang === 'en' ? 'Updated now' : 'ອັບເດດແລ້ວ';
    if (/(matcha|ມັດຊະ)/i.test(customOpsNote)) soldIds.add('matcha');
    else if (/(dirty|latte|coffee|ກາເຟ|ເດີຕີ້)/i.test(customOpsNote)) soldIds.add('dirty');
    else if (/(croissant|ຄຣົວຊອງ)/i.test(customOpsNote)) soldIds.add('croissant');
  }

  const bar = $('opsNoticeBar');
  if (bar) bar.classList.toggle('is-warn', isWarn);
  setText('opsNoticeText', customNoticeLeft);
  setText('opsNoticeRight', customNoticeRight);

  const grid = $('opsPhotoGrid');
  if (grid) {
    grid.replaceChildren();
    OPS_ITEMS_BASE.forEach((item) => {
      const isSold = soldIds.has(item.id);
      const card = document.createElement('div');
      card.className = `ops-item${isSold ? ' sold-out' : ''}`;

      const thumb = document.createElement('div');
      thumb.className = 'ops-thumb';
      const img = document.createElement('img');
      img.src = item.img;
      img.alt = item.name[lang];
      img.width = 400;
      img.height = 300;
      thumb.appendChild(img);

      if (isSold) {
        const rib = document.createElement('div');
        rib.className = 'ops-sold-ribbon';
        rib.textContent = preset.soldText[lang];
        thumb.appendChild(rib);
      }

      const meta = document.createElement('div');
      meta.className = 'ops-item-meta';
      const title = document.createElement('strong');
      title.textContent = item.name[lang];
      const price = document.createElement('span');
      price.className = 'ops-item-price';
      price.textContent = item.price[lang];
      const st = document.createElement('span');
      st.className = 'ops-item-state';
      st.textContent = isSold ? preset.soldText[lang] : COPY[lang].opsAvail;
      meta.append(title, price, st);

      card.append(thumb, meta);
      grid.appendChild(card);
    });
  }

  setText('opsDraft', customOpsNote
    ? (lang === 'en'
        ? `Auto-drafted Facebook / Story post:\nShop notice: ${customOpsNote}. Check our live menu on the website or message us on WhatsApp.`
        : `ຂໍ້ຄວາມໂພສທີ່ AI ຮ່າງໃຫ້:\nແຈ້ງການຈາກຮ້ານ: ${customOpsNote}. ເບິ່ງສະຖານະເມນູສົດເທິງເວັບ ຫຼື ທັກ WhatsApp ໄດ້ເລີຍ.`)
    : preset.draft[lang]);
}

function renderDocuments() {
  const host = $('docChoices');
  if (host) {
    host.replaceChildren();
    DOC_FLOWS.forEach((d, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-choice';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', i === docIdx ? 'true' : 'false');
      const l = document.createElement('span'); l.textContent = d.label[lang];
      const s = document.createElement('span'); s.className = 'stage-choice-sub'; s.textContent = d.sub[lang];
      btn.append(l, s);
      btn.addEventListener('click', () => {
        docIdx = i;
        renderDocuments();
      });
      host.appendChild(btn);
    });
  }

  const c = COPY[lang];
  const isMenuScan = docIdx === 0;
  if ($('docScanView')) $('docScanView').hidden = !isMenuScan;
  if ($('docLockView')) $('docLockView').hidden = isMenuScan;

  setText('docRawHead', isMenuScan ? c.docScanHead : c.docLockHead);
  setText('docRawMeta', isMenuScan ? c.docScanMeta : c.docLockMeta);
  setText('docScanCaption', c.docScanCap);
  setText('docCleanHead', isMenuScan ? c.docCleanMenuHead : c.docCleanBriefHead);
  setText('docCleanMeta', isMenuScan ? c.docCleanMenuMeta : c.docCleanBriefMeta);

  document.querySelectorAll('.doc-lang-btn').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.dlang === docLang ? 'true' : 'false');
  });

  if (!isMenuScan) {
    const lockHost = $('docLockNotifs');
    if (lockHost) {
      lockHost.replaceChildren();
      OVERNIGHT_CHATS.forEach((n) => {
        const box = document.createElement('div');
        box.className = 'lock-notif';
        const top = document.createElement('div');
        top.className = 'lock-notif-top';
        const app = document.createElement('strong'); app.textContent = n.app;
        const tm = document.createElement('span'); tm.textContent = n.time;
        top.append(app, tm);
        const body = document.createElement('div'); body.textContent = n.body;
        box.append(top, body);
        lockHost.appendChild(box);
      });
    }
  }

  const outHost = $('docOutputList');
  if (outHost) {
    outHost.replaceChildren();
    const list = isMenuScan ? SCANNED_MENU_ITEMS : MORNING_BRIEF_ITEMS;
    list.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'doc-out-row';
      const img = document.createElement('img');
      img.src = item.img;
      img.alt = item.name[docLang];
      img.width = 104;
      img.height = 104;
      const mid = document.createElement('div');
      const t = document.createElement('div');
      t.className = 'doc-out-title';
      t.textContent = item.name[docLang];
      const sub = document.createElement('div');
      sub.className = 'doc-out-sub';
      sub.textContent = item.sub[docLang];
      mid.append(t, sub);
      const pr = document.createElement('div');
      pr.className = 'doc-out-price';
      pr.textContent = item.price;
      row.append(img, mid, pr);
      outHost.appendChild(row);
    });
  }
}

function renderSecurity() {
  const host = $('secChoices');
  if (host) {
    host.replaceChildren();
    SEC_SCENARIOS.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-choice';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', i === secIdx ? 'true' : 'false');
      const l = document.createElement('span'); l.textContent = s.label[lang];
      const sub = document.createElement('span'); sub.className = 'stage-choice-sub'; sub.textContent = s.sub[lang];
      btn.append(l, sub);
      btn.addEventListener('click', () => {
        secIdx = i;
        renderSecurity();
      });
      host.appendChild(btn);
    });
  }

  const cur = SEC_SCENARIOS[secIdx];
  const diag = $('secDiagram');
  if (diag) {
    diag.replaceChildren();
    cur.pillars[lang].forEach((p) => {
      const box = document.createElement('div');
      box.className = `sec-pillar ${p.state}`;
      const ico = document.createElement('div');
      ico.className = 'sec-pillar-icon';
      ico.setAttribute('aria-hidden', 'true');
      ico.appendChild(createSvgIcon(p.icon));
      const st = document.createElement('strong'); st.textContent = p.title;
      const sp = document.createElement('span'); sp.textContent = p.desc;
      box.append(ico, st, sp);
      diag.appendChild(box);
    });
  }

  const tbody = $('secLogRows');
  if (tbody) {
    tbody.replaceChildren();
    cur.logs[lang].forEach(([title, sub, status, cls]) => {
      const tr = document.createElement('tr');
      const td1 = document.createElement('td');
      const s1 = document.createElement('span'); s1.className = 'sec-log-step'; s1.textContent = title;
      const s2 = document.createElement('span'); s2.className = 'sec-log-detail'; s2.textContent = sub;
      td1.append(s1, s2);
      const td2 = document.createElement('td');
      td2.className = `sec-log-status ${cls}`;
      td2.textContent = status;
      tr.append(td1, td2);
      tbody.appendChild(tr);
    });
  }
}

function renderCustomScope() {
  const c = COPY[lang];
  const bizSel = $('bizSelect');
  const goalSel = $('goalSelect');
  if (!bizSel || !goalSel) return;

  const prevBiz = bizSel.selectedIndex >= 0 ? bizSel.selectedIndex : 0;
  const prevGoal = goalSel.selectedIndex >= 0 ? goalSel.selectedIndex : 0;
  bizSel.replaceChildren();
  goalSel.replaceChildren();

  c.bizOpts.forEach((opt) => {
    const o = document.createElement('option');
    o.value = opt;
    o.textContent = opt;
    bizSel.appendChild(o);
  });
  c.goalOpts.forEach((opt) => {
    const o = document.createElement('option');
    o.value = opt;
    o.textContent = opt;
    goalSel.appendChild(o);
  });
  bizSel.selectedIndex = Math.min(prevBiz, c.bizOpts.length - 1);
  goalSel.selectedIndex = Math.min(prevGoal, c.goalOpts.length - 1);
  updateCustomSummary();
}

function updateCustomSummary() {
  const bizSel = $('bizSelect');
  const goalSel = $('goalSelect');
  const nameInp = $('bizNameInput');
  if (!bizSel || !goalSel) return;
  const biz = bizSel.value;
  const goal = goalSel.value;
  const bName = nameInp ? nameInp.value.trim() : '';

  const text = lang === 'en'
    ? `Scope brief for Laven Studio:\nBusiness: ${bName ? `${bName} (${biz})` : biz}\nGoal: ${goal}\nRequest: Architecture review, timeline, and transparent cost estimate.`
    : `ສະຫຼຸບຄວາມຕ້ອງການເຖິງ Laven Studio:\nທຸລະກິດ: ${bName ? `${bName} (${biz})` : biz}\nໂຊລູຊັນທີ່ສົນໃຈ: ${goal}\nຂໍໃຫ້ຊ່ວຍປະເມີນໂຄງສ້າງລະບົບ, ເວລາສົ່ງມອບ ແລະ ຄ່າໃຊ້ຈ່າຍ.`;

  setText('scopePreview', text);
  const waBtn = $('customWaBtn');
  if (waBtn) waBtn.href = `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(text)}`;
}

function renderVariantPanels() {
  document.querySelectorAll('.variant-tab').forEach((t) => {
    t.setAttribute('aria-selected', t.dataset.variant === activeVariant ? 'true' : 'false');
  });
  document.querySelectorAll('.stage-panel').forEach((p) => {
    p.hidden = p.dataset.panel !== activeVariant;
  });
}

function renderAll() {
  const c = COPY[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-opt').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
  });

  setText('navSol', c.navSol);
  setText('navManaged', c.navManaged);
  setText('navOwn', c.navOwn);
  setText('navPricing', c.navPricing);
  setText('heroTitle', c.heroTitle);
  setText('heroSub', c.heroSub);

  setText('tabMessaging', c.tabs.messaging);
  setText('tabOperations', c.tabs.operations);
  setText('tabDocuments', c.tabs.documents);
  setText('tabSecurity', c.tabs.security);
  setText('tabCustom', c.tabs.custom);

  setText('mTitle', c.mTitle);
  setText('mBody', c.mBody);
  setText('mNote', c.mNote);
  if ($('msgInput')) $('msgInput').placeholder = c.msgPh;
  setText('msgSendBtn', c.msgSend);
  setText('waBannerTitle', c.waBannerTitle);
  setText('waBannerTime', c.waBannerTime);

  setText('oTitle', c.oTitle);
  setText('oBody', c.oBody);
  setText('oNote', c.oNote);
  setText('opsSyncState', c.opsSync);
  if ($('opsInput')) $('opsInput').placeholder = c.opsPh;
  setText('opsApplyBtn', c.opsApply);

  setText('dTitle', c.dTitle);
  setText('dBody', c.dBody);
  setText('dNote', c.dNote);

  setText('sTitle', c.sTitle);
  setText('sBody', c.sBody);
  setText('sNote', c.sNote);

  setText('cTitle', c.cTitle);
  setText('cBody', c.cBody);
  setText('cNote', c.cNote);
  setText('lblBiz', c.lblBiz);
  setText('lblGoal', c.lblGoal);
  setText('lblName', c.lblName);
  if ($('bizNameInput')) $('bizNameInput').placeholder = c.bizNamePh;
  setText('customWaBtn', c.customWaBtn);

  setText('manTitle', c.manTitle);
  setText('manBody', c.manBody);
  const ml = $('manList');
  if (ml) {
    ml.replaceChildren();
    c.manList.forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      ml.appendChild(li);
    });
  }

  setText('ownTitle', c.ownTitle);
  setText('ownBody', c.ownBody);
  const or = $('ownRows');
  if (or) {
    or.replaceChildren();
    c.ownRows.forEach(([k, v]) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th'); th.textContent = k;
      const td = document.createElement('td'); td.textContent = v;
      tr.append(th, td);
      or.appendChild(tr);
    });
  }

  setText('closeTitle', c.closeTitle);
  setText('closeBody', c.closeBody);
  const closeBtn = $('closeWaBtn');
  if (closeBtn) {
    closeBtn.textContent = c.closeWaBtn;
    closeBtn.href = `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(c.closeWaMsg)}`;
  }
  setText('footLoc', c.footLoc);
  setText('backHomeLink', c.backHome);

  renderVariantPanels();
  renderMessaging();
  renderOperations();
  renderDocuments();
  renderSecurity();
  renderCustomScope();
}

// Event bindings
document.querySelectorAll('.lang-opt').forEach((b) => {
  b.addEventListener('click', () => {
    const next = b.dataset.lang;
    if ((next === 'en' || next === 'lo') && next !== lang) {
      lang = next;
      docLang = next;
      renderAll();
    }
  });
});

document.querySelectorAll('.variant-tab').forEach((t) => {
  t.addEventListener('click', () => {
    activeVariant = t.dataset.variant;
    renderVariantPanels();
  });
});

document.querySelectorAll('.doc-lang-btn').forEach((b) => {
  b.addEventListener('click', () => {
    docLang = b.dataset.dlang;
    renderDocuments();
  });
});

if ($('msgForm')) {
  $('msgForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('msgInput');
    if (!inp || !inp.value.trim()) return;
    customMsg = parseCustomQuestion(inp.value);
    inp.value = '';
    renderMessaging();
  });
}

if ($('opsForm')) {
  $('opsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('opsInput');
    if (!inp || !inp.value.trim()) return;
    customOpsNote = inp.value.trim();
    inp.value = '';
    renderOperations();
  });
}

if ($('bizSelect')) $('bizSelect').addEventListener('change', updateCustomSummary);
if ($('goalSelect')) $('goalSelect').addEventListener('change', updateCustomSummary);
if ($('bizNameInput')) $('bizNameInput').addEventListener('input', updateCustomSummary);

const navEl = $('siteNav');
function syncNav() {
  if (navEl) navEl.classList.toggle('scrolled', window.scrollY > 16);
}
window.addEventListener('scroll', syncNav, { passive: true });
syncNav();

renderAll();
