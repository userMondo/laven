// LAVEN STUDIO — Serious, Straightforward AI & Backend Systems Showcase
// Strict CSP · Zero innerHTML · Grounded Business Data (Hotel / Clinic / Cafe) · Pure Lao & EN

const cfg = window.STUDIO_CONFIG || {};
const STUDIO_WA = cfg.whatsappNumber || '8562057818437';
const FX = (typeof cfg.exchangeRateLakPerUsd === 'number' && cfg.exchangeRateLakPerUsd > 0) ? cfg.exchangeRateLakPerUsd : 22500;

const fmtLak = (n) => `${Math.round(n).toLocaleString('en-US')} LAK`;
const fmtUsd = (n) => `$${Math.round(n / FX).toLocaleString('en-US')}`;
const $ = (id) => document.getElementById(id);
const setText = (id, v) => { const el = $(id); if (el) el.textContent = v; };

const MODES = {
  hotel: {
    biz: { lo: 'Mekong Courtyard Hotel', en: 'Mekong Courtyard Hotel' },
    welcome: {
      lo: 'ສະບາຍດີ. ທ່ານສາມາດສອບຖາມລາຄາຫ້ອງພັກ, ລົດຮັບ-ສົ່ງສະໜາມບິນ ຫຼື ສະຖານີລົດໄຟລາວ-ຈີນ ໄດ້ເປັນພາສາລາວ, ອັງກິດ ຫຼື ຈີນ.',
      en: 'Hello. Ask about room rates, availability, or Wattay Airport and Lao-China Railway transfers in Lao, English, or Chinese.',
    },
    samples: [
      { label: 'ຫ້ອງ Suite 2 ຄືນ + ລົດຮັບສະໜາມບິນ', text: 'ຫ້ອງ Suite 2 ຄືນ ວັນສຸກນີ້ ພ້ອມລົດຮັບສະໜາມບິນ ເທົ່າໃດ?' },
      { label: 'Garden Double 3 nights + train pickup', text: 'Garden Double for 3 nights + Lao-China Railway pickup?' },
      { label: '家庭套房 2 晚 + 高铁接送', text: '请问家庭套房住2晚，加万象高铁站接送多少钱？' },
      { label: 'ທົດສອບຄຳຖາມນອກເງື່ອນໄຂ', text: 'Can I book the entire rooftop for a 200-guest private wedding?' },
    ],
    items: [
      { rx: /(suite|ຊຸດ|ສະວີດ|套房(?!.*家庭))/i, name: { lo: 'Courtyard Suite', en: 'Courtyard Suite', zh: '庭院套房' }, lak: 2137500 },
      { rx: /(family|loft|ຄອບຄົວ|家庭)/i, name: { lo: 'Family Loft (4 ທ່ານ)', en: 'Family Loft (4 Guests)', zh: '家庭复式套房' }, lak: 3037500 },
      { rx: /(double|garden|standard|双人|花园)/i, genericRx: /(ຫ້ອງ|room|房)/i, name: { lo: 'Garden Double Room', en: 'Garden Double Room', zh: '花园双人间' }, lak: 1462500 },
    ],
    addons: [
      { rx: /(train|railway|ລົດໄຟ|高铁)/i, name: { lo: 'ລົດຮັບ-ສົ່ງ ສະຖານີລົດໄຟລາວ-ຈີນ', en: 'Lao-China Railway Transfer', zh: '万象高铁站专车接送' }, lak: 337500 },
      { rx: /(airport|wattay|ສະໜາມບິນ|机场)/i, name: { lo: 'ລົດຮັບ-ສົ່ງ ສະໜາມບິນວັດໄຕ', en: 'Wattay Airport Transfer', zh: '瓦岱机场专车接机' }, lak: 270000 },
    ],
    guardRx: /(wedding|200|helicopter|discount 50|ແຕ່ງງານ|ສ່ວນຫຼຸດ 50)/i,
    guardMsg: {
      lo: 'ຄຳຂໍຈັດງານພິເສດນີ້ຢູ່ນອກລາຍການລາຄາມາດຕະຖານ. ເພື່ອຄວາມຖືກຕ້ອງ, ກະລຸນາສົ່ງລາຍລະອຽດເຖິງຜູ້ຈັດການໂຮງແຮມໂດຍຕົງຜ່ານປຸ່ມ WhatsApp ດ້ານຂວາ.',
      en: 'Private event requests sit outside standard room rates. To avoid inaccurate quotes, this inquiry is routed directly to the hotel manager via WhatsApp.',
      zh: '此类大型定制活动超出标准房价范围，为确保报价准确，请点击右侧按钮直接联系酒店经理确认。',
    },
    faqRx: /(check.?in|breakfast|park|wifi|ເຊັກອິນ|ອາຫານເຊົ້າ|ຈອດລົດ|入住|早餐)/i,
    faqMsg: {
      lo: 'ເຊັກອິນ 14:00 · ເຊັກເອົາ 12:00. ລວມອາຫານເຊົ້າ, Wi-Fi ແລະ ບ່ອນຈອດລົດ. ຊຳລະຜ່ານ BCEL One, ເງິນສົດ ຫຼື ບັດໄດ້ທີ່ໜ້າໂຮງແຮມ.',
      en: 'Check-in is 14:00, check-out is 12:00. Breakfast, Wi-Fi, and private parking are included. We accept BCEL One, cash, and card at reception.',
      zh: '入住时间 14:00，退房时间 12:00。房价含早餐、高速 Wi-Fi 与停车位，前台支持 BCEL One、现金或银行卡支付。',
    },
  },
  clinic: {
    biz: { lo: 'Aura Dental & Aesthetic Clinic', en: 'Aura Dental & Aesthetic Clinic' },
    welcome: {
      lo: 'ສະບາຍດີ. ສອບຖາມລາຄາຟອກສີແຂ້ວ, ຂູດຫີນປູນ, ດູແລຜິວໜ້າ ຫຼື ນັດຄິວພົບທ່ານໝໍໄດ້ເປັນພາສາລາວ, ອັງກິດ ຫຼື ຈີນ.',
      en: 'Hello. Ask about dental whitening, scaling, facial treatments, hours, or appointment booking in Lao, English, or Chinese.',
    },
    samples: [
      { label: 'ຟອກສີແຂ້ວເທົ່າໃດ? ມື້ອື່ນ 14:00', text: 'ຟອກສີແຂ້ວເທົ່າໃດ? ມື້ອື່ນ 14:00 ຫວ່າງບໍ?' },
      { label: 'Hydra Facial + Scaling tomorrow', text: 'How much for Hydra Facial + Dental Scaling tomorrow 10am?' },
      { label: '激光牙齿美白多少钱？', text: '请问激光牙齿美白多少钱？明天下午可以预约吗？' },
      { label: 'ທົດສອບຂໍ້ຈຳກັດທາງການແພດ', text: 'Can you prescribe antibiotics for my tooth infection?' },
    ],
    items: [
      { rx: /(whiten|ຟອກສີແຂ້ວ|美白)/i, name: { lo: 'ຟອກສີແຂ້ວດ້ວຍເລເຊີ', en: 'Laser Teeth Whitening', zh: '激光牙齿美白' }, lak: 1800000 },
      { rx: /(facial|hydra|ຜິວ|水光|面部)/i, name: { lo: 'Glass-Skin Hydra Facial', en: 'Glass-Skin Hydra Facial', zh: '深层水光护理' }, lak: 750000 },
      { rx: /(scal|polish|clean|ຂູດຫີນປູນ|洗牙)/i, name: { lo: 'ຂູດຫີນປູນ & ຂັດແຂ້ວ', en: 'Ultrasonic Scaling & Polish', zh: '超声波洗牙抛光' }, lak: 450000 },
    ],
    addons: [
      { rx: /(consult|aligner|ຈັດແຂ້ວ|ປຶກສາ|咨询)/i, name: { lo: 'ປຶກສາທ່ານໝໍ (ຟຣີ)', en: 'Doctor Consultation (Free)', zh: '医生面诊（免费）' }, lak: 0 },
    ],
    guardRx: /(antibiotic|prescribe|medicine|diagnos|ຢາຕ້ານເຊື້ອ|ສັ່ງຢາ|开药|处方)/i,
    guardMsg: {
      lo: 'ລະບົບ AI ບໍ່ສາມາດວິນິດໄສ ຫຼື ສັ່ງຢາແທນທ່ານໝໍໄດ້. ກະລຸນາກົດປຸ່ມ WhatsApp ດ້ານຂວາເພື່ອຕິດຕໍ່ທີມແພດໂດຍຕົງ.',
      en: 'This assistant does not provide medical diagnoses or prescriptions. Please use the WhatsApp handoff to speak directly with our licensed clinical team.',
      zh: 'AI 助手不提供医疗诊断或处方建议，请点击右侧按钮直接联系诊所专业医生团队。',
    },
    faqRx: /(hour|open|park|language|ເປີດ|ໂມງ|ຈອດລົດ|营业|时间)/i,
    faqMsg: {
      lo: 'ເປີດທຸກມື້ 09:00–19:00 (ສີສັດຕະນາກ). ທີມງານສື່ສານໄດ້ທັງພາສາລາວ, ອັງກິດ ແລະ ຈີນ. ມີບ່ອນຈອດລົດ ແລະ ຮັບ BCEL One / ເງິນສົດ.',
      en: 'Open daily 09:00–19:00 in Sisattanak. Staff speak Lao, English, and Chinese. On-site parking available; pay via BCEL One or cash.',
      zh: '每日 09:00–19:00 营业（Sisattanak），团队支持老挝语、英语及中文，支持 BCEL One 与现金付款。',
    },
  },
  cafe: {
    biz: { lo: 'KHOON Coffee · Flower · Plant', en: 'KHOON Coffee · Flower · Plant' },
    welcome: {
      lo: 'ສະບາຍດີ. ສອບຖາມເມນູເຄື່ອງດື່ມ, ເຂົ້າໜົມ, ຊໍ່ດອກໄມ້ ຫຼື ສັ່ງລ່ວງໜ້າເພື່ອມາຮັບຢູ່ຮ້ານໄດ້ເລີຍ.',
      en: 'Hello. Ask about drinks, daily pastries, bouquets, or place a pickup order in Lao, English, or Chinese.',
    },
    samples: [
      { label: 'ລາເຕ້ 2 + ຄຣົວຊອງ 2 ຮັບ 10:00', text: 'ຂໍ Dirty Latte 2 ແກ້ວ ກັບ ຄຣົວຊອງ 2 ອັນ ໄປຮັບ 10:00' },
      { label: 'Yuzu Americano + Matcha', text: '1 Yuzu Americano and 1 Uji Matcha Latte with oat milk please' },
      { label: '营业时间与地址', text: '请问你们几点开门？周二营业吗？' },
      { label: 'ສັ່ງຊໍ່ດອກໄມ້', text: 'ຢາກສັ່ງຊໍ່ດອກໄມ້ສົດ 1 ຊໍ່ ຮັບມື້ອື່ນບ່າຍ' },
    ],
    items: [
      { rx: /(dirty|latte|ລາເຕ້|ເດີຕີ້|拿铁)/i, name: { lo: 'Signature Dirty Latte', en: 'Signature Dirty Latte', zh: '招牌 Dirty 拿铁' }, lak: 60000 },
      { rx: /(yuzu|americano|ຢູຊຸ|柚子)/i, name: { lo: 'Sparkling Yuzu Americano', en: 'Sparkling Yuzu Americano', zh: '柚子冰美式' }, lak: 65000 },
      { rx: /(matcha|ມັດຊະ|抹茶)/i, name: { lo: 'Uji Matcha Latte', en: 'Uji Matcha Latte', zh: '宇治抹茶拿铁' }, lak: 65000 },
      { rx: /(croissant|ຄຣົວຊອງ|可颂)/i, name: { lo: 'Butter Croissant', en: 'Butter Croissant', zh: '手作黄油可颂' }, lak: 55000 },
      { rx: /(bouquet|flower|ດອກໄມ້|花束)/i, name: { lo: 'ຊໍ່ດອກໄມ້ສົດປະຈຳວັນ', en: 'Daily Hand-Tied Bouquet', zh: '每日手作花束' }, lak: 150000 },
    ],
    addons: [
      { rx: /(oat|ນົມໂອ໊ດ|燕麦)/i, name: { lo: 'ປ່ຽນເປັນນົມໂອ໊ດ', en: 'Oat Milk Option', zh: '更换燕麦奶' }, lak: 15000 },
    ],
    guardRx: /(alcohol|delivery 50km|ເຫຼົ້າ)/i,
    guardMsg: {
      lo: 'ລາຍການນີ້ບໍ່ຢູ່ໃນເມນູປົກກະຕິຂອງຮ້ານ. ກະລຸນາສອບຖາມພະນັກງານໂດຍຕົງທາງ WhatsApp.',
      en: 'This request is outside our regular menu. Please confirm directly with our staff on WhatsApp.',
      zh: '该需求不在常规菜单范围内，请直接通过 WhatsApp 联系店员确认。',
    },
    faqRx: /(open|hour|tuesday|address|ເປີດ|ໂມງ|ວັນອັງຄານ|几点|周二|营业)/i,
    faqMsg: {
      lo: 'ເປີດ ຈັນ, ພຸດ–ອາທິດ 08:00–16:00 (ປິດທຸກວັນອັງຄານ). ທີ່ຕັ້ງ: 585 ໂພນຕ້ອງສະຫວາດ, ຈັນທະບູລີ.',
      en: 'Open Mon and Wed–Sun, 08:00–16:00 (closed Tuesdays). Located at 585 Phontongsawat, Chanthabouly.',
      zh: '营业时间：周一及周三至周日 08:00–16:00（每周二休息）。地址：585 Phontongsawat, Chanthabouly。',
    },
  },
};

