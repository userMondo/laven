// LAVEN STUDIO: Apple-Style AI Solutions Showcase Controller
// Serious real-world Lao business AI workflows inside luminous light-in-obsidian screens.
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

/* ============================================================================
   VARIANT 1: 24/7 QUOTE & BOOKING AGENT (WEB + OFFICIAL FB MESSENGER)
   ============================================================================ */
const MSG_SCENARIOS = [
  {
    id: 'hotel',
    url: 'mekongcourtyard.la · Official Chat',
    label: { en: 'Late-night hotel + transfer quote', lo: 'ຄິດໄລ່ລາຄາຫ້ອງພັກ + ລົດຮັບສົ່ງຕອນເດິກ' },
    sub: { en: 'Exact 2-night math at 22:47 · 0% OTA fee', lo: 'ຄຳນວນລາຄາ 2 ຄືນເວລາ 22:47 · ບໍ່ເສຍຄ່າຄອມ' },
    img: '../assets/stay/villa-heritage-hero.webp',
    guest: '请问周五庭院套房住两晚，加万象高铁站接送一共多少钱？',
    cardTitle: { en: 'Courtyard Suite · 2 Nights + Transfer', lo: 'Courtyard Suite · 2 ຄືນ + ລົດຮັບສົ່ງ' },
    cardText: {
      en: 'Calculated exact direct rate with breakfast and private Lao-China Railway transfer included.',
      lo: 'ຄຳນວນລາຄາຈອງຕົງພ້ອມອາຫານເຊົ້າ ແລະ ລົດຮັບສົ່ງສະຖານີລົດໄຟລາວ-ຈີນທັນທີ.',
    },
    price: '4,612,500 LAK ($205) · Ready to confirm',
    wa: {
      en: 'Ready-to-confirm booking: Courtyard Suite (2 nights) + Railway Pickup\nVerified total: 4,612,500 LAK ($205) · 0% OTA fee',
      lo: 'ໃບຈອງພ້ອມຢືນຢັນ: Courtyard Suite (2 ຄືນ) + ລົດຮັບສະຖານີລົດໄຟ\nຍອດລວມ: 4,612,500 ກີບ ($205) · ບໍ່ຜ່ານຕົວກາງ',
    },
  },
  {
    id: 'clinic',
    url: 'auradental.la · FB Messenger',
    label: { en: 'Clinic slot + medical guardrail', lo: 'ຈອງຄິວຄລີນິກ + ລະບົບກັ່ນຕອງທາງການແພດ' },
    sub: { en: 'Books slot & escalates clinical questions to doctor', lo: 'ຈອງຄິວໃຫ້ແລ້ວສົ່ງຄຳຖາມສຸຂະພາບໃຫ້ທ່ານໝໍ' },
    img: '../assets/clinic/aura-sculptural-hero.webp',
    guest: 'ຢາກນັດຟອກສີແຂ້ວມື້ອື່ນ 2 ໂມງແລງ ແລ້ວຂ້ອຍຄວນກິນຢາແກ້ອັກເສບກ່ອນບໍ່?',
    cardTitle: { en: 'Laser Teeth Whitening · Tomorrow 14:00', lo: 'ຟອກສີແຂ້ວເລເຊີ · ມື້ອື່ນ 14:00' },
    cardText: {
      en: 'Reserved the 14:00 slot from real fee sheet. Refused to give medication advice and flagged the question for the dentist.',
      lo: 'ຈອງຄິວ 14:00 ໃຫ້ຕາມລາຄາຄລີນິກແທ້. ບໍ່ແນະນຳຢາເອງ ແລະ ແຈ້ງເຕືອນທ່ານໝໍກວດສອບ.',
    },
    price: '1,800,000 LAK ($80) · Pay at clinic',
    wa: {
      en: 'Clinic Slot: Laser Whitening · Tomorrow 14:00\nDoctor Review Flag: Patient asked about antibiotics before treatment',
      lo: 'ຄິວຄລີນິກ: ຟອກສີແຂ້ວເລເຊີ · ມື້ອື່ນ 14:00\nແຈ້ງເຕືອນທ່ານໝໍ: ຄົນໄຂ້ຖາມເລື່ອງຢາແກ້ອັກເສບກ່ອນເຮັດ',
    },
  },
  {
    id: 'rental',
    url: 'vientianedrive.la · Official Chat',
    label: { en: 'Car rental + driver itinerary quote', lo: 'ຄິດໄລ່ລາຄາລົດເຊົ່າ + ຄົນຂັບໄປຕ່າງແຂວງ' },
    sub: { en: 'Calculates multi-day vehicle, driver & transfer rate', lo: 'ຄຳນວນຄ່າລົດ, ຄົນຂັບ ແລະ ຄ່ານ້ຳມັນຫຼາຍມື້' },
    img: '../assets/ai/ai-concierge-hero.webp',
    guest: 'Hi, how much for Toyota Fortuner with English-speaking driver for 3 days Vientiane to Vang Vieng + airport pickup?',
    cardTitle: { en: 'Toyota Fortuner + Driver · 3 Days', lo: 'Toyota Fortuner + ຄົນຂັບ · 3 ມື້' },
    cardText: {
      en: 'Calculated 3-day SUV charter, Vang Vieng highway toll, and Wattay Airport pickup from approved tariff.',
      lo: 'ຄຳນວນຄ່າລົດ 3 ມື້, ຄ່າທາງດ່ວນວັງວຽງ ແລະ ລົດຮັບສະໜາມບິນວັດໄຕຕາມອັດຕາແທ້.',
    },
    price: '6,075,000 LAK ($270) · Includes driver & tolls',
    wa: {
      en: 'Charter Quote: Fortuner + EN Driver (3 days VTE-VVG) + Airport Pickup\nVerified rate: 6,075,000 LAK ($270) · Awaiting passport & deposit',
      lo: 'ໃບສະເໜີລາຄາ: Fortuner + ຄົນຂັບ (3 ມື້ ວຽງຈັນ-ວັງວຽງ) + ຮັບສະໜາມບິນ\nຍອດລວມ: 6,075,000 ກີບ ($270) · ລໍຖ້າຢືນຢັນມັດຈຳ',
    },
  },
];

/* ============================================================================
   VARIANT 2: BCEL ONE SLIP & RECEIPT AUTO-LEDGER
   ============================================================================ */
