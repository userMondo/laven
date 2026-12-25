// LAVEN Studio — Chanthabouly Garden Villa Direct Reservation Flagship (UTC+7 safe dates, strict CSP, WAI-ARIA radiogroup)
import {
  addCalendarDays,
  attachImageFallback,
  bindRadioGroupKeys,
  diffCalendarDays,
  ensureGoogleFont,
  formatYMD,
  getRate,
  openExternalSafe,
  parseYMD,
  readInitialLang,
  renderEmTuple,
  syncRadioGroupTabIndex,
  todayYMD,
  waLink,
} from './laven-utils.js?v=20261224a';

// ============================================================
// EDIT THIS SINGLE OBJECT TO CUSTOMIZE FOR ANY HOTEL / VILLA
// ============================================================
const PROPERTY = {
  isDemo: true, // Set false for real client previews to warn if whatsappNumber is blank
  mapsUrl: 'https://maps.google.com/?q=Chanthabouly+Vientiane+Laos',
  checkinOut: '14:00 / 12:00',
  name: {
    en: 'Chanthabouly Garden Villa',
    lo: 'ເຮືອນພັກສວນຈັນທະບູລີ',
    zh: '占塔布里花园柚木别墅',
  },
  whatsappNumber: '', // Put client's WhatsApp digits here (e.g. '8562022015759'); blank uses STUDIO_CONFIG
  pickups: {
    none:    { fee: 0,  short: { en: 'None',    lo: 'ບໍ່ຮັບ',      zh: '不需要' }, name: { en: 'No Transfer',      lo: 'ບໍ່ຮັບ',               zh: '不需要接送' } },
    airport: { fee: 10, short: { en: 'Airport', lo: 'ສະໜາມບິນ',   zh: '机场' },   name: { en: 'Airport Transfer', lo: 'ລົດຮັບສະໜາມບິນ',       zh: '机场接机' } },
    railway: { fee: 15, short: { en: 'Railway', lo: 'ລົດໄຟ',      zh: '铁路站' }, name: { en: 'Railway Transfer', lo: 'ລົດຮັບສະຖານີລົດໄຟ',   zh: '铁路站接站' } },
  },
  rooms: [
    {
      id: 'deluxe',
      cat: 'couple',
      usd: 42,
      maxGuests: 2,
      size: '28 m²',
      img: '../assets/stay/room-deluxe.webp',
      name: { en: 'Garden Deluxe King', lo: 'ຫ້ອງດີລັກ ວິວສວນ', zh: '花园豪华大床房' },
      meta: {
        en: 'Private teak balcony, king bed, rain shower, and daily Lao breakfast for two.',
        lo: 'ລະບຽງໄມ້ສັກສ່ວນຕົວ, ຕຽງໃຫຍ່, ຫ້ອງນ້ຳກວ້າງ ແລະ ລວມອາຫານເຊົ້າສຳລັບ 2 ທ່ານ.',
        zh: '私人柚木观景阳台、大床、热带花洒与双人每日老挝风味早餐。',
      },
    },
    {
      id: 'twin',
      cat: 'group',
      usd: 46,
      maxGuests: 3,
      size: '32 m²',
      img: '../assets/stay/room-twin.webp',
      name: { en: 'Teak Twin Suite', lo: 'ຫ້ອງຕຽງຄູ່ ໄມ້ສັກ', zh: '柚木双床套房' },
      meta: {
        en: 'Two queen beds, sunlit garden windows, timber work desk, and breakfast included.',
        lo: '2 ຕຽງໃຫຍ່, ປ່ອງຢ້ຽມວິວສວນແສງທຳມະຊາດ, ໂຕະເຮັດວຽກ ແລະ ລວມອາຫານເຊົ້າ.',
        zh: '两张宽敞双人床、采光落地花园窗、原木书桌与含早礼遇。',
      },
    },
    {
      id: 'family',
      cat: 'group',
      usd: 68,
      maxGuests: 4,
      size: '48 m²',
      img: '../assets/stay/room-family.webp',
      name: { en: 'Mekong Family Loft', lo: 'ຫ້ອງຄອບຄົວ 2 ຊັ້ນ', zh: '湄公河家庭复式房' },
      meta: {
        en: 'Double-height timber loft, private living lounge, up to 4 guests, and free late checkout.',
        lo: 'ຫ້ອງ 2 ຊັ້ນເພດານສູງ, ຫ້ອງນັ່ງຫຼິ້ນສ່ວນຕົວ, ພັກໄດ້ສູງສຸດ 4 ຄົນ ແລະ ເຊັກເອົາຊ້າຟຣີ.',
        zh: '挑高柚木复式空间、独立会客厅、最多入住 4 位宾客并享免费延迟退房。',
      },
    },
  ],
};