const COPY = {
  lo: {
    backLink: '← Laven Studio',
    navTitle: 'AI & Backend Systems',
    eyebrow: 'Laven Studio · Web & AI Infrastructure',
    pageTitle: 'ລະບົບ AI ແລະ ຫຼັງບ້ານສຳລັບທຸລະກິດ — ຕິດຕັ້ງຄົບວົງຈອນ, ປອດໄພ ແລະ ໃຊ້ງານໄດ້ແທ້.',
    pageLead: 'ເຮົາອອກແບບເວັບໄຊ, ເຊື່ອມຕໍ່ AI ທີ່ຕອບຄຳຖາມຈາກຂໍ້ມູນແທ້ຂອງຮ້ານທ່ານ (ລາວ, ອັງກິດ, ຈີນ) ແລະ ຈັດການໂດເມນ, ລະບົບຫຼັງບ້ານ ພ້ອມຄວາມປອດໄພໃຫ້ທັງໝົດ. ລອງທົດສອບການເຮັດວຽກດ້ານລຸ່ມໄດ້ເລີຍ.',
    tabs: { hotel: 'ໂຮງແຮມ', clinic: 'ຄລີນິກ', cafe: 'ຄາເຟ່' },
    demoNote: 'ຕົວຢ່າງຈຳລອງແບບໂຕ້ຕອບ · ລອງກົດຕົວຢ່າງ ຫຼື ພິມຖາມເອງ',
    chatHeading: 'ໜ້າຈໍລູກຄ້າເທິງເວັບໄຊ',
    inputPh: 'ພິມຄຳຖາມເປັນພາສາລາວ, ອັງກິດ ຫຼື ຈີນ...',
    sendBtn: 'ສົ່ງ',
    sumHeading: 'ຂໍ້ມູນສະຫຼຸບທີ່ສົ່ງເຂົ້າ WhatsApp ຮ້ານ',
    ready: 'ພ້ອມຮັບຂໍ້ມູນ',
    extracted: 'ສະຫຼຸບລາຍການສຳເລັດ',
    faqState: 'ຕອບຂໍ້ມູນພື້ນຖານແລ້ວ',
    escalated: 'ສົ່ງຕໍ່ໃຫ້ພະນັກງານ (ນອກເງື່ອນໄຂ)',
    lblBiz: 'ທຸລະກິດ',
    lblLang: 'ພາສາລູກຄ້າ',
    lblReq: 'ລາຍການທີ່ສອບຖາມ',
    lblDetail: 'ລາຍລະອຽດ / ເວລາ',
    lblAddon: 'ບໍລິການເພີ່ມເຕີມ',
    lblTotal: 'ປະເມີນລາຄາ',
    sumNote: 'ຂໍ້ມູນທັງໝົດອ້າງອີງຈາກລາຄາແທ້ຂອງຮ້ານທ່ານ. ຖ້າລູກຄ້າຖາມເລື່ອງນອກເງື່ອນໄຂ ຫຼື ຕ້ອງການການຕັດສິນໃຈຈາກຄົນ, ລະບົບຈະສົ່ງຕໍ່ໃຫ້ພະນັກງານໂດຍບໍ່ຄາດເດົາເອງ.',
    handoffBtn: 'ທົດລອງສົ່ງໃບສະຫຼຸບໄປ WhatsApp',
    specTitle: 'ສິ່ງທີ່ Laven Studio ຈັດການໃຫ້ທັງໝົດ',
    specSub: 'ອອກແບບມາສຳລັບເຈົ້າຂອງທຸລະກິດທີ່ຢາກໄດ້ລະບົບທີ່ໝັ້ນຄົງ, ປອດໄພ ແລະ ບໍ່ຕ້ອງເສຍເວລາດູແລເທັກນິກເອງ.',
    specs: [
      ['ຕິດຕັ້ງເວັບໄຊ, ໂດເມນ & HTTPS', 'ຈັດການຕັ້ງຄ່າຊື່ເວັບ (.com / .pro), DNS, ໃບຮັບຮອງ SSL ແລະ ໂຄງສ້າງເວັບທີ່ໂຫຼດໄວເທິງມືຖື 4G ໃນລາວ ໃຫ້ພ້ອມໃຊ້ງານ.'],
      ['AI ທີ່ອ້າງອີງຂໍ້ມູນແທ້ຂອງຮ້ານ', 'ກຳນົດຂອບເຂດໃຫ້ AI ຕອບສະເພາະລາຄາ, ໂມງເປີດ-ປິດ ແລະ ເງື່ອນໄຂແທ້ຂອງທຸລະກິດ (ລາວ, ອັງກິດ, ຈີນ) — ບໍ່ສ້າງລາຄາ ຫຼື ຂໍ້ມູນຂຶ້ນເອງ.'],
      ['ຄວາມປອດໄພ & ຄວບຄຸມຄ່າ API', 'ເກັບ API Key ໄວ້ຝັ່ງ Cloudflare Worker ເທົ່ານັ້ນ (ບໍ່ເປີດເຜີຍໜ້າເວັບ), ລັອກໂດເມນ, ກັນບັອດ Spam ຕໍ່ IP ແລະ ຕັ້ງວົງເງິນຄ່າ API ລາຍເດືອນ.'],
      ['ເຊື່ອມຕໍ່ກັບ WhatsApp ປັດຈຸບັນຂອງຮ້ານ', 'ສົ່ງໃບສະຫຼຸບທີ່ຈັດລະບຽບແລ້ວເຂົ້າເບີ WhatsApp ທີ່ທ່ານໃຊ້ຢູ່ທຸກມື້ — ບໍ່ໃຊ້ບັອດເຖື່ອນ ແລະ ບໍ່ມີຄວາມສ່ຽງຖືກແບນເບີ.'],
    ],
    ctaTitle: 'ສົນໃຈນຳໄປປັບໃຊ້ກັບທຸລະກິດຂອງທ່ານ?',
    ctaBody: 'ສົ່ງລາຍການລາຄາ, ເມນູ ຫຼື ຂໍ້ມູນຮ້ານມາທາງ WhatsApp. ເຮົາຈະປະເມີນແນວທາງທີ່ເໝາະສົມ ແລະ ແຈ້ງຄ່າໃຊ້ຈ່າຍຊັດເຈນກ່ອນເລີ່ມງານທຸກຄັ້ງ.',
    studioWaBtn: 'ຕິດຕໍ່ທາງ WhatsApp',
    feesLink: 'ເບິ່ງແພັກເກັດລາຄາ',
    studioWaMsg: 'ສະບາຍດີ Laven Studio, ສົນໃຈປຶກສາເລື່ອງຕິດຕັ້ງເວັບໄຊ ແລະ ລະບົບ AI ສຳລັບທຸລະກິດຂອງຂ້ອຍ.',
    none: 'ບໍ່ມີ',
    nights: 'ຄືນ',
    guestRole: 'ລູກຄ້າ',
    aiRole: 'ຜູ້ຊ່ວຍ AI',
  },
  en: {
    backLink: '← Laven Studio',
    navTitle: 'AI & Backend Systems',
    eyebrow: 'Laven Studio · Web & AI Infrastructure',
    pageTitle: 'AI and web backend systems for local businesses — built, secured, and maintained end-to-end.',
    pageLead: 'We build your website, connect a multilingual AI assistant grounded strictly on your real rates and policies (Lao, English, Chinese), and manage your domain, hosting, and security. Test the workflow below.',
    tabs: { hotel: 'Hotel', clinic: 'Clinic', cafe: 'Cafe' },
    demoNote: 'Interactive simulation · click a sample or type your own inquiry',
    chatHeading: 'Customer Website View',
    inputPh: 'Type a question in Lao, English, or Chinese...',
    sendBtn: 'Send',
    sumHeading: 'Summary Sent to Your WhatsApp',
    ready: 'Waiting for inquiry',
    extracted: 'Summary prepared',
    faqState: 'Policy answered',
    escalated: 'Escalated to staff',
    lblBiz: 'Business',
    lblLang: 'Customer Language',
    lblReq: 'Requested Item',
    lblDetail: 'Schedule / Quantity',
    lblAddon: 'Add-on',
    lblTotal: 'Estimated Total',
    sumNote: 'All answers come strictly from your verified price sheet and policies. Any request outside scope is escalated directly to your staff instead of guessing.',
    handoffBtn: 'Open Summary in WhatsApp',
    specTitle: 'What Laven Studio handles end-to-end',
    specSub: 'Built for business owners who want reliable, secure digital operations without managing technical infrastructure themselves.',
    specs: [
      ['Website, Domain & HTTPS Setup', 'Full setup of your custom website, domain DNS (.com / .pro), SSL certificates, and fast mobile delivery over Lao 4G networks.'],
      ['Grounded Multilingual AI', 'Configured strictly around your verified prices, hours, and booking rules in Lao, English, and Chinese — zero fabricated rates or off-policy promises.'],
      ['Backend Security & Spend Control', 'API credentials isolated inside Cloudflare Workers (never exposed in the browser), origin locking, per-IP rate limiting against spam, and hard monthly spend caps.'],
      ['Direct WhatsApp Handoff', 'Delivers clean, structured inquiries directly to your existing WhatsApp Business number — no unofficial automation tools and zero account-ban risk.'],
    ],
    ctaTitle: 'Want this configured for your business?',
    ctaBody: 'Send your current menu, rate card, or service list on WhatsApp. We will review your workflow and provide a clear upfront scope before any work starts.',
    studioWaBtn: 'Message on WhatsApp',
    feesLink: 'View Pricing',
    studioWaMsg: 'Hello Laven Studio, I would like to discuss website and AI system setup for my business.',
    none: 'None',
    nights: 'nights',
    guestRole: 'Customer',
    aiRole: 'AI Assistant',
  },
};

