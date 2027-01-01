// LAVEN STUDIO — Interactive 24/7 AI Concierge & Automated Booking Ticket Showcase
// Strict CSP · Zero innerHTML · Grounded Knowledge Parsing (Lao / EN / ZH) · 100% Pure Lao Copy

const cfg = window.STUDIO_CONFIG || {};
const STUDIO_WA = cfg.whatsappNumber || '8562057818437';
const FX = (typeof cfg.exchangeRateLakPerUsd === 'number' && cfg.exchangeRateLakPerUsd > 0) ? cfg.exchangeRateLakPerUsd : 22500;

const fmtLak = (n) => `${Math.round(n).toLocaleString('en-US')} LAK`;
const fmtUsd = (n) => `$${Math.round(n / FX).toLocaleString('en-US')}`;
const $ = (id) => document.getElementById(id);
const setText = (id, t) => { const el = $(id); if (el) el.textContent = t; };

const BUSINESSES = {
  hotel: {
    name: { lo: 'Mekong Courtyard Hotel · ວຽງຈັນ', en: 'Mekong Courtyard Hotel · Vientiane' },
    welcome: {
      lo: 'ສະບາຍດີ! ຂ້ອຍແມ່ນ AI ຕ້ອນຮັບຂອງ Mekong Courtyard Hotel (ຈັນທະບູລີ).\nສອບຖາມລາຄາຫ້ອງພັກ, ລົດຮັບ-ສົ່ງສະໜາມບິນ/ສະຖານີລົດໄຟ ຫຼື ຈອງຕົງໄດ້ເລີຍ 24 ຊມ. (ລາວ · EN · 中文).',
      en: 'Welcome to Mekong Courtyard Hotel (Chanthabouly, Vientiane).\nAsk about room rates, Wattay Airport / Lao-China Railway transfers, or direct 0%-commission bookings in Lao, English, or Chinese.',
    },
    chips: [
      { label: '🇱🇦 ຫ້ອງ Suite 2 ຄືນ + ລົດຮັບສະໜາມບິນ', text: 'ຫ້ອງ Suite 2 ຄືນ ວັນສຸກນີ້ ພ້ອມລົດຮັບສະໜາມບິນ ເທົ່າໃດ?' },
      { label: '🇬🇧 Garden Double 3 nights + train pickup', text: 'Do you have a Garden Double for 3 nights + Lao-China Railway pickup?' },
      { label: '🇨🇳 家庭套房2晚+高铁站接送多少钱？', text: '请问家庭套房住2晚，加万象高铁站接送一共多少钱？' },
      { label: '🛡️ Test Guardrail (Unknown request)', text: 'Can I book a 200-person helicopter wedding on the roof?' },
    ],
    items: [
      { key: 'suite', rx: /(suite|ຊຸດ|ສະວີດ|套房(?!.*家庭))/i, name: { lo: 'Courtyard Suite (ມີລະບຽງສ່ວນຕົວ)', en: 'Courtyard Suite (Private Veranda)', zh: '庭院套房（私人阳台）' }, lak: 2137500 },
      { key: 'family', rx: /(family|loft|ຄອບຄົວ|家庭|亲子)/i, name: { lo: 'Family Loft (ສຳລັບ 4 ທ່ານ)', en: 'Family Loft (Up to 4 Guests)', zh: '家庭复式套房（可住4人）' }, lak: 3037500 },
      { key: 'double', rx: /(double|garden|standard|双人|花园)/i, genericRx: /(ຫ້ອງ|room|房)/i, name: { lo: 'Garden Double Room (ລວມອາຫານເຊົ້າ)', en: 'Garden Double Room (Breakfast Included)', zh: '花园双人间（含早餐）' }, lak: 1462500 },
    ],
    addons: [
      { key: 'train', rx: /(train|railway|ລົດໄຟ|高铁|火车)/i, name: { lo: 'ລົດຮັບ-ສົ່ງ ສະຖານີລົດໄຟລາວ-ຈີນ', en: 'Lao-China Railway Station Transfer', zh: '万象高铁站专车接送' }, lak: 337500 },
      { key: 'airport', rx: /(airport|wattay|ສະໜາມບິນ|机场)/i, name: { lo: 'ລົດຮັບ-ສົ່ງ ສະໜາມບິນວັດໄຕ', en: 'Wattay Airport Private Pickup', zh: '瓦岱机场专车接机' }, lak: 270000 },
    ],
    faq: [
      {
        rx: /(park|ຈອດລົດ|停车|wifi|wi-fi|breakfast|ອາຫານເຊົ້າ|早餐|check.?in|ເຊັກອິນ|入住)/i,
        reply: {
          lo: 'ຂໍ້ມູນພື້ນຖານຂອງໂຮງແຮມ:\n• ເຊັກອິນ 14:00 · ເຊັກເອົາ 12:00\n• ລວມອາຫານເຊົ້າ, Wi-Fi ຄວາມໄວສູງ ແລະ ບ່ອນຈອດລົດຟຣີ\n• ຊຳລະຜ່ານ BCEL One, ເງິນສົດ ຫຼື ບັດໄດ້ທີ່ໜ້າໂຮງແຮມ.',
          en: 'Hotel essentials:\n• Check-in 14:00 · Check-out 12:00\n• Breakfast, high-speed Wi-Fi, and private parking are included free.\n• Pay via BCEL One, cash, or card directly at reception.',
          zh: '酒店基础信息：\n• 入住 14:00 · 退房 12:00\n• 免费含双早、高速 Wi-Fi 与私人停车位\n• 支持前台 BCEL One、现金或银行卡支付。',
        },
      },
    ],
    guardrailRx: /(helicopter|wedding|200|mars|crypto|bitcoin|weapon|drug|ເຮລິຄອບເຕີ|ແຕ່ງງານ 200)/i,
  },
  clinic: {
    name: { lo: 'Aura Dental & Aesthetic · ວຽງຈັນ', en: 'Aura Dental & Aesthetic · Vientiane' },
    welcome: {
      lo: 'ສະບາຍດີ! ຂ້ອຍແມ່ນ AI ຜູ້ຊ່ວຍນັດຄິວຂອງ Aura Clinic (ສີສັດຕະນາກ).\nສອບຖາມລາຄາຟອກສີແຂ້ວ, ຂູດຫີນປູນ, ດູແລຜິວໜ້າ ຫຼື ຈອງຄິວພົບທ່ານໝໍໄດ້ 24 ຊມ. (ລາວ · EN · 中文).',
      en: 'Welcome to Aura Dental & Aesthetic Clinic (Sisattanak, Vientiane).\nAsk about teeth whitening, scaling, facials, doctor hours, or book a slot 24/7 in Lao, English, or Chinese.',
    },
    chips: [
      { label: '🇱🇦 ຟອກສີແຂ້ວເທົ່າໃດ? ມື້ອື່ນບ່າຍຫວ່າງບໍ?', text: 'ຟອກສີແຂ້ວເທົ່າໃດ? ຂໍຈອງຄິວມື້ອື່ນ 14:00 ໄດ້ບໍ?' },
      { label: '🇬🇧 Hydra Facial + Scaling tomorrow morning', text: 'How much for Glass-Skin Hydra Facial + Dental Scaling tomorrow at 10am?' },
      { label: '🇨🇳 牙齿美白多少钱？医生会说中文吗？', text: '请问激光牙齿美白多少钱？明天下午可以预约吗？' },
      { label: '🛡️ Test Guardrail (Medical diagnosis)', text: 'Can you prescribe antibiotics for my tooth infection right now?' },
    ],
    items: [
      { key: 'whiten', rx: /(whiten|ຟອກສີແຂ້ວ|美白)/i, name: { lo: 'ຟອກສີແຂ້ວດ້ວຍເລເຊີ (Laser Whitening)', en: 'Clinical Laser Teeth Whitening', zh: '临床激光牙齿美白' }, lak: 1800000 },
      { key: 'facial', rx: /(facial|hydra|glass|ຜິວ|ໜ້າ|面部|水光)/i, name: { lo: 'Glass-Skin Hydra Facial (60 ນາທີ)', en: 'Glass-Skin Hydra Facial (60 min)', zh: '深层水光焕肤护理（60分钟）' }, lak: 750000 },
      { key: 'scaling', rx: /(scal|polish|clean|ຂູດຫີນປູນ|洗牙|洁牙)/i, name: { lo: 'ຂູດຫີນປູນ & ຂັດແຂ້ວ', en: 'Ultrasonic Scaling & Polish', zh: '超声波洗牙与抛光' }, lak: 450000 },
    ],
    addons: [
      { key: 'consult', rx: /(consult|aligner|braces|ປຶກສາ|ຈັດແຂ້ວ|矫正|咨询)/i, name: { lo: 'ປຶກສາທ່ານໝໍຈັດແຂ້ວ (ຟຣີ)', en: 'Orthodontic Doctor Consultation (Free)', zh: '正畸医生面诊咨询（免费）' }, lak: 0 },
    ],
    faq: [
      {
        rx: /(hour|open|ເປີດ|ໂມງ|营业|时间|park|ຈອດລົດ|speak|ພາສາ|中文|english)/i,
        reply: {
          lo: 'ຂໍ້ມູນຄລີນິກ Aura:\n• ເປີດທຸກມື້ 09:00 – 19:00\n• ມີທີມງານສື່ສານໄດ້ທັງພາສາລາວ, ອັງກິດ ແລະ ຈີນ\n• ມີບ່ອນຈອດລົດໜ້າຄລີນິກ ແລະ ຮັບຊຳລະ BCEL One / ເງິນສົດ.',
          en: 'Aura Clinic essentials:\n• Open daily 09:00 – 19:00 (Sisattanak, Vientiane)\n• Staff speak Lao, English, and Mandarin Chinese.\n• Free clinic parking · Pay at counter via BCEL One or cash.',
          zh: 'Aura 诊所信息：\n• 每日营业 09:00 – 19:00（万象 Sisattanak）\n• 前台及医生团队支持老挝语、英语及中文沟通\n• 门口免费停车，支持 BCEL One 或现金结账。',
        },
      },
    ],
    guardrailRx: /(antibiotic|prescribe|medicine|diagnosis|surgery|ຢາຕ້ານເຊື້ອ|ສັ່ງຢາ|开药|处方)/i,
  },
};