const LEDGER_SCENARIOS = [
  {
    id: 'bcel',
    label: { en: 'Daily BCEL One transfer slips', lo: 'ສະລິບໂອນເງິນ BCEL One ປະຈຳວັນ' },
    sub: { en: 'Reads amount, time & Ref ID into Google Sheets', lo: 'ອ່ານຍອດເງິນ, ເວລາ ແລະ ເລກອ້າງອີງເຂົ້າ Sheet' },
    bankName: 'BCEL One',
    bankTag: { en: 'Transfer Successful', lo: 'ໂອນເງິນສຳເລັດ' },
    isSupplier: false,
    amtLabel: { en: 'Transfer Amount', lo: 'ຈຳນວນເງິນໂອນ' },
    amount: '4,612,500 LAK',
    meta: {
      en: [
        ['Date & Time', 'Today · 19:42'],
        ['Reference ID', 'REF-8841209'],
        ['From Account', 'Khamla P. (BCEL)'],
        ['Destination', 'Mekong Courtyard Hotel'],
      ],
      lo: [
        ['ວັນທີ & ເວລາ', 'ມື້ນີ້ · 19:42'],
        ['ເລກອ້າງອີງ', 'REF-8841209'],
        ['ບັນຊີຜູ້ໂອນ', 'Khamla P. (BCEL)'],
        ['ບັນຊີປາຍທາງ', 'Mekong Courtyard Hotel'],
      ],
    },
    isDup: false,
    alert: { en: 'Unique Ref ID verified · Logged to Sheet', lo: 'ຢືນຢັນ Ref ID ໃໝ່ແລ້ວ · ບັນທຶກເຂົ້າ Sheet ແລ້ວ' },
    rows: [
      { time: '14:15', ref: 'REF-8840712', amount: 1800000, dup: false },
      { time: '16:30', ref: 'REF-8840954', amount: 550000, dup: false },
      { time: '19:42', ref: 'REF-8841209', amount: 4612500, dup: false },
    ],
  },
  {
    id: 'duplicate',
    label: { en: 'Duplicate or reused slip detection', lo: 'ກວດຈັບສະລິບຊ້ຳ ຫຼື ສະລິບເກົ່າທີ່ສົ່ງມາໃໝ່' },
    sub: { en: 'Flags repeated Ref ID before staff approve', lo: 'ແຈ້ງເຕືອນສີແດງທັນທີຖ້າເລກອ້າງອີງຊ້ຳ' },
    bankName: 'BCEL One',
    bankTag: { en: 'Forwarded Screenshot', lo: 'ຮູບສະລິບທີ່ສົ່ງເຂົ້າມາ' },
    isSupplier: false,
    amtLabel: { en: 'Claimed Amount', lo: 'ຍອດເງິນໃນສະລິບ' },
    amount: '4,612,500 LAK',
    meta: {
      en: [
        ['Forwarded At', 'Today · 20:09'],
        ['Reference ID', 'REF-8841209'],
        ['Matched Entry', 'Already logged at 19:42'],
        ['Action Taken', 'Blocked from daily total'],
      ],
      lo: [
        ['ເວລາສົ່ງເຂົ້າ', 'ມື້ນີ້ · 20:09'],
        ['ເລກອ້າງອີງ', 'REF-8841209'],
        ['ພົບຂໍ້ມູນຊ້ຳ', 'ເຄີຍບັນທຶກແລ້ວຕອນ 19:42'],
        ['ການຈັດການ', 'ບໍ່ບວກເຂົ້າຍອດລວມ & ແຈ້ງເຈົ້າຂອງ'],
      ],
    },
    isDup: true,
    alert: { en: 'DUPLICATE REF-8841209 · Already logged at 19:42', lo: 'ສະລິບຊ້ຳ REF-8841209 · ເຄີຍບັນທຶກແລ້ວຕອນ 19:42' },
    rows: [
      { time: '14:15', ref: 'REF-8840712', amount: 1800000, dup: false },
      { time: '19:42', ref: 'REF-8841209', amount: 4612500, dup: false },
      { time: '20:09', ref: 'REF-8841209', amount: 4612500, dup: true },
    ],
  },
  {
    id: 'supplier',
    label: { en: 'Supplier paper bills to expense ledger', lo: 'ໃບບິນຊື້ວັດຖຸດິບ ເຂົ້າຕາຕະລາງລາຍຈ່າຍ' },
    sub: { en: 'Logs daily market & coffee bean invoices', lo: 'ບັນທຶກບິນຄ່າເມັດກາເຟ, ນົມ ແລະ ວັດຖຸດິບອັດຕະໂນມັດ' },
    bankName: 'Supplier Invoice',
    bankTag: { en: 'Paper Bill Photo', lo: 'ຮູບຖ່າຍໃບບິນ' },
    isSupplier: true,
    amtLabel: { en: 'Invoice Total', lo: 'ຍອດລວມໃບບິນ' },
    amount: '1,420,000 LAK',
    meta: {
      en: [
        ['Vendor', 'Bolaven Roasters VTE'],
        ['Invoice No.', 'INV-0419'],
        ['Items', '8kg Arabica + 12L Oat Milk'],
        ['Category', 'COGS · Inventory'],
      ],
      lo: [
        ['ຮ້ານຄ້າສົ່ງ', 'Bolaven Roasters VTE'],
        ['ເລກທີໃບບິນ', 'INV-0419'],
        ['ລາຍການ', 'ກາເຟ 8kg + ນົມໂອ໊ດ 12L'],
        ['ໝວດໝູ່', 'ຕົ້ນທຶນວັດຖຸດິບ'],
      ],
    },
    isDup: false,
    alert: { en: 'Parsed 2 line items · Added to Expense Sheet', lo: 'ອ່ານຄົບ 2 ລາຍການ · ເພີ່ມເຂົ້າຕາຕະລາງລາຍຈ່າຍແລ້ວ' },
    rows: [
      { time: '08:10', ref: 'INV-0417', amount: 680000, dup: false },
      { time: '11:25', ref: 'INV-0418', amount: 390000, dup: false },
      { time: '15:05', ref: 'INV-0419', amount: 1420000, dup: false },
    ],
  },
];

/* ============================================================================
   VARIANT 3: 1-LINE NOTE -> BRANDED PDF QUOTATION & 08:00 MORNING BRIEF
   ============================================================================ */
const QUOTE_FLOWS = [
  {
    id: 'pdf-quote',
    label: { en: '1-line staff note to branded PDF quote', lo: 'ໂນ໊ດສັ້ນ 1 ແຖວ ເປັນໃບສະເໜີລາຄາ PDF' },
    sub: { en: 'Calculates totals & 50% BCEL deposit cleanly', lo: 'ຄຳນວນຍອດ LAK/USD ແລະ ມັດຈຳ 50% ພ້ອມສົ່ງ' },
  },
  {
    id: 'morning-brief',
    label: { en: 'Midnight chat stack to 08:00 owner brief', lo: 'ແຊັດຄ້າງຄືນ ເປັນໃບສະຫຼຸບຕອນເຊົ້າ 08:00' },
    sub: { en: 'Separates real bookings from routine FAQs', lo: 'ແຍກອໍເດີ້ຈິງອອກຈາກຄຳຖາມທົ່ວໄປ' },
  },
];

