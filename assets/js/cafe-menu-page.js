// LAVEN Studio — Mekong Roast: 2-Section Roastery Flagship + 4-Language Digital Table Menu
// Zero 3D/particle bloat, pure CSS scroll-driven presentation, focus-trapped modal, photo-optional resilience.
import {
  attachImageFallback,
  createModalFocusTrap,
  ensureGoogleFont,
  getRate,
  readInitialLang,
  renderEmTuple,
  waLink,
} from './laven-utils.js?v=20261224a';

// ============================================================
// EDIT THIS SINGLE OBJECT TO CLONE FOR ANY VIENTIANE CAFE
// ============================================================
const VENUE = {
  slug: 'mekong-roast',
  name: 'Mekong Roast',
  isDemo: true, // Set false for real client previews to warn if whatsappNumber is blank
  whatsappNumber: '', // Client WhatsApp digits (e.g. '8562055303355'); blank falls back to STUDIO_CONFIG
  wifiPassword: 'Mekong2026',
  mapsUrl: 'https://maps.google.com/?q=Nam+Phou+Vientiane+Laos',
  hoursTime: '07:30–19:00',
};

const MENU = [
  {
    id: 'bolaven-latte',
    cat: 'signature',
    featured: true,
    featureTag: { en: '00 · SIGNATURE POUR', lo: '00 · ເມນູແນະນຳ', th: '00 · ซิกเนเจอร์', zh: '00 · 招牌特调' },
    img: '../assets/cafe/lab-bolaven-latte.webp',
    price: 45000,
    origin: { en: 'BOLAVEN PLATEAU · 1,200M', lo: 'ພູພຽງໂບລະເວນ · 1,200M', th: 'ที่ราบสูงโบลาเวน · 1,200M', zh: '老挝波罗芬高原 · 1,200M' },
    notes: {
      en: ['Caramel Crema', 'Roasted Hazelnut', 'Cold Milk'],
      lo: ['ຄາຣາເມລ', 'ຖົ່ວຄົ້ວຫອມ', 'ນົມສົດເຢັນ'],
      th: ['คาราเมล', 'เฮเซลนัทคั่ว', 'นมสดเย็น'],
      zh: ['焦糖油脂', '烘烤榛果', '冰鲜奶'],
    },
    name: { en: 'Bolaven Iced Latte', lo: 'ລາເຕ້ເຢັນໂບລະເວນ', th: 'ลาเต้เย็นโบลาเวน', zh: '波罗芬冰拿铁' },
    desc: {
      en: 'Single-origin Bolaven highland Arabica double shot poured over crystal ice and chilled farm milk.',
      lo: 'ກາເຟອາຣາບິກ້າໂບລະເວນຄົ້ວສົດ 2 ຊັອດ ເທລົງນົມສົດເຢັນ ຫອມເຂັ້ມລົງໂຕ.',
      th: 'กาแฟอาราบิก้าโบลาเวน ดับเบิลช็อตคั่วสด ราดบนนมสดเย็น หอมเข้มลงตัว',
      zh: '老挝波罗芬高原单品双份浓缩，注入冰镇鲜奶，焦糖香气绵密顺滑。',
    },
  },
  {
    id: 'coconut-espresso',
    cat: 'signature',
    img: '../assets/cafe/lab-coconut-espresso.webp',
    price: 52000,
    origin: { en: 'VIENTIANE TROPICAL · FRESH PRESS', lo: 'ໝາກພ້າວອ່ອນສົດ · ວຽງຈັນ', th: 'มะพร้าวอ่อนสด · เวียงจันทน์', zh: '万象鲜椰 · 现榨基底' },
    notes: {
      en: ['Young Coconut', 'Dark Crema', 'Crisp Finish'],
      lo: ['ນ້ຳໝາກພ້າວສົດ', 'ຄຣີມມ້າເຂັ້ມ', 'ສົດຊື່ນ'],
      th: ['น้ำมะพร้าวสด', 'ครีม่าเข้ม', 'สดชื่น'],
      zh: ['清甜嫩椰青', '深烘浓缩', '清爽回甘'],
    },
    name: { en: 'Coconut Espresso', lo: 'ເອສເປຣສໂຊນ້ຳໝາກພ້າວ', th: 'เอสเปรสโซมะพร้าวสด', zh: '万象椰青浓缩' },
    desc: {
      en: 'Naturally sweet young coconut water cleanly layered beneath a dark velvety Lao espresso float.',
      lo: 'ນ້ຳໝາກພ້າວອ່ອນສົດຫວານທຳມະຊາດ ທັອບດ້ວຍຊັອດເອສເປຣສໂຊຄົ້ວເຂັ້ມ.',
      th: 'น้ำมะพร้าวอ่อนสดหวานธรรมชาติ ท็อปด้วยเอสเปรสโซคั่วเข้ม',
      zh: '天然清甜嫩椰子水打底，顶部轻浮深烘浓缩咖啡，层次分明。',
    },
  },
  {
    id: 'lao-dirty',
    cat: 'signature',
    img: '../assets/cafe/lab-dirty-bolaven.webp',
    price: 48000,
    origin: { en: 'NO ICE · HOT RISTRETTO OVER CREAM', lo: 'ບໍ່ໃສ່ນ້ຳກ້ອນ · ຊັອດຮ້ອນເທິງນົມເຢັນ', th: 'ไม่ใส่น้ำแข็ง · ช็อตร้อนบนนมเย็นจัด', zh: '不加冰 · 热精萃配冰镇厚乳' },
    notes: {
      en: ['Dark Cacao', 'Velvet Cream', 'Copper Ristretto'],
      lo: ['ດາກໂກໂກ້', 'ນົມເຢັນເຂັ້ມຂຸ້ນ', 'ຣິສເຕຣດໂຕ'],
      th: ['ดาร์กโกโก้', 'นมเย็นเข้มข้น', 'ริสเทรตโต'],
      zh: ['黑可可', '冰镇丝绒乳', '浓萃咖啡'],
    },
    name: { en: 'Dirty Bolaven', lo: 'ເດີຕີ້ໂບລະເວນ', th: 'เดอร์ตี้ โบลาเวน', zh: '波罗芬 Dirty' },
    desc: {
      en: 'Chilled velvet milk beneath hot ristretto espresso blooming downward in marbled copper ribbons.',
      lo: 'ນົມເຢັນຈັດ ລາດດ້ວຍຊັອດກາເຟຮ້ອນເຂັ້ມຂຸ້ນໃສ່ດ້ານເທິງ (ເສີບແບບບໍ່ໃສ່ນ້ຳກ້ອນ).',
      th: 'นมเย็นจัด ราดด้วยช็อตเอสเปรสโซร้อนเข้มข้น เสิร์ฟแบบไม่ใส่น้ำแข็ง',
      zh: '零度冰镇厚乳配热精萃浓缩，大理石纹缓慢下沉，第一口冰火交融。',
    },
  },
  {
    id: 'uji-matcha',
    cat: 'noncoffee',
    featured: true,
    featureTag: { en: '01 · KYOTO CEREMONIAL', lo: '01 · ມັດຊະແທ້ຍີ່ປຸ່ນ', th: '01 · มัทฉะเกรดพิธีการ', zh: '01 · 宇治仪式抹茶' },
    img: '../assets/cafe/lab-uji-matcha.webp',
    price: 55000,
    origin: { en: 'UJI, KYOTO · FIRST HARVEST', lo: 'ອຸຈິ, ກຽວໂຕ · ມັດຊະເກຣດພິທີການ', th: 'อุจิ เกียวโต · มัทฉะเกรดพิธีการ', zh: '日本宇治 · 一番茶仪式级' },
    notes: {
      en: ['Umami Jade', 'Bamboo Whisked', 'Fresh or Oat'],
      lo: ['ອູມາມິແທ້', 'ຕີສົດດ້ວຍແປງໄມ້ໄຜ່', 'ນົມສົດ ຫຼື ໂອ໊ດ'],
      th: ['อูมามิแท้', 'ตีสดทุกแก้ว', 'นมสดหรือนมโอ๊ต'],
      zh: ['鲜爽海苔韵', '现点手刷', '可选燕麦奶'],
    },
    name: { en: 'Ceremonial Uji Matcha', lo: 'ມັດຊະລາເຕ້ເຢັນ', th: 'มัทฉะลาเต้เย็น', zh: '冰宇治抹茶拿铁' },
    desc: {
      en: 'Stone-ground Kyoto Uji matcha whisked to order and poured in emerald clouds over fresh or oat milk.',
      lo: 'ຜົງມັດຊະແທ້ຈາກຍີ່ປຸ່ນ ຕີສົດກັບນົມສົດ ຫຼື ນົມໂອ໊ດ ຫອມລະມຸນບໍ່ຝາດ.',
      th: 'มัทฉะแท้จากญี่ปุ่น ตีสดกับนมสดหรือนมโอ๊ต หอมละมุนไม่ฝาด',
      zh: '日本京都宇治石磨抹茶现点手刷，翡翠茶云缓缓坠入鲜奶或燕麦奶。',
    },
  },
  {
    id: 'passion-soda',
    cat: 'noncoffee',
    img: '../assets/cafe/lab-passion-soda.webp',
    price: 38000,
    origin: { en: 'LAO FOREST HONEY · SPARKLING', lo: 'ນ້ຳເຜິ້ງປ່າລາວ · ໂຊດາສົດຊື່ນ', th: 'น้ำผึ้งป่าลาว · โซดาสดชื่น', zh: '老挝森林蜂蜜 · 鲜果气泡' },
    notes: {
      en: ['Fresh Passionfruit', 'Wild Honey', 'Garden Mint'],
      lo: ['ໝາກໜອດສົດ', 'ນ້ຳເຜິ້ງປ່າ', 'ໃບສະລະແໜ່'],
      th: ['เสาวรสสด', 'น้ำผึ้งป่า', 'ใบสะระแหน่'],
      zh: ['鲜百香果', '野生蜂蜜', '鲜薄荷叶'],
    },
    name: { en: 'Passionfruit Honey Fizz', lo: 'ໝາກໜອດນ້ຳເຜິ້ງໂຊດາ', th: 'เสาวรสน้ำผึ้งโซดา', zh: '百香果蜂蜜气泡水' },
    desc: {
      en: 'Sun-ripened Lao passionfruit, wild forest honey, crushed mint, and crisp chilled sparkling water.',
      lo: 'ໝາກໜອດສົດປັ່ນຄູ່ນ້ຳເຜິ້ງປ່າ, ໃບສະລະແໜ່ ແລະ ໂຊດາເຢັນຊື່ນໃຈ.',
      th: 'เสาวรสสด น้ำผึ้งป่า ใบสะระแหน่ และโซดาเย็นสดชื่น',
      zh: '本地鲜百香果与老挝森林野生蜂蜜调制，注入冰爽气泡水与鲜薄荷。',
    },
  },
  {
    id: 'butter-croissant',
    cat: 'bakery',
    featured: true,
    featureTag: { en: '02 · MORNING VIENNOISERIE', lo: '02 · ອົບສົດທຸກເຊົ້າ', th: '02 · เบเกอรี่อบสด', zh: '02 · 每日现烤烘焙' },
    img: '../assets/cafe/lab-butter-croissant.webp',
    price: 42000,
    origin: { en: 'FRENCH AOP BUTTER · 06:30 DAILY', lo: 'ເນີຍຝຣັ່ງ AOP · ອົບສົດ 06:30', th: 'เนยฝรั่งเศส AOP · อบสดทุก 06:30', zh: '法国 AOP 黄油 · 每日 06:30 现烤' },
    notes: {
      en: ['27 Flaky Layers', 'Cultured Butter', 'Warm Crust'],
      lo: ['ກອບນອກນຸ້ມໃນ', 'ຫອມເນີຍແທ້', 'ອົບສົດທຸກເຊົ້າ'],
      th: ['กรอบนอกนุ่มใน', 'หอมเนยแท้', 'อบสดทุกเช้า'],
      zh: ['酥脆千层', '法式发酵黄油', '出炉余温'],
    },
    name: { en: 'French Butter Croissant', lo: 'ຄຣົວຊອງເນີຍຝຣັ່ງ', th: 'ครัวซองต์เนยฝรั่งเศส', zh: '法式黄油可颂' },
    desc: {
      en: 'Hand-laminated every morning with French AOP cultured butter until deeply caramelized and honeycombed.',
      lo: 'ອົບສົດໃໝ່ທຸກເຊົ້າດ້ວຍເນີຍຝຣັ່ງແທ້ ກອບນອກນຸ້ມໃນ ຫອມກິ່ນເນີຍ.',
      th: 'อบสดใหม่ทุกเช้าด้วยเนยฝรั่งเศสแท้ กรอบนอกนุ่มใน หอมเนย',
      zh: '每日清晨手工开酥，甄选法国 AOP 发酵黄油烘烤至金黄酥脆。',
    },
  },
  {
    id: 'avo-sourdough',
    cat: 'bakery',
    img: '../assets/cafe/lab-avo-sourdough.webp',
    price: 78000,
    origin: { en: 'ALL-DAY BRUNCH · 36H SOURDOUGH', lo: 'ອາຫານເຊົ້າຕະຫຼອດມື້ · ຊາວໂດ 36 ຊມ.', th: 'บรันช์ตลอดวัน · ซาวโดว์ 36 ชม.', zh: '全天早午餐 · 36 小时酸包' },
    notes: {
      en: ['Lao Avocado', 'Two Poached Eggs', 'Chili Oil'],
      lo: ['ອາໂວກາໂດສົດ', 'ໄຂ່ດາວນ້ຳ 2 ໜ່ວຍ', 'ເຂົ້າຈີ່ຊາວໂດ'],
      th: ['อะโวคาโดสด', 'ไข่โพช 2 ฟอง', 'ซาวโดว์โฮมเมด'],
      zh: ['老挝鲜牛油果', '双水波蛋', '初榨橄榄油'],
    },
    name: { en: 'Avocado Sourdough', lo: 'ເຂົ້າຈີ່ອາໂວກາໂດໄຂ່ດາວນ້ຳ', th: 'ซาวโดว์อะโวคาโดไข่ลวก', zh: '牛油果水波蛋酸面包' },
    desc: {
      en: 'Blistered country sourdough topped with smashed Lao avocado, two glossy poached eggs, and sea salt.',
      lo: 'ເຂົ້າຈີ່ຊາວໂດອົບກອບ, ອາໂວກາໂດສົດ ແລະ ໄຂ່ດາວນ້ຳ 2 ໜ່ວຍ.',
      th: 'ซาวโดว์โฮมเมด อะโวคาโดสด และไข่โพช 2 ฟอง',
      zh: '手作天然酵母酸面包配绵密老挝牛油果与两颗流心水波蛋。',
    },
  },
];