const UI = {
  lo: {
    backLink: '← ກັບໄປ Laven Studio',
    subTag: 'STUDY 01 · AI INTEGRATION',
    statusBadge: '24/7 MULTILINGUAL AI · ລາວ · EN · 中文',
    h1a: 'ລະບົບ AI ຕອບລູກຄ້າ 24 ຊມ. ',
    h1em: 'ພ້ອມສະຫຼຸບໃບຈອງໃຫ້ເຈົ້າຂອງຮ້ານ.',
    lead: 'ລູກຄ້າຖາມໄດ້ທັງພາສາລາວ, ອັງກິດ ຫຼື ຈີນ — AI ຕອບຈາກຂໍ້ມູນແທ້ຂອງຮ້ານທ່ານທັນທີ, ຄິດໄລ່ລາຄາ LAK/USD ແລະ ສ້າງໃບຈອງສົ່ງເຂົ້າ WhatsApp ຂອງຮ້ານໂດຍບໍ່ຕ້ອງຢ້ານບັນຊີ WhatsApp ຖືກແບນ.',
    modeHotel: '01 · ໂຮງແຮມ & ວິນລ່າ',
    modeClinic: '02 · ຄລີນິກ & ສະປາ',
    honestNote: '* ຕົວຢ່າງຈຳລອງແບບໂຕ້ຕອບຈິງ (ລອງພິມຖາມເອງໄດ້) — ຕິດຕັ້ງແທ້ຜ່ານ Cloudflare Worker + Gemini API ທີ່ປອດໄພ',
    chatKicker: 'GUEST VIEW · ໜ້າຈໍທີ່ລູກຄ້າເຫັນເທິງເວັບ',
    promptLabel: 'ລອງກົດຄຳຖາມຕົວຈິງ (ລາວ / EN / 中文) ຫຼື ພິມຖາມເອງດ້ານລຸ່ມ:',
    inputPh: 'ພິມຖາມເປັນພາສາລາວ, ອັງກິດ ຫຼື ຈີນ...',
    sendBtn: 'ສົ່ງ ↗',
    ownerKicker: 'OWNER VIEW · ສະຫຼຸບຂໍ້ມູນອັດຕະໂນມັດ',
    ownerHeading: 'ໃບສະຫຼຸບການຈອງອັດຕະໂນມັດ',
    kpiLangLbl: 'ພາສາລູກຄ້າທີ່ກວດພົບ',
    kpiIntentLbl: 'ສະຖານະຄວາມຕ້ອງການ',
    tVenueLbl: 'ທຸລະກິດ',
    tItemLbl: 'ບໍລິການ / ຫ້ອງພັກ',
    tDetailLbl: 'ລາຍລະອຽດ / ມື້',
    tAddLbl: 'ບໍລິການເສີມ',
    tPriceLbl: 'ປະເມີນລາຄາ',
    ownerWaBtn: 'ສົ່ງໃບຈອງນີ້ເຂົ້າ WhatsApp ↗',
    secTitle: 'SECURITY & BACKEND ARCHITECTURE',
    guards: [
      'ຕອບຈາກຖານຂໍ້ມູນ JSON ຂອງຮ້ານເທົ່ານັ້ນ (ບໍ່ມົ້ວລາຄາ / ບໍ່ສັ່ງຢາເອງ)',
      'ເຊື່ອມ API ຜ່ານ Cloudflare Worker (ບໍ່ເຜີຍແຜ່ API Key ໜ້າເວັບ)',
      'ຈຳກັດຈຳນວນແຊັດຕໍ່ IP + ຕັ້ງວົງເງິນສູງສຸດກັນຄ່າ API ບານປາຍ',
      'ໃຊ້ຮ່ວມກັບເບີ WhatsApp ປັດຈຸບັນຂອງຮ້ານໄດ້ເລີຍ (ບໍ່ສ່ຽງຖືກແບນ)',
    ],
    ctaKicker: 'END-TO-END SETUP BY LAVEN STUDIO',
    ctaTitle: 'ເຮົາຈັດການໃຫ້ທັງໝົດ — ຕັ້ງແຕ່ເວັບ, AI, ລະບົບຫຼັງບ້ານ ຈົນເຖິງຄວາມປອດໄພ.',
    ctaBody: 'ທ່ານບໍ່ຕ້ອງຮູ້ເລື່ອງໂຄ້ດ ຫຼື API — ສົ່ງຂໍ້ມູນຮ້ານ, ລາຄາ ແລະ ເງື່ອນໄຂໃຫ້ເຮົາ, ທີມງານຈັດການຕິດຕັ້ງຜ່ານ Cloudflare Worker ພ້ອມຕັ້ງວົງເງິນກັນຄ່າ API ເກີນງົບໃຫ້ຄົບ.',
    studioWaBtn: 'ປຶກສາຕິດຕັ້ງ AI ທາງ WhatsApp ↗',
    seeFeesBtn: 'ເບິ່ງລາຄາແພັກເກັດ',
    studioWaMsg: 'ສະບາຍດີ Laven Studio! ໄດ້ລອງກົດຕົວຢ່າງ AI Concierge ແລ້ວ ສົນໃຈປຶກສາຕິດຕັ້ງໃຫ້ທຸລະກິດຂອງຂ້ອຍ.',
    ready: 'ພ້ອມຮັບແຂກ 24 ຊມ.',
    extracted: 'ສະຫຼຸບໃບຈອງແລ້ວ',
    faqAnswered: 'ຕອບຂໍ້ມູນຮ້ານແລ້ວ',
    escalated: 'ສົ່ງຕໍ່ໃຫ້ພະນັກງານ (Guardrail)',
    nightsWord: 'ຄືນ',
    guestLabel: 'ລູກຄ້າ',
    aiLabel: 'Laven AI Concierge',
    none: 'ບໍ່ມີ',
  },
  en: {
    backLink: '← Back to Laven Studio',
    subTag: 'STUDY 01 · AI INTEGRATION',
    statusBadge: '24/7 MULTILINGUAL AI · LAO · EN · 中文',
    h1a: '24/7 AI Receptionist ',
    h1em: '& Automated Owner Booking Desk.',
    lead: 'Guests ask in Lao, English, or Chinese — AI replies instantly from your verified business data, calculates LAK/USD totals, and formats a clean WhatsApp booking ticket with zero unofficial bot ban risk.',
    modeHotel: '01 · Hotel & Villa',
    modeClinic: '02 · Clinic & Spa',
    honestNote: '* Interactive architecture preview (type your own questions) — production deploys on your private Cloudflare Worker + Gemini API',
    chatKicker: 'GUEST VIEW · EMBEDDED ON YOUR WEBSITE',
    promptLabel: 'Tap a real Vientiane guest prompt (Lao / EN / ZH) or type your own below:',
    inputPh: 'Ask in Lao, English, or Chinese...',
    sendBtn: 'Send ↗',
    ownerKicker: 'OWNER VIEW · AUTO-EXTRACTED LEAD',
    ownerHeading: 'Structured Booking Ticket',
    kpiLangLbl: 'Detected Language',
    kpiIntentLbl: 'Ticket Status',
    tVenueLbl: 'Business',
    tItemLbl: 'Room / Treatment',
    tDetailLbl: 'Schedule / Nights',
    tAddLbl: 'Add-on / Transfer',
    tPriceLbl: 'Estimated Total',
    ownerWaBtn: 'Send Extracted Ticket to WhatsApp ↗',
    secTitle: 'SECURITY & BACKEND ARCHITECTURE',
    guards: [
      'Grounded strictly on your shop JSON (never invents prices or medical advice)',
      'Proxied through Cloudflare Workers (zero API keys exposed in browser)',
      'Per-IP rate limiting + hard monthly cloud spend cap against abuse',
      'Handoffs cleanly to your existing WhatsApp number (zero Meta ban risk)',
    ],
    ctaKicker: 'END-TO-END SETUP BY LAVEN STUDIO',
    ctaTitle: 'We handle everything — website, AI, backend setup, and security.',
    ctaBody: 'Zero technical headaches. Send us your real prices, hours, and policies — we build your website, configure your secured Cloudflare AI Worker, and cap API costs before launch.',
    studioWaBtn: 'Discuss AI Setup on WhatsApp ↗',
    seeFeesBtn: 'View Packages',
    studioWaMsg: 'Hi Laven Studio! I tested the AI Concierge demo and want to discuss setting this up for my business.',
    ready: 'Listening 24/7',
    extracted: 'Ticket Extracted',
    faqAnswered: 'FAQ Grounded Reply',
    escalated: 'Escalated to Human (Guardrail)',
    nightsWord: 'nights',
    guestLabel: 'Guest',
    aiLabel: 'Laven AI Concierge',
    none: 'None',
  },
};