const OVERNIGHT_CHATS = [
  { app: 'FB Messenger', time: '23:14', body: 'Any Courtyard Suite available Friday for 2 nights?' },
  { app: 'Website Chat', time: '23:42', body: '万象高铁站接送多少钱？' },
  { app: 'FB Messenger', time: '00:18', body: 'Check-in time and late arrival policy?' },
  { app: 'Website Chat', time: '01:05', body: 'ຟອກສີແຂ້ວມື້ອື່ນ 14:00 ວ່າງບໍ?' },
];

const MORNING_BRIEF_ITEMS = [
  {
    img: '../assets/stay/villa-heritage-hero.webp',
    name: { en: 'Courtyard Suite · Fri 2 nights', lo: 'ຈອງ Courtyard Suite · ວັນສຸກ 2 ຄືນ' },
    sub: { en: 'Includes railway transfer quote · Ready to confirm', lo: 'ລວມລາຄາລົດຮັບສະຖານີລົດໄຟ · ພ້ອມຢືນຢັນ' },
    price: '4,612,500 LAK',
  },
  {
    img: '../assets/clinic/aura-sculptural-hero.webp',
    name: { en: 'Laser Whitening · Tomorrow 14:00', lo: 'ຟອກສີແຂ້ວ · ມື້ອື່ນ 14:00' },
    sub: { en: 'Patient slot held · Pay at clinic counter', lo: 'ຈອງຄິວໄວ້ແລ້ວ · ຊຳລະໜ້າຄລີນິກ' },
    price: '1,800,000 LAK',
  },
  {
    img: '../assets/ai/ai-concierge-hero.webp',
    name: { en: '2 Routine FAQs Auto-Resolved', lo: 'ຕອບຄຳຖາມທົ່ວໄປແລ້ວ 2 ຂໍ້' },
    sub: { en: 'Check-in hours & transfer rate answered overnight', lo: 'ຕອບເວລາເຊັກອິນ ແລະ ຄ່າລົດຮັບສົ່ງໃຫ້ແລ້ວ' },
    price: 'Resolved',
  },
];

