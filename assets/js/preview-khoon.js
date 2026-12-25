// Live 24h Client Preview for KHOON ຄູນ (Chanthabouly, Vientiane) — Built by LAVEN Studio
// Includes 1-line seasonal theme switcher (Default / New Year 2027 / CNY / Pi Mai Lao)

const KHOON_WA = '8562055303355';
const RATE = typeof window.getExchangeRate === 'function' ? window.getExchangeRate() : 22500;

const MENU = [
  {
    id: 'dirty-latte',
    cat: 'coffee',
    price: 60000,
    name: { en: 'Signature Dirty Latte', lo: 'ເດີຕີ້ ລາເຕ້ (Signature)', th: 'เดอร์ตี้ ลาเต้ (ซิกเนเจอร์)', zh: '招牌 Dirty 脏咖啡' },
    desc: {
      en: 'House-roasted Lao espresso ristretto poured warm over chilled creamy milk.',
      lo: 'ກາເຟຄົ້ວເອງຂອງຮ້ານ ລາດຊັອດຮ້ອນເທິງນົມເຢັນຈັດ ຫອມເຂັ້ມຂຸ້ນ.',
      th: 'กาแฟคั่วเองของร้าน ราดช็อตร้อนบนนมเย็นจัด หอมเข้มข้น',
      zh: '自家烘焙老挝浓缩，热萃慢淋于冰镇厚乳之上。',
    },
  },
  {
    id: 'yuzu-americano',
    cat: 'coffee',
    price: 65000,
    name: { en: 'Yuzu Americano', lo: 'ຢູຊຸ ອາເມຣິກາໂນ້', th: 'ยูซุ อเมริกาโน่', zh: '柚子冰美式' },
    desc: {
      en: 'Bright citrus yuzu layered beneath single-origin house-roasted Lao espresso.',
      lo: 'ນ້ຳສົ້ມຢູຊຸຫອມສົດຊື່ນ ປະສົມກາເຟຄົ້ວເອງ ດື່ມງ່າຍ.',
      th: 'น้ำส้มยูซุหอมสดชื่น ผสมเอสเปรสโซคั่วเองของร้าน',
      zh: '清新日本柚子蜜搭配自家烘焙单品浓缩，酸甜爽口。',
    },
  },
  {
    id: 'iced-americano',
    cat: 'coffee',
    price: 50000,
    name: { en: 'House-Roast Iced Americano', lo: 'ອາເມຣິກາໂນ້ເຢັນ (ຄົ້ວເອງ)', th: 'อเมริกาโน่เย็น (คั่วเอง)', zh: '自家烘焙冰美式' },
    desc: {
      en: 'Clean, aromatic Lao beans roasted on-site by the KHOON team.',
      lo: 'ເມັດກາເຟລາວຄົ້ວສົດຢູ່ຮ້ານ ຫອມຊັດເຈນ.',
      th: 'เมล็ดกาแฟลาวคั่วสดที่ร้าน หอมชัดเจน',
      zh: '店内每日新鲜烘焙老挝高原豆，口感干净回甘。',
    },
  },
  {
    id: 'matcha-latte',
    cat: 'matcha',
    price: 68000,
    name: { en: 'Ceremonial Matcha Latte', lo: 'ມັດຊະ ລາເຕ້', th: 'มัทฉะ ลาเต้', zh: '宇治抹茶拿铁' },
    desc: {
      en: 'Smooth premium Japanese matcha whisked fresh with chilled milk.',
      lo: 'ຜົງມັດຊະເກຣດພຣີມຽມ ຕີສົດກັບນົມເຢັນ ຫອມນຸ້ມ.',
      th: 'มัทฉะเกรดพรีเมียม ตีสดกับนมเย็น หอมนุ่ม',
      zh: '现刷日式精品抹茶配丝滑冷鲜奶，茶香浓郁。',
    },
  },
  {
    id: 'butter-croissant',
    cat: 'bakery',
    price: 55000,
    name: { en: 'Artisanal Butter Croissant', lo: 'ຄຣົວຊອງເນີຍສົດ', th: 'ครัวซองต์เนยสด', zh: '手作黄油可颂' },
    desc: {
      en: 'Flaky, golden layers baked fresh daily to pair with house drip coffee.',
      lo: 'ຄຣົວຊອງກອບນອກນຸ້ມໃນ ອົບສົດໃໝ່ທຸກເຊົ້າ.',
      th: 'ครัวซองต์กรอบนอกนุ่มใน อบสดใหม่ทุกเช้า',
      zh: '每日现烤酥脆金黄千层可颂，手冲咖啡绝配。',
    },
  },
  {
    id: 'choco-danish',
    cat: 'bakery',
    price: 62000,
    name: { en: 'Chocolate Spiral Danish', lo: 'ເດນິສ ຊັອກໂກແລັດ', th: 'เดนิชช็อกโกแลต', zh: '巧克力漩涡丹麦酥' },
    desc: {
      en: 'Crisp laminated pastry swirled with rich dark chocolate.',
      lo: 'ແປ້ງເດນິສກອບຫອມ ສະຫຼັບໄສ້ຊັອກໂກແລັດເຂັ້ມຂຸ້ນ.',
      th: 'แป้งเดนิชกรอบหอม สลับไส้ช็อกโกแลตเข้มข้น',
      zh: '酥脆起酥包裹浓郁黑巧克力夹心。',
    },
  },
  {
    id: 'carrot-cake',
    cat: 'bakery',
    price: 65000,
    name: { en: 'Homemade Carrot Cake', lo: 'ເຄັກແຄຣອດໂຮມເມດ', th: 'เค้กแครอทโฮมเมด', zh: '手作胡萝卜蛋糕' },
    desc: {
      en: 'Moist spiced carrot cake topped with smooth cream cheese frosting.',
      lo: 'ເຄັກແຄຣອດເນື້ອນຸ້ມ ຫອມເຄື່ອງເທດ ພ້ອມຄຣີມຊີສ.',
      th: 'เค้กแครอทเนื้อนุ่ม หอมเครื่องเทศ ท็อปครีมชีส',
      zh: '湿润香气手作胡萝卜蛋糕搭配清爽奶油芝士霜。',
    },
  },
  {
    id: 'butter-scone',
    cat: 'bakery',
    price: 48000,
    name: { en: 'Warm Butter Scone', lo: 'ສະໂຄນເນີຍສົດ', th: 'สโคนเนยสด', zh: '现烤黄油司康' },
    desc: {
      en: 'Tender homemade butter scone served warm with house jam.',
      lo: 'ສະໂຄນອົບຮ້ອນໆ ກິນຄູ່ແຈມໂຮມເມດ.',
      th: 'สโคนอบร้อนๆ เสิร์ฟคู่แยมโฮมเมด',
      zh: '温热松软黄油司康配自制果酱。',
    },
  },
];