const TEXT = {
  en: {
    back: '← Portfolio',
    secStory: '01 · Sanctuary',
    secSuites: '02 · Suites & Rates',
    demoTag: '02 / DIRECT RESERVATION STUDY',
    heroKicker: 'CHANTHABOULY, VIENTIANE · DIRECT RATE −15%',
    heroTitle: ['Quiet ', 'Teak Sanctuary', '.'],
    sub: 'Indochine teak courtyard suites three minutes from the Mekong Riverfront. Book direct via WhatsApp for 15% lower rates, daily Lao breakfast, and private airport or railway transfers.',
    heroCta1: 'Reserve Your Stay ↓',
    heroCta2: 'Explore Suites',
    h1: '3 MIN · MEKONG RIVERFRONT',
    h1v: 'Quiet heritage lane in Chanthabouly · Night Market walk',
    h2: 'DIRECT RATE · −15% OFF OTAS',
    h2v: 'Daily breakfast included · Zero platform commissions',
    h3: 'AIRPORT & RAILWAY PICKUP',
    h3v: 'Private van transfers · Settle via Cash or BCEL One',
    spacesK: 'THE SANCTUARY',
    spacesT: 'Teak architecture built for slow mornings.',
    spacesNote: 'CHANTHABOULY GARDEN VILLA · VIENTIANE',
    sp0k: '00 · GARDEN VERANDAS',
    sp0t: 'Breezy Teak Shutters',
    sp0p: 'Floor-to-ceiling louvered hardwood doors opening straight to frangipani shade, handwoven rattan seating, and cool morning air.',
    sp1k: '01 · LIMEWASH & LINEN',
    sp1t: 'Sunlit Calm Interiors',
    sp1p: 'Hand-troweled mineral plaster, crisp cotton bedding, and bespoke timber writing desks designed for rest or remote work.',
    sp2k: '02 · MEZZANINE LIVING',
    sp2t: 'Private Family Lofts',
    sp2p: 'Soaring pitched timber ceilings with an upstairs bedroom gallery, sunlit downstairs salon, and complimentary late checkout.',
    suitesK: 'SECTION 02 · PRIVATE SUITES & DIRECT RATES',
    suitesT: 'Select a suite & reserve direct.',
    suitesP: 'Zero OTA fees — compare suites below and send a ready-to-confirm booking straight to reception on WhatsApp.',
    zeroOta: '0% OTA COMMISSION · −15% DIRECT',
    cats: { all: 'All Suites', couple: 'Couples · 2 Guests', group: 'Family & Friends · 3–4' },
    selLabel: 'SELECTED SUITE',
    maxGuestsFmt: (n) => `MAX ${n} GUESTS`,
    bookTitle: 'Direct Reservation',
    bookSub: 'No credit card required. Instant room confirmation from reception on WhatsApp.',
    ciLabel: 'Check-in',
    coLabel: 'Check-out',
    gLabel: 'Guests',
    maxPrefix: 'MAX ',
    decGuestAria: 'Decrease guests',
    incGuestAria: 'Increase guests',
    tLabel: 'Transfer',
    included: 'Free',
    nameLabel: 'Guest Name',
    namePh: 'e.g. Alex / Somchai',
    bookBtn: 'Reserve via WhatsApp ↗',
    jumpReserve: 'Reserve ↓',
    micro: 'Average reply under 10 minutes · English, Lao & Chinese',
    metaLocK: 'LOCATION',
    metaLocV: 'Chanthabouly · Google Maps ↗',
    metaCheckK: 'CHECK-IN / OUT',
    metaPayK: 'PAYMENT',
    metaPayV: 'BCEL One · Cash',
    perNight: '/ night',
    nightOne: 'night',
    nightMany: 'nights',
    selectValidDates: 'Select valid dates',
    selected: 'SELECTED',
    builtBy: 'BUILT BY',
    wantSite: 'COMMISSION FOR YOUR HOTEL, CLINIC OR SPA',
    dateError: 'Please choose valid check-in and check-out dates (check-out after check-in).',
    coAdjustedNotice: 'Check-out adjusted to minimum 1 night after check-in.',
    ciAdjustedNotice: 'Check-in cannot be in the past; adjusted to today.',
    guestClampedNotice: (max, room) => `Guests adjusted to ${max} (maximum for ${room}).`,
    langAria: 'Language switcher',
    catAria: 'Suite filters',
    jumpAria: 'Selected suite shortcut',
    titleSuffix: 'Direct Reservations',
    waIntro: `Hello ${PROPERTY.name.en}! Direct reservation inquiry:`,
    waGuestDefault: 'Guest',
    waTotal: 'Total',
    waAvail: 'Is this room available?',
    waStudio: `Hi Laven! I saw your ${PROPERTY.name.en} reservation study and want one for my hotel.`,
  },
  lo: {
    back: '← ໜ້າຫຼັກ',
    secStory: '01 · ບັນຍາກາດ',
    secSuites: '02 · ຫ້ອງພັກ & ຈອງ',
    demoTag: '02 / ຕົວຢ່າງໜ້າຈອງຕົງ WHATSAPP',
    heroKicker: 'ຈັນທະບູລີ, ວຽງຈັນ · ຈອງຕົງຫຼຸດ 15%',
    heroTitle: ['ວິນລ່າ ', 'ໄມ້ສັກແຄມຂອງ', ''],
    sub: 'ເຮືອນພັກບູຕິກໄມ້ສັກບັນຍາກາດງຽບສະຫງົບ ຍ່າງໄປແຄມຂອງພຽງ 3 ນາທີ — ຈອງຕົງຜ່ານ WhatsApp ລາຄາດີກວ່າ 15% ພ້ອມອາຫານເຊົ້າ ແລະ ລົດຮັບ-ສົ່ງສະໜາມບິນ/ລົດໄຟ.',
    heroCta1: 'ຈອງຫ້ອງພັກຕົງ ↓',
    heroCta2: 'ເບິ່ງຫ້ອງພັກທັງໝົດ',
    h1: '3 ນາທີ · ແຄມຂອງ',
    h1v: 'ຊອຍງຽບສະຫງົບເຂດຈັນທະບູລີ · ຍ່າງໄປຕະຫຼາດກາງຄືນໄດ້',
    h2: 'ຈອງຕົງ · ຫຼຸດ 15% ຈາກແອັບ',
    h2v: 'ລວມອາຫານເຊົ້າທຸກເຊົ້າ · ບໍ່ເສຍຄ່າຄອມໃຫ້ Agoda',
    h3: 'ລົດຮັບ-ສົ່ງສະໜາມບິນ & ລົດໄຟ',
    h3v: 'ຈັດລົດສ່ວນຕົວໃຫ້ໄດ້ · ຊຳລະເງິນສົດ ຫຼື BCEL One',
    spacesK: 'ບັນຍາກາດທີ່ພັກ',
    spacesT: 'ສະຖາປັດຕະຍະກຳໄມ້ສັກ ທີ່ງຽບສະຫງົບ.',
    spacesNote: 'CHANTHABOULY GARDEN VILLA · ວຽງຈັນ',
    sp0k: '00 · ລະບຽງສວນສ່ວນຕົວ',
    sp0t: 'ປະຕູໄມ້ສັກເປີດຮັບລົມ',
    sp0p: 'ປະຕູບານເກັດໄມ້ສັກເປີດອອກສູ່ສວນດອກຈຳປາ ພ້ອມມຸມນັ່ງຈິບກາເຟຍາມເຊົ້າ.',
    sp1k: '01 · ແສງທຳມະຊາດ & ຄວາມສະບາຍ',
    sp1t: 'ຫ້ອງພັກໂປ່ງໂລ່ງສະອາດຕາ',
    sp1p: 'ຜະໜັງປູນຂັດມັນໂທນອົບອຸ່ນ, ເຄື່ອງນອນຝ້າຍນຸ້ມ ແລະ ໂຕະໄມ້ສຳລັບພັກຜ່ອນ ຫຼື ເຮັດວຽກ.',
    sp2k: '02 · ຫ້ອງຄອບຄົວ 2 ຊັ້ນ',
    sp2t: 'Loft ໄມ້ສັກກວ້າງຂວາງ',
    sp2p: 'ເພດານສູງໂປ່ງ ພ້ອມຊັ້ນລອຍສ່ວນຕົວ, ຫ້ອງນັ່ງຫຼິ້ນຊັ້ນລຸ່ມ ແລະ ສິດເຊັກເອົາຊ້າຟຣີ.',
    suitesK: 'ສ່ວນທີ 02 · ຫ້ອງພັກ & ລາຄາຈອງຕົງ',
    suitesT: 'ເລືອກຫ້ອງພັກ ແລະ ຈອງຕົງທາງ WhatsApp.',
    suitesP: 'ບໍ່ເສຍຄ່າຄອມໃຫ້ແອັບ — ເລືອກຫ້ອງ ແລະ ວັນທີດ້ານລຸ່ມ ແລ້ວສົ່ງຂໍ້ມູນຈອງເຂົ້າ WhatsApp ຂອງໂຮງແຮມໄດ້ທັນທີ.',
    zeroOta: '0% ຄ່າຄອມ · ຈອງຕົງຫຼຸດ 15%',
    cats: { all: 'ທັງໝົດ', couple: 'ສຳລັບ 2 ທ່ານ', group: 'ຄອບຄົວ & ໝູ່ເພື່ອນ (3–4)' },
    selLabel: 'ຫ້ອງທີ່ເລືອກ',
    maxGuestsFmt: (n) => `ສູງສຸດ ${n} ຄົນ`,
    bookTitle: 'ຈອງຫ້ອງພັກຕົງ',
    bookSub: 'ບໍ່ຕ້ອງໃຊ້ບັດເຄຣດິດ · ຄອນເຟີມຫ້ອງວ່າງໄວທາງ WhatsApp.',
    ciLabel: 'ມື້ເຂົ້າພັກ',
    coLabel: 'ມື້ເຊັກເອົາ',
    gLabel: 'ຈຳນວນຄົນພັກ',
    maxPrefix: 'ສູງສຸດ ',
    decGuestAria: 'ຫຼຸດຈຳນວນຄົນພັກ',
    incGuestAria: 'ເພີ່ມຈຳນວນຄົນພັກ',
    tLabel: 'ລົດຮັບ-ສົ່ງ',
    included: '—',
    nameLabel: 'ຊື່ຜູ້ຈອງ',
    namePh: 'ເຊັ່ນ: ສົມຊາຍ / Alex',
    bookBtn: 'ຈອງຜ່ານ WHATSAPP ↗',
    jumpReserve: 'ຈອງຫ້ອງ ↓',
    micro: 'ຕອບໄວພາຍໃນ 10 ນາທີ · ລາວ, ອັງກິດ & ຈີນ',
    metaLocK: 'ທີ່ຕັ້ງ',
    metaLocV: 'ຈັນທະບູລີ · Google Maps ↗',
    metaCheckK: 'ເຊັກອິນ / ເຊັກເອົາ',
    metaPayK: 'ຊ່ອງທາງຊຳລະ',
    metaPayV: 'BCEL One · ເງິນສົດ',
    perNight: '/ ຄືນ',
    nightOne: 'ຄືນ',
    nightMany: 'ຄືນ',
    selectValidDates: 'ເລືອກວັນທີໃຫ້ຖືກກ່ອນ',
    selected: 'ເລືອກແລ້ວ',
    builtBy: 'ອອກແບບໂດຍ',
    wantSite: 'ຢາກໄດ້ໜ້າຈອງແບບນີ້ໃຫ້ໂຮງແຮມ, ຄລີນິກ ຫຼື ສະປາ',
    dateError: 'ເລືອກມື້ເຂົ້າພັກ ແລະ ມື້ເຊັກເອົາໃຫ້ຖືກກ່ອນ (ມື້ເຊັກເອົາຕ້ອງຢູ່ຫຼັງມື້ເຂົ້າພັກ).',
    coAdjustedNotice: 'ປັບມື້ເຊັກເອົາໃຫ້ຢ່າງໜ້ອຍ 1 ຄືນຫຼັງມື້ເຂົ້າພັກແລ້ວ.',
    ciAdjustedNotice: 'ເລືອກວັນທີຍ້ອນຫຼັງບໍ່ໄດ້; ປັບເປັນມື້ນີ້ໃຫ້ແລ້ວ.',
    guestClampedNotice: (max, room) => `ປັບຈຳນວນຄົນພັກເປັນ ${max} ຄົນ (ສູງສຸດສຳລັບ ${room}).`,
    langAria: 'ເລືອກພາສາ',
    catAria: 'ກັ່ນຕອງຫ້ອງພັກ',
    jumpAria: 'ທາງລັດໄປຟອມຈອງຫ້ອງ',
    titleSuffix: 'ຈອງຫ້ອງພັກຕົງ',
    waIntro: `ສະບາຍດີ ${PROPERTY.name.en}! ຂໍເຊັກຫ້ອງວ່າງແດ່:`,
    waGuestDefault: 'ແຂກ',
    waTotal: 'ລວມທັງໝົດ',
    waAvail: 'ຫ້ອງນີ້ຍັງວ່າງຢູ່ບໍ?',
    waStudio: `ສະບາຍດີ Laven! ເຫັນຕົວຢ່າງໜ້າຈອງ ${PROPERTY.name.en} ແລ້ວມັກຫຼາຍ ຢາກເຮັດໃຫ້ໂຮງແຮມ.`,
  },
  zh: {
    back: '← 作品集',
    secStory: '01 · 别墅风貌',
    secSuites: '02 · 套房与预订',
    demoTag: '02 / 酒店直订演示',
    heroKicker: '万象占塔布里区 · 官网直订立省 15%',
    heroTitle: ['湄公河畔', '柚木静谧别墅', ''],
    sub: '步行 3 分钟即达湄公河夜市。通过 WhatsApp 官网直订享 15% 优惠、每日老挝风味早餐，以及机场与中老铁路专车接送。',
    heroCta1: '立即预订 ↓',
    heroCta2: '浏览套房',
    h1: '步行 3 分钟 · 湄公河',
    h1v: '占塔布里静谧老街 · 步行即达夜市与咖啡馆',
    h2: '官网直订 · 比平台省 15%',
    h2v: '含双人早餐 · 无第三方预订佣金',
    h3: '机场与中老铁路接送',
    h3v: '专车直达别墅 · 支持现金或 BCEL One 到店付款',
    spacesK: '别墅空间',
    spacesT: '专为慢节奏清晨打造的柚木庭院。',
    spacesNote: 'CHANTHABOULY GARDEN VILLA · 万象',
    sp0k: '00 · 花园露台',
    sp0t: '法式百叶柚木长门',
    sp0p: '推开雕花柚木门即见鸡蛋花树影与手编藤椅，在微风中享用万象晨光。',
    sp1k: '01 · 肌理灰泥与亚麻',
    sp1t: '明亮宁静的起居美学',
    sp1p: '温润矿物质灰泥墙面、亲肤棉麻床品与原木书桌，兼顾度假与轻办公。',
    sp2k: '02 · 挑高复式套房',
    sp2t: '私密家庭阁楼空间',
    sp2p: '挑高斜顶木结构配独立楼下客厅，轻松容纳一家四口并享延迟退房。',
    suitesK: '第 02 部分 · 套房与官网直订价',
    suitesT: '挑选套房，WhatsApp 官网直订。',
    suitesP: '免第三方平台佣金——对比下方套房与接送方案，一键发送预订信息至别墅前台。',
    zeroOta: '0% 平台佣金 · 直订省 15%',
    cats: { all: '全部套房', couple: '双人入住', group: '家庭及好友 (3–4人)' },
    selLabel: '已选套房',
    maxGuestsFmt: (n) => `最多入住 ${n} 位`,
    bookTitle: 'WhatsApp 直订',
    bookSub: '无需信用卡，前台通常 10 分钟内通过 WhatsApp 确认房态。',
    ciLabel: '入住日期',
    coLabel: '退房日期',
    gLabel: '入住人数',
    maxPrefix: '最多 ',
    decGuestAria: '减少人数',
    incGuestAria: '增加人数',
    tLabel: '接送服务',
    included: '—',
    nameLabel: '您的姓名',
    namePh: '例如：张伟 / Alex',
    bookBtn: '通过 WHATSAPP 预订 ↗',
    jumpReserve: '立即预订 ↓',
    micro: '通常 10 分钟内回复 · 中文、英语及老挝语',
    metaLocK: '地址',
    metaLocV: '占塔布里区 · Google Maps ↗',
    metaCheckK: '入住 / 退房',
    metaPayK: '支付方式',
    metaPayV: 'BCEL One · 现金',
    perNight: '/ 晚',
    nightOne: '晚',
    nightMany: '晚',
    selectValidDates: '请选择有效日期',
    selected: '已选择',
    builtBy: '制作',
    wantSite: '为您的酒店、诊所或水疗定制直订页',
    dateError: '请选择有效的入住和退房日期（退房日期需晚于入住日期）。',
    coAdjustedNotice: '退房日期已自动调整为入住次日（最少 1 晚）。',
    ciAdjustedNotice: '入住日期不可早于今日，已为您调整为今天。',
    guestClampedNotice: (max, room) => `入住人数已调整为 ${max} 位（${room} 最多入住人数）。`,
    langAria: '语言切换',
    catAria: '套房筛选',
    jumpAria: '快速跳转至预订表单',
    titleSuffix: '官网直订',
    waIntro: `您好 ${PROPERTY.name.en}，我想咨询官网直订：`,
    waGuestDefault: '宾客',
    waTotal: '总计',
    waAvail: '请问这些日期还有空房吗？',
    waStudio: `您好 Laven！我看到了 ${PROPERTY.name.en} 直订演示，想为我的酒店定制。`,
  },
};

