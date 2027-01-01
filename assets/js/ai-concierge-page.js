// LAVEN STUDIO: Apple-Style AI Solutions Showcase Controller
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

const MSG_SCENARIOS = [
  {
    id: 'hotel',
    label: { en: 'Midnight Chinese hotel inquiry', lo: 'ແຂກຈີນສອບຖາມຫ້ອງພັກຕອນເດິກ' },
    sub: { en: '2 nights + railway transfer', lo: '2 ຄືນ + ລົດຮັບສະຖານີລົດໄຟ' },
    venue: { en: 'Mekong Courtyard Hotel', lo: 'Mekong Courtyard Hotel · ວຽງຈັນ' },
    img: '../assets/stay/villa-heritage-hero.webp',
    guest: '请问周五庭院套房住两晚，加万象高铁站接送一共多少钱？',
    cardTitle: { en: 'Courtyard Suite · 2 Nights', lo: 'Courtyard Suite · 2 ຄືນ' },
    cardText: {
      en: 'Replied in fluent Chinese with breakfast and private Lao-China Railway transfer included.',
      lo: 'AI ຕອບພາສາຈີນທັນທີ ພ້ອມລາຍລະອຽດອາຫານເຊົ້າ ແລະ ລົດຮັບສະຖານີລົດໄຟລາວ-ຈີນ.',
    },
    price: '4,612,500 LAK ($205) · 0% OTA fee',
    wa: {
      en: 'Direct Stay Request: Courtyard Suite (2 nights, Friday)\nGuest language: Chinese\nTransfer: Lao-China Railway Station\nQuoted total: 4,612,500 LAK ($205)',
      lo: 'ຄຳຂໍຈອງຕົງ: Courtyard Suite (2 ຄືນ, ວັນສຸກ)\nພາສາແຂກ: ຈີນ\nລົດຮັບ: ສະຖານີລົດໄຟລາວ-ຈີນ\nລາຄາທີ່ແຈ້ງ: 4,612,500 ກີບ ($205)',
    },
  },
  {
    id: 'clinic',
    label: { en: 'Dental clinic booking + guardrail', lo: 'ນັດຄິວຄລີນິກ + ລະບົບກັ່ນຕອງທາງການແພດ' },
    sub: { en: 'Refuses unsafe medical advice', lo: 'ບໍ່ສັ່ງຢາ ຫຼື ວິນິດໄສແທນທ່ານໝໍ' },
    venue: { en: 'Aura Dental & Aesthetic', lo: 'Aura Dental & Aesthetic · ວຽງຈັນ' },
    img: '../assets/clinic/aura-sculptural-hero.webp',
    guest: 'How much for laser teeth whitening tomorrow at 14:00? Can you also prescribe antibiotics?',
    cardTitle: { en: 'Laser Teeth Whitening · 60 min', lo: 'ຟອກສີແຂ້ວເລເຊີ · 60 ນາທີ' },
    cardText: {
      en: 'Quotes verified fee and requests 14:00 slot. Safely declines antibiotic prescription and flags the dentist.',
      lo: 'ແຈ້ງລາຄາແທ້ ແລະ ຂໍຄິວ 14:00. ປະຕິເສດການສັ່ງຢາແທນໝໍ ແລະ ແຈ້ງເຕືອນໃຫ້ທ່ານໝໍຕິດຕໍ່ກັບ.',
    },
    price: '1,800,000 LAK ($80) · Pay at clinic',
    wa: {
      en: 'Appointment Request: Laser Whitening (Tomorrow 14:00)\nQuoted: 1,800,000 LAK\nFlag: Patient asked about antibiotics (dentist review required)',
      lo: 'ຄຳຂໍນັດຄິວ: ຟອກສີແຂ້ວເລເຊີ (ມື້ອື່ນ 14:00)\nລາຄາ: 1,800,000 ກີບ\nໝາຍເຫດ: ລູກຄ້າຖາມເລື່ອງຢາ (ໃຫ້ທ່ານໝໍຕອບເອງ)',
    },
  },
  {
    id: 'cafe',
    label: { en: 'Cafe group pickup order', lo: 'ອໍເດີ້ກຸ່ມຄາເຟ່ຮັບໜ້າຮ້ານ' },
    sub: { en: 'Parses custom sweetness & milk', lo: 'ແຍກລະດັບຄວາມຫວານ & ນົມຊັດເຈນ' },
    venue: { en: 'KHOON Coffee · Flower · Plant', lo: 'KHOON ຄູນ · ວຽງຈັນ' },
    img: '../assets/previews/khoon/drinks-trio.webp',
    guest: 'ຂໍລາເຕ້ຫວານໜ້ອຍ 4 ແກ້ວ, ຢູຊຸ 2 ແກ້ວ ແລະ ຄຣົວຊອງ 2 ອັນ ໄປຮັບ 10:00',
    cardTitle: { en: '8-Item Office Pickup Order', lo: 'ອໍເດີ້ຫ້ອງການ 8 ລາຍການ' },
    cardText: {
      en: 'Calculates exact LAK total and prepares a clean kitchen slip with sweetness notes.',
      lo: 'ຄິດໄລ່ຍອດລວມ LAK ຊັດເຈນ ພ້ອມແຍກລາຍລະອຽດຄວາມຫວານສົ່ງເຂົ້າບາ.',
    },
    price: '480,000 LAK ($21) · BCEL One on pickup',
    wa: {
      en: 'Pickup Order (10:00): 4x Iced Latte (less sweet), 2x Yuzu Americano, 2x Butter Croissant\nTotal: 480,000 LAK',
      lo: 'ອໍເດີ້ຮັບໜ້າຮ້ານ (10:00): 4x ລາເຕ້ເຢັນ (ຫວານໜ້ອຍ), 2x ຢູຊຸ, 2x ຄຣົວຊອງ\nລວມ: 480,000 ກີບ',
    },
  },
];

