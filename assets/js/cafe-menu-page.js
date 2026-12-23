// LAVEN Studio — Mekong Roast: Bolaven Brew Lab (Mood-Shifting Drink Stage, Aroma Particles, 4-Lang E2E)

const VENUE = {
  name: 'Mekong Roast',
  whatsappNumber: '', // Put client's WhatsApp digits here; blank uses STUDIO_CONFIG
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
    img: '../assets/cafe/lab-bolaven-latte.webp',
    price: 45000,
    mood: {
      bg: '#130A06',
      bgDeep: '#090403',
      glow: 'rgba(217, 138, 60, 0.36)',
      glow2: 'rgba(242, 180, 99, 0.16)',
      accent: '#F2B463',
      rgb: [242, 180, 99],
    },
    origin: { en: 'BOLAVEN PLATEAU · 1,200M', lo: 'ພູພຽງໂບລະເວນ · 1,200M', th: 'ที่ราบสูงโบลาเวน · 1,200M', zh: '老挝波罗芬高原 · 1,200M' },
    notes: {
      en: ['Caramel Crema', 'Roasted Hazelnut', 'Cold Milk'],
      lo: ['ຄາຣາເມລ', 'ຖົ່ວຄົ້ວຫອມ', 'ນົມສົດເຢັນ'],
      th: ['คาราเมล', 'เฮเซลนัทคั่ว', 'นมสดเย็น'],
      zh: ['焦糖油脂', '烘烤榛果', '冰鲜奶'],
    },
    profile: { aroma: 92, body: 84, sweet: 52 },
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
    mood: {
      bg: '#0B1210',
      bgDeep: '#050908',
      glow: 'rgba(84, 172, 152, 0.34)',
      glow2: 'rgba(232, 201, 150, 0.16)',
      accent: '#7CD3BC',
      rgb: [124, 211, 188],
    },
    origin: { en: 'VIENTIANE TROPICAL · FRESH PRESS', lo: 'ໝາກພ້າວອ່ອນສົດ · ວຽງຈັນ', th: 'มะพร้าวอ่อนสด · เวียงจันทน์', zh: '万象鲜椰 · 现榨基底' },
    notes: {
      en: ['Young Coconut', 'Dark Crema', 'Crisp Finish'],
      lo: ['ນ້ຳໝາກພ້າວສົດ', 'ຄຣີມມ້າເຂັ້ມ', 'ສົດຊື່ນ'],
      th: ['น้ำมะพร้าวสด', 'ครีม่าเข้ม', 'สดชื่น'],
      zh: ['清甜嫩椰青', '深烘浓缩', '清爽回甘'],
    },
    profile: { aroma: 88, body: 68, sweet: 66 },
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
    mood: {
      bg: '#150908',
      bgDeep: '#090404',
      glow: 'rgba(198, 99, 59, 0.36)',
      glow2: 'rgba(240, 160, 115, 0.16)',
      accent: '#F09E71',
      rgb: [240, 158, 113],
    },
    origin: { en: 'NO ICE · HOT RISTRETTO OVER COLD CREAM', lo: 'ບໍ່ໃສ່ນ້ຳກ້ອນ · ຊັອດຮ້ອນເທິງນົມເຢັນ', th: 'ไม่ใส่น้ำแข็ง · ช็อตร้อนบนนมเย็นจัด', zh: '不加冰 · 热精萃配冰镇厚乳' },
    notes: {
      en: ['Dark Cacao', 'Velvet Cream', 'Copper Ristretto'],
      lo: ['ດາກໂກໂກ້', 'ນົມເຢັນເຂັ້ມຂຸ້ນ', 'ຣິສເຕຣດໂຕ'],
      th: ['ดาร์กโกโก้', 'นมเย็นเข้มข้น', 'ริสเทรตโต'],
      zh: ['黑可可', '冰镇丝绒乳', '浓萃咖啡'],
    },
    profile: { aroma: 96, body: 95, sweet: 46 },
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
    img: '../assets/cafe/lab-uji-matcha.webp',
    price: 55000,
    mood: {
      bg: '#07130C',
      bgDeep: '#030A06',
      glow: 'rgba(66, 168, 98, 0.36)',
      glow2: 'rgba(159, 224, 158, 0.16)',
      accent: '#8DE098',
      rgb: [141, 224, 152],
    },
    origin: { en: 'UJI, KYOTO · FIRST HARVEST CEREMONIAL', lo: 'ອຸຈິ, ກຽວໂຕ · ມັດຊະເກຣດພິທີການ', th: 'อุจิ เกียวโต · มัทฉะเกรดพิธีการ', zh: '日本宇治 · 一番茶仪式级' },
    notes: {
      en: ['Umami Jade', 'Bamboo Whisked', 'Fresh or Oat'],
      lo: ['ອູມາມິແທ້', 'ຕີສົດດ້ວຍແປງໄມ້ໄຜ່', 'ນົມສົດ ຫຼື ໂອ໊ດ'],
      th: ['อูมามิแท้', 'ตีสดทุกแก้ว', 'นมสดหรือนมโอ๊ต'],
      zh: ['鲜爽海苔韵', '现点手刷', '可选燕麦奶'],
    },
    profile: { aroma: 90, body: 78, sweet: 44 },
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
    mood: {
      bg: '#160E04',
      bgDeep: '#0A0602',
      glow: 'rgba(232, 166, 40, 0.36)',
      glow2: 'rgba(255, 211, 102, 0.16)',
      accent: '#FFD166',
      rgb: [255, 209, 102],
    },
    origin: { en: 'LAO FOREST HONEY · SPARKLING BOTANICAL', lo: 'ນ້ຳເຜິ້ງປ່າລາວ · ໂຊດາສົດຊື່ນ', th: 'น้ำผึ้งป่าลาว · โซดาสดชื่น', zh: '老挝森林蜂蜜 · 鲜果气泡' },
    notes: {
      en: ['Fresh Passionfruit', 'Wild Honey', 'Garden Mint'],
      lo: ['ໝາກໜອດສົດ', 'ນ້ຳເຜິ້ງປ່າ', 'ໃບສະລະແໜ່'],
      th: ['เสาวรสสด', 'น้ำผึ้งป่า', 'ใบสะระแหน่'],
      zh: ['鲜百香果', '野生蜂蜜', '鲜薄荷叶'],
    },
    profile: { aroma: 84, body: 48, sweet: 74 },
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
    img: '../assets/cafe/lab-butter-croissant.webp',
    price: 42000,
    mood: {
      bg: '#170D06',
      bgDeep: '#0A0603',
      glow: 'rgba(214, 143, 58, 0.34)',
      glow2: 'rgba(245, 203, 132, 0.15)',
      accent: '#F5CB84',
      rgb: [245, 203, 132],
    },
    origin: { en: 'FRENCH AOP BUTTER · BAKED 06:30 DAILY', lo: 'ເນີຍຝຣັ່ງ AOP · ອົບສົດ 06:30 ທຸກເຊົ້າ', th: 'เนยฝรั่งเศส AOP · อบสดทุก 06:30', zh: '法国 AOP 黄油 · 每日 06:30 现烤' },
    notes: {
      en: ['27 Flaky Layers', 'Cultured Butter', 'Warm Crust'],
      lo: ['ກອບນອກນຸ້ມໃນ', 'ຫອມເນີຍແທ້', 'ອົບສົດທຸກເຊົ້າ'],
      th: ['กรอบนอกนุ่มใน', 'หอมเนยแท้', 'อบสดทุกเช้า'],
      zh: ['酥脆千层', '法式发酵黄油', '出炉余温'],
    },
    profile: { aroma: 95, body: 82, sweet: 58 },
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
    mood: {
      bg: '#0C130C',
      bgDeep: '#050905',
      glow: 'rgba(127, 163, 82, 0.34)',
      glow2: 'rgba(214, 227, 139, 0.14)',
      accent: '#C9DF7F',
      rgb: [201, 223, 127],
    },
    origin: { en: 'ALL-DAY BRUNCH · 36H WILD SOURDOUGH', lo: 'ອາຫານເຊົ້າຕະຫຼອດມື້ · ຊາວໂດໝັກ 36 ຊມ.', th: 'บรันช์ตลอดวัน · ซาวโดว์หมัก 36 ชม.', zh: '全天早午餐 · 36 小时天然酵母酸包' },
    notes: {
      en: ['Lao Avocado', 'Two Poached Eggs', 'Chili Oil'],
      lo: ['ອາໂວກາໂດສົດ', 'ໄຂ່ດາວນ້ຳ 2 ໜ່ວຍ', 'ເຂົ້າຈີ່ຊາວໂດ'],
      th: ['อะโวคาโดสด', 'ไข่โพช 2 ฟอง', 'ซาวโดว์โฮมเมด'],
      zh: ['老挝鲜牛油果', '双水波蛋', '初榨橄榄油'],
    },
    profile: { aroma: 80, body: 92, sweet: 24 },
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
    brandBar: 'MEKONG ROAST · BOLAVEN BREW LAB',
    stageHint: 'TAP ANY SPECIMEN TO SHIFT ROOM MOOD',
    ledgerKicker: 'COMPLETE TASTING LEDGER',
    ledgerTitle: 'Every pour, brewed to order.',
    mAroma: 'AROMA',
    mBody: 'BODY',
    mSweet: 'SWEET',
    addToOrder: '+ Add to Order',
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
    titleSuffix: 'Bolaven Brew Lab',
    waQuestion: `Hi ${VENUE.name}! I have a question about your menu.`,
    waOrderHead: `Hello ${VENUE.name}! I'd like to order:`,
    waNoteLabel: 'Note',
    waTotalLabel: 'Total',
    waStudio: `Hi Laven! I saw your ${VENUE.name} Bolaven Brew Lab interactive cafe menu and want one for my cafe.`,
    cats: { all: 'All', signature: 'Signature', noncoffee: 'Tea & Matcha', bakery: 'Bakery' },
  },
  lo: {
    back: '← ໜ້າຫຼັກ',
    brandBar: 'MEKONG ROAST · BOLAVEN BREW LAB',
    stageHint: 'ກົດເລືອກເມນູເພື່ອປ່ຽນບັນຍາກາດແສງ',
    ledgerKicker: 'ລາຍການເມນູທັງໝົດ',
    ledgerTitle: 'ຊົງສົດໃໝ່ທຸກແກ້ວ.',
    mAroma: 'ຄວາມຫອມ',
    mBody: 'ຄວາມເຂັ້ມ',
    mSweet: 'ຄວາມຫວານ',
    addToOrder: '+ ເພີ່ມໃສ່ອໍເດີ້',
    wifi: 'WI-FI',
    map: 'ແຜນທີ່',
    mapSub: 'ນຳທາງ',
    waSub: 'ສັ່ງ / ແຊັດ',
    showStaff: 'ຍື່ນໃຫ້ພະນັກງານ',
    waBtn: 'WHATSAPP',
    clear: 'ລ້າງລາຍການ',
    orderCleared: 'ລ້າງລາຍການສັ່ງແລ້ວ',
    metaServiceK: 'ສັ່ງຢູ່ໂຕະ',
    metaServiceV: 'ຍື່ນໃຫ້ພະນັກງານ ຫຼື WhatsApp',
    metaPayK: 'ຊ່ອງທາງຊຳລະ',
    metaPayV: 'BCEL One · ເງິນສົດ',
    metaHoursK: 'ເວລາເປີດ',
    emptyHint: 'ກົດ + ເທິງເມນູເພື່ອເລືອກລາຍການສັ່ງ.',
    emptyShort: 'ກົດ + ເລືອກເມນູໃສ່ລາຍການສັ່ງ',
    itemOne: 'ລາຍການ',
    itemMany: 'ລາຍການ',
    copiedPrefix: 'ກັອບລະຫັດ WI-FI ແລ້ວ: ',
    copyFallbackPrefix: 'ລະຫັດ WI-FI: ',
    credit: 'ອອກແບບໂດຍ',
    wantThis: 'ສ້າງເມນູແບບນີ້ໃຫ້ຄາເຟ່ຂອງທ່ານ',
    mTitle: 'ລາຍການທີ່ເລືອກ',
    mSub: 'ຍື່ນໜ້າຈໍນີ້ໃຫ້ພະນັກງານເບິ່ງ ຫຼື ກົດສົ່ງຜ່ານ WhatsApp.',
    mTotal: 'ລວມທັງໝົດ',
    notePh: 'ເບີໂຕະ ຫຼື ໝາຍເຫດ (ເຊັ່ນ: ຫວານໜ້ອຍ)',
    mSend: 'ສົ່ງຜ່ານ WhatsApp',
    mClose: 'ປິດ',
    addAria: 'ເພີ່ມ',
    removeAria: 'ຫຼຸດ',
    langAria: 'ເລືອກພາສາ',
    catAria: 'ໝວດເມນູ',
    quickAria: 'ປຸ່ມລັດຂໍ້ມູນຮ້ານ',
    trayAria: 'ແຖບສະຫຼຸບລາຍການສັ່ງ',
    titleSuffix: 'Bolaven Brew Lab',
    waQuestion: `ສະບາຍດີ ${VENUE.name}! ຂໍຖາມກ່ຽວກັບເມນູແດ່.`,
    waOrderHead: `ສະບາຍດີ ${VENUE.name}! ຢາກສັ່ງ:`,
    waNoteLabel: 'ໝາຍເຫດ',
    waTotalLabel: 'ລວມທັງໝົດ',
    waStudio: `ສະບາຍດີ Laven! ເຫັນຕົວຢ່າງ Bolaven Brew Lab ຂອງ ${VENUE.name} ແລ້ວ ສົນໃຈຢາກເຮັດໃຫ້ຮ້ານ.`,
    cats: { all: 'ທັງໝົດ', signature: 'ກາເຟແນະນຳ', noncoffee: 'ຊາ & ມັດຊະ', bakery: 'ເບເກີຣີ' },
  },
  th: {
    back: '← หน้าหลัก',
    brandBar: 'MEKONG ROAST · BOLAVEN BREW LAB',
    stageHint: 'แตะเลือกเมนูเพื่อเปลี่ยนบรรยากาศแสง',
    ledgerKicker: 'รายการเมนูทั้งหมด',
    ledgerTitle: 'ชงสดใหม่ทุกแก้ว.',
    mAroma: 'ความหอม',
    mBody: 'ความเข้ม',
    mSweet: 'ความหวาน',
    addToOrder: '+ เพิ่มลงรายการ',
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
    titleSuffix: 'Bolaven Brew Lab',
    waQuestion: `สวัสดี ${VENUE.name}! ขอสอบถามเกี่ยวกับเมนูหน่อยครับ/ค่ะ`,
    waOrderHead: `สวัสดี ${VENUE.name}! ต้องการสั่ง:`,
    waNoteLabel: 'หมายเหตุ',
    waTotalLabel: 'รวมทั้งหมด',
    waStudio: `สวัสดี Laven! สนใจเมนู Bolaven Brew Lab แบบ ${VENUE.name} สำหรับร้านของฉัน`,
    cats: { all: 'ทั้งหมด', signature: 'ซิกเนเจอร์', noncoffee: 'ชา & มัทฉะ', bakery: 'เบเกอรี่' },
  },
  zh: {
    back: '← 作品集',
    brandBar: 'MEKONG ROAST · 波罗芬烘焙实验室',
    stageHint: '点击任意饮品切换沉浸光影氛围',
    ledgerKicker: '完整风味清单',
    ledgerTitle: '每一杯皆为现点手冲。',
    mAroma: '香气',
    mBody: '醇厚度',
    mSweet: '甜度',
    addToOrder: '+ 加入点单',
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
    wantThis: '为您的店铺定制同款交互菜单',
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
    titleSuffix: '波罗芬烘焙实验室',
    waQuestion: `您好 ${VENUE.name}，我想咨询一下菜单。`,
    waOrderHead: `您好 ${VENUE.name}，我想点单：`,
    waNoteLabel: '备注',
    waTotalLabel: '合计',
    waStudio: `您好 Laven！我对 ${VENUE.name} 同款沉浸式多语言菜单感兴趣。`,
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
let activeItemId = MENU[0].id;
const cart = new Map();
let toastTimer = null;
let swapTimer = null;
let lastFocusedBeforeModal = null;
let activeRgb = MENU[0].mood.rgb.slice();

const cardRefs = new Map();
const specimenRefs = new Map();

const menuListEl = document.getElementById('menuList');
const specimenRailEl = document.getElementById('specimenRail');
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

const stageInfoEl = document.getElementById('stageInfo');
const stageHeroImg = document.getElementById('stageHeroImg');
const stageAddBtn = document.getElementById('stageAddBtn');
const stageQtyPill = document.getElementById('stageQtyPill');
const stageQtyVal = document.getElementById('stageQtyVal');
const stageDecBtn = document.getElementById('stageDecBtn');
const stageIncBtn = document.getElementById('stageIncBtn');

function readInitialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && Object.prototype.hasOwnProperty.call(UI, q)) return q;
    const s = sessionStorage.getItem('laven_lang_chosen');
    if (s && Object.prototype.hasOwnProperty.call(UI, s)) return s;
  } catch (_) { /* ignore */ }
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
  } catch (_) { /* ignore */ }
}

