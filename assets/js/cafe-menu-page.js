// LAVEN Studio — Client Cafe QR Menu Demo (strict CSP, zero innerHTML, client-customizable)

// ============================================================
// EDIT THIS SINGLE OBJECT TO CUSTOMIZE FOR ANY VIENTIANE CAFE
// ============================================================
const VENUE = {
  name: 'Mekong Roast',
  whatsappNumber: '', // Put client's WhatsApp digits here (e.g. '8562055303355'); blank uses STUDIO_CONFIG
  wifiPassword: 'Mekong2026',
  mapsUrl: 'https://maps.google.com/?q=Nam+Phou+Vientiane+Laos',
  hoursPrefix: {
    en: 'DAILY · ',
    lo: 'ເປີດທຸກມື້ · ',
    th: 'เปิดทุกวัน · ',
    zh: '每日 · ',
  },
  hoursTime: '07:30–19:00',
  address: {
    en: 'SETTHATHIRATH RD, CHANTHABOULY · VIENTIANE',
    lo: 'ຖະໜົນເສດຖາທິລາດ, ຈັນທະບູລີ · ວຽງຈັນ',
    th: 'ถนนเศรษฐาธิราช จันทบุรี · เวียงจันทน์',
    zh: '万象市 占塔布里区 赛塔提拉路',
  },
};

const MENU = [
  {
    id: 'bolaven-latte',
    cat: 'signature',
    img: '../assets/cafe/bolaven-latte.webp',
    price: 45000,
    name: { en: 'Bolaven Iced Latte', lo: 'ລາເຕ້ເຢັນໂບລະເວນ', th: 'ลาเต้เย็นโบลาเวน', zh: '波罗芬冰拿铁' },
    desc: {
      en: 'Single-origin Bolaven Arabica double shot, cold milk.',
      lo: 'ກາເຟອາຣາບິກ້າໂບລະເວນ 2 ຊັອດ ປະສົມນົມສົດເຢັນ.',
      th: 'กาแฟอาราบิก้าโบลาเวน ดับเบิลช็อต นมสดเย็น',
      zh: '老挝波罗芬高原单品浓缩配丝滑冰鲜奶。',
    },
  },
  {
    id: 'coconut-espresso',
    cat: 'signature',
    img: '../assets/cafe/coconut-espresso.webp',
    price: 52000,
    name: { en: 'Coconut Espresso', lo: 'ເອສເປຣສໂຊນ້ຳໝາກພ້າວ', th: 'เอสเปรสโซมะพร้าวสด', zh: '万象椰青浓缩' },
    desc: {
      en: 'Fresh young coconut water layered beneath dark Lao espresso.',
      lo: 'ນ້ຳໝາກພ້າວອ່ອນສົດ ທັອບດ້ວຍເອສເປຣສໂຊຄົ້ວເຂັ້ມ.',
      th: 'น้ำมะพร้าวอ่อนสด ท็อปด้วยเอสเปรสโซคั่วเข้ม',
      zh: '新鲜嫩椰子水打底，淋上深烘浓缩咖啡。',
    },
  },
  {
    id: 'lao-dirty',
    cat: 'signature',
    img: '../assets/cafe/dirty-bolaven.webp',
    price: 48000,
    name: { en: 'Dirty Bolaven', lo: 'ເດີຕີ້ໂບລະເວນ', th: 'เดอร์ตี้ โบลาเวน', zh: '波罗芬 Dirty' },
    desc: {
      en: 'Chilled velvet milk under hot ristretto. Served without ice.',
      lo: 'ນົມເຢັນຈັດ ເທຊັອດກາເຟຮ້ອນເຂັ້ມຂຸ້ນໃສ່ດ້ານເທິງ (ບໍ່ໃສ່ນ້ຳກ້ອນ).',
      th: 'นมเย็นจัด ราดด้วยช็อตเอสเปรสโซร้อน (ไม่ใส่น้ำแข็ง)',
      zh: '冰镇鲜奶配热浓缩，不加冰。',
    },
  },
  {
    id: 'uji-matcha',
    cat: 'noncoffee',
    img: '../assets/cafe/uji-matcha.webp',
    price: 55000,
    name: { en: 'Ceremonial Uji Matcha', lo: 'ມັດຊະລາເຕ້ເຢັນ', th: 'มัทฉะลาเต้เย็น', zh: '冰宇治抹茶拿铁' },
    desc: {
      en: 'Stone-ground Japanese Uji matcha whisked with fresh or oat milk.',
      lo: 'ຜົງມັດຊະແທ້ຈາກຍີ່ປຸ່ນ ຕີສົດກັບນົມສົດ ຫຼື ນົມໂອ໊ດ.',
      th: 'มัทฉะแท้จากญี่ปุ่น ตีสดกับนมสดหรือนมโอ๊ต',
      zh: '现刷日本宇治抹茶，可选鲜奶或燕麦奶。',
    },
  },
  {
    id: 'passion-soda',
    cat: 'noncoffee',
    img: '../assets/cafe/passion-soda.webp',
    price: 38000,
    name: { en: 'Passionfruit Honey Fizz', lo: 'ໝາກໜອດນ້ຳເຜິ້ງໂຊດາ', th: 'เสาวรสน้ำผึ้งโซดา', zh: '百香果蜂蜜气泡水' },
    desc: {
      en: 'Fresh passionfruit, forest honey, mint and sparkling soda.',
      lo: 'ໝາກໜອດສົດ, ນ້ຳເຜິ້ງປ່າ, ໃບສະລະແໜ່ ແລະ ໂຊດາ.',
      th: 'เสาวรสสด น้ำผึ้งป่า ใบสะระแหน่ และโซดา',
      zh: '本地新鲜百香果配森林蜂蜜与气泡水。',
    },
  },
  {
    id: 'butter-croissant',
    cat: 'bakery',
    img: '../assets/cafe/butter-croissant.webp',
    price: 42000,
    name: { en: 'French Butter Croissant', lo: 'ຄຣົວຊອງເນີຍຝຣັ່ງ', th: 'ครัวซองต์เนยฝรั่งเศส', zh: '法式黄油可颂' },
    desc: {
      en: 'Baked every morning with French AOP butter.',
      lo: 'ອົບສົດໃໝ່ທຸກເຊົ້າ ຫອມເນີຍແທ້ຈາກຝຣັ່ງ.',
      th: 'อบสดใหม่ทุกเช้า หอมเนยแท้จากฝรั่งเศส',
      zh: '每日清晨使用法国黄油现烤。',
    },
  },
  {
    id: 'avo-sourdough',
    cat: 'bakery',
    img: '../assets/cafe/avo-sourdough.webp',
    price: 78000,
    name: { en: 'Avocado Sourdough', lo: 'ເຂົ້າຈີ່ອາໂວກາໂດໄຂ່ດາວນ້ຳ', th: 'ซาวโดว์อะโวคาโดไข่ลวก', zh: '牛油果水波蛋酸面包' },
    desc: {
      en: 'Artisan sourdough, smashed Lao avocado, two poached eggs.',
      lo: 'ເຂົ້າຈີ່ຊາວໂດ, ອາໂວກາໂດສົດ ແລະ ໄຂ່ 2 ໜ່ວຍ.',
      th: 'ซาวโดว์โฮมเมด อะโวคาโดสด ไข่โพช 2 ฟอง',
      zh: '手作酸面包配老挝牛油果与两颗水波蛋。',
    },
  },
];