const SEASONS = {
  default: null,
  newyear: {
    en: ['Happy New Year 2027 ✨', 'Open 08:00–16:00 for holiday coffee & pastry (Closed Tue).'],
    lo: ['ສະບາຍດີປີໃໝ່ 2027 ✨', 'ເປີດໃຫ້ບໍລິການ 08:00–16:00 (ປິດວັນອັງຄານ) — ແວ່ມາຈິບກາເຟໃນສວນໄດ້ເລີຍ.'],
    th: ['สวัสดีปีใหม่ 2027 ✨', 'เปิดบริการ 08:00–16:00 (ปิดวันอังคาร) แวะมาจิบกาแฟในสวนได้เลย'],
    zh: ['2027 新年快乐 ✨', '节日期间正常营业 08:00–16:00（周二休）。'],
  },
  cny: {
    en: ['Gong Xi Fa Cai 🏮', 'Celebrate Lunar New Year with our special house-roast & pastries.'],
    lo: ['ຊິນເຈຍຢູ່ອີ່ ຊິນນີ້ຮວດໄຊ 🏮', 'ສະຫຼອງກຸດຈີນພ້ອມເມນູກາເຟຄົ້ວສົດ ແລະ ເຂົ້າໜົມອົບໃໝ່.'],
    th: ['ซินเจียยู่อี่ ซินนี้ฮวดไช้ 🏮', 'ฉลองตรุษจีนกับกาแฟคั่วสดและเบเกอรี่โฮมเมด'],
    zh: ['恭喜发财 · 新春快乐 🏮', '新春特供手冲与手作烘焙，欢迎到店品鉴。'],
  },
  pimai: {
    en: ['Sok Dee Pi Mai Lao 🌼', 'Happy Lao New Year — refreshing Yuzu Americano & cold brews await.'],
    lo: ['ໂຊກດີປີໃໝ່ລາວ 🌼', 'ສະບາຍດີປີໃໝ່ລາວ — ແວ່ມາດື່ມ ຢູຊຸ ອາເມຣິກາໂນ້ ເຢັນໆ ໃນສວນ KHOON.'],
    th: ['สุขสันต์ปีใหม่ลาว 🌼', 'แวะมาดื่มยูซุอเมริกาโน่เย็นๆ ท่ามกลางสวนสีเขียวที่ KHOON'],
    zh: ['老挝新年快乐 🌼', '泼水节清爽特调：柚子冰美式与宇治抹茶。'],
  },
};