function getVisibleItems() {
  return activeCat === 'all' ? MENU : MENU.filter((m) => m.cat === activeCat);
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

function applyRoomMood(item) {
  const root = document.documentElement.style;
  root.setProperty('--mood-bg', item.mood.bg);
  root.setProperty('--mood-bg-deep', item.mood.bgDeep);
  root.setProperty('--mood-glow', item.mood.glow);
  root.setProperty('--mood-glow-2', item.mood.glow2);
  root.setProperty('--mood-accent', item.mood.accent);
  activeRgb = item.mood.rgb.slice();
}

function syncStageQty() {
  const q = cart.get(activeItemId) || 0;
  const u = UI[lang];
  stageAddBtn.textContent = u.addToOrder;
  stageAddBtn.hidden = q > 0;
  stageQtyPill.hidden = q <= 0;
  stageQtyVal.textContent = String(q);
}

function renderStage(animate = false) {
  const item = MENU_BY_ID.get(activeItemId) || MENU[0];
  activeItemId = item.id;
  const u = UI[lang];
  const rate = getRate();
  const visible = getVisibleItems();
  const visIdx = Math.max(0, visible.findIndex((m) => m.id === item.id));

  applyRoomMood(item);

  const paintContent = () => {
    const catLabel = u.cats[item.cat] || item.cat;
    document.getElementById('stageIndex').textContent = `${String(visIdx + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')} · ${catLabel}`;
    document.getElementById('stageOrigin').textContent = item.origin[lang] || item.origin.en;
    const primaryName = item.name[lang] || item.name.en;
    document.getElementById('stageTitle').textContent = primaryName;
    const subEl = document.getElementById('stageSubLo');
    subEl.textContent = lang === 'lo' ? item.name.en : item.name.lo;
    document.getElementById('stageDesc').textContent = item.desc[lang] || item.desc.en;

    const notesEl = document.getElementById('stageNotes');
    notesEl.textContent = '';
    const notes = item.notes[lang] || item.notes.en;
    notes.forEach((n) => {
      const chip = document.createElement('span');
      chip.className = 'note-chip';
      chip.textContent = n;
      notesEl.appendChild(chip);
    });

    document.getElementById('valAroma').textContent = String(item.profile.aroma);
    document.getElementById('valBody').textContent = String(item.profile.body);
    document.getElementById('valSweet').textContent = String(item.profile.sweet);
    document.getElementById('barAroma').style.width = `${item.profile.aroma}%`;
    document.getElementById('barBody').style.width = `${item.profile.body}%`;
    document.getElementById('barSweet').style.width = `${item.profile.sweet}%`;

    document.getElementById('stagePriceLak').textContent = fmtLak(item.price);
    document.getElementById('stagePriceUsd').textContent = `≈ $${(item.price / rate).toFixed(2)} USD`;

    if (stageHeroImg.getAttribute('src') !== item.img) {
      stageHeroImg.src = item.img;
    }
    stageHeroImg.alt = primaryName;
    syncStageQty();
  };

  if (animate) {
    if (swapTimer) clearTimeout(swapTimer);
    stageInfoEl.classList.add('switching');
    stageHeroImg.classList.add('swapping');
    swapTimer = setTimeout(() => {
      paintContent();
      stageInfoEl.classList.remove('switching');
      stageHeroImg.classList.remove('swapping');
      swapTimer = null;
    }, 150);
  } else {
    paintContent();
  }

  // Highlight active specimen & ledger row
  specimenRefs.forEach((ref, id) => {
    const on = id === item.id;
    ref.btn.classList.toggle('selected', on);
    ref.btn.setAttribute('aria-selected', String(on));
  });
  cardRefs.forEach((ref, id) => {
    ref.article.classList.toggle('stage-active', id === item.id);
  });
}

function selectStageItem(id, animate = true) {
  if (!MENU_BY_ID.has(id)) return;
  if (id === activeItemId && animate) return;
  activeItemId = id;
  renderStage(animate);
}

function stepStage(delta) {
  const visible = getVisibleItems();
  if (visible.length <= 1) return;
  const idx = visible.findIndex((m) => m.id === activeItemId);
  const nextIdx = ((idx < 0 ? 0 : idx) + delta + visible.length) % visible.length;
  selectStageItem(visible[nextIdx].id, true);
}

function buildSpecimensOnce() {
  const frag = document.createDocumentFragment();
  MENU.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'specimen-btn';
    btn.role = 'option';
    btn.dataset.id = item.id;

    const thumb = document.createElement('span');
    thumb.className = 'specimen-thumb';
    const img = document.createElement('img');
    img.src = item.img;
    img.width = 88;
    img.height = 88;
    img.decoding = 'async';
    img.alt = '';
    thumb.appendChild(img);

    const meta = document.createElement('span');
    meta.className = 'specimen-meta';
    const name = document.createElement('span');
    name.className = 'specimen-name';
    const price = document.createElement('span');
    price.className = 'specimen-price';
    price.textContent = fmtLak(item.price);
    meta.append(name, price);

    const badge = document.createElement('span');
    badge.className = 'specimen-badge';
    badge.hidden = true;

    btn.append(thumb, meta, badge);
    frag.appendChild(btn);
    specimenRefs.set(item.id, { btn, name, badge });
  });
  specimenRailEl.appendChild(frag);
}