const ZH_FONT_HREF = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&display=swap';

if (!PROPERTY.isDemo && !PROPERTY.whatsappNumber) {
  console.warn(`[LAVEN] PROPERTY.whatsappNumber is empty for "${PROPERTY.name.en}" — inquiries will fall back to STUDIO_CONFIG.`);
}

function formatPickupFull(pickup, code) {
  const base = pickup.name[code] || pickup.name.en;
  return pickup.fee > 0 ? `${base} (+$${pickup.fee})` : base;
}

function formatPickupNote(pickup, code) {
  const base = pickup.name[code] || pickup.name.en;
  return `+ ${base} ($${pickup.fee})`;
}

const suiteTabsEl = document.getElementById('suiteTabs');
const roomListEl = document.getElementById('roomList');
const ciInput = document.getElementById('checkin');
const coInput = document.getElementById('checkout');
const guestsDecBtn = document.getElementById('guestsDec');
const guestsIncBtn = document.getElementById('guestsInc');
const guestsValEl = document.getElementById('guestsVal');
const guestsCapEl = document.getElementById('guestsCap');
const transferGroupEl = document.getElementById('transferGroup');
const guestNameInput = document.getElementById('guestName');
const formNoticeEl = document.getElementById('formNotice');
const dateErrorEl = document.getElementById('dateError');
const formEl = document.getElementById('bookingForm');
const bookBtn = document.getElementById('bookBtn');
const mobileJumpBar = document.getElementById('mobileJumpBar');
const studioFoot = document.getElementById('studioFoot');