const UI = {
  en: {
    back: '← Portfolio',
    demoTag: '01 / CAFE QR MENU STUDY',
    roastPill: 'BOLAVEN 1,200M · ROASTERY',
    heroTagline: 'Small-batch Bolaven highland Arabica, cold coconut espresso & morning French butter pastry in Chanthabouly.',
    posterStamp: 'FRESH ROAST · DAILY',
    receiptStamp: '★ TABLE ORDER TICKET ★',
    wifi: 'WI-FI',
    map: 'MAPS',
    mapSub: 'Directions',
    waSub: 'Order / Chat',
    showStaff: 'Show Staff',
    waBtn: 'WhatsApp',
    clear: 'Clear',
    orderCleared: 'ORDER CLEARED',
    metaServiceK: 'TABLE SERVICE',
    metaServiceV: 'Show Staff or WhatsApp',
    metaPayK: 'PAYMENT',
    metaPayV: 'BCEL One · Cash',
    metaHoursK: 'HOURS',
    emptyHint: 'Tap + on any item to build your table order.',
    emptyShort: 'Tap + on menu items to build your order',
    itemOne: 'ITEM',
    itemMany: 'ITEMS',
    copiedPrefix: 'WI-FI COPIED: ',
    copyFallbackPrefix: 'WI-FI PASSWORD: ',
    credit: 'BUILT BY',
    wantThis: 'COMMISSION THIS FOR YOUR CAFE',
    mTitle: 'Order Summary',
    mSub: 'Show this screen to staff or send via WhatsApp.',
    mTotal: 'Total',
    notePh: 'Table # or note (e.g. less sweet)',
    mSend: 'Send via WhatsApp',
    mClose: 'Close',
    addAria: 'Add',
    removeAria: 'Remove',
    langAria: 'Language switcher',
    catAria: 'Menu categories',
    quickAria: 'Quick venue actions',
    trayAria: 'Order summary bar',
    titleSuffix: 'Editorial QR Menu',
    waQuestion: `Hi ${VENUE.name}! I have a question about your menu.`,
    waOrderHead: `Hello ${VENUE.name}! I'd like to order:`,
    waNoteLabel: 'Note',
    waTotalLabel: 'Total',
    waStudio: `Hi Laven! I saw your ${VENUE.name} QR Menu study and want one for my cafe.`,
    cats: { all: 'All', signature: 'Signature', noncoffee: 'Tea & Matcha', bakery: 'Bakery' },
  },
  lo: {
    back: '← ໜ້າຫຼັກ',
    demoTag: '01 / ຕົວຢ່າງເມນູ QR ຄາເຟ່',
    roastPill: 'ໂບລະເວນ 1,200M · ຄົ້ວສົດ',
    heroTagline: 'ກາເຟອາຣາບິກ້າໂບລະເວນຄົ້ວສົດ, ເອສເປຣສໂຊນ້ຳໝາກພ້າວ ແລະ ຄຣົວຊອງເນີຍຝຣັ່ງອົບໃໝ່ທຸກເຊົ້າ.',
    posterStamp: 'ຄົ້ວສົດ · ທຸກມື້',
    receiptStamp: '★ ໃບສັ່ງເຄື່ອງດື່ມ ★',
    wifi: 'WI-FI',
    map: 'ແຜນທີ່',
    mapSub: 'ນຳທາງ',
    waSub: 'ສັ່ງ / ແຊັດ',
    showStaff: 'ຍື່ນໃຫ້ພະນັກງານ',
    waBtn: 'WHATSAPP',
    clear: 'ລ້າງລາຍການ',
    orderCleared: 'ລ້າງລາຍການສັ່ງແລ້ວ',
    metaServiceK: 'ສັ່ງເທິງໂຕະ',
    metaServiceV: 'ຍື່ນໃຫ້ພະນັກງານ ຫຼື WhatsApp',
    metaPayK: 'ຊ່ອງທາງໂອນ',
    metaPayV: 'BCEL One · ເງິນສົດ',
    metaHoursK: 'ເວລາເປີດ',
    emptyHint: 'ກົດ + ເທິງເມນູເພື່ອເລືອກໃສ່ກະຕ່າໄດ້ເລີຍ.',
    emptyShort: 'ກົດ + ເລືອກເມນູໃສ່ກະຕ່າ',
    itemOne: 'ລາຍການ',
    itemMany: 'ລາຍການ',
    copiedPrefix: 'ກັອບລະຫັດ WI-FI ແລ້ວ: ',
    copyFallbackPrefix: 'ລະຫັດ WI-FI: ',
    credit: 'ອອກແບບໂດຍ',
    wantThis: 'ຢາກໄດ້ເມນູແບບນີ້ໃຫ້ຮ້ານໂຕເອງ',
    mTitle: 'ລາຍການທີ່ເລືອກ',
    mSub: 'ຍື່ນໜ້າຈໍນີ້ໃຫ້ພະນັກງານເບິ່ງ ຫຼື ກົດສົ່ງເຂົ້າ WhatsApp ເລີຍ.',
    mTotal: 'ລວມທັງໝົດ',
    notePh: 'ເບີໂຕະ ຫຼື ໝາຍເຫດ (ເຊັ່ນ: ຫວານໜ້ອຍ)',
    mSend: 'ສົ່ງເຂົ້າ WhatsApp',
    mClose: 'ປິດ',
    addAria: 'ເພີ່ມ',
    removeAria: 'ຫຼຸດ',
    langAria: 'ເລືອກພາສາ',
    catAria: 'ໝວດເມນູ',
    quickAria: 'ປຸ່ມລັດຂໍ້ມູນຮ້ານ',
    trayAria: 'ແຖບສະຫຼຸບລາຍການສັ່ງ',
    titleSuffix: 'ເມນູ QR 4 ພາສາ',
    waQuestion: `ສະບາຍດີ ${VENUE.name}! ຂໍຖາມກ່ຽວກັບເມນູແດ່.`,
    waOrderHead: `ສະບາຍດີ ${VENUE.name}! ຢາກສັ່ງ:`,
    waNoteLabel: 'ໝາຍເຫດ',
    waTotalLabel: 'ລວມທັງໝົດ',
    waStudio: `ສະບາຍດີ Laven! ເຫັນຕົວຢ່າງເມນູ QR ${VENUE.name} ແລ້ວມັກຫຼາຍ ຢາກເຮັດໃຫ້ຮ້ານແດ່.`,
    cats: { all: 'ທັງໝົດ', signature: 'ກາເຟແນະນຳ', noncoffee: 'ຊາ & ມັດຊະ', bakery: 'ເບເກີຣີ' },
  },
  th: {
    back: '← หน้าหลัก',
    demoTag: '01 / ตัวอย่างเมนู QR คาเฟ่',
    roastPill: 'โบลาเวน 1,200M · คั่วสด',
    heroTagline: 'กาแฟอาราบิก้าโบลาเวนคั่วสด เอสเปรสโซมะพร้าวอ่อน และครัวซองต์เนยฝรั่งเศสอบใหม่ทุกเช้า',
    posterStamp: 'คั่วสดใหม่ · ทุกวัน',
    receiptStamp: '★ ใบสั่งเครื่องดื่ม ★',
    wifi: 'WI-FI',
    map: 'แผนที่',
    mapSub: 'นำทาง',
    waSub: 'สั่ง / แชต',
    showStaff: 'ให้พนักงาน',
    waBtn: 'WHATSAPP',
    clear: 'ล้างรายการ',
    orderCleared: 'ล้างรายการสั่งแล้ว',
    metaServiceK: 'บริการที่โต๊ะ',
    metaServiceV: 'แสดงพนักงาน หรือ WhatsApp',
    metaPayK: 'การชำระเงิน',
    metaPayV: 'BCEL One · เงินสด',
    metaHoursK: 'เวลาเปิด',
    emptyHint: 'แตะ + ที่เมนูเพื่อสร้างรายการสั่งของคุณ',
    emptyShort: 'แตะ + ที่เมนูเพื่อเริ่มสั่ง',
    itemOne: 'รายการ',
    itemMany: 'รายการ',
    copiedPrefix: 'คัดลอก WI-FI แล้ว: ',
    copyFallbackPrefix: 'รหัส WI-FI: ',
    credit: 'สร้างโดย',
    wantThis: 'สนใจเมนูแบบนี้สำหรับร้านของคุณ',
    mTitle: 'สรุปรายการสั่ง',
    mSub: 'แสดงหน้าจอนี้ให้พนักงาน หรือส่งผ่าน WhatsApp',
    mTotal: 'รวมทั้งหมด',
    notePh: 'เลขโต๊ะ หรือหมายเหตุ (เช่น หวานน้อย)',
    mSend: 'ส่งผ่าน WhatsApp',
    mClose: 'ปิด',
    addAria: 'เพิ่ม',
    removeAria: 'ลด',
    langAria: 'เลือกภาษา',
    catAria: 'หมวดหมู่เมนู',
    quickAria: 'เมนูลัดข้อมูลร้าน',
    trayAria: 'แถบสรุปรายการสั่ง',
    titleSuffix: 'เมนู QR 4 ภาษา',
    waQuestion: `สวัสดี ${VENUE.name}! ขอสอบถามเกี่ยวกับเมนูหน่อยครับ/ค่ะ`,
    waOrderHead: `สวัสดี ${VENUE.name}! ต้องการสั่ง:`,
    waNoteLabel: 'หมายเหตุ',
    waTotalLabel: 'รวมทั้งหมด',
    waStudio: `สวัสดี Laven! สนใจเมนู QR แบบ ${VENUE.name} สำหรับร้านของฉัน`,
    cats: { all: 'ทั้งหมด', signature: 'ซิกเนเจอร์', noncoffee: 'ชา & มัทฉะ', bakery: 'เบเกอรี่' },
  },
  zh: {
    back: '← 作品集',
    demoTag: '01 / 咖啡馆多语言菜单演示',
    roastPill: '波罗芬高原 1,200M · 自家烘焙',
    heroTagline: '小批次老挝波罗芬高原阿拉比卡、万象椰青浓缩与每日现烤法式黄油可颂。',
    posterStamp: '每日新鲜烘焙',
    receiptStamp: '★ 桌边点单小票 ★',
    wifi: 'WI-FI',
    map: '地图',
    mapSub: '路线导航',
    waSub: '在线点单',
    showStaff: '出示店员',
    waBtn: 'WHATSAPP',
    clear: '清空',
    orderCleared: '已清空点单',
    metaServiceK: '点单方式',
    metaServiceV: '出示店员或 WhatsApp',
    metaPayK: '支付方式',
    metaPayV: 'BCEL One · 现金',
    metaHoursK: '营业时间',
    emptyHint: '点击任意餐品旁的 + 即可开始点单。',
    emptyShort: '点击 + 添加餐品到点单栏',
    itemOne: '件商品',
    itemMany: '件商品',
    copiedPrefix: '已复制 WI-FI: ',
    copyFallbackPrefix: 'WI-FI 密码: ',
    credit: '制作',
    wantThis: '为您的店铺定制同款菜单',
    mTitle: '点单明细',
    mSub: '直接向店员出示，或通过 WhatsApp 发送。',
    mTotal: '合计',
    notePh: '桌号或备注（如：4号桌、少糖）',
    mSend: '通过 WhatsApp 发送',
    mClose: '关闭',
    addAria: '增加',
    removeAria: '减少',
    langAria: '语言切换',
    catAria: '菜单分类',
    quickAria: '门店快捷操作',
    trayAria: '点单汇总栏',
    titleSuffix: '多语言二维码菜单',
    waQuestion: `您好 ${VENUE.name}，我想咨询一下菜单。`,
    waOrderHead: `您好 ${VENUE.name}，我想点单：`,
    waNoteLabel: '备注',
    waTotalLabel: '合计',
    waStudio: `您好 Laven！我对 ${VENUE.name} 同款多语言二维码菜单感兴趣。`,
    cats: { all: '全部', signature: '招牌咖啡', noncoffee: '茶与抹茶', bakery: '烘焙早午餐' },
  },
};

