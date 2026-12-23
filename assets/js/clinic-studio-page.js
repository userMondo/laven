// LAVEN Studio — Business & Clinic Flagship Landing Study (strict CSP, zero innerHTML, WebView-safe WA links)

const CLINIC = {
  name: {
    en: 'Aura Clinic Vientiane',
    lo: 'Aura Clinic ວຽງຈັນ',
    zh: '万象 Aura 轻奢诊所',
  },
  whatsappNumber: '', // Put client's WhatsApp digits here; blank uses STUDIO_CONFIG
  mapsUrl: 'https://maps.google.com/?q=Sisattanak+Vientiane+Laos',
  slots: [
    { id: 'morning', time: '09:30', label: { en: 'Morning', lo: 'ຕອນເຊົ້າ', zh: '上午' } },
    { id: 'midday',  time: '13:30', label: { en: 'Midday',  lo: 'ຕອນບ່າຍ', zh: '下午' } },
    { id: 'evening', time: '17:30', label: { en: 'Evening', lo: 'ຕອນແລງ', zh: '傍晚' } },
  ],
  services: [
    {
      id: 'hydrafacial',
      cat: 'skin',
      lak: 650000,
      dur: { en: '60 MIN', lo: '60 ນາທີ', zh: '60 分钟' },
      name: { en: 'Hydrafacial Glow', lo: 'Hydrafacial ຟື້ນຟູຜິວໃສ', zh: '水光焕肤深层护理' },
      desc: {
        en: 'Deep pore cleansing, gentle exfoliation, and medical-grade hydration plus LED calm light.',
        lo: 'ທຳຄວາມສະອາດຮູຂຸມຂົນເລິກ, ຜັດເຊວຜິວຢ່າງອ່ອນໂຍນ ແລະ ເຕີມຄວາມຊຸ່ມຊື່ນພ້ອມແສງ LED.',
        zh: '深层清洁毛孔、温和去角质、医用级补水导入与舒缓 LED 光疗。',
      },
    },
    {
      id: 'pico',
      cat: 'skin',
      lak: 1850000,
      dur: { en: '30 MIN', lo: '30 ນາທີ', zh: '30 分钟' },
      name: { en: 'Pico Skin Renewal', lo: 'Pico Laser ຫຼຸດຝ້າ & ຮອຍດຳ', zh: '皮秒净肤淡斑疗程' },
      desc: {
        en: 'Targeted pigmentation, pore refinement, and tone evening with minimal downtime.',
        lo: 'ຊ່ວຍຫຼຸດຝ້າ, ກະ, ຮອຍສິວ ແລະ ກະຊັບຮູຂຸມຂົນ ໂດຍບໍ່ຕ້ອງພັກຟື້ນດົນ.',
        zh: '精准改善色斑、痘印与粗大毛孔，均匀肤色，恢复期短。',
      },
    },
    {
      id: 'whitening',
      cat: 'dental',
      lak: 1400000,
      dur: { en: '45 MIN', lo: '45 ນາທີ', zh: '45 分钟' },
      name: { en: 'Laser Teeth Whitening', lo: 'ຟອກສີແຂ້ວດ້ວຍ Laser', zh: '冷光激光牙齿美白' },
      desc: {
        en: 'Dentist-supervised whitening up to 4 shades brighter with desensitizing enamel care.',
        lo: 'ດູແລໂດຍທັນຕະແພດ ຊ່ວຍໃຫ້ແຂ້ວຂາວຂຶ້ນຢ່າງເປັນທຳມະຊາດ ພ້ອມເຈວຫຼຸດອາການເສຍວແຂ້ວ.',
        zh: '专业牙医全程操作，温和提亮高达 4 个色阶，含护釉抗敏护理。',
      },
    },
    {
      id: 'veneer',
      cat: 'dental',
      lak: 0,
      dur: { en: '30 MIN', lo: '30 ນາທີ', zh: '30 分钟' },
      name: { en: 'Smile Design Consultation', lo: 'ປຶກສາອອກແບບຮອຍຍິ້ມ & Veneer', zh: '瓷贴面与微笑设计咨询' },
      desc: {
        en: 'Complimentary 1-on-1 assessment with digital smile mock-up and transparent treatment plan.',
        lo: 'ປຶກສາທັນຕະແພດຟຣີ ພ້ອມວາງແຜນການປິ່ນປົວ ແລະ ແຈ້ງລາຄາຊັດເຈນກ່ອນຕັດສິນໃຈ.',
        zh: '免费一对一牙医面诊，提供数字化微笑预览与透明方案报价。',
      },
    },
    {
      id: 'aroma',
      cat: 'wellness',
      lak: 480000,
      dur: { en: '90 MIN', lo: '90 ນາທີ', zh: '90 分钟' },
      name: { en: 'Aroma Stone Therapy', lo: 'ນວດອະໂຣມາ & ຫີນຮ້ອນ', zh: '芳香热石舒缓疗程' },
      desc: {
        en: 'Warm basalt stone release with botanical essential oils in a private sound-insulated suite.',
        lo: 'ນວດຜ່ອນຄາຍກ້າມເນື້ອດ້ວຍຫີນຮ້ອນ ແລະ ນ້ຳມັນຫອມລະເຫີຍ ໃນຫ້ອງສ່ວນຕົວງຽບສະຫງົບ.',
        zh: '温热玄武岩搭配植物精油深层放松，私密静谧套房体验。',
      },
    },
    {
      id: 'led',
      cat: 'wellness',
      lak: 520000,
      dur: { en: '45 MIN', lo: '45 ນາທີ', zh: '45 分钟' },
      name: { en: 'Deep Cleanse & LED Calm', lo: 'ທຳຄວາມສະອາດຜິວໜ້າ & ແສງ LED', zh: '深层净颜与 LED 舒缓' },
      desc: {
        en: 'Gentle extraction, soothing botanical mask, and red/blue LED therapy for sensitive skin.',
        lo: 'ກົດສິວຢ່າງອ່ອນໂຍນ, ມາກບຳລຸງຜິວ ແລະ ສາຍແສງ LED ເໝາະສຳລັບຜິວແພ້ງ່າຍ.',
        zh: '温和清理闭口、植萃舒缓面膜及红蓝光修护，适合敏感肌。',
      },
    },
  ],
};