const COPY = {
  en: {
    ribbonNote: '24H LIVE PREVIEW FOR KHOON ຄູນ · BUILT BY LAVEN',
    seasonLbl: 'SEASONAL THEME:',
    heroPill: 'COFFEE · FLOWER · PLANT · 4.8★ VIENTIANE',
    heroSub: 'House-roasted Lao specialty drip coffee, ceremonial matcha & freshly baked pastries inside a quiet wooden-house garden in Phontongsawat.',
    hoursVal: 'MON, WED–SUN · 08:00–16:00 (CLOSED TUE)',
    addrVal: '585 PHONTONGSAWAT · CHANTHABOULY',
    mapK: 'GOOGLE MAPS',
    mapV: 'Directions',
    sampleNote: "Preview built with KHOON's popular items & typical Vientiane pricing — we swap in your exact board prices, seasonal specials & real shop photos in 24 hours.",
    orderTitle: 'Table Order',
    clear: 'Clear',
    emptyHint: 'Tap + on any drink or pastry to build your order and show staff or send via WhatsApp.',
    total: 'Total',
    sendWa: 'Send to KHOON WhatsApp ↗',
    showStaff: 'Show Staff',
    close: 'Close',
    notePh: 'Table # or note (e.g. less sweet)',
    ownerH: 'Like this 4-language QR menu for KHOON ຄູນ?',
    ownerP: 'Launch in 24–48h with your real photos, exact prices & printable A6 table QR cards. One-time fee (zero monthly bills) + 1st seasonal theme refresh included free.',
    ownerBtn: 'Approve & Launch with LAVEN ↗',
    cats: { all: 'All', coffee: 'House Roast', matcha: 'Matcha', bakery: 'Bakery' },
    waOrderHead: 'Hello KHOON ຄູນ! I would like to order:',
    waLaunch: 'Hi Laven! I saw the live preview for KHOON ຄູນ and would like to customize & launch it.',
  },
  lo: {
    ribbonNote: 'ຕົວຢ່າງເວັບ 24 ຊມ. ສຳລັບຮ້ານ KHOON ຄູນ · ໂດຍ LAVEN',
    seasonLbl: 'ລອງປ່ຽນທີມເທດສະການ:',
    heroPill: 'COFFEE · FLOWER · PLANT · 4.8★ ວຽງຈັນ',
    heroSub: 'ກາເຟຄົ້ວເອງ, ມັດຊະພຣີມຽມ ແລະ ເຂົ້າໜົມອົບສົດໃໝ່ ໃນບັນຍາກາດເຮືອນໄມ້ ແລະ ສວນຕົ້ນໄມ້ ທີ່ໂພນຕ້ອງສະຫວາດ.',
    hoursVal: 'ຈັນ, ພຸດ–ອາທິດ · 08:00–16:00 (ປິດວັນອັງຄານ)',
    addrVal: '585 ໂພນຕ້ອງສະຫວາດ · ຈັນທະບູລີ',
    mapK: 'ແຜນທີ່',
    mapV: 'ນຳທາງໄປຮ້ານ',
    sampleNote: 'ໜ້ານີ້ເປັນຕົວຢ່າງເບື້ອງຕົ້ນ — ຖ້າທາງຮ້ານສົນໃຈ ພວກເຮົາປ່ຽນເປັນຮູບຈິງ, ລາຄາຈິງຕາມກະດານ ແລະ ເມນູປະຈຳລະດູການຂອງ KHOON ໃຫ້ພາຍໃນ 24 ຊົ່ວໂມງ.',
    orderTitle: 'ລາຍການສັ່ງ',
    clear: 'ລ້າງ',
    emptyHint: 'ກົດ + ເທິງເມນູເພື່ອເລືອກລາຍການ ແລ້ວຍື່ນໃຫ້ພະນັກງານ ຫຼື ສົ່ງຜ່ານ WhatsApp.',
    total: 'ລວມທັງໝົດ',
    sendWa: 'ສົ່ງເຂົ້າ WhatsApp ຮ້ານ ↗',
    showStaff: 'ຍື່ນໃຫ້ພະນັກງານ',
    close: 'ປິດ',
    notePh: 'ເບີໂຕະ ຫຼື ໝາຍເຫດ (ເຊັ່ນ: ຫວານໜ້ອຍ)',
    ownerH: 'ມັກເມນູ QR 4 ພາສາແບບນີ້ສຳລັບຮ້ານ KHOON ຄູນ ບໍ?',
    ownerP: 'ເປີດໃຊ້ໄດ້ພາຍໃນ 24–48 ຊມ. ພ້ອມຮູບຈິງ, ລາຄາຈິງ ແລະ ໄຟລ໌ປ້າຍ QR ວາງໂຕະ — ຈ່າຍຄັ້ງດຽວບໍ່ມີຄ່າລາຍເດືອນ + ຟຣີປັບທີມເທດສະການຄັ້ງທຳອິດ.',
    ownerBtn: 'ຢືນຢັນເປີດໃຊ້ກັບ LAVEN ↗',
    cats: { all: 'ທັງໝົດ', coffee: 'ກາເຟຄົ້ວເອງ', matcha: 'ມັດຊະ', bakery: 'ເບເກີຣີ' },
    waOrderHead: 'ສະບາຍດີຮ້ານ KHOON ຄູນ! ຢາກສັ່ງ:',
    waLaunch: 'ສະບາຍດີ Laven! ເບິ່ງຕົວຢ່າງເວັບຂອງຮ້ານ KHOON ຄູນ ແລ້ວ ສົນໃຈຢາກໃສ່ເມນູຈິງ ແລະ ເປີດໃຊ້.',
  },
  th: {
    ribbonNote: 'ตัวอย่างเว็บ 24 ชม. สำหรับร้าน KHOON ຄູນ · โดย LAVEN',
    seasonLbl: 'ธีมเทศกาล:',
    heroPill: 'COFFEE · FLOWER · PLANT · 4.8★ เวียงจันทน์',
    heroSub: 'กาแฟคั่วเอง มัทฉะพรีเมียม และเบเกอรี่อบสดใหม่ ท่ามกลางบ้านไม้และสวนสีเขียวในโพนต้องสะหวาด',
    hoursVal: 'จันทร์, พุธ–อาทิตย์ · 08:00–16:00 (ปิดวันอังคาร)',
    addrVal: '585 โพนต้องสะหวาด · จันทบุรี',
    mapK: 'แผนที่',
    mapV: 'นำทาง',
    sampleNote: 'หน้านี้เป็นตัวอย่างเบื้องต้น — สามารถอัปเดตราคาจริงและรูปของร้าน KHOON ได้ครบภายใน 24 ชม.',
    orderTitle: 'รายการสั่ง',
    clear: 'ล้าง',
    emptyHint: 'แตะ + เพื่อเลือกเมนู แล้วแสดงให้พนักงานหรือส่งผ่าน WhatsApp',
    total: 'รวมทั้งหมด',
    sendWa: 'ส่งผ่าน WhatsApp ร้าน ↗',
    showStaff: 'ให้พนักงาน',
    close: 'ปิด',
    notePh: 'เลขโต๊ะ หรือหมายเหตุ (เช่น หวานน้อย)',
    ownerH: 'สนใจเปิดใช้งานเมนู QR 4 ภาษานี้สำหรับ KHOON ຄູນ?',
    ownerP: 'พร้อมใช้งานใน 24–48 ชม. พร้อมไฟล์ป้าย QR ตั้งโต๊ะ จ่ายครั้งเดียวไม่มีรายเดือน + ฟรีธีมเทศกาลครั้งแรก',
    ownerBtn: 'เปิดใช้งานกับ LAVEN ↗',
    cats: { all: 'ทั้งหมด', coffee: 'กาแฟคั่วเอง', matcha: 'มัทฉะ', bakery: 'เบเกอรี่' },
    waOrderHead: 'สวัสดีร้าน KHOON ຄູນ! ต้องการสั่ง:',
    waLaunch: 'สวัสดี Laven! สนใจเปิดใช้งานหน้าเมนูสำหรับร้าน KHOON ຄູນ',
  },
  zh: {
    ribbonNote: 'KHOON ຄູນ 24小时专属预览 · LAVEN 制作',
    seasonLbl: '节日主题:',
    heroPill: 'COFFEE · FLOWER · PLANT · 万象 4.8★',
    heroSub: '隐匿于万象传统老挝木屋与热带绿植花园中的自家烘焙精品咖啡与手作烘焙。',
    hoursVal: '周一、周三至周日 · 08:00–16:00（周二休）',
    addrVal: '万象 占塔布里区 585 Phontongsawat',
    mapK: '地图导航',
    mapV: '查看路线',
    sampleNote: '此页面为 24 小时演示预览，确认后可立即替换为门店实拍图与实时价目表。',
    orderTitle: '点单明细',
    clear: '清空',
    emptyHint: '点击 + 添加饮品或甜点，可直接向店员出示或发送至 WhatsApp。',
    total: '合计',
    sendWa: '发送至门店 WhatsApp ↗',
    showStaff: '出示店员',
    close: '关闭',
    notePh: '桌号或备注（如：少糖）',
    ownerH: '喜欢这套为 KHOON ຄູນ 定制的四语二维码菜单吗？',
    ownerP: '24–48 小时内上线，一次性收费无月费，赠送首次节日主题更新。',
    ownerBtn: '联系 LAVEN 上线 ↗',
    cats: { all: '全部', coffee: '自家烘焙', matcha: '宇治抹茶', bakery: '手作烘焙' },
    waOrderHead: '您好 KHOON ຄູນ，我想点单：',
    waLaunch: '您好 Laven！我看到了 KHOON ຄູນ 的预览页，想定制上线。',
  },
};