const LAZY_FONTS = {
  th: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600&display=swap',
  zh: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&display=swap',
};
const loadedFontLangs = new Set();

function ensureScriptFont(code) {
  if (!LAZY_FONTS[code] || loadedFontLangs.has(code)) return;
  loadedFontLangs.add(code);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = LAZY_FONTS[code];
  document.head.appendChild(link);
}

function getRate() {
  return typeof window.getExchangeRate === 'function' ? window.getExchangeRate() : 22500;
}

function waLink(msg, phoneOverride) {
  return typeof window.buildWhatsAppLink === 'function'
    ? window.buildWhatsAppLink(msg, phoneOverride)
    : '#';
}

const MENU_BY_ID = new Map(MENU.map((m) => [m.id, m]));
const fmtLak = (n) => `${n.toLocaleString('en-US')} LAK`;
const CART_STORAGE_KEY = 'laven_cafe_cart_v1';

let lang = 'en';
let activeCat = 'all';
const cart = new Map();
let toastTimer = null;
let lastFocusedBeforeModal = null;

function readInitialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && Object.prototype.hasOwnProperty.call(UI, q)) return q;
    const s = sessionStorage.getItem('laven_lang_chosen');
    if (s && Object.prototype.hasOwnProperty.call(UI, s)) return s;
  } catch (_) { /* ignore storage errors */ }
  return 'en';
}