/* ============================================================================
   VARIANT 4: SECURITY & MANAGED BACKEND
   ============================================================================ */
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
    heroSub: 'Choose a workflow below to see how automated quotes, BCEL transfer slip logging, PDF quotations, and managed security work on real screens.',
    tabs: {
      messaging: 'Quote & booking agent',
      ledger: 'Slip & receipt ledger',
      quotes: 'Quotes & morning briefs',
      security: 'Security & backend',
      custom: 'Discuss your solution',
    },
    mTitle: 'Capture late-night inquiries with instant verified quotes.',
    mBody: 'Runs on your website or official Facebook Page Messenger, calculates exact rates in any language your customer uses, and sends a ready-to-confirm ticket to your team.',
    mNote: 'Interactive mockup grounded on real Vientiane pricing. Native multilingual handling works automatically across 50+ languages.',
    phoneMeta: 'Auto-language',
    msgPh: 'Test any question (e.g. 3 nights suite or Fortuner 4 days)...',
    msgSend: 'Quote',
    waBannerTitle: 'WhatsApp Business · Owner Alert',
    waBannerTime: 'now',
    lTitle: 'Log daily BCEL transfer slips and receipts without typing.',
    lBody: 'Staff forward bank transfer screenshots or supplier bills to a private Telegram bot or desk uploader. AI reads the amount, time, and Ref ID, flags duplicate slips, and updates your Google Sheet.',
    lNote: 'Interactive accounting workflow. Runs via private staff Telegram bot or web desk with zero WhatsApp ban risk.',
    slipPaneHead: 'Forwarded payment slip', slipPaneMeta: 'Staff Telegram',
    sheetPaneHead: 'Google Sheets · Daily Ledger', sheetPaneMeta: 'Auto-synced',
    thTime: 'Time', thRef: 'Ref ID', thAmt: 'Amount', thStatus: 'Check',
    stOk: 'Verified', stDup: 'Duplicate',
    ledgerTotalLabel: 'Verified daily total',
    ledgerPh: 'Test Ref ID (REF-8841209) or amount (e.g. 750000)...',
    ledgerAdd: 'Log slip',
    qTitle: 'Turn messy notes and overnight chats into ready-to-send quotes.',
    qBody: 'Instead of editing Word or Excel templates by hand, staff drop one quick line or overnight message thread and get a clean, branded quotation or 08:00 owner brief in seconds.',
    qNote: 'Built for hotels, car rentals, tour agencies, clinics, and B2B suppliers sending daily quotes.',
    qLeftNoteHead: 'Staff quick note', qLeftNoteMeta: 'Internal input',
    qLeftLockHead: 'Midnight unread chats', qLeftLockMeta: '4 messages',
    qRightPdfHead: 'Branded PDF Quotation', qRightPdfMeta: 'QT-2027-041.pdf',
    qRightBriefHead: '08:00 Owner Brief', qRightBriefMeta: '2 bookings ready',
    staffNoteLabel: 'Sent by front desk · 10:12',
    quotePh: 'Try: Mr. Somchai, 4 nights suite + airport transfer',
    quoteGen: 'Build PDF',
    pdfSubLabel: 'Total (LAK / USD)',
    pdfDepLabel: '50% BCEL Deposit to confirm',
    sTitle: 'Enterprise security boundaries without enterprise complexity.',
    sBody: 'We take full responsibility for your domain, SSL, static frontend, and isolated Cloudflare Worker proxy so credentials never leak and bots cannot drain API spend.',
    sNote: 'Simulated request monitor reflecting our production Cloudflare Worker deployment standard.',
    cTitle: 'Scope the exact system your business needs.',
    cBody: 'Select your business type and primary goal to preview the exact brief and send it straight to Laven Studio on WhatsApp.',
    cNote: 'We inspect your real workflow first and confirm exact build cost, timeline, and optional AI spend caps before you pay a single kip.',
    lblBiz: 'Business type', lblGoal: 'Primary solution needed', lblName: 'Business name in Vientiane (optional)',
    bizNamePh: 'Example: Mekong Courtyard Hotel',
    bizOpts: ['Hotel or boutique villa', 'Dental, beauty, or medical clinic', 'Car rental, tour, or B2B supplier', 'Cafe, bakery, or restaurant'],
    goalOpts: ['24/7 quote & booking agent (Web / FB Messenger)', 'BCEL slip & supplier receipt auto-ledger', 'Instant PDF quotation & 08:00 morning brief', 'Complete website + AI + managed security'],
    customWaBtn: 'Send scope on WhatsApp',
    manTitle: 'We handle the engineering so you can focus on customers.',
    manBody: 'Many local websites fail quietly because domains expire, plugins get hacked, or AI tools are left unprotected. Laven Studio manages the technical foundation from launch onward.',
    manList: [
      'Custom domain DNS, SSL certificates, and enforced HTTPS configured cleanly.',
      'Static frontend architecture with zero WordPress plugins or exposed admin logins.',
      'Private Cloudflare Worker proxy with encrypted API secrets, strict CORS, and IP rate limits.',
      'Official Meta API / Telegram / WhatsApp handoff with zero third-party bot ban risk.',
    ],
    ownTitle: 'Clear ownership and honest operating costs.',
    ownBody: 'No hidden agency retainers or vague promises. Every component is documented clearly before we start building.',
    ownRows: [
      ['Website hosting', 'Zero monthly hosting fees on static cloud infrastructure for standard sites.'],
      ['Custom domain', 'Registered cleanly in your own name (~$12 to $15 per year for .com) and connected by us.'],
      ['AI API usage', 'Configured with a hard monthly spending ceiling so automated traffic never surprises your budget.'],
      ['Data & boundaries', 'AI calculates strictly from your approved rate sheet and escalates medical or custom approvals to human staff.'],
    ],
    closeTitle: 'Ready to discuss a tailored setup for your business?',
    closeBody: 'Send your current rate sheet, booking workflow, or daily admin bottleneck on WhatsApp. We will reply with a practical plan and timeline.',
    closeWaBtn: 'Message Laven Studio on WhatsApp',
    closeWaMsg: 'Hi Laven Studio! I explored the AI Solutions showcase and would like to discuss a real workflow setup for my business.',
    footLoc: 'Laven Studio, Vientiane, Laos',
    backHome: 'Return to main showcase',
  },
  lo: {
    navSol: 'ໂຊລູຊັນ AI', navManaged: 'ລະບົບຫຼັງບ້ານ', navOwn: 'ຄວາມໂປ່ງໃສ', navPricing: 'ລາຄາ',
    heroTitle: 'ລະບົບ AI ສຳລັບການເຮັດວຽກຈິງທຸກມື້.',
    heroSub: 'ເລືອກລະບົບດ້ານລຸ່ມເພື່ອເບິ່ງໜ້າຈໍໃຊ້ງານຈິງຂອງ AI ຄິດໄລ່ລາຄາ, ບັນທຶກສະລິບໂອນ BCEL, ສ້າງໃບສະເໜີລາຄາ PDF ແລະ ຄວາມປອດໄພຫຼັງບ້ານ.',
    tabs: {
      messaging: 'AI ຕອບລາຄາ & ຮັບຈອງ',
      ledger: 'ບັນທຶກສະລິບໂອນ & ໃບບິນ',
      quotes: 'ໃບສະເໜີລາຄາ & ສະຫຼຸບເຊົ້າ',
      security: 'ຄວາມປອດໄພ & ຫຼັງບ້ານ',
      custom: 'ປຶກສາໂຊລູຊັນສະເພາະ',
    },
    mTitle: 'ປິດການຂາຍຕອນເດິກດ້ວຍໃບສະເໜີລາຄາທີ່ແມ່ນຍຳ.',
    mBody: 'ເຮັດວຽກເທິງເວັບໄຊ ຫຼື Facebook Page Messenger ແບບຖືກກົດ Meta, ຄຳນວນລາຄາຈິງໄດ້ທຸກພາສາທີ່ລູກຄ້າພິມມາ ແລະ ສົ່ງໃບຈອງພ້ອມຢືນຢັນເຂົ້າ WhatsApp ໃຫ້ທີມງານ.',
    mNote: 'ຈຳລອງໜ້າຈໍອີງຕາມອັດຕາລາຄາຈິງໃນວຽງຈັນ. ຮອງຮັບຫຼາຍກວ່າ 50 ພາສາໂດຍອັດຕະໂນມັດ.',
    phoneMeta: 'ຮອງຮັບທຸກພາສາ',
    msgPh: 'ລອງພິມຖາມ ເຊັ່ນ: ຫ້ອງ 3 ຄືນ ຫຼື ເຊົ່າລົດ 4 ມື້...',
    msgSend: 'ຄິດໄລ່',
    waBannerTitle: 'WhatsApp Business · ແຈ້ງເຕືອນເຈົ້າຂອງຮ້ານ',
    waBannerTime: 'ຕອນນີ້',
    lTitle: 'ບັນທຶກສະລິບໂອນ BCEL ແລະ ໃບບິນປະຈຳວັນ ໂດຍບໍ່ຕ້ອງນັ່ງພິມ.',
    lBody: 'ພະນັກງານພຽງສົ່ງຮູບສະລິບໂອນເງິນ ຫຼື ບິນຊື້ເຄື່ອງເຂົ້າ Telegram Bot ສ່ວນຕົວ. AI ອ່ານຍອດເງິນ, ເວລາ, ເລກ Ref, ກວດຈັບສະລິບຊ້ຳ ແລະ ລົງ Google Sheet ໃຫ້ທັນທີ.',
    lNote: 'ລະບົບບັນຊີພາຍໃນ ໃຊ້ງານຜ່ານ Telegram Bot ຫຼື ໜ້າເວັບພະນັກງານ ບໍ່ສ່ຽງຖືກແບນ WhatsApp.',
    slipPaneHead: 'ສະລິບໂອນເງິນທີ່ສົ່ງເຂົ້າ', slipPaneMeta: 'Telegram ພະນັກງານ',
    sheetPaneHead: 'Google Sheets · ບັນຊີປະຈຳວັນ', sheetPaneMeta: 'ຊິ້ງອັດຕະໂນມັດ',
    thTime: 'ເວລາ', thRef: 'ເລກ Ref', thAmt: 'ຍອດເງິນ', thStatus: 'ສະຖານະ',
    stOk: 'ຜ່ານແລ້ວ', stDup: 'ສະລິບຊ້ຳ',
    ledgerTotalLabel: 'ຍອດລວມທີ່ຢືນຢັນແລ້ວມື້ນີ້',
    ledgerPh: 'ລອງໃສ່ Ref ຊ້ຳ (REF-8841209) ຫຼື ຍອດເງິນ ເຊັ່ນ 750000...',
    ledgerAdd: 'ບັນທຶກ',
    qTitle: 'ປ່ຽນໂນ໊ດສັ້ນໆ ແລະ ແຊັດຄ້າງຄືນ ເປັນໃບສະເໜີລາຄາ PDF ພ້ອມສົ່ງ.',
    qBody: 'ແທນທີ່ຈະມານັ່ງແກ້ໄຟລ໌ Word ຫຼື Excel ເທື່ອລະໃບ, ພະນັກງານພຽງພິມໂນ໊ດສັ້ນໆ ຫຼື ໃຫ້ AI ສະຫຼຸບແຊັດຄ້າງຄືນ ເປັນໃບສະເໜີລາຄາທີ່ຄົບຖ້ວນພາຍໃນບໍ່ເທົ່າໃດວິນາທີ.',
    qNote: 'ເໝາະກັບໂຮງແຮມ, ບໍລິສັດລົດເຊົ່າ, ທົວ, ຄລີນິກ ແລະ ທຸລະກິດຂາຍສົ່ງທີ່ຕ້ອງອອກໃບສະເໜີລາຄາທຸກມື້.',
    qLeftNoteHead: 'ໂນ໊ດສັ້ນຈາກພະນັກງານ', qLeftNoteMeta: 'ຂໍ້ມູນເບື້ອງຕົ້ນ',
    qLeftLockHead: 'ແຊັດຄ້າງຄືນເທິງໜ້າຈໍ', qLeftLockMeta: '4 ຂໍ້ຄວາມ',
    qRightPdfHead: 'ໃບສະເໜີລາຄາ PDF', qRightPdfMeta: 'QT-2027-041.pdf',
    qRightBriefHead: 'ສະຫຼຸບຕອນເຊົ້າ 08:00', qRightBriefMeta: 'ພ້ອມຢືນຢັນ 2 ລາຍການ',
    staffNoteLabel: 'ສົ່ງໂດຍຝ່າຍຕ້ອນຮັບ · 10:12',
    quotePh: 'ລອງພິມ: ທ້າວ ສົມໄຊ, ຫ້ອງ Suite 4 ຄືນ + ລົດຮັບສະໜາມບິນ',
    quoteGen: 'ສ້າງ PDF',
    pdfSubLabel: 'ຍອດລວມ (LAK / USD)',
    pdfDepLabel: 'ມັດຈຳ 50% ຜ່ານ BCEL One',
    sTitle: 'ມາດຕະຖານຄວາມປອດໄພລະດັບອົງກອນ ແບບທີ່ທ່ານບໍ່ຕ້ອງເຈັບຫົວ.',
    sBody: 'ເຮົາຮັບຜິດຊອບໂດເມນ, SSL, ໜ້າເວັບ Static ແລະ Cloudflare Worker ສ່ວນຕົວ ເພື່ອບໍ່ໃຫ້ API Key ຮົ່ວໄຫຼ ແລະ ກັນບັອດຍິງ Spam.',
    sNote: 'ຈຳລອງໜ້າຈໍກວດສອບຄວາມປອດໄພຕາມມາດຕະຖານ Cloudflare Worker ທີ່ເຮົາຕິດຕັ້ງແທ້.',
    cTitle: 'ວາງແຜນລະບົບທີ່ຕົງກັບທຸລະກິດຂອງທ່ານ.',
    cBody: 'ເລືອກປະເພດທຸລະກິດ ແລະ ເປົ້າໝາຍຫຼັກ ເພື່ອເບິ່ງຂໍ້ຄວາມສະຫຼຸບ ແລະ ສົ່ງໃຫ້ Laven Studio ທາງ WhatsApp ໄດ້ເລີຍ.',
    cNote: 'ເຮົາກວດສອບຂັ້ນຕອນວຽກຈິງ ແລະ ແຈ້ງຄ່າຕິດຕັ້ງ, ເວລາສົ່ງມອບ ພ້ອມວົງເງິນຄຸມຄ່າ API ຊັດເຈນກ່ອນເລີ່ມງານ.',
    lblBiz: 'ປະເພດທຸລະກິດ', lblGoal: 'ໂຊລູຊັນຫຼັກທີ່ຕ້ອງການ', lblName: 'ຊື່ທຸລະກິດໃນວຽງຈັນ (ຖ້າມີ)',
    bizNamePh: 'ຕົວຢ່າງ: Mekong Courtyard Hotel',
    bizOpts: ['ໂຮງແຮມ ຫຼື ວິນລ່າ', 'ຄລີນິກແຂ້ວ, ຄວາມງາມ ຫຼື ສະປາ', 'ບໍລິສັດລົດເຊົ່າ, ທົວ ຫຼື ຂາຍສົ່ງ B2B', 'ຄາເຟ່, ເບເກີຣີ ຫຼື ຮ້ານອາຫານ'],
    goalOpts: ['AI ຄິດໄລ່ລາຄາ & ຮັບຈອງ 24 ຊມ. (Web / FB Messenger)', 'ລະບົບອ່ານສະລິບໂອນ BCEL & ໃບບິນເຂົ້າ Google Sheet', 'ລະບົບສ້າງໃບສະເໜີລາຄາ PDF & ສະຫຼຸບເຊົ້າ 08:00', 'ເວັບໄຊຄົບຊຸດ + AI + ດູແລຄວາມປອດໄພ'],
    customWaBtn: 'ສົ່ງຄວາມຕ້ອງການທາງ WhatsApp',
    manTitle: 'ເຮົາຈັດການດ້ານເທັກນິກໃຫ້ທັງໝົດ ທ່ານເນັ້ນບໍລິການລູກຄ້າ.',
    manBody: 'ຫຼາຍເວັບໄຊໃນທ້ອງຖິ່ນມີບັນຫາໂດເມນໝົດອາຍຸ, ປລັກອິນຖືກເຈາະ ຫຼື ລະບົບ AI ບໍ່ມີການປ້ອງກັນ. Laven Studio ດູແລພື້ນຖານເທັກນິກໃຫ້ຕັ້ງແຕ່ມື້ເປີດໃຊ້.',
    manList: [
      'ຕັ້ງຄ່າໂດເມນ DNS, ໃບຮັບຮອງ SSL ແລະ ບັງຄັບໃຊ້ HTTPS ໃຫ້ຄົບຖ້ວນ.',
      'ໂຄງສ້າງໜ້າເວັບ Static ປອດໄພ ບໍ່ມີປລັກອິນ WordPress ຫຼື ໜ້າແອັດມິນໃຫ້ເຈາະ.',
      'ແຍກລະບົບ AI ໄວ້ເທິງ Cloudflare Worker ພ້ອມເຂົ້າລະຫັດ Key, ລັອກໂດເມນ ແລະ ກັນ Spam.',
      'ເຊື່ອມຕໍ່ແບບຖືກກົດ (Official Meta API / Telegram / WhatsApp) ບໍ່ສ່ຽງຖືກແບນຈາກບັອດເຖື່ອນ.',
    ],
    ownTitle: 'ຄວາມເປັນເຈົ້າຂອງຊັດເຈນ ແລະ ຄ່າໃຊ້ຈ່າຍທີ່ໂປ່ງໃສ.',
    ownBody: 'ບໍ່ມີຄ່າບໍລິການແອບແຝງ ຫຼື ສັນຍາຜູກມັດ. ທຸກລາຍການຖືກແຈ້ງຢ່າງຊັດເຈນກ່ອນເລີ່ມສ້າງ.',
    ownRows: [
      ['ຄ່າໂຮສຕິ້ງເວັບໄຊ', 'ຟຣີຄ່າໂຮສຕິ້ງລາຍເດືອນສຳລັບເວັບ Static ມາດຕະຖານ.'],
      ['ຊື່ໂດເມນສ່ວນຕົວ', 'ຈົດທະບຽນໃນຊື່ຂອງທ່ານເອງ (~$12 ຫາ $15 ຕໍ່ປີສຳລັບ .com) ແລ້ວເຮົາເຊື່ອມໃຫ້.'],
      ['ຄ່າໃຊ້ງານ AI API', 'ຕັ້ງວົງເງິນສູງສຸດຕໍ່ເດືອນໄວ້ຊັດເຈນ ປ້ອງກັນຄ່າໃຊ້ຈ່າຍເກີນງົບ.'],
      ['ຂອບເຂດຂໍ້ມູນ AI', 'AI ຄິດໄລ່ສະເພາະຈາກຕາຕະລາງລາຄາທີ່ທ່ານອະນຸມັດ ຄຳຖາມທາງການແພດ ຫຼື ງານພິເສດຈະສົ່ງຕໍ່ໃຫ້ທີມງານ.'],
    ],
    closeTitle: 'ພ້ອມປຶກສາການຕິດຕັ້ງທີ່ເໝາະກັບທຸລະກິດຂອງທ່ານແລ້ວບໍ?',
    closeBody: 'ສົ່ງຕາຕະລາງລາຄາ, ຂັ້ນຕອນຮັບຈອງ ຫຼື ວຽກປະຈຳວັນທີ່ຢາກຫຼຸດພາລະມາທາງ WhatsApp. ເຮົາຈະຕອບກັບພ້ອມແຜນການ ແລະ ເວລາທີ່ຊັດເຈນ.',
    closeWaBtn: 'ຕິດຕໍ່ Laven Studio ທາງ WhatsApp',
    closeWaMsg: 'ສະບາຍດີ Laven Studio! ໄດ້ເຂົ້າເບິ່ງໜ້າ AI Solutions ແລ້ວ ສົນໃຈປຶກສາຕິດຕັ້ງລະບົບ AI ໃຫ້ທຸລະກິດຂອງຂ້ອຍ.',
    footLoc: 'Laven Studio, ນະຄອນຫຼວງວຽງຈັນ, ລາວ',
    backHome: 'ກັບໄປໜ້າຫຼັກ Laven Studio',
  },
};