function buildMenuDomOnce() {
  const rate = getRate();
  const frag = document.createDocumentFragment();
  MENU.forEach((item) => {
    const article = document.createElement('article');
    article.className = 'item';
    article.dataset.id = item.id;

    const photoWrap = document.createElement('div');
    photoWrap.className = 'item-photo';
    photoWrap.dataset.focusId = item.id;
    const img = document.createElement('img');
    img.src = item.img;
    img.width = 160;
    img.height = 160;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = item.name.en;
    photoWrap.appendChild(img);

    const content = document.createElement('div');
    content.className = 'item-content';
    content.dataset.focusId = item.id;

    const catTag = document.createElement('div');
    catTag.className = 'item-cat mono';
    const titleEl = document.createElement('h3');
    titleEl.className = 'item-name';
    const descEl = document.createElement('p');
    descEl.className = 'item-desc';
    content.append(catTag, titleEl, descEl);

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
    article.append(photoWrap, content, bottom);
    frag.appendChild(article);

    cardRefs.set(item.id, { article, img, catTag, titleEl, descEl, minusBtn, numSpan, plusBtn });
  });
  menuListEl.appendChild(frag);
}

function syncCardTextsAndVisibility() {
  const u = UI[lang];
  MENU.forEach((item) => {
    const nameStr = item.name[lang] || item.name.en;
    const isHidden = activeCat !== 'all' && item.cat !== activeCat;

    const ref = cardRefs.get(item.id);
    if (ref) {
      ref.catTag.textContent = u.cats[item.cat] || item.cat;
      ref.titleEl.textContent = nameStr;
      ref.descEl.textContent = item.desc[lang] || item.desc.en;
      ref.img.alt = nameStr;
      ref.minusBtn.setAttribute('aria-label', `${u.removeAria} ${nameStr}`);
      ref.plusBtn.setAttribute('aria-label', `${u.addAria} ${nameStr}`);
      ref.article.hidden = isHidden;
    }

    const sref = specimenRefs.get(item.id);
    if (sref) {
      sref.name.textContent = nameStr;
      sref.btn.hidden = isHidden;
    }
  });
}

