// KHOON ຄູນ — Coffee · Flower · Plant | Editorial Interactive Menu & Living Seasonal Art Direction
// Strict CSP, zero innerHTML, 4 languages (Lao / EN / Thai / Chinese), 100% pure Lao script.

const KHOON_WA = '8562055303355';
const LAVEN_WA = (window.STUDIO_CONFIG && window.STUDIO_CONFIG.whatsappNumber) || '8562057818437';
const FX = (window.STUDIO_CONFIG && window.STUDIO_CONFIG.exchangeRateLakPerUsd) || 22500;

const MENU = [
  {
    id: 'dirty-latte',
    cat: 'coffee',
    price: 60000,
    tag: { lo: 'ແນະນຳ', en: 'House Pick', th: 'แนะนำ', zh: '招牌推荐' },
    name: { lo: 'ເດີຕີ້ ລາເຕ້ (Signature)', en: 'Signature Dirty Latte', th: 'เดอร์ตี้ ลาเต้ (ซิกเนเจอร์)', zh: '招牌 Dirty 脏咖啡' },
    desc: {
      lo: 'ເອສເປຣສໂຊ້ຄົ້ວເອງຮ້ອນໆ ລາດເທິງນົມເຢັນສູດພິເສດ ຫອມມັນນຸ້ມລະມຸນ.',
      en: 'House-roast ristretto layered over chilled cream milk for a velvety first sip.',
      th: 'เอสเปรสโซ่คั่วเองราดบนนมเย็นจัดสูตรพิเศษ หอมมันนุ่มละมุน.',
      zh: '自家烘焙浓缩淋在冰镇特调奶上，口感浓郁顺滑。',
    },
  },
  {
    id: 'yuzu-americano',
    cat: 'coffee',
    price: 65000,
    tag: { lo: 'ຂາຍດີ', en: 'Best Seller', th: 'ขายดี', zh: '人气' },
    name: { lo: 'ຢູຊຸ ອາເມຣິກາໂນ້', en: 'Sparkling Yuzu Americano', th: 'ยูซุ อเมริกาโน่', zh: '柚子冰美式' },
    desc: {
      lo: 'ກາເຟດຳເຢັນຄູ່ກັບນ້ຳສົ້ມຢູຊຸແທ້ ຫອມສົດຊື່ນ ເໝາະກັບອາກາດວຽງຈັນ.',
      en: 'Bright house espresso poured over Japanese yuzu citrus and sparkling ice.',
      th: 'เอสเปรสโซ่เย็นผสานน้ำส้มยูซุแท้ หอมสดชื่นลงตัว.',
      zh: '自家意式浓缩配日本柚子蜜与气泡冰块，清爽解腻。',
    },
  },
  {
    id: 'house-americano',
    cat: 'coffee',
    price: 50000,
    tag: null,
    name: { lo: 'ອາເມຣິກາໂນ້ເຢັນ (ຄົ້ວເອງ)', en: 'House-Roast Iced Americano', th: 'อเมริกาโน่เย็น (คั่วเอง)', zh: '自家烘焙冰美式' },
    desc: {
      lo: 'ເລືອກລະດັບການຄົ້ວໄດ້ (ຄົ້ວກາງຫອມໝາກໄມ້ ຫຼື ຄົ້ວເຂັ້ມຫອມຖົ່ວ).',
      en: 'Choice of medium floral roast or bold dark roast — clean finish, zero bitterness.',
      th: 'เลือกระดับคั่วกลางกลิ่นฟลอรัล หรือคั่วเข้มหอมถั่วได้.',
      zh: '可选中烘花果香或深烘坚果风味，入口干净。',
    },
  },
  {
    id: 'uji-matcha',
    cat: 'tea',
    price: 65000,
    tag: { lo: 'ແນະນຳ', en: 'Ceremonial', th: 'มัทฉะแท้', zh: '宇治抹茶' },
    name: { lo: 'ມັດຊະ ລາເຕ້ (Uji Matcha)', en: 'Ceremonial Uji Matcha Latte', th: 'มัทฉะ ลาเต้ (อูจิ)', zh: '宇治抹茶拿铁' },
    desc: {
      lo: 'ຜົງມັດຊະອູຈິແທ້ຕີສົດກັບນົມສົດ ຫອມກິ່ນຊາຂຽວເຂັ້ມຂຸ້ນ (ເລືອກນົມໂອ໊ດໄດ້).',
      en: 'Hand-whisked Japanese Uji matcha over silky fresh milk (oat milk available).',
      th: 'มัทฉะอูจิแท้ตีสดกับนมสด หอมชาเขียวเข้มข้น (เปลี่ยนเป็นนมโอ๊ตได้).',
      zh: '现刷日本宇治抹茶搭配鲜奶，茶香醇厚（可换燕麦奶）。',
    },
  },
  {
    id: 'garden-peach-tea',
    cat: 'tea',
    price: 55000,
    tag: null,
    name: { lo: 'ຊາພີດ ດອກໄມ້ສວນ', en: 'Botanical Peach Iced Tea', th: 'ชาพีชดอกไม้สวน', zh: '花园蜜桃冰茶' },
    desc: {
      lo: 'ຊາອູ່ຫຼົງສະກັດເຢັນ ປະສົມພີດຫອມຫວານ ແລະ ໃບສະລະແໜ່ສົດຈາກສວນ.',
      en: 'Cold-brewed oolong steeped with orchard peach and fresh garden mint.',
      th: 'ชาอู่หลงสกัดเย็นผสมพีชหอมหวานและใบมิ้นต์สด.',
      zh: '冷泡乌龙融合白桃果香与新鲜薄荷，清新舒爽。',
    },
  },
  {
    id: 'butter-croissant',
    cat: 'bakery',
    price: 55000,
    tag: { lo: 'ອົບສົດທຸກເຊົ້າ', en: 'Baked Daily', th: 'อบสดทุกเช้า', zh: '每日现烤' },
    name: { lo: 'ຄຣົວຊອງເນີຍສົດ', en: 'Artisanal Butter Croissant', th: 'ครัวซองต์เนยสด', zh: '手作黄油可颂' },
    desc: {
      lo: 'ແປ້ງກອບນອກນຸ້ມໃນ ຫອມເນີຍແທ້ ອົບສົດໃໝ່ທຸກເຊົ້າ (ອຸ່ນຮ້ອນກ່ອນເສີບ).',
      en: 'Flaky laminated French-butter pastry baked fresh every morning and served warm.',
      th: 'แป้งกรอบนอกนุ่มใน หอมเนยแท้ อบสดใหม่ทุกเช้า.',
      zh: '法国黄油千层开酥，外酥内软，每日清晨现烤。',
    },
  },
  {
    id: 'choco-danish',
    cat: 'bakery',
    price: 60000,
    tag: null,
    name: { lo: 'ເດນິສ ຊັອກໂກແລັດ', en: 'Chocolate Spiral Danish', th: 'เดนิชช็อกโกแลต', zh: '巧克力漩涡丹麦酥' },
    desc: {
      lo: 'ເດນິສຊັ້ນບາງກອບ ສອດໄສ້ດາກຊັອກໂກແລັດເຂັ້ມຂຸ້ນ ກິນຄູ່ກາເຟດຳເຂົ້າກັນສຸດ.',
      en: 'Crisp spiral pastry layered with bittersweet dark chocolate ganache.',
      th: 'เดนิชกรอบหอมเนย สอดไส้ดาร์กช็อกโกแลตเข้มข้น.',
      zh: '酥脆丹麦卷裹入浓郁黑巧夹心，配黑咖啡绝佳。',
    },
  },
  {
    id: 'carrot-cake',
    cat: 'bakery',
    price: 65000,
    tag: { lo: 'ໂຮມເມດ', en: 'Homemade', th: 'โฮมเมด', zh: '手作蛋糕' },
    name: { lo: 'ເຄັກແຄຣອດ ຄຣີມຊີສ', en: 'Spiced Walnut Carrot Cake', th: 'เค้กแครอทครีมชีส', zh: '手作核桃胡萝卜蛋糕' },
    desc: {
      lo: 'ເຄັກແຄຣອດເນື້ອນຸ້ມຊຸ່ມ ຫອມຊິນນາມອນ ໜ້າຄຣີມຊີສສົດ ແລະ ຖົ່ວວໍນັດອົບ.',
      en: 'Moist cinnamon-spiced carrot cake topped with tangy cream cheese and toasted walnuts.',
      th: 'เค้กแครอทเนื้อนุ่มชุ่มฉ่ำ หอมอบเชย หน้าครีมชีสสดและวอลนัทอบ.',
      zh: '湿润肉桂胡萝卜蛋糕配微酸奶油芝士与烘烤核桃。',
    },
  },
  {
    id: 'garden-bouquet',
    cat: 'flora',
    price: 150000,
    tag: { lo: 'ສັ່ງຈັດໄດ້', en: 'Made to Order', th: 'สั่งจัดได้', zh: '可定制' },
    name: { lo: 'ຊໍ່ດອກໄມ້ສົດປະຈຳວັນ', en: 'Daily Hand-Tied Bouquet', th: 'ช่อดอกไม้สดประจำวัน', zh: '每日手作鲜花束' },
    desc: {
      lo: 'ຈັດຊໍ່ດອກໄມ້ສົດຕາມໂທນສີ ແລະ ລະດູການ — ສັ່ງລ່ວງໜ້າຜ່ານ WhatsApp ຫຼື ຮັບຢູ່ຮ້ານ.',
      en: 'Seasonal garden blooms hand-tied in raw kraft paper — pick up in-house or pre-order.',
      th: 'จัดช่อดอกไม้สดตามโทนสีและฤดูกาล รับหน้าร้านหรือสั่งล่วงหน้าได้.',
      zh: '当季鲜花手工包扎，适合伴手礼或日常点缀，支持提前预订。',
    },
  },
  {
    id: 'potted-plant',
    cat: 'flora',
    price: 120000,
    tag: null,
    name: { lo: 'ຕົ້ນໄມ້ປະດັບໂຕະ (ກະຖາງເຊຣາມິກ)', en: 'Potted Tabletop Botanical', th: 'ต้นไม้ประดับโต๊ะ (กระถางเซรามิก)', zh: '陶瓷盆栽绿植' },
    desc: {
      lo: 'ໄມ້ໃບລ້ຽງງ່າຍ ປູກໃນກະຖາງເຊຣາມິກງານຝີມື ເໝາະວາງໂຕະເຮັດວຽກ ຫຼື ໃຫ້ເປັນຂອງຂວັນ.',
      en: 'Easy-care indoor foliage potted in speckled stoneware ceramic — ready to gift.',
      th: 'ไม้ใบเลี้ยงง่ายในกระถางเซรามิกแฮนด์เมด เหมาะวางโต๊ะทำงานหรือให้เป็นของขวัญ.',
      zh: '精选易养护室内绿植搭配手作粗陶花盆，送礼自留皆宜。',
    },
  },
];