document.querySelectorAll('.hero-bg, .crest-mark img, .space-photo img').forEach((img) => {
  attachImageFallback(img, img.parentElement);
});

if ('IntersectionObserver' in window) {
  const suitesBanner = document.getElementById('suites');
  const secLinks = Array.from(document.querySelectorAll('[data-sec-link]'));
  const setActiveSec = (id) => {
    secLinks.forEach((a) => a.classList.toggle('active', a.dataset.secLink === id));
  };
  const secObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSec('suites');
        else if (entry.boundingClientRect.top > 0) setActiveSec('sanctuaryStory');
      });
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
  );
  if (suitesBanner) secObs.observe(suitesBanner);
}

let lang = 'en';
let activeCat = 'all';
let selectedId = PROPERTY.rooms[0].id;
let guestCount = 2;
let selectedTransfer = 'none';
let activeNotice = null;
const roomRefs = new Map();
const transferRefs = new Map();

// Initialize default dates: tomorrow -> +2 nights (strictly local calendar)
const todayCal = todayYMD();
const d1 = addCalendarDays(todayCal, 1);
const d2 = addCalendarDays(todayCal, 3);
ciInput.min = formatYMD(todayCal.y, todayCal.m, todayCal.d);
ciInput.value = formatYMD(d1.y, d1.m, d1.d);
const minCoInit = addCalendarDays(d1, 1);
coInput.min = formatYMD(minCoInit.y, minCoInit.m, minCoInit.d);
coInput.value = formatYMD(d2.y, d2.m, d2.d);