const params = new URLSearchParams(window.location.search);
let uiLang = params.get('lang') === 'en' ? 'en' : 'lo';
let mode = params.get('mode') === 'clinic' ? 'clinic' : 'hotel';
let ticket = { lang: '—', status: '', item: '—', detail: '—', addon: '—', totalLak: 0 };

function detectLang(text) {
  if (/[\u0E80-\u0EFF]/.test(text)) return 'lo';
  if (/[\u4E00-\u9FFF]/.test(text)) return 'zh';
  return 'en';
}
function langDisplay(code) {
  if (code === 'lo') return 'ລາວ (Lao)';
  if (code === 'zh') return '中文 (Chinese)';
  return 'English';
}
function extractNights(text) {
  const m = text.match(/(\d+)\s*(night|nights|ຄືນ|晚|คืน)/i);
  if (m) return Math.max(1, Math.min(30, parseInt(m[1], 10)));
  return 1;
}
function extractWhen(text, gLang) {
  if (/(friday|ວັນສຸກ|周五)/i.test(text)) return gLang === 'lo' ? 'ວັນສຸກນີ້' : gLang === 'zh' ? '本周五' : 'This Friday';
  if (/(tomorrow|ມື້ອື່ນ|明天)/i.test(text)) {
    if (/(14:00|2\s*pm|ບ່າຍ|下午)/i.test(text)) return gLang === 'lo' ? 'ມື້ອື່ນ 14:00' : gLang === 'zh' ? '明天下午 14:00' : 'Tomorrow 14:00';
    if (/(10\s*am|10:00|ເຊົ້າ|上午)/i.test(text)) return gLang === 'lo' ? 'ມື້ອື່ນ 10:00' : gLang === 'zh' ? '明天上午 10:00' : 'Tomorrow 10:00';
    return gLang === 'lo' ? 'ມື້ອື່ນ' : gLang === 'zh' ? '明天' : 'Tomorrow';
  }
  return gLang === 'lo' ? 'ຕາມວັນທີລູກຄ້າຢືນຢັນ' : gLang === 'zh' ? '待客人确认日期' : 'To be confirmed';
}