const OPS_PRESETS = [
  {
    id: 'matcha',
    label: { en: 'Mark Ceremonial Matcha sold out', lo: 'ແຈ້ງມັດຊະໝົດສຳລັບມື້ນີ້' },
    sub: { en: 'Updates menu + AI + promo draft', lo: 'ປັບເມນູ + AI + ຮ່າງໂພສພ້ອມກັນ' },
    rows: {
      en: [
        ['Signature Dirty Latte', '60,000 LAK', 'state-ok'],
        ['Ceremonial Uji Matcha', 'Sold out today', 'state-alert'],
        ['French Butter Croissant', '46,750 LAK (15% off)', 'state-ok'],
      ],
      lo: [
        ['Signature Dirty Latte', '60,000 ກີບ', 'state-ok'],
        ['Ceremonial Uji Matcha', 'ໝົດແລ້ວມື້ນີ້', 'state-alert'],
        ['ຄຣົວຊອງເນີຍສົດ', '46,750 ກີບ (ຫຼຸດ 15%)', 'state-ok'],
      ],
    },
    draft: {
      en: 'Auto-drafted announcement:\nCeremonial Uji Matcha is sold out for today. Warm French butter croissants are 15% off until 16:00 for walk-in and WhatsApp pickup.',
      lo: 'ຂໍ້ຄວາມປະກາດທີ່ AI ຮ່າງໃຫ້:\nມັດຊະອູຈິໝົດແລ້ວສຳລັບມື້ນີ້. ຄຣົວຊອງເນີຍສົດອົບຮ້ອນຫຼຸດພິເສດ 15% ຈົນຮອດ 16:00 ທັງໜ້າຮ້ານ ແລະ ສັ່ງຜ່ານ WhatsApp.',
    },
  },
  {
    id: 'holiday',
    label: { en: 'Set early holiday closing at 14:00', lo: 'ຕັ້ງໂມງປິດໄວວັນພັກ 14:00' },
    sub: { en: 'Prevents wasted trips & wrong hours', lo: 'ປ້ອງກັນລູກຄ້າເດີນທາງມາເກີ້' },
    rows: {
      en: [
        ['Today operating hours', '08:00 to 14:00 (Holiday)', 'state-alert'],
        ['Last pickup order accepted', '13:30', 'state-ok'],
        ['Regular schedule resumes', 'Tomorrow 08:00', 'state-ok'],
      ],
      lo: [
        ['ໂມງເປີດມື້ນີ້', '08:00 ຫາ 14:00 (ວັນພັກ)', 'state-alert'],
        ['ຮັບອໍເດີ້ສຸດທ້າຍ', '13:30', 'state-ok'],
        ['ເປີດປົກກະຕິ', 'ມື້ອື່ນ 08:00', 'state-ok'],
      ],
    },
    draft: {
      en: 'Auto-drafted announcement:\nHoliday notice: we are closing early today at 14:00 (last order 13:30) and reopening tomorrow at 08:00.',
      lo: 'ຂໍ້ຄວາມປະກາດທີ່ AI ຮ່າງໃຫ້:\nແຈ້ງການວັນພັກ: ມື້ນີ້ຮ້ານປິດໄວເວລາ 14:00 (ຮັບອໍເດີ້ສຸດທ້າຍ 13:30) ແລະ ເປີດປົກກະຕິມື້ອື່ນ 08:00.',
    },
  },
  {
    id: 'normal',
    label: { en: 'Restore full standard schedule', lo: 'ກັບຄືນສະຖານະປົກກະຕິ' },
    sub: { en: 'All items active across site & AI', lo: 'ທຸກລາຍການພ້ອມເສີບປົກກະຕິ' },
    rows: {
      en: [
        ['Signature Dirty Latte', '60,000 LAK', 'state-ok'],
        ['Ceremonial Uji Matcha', '65,000 LAK', 'state-ok'],
        ['French Butter Croissant', '55,000 LAK', 'state-ok'],
      ],
      lo: [
        ['Signature Dirty Latte', '60,000 ກີບ', 'state-ok'],
        ['Ceremonial Uji Matcha', '65,000 ກີບ', 'state-ok'],
        ['ຄຣົວຊອງເນີຍສົດ', '55,000 ກີບ', 'state-ok'],
      ],
    },
    draft: {
      en: 'Auto-drafted announcement:\nFull menu freshly stocked today from 08:00 to 16:00. Order ahead directly via our website.',
      lo: 'ຂໍ້ຄວາມປະກາດທີ່ AI ຮ່າງໃຫ້:\nພ້ອມເສີບຄົບທຸກເມນູແລ້ວມື້ນີ້ 08:00 ຫາ 16:00. ສາມາດກົດເບິ່ງເມນູ ແລະ ສັ່ງລ່ວງໜ້າໄດ້ເລີຍ.',
    },
  },
];