function getSelectedRoom() {
  return PROPERTY.rooms.find((r) => r.id === selectedId) || PROPERTY.rooms[0];
}

function renderNotice() {
  if (!activeNotice) {
    formNoticeEl.hidden = true;
    return;
  }
  const t = TEXT[lang];
  if (activeNotice.type === 'coAdjusted') {
    formNoticeEl.textContent = t.coAdjustedNotice;
  } else if (activeNotice.type === 'ciAdjusted') {
    formNoticeEl.textContent = t.ciAdjustedNotice;
  } else if (activeNotice.type === 'guestClamped') {
    const rName = activeNotice.room.name[lang] || activeNotice.room.name.en;
    formNoticeEl.textContent = t.guestClampedNotice(activeNotice.max, rName);
  }
  formNoticeEl.hidden = false;
}

function setNotice(notice) {
  activeNotice = notice;
  renderNotice();
}

function buildTabsOnce() {
  const frag = document.createDocumentFragment();
  Object.keys(TEXT.en.cats).forEach((key) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab';
    btn.dataset.cat = key;
    frag.appendChild(btn);
  });
  suiteTabsEl.appendChild(frag);
}

function syncTabs() {
  const cats = TEXT[lang].cats;
  suiteTabsEl.querySelectorAll('.tab').forEach((btn) => {
    const key = btn.dataset.cat;
    const on = activeCat === key;
    btn.textContent = cats[key] || key;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
}

function buildTransferButtonsOnce() {
  const frag = document.createDocumentFragment();
  Object.keys(PROPERTY.pickups).forEach((key) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'transfer-opt';
    btn.setAttribute('role', 'radio');
    btn.dataset.transfer = key;

    const labelSpan = document.createElement('span');
    const feeSmall = document.createElement('small');
    btn.append(labelSpan, feeSmall);
    frag.appendChild(btn);
    transferRefs.set(key, { btn, labelSpan, feeSmall });
  });
  transferGroupEl.textContent = '';
  transferGroupEl.appendChild(frag);
}

function syncTransferButtons() {
  const t = TEXT[lang];
  const btns = [];
  let activeBtn = null;
  Object.entries(PROPERTY.pickups).forEach(([key, p]) => {
    const ref = transferRefs.get(key);
    if (!ref) return;
    const on = selectedTransfer === key;
    ref.btn.setAttribute('aria-checked', String(on));
    ref.labelSpan.textContent = p.short[lang] || p.short.en;
    ref.feeSmall.textContent = p.fee > 0 ? `+$${p.fee}` : t.included;
    btns.push(ref.btn);
    if (on) activeBtn = ref.btn;
  });
  syncRadioGroupTabIndex(btns, activeBtn);
}

function syncGuestStepper(room, notifyIfClamped) {
  const t = TEXT[lang];
  const maxG = room.maxGuests || 4;
  const prevVal = guestCount;
  guestCount = Math.min(maxG, Math.max(1, guestCount));
  guestsValEl.textContent = String(guestCount);
  guestsCapEl.textContent = `${t.maxPrefix}${maxG}`;
  guestsDecBtn.disabled = guestCount <= 1;
  guestsIncBtn.disabled = guestCount >= maxG;
  guestsDecBtn.setAttribute('aria-label', t.decGuestAria);
  guestsIncBtn.setAttribute('aria-label', t.incGuestAria);

  if (notifyIfClamped && prevVal > maxG) {
    setNotice({ type: 'guestClamped', max: maxG, room });
  }
}

function buildRoomsDomOnce() {
  const rate = getRate();
  const frag = document.createDocumentFragment();

  PROPERTY.rooms.forEach((r) => {
    const card = document.createElement('article');
    card.className = 'room-card';
    card.dataset.id = r.id;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    const thumb = document.createElement('div');
    thumb.className = 'suite-thumb';
    const img = document.createElement('img');
    img.src = r.img;
    img.width = 720;
    img.height = 405;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = r.name.en;
    attachImageFallback(img, thumb);
    thumb.appendChild(img);

    const main = document.createElement('div');
    main.className = 'room-main';
    const kicker = document.createElement('div');
    kicker.className = 'room-kicker mono';
    const titleEl = document.createElement('h3');
    titleEl.className = 'room-name';
    const metaEl = document.createElement('p');
    metaEl.className = 'room-meta';
    main.append(kicker, titleEl, metaEl);

    const priceBox = document.createElement('div');
    priceBox.className = 'room-price';
    const strong = document.createElement('strong');
    const lakSmall = document.createElement('small');
    lakSmall.className = 'mono';
    lakSmall.textContent = `≈ ${(r.usd * rate).toLocaleString('en-US')} LAK`;
    const flag = document.createElement('span');
    flag.className = 'selected-flag mono';
    priceBox.append(strong, lakSmall, flag);

    card.append(thumb, main, priceBox);
    frag.appendChild(card);

    roomRefs.set(r.id, { card, img, kicker, titleEl, metaEl, strong, flag });
  });

  roomListEl.appendChild(frag);
}

function syncRoomsState() {
  const t = TEXT[lang];
  PROPERTY.rooms.forEach((r) => {
    const ref = roomRefs.get(r.id);
    if (!ref) return;
    const isSel = r.id === selectedId;
    ref.card.classList.toggle('selected', isSel);
    ref.card.setAttribute('aria-pressed', String(isSel));
    ref.card.hidden = activeCat !== 'all' && r.cat !== activeCat;
    ref.kicker.textContent = `${r.size} · ${t.maxGuestsFmt(r.maxGuests)}`;
    const localizedName = r.name[lang] || r.name.en;
    ref.titleEl.textContent = localizedName;
    ref.img.alt = localizedName;
    ref.metaEl.textContent = r.meta[lang] || r.meta.en;
    ref.strong.textContent = `$${r.usd} ${t.perNight}`;
    ref.flag.hidden = !isSel;
    ref.flag.textContent = t.selected;
  });
}

function onCheckinChange() {
  const t = TEXT[lang];
  const ci = parseYMD(ciInput.value);
  if (!ci) {
    setNotice(null);
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    return;
  }
  const minAllowed = todayYMD();
  let adjusted = null;
  let clampedCi = ci;
  if (diffCalendarDays(minAllowed, ci) < 0) {
    clampedCi = minAllowed;
    ciInput.value = formatYMD(clampedCi.y, clampedCi.m, clampedCi.d);
    adjusted = { type: 'ciAdjusted' };
  }
  const nextDay = addCalendarDays(clampedCi, 1);
  coInput.min = formatYMD(nextDay.y, nextDay.m, nextDay.d);
  const co = parseYMD(coInput.value);
  if (!co) {
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    setNotice(adjusted);
    return;
  }
  if (diffCalendarDays(clampedCi, co) <= 0) {
    coInput.value = formatYMD(nextDay.y, nextDay.m, nextDay.d);
    adjusted = { type: 'coAdjusted' };
  }
  dateErrorEl.hidden = true;
  setNotice(adjusted);
}

function onCheckoutChange() {
  const t = TEXT[lang];
  const ci = parseYMD(ciInput.value);
  const co = parseYMD(coInput.value);
  if (!co || !ci) {
    setNotice(null);
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    return;
  }
  if (diffCalendarDays(ci, co) <= 0) {
    const nextDay = addCalendarDays(ci, 1);
    coInput.value = formatYMD(nextDay.y, nextDay.m, nextDay.d);
    dateErrorEl.hidden = true;
    setNotice({ type: 'coAdjusted' });
    return;
  }
  dateErrorEl.hidden = true;
  setNotice(null);
}

function getBookingState() {
  const room = getSelectedRoom();
  const ciCal = parseYMD(ciInput.value);
  const coCal = parseYMD(coInput.value);
  const today = todayYMD();
  const ciValid = Boolean(ciCal && diffCalendarDays(today, ciCal) >= 0);
  const rawNights = diffCalendarDays(ciCal, coCal);
  const validDates = Boolean(ciValid && coCal && rawNights > 0);
  const nights = validDates ? rawNights : 0;
  const pickupKey = Object.prototype.hasOwnProperty.call(PROPERTY.pickups, selectedTransfer)
    ? selectedTransfer
    : 'none';
  const pickup = PROPERTY.pickups[pickupKey];
  const rate = getRate();
  const totalUsd = validDates ? room.usd * nights + pickup.fee : 0;
  const totalLak = totalUsd * rate;

  return {
    room,
    ciStr: ciInput.value,
    coStr: coInput.value,
    ciValid,
    validDates,
    nights,
    guests: String(guestCount),
    pickupKey,
    pickup,
    totalUsd,
    totalLak,
  };
}

function buildBookingMessage(st) {
  const t = TEXT[lang];
  const name = guestNameInput.value.trim().slice(0, 80) || t.waGuestDefault;
  const nightWord = st.nights === 1 ? t.nightOne : t.nightMany;
  const roomName = st.room.name[lang] || st.room.name.en;
  const staffEn = lang !== 'en' ? ` (${st.room.name.en})` : '';
  return [
    t.waIntro,
    `${t.nameLabel}: ${name}`,
    `${roomName}${staffEn} ($${st.room.usd}${t.perNight})`,
    `${st.ciStr} → ${st.coStr} (${st.nights} ${nightWord})`,
    `${t.gLabel}: ${st.guests}`,
    `${t.tLabel}: ${formatPickupFull(st.pickup, lang)}`,
    `${t.waTotal}: $${st.totalUsd} (≈ ${st.totalLak.toLocaleString('en-US')} LAK)`,
    t.waAvail,
  ].join('\n');
}

function updateEstimate() {
  const t = TEXT[lang];
  const st = getBookingState();
  const roomName = st.room.name[lang] || st.room.name.en;
  const estLabelEl = document.getElementById('estLabel');
  const estRoomEl = document.getElementById('estRoom');
  const pNote = document.getElementById('estPickup');
  const estUsdEl = document.getElementById('estUsd');
  const estLakEl = document.getElementById('estLak');

  document.getElementById('selSuiteName').textContent = roomName;
  document.getElementById('selSuiteCap').textContent = t.maxGuestsFmt(st.room.maxGuests);
  document.getElementById('selSuiteRate').textContent = `$${st.room.usd} ${t.perNight}`;

  estRoomEl.textContent = roomName;
  if (!st.validDates) {
    estLabelEl.textContent = t.selectValidDates;
    pNote.hidden = true;
    estUsdEl.textContent = '—';
    estLakEl.hidden = true;
    bookBtn.classList.add('disabled');
    bookBtn.setAttribute('aria-disabled', 'true');
    bookBtn.href = '#';
  } else {
    const nightWord = st.nights === 1 ? t.nightOne : t.nightMany;
    estLabelEl.textContent = `${st.nights} ${nightWord}`;
    if (st.pickup.fee > 0) {
      pNote.textContent = formatPickupNote(st.pickup, lang);
      pNote.hidden = false;
    } else {
      pNote.hidden = true;
    }
    estUsdEl.textContent = `$${st.totalUsd}`;
    estLakEl.textContent = `≈ ${st.totalLak.toLocaleString('en-US')} LAK`;
    estLakEl.hidden = false;
    bookBtn.classList.remove('disabled');
    bookBtn.removeAttribute('aria-disabled');
    bookBtn.href = waLink(buildBookingMessage(st), PROPERTY.whatsappNumber);
  }

  document.getElementById('jumpRoom').textContent = roomName;
  document.getElementById('jumpRate').textContent = `$${st.room.usd} ${t.perNight}`;
}

function applyLang(nextLang) {
  lang = Object.prototype.hasOwnProperty.call(TEXT, nextLang) ? nextLang : 'en';
  if (lang === 'zh') ensureGoogleFont('stay-zh', ZH_FONT_HREF);
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  const propName = PROPERTY.name[lang] || PROPERTY.name.en;
  document.title = `${propName} — ${t.titleSuffix} | ${brandUpper}`;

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

  guestNameInput.placeholder = t.namePh;
  document.getElementById('langGroup').setAttribute('aria-label', t.langAria);
  suiteTabsEl.setAttribute('aria-label', t.catAria);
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
  if (!dateErrorEl.hidden) dateErrorEl.textContent = t.dateError;
  renderNotice();

  syncTabs();
  syncGuestStepper(getSelectedRoom(), false);
  syncTransferButtons();
  syncRoomsState();
  updateEstimate();
}

function selectRoom(id) {
  const room = PROPERTY.rooms.find((r) => r.id === id);
  if (!room) return;
  selectedId = room.id;
  syncGuestStepper(room, true);
  syncRoomsState();
  updateEstimate();
}

// Delegated listeners
suiteTabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  syncTabs();
  syncRoomsState();
});