function syncCardQty(id) {
  const q = cart.get(id) || 0;
  const ref = cardRefs.get(id);
  if (ref) {
    if (q <= 0 && document.activeElement === ref.minusBtn) ref.plusBtn.focus();
    ref.minusBtn.hidden = q <= 0;
    ref.numSpan.hidden = q <= 0;
    ref.numSpan.textContent = String(q);
  }
  const sref = specimenRefs.get(id);
  if (sref) {
    sref.badge.hidden = q <= 0;
    sref.badge.textContent = `×${q}`;
  }
  if (id === activeItemId) syncStageQty();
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

  document.getElementById('venueTitle').textContent = u.brandBar;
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
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch (_) { /* ignore */ }
  document.querySelectorAll('.back-link, #creditLink').forEach((a) => {
    a.href = `../?lang=${studioLang}`;
  });

  syncCategoryTabs();
  syncCardTextsAndVisibility();
  renderStage(false);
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
  if (canRestore) lastFocusedBeforeModal.focus();
}

// --- Subtle Ambient Rising Aroma Particle Canvas (GPU-light, mood-tinted, reduced-motion safe) ---
function initAromaParticles() {
  const canvas = document.getElementById('aromaCanvas');
  if (!canvas) return;
  const reducedMq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMq && reducedMq.matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const particles = Array.from({ length: 26 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.2 + Math.random() * 2.4,
    vy: 0.00018 + Math.random() * 0.00032,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.12 + Math.random() * 0.34,
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = Math.max(1, Math.floor(window.innerWidth * dpr));
    h = Math.max(1, Math.floor(window.innerHeight * dpr));
    canvas.width = w;
    canvas.height = h;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let raf = null;
  function tick(ts) {
    raf = null;
    if (document.hidden) return;
    ctx.clearRect(0, 0, w, h);
    const [r, g, b] = activeRgb;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.vy;
      if (p.y < -0.04) {
        p.y = 1.04;
        p.x = Math.random();
      }
      const px = (p.x + Math.sin(ts * 0.00045 + p.phase) * 0.014) * w;
      const py = p.y * h;
      const fade = Math.sin(Math.max(0, Math.min(1, p.y)) * Math.PI);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(p.alpha * fade).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !raf) raf = requestAnimationFrame(tick);
  });
  raf = requestAnimationFrame(tick);
}