function persistCart() {
  try {
    const items = {};
    for (const [id, qty] of cart.entries()) {
      if (MENU_BY_ID.has(id) && Number.isInteger(qty) && qty > 0) items[id] = qty;
    }
    const note = orderNoteEl ? orderNoteEl.value.slice(0, 120) : '';
    if (Object.keys(items).length === 0 && !note) {
      localStorage.removeItem(CART_STORAGE_KEY);
    } else {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ items, note }));
    }
  } catch (_) { /* private browsing */ }
}

function loadPersistedCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;
    if (parsed.items && typeof parsed.items === 'object') {
      Object.entries(parsed.items).forEach(([id, rawQty]) => {
        const qty = Number(rawQty);
        if (MENU_BY_ID.has(id) && Number.isInteger(qty) && qty >= 1 && qty <= 99) {
          cart.set(id, qty);
        }
      });
    }
    if (typeof parsed.note === 'string') {
      const cleanNote = parsed.note.slice(0, 120);
      orderNoteEl.value = cleanNote;
      folioNoteEl.value = cleanNote;
    }
  } catch (_) { /* ignore corrupted storage */ }
}

// Cache per-item card nodes so +/- taps update in place without wiping DOM or <img> elements
const cardRefs = new Map();

const menuListEl = document.getElementById('menuList');
const catTabsEl = document.getElementById('catTabs');
const orderTrayEl = document.getElementById('orderTray');
const trayEmptyHint = document.getElementById('trayEmptyHint');
const trayFilled = document.getElementById('trayFilled');
const trayActions = document.getElementById('trayActions');
const staffModalEl = document.getElementById('staffModal');
const summaryRowsEl = document.getElementById('summaryRows');
const modalNoteDisplayEl = document.getElementById('modalNoteDisplay');
const orderNoteEl = document.getElementById('orderNote');
const folioRowsEl = document.getElementById('folioRows');
const folioEmptyEl = document.getElementById('folioEmpty');
const folioActiveEl = document.getElementById('folioActive');
const folioClearBtn = document.getElementById('folioClearBtn');
const folioNoteEl = document.getElementById('folioNote');
const showStaffBtn = document.getElementById('showStaffBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

function getCartEntries() {
  const entries = [];
  let count = 0;
  let total = 0;
  for (const [id, qty] of cart.entries()) {
    const item = MENU_BY_ID.get(id);
    if (!item || !Number.isInteger(qty) || qty <= 0) continue;
    const sub = item.price * qty;
    entries.push({ item, qty, sub });
    count += qty;
    total += sub;
  }
  return { entries, count, total };
}

function buildMenuDomOnce() {
  const rate = getRate();
  const frag = document.createDocumentFragment();
  MENU.forEach((item) => {
    const article = document.createElement('article');
    article.className = 'item';

    const photoWrap = document.createElement('div');
    photoWrap.className = 'item-photo';
    const img = document.createElement('img');
    img.src = item.img;
    img.width = 420;
    img.height = 420;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = item.name.en;
    photoWrap.appendChild(img);

    const content = document.createElement('div');
    content.className = 'item-content';

    const catTag = document.createElement('div');
    catTag.className = 'item-cat mono';
    const titleEl = document.createElement('h2');
    titleEl.className = 'item-name';
    const descEl = document.createElement('p');
    descEl.className = 'item-desc';

    const bottom = document.createElement('div');
    bottom.className = 'item-bottom';

    const priceEl = document.createElement('div');
    priceEl.className = 'price';
    priceEl.appendChild(document.createTextNode(fmtLak(item.price)));
    const usdSmall = document.createElement('small');
    usdSmall.textContent = `≈ $${(item.price / rate).toFixed(2)}`;
    priceEl.appendChild(usdSmall);

    const qtyCtrl = document.createElement('div');
    qtyCtrl.className = 'qty-ctrl';

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'qty-btn';
    minusBtn.dataset.id = item.id;
    minusBtn.dataset.delta = '-1';
    minusBtn.textContent = '−';
    minusBtn.hidden = true;

    const numSpan = document.createElement('span');
    numSpan.className = 'qty-num';
    numSpan.hidden = true;

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'qty-btn add';
    plusBtn.dataset.id = item.id;
    plusBtn.dataset.delta = '1';
    plusBtn.textContent = '+';

    qtyCtrl.append(minusBtn, numSpan, plusBtn);
    bottom.append(priceEl, qtyCtrl);
    content.append(catTag, titleEl, descEl, bottom);
    article.append(photoWrap, content);
    frag.appendChild(article);

    cardRefs.set(item.id, { article, img, catTag, titleEl, descEl, minusBtn, numSpan, plusBtn });
  });
  menuListEl.appendChild(frag);
}

function syncCardTextsAndVisibility() {
  const u = UI[lang];
  MENU.forEach((item) => {
    const ref = cardRefs.get(item.id);
    if (!ref) return;
    const nameStr = item.name[lang] || item.name.en;
    ref.catTag.textContent = u.cats[item.cat] || item.cat;
    ref.titleEl.textContent = nameStr;
    ref.descEl.textContent = item.desc[lang] || item.desc.en;
    ref.img.alt = nameStr;
    ref.minusBtn.setAttribute('aria-label', `${u.removeAria} ${nameStr}`);
    ref.plusBtn.setAttribute('aria-label', `${u.addAria} ${nameStr}`);
    ref.article.hidden = activeCat !== 'all' && item.cat !== activeCat;
  });
}

function syncCardQty(id) {
  const ref = cardRefs.get(id);
  if (!ref) return;
  const q = cart.get(id) || 0;
  if (q <= 0 && document.activeElement === ref.minusBtn) {
    ref.plusBtn.focus();
  }
  ref.minusBtn.hidden = q <= 0;
  ref.numSpan.hidden = q <= 0;
  ref.numSpan.textContent = String(q);
}

function buildCategoryTabsOnce() {
  const frag = document.createDocumentFragment();
  Object.keys(UI.en.cats).forEach((key) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab';
    btn.dataset.cat = key;
    frag.appendChild(btn);
  });
  catTabsEl.appendChild(frag);
}