const SEASON_SPECIALS = {
  newyear: {
    id: 'ny-orange-espresso',
    price: 75000,
    kicker: { lo: 'NEW YEAR 2027 EDITION · ທີມປີໃໝ່', en: 'NEW YEAR 2027 EDITION', th: 'NEW YEAR 2027 EDITION', zh: '2027 新年限定季' },
    title: {
      lo: 'Candlelit Orange Espresso & ຄຣົວຊອງອຸ່ນ',
      en: 'Candlelit Orange Espresso & Warm Croissant',
      th: 'Candlelit Orange Espresso & ครัวซองต์อุ่น',
      zh: '烛光橙香浓缩配现烤可颂',
    },
    body: {
      lo: 'ເມນູຕ້ອນຮັບປີໃໝ່ 2027 — ກາເຟສົ້ມສົດຫອມກິ່ນເປືອກສົ້ມ ແລະ ເຂົ້າໜົມອົບສົດ. ຮ້ານເປີດບໍລິການປົກກະຕິຊ່ວງປີໃໝ່ 08:00–16:00.',
      en: 'A festive spiced-orange espresso paired with warm French butter pastry. Open daily over New Year 08:00–16:00 (closed Tue).',
      th: 'เมนูพิเศษต้อนรับปีใหม่ 2027 กาแฟส้มหอมเปลือกส้มสดคู่ครัวซองต์อุ่น เปิดบริการปกติช่วงปีใหม่ 08:00–16:00.',
      zh: '2027 新年限定橙香意式浓缩配现烤法式可颂，元旦假期照常营业 08:00–16:00。',
    },
    cta: { lo: '+ ເພີ່ມເຊັດປີໃໝ່', en: '+ Add Festive Set', th: '+ เพิ่มเซ็ตปีใหม่', zh: '+ 加入新年套餐' },
    itemName: { lo: 'ເຊັດປີໃໝ່ (Orange Espresso + Croissant)', en: 'New Year Set (Orange Espresso + Croissant)', th: 'เซ็ตปีใหม่ (Orange Espresso + Croissant)', zh: '新年套餐（橙香浓缩+可颂）' },
  },
  cny: {
    id: 'cny-plum-box',
    price: 180000,
    kicker: { lo: 'LUNAR NEW YEAR EDITION · ທີມກຸດຈີນ', en: 'LUNAR NEW YEAR EDITION', th: 'LUNAR NEW YEAR EDITION', zh: '新春限定季' },
    title: {
      lo: 'ກ່ອງຂອງຂວັນກຸດຈີນ — ຄຣົວຊອງ 3 ຊິ້ນ + ຊໍ່ດອກໄມ້ແດງ',
      en: 'Prosperity Pastry Box & Crimson Blossom Stem',
      th: 'กล่องของขวัญตรุษจีน — ขนมอบ 3 ชิ้น + ช่อดอกไม้แดง',
      zh: '新春手作礼盒 — 现烤酥点 3 件 + 红梅鲜花',
    },
    body: {
      lo: 'ຊິນເຈຍຢູ່ອີ່ ຊິນນີ້ຮວດໄຊ — ກ່ອງຂະໜົມອົບສົດຜູກໂບສີແດງຄູ່ກິ່ງດອກໄມ້ມຸງຄຸນ ເໝາະສຳລັບມອບເປັນຂອງຂວັນປີໃໝ່ຈີນ.',
      en: 'Warm Lunar New Year wishes — three freshly baked pastries wrapped with crimson winterberry blooms for gifting.',
      th: 'ซินเจียยู่อี่ ซินนี้ฮวดไช้ — กล่องขนมอบสดผูกโบว์แดงคู่กิ่งดอกไม้มงคล เหมาะสำหรับมอบเป็นของขวัญ.',
      zh: '新春大吉 — 三款每日现烤酥点搭配红果冬青花枝，寓意红火顺遂，送礼体面。',
    },
    cta: { lo: '+ ເພີ່ມກ່ອງຂອງຂວັນ', en: '+ Add Gift Box', th: '+ เพิ่มกล่องของขวัญ', zh: '+ 加入新春礼盒' },
    itemName: { lo: 'ກ່ອງຂອງຂວັນກຸດຈີນ (3 ຊິ້ນ + ດອກໄມ້)', en: 'Lunar New Year Pastry & Flower Box', th: 'กล่องของขวัญตรุษจีน (ขนม 3 ชิ้น + ดอกไม้)', zh: '新春手作糕点鲜花礼盒' },
  },
  pimai: {
    id: 'pimai-dok-khoon-cooler',
    price: 70000,
    kicker: { lo: 'PI MAI LAO EDITION · ລະດູດອກຄູນບານ', en: 'PI MAI LAO EDITION · DOK KHOUN SEASON', th: 'PI MAI LAO EDITION · ฤดูดอกคูนบาน', zh: '老挝新年泼水节限定' },
    title: {
      lo: 'Dok Khoun Yuzu Cooler — ສະຫຼອງປີໃໝ່ລາວທີ່ KHOON ຄູນ',
      en: 'Dok Khoun Golden Yuzu Cooler',
      th: 'Dok Khoun Golden Yuzu Cooler',
      zh: '金莲花柚子冰萃特调',
    },
    body: {
      lo: 'ໂຊກດີປີໃໝ່ລາວ — ຕ້ອນຮັບລະດູດອກຄູນບານດ້ວຍເຄື່ອງດື່ມຢູຊຸໂຊດາເຢັນສົດຊື່ນ ຄູ່ຊໍ່ດອກຈຳປາ ແລະ ດອກຄູນສົດຈາກສວນ.',
      en: 'Sok Dee Pi Mai Lao — celebrating golden Dok Khoun season (our namesake blossom) with sparkling yuzu cold brew in the garden.',
      th: 'โชคดีปีใหม่ลาว — ต้อนรับฤดูดอกคูนบานด้วยเครื่องดื่มยูซุเย็นสดชื่นในสวนบ้านไม้.',
      zh: '老挝新年快乐 — 恰逢金链花（Dok Khoun）盛放季，花园推出清爽柚子冷萃特调。',
    },
    cta: { lo: '+ ເພີ່ມເມນູປີໃໝ່ລາວ', en: '+ Add Pi Mai Cooler', th: '+ เพิ่มเมนูปีใหม่ลาว', zh: '+ 加入新年特饮' },
    itemName: { lo: 'Dok Khoun Yuzu Cooler (Pi Mai Special)', en: 'Dok Khoun Golden Yuzu Cooler', th: 'Dok Khoun Golden Yuzu Cooler', zh: '老挝新年柚子冰萃特调' },
  },
};