let lang = 'lo';
let activeCat = 'all';
let season = 'default';
const cart = new Map();
const fmtLak = (n) => `${n.toLocaleString('en-US')} LAK`;

function buildWa(num, text) {
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

function getCartData() {
  const entries = [];
  let count = 0;
  let total = 0;
  for (const [id, qty] of cart.entries()) {
    const item = MENU.find((m) => m.id === id);
    if (!item || qty <= 0) continue;
    entries.push({ item, qty, sub: item.price * qty });
    count += qty;
    total += item.price * qty;
  }
  return { entries, count, total };
}

function buildOrderMessage() {
  const c = COPY[lang];
  const { entries, total } = getCartData();
  const lines = [c.waOrderHead];
  entries.forEach(({ item, qty, sub }) => {
    const label = item.name[lang] || item.name.en;
    const loSub = lang !== 'lo' ? ` (${item.name.lo})` : '';
    lines.push(`- ${qty}x ${label}${loSub} — ${fmtLak(sub)}`);
  });
  const note = document.getElementById('orderNote').value.trim();
  if (note) lines.push(`Note: ${note}`);
  lines.push(`${c.total}: ${fmtLak(total)}`);
  return lines.join('\n');
}

function renderTabs() {
  const el = document.getElementById('catTabs');
  el.textContent = '';
  const cats = COPY[lang].cats;
  Object.keys(cats).forEach((k) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tab' + (activeCat === k ? ' active' : '');
    b.dataset.cat = k;
    b.textContent = cats[k];
    el.appendChild(b);
  });
}