roomListEl.addEventListener('click', (e) => {
  const card = e.target.closest('.room-card');
  if (card) selectRoom(card.dataset.id);
});
roomListEl.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.room-card');
  if (!card) return;
  e.preventDefault();
  selectRoom(card.dataset.id);
});

guestsDecBtn.addEventListener('click', () => {
  guestCount = Math.max(1, guestCount - 1);
  setNotice(null);
  syncGuestStepper(getSelectedRoom(), false);
  updateEstimate();
});
guestsIncBtn.addEventListener('click', () => {
  const maxG = getSelectedRoom().maxGuests || 4;
  guestCount = Math.min(maxG, guestCount + 1);
  setNotice(null);
  syncGuestStepper(getSelectedRoom(), false);
  updateEstimate();
});

transferGroupEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.transfer-opt');
  if (!btn) return;
  const key = btn.dataset.transfer;
  if (!Object.prototype.hasOwnProperty.call(PROPERTY.pickups, key)) return;
  selectedTransfer = key;
  syncTransferButtons();
  updateEstimate();
});
bindRadioGroupKeys(transferGroupEl, '.transfer-opt', (btn) => {
  const key = btn && btn.dataset.transfer;
  if (!key || !Object.prototype.hasOwnProperty.call(PROPERTY.pickups, key)) return;
  selectedTransfer = key;
  syncTransferButtons();
  updateEstimate();
});