const COPY = {
  lo: {
    heroKicker: '585 ໂພນຕ້ອງສະຫວາດ · ຈັນທະບູລີ · ວຽງຈັນ',
    heroSub: 'Coffee · Flower · Plant',
    heroLead: 'ເຮືອນໄມ້ລາວທ່າມກາງສວນສີຂຽວໃຈກາງເມືອງວຽງຈັນ — ກາເຟຄົ້ວເອງ, ເຂົ້າໜົມອົບສົດໃໝ່ທຸກເຊົ້າ ແລະ ດອກໄມ້ສົດຕາມລະດູການ.',
    heroMenuBtn: 'ເບິ່ງເມນູ & ສັ່ງເຄື່ອງ ↓',
    heroMapBtn: 'Google Maps ↗',
    lblHours: 'ໂມງເປີດ-ປິດ',
    valHours: 'ຈັນ, ພຸດ–ອາທິດ · 08:00–16:00 (ປິດວັນອັງຄານ)',
    lblContact: 'ໂທ / WHATSAPP',
    dockKicker: 'SEASONAL ART DIRECTION · LAVEN',
    dockDesc: 'ປ່ຽນບັນຍາກາດຕາມເທດສະການ — ພາບ, ໂທນສີ ແລະ ເມນູພິເສດ',
    slabels: { default: 'ສວນປົກກະຕິ', newyear: 'ປີໃໝ່ 2027', cny: 'ກຸດຈີນ', pimai: 'ປີໃໝ່ລາວ' },
    storyKicker: '01 · THE GARDEN HOUSE',
    storyTitle: 'ກາເຟ, ດອກໄມ້ ແລະ ຄວາມສະຫງົບໃນເຮືອນໄມ້ລາວ.',
    storyNote: 'ພື້ນທີ່ນ້ອຍໆໃນບ້ານໂພນຕ້ອງສະຫວາດ ທີ່ຮວມເອົາຄວາມຫອມຂອງກາເຟຄົ້ວເອງ, ເຂົ້າໜົມອົບໃໝ່ ແລະ ສວນໄມ້ໃບເຂົ້າກັນຢ່າງລົງຕົວ.',
    c1Tag: 'NO. 01 · COFFEE BAR',
    c1Title: 'ເມນູເຄື່ອງດື່ມຊິກເນເຈີ',
    c1Body: 'Dirty Latte ນົມເຢັນສູດພິເສດ, ຢູຊຸອາເມຣິກາໂນ້ຫອມສົດຊື່ນ ແລະ ມັດຊະແທ້ — ຊົງໃໝ່ທຸກແກ້ວຕໍ່ໜ້າບາ.',
    c2Tag: 'NO. 02 · MORNING BAKE & FLORA',
    c2Title: 'ເຂົ້າໜົມອົບສົດ & ຊໍ່ດອກໄມ້',
    c2Body: 'ຄຣົວຊອງເນີຍສົດ, ເດນິສຊັອກໂກແລັດ ແລະ ເຄັກແຄຣອດໂຮມເມດ ຄູ່ກັບມຸມດອກໄມ້ສົດ ແລະ ຕົ້ນໄມ້ປະດັບໂຕະ.',
    v1Lbl: 'ທີ່ຕັ້ງຮ້ານ',
    v1Val: '585 ບ້ານໂພນຕ້ອງສະຫວາດ, ເມືອງຈັນທະບູລີ',
    v1Link: 'ເປີດເສັ້ນທາງ Google Maps ↗',
    v2Lbl: 'ໂມງເປີດໃຫ້ບໍລິການ',
    v2Val: '08:00 – 16:00 (ປິດທຸກວັນອັງຄານ)',
    v2Sub: 'ຈັນ, ພຸດ, ພະຫັດ, ສຸກ, ເສົາ, ອາທິດ',
    v3Lbl: 'ຕິດຕໍ່ & ຕິດຕາມ',
    menuKicker: '02 · HOUSE MENU',
    menuTitle: 'ເມນູເຄື່ອງດື່ມ, ເຂົ້າໜົມ & ດອກໄມ້',
    sampleNote: '* ລາຄາ ແລະ ລາຍການຕົວຢ່າງ — ພ້ອມປັບໃສ່ຮູບ ແລະ ລາຄາແທ້ຂອງຮ້ານ KHOON ທຸກລາຍການພາຍໃນ 24–48 ຊມ.',
    cats: { all: 'ທັງໝົດ', coffee: 'ກາເຟ', tea: 'ຊາ & ມັດຊະ', bakery: 'ເຂົ້າໜົມອົບ', flora: 'ດອກໄມ້ & ຕົ້ນໄມ້' },
    folioTitle: 'ໃບສັ່ງເຄື່ອງ',
    clearOrder: 'ລ້າງລາຍການ',
    folioEmpty: 'ກົດປຸ່ມ + ເພື່ອເລືອກເຄື່ອງດື່ມ ຫຼື ເຂົ້າໜົມ ແລ້ວຍື່ນໃຫ້ພະນັກງານ ຫຼື ສົ່ງເຂົ້າ WhatsApp ຂອງຮ້ານ.',
    notePh: 'ໝາຍເຫດ: ໂຕະ 3, ຫວານໜ້ອຍ...',
    totalLbl: 'ລວມທັງໝົດ',
    waBtn: 'ສົ່ງອໍເດີ້ທາງ WhatsApp ↗',
    staffBtn: 'ສະແດງໃຫ້ພະນັກງານເບິ່ງ',
    trayOpen: 'ເບິ່ງລາຍການ ↗',
    modalTitle: 'ລາຍການສັ່ງ — KHOON ຄູນ',
    itemsWord: 'ລາຍການ',
    waOrderIntro: 'ສະບາຍດີຮ້ານ KHOON ຄູນ ຂໍສັ່ງລາຍການນີ້:',
    waOrderNote: 'ໝາຍເຫດ:',
    waOrderTotal: 'ລວມ:',
    waEmpty: 'ສະບາຍດີຮ້ານ KHOON ຄູນ ສົນໃຈສອບຖາມເມນູ / ຈອງຊໍ່ດອກໄມ້',
    lavenKicker: 'CONCEPT PREVIEW BY LAVEN STUDIO · VIENTIANE',
    lavenTitle: 'ອອກແບບສະເພາະສຳລັບ KHOON ຄູນ',
    lavenDesc: 'ຕົວຢ່າງນີ້ອອກແບບຂຶ້ນສຳລັບຮ້ານ KHOON ໂດຍສະເພາະ — ພ້ອມປັບໃສ່ຮູບຖ່າຍແທ້, ລາຄາແທ້ ແລະ ໂດເມນຂອງຮ້ານໃຫ້ພ້ອມໃຊ້ພາຍໃນ 48 ຊົ່ວໂມງ (ແຖມຟຣີປັບທີມເທດສະການຄັ້ງທຳອິດ).',
    lavenCta: 'ລົມກັບ LAVEN ທາງ WhatsApp ↗',
    lavenWaMsg: 'ສະບາຍດີ LAVEN! ເຫັນຕົວຢ່າງເວັບ KHOON ແລ້ວ ສົນໃຈລົມລາຍລະອຽດເພີ່ມເຕີມ.',
  },
  en: {
    heroKicker: '585 PHONTONGSAWAT · CHANTHABOULY · VIENTIANE',
    heroSub: 'Coffee · Flower · Plant',
    heroLead: 'A traditional Lao dark-teak house tucked inside a quiet tropical garden — house-roasted coffee, warm morning bakes, and seasonal cut flowers.',
    heroMenuBtn: 'Explore Menu & Order ↓',
    heroMapBtn: 'Google Maps ↗',
    lblHours: 'OPENING HOURS',
    valHours: 'Mon, Wed–Sun · 08:00–16:00 (Closed Tue)',
    lblContact: 'PHONE / WHATSAPP',
    dockKicker: 'SEASONAL ART DIRECTION · LAVEN',
    dockDesc: 'Switch festival atmospheres — transforms photography, color world, and seasonal specials',
    slabels: { default: 'Garden House', newyear: 'New Year 2027', cny: 'Lunar New Year', pimai: 'Pi Mai Lao' },
    storyKicker: '01 · THE GARDEN HOUSE',
    storyTitle: 'Coffee, cut flowers, and quiet Lao timber.',
    storyNote: 'Nestled in Phontongsawat, KHOON brings together small-batch coffee, fresh daily pastries, and a living botanical sanctuary under one wooden roof.',
    c1Tag: 'NO. 01 · COFFEE BAR',
    c1Title: 'Signature Cold & Warm Brews',
    c1Body: 'Velvety Dirty Latte, sparkling Yuzu Espresso, and hand-whisked Uji Matcha — crafted fresh to order at the teak bar.',
    c2Tag: 'NO. 02 · MORNING BAKE & FLORA',
    c2Title: 'Morning Pastries & Botanicals',
    c2Body: 'French-butter croissants, dark chocolate danishes, and spiced carrot cake alongside hand-tied bouquets and ceramic potted plants.',
    v1Lbl: 'LOCATION',
    v1Val: '585 Phontongsawat, Chanthabouly, Vientiane',
    v1Link: 'Open Directions on Google Maps ↗',
    v2Lbl: 'HOURS',
    v2Val: '08:00 – 16:00 (Closed Tuesdays)',
    v2Sub: 'Monday, Wednesday through Sunday',
    v3Lbl: 'DIRECT CONTACT',
    menuKicker: '02 · HOUSE MENU',
    menuTitle: 'Coffee, Bakery & Garden Flora',
    sampleNote: '* Concept preview with representative items & prices — customized with KHOON’s exact photos and real prices within 24–48 hours.',
    cats: { all: 'All', coffee: 'Coffee', tea: 'Matcha & Tea', bakery: 'Bakery', flora: 'Flower & Plant' },
    folioTitle: 'Your Order Slip',
    clearOrder: 'Clear',
    folioEmpty: 'Tap + on any drink, pastry, or bouquet to build your table order or send directly to KHOON on WhatsApp.',
    notePh: 'Note: Table 3, less sweet...',
    totalLbl: 'Total',
    waBtn: 'Send Order on WhatsApp ↗',
    staffBtn: 'Show Screen to Staff',
    trayOpen: 'View Order ↗',
    modalTitle: 'Order Summary — KHOON ຄູນ',
    itemsWord: 'ITEMS',
    waOrderIntro: 'Hello KHOON! I would like to order:',
    waOrderNote: 'Note:',
    waOrderTotal: 'Total:',
    waEmpty: 'Hello KHOON! I have a question about today’s menu or flowers.',
    lavenKicker: 'CONCEPT PREVIEW BY LAVEN STUDIO · VIENTIANE',
    lavenTitle: 'Tailored Specifically for KHOON ຄູນ',
    lavenDesc: 'Built as a live visual concept for KHOON — ready to launch with your real photography, exact menu prices, and custom link within 48 hours (1st seasonal refresh included free).',
    lavenCta: 'Message LAVEN on WhatsApp ↗',
    lavenWaMsg: 'Hi LAVEN! I saw the KHOON preview and would like to discuss launching it.',
  },
  th: {
    heroKicker: '585 โพนต้องสะหวาด · จันทะบูลี · เวียงจันทน์',
    heroSub: 'Coffee · Flower · Plant',
    heroLead: 'บ้านไม้ลาวท่ามกลางสวนสีเขียวใจกลางเวียงจันทน์ — กาแฟคั่วเอง ขนมอบสดใหม่ทุกเช้า และดอกไม้สดตามฤดูกาล.',
    heroMenuBtn: 'ดูเมนู & สั่งเครื่องดื่ม ↓',
    heroMapBtn: 'Google Maps ↗',
    lblHours: 'เวลาเปิด-ปิด',
    valHours: 'จันทร์, พุธ–อาทิตย์ · 08:00–16:00 (ปิดวันอังคาร)',
    lblContact: 'โทร / WHATSAPP',
    dockKicker: 'SEASONAL ART DIRECTION · LAVEN',
    dockDesc: 'ลองกดเปลี่ยนบรรยากาศตามเทศกาล — เปลี่ยนทั้งภาพ โทนสี และเมนูพิเศษ',
    slabels: { default: 'สวนปกติ', newyear: 'ปีใหม่ 2027', cny: 'ตรุษจีน', pimai: 'ปีใหม่ลาว' },
    storyKicker: '01 · THE GARDEN HOUSE',
    storyTitle: 'กาแฟ ดอกไม้ และความสงบในบ้านไม้ลาว.',
    storyNote: 'พื้นที่เล็กๆ ในย่านโพนต้องสะหวาด ที่รวมความหอมของกาแฟคั่วเอง ขนมอบสดใหม่ และสวนไม้ใบไว้ด้วยกันอย่างลงตัว.',
    c1Tag: 'NO. 01 · COFFEE BAR',
    c1Title: 'เมนูเครื่องดื่มซิกเนเจอร์',
    c1Body: 'Dirty Latte นมเย็นสูตรพิเศษ ยูซุอเมริกาโน่สดชื่น และมัทฉะอูจิแท้ ชงใหม่ทุกแก้ว.',
    c2Tag: 'NO. 02 · MORNING BAKE & FLORA',
    c2Title: 'ขนมอบสด & ช่อดอกไม้',
    c2Body: 'ครัวซองต์เนยสด เดนิชช็อกโกแลต และเค้กแครอทโฮมเมด พร้อมมุมดอกไม้สดและไม้ประดับ.',
    v1Lbl: 'ที่ตั้งร้าน',
    v1Val: '585 บ้านโพนต้องสะหวาด เมืองจันทะบูลี เวียงจันทน์',
    v1Link: 'เปิดเส้นทาง Google Maps ↗',
    v2Lbl: 'เวลาให้บริการ',
    v2Val: '08:00 – 16:00 (ปิดทุกวันอังคาร)',
    v2Sub: 'จันทร์, พุธ–อาทิตย์',
    v3Lbl: 'ติดต่อ & ติดตาม',
    menuKicker: '02 · HOUSE MENU',
    menuTitle: 'เมนูเครื่องดื่ม ขนม & ดอกไม้',
    sampleNote: '* รายการและราคาตัวอย่าง — พร้อมปรับใส่รูปและราคาจริงของร้าน KHOON ภายใน 24–48 ชม.',
    cats: { all: 'ทั้งหมด', coffee: 'กาแฟ', tea: 'ชา & มัทฉะ', bakery: 'ขนมอบ', flora: 'ดอกไม้ & ต้นไม้' },
    folioTitle: 'ใบสั่งเครื่องดื่ม',
    clearOrder: 'ล้างรายการ',
    folioEmpty: 'กดปุ่ม + เพื่อเลือกเครื่องดื่มหรือขนม แล้วยื่นให้พนักงานหรือส่งเข้า WhatsApp ร้าน.',
    notePh: 'หมายเหตุ: โต๊ะ 3, หวานน้อย...',
    totalLbl: 'รวมทั้งหมด',
    waBtn: 'ส่งออเดอร์ทาง WhatsApp ↗',
    staffBtn: 'แสดงให้พนักงานดู',
    trayOpen: 'ดูรายการ ↗',
    modalTitle: 'รายการสั่ง — KHOON ຄູນ',
    itemsWord: 'รายการ',
    waOrderIntro: 'สวัสดีร้าน KHOON ขอสั่งรายการนี้:',
    waOrderNote: 'หมายเหตุ:',
    waOrderTotal: 'รวม:',
    waEmpty: 'สวัสดีร้าน KHOON สนใจสอบถามเมนูหรือช่อดอกไม้',
    lavenKicker: 'CONCEPT PREVIEW BY LAVEN STUDIO · VIENTIANE',
    lavenTitle: 'ออกแบบเฉพาะสำหรับ KHOON ຄູນ',
    lavenDesc: 'ตัวอย่างนี้ออกแบบขึ้นสำหรับร้าน KHOON โดยเฉพาะ พร้อมปรับใส่รูปและราคาจริงให้พร้อมใช้งานภายใน 48 ชั่วโมง.',
    lavenCta: 'คุยกับ LAVEN ทาง WhatsApp ↗',
    lavenWaMsg: 'สวัสดี LAVEN! ดูตัวอย่างเว็บ KHOON แล้ว สนใจสอบถามเพิ่มเติม',
  },
  zh: {
    heroKicker: '万象 · 占塔布里区 · 585 Phontongsawat',
    heroSub: 'Coffee · Flower · Plant',
    heroLead: '隐匿于热带花园中的老挝传统柚木咖啡馆 — 自家烘焙咖啡、每日现烤酥点与当季鲜花绿植。',
    heroMenuBtn: '浏览菜单与点单 ↓',
    heroMapBtn: 'Google 地图 ↗',
    lblHours: '营业时间',
    valHours: '周一、周三至周日 · 08:00–16:00（周二休息）',
    lblContact: '电话 / WHATSAPP',
    dockKicker: 'SEASONAL ART DIRECTION · LAVEN',
    dockDesc: '点击切换节日主题 — 实景主图、视觉配色与限定菜单同步焕新',
    slabels: { default: '日常花园', newyear: '2027 新年', cny: '新春佳节', pimai: '老挝新年' },
    storyKicker: '01 · THE GARDEN HOUSE',
    storyTitle: '咖啡、鲜花与老挝老木屋的静谧时光。',
    storyNote: '坐落于万象 Phontongsawat 街区，将自家烘焙咖啡香、现烤黄油酥点与生机盎然的植物庭院融为一体。',
    c1Tag: 'NO. 01 · COFFEE BAR',
    c1Title: '招牌手冲与特调咖啡',
    c1Body: '丝滑 Dirty 脏咖啡、清爽柚子冰美式与现刷宇治抹茶，每杯现场制作。',
    c2Tag: 'NO. 02 · MORNING BAKE & FLORA',
    c2Title: '每日现烤酥点与花艺',
    c2Body: '法式黄油可颂、黑巧丹麦酥与手作胡萝卜蛋糕，搭配当季鲜花束与陶瓷盆栽。',
    v1Lbl: '店铺地址',
    v1Val: '585 Phontongsawat, Chanthabouly, Vientiane',
    v1Link: '打开 Google 地图导航 ↗',
    v2Lbl: '营业时间',
    v2Val: '08:00 – 16:00（每周二店休）',
    v2Sub: '周一、周三至周日正常营业',
    v3Lbl: '联系与关注',
    menuKicker: '02 · HOUSE MENU',
    menuTitle: '咖啡、烘焙与花艺菜单',
    sampleNote: '* 当前为展示样板菜单 — 24–48 小时内可替换为 KHOON 真实菜品图与价格。',
    cats: { all: '全部', coffee: '咖啡', tea: '茶与抹茶', bakery: '烘焙甜点', flora: '鲜花绿植' },
    folioTitle: '点单清单',
    clearOrder: '清空',
    folioEmpty: '点击 + 选择饮品或甜点，向店员出示或一键发送至门店 WhatsApp。',
    notePh: '备注：3号桌、少糖...',
    totalLbl: '合计',
    waBtn: '通过 WhatsApp 发送订单 ↗',
    staffBtn: '向店员出示清单',
    trayOpen: '查看清单 ↗',
    modalTitle: '点单详情 — KHOON ຄູນ',
    itemsWord: '件商品',
    waOrderIntro: '您好 KHOON，我想点以下餐品：',
    waOrderNote: '备注：',
    waOrderTotal: '总计：',
    waEmpty: '您好 KHOON，想咨询今日咖啡或鲜花预订。',
    lavenKicker: 'CONCEPT PREVIEW BY LAVEN STUDIO · VIENTIANE',
    lavenTitle: '为 KHOON ຄູນ 定制的实景网页方案',
    lavenDesc: '本样板专为 KHOON 打造 — 48 小时内即可替换为门店实拍照片与真实菜单上线（首季节日主题免费升级）。',
    lavenCta: 'WhatsApp 联系 LAVEN ↗',
    lavenWaMsg: '你好 LAVEN，我看了 KHOON 的预览网站，想了解更多细节。',
  },
};