function renderMenu() {
  const el = document.getElementById('menuList');
  el.textContent = '';
  const cats = COPY[lang].cats;
  MENU.filter((m) => activeCat === 'all' || m.cat === activeCat).forEach((item) => {
    const q = cart.get(item.id) || 0;
    const card = document.createElement('article');
    card.className = 'item';

    const main = document.createElement('div');
    main.className = 'item-main';
    const tag = document.createElement('div');
    tag.className = 'item-tag mono';
    tag.textContent = cats[item.cat] || item.cat;
    const name = document.createElement('div');
    name.className = 'item-name';
    name.textContent = item.name[lang] || item.name.en;
    const desc = document.createElement('p');
    desc.className = 'item-desc';
    desc.textContent = item.desc[lang] || item.desc.en;
    main.append(tag, name, desc);

    const right = document.createElement('div');
    right.className = 'item-right';
    const price = document.createElement('div');
    price.className = 'price';
    price.appendChild(document.createTextNode(fmtLak(item.price)));
    const usd = document.createElement('small');
    usd.textContent = `≈ $${(item.price / RATE).toFixed(2)}`;
    price.appendChild(usd);

    const ctrl = document.createElement('div');
    ctrl.className = 'qty-ctrl';
    if (q > 0) {
      const dec = document.createElement('button');
      dec.type = 'button';
      dec.className = 'qty-btn';
      dec.dataset.id = item.id;
      dec.dataset.delta = '-1';
      dec.textContent = '−';
      const num = document.createElement('span');
      num.className = 'qty-num';
      num.textContent = String(q);
      ctrl.append(dec, num);
    }
    const inc = document.createElement('button');
    inc.type = 'button';
    inc.className = 'qty-btn add';
    inc.dataset.id = item.id;
    inc.dataset.delta = '1';
    inc.textContent = '+';
    ctrl.appendChild(inc);

    right.append(price, ctrl);
    card.append(main, right);
    el.appendChild(card);
  });
}