function syncCategoryTabs() {
  const cats = UI[lang].cats;
  catTabsEl.querySelectorAll('.tab').forEach((btn) => {
    const key = btn.dataset.cat;
    const on = activeCat === key;
    btn.textContent = cats[key] || key;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
}

function buildSummaryRowsFragment(entries) {
  const u = UI[lang];
  const frag = document.createDocumentFragment();
  entries.forEach(({ item, qty, sub }) => {
    const row = document.createElement('div');
    row.className = 'summary-row';

    const info = document.createElement('div');
    info.className = 'summary-info';
    const nameStr = item.name[lang] || item.name.en;
    const strong = document.createElement('strong');
    strong.textContent = `${qty}× ${nameStr}`;
    info.appendChild(strong);
    if (lang !== 'lo') {
      info.appendChild(document.createElement('br'));
      const subLo = document.createElement('small');
      subLo.className = 'summary-lo';
      subLo.textContent = item.name.lo;
      info.appendChild(subLo);
    }

    const right = document.createElement('div');
    right.className = 'summary-right';

    const price = document.createElement('span');
    price.className = 'summary-price';
    price.textContent = fmtLak(sub);

    const dec = document.createElement('button');
    dec.type = 'button';
    dec.className = 'mini-qty';
    dec.dataset.id = item.id;
    dec.dataset.delta = '-1';
    dec.textContent = '−';
    dec.setAttribute('aria-label', `${u.removeAria} ${nameStr}`);

    const inc = document.createElement('button');
    inc.type = 'button';
    inc.className = 'mini-qty';
    inc.dataset.id = item.id;
    inc.dataset.delta = '1';
    inc.textContent = '+';
    inc.setAttribute('aria-label', `${u.addAria} ${nameStr}`);

    right.append(price, dec, inc);
    row.append(info, right);
    frag.appendChild(row);
  });
  return frag;
}

function buildOrderText() {
  const u = UI[lang];
  const { entries, total } = getCartEntries();
  const lines = [u.waOrderHead];
  entries.forEach(({ item, qty, sub }) => {
    const primary = item.name[lang] || item.name.en;
    const staffLo = lang !== 'lo' ? ` (${item.name.lo})` : '';
    lines.push(`- ${qty}x ${primary}${staffLo} — ${fmtLak(sub)}`);
  });
  const note = orderNoteEl.value.trim().slice(0, 120);
  if (note) lines.push(`${u.waNoteLabel}: ${note}`);
  lines.push(`${u.waTotalLabel}: ${fmtLak(total)}`);
  return lines.join('\n');
}

function syncModalNoteDisplay() {
  if (!modalNoteDisplayEl) return;
  const note = orderNoteEl.value.trim().slice(0, 120);
  if (!note) {
    modalNoteDisplayEl.hidden = true;
    modalNoteDisplayEl.textContent = '';
    return;
  }
  modalNoteDisplayEl.textContent = `${UI[lang].waNoteLabel}: ${note}`;
  modalNoteDisplayEl.hidden = false;
}

function refreshAllWaOrderLinks() {
  const { count } = getCartEntries();
  const href = count > 0 ? waLink(buildOrderText(), VENUE.whatsappNumber) : '#';
  const modalWa = document.getElementById('modalWaLink');
  const folioWa = document.getElementById('folioWaBtn');
  const trayWa = document.getElementById('waOrderBtn');
  if (modalWa) modalWa.href = href;
  if (folioWa) folioWa.href = href;
  if (trayWa) trayWa.href = href;
  syncModalNoteDisplay();
}

function renderOrderViews() {
  const u = UI[lang];
  const rate = getRate();
  const { entries, count, total } = getCartEntries();

  // Mobile sticky bar (compact empty prompt OR single-line active summary)
  const hasItems = count > 0;
  trayEmptyHint.hidden = hasItems;
  trayFilled.hidden = !hasItems;
  trayActions.hidden = !hasItems;
  const unit = count === 1 ? u.itemOne : u.itemMany;
  document.getElementById('trayCount').textContent = `${count} ${unit}`;
  document.getElementById('trayTotal').textContent = fmtLak(total);
  showStaffBtn.textContent = u.showStaff;
  document.getElementById('waOrderBtn').textContent = u.waBtn;

  // Desktop persistent folio
  folioEmptyEl.hidden = hasItems;
  folioActiveEl.hidden = !hasItems;
  folioClearBtn.hidden = !hasItems;
  if (hasItems) {
    folioRowsEl.textContent = '';
    folioRowsEl.appendChild(buildSummaryRowsFragment(entries));
    document.getElementById('folioTotal').textContent = fmtLak(total);
    document.getElementById('folioUsd').textContent = `≈ $${(total / rate).toFixed(2)} USD`;
  }

  refreshAllWaOrderLinks();

  // Keep Staff Modal live if currently open
  if (staffModalEl.classList.contains('open')) {
    if (!hasItems) {
      closeStaffModal();
    } else {
      summaryRowsEl.textContent = '';
      summaryRowsEl.appendChild(buildSummaryRowsFragment(entries));
      document.getElementById('modalTotal').textContent = fmtLak(total);
      const modalUsdEl = document.getElementById('modalUsd');
      if (modalUsdEl) modalUsdEl.textContent = `≈ $${(total / rate).toFixed(2)} USD`;
    }
  }
}

function updateQty(id, delta) {
  if (!MENU_BY_ID.has(id) || !Number.isInteger(delta)) return;
  const next = Math.max(0, Math.min(99, (cart.get(id) || 0) + delta));
  if (next === 0) cart.delete(id);
  else cart.set(id, next);
  persistCart();
  syncCardQty(id);
  renderOrderViews();
}

function clearCart() {
  const hadItems = cart.size > 0;
  const ids = Array.from(cart.keys());
  cart.clear();
  orderNoteEl.value = '';
  folioNoteEl.value = '';
  persistCart();
  ids.forEach((id) => syncCardQty(id));
  renderOrderViews();
  if (hadItems) showToast(UI[lang].orderCleared);
}

function applyLang(nextLang) {
  lang = Object.prototype.hasOwnProperty.call(UI, nextLang) ? nextLang : 'en';
  ensureScriptFont(lang);
  const u = UI[lang];
  document.documentElement.lang = lang;
  document.title = `${VENUE.name} — ${u.titleSuffix} | ${brandUpper}`;

  document.querySelectorAll('.lang-btn').forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (u[k] !== undefined) el.textContent = u[k];
  });

  const openEl = document.getElementById('ui-open');
  openEl.textContent = '';
  const prefixSpan = document.createElement('span');
  prefixSpan.className = 'hours-prefix';
  prefixSpan.textContent = VENUE.hoursPrefix[lang] || VENUE.hoursPrefix.en;
  openEl.append(prefixSpan, document.createTextNode(VENUE.hoursTime));

  document.getElementById('ui-addr').textContent = VENUE.address[lang] || VENUE.address.en;
  orderNoteEl.placeholder = u.notePh;
  orderNoteEl.setAttribute('aria-label', u.notePh);
  folioNoteEl.placeholder = u.notePh;
  folioNoteEl.setAttribute('aria-label', u.notePh);

  document.getElementById('langPills').setAttribute('aria-label', u.langAria);
  document.getElementById('quickActionsNav').setAttribute('aria-label', u.quickAria);
  catTabsEl.setAttribute('aria-label', u.catAria);
  orderTrayEl.setAttribute('aria-label', u.trayAria);
  document.getElementById('directWaBtn').href = waLink(u.waQuestion, VENUE.whatsappNumber);
  document.getElementById('wantThisWa').href = waLink(u.waStudio);
  const studioLang = lang === 'lo' ? 'lo' : 'en';
  try { sessionStorage.setItem('laven_lang_chosen', studioLang); } catch (_) { /* ignore */ }
  document.querySelectorAll('.back-link, #creditLink').forEach((a) => {
    a.href = `../?lang=${studioLang}`;
  });

  syncCategoryTabs();
  syncCardTextsAndVisibility();
  renderOrderViews();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

async function copyWifiPassword() {
  const pw = VENUE.wifiPassword;
  const u = UI[lang];
  let copied = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(pw);
      copied = true;
    } catch (_) {
      copied = false;
    }
  }
  if (!copied) {
    let ta = null;
    try {
      ta = document.createElement('textarea');
      ta.value = pw;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
    } catch (_) {
      copied = false;
    } finally {
      if (ta) ta.remove();
    }
  }
  showToast((copied ? u.copiedPrefix : u.copyFallbackPrefix) + pw);
}