const UI = {
  en: {
    back: '← Portfolio',
    secStory: '01 · Roastery',
    secMenu: '02 · Digital Menu',
    heroKicker: `SETTHATHIRATH RD · OPEN DAILY ${VENUE.hoursTime}`,
    heroTitle: ['Bolaven Craft, ', 'Poured Fresh', '.'],
    heroSub: 'Single-origin 1,200m Bolaven Plateau Arabica, Kyoto Uji ceremonial matcha, and warm French AOP butter croissants in the heart of Chanthabouly. Order effortlessly in 4 languages.',
    heroCta1: 'Open Digital Menu ↓',
    heroCta2: `Copy Wi-Fi · ${VENUE.wifiPassword}`,
    f1k: 'BOLAVEN PLATEAU · 1,200M',
    f1v: 'Small-batch Lao Arabica roasted fresh weekly',
    wifiCardTitle: `WI-FI · ${VENUE.wifiPassword.toUpperCase()}`,
    f2v: 'Tap once to copy fast cafe Wi-Fi password',
    f3k: 'SETTHATHIRATH RD · MAPS ↗',
    f3v: `Open daily ${VENUE.hoursTime} · BCEL One & Cash`,
    sigK: 'HOUSE SIGNATURES',
    sigT: 'Crafted to order every morning.',
    sigNote: 'MEKONG ROAST · CHANTHABOULY, VIENTIANE',
    quickAdd: '+ Add',
    addedToast: 'ADDED TO ORDER: ',
    menuPartK: 'SECTION 02 · INTERACTIVE TABLE MENU',
    menuPartT: 'Scan, tap & order in four languages.',
    menuPartP: 'Build your table order below — show the bilingual ticket to staff or send straight to our barista via WhatsApp.',
    zeroApp: 'ZERO APP REQUIRED',
    catEmpty: 'No items available in this category yet.',
    waSub: 'WhatsApp Barista ↗',
    showStaff: 'Show Staff',
    waBtn: 'WhatsApp',
    clear: 'Clear',
    orderCleared: 'ORDER CLEARED',
    metaServiceK: 'TABLE SERVICE',
    metaServiceV: 'Show Staff or WhatsApp',
    metaPayK: 'PAYMENT',
    metaPayV: 'BCEL One · Cash',
    metaHoursK: 'HOURS',
    metaDirectK: 'DIRECT CHAT',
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
    mSend: 'Send via WhatsApp ↗',
    mClose: 'Close',
    addAria: 'Add',
    removeAria: 'Remove',
    langAria: 'Language switcher',
    catAria: 'Menu categories',
    trayAria: 'Order summary bar',
    titleSuffix: 'Roastery & 4-Language QR Menu',
    waQuestion: `Hi ${VENUE.name}! I have a question about your menu.`,
    waOrderHead: `Hello ${VENUE.name}! I'd like to order:`,
    waNoteLabel: 'Note',
    waTotalLabel: 'Total',
    waStudio: `Hi Laven! I saw your ${VENUE.name} roastery & 4-language cafe menu and want one for my cafe.`,
    cats: { all: 'All', signature: 'Signature', noncoffee: 'Tea & Matcha', bakery: 'Bakery' },
  },
  lo: {
    back: '← ໜ້າຫຼັກ',
    secStory: '01 · ໂຮງຄົ້ວກາເຟ',
    secMenu: '02 · ເມນູສັ່ງຢູ່ໂຕະ',
    heroKicker: `ຖະໜົນເສດຖາທິລາດ · ເປີດທຸກມື້ ${VENUE.hoursTime}`,
    heroTitle: ['ກາເຟໂບລະເວນ ', 'ຄົ້ວສົດທຸກເຊົ້າ', ''],
    heroSub: 'ອາຣາບິກ້າພູພຽງໂບລະເວນ 1,200 ແມັດ, ມັດຊະອຸຈິແທ້ຈາກກຽວໂຕ ແລະ ຄຣົວຊອງເນີຍຝຣັ່ງອົບສົດໃຈກາງຈັນທະບູລີ — ກົດສັ່ງໄດ້ງ່າຍໆ 4 ພາສາ.',
    heroCta1: 'ເປີດເມນູສັ່ງອາຫານ ↓',
    heroCta2: `ກັອບ Wi-Fi · ${VENUE.wifiPassword}`,
    f1k: 'ພູພຽງໂບລະເວນ · 1,200M',
    f1v: 'ກາເຟອາຣາບິກ້າລາວຄົ້ວສົດໃໝ່ທຸກອາທິດ',
    wifiCardTitle: `WI-FI · ${VENUE.wifiPassword.toUpperCase()}`,
    f2v: 'ແຕະຄັ້ງດຽວເພື່ອກັອບລະຫັດ Wi-Fi ຂອງຮ້ານ',
    f3k: 'ຖະໜົນເສດຖາທິລາດ · ແຜນທີ່ ↗',
    f3v: `ເປີດທຸກມື້ ${VENUE.hoursTime} · BCEL One & ເງິນສົດ`,
    sigK: 'ເມນູແນະນຳປະຈຳຮ້ານ',
    sigT: 'ຊົງສົດ ແລະ ອົບໃໝ່ທຸກເຊົ້າ.',
    sigNote: 'MEKONG ROAST · ຈັນທະບູລີ, ວຽງຈັນ',
    quickAdd: '+ ເພີ່ມ',
    addedToast: 'ເພີ່ມໃສ່ອໍເດີ້ແລ້ວ: ',
    menuPartK: 'ສ່ວນທີ 02 · ເມນູ QR 4 ພາສາ',
    menuPartT: 'ສະແກນ, ກົດເລືອກ ແລະ ສັ່ງໄດ້ທັນທີ.',
    menuPartP: 'ເລືອກລາຍການດ້ານລຸ່ມ — ຍື່ນໜ້າຈໍໃຫ້ພະນັກງານເບິ່ງ ຫຼື ກົດສົ່ງເຂົ້າ WhatsApp ຂອງບາຣິສຕ້າໄດ້ເລີຍ.',
    zeroApp: 'ບໍ່ຕ້ອງໂຫຼດແອັບ',
    catEmpty: 'ຍັງບໍ່ມີລາຍການໃນໝວດນີ້.',
    waSub: 'ແຊັດຫາບາຣິສຕ້າ ↗',
    showStaff: 'ຍື່ນໃຫ້ພະນັກງານ',
    waBtn: 'WHATSAPP',
    clear: 'ລ້າງລາຍການ',
    orderCleared: 'ລ້າງລາຍການສັ່ງແລ້ວ',
    metaServiceK: 'ສັ່ງຢູ່ໂຕະ',
    metaServiceV: 'ຍື່ນໃຫ້ພະນັກງານ ຫຼື WhatsApp',
    metaPayK: 'ຊ່ອງທາງຊຳລະ',
    metaPayV: 'BCEL One · ເງິນສົດ',
    metaHoursK: 'ເວລາເປີດ',
    metaDirectK: 'ຕິດຕໍ່ໂດຍຕົງ',
    emptyHint: 'ກົດ + ເທິງເມນູເພື່ອເລືອກລາຍການສັ່ງ.',
    emptyShort: 'ກົດ + ເລືອກເມນູໃສ່ລາຍການສັ່ງ',
    itemOne: 'ລາຍການ',
    itemMany: 'ລາຍການ',
    copiedPrefix: 'ກັອບລະຫັດ WI-FI ແລ້ວ: ',
    copyFallbackPrefix: 'ລະຫັດ WI-FI: ',
    credit: 'ອອກແບບໂດຍ',
    wantThis: 'ສ້າງເວັບ & ເມນູແບບນີ້ໃຫ້ຄາເຟ່ຂອງທ່ານ',
    mTitle: 'ລາຍການທີ່ເລືອກ',
    mSub: 'ຍື່ນໜ້າຈໍນີ້ໃຫ້ພະນັກງານເບິ່ງ ຫຼື ກົດສົ່ງຜ່ານ WhatsApp.',
    mTotal: 'ລວມທັງໝົດ',
    notePh: 'ເບີໂຕະ ຫຼື ໝາຍເຫດ (ເຊັ່ນ: ຫວານໜ້ອຍ)',
    mSend: 'ສົ່ງຜ່ານ WhatsApp ↗',
    mClose: 'ປິດ',
    addAria: 'ເພີ່ມ',
    removeAria: 'ຫຼຸດ',
    langAria: 'ເລືອກພາສາ',
    catAria: 'ໝວດເມນູ',
    trayAria: 'ແຖບສະຫຼຸບລາຍການສັ່ງ',
    titleSuffix: 'ໂຮງຄົ້ວກາເຟ & ເມນູ QR 4 ພາສາ',
    waQuestion: `ສະບາຍດີ ${VENUE.name}! ຂໍຖາມກ່ຽວກັບເມນູແດ່.`,
    waOrderHead: `ສະບາຍດີ ${VENUE.name}! ຢາກສັ່ງ:`,
    waNoteLabel: 'ໝາຍເຫດ',
    waTotalLabel: 'ລວມທັງໝົດ',
    waStudio: `ສະບາຍດີ Laven! ເຫັນຕົວຢ່າງເວັບ & ເມນູຄາເຟ່ຂອງ ${VENUE.name} ແລ້ວ ສົນໃຈຢາກເຮັດໃຫ້ຮ້ານ.`,
    cats: { all: 'ທັງໝົດ', signature: 'ກາເຟແນະນຳ', noncoffee: 'ຊາ & ມັດຊະ', bakery: 'ເບເກີຣີ' },
  },
  th: {
    back: '← หน้าหลัก',
    secStory: '01 · โรงคั่ว',
    secMenu: '02 · เมนูสั่งที่โต๊ะ',
    heroKicker: `ถนนเศรษฐาธิราช · เปิดทุกวัน ${VENUE.hoursTime}`,
    heroTitle: ['กาแฟโบลาเวน ', 'คั่วสดทุกเช้า', ''],
    heroSub: 'อาราบิก้าที่ราบสูงโบลาเวน 1,200 ม. มัทฉะอุจิแท้จากเกียวโต และครัวซองต์เนยฝรั่งเศส AOP อบสดใจกลางจันทบุรี สั่งง่ายได้ 4 ภาษา',
    heroCta1: 'เปิดเมนูดิจิทัล ↓',
    heroCta2: `คัดลอก Wi-Fi · ${VENUE.wifiPassword}`,
    f1k: 'ที่ราบสูงโบลาเวน · 1,200M',
    f1v: 'กาแฟอาราบิก้าลาวคั่วสดใหม่ทุกสัปดาห์',
    wifiCardTitle: `WI-FI · ${VENUE.wifiPassword.toUpperCase()}`,
    f2v: 'แตะครั้งเดียวเพื่อคัดลอกรหัส Wi-Fi ของร้าน',
    f3k: 'ถนนเศรษฐาธิราช · แผนที่ ↗',
    f3v: `เปิดทุกวัน ${VENUE.hoursTime} · BCEL One & เงินสด`,
    sigK: 'เมนูซิกเนเจอร์ประจำร้าน',
    sigT: 'ชงสดและอบใหม่ทุกเช้า.',
    sigNote: 'MEKONG ROAST · จันทบุรี เวียงจันทน์',
    quickAdd: '+ เพิ่ม',
    addedToast: 'เพิ่มลงรายการแล้ว: ',
    menuPartK: 'ส่วนที่ 02 · เมนู QR 4 ภาษา',
    menuPartT: 'สแกน แตะเลือก และสั่งได้ทันที.',
    menuPartP: 'เลือกรายการด้านล่าง แสดงหน้าจอให้พนักงาน หรือส่งตรงถึงบาริสต้าผ่าน WhatsApp',
    zeroApp: 'ไม่ต้องโหลดแอป',
    catEmpty: 'ยังไม่มีรายการในหมวดนี้',
    waSub: 'แชตหาบาริสต้า ↗',
    showStaff: 'ให้พนักงาน',
    waBtn: 'WHATSAPP',
    clear: 'ล้างรายการ',
    orderCleared: 'ล้างรายการสั่งแล้ว',
    metaServiceK: 'บริการที่โต๊ะ',
    metaServiceV: 'แสดงพนักงาน หรือ WhatsApp',
    metaPayK: 'การชำระเงิน',
    metaPayV: 'BCEL One · เงินสด',
    metaHoursK: 'เวลาเปิด',
    metaDirectK: 'ติดต่อโดยตรง',
    emptyHint: 'แตะ + ที่เมนูเพื่อสร้างรายการสั่งของคุณ',
    emptyShort: 'แตะ + ที่เมนูเพื่อเริ่มสั่ง',
    itemOne: 'รายการ',
    itemMany: 'รายการ',
    copiedPrefix: 'คัดลอก WI-FI แล้ว: ',
    copyFallbackPrefix: 'รหัส WI-FI: ',
    credit: 'สร้างโดย',
    wantThis: 'สนใจเว็บและเมนูแบบนี้สำหรับร้านของคุณ',
    mTitle: 'สรุปรายการสั่ง',
    mSub: 'แสดงหน้าจอนี้ให้พนักงาน หรือส่งผ่าน WhatsApp',
    mTotal: 'รวมทั้งหมด',
    notePh: 'เลขโต๊ะ หรือหมายเหตุ (เช่น หวานน้อย)',
    mSend: 'ส่งผ่าน WhatsApp ↗',
    mClose: 'ปิด',
    addAria: 'เพิ่ม',
    removeAria: 'ลด',
    langAria: 'เลือกภาษา',
    catAria: 'หมวดหมู่เมนู',
    trayAria: 'แถบสรุปรายการสั่ง',
    titleSuffix: 'โรงคั่ว & เมนู QR 4 ภาษา',
    waQuestion: `สวัสดี ${VENUE.name}! ขอสอบถามเกี่ยวกับเมนูหน่อยครับ/ค่ะ`,
    waOrderHead: `สวัสดี ${VENUE.name}! ต้องการสั่ง:`,
    waNoteLabel: 'หมายเหตุ',
    waTotalLabel: 'รวมทั้งหมด',
    waStudio: `สวัสดี Laven! สนใจเว็บและเมนูคาเฟ่แบบ ${VENUE.name} สำหรับร้านของฉัน`,
    cats: { all: 'ทั้งหมด', signature: 'ซิกเนเจอร์', noncoffee: 'ชา & มัทฉะ', bakery: 'เบเกอรี่' },
  },
  zh: {
    back: '← 作品集',
    secStory: '01 · 烘焙品牌馆',
    secMenu: '02 · 扫码点单',
    heroKicker: `万象赛塔提拉路 · 每日营业 ${VENUE.hoursTime}`,
    heroTitle: ['波罗芬高原', '鲜烘匠心风味', ''],
    heroSub: '甄选海拔 1,200 米老挝波罗芬单品阿拉比卡、京都宇治仪式抹茶与每日现烤法国 AOP 黄油可颂，支持四国语言即时点单。',
    heroCta1: '进入点单菜单 ↓',
    heroCta2: `复制 Wi-Fi · ${VENUE.wifiPassword}`,
    f1k: '波罗芬高原 · 1,200M',
    f1v: '万象本地小批量新鲜烘焙单品豆',
    wifiCardTitle: `WI-FI · ${VENUE.wifiPassword.toUpperCase()}`,
    f2v: '轻点一键复制门店高速 Wi-Fi 密码',
    f3k: '赛塔提拉路 · 导航 ↗',
    f3v: `每日 ${VENUE.hoursTime} · 支持 BCEL One 及现金`,
    sigK: '主理人招牌推荐',
    sigT: '每日清晨现萃现烤。',
    sigNote: 'MEKONG ROAST · 万象占塔布里区',
    quickAdd: '+ 加入',
    addedToast: '已加入点单：',
    menuPartK: '第 02 部分 · 四语互动餐桌菜单',
    menuPartT: '扫码轻点，四国语言轻松点单。',
    menuPartP: '在下方挑选饮品与烘焙，可直接向店员出示双语清单，或一键通过 WhatsApp 发送至吧台。',
    zeroApp: '无需下载 App',
    catEmpty: '该分类暂无餐品。',
    waSub: 'WhatsApp 联系吧台 ↗',
    showStaff: '出示店员',
    waBtn: 'WHATSAPP',
    clear: '清空',
    orderCleared: '已清空点单',
    metaServiceK: '点单方式',
    metaServiceV: '出示店员或 WhatsApp',
    metaPayK: '支付方式',
    metaPayV: 'BCEL One · 现金',
    metaHoursK: '营业时间',
    metaDirectK: '在线咨询',
    emptyHint: '点击任意餐品旁的 + 即可开始点单。',
    emptyShort: '点击 + 添加餐品到点单栏',
    itemOne: '件商品',
    itemMany: '件商品',
    copiedPrefix: '已复制 WI-FI: ',
    copyFallbackPrefix: 'WI-FI 密码: ',
    credit: '制作',
    wantThis: '为您的咖啡馆定制同款官网与菜单',
    mTitle: '点单明细',
    mSub: '直接向店员出示，或通过 WhatsApp 发送。',
    mTotal: '合计',
    notePh: '桌号或备注（如：4号桌、少糖）',
    mSend: '通过 WhatsApp 发送 ↗',
    mClose: '关闭',
    addAria: '增加',
    removeAria: '减少',
    langAria: '语言切换',
    catAria: '菜单分类',
    trayAria: '点单汇总栏',
    titleSuffix: '精品烘焙馆 & 四语扫码菜单',
    waQuestion: `您好 ${VENUE.name}，我想咨询一下菜单。`,
    waOrderHead: `您好 ${VENUE.name}，我想点单：`,
    waNoteLabel: '备注',
    waTotalLabel: '合计',
    waStudio: `您好 Laven！我对 ${VENUE.name} 同款品牌官网与四语交互菜单感兴趣。`,
    cats: { all: '全部', signature: '招牌咖啡', noncoffee: '茶与抹茶', bakery: '烘焙早午餐' },
  },
};