function renderRowsInto(container, entries) {
  container.textContent = '';
  entries.forEach(({ item, qty, sub }) => {
    const row = document.createElement('div');
    row.className = 'summary-row';
    const left = document.createElement('div');
    const st = document.createElement('strong');
    st.textContent = `${qty}× ${item.name[lang] || item.name.en}`;
    left.appendChild(st);
    if (lang !== 'lo') {
      const sm = document.createElement('small');
      sm.textContent = item.name.lo;
      left.appendChild(sm);
    }
    const pr = document.createElement('span');
    pr.className = 'mono';
    pr.textContent = fmtLak(sub);
    row.append(left, pr);
    container.appendChild(row);
  });
}

function renderOrder() {
  const { entries, count, total } = getCartData();
  const has = count > 0;
  document.getElementById('folioEmpty').hidden = has;
  document.getElementById('folioActive').hidden = !has;
  document.getElementById('clearBtn').hidden = !has;
  document.getElementById('mobileTray').hidden = !has;

  if (has) {
    renderRowsInto(document.getElementById('folioRows'), entries);
    renderRowsInto(document.getElementById('modalRows'), entries);
    const totalStr = fmtLak(total);
    const usdStr = `≈ $${(total / RATE).toFixed(2)} USD`;
    document.getElementById('folioTotal').textContent = totalStr;
    document.getElementById('folioUsd').textContent = usdStr;
    document.getElementById('modalTotal').textContent = totalStr;
    document.getElementById('modalUsd').textContent = usdStr;
    document.getElementById('trayCount').textContent = `${count} ITEMS`;
    document.getElementById('trayTotal').textContent = totalStr;
    const href = buildWa(KHOON_WA, buildOrderMessage());
    document.getElementById('folioWaBtn').href = href;
    document.getElementById('mobWaBtn').href = href;
    document.getElementById('modalWaBtn').href = href;
  } else {
    document.getElementById('staffModal').classList.remove('open');
  }
}