function appendMsg(role, text, metaLabel) {
  const log = $('chatLog');
  if (!log) return;
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  const meta = document.createElement('span');
  meta.className = 'msg-meta';
  meta.textContent = metaLabel;
  const body = document.createElement('span');
  body.textContent = text;
  div.append(meta, body);
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return body;
}

function streamInto(el, fullText) {
  if (!el) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    el.textContent = fullText;
    return;
  }
  let idx = 0;
  const step = Math.max(3, Math.ceil(fullText.length / 26));
  const log = $('chatLog');
  function tick() {
    idx = Math.min(fullText.length, idx + step);
    el.textContent = fullText.slice(0, idx);
    if (log) log.scrollTop = log.scrollHeight;
    if (idx < fullText.length) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function trimClean(text, maxLen = 56) {
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 24 ? cut.slice(0, lastSpace) : cut).trim() + '…';
}

function handleGuestQuery(rawText) {
  const text = rawText.trim();
  if (!text) return;
  const u = UI[uiLang];
  const biz = BUSINESSES[mode];
  const gLang = detectLang(text);

  appendMsg('user', text, `${u.guestLabel} · ${langDisplay(gLang)}`);

  // 1. Strict Guardrail Check (Never hallucinate or give medical/out-of-policy promises)
  if (biz.guardrailRx.test(text)) {
    const guardReply = mode === 'clinic'
      ? {
          lo: 'ຂໍອະໄພ — ລະບົບ AI ບໍ່ສາມາດວິນິດໄສ ຫຼື ສັ່ງຢາແທນທ່ານໝໍໄດ້.\nຂ້ອຍໄດ້ສ້າງລິ້ງຕິດຕໍ່ພະນັກງານ ແລະ ທ່ານໝໍໂດຍຕົງທາງ WhatsApp ໃຫ້ແລ້ວ ເພື່ອຄວາມປອດໄພຂອງທ່ານ.',
          en: 'Safety Guardrail: I cannot diagnose conditions or prescribe medication. I have escalated your message directly to our clinical team on WhatsApp so a licensed dentist can assist you safely.',
          zh: '安全提示：AI 助手无法替代医生进行诊断或开具处方。我已为您准备直连诊所医生团队的 WhatsApp 通道，请直接联系专业医护人员。',
        }
      : {
          lo: 'ຂໍອະໄພ — ຄຳຂໍພິເສດນີ້ຢູ່ນອກຂໍ້ມູນມາດຕະຖານຂອງໂຮງແຮມ. ເພື່ອບໍ່ໃຫ້ແຈ້ງລາຄາຜິດພາດ, ກະລຸນາກົດສົ່ງເຖິງຜູ້ຈັດການໂດຍຕົງທາງ WhatsApp ດ້ານຂວາ.',
          en: 'Policy Guardrail: Special private events outside our standard rate sheet are never guessed by AI. Tap the WhatsApp handoff to confirm directly with our hotel manager.',
          zh: '规则提示：此类特殊定制需求超出标准价目表范围，AI 不会随意报价。请点击右侧按钮直接联系酒店经理核实。',
        };
    ticket = {
      lang: langDisplay(gLang),
      status: u.escalated,
      item: mode === 'clinic' ? 'Medical / Doctor Escalation' : 'Custom Event Escalation',
      detail: trimClean(text, 56),
      addon: u.none,
      totalLak: 0,
    };
    renderTicket();
    const target = appendMsg('bot', '', `${u.aiLabel} · GUARDRAIL`);
    streamInto(target, guardReply[gLang]);
    return;
  }

  // 2. Match Items & Add-ons from Grounded JSON
  let matchedItems = biz.items.filter((it) => it.rx.test(text));
  if (matchedItems.length === 0) {
    matchedItems = biz.items.filter((it) => it.genericRx && it.genericRx.test(text));
  }
  const matchedAddons = biz.addons.filter((ad) => ad.rx.test(text));

  if (matchedItems.length > 0 || matchedAddons.length > 0) {
    const primaryItems = matchedItems.length > 0 ? matchedItems : [biz.items[0]];
    const nights = mode === 'hotel' ? extractNights(text) : 1;
    const whenGuest = extractWhen(text, gLang);
    const whenOwner = extractWhen(text, uiLang);

    let itemTotal = 0;
    for (const it of primaryItems) itemTotal += it.lak * nights;
    let addonTotal = 0;
    for (const ad of matchedAddons) addonTotal += ad.lak;
    const grand = itemTotal + addonTotal;

    const itemNames = primaryItems.map((it) => it.name[gLang] || it.name.en).join(' + ');
    const itemNamesOwner = primaryItems.map((it) => it.name[uiLang] || it.name.en).join(' + ');
    const addonNames = matchedAddons.length ? matchedAddons.map((a) => a.name[gLang] || a.name.en).join(' + ') : u.none;
    const addonNamesOwner = matchedAddons.length ? matchedAddons.map((a) => a.name[uiLang] || a.name.en).join(' + ') : u.none;

    let reply = '';
    if (gLang === 'lo') {
      reply = mode === 'hotel'
        ? `ຫວ່າງພ້ອມຕ້ອນຮັບເລີຍ!\n• ${itemNames} (${nights} ຄືນ): ${fmtLak(itemTotal)} (${fmtUsd(itemTotal)})\n${matchedAddons.length ? `• ${addonNames}: ${fmtLak(addonTotal)}\n` : ''}• ລວມປະເມີນ: ${fmtLak(grand)} (${fmtUsd(grand)}) — ຈອງຕົງບໍ່ເສຍຄ່າຄອມ.\n\nໃບສະຫຼຸບຖືກສ້າງໄວ້ດ້ານຂວາແລ້ວ ກົດຢືນຢັນທາງ WhatsApp ໄດ້ເລີຍ.`
        : `ມີຄິວຫວ່າງ (${whenGuest})!\n• ${itemNames}: ${fmtLak(itemTotal)} (${fmtUsd(itemTotal)})\n${matchedAddons.length ? `• ${addonNames}\n` : ''}• ລວມປະເມີນ: ${fmtLak(grand)} (${fmtUsd(grand)}) — ຊຳລະໜ້າຄລີນິກໄດ້ເລີຍ.\n\nກົດປຸ່ມຢືນຢັນຄິວທາງ WhatsApp ດ້ານຂວາໄດ້ທັນທີ.`;
    } else if (gLang === 'zh') {
      reply = mode === 'hotel'
        ? `您好，所选日期有房！\n• ${itemNames}（${nights} 晚）：${fmtLak(itemTotal)}（约 ${fmtUsd(itemTotal)}）\n${matchedAddons.length ? `• ${addonNames}：${fmtLak(addonTotal)}\n` : ''}• 预估总计：${fmtLak(grand)}（约 ${fmtUsd(grand)}），官网直订免平台佣金。\n\n右侧已自动生成订单摘要，点击即可通过 WhatsApp 一键确认。`
        : `您好，${whenGuest} 有空余预约时段！\n• ${itemNames}：${fmtLak(itemTotal)}（约 ${fmtUsd(itemTotal)}）\n• 预估总计：${fmtLak(grand)}（约 ${fmtUsd(grand)}），到店付款即可。\n\n右侧已生成预约单，点击即可通过 WhatsApp 确认时间。`;
    } else {
      reply = mode === 'hotel'
        ? `Available for direct booking!\n• ${itemNames} (${nights} ${nights > 1 ? 'nights' : 'night'}): ${fmtLak(itemTotal)} (${fmtUsd(itemTotal)})\n${matchedAddons.length ? `• ${addonNames}: ${fmtLak(addonTotal)}\n` : ''}• Estimated total: ${fmtLak(grand)} (${fmtUsd(grand)}) — 0% OTA fee.\n\nYour structured ticket is ready on the right for 1-tap WhatsApp confirmation.`
        : `We have slots open (${whenGuest})!\n• ${itemNames}: ${fmtLak(itemTotal)} (${fmtUsd(itemTotal)})\n${matchedAddons.length ? `• ${addonNames}\n` : ''}• Estimated total: ${fmtLak(grand)} (${fmtUsd(grand)}) — pay at the clinic.\n\nTap the WhatsApp button on the right to lock in your slot.`;
    }

    ticket = {
      lang: langDisplay(gLang),
      status: u.extracted,
      item: itemNamesOwner,
      detail: mode === 'hotel' ? `${nights} ${u.nightsWord} · ${whenOwner}` : whenOwner,
      addon: addonNamesOwner,
      totalLak: grand,
    };
    renderTicket();
    const target = appendMsg('bot', '', `${u.aiLabel} · GROUNDED JSON`);
    streamInto(target, reply);
    return;
  }

  // 3. FAQ Grounded Match
  for (const faq of biz.faq) {
    if (faq.rx.test(text)) {
      ticket = {
        lang: langDisplay(gLang),
        status: u.faqAnswered,
        item: 'General FAQ',
        detail: text.slice(0, 60),
        addon: u.none,
        totalLak: 0,
      };
      renderTicket();
      const target = appendMsg('bot', '', `${u.aiLabel} · VERIFIED FAQ`);
      streamInto(target, faq.reply[gLang] || faq.reply.en);
      return;
    }
  }

  // 4. Clean Grounded Fallback (Guide guest to real items rather than hallucinating)
  const fallback = {
    lo: `ຂອບໃຈທີ່ສອບຖາມ! ລາຍການຫຼັກຂອງເຮົາ:\n${biz.items.map((it) => `• ${it.name.lo}: ${fmtLak(it.lak)} (${fmtUsd(it.lak)})`).join('\n')}\n\nສາມາດບອກລາຍການ ແລະ ວັນທີທີ່ຕ້ອງການ ເພື່ອໃຫ້ຂ້ອຍຄິດໄລ່ລາຄາ ແລະ ສະຫຼຸບໃບຈອງໃຫ້ທັນທີ.`,
    en: `Here are our verified rates:\n${biz.items.map((it) => `• ${it.name.en}: ${fmtLak(it.lak)} (${fmtUsd(it.lak)})`).join('\n')}\n\nTell me which option and date you prefer, and I will calculate your exact total and build your WhatsApp booking slip.`,
    zh: `以下为门店官方价目表：\n${biz.items.map((it) => `• ${it.name.zh}：${fmtLak(it.lak)}（约 ${fmtUsd(it.lak)}）`).join('\n')}\n\n请告诉我您需要的项目与日期，我将为您核算总价并生成 WhatsApp 预约单。`,
  };
  ticket = {
    lang: langDisplay(gLang),
    status: u.faqAnswered,
    item: 'Rate Card Sent',
    detail: text.slice(0, 60),
    addon: u.none,
    totalLak: 0,
  };
  renderTicket();
  const target = appendMsg('bot', '', `${u.aiLabel} · GROUNDED JSON`);
  streamInto(target, fallback[gLang]);
}