const VALID_LANGS = ['lo', 'en', 'th', 'zh'];
const VALID_SEASONS = ['default', 'newyear', 'cny', 'pimai'];

const params = new URLSearchParams(window.location.search);
let lang = VALID_LANGS.includes(params.get('lang')) ? params.get('lang') : 'lo';
let season = VALID_SEASONS.includes(params.get('season')) ? params.get('season') : 'default';
let activeCat = 'all';
let orderNote = '';
const cart = new Map(); // id -> { qty, customItem? }
const loadedFonts = new Set();

function ensureScriptFont(code) {
  if (code === 'th' && !loadedFonts.has('th')) {
    loadedFonts.add('th');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600&display=swap';
    document.head.appendChild(link);
  } else if (code === 'zh' && !loadedFonts.has('zh')) {
    loadedFonts.add('zh');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600&display=swap';
    document.head.appendChild(link);
  }
}

function fmtLak(n) {
  return `${Math.round(n).toLocaleString('en-US')} LAK`;
}
function fmtUsd(n) {
  return `≈ $${(n / FX).toFixed(2)} USD`;
}
function $(id) {
  return document.getElementById(id);
}
function setText(id, val) {
  const el = $(id);
  if (el) el.textContent = val;
}

// ==========================================================================
// ARCHITECTURAL SEASONAL SVG CRESTS (Zero innerHTML — Pure DOM SVG Creation)
// ==========================================================================
function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