document.getElementById('langGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (btn) applyLang(btn.dataset.lang);
});

let lastCiVal = ciInput.value;
let lastCoVal = coInput.value;
const handleCi = (e) => {
  if (e && e.type === 'change' && ciInput.value === lastCiVal) return;
  onCheckinChange();
  lastCiVal = ciInput.value;
  lastCoVal = coInput.value;
  updateEstimate();
};
const handleCo = (e) => {
  if (e && e.type === 'change' && coInput.value === lastCoVal) return;
  onCheckoutChange();
  lastCiVal = ciInput.value;
  lastCoVal = coInput.value;
  updateEstimate();
};
ciInput.addEventListener('change', handleCi);
ciInput.addEventListener('input', handleCi);
coInput.addEventListener('change', handleCo);
coInput.addEventListener('input', handleCo);
guestNameInput.addEventListener('input', updateEstimate);

bookBtn.addEventListener('click', (e) => {
  const t = TEXT[lang];
  const st = getBookingState();
  if (!st.validDates) {
    e.preventDefault();
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    (st.ciValid ? coInput : ciInput).focus();
    return;
  }
  dateErrorEl.hidden = true;
  bookBtn.href = waLink(buildBookingMessage(st), PROPERTY.whatsappNumber);
});

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const t = TEXT[lang];
  const st = getBookingState();
  if (!st.validDates) {
    dateErrorEl.textContent = t.dateError;
    dateErrorEl.hidden = false;
    (st.ciValid ? coInput : ciInput).focus();
    return;
  }
  dateErrorEl.hidden = true;
  openExternalSafe(waLink(buildBookingMessage(st), PROPERTY.whatsappNumber));
});