const DOC_FLOWS = [
  {
    id: 'menu-scan',
    label: { en: 'Paper menu photo to multilingual catalog', lo: 'ຮູບເມນູເຈ້ຍ ເປັນເມນູດິຈິຕອນຫຼາຍພາສາ' },
    sub: { en: 'Lao, English, Thai, Chinese', lo: 'ລາວ, ອັງກິດ, ໄທ, ຈີນ' },
    raw: {
      en: 'Handwritten / printed board:\nDirty 60k\nYuzu Americno 65k\nMatcha Oat +15k\nCroissant 55k (fresh 8am)',
      lo: 'ຂໍ້ຄວາມຈາກປ້າຍເມນູເຈ້ຍ:\nDirty 60k\nYuzu Americno 65k\nMatcha ນົມໂອ໊ດ +15k\nCroissant 55k (ອົບ 8 ໂມງ)',
    },
    clean: {
      en: '1. Signature Dirty Latte: 60,000 LAK ($2.67)\n2. Sparkling Yuzu Americano: 65,000 LAK ($2.89)\n3. Uji Matcha Latte (Oat +15,000 LAK)\n4. Butter Croissant: 55,000 LAK (Baked 08:00)\nTranslated & synced to web + AI.',
      lo: '1. ເດີຕີ້ ລາເຕ້: 60,000 ກີບ ($2.67)\n2. ຢູຊຸ ອາເມຣິກາໂນ້: 65,000 ກີບ ($2.89)\n3. ມັດຊະ ລາເຕ້ (ນົມໂອ໊ດ +15,000 ກີບ)\n4. ຄຣົວຊອງເນີຍສົດ: 55,000 ກີບ (ອົບ 08:00)\nແປຄົບ 4 ພາສາ ແລະ ຊິ້ງເຂົ້າເວັບ + AI.',
    },
  },
  {
    id: 'daily-brief',
    label: { en: 'Messy overnight chats to morning digest', lo: 'ແຊັດຄ້າງຄືນ ເປັນໃບສະຫຼຸບຕອນເຊົ້າ' },
    sub: { en: 'Ready for owner at 08:00', lo: 'ພ້ອມອ່ານສຳລັບເຈົ້າຂອງ 08:00' },
    raw: {
      en: '23:14: "Any suite Friday?"\n23:42: "高铁站接送多少钱?"\n00:18: "Check in time?"\n01:05: "Whitening price tomorrow?"',
      lo: '23:14: "ຫ້ອງ Suite ວັນສຸກວ່າງບໍ?"\n23:42: "高铁站接送多少钱?"\n00:18: "ເຊັກອິນຈັກໂມງ?"\n01:05: "ຟອກສີແຂ້ວມື້ອື່ນເທົ່າໃດ?"',
    },
    clean: {
      en: '08:00 Morning Summary:\n• 1 Suite booking request (Friday, 2 nights, 4,612,500 LAK)\n• 1 Clinic slot request (Tomorrow 14:00, 1,800,000 LAK)\n• 2 FAQ questions resolved automatically\nPending staff action: confirm 2 bookings.',
      lo: 'ສະຫຼຸບຕອນເຊົ້າ 08:00:\n• ຄຳຂໍຈອງ Suite 1 ລາຍການ (ວັນສຸກ 2 ຄືນ, 4,612,500 ກີບ)\n• ຄຳຂໍນັດຄລີນິກ 1 ຄິວ (ມື້ອື່ນ 14:00, 1,800,000 ກີບ)\n• ຄຳຖາມທົ່ວໄປ 2 ຂໍ້ຕອບອັດຕະໂນມັດແລ້ວ\nລໍຖ້າພະນັກງານຢືນຢັນ: 2 ລາຍການ.',
    },
  },
];