const params = new URLSearchParams(window.location.search);
let lang = params.get('lang') === 'lo' ? 'lo' : 'en';
let activeVariant = 'messaging';
let msgIdx = 0;
let customMsg = null;
let ledgerIdx = 0;
let extraLedgerEntries = [];
let quoteIdx = 0;
let customQuoteNote = '';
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
      const l = document.createElement('span'); l.textContent = sc.label[lang];
      const s = document.createElement('span'); s.className = 'stage-choice-sub'; s.textContent = sc.sub[lang];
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
  const numM = q.match(/(\d+)/);
  const count = numM ? Math.max(1, Math.min(30, parseInt(numM[1], 10))) : 3;
  const isClinic = /(whiten|dental|tooth|clinic|facial|ຟອກ|ແຂ້ວ|ຄລີນິກ|美白|牙)/i.test(q);
  const isCar = /(fortuner|car|van|driver|vang vieng|rental|ລົດ|ເຊົ່າ|ຄົນຂັບ|租车)/i.test(q);

  if (isClinic) {
    return {
      url: 'auradental.la · FB Messenger',
      img: '../assets/clinic/aura-sculptural-hero.webp',
      guest: q,
      cardTitle: { en: 'Clinic Slot Inquiry', lo: 'ຄຳຂໍນັດຄິວຄລີນິກ' },
      cardText: {
        en: 'Matched from approved clinic fee schedule. Clinical questions remain strictly with licensed doctors.',
        lo: 'ກວດສອບຈາກຕາຕະລາງລາຄາຄລີນິກແທ້. ຄຳຖາມທາງການແພດສົ່ງຕໍ່ໃຫ້ທ່ານໝໍໂດຍຕົງ.',
      },
      price: `1,800,000 LAK (${fmtUsd(1800000)}) · Verified rate`,
      wa: {
        en: `Clinic Inquiry: ${q}\nMatched fee: 1,800,000 LAK · Pending front-desk confirmation`,
        lo: `ຄຳຂໍນັດຄລີນິກ: ${q}\nລາຄາອ້າງອີງ: 1,800,000 ກີບ · ລໍຖ້າພະນັກງານຢືນຢັນຄິວ`,
      },
    };
  }
  if (isCar) {
    const total = 2025000 * count;
    return {
      url: 'vientianedrive.la · Official Chat',
      img: '../assets/ai/ai-concierge-hero.webp',
      guest: q,
      cardTitle: { en: `Toyota Fortuner + Driver · ${count} Days`, lo: `Toyota Fortuner + ຄົນຂັບ · ${count} ມື້` },
      cardText: {
        en: 'Calculated exact multi-day vehicle and driver charter rate from approved tariff sheet.',
        lo: 'ຄຳນວນຄ່າເຊົ່າລົດ ແລະ ຄົນຂັບຕາມອັດຕາລາຄາແທ້ຂອງບໍລິສັດ.',
      },
      price: `${fmtLak(total)} (${fmtUsd(total)}) · Includes driver`,
      wa: {
        en: `Charter Quote (${count} days): ${q}\nVerified total: ${fmtLak(total)} (${fmtUsd(total)})`,
        lo: `ໃບສະເໜີລາຄາລົດເຊົ່າ (${count} ມື້): ${q}\nຍອດລວມ: ${fmtLak(total)} (${fmtUsd(total)})`,
      },
    };
  }
  const total = 2137500 * count;
  return {
    url: 'mekongcourtyard.la · Official Chat',
    img: '../assets/stay/villa-heritage-hero.webp',
    guest: q,
    cardTitle: { en: `Courtyard Suite · ${count} Nights`, lo: `Courtyard Suite · ${count} ຄືນ` },
    cardText: {
      en: 'Calculated exact direct booking rate with breakfast included. Native auto-language response.',
      lo: 'ຄຳນວນລາຄາຈອງຕົງລວມອາຫານເຊົ້າໃຫ້ທັນທີ ຕາມພາສາທີ່ແຂກພິມມາ.',
    },
    price: `${fmtLak(total)} (${fmtUsd(total)}) · 0% OTA fee`,
    wa: {
      en: `Direct Stay Quote (${count} nights): ${q}\nVerified rate: ${fmtLak(total)} (${fmtUsd(total)})`,
      lo: `ໃບສະເໜີລາຄາຫ້ອງ (${count} ຄືນ): ${q}\nລາຄາຈອງຕົງ: ${fmtLak(total)} (${fmtUsd(total)})`,
    },
  };
}