// --- Event Listeners ---
catTabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  syncCategoryTabs();
  syncCardTextsAndVisibility();
  const visible = getVisibleItems();
  if (visible.length > 0 && !visible.some((m) => m.id === activeItemId)) {
    selectStageItem(visible[0].id, true);
  } else {
    renderStage(false);
  }
});

specimenRailEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.specimen-btn');
  if (btn) selectStageItem(btn.dataset.id, true);
});

document.getElementById('stagePrevBtn').addEventListener('click', () => stepStage(-1));
document.getElementById('stageNextBtn').addEventListener('click', () => stepStage(1));

stageAddBtn.addEventListener('click', () => updateQty(activeItemId, 1));
stageIncBtn.addEventListener('click', () => updateQty(activeItemId, 1));
stageDecBtn.addEventListener('click', () => updateQty(activeItemId, -1));

// Touch swipe left/right on pedestal
let swipeX = 0;
const swipeZone = document.getElementById('pedestalSwipeZone');
swipeZone.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1) swipeX = e.touches[0].clientX;
}, { passive: true });
swipeZone.addEventListener('touchend', (e) => {
  if (!e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - swipeX;
  if (Math.abs(dx) >= 42) stepStage(dx < 0 ? 1 : -1);
}, { passive: true });

menuListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.qty-btn');
  if (btn) {
    updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10));
    return;
  }
  const focusTarget = e.target.closest('[data-focus-id]');
  if (focusTarget) {
    selectStageItem(focusTarget.dataset.focusId, true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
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
  if (e.key === 'Escape') {
    closeStaffModal();
    return;
  }
  const tag = e.target && e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (e.key === 'ArrowRight') stepStage(1);
  else if (e.key === 'ArrowLeft') stepStage(-1);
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
buildSpecimensOnce();
buildMenuDomOnce();
loadPersistedCart();
MENU.forEach((m) => syncCardQty(m.id));
applyLang(readInitialLang());
initAromaParticles();