const LAZY_FONTS = {
  th: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600&display=swap',
  zh: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&display=swap',
};

if (!VENUE.isDemo && !VENUE.whatsappNumber) {
  console.warn(`[LAVEN] VENUE.whatsappNumber is empty for "${VENUE.name}" — orders will fall back to STUDIO_CONFIG.`);
}

const MENU_BY_ID = new Map(MENU.map((m) => [m.id, m]));
const fmtLak = (n) => `${n.toLocaleString('en-US')} LAK`;
const CART_STORAGE_KEY = `laven_cafe_cart_${VENUE.slug || 'default'}_v1`;

let lang = 'en';
let activeCat = 'all';
const cart = new Map();
let toastTimer = null;

const cardRefs = new Map();
const sigRefs = new Map();

const pageLayerEl = document.getElementById('pageLayer');
const signatureGridEl = document.getElementById('signatureGrid');
const menuListEl = document.getElementById('menuList');
const menuEmptyEl = document.getElementById('menuEmpty');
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
const headerBagBtn = document.getElementById('headerBagBtn');
const headerBagLabel = document.getElementById('headerBagLabel');

const modalFocusTrap = createModalFocusTrap(staffModalEl, [pageLayerEl, orderTrayEl]);

function getFallbackLabel(item) {
  const en = (item.name && item.name.en) || 'ITEM';
  return en.split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase() || 'MR';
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
  } catch (_) { /* ignore */ }
}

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