function renderSeasonCrest(s) {
  const host = $('seasonCrest');
  if (!host) return;
  host.replaceChildren();
  const svg = svgEl('svg', { viewBox: '0 0 80 80', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.1' });

  if (s === 'default') {
    // Botanical leaf sprig inside fine architectural circle
    svg.append(
      svgEl('circle', { cx: 40, cy: 40, r: 34, opacity: '0.5' }),
      svgEl('path', { d: 'M40 60 C40 42, 40 28, 40 20' }),
      svgEl('path', { d: 'M40 48 C28 45, 25 35, 34 30 C38 35, 39 42, 40 48 Z' }),
      svgEl('path', { d: 'M40 40 C52 37, 55 27, 46 22 C42 27, 41 34, 40 40 Z' })
    );
  } else if (s === 'newyear') {
    // Precision 8-point brass starburst & double ring
    svg.append(
      svgEl('circle', { cx: 40, cy: 40, r: 34, opacity: '0.55' }),
      svgEl('circle', { cx: 40, cy: 40, r: 28, 'stroke-dasharray': '2 4', opacity: '0.6' }),
      svgEl('path', { d: 'M40 12 L43 37 L68 40 L43 43 L40 68 L37 43 L12 40 L37 37 Z', fill: 'currentColor', 'fill-opacity': '0.14' }),
      svgEl('path', { d: 'M22 22 L58 58 M58 22 L22 58', opacity: '0.55' })
    );
  } else if (s === 'cny') {
    // Traditional vermilion square lattice seal frame
    svg.append(
      svgEl('rect', { x: 10, y: 10, width: 60, height: 60, opacity: '0.8' }),
      svgEl('rect', { x: 16, y: 16, width: 48, height: 48, opacity: '0.55' }),
      svgEl('path', { d: 'M10 24 H24 V10 M70 24 H56 V10 M10 56 H24 V70 M70 56 H56 V70' }),
      svgEl('circle', { cx: 40, cy: 40, r: 10, opacity: '0.85' }),
      svgEl('circle', { cx: 40, cy: 40, r: 3, fill: 'currentColor' })
    );
  } else if (s === 'pimai') {
    // Sculpted 5-petal Dok Champa (Frangipani) blossom emblem
    svg.append(svgEl('circle', { cx: 40, cy: 40, r: 35, opacity: '0.45' }));
    for (let i = 0; i < 5; i++) {
      const g = svgEl('g', { transform: `rotate(${i * 72} 40 40)` });
      g.append(svgEl('path', {
        d: 'M40 37 C34 26, 35 16, 40 13 C45 16, 46 26, 40 37 Z',
        fill: 'currentColor',
        'fill-opacity': '0.16',
      }));
      svg.append(g);
    }
    svg.append(svgEl('circle', { cx: 40, cy: 40, r: 4.5, fill: 'currentColor', 'fill-opacity': '0.8' }));
  }

  host.appendChild(svg);
}

// ==========================================================================
// SUBTLE AMBIENT SEASONAL CANVAS (Pauses on Default / Offscreen / Reduced Motion)
// ==========================================================================
const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let canvasRaf = 0;
let heroVisible = true;
let particles = [];

function initParticles(w, h, mode) {
  const count = mode === 'pimai' ? 22 : mode === 'newyear' ? 28 : mode === 'cny' ? 18 : 0;
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: mode === 'pimai' ? 2.5 + Math.random() * 3.5 : 1.2 + Math.random() * 2.4,
      vx: mode === 'pimai' ? -0.25 + Math.random() * 0.55 : -0.14 + Math.random() * 0.28,
      vy: mode === 'pimai' ? 0.35 + Math.random() * 0.55 : -(0.12 + Math.random() * 0.26),
      a: 0.18 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    });
  }
}