function openStaffModal() {
  const { entries, count, total } = getCartEntries();
  if (count <= 0) return;

  summaryRowsEl.textContent = '';
  summaryRowsEl.appendChild(buildSummaryRowsFragment(entries));
  document.getElementById('modalTotal').textContent = fmtLak(total);
  const modalUsdEl = document.getElementById('modalUsd');
  if (modalUsdEl) modalUsdEl.textContent = `≈ $${(total / getRate()).toFixed(2)} USD`;
  refreshAllWaOrderLinks();
  lastFocusedBeforeModal = document.activeElement;
  staffModalEl.classList.add('open');
  closeModalBtn.focus();
}

function closeStaffModal() {
  if (!staffModalEl.classList.contains('open')) return;
  staffModalEl.classList.remove('open');
  const canRestore = Boolean(
    lastFocusedBeforeModal &&
    typeof lastFocusedBeforeModal.focus === 'function' &&
    lastFocusedBeforeModal.offsetParent !== null &&
    !lastFocusedBeforeModal.closest('[hidden]')
  );
  if (canRestore) {
    lastFocusedBeforeModal.focus();
    return;
  }
  const fallbackTarget = menuListEl.querySelector('.item:not([hidden]) .qty-btn.add') || catTabsEl.querySelector('.tab.active');
  if (fallbackTarget && typeof fallbackTarget.focus === 'function') {
    fallbackTarget.focus();
  }
}