function buildSignaturesOnce() {
  const frag = document.createDocumentFragment();
  const featuredItems = MENU.filter((m) => m.featured);
  featuredItems.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = idx === 0 ? 'sig-card feature sd-reveal' : 'sig-card sd-reveal';

    const photo = document.createElement('div');
    photo.className = 'sig-photo';
    photo.dataset.fallbackLabel = getFallbackLabel(item);
    if (item.img) {
      const img = document.createElement('img');
      img.src = item.img;
      img.width = 768;
      img.height = 576;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = item.name.en;
      attachImageFallback(img, photo);
      photo.appendChild(img);
    } else {
      photo.classList.add('is-img-fallback');
    }

    const meta = document.createElement('div');
    meta.className = 'sig-meta mono';
    const title = document.createElement('h3');
    title.className = 'serif';
    const desc = document.createElement('p');

    const foot = document.createElement('div');
    foot.className = 'sig-foot';
    const price = document.createElement('span');
    price.className = 'sig-price mono';
    price.textContent = fmtLak(item.price);
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'sig-add-btn mono';
    addBtn.dataset.quickAdd = item.id;
    foot.append(price, addBtn);

    card.append(photo, meta, title, desc, foot);
    frag.appendChild(card);
    sigRefs.set(item.id, { meta, title, desc, addBtn });
  });
  signatureGridEl.appendChild(frag);
}