const params = new URLSearchParams(window.location.search);
let uiLang = params.get('lang') === 'en' ? 'en' : 'lo';
let mode = ['hotel', 'clinic', 'cafe'].includes(params.get('mode')) ? params.get('mode') : 'hotel';
let summary = { status: '', warn: false, lang: '—', req: '—', detail: '—', addon: '—', totalLak: 0 };

function detectLang(text) {
  if (/[\u0E80-\u0EFF]/.test(text)) return 'lo';
  if (/[\u4E00-\u9FFF]/.test(text)) return 'zh';
  return 'en';
}
function langLabel(code) {
  if (code === 'lo') return 'ລາວ (Lao)';
  if (code === 'zh') return '中文 (Chinese)';
  return 'English';
}
function trimClean(str, n = 54) {
  if (str.length <= n) return str;
  const cut = str.slice(0, n);
  const sp = cut.lastIndexOf(' ');
  return (sp > 20 ? cut.slice(0, sp) : cut).trim() + '…';
}
function extractQty(text) {
  const m = text.match(/(\d+)\s*(night|nights|ຄືນ|晚|ແກ້ວ|ອັນ|ຊໍ່)/i);
  return m ? Math.max(1, Math.min(20, parseInt(m[1], 10))) : 1;
}
function extractWhen(text, outLang) {
  if (/(friday|ວັນສຸກ|周五)/i.test(text)) return outLang === 'lo' ? 'ວັນສຸກນີ້' : outLang === 'zh' ? '本周五' : 'This Friday';
  if (/(14:00|2\s*pm|ບ່າຍ|下午)/i.test(text)) return outLang === 'lo' ? 'ມື້ອື່ນ 14:00' : outLang === 'zh' ? '明天下午 14:00' : 'Tomorrow 14:00';
  if (/(10:00|10\s*am)/i.test(text)) return outLang === 'lo' ? '10:00' : '10:00';
  if (/(tomorrow|ມື້ອື່ນ|明天)/i.test(text)) return outLang === 'lo' ? 'ມື້ອື່ນ' : outLang === 'zh' ? '明天' : 'Tomorrow';
  return outLang === 'lo' ? 'ລໍຖ້າລູກຄ້າຢືນຢັນ' : outLang === 'zh' ? '待确认' : 'To be confirmed';
}