// --- Delegated Event Listeners (zero inline onclick) ---
catTabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  syncCategoryTabs();
  syncCardTextsAndVisibility();
});

menuListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.qty-btn');
  if (!btn) return;
  updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
});

folioRowsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.mini-qty');
  if (!btn) return;
  updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
});

summaryRowsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.mini-qty');
  if (!btn) return;
  updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
});

document.getElementById('langPills').addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (btn) applyLang(btn.dataset.lang);
});

document.getElementById('copyWifiBtn').addEventListener('click', copyWifiPassword);

orderNoteEl.addEventListener('input', () => {
  folioNoteEl.value = orderNoteEl.value;
  persistCart();
  refreshAllWaOrderLinks();
});
folioNoteEl.addEventListener('input', () => {
  orderNoteEl.value = folioNoteEl.value;
  persistCart();
  refreshAllWaOrderLinks();
});

showStaffBtn.addEventListener('click', openStaffModal);
document.getElementById('folioStaffBtn').addEventListener('click', openStaffModal);
closeModalBtn.addEventListener('click', closeStaffModal);
folioClearBtn.addEventListener('click', clearCart);
document.getElementById('modalClearBtn').addEventListener('click', clearCart);

staffModalEl.addEventListener('click', (e) => {
  if (e.target === staffModalEl) closeStaffModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeStaffModal();
});