function stopCanvas() {
  if (canvasRaf) {
    cancelAnimationFrame(canvasRaf);
    canvasRaf = 0;
  }
  const c = $('seasonCanvas');
  if (c) {
    const ctx = c.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, c.width, c.height);
  }
}

function startCanvas() {
  stopCanvas();
  if (prefersReduced || season === 'default' || !heroVisible) return;
  const c = $('seasonCanvas');
  if (!c) return;
  const rect = c.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = Math.max(1, Math.floor(rect.width * dpr));
  c.height = Math.max(1, Math.floor(rect.height * dpr));
  const ctx = c.getContext('2d');
  if (!ctx) return;
  ctx.scale(dpr, dpr);
  const w = rect.width;
  const h = rect.height;
  initParticles(w, h, season);

  const color = season === 'pimai' ? '250, 214, 102' : season === 'cny' ? '235, 168, 86' : '242, 210, 140';
  let t = 0;

  function tick() {
    if (season === 'default' || !heroVisible) {
      stopCanvas();
      return;
    }
    t += 0.015;
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx + Math.sin(t + p.phase) * 0.18;
      p.y += p.vy;
      if (p.y < -12) p.y = h + 12;
      if (p.y > h + 12) p.y = -12;
      if (p.x < -12) p.x = w + 12;
      if (p.x > w + 12) p.x = -12;

      const alpha = p.a * (0.65 + 0.35 * Math.sin(t * 1.4 + p.phase));
      ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      if (season === 'pimai') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(t * 0.6 + p.phase);
        ctx.ellipse(0, 0, p.r * 1.35, p.r * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    canvasRaf = requestAnimationFrame(tick);
  }
  canvasRaf = requestAnimationFrame(tick);
}

// ==========================================================================
// RENDERING
// ==========================================================================
function getItemObj(id) {
  const std = MENU.find((m) => m.id === id);
  if (std) return { id: std.id, price: std.price, name: std.name[lang] || std.name.en };
  for (const sp of Object.values(SEASON_SPECIALS)) {
    if (sp.id === id) return { id: sp.id, price: sp.price, name: sp.itemName[lang] || sp.itemName.en };
  }
  return null;
}

function renderSeason() {
  document.documentElement.dataset.season = season;
  document.querySelectorAll('.hero-img').forEach((img) => {
    img.classList.toggle('active', img.dataset.hero === season);
  });
  document.querySelectorAll('.season-tab').forEach((btn) => {
    const active = btn.dataset.season === season;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  renderSeasonCrest(season);

  const feature = $('seasonFeature');
  const sp = SEASON_SPECIALS[season];
  if (sp && feature) {
    feature.hidden = false;
    setText('sfKicker', sp.kicker[lang] || sp.kicker.en);
    setText('sfTitle', sp.title[lang] || sp.title.en);
    setText('sfBody', sp.body[lang] || sp.body.en);
    setText('sfPrice', `${fmtLak(sp.price)} · ${fmtUsd(sp.price)}`);
    const addBtn = $('sfAddBtn');
    if (addBtn) {
      addBtn.textContent = sp.cta[lang] || sp.cta.en;
      addBtn.dataset.specialId = sp.id;
    }
  } else if (feature) {
    feature.hidden = true;
  }

  startCanvas();
}

function renderCategories() {
  const bar = $('catBar');
  if (!bar) return;
  bar.replaceChildren();
  const c = COPY[lang];
  const order = ['all', 'coffee', 'tea', 'bakery', 'flora'];
  for (const key of order) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-btn' + (activeCat === key ? ' active' : '');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', activeCat === key ? 'true' : 'false');
    btn.textContent = c.cats[key];
    btn.addEventListener('click', () => {
      activeCat = key;
      renderCategories();
      renderMenu();
    });
    bar.appendChild(btn);
  }
}

function renderMenu() {
  const list = $('menuList');
  if (!list) return;
  list.replaceChildren();
  const c = COPY[lang];
  const items = activeCat === 'all' ? MENU : MENU.filter((m) => m.cat === activeCat);

  for (const item of items) {
    const row = document.createElement('article');
    row.className = 'menu-item';

    const info = document.createElement('div');
    const meta = document.createElement('div');
    meta.className = 'item-meta';

    const catLbl = document.createElement('span');
    catLbl.className = 'item-cat-label';
    catLbl.textContent = c.cats[item.cat];
    meta.appendChild(catLbl);

    if (item.tag) {
      const tag = document.createElement('span');
      tag.className = 'item-tag';
      tag.textContent = item.tag[lang] || item.tag.en;
      meta.appendChild(tag);
    }

    const h3 = document.createElement('h3');
    h3.className = 'item-name';
    h3.textContent = item.name[lang] || item.name.en;

    const desc = document.createElement('p');
    desc.className = 'item-desc';
    desc.textContent = item.desc[lang] || item.desc.en;

    const price = document.createElement('div');
    price.className = 'item-price';
    price.textContent = fmtLak(item.price);
    const usdSpan = document.createElement('span');
    usdSpan.textContent = fmtUsd(item.price);
    price.appendChild(usdSpan);

    info.append(meta, h3, desc, price);

    const qty = cart.get(item.id) || 0;
    const ctrl = document.createElement('div');
    ctrl.className = 'qty-ctrl';

    const minus = document.createElement('button');
    minus.type = 'button';
    minus.className = 'qty-btn';
    minus.setAttribute('aria-label', `Remove ${item.name.en}`);
    minus.textContent = '−';
    minus.addEventListener('click', () => updateCart(item.id, -1));

    const num = document.createElement('span');
    num.className = 'qty-num';
    num.textContent = String(qty);

    const plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'qty-btn';
    plus.setAttribute('aria-label', `Add ${item.name.en}`);
    plus.textContent = '+';
    plus.addEventListener('click', () => updateCart(item.id, 1));

    ctrl.append(minus, num, plus);
    row.append(info, ctrl);
    list.appendChild(row);
  }
}

function updateCart(id, delta) {
  const next = Math.max(0, (cart.get(id) || 0) + delta);
  if (next === 0) cart.delete(id);
  else cart.set(id, next);
  renderMenu();
  renderOrderState();
}

function buildOrderWaUrl() {
  const c = COPY[lang];
  if (cart.size === 0) {
    return `https://wa.me/${KHOON_WA}?text=${encodeURIComponent(c.waEmpty)}`;
  }
  const lines = [c.waOrderIntro];
  let total = 0;
  for (const [id, qty] of cart.entries()) {
    const item = getItemObj(id);
    if (!item) continue;
    const sub = item.price * qty;
    total += sub;
    lines.push(`• ${qty}× ${item.name} — ${fmtLak(sub)}`);
  }
  if (orderNote.trim()) lines.push(`${c.waOrderNote} ${orderNote.trim()}`);
  lines.push(`${c.waOrderTotal} ${fmtLak(total)} (${fmtUsd(total)})`);
  return `https://wa.me/${KHOON_WA}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function renderOrderState() {
  const c = COPY[lang];
  const rowsHost = $('folioRows');
  const modalRows = $('modalRows');
  const emptyEl = $('folioEmpty');
  const clearBtn = $('clearOrderBtn');
  const tray = $('mobileTray');

  let count = 0;
  let total = 0;

  if (rowsHost) rowsHost.replaceChildren();
  if (modalRows) modalRows.replaceChildren();

  for (const [id, qty] of cart.entries()) {
    const item = getItemObj(id);
    if (!item) continue;
    const sub = item.price * qty;
    count += qty;
    total += sub;

    if (rowsHost) {
      const r = document.createElement('div');
      r.className = 'folio-row';
      const l = document.createElement('span');
      l.textContent = `${qty}× ${item.name}`;
      const p = document.createElement('span');
      p.textContent = fmtLak(sub);
      r.append(l, p);
      rowsHost.appendChild(r);
    }
    if (modalRows) {
      const mr = document.createElement('div');
      mr.className = 'modal-row';
      const ml = document.createElement('span');
      ml.textContent = `${qty}× ${item.name}`;
      const mp = document.createElement('span');
      mp.textContent = fmtLak(sub);
      mr.append(ml, mp);
      modalRows.appendChild(mr);
    }
  }

  const hasItems = count > 0;
  if (emptyEl) emptyEl.hidden = hasItems;
  if (rowsHost) rowsHost.hidden = !hasItems;
  if (clearBtn) clearBtn.hidden = !hasItems;

  setText('folioTotalLak', fmtLak(total));
  setText('folioTotalUsd', fmtUsd(total));
  setText('modalTotalLak', fmtLak(total));
  setText('modalTotalUsd', fmtUsd(total));
  setText('trayCount', `${count} ${c.itemsWord}`);
  setText('trayTotal', fmtLak(total));

  if (tray) tray.classList.toggle('visible', hasItems);

  const waHref = buildOrderWaUrl();
  const fWa = $('folioWaBtn');
  const mWa = $('modalWaBtn');
  if (fWa) fWa.href = waHref;
  if (mWa) mWa.href = waHref;
}

function renderAllCopy() {
  ensureScriptFont(lang);
  document.documentElement.lang = lang;
  const c = COPY[lang];

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  setText('heroKicker', c.heroKicker);
  setText('heroSub', c.heroSub);
  setText('heroLead', c.heroLead);
  setText('heroMenuBtn', c.heroMenuBtn);
  setText('heroMapBtn', c.heroMapBtn);
  setText('lblHours', c.lblHours);
  setText('valHours', c.valHours);
  setText('lblContact', c.lblContact);
  setText('dockKicker', c.dockKicker);
  setText('dockDesc', c.dockDesc);

  document.querySelectorAll('[data-slabel]').forEach((el) => {
    const k = el.dataset.slabel;
    if (c.slabels[k]) el.textContent = c.slabels[k];
  });

  setText('storyKicker', c.storyKicker);
  setText('storyTitle', c.storyTitle);
  setText('storyNote', c.storyNote);
  setText('c1Tag', c.c1Tag);
  setText('c1Title', c.c1Title);
  setText('c1Body', c.c1Body);
  setText('c2Tag', c.c2Tag);
  setText('c2Title', c.c2Title);
  setText('c2Body', c.c2Body);
  setText('v1Lbl', c.v1Lbl);
  setText('v1Val', c.v1Val);
  setText('v1Link', c.v1Link);
  setText('v2Lbl', c.v2Lbl);
  setText('v2Val', c.v2Val);
  setText('v2Sub', c.v2Sub);
  setText('v3Lbl', c.v3Lbl);

  setText('menuKicker', c.menuKicker);
  setText('menuTitle', c.menuTitle);
  setText('sampleNote', c.sampleNote);

  setText('folioTitle', c.folioTitle);
  setText('clearOrderBtn', c.clearOrder);
  setText('folioEmpty', c.folioEmpty);
  setText('folioTotalLbl', c.totalLbl);
  setText('folioWaBtn', c.waBtn);
  setText('openStaffBtn', c.staffBtn);
  setText('trayOpenBtn', c.trayOpen);
  setText('modalTitle', c.modalTitle);
  setText('modalTotalLbl', c.totalLbl);
  setText('modalWaBtn', c.waBtn);

  const n1 = $('orderNoteInput');
  const n2 = $('modalNoteInput');
  if (n1) n1.placeholder = c.notePh;
  if (n2) n2.placeholder = c.notePh;

  setText('lavenKicker', c.lavenKicker);
  setText('lavenTitle', c.lavenTitle);
  setText('lavenDesc', c.lavenDesc);
  const lBtn = $('launchWithLaven');
  if (lBtn) {
    lBtn.textContent = c.lavenCta;
    lBtn.href = `https://wa.me/${LAVEN_WA}?text=${encodeURIComponent(c.lavenWaMsg)}`;
  }

  renderSeason();
  renderCategories();
  renderMenu();
  renderOrderState();
}