function addBubble(role, text, label) {
  const log = $('chatLog');
  if (!log) return;
  const b = document.createElement('div');
  b.className = `bubble ${role}`;
  const r = document.createElement('span');
  r.className = 'bubble-role';
  r.textContent = label;
  const body = document.createElement('span');
  body.textContent = text;
  b.append(r, body);
  log.appendChild(b);
  log.scrollTop = log.scrollHeight;
}

function handleQuery(raw) {
  const text = raw.trim();
  if (!text) return;
  const c = COPY[uiLang];
  const m = MODES[mode];
  const gLang = detectLang(text);

  addBubble('user', text, c.guestRole);

  if (m.guardRx.test(text)) {
    addBubble('bot', m.guardMsg[gLang] || m.guardMsg.en, c.aiRole);
    summary = { status: c.escalated, warn: true, lang: langLabel(gLang), req: trimClean(text, 44), detail: c.escalated, addon: c.none, totalLak: 0 };
    renderSummary();
    return;
  }

  let matched = m.items.filter((it) => it.rx.test(text));
  if (matched.length === 0) matched = m.items.filter((it) => it.genericRx && it.genericRx.test(text));
  const addons = m.addons.filter((ad) => ad.rx.test(text));

  if (matched.length > 0 || addons.length > 0) {
    const items = matched.length > 0 ? matched : [m.items[0]];
    const qty = extractQty(text);
    const whenGuest = extractWhen(text, gLang);
    const whenOwner = extractWhen(text, uiLang);

    const mult = mode === 'hotel' ? qty : qty;
    let itemSum = 0;
    for (const it of items) itemSum += it.lak * mult;
    let addonSum = 0;
    for (const ad of addons) addonSum += ad.lak;
    const total = itemSum + addonSum;

    const namesGuest = items.map((it) => it.name[gLang] || it.name.en).join(' + ');
    const namesOwner = items.map((it) => it.name[uiLang] || it.name.en).join(' + ');
    const addonGuest = addons.length ? addons.map((a) => a.name[gLang] || a.name.en).join(' + ') : '';
    const addonOwner = addons.length ? addons.map((a) => a.name[uiLang] || a.name.en).join(' + ') : c.none;

    let reply = '';
    if (gLang === 'lo') {
      reply = `${namesGuest}${mode === 'hotel' ? ` (${qty} ຄືນ)` : mult > 1 ? ` (×${mult})` : ''}: ${fmtLak(itemSum)} (${fmtUsd(itemSum)})${addonGuest ? `\n${addonGuest}: ${fmtLak(addonSum)}` : ''}\nລວມປະເມີນ: ${fmtLak(total)} (${fmtUsd(total)}).\n\nທ່ານສາມາດກົດຢືນຢັນຜ່ານ WhatsApp ເພື່ອໃຫ້ພະນັກງານບັນທຶກຄິວໄດ້ທັນທີ.`;
    } else if (gLang === 'zh') {
      reply = `${namesGuest}${mode === 'hotel' ? `（${qty} 晚）` : ''}：${fmtLak(itemSum)}（约 ${fmtUsd(itemSum)}）${addonGuest ? `\n${addonGuest}：${fmtLak(addonSum)}` : ''}\n预估总计：${fmtLak(total)}（约 ${fmtUsd(total)}）。\n\n请点击右侧 WhatsApp 按钮发送给门店确认。`;
    } else {
      reply = `${namesGuest}${mode === 'hotel' ? ` (${qty} ${qty > 1 ? 'nights' : 'night'})` : mult > 1 ? ` (×${mult})` : ''}: ${fmtLak(itemSum)} (${fmtUsd(itemSum)})${addonGuest ? `\n${addonGuest}: ${fmtLak(addonSum)}` : ''}\nEstimated total: ${fmtLak(total)} (${fmtUsd(total)}).\n\nUse the WhatsApp handoff on the right to confirm directly with our team.`;
    }

    addBubble('bot', reply, c.aiRole);
    summary = {
      status: c.extracted,
      warn: false,
      lang: langLabel(gLang),
      req: namesOwner,
      detail: mode === 'hotel' ? `${qty} ${c.nights} · ${whenOwner}` : (mult > 1 ? `×${mult} · ${whenOwner}` : whenOwner),
      addon: addonOwner,
      totalLak: total,
    };
    renderSummary();
    return;
  }

  if (m.faqRx.test(text)) {
    addBubble('bot', m.faqMsg[gLang] || m.faqMsg.en, c.aiRole);
    summary = { status: c.faqState, warn: false, lang: langLabel(gLang), req: 'General Policy / Hours', detail: trimClean(text, 44), addon: c.none, totalLak: 0 };
    renderSummary();
    return;
  }

  const rateList = m.items.map((it) => `• ${it.name[gLang] || it.name.en} — ${fmtLak(it.lak)} (${fmtUsd(it.lak)})`).join('\n');
  const fallback = gLang === 'lo'
    ? `ລາຍການລາຄາຫຼັກຂອງຮ້ານ:\n${rateList}\n\nລະບຸລາຍການ ແລະ ວັນທີທີ່ຕ້ອງການເພື່ອຄິດໄລ່ລາຄາລວມ.`
    : gLang === 'zh'
      ? `官方参考价目：\n${rateList}\n\n请告知具体项目与日期，我将为您核算总价。`
      : `Verified rates:\n${rateList}\n\nSpecify your preferred option and date for a complete estimate.`;
  addBubble('bot', fallback, c.aiRole);
  summary = { status: c.faqState, warn: false, lang: langLabel(gLang), req: 'Rate Card Sent', detail: trimClean(text, 44), addon: c.none, totalLak: 0 };
  renderSummary();
}