function syncSignatures() {
  const u = UI[lang];
  MENU.filter((m) => m.featured).forEach((item) => {
    const ref = sigRefs.get(item.id);
    if (!ref) return;
    const q = cart.get(item.id) || 0;
    ref.meta.textContent = (item.featureTag && (item.featureTag[lang] || item.featureTag.en)) || '';
    ref.title.textContent = item.name[lang] || item.name.en;
    ref.desc.textContent = item.desc[lang] || item.desc.en;
    ref.addBtn.textContent = q > 0 ? `${u.quickAdd} (${q})` : u.quickAdd;
  });
}

function buildMenuDomOnce() {
  const rate = getRate();
  const frag = document.createDocumentFragment();
  MENU.forEach((item) => {
    const article = document.createElement('article');
    article.className = item.img ? 'item' : 'item no-photo';
    article.dataset.id = item.id;

    let img = null;
    if (item.img) {
      const photoWrap = document.createElement('div');
      photoWrap.className = 'item-photo';
      photoWrap.dataset.fallbackLabel = getFallbackLabel(item);
      img = document.createElement('img');
      img.src = item.img;
      img.width = 176;
      img.height = 176;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = item.name.en;
      attachImageFallback(img, photoWrap);
      photoWrap.appendChild(img);
      article.appendChild(photoWrap);
    }

    const content = document.createElement('div');
    content.className = 'item-content';
    const originEl = document.createElement('div');
    originEl.className = 'item-origin mono';
    const titleEl = document.createElement('h3');
    titleEl.className = 'item-name serif';
    const subLoEl = document.createElement('div');
    subLoEl.className = 'item-sub-lo';
    const descEl = document.createElement('p');
    descEl.className = 'item-desc';
    const notesEl = document.createElement('div');
    notesEl.className = 'notes-row mono';
    content.append(originEl, titleEl, subLoEl, descEl, notesEl);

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
    article.append(content, bottom);
    frag.appendChild(article);

    cardRefs.set(item.id, { article, img, originEl, titleEl, subLoEl, descEl, notesEl, minusBtn, numSpan, plusBtn });
  });
  menuListEl.appendChild(frag);
}