const SEC_SCENARIOS = [
  {
    id: 'valid',
    label: { en: 'Normal verified customer inquiry', lo: 'ຄຳຖາມປົກກະຕິຈາກລູກຄ້າແທ້' },
    sub: { en: 'Passes edge checks in milliseconds', lo: 'ຜ່ານການກວດສອບຄວາມປອດໄພຄົບທຸກຂັ້ນ' },
    nodes: {
      en: [
        ['1. HTTPS & Strict CSP Frontend', 'Static site with zero database or PHP plugins', 'Passed', 'passed'],
        ['2. Cloudflare Worker Origin Lock', 'Confirms request originates from your domain only', 'Verified', 'passed'],
        ['3. Rate Limit & Monthly Spend Cap', '1 of 15 allowed requests per IP window', 'Within cap', 'passed'],
        ['4. Grounded AI & WhatsApp Handoff', 'Uses approved rate file with zero exposed keys', 'Delivered', 'passed'],
      ],
      lo: [
        ['1. ໜ້າເວັບ HTTPS & Strict CSP', 'ໂຄງສ້າງ Static ບໍ່ມີຊ່ອງໂຫວ່ປລັກອິນ ຫຼື ຖານຂໍ້ມູນ', 'ຜ່ານ', 'passed'],
        ['2. Cloudflare Worker Origin Lock', 'ກວດສອບວ່າຄຳຂໍມາຈາກໂດເມນຂອງຮ້ານເທົ່ານັ້ນ', 'ຢືນຢັນແລ້ວ', 'passed'],
        ['3. ຈຳກັດອັດຕາ & ວົງເງິນ API', '1 ໃນ 15 ຄຳຂໍທີ່ອະນຸຍາດຕໍ່ IP', 'ຢູ່ໃນງົບ', 'passed'],
        ['4. Grounded AI & ສົ່ງເຂົ້າ WhatsApp', 'ອີງຕາມລາຄາແທ້ ບໍ່ເຜີຍແຜ່ API Key', 'ສົ່ງສຳເລັດ', 'passed'],
      ],
    },
  },
  {
    id: 'attack',
    label: { en: 'Simulated spam burst or prompt attack', lo: 'ຈຳລອງບັອດ Spam ຫຼື ພະຍາຍາມແຮັກ AI' },
    sub: { en: 'Stopped before touching paid AI quota', lo: 'ບລັອກກ່ອນເຖິງ AI ບໍ່ເສຍຄ່າ API' },
    nodes: {
      en: [
        ['1. HTTPS & Strict CSP Frontend', 'Inbound burst of 180 rapid requests detected', 'Flagged', 'warn'],
        ['2. Cloudflare Worker Edge Shield', 'Unrecognized origin + rate threshold exceeded', 'Blocked (429)', 'blocked'],
        ['3. Encrypted AI Credentials', 'Never reached model endpoint; $0 API spend', 'Protected', 'passed'],
        ['4. Owner WhatsApp Number', 'Zero spam noise forwarded to staff phones', 'Clean', 'passed'],
      ],
      lo: [
        ['1. ໜ້າເວັບ HTTPS & Strict CSP', 'ກວດພົບການຍິງຄຳຂໍລົວ 180 ຄັ້ງຜິດປົກກະຕິ', 'ແຈ້ງເຕືອນ', 'warn'],
        ['2. Cloudflare Worker Edge Shield', 'ໂດເມນບໍ່ຖືກຕ້ອງ + ເກີນອັດຕາທີ່ກຳນົດ', 'ບລັອກ (429)', 'blocked'],
        ['3. ລະຫັດ API ທີ່ເຂົ້າລະຫັດໄວ້', 'ບໍ່ຖືກສົ່ງໄປຫາ AI; ຄ່າ API ເສຍ 0 ກີບ', 'ປອດໄພ', 'passed'],
        ['4. ເບີ WhatsApp ຂອງຮ້ານ', 'ບໍ່ມີຂໍ້ຄວາມ Spam ລົບກວນພະນັກງານ', 'ສະອາດ', 'passed'],
      ],
    },
  },
];