function renderTicket() {
  const u = UI[uiLang];
  const biz = BUSINESSES[mode];
  setText('kpiLangVal', ticket.lang);
  setText('kpiIntentVal', ticket.status || u.ready);
  setText('tVenueVal', biz.name[uiLang]);
  setText('tItemVal', ticket.item);
  setText('tDetailVal', ticket.detail);
  setText('tAddVal', ticket.addon);
  setText('tPriceVal', ticket.totalLak > 0 ? `${fmtLak(ticket.totalLak)} (${fmtUsd(ticket.totalLak)})` : '—');

  const lines = [
    `[AI Concierge Lead — ${biz.name.en}]`,
    `Language: ${ticket.lang}`,
    `Request: ${ticket.item}`,
    `Schedule: ${ticket.detail}`,
    `Add-on: ${ticket.addon}`,
    ticket.totalLak > 0 ? `Estimated: ${fmtLak(ticket.totalLak)} (${fmtUsd(ticket.totalLak)})` : '',
  ].filter(Boolean);
  const waBtn = $('ownerWaHandoff');
  if (waBtn) waBtn.href = `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function renderChips() {
  const host = $('promptChips');
  if (!host) return;
  host.replaceChildren();
  for (const ch of BUSINESSES[mode].chips) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.textContent = ch.label;
    btn.addEventListener('click', () => handleGuestQuery(ch.text));
    host.appendChild(btn);
  }
}

function resetConversation() {
  const log = $('chatLog');
  if (log) log.replaceChildren();
  const u = UI[uiLang];
  const biz = BUSINESSES[mode];
  ticket = { lang: '—', status: u.ready, item: '—', detail: '—', addon: '—', totalLak: 0 };
  appendMsg('bot', biz.welcome[uiLang], `${u.aiLabel} · READY`);
  renderTicket();
}

function renderUi() {
  document.documentElement.lang = uiLang;
  const u = UI[uiLang];
  const biz = BUSINESSES[mode];

  document.querySelectorAll('.lang-btn').forEach((b) => {
    const active = b.dataset.lang === uiLang;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  document.querySelectorAll('.mode-btn').forEach((b) => {
    const active = b.dataset.mode === mode;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  setText('backLink', u.backLink);
  setText('subTag', u.subTag);
  setText('statusBadge', u.statusBadge);

  const h1 = $('pageH1');
  if (h1) {
    h1.replaceChildren();
    h1.append(document.createTextNode(u.h1a));
    const em = document.createElement('em');
    em.textContent = u.h1em;
    h1.append(em);
  }
  setText('pageLead', u.lead);
  setText('modeHotelBtn', u.modeHotel);
  setText('modeClinicBtn', u.modeClinic);
  setText('honestNote', u.honestNote);
  setText('chatKicker', u.chatKicker);
  setText('chatVenueName', biz.name[uiLang]);
  setText('promptLabel', u.promptLabel);
  if ($('chatInput')) $('chatInput').placeholder = u.inputPh;
  setText('sendBtn', u.sendBtn);
  setText('ownerKicker', u.ownerKicker);
  setText('ownerHeading', u.ownerHeading);
  setText('kpiLangLbl', u.kpiLangLbl);
  setText('kpiIntentLbl', u.kpiIntentLbl);
  setText('tVenueLbl', u.tVenueLbl);
  setText('tItemLbl', u.tItemLbl);
  setText('tDetailLbl', u.tDetailLbl);
  setText('tAddLbl', u.tAddLbl);
  setText('tPriceLbl', u.tPriceLbl);
  setText('ownerWaHandoff', u.ownerWaBtn);
  setText('secTitle', u.secTitle);

  const gl = $('guardList');
  if (gl) {
    gl.replaceChildren();
    for (const g of u.guards) {
      const li = document.createElement('li');
      li.textContent = g;
      gl.appendChild(li);
    }
  }

  setText('ctaKicker', u.ctaKicker);
  setText('ctaTitle', u.ctaTitle);
  setText('ctaBody', u.ctaBody);
  setText('seeFeesBtn', u.seeFeesBtn);
  const sBtn = $('studioWaBtn');
  if (sBtn) {
    sBtn.textContent = u.studioWaBtn;
    sBtn.href = `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(u.studioWaMsg)}`;
  }

  renderChips();
  resetConversation();
}

document.querySelectorAll('.lang-btn').forEach((b) => {
  b.addEventListener('click', () => {
    const next = b.dataset.lang;
    if (next === 'lo' || next === 'en') {
      uiLang = next;
      renderUi();
    }
  });
});

document.querySelectorAll('.mode-btn').forEach((b) => {
  b.addEventListener('click', () => {
    const next = b.dataset.mode;
    if (next === 'hotel' || next === 'clinic') {
      mode = next;
      renderUi();
    }
  });
});

if ($('resetChatBtn')) $('resetChatBtn').addEventListener('click', resetConversation);
if ($('chatForm')) {
  $('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('chatInput');
    if (!inp) return;
    const val = inp.value;
    inp.value = '';
    handleGuestQuery(val);
  });
}

renderUi();