function guardEmptyWaClick(e) {
  const { count } = getCartEntries();
  if (count <= 0) {
    e.preventDefault();
    return;
  }
  refreshAllWaOrderLinks();
}
document.getElementById('waOrderBtn').addEventListener('click', guardEmptyWaClick);
document.getElementById('folioWaBtn').addEventListener('click', guardEmptyWaClick);
document.getElementById('modalWaLink').addEventListener('click', guardEmptyWaClick);

// Hydrate static venue/studio labels & initialize UI cleanly before external links
document.getElementById('venueTitle').textContent = VENUE.name;
document.getElementById('wifiDisplay').textContent = VENUE.wifiPassword;
const mapsEl = document.getElementById('mapsLink');
if (mapsEl) {
  const safeMap = typeof window.safeHttpUrl === 'function' ? window.safeHttpUrl(VENUE.mapsUrl) : '';
  if (safeMap) mapsEl.href = safeMap;
}
const cfg = window.STUDIO_CONFIG || {};
const brandUpper = (cfg.brandName || 'Laven').toUpperCase();
document.getElementById('creditLink').textContent = brandUpper;

buildCategoryTabsOnce();
buildMenuDomOnce();
loadPersistedCart();
MENU.forEach((m) => syncCardQty(m.id));
applyLang(readInitialLang());