const COPY = {
  en: {
    navSol: 'Solutions', navManaged: 'Managed backend', navOwn: 'Ownership', navPricing: 'Pricing',
    heroTitle: 'AI built for real daily operations.',
    heroSub: 'Choose a solution below to inspect how automated messaging, live menu sync, document intake, and managed security work for your business.',
    tabs: {
      messaging: 'Messaging agent',
      operations: 'Live operations',
      documents: 'Documents & menus',
      security: 'Security & backend',
      custom: 'Discuss your solution',
    },
    mTitle: 'Answer guests in Lao, English, and Chinese around the clock.',
    mBody: 'Embedded directly on your website so visitors get verified rates and visual room or treatment cards immediately, while your team receives a clean summary on WhatsApp.',
    mNote: 'Interactive preview grounded on sample Vientiane rates. Production connects to your real catalog and WhatsApp Business number.',
    msgPh: 'Try typing a question in Lao, English, or Chinese...',
    msgSend: 'Ask',
    waBannerTitle: 'WhatsApp Business summary for your desk',
    waBannerTime: 'Delivered now',
    oTitle: 'Update one line, keep every customer screen accurate.',
    oBody: 'When an item sells out or holiday hours change, send one plain message. Your live website, customer AI replies, and daily announcement update together.',
    oNote: 'Interactive preview. Eliminates outdated paper menus and repeated counter cancellations.',
    opsVenue: 'Live storefront menu', opsSync: 'Synchronized',
    opsPh: 'Type a quick update, e.g. Croissants sold out until 14:00',
    opsApply: 'Update',
    dTitle: 'Turn messy chats, paper menus, and notes into clean records.',
    dBody: 'Staff waste hours retyping WhatsApp group orders, translating paper price sheets, or summarizing daily bookings. AI extracts exact structured data in seconds.',
    dNote: 'Interactive preview showing structured extraction with zero manual copy-pasting.',
    docRawHead: 'Unstructured input', docCleanHead: 'Structured business output',
    sTitle: 'Enterprise security boundaries without enterprise complexity.',
    sBody: 'We take full responsibility for your domain, SSL, static frontend, and isolated Cloudflare Worker proxy so credentials never leak and automated bots cannot drain API spend.',
    sNote: 'Simulated request trace reflecting our production Cloudflare Worker deployment standard.',
    cTitle: 'Scope the exact system your business needs.',
    cBody: 'Not every shop needs the same stack. Select your business type and primary goal to generate a clear brief and send it directly to Laven Studio on WhatsApp.',
    cNote: 'We review your real workflow first and confirm exact build cost, timeline, and any optional cloud usage caps before you pay a single kip.',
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
    heroSub: 'ເລືອກໂຊລູຊັນດ້ານລຸ່ມເພື່ອທົດລອງເບິ່ງວິທີທີ່ AI ຊ່ວຍຕອບແຊັດ, ອັບເດດໜ້າເວັບ, ສະຫຼຸບຂໍ້ມູນ ແລະ ປ້ອງກັນລະບົບຫຼັງບ້ານ.',
    tabs: {
      messaging: 'AI ຕອບແຊັດ',
      operations: 'ອັບເດດຮ້ານສົດ',
      documents: 'ແປງເມນູ & ຂໍ້ມູນ',
      security: 'ຄວາມປອດໄພ & ຫຼັງບ້ານ',
      custom: 'ປຶກສາໂຊລູຊັນສະເພາະ',
    },
    mTitle: 'ຕອບລູກຄ້າທັງພາສາລາວ, ອັງກິດ ແລະ ຈີນ ຕະຫຼອດ 24 ຊົ່ວໂມງ.',
    mBody: 'ຕິດຕັ້ງເທິງເວັບໄຊຂອງທ່ານໂດຍຕົງ ເພື່ອໃຫ້ລູກຄ້າເຫັນຮູບ ແລະ ລາຄາແທ້ທັນທີ ພ້ອມສົ່ງໃບສະຫຼຸບທີ່ຊັດເຈນເຂົ້າ WhatsApp ໃຫ້ທີມງານ.',
    mNote: 'ຕົວຢ່າງໂຕ້ຕອບຈິງອີງຕາມລາຄາມາດຕະຖານໃນວຽງຈັນ. ເວີຊັນໃຊ້ງານແທ້ເຊື່ອມຕໍ່ກັບລາຍການ ແລະ ເບີ WhatsApp ຂອງຮ້ານທ່ານ.',
    msgPh: 'ລອງພິມຖາມເປັນພາສາລາວ, ອັງກິດ ຫຼື ຈີນ...',
    msgSend: 'ສົ່ງ',
    waBannerTitle: 'ໃບສະຫຼຸບທີ່ສົ່ງເຂົ້າ WhatsApp Business ຂອງຮ້ານ',
    waBannerTime: 'ສົ່ງແລ້ວຕອນນີ້',
    oTitle: 'ອັບເດດແຄ່ 1 ປະໂຫຍກ, ຂໍ້ມູນໜ້າເວັບ ແລະ AI ຕົງກັນທັນທີ.',
    oBody: 'ເມື່ອເມນູໝົດ ຫຼື ໂມງປິດວັນພັກປ່ຽນ ພຽງສົ່ງຂໍ້ຄວາມສັ້ນໆ ໜ້າເວັບໄຊ, ຄຳຕອບ AI ແລະ ຂໍ້ຄວາມປະກາດຈະປັບປຸງພ້ອມກັນ.',
    oNote: 'ຕົວຢ່າງການເຮັດວຽກ ຊ່ວຍຫຼຸດບັນຫາເມນູເກົ່າ ແລະ ການຍົກເລີກອໍເດີ້ໜ້າເຄົາເຕີ້.',
    opsVenue: 'ສະຖານະເມນູເທິງໜ້າເວັບ', opsSync: 'ຊິ້ງຂໍ້ມູນແລ້ວ',
    opsPh: 'ລອງພິມອັບເດດເອງ ເຊັ່ນ: ຄຣົວຊອງໝົດແລ້ວ ຈະອົບໃໝ່ 14:00',
    opsApply: 'ອັບເດດ',
    dTitle: 'ປ່ຽນແຊັດຍາວໆ, ເມນູເຈ້ຍ ແລະ ບັນທຶກໃຫ້ເປັນຂໍ້ມູນທີ່ເປັນລະບຽບ.',
    dBody: 'ຫຼຸດເວລາທີ່ພະນັກງານຕ້ອງພິມອໍເດີ້ກຸ່ມຊ້ຳ, ແປລາຄາເມນູເຈ້ຍ ຫຼື ໄລ່ສະຫຼຸບແຊັດຄ້າງຄືນ AI ຈັດລະບຽບໃຫ້ພາຍໃນບໍ່ເທົ່າໃດວິນາທີ.',
    dNote: 'ຕົວຢ່າງການສະກັດຂໍ້ມູນອັດຕະໂນມັດ ບໍ່ຕ້ອງກັອບວາງເອງ.',
    docRawHead: 'ຂໍ້ມູນດິບທີ່ຍັງບໍ່ເປັນລະບຽບ', docCleanHead: 'ຜົນລັບທີ່ຈັດລະບຽບພ້ອມໃຊ້',
    sTitle: 'ມາດຕະຖານຄວາມປອດໄພລະດັບອົງກອນ ແບບທີ່ທ່ານບໍ່ຕ້ອງເຈັບຫົວ.',
    sBody: 'ເຮົາຮັບຜິດຊອບໂດເມນ, SSL, ໜ້າເວັບ Static ແລະ Cloudflare Worker ສ່ວນຕົວ ເພື່ອບໍ່ໃຫ້ API Key ຮົ່ວໄຫຼ ແລະ ກັນບັອດຍິງ Spam ຈົນເສຍຄ່າ API.',
    sNote: 'ຈຳລອງການກວດສອບຄຳຂໍຕາມມາດຕະຖານ Cloudflare Worker ທີ່ເຮົາຕິດຕັ້ງແທ້.',
    cTitle: 'ວາງແຜນລະບົບທີ່ຕົງກັບທຸລະກິດຂອງທ່ານ.',
    cBody: 'ແຕ່ລະທຸລະກິດມີໂຈດບໍ່ຄືກັນ ເລືອກປະເພດທຸລະກິດ ແລະ ເປົ້າໝາຍຫຼັກ ເພື່ອສ້າງໃບສະຫຼຸບຄວາມຕ້ອງການສົ່ງໃຫ້ Laven Studio ທາງ WhatsApp.',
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
  setText('phoneVenue', sc.venue[lang]);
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
      venue: { en: 'Aura Dental & Aesthetic', lo: 'Aura Dental & Aesthetic · ວຽງຈັນ' },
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
      venue: { en: 'KHOON Coffee · Flower · Plant', lo: 'KHOON ຄູນ · ວຽງຈັນ' },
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
    venue: { en: 'Mekong Courtyard Hotel', lo: 'Mekong Courtyard Hotel · ວຽງຈັນ' },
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
  const rowsHost = $('opsMenuRows');
  if (rowsHost) {
    rowsHost.replaceChildren();
    const list = customOpsNote
      ? [[lang === 'en' ? 'Active shop notice' : 'ແຈ້ງການລ່າສຸດ', customOpsNote, 'state-alert'], ...preset.rows[lang].slice(0, 2)]
      : preset.rows[lang];
    list.forEach(([k, v, cls]) => {
      const r = document.createElement('div');
      r.className = 'tablet-row';
      const s1 = document.createElement('span'); s1.textContent = k;
      const s2 = document.createElement('span'); s2.className = cls; s2.textContent = v;
      r.append(s1, s2);
      rowsHost.appendChild(r);
    });
  }
  setText('opsDraft', customOpsNote
    ? (lang === 'en'
        ? `Auto-drafted announcement:\nLive shop update: ${customOpsNote}. Check our website for current availability or message us on WhatsApp.`
        : `ຂໍ້ຄວາມປະກາດທີ່ AI ຮ່າງໃຫ້:\nອັບເດດຈາກຮ້ານ: ${customOpsNote}. ກົດເບິ່ງສະຖານະລ່າສຸດເທິງເວັບ ຫຼື ທັກ WhatsApp ໄດ້ເລີຍ.`)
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
  const cur = DOC_FLOWS[docIdx];
  setText('docRawText', cur.raw[lang]);
  setText('docCleanText', cur.clean[lang]);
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

  const pipe = $('secPipeline');
  if (pipe) {
    pipe.replaceChildren();
    SEC_SCENARIOS[secIdx].nodes[lang].forEach(([title, sub, status, cls]) => {
      const node = document.createElement('div');
      node.className = `sec-node ${cls}`;
      const left = document.createElement('div');
      const st = document.createElement('strong'); st.textContent = title;
      const sp = document.createElement('span'); sp.textContent = sub;
      left.append(st, sp);
      const res = document.createElement('span');
      res.className = 'sec-result';
      res.textContent = status;
      node.append(left, res);
      pipe.appendChild(node);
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
  setText('opsVenue', c.opsVenue);
  setText('opsSyncState', c.opsSync);
  if ($('opsInput')) $('opsInput').placeholder = c.opsPh;
  setText('opsApplyBtn', c.opsApply);

  setText('dTitle', c.dTitle);
  setText('dBody', c.dBody);
  setText('dNote', c.dNote);
  setText('docRawHead', c.docRawHead);
  setText('docCleanHead', c.docCleanHead);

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

// Navigation & Variant Interactions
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