function syncCardTextsAndVisibility() {
  const u = UI[lang];
  let visibleCount = 0;
  MENU.forEach((item) => {
    const nameStr = item.name[lang] || item.name.en;
    const isHidden = activeCat !== 'all' && item.cat !== activeCat;
    if (!isHidden) visibleCount++;

    const ref = cardRefs.get(item.id);
    if (ref) {
      ref.originEl.textContent = `${u.cats[item.cat] || item.cat} · ${item.origin[lang] || item.origin.en}`;
      ref.titleEl.textContent = nameStr;
      ref.subLoEl.textContent = lang === 'lo' ? item.name.en : item.name.lo;
      ref.descEl.textContent = item.desc[lang] || item.desc.en;
      if (ref.img) ref.img.alt = nameStr;

      ref.notesEl.textContent = '';
      const notes = (item.notes && (item.notes[lang] || item.notes.en)) || [];
      notes.forEach((n) => {
        const chip = document.createElement('span');
        chip.className = 'note-chip';
        chip.textContent = n;
        ref.notesEl.appendChild(chip);
      });

      ref.minusBtn.setAttribute('aria-label', `${u.removeAria} ${nameStr}`);
      ref.plusBtn.setAttribute('aria-label', `${u.addAria} ${nameStr}`);
      ref.article.hidden = isHidden;
    }
  });
  if (menuEmptyEl) menuEmptyEl.hidden = visibleCount > 0;
}