function renderLedger() {
  const host = $('ledgerChoices');
  if (host) {
    host.replaceChildren();
    LEDGER_SCENARIOS.forEach((sc, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-choice';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', i === ledgerIdx ? 'true' : 'false');
      const l = document.createElement('span'); l.textContent = sc.label[lang];
      const s = document.createElement('span'); s.className = 'stage-choice-sub'; s.textContent = sc.sub[lang];
      btn.append(l, s);
      btn.addEventListener('click', () => {
        ledgerIdx = i;
        extraLedgerEntries = [];
        renderLedger();
      });
      host.appendChild(btn);
    });
  }

  const sc = LEDGER_SCENARIOS[ledgerIdx];
  const latestExtra = extraLedgerEntries.length ? extraLedgerEntries[extraLedgerEntries.length - 1] : null;
  const bankHead = $('slipBankHead');
  if (bankHead) bankHead.classList.toggle('is-supplier', sc.isSupplier);
  setText('slipBankName', sc.bankName);
  setText('slipBankTag', sc.bankTag[lang]);
  setText('slipAmtLabel', sc.amtLabel[lang]);
  setText('slipAmtVal', latestExtra ? fmtLak(latestExtra.amount) : sc.amount);

  const metaHost = $('slipMetaRows');
  if (metaHost) {
    metaHost.replaceChildren();
    const pairs = latestExtra
      ? [
          [lang === 'en' ? 'Forwarded At' : 'ເວລາສົ່ງເຂົ້າ', latestExtra.time],
          [lang === 'en' ? 'Reference ID' : 'ເລກອ້າງອີງ', latestExtra.ref],
          [lang === 'en' ? 'Status' : 'ສະຖານະ', latestExtra.dup ? (lang === 'en' ? 'Duplicate Ref blocked' : 'ບລັອກ Ref ຊ້ຳ') : (lang === 'en' ? 'Logged to Google Sheet' : 'ບັນທຶກເຂົ້າ Sheet ແລ້ວ')],
        ]
      : sc.meta[lang];
    pairs.forEach(([k, v]) => {
      const r = document.createElement('div');
      r.className = 'bcel-row';
      const s1 = document.createElement('span'); s1.textContent = k;
      const s2 = document.createElement('strong'); s2.textContent = v;
      r.append(s1, s2);
      metaHost.appendChild(r);
    });
  }

  const isDupState = latestExtra ? latestExtra.dup : sc.isDup;
  const alertEl = $('slipAlertBox');
  if (alertEl) {
    alertEl.classList.toggle('is-dup', isDupState);
    alertEl.textContent = latestExtra
      ? (latestExtra.dup
          ? (lang === 'en' ? `DUPLICATE ${latestExtra.ref} · Blocked from total` : `ສະລິບຊ້ຳ ${latestExtra.ref} · ບໍ່ບວກເຂົ້າຍອດລວມ`)
          : (lang === 'en' ? `Unique ${latestExtra.ref} verified · Logged to Sheet` : `ຢືນຢັນ ${latestExtra.ref} ແລ້ວ · ບັນທຶກເຂົ້າ Sheet ແລ້ວ`))
      : sc.alert[lang];
  }

  const tbody = $('ledgerRows');
  const allRows = [...sc.rows, ...extraLedgerEntries];
  let verifiedSum = 0;
  if (tbody) {
    tbody.replaceChildren();
    allRows.forEach((row) => {
      if (!row.dup) verifiedSum += row.amount;
      const tr = document.createElement('tr');
      if (row.dup) tr.className = 'is-dup';
      const td1 = document.createElement('td'); td1.textContent = row.time;
      const td2 = document.createElement('td'); td2.textContent = row.ref;
      const td3 = document.createElement('td'); td3.className = 'sheet-num'; td3.textContent = fmtLak(row.amount);
      const td4 = document.createElement('td');
      td4.className = row.dup ? 'sheet-status-dup' : 'sheet-status-ok';
      td4.textContent = row.dup ? COPY[lang].stDup : COPY[lang].stOk;
      tr.append(td1, td2, td3, td4);
      tbody.appendChild(tr);
    });
  }
  setText('ledgerTotalVal', `${fmtLak(verifiedSum)} (${fmtUsd(verifiedSum)})`);
}