function renderSeason() {
  document.documentElement.dataset.season = season;
  document.querySelectorAll('.season-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.seasonSet === season);
  });
  const box = document.getElementById('seasonGreeting');
  const data = SEASONS[season];
  if (!data) {
    box.hidden = true;
    return;
  }
  const pair = data[lang] || data.en;
  document.getElementById('seasonGreetTitle').textContent = pair[0];
  document.getElementById('seasonGreetSub').textContent = pair[1];
  box.hidden = false;
}

function applyLang(next) {
  lang = Object.prototype.hasOwnProperty.call(COPY, next) ? next : 'lo';
  const c = COPY[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (c[k] !== undefined) el.textContent = c[k];
  });
  document.getElementById('orderNote').placeholder = c.notePh;
  const studioWa = typeof window.buildWhatsAppLink === 'function'
    ? window.buildWhatsAppLink(c.waLaunch)
    : buildWa('8562057818437', c.waLaunch);
  document.getElementById('launchWithLaven').href = studioWa;

  renderTabs();
  renderMenu();
  renderOrder();
  renderSeason();
}

document.getElementById('catTabs').addEventListener('click', (e) => {
  const b = e.target.closest('.tab');
  if (!b) return;
  activeCat = b.dataset.cat;
  renderTabs();
  renderMenu();
});

document.getElementById('menuList').addEventListener('click', (e) => {
  const b = e.target.closest('.qty-btn');
  if (!b) return;
  const id = b.dataset.id;
  const next = Math.max(0, (cart.get(id) || 0) + parseInt(b.dataset.delta, 10));
  if (next === 0) cart.delete(id);
  else cart.set(id, next);
  renderMenu();
  renderOrder();
});

document.getElementById('langPills').addEventListener('click', (e) => {
  const b = e.target.closest('.lang-btn');
  if (b) applyLang(b.dataset.lang);
});

document.getElementById('seasonBar').addEventListener('click', (e) => {
  const b = e.target.closest('.season-btn');
  if (!b) return;
  season = b.dataset.seasonSet;
  renderSeason();
});

document.getElementById('clearBtn').addEventListener('click', () => {
  cart.clear();
  renderMenu();
  renderOrder();
});
document.getElementById('orderNote').addEventListener('input', renderOrder);
document.getElementById('openStaffBtn').addEventListener('click', () => document.getElementById('staffModal').classList.add('open'));
document.getElementById('mobStaffBtn').addEventListener('click', () => document.getElementById('staffModal').classList.add('open'));
document.getElementById('closeModalBtn').addEventListener('click', () => document.getElementById('staffModal').classList.remove('open'));
document.getElementById('staffModal').addEventListener('click', (e) => {
  if (e.target.id === 'staffModal') e.target.classList.remove('open');
});

// Read ?lang= and ?season= from URL (default Lao + New Year 2027 holiday preview!)
try {
  const params = new URLSearchParams(window.location.search);
  const qLang = params.get('lang');
  const qSeason = params.get('season');
  if (qLang && Object.prototype.hasOwnProperty.call(COPY, qLang)) lang = qLang;
  if (qSeason && Object.prototype.hasOwnProperty.call(SEASONS, qSeason)) season = qSeason;
} catch (_) { /* ignore */ }

applyLang(lang);