function syncCardQty(id) {
  const q = cart.get(id) || 0;
  const ref = cardRefs.get(id);
  if (ref) {
    if (q <= 0 && document.activeElement === ref.minusBtn) ref.plusBtn.focus();
    ref.article.classList.toggle('in-cart', q > 0);
    ref.minusBtn.hidden = q <= 0;
    ref.numSpan.hidden = q <= 0;
    ref.numSpan.textContent = String(q);
  }
  syncSignatures();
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

  const hasItems = count > 0;
  trayEmptyHint.hidden = hasItems;
  trayFilled.hidden = !hasItems;
  trayActions.hidden = !hasItems;
  const unit = count === 1 ? u.itemOne : u.itemMany;
  document.getElementById('trayCount').textContent = `${count} ${unit}`;
  document.getElementById('trayTotal').textContent = fmtLak(total);
  showStaffBtn.textContent = u.showStaff;
  document.getElementById('waOrderBtn').textContent = u.waBtn;
  if (headerBagLabel) {
    headerBagLabel.textContent = hasItems ? `${count} ${unit} · ${fmtLak(total)}` : `0 ${u.itemMany}`;
  }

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

function updateQty(id, delta, announce = false) {
  if (!MENU_BY_ID.has(id) || !Number.isInteger(delta)) return;
  const next = Math.max(0, Math.min(99, (cart.get(id) || 0) + delta));
  if (next === 0) cart.delete(id);
  else cart.set(id, next);
  persistCart();
  syncCardQty(id);
  renderOrderViews();
  if (announce && delta > 0) {
    const item = MENU_BY_ID.get(id);
    if (item) showToast(`${UI[lang].addedToast}${item.name[lang] || item.name.en}`);
  }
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
  if (LAZY_FONTS[lang]) ensureGoogleFont(`cafe-${lang}`, LAZY_FONTS[lang]);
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
  document.querySelectorAll('[data-i18n-em]').forEach((el) => {
    const k = el.dataset.i18nEm;
    if (u[k] !== undefined) renderEmTuple(el, u[k]);
  });

  document.getElementById('heroKicker').textContent = u.heroKicker;
  document.getElementById('wifiCardTitle').textContent = u.wifiCardTitle;
  const folioHoursEl = document.getElementById('folioHours');
  if (folioHoursEl) folioHoursEl.textContent = VENUE.hoursTime;

  orderNoteEl.placeholder = u.notePh;
  orderNoteEl.setAttribute('aria-label', u.notePh);
  folioNoteEl.placeholder = u.notePh;
  folioNoteEl.setAttribute('aria-label', u.notePh);

  document.getElementById('langPills').setAttribute('aria-label', u.langAria);
  catTabsEl.setAttribute('aria-label', u.catAria);
  orderTrayEl.setAttribute('aria-label', u.trayAria);
  document.getElementById('directWaBtn').href = waLink(u.waQuestion, VENUE.whatsappNumber);
  document.getElementById('wantThisWa').href = waLink(u.waStudio);

  const studioLang = lang === 'lo' ? 'lo' : 'en';
  try { sessionStorage.setItem('laven_lang_chosen', studioLang); } catch (_) { /* ignore */ }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch (_) { /* ignore */ }
  document.querySelectorAll('.back-link, #creditLink').forEach((a) => {
    a.href = `../?lang=${studioLang}`;
  });

  syncCategoryTabs();
  syncSignatures();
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
    } catch (_) { copied = false; }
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
    } catch (_) { copied = false; }
    finally { if (ta) ta.remove(); }
  }
  showToast((copied ? u.copiedPrefix : u.copyFallbackPrefix) + pw);
}