// ==========================================================================
// INTERACTIONS & LIFECYCLE
// ==========================================================================
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.lang;
    if (VALID_LANGS.includes(next) && next !== lang) {
      lang = next;
      renderAllCopy();
    }
  });
});

document.querySelectorAll('.season-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.season;
    if (VALID_SEASONS.includes(next)) {
      season = next;
      renderSeason();
    }
  });
});

const sfAddBtn = $('sfAddBtn');
if (sfAddBtn) {
  sfAddBtn.addEventListener('click', () => {
    const id = sfAddBtn.dataset.specialId;
    if (id) updateCart(id, 1);
  });
}

const clearBtn = $('clearOrderBtn');
if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    cart.clear();
    renderMenu();
    renderOrderState();
  });
}

function syncNotes(val) {
  orderNote = val;
  const n1 = $('orderNoteInput');
  const n2 = $('modalNoteInput');
  if (n1 && n1.value !== val) n1.value = val;
  if (n2 && n2.value !== val) n2.value = val;
  renderOrderState();
}
if ($('orderNoteInput')) $('orderNoteInput').addEventListener('input', (e) => syncNotes(e.target.value));
if ($('modalNoteInput')) $('modalNoteInput').addEventListener('input', (e) => syncNotes(e.target.value));

function openModal() {
  const m = $('staffModal');
  if (!m) return;
  if (cart.size === 0) {
    const mRows = $('modalRows');
    if (mRows) {
      mRows.replaceChildren();
      const p = document.createElement('p');
      p.className = 'folio-empty';
      p.textContent = COPY[lang].folioEmpty;
      mRows.appendChild(p);
    }
  }
  m.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const m = $('staffModal');
  if (!m) return;
  m.hidden = true;
  document.body.style.overflow = '';
}
if ($('openStaffBtn')) $('openStaffBtn').addEventListener('click', openModal);
if ($('trayOpenBtn')) $('trayOpenBtn').addEventListener('click', openModal);
if ($('closeModalBtn')) $('closeModalBtn').addEventListener('click', closeModal);
if ($('staffModal')) {
  $('staffModal').addEventListener('click', (e) => {
    if (e.target === $('staffModal')) closeModal();
  });
}
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Topbar scroll state
const topbar = $('topbar');
function syncTopbar() {
  if (!topbar) return;
  topbar.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', syncTopbar, { passive: true });
syncTopbar();

// Pause hero ambient canvas when scrolled past hero
const heroEl = document.querySelector('.hero');
if (heroEl && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    heroVisible = Boolean(entries[0] && entries[0].isIntersecting);
    if (heroVisible && season !== 'default') startCanvas();
    else if (!heroVisible) stopCanvas();
  }, { threshold: 0.05 });
  io.observe(heroEl);
}
window.addEventListener('resize', () => {
  if (season !== 'default' && heroVisible) startCanvas();
}, { passive: true });

renderAllCopy();