const COPY = {
  en: {
    back: '← Portfolio',
    demoTag: '03 / BUSINESS LANDING STUDY',
    heroKicker: 'SISATTANAK, VIENTIANE · 4.9 / 5 RATING',
    heroTitle: ['Refined ', 'Skin & Smile', '.'],
    heroSub: 'Private dermatology, laser skincare, and cosmetic dentistry in Sisattanak. Clear upfront pricing and instant WhatsApp appointments in Lao, English, and Chinese.',
    heroCta1: 'Book Appointment ↓',
    heroCta2: 'View Pricing',
    f1k: 'OPEN DAILY · 09:00–20:00',
    f1v: 'Free parking · Thadeua Rd, Sisattanak',
    f2k: 'LICENSED SPECIALISTS',
    f2v: 'Doctors fluent in Lao, English & Chinese',
    f3k: 'UPFRONT PRICING · BCEL ONE',
    f3v: 'Zero hidden fees · Free initial consultation',
    spacesK: 'THE SANCTUARY',
    spacesT: 'Private suites designed for calm care.',
    spacesNote: 'AURA AESTHETIC & DENTAL · VIENTIANE',
    sp0k: '00 · SENSORY RITUAL',
    sp0t: 'Botanical Glass Calm',
    sp0p: 'Aesthetic precision without cold hospital lighting — warm travertine, botanical optics, and unhurried one-guest-at-a-time appointments.',
    sp1k: '01 · DERMATOLOGY & LASER',
    sp1t: 'Skin Renewal Suites',
    sp1p: 'Private single-guest rooms equipped for medical-grade Hydrafacial, Pico laser resurfacing, and post-treatment LED recovery.',
    sp2k: '02 · COSMETIC DENTISTRY',
    sp2t: 'Smile Architecture Studio',
    sp2p: 'Zero-sensitivity laser whitening, digital smile previews, and custom porcelain veneers delivered with clinical calm.',
    srvK: 'TRANSPARENT TREATMENT MENU',
    srvT: 'Select a treatment to book.',
    cats: { all: 'All', skin: 'Skin & Laser', dental: 'Dental', wellness: 'Wellness' },
    selectedBadge: 'SELECTED',
    freeLabel: 'Complimentary',
    bookT: 'Direct Appointment',
    bookSub: 'Pick your treatment and preferred time — our reception confirms on WhatsApp within 10 minutes.',
    selLabel: 'SELECTED TREATMENT',
    dateLabel: 'Preferred Date',
    slotLabel: 'Preferred Time',
    nameLabel: 'Your Name',
    namePh: 'e.g. Naly / Alex',
    bookBtn: 'Confirm Slot via WhatsApp ↗',
    micro: 'No prepayment required · Settle at clinic via BCEL One or Cash',
    metaLocK: 'LOCATION',
    metaLocV: 'Sisattanak · Google Maps ↗',
    metaHoursK: 'HOURS',
    metaPayK: 'PAYMENT',
    metaPayV: 'BCEL One · Cash',
    builtBy: 'BUILT BY',
    wantSite: 'COMMISSION A LANDING WEBSITE FOR YOUR BUSINESS',
    jumpBook: 'Book ↓',
    dateError: 'Please choose today or an upcoming date.',
    dateAdjusted: 'Past date adjusted to today.',
    langAria: 'Language switcher',
    catAria: 'Treatment categories',
    jumpAria: 'Selected treatment shortcut',
    titleSuffix: 'Business Flagship Landing Page',
    waIntro: `Hello ${CLINIC.name.en}! I'd like to book an appointment:`,
    waGuestDefault: 'Client',
    waService: 'Treatment',
    waDate: 'Date',
    waTime: 'Preferred Time',
    waPrice: 'Fee',
    waAvail: 'Is this slot available?',
    waStudio: `Hi Laven! I saw your ${CLINIC.name.en} business landing page study and want one for my business.`,
  },
  lo: {
    back: '← ໜ້າຫຼັກ',
    demoTag: '03 / ຕົວຢ່າງເວັບໄຊທຸລະກິດ',
    heroKicker: 'ສີສັດຕະນາກ, ວຽງຈັນ · 4.9 / 5',
    heroTitle: ['ດູແລ ', 'ຜິວພັນ & ຮອຍຍິ້ມ', ' ຢ່າງມີມາດຕະຖານ'],
    heroSub: 'ຄລີນິກຜິວໜັງ, ເລເຊີ ແລະ ທັນຕະກຳຄວາມງາມສ່ວນຕົວ ທີ່ສີສັດຕະນາກ — ແຈ້ງລາຄາຊັດເຈນ ແລະ ຈອງຄິວຜ່ານ WhatsApp ໄດ້ທັນທີ.',
    heroCta1: 'ຈອງຄິວປຶກສາ ↓',
    heroCta2: 'ເບິ່ງລາຍການ & ລາຄາ',
    f1k: 'ເປີດທຸກມື້ · 09:00–20:00',
    f1v: 'ມີບ່ອນຈອດລົດ · ຖະໜົນທ່າເດື່ອ, ສີສັດຕະນາກ',
    f2k: 'ແພດສະເພາະທາງ',
    f2v: 'ຮອງຮັບພາສາລາວ, ອັງກິດ & ຈີນ',
    f3k: 'ລາຄາຊັດເຈນ · BCEL ONE',
    f3v: 'ບໍ່ມີຄ່າໃຊ້ຈ່າຍແຝງ · ປຶກສາເບື້ອງຕົ້ນຟຣີ',
    spacesK: 'ສະຖານທີ່ໃຫ້ບໍລິການ',
    spacesT: 'ຫ້ອງປິ່ນປົວສ່ວນຕົວ ງຽບສະຫງົບ.',
    spacesNote: 'AURA AESTHETIC & DENTAL · ວຽງຈັນ',
    sp0k: '00 · ບັນຍາກາດສ່ວນຕົວ',
    sp0t: 'ຄວາມສະຫງົບແບບ Atelier',
    sp0p: 'ບໍ່ມີບັນຍາກາດແຂງກະດ້າງຄືໂຮງໝໍທົ່ວໄປ — ໃສ່ໃຈແສງທຳມະຊາດ, ຄວາມສະອາດ ແລະ ເວລາສ່ວນຕົວໃຫ້ແຂກແຕ່ລະທ່ານ.',
    sp1k: '01 · ຜິວໜັງ & ເລເຊີ',
    sp1t: 'ຫ້ອງດູແລຜິວພັນສ່ວນຕົວ',
    sp1p: 'ຫ້ອງສ່ວນຕົວພ້ອມອຸປະກອນມາດຕະຖານ ສຳລັບ Hydrafacial, Pico Laser ແລະ ແສງ LED ຟື້ນຟູຜິວ.',
    sp2k: '02 · ທັນຕະກຳຄວາມງາມ',
    sp2t: 'ຫ້ອງທັນຕະກຳ & ອອກແບບຮອຍຍິ້ມ',
    sp2p: 'ຟອກສີແຂ້ວ Laser, ອອກແບບຮອຍຍິ້ມ ແລະ ເຮັດ Veneer ໃນບັນຍາກາດທີ່ຜ່ອນຄາຍ.',
    srvK: 'ລາຍການບໍລິການ & ລາຄາ',
    srvT: 'ເລືອກບໍລິການເພື່ອຈອງຄິວ.',
    cats: { all: 'ທັງໝົດ', skin: 'ຜິວໜັງ & ເລເຊີ', dental: 'ທັນຕະກຳ', wellness: 'ຜ່ອນຄາຍ' },
    selectedBadge: 'ເລືອກແລ້ວ',
    freeLabel: 'ຟຣີ',
    bookT: 'ຈອງຄິວຜ່ານ WhatsApp',
    bookSub: 'ເລືອກບໍລິການ ແລະ ຊ່ວງເວລາທີ່ສະດວກ — ພະນັກງານຈະຢືນຢັນຄິວທາງ WhatsApp ພາຍໃນ 10 ນາທີ.',
    selLabel: 'ບໍລິການທີ່ເລືອກ',
    dateLabel: 'ວັນທີທີ່ຕ້ອງການ',
    slotLabel: 'ຊ່ວງເວລາ',
    nameLabel: 'ຊື່ຂອງທ່ານ',
    namePh: 'ເຊັ່ນ: ນາລີ / Alex',
    bookBtn: 'ຢືນຢັນຄິວທາງ WHATSAPP ↗',
    micro: 'ບໍ່ຕ້ອງມັດຈຳລ່ວງໜ້າ · ຊຳລະຢູ່ຄລີນິກຜ່ານ BCEL One ຫຼື ເງິນສົດ',
    metaLocK: 'ທີ່ຕັ້ງ',
    metaLocV: 'ສີສັດຕະນາກ · Google Maps ↗',
    metaHoursK: 'ເວລາເປີດ',
    metaPayK: 'ຊ່ອງທາງຊຳລະ',
    metaPayV: 'BCEL One · ເງິນສົດ',
    builtBy: 'ອອກແບບໂດຍ',
    wantSite: 'ສ້າງເວັບໄຊທຸລະກິດແບບນີ້ໃຫ້ຮ້ານຂອງທ່ານ',
    jumpBook: 'ຈອງຄິວ ↓',
    dateError: 'ກະລຸນາເລືອກວັນທີມື້ນີ້ ຫຼື ວັນທີຖັດໄປ.',
    dateAdjusted: 'ປັບວັນທີຍ້ອນຫຼັງເປັນມື້ນີ້ໃຫ້ແລ້ວ.',
    langAria: 'ເລືອກພາສາ',
    catAria: 'ໝວດບໍລິການ',
    jumpAria: 'ທາງລັດໄປຟອມຈອງຄິວ',
    titleSuffix: 'ເວັບໄຊທຸລະກິດ',
    waIntro: `ສະບາຍດີ ${CLINIC.name.en}! ຂໍຈອງຄິວໃຊ້ບໍລິການ:`,
    waGuestDefault: 'ລູກຄ້າ',
    waService: 'ບໍລິການ',
    waDate: 'ວັນທີ',
    waTime: 'ຊ່ວງເວລາ',
    waPrice: 'ຄ່າບໍລິການ',
    waAvail: 'ຊ່ວງເວລານີ້ຍັງວ່າງຢູ່ບໍ?',
    waStudio: `ສະບາຍດີ Laven! ເຫັນຕົວຢ່າງເວັບໄຊທຸລະກິດ ${CLINIC.name.en} ແລ້ວ ສົນໃຈຢາກເຮັດໃຫ້ທຸລະກິດ.`,
  },
  zh: {
    back: '← 作品集',
    demoTag: '03 / 商业官网展示',
    heroKicker: '万象西萨塔纳区 · 4.9 / 5 好评',
    heroTitle: ['焕亮', '美肌与微笑', ''],
    heroSub: '万象私密轻奢皮肤科、激光美肤与美学齿科诊所。价格透明公开，支持中文、老挝语及英语 WhatsApp 快速预约。',
    heroCta1: '预约面诊 ↓',
    heroCta2: '查看价目表',
    f1k: '每日营业 · 09:00–20:00',
    f1v: '免费停车 · 西萨塔纳区塔德瓦路',
    f2k: '持证专科医师',
    f2v: '提供中文、老挝语及英语服务',
    f3k: '明码标价 · BCEL ONE',
    f3v: '无隐形消费 · 首次面诊免费',
    spacesK: '诊所空间',
    spacesT: '静谧私密的独立诊疗套房。',
    spacesNote: 'AURA 美肤与齿科 · 万象',
    sp0k: '00 · 感官美学空间',
    sp0t: '柔光艺术疗愈体验',
    sp0p: '告别冰冷医院感——以温润洞石、柔光折射与一对一预约制，营造松弛私密的护理节奏。',
    sp1k: '01 · 皮肤与激光中心',
    sp1t: '私密美肤套房',
    sp1p: '独立单人空间，配备医用级水光焕肤、皮秒激光净肤与 LED 舒缓修复仪。',
    sp2k: '02 · 美学齿科中心',
    sp2t: '微笑美学诊室',
    sp2p: '温和激光美白、数字化微笑预览与定制全瓷贴面，在宁静中完成蜕变。',
    srvK: '透明服务与价目表',
    srvT: '选择项目即可在线预约。',
    cats: { all: '全部', skin: '美肤激光', dental: '美学齿科', wellness: '舒缓护理' },
    selectedBadge: '已选择',
    freeLabel: '免费',
    bookT: 'WhatsApp 直接预约',
    bookSub: '选择项目与偏好时段，前台通常在 10 分钟内通过 WhatsApp 确认预约。',
    selLabel: '已选项目',
    dateLabel: '预约日期',
    slotLabel: '偏好时段',
    nameLabel: '您的姓名',
    namePh: '例如：林女士 / Alex',
    bookBtn: '通过 WHATSAPP 确认预约 ↗',
    micro: '无需预付定金 · 到店支持 BCEL One 或现金支付',
    metaLocK: '地址',
    metaLocV: '西萨塔纳区 · Google Maps ↗',
    metaHoursK: '营业时间',
    metaPayK: '支付方式',
    metaPayV: 'BCEL One · 现金',
    builtBy: '制作',
    wantSite: '为您的企业定制同款官网',
    jumpBook: '预约 ↓',
    dateError: '请选择今天或之后的预约日期。',
    dateAdjusted: '不可选择过去日期，已为您调整为今天。',
    langAria: '语言切换',
    catAria: '项目分类',
    jumpAria: '快速跳转至预约表单',
    titleSuffix: '商业旗舰官网',
    waIntro: `您好 ${CLINIC.name.en}，我想预约以下项目：`,
    waGuestDefault: '宾客',
    waService: '项目',
    waDate: '日期',
    waTime: '偏好时段',
    waPrice: '参考费用',
    waAvail: '请问这个时段可以预约吗？',
    waStudio: `您好 Laven！我看到了 ${CLINIC.name.en} 的商业官网展示，想为我的企业定制同款网站。`,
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

function pad2(n) { return String(n).padStart(2, '0'); }
function formatYMD(y, m, d) { return `${y}-${pad2(m)}-${pad2(d)}`; }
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
  if (check.getUTCFullYear() !== y || check.getUTCMonth() + 1 !== mo || check.getUTCDate() !== d) return null;
  return { y, m: mo, d };
}
function diffCalendarDays(a, b) {
  if (!a || !b) return 0;
  return Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86400000);
}