function buildQuoteData(rawNote) {
  const txt = (rawNote || '').trim();
  const isDefault = !txt;
  const displayNote = isDefault
    ? (lang === 'en'
        ? 'Mr. David, Courtyard Suite 3 nights Fri to Mon + railway pickup + 1 extra bed, 50% BCEL deposit'
        : 'ທ່ານ David, ຫ້ອງ Courtyard Suite 3 ຄືນ ວັນສຸກ-ຈັນ + ລົດຮັບສະຖານີລົດໄຟ + ຕຽງເສີມ 1, ມັດຈຳ 50% BCEL')
    : txt;

  const nightsM = displayNote.match(/(\d+)\s*(night|nights|day|days|ຄືນ|ມື້)/i);
  const nights = nightsM ? Math.max(1, Math.min(30, parseInt(nightsM[1], 10))) : 3;
  const hasTransfer = /(pickup|transfer|airport|railway|ລົດຮັບ|ສະໜາມບິນ|ສະຖານີ)/i.test(displayNote);
  const hasExtraBed = /(extra|bed|ຕຽງເສີມ)/i.test(displayNote);
  const clientM = displayNote.match(/((?:Mr\.|Ms\.|Mrs\.|ທ່ານ|ທ້າວ|ນາງ)\s*[^\s,]+)/i);
  const clientName = clientM ? clientM[1] : (lang === 'en' ? 'Guest Quotation' : 'ລູກຄ້າທົ່ວໄປ');

  const lines = [
    [lang === 'en' ? `Courtyard Suite (${nights} nights, breakfast incl.)` : `ຫ້ອງ Courtyard Suite (${nights} ຄືນ ລວມອາຫານເຊົ້າ)`, 2137500 * nights],
  ];
  if (hasTransfer) {
    lines.push([lang === 'en' ? 'Private Airport / Railway Transfer' : 'ລົດຮັບສົ່ງສ່ວນຕົວ ສະໜາມບິນ/ສະຖານີ', 337500]);
  }
  if (hasExtraBed) {
    lines.push([lang === 'en' ? `Extra Bed (${nights} nights)` : `ຕຽງເສີມ (${nights} ຄືນ)`, 337500 * nights]);
  }
  const total = lines.reduce((acc, [, amt]) => acc + amt, 0);
  return {
    note: displayNote,
    clientLine: lang === 'en'
      ? `Prepared for: ${clientName} · Valid 7 days · Direct rate (0% OTA)`
      : `ສະເໜີຕໍ່: ${clientName} · ໃຊ້ໄດ້ 7 ມື້ · ລາຄາຈອງຕົງ (0% ຄ່າຄອມ)`,
    lines,
    total,
    deposit: Math.round(total * 0.5),
  };
}