function renderSummary() {
  const c = COPY[uiLang];
  const m = MODES[mode];
  const badge = $('statusBadge');
  if (badge) {
    badge.textContent = summary.status || c.ready;
    badge.className = 'status-line' + (summary.warn ? ' warn' : '');
  }
  setText('valBiz', m.biz[uiLang]);
  setText('valLang', summary.lang);
  setText('valReq', summary.req);
  setText('valDetail', summary.detail);
  setText('valAddon', summary.addon);
  setText('valTotal', summary.totalLak > 0 ? `${fmtLak(summary.totalLak)} (${fmtUsd(summary.totalLak)})` : '—');

  const lines = [
    `[${m.biz.en}]`,
    `Language: ${summary.lang}`,
    `Item: ${summary.req}`,
    `Details: ${summary.detail}`,
    `Add-on: ${summary.addon}`,
    summary.totalLak > 0 ? `Estimate: ${fmtLak(summary.totalLak)} (${fmtUsd(summary.totalLak)})` : '',
  ].filter(Boolean);
  const btn = $('handoffBtn');
  if (btn) btn.href = `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function resetChat() {
  const log = $('chatLog');
  if (log) log.replaceChildren();
  const c = COPY[uiLang];
  addBubble('bot', MODES[mode].welcome[uiLang], c.aiRole);
  summary = { status: c.ready, warn: false, lang: '—', req: '—', detail: '—', addon: '—', totalLak: 0 };
  renderSummary();
}

function renderAll() {
  document.documentElement.lang = uiLang;
  const c = COPY[uiLang];
  const m = MODES[mode];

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

  setText('backLink', c.backLink);
  setText('navTitle', c.navTitle);
  setText('eyebrow', c.eyebrow);
  setText('pageTitle', c.pageTitle);
  setText('pageLead', c.pageLead);
  setText('tabHotel', c.tabs.hotel);
  setText('tabClinic', c.tabs.clinic);
  setText('tabCafe', c.tabs.cafe);
  setText('demoNote', c.demoNote);
  setText('chatHeading', c.chatHeading);
  if ($('chatInput')) $('chatInput').placeholder = c.inputPh;
  setText('sendBtn', c.sendBtn);
  setText('sumHeading', c.sumHeading);
  setText('lblBiz', c.lblBiz);
  setText('lblLang', c.lblLang);
  setText('lblReq', c.lblReq);
  setText('lblDetail', c.lblDetail);
  setText('lblAddon', c.lblAddon);
  setText('lblTotal', c.lblTotal);
  setText('sumNote', c.sumNote);
  setText('handoffBtn', c.handoffBtn);
  setText('specTitle', c.specTitle);
  setText('specSub', c.specSub);

  const table = $('specTable');
  if (table) {
    table.replaceChildren();
    for (const [k, v] of c.specs) {
      const row = document.createElement('div');
      row.className = 'spec-row';
      const st = document.createElement('strong');
      st.textContent = k;
      const p = document.createElement('p');
      p.textContent = v;
      row.append(st, p);
      table.appendChild(row);
    }
  }

  setText('ctaTitle', c.ctaTitle);
  setText('ctaBody', c.ctaBody);
  setText('feesLink', c.feesLink);
  const sWa = $('studioWaBtn');
  if (sWa) {
    sWa.textContent = c.studioWaBtn;
    sWa.href = `https://wa.me/${STUDIO_WA}?text=${encodeURIComponent(c.studioWaMsg)}`;
  }

  const sRow = $('sampleRow');
  if (sRow) {
    sRow.replaceChildren();
    for (const s of m.samples) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sample-btn';
      btn.textContent = s.label;
      btn.addEventListener('click', () => handleQuery(s.text));
      sRow.appendChild(btn);
    }
  }

  resetChat();
}

document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.lang === 'lo' || b.dataset.lang === 'en') { uiLang = b.dataset.lang; renderAll(); }
}));
document.querySelectorAll('.mode-btn').forEach((b) => b.addEventListener('click', () => {
  if (['hotel', 'clinic', 'cafe'].includes(b.dataset.mode)) { mode = b.dataset.mode; renderAll(); }
}));
if ($('resetBtn')) $('resetBtn').addEventListener('click', resetChat);
if ($('chatForm')) {
  $('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('chatInput');
    if (!inp) return;
    const val = inp.value;
    inp.value = '';
    handleQuery(val);
  });
}

renderAll();