if ('IntersectionObserver' in window && mobileJumpBar) {
  let formInView = false;
  let footInView = false;
  const syncJumpVisibility = () => {
    mobileJumpBar.classList.toggle('off', formInView || footInView);
  };
  const jumpObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.target === formEl) formInView = entry.isIntersecting;
        if (entry.target === studioFoot) footInView = entry.isIntersecting;
      });
      syncJumpVisibility();
    },
    { threshold: 0.05 }
  );
  jumpObserver.observe(formEl);
  if (studioFoot) jumpObserver.observe(studioFoot);
}

// Hydrate studio labels
const cfg = window.STUDIO_CONFIG || {};
const brandUpper = (cfg.brandName || 'Laven').toUpperCase();
document.getElementById('creditName').textContent = brandUpper;
const metaCheckEl = document.getElementById('metaCheckVal');
if (metaCheckEl) metaCheckEl.textContent = PROPERTY.checkinOut;
const mapsEl = document.getElementById('mapsLink');
if (mapsEl) {
  const safeMap = typeof window.safeHttpUrl === 'function' ? window.safeHttpUrl(PROPERTY.mapsUrl) : '';
  if (safeMap) mapsEl.href = safeMap;
}

buildTabsOnce();
buildTransferButtonsOnce();
buildRoomsDomOnce();
applyLang(readInitialLang(TEXT, 'en'));