function renderQuotes() {
  const host = $('quoteChoices');
  if (host) {
    host.replaceChildren();
    QUOTE_FLOWS.forEach((qf, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-choice';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', i === quoteIdx ? 'true' : 'false');
      const l = document.createElement('span'); l.textContent = qf.label[lang];
      const s = document.createElement('span'); s.className = 'stage-choice-sub'; s.textContent = qf.sub[lang];
      btn.append(l, s);
      btn.addEventListener('click', () => {
        quoteIdx = i;
        renderQuotes();
      });
      host.appendChild(btn);
    });
  }

  const c = COPY[lang];
  const isPdf = quoteIdx === 0;
  if ($('quoteNoteView')) $('quoteNoteView').hidden = !isPdf;
  if ($('quoteLockView')) $('quoteLockView').hidden = isPdf;
  if ($('quotePdfView')) $('quotePdfView').hidden = !isPdf;
  if ($('quoteBriefView')) $('quoteBriefView').hidden = isPdf;

  setText('qLeftHead', isPdf ? c.qLeftNoteHead : c.qLeftLockHead);
  setText('qLeftMeta', isPdf ? c.qLeftNoteMeta : c.qLeftLockMeta);
  setText('qRightHead', isPdf ? c.qRightPdfHead : c.qRightBriefHead);
  setText('qRightMeta', isPdf ? c.qRightPdfMeta : c.qRightBriefMeta);

  if (isPdf) {
    const q = buildQuoteData(customQuoteNote);
    setText('staffNoteBubble', q.note);
    setText('pdfClient', q.clientLine);
    const tbody = $('pdfRows');
    if (tbody) {
      tbody.replaceChildren();
      q.lines.forEach(([desc, amt]) => {
        const tr = document.createElement('tr');
        const td1 = document.createElement('td'); td1.textContent = desc;
        const td2 = document.createElement('td'); td2.textContent = fmtLak(amt);
        tr.append(td1, td2);
        tbody.appendChild(tr);
      });
    }
    setText('pdfTotalVal', `${fmtLak(q.total)} (${fmtUsd(q.total)})`);
    setText('pdfDepVal', `${fmtLak(q.deposit)} (${fmtUsd(q.deposit)})`);
  } else {
    const lockHost = $('quoteLockNotifs');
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
    const briefHost = $('quoteBriefView');
    if (briefHost) {
      briefHost.replaceChildren();
      MORNING_BRIEF_ITEMS.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'brief-row';
        const img = document.createElement('img');
        img.src = item.img;
        img.alt = item.name[lang];
        img.width = 104;
        img.height = 104;
        const mid = document.createElement('div');
        const t = document.createElement('div'); t.className = 'brief-title'; t.textContent = item.name[lang];
        const sub = document.createElement('div'); sub.className = 'brief-sub'; sub.textContent = item.sub[lang];
        mid.append(t, sub);
        const pr = document.createElement('div'); pr.className = 'brief-val'; pr.textContent = item.price;
        row.append(img, mid, pr);
        briefHost.appendChild(row);
      });
    }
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
  setText('tabLedger', c.tabs.ledger);
  setText('tabQuotes', c.tabs.quotes);
  setText('tabSecurity', c.tabs.security);
  setText('tabCustom', c.tabs.custom);

  setText('mTitle', c.mTitle);
  setText('mBody', c.mBody);
  setText('mNote', c.mNote);
  setText('phoneMeta', c.phoneMeta);
  if ($('msgInput')) $('msgInput').placeholder = c.msgPh;
  setText('msgSendBtn', c.msgSend);
  setText('waBannerTitle', c.waBannerTitle);
  setText('waBannerTime', c.waBannerTime);

  setText('lTitle', c.lTitle);
  setText('lBody', c.lBody);
  setText('lNote', c.lNote);
  setText('slipPaneHead', c.slipPaneHead);
  setText('slipPaneMeta', c.slipPaneMeta);
  setText('sheetPaneHead', c.sheetPaneHead);
  setText('sheetPaneMeta', c.sheetPaneMeta);
  setText('thTime', c.thTime);
  setText('thRef', c.thRef);
  setText('thAmt', c.thAmt);
  setText('thStatus', c.thStatus);
  setText('ledgerTotalLabel', c.ledgerTotalLabel);
  if ($('ledgerInput')) $('ledgerInput').placeholder = c.ledgerPh;
  setText('ledgerAddBtn', c.ledgerAdd);

  setText('qTitle', c.qTitle);
  setText('qBody', c.qBody);
  setText('qNote', c.qNote);
  setText('staffNoteLabel', c.staffNoteLabel);
  if ($('quoteInput')) $('quoteInput').placeholder = c.quotePh;
  setText('quoteGenBtn', c.quoteGen);
  setText('pdfSubLabel', c.pdfSubLabel);
  setText('pdfDepLabel', c.pdfDepLabel);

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
  renderLedger();
  renderQuotes();
  renderSecurity();
  renderCustomScope();
}

// Event bindings
document.querySelectorAll('.lang-opt').forEach((b) => {
  b.addEventListener('click', () => {
    const next = b.dataset.lang;
    if ((next === 'en' || next === 'lo') && next !== lang) {
      lang = next;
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

if ($('ledgerForm')) {
  $('ledgerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('ledgerInput');
    if (!inp || !inp.value.trim()) return;
    const raw = inp.value.trim();
    const sc = LEDGER_SCENARIOS[ledgerIdx];
    const existingRefs = new Set([...sc.rows, ...extraLedgerEntries].map((r) => r.ref.toUpperCase()));
    const refM = raw.match(/(REF-\d+|INV-\d+)/i);
    const numM = raw.replace(/,/g, '').match(/\b(\d{4,9})\b/);
    const ref = refM ? refM[1].toUpperCase() : `REF-${8841300 + extraLedgerEntries.length}`;
    const amt = numM ? parseInt(numM[1], 10) : 750000;
    const isDup = existingRefs.has(ref);
    extraLedgerEntries = [...extraLedgerEntries.slice(-1), { time: '20:24', ref, amount: amt, dup: isDup }];
    inp.value = '';
    renderLedger();
  });
}

if ($('quoteForm')) {
  $('quoteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('quoteInput');
    if (!inp || !inp.value.trim()) return;
    customQuoteNote = inp.value.trim();
    inp.value = '';
    renderQuotes();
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