function getRate() {
  return typeof window.getExchangeRate === 'function' ? window.getExchangeRate() : 22500;
}
function waLink(msg, phoneOverride) {
  return typeof window.buildWhatsAppLink === 'function' ? window.buildWhatsAppLink(msg, phoneOverride) : '#';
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
function fmtPrice(lak, t) {
  if (lak <= 0) return { lakText: t.freeLabel, usdText: '$0 USD' };
  const usd = Math.round(lak / getRate());
  return { lakText: `${lak.toLocaleString('en-US')} LAK`, usdText: `≈ $${usd} USD` };
}

function readInitialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && Object.prototype.hasOwnProperty.call(COPY, q)) return q;
    const s = sessionStorage.getItem('laven_lang_chosen');
    if (s && Object.prototype.hasOwnProperty.call(COPY, s)) return s;
  } catch (_) { /* ignore */ }
  return 'en';
}

const catTabsEl = document.getElementById('catTabs');
const serviceListEl = document.getElementById('serviceList');
const slotGroupEl = document.getElementById('slotGroup');
const apptDateEl = document.getElementById('apptDate');
const clientNameEl = document.getElementById('clientName');
const formNoticeEl = document.getElementById('formNotice');
const dateErrorEl = document.getElementById('dateError');
const bookWaBtn = document.getElementById('bookWaBtn');
const bookPanel = document.getElementById('bookPanel');
const studioFoot = document.getElementById('studioFoot');
const mobileJumpBar = document.getElementById('mobileJumpBar');