function openStaffModal() {
  const { entries, count, total } = getCartEntries();
  if (count <= 0) {
    document.getElementById('fullMenu').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  summaryRowsEl.textContent = '';
  summaryRowsEl.appendChild(buildSummaryRowsFragment(entries));
  document.getElementById('modalTotal').textContent = fmtLak(total);
  const modalUsdEl = document.getElementById('modalUsd');
  if (modalUsdEl) modalUsdEl.textContent = `≈ $${(total / getRate()).toFixed(2)} USD`;
  refreshAllWaOrderLinks();
  staffModalEl.classList.add('open');
  modalFocusTrap.activate(closeModalBtn);
}

function closeStaffModal() {
  if (!staffModalEl.classList.contains('open')) return;
  staffModalEl.classList.remove('open');
  modalFocusTrap.deactivate();
}

// Track active section in top 2-section masthead switcher (Story vs. Digital Menu)
if ('IntersectionObserver' in window) {
  const menuDividerEl = document.getElementById('fullMenu');
  const secLinks = Array.from(document.querySelectorAll('[data-sec-link]'));
  const setActiveSec = (id) => {
    secLinks.forEach((a) => a.classList.toggle('active', a.dataset.secLink === id));
  };
  const secObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSec('fullMenu');
        else if (entry.boundingClientRect.top > 0) setActiveSec('story');
      });
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
  );
  if (menuDividerEl) secObs.observe(menuDividerEl);
}

// --- Event Listeners ---
catTabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  syncCategoryTabs();
  syncCardTextsAndVisibility();
});

signatureGridEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-quick-add]');
  if (btn) updateQty(btn.dataset.quickAdd, 1, true);
});

menuListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.qty-btn');
  if (btn) updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
});

folioRowsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.mini-qty');
  if (btn) updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
});
summaryRowsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.mini-qty');
  if (btn) updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
});

document.getElementById('langPills').addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (btn) applyLang(btn.dataset.lang);
});

document.getElementById('copyWifiBtn').addEventListener('click', copyWifiPassword);
document.getElementById('heroWifiBtn').addEventListener('click', copyWifiPassword);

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
if (headerBagBtn) headerBagBtn.addEventListener('click', openStaffModal);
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

const mapsEl = document.getElementById('mapsLink');
if (mapsEl) {
  const safeMap = typeof window.safeHttpUrl === 'function' ? window.safeHttpUrl(VENUE.mapsUrl) : '';
  if (safeMap) mapsEl.href = safeMap;
}
const cfg = window.STUDIO_CONFIG || {};
const brandUpper = (cfg.brandName || 'Laven').toUpperCase();
document.getElementById('creditLink').textContent = brandUpper;

buildCategoryTabsOnce();
buildSignaturesOnce();
buildMenuDomOnce();
loadPersistedCart();
MENU.forEach((m) => syncCardQty(m.id));
applyLang(readInitialLang(UI, 'en'));