let lang = 'en';
let activeCat = 'all';
let selectedServiceId = CLINIC.services[0].id;
let selectedSlotId = CLINIC.slots[0].id;
let activeNotice = false;
const serviceRefs = new Map();
const slotRefs = new Map();

// Default date: tomorrow (UTC+7 local calendar safe)
const todayCal = todayYMD();
const tomorrowCal = addCalendarDays(todayCal, 1);
apptDateEl.min = formatYMD(todayCal.y, todayCal.m, todayCal.d);
apptDateEl.value = formatYMD(tomorrowCal.y, tomorrowCal.m, tomorrowCal.d);
let lastDateVal = apptDateEl.value;

function getSelectedService() {
  return CLINIC.services.find((s) => s.id === selectedServiceId) || CLINIC.services[0];
}
function getSelectedSlot() {
  return CLINIC.slots.find((s) => s.id === selectedSlotId) || CLINIC.slots[0];
}

function buildTabsOnce() {
  const frag = document.createDocumentFragment();
  Object.keys(COPY.en.cats).forEach((key) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab';
    btn.dataset.cat = key;
    frag.appendChild(btn);
  });
  catTabsEl.appendChild(frag);
}

function syncTabs() {
  const cats = COPY[lang].cats;
  catTabsEl.querySelectorAll('.tab').forEach((btn) => {
    const key = btn.dataset.cat;
    const on = activeCat === key;
    btn.textContent = cats[key] || key;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
}

function buildSlotsOnce() {
  const frag = document.createDocumentFragment();
  CLINIC.slots.forEach((s) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'slot-opt';
    btn.setAttribute('role', 'radio');
    btn.dataset.slot = s.id;
    const lbl = document.createElement('span');
    const tm = document.createElement('small');
    tm.textContent = s.time;
    btn.append(lbl, tm);
    frag.appendChild(btn);
    slotRefs.set(s.id, { btn, lbl });
  });
  slotGroupEl.appendChild(frag);
}

function syncSlots() {
  CLINIC.slots.forEach((s) => {
    const ref = slotRefs.get(s.id);
    if (!ref) return;
    ref.btn.setAttribute('aria-checked', String(selectedSlotId === s.id));
    ref.lbl.textContent = s.label[lang] || s.label.en;
  });
}

function buildServicesOnce() {
  const frag = document.createDocumentFragment();
  CLINIC.services.forEach((srv) => {
    const row = document.createElement('article');
    row.className = 'service-row';
    row.dataset.id = srv.id;
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');

    const main = document.createElement('div');
    main.className = 'srv-main';
    const meta = document.createElement('div');
    meta.className = 'srv-meta mono';
    const name = document.createElement('h3');
    name.className = 'srv-name serif';
    const desc = document.createElement('p');
    desc.className = 'srv-desc';
    main.append(meta, name, desc);

    const priceBox = document.createElement('div');
    priceBox.className = 'srv-price';
    const lakEl = document.createElement('strong');
    const usdEl = document.createElement('small');
    usdEl.className = 'mono';
    const badge = document.createElement('span');
    badge.className = 'srv-badge mono';
    priceBox.append(lakEl, usdEl, badge);

    row.append(main, priceBox);
    frag.appendChild(row);
    serviceRefs.set(srv.id, { row, meta, name, desc, lakEl, usdEl, badge });
  });
  serviceListEl.appendChild(frag);
}

function syncServices() {
  const t = COPY[lang];
  CLINIC.services.forEach((srv) => {
    const ref = serviceRefs.get(srv.id);
    if (!ref) return;
    const isSel = srv.id === selectedServiceId;
    const catLabel = t.cats[srv.cat] || srv.cat;
    const durLabel = srv.dur[lang] || srv.dur.en;
    const p = fmtPrice(srv.lak, t);
    ref.row.classList.toggle('selected', isSel);
    ref.row.setAttribute('aria-pressed', String(isSel));
    ref.row.hidden = activeCat !== 'all' && srv.cat !== activeCat;
    ref.meta.textContent = `${catLabel} · ${durLabel}`;
    ref.name.textContent = srv.name[lang] || srv.name.en;
    ref.desc.textContent = srv.desc[lang] || srv.desc.en;
    ref.lakEl.textContent = p.lakText;
    ref.usdEl.textContent = p.usdText;
    ref.badge.hidden = !isSel;
    ref.badge.textContent = t.selectedBadge;
  });
}

function getDateState() {
  const parsed = parseYMD(apptDateEl.value);
  const valid = Boolean(parsed && diffCalendarDays(todayYMD(), parsed) >= 0);
  return { parsed, valid, str: apptDateEl.value };
}

function onDateChange(e) {
  if (e && e.type === 'change' && apptDateEl.value === lastDateVal) return;
  const parsed = parseYMD(apptDateEl.value);
  if (!parsed) {
    activeNotice = false;
    formNoticeEl.hidden = true;
    dateErrorEl.textContent = COPY[lang].dateError;
    dateErrorEl.hidden = false;
    lastDateVal = apptDateEl.value;
    syncBookingPanel();
    return;
  }
  const minAllowed = todayYMD();
  if (diffCalendarDays(minAllowed, parsed) < 0) {
    apptDateEl.value = formatYMD(minAllowed.y, minAllowed.m, minAllowed.d);
    activeNotice = true;
    formNoticeEl.textContent = COPY[lang].dateAdjusted;
    formNoticeEl.hidden = false;
  } else {
    activeNotice = false;
    formNoticeEl.hidden = true;
  }
  dateErrorEl.hidden = true;
  lastDateVal = apptDateEl.value;
  syncBookingPanel();
}

function syncBookingPanel() {
  const t = COPY[lang];
  const srv = getSelectedService();
  const slot = getSelectedSlot();
  const p = fmtPrice(srv.lak, t);
  const srvName = srv.name[lang] || srv.name.en;
  const durLabel = srv.dur[lang] || srv.dur.en;
  const dst = getDateState();

  document.getElementById('selName').textContent = srvName;
  document.getElementById('selDur').textContent = durLabel;
  document.getElementById('selPrice').textContent = `${p.lakText} · ${p.usdText}`;
  document.getElementById('jumpName').textContent = srvName;
  document.getElementById('jumpPrice').textContent = p.lakText;

  if (!dst.valid) {
    bookWaBtn.classList.add('disabled');
    bookWaBtn.setAttribute('aria-disabled', 'true');
    bookWaBtn.href = '#';
    return;
  }

  bookWaBtn.classList.remove('disabled');
  bookWaBtn.removeAttribute('aria-disabled');
  const client = clientNameEl.value.trim().slice(0, 80) || t.waGuestDefault;
  const staffEn = lang !== 'en' ? ` (${srv.name.en})` : '';
  const slotStr = `${slot.label[lang] || slot.label.en} (${slot.time})`;
  const msg = [
    t.waIntro,
    `${t.nameLabel}: ${client}`,
    `${t.waService}: ${srvName}${staffEn}`,
    `${t.waDate}: ${dst.str}`,
    `${t.waTime}: ${slotStr}`,
    `${t.waPrice}: ${p.lakText} (${p.usdText})`,
    t.waAvail,
  ].join('\n');
  bookWaBtn.href = waLink(msg, CLINIC.whatsappNumber);
}

function applyLang(nextLang) {
  lang = Object.prototype.hasOwnProperty.call(COPY, nextLang) ? nextLang : 'en';
  if (lang === 'zh') ensureZhFont();
  const t = COPY[lang];
  document.documentElement.lang = lang;
  const clinicName = CLINIC.name[lang] || CLINIC.name.en;
  document.title = `${clinicName} — ${t.titleSuffix} | ${brandUpper}`;

  document.querySelectorAll('.lang-btn').forEach((b) => {
    const on = b.dataset.lang === lang;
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

  clientNameEl.placeholder = t.namePh;
  document.getElementById('langGroup').setAttribute('aria-label', t.langAria);
  catTabsEl.setAttribute('aria-label', t.catAria);
  if (mobileJumpBar) mobileJumpBar.setAttribute('aria-label', t.jumpAria);
  document.getElementById('wantSite').href = waLink(t.waStudio);

  const studioLang = lang === 'lo' ? 'lo' : 'en';
  try { sessionStorage.setItem('laven_lang_chosen', studioLang); } catch (_) { /* ignore */ }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch (_) { /* ignore */ }
  document.querySelectorAll('.back-link, #creditName').forEach((a) => {
    a.href = `../?lang=${studioLang}`;
  });

  if (activeNotice) formNoticeEl.textContent = t.dateAdjusted;
  if (!dateErrorEl.hidden) dateErrorEl.textContent = t.dateError;

  syncTabs();
  syncSlots();
  syncServices();
  syncBookingPanel();
}

// Delegated event listeners
catTabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  syncTabs();
  syncServices();
});

serviceListEl.addEventListener('click', (e) => {
  const row = e.target.closest('.service-row');
  if (!row) return;
  selectedServiceId = row.dataset.id;
  syncServices();
  syncBookingPanel();
});
serviceListEl.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const row = e.target.closest('.service-row');
  if (!row) return;
  e.preventDefault();
  selectedServiceId = row.dataset.id;
  syncServices();
  syncBookingPanel();
});

slotGroupEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.slot-opt');
  if (!btn) return;
  selectedSlotId = btn.dataset.slot;
  syncSlots();
  syncBookingPanel();
});

document.getElementById('langGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (btn) applyLang(btn.dataset.lang);
});

apptDateEl.addEventListener('change', onDateChange);
apptDateEl.addEventListener('input', onDateChange);
clientNameEl.addEventListener('input', syncBookingPanel);

bookWaBtn.addEventListener('click', (e) => {
  const dst = getDateState();
  if (!dst.valid) {
    e.preventDefault();
    dateErrorEl.textContent = COPY[lang].dateError;
    dateErrorEl.hidden = false;
    apptDateEl.focus();
    return;
  }
  dateErrorEl.hidden = true;
  syncBookingPanel();
});

if (mobileJumpBar && bookPanel) {
  const syncJumpFromScroll = () => {
    const vh = window.innerHeight || 800;
    const panelRect = bookPanel.getBoundingClientRect();
    const footRect = studioFoot ? studioFoot.getBoundingClientRect() : null;
    const hide = panelRect.top < vh - 96 || (footRect && footRect.top < vh);
    mobileJumpBar.classList.toggle('off', Boolean(hide));
  };
  window.addEventListener('scroll', syncJumpFromScroll, { passive: true });
  window.addEventListener('resize', syncJumpFromScroll, { passive: true });
  syncJumpFromScroll();
}

const cfg = window.STUDIO_CONFIG || {};
const brandUpper = (cfg.brandName || 'Laven').toUpperCase();
document.getElementById('creditName').textContent = brandUpper;
const mapsEl = document.getElementById('mapsLink');
if (mapsEl) {
  const safeMap = typeof window.safeHttpUrl === 'function' ? window.safeHttpUrl(CLINIC.mapsUrl) : '';
  if (safeMap) mapsEl.href = safeMap;
}

buildTabsOnce();
buildSlotsOnce();
buildServicesOnce();
applyLang(readInitialLang());
