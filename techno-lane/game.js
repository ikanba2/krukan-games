// ศึกเลนเทคโน (TECHNO LANE) v3 — เกมฮีโร่ MOBA เล่นคนเดียว + คำถามความรู้
// three.js: ภูมิประเทศ 3 มิติ (เนิน หน้าผา แม่น้ำ ผสมพื้นผิว) + เงาจริงจากดวงอาทิตย์ + แสงเรือง (bloom)
// ตัวละครภาพท่า (GPT) แบบบิลบอร์ด · โหมด 1 เลน (ทีม 3:3) และ 3 เลน (ทีม 5:5 มีบอทฉลาดทุกเลน)
import * as THREE from 'three';
import { QUESTIONS } from './questions.js?v=aba5131e';

// ───────────────────────── ค่าคงที่และข้อมูล ─────────────────────────
const SHEET = 'sheets/', ART = 'art/', SAGA = '../techno-saga/';
const FW = 320, FH = 250, FOOT = 232.5 / 250;
const BLUE = 0, RED = 1, NEUTRAL = 2;
const HERO_H = 4.4;
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rnd = (a, b) => a + Math.random() * (b - a);
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const save = { get(k, d) { try { const v = localStorage.getItem('krukan_lane_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('krukan_lane_' + k, JSON.stringify(v)); } catch (e) { } } };
const rng = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(20261202);

// ── ฮีโร่และมอนสเตอร์ 24 ตัว เล่นได้ทุกตัว (ภาพท่า art/hero-<id>-<ท่า>.webp + มุมหน้า/หลัง hero-<id>-front-*/back-*)
const KIT_BASE = { fighter: { hp: 980, hpL: 100, atk: 60, atkL: 6, range: 3.3, aspd: 1, speed: 6.1 }, marksman: { hp: 800, hpL: 82, atk: 58, atkL: 6.3, range: 8.5, aspd: 1, speed: 6 }, mage: { hp: 760, hpL: 78, atk: 50, atkL: 5.4, range: 8, aspd: 0.95, speed: 6 },
  assassin: { hp: 840, hpL: 86, atk: 66, atkL: 6.8, range: 3.0, aspd: 1.08, speed: 6.6 }, tank: { hp: 1300, hpL: 135, atk: 50, atkL: 5, range: 3.3, aspd: 0.9, speed: 5.9 } };
const KIT_ICONS = { fighter: [0, 1, 2], marksman: [3, 4, 5], mage: [6, 7, 8], assassin: [16, 17, 18], tank: [19, 20, 21] };
const KIT_ROLE = { fighter: 'นักสู้', marksman: 'มือปืน', mage: 'นักเวท', assassin: 'นักฆ่า', tank: 'แทงก์' };
const KIT_SK = { fighter: ['ฟันพลัง', 'พุ่งจู่โจม', 'พายุใบมีด'], marksman: ['ยิงทะลวง', 'กลิ้งหลบ', 'ห่ากระสุน'], mage: ['ลูกพลังเวท', 'โล่พลัง', 'อุกกาบาต'], assassin: ['ฟันเงา', 'ล่องหน', 'ประหารเงา'], tank: ['ทุบพื้น', 'ป้อมเหล็ก', 'พุ่งชนแผ่นดินไหว'] };
const H = (id, name, short, role, kit, color, css, sk, o = {}) => ({ id, name, short, role, kit, color, css, sk: sk || KIT_SK[kit], por: o.por || id, pose: 'hero-' + id, scale: o.scale || 1, fem: !!o.fem, base: Object.assign({}, KIT_BASE[kit], o.base || {}), icons: KIT_ICONS[kit], sheets: o.sheets || null });
const HEROES = {
  sword: H('sword', 'เทคโน ดาบโฟตอน', 'ดาบโฟตอน', 'ฟันแรง ถึก บุกหน้า', 'fighter', 0xff8a2a, '#ff8a2a', ['ฟันคลื่นแสง', 'พุ่งดาบ', 'พายุดาบเพลิง'], { por: 'techno_sword', base: { hp: 1000, hpL: 105, atk: 64, atkL: 6.5, speed: 6.4 }, sheets: { move: 'V05-sword-move', act: 'V06-sword-action', run: 'R02-sword-run' } }),
  spear: H('spear', 'เทคโน หอกสายฟ้า', 'หอกสายฟ้า', 'แทงไกลกว่าดาบ สายฟ้าแรง', 'fighter', 0x3de0ff, '#ffd23f', ['แทงสายฟ้า', 'พุ่งหอก', 'หอกฟ้าผ่า'], { por: 'techno_spear', base: { range: 3.9, atk: 62, speed: 6.3 } }),
  dagger: H('dagger', 'เทคโน มีดคู่', 'มีดคู่', 'เร็วมาก ลอบฟันจากเงา', 'assassin', 0x7fd8ff, '#7fd8ff', ['ฟันเงาน้ำแข็ง', 'ล่องหน', 'ประหารเงา'], { por: 'techno_dagger' }),
  gun: H('gun', 'เทคโน ปืนไรเฟิล', 'ปืนไรเฟิล', 'ยิงไกล ยิงไว', 'marksman', 0x3dff9a, '#3dff9a', ['กระสุนพลังสูง', 'กลิ้งหลบ', 'ฝนกระสุน'], { por: 'techno_gun', base: { hp: 800, hpL: 84, atk: 60, atkL: 6.6, range: 9, aspd: 1.05, speed: 6.2 }, sheets: { move: 'V09-gun-move', act: 'V10-gun-action', run: 'R04-gun-run' } }),
  akari: H('akari', 'อาการิ', 'อาการิ', 'เวทดวงดาว สกิลแรง มีโล่', 'mage', 0xffc83d, '#ffc83d', ['การ์ดดาว', 'แสงคุ้มครอง', 'พายุดาวตก'], { scale: 0.8, fem: true, base: { hp: 760, hpL: 80, atk: 52, atkL: 5.6, range: 8.5, speed: 6.2 }, sheets: { move: 'V17-akari-move', act: 'V18-akari-action', run: 'R08-akari-run' } }),
  kaito: H('kaito', 'ไคโตะ', 'ไคโตะ', 'กรงเล็บเพลิงพยัคฆ์', 'fighter', 0xff4a3d, '#ff4a3d', ['กรงเล็บเพลิง', 'กระโจนพยัคฆ์', 'พายุเพลิงพยัคฆ์']),
  kotono: H('kotono', 'โคโตโนะ', 'โคโตโนะ', 'ยิงพลังงานระยะไกล', 'marksman', 0xff8a3d, '#ff8a3d', ['ลำแสงทะลวง', 'กลิ้งหลบ', 'ห่าพลังงาน'], { fem: true }),
  rei: H('rei', 'เรย์', 'เรย์', 'เคียวจันทร์ ลอบฟัน', 'assassin', 0xff4d8d, '#ff4d8d', ['เคียวเงาจันทร์', 'จันทร์ลวงตา', 'ราตรีประหาร'], { fem: true }),
  snake: H('snake', 'เคียวโกะ', 'เคียวโกะ', 'แส้พิษ ว่องไว', 'assassin', 0x8cff3a, '#8cff3a', ['แส้พิษ', 'คราบงูล่องหน', 'อสรพิษรัด'], { fem: true }),
  ox: H('ox', 'ทาเคชิ', 'ทาเคชิ', 'เกราะเหล็ก ค้อนยักษ์ ปกป้องทีม', 'tank', 0xffa02e, '#ffa02e', ['ค้อนทุบพื้น', 'ป้อมเหล็ก', 'กระทิงแผ่นดินไหว'], { scale: 1.06 }),
  kei: H('kei', 'เคย์', 'เคย์', 'เวทรหัสลับ', 'mage', 0xb04dff, '#b04dff', ['กระสุนรหัส', 'โล่รหัส', 'ฝนรหัสลับ']),
  dragon: H('dragon', 'เร็น', 'เร็น', 'เวทเพลิงมังกร', 'mage', 0xb06aff, '#e8b040', ['เพลิงมังกร', 'เกล็ดมังกร', 'มังกรสุริยคราส']),
  chronos: H('chronos', 'โครนอส', 'โครนอส', 'นักสู้ข้ามเวลา', 'fighter', 0x6ad8ff, '#7fd8ff', ['ฟันข้ามเวลา', 'ก้าวข้ามเวลา', 'หยุดเวลา']),
  zeromas: H('zeromas', 'ลอร์ดเซโรมัส', 'เซโรมัส', 'จอมมารเวทแดง', 'mage', 0xff3a2a, '#ff5a3a', ['คลื่นมืด', 'เกราะมืด', 'จันทร์เลือด']),
};
const RIDER_FILES = { kaito: 'R01-kaito-rider', rei: 'R02-rei-rider', kei: 'R03-kei-rider', kotono: 'R04-kotono-rider', chronos: 'R05-chronos', zeromas: 'R06-zeromas' };   // สไปรต์ 2.5D สำรอง
for (const [k, f] of Object.entries(RIDER_FILES)) HEROES[k].sheets = { move: 'C' + f + '-move', act: 'C' + f + '-action', run: 'C' + f + '-run' };
// ───── มอนสเตอร์เล่นได้ (รอบ 21): [แผ่นสไปรต์, ชื่อ, ชื่อสั้น, จุดเด่น, สาย, สี, ชื่อสกิล 3 ช่อง, ขนาด, ค่าพื้นฐานเสริม] ─────
const MON = {
  embermaw: ['CM01-ember-maw', 'เอมเบอร์ มอว์', 'เอมเบอร์', 'มังกรลาวา พ่นไฟ ถึก', 'fighter', 0xff6a1a, ['ลมหายใจลาวา', 'กระโจนลาวา', 'พุ่งชนลาวา'], 1.1, { hp: 1040 }],
  saber: ['CM18-flame-saber', 'เฟลม เซเบอร์', 'เซเบอร์', 'เสือเขี้ยวเพลิง ข่วนไว', 'fighter', 0xff8a2a, ['กรงเล็บเพลิง', 'พุ่งขย้ำ', 'พายุเขี้ยวเพลิง'], 1.05, { speed: 6.5 }],
  coral: ['CM05-coral-knight', 'คอรัล ไนท์', 'คอรัล', 'อัศวินปะการัง ตรีศูลแทงไกล', 'fighter', 0xff5a6a, ['แทงตรีศูล', 'พุ่งคลื่น', 'ตรีศูลฟ้าผ่า'], 1, { range: 3.9 }],
  shark: ['CM04-abyss-shark', 'อะบิส ชาร์ก', 'ชาร์ก', 'ฉลามน้ำลึก ลอบกัด', 'assassin', 0x3aa8ff, ['ฉกจากน้ำลึก', 'ดำน้ำล่องหน', 'ฝูงฉลามคลั่ง'], 1.02],
  hornet: ['CM07-hornet', 'ฮอร์เน็ต', 'ฮอร์เน็ต', 'ต่อยักษ์ ยิงเหล็กในไกล', 'marksman', 0xffb030, ['เหล็กในพุ่ง', 'บินหลบ', 'ฝูงเหล็กใน'], 1],
  mushroom: ['CM10-mushroom', 'มัชรูม ไททัน', 'มัชรูม', 'เห็ดยักษ์ สปอร์ฟื้นฟูเพื่อน', 'mage', 0xe04a6a, ['สปอร์ 3 ลูก', 'สปอร์ฟื้นฟู', 'ฝนสปอร์ยักษ์'], 1.08],
  cobra: ['CM16-acid-cobra', 'แอซิด คอบรา', 'คอบรา', 'งูกรด พิษกัดต่อเนื่อง', 'mage', 0x9cff3a, ['ฟาดหางพิษ', 'เกล็ดดูดพลัง', 'รัดเหยื่อ'], 1.05],
  glacier: ['CM13-glacier', 'เกลเซียร์ มังก์', 'เกลเซียร์', 'นักพรตน้ำแข็ง แช่แข็งรอบตัว', 'mage', 0x5ae0f0, ['ลูกน้ำแข็ง 3 ลูก', 'เกราะน้ำแข็ง', 'แช่แข็งรอบตัว'], 1],
  golem: ['CM09-golem', 'ฟอเรสต์ โกเลม', 'โกเลม', 'ยักษ์ป่า ถึกมาก ทุบพื้น', 'tank', 0x7fd84a, ['ทุบพื้นป่า', 'เปลือกไม้เหล็ก', 'แผ่นดินป่าถล่ม'], 1.12],
  boneknight: ['CM19-bone-knight', 'โบน ไนท์', 'โบน ไนท์', 'อัศวินกระดูก โล่หนา ฟันกวาด', 'tank', 0xc88aff, ['ฟันกวาดกระดูก', 'โล่กระดูก', 'บุกทะลวงสุสาน'], 1.02],
};
for (const [k, [f, name, short, role, kit, color, sk, scale, base]] of Object.entries(MON)) { HEROES[k] = H(k, name, short, role, kit, color, '#' + color.toString(16).padStart(6, '0'), sk, { scale, base }); HEROES[k].sheets = { move: f + '-move', act: f + '-action' }; HEROES[k].mon = true; }
const MON_ANIMS = { idle: ['move', [8, 9], 2, 1], run: ['move', [0, 1, 2, 3, 4, 5, 6, 7], 12, 1], attack: ['act', [0, 1, 2], 10, 0], skill: ['act', [4, 5], 6, 0], buff: ['act', [3, 3], 4, 0], hurt: ['act', [7, 8], 9, 0], ko: ['act', [9, 10, 11], 5, 0], dash: ['move', [11], 1, 0] };
let ROSTER = Object.keys(HEROES);   // ตัดตัวที่ไม่มีภาพออกหลังโหลด manifest
const RIDER_ANIMS = { idle: ['move', [8, 9], 2, 1], run: ['run', [0, 1, 2, 3, 4, 5, 6, 7], 14, 1], attack: ['act', [1, 2, 3], 12, 0], skill: ['act', [4, 5], 8, 0], hurt: ['act', [7, 8], 9, 0], ko: ['act', [9, 10], 4, 0], dash: ['act', [0], 1, 0] };
const TECHNO_ANIMS = { idle: ['act', [0, 1], 2, 1], run: ['run', [0, 1, 2, 3, 4, 5, 6, 7], 14, 1], attack: ['act', [5, 6, 7], 12, 0], skill: ['act', [5, 6, 7], 12, 0], hurt: ['act', [8, 9], 9, 0], ko: ['act', [10, 11], 4, 0] };

// ความยาก: ศัตรูใช้ค่าตามระดับ · บอทเพื่อนใช้ ALLY (เก่งพอช่วยได้จริง)
const DIFF = { easy: { name: 'ง่าย', dmg: 0.66, hp: 0.9, think: 0.5, skill: 0.5, retreat: 0.4, mob: 0.8, aggro: 0.3, xp: 0.75, shop: false, aim: 0.5, flash: false },
  normal: { name: 'ปกติ', dmg: 0.9, hp: 1, think: 0.3, skill: 0.8, retreat: 0.32, mob: 0.9, aggro: 0.1, xp: 0.95, shop: true, aim: 0.85, flash: true },
  hard: { name: 'ยาก', dmg: 1.12, hp: 1.12, think: 0.16, skill: 1, retreat: 0.26, mob: 1.02, aggro: -0.05, xp: 1.1, shop: true, aim: 1, flash: true } };
const ALLY = { dmg: 0.95, hp: 1, think: 0.22, skill: 0.95, retreat: 0.3, mob: 1, aggro: 0.05, xp: 1, shop: true, aim: 0.95, flash: true };
const GRADES = { 4: 'ป.4', 5: 'ป.5', 6: 'ป.6', 0: 'รวมทุกชั้น' };
const ITEMS = [   // cat: atk โจมตี · def ป้องกัน · mag สกิล · spd เร็ว/ดูดเลือด · spc พิเศษ · st = ค่าที่บวกเข้า u.bonus · grp = ใส่ได้ชิ้นเดียวในกลุ่ม · ลำดับ = ช่องใน itemicons.webp
  { id: 'blade', cat: 'atk', ic: '🗡️', name: 'ดาบพลังงาน', d: 'พลังโจมตี +22', cost: 300, st: { atk: 22 } },
  { id: 'gloves', cat: 'atk', ic: '🥊', name: 'ถุงมือรัวไฟ', d: 'ความเร็วโจมตี +25%', cost: 400, st: { as: 0.25 } },
  { id: 'lens', cat: 'atk', ic: '🎯', name: 'เลนส์จุดตาย', d: 'โอกาสคริติคอล +20% คริแรงขึ้น', cost: 550, st: { crit: 0.2, critD: 0.25 } },
  { id: 'hunter', cat: 'atk', ic: '🔪', name: 'ดาบนักล่า', d: 'โจมตี +12 ตีศัตรูเลือดน้อยกว่า 35% แรงขึ้น 25%', cost: 600, st: { atk: 12, exec: 0.25 } },
  { id: 'hammer', cat: 'atk', ic: '🔨', name: 'ค้อนทุบป้อม', d: 'โจมตี +8 ตีป้อม/ฐานแรงขึ้น 40%', cost: 450, st: { atk: 8, siege: 0.4 } },
  { id: 'core', cat: 'atk', ic: '⚡', name: 'แกนพลังเทคโน', d: 'พลังโจมตี +36 ชีวิต +220', cost: 800, st: { atk: 36, hp: 220 } },
  { id: 'armor', cat: 'def', ic: '🛡️', name: 'เกราะไซเบอร์', d: 'พลังชีวิตสูงสุด +260', cost: 300, st: { hp: 260 } },
  { id: 'stone', cat: 'def', ic: '🪨', name: 'เกราะหินผา', d: 'ชีวิต +100 ลดดาเมจที่ได้รับ 12%', cost: 550, st: { hp: 100, dmgRed: 0.12 } },
  { id: 'mirror', cat: 'def', ic: '🪞', name: 'โล่กระจกสะท้อน', d: 'ชีวิต +150 สะท้อนดาเมจโจมตีปกติ 20%', cost: 600, st: { hp: 150, refl: 0.2 } },
  { id: 'heart', cat: 'def', ic: '💚', name: 'หัวใจฟื้นฟู', d: 'ชีวิต +120 ฟื้นเลือด 1.5% ต่อวินาที', cost: 500, st: { hp: 120, regen: 0.015 } },
  { id: 'angel', cat: 'def', ic: '👼', name: 'โล่พิทักษ์', d: 'ชีวิต +180 เลือดต่ำกว่า 20% ได้โล่ 30% (ทุก 60 วิ)', cost: 700, st: { hp: 180, surv: 1 } },
  { id: 'chip', cat: 'mag', ic: '💠', name: 'ชิปเร่งสกิล', d: 'คูลดาวน์สกิล -15%', cost: 400, st: { cdr: 0.15 } },
  { id: 'wand', cat: 'mag', ic: '🪄', name: 'คทาพลังเวท', d: 'ดาเมจสกิล +20%', cost: 550, st: { skd: 0.2 } },
  { id: 'frost', cat: 'mag', ic: '❄️', name: 'ผลึกเยือกแข็ง', d: 'ดาเมจสกิล +8% สกิลโดนฮีโร่ทำให้ช้าลง', cost: 500, st: { skd: 0.08, frostSk: 1 } },
  { id: 'orb', cat: 'mag', ic: '🔵', name: 'ลูกแก้วปัญญา', d: 'ดาเมจสกิล +12% คูลดาวน์ -8%', cost: 650, st: { skd: 0.12, cdr: 0.08 } },
  { id: 'boots', cat: 'spd', ic: '👟', name: 'รองเท้าวาร์ป', d: 'ความเร็ว +12%', cost: 250, st: { spd: 0.12 }, grp: 'boots' },
  { id: 'wind', cat: 'spd', ic: '🪽', name: 'รองเท้าล่องลม', d: 'ความเร็ว +18% ความเร็วโจมตี +8%', cost: 500, st: { spd: 0.18, as: 0.08 }, grp: 'boots' },
  { id: 'vamp', cat: 'spd', ic: '🔮', name: 'คริสตัลดูดพลัง', d: 'ดูดเลือดจากดาเมจ 12%', cost: 450, st: { ls: 0.12 } },
  { id: 'scan', cat: 'spc', ic: '🥽', name: 'แว่นสแกน', d: 'ทีมมองเห็นศัตรูในพุ่ม/ล่องหน ใกล้ตัวคุณ', cost: 300, st: { scan: 1 } },
  { id: 'coin', cat: 'spc', ic: '🪙', name: 'เหรียญนำโชค', d: 'ได้ทองเพิ่ม 25%', cost: 350, st: { goldK: 0.25 } },
];
const ITEM_BY = Object.fromEntries(ITEMS.map(it => [it.id, it]));
const KIT_BUILD = { fighter: ['blade', 'boots', 'vamp', 'core', 'stone', 'hunter'], marksman: ['gloves', 'boots', 'lens', 'blade', 'hunter', 'vamp'], mage: ['chip', 'boots', 'wand', 'orb', 'frost', 'armor'],
  assassin: ['blade', 'wind', 'hunter', 'lens', 'vamp', 'angel'], tank: ['armor', 'boots', 'stone', 'mirror', 'heart', 'angel'] };   // ชุดที่บอทซื้อ = ป้าย "แนะนำ" ในร้าน
const KIT_GROW = { fighter: { atkMul: 0.02, hpMul: 0.02, d: 'ชีวิต +2% โจมตี +2%' }, marksman: { as: 0.03, atkMul: 0.015, d: 'ความเร็วโจมตี +3% โจมตี +1.5%' },
  mage: { cdr: 0.012, skd: 0.02, d: 'ดาเมจสกิล +2% คูลดาวน์ -1.2%' }, assassin: { crit: 0.012, atkMul: 0.015, spd: 0.004, d: 'คริติคอล +1.2% โจมตี +1.5%' },
  tank: { hpMul: 0.03, dmgRed: 0.006, d: 'ชีวิต +3% ลดดาเมจ +0.6%' } };   // สเตตัสที่ขึ้นเองทุกเลเวลตามสาย (บวกจากพื้นฐาน hpL/atkL)
const PERKS = [
  { ic: '⚔️', name: 'คมความรู้', d: 'พลังโจมตี +8%', ap: u => { u.bonus.atkMul += 0.08; } },
  { ic: '❤️', name: 'ใจแกร่ง', d: 'พลังชีวิตสูงสุด +9%', ap: u => { u.bonus.hpMul += 0.09; u.hp += u.maxHp * 0.09; } },
  { ic: '⏱️', name: 'คิดไว', d: 'คูลดาวน์สกิล -8%', ap: u => { u.bonus.cdr += 0.08; } },
  { ic: '💨', name: 'ฝีเท้าไว', d: 'ความเร็ว +7%', ap: u => { u.bonus.spd += 0.07; } },
  { ic: '🩸', name: 'ฟื้นพลัง', d: 'ดูดเลือด +6%', ap: u => { u.bonus.ls += 0.06; } },
  { ic: '🎯', name: 'โจมตีรัว', d: 'ความเร็วโจมตี +10%', ap: u => { u.bonus.as += 0.1; } },
  { ic: '💰', name: 'นักลงทุน', d: 'ได้เหรียญทันที 250', ap: u => { G.gold += 250; } },
];

// ── แผนที่: เส้นทางเลน (จากฐานฟ้าไปฐานแดง) ช่องป่า ศาล ลูกแก้ว
const ARC = (cx, cz, r, a0, a1, n = 7) => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });
const MAPS = {
  lane1: { name: '1 เลน · ทีม 3 ต่อ 3', W: 82, D: 22, team: 3, nl: 1,
    lanes: [[[-64, 0], [64, 0]]], laneW: 9,
    camps: [{ id: 'fire', x: -18, z: -14.5, side: BLUE }, { id: 'ice', x: 18, z: -14.5, side: RED }, { id: 'boss', x: 0, z: -15.5 }],
    shrine: { x: 0, z: 8.9 }, orbs: [{ x: -15, z: 7.7 }, { x: 15, z: 7.7 }], tower: [5800, 6900, 9400], wave: 25, mobs: ['melee', 'melee', 'melee', 'ranged', 'ranged'] },
  lane3: { name: '3 เลน · ทีม 5 ต่อ 5', W: 60, D: 60, XB: 59, team: 5, nl: 3, diag: true,   // สี่เหลี่ยม: ฐานฟ้ามุมล่างซ้าย ฐานแดงมุมบนขวา แม่น้ำ = เส้นทแยง x = z
    core: [{ x: -45, z: 45 }, { x: 45, z: -45 }], fount: [{ x: -52, z: 52 }, { x: 52, z: -52 }],
    lanes: [[[-46, 42], [-46, -34], [-34, -46], [42, -46]], [[-43, 43], [43, -43]], [[-42, 46], [34, 46], [46, 34], [46, -42]]], laneW: 6,
    camps: [{ id: 'fire', x: -26, z: -6, side: BLUE }, { id: 'ice', x: 6, z: 26, side: BLUE }, { id: 'fire', x: 26, z: 6, side: RED }, { id: 'ice', x: -6, z: -26, side: RED }, { id: 'boss', x: -20, z: -20 }],
    walls: [[[-36.5, -24], [-36.5, -8]], [[-36.5, 6], [-36.5, 26]], [[-31, 18], [-17, 4]], ARC(-26, -6, 8.6, -100, -10)],   // กำแพงป่าของสามเหลี่ยมซ้าย (อีก 3 โซนสะท้อนเอา)
    shrine: { x: 20, z: 20 }, orbs: [{ x: -10, z: -10 }, { x: 10, z: 10 }, { x: -30, z: 10 }, { x: 30, z: -10 }], tower: [3700, 4400, 7100], wave: 26, mobs: ['melee', 'melee', 'ranged', 'ranged'] },
};
let M = MAPS.lane1;   // แผนที่ปัจจุบัน
const BASE_X = 66, FOUNT_X = 75;
// ตำแหน่งฐานอ่านจากแมพ (แมพทแยงกำหนด core/fount เอง · แมพ 1 เลนอยู่บนแกน x)
function corePos(team) { return M.core ? M.core[team] : { x: (team === BLUE ? -1 : 1) * BASE_X, z: 0 }; }
function fountain(team) { return M.fount ? M.fount[team] : { x: (team === BLUE ? -1 : 1) * FOUNT_X, z: 0 }; }
function ringPos(team) { const c = corePos(team), f = fountain(team); return { x: c.x + (f.x - c.x) / 3, z: c.z + (f.z - c.z) / 3 }; }
function riverD(x, z) { return M.diag ? Math.abs(x - z) * Math.SQRT1_2 : Math.abs(x); }   // ระยะถึงกลางแม่น้ำ
function spawnPt(team, slot, k = 3.2) { const f = fountain(team), d = Math.hypot(f.x, f.z) || 1, ux = -f.x / d, uz = -f.z / d; return { x: f.x + ux * 3 - uz * (slot - (M.team - 1) / 2) * k, z: f.z + uz * 3 + ux * (slot - (M.team - 1) / 2) * k }; }

// ───────────────────────── ระบบเสียง ─────────────────────────
const SAGA_SFX = ['voice/ma1', 'voice/ma2', 'voice/ma3', 'voice/ma4', 'voice/ma5', 'voice/ma6', 'voice/ma7', 'voice/ma8', 'voice/mu1', 'voice/mu2', 'voice/mu3', 'voice/mu4', 'voice/mh1', 'voice/mh2', 'voice/mh3', 'voice/mk1', 'voice/mk2', 'voice/mk3', 'voice/fa1', 'voice/fa2', 'voice/fp1', 'voice/fp2', 'voice/fk1', 'voice/v_fight', 'voice/v_ko1', 'voice/v_ko2',
  'hit1', 'hit2', 'hit3', 'swing1', 'swing2', 'slice1', 'shot', 'zap', 'boom', 'bigboom', 'ult', 'kill1', 'hurt', 'unlock', 'good', 'wrong', 'confirm', 'tap', 'win', 'lose', 'alarm', 'charge', 'whoosh', 'pop', 'fanfare', 'thunder', 'beam', 'slam', 'step', 'land'];
// เสียงสังเคราะห์ของเกมนี้ (tools/games/moba/make_sfx.py) และเสียงผู้ประกาศ (make_voice.py)
const LANE_SFX = ['blade', 'spear', 'dagger', 'claw', 'sickle', 'whip', 'hammer', 'rifle', 'energy_shot', 'beam_big', 'roll', 'dash', 'pounce', 'fire_whoosh', 'fire_burst', 'fire_hit', 'elec_zap', 'elec_hit', 'thunder', 'blink', 'stealth', 'ice_shard', 'ice_freeze', 'card', 'star_chime', 'star_fall', 'star_impact', 'shield_up', 'heal', 'metal_clang', 'quake', 'charge_run', 'poison', 'hiss', 'moon_slash', 'code_beep', 'code_rain', 'code_hit', 'dragon_breath', 'time_tick', 'time_stop', 'dark_shot', 'dark_pulse', 'dark_shield', 'dark_charge', 'dark_hit', 'tiger_roar', 'dragon_roar', 'coin', 'buy', 'levelup', 'respawn', 'recall', 'tower_shot', 'tower_hit', 'tower_fall', 'minion_die', 'crit', 'ult_whoosh', 'buff', 'correct'];
const VO_ANN = ['a_welcome', 'a_minion', 'a_first', 'a_kill', 'a_teamkill', 'a_double', 'a_triple', 'a_quadra', 'a_penta', 'a_spree', 'a_rampage', 'a_godlike', 'a_shutdown', 'a_ace', 'a_aced', 'a_allydown', 'a_dead', 'a_respawn', 'a_tower', 'a_towerlost', 'a_towerhit', 'a_basehit', 'a_boss', 'a_bossus', 'a_bossfoe', 'a_fire', 'a_ice', 'a_buff', 'a_ultready', 'a_correct', 'a_wrong', 'a_win', 'a_lose'];
const Snd = {
  ctx: null, buf: {}, wait: {}, on: save.get('snd', true), music: null, mv: 0.3,
  url(n) { return n[0] === '@' ? 'sfx/' + n.slice(1) + '.mp3' : SAGA + 'sfx/' + n + '.mp3'; },
  load(n) { if (!this.ctx) return Promise.resolve(null); if (this.buf[n]) return Promise.resolve(this.buf[n]); if (this.wait[n]) return this.wait[n];
    return this.wait[n] = fetch(this.url(n)).then(r => r.ok ? r.arrayBuffer() : null).then(b => b && new Promise(res => this.ctx.decodeAudioData(b, res, () => res(null)))).then(d => { if (d) this.buf[n] = d; return d || null; }).catch(() => null); },
  init() { if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; } try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    [...SAGA_SFX, ...LANE_SFX.map(n => '@' + n), ...VO_ANN.map(k => '@vo/' + k)].forEach(n => this.load(n)); },
  play(n, v = 0.6, rate = 1, at) { if (!this.on || !this.ctx || !n) return null; const b = this.buf[n]; if (!b) { this.load(n); return null; }
    if (at && G.hero && dist(at, G.hero) > 34) return null; if (at && G.hero) v *= 1 - Math.min(0.8, dist(at, G.hero) / 40);
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.playbackRate.value = n.startsWith('@vo/') ? rate : rate * rnd(0.96, 1.04); g.gain.value = v; s.connect(g).connect(this.ctx.destination); s.start(); s.dur = b.duration / s.playbackRate.value; return s; },
  duck(sec) { if (!this.music) return; this.music.volume = 0.11; clearTimeout(this.dT); this.dT = setTimeout(() => { if (this.music) this.music.volume = this.mv; }, sec * 1000 + 250); },
  bgm(name) { if (this.music && this.music._n === name) return; if (this.music) this.music.pause(); if (!name) { this.music = null; return; }
    const a = new Audio(SAGA + 'music/' + name + '.mp3'); a.loop = true; a.volume = this.mv; a._n = name; this.music = a; if (this.on) a.play().catch(() => { }); },
  toggle() { this.on = !this.on; save.set('snd', this.on); if (this.music) this.on ? this.music.play().catch(() => { }) : this.music.pause(); if (!this.on) Vo.stop(); },
};
// ผู้ประกาศ: พูดทีละประโยค (ประโยคสำคัญกว่าแทรกได้) คิวไม่เกิน 2 ประโยค ประโยคค้างเกิน 3 วิทิ้ง · ระหว่างพูดเพลงเบาลง
const Vo = {
  q: [], cur: null, id: 0, on: save.get('vo', true),
  name(k) { return /^[aupskd]_/.test(k) ? '@vo/' + k : k; },
  say(k, pri = 1, ttl = 3000) { if (!this.on || !Snd.on || !Snd.ctx) return; const now = performance.now();
    if (this.cur) { if (pri >= this.cur.pri + 2) this.stop(); else { this.q = this.q.filter(x => x.k !== k); if (this.q.length >= 2) { this.q.sort((a, b) => b.pri - a.pri); if (this.q[1].pri > pri) return; this.q.pop(); } this.q.push({ k, pri, t: now, ttl }); return; } }
    this.start(k, pri); },
  start(k, pri) { const id = ++this.id; this.cur = { pri, src: null };
    Snd.load(this.name(k)).then(b => { if (id !== this.id) return; if (!b) return this.next(id); const src = Snd.play(this.name(k), 0.95); this.cur.src = src; Snd.duck(b.duration); setTimeout(() => this.next(id), b.duration * 1000 + 140); }); },
  next(id) { if (id !== this.id) return; this.cur = null; const now = performance.now(); this.q = this.q.filter(x => now - x.t < x.ttl); if (!this.q.length) return; this.q.sort((a, b) => b.pri - a.pri); const x = this.q.shift(); this.start(x.k, x.pri); },
  stop() { try { this.cur?.src?.stop(); } catch (e) { } this.cur = null; this.q = []; this.id++; },
};
// เสียงประจำฮีโร่ตามธาตุ: atk = โจมตีปกติ · s = [สกิล 1, สกิล 2, ไม้ตาย] (ซ้อนบนเสียงพื้นฐานของสายอาชีพ) · hit = เสียงกระทบของสกิล
const HFX = {
  sword: { atk: '@blade', s: ['@fire_whoosh', '@dash', '@fire_burst'], hit: '@fire_hit' },
  spear: { atk: '@spear', s: ['@elec_zap', '@dash', '@thunder'], hit: '@elec_hit' },
  dagger: { atk: '@dagger', s: ['@ice_shard', '@stealth', '@ice_freeze'], hit: '@ice_shard' },
  gun: { atk: '@rifle', s: ['@beam_big', '@roll', '@energy_shot'], hit: '@rifle' },
  akari: { atk: '@card', s: ['@star_chime', '@shield_up', '@star_fall'], hit: '@star_impact' },
  kaito: { atk: '@claw', s: ['@fire_whoosh', '@pounce', '@tiger_roar'], hit: '@fire_hit' },
  kotono: { atk: '@energy_shot', s: ['@beam_big', '@roll', '@charge_run'], hit: '@energy_shot' },
  rei: { atk: '@sickle', s: ['@moon_slash', '@stealth', '@moon_slash'], hit: '@sickle' },
  snake: { atk: '@whip', s: ['@poison', '@hiss', '@hiss'], hit: '@poison' },
  ox: { atk: '@hammer', s: ['@quake', '@metal_clang', '@charge_run'], hit: '@quake' },
  kei: { atk: '@code_beep', s: ['@code_beep', '@shield_up', '@code_rain'], hit: '@code_hit' },
  dragon: { atk: '@dark_shot', s: ['@dragon_breath', '@metal_clang', '@dragon_roar'], hit: '@fire_burst' },
  chronos: { atk: '@blade', s: ['@time_tick', '@blink', '@time_stop'], hit: '@elec_hit' },
  zeromas: { atk: '@dark_shot', s: ['@dark_pulse', '@dark_shield', '@dark_charge'], hit: '@dark_hit' },
};
const hs = (u, k, fb) => HFX[u?.def?.id]?.[k] || fb;

// ───────────────────────── ฉาก three.js / คุณภาพภาพ ─────────────────────────
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const MOBILE = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent));
let Q = save.get('quality', MOBILE ? 'mid' : 'high');   // high: เงา 2048 + bloom · mid: เงา 1024 · low: เงาวงกลมอย่างเดียว
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa8dcff);
scene.fog = new THREE.Fog(0xbfe6ff, 55, 150);
const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 500);
const CAM_OFF = new THREE.Vector3(0, 26.5, 19);
const hemi = new THREE.HemisphereLight(0xeaf4ff, 0x6a7a4a, 0.95); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d6, 1.9); sun.position.set(-34, 44, -26); scene.add(sun); scene.add(sun.target);
sun.castShadow = true; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
const sc = sun.shadow.camera; sc.left = -46; sc.right = 46; sc.top = 38; sc.bottom = -38; sc.near = 5; sc.far = 140;
let composer = null, bloomPass = null;
function applyQuality() {
  const sz = Q === 'high' ? 2048 : 1024; sun.castShadow = Q !== 'low';
  if (sun.shadow.mapSize.x !== sz) { sun.shadow.mapSize.set(sz, sz); sun.shadow.map?.dispose(); sun.shadow.map = null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, Q === 'high' ? 2 : Q === 'mid' ? 1.5 : 1.25));
  for (const b of blobs) b.visible = true; resize();
}
async function setupPost() {   // แสงเรือง (bloom) โหลดเฉพาะคุณภาพสูง
  if (composer || Q !== 'high') return;
  try {
    const base = 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/postprocessing/';
    const [{ EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }] = await Promise.all(['EffectComposer', 'RenderPass', 'UnrealBloomPass', 'OutputPass'].map(n => import(base + n + '.js')));
    composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.55, 0.5, 0.86); composer.addPass(bloomPass); composer.addPass(new OutputPass()); resize();
  } catch (e) { composer = null; }
}
const LD_TIPS = ['ลากปุ่มสกิลค้างเพื่อเล็ง ปล่อยนิ้วเพื่อใช้สกิล', 'อย่าเข้าใต้ป้อมศัตรูถ้าไม่มีลูกน้องของเรานำหน้า', 'แตะตัวศัตรูเพื่อล็อกเป้า แตะพื้นว่างเพื่อปลดล็อก', 'ตอบคำถามถูกติดกัน 3 ข้อขึ้นไปได้โบนัส', 'กดแผนที่เล็กค้างไว้เพื่อดูจุดอื่นของสนาม', 'ล้มมังกรกลไกกลางแม่น้ำ ได้ลูกน้องแกร่ง 2 ระลอก', 'เลือดน้อยให้กดกลับฐาน แล้วซื้อของก่อนออกมาใหม่', 'หลบวงแดงบนพื้น นั่นคือจุดที่สกิลศัตรูจะลง'];
const LD = {   // ฉากโหลด: นับงานที่ต้องโหลดจริง (ภาพ เสียง รูปหน้า) แล้วโชว์เป็น %
  n: 0, d: 0, on: false, shown: 0,
  start(txt) { this.n = this.d = this.shown = 0; this.on = true; $('#loading').classList.remove('hidden'); $('#ldT').textContent = txt; $('#ldTip').textContent = 'เคล็ดลับ: ' + LD_TIPS[Math.floor(Math.random() * LD_TIPS.length)]; this.draw(); },
  text(t) { $('#ldT').textContent = t; },
  add(p) { if (!this.on) return p; this.n++; return Promise.resolve(p).finally(() => { this.d++; this.draw(); }); },
  draw(v) { const p = v ?? (this.n ? Math.min(99, Math.round(this.d / this.n * 100)) : 0); if (p > this.shown) this.shown = p; $('#ldI').style.width = this.shown + '%'; $('#ldP').textContent = this.shown + '%'; },
  end() { this.on = false; this.draw(100); $('#loading').classList.add('hidden'); },
};
const preImg = src => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => r(); i.src = src; });
async function warmGpu() {   // อัปโหลดเท็กซ์เจอร์ + คอมไพล์เชดเดอร์ตั้งแต่ฉากโหลด ไม่ให้กระตุกตอนภาพโผล่ครั้งแรกกลางไฟต์
  try { const ts = [...Object.values(A.art), ...Object.values(A.sheets).map(s => s.tex)].filter(t => t && t.isTexture); let k = 0;
    for (const t of ts) { renderer.initTexture(t); if (++k % 10 === 0) { LD.draw(Math.min(99, 90 + Math.round(k / ts.length * 9))); await new Promise(r => setTimeout(r, 0)); } }
    renderer.compile(scene, camera); } catch (e) { console.warn('warmGpu', e); }
}
const loader = new THREE.TextureLoader();
const texCache = {};
function loadTex(url) { if (texCache[url]) return texCache[url]; texCache[url] = LD.add(new Promise(res => loader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; res(t); }, undefined, () => res(null)))); return texCache[url]; }
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const GLOW = canvasTex(64, 64, (g, w) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
const SHADOW = canvasTex(64, 64, (g, w) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.66)'); r.addColorStop(0.45, 'rgba(0,0,0,.42)'); r.addColorStop(0.75, 'rgba(0,0,0,.14)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
const STAR = canvasTex(64, 64, (g) => { g.translate(32, 32); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 11 : 30; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); });

// ───────────────────────── บิลบอร์ด + เงา ─────────────────────────
const billboards = new Set(), blobs = new Set();
class Sheet { constructor(tex) { this.tex = tex; this.cols = Math.max(1, Math.round(tex.image.width / FW)); this.rows = Math.max(1, Math.round(tex.image.height / FH)); } }
const CASTER_MAT = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, transparent: true, opacity: 0 }); CASTER_MAT.shadowSide = THREE.DoubleSide;
function addCaster(m, map) { return null;   /* รอบ 30: ไม่ฉายเงาจากภาพบิลบอร์ดแล้ว ใช้เงาวงรีติดพื้นแทน */
  const c = new THREE.Mesh(m.geometry, CASTER_MAT); c.castShadow = true; c.customDepthMaterial = depthMat(map, 0.5); c.renderOrder = -1; m.userData.caster = c; scene.add(c); return c; }
function depthMat(map, at) { return new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: at }); }
function makeSprite(tex, w, h, anchorY = 1, opts = {}) {
  const t = tex.clone(); t.needsUpdate = true;
  const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h * (anchorY - 0.5), 0);
  const at = opts.alphaTest ?? 0.42;
  const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: at, depthWrite: true, fog: true, toneMapped: false }); mat.shadowSide = THREE.DoubleSide;   // บิลบอร์ดหันหน้าเข้าหาแดดได้ทั้งสองด้าน
  const m = new THREE.Mesh(geo, mat); m.userData.tex = t; if (opts.shadow !== false) addCaster(m, t);
  billboards.add(m); scene.add(m); return m;
}
function setFrame(mesh, sheet, i, flip) {
  const t = mesh.userData.tex, c = i % sheet.cols, r = Math.floor(i / sheet.cols);
  t.repeat.set((flip ? -1 : 1) / sheet.cols, 1 / sheet.rows);
  t.offset.set((c + (flip ? 1 : 0)) / sheet.cols, 1 - (r + 1) / sheet.rows);
}
// เงาวงรีนุ่ม: วาดด้วย shader (ไล่จางจากกลาง) ไม่พึ่ง texture · รอบ 30
const BLOB_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', BLOB_FS = 'varying vec2 vUv; uniform float uOp; void main(){ float d = length(vUv - 0.5) * 2.0; float a = smoothstep(1.0, 0.15, d); gl_FragColor = vec4(0.02, 0.03, 0.08, a * a * 0.62 * uOp); }';
function shadowBlob(r, op = 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 1.3), new THREE.ShaderMaterial({ vertexShader: BLOB_VS, fragmentShader: BLOB_FS, uniforms: { uOp: { value: op } }, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.05; m.renderOrder = 2; scene.add(m); blobs.add(m); return m; }
function removeMesh(m) { if (!m) return; scene.remove(m); billboards.delete(m); blobs.delete(m); const c = m.userData?.caster; if (c) { scene.remove(c); c.customDepthMaterial.dispose(); } m.geometry?.dispose(); if (m.material) { if (m.userData.tdTex) for (const t of Object.values(m.userData.tdTex)) t.dispose(); if (m.userData.tex) m.userData.tex.dispose(); m.material.dispose(); } }

// ───────────────────────── ทรัพยากรภาพ ─────────────────────────
const A = { sheets: {}, art: {}, manifest: {}, fx: {} };
async function loadArt() {
  try { A.manifest = await (await fetch(ART + 'manifest.json', { cache: 'no-cache' })).json(); } catch (e) { A.manifest = {}; }
  await Promise.all(Object.keys(A.manifest).filter(n => !n.startsWith('hero-') && !n.startsWith('mview-') && !n.startsWith('td-')).map(async n => { const t = await loadTex(ART + n + '.webp'); if (t) A.art[n] = t; }));   // ภาพท่าฮีโร่โหลดตอนเริ่มเกมเฉพาะตัวที่ลงสนาม
  for (const n of Object.keys(A.art)) if (n.startsWith('fx_')) A.fx[n.slice(3)] = A.art[n];
  ROSTER = Object.keys(HEROES).filter(k => A.manifest['hero-' + k + '-idle'] || HEROES[k].sheets);
}
async function loadHeroArt(defs) { const keys = Object.keys(A.manifest).filter(n => defs.some(d => tdHas(d.id) ? n.startsWith('td-' + d.id + '-') : n.startsWith(d.pose + '-') || (d.mon && n.startsWith('mview-' + d.id + '-'))) && !A.art[n]); await Promise.all(keys.map(async n => { const t = await loadTex(ART + n + '.webp'); if (t) A.art[n] = t; })); }
async function loadSheets(files) { await Promise.all(files.map(async f => { if (A.sheets[f]) return; const t = await loadTex(SHEET + f + '.webp'); if (t) A.sheets[f] = new Sheet(t); })); }
function fallbackArt(name) {
  const col = /blue/.test(name) ? '#3ad0ff' : /red/.test(name) ? '#ff4a5a' : '#8fd06a';
  return canvasTex(128, 192, (g) => { g.fillStyle = col; g.strokeStyle = '#123'; g.lineWidth = 6; if (/tower/.test(name)) { g.fillRect(40, 40, 48, 140); g.strokeRect(40, 40, 48, 140); } else { g.beginPath(); g.arc(64, 110, 50, 0, 7); g.fill(); g.stroke(); } });
}
function skIconPos(id, slot) {   // ตำแหน่งไอคอนสกิลของฮีโร่ id ใน skicons.webp (manifest: [กว้าง, สูง, 'ลำดับฮีโร่'])
  const L = A.manifest.skicons; if (!L) return null; const i = String(L[2]).split(',').indexOf(id); if (i < 0) return null;
  const n = i * 4 + slot, rows = Math.round(L[1] / 192); return { img: `url(${ART}skicons.webp?r=${rows})`, size: `800% ${rows * 100}%`, pos: `${(n % 8) * 100 / 7}% ${Math.floor(n / 8) * 100 / (rows - 1)}%` }; }
function skIcon(el, id, slot) { const q = skIconPos(id, slot); if (!q) return false; el.style.backgroundImage = q.img; el.style.backgroundSize = q.size; el.style.backgroundPosition = q.pos; return true; }
function skIconHtml(id, slot) { const q = skIconPos(id, slot); return q ? `<i class="ski" style="background-image:${q.img};background-size:${q.size};background-position:${q.pos}"></i>` : ''; }
function artTex(name) { return A.art[name] || (A.art[name] = fallbackArt(name)); }
function artAspect(name) { const m = A.manifest[name]; if (m) return m[0] / m[1]; const t = A.art[name]; return t?.image ? t.image.width / t.image.height : 0.67; }

// ───────────────────────── เส้นทางเลน ─────────────────────────
class Lane {
  constructor(pts, i) { this.i = i; this.pts = pts.map(([x, z]) => ({ x, z })); this.cum = [0]; for (let k = 1; k < this.pts.length; k++) this.cum.push(this.cum[k - 1] + dist(this.pts[k - 1], this.pts[k])); this.L = this.cum[this.cum.length - 1]; }
  at(s) { s = clamp(s, 0, this.L); let k = 1; while (k < this.pts.length - 1 && this.cum[k] < s) k++; const a = this.pts[k - 1], b = this.pts[k], f = (s - this.cum[k - 1]) / (this.cum[k] - this.cum[k - 1] || 1); return { x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f, dx: (b.x - a.x) / (this.cum[k] - this.cum[k - 1] || 1), dz: (b.z - a.z) / (this.cum[k] - this.cum[k - 1] || 1) }; }
  proj(x, z) { let best = { d: 1e9, s: 0 }; for (let k = 1; k < this.pts.length; k++) { const a = this.pts[k - 1], b = this.pts[k], vx = b.x - a.x, vz = b.z - a.z, l2 = vx * vx + vz * vz; let t = ((x - a.x) * vx + (z - a.z) * vz) / l2; t = clamp(t, 0, 1); const px = a.x + vx * t, pz = a.z + vz * t, d = Math.hypot(x - px, z - pz); if (d < best.d) best = { d, s: this.cum[k - 1] + Math.sqrt(l2) * t }; } return best; }
  prog(team, x, z) { const s = this.proj(x, z).s; return team === BLUE ? s : this.L - s; }   // ระยะที่ทีมนั้นเดินมาแล้ว
  pos(team, p) { return this.at(team === BLUE ? p : this.L - p); }
}
let LANES = [];

// ───────────────────────── ภูมิประเทศ: ความสูง / พื้นที่เดินได้ ─────────────────────────
function laneDist(x, z) { let d = 1e9; for (const l of LANES) d = Math.min(d, l.proj(x, z).d); return d; }
function featDist(x, z) {   // ระยะถึงพื้นที่ที่ต้องราบ (เลน ฐาน ช่องป่า ศาล) ลบด้วยรัศมี
  let d = laneDist(x, z) - M.laneW - 1;
  for (const b of M._ring) d = Math.min(d, Math.hypot(x - b.x, z - b.z) - 14);
  for (const c of M.camps) d = Math.min(d, Math.hypot(x - c.x, z - c.z) - (c.id === 'boss' ? 8.5 : 7));
  d = Math.min(d, Math.hypot(x - M.shrine.x, z - M.shrine.z) - 4.5);
  return d;
}
function outside(x, z) { return Math.max(Math.abs(x) - M.W, Math.abs(z) - M.D, 0); }   // ระยะเลยขอบแผนที่
function terrainH(x, z) {
  let h = 0; const fd = featDist(x, z);
  if (fd > 0) { const k = smooth(0, 7, fd); h += k * (0.9 + 0.75 * Math.sin(x * 0.13 + z * 0.07) * Math.cos(z * 0.11 - x * 0.05) + 0.45 * Math.sin(x * 0.31 + 1.7) * Math.sin(z * 0.27)); }
  const o = outside(x, z); if (o > 0) h += smooth(0, 6, o) * (5 + 2 * Math.sin(x * 0.2 + z * 0.15));
  const rx = riverD(x, z); if (rx < 8 && laneDist(x, z) > M.laneW - 0.5) { const bed = -0.55 * (1 - smooth(4.5, 8, rx)); h = Math.min(h, bed + (h > 0 ? h * smooth(5, 8, rx) : 0)); }
  return h;
}
// ในโหมด 1 เลน เดินได้เฉพาะเลน+ฐาน+ช่องป่า · โหมด 3 เลน เดินได้ทั้งแผนที่ (มีหินต้นไม้ขวาง)
function walkable(x, z) {
  if (Math.abs(x) > (M.XB || FOUNT_X + 3) || Math.abs(z) > M.D - 1) return false;
  for (const o of G.obstacles) if (!o.st && (x - o.x) ** 2 + (z - o.z) ** 2 < o.r * o.r) return false;   // สิ่งก่อสร้างใช้การดันออกใน collide แทน
  if (M.nl === 3) return true;
  if (Math.abs(z) <= M.laneW + 1.7) return true;
  if (Math.abs(x) > 58 && Math.abs(z) < 13) return true;
  for (const c of M.camps) if (Math.hypot(x - c.x, z - c.z) < 7.5 || (Math.abs(x - c.x) < 3 && z > c.z && z < -M.laneW)) return true;
  return false;
}

// ───────────────────────── สร้างแผนที่ ─────────────────────────
async function buildMap() {
  LANES = M.lanes.map((p, i) => new Lane(p, i)); M._ring = [ringPos(BLUE), ringPos(RED)];
  document.body.classList.toggle('sq', !!M.diag); { const mc = $('#mini'), w = M.diag ? 360 : 500, h = M.diag ? 360 : 260; if (mc.width !== w || mc.height !== h) { mc.width = w; mc.height = h; } }
  const T = {}; await Promise.all(['grass', 'path', 'water', 'dirt', 'rock', 'forest'].map(async n => { T[n] = await loadTex(ART + 'tex-' + n + '.webp'); }));
  for (const k in T) if (T[k]) { T[k].wrapS = T[k].wrapT = THREE.RepeatWrapping; }
  const WX = (M.W + 30) * 2, WZ = (M.D + 26) * 2, sx = Math.round(WX / 1.1), sz = Math.round(WZ / 1.1);
  const geo = new THREE.PlaneGeometry(WX, WZ, sx, sz); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, n = pos.count, splat = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const x = pos.getX(i), z = pos.getZ(i), h = terrainH(x, z); pos.setY(i, h);
    const ld = laneDist(x, z); let wp = 1 - smooth(M.laneW - 1.6, M.laneW + 0.6, ld);
    for (const b of M._ring) wp = Math.max(wp, 1 - smooth(11, 13.5, Math.hypot(x - b.x, z - b.z)));
    for (const c of M.camps) wp = Math.max(wp, (1 - smooth(4, 6.5, Math.hypot(x - c.x, z - c.z))) * 0.85);
    const rock = smooth(2.2, 4.2, h), fd = featDist(x, z), forest = smooth(3, 10, fd) * (0.55 + 0.45 * Math.sin(x * 0.09 + z * 0.13)) * (1 - rock);
    const rd = riverD(x, z), river = rd < 8 ? (1 - smooth(5, 8, rd)) * (h < 0 ? 1 : 0) : 0;
    let g = Math.max(0, 1 - wp - rock - forest);
    splat.set([g, wp + river * 0.6, forest, rock + river * 0.4], i * 4);
  }
  geo.setAttribute('splat', new THREE.BufferAttribute(splat, 4)); geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.96, metalness: 0, color: 0xffffff });
  const fallback = canvasTex(4, 4, (g) => { g.fillStyle = '#7bc35a'; g.fillRect(0, 0, 4, 4); });
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { tG: { value: T.grass || fallback }, tP: { value: T.path || fallback }, tF: { value: T.forest || T.grass || fallback }, tR: { value: T.rock || fallback } });
    sh.vertexShader = 'attribute vec4 splat;\nvarying vec4 vSplat;\nvarying vec2 vWXZ;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSplat = splat; vWXZ = (modelMatrix * vec4(transformed, 1.0)).xz;');
    sh.fragmentShader = 'uniform sampler2D tG; uniform sampler2D tP; uniform sampler2D tF; uniform sampler2D tR;\nvarying vec4 vSplat;\nvarying vec2 vWXZ;\n' + sh.fragmentShader.replace('#include <map_fragment>',
      `vec4 wS = vSplat / max(0.001, vSplat.x + vSplat.y + vSplat.z + vSplat.w);
       vec3 cG = texture2D(tG, vWXZ * 0.115).rgb * 0.62 + texture2D(tG, vWXZ * 0.031).rgb * 0.38;
       vec3 cP = texture2D(tP, vWXZ * 0.16).rgb; vec3 cF = texture2D(tF, vWXZ * 0.1).rgb; vec3 cR = texture2D(tR, vWXZ * 0.09).rgb;
       diffuseColor.rgb *= cG * wS.x + cP * wS.y + cF * wS.z + cR * wS.w;`);
  };
  const ground = new THREE.Mesh(geo, mat); ground.receiveShadow = true; ground.castShadow = true; scene.add(ground); G.ground = ground;
  // แม่น้ำ: ผิวน้ำ 2 ชั้นเลื่อนสวนกัน
  if (T.water) {
    const w1 = T.water.clone(); w1.needsUpdate = true; w1.repeat.set(2, 10); const w2 = T.water.clone(); w2.needsUpdate = true; w2.repeat.set(3, 14);
    const wm = new THREE.MeshStandardMaterial({ map: w1, transparent: true, opacity: 0.82, roughness: 0.15, metalness: 0.1, color: 0xd8f6ff });
    const wa = new THREE.Mesh(new THREE.PlaneGeometry(16, WZ), wm); wa.rotation.x = -Math.PI / 2; wa.position.y = -0.12; wa.receiveShadow = true; scene.add(wa);
    const wb = new THREE.Mesh(new THREE.PlaneGeometry(16, WZ), new THREE.MeshBasicMaterial({ map: w2, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false })); wb.rotation.x = -Math.PI / 2; wb.position.y = -0.1; scene.add(wb);
    if (M.diag) for (const w of [wa, wb]) { w.rotation.order = 'YXZ'; w.rotation.y = Math.PI / 4; w.scale.y = 1.45; }
    G.water = [w1, w2];
  }
  // วงแหวนฐาน
  for (const s2 of [-1, 1]) { const ring = new THREE.Mesh(new THREE.RingGeometry(12.6, 13.3, 72), new THREE.MeshBasicMaterial({ color: s2 < 0 ? 0x3ad0ff : 0xff4a5a, transparent: true, opacity: 0.55, depthWrite: false })); ring.rotation.x = -Math.PI / 2; { const b = M._ring[s2 < 0 ? 0 : 1]; ring.position.set(b.x, 0.08, b.z); } scene.add(ring); }
  for (const c of M.camps) { const ring = new THREE.Mesh(new THREE.RingGeometry(c.id === 'boss' ? 7.6 : 6.1, c.id === 'boss' ? 8 : 6.5, 64), new THREE.MeshBasicMaterial({ color: c.id === 'boss' ? 0xffd25a : c.id === 'fire' ? 0xff8a4a : 0x6ad8ff, transparent: true, opacity: 0.45, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(c.x, terrainH(c.x, c.z) + 0.09, c.z); scene.add(ring); }
  makeBushes();
  makeWalls();
  scatterProps();
  ambient();
}
// ของประดับฉาก: กระจายตามโซน (ริมเลน ป่า ขอบแผนที่ ริมแม่น้ำ) · ของใหญ่ในพื้นที่เดินได้เป็นสิ่งกีดขวาง
const PROPS = { tree1: 7.5, tree2: 8.4, pine: 8.6, autumn: 7.8, bush: 3, flowerbush: 2.8, rocks: 2.4, boulder: 3, log: 1.8, stump: 1.8, grass_tall: 1.9, mushrooms: 1.8, reeds: 2.2, ruin: 4.2, crystals: 3, lantern: 2.6, signpost: 3, cliff: 4.6 };
function blockOk(x, z, r) {   // สิ่งกีดขวางใหม่ต้องไม่ทำให้เกิดช่องแคบกับของเดิมหรือขอบพื้นที่เดินได้
  for (const o of G.obstacles) if (Math.hypot(o.x - x, o.z - z) - o.r - r < 1.8) return false;
  for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, c = Math.cos(a), sn = Math.sin(a); for (let d = r + 0.3; d <= r + 1.8; d += 0.25) if (!walkable(x + c * d, z + sn * d)) return false; }
  return true;
}
function placeProp(name, x, z, scale = 1, opts = {}) {
  if (!A.art[name] && !opts.force) return null;
  if (opts.block && (G.bushes || []).some(b => Math.hypot(b.x - x, b.z - z) < b.r + opts.block + 0.6)) return null;   // ไม่วางต้นไม้/หินทับพุ่มซ่อนตัว
  if (opts.block && !blockOk(x, z, opts.block)) { name = ['bush', 'flowerbush', 'grass_tall', 'mushrooms'][Math.floor(rng() * 4)]; scale = 1; opts = {}; if (!A.art[name]) return null; }   // ที่แคบ › วางพุ่มเตี้ยเดินผ่านได้แทน
  const h = PROPS[name] * scale, y = terrainH(x, z), sp = makeSprite(artTex(name), h * artAspect(name), h, 1, { alphaTest: 0.5, shadow: h > 1.5 && Q !== 'low' });
  setFrame(sp, { cols: 1, rows: 1 }, 0, rng() < 0.5); sp.position.set(x, y - 0.05, z); sp.userData.h = h;
  if (h > 2.6) { const w = h * artAspect(name), b = shadowBlob(Math.min(3.2, w * 0.46), 1); b.position.set(x, y + 0.04, z - 0.12); }   // เงาโคนต้นไม้/หิน
  if (h > 4.5) G.tall.push(sp);
  if (opts.block) G.obstacles.push({ x, z, r: opts.block });
  return sp;
}
// กำแพงป่า: แนวหิน/หน้าผา/ต้นไม้เรียงตาม M.walls สะท้อนให้ครบ 4 โซน (สลับ x z = ข้ามแม่น้ำ · กลับเครื่องหมาย = ข้ามเลนกลาง) เดินผ่านไม่ได้ เหลือช่องเข้าป่า
function makeWalls() {
  if (!M.walls) return; const names = ['boulder', 'cliff', 'boulder', 'rocks', 'pine', 'boulder', 'tree2', 'cliff'];
  for (const [a, b, c, d] of [[1, 0, 0, 1], [0, 1, 1, 0], [-1, 0, 0, -1], [0, -1, -1, 0]]) for (const seg of M.walls) for (let i = 0; i < seg.length - 1; i++) {
    const [x0, z0] = seg[i], [x1, z1] = seg[i + 1], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 2.3));
    for (let k = i ? 1 : 0; k <= n; k++) { const px = x0 + (x1 - x0) * k / n, pz = z0 + (z1 - z0) * k / n, x = a * px + b * pz, z = c * px + d * pz;
      if (laneDist(x, z) < M.laneW + 2.4 || riverD(x, z) < 8.5) continue;
      const nm = names[Math.floor(rng() * names.length)]; G.obstacles.push({ x, z, r: 1.25 }); placeProp(nm, x + rnd(-0.3, 0.3), z + rnd(-0.3, 0.3), nm === 'pine' || nm === 'tree2' ? rnd(0.75, 0.9) : rnd(1, 1.3)); } }
}
const BUSHES = {   // จุดพุ่มหญ้า (สมมาตรสองฝั่ง ห่างระยะยิงป้อม)
  lane1: [[-34, 8.8], [-34, -8.8], [34, 8.8], [34, -8.8], [-8, -8.9], [8, -8.9], [-22, 8.8], [22, -8.8], [-12.5, -13.2], [12.5, -13.2]],
  lane3: [[-13, -5], [13, 5], [-5, 13], [5, -13], [-14, -26], [-26, -14], [14, 26], [26, 14], [-38.5, 0], [38.5, 0], [0, 38.5], [0, -38.5], [-22, 8], [22, -8], [-8, 22], [8, -22]] };
function makeBushes() {
  G.bushes = []; const list = BUSHES[M === MAPS.lane3 ? 'lane3' : 'lane1'] || [];
  for (const [x, z] of list) { if (!walkable(x, z)) continue; const r = 2.4, y = terrainH(x, z);
    const g = new THREE.Mesh(new THREE.CircleGeometry(r + 0.3, 32), new THREE.MeshBasicMaterial({ color: 0x24561f, transparent: true, opacity: 0.42, depthWrite: false })); g.rotation.x = -Math.PI / 2; g.position.set(x, y + 0.07, z); scene.add(g);
    const b = { x, z, r, sp: [] }; G.bushes.push(b);
    for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + rng() * 0.5, d = k === 8 ? 0 : r * (0.45 + rng() * 0.5), big = k % 3 === 2;
      const sp = placeProp(big ? 'bush' : 'grass_tall', x + Math.cos(a) * d, z + Math.sin(a) * d * 0.8, big ? 0.6 + rng() * 0.12 : 0.85 + rng() * 0.2); if (sp) { sp.material.transparent = true; b.sp.push(sp); } } }
}
function bushAt(x, z) { const B = G.bushes || []; for (let i = 0; i < B.length; i++) if ((x - B[i].x) ** 2 + (z - B[i].z) ** 2 < B[i].r * B[i].r) return i; return -1; }
function scatterProps() {
  const W = M.W, D = M.D, R = (a) => a[Math.floor(rng() * a.length)];
  const tall = ['tree1', 'tree2', 'pine', 'autumn', 'tree1', 'pine'], low = ['bush', 'flowerbush', 'rocks', 'grass_tall', 'grass_tall', 'mushrooms', 'stump', 'log', 'boulder'];
  // ขอบนอกแผนที่: ป่าทึบและหน้าผา
  for (let x = -W - 26; x <= W + 26; x += 4.2) for (let z = -D - 22; z <= D + 22; z += 4.2) {
    const jx = x + rnd(-1.6, 1.6), jz = z + rnd(-1.6, 1.6), o = outside(jx, jz);
    if (o <= 0.5) continue; if (rng() < 0.25) continue;
    if (jz > D + 0.5 && jz < D + 17 && rng() < 0.85) { placeProp(R(['bush', 'rocks', 'grass_tall', 'flowerbush']), jx, jz, rnd(0.8, 1.1)); continue; }   // ฝั่งกล้อง: เตี้ย
    if (o > 3 && rng() < 0.12) placeProp('cliff', jx, jz, rnd(0.9, 1.3)); else placeProp(R(tall), jx, jz, rnd(0.85, 1.25));
  }
  // ภายในแผนที่ (นอกเลน)
  for (let x = -W; x <= W; x += 3.1) for (let z = -D + 1; z <= D - 1; z += 3.1) {
    const jx = x + rnd(-1.3, 1.3), jz = z + rnd(-1.3, 1.3), fd = featDist(jx, jz), ld = laneDist(jx, jz);
    if (fd < 1.5 || ld < M.laneW + 1) continue;
    if (riverD(jx, jz) < 8) { if (rng() < 0.25) placeProp(R(['reeds', 'rocks', 'reeds']), jx, jz, rnd(0.8, 1.1)); continue; }   // ริมแม่น้ำ
    if (M.nl === 1) {   // 1 เลน: นอกทางเดินเป็นป่า (ไม่บังกล้อง: ฝั่งกล้องเตี้ย)
      if (jz > 0) { if (rng() < 0.55) placeProp(R(low), jx, jz, rnd(0.8, 1.1)); continue; }
      if (rng() < 0.6) placeProp(fd > 4 && rng() < 0.7 ? R(tall) : R(low), jx, jz, rnd(0.85, 1.2)); continue;
    }
    const r = rng();
    if (fd > 5 && r < 0.11) placeProp(R(tall), jx, jz, rnd(0.85, 1.15), { block: 1.1 });
    else if (fd > 3 && r < 0.16) placeProp(R(['boulder', 'ruin', 'log']), jx, jz, rnd(0.85, 1.1), { block: 1 });
    else if (r < 0.42) placeProp(R(low), jx, jz, rnd(0.75, 1.05));
  }
  // ริมเลน: โคมไฟ ป้าย คริสตัลใกล้ฐาน
  for (const l of LANES) for (let s = 14; s < l.L - 14; s += 18) { const p = l.at(s), nx = -p.dz, nz = p.dx, side = (s / 18 | 0) % 2 ? 1 : -1, ox = p.x + nx * (M.laneW + 1.2) * side, oz = p.z + nz * (M.laneW + 1.2) * side; if (riverD(ox, oz) > 8 && !(oz > 0 && M.team === 1 && oz > 9)) placeProp(rng() < 0.75 ? 'lantern' : 'signpost', ox, oz); }
  for (const s2 of [-1, 1]) for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, b = M._ring[s2 < 0 ? 0 : 1], x = b.x + Math.cos(a) * 15, z = b.z + Math.sin(a) * 15; if (laneDist(x, z) > M.laneW + 1 && !(M.nl === 1 && z > 9)) placeProp(k % 2 ? 'crystals' : 'ruin', x, z, rnd(0.8, 1.1)); }
}
// ฝุ่นละอองแสงลอยในอากาศ
function ambient() {
  const n = 70, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([rnd(-30, 30), rnd(0.5, 7), rnd(-20, 20)], i * 3);
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: GLOW, color: 0xfff6c8, size: 0.35, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(pts); G.motes = pts;
}

// ───────────────────────── เอฟเฟกต์ ─────────────────────────
const FX = [];
function fxSprite(color, size, opts = {}) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: opts.map || GLOW, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: opts.op ?? 1, toneMapped: false, rotation: opts.rot || 0 })); m.scale.set(size, size, 1); m.renderOrder = 10; scene.add(m); return m; }
function addFx(o) { FX.push(Object.assign({ t: 0, life: 0.4 }, o)); }
// ภาพเอฟเฟกต์จาก GPT (พื้นดำ วาดแบบบวกแสง): slash impact smoke fire bolt circle shock orb spark dust heal boom
function pop(name, x, y, z, size, color = 0xffffff, life = 0.35, o = {}) {
  const m = fxSprite(color, size, { map: A.fx[name] || GLOW, rot: o.rot ?? rnd(0, 6.28), op: o.op ?? 1 }); m.position.set(x, y, z);
  addFx({ m, life, grow: o.grow ?? 1.5, op: o.op ?? 1, rise: o.rise || 0, spin: o.spin || 0 }); return m;
}
function groundFx(name, x, z, size, color = 0xffffff, life = 0.5, grow = 1.6, op = 0.9) {
  const tex = A.fx[name]; if (!tex) return ringFx(x, z, size * 0.5, color, life, grow);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = rnd(0, 6.28); m.position.set(x, terrainH(x, z) + 0.15, z); m.renderOrder = 9; scene.add(m); addFx({ m, life, grow, op, flat: true }); return m;
}
function burst(x, y, z, color, n = 10, sp = 6, size = 0.6, life = 0.45) {
  if (Q === 'low') n = Math.ceil(n / 3); else if (Q === 'mid') n = Math.ceil(n * 0.6);
  for (let i = 0; i < n; i++) { const m = fxSprite(color, size * rnd(0.6, 1.3), { map: i % 3 ? GLOW : (A.fx.spark || GLOW) }); m.position.set(x, y, z); const a = rnd(0, Math.PI * 2), e = rnd(-0.3, 1.1);
    addFx({ m, life: life * rnd(0.7, 1.2), vx: Math.cos(a) * sp * rnd(0.4, 1), vy: e * sp * 0.7, vz: Math.sin(a) * sp * rnd(0.4, 1), g: -12, s0: m.scale.x }); }
}
function smoke(x, y, z, n = 4, size = 2.2, life = 0.9, color = 0xbfbfbf) { for (let i = 0; i < n; i++) pop('smoke', x + rnd(-0.8, 0.8), y + rnd(0, 0.8), z + rnd(-0.6, 0.6), size * rnd(0.7, 1.2), color, life * rnd(0.8, 1.2), { grow: 1.8, rise: 1.4, op: 0.55 }); }
function ringFx(x, z, r, color, life = 0.45, grow = 1.4, width = 0.35, op = 0.9) {
  const m = new THREE.Mesh(new THREE.RingGeometry(Math.max(0.01, r - width), r, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, terrainH(x, z) + 0.14, z); m.renderOrder = 9; scene.add(m); addFx({ m, life, grow, op });
}
// ฟันด้วยภาพรอยดาบ หมุนตามทิศบนจอ
function slashFx(x, z, dirx, dirz, size, color, life = 0.24) {
  const a = Math.atan2(-dirz * 0.62, dirx), left = dirx < 0, y = terrainH(x, z) + 1.6;
  const m = pop('slash', x + dirx * size * 0.3, y, z + dirz * size * 0.3, size, color, life, { rot: left ? a - Math.PI : a, grow: 1.25 });
  if (left) m.scale.x = -m.scale.x;   // ภาพรอยดาบวาดหันขวา: กลับด้านเมื่อฟันไปทางซ้าย
}
function arcFx(x, z, ang, r, color, spread = 1.9, life = 0.28) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r * 0.35, r, 32, 1, -spread / 2, spread), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = ang; m.position.set(x, terrainH(x, z) + 0.9, z); m.renderOrder = 9; scene.add(m); addFx({ m, life, grow: 1.25, op: 0.55 });
}
function diskFx(x, z, r, color, life, op = 0.35) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, terrainH(x, z) + 0.12, z); m.renderOrder = 8; scene.add(m); addFx({ m, life, op, pulse: true }); return m;
}
function tickFx(dt) {
  for (let i = FX.length - 1; i >= 0; i--) {
    const f = FX[i]; f.t += dt; const k = f.t / f.life;
    if (k >= 1) { scene.remove(f.m); f.m.geometry?.dispose(); f.m.material.dispose(); FX.splice(i, 1); continue; }
    if (f.vx !== undefined) { f.vy += (f.g || 0) * dt; f.m.position.x += f.vx * dt; f.m.position.y = Math.max(0.1, f.m.position.y + f.vy * dt); f.m.position.z += f.vz * dt; f.m.scale.setScalar(f.s0 * (1 - k * 0.7)); f.m.material.opacity = 1 - k; }
    else if (f.grow) { const s = 1 + (f.grow - 1) * Math.sqrt(k); if (f.m.isSprite) { const sx = Math.sign(f.m.scale.x) || 1; f.base = f.base || Math.abs(f.m.scale.y); f.m.scale.set(sx * f.base * s, f.base * s, 1); f.m.position.y += (f.rise || 0) * dt; if (f.spin) f.m.material.rotation += f.spin * dt; } else f.m.scale.set(s, s, s); f.m.material.opacity = f.op * (1 - k * k); }
    else if (f.pulse) f.m.material.opacity = f.op * (0.6 + 0.4 * Math.sin(f.t * 14)) * (k > 0.8 ? (1 - k) * 5 : 1);
    else if (f.fall) { f.m.position.y = f.y0 * (1 - k) + (f.y1 || 0) * k; }
  }
}

// ───────────────────────── ตัวเลขลอย / หลอดเลือด (DOM) ─────────────────────────
const floats = [], floatsEl = $('#floats'), barsEl = $('#bars');
const V = new THREE.Vector3();
function toScreen(x, y, z) { V.set(x, y, z).project(camera); return [(V.x * 0.5 + 0.5) * innerWidth, (-V.y * 0.5 + 0.5) * innerHeight, V.z < 1]; }
function floatText(x, y, z, txt, color = '#fff', size = 18) {
  const el = document.createElement('span'); el.textContent = txt; el.style.color = color; el.style.fontSize = size + 'px'; floatsEl.appendChild(el);
  floats.push({ el, x: x + rnd(-0.4, 0.4), y: y + terrainH(x, z), z, t: 0 }); if (floats.length > 40) { floats[0].el.remove(); floats.shift(); }
}
function tickFloats(dt) { for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t += dt; if (f.t > 0.9) { f.el.remove(); floats.splice(i, 1); continue; } const [sx, sy] = toScreen(f.x, f.y + f.t * 2.2, f.z); f.el.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,-50%) scale(${f.t < 0.12 ? 1.4 - f.t * 3 : 1})`; f.el.style.opacity = f.t > 0.6 ? (0.9 - f.t) / 0.3 : 1; } }

// ───────────────────────── สถานะเกม ─────────────────────────
const mkG = () => ({ timers: [], dragon: [0, 0], units: [], heroes: [], shots: [], time: 0, paused: true, over: false, gold: 0, kills: [0, 0], wave: 0, nextWave: 4, hero: null, foe: null, cfg: null,
  qAsked: 0, qRight: 0, used: new Set(), shrine: null, water: null, shake: 0, obstacles: [], tall: [], danger: [], camps: [], orbs: [], towers: [], bushes: [] });
const G = mkG();
function resetG() { for (const k of Object.keys(G)) delete G[k]; Object.assign(G, mkG()); }
let UID = 1;
class Unit {
  constructor(o) {
    Object.assign(this, { id: UID++, team: BLUE, kind: 'minion', x: 0, z: 0, r: 0.6, hp: 100, maxHp: 100, atk: 10, range: 1.5, aspd: 1, speed: 3, alive: true, face: 1, cd: 0, target: null, stun: 0, slow: 0, shield: 0, shieldT: 0, lastHurt: -9, lastHitBy: null, h: 2 }, o);
    G.units.push(this);
  }
  get foe() { return this.team === BLUE ? RED : BLUE; }
}
const isDead = t => !t || !t.alive || (t.kind === 'hero' && t.dead);
const guarded = t => !!(t.guard && t.guard.alive);
function makeBar(u, cls, big) { const d = document.createElement('div'); d.className = 'hb ' + cls + (big ? ' big' : ''); d.innerHTML = '<i></i>'; d.style.width = (big ? 74 : u.kind === 'minion' ? 34 : 60) + 'px'; barsEl.appendChild(d); u.bar = d; u.barI = d.firstChild; }
function makeTag(u, txt, color) { const d = document.createElement('div'); d.className = 'tag'; d.textContent = txt; d.style.color = color; barsEl.appendChild(d); u.tag = d; }

// ── ภาพตัวละคร: สไปรต์ 2.5D (สำรอง) / ภาพท่า
class Actor {
  constructor(sheets, anims, height) { this.sheets = sheets; this.anims = anims; const any = sheets[Object.keys(sheets)[0]]; this.mesh = makeSprite(any.tex, height * FW / FH, height, FOOT); this.cur = null; this.t = 0; this.yo = 0; }
  play(name, force) { if (!this.anims[name]) name = 'idle'; if (this.cur === name && !force) return; this.cur = name; this.t = 0; this.pn = (this.pn | 0) + 1; }
  dur(name) { const a = this.anims[name] || this.anims.idle; return a[1].length / a[2]; }
  update(dt, facing) {
    const a = this.anims[this.cur] || this.anims.idle; this.t += dt; let i = Math.floor(this.t * a[2]); if (a[3]) i %= a[1].length; else if (i >= a[1].length) i = a[1].length - 1;
    const sh = this.sheets[a[0]] || this.sheets.act || this.sheets.move;
    if (sh.tex !== this.mesh.userData.srcTex) { this.mesh.userData.srcTex = sh.tex; const t = sh.tex.clone(); t.needsUpdate = true; this.mesh.material.map.dispose(); this.mesh.material.map = t; this.mesh.userData.tex = t; const c = this.mesh.userData.caster; if (c) c.customDepthMaterial.map = t; }
    setFrame(this.mesh, sh, a[1][i], facing < 0); return !a[3] && this.t >= a[1].length / a[2];
  }
}
const MON_BB = { embermaw: 184, saber: 179, coral: 185, shark: 187, hornet: 183, mushroom: 186, cobra: 221, glacier: 191, golem: 186, boneknight: 185 }, MON_VIS = { embermaw: 1.06, saber: 0.82, coral: 1, shark: 1.02, hornet: 1, mushroom: 1, cobra: 0.98, glacier: 1, golem: 1.08, boneknight: 1.02 };
const monH = id => HERO_H * (MON_VIS[id] || 1) * FH / (MON_BB[id] || 186);   // ความสูงเฟรมที่ทำให้ตัวจริงสูงเท่าฮีโร่
const MV_POSES = ['front-idle', 'front-run-1', 'front-run-2', 'front-strike', 'back-idle', 'back-run-1', 'back-run-2', 'back-strike'], MV_K = 2.2;
class MonActor extends Actor {   // มอนสเตอร์: แผ่นเฟรมมุมข้าง + ภาพมุมหน้า/หลัง (ขนาดภาพ = ความสูงตัวมุมข้าง x MV_K ตาม build_lane.py monviews)
  constructor(sheets, anims, height, id) { super(sheets, anims, height); this.vp = {}; this.sideGeo = this.mesh.geometry; this.vshow = null; const k = height / (FH * MV_K);
    for (const v of MV_POSES) { const n = 'mview-' + id + '-' + v, m = A.manifest[n], tex = A.art[n]; if (!m || !tex) continue; const w = m[0] * k, h = m[1] * k, geo = new THREE.PlaneGeometry(w, h); geo.translate((0.5 - (m[2] ?? 0.5)) * w, h / 2, 0); this.vp[v] = { geo, tex }; } }
  update(dt, facing, view) {
    const m = this.mesh; if (this.vshow) m.material.map = m.userData.tex;   // คืนแผ่นเฟรมก่อน ให้ Actor จัดการเท็กซ์เจอร์ของตัวเอง
    const done = super.update(dt, facing), c = this.cur, run = c === 'run' || c === 'dash'; let vk = null;
    if (view === 'front' || view === 'back') { vk = c === 'idle' ? view + '-idle' : run ? view + '-run-' + (1 + Math.floor(this.t * 5.5) % 2) : c === 'attack' ? view + (this.t < 0.09 ? '-idle' : '-strike') : null; if (vk && !this.vp[vk]) vk = null; }
    const P = vk && this.vp[vk], cs = m.userData.caster; this.vshow = vk; m.geometry = P ? P.geo : this.sideGeo; m.material.map = P ? P.tex : m.userData.tex; if (cs) { cs.geometry = m.geometry; cs.customDepthMaterial.map = m.material.map; }
    this.yo = P && run ? Math.abs(Math.sin(this.t * 5.5 * Math.PI)) * 0.14 : 0;
    return done;
  }
}
const POSES = ['idle', 'run', 'wind', 'strike', 'cast', 'hurt'], VIEW_POSES = ['front-idle', 'front-run', 'front-strike', 'back-idle', 'back-run', 'back-strike'];
const VIEW_MAP = { idle: 'idle', run: 'run', wind: 'idle', strike: 'strike' };
const RUN_FR = ['run-1', 'run-2', 'run-3', 'run-4', 'front-run-1', 'front-run-2', 'back-run-1', 'back-run-2'], DIAG_POSES = ['fdiag-idle', 'fdiag-run-1', 'fdiag-run-2', 'bdiag-idle', 'bdiag-run-1', 'bdiag-run-2'];   // จังหวะวิ่งสลับขา (มีเมื่อเจนภาพแล้ว)   // ท่าที่มีมุมหน้า/หลัง (ร่าย/โดนตี ใช้มุมข้าง)
const TD_DIR = { front: 'S', fdiag: 'SE', side: 'E', bdiag: 'NE', back: 'N' }, TD_K = 1.06, TD_SIZE = { dagger: 0.86, akari: 0.8, kaito: 0.95, rei: 1.04, snake: 0.97, ox: 0.95, kei: 0.9, dragon: 0.95, saber: 0.86, embermaw: 1.12, mushroom: 1.06, golem: 1.16, boneknight: 1.02, shark: 1.02 } /* รอบ 38: ขนาดชุดมุมสูงเทียบกันทั้ง 24 ตัว (ตัวที่ไม่อยู่ในตาราง = 1) */, tdHas = id => !!(A.manifest['td-' + id + '-idle-S']);
class TdActor {   // ฮีโร่ภาพมุมกล้องสูง: ทุกเฟรมอยู่บนผืนขนาดเท่ากัน (เท้าชิดล่าง ลำตัวกึ่งกลาง) จึงสลับแค่เท็กซ์เจอร์
  constructor(id, height) {
    this.td = true; this.id = id; this.cur = null; this.t = 0; this.yo = 0; this.anims = { idle: 1, run: 1, attack: 1, skill: 1, buff: 1, hurt: 1, ko: 1, dash: 1 };
    const m = A.manifest['td-' + id + '-idle-S'], bh = height * TD_K, h = bh * m[2], w = h * m[0] / m[1], tex = A.art['td-' + id + '-idle-S'];
    const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2, 0); this.parts = { idle: { geo, tex, w, h: bh, ax: 0.5 } }; this.show = 'idle'; this.fk = '';
    this.mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.4, toneMapped: false }));
    billboards.add(this.mesh); scene.add(this.mesh);
  }
  play(name, force) { if (this.cur === name && !force) return; this.cur = name; this.t = 0; this.pn = (this.pn | 0) + 1; }
  dur(name) { return { attack: 0.3, skill: 0.42, buff: 0.42, hurt: 0.24 }[name] || 0.3; }
  update(dt, facing, view) {
    this.t += dt; this.rp = (this.rp || 0) + dt * 11 * Math.min(2, Math.max(0.55, (this.spd ?? 6.1) / 6.1)); const t = this.t, d = TD_DIR[view] || 'E'; let sx = 1, sy = 1, yo = 0, done = false, f = 'idle-' + d;
    switch (this.cur) {
      case 'run': case 'dash': { const ph = this.rp; this.ph = ph; yo = Math.abs(Math.sin(ph)) * 0.14; sy = 1 + Math.cos(ph * 2) * 0.02; this.step = Math.sin(ph) > 0.95; f = 'run' + (1 + Math.floor(ph / Math.PI) % 2) + '-' + d; break; }
      case 'attack': f = (t < 0.07 ? 'idle-' : 'atk-') + d; sx = t < 0.07 ? 0.97 : 1 + 0.05 * Math.max(0, 1 - (t - 0.07) / 0.2); done = t >= 0.3; break;
      case 'skill': case 'buff': f = t < 0.06 ? 'idle-' + d : d === 'E' ? 'cast-E' : 'atk-' + d; sy = 1 + Math.sin(Math.min(1, t / 0.42) * Math.PI) * 0.06; done = t >= 0.42; break;
      case 'hurt': f = 'hurt-E'; sx = 0.97; done = t >= 0.24; break;
      case 'ko': f = t < 0.12 ? 'hurt-E' : 'ko-E'; break;
      default: sy = 1 + Math.sin(t * 3.2) * 0.018;
    }
    if (f !== this.fk) { const tex = A.art['td-' + this.id + '-' + f]; if (tex) { this.fk = f; this.mesh.material.map = tex; } }
    this.mesh.scale.set(sx * (facing < 0 ? -1 : 1), sy, 1); this.mesh.userData.rot = 0; this.yo = yo;
    return done;
  }
}
class PoseActor {
  constructor(key, height) {
    this.cur = null; this.t = 0; this.yo = 0; this.anims = { idle: 1, run: 1, attack: 1, skill: 1, buff: 1, hurt: 1, ko: 1, dash: 1 };
    const base = A.manifest[key + '-idle'], k = height / base[1]; this.parts = {};
    for (const p of POSES.concat(VIEW_POSES, RUN_FR, DIAG_POSES)) { const n = key + '-' + p; if (!A.art[n] && (VIEW_POSES.includes(p) || RUN_FR.includes(p) || DIAG_POSES.includes(p))) continue; const m = A.manifest[n] || base, tex = A.art[n] || A.art[key + '-idle'], w = m[0] * k, h = m[1] * k, ax = m[2] ?? 0.5;
      const geo = new THREE.PlaneGeometry(w, h); geo.translate((0.5 - ax) * w, h / 2, 0); this.parts[p] = { geo, tex, w, h, ax }; }
    for (const v of ['fdiag', 'bdiag']) if (this.parts[v + '-run-1'] && !this.parts[v + '-run']) this.parts[v + '-run'] = this.parts[v + '-run-1'];   // ท่าเฉียงมีแต่เฟรมวิ่ง 1/2
    this.mesh = new THREE.Mesh(this.parts.idle.geo, new THREE.MeshBasicMaterial({ map: this.parts.idle.tex, transparent: true, alphaTest: 0.4, toneMapped: false })); this.mesh.material.shadowSide = THREE.DoubleSide;
    addCaster(this.mesh, this.parts.idle.tex);
    billboards.add(this.mesh); scene.add(this.mesh); this.show = 'idle';
  }
  play(name, force) { if (this.cur === name && !force) return; this.cur = name; this.t = 0; this.pn = (this.pn | 0) + 1; }
  dur(name) { return { attack: 0.3, skill: 0.42, buff: 0.42, hurt: 0.24 }[name] || 0.3; }
  set(p) { if (this.show === p) return; this.show = p; const P = this.parts[p]; this.mesh.geometry = P.geo; this.mesh.material.map = P.tex; const c = this.mesh.userData.caster; if (c) { c.geometry = P.geo; c.customDepthMaterial.map = P.tex; } }
  update(dt, facing, view) {
    this.t += dt; const t = this.t; let sx = 1, sy = 1, rot = 0, yo = 0, done = false, pose = 'idle';
    switch (this.cur) {
      case 'run': case 'dash': { pose = 'run'; const ph = t * 11; this.ph = ph; yo = Math.abs(Math.sin(ph)) * (this.parts['run-1'] ? 0.16 : 0.32); sy = 1 + Math.cos(ph * 2) * 0.035; sx = 1 - Math.cos(ph * 2) * 0.02; rot = -0.07; this.step = Math.sin(ph) > 0.95; break; }
      case 'attack': pose = t < 0.08 ? 'wind' : 'strike'; sx = t < 0.08 ? 0.96 : 1 + 0.06 * Math.max(0, 1 - (t - 0.08) / 0.2); rot = t < 0.08 ? 0.05 : -0.05; done = t >= 0.3; break;
      case 'skill': case 'buff': pose = t < 0.07 ? 'wind' : 'cast'; sy = 1 + Math.sin(Math.min(1, t / 0.42) * Math.PI) * 0.07; done = t >= 0.42; break;
      case 'hurt': pose = 'hurt'; rot = 0.1; sx = 0.97; done = t >= 0.24; break;
      case 'ko': pose = 'hurt'; rot = Math.min(1.3, t * 4.5); break;
      default: pose = 'idle'; sy = 1 + Math.sin(t * 3.2) * 0.02;
    }
    // มุมมองตามทิศที่หัน: เดินขึ้นจอ = เห็นหลัง · เดินลงจอ = เห็นหน้า · อื่น ๆ = ด้านข้าง (กลับซ้ายขวาตาม facing)
    let vk = view && view !== 'side' && VIEW_MAP[pose] && this.parts[view + '-' + VIEW_MAP[pose]] ? view + '-' + VIEW_MAP[pose] : null;
    if (pose === 'run') {   // เลือกเฟรมสลับขาตามจังหวะเด้ง: เท้าแตะพื้นตอนตัวต่ำสุด ยกเข่าตอนตัวสูงสุด
      const ph = this.ph || 0;
      if (vk && this.parts[view + '-run-1']) vk = view + '-run-' + (1 + Math.floor(ph / Math.PI) % 2);
      else if (!vk && this.parts['run-1']) pose = 'run-' + (1 + Math.floor((ph + Math.PI / 4) / (Math.PI / 2)) % 4);
    }
    if (vk) { if (this.cur === 'run' || this.cur === 'dash') rot = 0; else rot *= 0.4; }
    this.set(vk || pose); this.mesh.scale.set(sx * (facing < 0 ? -1 : 1), sy, 1); this.mesh.userData.rot = rot * (facing < 0 ? -1 : 1); this.yo = yo;
    return done;
  }
}
function heroSheets(files) { const s = {}; for (const [k, f] of Object.entries(files)) if (A.sheets[f]) s[k] = A.sheets[f]; return s; }

// ───────────────────────── ฮีโร่ ─────────────────────────
function spawnHero(team, def, isPlayer, lane, slot, net) {
  const kit = def.kit, b = def.base, prof = isPlayer || net ? null : team === BLUE ? ALLY : G.cfg.diff;
  const f = fountain(team), u = new Unit({ team, kind: 'hero', player: isPlayer, def, kit, x: spawnPt(team, slot).x, z: spawnPt(team, slot).z, r: 0.85, h: 4.2 * (def.scale || 1), lv: 1, xp: 0, base: b, speed: b.speed,
    bonus: { atk: 0, hp: 0, spd: 0, cdr: 0, ls: 0, atkMul: 0, hpMul: 0, as: 0 }, skR: [1, 1, 1], skCd: [0, 0, 0], dead: 0, buff: 0, emp: 0, spin: 0, items: [], pending: 0, recall: 0, kills: 0, deaths: 0, assists: 0, gold: 0, lane, slot, prof, net: net || null, vx: 0, vz: 0, px: 0, pz: 0 });
  u.dmgMul = prof ? prof.dmg : 1; u.hpMul = prof ? prof.hp : 1; u.px = u.x; u.pz = u.z;
  recalc(u); u.hp = u.maxHp;
  u.actor = tdHas(def.id) && A.art['td-' + def.id + '-idle-S'] ? new TdActor(def.id, HERO_H * (TD_SIZE[def.id] || 1)) : def.pose && A.manifest[def.pose + '-idle'] ? new PoseActor(def.pose, HERO_H * (def.scale || 1)) : def.mon ? new MonActor(heroSheets(def.sheets), MON_ANIMS, monH(def.id), def.id) : new Actor(heroSheets(def.sheets), ['sword', 'gun', 'akari'].includes(def.id) ? TECHNO_ANIMS : RIDER_ANIMS, 4.1 * (def.scale || 1)); u.actor.play('idle');
  u.shadow = shadowBlob(1.25, 0.6); u.shadow2 = shadowBlob(0.62, 0.95); makeBar(u, isPlayer ? 'me' : team === BLUE ? 'b' : 'r', true); makeTag(u, def.name, isPlayer ? '#9fffb0' : team === BLUE ? '#9fe0ff' : def.css);
  u.face = team === BLUE ? 1 : -1; G.heroes.push(u);
  return u;
}
function recalc(u) {
  const b = u.base, L = u.lv - 1, B = u.bonus, g = KIT_GROW[u.kit] || {}, oldMax = u.maxHp || 1;
  const S = u.st = {}; for (const k of new Set([...Object.keys(B), ...Object.keys(g)])) if (k !== 'd') S[k] = (B[k] || 0) + (g[k] || 0) * L;   // ไอเทม + การเติบโตตามสาย
  u.maxHp = Math.round((b.hp + b.hpL * L + S.hp) * (1 + S.hpMul) * (u.hpMul || 1));
  u.atk = (b.atk + b.atkL * L + S.atk) * (1 + S.atkMul);
  u.range = b.range; u.aspd = b.aspd * (1 + 0.02 * L + S.as); u.speed = b.speed * (1 + S.spd);
  if (u.hp) u.hp = Math.min(u.maxHp, u.hp * u.maxHp / oldMax);
}

// ───────────────────────── ลูกน้อง ─────────────────────────
const MINION = {
  melee: { hp: 430, atk: 22, range: 1.7, aspd: 1.1, speed: 3.4, gold: 22, xp: 40, h: 1.5, r: 0.55 },
  ranged: { hp: 300, atk: 28, range: 6.2, aspd: 0.9, speed: 3.4, gold: 18, xp: 34, h: 1.45, r: 0.5 },
  siege: { hp: 950, atk: 58, range: 7, aspd: 0.6, speed: 2.8, gold: 50, xp: 80, h: 2.3, r: 0.85 },
};
// ───── รอบ 32: ภาพมุมกล้องสูงของลูกน้อง/มอนสเตอร์ป่า (tdm-<ชื่อ>-<S|E|N>-<w1|w2|atk>) ─────
const TDM_BASE = { n_beetle_s: 'n_beetle', n_golem_s: 'n_golem' }, TDM_K = 1.4;
function tdmSprite(u, name, h) { const b = TDM_BASE[name] || name, n0 = 'tdm-' + b + '-S-w1', m = A.manifest[n0]; if (!m || !A.art[n0]) return null;
  const hh = h * (m[2] || 1) * TDM_K; u.tdm = b; u.tdK = 'S-w1'; u.tdD = 'E'; u.tdT = rnd(0, 1); u.lx = u.x; u.lz = u.z; const sp = makeSprite(A.art[n0], hh * m[0] / m[1], hh, 1); sp.userData.tdTex = { 'S-w1': sp.userData.tex }; return sp; }
function tdmSync(u, dt) { let dx = u.x - u.lx, dz = u.z - u.lz; const mv = Math.hypot(dx, dz) > dt * 0.5; u.lx = u.x; u.lz = u.z; const atk = u.lunge > 0;
  if (!mv || atk) { const t = u.target; if (t && t.alive) { dx = t.x - u.x; dz = t.z - u.z; } else dx = dz = 0; }
  if (dx || dz) { u.tdD = Math.abs(dz) > Math.abs(dx) * 1.15 ? (dz > 0 ? 'S' : 'N') : 'E'; if (Math.abs(dx) > 1e-3) u.face = dx > 0 ? 1 : -1; }
  if (mv) u.tdT += dt; const d = u.tdD, k = d + '-' + (atk && d !== 'N' ? 'atk' : mv && Math.floor(u.tdT / 0.24) % 2 ? 'w2' : 'w1');
  if (k !== u.tdK) { const t = A.art['tdm-' + u.tdm + '-' + k]; if (t) { u.tdK = k; const ud = u.mesh.userData, c = ud.tdTex || (ud.tdTex = {}); if (!c[k]) { c[k] = t.clone(); c[k].needsUpdate = true; } u.mesh.material.map = ud.tex = c[k]; } }   /* แต่ละตัวมีสำเนา texture ของแต่ละเฟรมเอง (ห้ามสลับ source: ไปทับภาพของวัตถุอื่น) */
  setFrame(u.mesh, { cols: 1, rows: 1 }, 0, d === 'E' && u.face < 0); }
function spawnMinion(team, type, i, lane) {
  const s = MINION[type], dk = G.dragon[team] ? 1.6 : 1, mk = (team === RED ? G.cfg.diff.mob : 1) * dk, k = (1 + 0.05 * G.wave) * mk, ak = (1 + 0.035 * G.wave) * mk;
  const p = lane.pos(team, 6 + Math.floor(i / 3) * 1.8), off = [-1.6, 0, 1.6, -0.8, 0.8, 0][i % 6] + rnd(-0.3, 0.3);
  const u = new Unit({ team, kind: 'minion', type, big: G.dragon[team] ? 1 : 0, lane: lane.i, off, x: p.x - p.dz * off, z: p.z + p.dx * off, r: s.r, hp: s.hp * k, maxHp: s.hp * k, atk: s.atk * ak, range: s.range, aspd: s.aspd, speed: s.speed, gold: s.gold, xp: s.xp, h: s.h });
  const name = 'm_' + (team === BLUE ? 'blue' : 'red') + '_' + type, h = s.h * (G.dragon[team] ? 1.3 : 1.05);
  u.mesh = tdmSprite(u, name, h) || makeSprite(artTex(name), h * artAspect(name), h, 1); setFrame(u.mesh, { cols: 1, rows: 1 }, 0, team === RED);
  u.shadow = shadowBlob(s.r * 1.25, 0.9); u.bob = rnd(0, 6); makeBar(u, team === BLUE ? 'b' : 'r');
  return u;
}

// ───────────────────────── ป้อม / ฐาน ─────────────────────────
function spawnStructure(team, kind, x, z, hp, name, h, lane, tier) {
  const u = new Unit({ team, kind, x, z, r: kind === 'core' ? 3 : 1.9, hp, maxHp: hp, atk: kind === 'core' ? 150 : 175, range: kind === 'core' ? 8.5 : 9.5, aspd: 0.95, speed: 0, h, heroStack: 0, lane, tier });
  u.mesh = makeSprite(artTex(name), h * artAspect(name), h, 1, { alphaTest: 0.5 }); setFrame(u.mesh, { cols: 1, rows: 1 }, 0, false);
  u.mesh.position.set(x, terrainH(x, z), z); u.mesh.userData.cOff = -u.r * 0.75;   // เงาออกจากใต้ฐาน ไม่ใช่หน้าฐาน
  u.shadow = shadowBlob(u.r * 1.75, 1); u.shadow.position.set(x, terrainH(x, z) + 0.05, z - u.r * 0.3); u.shadow2 = shadowBlob(u.r * 1.15, 1); u.shadow2.position.set(x, terrainH(x, z) + 0.06, z - u.r * 0.2);   // เงาติดพื้นใต้ฐาน 2 ชั้น
  makeBar(u, team === BLUE ? 'b' : 'r', true);
  const rr = new THREE.Mesh(new THREE.RingGeometry(u.range - 0.15, u.range, 64), new THREE.MeshBasicMaterial({ color: team === BLUE ? 0x3ad0ff : 0xff4a5a, transparent: true, opacity: 0, depthWrite: false }));
  rr.rotation.x = -Math.PI / 2; rr.position.set(x, 0.12, z); scene.add(rr); u.rangeRing = rr;
  G.obstacles.push({ x, z, r: u.r * 0.9, st: u });
  return u;
}
function buildBases() {
  G.struct = {}; G.towers = [];
  for (const team of [BLUE, RED]) {
    const col = team === BLUE ? 'blue' : 'red', inner = [];
    for (const l of LANES) {
      for (const [tier, f] of [[1, 0.31], [2, 0.16]]) { const p = l.pos(team, l.L * f); const t = spawnStructure(team, 'tower', p.x, p.z, M.tower[tier - 1], 'tower_' + col, 7.2, l.i, tier); G.towers.push(t); if (tier === 2) inner.push(t); }
      const outer = G.towers.find(t => t.team === team && t.lane === l.i && t.tier === 1), inn = G.towers.find(t => t.team === team && t.lane === l.i && t.tier === 2); inn.guard = outer;
    }
    const core = spawnStructure(team, 'core', corePos(team).x, corePos(team).z, M.tower[2], 'core_' + col, 6.6, -1, 3);
    core.guard = { get alive() { return inner.every(t => t.alive); } };
    G.struct[col + 'Core'] = core; G.towers.push(core);
    const f = fountain(team), m = makeSprite(artTex('fountain'), 3.8 * artAspect('fountain'), 3.8, 1); setFrame(m, { cols: 1, rows: 1 }, 0, false); m.position.set(f.x, 0, f.z); if (team === RED) m.material.color.set(0xffb0b0);
  }
  // ศาลความรู้
  const S = M.shrine, sh = makeSprite(artTex('shrine'), 4.2 * artAspect('shrine'), 4.2, 1); setFrame(sh, { cols: 1, rows: 1 }, 0, false); sh.position.set(S.x, terrainH(S.x, S.z), S.z);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.75, 48), new THREE.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.85, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(S.x, terrainH(S.x, S.z) + 0.14, S.z); scene.add(ring);
  const fill = new THREE.Mesh(new THREE.CircleGeometry(2.4, 48, Math.PI / 2, 0.0001), new THREE.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.45, depthWrite: false })); fill.rotation.x = -Math.PI / 2; fill.position.set(S.x, terrainH(S.x, S.z) + 0.15, S.z); scene.add(fill);
  G.shrine = { x: S.x, z: S.z, mesh: sh, ring, fill, ready: 50, prog: 0, who: null, glow: fxSprite(0xffd25a, 3.5, { op: 0.6 }) }; G.shrine.glow.position.set(S.x, 3.2, S.z);
  G.camps = M.camps.map(c => Object.assign({}, c, { list: c.id === 'boss' ? [['dragon', 0, 0]] : c.id === 'fire' ? [['beetle', 0, 0], ['beetle_s', -2.6, 1.6], ['beetle_s', 2.6, 1.6]] : [['golem', 0, 0], ['golem_s', -2.6, 1.6], ['golem_s', 2.6, 1.6]], first: c.id === 'boss' ? 150 : 30, again: c.id === 'boss' ? 150 : 80, alive: null, next: undefined }));
  G.orbs = M.orbs.map(o => Object.assign({}, o));
}
const towersOf = (team, lane) => G.towers.filter(t => t.team === team && (lane === undefined || t.lane === lane || t.kind === 'core'));
function frontEnemyTower(u, lane) { const list = G.towers.filter(t => t.alive && t.team !== u.team && (t.lane === lane || t.kind === 'core')).sort((a, b) => (a.kind === 'core') - (b.kind === 'core') || a.tier - b.tier); return list[0]; }

// ───────────────────────── มอนสเตอร์ป่า / บอส / ลูกแก้ว ─────────────────────────
const NEUT = {
  beetle: { hp: 1700, atk: 46, range: 2.4, aspd: 0.9, speed: 4.6, h: 2.5, r: 1.2, xp: 150, gold: 90, art: 'n_beetle' },
  beetle_s: { hp: 520, atk: 16, range: 1.8, aspd: 1, speed: 4.6, h: 1.25, r: 0.6, xp: 40, gold: 25, art: 'n_beetle_s' },
  golem: { hp: 1900, atk: 42, range: 2.4, aspd: 0.8, speed: 4.2, h: 2.8, r: 1.3, xp: 150, gold: 90, art: 'n_golem' },
  golem_s: { hp: 560, atk: 15, range: 1.8, aspd: 1, speed: 4.2, h: 1.3, r: 0.6, xp: 40, gold: 25, art: 'n_golem_s' },
  dragon: { hp: 5400, atk: 70, range: 4.2, aspd: 0.55, speed: 3.2, h: 5.4, r: 2.5, xp: 320, gold: 300, art: 'n_dragon' },
};
function spawnNeutral(type, x, z, camp) {
  const s = NEUT[type], k = (1 + G.time / 360) * (M.nl === 3 && type === 'dragon' ? 1.5 : 1);
  const u = new Unit({ team: NEUTRAL, kind: 'neutral', type, camp, x, z, hx: x, hz: z, r: s.r, hp: s.hp * k, maxHp: s.hp * k, atk: s.atk * k, range: s.range, aspd: s.aspd, speed: s.speed, h: s.h, xp: s.xp, gold: s.gold, face: x > 0 ? -1 : 1 });
  const h = s.h * 1.1; u.mesh = tdmSprite(u, s.art, h) || makeSprite(artTex(s.art), h * artAspect(s.art), h, 1); setFrame(u.mesh, { cols: 1, rows: 1 }, 0, u.face < 0);
  u.shadow = shadowBlob(s.r * 1.3, 0.9); u.bob = rnd(0, 6); makeBar(u, 'n', type === 'dragon'); if (type === 'dragon') { u.slamT = 3; makeTag(u, 'มังกรกลไก', '#ffd25a'); }
  groundFx('circle', x, z, s.r * 3.2, 0xffe080, 0.8, 1.3); return u;
}
function campTick(dt) {
  for (const c of G.camps) { if (c.next === undefined) c.next = c.first; if (c.alive) continue; c.next -= dt;
    if (c.next <= 0) { c.alive = c.list.map(([t, dx, dz]) => spawnNeutral(t, c.x + dx, c.z + dz, c)); if (c.id === 'boss') { sayAll('announce', 'มังกรกลไกปรากฏตัวแล้ว!', 'ล้มได้ ลูกน้องของทีมจะแข็งแกร่งขึ้น 2 ระลอก', '#ffd25a'); sayAll('vo', 'a_boss', 2); sayAll('snd', '@dragon_roar', 0.5); } } }
}
function neutralThink(u, dt) {
  u.cd -= dt; const far = Math.hypot(u.x - u.hx, u.z - u.hz);
  let t = u.aggro; if (t && (isDead(t) || Math.hypot(t.x - u.hx, t.z - u.hz) > 12)) t = u.aggro = null;
  if (!t && u.lastHitBy && !isDead(u.lastHitBy) && u.lastHitBy.team !== NEUTRAL && G.time - u.lastHurt < 0.3) { t = u.aggro = u.lastHitBy; for (const m of u.camp.alive || []) if (m.alive && !m.aggro) m.aggro = t; }
  if (!t) { if (far > 0.4) moveUnit(u, u.hx - u.x, u.hz - u.z, u.speed * 1.5, dt, true); u.hp = Math.min(u.maxHp, u.hp + u.maxHp * (far > 0.4 ? 0.3 : 0.15) * dt); return; }
  if (u.type === 'dragon' && (u.slamT -= dt) <= 0) bossSlam(u, t);
  const d = dist(u, t) - t.r;
  if (d > u.range) moveUnit(u, t.x - u.x, t.z - u.z, u.speed, dt, true);
  else if (u.cd <= 0) { u.cd = 1 / u.aspd; u.lunge = 0.25; u.face = t.x >= u.x ? 1 : -1; later(() => { if (u.alive && !isDead(t) && dist(u, t) < u.range + t.r + 1.2) { damage(u, t, u.atk); pop('impact', t.x, terrainH(t.x, t.z) + 1.4, t.z, 1.6, u.type === 'dragon' ? 0xffc040 : 0xffffff, 0.22); if (u.type === 'dragon') Snd.play('slam', 0.5, 1, u); } }, 200); }
}
function bossSlam(u, t) {
  u.slamT = 5.5; const c = { x: t.x, z: t.z }, R = 4.4; diskFx(c.x, c.z, R, 0xff2a2a, 1.15, 0.42); ringFx(c.x, c.z, R, 0xff4a4a, 1.15, 1, 0.25, 0.9); Snd.play('alarm', 0.35, 1, c);
  G.danger.push({ x: c.x, z: c.z, r: R + 0.8, until: G.time + 1.2, team: NEUTRAL });
  if (human(t)) say(t, 'banner', 'มังกรจะทุบพื้น! หลบออกจากวงแดง', '#ff8a8a', 1100);
  later(() => { if (!u.alive || G.over) return; pop('boom', c.x, terrainH(c.x, c.z) + 1.4, c.z, 6, 0xffffff, 0.5); groundFx('shock', c.x, c.z, R * 2.4, 0xffd080, 0.5, 1.5); smoke(c.x, 0.5, c.z, 6, 3, 1.1, 0x9a8a7a); Snd.play('bigboom', 0.6, 1, c); shake(0.6);
    for (const h of G.heroes) if (!isDead(h) && dist(h, c) < R + h.r) { damage(u, h, 200 + G.time * 0.35, { big: true }); h.stun = G.time + 0.6; } }, 1150);
}
function neutralDie(u, src) {
  const c = u.camp; burst(u.x, 1.2, u.z, 0xffe080, 14, 8, 0.7); smoke(u.x, 0.6, u.z, 3, 2.2); G.dying.push({ m: u.mesh, t: 0, big: u.type === 'dragon' }); u.mesh = null;
  if (u.bar) { u.bar.remove(); u.bar = null; } if (u.tag) { u.tag.remove(); u.tag = null; } if (u.shadow) { removeMesh(u.shadow); u.shadow = null; }
  const killer = src?.kind === 'hero' ? src : null;
  if (killer) { shareReward(u, killer, G.heroes.filter(h => h.team === killer.team && !h.dead && (h === killer || dist(h, u) < 13)), 0);
    if (u.type === 'beetle') { killer.fire = G.time + 70; if (human(killer)) { say(killer, 'announce', 'ได้พลังเพลิง!', 'ตีแรงขึ้น 18% และทำให้ศัตรูช้าลง 70 วินาที', '#ff9a5a'); say(killer, 'vo', 'a_fire', 2); say(killer, 'snd', '@fire_burst', 0.5); } }
    if (u.type === 'golem') { killer.ice = G.time + 70; if (human(killer)) { say(killer, 'announce', 'ได้พลังคริสตัล!', 'สกิลคูลดาวน์เร็วขึ้น 25% และฟื้นพลัง 70 วินาที', '#7ad8ff'); say(killer, 'vo', 'a_ice', 2); say(killer, 'snd', '@ice_freeze', 0.5); } }
    if (u.type === 'dragon') { G.dragon[killer.team] = 2; sayAll('snd', 'fanfare', 0.7); const mine = killer.team === BLUE; sayAll('vo', mine ? 'a_bossus' : 'a_bossfoe', 3); sayAll('announce', mine ? 'ทีมเราล้มมังกรกลไกได้!' : 'ศัตรูล้มมังกรกลไก!', mine ? 'ลูกน้องของเราจะแข็งแกร่งขึ้น 2 ระลอก' : 'ลูกน้องศัตรูจะแข็งแกร่งขึ้น ระวัง!', mine ? '#ffd25a' : '#ff8a8a'); } }
  if (c && c.alive.every(m => !m.alive)) { c.alive = null; c.next = c.again; }
}
function orbTick(dt) {
  for (const o of G.orbs) {
    if (o.next === undefined) o.next = 40;
    if (!o.mesh) { o.next -= dt; if (o.next <= 0) { o.mesh = makeSprite(artTex('n_orb'), 1.6 * artAspect('n_orb'), 1.6, 1); setFrame(o.mesh, { cols: 1, rows: 1 }, 0, false); o.mesh.position.set(o.x, 0, o.z); o.ring = diskFx(o.x, o.z, 1.3, 0x5aff8a, 999, 0.3); } continue; }
    o.mesh.position.y = terrainH(o.x, o.z) + 0.2 + Math.sin(G.time * 3) * 0.15;
    const h = G.heroes.find(u => !u.dead && Math.hypot(u.x - o.x, u.z - o.z) < 1.9);
    if (h) { h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.25); h.haste = G.time + 2.5; pop('heal', o.x, 1.6, o.z, 3, 0xffffff, 0.7, { grow: 1.3, rise: 1.5 }); ringFx(o.x, o.z, 2, 0x6aff9a, 0.5, 1.8); Snd.play('good', 0.5, 1, o);
      if (h.player) floatText(h.x, 4.5, h.z, '+' + Math.round(h.maxHp * 0.25) + ' ❤', '#7aff9a', 22);
      removeMesh(o.mesh); o.mesh = null; if (o.ring) { const f = FX.find(f => f.m === o.ring); if (f) f.life = 0; } o.next = 40; }
  }
}

// ───────────────────────── ความเสียหาย / ล้ม ─────────────────────────
function damage(src, tgt, amount, o = {}) {
  if (isDead(tgt)) return 0;
  if (guarded(tgt)) { if (human(src)) say(src, 'banner', tgt.kind === 'core' ? 'ต้องทำลายป้อมชั้นในอย่างน้อย 1 เลนก่อน' : 'ต้องทำลายป้อมด้านหน้าก่อน', '#ffd25a', 900); return 0; }
  let d = amount * (src?.dmgMul || 1);
  const SS = src?.kind === 'hero' ? src.st || {} : null, TS = tgt.kind === 'hero' ? tgt.st || {} : null, skHit = !!SS && !o.basic && !o.refl;   // skHit = ดาเมจจากสกิล
  if (SS) { if (skHit) d *= (1 + (SS.skd || 0)) * skDmgMul(src); if (SS.siege && (tgt.kind === 'tower' || tgt.kind === 'core')) d *= 1 + SS.siege; if (SS.exec && tgt.kind === 'hero' && tgt.hp < tgt.maxHp * 0.35) d *= 1 + SS.exec; }
  if (TS?.dmgRed) d *= 1 - Math.min(0.4, TS.dmgRed);
  if (src?.buff > G.time) d *= 1.25; if (src?.fire > G.time) d *= 1.18;
  if (tgt.kind === 'tower' || tgt.kind === 'core') { const near = G.units.some(m => m.alive && m.kind === 'minion' && m.team === src?.team && dist(m, tgt) < 11); if (!near) d *= 0.35; if (src?.kind === 'hero') d *= 0.56; d *= 1 + Math.max(0, G.time - 300) / 240; }   // ช่วงท้ายเกม (หลังนาที 5) ป้อมพังเร็วขึ้นเรื่อย ๆ
  if (tgt.kind === 'hero' && tgt.spin > G.time) d *= 0.8;
  if (tgt.guardT > G.time) d *= 0.65;
  if (tgt.dr > G.time) d *= 1 - (tgt.drK || 0);   // เกล็ดมังกร   // แทงก์ตั้งป้อมเหล็ก
  if (tgt.shield > 0 && tgt.shieldT > G.time) { const a = Math.min(tgt.shield, d); tgt.shield -= a; d -= a; }
  d = Math.round(d); tgt.hp -= d; tgt.lastHurt = G.time; if (src) tgt.lastHitBy = src;
  if (tgt.player && d > tgt.maxHp * 0.06 && G.time > (tgt.buzT || 0)) { tgt.buzT = G.time + 0.3; buzz(d > tgt.maxHp * 0.15 ? 60 : 25); }
  if (src?.kind === 'hero') { if (src.st?.ls) src.hp = Math.min(src.maxHp, src.hp + d * src.st.ls); if (src.leech > G.time) src.hp = Math.min(src.maxHp, src.hp + d * 0.3);
    if (src.frost > G.time && tgt.kind !== 'tower' && tgt.kind !== 'core') { tgt.slow = G.time + 1.8; pop('spark', tgt.x, terrainH(tgt.x, tgt.z) + 1.5, tgt.z, 2.2, 0x9fe8ff, 0.3); } if (tgt.kind === 'hero') { src.lastHeroAtk = G.time; (tgt.attackers = tgt.attackers || new Map()).set(src, G.time); } }
  if (TS && d > 0) { if (TS.refl && SS && o.basic && src !== tgt && !src.dead) damage(tgt, src, d * TS.refl, { refl: true });
    if (TS.surv && tgt.hp > 0 && tgt.hp < tgt.maxHp * 0.2 && G.time > (tgt.survT || 0)) { tgt.survT = G.time + 60; tgt.shield = Math.max(tgt.shield || 0, tgt.maxHp * 0.3); tgt.shieldT = G.time + 4; pop('spark', tgt.x, terrainH(tgt.x, tgt.z) + 2, tgt.z, 3, 0xfff2a8, 0.5); if (tgt.player) banner('🛡 โล่พิทักษ์ทำงาน!', '#fff2a8', 1200); } }
  if (skHit && SS.frostSk && tgt.kind === 'hero' && d > 0) tgt.slow = Math.max(tgt.slow || 0, G.time + 1.2);
  if (tgt.kind === 'hero' && tgt.recall) cancelRecall(tgt);
  if ((tgt.kind === 'tower' || tgt.kind === 'core') && tgt.team === BLUE && src?.kind === 'hero' && G.time > (G.twT || 0)) { G.twT = G.time + 30; const core = tgt.kind === 'core'; sayAll('banner', core ? 'ฐานของเรากำลังถูกโจมตี!' : 'ป้อมของเรากำลังถูกโจมตี!', '#ff8a8a', 1500); sayAll('vo', core ? 'a_basehit' : 'a_towerhit', 2); }
  if (d > 0 && (src === G.hero || tgt === G.hero)) floatText(tgt.x, (tgt.h || 2) + 0.6, tgt.z, o.crit ? d + '!' : d, tgt === G.hero ? '#ff6a6a' : o.crit ? '#ffd25a' : '#fff', o.crit ? 32 : o.big ? 26 : 18);
  if (d > 0 && NET.host) { const tx = o.crit ? d + '!' : d, a = [r1(tgt.x), (tgt.h || 2) + 0.6, r1(tgt.z), tx]; if (src?.net) NET.fxTo(src, ['dmg', ...a, 0, o.crit ? 1 : 0, o.big ? 1 : 0]); if (tgt.net) NET.fxTo(tgt, ['dmg', ...a, 1, o.crit ? 1 : 0, o.big ? 1 : 0]); }
  if (o.crit && src === G.hero) { G.hitstop = 0.06; shake(0.18); pop('impact', tgt.x, terrainH(tgt.x, tgt.z) + 1.8, tgt.z, 3, 0xffd25a, 0.25); Snd.play('slice1', 0.4, 1.2); Snd.play('@crit', 0.55); }
  if (tgt.kind === 'hero' && tgt.actor && tgt.actor.cur !== 'attack' && tgt.actor.cur !== 'skill' && rnd(0, 1) < 0.35) { tgt.actor.play('hurt', true); tgt.hurtT = G.time + 0.22; }
  tgt.flash = 0.12;
  if (tgt.hp <= 0) kill(tgt, src);
  return d;
}
// แบ่งรางวัลแบบ MOBA: อยู่คนเดียวได้เต็ม · อยู่ด้วยกันแบ่ง EXP กัน (รวมแล้วมากกว่าคนเดียวเล็กน้อย) · เงิน: คนปิดบัญชีได้มากสุด เพื่อนใกล้ ๆ ได้ส่วนแบ่ง
const XP_SHARE = [0, 1, 0.65, 0.47, 0.37, 0.31];
function shareReward(u, killer, near, noHit) {
  if (killer && !near.includes(killer)) near = [...near, killer];
  const n = near.length; if (!n) return;
  for (const h of near) gainXp(h, u.xp * (XP_SHARE[n] || 0.3));
  if (!killer) { if (noHit > 0) for (const h of near) giveGold(h, u.gold * noHit / n, u); return; }   // ลูกน้องตายเองโดยไม่มีฮีโร่ปิด: คนที่อยู่ใกล้แบ่ง 40%
  if (n === 1) return giveGold(killer, u.gold, u);
  giveGold(killer, u.gold * 0.75, u); for (const h of near) if (h !== killer) giveGold(h, u.gold * 0.35 / (n - 1), u);
}
function giveGold(h, n, at) { n = Math.round(n * (1 + (h.st?.goldK || 0))); if (h.player) { G.gold += n; if (!(G.coinT > G.time)) { G.coinT = G.time + 0.12; Snd.play('@coin', 0.32); } floatText(at.x, 3, at.z, '+' + n, '#ffd25a', 16); coinFly(at.x, 1.6, at.z, n); } else { h.gold += n; if (h.net) NET.fxTo(h, ['gold', r1(at.x), r1(at.z), n]); } }
function kill(u, src) {
  u.hp = 0;
  if (u.kind === 'hero') {
    u.dead = G.time + 5 + u.lv * 1.4 + Math.max(0, G.time - 480) / 60; u.deadAt = G.time; u.deaths++; u.revAsked = false; u.actor.play('ko', true); u.recall = 0; G.kills[u.foe]++; if (u.player) { $('#recall').classList.add('hidden'); }
    const killer = src?.kind === 'hero' ? src : G.heroes.filter(h => h.team === u.foe && !h.dead).sort((a, b) => dist(a, u) - dist(b, u))[0];
    if (u.player) buzz(220); else if (killer?.player) buzz([30, 40, 70]);
    const shut = (u.streak || 0) >= 3; u.streak = 0; G.anyKill = (G.anyKill || 0) + 1;
    if (killer) { gainXp(killer, 110 + u.lv * 12); killer.streak = (killer.streak || 0) + 1; killer.kills++; giveGold(killer, 220 + (shut ? 150 : 0), u); }
    for (const [a, t] of (u.attackers || new Map())) if (a !== killer && !a.dead && G.time - t < 10) { a.assists++; gainXp(a, 70 + u.lv * 6); giveGold(a, 90, u); }
    u.attackers = null;
    Snd.play('kill1', 0.8); Snd.play('@dark_hit', 0.45, 1.2, u); voice(u, 'ko'); pop('boom', u.x, terrainH(u.x, u.z) + 1.6, u.z, 4, u.def.color, 0.5); burst(u.x, 1.4, u.z, u.def.color, 18, 9, 0.8); shake(0.45); G.slowT = 0.3;
    const mine = u.team === RED, ks = killer?.streak || 1;
    const who = u.player ? 'คุณถูกล้ม!' : mine ? (killer?.player ? 'คุณล้ม ' + u.def.name + '!' : 'ทีมเราล้ม ' + u.def.name + '!') : 'เพื่อน ' + (u.nick || u.def.name) + ' ถูกล้ม!';
    let mk = 1; if (killer) { mk = G.time - (killer.mkT ?? -99) < 12 ? (killer.mk || 1) + 1 : 1; killer.mk = mk; killer.mkT = G.time; }
    const MK = [null, null, ['ล้มสองต่อ!', 'a_double'], ['ล้มสามต่อ!', 'a_triple'], ['ล้มสี่ต่อ!', 'a_quadra'], ['ล้มห้าต่อ! สุดยอด!', 'a_penta']], ST = { 3: ['กำลังฮึกเหิม!', 'a_spree'], 5: ['ไม่มีใครหยุดได้!', 'a_rampage'], 7: ['เทพเจ้าแห่งเลน!', 'a_godlike'] };
    const ev = G.anyKill === 1 ? ['ล้มครั้งแรก!', 'a_first'] : shut ? ['หยุดความเก่งกาจได้แล้ว!', 'a_shutdown'] : MK[Math.min(5, mk)] || ST[ks] || (ks >= 9 && ks % 2 ? ['เทพเจ้าแห่งเลน!', 'a_godlike'] : null);
    const big = ev ? ev[0] : '';
    Vo.say(ev ? ev[1] : u.player ? 'a_dead' : killer?.player ? 'a_kill' : mine ? 'a_teamkill' : 'a_allydown', ev ? 3 : u.player || killer?.player ? 2 : 1);
    if (killer?.kind === 'hero' && killer.def) later(() => { if (!killer.dead && !G.over) { const sh = Snd.play('@vo/k_' + killer.def.id, killer.player ? 0.95 : 0.7, 1, killer.player ? undefined : killer); if (sh) killer.sayT = G.time + 7; } }, 1500);   // ผู้ล้มพูดเยาะ
    if (M.team > 1 && G.heroes.filter(h => h.team === u.team).every(h => h.dead)) later(() => { if (G.over) return; sayAll('announce', mine ? 'ล้างบางทีมศัตรู!' : 'ทีมเราถูกล้างบาง!', mine ? 'บุกป้อมได้เลย!' : 'ตั้งรับรอเพื่อนฟื้น!', mine ? '#9fffb0' : '#ff7a7a'); sayAll('vo', mine ? 'a_ace' : 'a_aced', 3); }, 1800);
    if (u.player || killer?.player || M.team === 1 || big) announce(big || who, big ? who + (shut ? ' โบนัส +150' : '') : '', mine ? '#9fffb0' : '#ff7a7a'); else banner(who, mine ? '#9fffb0' : '#ff8a8a', 1400);
    if (u.player) $('#dead').classList.remove('hidden');
    if (NET.host) NET.bcast({ t: 'kl', u: u.id, k: killer ? killer.id : 0, big, vo: ev ? ev[1] : '', shut: shut ? 1 : 0 });
    return;
  }
  u.alive = false;
  if (u.kind === 'neutral') return neutralDie(u, src);
  if (u.kind === 'minion') {
    shareReward(u, src?.kind === 'hero' ? src : null, G.heroes.filter(h => h.team !== u.team && !h.dead && dist(h, u) < 13), 0.4);
    if (!(G.mdT > G.time)) { G.mdT = G.time + 0.1; Snd.play('@minion_die', 0.3, 1, u); }
    burst(u.x, 0.9, u.z, u.team === BLUE ? 0x6ad8ff : 0xff6a5a, 7, 5, 0.45); pop('smoke', u.x, terrainH(u.x, u.z) + 0.9, u.z, 1.8, 0x9a9a9a, 0.6, { grow: 1.6, rise: 1.2, op: 0.5 });
    G.dying.push({ m: u.mesh, t: 0 }); u.mesh = null;
  } else {
    Snd.play('bigboom', 0.75, 1, u); Snd.play('@tower_fall', 0.8, 1, u); sayAll('shake', 0.8); pop('boom', u.x, 3, u.z, 9, 0xffffff, 0.8); smoke(u.x, 2, u.z, 10, 4, 2.2, 0x8a8a8a); burst(u.x, 3, u.z, 0xffa040, 36, 12, 1.2, 0.8); groundFx('shock', u.x, u.z, 12, 0xffc060, 0.7, 1.6);
    const killers = G.heroes.filter(h => h.team !== u.team); for (const h of killers) giveGold(h, 140, u);
    G.dying.push({ m: u.mesh, t: 0, big: true }); u.mesh = null; G.obstacles = G.obstacles.filter(o => o.st !== u); NAV = null;
    if (u.kind === 'core') return endGame(u.team === RED);
    sayAll('announce', u.team === RED ? 'ทำลายป้อมศัตรูได้แล้ว!' : 'ป้อมของเราถูกทำลาย!', u.team === RED ? '+140 เหรียญทั้งทีม' : 'รีบกลับไปป้องกัน!', u.team === RED ? '#9fffb0' : '#ff7a7a'); sayAll('vo', u.team === RED ? 'a_tower' : 'a_towerlost', 3);
  }
  if (u.bar) { u.bar.remove(); u.bar = null; } if (u.shadow) { removeMesh(u.shadow); u.shadow = null; } if (u.shadow2) { removeMesh(u.shadow2); u.shadow2 = null; } if (u.rangeRing) scene.remove(u.rangeRing); if (u.beam) { scene.remove(u.beam); u.beam = null; }
}
const SK_MAX = [5, 5, 3];
function skNeed(u, i) { return SK(u, i).lv || (i === 1 ? 2 : 1); }
function skCap(u, i) { return i === 2 ? (u.lv >= 11 ? 3 : u.lv >= 8 ? 2 : 1) : Math.min(5, 1 + Math.floor(u.lv / 2)); }   // เพดานขั้นตามเลเวล: เทแต้มรวดสกิลเดียวไม่ได้
function canUp(u, i) { return u.lv >= skNeed(u, i) && u.skR[i] < skCap(u, i); }
function skCdMul(u, i) { return 1 - ((u.skR?.[i] || 1) - 1) * (i === 2 ? 0.12 : 0.06); }
function skDmgMul(u) { const i = u.lastSk; return i == null ? 1 : 1 + ((u.skR?.[i] || 1) - 1) * (i === 2 ? 0.25 : 0.15); }
function skUp(u, i) { u.skR[i]++; if (human(u)) { say(u, 'snd', 'unlock', 0.6); say(u, 'banner', '⬆ ' + u.def.sk[i] + ' ขั้น ' + u.skR[i], '#ffe080', 1300); } }
function botRank(u) { for (const i of [2, 0, 1]) if (canUp(u, i)) return skUp(u, i); }   // บอทอัปไม้ตายก่อน แล้วสกิล 1 สกิล 2
// ชนิดผลอัปเกรดของสกิลช่อง 2 ที่ไม่ใช่ดาเมจล้วน: emp = เสริมพลังตีครั้งถัดไป · shield = โล่ · heal = โล่+ฟื้นเลือด · both = โล่+ดาเมจระเบิด
const SK_UPK = { gun: 'emp', kotono: 'emp', dagger: 'emp', snake: 'emp', chronos: 'emp', akari: 'heal', zeromas: 'shield', ox: 'shield', kei: 'both', rei: 'decoy' };
function skUpText(h, i) { const p = i === 2 ? 25 : 15, k = i === 1 ? SK_UPK[h.def.id] : null, r = h.skR[i], cdr = 1 - Math.min(0.45, h.st?.cdr || 0), c0 = SK(h, i).cd * cdr * skCdMul(h, i), c1 = SK(h, i).cd * cdr * (1 - r * (i === 2 ? 0.12 : 0.06)), f = v => (Math.round(v * 10) / 10).toFixed(1);
  const a = k === 'emp' ? 'ตีครั้งถัดไปแรงขึ้นอีก 10%' : k === 'shield' ? 'โล่หนาขึ้น ' + p + '%' : k === 'heal' ? 'โล่และฟื้นเลือดเพิ่ม ' + p + '%' : k === 'both' ? 'โล่และดาเมจระเบิดเพิ่ม ' + p + '%' : k === 'decoy' ? 'ดาเมจระเบิดเพิ่ม ' + p + '%' : 'ดาเมจเพิ่ม ' + p + '%';
  return a + '<br>คูลดาวน์ ' + f(c0) + ' › ' + f(c1) + ' วิ'; }
function skillPick(done) {   // เลือกสกิลที่จะอัป 1 ขั้น
  const h = G.hero, g = KIT_GROW[h.kit] || {}, b = h.base;
  showModal(`<h2>⬆ อัปสกิล 1 ขั้น</h2><div class="row">${[0, 1, 2].map(i => { const ok = canUp(h, i), lock = h.lv < skNeed(h, i), r = h.skR[i];
    const nx = skUpText(h, i), why = lock ? 'ยังไม่ปลดล็อก' : r >= SK_MAX[i] ? 'ขั้นสูงสุดแล้ว' : 'อัปต่อได้ที่เลเวล ' + (i === 2 ? (r === 1 ? 8 : 11) : 2 * r);
    return `<button class="btn perk skup" data-i="${i}" ${ok ? '' : 'disabled'}>${skIconHtml(h.def.id, i)}<b>${i === 2 ? '★ ' : ''}${h.def.sk[i]}</b><div class="pips">${Array.from({ length: SK_MAX[i] }, (_, j) => `<i class="${j < r ? 'on' : ''}"></i>`).join('')}</div><span class="skd">${skDesc(h.def, i)}</span><small>${ok ? '<u>ขั้น ' + r + ' › ' + (r + 1) + '</u><br>' + nx : why}</small></button>`; }).join('')}</div>`, 'perk');
  document.querySelectorAll('#mCard .skup').forEach(b => b.onclick = () => { if (modalKind !== 'perk') return; modalKind = 'perk-done'; skUp(h, +b.dataset.i); done(); });
}
function gainXp(h, n) {
  if (h.lv >= 12) return; h.xp += n * (h.player ? 1 : h.prof?.xp ?? 1);
  while (h.lv < 12 && h.xp >= xpNeed(h.lv)) { h.xp -= xpNeed(h.lv); h.lv++; recalc(h); h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.12);
    groundFx('circle', h.x, h.z, 4.5, 0xffe080, 0.9, 1.3); pop('spark', h.x, terrainH(h.x, h.z) + 3, h.z, 2.4, 0xffe080, 0.6, { rise: 1.5 });
    if (h.net) { h.pending++; say(h, 'snd', '@levelup', 0.55); say(h, 'banner', 'เลเวล ' + h.lv + '!' + (h.lv === 2 ? ' ปลดล็อกสกิล 2' : h.lv === 4 ? ' ปลดล็อกไม้ตาย' : ''), '#ffe080', 1300); } else if (!h.player) botRank(h);
    if (h.player) { h.pending++; Snd.play('@levelup', 0.55); if (h.lv === 4) Vo.say('a_ultready', 2); banner('เลเวล ' + h.lv + '!' + (h.lv === 2 ? ' ปลดล็อกสกิล 2' : h.lv === 4 ? ' ปลดล็อกไม้ตาย' : ''), '#ffe080', 1300); } }
}
const xpNeed = lv => 70 + 48 * lv;
function shake(k) { G.shake = Math.max(G.shake, k); }

// ───────────────────────── โจมตี / กระสุน ─────────────────────────
// ปลายกระบอกปืน/มือที่ปล่อยพลังในภาพแต่ละท่า (สัดส่วนจากซ้าย, จากบน) วัดจากภาพจริง _muzzle_mark.jpg
const MUZ = {
  gun: { strike: [0.88, 0.21], 'front-strike': [0.86, 0.17], 'back-strike': [0.88, 0.15], cast: [0.9, 0.25] },
  kotono: { strike: [0.86, 0.27], 'front-strike': [0.08, 0.25], 'back-strike': [0.92, 0.08], cast: [0.63, 0.4] },
  akari: { strike: [0.82, 0.22], 'front-strike': [0.8, 0.23], 'back-strike': [0.82, 0.18], cast: [0.62, 0.07] },
  kei: { strike: [0.85, 0.37], 'front-strike': [0.83, 0.32], 'back-strike': [0.69, 0.08], cast: [0.8, 0.37] },
  dragon: { strike: [0.86, 0.26], 'front-strike': [0.85, 0.32], 'back-strike': [0.88, 0.14], cast: [0.88, 0.27] },
  zeromas: { strike: [0.88, 0.32], 'front-strike': [0.88, 0.27], 'back-strike': [0.88, 0.21], cast: [0.74, 0.34] },
};
const _mv = new THREE.Vector3(), _cf = new THREE.Vector3(), _cu = new THREE.Vector3();
function muzzle(u, pose = 'strike') {   // จุดปลายปืนในโลก 3 มิติ: ภาพตัวละครเป็นป้ายหันเข้ากล้อง จึงแปลงตำแหน่งในภาพด้วยทิศของกล้อง
  const M = MUZ[u.def?.id], a = u.actor; if (!M || !a?.parts) return null;
  const vk = pose === 'strike' && u.view && u.view !== 'side' && a.parts[u.view + '-strike'] ? u.view + '-strike' : pose, p = M[vk], P = a.parts[vk];
  if (!p || !P?.w) return null;
  _mv.set((p[0] - P.ax) * P.w * (u.face < 0 ? -1 : 1), (1 - p[1]) * P.h, 0).applyQuaternion(camera.quaternion); camera.getWorldDirection(_cf);
  return { x: u.x + _mv.x - _cf.x * 0.5, y: terrainH(u.x, u.z) + (a.yo || 0) + _mv.y - _cf.y * 0.5, z: u.z + _mv.z - _cf.z * 0.5 };   // ขยับเข้าหากล้องนิดหนึ่งให้อยู่หน้าภาพตัวละคร
}

// ───── ภาพกระสุนจริง (รอบ 19): วาดหันขวา · projSprite หมุนตามทิศที่วิ่งด้วย aimSprite ─────
const PROJ_DEF = {
  bullet: [128, 48, (g, w, h) => { const r = g.createLinearGradient(0, 0, 92, 0); r.addColorStop(0, 'rgba(255,235,150,0)'); r.addColorStop(1, 'rgba(255,250,215,.95)'); g.fillStyle = r; g.beginPath(); g.moveTo(0, 24); g.lineTo(92, 17); g.lineTo(92, 31); g.fill();
    g.fillStyle = '#6b430c'; g.fillRect(82, 12, 26, 24); g.fillStyle = '#e2a52c'; g.fillRect(84, 14, 23, 20); g.fillStyle = '#ffd77a'; g.fillRect(84, 15, 23, 6); g.fillStyle = '#6b430c'; g.beginPath(); g.moveTo(106, 12); g.quadraticCurveTo(131, 24, 106, 36); g.fill();
    g.fillStyle = '#f4c552'; g.beginPath(); g.moveTo(106, 14); g.quadraticCurveTo(127, 24, 106, 34); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.moveTo(106, 16); g.quadraticCurveTo(120, 19, 108, 22); g.fill(); }],
  plasma: [128, 56, (g, w, h) => { const t = g.createLinearGradient(0, 0, 96, 0); t.addColorStop(0, 'rgba(255,120,30,0)'); t.addColorStop(1, 'rgba(255,170,70,.95)'); g.fillStyle = t; g.beginPath(); g.moveTo(0, 28); g.quadraticCurveTo(60, 6, 100, 8); g.lineTo(100, 48); g.quadraticCurveTo(60, 50, 0, 28); g.fill();
    const r = g.createRadialGradient(100, 28, 2, 100, 28, 24); r.addColorStop(0, '#fff'); r.addColorStop(0.35, '#ffe9b0'); r.addColorStop(0.75, '#ff9a3a'); r.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = r; g.beginPath(); g.arc(100, 28, 24, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(84, 28, 30, 5, 0, 0, 7); g.fill(); }],
  card: [64, 88, (g, w, h) => { g.fillStyle = '#b27a12'; g.fillRect(4, 4, 56, 80); g.fillStyle = '#ffd95a'; g.fillRect(7, 7, 50, 74); g.fillStyle = '#fffbe6'; g.fillRect(11, 11, 42, 66); g.translate(32, 44); g.fillStyle = '#ffb81f'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 8 : 20; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill();
    g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); }],
  glyph: [72, 72, (g) => { g.translate(36, 36); const hex = r => { g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(Math.cos(i * Math.PI / 3) * r, Math.sin(i * Math.PI / 3) * r); g.closePath(); }; g.fillStyle = '#3a1466'; hex(34); g.fill(); g.fillStyle = '#b04dff'; hex(30); g.fill(); g.fillStyle = '#1c0b33'; hex(23); g.fill();
    g.fillStyle = '#e9d2ff'; g.font = 'bold 22px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('01', 0, 1); }],
  fireball: [144, 72, (g) => { const t = g.createLinearGradient(0, 0, 110, 0); t.addColorStop(0, 'rgba(255,60,0,0)'); t.addColorStop(0.6, 'rgba(255,120,20,.85)'); t.addColorStop(1, 'rgba(255,200,60,1)'); g.fillStyle = t; g.beginPath(); g.moveTo(0, 36); g.quadraticCurveTo(40, 30, 60, 12); g.quadraticCurveTo(80, 2, 112, 8); g.lineTo(112, 64); g.quadraticCurveTo(80, 70, 62, 58); g.quadraticCurveTo(44, 46, 20, 52); g.quadraticCurveTo(34, 40, 0, 36); g.fill();
    const r = g.createRadialGradient(108, 36, 3, 108, 36, 32); r.addColorStop(0, '#fff'); r.addColorStop(0.3, '#fff0a0'); r.addColorStop(0.65, '#ff9a20'); r.addColorStop(0.9, '#e03a0a'); r.addColorStop(1, 'rgba(160,20,0,0)'); g.fillStyle = r; g.beginPath(); g.arc(108, 36, 32, 0, 7); g.fill(); }],
  darkorb: [144, 72, (g) => { const t = g.createLinearGradient(0, 0, 110, 0); t.addColorStop(0, 'rgba(120,0,20,0)'); t.addColorStop(1, 'rgba(200,20,40,.9)'); g.fillStyle = t; g.beginPath(); g.moveTo(0, 30); g.quadraticCurveTo(60, 14, 108, 10); g.lineTo(108, 62); g.quadraticCurveTo(70, 56, 24, 50); g.quadraticCurveTo(50, 40, 0, 30); g.fill();
    const r = g.createRadialGradient(108, 36, 2, 108, 36, 32); r.addColorStop(0, '#000'); r.addColorStop(0.55, '#1a0208'); r.addColorStop(0.8, '#ff2a3a'); r.addColorStop(1, 'rgba(255,40,40,0)'); g.fillStyle = r; g.beginPath(); g.arc(108, 36, 32, 0, 7); g.fill(); g.fillStyle = 'rgba(255,170,190,.9)'; g.beginPath(); g.ellipse(100, 26, 7, 4, -0.6, 0, 7); g.fill(); }],
  spear: [192, 40, (g) => { const t = g.createLinearGradient(0, 0, 150, 0); t.addColorStop(0, 'rgba(61,224,255,0)'); t.addColorStop(1, 'rgba(160,240,255,.8)'); g.fillStyle = t; g.fillRect(0, 13, 150, 14); g.fillStyle = '#7a5a10'; g.fillRect(20, 16, 126, 8); g.fillStyle = '#ffd23f'; g.fillRect(20, 17, 126, 4);
    g.fillStyle = '#0d5a70'; g.beginPath(); g.moveTo(140, 4); g.lineTo(192, 20); g.lineTo(140, 36); g.lineTo(150, 20); g.fill(); g.fillStyle = '#3de0ff'; g.beginPath(); g.moveTo(144, 8); g.lineTo(188, 20); g.lineTo(144, 32); g.lineTo(153, 20); g.fill(); g.fillStyle = '#e6fbff'; g.beginPath(); g.moveTo(150, 14); g.lineTo(184, 20); g.lineTo(154, 20); g.fill(); }],
  ball: [64, 64, (g) => { const r = g.createRadialGradient(24, 22, 2, 32, 32, 30); r.addColorStop(0, '#fff'); r.addColorStop(0.35, '#e8e8e8'); r.addColorStop(0.8, '#8a8a8a'); r.addColorStop(0.97, '#3a3a3a'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.beginPath(); g.arc(32, 32, 31, 0, 7); g.fill(); }],
};
const PROJ_T = {};
function projSprite(name, size, tint = 0xffffff) { const d = PROJ_DEF[name], t = PROJ_T[name] || (PROJ_T[name] = canvasTex(d[0], d[1], d[2]));
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: tint, transparent: true, depthWrite: false, toneMapped: false })); m.scale.set(size * d[0] / d[1], size, 1); m.renderOrder = 10; scene.add(m); return m; }
const _pv = new THREE.Vector3();
function aimSprite(m, vx, vy, vz) { _pv.set(vx, vy, vz).transformDirection(camera.matrixWorldInverse); m.material.rotation = Math.atan2(_pv.y, _pv.x); }
function shot(src, tgt, o) {
  const m = o.tex ? projSprite(o.tex, o.size || 0.7, o.tint) : fxSprite(o.color, o.size || 0.7, { map: o.map || A.fx.orb || GLOW }), f = o.from; m.position.set(f ? f.x : src.x, f ? f.y : terrainH(src.x, src.z) + (o.y0 ?? 1.6), f ? f.z : src.z);
  G.shots.push(Object.assign({ src, tgt, m, speed: 22, dmg: src.atk, life: 3, trail: o.trail ?? true }, o));
}
function tickShots(dt) {
  _cu.set(0, 1, 0).applyQuaternion(camera.quaternion);   // แกน "ขึ้น" ของภาพป้าย ใช้หาจุดอกของเป้าบนจอ
  for (let i = G.shots.length - 1; i >= 0; i--) {
    const s = G.shots[i]; s.life -= dt; const p = s.m.position;
    let tx, tz, ty = 1.2;
    if (s.tgt) { if (isDead(s.tgt)) { if (!s.dir) { scene.remove(s.m); s.m.material.dispose(); G.shots.splice(i, 1); continue; } } else if (s.from) { const hh = (s.tgt.h || 2) * 0.5; tx = s.tgt.x + _cu.x * hh; tz = s.tgt.z + _cu.z * hh; ty = terrainH(s.tgt.x, s.tgt.z) + _cu.y * hh; } else { tx = s.tgt.x; tz = s.tgt.z; ty = terrainH(tx, tz) + (s.tgt.h || 2) * 0.55; } }
    if (s.dir) { const L = s.lp || (s.lp = { x: s.from ? s.src.x : p.x, y: s.from ? terrainH(s.src.x, s.src.z) + 1.6 : p.y, z: s.from ? s.src.z : p.z, ox: s.from ? p.x - s.src.x : 0, oy: s.from ? p.y - terrainH(s.src.x, s.src.z) - 1.6 : 0, oz: s.from ? p.z - s.src.z : 0 });   // ตำแหน่งจริงที่ใช้ตรวจชน
      L.x += s.dir[0] * s.speed * dt; L.z += s.dir[1] * s.speed * dt; s.trav = (s.trav || 0) + s.speed * dt;
      const k = Math.max(0, 1 - s.trav / 4); p.set(L.x + L.ox * k, L.y + L.oy * k, L.z + L.oz * k); if (s.tex && !s.spin) aimSprite(s.m, s.dir[0], 0, s.dir[1]);   // ภาพเริ่มที่ปลายปืนแล้วค่อยเข้าแนวยิงจริง
      for (const u of G.units) if (u.alive && u.team !== s.src.team && !(u.kind === 'hero' && u.dead) && !s.hit.has(u) && Math.hypot(u.x - L.x, u.z - L.z) < u.r + (s.w || 0.8) && u.kind !== 'core' && !guarded(u)) {
        s.hit.add(u); damage(s.src, u, s.dmg, { big: true }); if (s.onHitU) s.onHitU(u); pop('impact', u.x, p.y, u.z, 2, s.color, 0.22); if (!s.pierce) { s.life = 0; break; } }
      if (s.trav > s.range || s.life <= 0) { if (s.boom) s.boom(L.x, L.z); scene.remove(s.m); s.m.material.dispose(); G.shots.splice(i, 1); continue; }
    } else if (tx !== undefined) {
      p.y -= s.off || 0; const dx = tx - p.x, dz = tz - p.z, dy = ty - p.y, L = Math.hypot(dx, dz, dy), st = s.speed * dt;
      if (s.arc) { s.d0 = s.d0 || L; const o1 = s.arc * Math.sin(Math.PI * Math.min(1, Math.max(0, 1 - L / s.d0))); s.vyA = (o1 - (s.off || 0)) / Math.max(dt, 1e-3); s.off = o1; }   // ลอยโค้งแบบโปรเจกไทล์
      if (L <= st + 0.3) { if (s.onHit) s.onHit(s.tgt); else { damage(s.src, s.tgt, s.dmg, { crit: s.crit, big: s.crit, basic: s.basic }); if (s.src.fire > G.time && s.src.kind === 'hero') { s.tgt.slow = G.time + 1.2; pop('fire', p.x, p.y, p.z, 1.4, 0xffffff, 0.3); } }
        pop('impact', p.x, p.y, p.z, s.big ? 2.2 : 1.3, s.color, 0.2); if (s.hitFx) s.hitFx(p.x, p.y, p.z); if (s.snd) Snd.play(s.snd, 0.35, 1, s.tgt); scene.remove(s.m); s.m.material.dispose(); G.shots.splice(i, 1); continue; }
      p.x += dx / L * st; p.y += dy / L * st + (s.off || 0); p.z += dz / L * st; if (s.tex && !s.spin) aimSprite(s.m, dx / L * s.speed, dy / L * s.speed + (s.vyA || 0), dz / L * s.speed);
    }
    if (s.spin) s.m.material.rotation += s.spin * dt;
    if (s.trail && Math.random() < (Q === 'low' ? 0.3 : 0.8)) { const t = fxSprite(s.tmap ? 0xffffff : s.color, (s.size || 0.7) * (s.tmap ? 0.9 : 0.6), { op: 0.6, map: s.tmap && A.fx[s.tmap] }); t.position.copy(p); addFx({ m: t, life: 0.18, grow: 0.4, op: 0.6 }); }
  }
}

// ───── เอฟเฟกต์โจมตีปกติเฉพาะตัว (รอบ 17) ─────
const SWING_ARC = { sword: 1.9, dagger: 1.4, rei: 2.4, chronos: 1.9 };
const MELEE_FX = {
  sword(u, t, d, big, ty, R) { slashFx(u.x, u.z, d[0], d[1], R + 1.7, 0xff8a2a, 0.3); later(() => slashFx(u.x, u.z, d[0], d[1], R + 1, 0xffe08a, 0.22), 50); pop('fire', t.x, ty + 1.3, t.z, big ? 2.8 : 1.9, 0xffffff, 0.32, { rise: 1.2 }); burst(t.x, ty + 1.3, t.z, 0xffb04a, big ? 14 : 7, 6, 0.45, 0.4);
    if (big) { later(() => slashFx(u.x, u.z, d[0], -d[1], R + 2.4, 0xffffff, 0.3), 70); pop('boom', t.x, ty + 1.4, t.z, 3.2, 0xff8a2a, 0.3); } },
  spear(u, t, d, big, ty, R) { lineFx(u.x + d[0] * 0.8, u.z + d[1] * 0.8, d, R + 1.2, 0x3de0ff, 1.5, 'bolt', 4); pop('bolt', t.x, ty + 1.6, t.z, big ? 3.4 : 2.4, 0xffe95a, 0.24); pop('spark', t.x + d[0] * 0.8, ty + 1.4, t.z + d[1] * 0.8, 1.8, 0x3de0ff, 0.2); burst(t.x, ty + 1.4, t.z, 0xbdf4ff, big ? 12 : 6, 8, 0.35, 0.3);
    if (big) { ringFx(t.x, t.z, 1.4, 0xffe95a, 0.35, 2.2); later(() => pop('bolt', t.x, ty + 2.6, t.z, 4, 0xffffff, 0.22), 80); } },
  dagger(u, t, d, big, ty, R) { slashFx(u.x, u.z, d[0], d[1], R + 0.9, 0x9fe8ff, 0.18); later(() => slashFx(u.x, u.z, d[0], -d[1], R + 0.9, 0xffffff, 0.18), 70); burst(t.x, ty + 1.4, t.z, 0xd8f6ff, big ? 12 : 6, 7, 0.32, 0.35); pop('spark', t.x, ty + 1.5, t.z, 1.6, 0x9fe8ff, 0.2);
    if (big) { later(() => slashFx(u.x, u.z, d[0], d[1] * 0.2, R + 1.8, 0x7fd8ff, 0.24), 130); ringFx(t.x, t.z, 1.1, 0x9fe8ff, 0.3, 2); } },
  kaito(u, t, d, big, ty, R) { for (const k of [-1, 0, 1]) later(() => slashFx(u.x - d[1] * k * 0.75, u.z + d[0] * k * 0.75, d[0], d[1], R + (k ? 0.5 : 1.1), k ? 0xff4a3d : 0xffb04a, 0.24), (k + 1) * 30); pop('fire', t.x, ty + 1.3, t.z, big ? 3 : 2, 0xffffff, 0.34, { rise: 1 }); burst(t.x, ty + 1.2, t.z, 0xff6a2a, big ? 12 : 6, 6, 0.4, 0.4);
    if (big) pop('boom', t.x, ty + 1.4, t.z, 3.4, 0xff4a3d, 0.32); },
  rei(u, t, d, big, ty, R) { slashFx(u.x, u.z, d[0], d[1], R + 2.4, 0xff4d8d, 0.34); for (let q = 0; q < (big ? 6 : 3); q++) pop('spark', t.x + rnd(-1, 1), ty + rnd(0.8, 2.2), t.z + rnd(-0.6, 0.6), rnd(0.6, 1.1), 0xffc2dc, 0.4, { rise: 2.2 });
    if (big) { later(() => slashFx(u.x, u.z, d[0], -d[1], R + 2.8, 0xffffff, 0.34), 90); pop('circle', t.x, ty + 1.4, t.z, 3, 0xff4d8d, 0.35, { spin: 5 }); } },
  snake(u, t, d, big, ty, R) { lineFx(u.x + d[0] * 0.6, u.z + d[1] * 0.6, d, R + 0.8, 0x8cff3a, 1.2, 'spark', 5); pop('shock', t.x, ty + 1.3, t.z, big ? 3 : 2.1, 0x8cff3a, 0.26); pop('smoke', t.x, ty + 1.2, t.z, big ? 2.6 : 1.8, 0x6fd62a, 0.5, { op: 0.7, rise: 1 }); burst(t.x, ty + 1.3, t.z, 0xb6ff6a, big ? 10 : 5, 5, 0.35, 0.5);
    if (big) ringFx(t.x, t.z, 1.2, 0x8cff3a, 0.4, 2.2); },
  ox(u, t, d, big, ty, R) { groundFx('shock', t.x, t.z, big ? 6.5 : 4.4, 0xffa02e, 0.4, 1.5); pop('dust', t.x, ty + 0.7, t.z, big ? 3.6 : 2.6, 0xffffff, 0.5, { op: 0.65 }); burst(t.x, ty + 0.6, t.z, 0xd9b27a, big ? 14 : 8, 7, 0.5, 0.5); pop('impact', t.x, ty + 1.2, t.z, 2.6, 0xffd08a, 0.22); if (u.player) shake(big ? 0.5 : 0.22);
    if (big) { pop('boom', t.x, ty + 1.2, t.z, 3.6, 0xffa02e, 0.32); ringFx(t.x, t.z, 1.6, 0xffd08a, 0.4, 2.4); } },
  chronos(u, t, d, big, ty, R) { slashFx(u.x, u.z, d[0], d[1], R + 1.6, 0x6ad8ff, 0.26); later(() => slashFx(u.x, u.z, d[0], d[1], R + 2, 0xffffff, 0.3), 150); pop('circle', t.x, ty + 1.4, t.z, big ? 3 : 2, 0x6ad8ff, 0.4, { spin: -6 }); ringFx(t.x, t.z, 0.9, 0xbdeeff, 0.35, 2.2, 0.2);
    if (big) { later(() => slashFx(u.x, u.z, d[0], -d[1], R + 2.4, 0x6ad8ff, 0.3), 260); later(() => pop('circle', t.x, ty + 1.4, t.z, 4, 0xffffff, 0.3, { spin: 8 }), 150); } },
};
const SHOT_FX = {
  gun: { o: big => ({ tex: 'bullet', speed: 46, size: big ? 0.7 : 0.5 }), mz(x, y, z) { pop('impact', x, y, z, 2, 0x3dff9a, 0.14); }, hit(x, y, z, big) { pop('spark', x, y, z, big ? 2.6 : 1.8, 0x3dff9a, 0.2); burst(x, y, z, 0xb8ffd8, big ? 10 : 5, 8, 0.3, 0.3); } },
  kotono: { o: big => ({ tex: 'plasma', size: big ? 1.05 : 0.75, speed: 32 }), mz(x, y, z) { pop('shock', x, y, z, 1.8, 0xff8a3d, 0.18); }, hit(x, y, z, big) { pop('shock', x, y, z, big ? 3.4 : 2.4, 0xff8a3d, 0.26); pop('orb', x, y, z, big ? 2.2 : 1.5, 0xffd0a0, 0.2); burst(x, y, z, 0xffc08a, big ? 10 : 5, 6, 0.35, 0.35); } },
  akari: { o: big => ({ tex: 'card', size: big ? 1.25 : 0.95, speed: 22, spin: 11, arc: 0.8 }), mz(x, y, z) { pop('spark', x, y, z, 1.8, 0xffe07a, 0.2, { spin: 6 }); }, hit(x, y, z, big) { for (let q = 0; q < (big ? 6 : 4); q++) { const a = q * 6.28 / (big ? 6 : 4); pop('spark', x + Math.cos(a) * 0.8, y + Math.sin(a) * 0.8, z, 1.1, 0xffe07a, 0.3, { spin: 6 }); } pop('heal', x, y, z, big ? 2.6 : 1.8, 0xffc83d, 0.3); burst(x, y, z, 0xfff0b0, big ? 12 : 6, 6, 0.3, 0.45); } },
  kei: { o: big => ({ tex: 'glyph', size: big ? 1.2 : 0.9, speed: 26, spin: 7 }), mz(x, y, z) { pop('circle', x, y, z, 1.8, 0xb04dff, 0.2, { spin: 8 }); }, hit(x, y, z, big) { pop('circle', x, y, z, big ? 3.4 : 2.4, 0xb04dff, 0.34, { spin: 7 }); pop('spark', x, y, z, 1.5, 0xe2c2ff, 0.2); burst(x, y, z, 0xd29aff, big ? 10 : 5, 6, 0.32, 0.4); } },
  dragon: { o: big => ({ tex: 'fireball', size: big ? 1.4 : 1.05, speed: 24, tmap: 'fire' }), mz(x, y, z) { pop('fire', x, y, z, 1.8, 0xffffff, 0.2); }, hit(x, y, z, big) { pop('boom', x, y, z, big ? 3.8 : 2.6, 0xffb04a, 0.32); pop('fire', x, y + 0.3, z, big ? 2.6 : 1.8, 0xffffff, 0.36, { rise: 1.4 }); burst(x, y, z, 0xffc06a, big ? 12 : 6, 6, 0.4, 0.45); } },
  zeromas: { o: big => ({ tex: 'darkorb', size: big ? 1.3 : 1, speed: 24, tmap: 'smoke' }), mz(x, y, z) { pop('smoke', x, y, z, 1.8, 0xff3a2a, 0.25); }, hit(x, y, z, big) { pop('shock', x, y, z, big ? 3.6 : 2.5, 0xff3a2a, 0.28); pop('smoke', x, y, z, big ? 3 : 2.1, 0x9a1528, 0.5, { op: 0.75, rise: 0.8 }); burst(x, y, z, 0xff7a6a, big ? 10 : 5, 5, 0.35, 0.45); } },
};
const shotStyle = (u, big) => { const f = SHOT_FX[u.def?.id]; return f ? Object.assign(f.o(big), { hitFx: (x, y, z) => f.hit(x, y, z, big) }) : null; };
// ออร่าตอนร่าย: สกิลธรรมดา = วงแสงสั้น ๆ · ไม้ตาย = วงเวทพื้น + เสาประกาย + คลื่นกระแทก
function castAura(u, i) {
  const c = u.def.color, y = terrainH(u.x, u.z);
  if (i < 2) { ringFx(u.x, u.z, 1.3, c, 0.3, 2); burst(u.x, y + 1.2, u.z, c, 7, 5, 0.35, 0.4); return; }
  groundFx('circle', u.x, u.z, 8.5, c, 0.9, 1.25); ringFx(u.x, u.z, 1.6, c, 0.5, 3.4, 0.45); later(() => ringFx(u.x, u.z, 1.6, 0xffffff, 0.5, 4.2, 0.25), 140);
  pop('shock', u.x, y + 1.6, u.z, 5.5, c, 0.4); burst(u.x, y + 1.4, u.z, c, 26, 9, 0.5, 0.7);
  for (let q = 0; q < 8; q++) later(() => pop('spark', u.x + rnd(-1.6, 1.6), y + rnd(0.3, 1.2), u.z + rnd(-1, 1), rnd(0.9, 1.6), q % 2 ? 0xffffff : c, 0.55, { rise: 5 }), q * 45);
  if (u.player || dist(u, G.hero) < 14) shake(0.45); if (u.player) G.hitstop = 0.05;
}
function basicAttack(u, t) {
  u.cd = 1 / u.aspd; u.face = t.x >= u.x ? 1 : -1; u.aimX = t.x - u.x; u.aimZ = t.z - u.z; u.aimT = G.time; u.stealth = 0; u.revealT = G.time + 1.2;
  const ranged = u.range > 4;
  if (u.kind === 'hero') {
    u.actor.play('attack', true); u.atkLock = G.time + Math.min(0.35, u.actor.dur('attack'));
    const emp = u.emp > G.time, empK = emp ? (u.empK || 1.8) : 1; if (emp) { u.emp = 0; u.empK = 0; } const crit = Math.random() < (u.kit === 'assassin' ? 0.26 : u.kit === 'fighter' ? 0.16 : 0.12) + (u.st?.crit || 0); const dmg = u.atk * empK * (crit ? 1.75 + (u.st?.critD || 0) : 1);
    if (ranged) { const col = u.def.color; later(() => { if (u.dead) return; const mz = muzzle(u, 'strike'); shot(u, t, Object.assign({ color: col, dmg, crit, basic: true, speed: 30, size: emp || crit ? 1.4 : 0.9, snd: 'hit2', big: emp || crit, from: mz }, shotStyle(u, emp || crit))); if (mz) SHOT_FX[u.def.id]?.mz(mz.x, mz.y, mz.z); if (mz) pop('spark', mz.x, mz.y, mz.z, 1.5, col, 0.15); else pop('spark', u.x + u.face * 1.2, terrainH(u.x, u.z) + 1.8, u.z, 1.3, col, 0.15); Snd.play(hs(u, 'atk', u.kit === 'mage' ? 'zap' : 'shot'), 0.45, 1, u); }, 120); }
    else later(() => { if (u.dead || isDead(t) || dist(u, t) > u.range + t.r + 1.2) return; damage(u, t, dmg, { big: emp || crit, crit, basic: true }); if (u.fire > G.time) { t.slow = G.time + 1.2; pop('fire', t.x, terrainH(t.x, t.z) + 1.4, t.z, 1.6, 0xffffff, 0.3); }
      const d = norm(t.x - u.x, t.z - u.z), big = emp || crit, ty = terrainH(t.x, t.z), mf = MELEE_FX[u.def.id]; if (mf) { mf(u, t, d, big, ty, u.range); if (big && u.player) shake(0.35); } else { slashFx(u.x, u.z, d[0], d[1], u.range + 1.4, u.def.color, 0.28); if (big) { later(() => slashFx(u.x, u.z, d[0], -d[1], u.range + 2, 0xffffff, 0.3), 60); pop('shock', t.x, ty + 1.3, t.z, 2.6, u.def.color, 0.3); if (u.player) shake(0.35); } } pop('impact', t.x - d[0] * 0.3, ty + 1.5, t.z - d[1] * 0.3, big ? 2.4 : 1.9, 0xffffff, 0.22); for (let q = 0; q < (big ? 3 : 2); q++) pop('spark', t.x + rnd(-0.5, 0.5) + d[0] * 0.4, ty + rnd(1, 2), t.z + rnd(-0.4, 0.4), rnd(0.7, 1.2), u.def.color, 0.2, { rise: 1.5 }); Snd.play(emp ? 'slice1' : 'hit1', 0.45, 1, u); }, 140);
    if (!ranged) { Snd.play(hs(u, 'atk', 'swing1'), 0.4, 1, u); const ang = Math.atan2(-(t.z - u.z), t.x - u.x); const sw = MELEE_FX[u.def.id] ? SWING_ARC[u.def.id] : 1.8; if (sw) later(() => { if (!u.dead) arcFx(u.x, u.z, ang, u.range + 0.6, u.def.color, sw + (emp || crit ? 0.5 : 0), 0.22); }, 70); }
  } else if (u.kind === 'minion') {
    u.lunge = 0.2;
    if (ranged) shot(u, t, { color: u.team === BLUE ? 0x6ad8ff : 0xff7a5a, dmg: u.atk, speed: 18, size: 0.55, trail: false, y0: 1.1 });
    else later(() => { if (!isDead(t)) damage(u, t, u.atk); }, 150);
  } else {   // ป้อม/ฐาน: ดาเมจใส่ฮีโร่เพิ่มขึ้นทุกนัดติดกัน
    let d = u.atk; if (t.kind === 'hero') { u.heroStack = u.heroTarget === t ? u.heroStack + 1 : 0; u.heroTarget = t; d = 210 * (1 + 0.3 * u.heroStack) * (human(t) ? (G.cfg.diffK.tower || 1) : 1); } else u.heroStack = 0;
    shot(u, t, { color: u.team === BLUE ? 0x5ae0ff : 0xff5a3a, dmg: d, speed: 22, size: 1.1, tex: 'ball', tint: u.team === BLUE ? 0x9fe8ff : 0xff9a7a, arc: 1.6, y0: u.h * 0.85, snd: '@tower_hit', big: true }); Snd.play('@tower_shot', 0.4, 1, u);
    pop('spark', u.x, u.h * 0.88, u.z, 2.2, u.team === BLUE ? 0x5ae0ff : 0xff5a3a, 0.2);
  }
}

// ───────────────────────── สกิล ─────────────────────────
const KITS = {
  fighter: [
    { cd: 5, range: 4.5, cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.3; const ang = Math.atan2(-dir[1], dir[0]);
      slashFx(u.x, u.z, dir[0], dir[1], 6, u.def.color, 0.32); arcFx(u.x, u.z, ang, 4.6, u.def.color, 2.2, 0.3); Snd.play('slice1', 0.6, 1, u);
      for (const t of enemiesNear(u, 4.6)) { const a = Math.atan2(t.z - u.z, t.x - u.x), da = Math.abs(((a - Math.atan2(dir[1], dir[0])) + Math.PI * 3) % (Math.PI * 2) - Math.PI); if (da < 1.15) { damage(u, t, 135 + u.atk * 1.0, { big: true }); pop('impact', t.x, terrainH(t.x, t.z) + 1.5, t.z, 2, u.def.color, 0.22); } } } },
    { cd: 9, range: 7, cast(u, dir) { u.actor.play('skill', true); const L = 7; u.dash = { vx: dir[0] * L / 0.22, vz: dir[1] * L / 0.22, t: 0.22, hit: new Set(), dmg: 105 + 0.8 * u.atk }; Snd.play('whoosh', 0.6, 1, u); pop('dust', u.x, terrainH(u.x, u.z) + 0.6, u.z, 2.4, 0xffffff, 0.5, { op: 0.6 }); } },
    { cd: 40, range: 4.6, lv: 4, cast(u) { u.spin = G.time + 3; u.spinTick = 0; Snd.play('ult', 0.7, 1, u); groundFx('circle', u.x, u.z, 9.5, u.def.color, 0.7, 1.15); pop('fire', u.x, terrainH(u.x, u.z) + 1.6, u.z, 5, 0xffffff, 0.5); } },
  ],
  marksman: [
    { cd: 6, range: 15, cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.35; Snd.play('beam', 0.6, 1, u);
      const mz = muzzle(u, 'cast'), m = fxSprite(u.def.color, 1.9, { map: A.fx.orb || GLOW }); if (mz) m.position.set(mz.x, mz.y, mz.z); else m.position.set(u.x, terrainH(u.x, u.z) + 1.6, u.z); G.shots.push({ src: u, m, dir, speed: 34, range: 15, w: 1.1, pierce: true, dmg: 150 + 1.05 * u.atk, color: u.def.color, hit: new Set(), life: 2, trail: true, size: 1.6, from: mz });
      if (mz) pop('spark', mz.x, mz.y, mz.z, 2.8, u.def.color, 0.2); else pop('spark', u.x + dir[0] * 1.5, terrainH(u.x, u.z) + 1.7, u.z + dir[1] * 1.5, 2.6, u.def.color, 0.2); } },
    { cd: 8, range: 5, cast(u, dir) { const L = 5; u.dash = { vx: dir[0] * L / 0.25, vz: dir[1] * L / 0.25, t: 0.25, roll: true }; u.emp = G.time + 4; Snd.play('whoosh', 0.5, 1, u); pop('dust', u.x, terrainH(u.x, u.z) + 0.6, u.z, 2.6, 0xffffff, 0.6, { op: 0.65 }); } },
    { cd: 38, range: 12, lv: 4, cast(u, dir, tgt, pt) { const c = pt || (tgt ? lead(u, tgt, 0.6) : { x: u.x + dir[0] * 9, z: u.z + dir[1] * 9 }); u.actor.play('skill', true); Snd.play('charge', 0.6, 1, u);
      diskFx(c.x, c.z, 5, u.def.color, 2.1, 0.25); groundFx('circle', c.x, c.z, 10.5, u.def.color, 2.1, 1.05, 0.6); G.danger.push({ x: c.x, z: c.z, r: 5.5, until: G.time + 2.1, team: u.team });
      for (let k = 0; k < 6; k++) later(() => { if (G.over) return; for (let j = 0; j < 4; j++) { const x = c.x + rnd(-4, 4), z = c.z + rnd(-4, 4), y0 = terrainH(x, z), m = projSprite('bullet', 0.7); m.material.rotation = -Math.PI / 2; m.position.set(x, y0 + 12, z); addFx({ m, life: 0.25, fall: true, y0: y0 + 12, y1: y0 }); later(() => { pop('impact', x, y0 + 0.6, z, 1.8, u.def.color, 0.2); }, 240); }
        Snd.play(hs(u, 'atk', 'shot'), 0.4, 1, c); for (const t of enemiesAt(u, c, 5)) damage(u, t, 55 + 0.42 * u.atk); }, 300 + k * 300); } },
  ],
  mage: [
    { cd: 5, range: 10, cast(u, dir, tgt, pt) { const ts = tgt ? [tgt] : pt ? [] : enemiesNear(u, 10).slice(0, 3); if (!ts.length) { if (human(u) && pt) say(u, 'banner', 'ไม่มีศัตรูตรงจุดที่เล็ง', '#ffd25a', 900); return false; } u.actor.play('skill', true); u.atkLock = G.time + 0.35; Snd.play('zap', 0.5, 1, u);
      for (let k = 0; k < 3; k++) later(() => { const t = ts[k % ts.length]; if (!isDead(t) && !u.dead) { const mz = muzzle(u, 'cast'); shot(u, t, { color: u.def.color, dmg: 68 + 0.52 * u.atk, speed: 24, size: 1.2, map: A.fx.orb || GLOW, ...(u.def.id === 'akari' ? { tex: 'card', size: 1, spin: 11, arc: 0.9 } : {}), snd: hs(u, 'hit', 'hit2'), from: mz }); if (mz) pop('spark', mz.x, mz.y, mz.z, 1.6, u.def.color, 0.15); } }, k * 110); } },
    { cd: 12, range: 0, cast(u) { u.actor.play('buff', true); u.atkLock = G.time + 0.3; u.shield = 170 + 34 * u.lv; u.shieldT = G.time + 4; u.hp = Math.min(u.maxHp, u.hp + 90 + 20 * u.lv); u.haste = G.time + 2.5;
      groundFx('circle', u.x, u.z, 4.5, u.def.color, 0.8, 1.2); pop('heal', u.x, terrainH(u.x, u.z) + 1.8, u.z, 3.4, 0xffffff, 0.8, { rise: 1.2 }); Snd.play('good', 0.5, 1, u); } },
    { cd: 42, range: 11, lv: 4, cast(u, dir, tgt, pt) { const c = pt || (tgt ? lead(u, tgt, 0.8) : { x: u.x + dir[0] * 8, z: u.z + dir[1] * 8 }); u.actor.play('skill', true); Snd.play('thunder', 0.6, 1, u);
      diskFx(c.x, c.z, 5.5, u.def.color, 1.9, 0.22); groundFx('circle', c.x, c.z, 11.5, u.def.color, 1.9, 1.05, 0.7); G.danger.push({ x: c.x, z: c.z, r: 6, until: G.time + 1.9, team: u.team }); const stunned = new Set();
      for (let k = 0; k < 5; k++) later(() => { if (G.over) return; const x = c.x + rnd(-3, 3), z = c.z + rnd(-3, 3), y0 = terrainH(x, z), m = fxSprite(u.def.color, 2.6, { map: u.def.id === 'akari' ? STAR : (A.fx.fire || STAR) }); m.position.set(x, y0 + 14, z); addFx({ m, life: 0.3, fall: true, y0: y0 + 14, y1: y0 });
        later(() => { pop('boom', x, y0 + 1, z, 4.2, u.def.color, 0.4); groundFx('shock', x, z, 6, u.def.color, 0.4, 1.4); Snd.play(hs(u, 'hit', 'boom'), 0.55, 1, { x, z }); shake(0.22);
          for (const t of enemiesAt(u, { x, z }, 3.2)) { damage(u, t, 88 + 0.6 * u.atk, { big: true }); if (!stunned.has(t)) { stunned.add(t); t.stun = G.time + 0.8; } } }, 300); }, 200 + k * 300); } },
  ],
  assassin: [
    { cd: 6, range: 7, cast(u, dir, tgt, pt) { const t = tgt && !isDead(tgt) && dist(u, tgt) < 8.5 && tgt.kind !== 'tower' && tgt.kind !== 'core' ? tgt : pt ? null : pickTarget(u, 7.5, true, 6, false, true); u.actor.play('attack', true); u.atkLock = G.time + 0.25;
      pop('smoke', u.x, terrainH(u.x, u.z) + 1.2, u.z, 2.6, u.def.color, 0.4, { op: 0.7 }); Snd.play('whoosh', 0.6, 1.25, u);
      if (t) { const d = norm(t.x - u.x, t.z - u.z); blinkTo(u, t.x + d[0] * 1.4, t.z + d[1] * 1.4); u.face = t.x >= u.x ? 1 : -1; u.aimX = t.x - u.x; u.aimZ = t.z - u.z;
        later(() => { if (u.dead || isDead(t)) return; damage(u, t, 115 + 0.95 * u.atk, { big: true }); const k = norm(t.x - u.x, t.z - u.z); slashFx(u.x, u.z, k[0], k[1], 4.2, u.def.color, 0.28); pop('impact', t.x, terrainH(t.x, t.z) + 1.5, t.z, 2.4, u.def.color, 0.22); Snd.play('slice1', 0.6, 1.15, u); }, 90); }
      else { const L = pt ? Math.max(1.5, Math.min(6, Math.hypot(pt.x - u.x, pt.z - u.z))) : 6; blinkTo(u, u.x + dir[0] * L, u.z + dir[1] * L); }
      pop('smoke', u.x, terrainH(u.x, u.z) + 1.2, u.z, 2.2, u.def.color, 0.35, { op: 0.6 }); } },
    { cd: 14, range: 0, cast(u) { u.actor.play('buff', true); u.stealth = G.time + 3.5; u.haste = G.time + 3.5; u.emp = G.time + 5; u.target = null;
      pop('smoke', u.x, terrainH(u.x, u.z) + 1.4, u.z, 3.6, u.def.color, 0.6, { op: 0.75 }); groundFx('circle', u.x, u.z, 4, u.def.color, 0.5, 1.2); Snd.play('whoosh', 0.55, 0.75, u);
      for (const e of G.units) if (e.target === u && e.team !== u.team) e.target = null; } },
    { cd: 36, range: 8, lv: 4, cast(u) { const hits = []; Snd.play('ult', 0.7, 1.1, u); u.ghost = G.time + 1;
      for (let k = 0; k < 4; k++) later(() => { if (u.dead || G.over) return; const near = enemiesNear(u, 9.5).filter(e => e.kind !== 'tower' && e.kind !== 'core');
        const t = near.find(e => e.kind === 'hero' && !hits.includes(e)) || near.find(e => !hits.includes(e)) || hits.find(h => !isDead(h) && dist(h, u) < 10); if (!t) return; hits.push(t);
        const a = rnd(0, Math.PI * 2); pop('smoke', u.x, terrainH(u.x, u.z) + 1.2, u.z, 2, u.def.color, 0.3, { op: 0.6 }); blinkTo(u, t.x + Math.cos(a) * 1.5, t.z + Math.sin(a) * 1.5); u.face = t.x >= u.x ? 1 : -1; u.aimX = t.x - u.x; u.aimZ = t.z - u.z; u.aimT = G.time; u.actor.play('attack', true);
        const low = t.kind === 'hero' && t.hp / t.maxHp < 0.35, d = norm(t.x - u.x, t.z - u.z); damage(u, t, (95 + 0.75 * u.atk) * (low ? 1.6 : 1), { big: true, crit: low });
        slashFx(u.x, u.z, d[0], d[1], 5, u.def.color, 0.3); pop('slash', t.x, terrainH(t.x, t.z) + 1.6, t.z, 3.2, u.def.color, 0.25); pop('impact', t.x, terrainH(t.x, t.z) + 1.5, t.z, 2.6, 0xffffff, 0.22); Snd.play('slice1', 0.6, 1.2, u); shake(0.12); }, 80 + k * 190); } },
  ],
  tank: [
    { cd: 7, range: 4.2, cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.42; const c = { x: u.x + dir[0] * 2, z: u.z + dir[1] * 2 };
      later(() => { if (u.dead) return; groundFx('shock', c.x, c.z, 8, u.def.color, 0.45, 1.3); pop('dust', c.x, terrainH(c.x, c.z) + 0.8, c.z, 4.8, 0xffffff, 0.6, { op: 0.75 }); pop('impact', c.x, terrainH(c.x, c.z) + 1, c.z, 3.4, u.def.color, 0.25); shake(0.2); Snd.play('boom', 0.55, 1.25, u);
        for (const t of enemiesAt(u, c, 3.6)) { damage(u, t, 90 + 0.6 * u.atk + 0.035 * u.maxHp, { big: true }); t.slow = G.time + 1.8; if (t.kind === 'hero') t.stun = Math.max(t.stun || 0, G.time + 0.6); } }, 170); } },
    { cd: 13, range: 0, cast(u) { u.actor.play('buff', true); u.atkLock = G.time + 0.3; u.shield = 200 + 45 * u.lv; u.shieldT = G.time + 4; u.guardT = G.time + 4;
      groundFx('circle', u.x, u.z, 5.5, u.def.color, 0.8, 1.3); pop('shock', u.x, terrainH(u.x, u.z) + 1.8, u.z, 4.4, u.def.color, 0.5); Snd.play('good', 0.5, 0.75, u);
      for (const t of enemiesNear(u, 6.5)) { if (t.kind === 'hero' && !human(t)) { t.taunt = { by: u, until: G.time + 1.6 }; t.target = u; t.mode = 'fight'; } else if (t.kind === 'minion') t.target = u; } } },
    { cd: 40, range: 9, lv: 4, cast(u, dir) { u.actor.play('skill', true); const L = 8; Snd.play('ult', 0.7, 0.85, u); u.guardT = Math.max(u.guardT || 0, G.time + 1.5);
      u.dash = { vx: dir[0] * L / 0.42, vz: dir[1] * L / 0.42, t: 0.42, hit: new Set(), dmg: 120 + 0.8 * u.atk, stun: 0.9, end: () => { groundFx('shock', u.x, u.z, 11, u.def.color, 0.5, 1.4); pop('boom', u.x, terrainH(u.x, u.z) + 1, u.z, 5, u.def.color, 0.4); pop('dust', u.x, terrainH(u.x, u.z) + 0.8, u.z, 6, 0xffffff, 0.7, { op: 0.7 }); shake(0.32); Snd.play('boom', 0.7, 0.85, u);
        for (const t of enemiesNear(u, 5)) { damage(u, t, 90 + 0.5 * u.atk + 0.05 * u.maxHp, { big: true }); if (t.kind === 'hero') t.stun = Math.max(t.stun || 0, G.time + 0.8); } } }; } },
  ],
};
// @@HK-BEGIN
// ───── สกิลเฉพาะตัวของฮีโร่ (รอบ 9, 2 ธ.ค. 69) ─────
// HK[id][i] ทับสกิลกลางของสายอาชีพ (KITS) เฉพาะช่องที่ระบุ · aim = รูปเล็งบนพื้น · reach = บอทใช้เมื่อเป้าอยู่ในระยะนี้ · d = คำอธิบายสั้นหน้าเลือกฮีโร่
const KIT_D = { fighter: ['ฟันหน้าเป็นวง', 'พุ่งไปข้างหน้า ชนศัตรูที่ขวางทาง', 'หมุนตัวฟันรอบตัว 3 วิ วิ่งเร็วขึ้น'], marksman: ['ยิงทะลุทั้งแถว', 'กลิ้งหลบ นัดถัดไปแรงขึ้น', 'ห่ากระสุนตกตรงจุด'], mage: ['ยิงลูกพลัง 3 ลูก', 'โล่ + ฟื้นเลือด + วิ่งเร็ว', 'อุกกาบาตตก ทำให้มึน'],
  assassin: ['หายตัวไปฟันเป้า', 'ล่องหน 3.5 วิ วิ่งเร็ว ตีครั้งถัดไปแรง', 'วาร์ปฟันศัตรู 4 ครั้ง เป้าเลือดน้อยโดนแรงขึ้น'], tank: ['ทุบพื้น ศัตรูมึนและช้าลง', 'ได้โล่ 4 วิ ยั่วศัตรูรอบตัวให้มาตี', 'พุ่งชนแผ่นดินไหว'] };
const SK = (u, i) => HK[u.def?.id]?.[i] || KITS[u.kit][i];
const skDesc = (h, i) => HK[h.id]?.[i]?.d || KIT_D[h.kit][i];
const th = (x, z) => terrainH(x, z);
function foeOk(u, t) { return t.alive && t.team !== u.team && !(t.kind === 'hero' && t.dead) && !guarded(t) && t.kind !== 'core'; }
function lineHit(u, x0, z0, dir, len, w, fn) { const hit = []; for (const t of G.units) { if (!foeOk(u, t) || t.kind === 'tower') continue; const rx = t.x - x0, rz = t.z - z0, al = rx * dir[0] + rz * dir[1], sd = Math.abs(-rx * dir[1] + rz * dir[0]); if (al > -0.6 && al < len + t.r && sd < w / 2 + t.r) hit.push(t); } hit.forEach(fn); return hit; }
function lineFx(x0, z0, dir, len, color, size = 1.5, name = 'spark', n = 0) { n = n || Math.max(4, Math.ceil(len / 1.1)); for (let k = 0; k <= n; k++) { const f = k / n, x = x0 + dir[0] * len * f, z = z0 + dir[1] * len * f; later(() => pop(name, x, th(x, z) + 1.4, z, size, color, 0.28), k * 14); } }
function inCone(u, t, dir, a) { const da = Math.abs(((Math.atan2(t.z - u.z, t.x - u.x) - Math.atan2(dir[1], dir[0])) + Math.PI * 3) % (Math.PI * 2) - Math.PI); return da < a; }
function ticks(n, ms, fn) { for (let k = 0; k < n; k++) later(() => { if (!G.over) fn(k); }, k * ms); }
function dot(u, t, total, dur, color, name = 'fire') { const n = Math.max(1, Math.round(dur * 2)); ticks(n, 500, () => { if (isDead(t)) return; damage(u, t, total / n); pop(name, t.x, th(t.x, t.z) + 1.4, t.z, 1.3, color, 0.3); }); }
function shove(t, dx, dz, L) { if (t.kind === 'tower' || t.kind === 'core' || t.type === 'dragon') return; const d = norm(dx, dz); for (let s = L; s > 0.1; s -= 0.25) { const nx = t.x + d[0] * s, nz = t.z + d[1] * s; if (walkable(nx, nz)) { t.x = nx; t.z = nz; return; } } }
function aimPt(u, dir, tgt, pt, L, lt = 0.5) { if (pt) return pt; if (tgt && !isDead(tgt) && dist(u, tgt) < L + 2) return lead(u, tgt, lt); return { x: u.x + dir[0] * L * 0.8, z: u.z + dir[1] * L * 0.8 }; }
function clampPt(u, p, L) { const d = Math.hypot(p.x - u.x, p.z - u.z); return d <= L ? p : { x: u.x + (p.x - u.x) / d * L, z: u.z + (p.z - u.z) / d * L }; }
function dirShot(u, dir, o) { const mz = o.muz ? muzzle(u, 'cast') : null, m = o.tex ? projSprite(o.tex, o.size || 1, o.tint) : fxSprite(o.color, o.size || 1.6, { map: o.map || A.fx.orb || GLOW }); if (mz) m.position.set(mz.x, mz.y, mz.z); else m.position.set(u.x, th(u.x, u.z) + 1.6, u.z);
  G.shots.push(Object.assign({ src: u, m, dir, speed: 26, range: 10, w: 1, pierce: false, dmg: 100, hit: new Set(), life: 2, trail: true, from: mz }, o)); }
function falling(x, z, color, map, size = 2.4, h = 13, ms = 300, fn) { const y0 = th(x, z), m = typeof map === 'string' ? projSprite(map, size) : fxSprite(color, size, { map }); if (typeof map === 'string') m.material.rotation = -Math.PI / 2; m.position.set(x, y0 + h, z); addFx({ m, life: ms / 1000, fall: true, y0: y0 + h, y1: y0 }); later(fn, ms); }
function allyHeroes(u, r) { return G.heroes.filter(h => h.team === u.team && !h.dead && dist(h, u) < r); }

const HK = {
  // ── นักสู้ ──
  sword: [
    { cd: 5, range: 9, reach: 9, aim: { t: 'dir', len: 9, w: 2 }, d: 'ปล่อยคลื่นแสงพุ่งทะลุทั้งแถว', cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.3; Snd.play('slice1', 0.6, 0.9, u);
      dirShot(u, dir, { color: u.def.color, map: A.fx.slash, size: 3, speed: 24, range: 9, w: 1.7, pierce: true, dmg: 125 + 0.95 * u.atk }); slashFx(u.x, u.z, dir[0], dir[1], 5, u.def.color, 0.25); } },
  ],
  spear: [
    { cd: 5, range: 6.5, reach: 6.5, aim: { t: 'dir', len: 6.5, w: 1.8 }, d: 'แทงสายฟ้ายาวเป็นแนว ศัตรูช้าลง', cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.35; Snd.play('zap', 0.6, 1, u);
      later(() => { if (u.dead) return; dirShot(u, dir, { color: 0xffe14a, tex: 'spear', size: 0.85, speed: 44, range: 6.5, w: 1.5, pierce: true, dmg: 130 + 0.9 * u.atk, onHitU: t => { t.slow = G.time + 1.6; pop('bolt', t.x, th(t.x, t.z) + 1.6, t.z, 2.4, 0xffe14a, 0.25); } }); }, 120); } },
    null,
    { cd: 40, range: 10, lv: 4, aim: { t: 'pt', range: 10, r: 3.8 }, d: 'ปาหอกเรียกฟ้าผ่า 3 ครั้ง ครั้งแรกทำให้มึน', cast(u, dir, tgt, pt) { const c = clampPt(u, aimPt(u, dir, tgt, pt, 10), 10); u.actor.play('skill', true); Snd.play('charge', 0.6, 1.1, u);
      diskFx(c.x, c.z, 3.8, 0xffe14a, 1.5, 0.3); G.danger.push({ x: c.x, z: c.z, r: 4, until: G.time + 1.5, team: u.team });
      ticks(3, 420, k => falling(c.x + rnd(-1, 1), c.z + rnd(-1, 1), 0xffe14a, 'spear', 1.1, 14, 220, () => { pop('boom', c.x, th(c.x, c.z) + 1, c.z, 4, 0xffe14a, 0.35); groundFx('shock', c.x, c.z, 8, 0xffe14a, 0.4, 1.3); Snd.play('thunder', 0.6, 1, c); shake(0.2);
        for (const t of enemiesAt(u, c, 3.8)) { damage(u, t, 95 + 0.65 * u.atk, { big: true }); if (k === 0 && t.kind === 'hero') t.stun = Math.max(t.stun || 0, G.time + 1); } })); } },
  ],
  kaito: [
    { cd: 4.5, range: 3.8, reach: 3.8, aim: { t: 'cone', r: 3.8, a: 1 }, d: 'ข่วน 3 ครั้งติด ครั้งสุดท้ายติดไฟ', cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.5; const ang = Math.atan2(-dir[1], dir[0]);
      ticks(3, 140, k => { if (u.dead) return; u.actor.play('attack', true); arcFx(u.x, u.z, ang + (k - 1) * 0.3, 3.8, u.def.color, 1.5, 0.2); slashFx(u.x, u.z, dir[0], dir[1], 3.6, u.def.color, 0.18); Snd.play('slice1', 0.5, 1 + k * 0.1, u);
        for (const t of enemiesNear(u, 3.8)) if (inCone(u, t, dir, 1)) { damage(u, t, 46 + 0.4 * u.atk, { big: k === 2 }); if (k === 2) dot(u, t, 45 + 0.3 * u.atk, 2, u.def.color); } }); } },
    { cd: 9, range: 7, aim: { t: 'pt', range: 7, r: 3 }, d: 'กระโจนลงจุดที่เล็ง ศัตรูรอบตัวมึน', cast(u, dir, tgt, pt) { const c = clampPt(u, pt || (tgt && !isDead(tgt) ? tgt : { x: u.x + dir[0] * 7, z: u.z + dir[1] * 7 }), 7), L = Math.hypot(c.x - u.x, c.z - u.z), T = 0.32;
      u.actor.play('skill', true); Snd.play('whoosh', 0.6, 0.9, u); if (L < 0.5) return false;
      u.dash = { vx: (c.x - u.x) / T, vz: (c.z - u.z) / T, t: T, end: () => { groundFx('shock', u.x, u.z, 7, u.def.color, 0.45, 1.4); pop('boom', u.x, th(u.x, u.z) + 1, u.z, 3.6, u.def.color, 0.35); shake(0.2); Snd.play('slam', 0.55, 1, u);
        for (const t of enemiesNear(u, 3)) { damage(u, t, 100 + 0.7 * u.atk, { big: true }); if (t.kind === 'hero') t.stun = Math.max(t.stun || 0, G.time + 0.6); } } }; } },
    { cd: 40, range: 10, lv: 4, aim: { t: 'dir', len: 10, w: 2.6 }, d: 'พยัคฆ์เพลิงพุ่งชน ทิ้งทางไฟเผาต่อ 3 วิ', cast(u, dir) { u.actor.play('skill', true); Snd.play('@fire_burst', 0.7, 1, u); const x0 = u.x, z0 = u.z, L = 10;
      u.dash = { vx: dir[0] * L / 0.42, vz: dir[1] * L / 0.42, t: 0.42, hit: new Set(), dmg: 120 + 0.8 * u.atk, stun: 0.5, end: () => { const len = Math.max(L * 0.7, Math.hypot(u.x - x0, u.z - z0));   // ทางไฟยาวตามทางพุ่งเต็ม แม้ชนศัตรูแล้วหยุด
        ticks(6, 500, () => { lineFx(x0, z0, dir, len, u.def.color, 2, 'fire', 8); lineHit(u, x0, z0, dir, len, 2.6, t => damage(u, t, 30 + 0.25 * u.atk)); }); } }; } },
  ],
  chronos: [
    { cd: 5, range: 4.6, reach: 4.6, aim: { t: 'cone', r: 4.6, a: 1.15 }, d: 'ฟันหน้าเป็นวง ศัตรูช้าลง 2 วิ', cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.3; const ang = Math.atan2(-dir[1], dir[0]);
      slashFx(u.x, u.z, dir[0], dir[1], 6, u.def.color, 0.32); arcFx(u.x, u.z, ang, 4.6, u.def.color, 2.2, 0.3); Snd.play('slice1', 0.6, 0.85, u);
      for (const t of enemiesNear(u, 4.6)) if (inCone(u, t, dir, 1.15)) { damage(u, t, 120 + 0.95 * u.atk, { big: true }); t.slow = G.time + 2.2; pop('shock', t.x, th(t.x, t.z) + 1.5, t.z, 2.2, 0x9fe8ff, 0.3); } } },
    { cd: 9, range: 6.5, aim: { t: 'pt', range: 6.5, r: 1.5 }, d: 'วาร์ปไปจุดที่เล็ง วิ่งเร็ว ตีครั้งถัดไปแรง', cast(u, dir, tgt, pt) { const c = clampPt(u, pt || { x: u.x + dir[0] * 6.5, z: u.z + dir[1] * 6.5 }, 6.5);
      pop('shock', u.x, th(u.x, u.z) + 1.5, u.z, 3, 0x9fe8ff, 0.35); blinkTo(u, c.x, c.z); pop('shock', u.x, th(u.x, u.z) + 1.5, u.z, 3, 0x9fe8ff, 0.35); groundFx('circle', u.x, u.z, 3, 0x9fe8ff, 0.4, 1.4);
      u.haste = G.time + 2; u.emp = G.time + 3; Snd.play('@blink', 0.6, 1, u); } },
    { cd: 42, range: 7, lv: 4, aim: { t: 'self', r: 7 }, d: 'หยุดเวลารอบตัว ศัตรูขยับไม่ได้ 1.8 วิ', cast(u) { u.actor.play('buff', true); Snd.play('@ice_freeze', 0.7, 0.8, u); diskFx(u.x, u.z, 7, 0x9fe8ff, 1.8, 0.28); groundFx('circle', u.x, u.z, 14, 0x9fe8ff, 0.9, 1.05);
      const hit = enemiesNear(u, 7).filter(t => t.kind !== 'tower'); for (const t of hit) { damage(u, t, 100 + 0.7 * u.atk, { big: true }); t.stun = Math.max(t.stun || 0, G.time + 1.8); pop('shock', t.x, th(t.x, t.z) + 1.6, t.z, 2.6, 0x9fe8ff, 1.6, { op: 0.8 }); }
      later(() => { for (const t of hit) if (!isDead(t)) { damage(u, t, 60 + 0.5 * u.atk, { big: true }); pop('impact', t.x, th(t.x, t.z) + 1.5, t.z, 2.4, 0x9fe8ff, 0.25); } Snd.play('boom', 0.5, 1.3, u); }, 1800); } },
  ],
  // ── มือปืน ──
  gun: [
    { cd: 6, range: 17, reach: 17, aim: { t: 'dir', len: 17, w: 1.2 }, d: 'กระสุนพลังสูง ยิงไกล กระแทกถอยหลัง', cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.35; Snd.play('beam', 0.6, 1.2, u);
      dirShot(u, dir, { muz: true, color: u.def.color, tex: 'bullet', size: 0.95, speed: 46, range: 17, w: 0.9, dmg: 185 + 1.15 * u.atk, onHitU: t => shove(t, dir[0], dir[1], 2.2) }); } },
  ],
  kotono: [
    { cd: 6, range: 14, reach: 14, aim: { t: 'dir', len: 14, w: 1.6 }, d: 'ยิงลำพลังงานความเร็วสูง ทะลุทั้งแนว', cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.4; Snd.play('beam', 0.6, 0.9, u); const x0 = u.x, z0 = u.z;
      later(() => { if (u.dead) return; dirShot(u, dir, { muz: true, color: u.def.color, tex: 'plasma', size: 1.5, speed: 62, range: 14, w: 1.3, pierce: true, dmg: 135 + 1 * u.atk }); }, 110); } },
    null,
    { cd: 38, range: 11, lv: 4, aim: { t: 'self', r: 11 }, d: 'ยิงพลังงานไล่เป้า 12 นัดรอบตัว', cast(u) { u.actor.play('skill', true); Snd.play('charge', 0.6, 1, u); groundFx('circle', u.x, u.z, 22, u.def.color, 1.4, 1.02, 0.5);
      ticks(12, 120, k => { if (u.dead) return; const ts = enemiesNear(u, 11).filter(t => t.kind !== 'tower'); if (!ts.length) return; const t = ts[k % ts.length], mz = muzzle(u, 'cast'); u.actor.play('skill', true);
        shot(u, t, { color: u.def.color, dmg: 40 + 0.33 * u.atk, speed: 28, size: 0.7, tex: 'plasma', snd: 'hit2', from: mz }); }); } },
  ],
  // ── นักเวท ──
  akari: [
    null,
    { cd: 13, range: 0, aim: { t: 'self', r: 7 }, d: 'โล่และฟื้นเลือดให้ตัวเองและเพื่อนรอบตัว', cast(u) { u.actor.play('buff', true); u.atkLock = G.time + 0.3; Snd.play('good', 0.55, 1.1, u); groundFx('circle', u.x, u.z, 14, u.def.color, 0.9, 1.1, 0.7);
      for (const a of allyHeroes(u, 7)) { a.shield = Math.max(a.shield || 0, 140 + 28 * u.lv); a.shieldT = G.time + 4; a.hp = Math.min(a.maxHp, a.hp + 70 + 16 * u.lv); pop('heal', a.x, th(a.x, a.z) + 1.8, a.z, 3, 0xffffff, 0.8, { rise: 1.2 }); }
      u.haste = G.time + 2; } },
  ],
  kei: [
    { cd: 5, range: 10, aim: { t: 'tgt', range: 10, r: 2.8 }, d: 'กระสุนรหัสเด้งต่อศัตรูได้ 4 ตัว', cast(u, dir, tgt, pt) { const t0 = tgt && !isDead(tgt) ? tgt : pt ? null : pickTarget(u, 10, true); if (!t0) { if (human(u) && pt) say(u, 'banner', 'ไม่มีศัตรูตรงจุดที่เล็ง', '#ffd25a', 900); return false; }
      u.actor.play('skill', true); u.atkLock = G.time + 0.35; Snd.play('zap', 0.55, 1.2, u); const hit = new Set();
      const jump = (from, t, n) => { hit.add(t); shot(u, t, { color: u.def.color, size: 0.9, speed: 28, tex: 'glyph', spin: 7, from: n ? { x: from.x, y: th(from.x, from.z) + 1.6, z: from.z } : muzzle(u, 'cast'),
        onHit: tt => { if (isDead(tt)) return; damage(u, tt, (80 + 0.55 * u.atk) * (1 - 0.15 * n), { big: true }); pop('spark', tt.x, th(tt.x, tt.z) + 1.5, tt.z, 2, u.def.color, 0.22); Snd.play('hit2', 0.35, 1.3, tt);
          const nx = G.units.filter(e => foeOk(u, e) && e.kind !== 'tower' && !hit.has(e) && dist(e, tt) < 6).sort((a, b) => dist(a, tt) - dist(b, tt))[0]; if (nx && n < 3) jump(tt, nx, n + 1); } }); };
      jump(u, t0, 0); } },
    { cd: 12, range: 0, aim: { t: 'self', r: 4 }, d: 'โล่รหัส 3 วิ แล้วระเบิดใส่ศัตรูรอบตัว', cast(u) { u.actor.play('buff', true); u.atkLock = G.time + 0.3; u.shield = 160 + 32 * u.lv; u.shieldT = G.time + 3; u.haste = G.time + 2;
      groundFx('circle', u.x, u.z, 8, u.def.color, 0.8, 1.2); Snd.play('good', 0.5, 0.9, u);
      later(() => { if (u.dead) return; groundFx('shock', u.x, u.z, 9, u.def.color, 0.45, 1.3); pop('boom', u.x, th(u.x, u.z) + 1.2, u.z, 4, u.def.color, 0.35); Snd.play('boom', 0.5, 1.2, u);
        for (const t of enemiesNear(u, 4)) damage(u, t, 70 + 0.5 * u.atk + Math.max(0, u.shield) * 0.5, { big: true }); }, 3000); } },
    { cd: 40, range: 11, lv: 4, aim: { t: 'pt', range: 11, r: 5 }, d: 'ฝนรหัสตกค้าง 3 วิ ศัตรูในวงโดนและช้าลง', cast(u, dir, tgt, pt) { const c = clampPt(u, aimPt(u, dir, tgt, pt, 11, 0.8), 11); u.actor.play('skill', true); Snd.play('zap', 0.6, 0.8, u);
      diskFx(c.x, c.z, 5, u.def.color, 3.3, 0.3); G.danger.push({ x: c.x, z: c.z, r: 5.3, until: G.time + 3.3, team: u.team });
      ticks(8, 400, () => { for (let j = 0; j < 4; j++) { const x = c.x + rnd(-4, 4), z = c.z + rnd(-4, 4); falling(x, z, u.def.color, 'glyph', 0.9, 10, 250, () => pop('spark', x, th(x, z) + 0.6, z, 1.6, u.def.color, 0.2)); }
        for (const t of enemiesAt(u, c, 5)) { damage(u, t, 38 + 0.3 * u.atk); t.slow = G.time + 0.7; } Snd.play('hit2', 0.3, 1.4, c); }); } },
  ],
  dragon: [
    { cd: 5, range: 6.5, reach: 6.5, aim: { t: 'cone', r: 6.5, a: 0.6 }, d: 'พ่นไฟเป็นกรวย ติดไฟ 2 วิ', cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.5; Snd.play('@fire_burst', 0.55, 1.1, u);
      ticks(5, 70, k => { for (let j = -1; j <= 1; j++) { const s = 1.4 + k * 1.2, x = u.x + dir[0] * s - dir[1] * j * s * 0.3, z = u.z + dir[1] * s + dir[0] * j * s * 0.3; pop('fire', x, th(x, z) + 1.3, z, 1.6 + k * 0.35, u.def.color, 0.35); } });
      later(() => { if (u.dead) return; for (const t of enemiesNear(u, 6.5)) if (inCone(u, t, dir, 0.6)) { damage(u, t, 70 + 0.5 * u.atk, { big: true }); dot(u, t, 50 + 0.35 * u.atk, 2, u.def.color); } }, 180); } },
    { cd: 13, range: 0, aim: { t: 'self', r: 4 }, d: 'เกล็ดมังกร รับดาเมจน้อยลง 40% และเผาศัตรูรอบตัว', cast(u) { u.actor.play('buff', true); u.atkLock = G.time + 0.3; u.dr = G.time + 4; u.drK = 0.4; groundFx('circle', u.x, u.z, 8, u.def.color, 0.8, 1.2); Snd.play('good', 0.5, 0.8, u);
      ticks(4, 1000, () => { if (u.dead) return; pop('fire', u.x, th(u.x, u.z) + 1.4, u.z, 3.4, u.def.color, 0.4); for (const t of enemiesNear(u, 4)) damage(u, t, 24 + 0.2 * u.atk); }); } },
    { cd: 42, range: 14, lv: 4, aim: { t: 'dir', len: 14, w: 3 }, d: 'ลูกไฟมังกรยักษ์ ระเบิดเป็นวง ทำให้มึน', cast(u, dir) { u.actor.play('skill', true); Snd.play('@dragon_roar', 0.7, 1, u);
      dirShot(u, dir, { muz: true, color: u.def.color, tex: 'fireball', tmap: 'fire', size: 2.8, speed: 18, range: 14, w: 1.5, dmg: 90 + 0.5 * u.atk, boom: (x, z) => { pop('boom', x, th(x, z) + 1.2, z, 6, u.def.color, 0.45); groundFx('shock', x, z, 11, u.def.color, 0.5, 1.4); shake(0.3); Snd.play('bigboom', 0.6, 1, { x, z });
        for (const t of enemiesAt(u, { x, z }, 5)) { damage(u, t, 120 + 0.8 * u.atk, { big: true }); if (t.kind === 'hero') t.stun = Math.max(t.stun || 0, G.time + 1); } } }); } },
  ],
  zeromas: [
    { cd: 5, range: 11, reach: 11, aim: { t: 'dir', len: 11, w: 2.4 }, d: 'คลื่นมืดทะลุ ดึงศัตรูเข้าหาและช้าลง', cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.35; Snd.play('@dark_hit', 0.6, 1, u);
      dirShot(u, dir, { muz: true, color: u.def.color, tex: 'darkorb', tmap: 'smoke', size: 1.9, speed: 20, range: 11, w: 1.4, pierce: true, dmg: 95 + 0.75 * u.atk, onHitU: t => { t.slow = G.time + 1.5; shove(t, u.x - t.x, u.z - t.z, 1.6); } }); } },
    { cd: 13, range: 0, aim: { t: 'self', r: 4 }, d: 'เกราะมืด ได้โล่และดูดเลือด 30% 4 วิ', cast(u) { u.actor.play('buff', true); u.atkLock = G.time + 0.3; u.shield = 150 + 30 * u.lv; u.shieldT = G.time + 4; u.leech = G.time + 4;
      pop('smoke', u.x, th(u.x, u.z) + 1.6, u.z, 4, u.def.color, 0.6, { op: 0.75 }); groundFx('circle', u.x, u.z, 8, u.def.color, 0.8, 1.2); Snd.play('@dark_hit', 0.5, 0.8, u); } },
    { cd: 42, range: 11, lv: 4, aim: { t: 'pt', range: 11, r: 6 }, d: 'จันทร์เลือดดูดพลังศัตรูในวง ฟื้นเลือดตัวเอง', cast(u, dir, tgt, pt) { const c = clampPt(u, aimPt(u, dir, tgt, pt, 11, 0.8), 11); u.actor.play('skill', true); Snd.play('ult', 0.7, 0.8, u);
      const moon = fxSprite(0xff2a2a, 7, { map: GLOW }); moon.position.set(c.x, th(c.x, c.z) + 9, c.z); addFx({ m: moon, life: 2.3, op: 0.9 }); diskFx(c.x, c.z, 6, 0xff2a2a, 2.2, 0.3); G.danger.push({ x: c.x, z: c.z, r: 6.3, until: G.time + 2.2, team: u.team });
      ticks(5, 440, () => { pop('boom', c.x, th(c.x, c.z) + 1, c.z, 4, 0xff2a2a, 0.35); Snd.play('@dark_hit', 0.4, 0.9, c); for (const t of enemiesAt(u, c, 6)) { const d = damage(u, t, 60 + 0.45 * u.atk, { big: true }); if (!u.dead) u.hp = Math.min(u.maxHp, u.hp + d * 0.5); } }); } },
  ],
  // ── นักฆ่า ──
  dagger: [
    { cd: 6, range: 7, aim: { t: 'tgt', range: 7.5, r: 2.8, noTower: true }, d: 'หายตัวไปฟันเป้า ศัตรูเย็นยะเยือกช้าลง', cast(u, dir, tgt, pt) { u.frost = G.time + 0.5; return KITS.assassin[0].cast(u, dir, tgt, pt); } },
  ],
  rei: [
    null,
    { cd: 14, range: 0, aim: { t: 'self', r: 3.5 }, d: 'ทิ้งร่างลวงไว้ระเบิด แล้วล่องหน ตีครั้งถัดไปแรง', cast(u) { u.actor.play('buff', true); const P = u.actor.parts[u.actor.show] || u.actor.parts.idle, x = u.x, z = u.z;
      const m = new THREE.Mesh(P.geo, new THREE.MeshBasicMaterial({ map: P.tex, transparent: true, opacity: 0.7, alphaTest: 0.3, toneMapped: false, color: 0xffb0d0 })); m.position.copy(u.actor.mesh.position); m.scale.copy(u.actor.mesh.scale); scene.add(m); billboards.add(m);
      u.stealth = G.time + 2.5; u.haste = G.time + 2.5; u.emp = G.time + 4; u.target = null; for (const e of G.units) if (e.target === u && e.team !== u.team) e.target = null;
      pop('smoke', x, th(x, z) + 1.4, z, 3.2, u.def.color, 0.5, { op: 0.7 }); Snd.play('whoosh', 0.55, 0.8, u);
      later(() => { scene.remove(m); billboards.delete(m); m.material.dispose(); pop('boom', x, th(x, z) + 1.2, z, 4, u.def.color, 0.4); groundFx('shock', x, z, 7, u.def.color, 0.45, 1.3); Snd.play('boom', 0.5, 1.3, { x, z });
        for (const t of enemiesAt(u, { x, z }, 3.5)) { damage(u, t, 90 + 0.7 * u.atk, { big: true }); t.slow = G.time + 1.5; } }, 2000); } },
    { cd: 36, range: 9, lv: 4, aim: { t: 'tgt', range: 9, r: 2.8, noTower: true }, d: 'ฟันเคียว 3 ครั้ง เป้าเลือดน้อยแรงขึ้น ล้มได้คืนไม้ตาย', cast(u, dir, tgt, pt) { const t = tgt && !isDead(tgt) && tgt.kind !== 'tower' && dist(u, tgt) < 10 ? tgt : pt ? null : pickTarget(u, 9, true, 6, false, true);
      if (!t) { if (human(u)) say(u, 'banner', 'ไม่มีศัตรูตรงจุดที่เล็ง', '#ffd25a', 900); return false; } Snd.play('ult', 0.7, 1.15, u); u.ghost = G.time + 1.1;
      const d0 = norm(t.x - u.x, t.z - u.z); pop('smoke', u.x, th(u.x, u.z) + 1.2, u.z, 2.4, u.def.color, 0.35, { op: 0.6 }); blinkTo(u, t.x + d0[0] * 1.5, t.z + d0[1] * 1.5); u.face = t.x >= u.x ? 1 : -1;
      ticks(3, 230, k => { if (u.dead || isDead(t)) return; u.actor.play('attack', true); const low = t.kind === 'hero' && t.hp / t.maxHp < 0.4, d = norm(t.x - u.x, t.z - u.z); damage(u, t, (85 + 0.7 * u.atk) * (low ? 1.7 : 1), { big: true, crit: low });
        arcFx(u.x, u.z, Math.atan2(-d[1], d[0]), 3.6, u.def.color, 2, 0.25); pop('slash', t.x, th(t.x, t.z) + 1.6, t.z, 3.4, u.def.color, 0.25); Snd.play('slice1', 0.6, 1.1 + k * 0.1, u); shake(0.12);
        if (isDead(t) && t.kind === 'hero') { u.skCd[2] *= 0.3; if (human(u)) say(u, 'banner', 'ล้มได้! ไม้ตายพร้อมเร็วขึ้น', '#ffb0d0', 1200); } }); } },
  ],
  snake: [
    { cd: 5.5, range: 6.5, reach: 6.5, aim: { t: 'dir', len: 6.5, w: 1.6 }, d: 'ฟาดแส้พิษเป็นแนว พิษกัดต่อ 3 วิ', cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.3; Snd.play('slice1', 0.6, 1.3, u);
      later(() => { if (u.dead) return; lineFx(u.x, u.z, dir, 6.5, u.def.color, 1.4, 'smoke'); slashFx(u.x, u.z, dir[0], dir[1], 6.5, u.def.color, 0.22);
        lineHit(u, u.x, u.z, dir, 6.5, 1.6, t => { damage(u, t, 95 + 0.75 * u.atk, { big: true }); t.slow = G.time + 1.5; dot(u, t, 60 + 0.45 * u.atk, 3, u.def.color, 'smoke'); }); }, 100); } },
    null,
    { cd: 36, range: 8, lv: 4, aim: { t: 'tgt', range: 8, r: 2.8, noTower: true }, d: 'งูรัดเป้า ดึงเข้ามา มึน 1.5 วิ พิษแรง', cast(u, dir, tgt, pt) { const t = tgt && !isDead(tgt) && tgt.kind !== 'tower' && dist(u, tgt) < 9 ? tgt : pt ? null : pickTarget(u, 8, true, 6, false, true);
      if (!t) { if (human(u)) say(u, 'banner', 'ไม่มีศัตรูตรงจุดที่เล็ง', '#ffd25a', 900); return false; } u.actor.play('skill', true); Snd.play('ult', 0.7, 1.2, u);
      const L = dist(u, t); lineFx(u.x, u.z, norm(t.x - u.x, t.z - u.z), L, u.def.color, 1.6, 'smoke'); shove(t, u.x - t.x, u.z - t.z, Math.max(0, L - 1.8));
      if (t.kind === 'hero') t.stun = Math.max(t.stun || 0, G.time + 1.5); damage(u, t, 60 + 0.4 * u.atk, { big: true }); dot(u, t, 170 + 1.1 * u.atk, 3, u.def.color, 'smoke');
      ticks(3, 500, () => { if (!isDead(t)) ringFx(t.x, t.z, 1.6, u.def.color, 0.45, 1.2, 0.4); }); } },
  ],
  // ── แทงก์ ──
  ox: [
    null, null,
    { cd: 40, range: 9, lv: 4, aim: { t: 'dir', len: 8, w: 2.6 }, d: 'พุ่งชนแผ่นดินไหว แล้วพื้นสั่นซ้ำอีกครั้ง', cast(u, dir) { KITS.tank[2].cast(u, dir);
      later(() => { if (u.dead) return; groundFx('shock', u.x, u.z, 14, u.def.color, 0.55, 1.3); pop('dust', u.x, th(u.x, u.z) + 0.8, u.z, 7, 0xffffff, 0.7, { op: 0.6 }); shake(0.25); Snd.play('slam', 0.6, 0.8, u);
        for (const t of enemiesNear(u, 6.5)) { damage(u, t, 60 + 0.4 * u.atk + 0.02 * u.maxHp, { big: true }); t.slow = G.time + 1.5; } }, 1100); } },
  ],
};
// @@HK-END
// ───── มอนสเตอร์: ยืมสกิล เอฟเฟกต์ตีปกติ และเสียงจากฮีโร่ธาตุใกล้กัน (รอบ 21) ─────
{ const use = (id, i) => { const src = HK[id]?.[i] || KITS[HEROES[id].kit][i]; return Object.assign({}, src, { d: src.d || KIT_D[HEROES[id].kit][i] }); };
  const MAP = { embermaw: [['dragon', 0], ['kaito', 1], ['kaito', 2]], saber: [['kaito', 0], ['sword', 1], ['sword', 2]], coral: [['spear', 0], ['sword', 1], ['spear', 2]], shark: [['dagger', 0], ['dagger', 1], ['dagger', 2]], hornet: [['kotono', 0], ['gun', 1], ['kotono', 2]],
    mushroom: [['akari', 0], ['akari', 1], ['akari', 2]], cobra: [['snake', 0], ['zeromas', 1], ['snake', 2]], glacier: [['akari', 0], ['kei', 1], ['chronos', 2]], golem: [['ox', 0], ['ox', 1], ['ox', 2]], boneknight: [['chronos', 0], ['ox', 1], ['ox', 2]] };
  for (const [k, m] of Object.entries(MAP)) { HK[k] = m.map(([id, i]) => use(id, i)); HFX[k] = HFX[m[0][0]]; }
  Object.assign(MELEE_FX, { embermaw: MELEE_FX.kaito, saber: MELEE_FX.kaito, coral: MELEE_FX.spear, shark: MELEE_FX.dagger, golem: MELEE_FX.ox, boneknight: MELEE_FX.chronos }); Object.assign(SWING_ARC, { shark: 1.4, boneknight: 1.9 });
  SHOT_FX.hornet = SHOT_FX.kotono;
  for (const k of ['mushroom', 'cobra', 'glacier']) { const c = HEROES[k].color; SHOT_FX[k] = { o: big => ({ tex: 'ball', tint: c, size: big ? 0.8 : 0.58, speed: 24, arc: 0.7 }), mz() {}, hit(x, y, z, big) { pop('shock', x, y, z, big ? 3 : 2.1, c, 0.26); pop(k === 'cobra' ? 'smoke' : 'spark', x, y, z, big ? 2.2 : 1.6, c, 0.35, { op: 0.8 }); burst(x, y, z, c, big ? 10 : 5, 6, 0.35, 0.4); } }; }
  Object.assign(SK_UPK, { shark: 'emp', hornet: 'emp', mushroom: 'heal', cobra: 'shield', golem: 'shield', boneknight: 'shield', glacier: 'both' }); }
// ───── รอบ 27: สกิลเฉพาะตัวของมอนสเตอร์ (กลไกหลากหลาย: ตะขอดึง บ่อพิษ สูบพลัง ขว้างวนกลับ วังน้ำวน พุ่งพาตัว ฝูงไล่ตาม สนามฟื้นฟู แช่แข็ง) ─────
{ const NOHIT = { has: () => true, add() { } }, stunH = (t, s) => { if (t.kind === 'hero') t.stun = Math.max(t.stun || 0, G.time + s); }, rot = (d, a) => { const c = Math.cos(a), s = Math.sin(a); return [d[0] * c - d[1] * s, d[0] * s + d[1] * c]; };
  const healU = (t, v) => { if (isDead(t)) return; t.hp = Math.min(t.maxHp, t.hp + v); pop('heal', t.x, th(t.x, t.z) + 1.8, t.z, 2, 0x9fffb0, 0.5, { rise: 1.4, grow: 1.2 }); };
  const allies = (u, c, r) => G.heroes.filter(a => a.team === u.team && !a.dead && dist(c, a) < r);
  // พื้นที่ค้างบนพื้น: ทำงานทุกครึ่งวินาที
  const zone = (u, c, r, dur, color, fn, o = {}) => { diskFx(c.x, c.z, r, color, dur, o.op ?? 0.26); if (!o.safe) G.danger.push({ x: c.x, z: c.z, r: r + 0.4, until: G.time + dur, team: u.team });
    ticks(Math.round(dur * 2), 500, k => { if (o.pop) pop(o.pop, c.x + rnd(-r, r) * 0.55, th(c.x, c.z) + 0.9, c.z + rnd(-r, r) * 0.55, r * 0.8, color, 0.55, { op: 0.55, rise: 1.1 }); fn(k); }); };
  const leap = (u, c, T, end) => { u.dash = { vx: (c.x - u.x) / T, vz: (c.z - u.z) / T, t: T, end }; };
  const C = k => HEROES[k].color;
  Object.assign(HK, {
  embermaw: [
    { cd: 6, range: 5.4, reach: 5.4, aim: { t: 'cone', r: 5.4, a: 0.75 }, d: 'พ่นลาวาเป็นรูปพัด ศัตรูติดไฟ 3 วิ และทิ้งกองลาวาไหม้พื้น 2.5 วิ', cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.45; Snd.play('@fire_whoosh', 0.65, 0.9, u); const col = C('embermaw');
      for (let k = -2; k <= 2; k++) dirShot(u, rot(dir, k * 0.3), { tex: 'fireball', size: 0.95, speed: 16, range: 5.2, hit: NOHIT, color: col });
      later(() => { if (u.dead) return; for (const t of enemiesNear(u, 5.4)) if (inCone(u, t, dir, 0.75)) { damage(u, t, 85 + 0.65 * u.atk, { big: true }); dot(u, t, 60 + 0.4 * u.atk, 3, col); }
        const c = { x: u.x + dir[0] * 3.4, z: u.z + dir[1] * 3.4 }; zone(u, c, 2.6, 2.5, col, () => { for (const t of enemiesAt(u, c, 2.6)) damage(u, t, 16 + 0.1 * u.atk); }, { pop: 'fire' }); }, 180); } },
    { cd: 10, range: 7.5, aim: { t: 'pt', range: 7.5, r: 3.2 }, d: 'กระโจนลงจุดที่เล็ง ศัตรูรอบจุดลงกระเด็นลอย มึน 0.8 วิ', cast(u, dir, tgt, pt) { const c = clampPt(u, pt || (tgt && !isDead(tgt) ? tgt : { x: u.x + dir[0] * 7, z: u.z + dir[1] * 7 }), 7.5); if (Math.hypot(c.x - u.x, c.z - u.z) < 0.5) return false;
      u.actor.play('skill', true); Snd.play('@pounce', 0.6, 0.85, u); G.danger.push({ x: c.x, z: c.z, r: 3.4, until: G.time + 0.5, team: u.team });
      leap(u, c, 0.36, () => { groundFx('shock', u.x, u.z, 8, C('embermaw'), 0.5, 1.4); pop('boom', u.x, th(u.x, u.z) + 1, u.z, 4.4, C('embermaw'), 0.4); pop('fire', u.x, th(u.x, u.z) + 1.2, u.z, 4, 0xffffff, 0.5, { rise: 1.5 }); shake(0.28); Snd.play('@fire_burst', 0.65, 0.9, u);
        for (const t of enemiesNear(u, 3.2)) { damage(u, t, 105 + 0.7 * u.atk + 0.03 * u.maxHp, { big: true }); stunH(t, 0.8); shove(t, t.x - u.x, t.z - u.z, 1.2); } }); } },
    { cd: 42, range: 10, lv: 4, aim: { t: 'dir', len: 10, w: 2.8 }, d: 'พุ่งชนเป็นแนวยาว พาฮีโร่คนแรกที่ชนไปด้วย แล้วระเบิดลาวาที่ปลายทาง ทิ้งทางไฟไว้ข้างหลัง', cast(u, dir) { u.actor.play('skill', true); Snd.play('@dragon_roar', 0.7, 1, u); Snd.play('@charge_run', 0.5, 1, u); const col = C('embermaw'), T = 0.5, L = 10; let grab = null; u.guardT = Math.max(u.guardT || 0, G.time + 1.2);
      u.dash = { vx: dir[0] * L / T, vz: dir[1] * L / T, t: T, hit: new Set(), dmg: 90 + 0.6 * u.atk, end: () => { groundFx('shock', u.x, u.z, 12, col, 0.55, 1.4); pop('boom', u.x, th(u.x, u.z) + 1.2, u.z, 6, col, 0.45); shake(0.4); Snd.play('bigboom', 0.7, 1, u);
        for (const t of enemiesNear(u, 4.2)) { damage(u, t, 150 + 0.9 * u.atk, { big: true }); stunH(t, 1); } } };
      ticks(12, 40, k => { if (u.dead || !u.dash) return; if (!grab) grab = enemiesNear(u, 1.9).find(t => t.kind === 'hero') || null; if (grab && !isDead(grab)) { const nx = u.x + dir[0] * 1.5, nz = u.z + dir[1] * 1.5; if (walkable(nx, nz)) { grab.x = nx; grab.z = nz; } stunH(grab, 0.3); }
        if (k % 3 === 0) { const c = { x: u.x, z: u.z }; zone(u, c, 1.7, 2, col, () => { for (const t of enemiesAt(u, c, 1.7)) damage(u, t, 14 + 0.08 * u.atk); }, { pop: 'fire', op: 0.2 }); } }); } },
  ],
  saber: [
    { cd: 5, range: 6, reach: 6, aim: { t: 'dir', len: 6, w: 2 }, d: 'พุ่งข่วนทะลุแนวศัตรู แล้วตวัดกรงเล็บซ้ำ ถ้าเป้าเลือดต่ำกว่าครึ่งตีแรงขึ้น', cast(u, dir) { u.actor.play('attack', true); Snd.play('@claw', 0.6, 1.1, u); const col = C('saber'), L = 5.2;
      u.dash = { vx: dir[0] * L / 0.2, vz: dir[1] * L / 0.2, t: 0.2, hit: new Set(), dmg: 70 + 0.55 * u.atk, end: () => { u.actor.play('attack', true); const back = [-dir[0], -dir[1]]; arcFx(u.x, u.z, Math.atan2(-back[1], back[0]), 4, col, 2.4, 0.24); slashFx(u.x, u.z, back[0], back[1], 4.4, col, 0.2); Snd.play('slice1', 0.55, 1.2, u);
        for (const t of enemiesNear(u, 4)) if (inCone(u, t, back, 1.3)) damage(u, t, (60 + 0.5 * u.atk) * (t.hp < t.maxHp * 0.5 ? 1.5 : 1), { big: true }); } }; } },
    { cd: 14, range: 0, aim: { t: 'self', r: 3 }, d: 'คำรามคลั่ง 4 วิ: วิ่งเร็วขึ้น ตีดูดเลือด 30% และนัดถัดไปแรงขึ้น', cast(u) { u.actor.play('buff', true); u.atkLock = G.time + 0.25; u.haste = G.time + 4; u.leech = G.time + 4; u.emp = G.time + 4; Snd.play('@tiger_roar', 0.7, 1, u);
      groundFx('circle', u.x, u.z, 5, C('saber'), 0.7, 1.4); pop('fire', u.x, th(u.x, u.z) + 1.6, u.z, 4, 0xffffff, 0.6, { rise: 1.6 }); for (const t of enemiesNear(u, 4)) t.slow = G.time + 1.2; } },
    { cd: 40, range: 8, lv: 4, aim: { t: 'self', r: 8 }, d: 'กระโจนขย้ำศัตรูรอบตัว 5 ครั้งติด เลือกเป้าเลือดน้อยก่อน ระหว่างนั้นโดนดาเมจน้อยลง', cast(u) { if (!enemiesNear(u, 8).length) { if (human(u)) say(u, 'banner', 'ไม่มีศัตรูในระยะ', '#ffd25a', 900); return false; } const col = C('saber'); Snd.play('@tiger_roar', 0.7, 1.15, u); u.guardT = Math.max(u.guardT || 0, G.time + 1.5); u.atkLock = G.time + 1.3;
      ticks(5, 240, k => { if (u.dead) return; const ts = enemiesNear(u, 8).sort((a, b) => (b.kind === 'hero') - (a.kind === 'hero') || a.hp / a.maxHp - b.hp / b.maxHp), t = ts[0]; if (!t) return; const d = norm(t.x - u.x, t.z - u.z); pop('fire', u.x, th(u.x, u.z) + 1.2, u.z, 2.6, col, 0.3);
        blinkTo(u, t.x - d[0] * 1.6, t.z - d[1] * 1.6); u.face = d[0] >= 0 ? 1 : -1; u.actor.play('attack', true); slashFx(t.x, t.z, d[0], d[1], 4.6, col, 0.2); pop('impact', t.x, th(t.x, t.z) + 1.4, t.z, 3, col, 0.25); Snd.play('@claw', 0.55, 1 + k * 0.08, u); damage(u, t, 58 + 0.45 * u.atk, { big: k === 4 }); if (k === 4) { stunH(t, 0.7); shake(0.25); } }); } },
  ],
  coral: [
    { cd: 6, range: 9, reach: 9, aim: { t: 'dir', len: 9, w: 1.6 }, d: 'ขว้างตรีศูลทะลุแนว แล้วตรีศูลวนกลับมาหาตัว โดนได้ทั้งขาไปและขากลับ ขากลับทำให้ช้า', cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.3; Snd.play('@spear', 0.6, 1, u); const col = C('coral'), o = { x: u.x, z: u.z };
      dirShot(u, dir, { tex: 'spear', tint: col, size: 1.2, speed: 26, range: 9, w: 1.5, pierce: true, dmg: 80 + 0.6 * u.atk, color: col, boom: (x, z) => { if (u.dead) return; pop('shock', x, th(x, z) + 1.4, z, 2.4, col, 0.25); const b = norm(u.x - x, u.z - z), m = projSprite('spear', 1.2, col); m.position.set(x, th(x, z) + 1.6, z);
        G.shots.push({ src: u, m, dir: b, speed: 28, range: Math.hypot(u.x - x, u.z - z), w: 1.5, pierce: true, dmg: 55 + 0.45 * u.atk, hit: new Set(), life: 2, trail: true, tex: 'spear', color: col, onHitU: t => { t.slow = G.time + 1.5; } }); } }); } },
    { cd: 10, range: 6.5, aim: { t: 'dir', len: 6.5, w: 2.4 }, d: 'พุ่งไปกับคลื่นน้ำ ซัดศัตรูที่ขวางกระเด็นออกด้านข้าง', cast(u, dir) { u.actor.play('skill', true); Snd.play('@dash', 0.6, 0.9, u); const col = C('coral'), L = 6.5, done = new Set();
      u.dash = { vx: dir[0] * L / 0.26, vz: dir[1] * L / 0.26, t: 0.26, end: () => { groundFx('shock', u.x, u.z, 6, 0x6ad8ff, 0.4, 1.4); } };
      ticks(7, 40, () => { if (u.dead) return; pop('shock', u.x, th(u.x, u.z) + 1, u.z, 3, 0x6ad8ff, 0.3, { op: 0.7 }); for (const t of enemiesNear(u, 2.4)) if (!done.has(t)) { done.add(t); damage(u, t, 85 + 0.6 * u.atk, { big: true }); const side = (t.x - u.x) * -dir[1] + (t.z - u.z) * dir[0] >= 0 ? 1 : -1; shove(t, -dir[1] * side, dir[0] * side, 2.6); stunH(t, 0.4); } }); } },
    { cd: 42, range: 10, lv: 4, aim: { t: 'pt', range: 10, r: 4.4 }, d: 'ปักตรีศูลลงพื้น เกิดวังน้ำวน 2.5 วิ ดูดศัตรูเข้าหากลาง แล้วฟ้าผ่าปิดท้ายทำให้มึน', cast(u, dir, tgt, pt) { const c = clampPt(u, aimPt(u, dir, tgt, pt, 10), 10), col = 0x6ad8ff; u.actor.play('skill', true); Snd.play('charge', 0.6, 1, u);
      falling(c.x, c.z, col, 'spear', 1.6, 14, 260, () => { groundFx('circle', c.x, c.z, 9.5, col, 2.5, 1.05, 0.7); shake(0.2); Snd.play('@quake', 0.5, 1.3, c);
        zone(u, c, 4.4, 2.5, col, () => { for (const t of enemiesAt(u, c, 4.4)) { damage(u, t, 30 + 0.2 * u.atk); t.slow = G.time + 0.7; shove(t, c.x - t.x, c.z - t.z, Math.min(1.5, dist(c, t))); } }, { pop: 'shock' });
        later(() => { falling(c.x, c.z, 0xffe14a, A.fx.bolt, 3, 12, 160, () => { pop('boom', c.x, th(c.x, c.z) + 1, c.z, 5, 0xffe14a, 0.4); groundFx('shock', c.x, c.z, 10, 0xffe14a, 0.45, 1.3); Snd.play('thunder', 0.7, 1, c); shake(0.35); for (const t of enemiesAt(u, c, 4.4)) { damage(u, t, 140 + 0.85 * u.atk, { big: true }); stunH(t, 1.1); } }); }, 2500); }); } },
  ],
  shark: [
    { cd: 5.5, range: 6.5, reach: 6.5, aim: { t: 'dir', len: 6.5, w: 1.8 }, d: 'พุ่งงับ เป้าที่เลือดต่ำกว่า 40% โดนแรงขึ้นมาก ถ้าล้มฮีโร่ได้ สกิลนี้พร้อมใช้ใหม่ทันที', cast(u, dir) { u.actor.play('attack', true); Snd.play('@pounce', 0.6, 1.2, u); const col = C('shark'), L = 6;
      u.dash = { vx: dir[0] * L / 0.2, vz: dir[1] * L / 0.2, t: 0.2, end: () => { u.actor.play('attack', true); const t = enemiesNear(u, 2.8)[0]; pop('shock', u.x, th(u.x, u.z) + 1, u.z, 3, col, 0.3); if (!t) return; const low = t.hp < t.maxHp * 0.4; slashFx(t.x, t.z, dir[0], dir[1], 4, col, 0.2); pop('impact', t.x, th(t.x, t.z) + 1.4, t.z, low ? 4 : 2.8, low ? 0xff4a4a : col, 0.28); Snd.play('@dagger', 0.6, 0.9, u);
        damage(u, t, (95 + 0.75 * u.atk) * (low ? 1.7 : 1), { big: true }); if (t.kind === 'hero' && isDead(t)) u.skCd[0] = 0; } }; } },
    { cd: 13, range: 0, aim: { t: 'self', r: 3 }, d: 'ดำลงใต้น้ำ ล่องหน 3 วิ วิ่งเร็วขึ้น นัดแรกที่โผล่ขึ้นมาตีแรงและทำให้ช้า', cast(u) { u.actor.play('buff', true); u.stealth = G.time + 3; u.haste = G.time + 3; u.emp = G.time + 4.5; Snd.play('@stealth', 0.6, 0.9, u); groundFx('circle', u.x, u.z, 4.5, C('shark'), 0.6, 1.4); pop('shock', u.x, th(u.x, u.z) + 0.6, u.z, 3.4, 0x6ad8ff, 0.4); } },
    { cd: 40, range: 9, lv: 4, aim: { t: 'dir', len: 9, w: 5 }, d: 'ปล่อยคลื่นน้ำลึก 3 สายแผ่ออก ศัตรูที่โดนเลือดไหล 3 วิและช้าลง แล้วฉลามวาร์ปไปงับฮีโร่ที่โดนไกลที่สุด', cast(u, dir) { u.actor.play('skill', true); Snd.play('ult', 0.7, 1.1, u); const col = C('shark'), hit = new Set(); let far = null;
      for (const k of [-1, 0, 1]) dirShot(u, rot(dir, k * 0.28), { tex: 'plasma', tint: col, size: 1.5, speed: 22, range: 9, w: 1.6, pierce: true, dmg: 80 + 0.55 * u.atk, hit, color: col, onHitU: t => { t.slow = G.time + 2; dot(u, t, 70 + 0.5 * u.atk, 3, 0xff5a5a, 'spark'); if (t.kind === 'hero' && (!far || dist(u, t) > dist(u, far))) far = t; } });
      later(() => { if (u.dead || !far || isDead(far)) return; const d = norm(far.x - u.x, far.z - u.z); pop('shock', u.x, th(u.x, u.z) + 1, u.z, 3, col, 0.3); blinkTo(u, far.x + d[0] * 1.5, far.z + d[1] * 1.5); u.face = -d[0] >= 0 ? 1 : -1; u.actor.play('attack', true); pop('boom', far.x, th(far.x, far.z) + 1.4, far.z, 4, col, 0.35); Snd.play('@blink', 0.6, 0.9, u); shake(0.25); damage(u, far, 130 + 0.9 * u.atk, { big: true }); stunH(far, 0.6); }, 620); } },
  ],
  hornet: [
    { cd: 5, range: 11, reach: 11, aim: { t: 'dir', len: 11, w: 1.3 }, d: 'ยิงเหล็กในยาวทะลุแนว ศัตรูที่โดนติดพิษ 3 วิและช้าลง', cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.3; Snd.play('@energy_shot', 0.6, 1.3, u); const col = C('hornet');
      dirShot(u, dir, { tex: 'spear', tint: col, size: 0.95, speed: 36, range: 11, w: 1.2, pierce: true, dmg: 95 + 0.8 * u.atk, color: col, muz: true, onHitU: t => { t.slow = G.time + 1.5; dot(u, t, 50 + 0.4 * u.atk, 3, 0x9cff3a, 'smoke'); } }); } },
    { cd: 9, range: 6, aim: { t: 'dir', len: 6, w: 3 }, d: 'บินถอยหลังหนี พร้อมยิงเหล็กใน 3 ดอกแผ่ไปข้างหน้า', cast(u, dir) { const col = C('hornet'), L = 5.5, hit = new Set(); u.dash = { vx: -dir[0] * L / 0.24, vz: -dir[1] * L / 0.24, t: 0.24, roll: true }; u.face = dir[0] >= 0 ? 1 : -1; Snd.play('@roll', 0.55, 1.3, u); pop('dust', u.x, th(u.x, u.z) + 0.6, u.z, 2.4, 0xffffff, 0.5, { op: 0.6 });
      for (const k of [-1, 0, 1]) dirShot(u, rot(dir, k * 0.22), { tex: 'spear', tint: col, size: 0.8, speed: 30, range: 8, w: 1, dmg: 60 + 0.5 * u.atk, hit, color: col, onHitU: t => { t.slow = G.time + 1; } }); } },
    { cd: 38, range: 14, lv: 4, aim: { t: 'self', r: 14 }, d: 'ปล่อยฝูงเหล็กใน 10 ดอก บินไล่ตามฮีโร่ศัตรูในระยะไกลเอง ดอกสุดท้ายทำให้มึน', cast(u) { const col = C('hornet'), list = () => enemiesNear(u, 14).filter(t => t.kind !== 'tower'); if (!list().length) { if (human(u)) say(u, 'banner', 'ไม่มีศัตรูในระยะ', '#ffd25a', 900); return false; } u.actor.play('skill', true); Snd.play('ult', 0.7, 1.3, u); groundFx('circle', u.x, u.z, 6, col, 0.8, 1.4);
      ticks(10, 150, k => { if (u.dead) return; const ts = list(), t = ts.filter(x => x.kind === 'hero')[k % Math.max(1, ts.filter(x => x.kind === 'hero').length)] || ts[0]; if (!t) return; Snd.play('@energy_shot', 0.35, 1.5 + k * 0.03, u);
        shot(u, t, { tex: 'spear', tint: col, size: 0.75, speed: 24, color: col, arc: 1.4 + (k % 3) * 0.5, onHit: x => { if (isDead(x)) return; damage(u, x, 34 + 0.3 * u.atk, { big: k === 9 }); pop('impact', x.x, th(x.x, x.z) + 1.4, x.z, 1.8, col, 0.2); if (k === 9) stunH(x, 0.8); } }); }); } },
  ],
  mushroom: [
    { cd: 5.5, range: 9, aim: { t: 'pt', range: 9, r: 3 }, d: 'โยนสปอร์ 3 ลูกโค้งลงจุดที่เล็ง ทิ้งหมอกสปอร์ 2 วิ ศัตรูในหมอกช้าลง', cast(u, dir, tgt, pt) { const c = clampPt(u, aimPt(u, dir, tgt, pt, 9), 9), col = C('mushroom'); u.actor.play('skill', true); u.atkLock = G.time + 0.3; Snd.play('@poison', 0.55, 1.2, u); G.danger.push({ x: c.x, z: c.z, r: 3.4, until: G.time + 0.8, team: u.team });
      ticks(3, 130, k => { const p = { x: c.x + Math.cos(k * 2.1) * 1.1, z: c.z + Math.sin(k * 2.1) * 1.1 }; falling(p.x, p.z, col, 'ball', 0.9, 9, 300, () => { pop('smoke', p.x, th(p.x, p.z) + 1, p.z, 3.4, col, 0.5, { op: 0.7 }); pop('shock', p.x, th(p.x, p.z) + 0.8, p.z, 2.6, col, 0.3); Snd.play('pop', 0.45, 0.9, p); for (const t of enemiesAt(u, p, 2.2)) damage(u, t, 48 + 0.36 * u.atk, { big: k === 2 }); }); });
      later(() => zone(u, c, 3, 2, col, () => { for (const t of enemiesAt(u, c, 3)) t.slow = G.time + 0.8; }, { pop: 'smoke', op: 0.18 }), 500); } },
    { cd: 14, range: 8, aim: { t: 'pt', range: 8, r: 3.6 }, d: 'ปลูกวงสปอร์ฟื้นฟู 4 วิ เพื่อนในวงฟื้นเลือดต่อเนื่อง ศัตรูในวงช้าลง', cast(u, dir, tgt, pt) { const c = pt ? clampPt(u, pt, 8) : { x: u.x, z: u.z }, col = 0x8fff9a; u.actor.play('buff', true); u.atkLock = G.time + 0.3; Snd.play('@heal', 0.6, 1, u); groundFx('circle', c.x, c.z, 8, col, 4, 1.03, 0.7);
      zone(u, c, 3.6, 4, col, () => { for (const a of allies(u, c, 3.6)) healU(a, 22 + 5 * u.lv + 0.02 * a.maxHp); for (const t of enemiesAt(u, c, 3.6)) t.slow = G.time + 0.8; }, { safe: true, pop: 'heal', op: 0.22 }); } },
    { cd: 44, range: 10, lv: 4, aim: { t: 'pt', range: 10, r: 5.2 }, d: 'ฝนสปอร์ยักษ์ตกเป็นวงกว้าง 3 วิ ศัตรูโดนต่อเนื่องและหลับ (มึน) 1.2 วิตอนจบ เพื่อนในวงฟื้นเลือด', cast(u, dir, tgt, pt) { const c = clampPt(u, aimPt(u, dir, tgt, pt, 10), 10), col = C('mushroom'); u.actor.play('skill', true); Snd.play('ult', 0.7, 0.9, u); groundFx('circle', c.x, c.z, 11, col, 3.2, 1.04, 0.7);
      zone(u, c, 5.2, 3, col, k => { for (let j = 0; j < 3; j++) { const p = { x: c.x + rnd(-4, 4), z: c.z + rnd(-4, 4) }; falling(p.x, p.z, col, 'ball', 0.8, 10, 260, () => pop('smoke', p.x, th(p.x, p.z) + 0.9, p.z, 2.6, col, 0.4, { op: 0.6 })); }
        for (const t of enemiesAt(u, c, 5.2)) { damage(u, t, 42 + 0.3 * u.atk, { big: k === 5 }); t.slow = G.time + 0.8; if (k === 5) stunH(t, 1.2); } for (const a of allies(u, c, 5.2)) healU(a, 18 + 4 * u.lv); }); } },
  ],
  cobra: [
    { cd: 6, range: 8, reach: 8, aim: { t: 'dir', len: 8, w: 1.8 }, d: 'พ่นกรดเป็นแนวยาว ทิ้งแอ่งกรดบนพื้น 3 วิ ใครยืนในแอ่งโดนกัดต่อเนื่อง', cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.35; Snd.play('@hiss', 0.6, 1, u); const col = C('cobra'), o = { x: u.x, z: u.z };
      dirShot(u, dir, { tex: 'ball', tint: col, size: 0.9, speed: 24, range: 8, w: 1.6, pierce: true, dmg: 80 + 0.6 * u.atk, color: col });
      for (const f of [0.3, 0.62, 0.94]) { const c = { x: o.x + dir[0] * 8 * f, z: o.z + dir[1] * 8 * f }; later(() => zone(u, c, 1.7, 3, col, () => { for (const t of enemiesAt(u, c, 1.7)) { damage(u, t, 15 + 0.1 * u.atk); t.slow = G.time + 0.6; } }, { pop: 'smoke', op: 0.3 }), 120 + f * 260); } } },
    { cd: 13, range: 7.5, aim: { t: 'tgt', range: 7.5, r: 2.4, noTower: true }, d: 'ผูกสายดูดพลังกับศัตรู 3 วิ: ดูดเลือดเป้ามาฟื้นตัวเองทุกครึ่งวิ ถ้าเป้าหนีไกลเกินสายจะขาด', cast(u, dir, tgt, pt) { const t = tgt && !isDead(tgt) && tgt.kind !== 'tower' && dist(u, tgt) < 8.5 ? tgt : pt ? null : pickTarget(u, 7.5, true, 6, false, true);
      if (!t) { if (human(u)) say(u, 'banner', 'ไม่มีศัตรูตรงจุดที่เล็ง', '#ffd25a', 900); return false; } const col = C('cobra'); u.actor.play('skill', true); Snd.play('@dark_pulse', 0.55, 1.2, u); let on = true;
      ticks(6, 500, () => { if (!on || u.dead || isDead(t) || dist(u, t) > 10) { on = false; return; } const L = dist(u, t), d = norm(t.x - u.x, t.z - u.z), v = 26 + 0.22 * u.atk; lineFx(u.x, u.z, d, L, col, 1.1, 'spark', Math.max(3, Math.ceil(L / 1.6))); damage(u, t, v); t.slow = G.time + 0.6; healU(u, v * 0.9); }); } },
    { cd: 38, range: 10, lv: 4, aim: { t: 'dir', len: 10, w: 1.8 }, d: 'พุ่งหางเป็นตะขอไปข้างหน้า ฮีโร่คนแรกที่โดนถูกดึงเข้ามาหาตัว มึน 1.5 วิ และติดพิษแรง', cast(u, dir) { u.actor.play('skill', true); Snd.play('@whip', 0.7, 0.9, u); const col = C('cobra'); let got = false;
      dirShot(u, dir, { tex: 'darkorb', tint: col, size: 1.2, speed: 30, range: 10, w: 1.5, pierce: true, dmg: 0, hit: { has: t => got || t.kind !== 'hero', add() { } }, color: col, onHitU: t => { if (got) return; got = true; const L = dist(u, t); lineFx(u.x, u.z, norm(t.x - u.x, t.z - u.z), L, col, 1.6, 'smoke'); shove(t, u.x - t.x, u.z - t.z, Math.max(0, L - 1.8)); stunH(t, 1.5); damage(u, t, 90 + 0.6 * u.atk, { big: true }); dot(u, t, 170 + 1.1 * u.atk, 3, col, 'smoke'); pop('impact', t.x, th(t.x, t.z) + 1.4, t.z, 3.4, col, 0.3); Snd.play('@poison', 0.6, 1, u); shake(0.25); } }); } },
  ],
  glacier: [
    { cd: 5.5, range: 9, reach: 9, aim: { t: 'dir', len: 9, w: 3.4 }, d: 'ยิงเศษน้ำแข็ง 3 ลูกแผ่ออก โดนแล้วช้า ศัตรูที่โดน 2 ลูกขึ้นไปถูกแช่แข็ง 1 วิ', cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.3; Snd.play('@ice_shard', 0.6, 1, u); const col = C('glacier'), n = new Map();
      for (const k of [-1, 0, 1]) dirShot(u, rot(dir, k * 0.13), { tex: 'glyph', tint: col, size: 0.9, speed: 26, range: 9, w: 1.1, dmg: 52 + 0.42 * u.atk, color: col, muz: true, onHitU: t => { t.slow = G.time + 1.5; const c = (n.get(t) || 0) + 1; n.set(t, c); if (c === 2) { stunH(t, 1); pop('shock', t.x, th(t.x, t.z) + 1.2, t.z, 3, 0xffffff, 0.4); Snd.play('@ice_freeze', 0.55, 1, t); } } }); } },
    { cd: 13, range: 0, aim: { t: 'self', r: 5 }, d: 'เกราะน้ำแข็งให้ตัวเองและเพื่อนใกล้ตัว 3 วิ เมื่อหมดเวลาเกราะแตกเป็นคลื่นหนาว ศัตรูรอบตัวช้าลงและโดนดาเมจ', cast(u) { const col = C('glacier'); u.actor.play('buff', true); u.atkLock = G.time + 0.3; Snd.play('@shield_up', 0.6, 1.2, u); groundFx('circle', u.x, u.z, 6, col, 0.8, 1.3);
      for (const a of allies(u, u, 5)) { a.shield = Math.max(a.shield > 0 && a.shieldT > G.time ? a.shield : 0, 150 + 32 * u.lv); a.shieldT = G.time + 3; pop('shock', a.x, th(a.x, a.z) + 1.6, a.z, 3.2, col, 0.4); }
      later(() => { if (u.dead) return; groundFx('shock', u.x, u.z, 11, col, 0.5, 1.3); Snd.play('@ice_freeze', 0.6, 0.9, u); for (const t of enemiesNear(u, 5)) { damage(u, t, 70 + 0.5 * u.atk, { big: true }); t.slow = G.time + 2; } }, 3000); } },
    { cd: 42, range: 6, lv: 4, aim: { t: 'self', r: 6 }, d: 'เรียกพายุหิมะรอบตัว 3 วิ ศัตรูในวงโดนต่อเนื่องและช้าลง จังหวะสุดท้ายแช่แข็งทุกคนในวง 1.5 วิ', cast(u) { const col = C('glacier'); u.actor.play('skill', true); Snd.play('ult', 0.7, 1.2, u); groundFx('circle', u.x, u.z, 12.5, col, 3.1, 1.03, 0.7); u.guardT = Math.max(u.guardT || 0, G.time + 3);
      ticks(6, 500, k => { if (u.dead) return; const c = { x: u.x, z: u.z }; for (let j = 0; j < 4; j++) { const a = rnd(0, 6.28), r = rnd(1, 5.6); falling(c.x + Math.cos(a) * r, c.z + Math.sin(a) * r, col, 'glyph', 0.8, 9, 240, () => { }); } pop('shock', c.x, th(c.x, c.z) + 1, c.z, 9, col, 0.5, { op: 0.4 }); Snd.play('@ice_shard', 0.4, 0.9 + k * 0.04, u);
        for (const t of enemiesNear(u, 6)) { damage(u, t, 44 + 0.3 * u.atk, { big: k === 5 }); t.slow = G.time + 1; if (k === 5) { stunH(t, 1.5); pop('shock', t.x, th(t.x, t.z) + 1.2, t.z, 3.4, 0xffffff, 0.5); } } if (k === 5) { shake(0.3); Snd.play('@ice_freeze', 0.7, 0.85, u); } }); } },
  ],
  golem: [
    { cd: 7, range: 8, reach: 8, aim: { t: 'dir', len: 8, w: 2.4 }, d: 'ทุบพื้น รากไม้พุ่งขึ้นเป็นแนว 4 จุดไล่ไปข้างหน้า ศัตรูที่โดนลอยขึ้น มึน 0.6 วิ', cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.45; Snd.play('@hammer', 0.6, 0.9, u); const col = C('golem'), o = { x: u.x, z: u.z }, done = new Set();
      ticks(4, 130, k => { const c = { x: o.x + dir[0] * (2 + k * 2), z: o.z + dir[1] * (2 + k * 2) }; groundFx('shock', c.x, c.z, 4.6, col, 0.4, 1.3); pop('dust', c.x, th(c.x, c.z) + 0.8, c.z, 3, 0xffffff, 0.5, { op: 0.7 }); pop('impact', c.x, th(c.x, c.z) + 1.2, c.z, 2.6, col, 0.3, { rise: 3 }); Snd.play('@quake', 0.4, 1.2 + k * 0.1, c); if (k === 0) shake(0.2);
        for (const t of enemiesAt(u, c, 1.9)) if (!done.has(t)) { done.add(t); damage(u, t, 85 + 0.55 * u.atk + 0.03 * u.maxHp, { big: true }); stunH(t, 0.6); t.slow = G.time + 1.5; } }); } },
    { cd: 14, range: 0, aim: { t: 'self', r: 6.5 }, d: 'เปลือกไม้เหล็ก 4 วิ: ได้เกราะ โดนดาเมจน้อยลง ฟื้นเลือดต่อเนื่อง และยั่วศัตรูรอบตัวให้มาตีตัวเอง', cast(u) { const col = C('golem'); u.actor.play('buff', true); u.atkLock = G.time + 0.3; u.shield = 180 + 40 * u.lv; u.shieldT = G.time + 4; u.guardT = G.time + 4; Snd.play('@shield_up', 0.6, 0.8, u); groundFx('circle', u.x, u.z, 5.5, col, 0.8, 1.3);
      for (const t of enemiesNear(u, 6.5)) { if (t.kind === 'hero' && !human(t)) { t.taunt = { by: u, until: G.time + 1.6 }; t.target = u; t.mode = 'fight'; } else if (t.kind === 'minion') t.target = u; }
      ticks(8, 500, () => { if (!u.dead) healU(u, 0.012 * u.maxHp + 6); }); } },
    { cd: 44, range: 11, lv: 4, aim: { t: 'pt', range: 11, r: 4.6 }, d: 'กระโดดไกลลงจุดที่เล็ง แผ่นดินถล่ม ศัตรูรอบจุดลงมึน 1.2 วิ แล้วเถาวัลย์งอกค้างพื้น 3 วิ รัดให้ช้ามาก', cast(u, dir, tgt, pt) { const c = clampPt(u, aimPt(u, dir, tgt, pt, 11), 11), col = C('golem'); if (Math.hypot(c.x - u.x, c.z - u.z) < 0.5) return false; u.actor.play('skill', true); Snd.play('ult', 0.7, 0.8, u); u.guardT = Math.max(u.guardT || 0, G.time + 1.6);
      diskFx(c.x, c.z, 4.6, col, 0.6, 0.3); G.danger.push({ x: c.x, z: c.z, r: 5, until: G.time + 0.7, team: u.team });
      leap(u, c, 0.55, () => { groundFx('shock', u.x, u.z, 13, col, 0.6, 1.4); pop('boom', u.x, th(u.x, u.z) + 1, u.z, 6, col, 0.45); pop('dust', u.x, th(u.x, u.z) + 0.8, u.z, 8, 0xffffff, 0.8, { op: 0.7 }); shake(0.45); Snd.play('bigboom', 0.7, 0.8, u); Snd.play('@quake', 0.6, 0.9, u); const p = { x: u.x, z: u.z };
        for (const t of enemiesNear(u, 4.6)) { damage(u, t, 150 + 0.8 * u.atk + 0.05 * u.maxHp, { big: true }); stunH(t, 1.2); }
        zone(u, p, 4.6, 3, col, () => { for (const t of enemiesAt(u, p, 4.6)) { damage(u, t, 18 + 0.1 * u.atk); t.slow = G.time + 0.8; } }, { pop: 'dust', op: 0.2 }); }); } },
  ],
  boneknight: [
    { cd: 6.5, range: 4.6, reach: 4.6, aim: { t: 'cone', r: 4.6, a: 1.25 }, d: 'ฟันกวาดเป็นวงกว้าง เกี่ยวศัตรูเข้ามาใกล้ตัวและทำให้ช้า', cast(u, dir) { u.actor.play('attack', true); u.atkLock = G.time + 0.4; Snd.play('@blade', 0.6, 0.85, u); const col = C('boneknight');
      later(() => { if (u.dead) return; arcFx(u.x, u.z, Math.atan2(-dir[1], dir[0]), 4.6, col, 2.5, 0.26); slashFx(u.x, u.z, dir[0], dir[1], 5.4, col, 0.22);
        for (const t of enemiesNear(u, 4.6)) if (inCone(u, t, dir, 1.25)) { damage(u, t, 95 + 0.7 * u.atk, { big: true }); t.slow = G.time + 1.6; shove(t, u.x - t.x, u.z - t.z, Math.max(0, Math.min(1.8, dist(u, t) - 1.6))); } }, 130); } },
    { cd: 13, range: 4, aim: { t: 'cone', r: 4, a: 0.9 }, d: 'ตั้งโล่กระดูก 2 วิ โดนดาเมจน้อยลงและได้เกราะ แล้วกระแทกโล่ไปข้างหน้า ศัตรูกระเด็นถอยและมึน 1 วิ', cast(u, dir) { const col = C('boneknight'); u.actor.play('buff', true); u.shield = 160 + 36 * u.lv; u.shieldT = G.time + 3; u.guardT = G.time + 2.2; Snd.play('@shield_up', 0.6, 0.9, u); pop('shock', u.x, th(u.x, u.z) + 1.6, u.z, 4, col, 0.5);
      later(() => { if (u.dead) return; const d = u.aimT > G.time - 2.4 && !human(u) ? dir : [u.face * Math.abs(dir[0]) || dir[0], dir[1]]; u.actor.play('attack', true); arcFx(u.x, u.z, Math.atan2(-d[1], d[0]), 4, col, 1.8, 0.25); pop('impact', u.x + d[0] * 2, th(u.x, u.z) + 1.4, u.z + d[1] * 2, 3.6, col, 0.3); Snd.play('@metal_clang', 0.65, 0.9, u); shake(0.2);
        for (const t of enemiesNear(u, 4)) if (inCone(u, t, d, 0.9)) { damage(u, t, 90 + 0.6 * u.atk + 0.03 * u.maxHp, { big: true }); stunH(t, 1); shove(t, t.x - u.x, t.z - u.z, 2.2); } }, 2000); } },
    { cd: 42, range: 9, lv: 4, aim: { t: 'dir', len: 9, w: 2.6 }, d: 'บุกทะลวงเป็นแนวยาว แล้วหนามกระดูกผุดจากพื้นเป็นวงรอบจุดจบ ขังศัตรูในวงให้มึน 1.3 วิ', cast(u, dir) { const col = C('boneknight'), L = 9, T = 0.42; u.actor.play('skill', true); Snd.play('ult', 0.7, 0.75, u); Snd.play('@charge_run', 0.5, 0.9, u); u.guardT = Math.max(u.guardT || 0, G.time + 1.5);
      u.dash = { vx: dir[0] * L / T, vz: dir[1] * L / T, t: T, hit: new Set(), dmg: 100 + 0.7 * u.atk, end: () => { const p = { x: u.x, z: u.z }; groundFx('shock', p.x, p.z, 11, col, 0.5, 1.4); shake(0.35); Snd.play('boom', 0.7, 0.8, u);
        for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, x = p.x + Math.cos(a) * 3.6, z = p.z + Math.sin(a) * 3.6; later(() => { falling(x, z, col, 'spear', 1.3, -0.2, 60, () => { }); pop('impact', x, th(x, z) + 1.2, z, 2.4, col, 0.4, { rise: 2.5 }); }, k * 30); }
        later(() => { Snd.play('@dark_hit', 0.6, 0.8, p); for (const t of enemiesAt(u, p, 4.2)) { damage(u, t, 130 + 0.8 * u.atk + 0.04 * u.maxHp, { big: true }); stunH(t, 1.3); } }, 320); } }; } },
  ],
  });
  Object.assign(SK_UPK, { shark: 'emp', saber: 'emp', mushroom: 'heal', cobra: 'heal', glacier: 'shield', golem: 'shield', boneknight: 'shield' }); for (const k of ['embermaw', 'coral', 'hornet']) delete SK_UPK[k];
}
function blinkTo(u, x, z) { const ox = u.x, oz = u.z; for (let f = 1; f >= 0; f -= 0.1) { const nx = ox + (x - ox) * f, nz = oz + (z - oz) * f; if (walkable(nx, nz)) { u.x = nx; u.z = nz; break; } } u.dash = null; if (u.recall) cancelRecall(u); }
function hidden(t, from) {
  if (NET.client) return from === G.hero && !!t.netHid;   // เครื่องเพื่อน: หัวหน้าห้องบอกว่าใครมองไม่เห็น   // ล่องหน: มองไม่เห็นถ้าไม่เข้ามาใกล้ · พุ่มหญ้า: ศัตรูมองไม่เห็นถ้าทีมเขาไม่มีใครอยู่พุ่มเดียวกัน/ใกล้ (ป้อมมองเห็นเสมอ)
  const scan = () => G.heroes.some(h => h.team === from.team && !h.dead && h.st?.scan && dist(h, t) < 6.5);   // แว่นสแกน: เห็นในระยะ 6.5
  if (t.stealth > G.time && (!from || (dist(t, from) > 2.3 && !scan()))) return true;
  return !!from && from.kind !== 'tower' && from.kind !== 'core' && t.kind === 'hero' && t.bush >= 0 && G.time > (t.revealT || 0) && !G.heroes.some(h => h.team === from.team && !h.dead && (h.bush === t.bush || dist(h, t) < (h.st?.scan ? 6.5 : 2.3))); }   // ล่องหน: มองไม่เห็นถ้าไม่เข้ามาใกล้
function enemiesNear(u, r) { return G.units.filter(t => t.alive && t.team !== u.team && !(t.kind === 'hero' && t.dead) && dist(u, t) < r + t.r && !guarded(t)).sort((a, b) => (a.kind === 'hero' ? -1 : 0) - (b.kind === 'hero' ? -1 : 0) || dist(u, a) - dist(u, b)); }
function enemiesAt(u, c, r) { return G.units.filter(t => t.alive && t.team !== u.team && !(t.kind === 'hero' && t.dead) && dist(c, t) < r + t.r && !guarded(t)); }
function lead(u, t, time) { const k = (u.prof?.aim ?? 1); return { x: t.x + (t.vx || 0) * time * k, z: t.z + (t.vz || 0) * time * k }; }   // เล็งดักทางตามความเร็วเป้า
function skillReady(u, i) { const s = SK(u, i); return !u.dead && u.lv >= (s.lv || (i === 1 ? 2 : 1)) && u.skCd[i] <= 0 && u.stun < G.time; }
function castSkill(u, i, dir, tgt, pt) {
  if (NET.client) return NET.cCast(u, i, dir, tgt, pt);
  if (!skillReady(u, i)) return false; const s = SK(u, i);
  if (!dir && u.kit === 'marksman' && i === 1) { const t = pickTarget(u, 9, true); dir = t ? norm(u.x - t.x, u.z - t.z) : [u.face, 0]; }
  if (!dir) { const t = tgt || pickTarget(u, Math.max(s.range, 6) * 1.2, true); const aim = t ? (u.kit === 'marksman' && i === 0 && !human(u) ? lead(u, t, dist(u, t) / 34) : t) : null; dir = aim ? norm(aim.x - u.x, aim.z - u.z) : [u.face, 0]; tgt = tgt || t; }
  if (!human(u) && s.reach && tgt && dist(u, tgt) > s.reach + (tgt.r || 0)) return false;   // บอทไม่ปล่อยสกิลระยะสั้นใส่เป้าไกล
  if (dir[0]) u.face = dir[0] > 0 ? 1 : -1; u.aimX = dir[0]; u.aimZ = dir[1]; u.aimT = G.time; if (!(u.kit === 'assassin' && i === 1)) u.stealth = 0; u.revealT = G.time + 1.2;
  u.lastSk = i; const rk = (u.skR?.[i] || 1) - 1, snap = rk > 0 ? G.heroes.filter(a => a.team === u.team && !a.dead).map(a => [a, a.shield > 0 && a.shieldT > G.time ? a.shield : 0, a.hp]) : null, emp0 = u.emp;
  if (s.cast(u, dir, tgt, pt) === false) return false; castAura(u, i);
  if (snap) { const m = 1 + rk * (i === 2 ? 0.25 : 0.15); for (const [a, s0, h0] of snap) { if (a.shield > s0 && a.shieldT > G.time) a.shield = s0 + (a.shield - s0) * m; if (a.hp > h0) a.hp = Math.min(a.maxHp, h0 + (a.hp - h0) * m); } }   // ขั้นสกิลเพิ่มโล่และการฟื้นเลือด
  if (u.emp > emp0 && u.emp > G.time) u.empK = 1.8 * (1 + 0.1 * rk);   // ขั้นสกิลเพิ่มพลังตีครั้งถัดไป
  Snd.play(HFX[u.def?.id]?.s?.[i], i === 2 ? 0.7 : 0.55, 1, u);   // ชั้นเสียงธาตุของฮีโร่
  if (i === 2) cutIn(u, u.def.sk ? u.def.sk[2] : 'ไม้ตาย'); else voice(u, 'atk');
  u.skCd[i] = s.cd * (1 - Math.min(0.45, u.st?.cdr || 0)) * skCdMul(u, i) * (u.ice > G.time ? 0.75 : 1); if (u.recall) cancelRecall(u); return true;
}
function flash(u, dir) {
  if (NET.client) return NET.cFlash(u, dir);
  if (u.dead || (u.flashCd || 0) > G.time || u.stun > G.time) return false; dir = dir || [u.face, 0];
  pop('spark', u.x, terrainH(u.x, u.z) + 1.6, u.z, 3, 0x9fe8ff, 0.3); burst(u.x, 1.4, u.z, 0x9fe8ff, 12, 6, 0.6);
  const ox = u.x, oz = u.z; for (let s = 6.5; s >= 1; s -= 0.5) { const nx = ox + dir[0] * s, nz = oz + dir[1] * s; if (walkable(nx, nz)) { u.x = nx; u.z = nz; break; } }
  u.dash = null; if (dir[0]) u.face = dir[0] > 0 ? 1 : -1;
  groundFx('shock', u.x, u.z, 4, 0x9fe8ff, 0.4, 1.6); pop('spark', u.x, terrainH(u.x, u.z) + 1.6, u.z, 3.2, 0xffffff, 0.35); u.flashCd = G.time + 28; Snd.play('@blink', 0.7, 1, u); if (u.recall) cancelRecall(u); return true;
}
function later(fn, ms) { G.timers.push({ t: G.time + ms / 1000, fn }); }   // ตั้งเวลาด้วยนาฬิกาเกม
function norm(x, z) { const L = Math.hypot(x, z) || 1; return [x / L, z / L]; }
function pickTarget(u, r, heroFirst, hw = 6, noNeut, noStruct) {
  let best = null, bd = 1e9;
  for (const t of G.units) { if (!t.alive || t.team === u.team || (t.kind === 'hero' && t.dead) || guarded(t) || (noNeut && t.kind === 'neutral') || (noStruct && (t.kind === 'tower' || t.kind === 'core')) || hidden(t, u)) continue; const d = dist(u, t) - t.r; if (d > r) continue; const score = d - (heroFirst && t.kind === 'hero' ? hw : 0) + (t.kind === 'core' || t.kind === 'tower' ? 2 : 0) + (t.kind === 'neutral' ? 3 : 0); if (score < bd) { bd = score; best = t; } }
  return best;
}

// ───────────────────────── การเคลื่อนที่ ─────────────────────────
function moveUnit(u, dx, dz, spd, dt, free) {
  const L = Math.hypot(dx, dz); if (L < 1e-4) return false; const s = spd * dt * (u.slow > G.time ? 0.6 : 1), nx = u.x + dx / L * s, nz = u.z + dz / L * s;
  if (Math.abs(dx) > 0.05) u.face = dx > 0 ? 1 : -1;
  if (free || walkable(nx, nz)) { u.x = nx; u.z = nz; return true; }
  if (walkable(nx, u.z)) { u.x = nx; return true; } if (walkable(u.x, nz)) { u.z = nz; return true; }
  // ติดสิ่งกีดขวาง: ไถลตามแนวตั้งฉาก
  const px = -dz / L, pz = dx / L, sd = (u.id % 2 ? 1 : -1); if (walkable(u.x + px * s * sd, u.z + pz * s * sd)) { u.x += px * s * sd; u.z += pz * s * sd; return true; }
  return false;
}
// ───── ทางเดินบอท: ตารางช่องละ 1 หน่วย (ขยายสิ่งกีดขวางเท่าตัวฮีโร่) › ทางตรงไม่ติด = เดินตรง, ติด = A* แล้วตัดมุมให้สั้น ─────
let NAV = null;
function navBuild() { const ox = -(M.XB || FOUNT_X + 3), oz = -M.D, W = Math.ceil(-ox * 2) + 1, H = Math.ceil(M.D * 2) + 1, g = new Uint8Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const x = ox + i, z = oz + j; let ok = walkable(x, z); if (ok) for (const o of G.obstacles) { const rr = o.st ? o.r + 0.6 : o.r + 0.95; if ((x - o.x) ** 2 + (z - o.z) ** 2 < rr * rr) { ok = false; break; } } g[j * W + i] = ok ? 1 : 0; }
  NAV = { ox, oz, W, H, g }; }
function navCell(x, z) { const N = NAV, i = Math.round(x - N.ox), j = Math.round(z - N.oz); return i < 0 || j < 0 || i >= N.W || j >= N.H ? -1 : j * N.W + i; }
function navOpen(x, z) { const c = navCell(x, z); return c >= 0 && NAV.g[c] === 1; }
function navClear(ax, az, bx, bz) { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.5); for (let k = 1; k <= n; k++) { const f = k / n; if (!navOpen(ax + (bx - ax) * f, az + (bz - az) * f)) return false; } return true; }
function navNear(c) { const N = NAV; if (c < 0) return -1; if (N.g[c]) return c; const ci = c % N.W, cj = (c / N.W) | 0;
  for (let r = 1; r <= 6; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue; const i = ci + di, j = cj + dj; if (i >= 0 && j >= 0 && i < N.W && j < N.H && N.g[j * N.W + i]) return j * N.W + i; }
  return -1; }
function navFind(ax, az, bx, bz) {
  const N = NAV, W = N.W, n = W * N.H, s = navNear(navCell(ax, az)), e = navNear(navCell(bx, bz)); if (s < 0 || e < 0) return null;
  const gs = new Float32Array(n).fill(1e9), from = new Int32Array(n).fill(-1), done = new Uint8Array(n), ei = e % W, ej = (e / W) | 0, heap = [];
  const hf = c => { const dx = Math.abs(c % W - ei), dz = Math.abs(((c / W) | 0) - ej); return Math.max(dx, dz) + 0.414 * Math.min(dx, dz); };
  const push = (f, c) => { heap.push([f, c]); let k = heap.length - 1; while (k) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const l = k * 2 + 1, r = l + 1; let m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
  gs[s] = 0; push(hf(s), s); let it = 0;
  while (heap.length && it++ < 30000) { const [, c] = pop(); if (done[c]) continue; done[c] = 1; if (c === e) break; const ci = c % W, cj = (c / W) | 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const i = ci + di, j = cj + dj; if (i < 0 || j < 0 || i >= W || j >= N.H) continue; const nc = j * W + i; if (!N.g[nc] || done[nc]) continue;
      if (di && dj && (!N.g[cj * W + i] || !N.g[j * W + ci])) continue;   // ไม่ตัดมุมสิ่งกีดขวาง
      const ng = gs[c] + (di && dj ? 1.414 : 1); if (ng < gs[nc]) { gs[nc] = ng; from[nc] = c; push(ng + hf(nc), nc); } } }
  if (!done[e]) return null;
  const pts = []; for (let c = e; c !== s && c >= 0; c = from[c]) pts.push({ x: N.ox + c % W, z: N.oz + ((c / W) | 0) }); pts.reverse();
  if (navOpen(bx, bz) && pts.length) pts[pts.length - 1] = { x: bx, z: bz };
  return { pts, gx: bx, gz: bz, t: G.time };
}
function botMove(u, gx, gz, spd, dt) {   // บอทเดินไปจุดหมาย: อ้อมขอนไม้/หิน และหาทางใหม่เมื่อยืนติดที่เดิม
  if (!NAV) navBuild();
  if (!navOpen(gx, gz)) { const L = Math.hypot(u.x - gx, u.z - gz); for (let k = 0.5; k < Math.min(L, 6); k += 0.5) { const x = gx + (u.x - gx) * k / L, z = gz + (u.z - gz) * k / L; if (navOpen(x, z)) { gx = x; gz = z; break; } } }   // จุดหมายในสิ่งกีดขวาง › ถอยมาทางบอท
  if (!u.wd || G.time - u.wdLast > 0.25) u.wd = { x: u.x, z: u.z, t: G.time }; u.wdLast = G.time;
  if (G.time - u.wd.t > 1) { if (Math.hypot(u.x - u.wd.x, u.z - u.wd.z) < 0.7) { u.navForce = G.time + 2.5; u.path = null; u.navStuck = (u.navStuck || 0) + 1; } u.wd = { x: u.x, z: u.z, t: G.time }; }
  let tx = gx, tz = gz;
  if (u.navForce > G.time || !navClear(u.x, u.z, gx, gz)) {
    const P = u.path; if (!P || G.time > P.t + 0.8 || Math.hypot(P.gx - gx, P.gz - gz) > 2.5) u.path = navFind(u.x, u.z, gx, gz);
    const p = u.path; if (p && p.pts.length) { while (p.pts.length > 1 && (Math.hypot(p.pts[0].x - u.x, p.pts[0].z - u.z) < 0.6 || navClear(u.x, u.z, p.pts[1].x, p.pts[1].z))) p.pts.shift(); tx = p.pts[0].x; tz = p.pts[0].z; }
  } else u.path = null;
  return moveUnit(u, tx - u.x, tz - u.z, spd, dt);
}
function collide(u) {
  const ox = u.x, oz = u.z;
  for (const o of G.units) {
    if (o === u || !o.alive || (o.kind === 'hero' && o.dead) || o.kind === 'tower' || o.kind === 'core') continue;
    if ((u.kind === 'hero') !== (o.kind === 'hero')) continue;
    const dx = u.x - o.x, dz = u.z - o.z, d = Math.hypot(dx, dz), m = u.r + o.r * 0.8;
    if (d < m && d > 1e-4) { const p = (m - d) * 0.5; u.x += dx / d * p; u.z += dz / d * p; }
  }
  for (const o of G.obstacles) { const dx = u.x - o.x, dz = u.z - o.z, d = Math.hypot(dx, dz), m = o.r + u.r * 0.6; if (d < m && d > 1e-4 && !(o.st && o.st.kind === 'core' && o.st.team === u.team)) { const zz = Math.abs(dz) < 0.5 ? dz + (dz >= 0 ? 0.5 : -0.5) : dz, dd = Math.hypot(dx, zz); u.x = o.x + dx / dd * m; u.z = o.z + zz / dd * m; } }
  if (u.kind !== 'neutral' && !walkable(u.x, u.z)) { if (walkable(ox, oz)) { u.x = ox; u.z = oz; } else { const f = fountain(u.team); moveUnit(u, f.x - u.x, f.z - u.z, 6, 0.05, true); } }
}

// ───────────────────────── AI ลูกน้อง / ป้อม ─────────────────────────
function minionThink(u, dt) {
  if (u.stun > G.time) return;
  u.cd -= dt;
  if (isDead(u.target) || dist(u, u.target) > 9) u.target = null;
  if (!u.target || (u.retarget = (u.retarget || 0) - dt) < 0) {
    u.retarget = 0.5; let best = null, bd = 1e9;
    for (const t of G.units) { if (!t.alive || t.team === u.team || t.kind === 'neutral' || (t.kind === 'hero' && t.dead) || guarded(t) || hidden(t, u)) continue; const d = dist(u, t) - t.r; if (d > 7.5) continue;
      const sc = d + (t.kind === 'hero' ? (t.lastHeroAtk > G.time - 2 ? -2 : 5) : 0) + (t.kind === 'tower' || t.kind === 'core' ? 3 : 0); if (sc < bd) { bd = sc; best = t; } }
    u.target = best;
  }
  const t = u.target;
  if (t) { const d = dist(u, t) - t.r; if (d > u.range) moveUnit(u, t.x - u.x, t.z - u.z, u.speed, dt); else if (u.cd <= 0) basicAttack(u, t); else u.face = t.x > u.x ? 1 : -1; return; }
  // เดินตามเลน: เป้าหมายคือจุดถัดไปบนเส้นทาง + ระยะห่างข้างของตัวเอง
  const l = LANES[u.lane], p = l.prog(u.team, u.x, u.z), q = l.pos(u.team, p + 4), dir = u.team === BLUE ? 1 : -1;
  let mx = q.x - q.dz * u.off * dir - u.x, mz = q.z + q.dx * u.off * dir - u.z; { const L = Math.hypot(mx, mz) || 1; mx /= L; mz /= L; }
  // ป้อม/ฐานขวางทาง: เลี้ยวอ้อมตามแนวสัมผัส (ไม่งั้นถูกดันออกตรง ๆ แล้วค้างหลังป้อม)
  { const p0 = l.pos(u.team, p); let vx = q.x - p0.x, vz = q.z - p0.z; const vl = Math.hypot(vx, vz) || 1; vx /= vl; vz /= vl;   // ทิศเดินตามเลน
    for (const s of G.towers) { if (!s.alive) continue; const ax = s.x - u.x, az = s.z - u.z, d = Math.hypot(ax, az), R = s.r + u.r + 1; if (d > R + 1.8 || d < 1e-3 || vx * ax + vz * az < -R * 0.45) continue;   // ป้อมอยู่ข้างหลังแล้ว = ผ่านแล้ว
      const lat = vx * az - vz * ax; if (!u.avS || Math.abs(lat) > 0.6) u.avS = Math.abs(lat) > 0.25 ? Math.sign(lat) : (u.off || (u.id % 2 ? 1 : -1)) > 0 ? 1 : -1;   // เลือกฝั่งอ้อมครั้งเดียว ไม่สลับไปมา
      const sd = u.avS, k = d < R ? 0.5 : -0.15; mx = az / d * sd - ax / d * k + vx * 0.35; mz = -ax / d * sd - az / d * k + vz * 0.35; break; } }
  moveUnit(u, mx, mz, u.speed, dt);
}
function towerThink(u, dt) {
  if (u.cd > 0) { u.cd -= dt; return; }
  const inR = t => t.alive && t.team !== u.team && t.kind !== 'neutral' && !(t.kind === 'hero' && t.dead) && !hidden(t) && dist(u, t) < u.range + t.r * 0.5;
  let t = u.target && inR(u.target) ? u.target : null;
  const ally = G.heroes.some(h => h.team === u.team && !h.dead && dist(h, u) < u.range + 3);
  const agg = ally && G.heroes.find(h => h.team !== u.team && inR(h) && h.lastHeroAtk > G.time - 2);
  if (agg) t = agg;
  if (!t) { let bd = 1e9; for (const o of G.units) if (inR(o)) { const sc = dist(u, o) + (o.kind === 'hero' ? 30 : 0); if (sc < bd) { bd = sc; t = o; } } }
  u.target = t; if (t) basicAttack(u, t);
}

// ───────────────────────── ฮีโร่ ─────────────────────────
const input = { mx: 0, mz: 0, atk: false, keys: new Set() };
const VIB_OK = MOBILE && 'vibrate' in navigator; let vibOn = save.get('vib', true);   // มือถือสั่น (iPhone ไม่รองรับ)
function buzz(p) { if (VIB_OK && vibOn) try { navigator.vibrate(p); } catch (e) { } }
function heroUpdate(u, dt) {
  u.bush = u.dead ? -1 : bushAt(u.x, u.z);
  if (u.player) {
    if (u.bush !== G.myBush) { for (const [i, op] of [[G.myBush, 1], [u.bush, 0.42]]) for (const sp of G.bushes[i]?.sp || []) { sp.material.opacity = op; sp.material.alphaTest = op < 1 ? 0.12 : 0.5; sp.material.needsUpdate = true; } G.myBush = u.bush; }   // พุ่มที่เรายืนอยู่จางลง ให้เห็นตัวเอง
    if (u.bush >= 0 && !G.bushTip) G.bushTip = tip('bush', '🌿 ซ่อนในพุ่มแล้ว ศัตรูมองไม่เห็นคุณ', 3200) || 1;
    const on = !u.dead && G.units.some(t => t.alive && (t.kind === 'tower' || t.kind === 'core') && t.target === u);
    if (on !== !!G.dangerOn) { G.dangerOn = on; $('#dangerV').classList.toggle('show', on); if (on) { buzz([40, 50, 40]); tip('tower', '⚠ ป้อมกำลังยิงคุณ! ถอยออกจากวงแดง', 3200); } }
    if (!u.dead && u.hp < u.maxHp * 0.25) { if (!u.lowB) { u.lowB = true; buzz([60, 80, 60]); } } else if (u.hp > u.maxHp * 0.4) u.lowB = false;
  }
  if (u.dead) { if (G.time >= u.dead) respawn(u); else return; }
  u.cd -= dt; for (let i = 0; i < 3; i++) u.skCd[i] = Math.max(0, u.skCd[i] - dt);
  u.hp = Math.min(u.maxHp, u.hp + u.maxHp * ((G.time - u.lastHurt > 5 ? 0.012 : 0.004) + (u.ice > G.time ? 0.015 : 0) + (u.st?.regen || 0)) * dt);
  const f = fountain(u.team);
  if (dist(u, f) < 8) u.hp = Math.min(u.maxHp, u.hp + u.maxHp * 0.14 * dt);
  const ef = fountain(u.foe); if (dist(u, ef) < 9 && (u.fountT || 0) < G.time) { u.fountT = G.time + 0.5; damage(null, u, u.maxHp * 0.25); pop('bolt', u.x, terrainH(u.x, u.z) + 2, u.z, 3, 0xffffff, 0.25); }
  if (u.stun > G.time) { u.actor.play('hurt'); return; }
  if (u.spin > G.time) { if ((u.spinTick -= dt) <= 0) { u.spinTick = 0.38; const a = G.time * 9; slashFx(u.x, u.z, Math.cos(a), Math.sin(a), 6, u.def.color, 0.3); slashFx(u.x, u.z, -Math.cos(a), -Math.sin(a), 6, 0xffe0a0, 0.3); Snd.play(hs(u, 'atk', 'swing2'), 0.35, 1, u);
      for (const t of enemiesNear(u, 4.6)) damage(u, t, 55 + 0.45 * u.atk); } }
  if (u.dash) { const d = u.dash; d.t -= dt; moveUnit(u, d.vx, d.vz, Math.hypot(d.vx, d.vz), dt); collide(u);
    if (d.hit) for (const t of enemiesNear(u, 1.6)) if (!d.hit.has(t)) { d.hit.add(t); damage(u, t, d.dmg, { big: true }); if (d.stun && t.kind === 'hero') t.stun = Math.max(t.stun || 0, G.time + d.stun); pop('impact', t.x, terrainH(t.x, t.z) + 1.5, t.z, 2.2, u.def.color, 0.22); }
    if (Math.random() < 0.7) { const g = fxSprite(u.def.color, 1.5, { op: 0.5 }); g.position.set(u.x, terrainH(u.x, u.z) + 1.5, u.z); addFx({ m: g, life: 0.25, grow: 0.4, op: 0.5 }); }
    if (d.t <= 0) { u.dash = null; if (d.end) d.end(); } u.actor.play(d.roll ? 'run' : 'skill'); return; }
  if (u.net && !u.inp && u.pending > 0) { u.pending--; botRank(u); }   // เพื่อนหลุด: บอทเล่นแทนและอัปสกิลให้
  if (u.player || (u.net && u.inp)) playerControl(u, dt); else heroAI(u, dt);
  if (u.recall) { u.recall -= dt; if (u.player) $('#recI').style.width = (100 * (1 - u.recall / 4)) + '%'; if (Math.random() < 0.4) { const m = fxSprite(0x7ad8ff, 0.6); m.position.set(u.x + rnd(-0.8, 0.8), terrainH(u.x, u.z) + 0.2, u.z + rnd(-0.5, 0.5)); addFx({ m, life: 0.6, vx: 0, vy: 4, vz: 0, g: 0, s0: 0.6 }); }
    if (u.recall <= 0) { u.recall = 0; { const sp = spawnPt(u.team, u.slot, 2); u.x = sp.x; u.z = sp.z; } groundFx('circle', u.x, u.z, 4, 0x7ad8ff, 0.6, 1.4); Snd.play('@blink', 0.5, 1, u); if (u.player) $('#recall').classList.add('hidden'); } }
  // ฝุ่นตอนวิ่ง
  if (u.actor.cur === 'run' && (u.dustT = (u.dustT || 0) - dt) <= 0) { u.dustT = 0.24; pop('dust', u.x - u.face * 0.5, terrainH(u.x, u.z) + 0.35, u.z + 0.2, 1.3, 0xffffff, 0.45, { op: 0.4, grow: 1.6, rot: 0 }); }
}
function respawn(u) { const f = fountain(u.team); u.dead = 0; u.hp = u.maxHp; { const sp = spawnPt(u.team, u.slot, 2); u.x = sp.x; u.z = sp.z; } u.actor.play('idle', true); groundFx('circle', u.x, u.z, 4.5, 0x9fffb0, 0.7, 1.3); u.mode = null; u.view = 'side'; u.stealth = 0; u.taunt = null; if (u.player) { $('#dead').classList.add('hidden'); closeModalIf('revive'); Snd.play('@respawn', 0.55); Vo.say('a_respawn', 1); } }
function startRecall(u) { if (u.dead || u.recall || dist(u, fountain(u.team)) < 7) return; if (NET.client) return NET.send({ t: 'rc' }); u.recall = 4; if (u.player) $('#recall').classList.remove('hidden'); Snd.play('@recall', 0.45, 1, u); }
function cancelRecall(u) { if (!u.recall) return; u.recall = 0; if (u.player) $('#recall').classList.add('hidden'); }

// ───── รอบ 20: เลือกเป้าของผู้เล่น (ล็อกเป้า › โหมดปุ่มลูกน้อง/ป้อม › ปกติ) + วงเป้า/วงระยะ + คิวสกิล ─────
function playerPick(u, r) {
  const lk = u.net ? u.inp?.lock : G.lock; if (lk && lk.alive && !isDead(lk) && !guarded(lk) && !hidden(lk, u) && dist(u, lk) - lk.r <= r) return lk;
  const m = (u.net ? u.inp : input)?.atkMode; if (!m) return pickTarget(u, r, true, 1.5);
  let best = null, bd = 1e9; for (const t of G.units) { if (!t.alive || t.team === u.team || guarded(t)) continue; if (!(m === 'minion' ? (t.kind === 'minion' || t.kind === 'neutral') : (t.kind === 'tower' || t.kind === 'core'))) continue; const d = dist(u, t) - t.r; if (d <= r && d < bd) { bd = d; best = t; } }
  return best;
}
let lockRing = null, atkRing = null;
function tickLock(dt) {
  const h = G.hero; if (!h) return;
  if (G.lock && (!G.lock.alive || isDead(G.lock) || dist(h, G.lock) > 24 || hidden(G.lock, h))) G.lock = null;
  if (!lockRing) { const mk = (a, c) => { const m = new THREE.Mesh(new THREE.RingGeometry(a, 1, 56), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; m.renderOrder = 9; return m; }; lockRing = mk(0.84, 0xff2a3a); atkRing = mk(0.975, 0xffffff); }
  if (lockRing.parent !== scene) { scene.add(lockRing); scene.add(atkRing); }
  const held = !!input.atk || (input.atkT || 0) > G.time, t = h.dead ? null : (G.lock || (held ? playerPick(h, h.range + 5) : null));
  lockRing.visible = !!t; if (t) { const r = (t.r || 0.8) + 0.75; lockRing.position.set(t.x, terrainH(t.x, t.z) + 0.16, t.z); lockRing.scale.setScalar(r * (1 + 0.07 * Math.sin(G.time * 8))); lockRing.rotation.z = G.time * 1.5; lockRing.material.opacity = G.lock ? 0.9 : 0.55; lockRing.material.color.set(G.lock ? 0xff2a3a : 0xffd25a); }
  atkRing.material.opacity += ((held && !h.dead ? 0.45 : 0) - atkRing.material.opacity) * Math.min(1, dt * 10); atkRing.visible = atkRing.material.opacity > 0.02; atkRing.position.set(h.x, terrainH(h.x, h.z) + 0.14, h.z); atkRing.scale.setScalar(h.range + 0.5);
}
function queueSk(h, i, a) { if (typeof i === 'number' && ((h.skCd[i] > 0 && h.skCd[i] < 0.5) || (h.stun > G.time && h.stun - G.time < 0.7))) (h.net ? h.inp || {} : input).skQ = { a, until: G.time + 0.8 }; }   // กดก่อนพร้อมนิดเดียว › ออกให้ทันทีที่พร้อม
function playerControl(u, dt) {
  const inp = u.net ? u.inp : input;
  if (inp.skQ) { const q = inp.skQ; if (G.time > q.until) inp.skQ = null; else if (castSkill(u, ...q.a)) inp.skQ = null; }
  let mx = inp.mx, mz = inp.mz; const k = inp.keys;
  if (k.has('a') || k.has('arrowleft')) mx -= 1; if (k.has('d') || k.has('arrowright')) mx += 1; if (k.has('w') || k.has('arrowup')) mz -= 1; if (k.has('s') || k.has('arrowdown')) mz += 1;
  const mL = Math.hypot(mx, mz), moving = mL > 0.15;
  if (moving && u.recall) cancelRecall(u);
  u.aim = moving ? [mx / mL, mz / mL] : null;
  const locked = u.atkLock > G.time, spd = u.speed * (u.haste > G.time ? 1.3 : 1) * (u.spin > G.time ? 1.3 : 1);
  const held = !!(inp.atk || k.has('j') || k.has(' '));
  const atkHeld = held || (inp.atkT || 0) > G.time, auto = atkHeld;   // แตะครั้งเดียวจำคำสั่งไว้ 0.8 วิ · ไม่ตีต่อเอง ผู้เล่นต้องกดเอง
  if (atkHeld && !moving) {
    const t = playerPick(u, u.range + 5);
    if (t) { const d = dist(u, t) - t.r; if (d > u.range) { if (!locked) { moveUnit(u, t.x - u.x, t.z - u.z, spd, dt); u.actor.play('run'); } } else if (u.cd <= 0) { basicAttack(u, t); if (!held) inp.atkT = 0; } else if (!locked) u.actor.play('idle'); u.face = t.x >= u.x ? 1 : -1; return; }
  }
  else if (auto && !moving && u.cd <= 0) { const t = playerPick(u, u.range + 0.4); if (t) { basicAttack(u, t); return; } }
  if (moving) {   // วิ่งยิง เดินฟัน: กดโจมตีค้าง + เดิน › ตีเป้าในระยะได้เลยไม่ต้องหยุด · ท่าโจมตี/สกิลไม่ล็อกการเดิน
    if (auto && u.cd <= 0) { const melee = u.range < 4, reach = u.range + (melee ? 1.5 : 0.6), t = playerPick(u, reach);
      if (t) { const d = dist(u, t) - t.r; if (melee && d > u.range - 0.2) { const st = Math.min(1.2, d - u.range + 0.5); moveUnit(u, t.x - u.x, t.z - u.z, st / dt, dt); }   // ประชิด: พุ่งก้าวเข้าหาเป้าตอนฟัน ไล่กวดติด
        basicAttack(u, t); inp.atkT = 0; u.hitch = G.time + 0.08; } }   // เดินโจมตี: ชะงักนิดเดียว
    const inAct = u.atkLock > G.time, fc = u.face; if (!(u.hitch > G.time)) moveUnit(u, mx, mz, spd, dt);
    if (inAct) u.face = fc; else u.actor.play('run');
  }
  else if (!locked && u.actor.cur !== 'hurt') u.actor.play('idle');
}

// ───────────────────────── AI ฮีโร่ (บอท) ─────────────────────────
// ประเมินสนามทุก ~0.2-0.5 วิ: หลบวงอันตราย › ถอย/กลับฐาน › สู้เมื่อได้เปรียบ (นับพลังทั้งสองฝ่าย) › ช่วยเพื่อน › ป้องกันป้อม › ป่า/บอส/ศาล › ฟาร์มเลนแบบเก็บลาสต์ฮิต
const power = h => (h.hp + (h.shield > 0 && h.shieldT > G.time ? h.shield : 0)) * (h.atk * h.aspd + 40) * (1 + (h.lv - 1) * 0.05) * (h.dmgMul || 1);
function heroAI(u, dt) {
  const D = u.prof || ALLY, me = u; u.think = (u.think || 0) - dt;
  // หลบวงอันตราย (มังกรทุบ / ไม้ตายศัตรู) ทันที ไม่ต้องรอรอบคิด
  const dz = G.danger.find(z => z.until > G.time && z.team !== u.team && Math.hypot(u.x - z.x, u.z - z.z) < z.r && Math.random() < 0.35 + D.skill * 0.6);
  if (dz) { const d = norm(u.x - dz.x || 0.1, u.z - dz.z); moveUnit(u, d[0], d[1], u.speed, dt); u.actor.play('run'); return; }
  if (u.think <= 0) {
    u.think = D.think * rnd(0.8, 1.25); aiDecide(u, D);
  }
  if (u.recall) { u.actor.play('idle'); return; }
  const locked = u.atkLock > G.time, t = !isDead(u.target) && !guarded(u.target) ? u.target : null;
  if (u.mode !== 'retreat' && t) {
    const d = dist(u, t) - t.r;
    // มือปืน/นักเวทถอยรักษาระยะจากศัตรูระยะประชิด
    if (u.range > 4 && t.kind === 'hero' && t.range < 4 && d < 3.2 && u.cd > 0.15) { const k = norm(u.x - t.x, u.z - t.z); if (moveUnit(u, k[0], k[1], u.speed, dt)) { u.actor.play('run'); return; } }
    const agile = G.cfg.diffKey !== 'easy';
    if (d > u.range) { if (!locked) { botMove(u, t.x, t.z, u.speed, dt); u.actor.play('run'); } else if (agile) botMove(u, t.x, t.z, u.speed, dt); }
    else { u.face = t.x >= u.x ? 1 : -1; if (u.cd <= 0) basicAttack(u, t); else if (agile && u.range < 4 && t.kind === 'hero' && d > u.range * 0.55) { botMove(u, t.x, t.z, u.speed, dt); u.face = t.x >= u.x ? 1 : -1; if (!locked) u.actor.play('run'); } else if (!locked) u.actor.play('idle'); }
    return;
  }
  if (u.goal && !locked) { const d = Math.hypot(u.goal.x - u.x, u.goal.z - u.z); if (d > 0.8) { const ok = botMove(u, u.goal.x, u.goal.z, u.speed, dt); u.actor.play('run'); if (!ok) u.stuck = (u.stuck || 0) + dt; else u.stuck = 0; if (u.stuck > 0.6) { u.goal = { x: u.x + rnd(-5, 5), z: u.z + rnd(-5, 5) }; u.stuck = 0; } return; } }
  if (!locked) u.actor.play('idle');
}
function aiDecide(u, D) {
  if (u.taunt && u.taunt.until > G.time && !u.taunt.by.dead) { u.mode = 'fight'; u.target = u.taunt.by; return; }   // โดนแทงก์ยั่ว
  const hpR = u.hp / u.maxHp, foes = G.heroes.filter(h => h.team !== u.team && !h.dead && !hidden(h, u)), friends = G.heroes.filter(h => h.team === u.team && !h.dead);
  const near = (list, c, r) => list.filter(h => dist(h, c) < r);
  const enemiesClose = near(foes, u, 13), alliesClose = near(friends, u, 13);
  const ourP = alliesClose.reduce((s, h) => s + power(h), 0), theirP = enemiesClose.reduce((s, h) => s + power(h), 0);
  const adv = theirP > 0 ? ourP / theirP : 9;
  const lane = LANES[u.lane] || LANES[0];
  const eTower = G.towers.find(t => t.alive && t.team !== u.team && dist(u, t) < t.range + 2.5);
  const towerOnMe = eTower && eTower.target === u;
  const minionsTank = eTower && G.units.some(m => m.alive && m.kind === 'minion' && m.team === u.team && dist(m, eTower) < eTower.range);
  u.goal = null; u.target = null;
  // ซื้อของที่ฐาน
  if (D.shop && dist(u, fountain(u.team)) < 10) aiShop(u);
  { const pg = G.ping, H = (pg && pg.by) || G.hero; if (pg && pg.until > G.time && H && !H.dead && u.team === H.team && !human(u) && hpR > 0.25) {   // ปุ่มสื่อสารของผู้เล่น
    if (pg.type === 'retreat') { u.mode = 'retreat'; return retreat(u, enemiesClose); }
    const foe = (pg.type === 'attack' && G.lock && G.lock.kind === 'hero' && !isDead(G.lock) ? G.lock : null) || foes.filter(e => dist(e, H) < (pg.type === 'attack' ? 26 : 11)).sort((a, b) => dist(a, H) - dist(b, H))[0];
    if (foe) { u.mode = 'fight'; u.target = foe; useSkillsAI(u, D, foe, enemiesClose); return; }
    if (dist(u, H) > 5) { u.mode = 'ping'; u.goal = { x: H.x, z: H.z + (u.slot - 1) * 2.2 }; return; } } }
  // 1) ถอย
  if (u.mode === 'retreat' && hpR < 0.9) { return retreat(u, enemiesClose); }
  if (hpR < D.retreat || (adv < 0.55 && hpR < 0.6) || (towerOnMe && !minionsTank && hpR < 0.8)) { u.mode = 'retreat'; return retreat(u, enemiesClose); }
  // 2) สู้ฮีโร่: เลือกตัวที่ฆ่าง่ายสุดในระยะ ไม่บุกใต้ป้อมศัตรูเว้นแต่เป้าใกล้ตาย
  const prey = enemiesClose.filter(h => dist(h, u) < 11).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
  if (prey) {
    const underT = G.towers.some(t => t.alive && t.team === prey.team && dist(prey, t) < t.range + 1);
    const killable = prey.hp < u.atk * 4 + 260 && hpR > 0.35;
    if ((adv > 1 + D.aggro && (!underT || (prey.hp / prey.maxHp < 0.25 && hpR > 0.55))) || (killable && !underT) || (u.lastHurt > G.time - 1.5 && u.lastHitBy === prey && adv > 0.8)) {
      u.mode = 'fight'; u.target = prey; useSkillsAI(u, D, prey, enemiesClose); return;
    }
  }
  // 3) ช่วยเพื่อนที่กำลังสู้
  const ally = friends.find(f => f !== u && dist(f, u) < 22 && foes.some(e => dist(e, f) < 8) && f.lastHurt > G.time - 2);
  if (ally && hpR > 0.5) { const e = foes.filter(e => dist(e, ally) < 9).sort((a, b) => a.hp - b.hp)[0]; if (e) { u.mode = 'help'; u.target = e; useSkillsAI(u, D, e, near(foes, u, 13)); return; } }
  // 4) วาร์ปหนีถ้าใกล้ตาย
  if (D.flash && hpR < 0.2 && enemiesClose.some(e => dist(e, u) < 6)) { const f = fountain(u.team); flash(u, norm(f.x - u.x, f.z - u.z)); }
  // 5) ลูกแก้ว / ศาล / ป่า / บอส
  const orb = G.orbs.find(o => o.mesh && Math.hypot(o.x - u.x, o.z - u.z) < 14); if (orb && hpR < 0.75) { u.mode = 'orb'; u.goal = { x: orb.x, z: orb.z }; return; }
  if (G.shrine.ready <= 0 && hpR > 0.5 && dist(u, G.shrine) < 20 && !enemiesClose.length) { u.mode = 'shrine'; u.goal = { x: G.shrine.x, z: G.shrine.z }; return; }
  const boss = G.camps.find(c => c.id === 'boss' && c.alive);
  const deadFoes = G.heroes.filter(h => h.team !== u.team && h.dead).length;
  if (boss && hpR > 0.65 && (deadFoes >= Math.max(1, M.team - 1) || (M.team === 1 && foes.length === 0)) && dist(u, boss) < 45 && G.cfg.diffKey !== 'easy') { const b = boss.alive.find(m => m.alive); if (b) { u.mode = 'boss'; u.target = b; return; } }
  const myCamps = G.camps.filter(c => c.side === u.team && c.alive);
  const laneQuiet = !G.units.some(m => m.alive && m.kind === 'minion' && m.team !== u.team && dist(m, u) < 16);
  if (u.mode === 'jungle' && u.jungleEnd > G.time && hpR > 0.45) { const c = myCamps.sort((a, b) => dist(u, a) - dist(u, b))[0]; const n = c && c.alive.filter(m => m.alive).sort((a, b) => a.hp - b.hp)[0]; if (n) { u.target = n; return; } }
  if (myCamps.length && hpR > 0.6 && laneQuiet && G.time > (u.jungleCd || 0) && Math.random() < 0.35 * D.skill) { u.mode = 'jungle'; u.jungleEnd = G.time + 20; u.jungleCd = G.time + 70; return; }
  // 6) ฟาร์มเลน: ยืนหลังแนวลูกน้องตัวเอง เก็บลาสต์ฮิต ตีป้อมเมื่อลูกน้องรับกระสุน ป้องกันป้อมตัวเอง
  u.mode = 'lane';
  const myFront = laneFront(u.team, lane), want = Math.max(lane.L * 0.12, myFront - (u.range > 4 ? 5 : 2.5));
  const foesMinions = G.units.filter(m => m.alive && m.kind === 'minion' && m.team !== u.team && dist(m, u) < u.range + 7).sort((a, b) => (a.hp - u.atk * 1.1 < 0 ? -1 : 0) - (b.hp - u.atk * 1.1 < 0 ? -1 : 0) || a.hp - b.hp);
  if (foesMinions.length && !(eTower && !minionsTank && dist(foesMinions[0], eTower) < eTower.range)) { u.target = foesMinions[0]; if (foesMinions.length >= 3 && Math.random() < 0.3 * D.skill) castSkill(u, 0, null, foesMinions[0]); }
  else if (eTower && minionsTank && !guarded(eTower)) u.target = eTower;
  else { const p = lane.pos(u.team, want), n = (u.slot % 2 ? 1 : -1) * 1.5; u.goal = { x: p.x - p.dz * n, z: p.z + p.dx * n }; }
  // ยิงแหย่ฮีโร่ศัตรูในระยะเมื่อปลอดภัย (นักเวท/มือปืน)
  if (prey && u.range > 4 && !eTower && dist(prey, u) < u.range + 1 && Math.random() < D.skill * 0.6) u.target = prey;
  if (prey) useSkillsAI(u, D, prey, enemiesClose, true);
}
function retreat(u, enemiesClose) {
  const f = fountain(u.team); u.goal = spawnPt(u.team, 1, 0);
  const chaser = enemiesClose.find(e => dist(e, u) < 6);
  if (chaser) { if (u.kit === 'marksman') castSkill(u, 1, norm(u.x - chaser.x, u.z - chaser.z)); if (u.kit === 'mage' || u.kit === 'tank' || u.kit === 'assassin') castSkill(u, 1); if (u.kit === 'fighter' && dist(chaser, u) < 4) castSkill(u, 1, norm(f.x - u.x, f.z - u.z)); if (u.prof.flash && u.hp / u.maxHp < 0.22) flash(u, norm(f.x - u.x, f.z - u.z)); }
  if (!enemiesClose.length && dist(u, f) > 26 && !u.recall) startRecall(u);
}
function useSkillsAI(u, D, t, enemies, poke) {
  if (Math.random() > D.skill) return; const d = dist(u, t), hp = t.hp / t.maxHp;
  const cluster = enemies.filter(e => dist(e, t) < 5).length;
  if (u.kit === 'fighter') {
    if (d < 4.4) castSkill(u, 0, null, t);
    if (!poke && d > 3 && d < 7.5) castSkill(u, 1, null, t);
    if (!poke && d < 4 && (cluster >= 2 || hp < 0.6 || u.hp / u.maxHp < 0.5)) castSkill(u, 2, null, t);
    if (!poke && D.flash && hp < 0.18 && d > 5 && d < 9 && u.hp / u.maxHp > 0.4) flash(u, norm(t.x - u.x, t.z - u.z));
  } else if (u.kit === 'marksman') {
    if (d < 14) castSkill(u, 0, null, t);
    if (d < 3.5 && t.range < 4) castSkill(u, 1, norm(u.x - t.x, u.z - t.z));
    if (!poke && d < 12 && (cluster >= 2 || hp < 0.55)) castSkill(u, 2, null, t);
  } else if (u.kit === 'assassin') {
    if (d < 7.5 && (!poke || hp < 0.45 || d < 4)) castSkill(u, 0, null, t);
    if (!poke && d > 5 && d < 12 && hp < 0.65) castSkill(u, 1);   // ล่องหนเข้าหาเป้าที่เลือดน้อย
    if (!poke && d < 8.5 && (hp < 0.5 || cluster >= 2)) castSkill(u, 2, null, t);
    if (!poke && D.flash && hp < 0.15 && d > 6 && d < 10 && u.hp / u.maxHp > 0.35) flash(u, norm(t.x - u.x, t.z - u.z));
  } else if (u.kit === 'tank') {
    if (d < 4.2) castSkill(u, 0, null, t);
    if (!poke && d < 6.5 && (u.hp / u.maxHp < 0.85 || cluster >= 2)) castSkill(u, 1);
    if (!poke && d < 8.5 && (cluster >= 2 || hp < 0.5 || u.hp / u.maxHp < 0.5)) castSkill(u, 2, null, t);
  } else {
    if (d < 10) castSkill(u, 0, null, t);
    if (u.hp / u.maxHp < 0.6 && u.lastHurt > G.time - 1.5) castSkill(u, 1);
    if (!poke && d < 10.5 && (cluster >= 2 || hp < 0.7)) castSkill(u, 2, null, t);
  }
}
function laneFront(team, lane) {   // ลูกน้องฝั่งนี้ไปได้ไกลสุดบนเลน (หรือป้อมตัวเองที่ยังอยู่)
  let f = 0; for (const t of G.towers) if (t.alive && t.team === team && t.lane === lane.i) f = Math.max(f, lane.prog(team, t.x, t.z));
  for (const m of G.units) if (m.alive && m.kind === 'minion' && m.team === team && m.lane === lane.i) f = Math.max(f, lane.prog(team, m.x, m.z));
  return f;
}
function itemAdd(u, it, k) { for (const [key, v] of Object.entries(it.st)) { u.bonus[key] = (u.bonus[key] || 0) + v * k; if (key === 'hp' && k > 0) u.hp += v; } recalc(u); }
function itemBlock(u, it) { return u.items.includes(it.id) ? 'มีแล้ว' : it.grp && u.items.some(x => ITEM_BY[x]?.grp === it.grp) ? 'ใส่ได้คู่เดียว' : u.items.length >= 6 ? 'ช่องเต็ม' : ''; }
function buyItem(u, it) { u.items.push(it.id); itemAdd(u, it, 1); }
function sellItem(u, it) { u.items = u.items.filter(x => x !== it.id); itemAdd(u, it, -1); return Math.floor(it.cost * 0.6); }
function aiShop(u) { for (const id of KIT_BUILD[u.kit] || []) { const it = ITEM_BY[id]; if (!it || itemBlock(u, it)) continue; if (u.gold < it.cost) return; u.gold -= it.cost; buyItem(u, it); } }   // ซื้อตามชุดของสาย ทีละชิ้นตามลำดับ

// ───────────────────────── ศาลความรู้ ─────────────────────────
function shrineUpdate(dt) {
  const S = G.shrine; S.ready -= dt;
  const on = S.ready <= 0; S.glow.material.opacity = on ? 0.5 + 0.3 * Math.sin(G.time * 4) : 0.12; S.ring.material.color.set(on ? 0xffd25a : 0x667788);
  if (!on) { S.prog = 0; setFill(S, 0); return; }
  const inside = G.heroes.filter(h => !h.dead && Math.hypot(h.x - S.x, h.z - S.z) < 2.6);
  if (inside.length && inside.every(h => h.team === inside[0].team)) { const h = inside.find(x => human(x)) || inside[0]; if (S.who !== h) { S.who = h; S.prog = 0; } S.prog += dt / (human(h) ? 1.2 : 2.6); }
  else { S.prog = Math.max(0, S.prog - dt); if (!inside.length) S.who = null; }
  setFill(S, S.prog); S.fill.material.color.set(S.who && S.who.team === RED ? 0xff5a5a : 0xffd25a);
  if (S.prog >= 1) {
    const h = S.who; S.prog = 0; S.who = null;
    if (human(h) && NOQ()) { giveBuff(h); S.ready = 60; }
    else if (human(h) && NET.on) { S.ready = 9999; NET.quiz(h, 'shrine'); }
    else if (h.player) { S.ready = 9999; askQuestion('shrine', ok => { if (ok) { giveBuff(h); S.ready = 60; } else S.ready = 25; }); }
    else { giveBuff(h); S.ready = 60; sayAll('banner', h.team === RED ? 'ศัตรูยึดศาลความรู้ได้!' : 'เพื่อนยึดศาลความรู้ได้!', h.team === RED ? '#ff8a8a' : '#9fffb0'); }
  }
}
function setFill(S, p) { const k = Math.round(Math.min(1, p) * 40); if (S.fk === k) return; S.fk = k; S.fill.geometry.dispose(); S.fill.geometry = new THREE.CircleGeometry(2.4, 40, Math.PI / 2, Math.max(0.0001, Math.PI * 2 * k / 40)); }
function giveBuff(h) { h.buff = G.time + 60; h.shield = h.maxHp * 0.15; h.shieldT = G.time + 60; groundFx('circle', h.x, h.z, 6, 0xffd25a, 0.9, 1.3); pop('spark', h.x, terrainH(h.x, h.z) + 3, h.z, 3.5, 0xffd25a, 0.7, { rise: 1.4 }); Snd.play('fanfare', 0.4, 1, h); Snd.play('@buff', 0.55, 1, h); if (human(h)) { say(h, 'banner', 'ได้พลังความรู้! ตีแรงขึ้น 25% + โล่', '#ffd25a', 1800); say(h, 'vo', 'a_buff', 2); } }

// ───────────────────────── คลื่นลูกน้อง / จบเกม ─────────────────────────
function waves(dt) {
  G.nextWave -= dt; if (G.nextWave > 0) return;
  G.wave++; G.nextWave = M.wave;
  for (const team of [BLUE, RED]) { for (const l of LANES) { const list = M.mobs.slice(); if (G.wave % 3 === 0) list.push('siege'); list.forEach((t, i) => { const m = spawnMinion(team, t, i, l); if (G.dragon[team]) { m.mesh.material.color.set(0xffe9a0); m.gold = Math.round(m.gold * 1.3); } }); } if (G.dragon[team]) G.dragon[team]--; }
  if (G.wave === 1) { sayAll('banner', 'ลูกน้องออกเดินทางแล้ว!', '#bfe6ff'); sayAll('vo', 'a_minion', 2); }
}
function endGame(win) {
  if (G.over) return; G.over = true; G.paused = true; if (NET.host) NET.hostEnd(win); Snd.bgm(null); Snd.play(win ? 'win' : 'lose', 0.8); Vo.say(win ? 'a_win' : 'a_lose', 9);
  const mins = Math.floor(G.time / 60), secs = Math.floor(G.time % 60), acc = G.qAsked ? Math.round(100 * G.qRight / G.qAsked) : 0, h = G.hero;
  const stars = win ? 1 + ((NOQ() ? h.kills >= 3 : acc >= 60) ? 1 : 0) + (h.deaths <= 2 ? 1 : 0) : 0;
  const best = save.get('best', {}); const key = G.cfg.mode + '_' + G.cfg.hero + '_' + G.cfg.diffKey + (NOQ() ? '_noq' : ''); if (!NET.on && win && (!best[key] || best[key] < stars)) { best[key] = stars; save.set('best', best); }
  const rows = M.team > 1 ? `<table class="sb"><tr><th>ทีมฟ้า</th><th>ล้ม/ถูกล้ม/ช่วย</th><th>ทีมแดง</th><th>ล้ม/ถูกล้ม/ช่วย</th></tr>${Array.from({ length: M.team }, (_, i) => i).map(i => { const a = G.heroes.filter(x => x.team === BLUE)[i], b = G.heroes.filter(x => x.team === RED)[i]; return `<tr><td>${a ? (a.nick || a.def.name) + (a.player ? ' (คุณ)' : '') : ''}</td><td>${a ? a.kills + '/' + a.deaths + '/' + a.assists : ''}</td><td>${b ? b.def.name : ''}</td><td>${b ? b.kills + '/' + b.deaths + '/' + b.assists : ''}</td></tr>`; }).join('')}</table>` : '';
  showModal(`<h2>${win ? '🏆 ชนะ! ทำลายฐานศัตรูได้' : '💥 แพ้… ฐานของเราถูกทำลาย'}</h2>
    <div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>${rows}
    <div class="exp">เวลา ${mins}:${String(secs).padStart(2, '0')} นาที · ล้มศัตรู ${h.kills} · ถูกล้ม ${h.deaths} · ช่วยเพื่อน ${h.assists} · เลเวล ${h.lv}<br>
    ${NOQ() ? 'โหมดไม่มีคำถาม' : `ตอบคำถามถูก ${G.qRight} จาก ${G.qAsked} ข้อ (${acc}%)`}<br><small>ดาว: ชนะ 1 · ${NOQ() ? 'ล้มศัตรู 3 ครั้งขึ้นไป' : 'ตอบถูก 60% ขึ้นไป'} 1 · ถูกล้มไม่เกิน 2 ครั้ง 1</small></div>
    <div class="row endrow">${NET.on ? NET.endRow() : '<button class="btn gold" id="mAgain">เล่นอีกครั้ง</button><button class="btn" id="mHome">หน้าแรก</button>'}</div>`, 'end');
  if (NET.on) NET.endBind(); else { $('#mAgain').onclick = playAgain; $('#mHome').onclick = goHome; }
}

// ───────────────────────── คำถาม ─────────────────────────
function pickQuestion() {
  const g = G.cfg.grade; let pool = QUESTIONS.map((q, i) => [q, i]).filter(([q]) => !g || q.g === g);
  let fresh = pool.filter(([, i]) => !G.used.has(i)); if (!fresh.length) { pool.forEach(([, i]) => G.used.delete(i)); fresh = pool; }
  const [q, i] = fresh[Math.floor(Math.random() * fresh.length)]; G.used.add(i); return q;
}
function askQuestion(kind, done, direct) {
  const q = pickQuestion(); G.paused = true; G.qAsked++;
  const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  const title = { level: '📘 เลเวลอัป! ตอบถูกได้อัปสกิล 1 ขั้น', shrine: '⭐ ศาลความรู้: ตอบถูกได้พลังความรู้ 60 วินาที', revive: '💫 ตอบถูก ฟื้นเร็วขึ้นครึ่งหนึ่ง' }[kind];
  showModal(`<span class="tag2">${GRADES[q.g]}</span><h2>${title}</h2><div class="q">${q.q}</div><div class="ch">${order.map(k => `<button class="btn" data-k="${k}">${q.c[k]}</button>`).join('')}</div><div id="mExp"></div>`, kind);
  Snd.play('pop', 0.5);
  document.querySelectorAll('#mCard .ch .btn').forEach(b => b.onclick = () => {
    const k = +b.dataset.k, ok = k === 0; if (ok) G.qRight++; G.qStreak = ok ? (G.qStreak || 0) + 1 : 0; const sb = ok && G.qStreak >= 3 ? 60 * (G.qStreak - 2) : 0; if (sb) G.gold += sb;
    document.querySelectorAll('#mCard .ch .btn').forEach(x => { x.onclick = null; if (+x.dataset.k === 0) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
    Snd.play(ok ? 'good' : 'wrong', 0.6); if (ok) Snd.play('@correct', 0.55); Vo.say(ok ? 'a_correct' : 'a_wrong', 2);
    $('#mExp').innerHTML = `<div class="exp">${ok ? '✅ ถูกต้อง!' : '❌ ยังไม่ถูก'} ${q.e}${sb ? `<br><b style="color:#ffd25a">🔥 ตอบถูกติดกัน ${G.qStreak} ข้อ! โบนัส +${sb} เหรียญ</b>` : ok && G.qStreak === 2 ? '<br><small>ตอบถูกติดกันอีก 1 ข้อ ได้โบนัสเหรียญ</small>' : ''}</div><div class="row"><button class="btn gold" id="mNext">${ok && kind === 'level' ? (direct ? 'อัปสกิล ›' : 'เลือกสกิลที่จะอัป ›') : 'เล่นต่อ ›'}</button></div>`;
    $('#mNext').onclick = () => { if (ok && kind === 'level' && !direct) return skillPick(() => { hideModal(); done(ok); }); hideModal(); done(ok); };
  });
}
function perkPick(done) {
  const opts = PERKS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
  showModal(`<h2>🎴 เลือกการ์ดพลัง 1 ใบ</h2><div class="row">${opts.map((p, i) => `<button class="btn perk" data-i="${i}"><div class="ic">${p.ic}</div><b>${p.name}</b><br><small>${p.d}</small></button>`).join('')}</div>`, 'perk');
  document.querySelectorAll('#mCard .perk').forEach(b => b.onclick = () => { if (modalKind !== 'perk') return; modalKind = 'perk-done'; document.querySelectorAll('#mCard .perk').forEach(x => x.onclick = null); const p = opts[+b.dataset.i]; p.ap(G.hero); recalc(G.hero); Snd.play('unlock', 0.6); banner(p.ic + ' ' + p.name + ' · ' + p.d, '#ffe080', 1500); done(); });
}
let modalKind = null;
function showModal(html, kind) { $('#bLv').classList.add('hidden'); modalKind = kind; $('#mCard').className = 'card k-' + kind; $('#mCard').innerHTML = html; $('#modal').classList.remove('hidden'); if (!NET.on) G.paused = true; }
function hideModal() { $('#modal').classList.add('hidden'); modalKind = null; if (!G.over && !NET.on) { G.paused = false; last = performance.now(); } }
function closeModalIf(kind) { if (modalKind === kind) hideModal(); }

// ───────────────────────── ร้านค้า ─────────────────────────
function canShop() { const h = G.hero; return h.dead || dist(h, fountain(BLUE)) < 12; }
const SHOP_CAT = { all: 'ทั้งหมด', atk: '⚔️ โจมตี', def: '🛡️ ป้องกัน', mag: '✨ สกิล', spd: '👟 เร็ว/ดูดเลือด', spc: '🎁 พิเศษ' };
let shopCat = 'all', shopSel = null;
function itemPos(id) { const L = A.manifest.itemicons; if (!L) return null; const n = String(L[2]).split(',').indexOf(id); if (n < 0) return null; return { img: `url(${ART}itemicons.webp)`, size: '800% 300%', pos: `${(n % 8) * 100 / 7}% ${Math.floor(n / 8) * 50}%` }; }
function itemIc(it) { const q = itemPos(it.id); return q ? `<i class="ii" style="background-image:${q.img};background-size:${q.size};background-position:${q.pos}"></i>` : `<i class="ii emo">${it.ic}</i>`; }
function openShop() {
  if (!canShop()) return banner('ซื้อของได้ที่ฐาน (กด 🏠 กลับฐาน) หรือตอนรอฟื้น', '#ffd25a', 1600);
  const h = G.hero, rec = KIT_BUILD[h.kit] || [], keep = $('#mCard .shopgrid')?.scrollTop || 0;
  if (shopSel && !h.items.includes(shopSel)) shopSel = null; const sel = shopSel && ITEM_BY[shopSel];
  const slots = Array.from({ length: 6 }, (_, i) => { const it = ITEM_BY[h.items[i]]; return it ? `<button class="slot own ${shopSel === it.id ? 'sel' : ''}" data-own="${it.id}" title="${it.name}">${itemIc(it)}</button>` : '<div class="slot"></div>'; }).join('');
  const list = ITEMS.filter(it => shopCat === 'all' || it.cat === shopCat).map(it => { const bl = itemBlock(h, it), poor = !bl && G.gold < it.cost;
    return `<button class="shi ${bl ? 'off' : poor ? 'poor' : ''}" data-id="${it.id}">${itemIc(it)}<div><b>${it.name}${rec.includes(it.id) ? '<em>แนะนำ</em>' : ''}</b><small>${it.d}</small><span>${bl || '💰 ' + it.cost}</span></div></button>`; }).join('');
  showModal(`<h2>🛒 ร้านค้าเทคโน <span style="float:right;color:#ffd25a">💰 ${Math.floor(G.gold)}</span></h2>
    <div class="slots"><span>ไอเทมที่ใส่<br>${h.items.length}/6</span>${slots}</div>
    ${sel ? `<div class="sellbar">${itemIc(sel)}<div><b>${sel.name}</b><small>${sel.d}</small></div><button class="btn" id="mSell">ขาย +${Math.floor(sel.cost * 0.6)}</button></div>` : '<div class="sellbar hint">แตะไอเทมที่ใส่อยู่ เพื่อดูหรือขายคืน (ได้เงินคืน 60%)</div>'}
    <div class="cats">${Object.entries(SHOP_CAT).map(([k, v]) => `<button class="chip ${k === shopCat ? 'sel' : ''}" data-c="${k}">${v}</button>`).join('')}</div>
    <div class="shopgrid">${list}</div><div class="row"><button class="btn gold" id="mClose">ปิด</button></div>`, 'shop');
  const grid = $('#mCard .shopgrid'); if (grid) grid.scrollTop = keep;
  document.querySelectorAll('#mCard .cats .chip').forEach(c => c.onclick = () => { shopCat = c.dataset.c; Snd.play('tap', 0.4); openShop(); $('#mCard .shopgrid').scrollTop = 0; });
  document.querySelectorAll('#mCard .slot.own').forEach(b => b.onclick = () => { shopSel = shopSel === b.dataset.own ? null : b.dataset.own; Snd.play('tap', 0.4); openShop(); });
  if ($('#mSell')) $('#mSell').onclick = () => { if (NET.client) { NET.send({ t: 'sell', id: sel.id }); shopSel = null; Snd.play('@coin', 0.5); return; } G.gold += sellItem(h, sel); shopSel = null; Snd.play('@coin', 0.5); openShop(); };
  document.querySelectorAll('#mCard .shi').forEach(b => b.onclick = () => { const it = ITEM_BY[b.dataset.id], bl = itemBlock(h, it);
    if (bl || G.gold < it.cost) { Snd.play('wrong', 0.5); b.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 200); if (bl === 'ช่องเต็ม') banner('ช่องเต็ม 6 ชิ้น แตะไอเทมที่ใส่อยู่เพื่อขายก่อน', '#ffd25a', 1500); return; }
    if (NET.client) { NET.send({ t: 'buy', id: it.id }); Snd.play('@buy', 0.6); return; }
    G.gold -= it.cost; buyItem(h, it); Snd.play('@buy', 0.6); openShop(); });
  $('#mClose').onclick = hideModal;
}
function syncItemBar() {   // แถบไอเทมที่ใส่อยู่ (ข้างปุ่มร้านค้า)
  const h = G.hero, bar = $('#itemBar'); if (!bar || !h) return; const key = h.items.join(',') + '|' + (A.manifest.itemicons ? 1 : 0); if (bar.dataset.k === key) return; bar.dataset.k = key;
  const r = $('#bShop').getBoundingClientRect(); bar.style.left = Math.round(r.right + 6) + 'px'; bar.style.top = Math.round(r.top + (r.height - bar.offsetHeight) / 2) + 'px';
  bar.innerHTML = Array.from({ length: 6 }, (_, i) => { const it = ITEM_BY[h.items[i]]; return it ? `<div class="is" title="${it.name}: ${it.d}">${itemIc(it)}</div>` : '<div class="is e"></div>'; }).join('');
}

// ───────────────────────── ประกาศ / คัตอิน / เสียงพากย์ / เหรียญบิน / คำแนะนำ ─────────────────────────
let annT = 0;
function announce(main, sub, color = '#ffe080') { const a = $('#announce'); a.innerHTML = `<b style="color:${color}">${main}</b>${sub ? '<small>' + sub + '</small>' : ''}`; a.classList.remove('show'); void a.offsetWidth; a.classList.add('show'); clearTimeout(annT); annT = setTimeout(() => a.classList.remove('show'), 2200); }
function cutIn(u, name, fromNet) {
  if (NET.host && !fromNet) NET.bcast({ t: 'ci', u: u.id, n: name });
  if (u !== G.hero && dist(u, G.hero) > 26) return;   // ไม้ตายที่อยู่ไกลไม่ต้องตัดฉาก
  const c = $('#cutin'), por = u.def.por || u.def.id, right = u.team === RED;
  c.className = right ? 'r' : ''; c.innerHTML = `<div class="band" style="--c:${u.def.css}"><img src="${SAGA}portraits/${por}.webp" alt=""><div><small>${(u === G.hero) ? 'ไม้ตาย!' : right ? 'ศัตรูใช้ไม้ตาย!' : 'เพื่อนใช้ไม้ตาย!'}</small><b>${name}</b></div></div>`;
  void c.offsetWidth; c.classList.add('show'); setTimeout(() => c.classList.remove('show'), 900);
  if ((u === G.hero)) { buzz(50); const dm = $('#ultDim'); dm.classList.add('show'); setTimeout(() => dm.classList.remove('show'), 650); }
  G.slowT = 0.45; shake(0.3); Snd.play('@ult_whoosh', 0.6); Snd.play('ult', 0.45);
  const sh = Snd.play('@vo/u_' + u.def.id, (u === G.hero) ? 1 : 0.85); if (sh) { Snd.duck(sh.dur); u.vT = G.time + 1.2; } else voice(u, 'ult');   // ตะโกนชื่อไม้ตาย
}
const VOICE = { m: { atk: ['ma1', 'ma2', 'ma3', 'ma4', 'ma5', 'ma6', 'ma7', 'ma8'], ult: ['mu1', 'mu2', 'mu3', 'mu4'], hurt: ['mh1', 'mh2', 'mh3'], ko: ['mk1', 'mk2', 'mk3'] }, f: { atk: ['fa1', 'fa2'], ult: ['fp1', 'fp2'], hurt: ['fa2'], ko: ['fk1'] } };
function voice(u, kind) { if (!u.def || (u.vT || 0) > G.time || (G.hero && dist(u, G.hero) > 30)) return; u.vT = G.time + 0.6; { const own = kind === 'atk' ? 's_' : kind === 'ko' ? 'd_' : null;   /* เสียงประจำตัว: ตะโกนสกิลเว้น 7 วิ, ถูกล้มพูดทุกครั้ง */
    if (own && (kind === 'ko' || (u.sayT || 0) < G.time) && (kind === 'ko' || u.player || Math.random() < 0.55)) { const sh = Snd.play('@vo/' + own + u.def.id, u.player ? 0.95 : 0.7, 1, u.player ? undefined : u); if (sh) { u.sayT = G.time + 7; u.vT = G.time + 1.4; return; } } }
  const fem = !!u.def.fem, set = VOICE[fem ? 'f' : 'm'][kind]; if (set) Snd.play('voice/' + set[Math.floor(Math.random() * set.length)], 0.5, fem ? 1.05 : 0.95, u); }
function coinFly(x, y, z, n) {
  const [sx, sy] = toScreen(x, y, z), g = $('#gold').getBoundingClientRect();
  for (let i = 0; i < Math.min(5, 1 + Math.floor(n / 40)); i++) { const e = document.createElement('div'); e.className = 'coin'; e.style.left = sx + 'px'; e.style.top = sy + 'px'; document.body.appendChild(e);
    setTimeout(() => { e.style.transform = `translate(${g.left + 12 - sx}px,${g.top + 8 - sy}px) scale(.6)`; e.style.opacity = '.2'; }, 30 + i * 70); setTimeout(() => e.remove(), 800 + i * 70); }
}
let TIPS = save.get('tips', {}); if (!TIPS || typeof TIPS !== 'object') TIPS = {};
function tip(key, txt, ms = 2600) { if (TIPS[key] && G.time > 1) return false; if (G.tipUntil > G.time) return false; TIPS[key] = 1; save.set('tips', TIPS); G.tipUntil = G.time + ms / 1000; banner(txt, '#bfe6ff', ms); return true; }
function coach() {
  const h = G.hero; if (!h || h.dead) return;
  if (G.time > 2 && !G.c1) G.c1 = tip(M.nl > 1 ? 'move3' : 'move', M.nl > 1 ? 'โหมด 3 เลน: คุณเดิน' + ['เลนบน', 'เลนกลาง', 'เลนล่าง'][G.hero.lane] + ' บอทเพื่อน 4 ตัวแยกไปเลนที่เหลือ' : 'เดินไปทางขวาพร้อมเพื่อนร่วมทีม 2 ตัว (จอยซ้าย หรือ D)');
  if (!G.c2 && enemiesNear(h, 9).length) G.c2 = tip('atk', 'กดค้างปุ่มดาบ ⚔ (J) เพื่อโจมตี · สกิลกด K L');
  if (!G.c3 && h.pending) G.c3 = tip('lv', NOQ() ? 'เลเวลอัป! กดปุ่ม + ที่สกิลที่อยากอัป' : 'เลเวลอัป! กดปุ่ม + ที่สกิลที่อยากอัป แล้วตอบคำถามให้ถูก');
  if (!G.c4 && G.shrine.ready <= 0) G.c4 = tip('shrine', 'ศาลความรู้พร้อมแล้ว! ไปยืนบนวงทองริมแม่น้ำ');
  if (!G.c7 && G.camps[0].alive) G.c7 = tip('camp', 'มอนสเตอร์ป่าเกิดแล้ว! ล้มด้วงลาวาได้พลังเพลิง ล้มโกเลมได้สกิลเร็ว');
  if (!G.c8 && G.time > 20) G.c8 = tip('flash', 'กด ⚡ (F) วาร์ปหลบหรือไล่ตามได้ ทุก 28 วินาที');
  if (!G.c6 && h.hp / h.maxHp < 0.3) G.c6 = tip('low', 'เลือดน้อย! ถอยกลับ หรือกด 🏠 (B) กลับฐานไปฟื้นพลัง');
}
let bannerT = 0;
function banner(txt, color = '#fff', ms = 1400) { if (!txt) return; const b = $('#banner'); b.textContent = txt; b.style.color = color; b.classList.add('show'); clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove('show'), ms); }

// ───────────────────────── อัปเดตภาพ ─────────────────────────
const BEAM_GEO = new THREE.CylinderGeometry(0.13, 0.13, 1, 6), BEAM_V = new THREE.Vector3(), BEAM_UP = new THREE.Vector3(0, 1, 0);
function syncVisuals(dt) {
  for (const u of G.units) {
    if (!u.alive) continue; const gy = terrainH(u.x, u.z);
    if (u.kind === 'hero') {
      const m = u.actor.mesh, dead = !!u.dead; m.position.set(u.x, gy + (u.actor.yo || 0), u.z); u.shadow.position.set(u.x, gy + 0.05, u.z - 0.2); u.shadow.visible = !dead; if (u.shadow2) { u.shadow2.position.set(u.x, gy + 0.06, u.z - 0.06); u.shadow2.visible = !dead; }
      if (u.hurtT && G.time > u.hurtT && u.actor.cur === 'hurt') { u.hurtT = 0; u.actor.play('idle'); }
      let vx = u.vx || 0, vz = u.vz || 0; const aimed = u.aimT > G.time - 0.45; if (aimed) { vx = u.aimX; vz = u.aimZ; }
      if (aimed || Math.hypot(vx, vz) > 0.9) { const r = Math.abs(vx) / Math.max(1e-6, Math.abs(vz)), nv = u.def.mon && !u.actor.td ? (r < 1.1 && vz ? (vz < 0 ? 'back' : 'front') : 'side') : vz < 0 ? (r < 0.5 ? 'back' : r < 2.4 ? 'bdiag' : 'side') : vz > 0 ? (r < 0.4 ? 'front' : r < 2 ? 'fdiag' : 'side') : 'side';   /* 8 ทิศ: หน้า/หลัง/เฉียง/ข้าง */ if (nv !== u.view && G.time > (u.viewT || 0)) { u.view = nv; u.viewT = G.time + 0.14; } }
      u.actor.spd = Math.hypot(u.vx || 0, u.vz || 0); const done = u.actor.update(dt, u.face, u.view);
      if (done && (u.actor.cur === 'attack' || u.actor.cur === 'skill' || u.actor.cur === 'buff') && !u.dash) u.actor.play('idle');
      const st = !dead && u.stealth > G.time, mine = G.hero && u.team === G.hero.team, bh = !dead && !st && !mine && G.hero && hidden(u, G.hero), inB = !dead && mine && u.bush >= 0;
      m.material.opacity = dead ? Math.max(0, 1 - (G.time - (u.deadAt || 0)) * 0.8) : bh ? 0 : st ? (mine ? 0.45 : 0.16 + 0.06 * Math.sin(G.time * 9)) : inB ? 0.62 : 1; m.visible = !dead || m.material.opacity > 0.02; m.material.alphaTest = st ? 0.04 : 0.4; u.shadow.visible = !dead && !(st && !mine) && !bh;
      const glow = u.buff > G.time; m.material.color.setRGB(1, u.flash > 0 ? 0.55 : 1, u.flash > 0 ? 0.55 : glow ? 0.85 : 1);
      if (u.spin > G.time) m.position.y = gy + 0.15 + Math.abs(Math.sin(G.time * 18)) * 0.15;
      if (u.shield > 0 && u.shieldT > G.time) { if (!u.shMesh) u.shMesh = fxSprite(0xfff0a0, 3.8, { op: 0.35, map: A.fx.shock || GLOW }); u.shMesh.position.set(u.x, gy + 1.8, u.z); u.shMesh.material.opacity = 0.22 + 0.1 * Math.sin(G.time * 6); u.shMesh.material.rotation += dt; } else if (u.shMesh) { scene.remove(u.shMesh); u.shMesh = null; }
    } else if (u.kind === 'minion' || u.kind === 'neutral') {
      u.bob += dt * 4; const lunge = u.lunge > 0 ? (u.lunge -= dt, Math.sin((0.2 - u.lunge) / 0.2 * Math.PI) * 0.5 * u.face) : 0;
      u.mesh.position.set(u.x + lunge, gy + 0.03 + Math.abs(Math.sin(u.bob)) * 0.07, u.z); u.shadow.position.set(u.x, gy + 0.05, u.z - 0.1);
      if (u.tdm) tdmSync(u, dt); else setFrame(u.mesh, { cols: 1, rows: 1 }, 0, u.face < 0);
      u.mesh.material.color.setRGB(1, u.flash > 0 ? 0.5 : 1, u.flash > 0 ? 0.5 : 1);
    } else if (u.mesh) { u.mesh.material.color.setRGB(1, u.flash > 0 ? 0.6 : 1, u.flash > 0 ? 0.6 : 1); const showR = G.hero && !G.hero.dead && u.team === RED && dist(G.hero, u) < u.range + 4, onMe = showR && u.target === G.hero;
      u.rangeRing.material.opacity += ((onMe ? 0.6 + 0.35 * Math.sin(G.time * 12) : showR ? 0.55 : 0) - u.rangeRing.material.opacity) * Math.min(1, dt * 8); u.rangeRing.material.color.set(onMe ? 0xff1030 : u.team === BLUE ? 0x3ad0ff : 0xff4a5a);
      if (onMe) { if (!u.beam) { u.beam = new THREE.Mesh(BEAM_GEO, new THREE.MeshBasicMaterial({ color: 0xff2a40, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })); u.beam.renderOrder = 10; scene.add(u.beam); }
        const ax = u.x, ay = terrainH(u.x, u.z) + u.h * 0.78, az = u.z, h = G.hero, by = terrainH(h.x, h.z) + 1.4; BEAM_V.set(h.x - ax, by - ay, h.z - az); const L = BEAM_V.length();
        u.beam.position.set((ax + h.x) / 2, (ay + by) / 2, (az + h.z) / 2); u.beam.quaternion.setFromUnitVectors(BEAM_UP, BEAM_V.normalize()); u.beam.scale.set(1, L, 1); u.beam.material.opacity = 0.45 + 0.3 * Math.sin(G.time * 14); u.beam.visible = true;
      } else if (u.beam) u.beam.visible = false; }
    if (u.flash > 0) u.flash -= dt;
  }
  for (let i = G.dying.length - 1; i >= 0; i--) { const d = G.dying[i]; d.t += dt; const k = d.t / (d.big ? 1.2 : 0.5); if (k >= 1) { removeMesh(d.m); G.dying.splice(i, 1); continue; } d.m.material.opacity = 1 - k; d.m.material.alphaTest = 0.01; if (d.m.userData.caster) d.m.userData.caster.visible = false; d.m.position.y -= dt * (d.big ? 2.5 : 1); if (d.big) d.m.scale.setScalar(1 - k * 0.3); }
  for (const m of billboards) { m.quaternion.copy(camera.quaternion); if (m.userData.rot) m.rotateZ(m.userData.rot); const c = m.userData.caster; if (c) { c.position.copy(m.position); if (m.userData.cOff) c.position.z += m.userData.cOff; c.scale.copy(m.scale); c.visible = m.visible && m.material.opacity > 0.3; } }
  // ต้นไม้ที่บังฮีโร่ของผู้เล่นให้จางลง
  if (G.hero) { const h = G.hero; for (const t of G.tall) { const p = t.position, front = p.z > h.z + 0.5 && p.z < h.z + 13 && Math.abs(p.x - h.x) < 3.2 + t.userData.h * 0.25; const want = front ? 0.32 : 1; if (t.material.opacity !== want) { t.material.opacity += (want - t.material.opacity) * Math.min(1, dt * 8 + 0.01); if (Math.abs(t.material.opacity - want) < 0.02) t.material.opacity = want; t.material.alphaTest = t.material.opacity < 0.99 ? 0.05 : 0.5; t.material.depthWrite = t.material.opacity > 0.99; } } }
  if (G.water) { G.water[0].offset.y = (G.water[0].offset.y + dt * 0.05) % 1; G.water[1].offset.y = (G.water[1].offset.y - dt * 0.03 + 1) % 1; G.water[1].offset.x = (G.water[1].offset.x + dt * 0.01) % 1; }
  if (G.shrine) G.shrine.glow.position.y = terrainH(G.shrine.x, G.shrine.z) + 3.2 + Math.sin(G.time * 2) * 0.25;
  if (G.motes) { const p = G.motes.geometry.attributes.position, c = camera.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i) + Math.sin(G.time * 0.6 + i) * dt * 0.5, y = p.getY(i) + dt * 0.25, z = p.getZ(i); if (y > 8) y = 0.5; const cx = c.x - CAM_OFF.x, cz = c.z - CAM_OFF.z; if (x < cx - 30) x += 60; if (x > cx + 30) x -= 60; if (z < cz - 20) z += 40; if (z > cz + 20) z -= 40; p.setXYZ(i, x, y, z); } p.needsUpdate = true; }
}
function syncBars() {
  for (const u of G.units) {
    if (!u.bar) continue; const show = u.alive && !(u.kind === 'hero' && u.dead) && !(u.kind === 'hero' && G.hero && u.team !== G.hero.team && hidden(u, G.hero));
    if (!show) { u.bar.style.display = 'none'; if (u.tag) u.tag.style.display = 'none'; continue; }
    let sx, sy, vis;
    if (u.kind === 'hero' && u.actor?.mesh) { const m = u.actor.mesh; m.updateMatrixWorld(); V.set(0, u.actor.parts ? u.actor.parts.idle.h : (u.def.mon ? HERO_H * (MON_VIS[u.def.id] || 1) : 4.1 * (u.def.scale || 1) * 0.8), 0).applyMatrix4(m.matrixWorld); [sx, sy, vis] = toScreen(V.x, V.y, V.z); sy -= 13; }   // เหนือหัวจริงของภาพ ไม่บังหน้า
    else [sx, sy, vis] = toScreen(u.x, terrainH(u.x, u.z) + (u.kind === 'minion' ? u.h * 1.25 + 0.5 : u.h + 0.6), u.z);
    if (!vis || sx < -80 || sx > innerWidth + 80 || sy < -40 || sy > innerHeight + 40) { u.bar.style.display = 'none'; if (u.tag) u.tag.style.display = 'none'; continue; }
    u.bar.style.display = ''; u.bar.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,0)`; u.barI.style.width = (100 * u.hp / u.maxHp) + '%';
    u.bar.style.opacity = guarded(u) ? 0.55 : 1;
    if (u.tag) { u.tag.style.display = ''; if (u.def) u.tag.textContent = 'Lv' + u.lv + ' ' + (u.nick || u.def.name); u.tag.style.transform = `translate(${sx | 0}px,${sy - 17 | 0}px) translate(-50%,0)`; }
  }
}
const camTgt = new THREE.Vector3();
function syncCamera(dt) {
  const h = G.hero, ld = G.camLead || (G.camLead = { x: 0, z: 0 }), am = h.aim && !h.dead ? h.aim : [0, 0], pk = G.camPeek; ld.x += (am[0] * 2.6 - ld.x) * Math.min(1, dt * 2.2); ld.z += (am[1] * 1.8 - ld.z) * Math.min(1, dt * 2.2);
  const tx = clamp(pk ? pk.x : h.x + ld.x, -M.W + 12, M.W - 12), tz = pk ? clamp(pk.z, -M.D + 6, M.D - 4) : clamp(h.z + ld.z, -M.D + 6, M.D - 4) * (M.nl > 1 ? 1 : 0.6);
  camTgt.set(tx, 0, tz); const want = camTgt.clone().add(CAM_OFF);
  camera.position.lerp(want, Math.min(1, dt * 5));
  if (G.shake > 0) { camera.position.x += rnd(-1, 1) * G.shake * 0.5; camera.position.y += rnd(-1, 1) * G.shake * 0.4; G.shake = Math.max(0, G.shake - dt * 2.5); }
  const lx = camera.position.x - CAM_OFF.x, lz = camera.position.z - CAM_OFF.z;
  camera.lookAt(lx, 0, lz - 1.5);
  sun.target.position.set(lx, 0, lz - 4); sun.position.set(lx - 34, 44, lz - 26);   // เงาตามกล้อง (แดดจากหลังซ้าย เงาทอดมาทางขวาหน้า ให้เห็นบนจอ)
}
const mini = $('#mini'), mctx = mini.getContext('2d');
{ const pk = e => { const r = mini.getBoundingClientRect(); G.camPeek = { x: ((e.clientX - r.left) / r.width * 2 - 1) * M.W, z: ((e.clientY - r.top) / r.height * 2 - 1) * M.D }; }, end = () => { G.camPeek = null; };   // กดค้างที่มินิแมป = ดูจุดนั้น
  mini.style.pointerEvents = 'auto'; mini.style.touchAction = 'none'; mini.addEventListener('pointerdown', e => { if (!G.hero) return; e.preventDefault(); mini.setPointerCapture(e.pointerId); pk(e); }); mini.addEventListener('pointermove', e => { if (G.camPeek) pk(e); }); mini.addEventListener('pointerup', end); mini.addEventListener('pointercancel', end); }
function drawMini() {
  const W = mini.width, H = mini.height, sx = x => (x + M.W) / (2 * M.W) * W, sz = z => (z + M.D) / (2 * M.D) * H;
  mctx.clearRect(0, 0, W, H); mctx.fillStyle = '#244d2c'; mctx.fillRect(0, 0, W, H);
  if (M.diag) { mctx.strokeStyle = 'rgba(58,200,232,.8)'; mctx.lineWidth = 30; mctx.lineCap = 'butt'; mctx.beginPath(); mctx.moveTo(0, 0); mctx.lineTo(W, H); mctx.stroke(); }
  else { mctx.fillStyle = 'rgba(58,200,232,.8)'; mctx.fillRect(sx(-6), 0, sx(6) - sx(-6), H); }
  mctx.strokeStyle = '#d8c49a'; mctx.lineWidth = M.nl > 1 ? 9 : 26; mctx.lineCap = 'round'; for (const l of LANES) { mctx.beginPath(); l.pts.forEach((p, i) => i ? mctx.lineTo(sx(p.x), sz(p.z)) : mctx.moveTo(sx(p.x), sz(p.z))); mctx.stroke(); }
  const S = G.shrine; mctx.fillStyle = S.ready <= 0 ? '#ffd25a' : '#667'; mctx.beginPath(); mctx.arc(sx(S.x), sz(S.z), 6, 0, 7); mctx.fill();
  for (const u of G.units) { if (!u.alive || u.kind === 'hero') continue; mctx.fillStyle = u.team === BLUE ? '#4cd4ff' : u.team === RED ? '#ff5a5a' : u.type === 'dragon' ? '#ffd25a' : '#c08aff';
    if (u.kind === 'tower' || u.kind === 'core') { const s = u.kind === 'core' ? 10 : 7; mctx.fillRect(sx(u.x) - s, sz(u.z) - s, s * 2, s * 2); mctx.strokeStyle = '#fff'; mctx.lineWidth = 2; mctx.strokeRect(sx(u.x) - s, sz(u.z) - s, s * 2, s * 2); }
    else { mctx.beginPath(); mctx.arc(sx(u.x), sz(u.z), u.kind === 'neutral' ? (u.type === 'dragon' ? 9 : 5) : 3.5, 0, 7); mctx.fill(); } }
  for (const o of G.orbs) if (o.mesh) { mctx.fillStyle = '#5aff8a'; mctx.beginPath(); mctx.arc(sx(o.x), sz(o.z), 5, 0, 7); mctx.fill(); }
  for (const h of G.heroes) { if (h.dead || (G.hero && h.team !== G.hero.team && hidden(h, G.hero))) continue; mctx.fillStyle = h.player ? '#52ff6e' : h.team === BLUE ? '#2aa8ff' : '#ff3050'; mctx.strokeStyle = '#fff'; mctx.lineWidth = 3; mctx.beginPath(); mctx.arc(sx(h.x), sz(h.z), h.player ? 10 : 8, 0, 7); mctx.fill(); mctx.stroke(); }
  const cx = camera.position.x - CAM_OFF.x, cz = camera.position.z - CAM_OFF.z; mctx.strokeStyle = 'rgba(255,255,255,.75)'; mctx.lineWidth = 2; mctx.strokeRect(sx(cx - 22), sz(cz - 13), sx(cx + 22) - sx(cx - 22), sz(cz + 11) - sz(cz - 13));
}
function syncHud() {
  const h = G.hero; syncQuick(h); $('#hLv').textContent = h.lv; $('#hHp').style.width = (100 * h.hp / h.maxHp) + '%'; $('#hHpT').textContent = Math.ceil(h.hp) + ' / ' + h.maxHp;
  $('#hXp').style.width = (h.lv >= 12 ? 100 : 100 * h.xp / xpNeed(h.lv)) + '%'; $('#gold').textContent = '💰 ' + Math.floor(G.gold);
  $('#sB').textContent = G.kills[BLUE]; $('#sR').textContent = G.kills[RED]; const t = Math.floor(G.time); $('#sT').textContent = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
  const bf = []; if (h.buff > G.time) bf.push('⭐ ความรู้ ' + Math.ceil(h.buff - G.time)); if (h.emp > G.time) bf.push('🔥 นัดถัดไปแรง'); if (h.fire > G.time) bf.push('🌋 เพลิง ' + Math.ceil(h.fire - G.time)); if (h.ice > G.time) bf.push('💎 คริสตัล ' + Math.ceil(h.ice - G.time)); if (G.dragon[BLUE]) bf.push('🐉 ลูกน้องแกร่ง'); if (h.shield > 0 && h.shieldT > G.time) bf.push('🛡 ' + Math.ceil(h.shield));
  $('#buffs').innerHTML = bf.map(x => '<span>' + x + '</span>').join('');
  ['#bS1', '#bS2', '#bS3'].forEach((id, i) => { const el = $(id), s = SK(h, i), need = s.lv || (i === 1 ? 2 : 1), cd = h.skCd[i], tot = s.cd * (1 - Math.min(0.45, h.st?.cdr || 0)) * skCdMul(h, i);
    el.classList.toggle('locked', h.lv < need); { const cu = h.pending > 0 && !h.dead && canUp(h, i); el.classList.toggle('canup', cu); $('#uS' + (i + 1)).classList.toggle('hidden', !cu); }
    { const rk = el.querySelector('.rk'), n = SK_MAX[i], key = h.skR[i] + '/' + (h.lv >= need ? 1 : 0); if (rk && rk.dataset.k !== key) { rk.dataset.k = key; rk.innerHTML = h.lv < need ? '' : Array.from({ length: n }, (_, j) => `<i class="${j < h.skR[i] ? 'on' : ''}"></i>`).join(''); } } const c = el.firstChild; c.style.setProperty('--p', (cd > 0 ? 100 * cd / tot : 0) + '%'); c.textContent = cd > 0 ? Math.ceil(cd) : ''; el.classList.toggle('ready', h.lv >= need && cd <= 0 && i === 2); });
  { const f = $('#bF'), cd = Math.max(0, (h.flashCd || 0) - G.time); f.firstElementChild.style.setProperty('--p', (cd > 0 ? 100 * cd / 28 : 0) + '%'); f.firstElementChild.textContent = cd > 0 ? Math.ceil(cd) : ''; }
  const lv = $('#bLv'); lv.classList.add('hidden'); if (0) lv.innerHTML = (NOQ() ? 'อัปสกิล<br>⬆' : 'อัปสกิล<br>ตอบ ❓') + (h.pending > 1 ? ' ×' + h.pending : '');
  if (h.dead) { $('#deadN').textContent = Math.max(0, Math.ceil(h.dead - G.time)); $('#bRevive').classList.toggle('hidden', h.revAsked || NOQ()); }
  $('#bShop').style.opacity = canShop() ? 1 : 0.5; syncItemBar(); document.body.classList.toggle('low', !h.dead && h.hp / h.maxHp < 0.3);
  // แถบทีม
  for (const u of G.heroes) { const el = u.rost; if (!el) continue; el.classList.toggle('dead', !!u.dead); el.querySelector('i').style.width = (u.dead ? 0 : 100 * u.hp / u.maxHp) + '%'; el.querySelector('em').textContent = u.dead ? Math.ceil(u.dead - G.time) : u.lv; }
}

// ───────────────────────── ลูปหลัก + ปรับคุณภาพอัตโนมัติ ─────────────────────────
let last = performance.now(), fpsAcc = 0, fpsN = 0, fpsT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const raw = Math.min(0.1, (now - last) / 1000); let dt = Math.min(0.05, raw); last = now;
  if (G.hero && !G.paused && raw < 0.09 && document.visibilityState === 'visible') { fpsAcc += raw; fpsN++; fpsT += raw; if (fpsT > 4 && fpsN > 60) { const fps = fpsN / fpsAcc; fpsAcc = fpsN = fpsT = 0; if (fps < 34 && Q !== 'low') { Q = Q === 'high' ? 'mid' : 'low'; if (composer) { composer = null; } applyQuality(); banner('ปรับคุณภาพภาพให้ลื่นขึ้น', '#bfe6ff', 1200); } } }
  if (NET.on) G.slowT = G.hitstop = 0;   // เล่นกับเพื่อน: ไม่มีภาพช้า เวลาเดินเท่ากันทุกเครื่อง
  if (G.slowT > 0) { G.slowT -= dt; dt *= 0.28; }
  if (G.hitstop > 0) { G.hitstop -= dt; dt = 0; }
  if (G.hero && !G.paused && dt > 0) { if (NET.client) NET.cstep(dt); else step(dt); }
  if (NET.on && G.hero) NET.tick(raw);
  if (G.hero) { syncCamera(G.paused ? 0 : dt); syncVisuals(G.paused ? 0 : dt); updateAim(); tickLock(G.paused ? 0 : dt); syncBars(); if (!G.paused) { tickFloats(dt); drawMini(); syncHud(); } }
  else { const t = now / 1000; camera.position.set(Math.sin(t * 0.07) * 40, 26, 22); camera.lookAt(Math.sin(t * 0.07) * 40, 0, 0); sun.target.position.set(camera.position.x, 0, 0); sun.position.set(camera.position.x - 34, 44, -22); for (const m of billboards) m.quaternion.copy(camera.quaternion); }
  render();
}
function render() { if (composer && Q === 'high') composer.render(); else renderer.render(scene, camera); }
function step(dt) {
  G.time += dt; G.gold += 2.4 * dt; coach();
  if (G.timers.length) { const due = G.timers.filter(x => x.t <= G.time); if (due.length) { G.timers = G.timers.filter(x => x.t > G.time); for (const x of due) x.fn(); } }
  if (G.danger.length) G.danger = G.danger.filter(z => z.until > G.time);
  waves(dt); shrineUpdate(dt); campTick(dt); orbTick(dt);
  for (const u of G.heroes) { u.px = u.x; u.pz = u.z; }
  for (const u of G.units) { if (!u.alive) continue; if (u.kind === 'hero') heroUpdate(u, dt); else if (u.kind === 'minion') minionThink(u, dt); else if (u.kind === 'neutral') neutralThink(u, dt); else towerThink(u, dt); }
  for (const u of G.units) if (u.alive && (u.kind === 'minion' || u.kind === 'neutral' || (u.kind === 'hero' && !u.dead))) collide(u);
  for (const u of G.heroes) { u.vx = u.vx * 0.7 + (u.x - u.px) / dt * 0.3; u.vz = u.vz * 0.7 + (u.z - u.pz) / dt * 0.3; if (!u.player) u.gold += 2.6 * dt; }
  tickShots(dt); tickFx(dt);
  if (G.units.length > 160) G.units = G.units.filter(u => u.alive || (u.kind !== 'minion' && u.kind !== 'neutral'));
}
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); composer?.setSize(w, h); camera.aspect = w / h; camera.fov = w / h < 1.3 ? 52 : h < 520 ? 37 : 40; CAM_OFF.set(0, 26.5, 19).multiplyScalar(h < 520 ? 0.94 : 1); camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

// ───────────────────────── การควบคุม ─────────────────────────
const pad = $('#pad'), knob = $('#knob'); let padId = null;
function padMove(e) { const r = pad.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let dx = e.clientX - cx, dy = e.clientY - cy; const R = r.width * 0.38, L = Math.hypot(dx, dy); if (L > R) { dx *= R / L; dy *= R / L; }
  knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`; input.mx = dx / R; input.mz = dy / R; }
pad.addEventListener('pointerdown', e => { padId = e.pointerId; pad.setPointerCapture(e.pointerId); padMove(e); Snd.init(); });
pad.addEventListener('pointermove', e => { if (e.pointerId === padId) padMove(e); });
const padEnd = e => { if (e.pointerId !== padId) return; padId = null; input.mx = input.mz = 0; knob.style.transform = 'translate(-50%,-50%)'; };
pad.addEventListener('pointerup', padEnd); pad.addEventListener('pointercancel', padEnd);
function hold(el, on, off) { el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); Snd.init(); on(); }); if (off) { el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); } }
hold($('#bAtk'), () => { input.atk = true; input.atkMode = null; input.atkT = G.time + 0.8; }, () => input.atk = false);
for (const [id, m] of [['#bAm', 'minion'], ['#bAt', 'tower']]) hold($(id), () => { input.atk = true; input.atkMode = m; input.atkT = G.time + 0.8; }, () => input.atk = false);   // ปุ่มตีลูกน้อง / ตีป้อม
renderer.domElement.addEventListener('pointerdown', e => { const h = G.hero; if (!h || G.paused || h.dead) return; let best = null, bd = 64;   // แตะตัวศัตรู = ล็อกเป้า · แตะพื้นว่าง = ปลดล็อก
  for (const t of G.units) { if (!t.alive || t.team === h.team || (t.kind === 'hero' && t.dead) || hidden(t, h)) continue; const q = toScreen(t.x, terrainH(t.x, t.z) + (t.h || 2) * 0.5, t.z); if (!q[2]) continue; const d = Math.hypot(q[0] - e.clientX, q[1] - e.clientY); if (d < bd) { bd = d; best = t; } }
  G.lock = best; if (best) Snd.play('unlock', 0.25, 1.6); if (NET.client) NET.send({ t: 'lk', id: best ? best.id : 0 }); });
document.querySelectorAll('#pings button').forEach(b => b.onclick = () => { const h = G.hero; if (!h || G.paused) return; const ty = b.dataset.p; if (NET.on) return NET.ping(ty); G.ping = { type: ty, until: G.time + 8 }; for (const a of G.heroes) if (a.team === h.team && !a.player) a.think = 0;
  banner(ty === 'gather' ? '📣 รวมพล! เพื่อนกำลังมาหา' : ty === 'attack' ? '⚔ บุก! เพื่อนเข้าตีเป้าเดียวกัน' : '🛡 ถอย! เพื่อนถอยกลับ', '#bfe6ff', 1300); Snd.play('unlock', 0.4, ty === 'retreat' ? 0.8 : 1.2); });
let qbKey = '';
function syncQuick(h) { const el = $('#qBuy'), pg = $('#pings'); pg.style.display = M.team > 1 ? '' : 'none'; const it = (KIT_BUILD[h.kit] || []).map(id => ITEM_BY[id]).find(it => it && !itemBlock(h, it)), can = !!it && G.gold >= it.cost, at = can && canShop(), key = can ? it.id + (at ? 1 : 0) : '';
  if (key !== qbKey) { qbKey = key; el.classList.toggle('hidden', !can); el.classList.toggle('far', can && !at); el.dataset.id = can ? it.id : ''; if (can) el.innerHTML = itemIc(it) + '<span>' + (at ? 'ซื้อ ' : 'เงินพอซื้อ ') + it.name + '<br>' + (at ? '💰 ' + it.cost : 'กลับฐานก่อน') + '</span>'; } }
$('#qBuy').onclick = () => { const h = G.hero, it = ITEM_BY[$('#qBuy').dataset.id]; if (!h || !it || G.paused) return; if (!canShop()) return banner('ซื้อของได้ที่ฐาน กด 🏠 กลับฐานก่อน', '#ffd25a', 1400); if (itemBlock(h, it) || G.gold < it.cost) return; if (NET.client) NET.send({ t: 'buy', id: it.id }); else { G.gold -= it.cost; buyItem(h, it); } Snd.play('@buy', 0.6); banner('ซื้อ ' + it.name + ' แล้ว', '#ffd25a', 900); };
const useSkill = i => { if (G.paused || !G.hero) return; const h = G.hero; if (h.lv < (SK(h, i).lv || (i === 1 ? 2 : 1))) return banner(i === 2 ? 'ไม้ตายปลดล็อกที่เลเวล 4' : 'สกิล 2 ปลดล็อกที่เลเวล 2', '#ffd25a', 1000); const lk = G.lock && !isDead(G.lock) && dist(h, G.lock) < Math.max(SK(h, i).range, 6) * 1.2 + 2 ? G.lock : null, a = lk ? [i, null, lk] : [i, h.aim || null]; if (!castSkill(h, ...a)) queueSk(h, i, a); };
// ───── เล็งสกิล: กดปุ่มค้างแล้วลากไปทางที่ต้องการ ปล่อยนิ้ว = ร่าย · แตะเฉย ๆ = ร่ายอัตโนมัติแบบเดิม · ลากไปที่ ✕ แล้วปล่อย = ยกเลิก ─────
// dir ลูกศรทิศทาง · cone พัดหน้าตัว · pt วงตกตรงจุดที่ลาก (ลากไกล = ไกล) · tgt เลือกศัตรูใกล้จุดที่ลาก · near วงหน้าตัวระยะคงที่ · self วงรอบตัว
const AIM = {
  fighter: [{ t: 'cone', r: 4.6, a: 1.15 }, { t: 'dir', len: 7, w: 1.7 }, { t: 'self', r: 4.6 }],
  marksman: [{ t: 'dir', len: 15, w: 2.2 }, { t: 'dir', len: 5, w: 1.6 }, { t: 'pt', range: 12, r: 5 }],
  mage: [{ t: 'tgt', range: 10, r: 2.8 }, { t: 'self', r: 4.5 }, { t: 'pt', range: 11, r: 5.5 }],
  assassin: [{ t: 'tgt', range: 7.5, r: 2.8, noTower: true }, { t: 'self', r: 4 }, { t: 'self', r: 9.5 }],
  tank: [{ t: 'near', d: 2, r: 3.6 }, { t: 'self', r: 6.5 }, { t: 'dir', len: 8, w: 2.6 }],
};
const AIM_FLASH = { t: 'dir', len: 6.5, w: 1.2 };
let aimS = null, aimG = null;
function aimMat(op) { return new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: op, depthTest: false, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }); }
function flatMesh(geo, op) { const m = new THREE.Mesh(geo, aimMat(op)); m.rotation.x = -Math.PI / 2; m.renderOrder = -1; return m; }
function aimBuild() {   // สร้างชิ้นภาพบอกทิศบนพื้นครั้งเดียว แล้วซ่อน/แสดงตามชนิดสกิล
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  const o = { g, ring: flatMesh(new THREE.RingGeometry(0.975, 1, 96), 0.55), fill: flatMesh(new THREE.CircleGeometry(1, 64), 0.07), dirG: new THREE.Group(), areaG: new THREE.Group(), arrow: null, cone: null, arrowKey: '',
    aFill: flatMesh(new THREE.CircleGeometry(1, 48), 0.22), aRing: flatMesh(new THREE.RingGeometry(0.92, 1, 64), 0.8), tRing: flatMesh(new THREE.RingGeometry(0.8, 1.05, 48), 0.95) };
  o.areaG.add(o.aFill, o.aRing); g.add(o.ring, o.fill, o.dirG, o.areaG); o.tRing.material.color.set(0xff5a5a); scene.add(o.tRing); o.tRing.visible = false;
  return o;
}
function aimShape(sp) {   // ลูกศรยาวตามระยะสกิล (หัวลูกศรไม่ยืดตามความยาว จึงสร้างใหม่เมื่อเปลี่ยนสกิล)
  const key = sp.t + sp.len + sp.w + sp.r + sp.a; if (aimG.arrowKey === key) return; aimG.arrowKey = key;
  for (const m of [aimG.arrow, aimG.cone]) if (m) { aimG.dirG.remove(m); m.geometry.dispose(); }
  aimG.arrow = aimG.cone = null;
  if (sp.t === 'dir') { const w = sp.w / 2, hl = Math.min(1.8, sp.len * 0.25), s = new THREE.Shape();
    s.moveTo(0.7, -w); s.lineTo(sp.len - hl, -w); s.lineTo(sp.len - hl, -w * 1.8); s.lineTo(sp.len, 0); s.lineTo(sp.len - hl, w * 1.8); s.lineTo(sp.len - hl, w); s.lineTo(0.7, w); s.closePath();
    aimG.arrow = flatMesh(new THREE.ShapeGeometry(s), 0.42); aimG.dirG.add(aimG.arrow); }
  if (sp.t === 'cone') { aimG.cone = flatMesh(new THREE.CircleGeometry(sp.r, 32, -sp.a, sp.a * 2), 0.36); aimG.dirG.add(aimG.cone); }
}
function aimSpec(i) { return i === 'f' ? AIM_FLASH : (SK(G.hero, i).aim || AIM[G.hero.kit][i]); }
function aimReady(i) { const h = G.hero; if (G.paused || !h || h.dead || G.over) return false; return i === 'f' ? !((h.flashCd || 0) > G.time) && !(h.stun > G.time) : skillReady(h, i); }
function aimGeo(a) {   // แปลงการลากบนจอเป็นทิศ/จุดในสนาม: ลากขวา = +x · ลากลง = +z (กล้องมองจากด้านล่างจอ)
  const h = G.hero, sp = a.spec, L = Math.hypot(a.dx, a.dy), dir = L > 0.01 ? [a.dx / L, a.dy / L] : [h.face, 0], k = Math.min(1, L / a.R);
  if (sp.t !== 'pt' && sp.t !== 'tgt') return { dir };
  const d = Math.max(0.6, k * sp.range), pt = { x: h.x + dir[0] * d, z: h.z + dir[1] * d };
  if (sp.t === 'pt') return { dir, pt };
  const tgt = G.units.filter(t => t.alive && t.team !== h.team && !(t.kind === 'hero' && t.dead) && t.kind !== 'core' && !(sp.noTower && t.kind === 'tower') && !guarded(t) && !hidden(t, h) && dist(pt, t) < sp.r + t.r && dist(h, t) < sp.range + 2)
    .sort((p, q) => (q.kind === 'hero') - (p.kind === 'hero') || dist(pt, p) - dist(pt, q))[0] || null;
  return { dir: tgt ? norm(tgt.x - h.x, tgt.z - h.z) : dir, pt, tgt };
}
function aimOverX(e) { const r = $('#aimX').getBoundingClientRect(), p = 10; return e.clientX > r.left - p && e.clientX < r.right + p && e.clientY > r.top - p && e.clientY < r.bottom + p; }
function aimPadDraw() { const a = aimS, pad = $('#aimPad'); if (!a) return pad.classList.add('hidden'); pad.classList.remove('hidden'); pad.classList.toggle('x', a.over);
  pad.style.left = a.ox + 'px'; pad.style.top = a.oy + 'px'; pad.style.width = pad.style.height = a.R * 2 + 'px';
  const L = Math.hypot(a.dx, a.dy), k = L > a.R ? a.R / L : 1; $('#aimKnob').style.transform = `translate(calc(-50% + ${a.dx * k}px), calc(-50% + ${a.dy * k}px))`; }
function aimEnd(cast) { const a = aimS; aimS = null; $('#aimX').classList.add('hidden'); aimPadDraw(); if (aimG) { aimG.g.visible = false; aimG.tRing.visible = false; }
  if (!a || !cast || a.over || !aimReady(a.i)) return;
  const h = G.hero, moved = Math.hypot(a.dx, a.dy) >= 14;
  if (!moved || a.spec.t === 'self') return a.i === 'f' ? flash(h, h.aim) : useSkill(a.i);   // แตะเฉย ๆ = ร่ายอัตโนมัติแบบเดิม
  const g = aimGeo(a);
  if (a.i === 'f') return flash(h, g.dir);
  const qa = [a.i, g.dir, g.tgt || null, g.pt || null]; if (!castSkill(h, ...qa)) queueSk(h, a.i, qa);
}
function aimBtn(el, i) {
  el.addEventListener('pointerdown', e => { e.preventDefault(); Snd.init(); const h = G.hero; if (aimS || !h || G.paused) return;
    if (i !== 'f' && h.lv < (SK(h, i).lv || (i === 1 ? 2 : 1))) return banner(i === 2 ? 'ไม้ตายปลดล็อกที่เลเวล 4' : 'สกิล 2 ปลดล็อกที่เลเวล 2', '#ffd25a', 1000);
    if (!aimReady(i)) return;
    try { el.setPointerCapture(e.pointerId); } catch (er) { }
    aimS = { i, el, id: e.pointerId, ox: e.clientX, oy: e.clientY, dx: 0, dy: 0, spec: aimSpec(i), R: Math.max(60, Math.min(120, Math.min(innerWidth, innerHeight) * 0.22)), over: false };
    $('#aimX').classList.remove('hidden'); aimPadDraw(); });
  el.addEventListener('pointermove', e => { if (!aimS || e.pointerId !== aimS.id) return; aimS.dx = e.clientX - aimS.ox; aimS.dy = e.clientY - aimS.oy; aimS.over = aimOverX(e); aimPadDraw(); });
  el.addEventListener('pointerup', e => { if (aimS && e.pointerId === aimS.id) { aimS.over = aimOverX(e); aimEnd(true); } });
  el.addEventListener('pointercancel', e => { if (aimS && e.pointerId === aimS.id) aimEnd(false); });
}
function updateAim() {   // วาดลูกศร/วงบนพื้นทุกเฟรมระหว่างลากเล็ง
  const a = aimS, h = G.hero; if (!a) return;
  if (!h || h.dead || G.paused || G.over || (a.i !== 'f' && !skillReady(h, a.i))) return aimEnd(false);
  if (!aimG) aimG = aimBuild();
  const sp = a.spec, moved = Math.hypot(a.dx, a.dy) >= 14, g = moved ? aimGeo(a) : { dir: h.aim || [h.face, 0] }, gy = terrainH(h.x, h.z) + 0.2;
  const col = a.over ? 0xff5a5a : 0x9fe8ff; aimG.g.traverse(m => m.material?.color.set(col));
  aimG.g.visible = true; aimG.g.position.set(h.x, gy, h.z); aimShape(sp);
  const range = sp.t === 'pt' || sp.t === 'tgt' ? sp.range : sp.t === 'dir' ? sp.len : sp.t === 'near' ? sp.d + sp.r : sp.r;
  aimG.ring.scale.setScalar(range); aimG.fill.scale.setScalar(range); aimG.fill.visible = sp.t !== 'self';
  aimG.dirG.visible = sp.t === 'dir' || sp.t === 'cone'; aimG.dirG.rotation.y = Math.atan2(-g.dir[1], g.dir[0]);
  const area = sp.t === 'pt' || sp.t === 'tgt' || sp.t === 'near' || sp.t === 'self'; aimG.areaG.visible = area;
  if (area) { const c = sp.t === 'self' ? { x: h.x, z: h.z } : sp.t === 'near' ? { x: h.x + g.dir[0] * sp.d, z: h.z + g.dir[1] * sp.d } : g.pt || { x: h.x + g.dir[0] * sp.range * 0.5, z: h.z + g.dir[1] * sp.range * 0.5 };
    aimG.areaG.position.set(c.x - h.x, 0.02, c.z - h.z); aimG.areaG.scale.setScalar(sp.r); aimG.aFill.material.opacity = sp.t === 'self' ? 0.16 : 0.22; }
  aimG.ring.visible = sp.t !== 'self';
  const t = g.tgt; aimG.tRing.visible = !!t && !a.over; if (t) { aimG.tRing.position.set(t.x, terrainH(t.x, t.z) + 0.25, t.z); aimG.tRing.scale.setScalar(t.r + 0.9); }
  if (g.dir[0] && moved) h.face = g.dir[0] > 0 ? 1 : -1;   // หันตัวตามทิศที่เล็ง
}
aimBtn($('#bS1'), 0); aimBtn($('#bS2'), 1); aimBtn($('#bS3'), 2); aimBtn($('#bF'), 'f');
hold($('#bRec'), () => G.hero && !G.paused && startRecall(G.hero));
hold($('#bLv'), () => levelQuiz());
function upSkill(i) { const h = G.hero; if (!h || !h.pending || G.paused || h.dead || !canUp(h, i)) return;   // รอบ 39: กด + ที่สกิล อัปสกิลนั้นเลย
  if (NOQ()) { if (NET.client) return NET.send({ t: 'up', i }); h.pending--; return skUp(h, i); }
  if (h.lvWait > G.time) return banner('รออีก ' + Math.ceil(h.lvWait - G.time) + ' วินาที แล้วตอบข้อใหม่', '#ffd25a', 1200);
  if (NET.on) return NET.quiz(h, 'level', i);   // เล่นกับเพื่อน: คำถามทีม ทุกคนตอบพร้อมกัน
  h.pending--; askQuestion('level', ok => { if (ok) skUp(h, i); else { h.pending++; h.lvWait = G.time + 6; banner('ตอบผิด แต้มอัปสกิลยังอยู่ ลองข้อใหม่ได้ใน 6 วินาที', '#ffd25a', 1800); } }, true); }
document.querySelectorAll('.upb').forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); Snd.init(); upSkill(+b.dataset.i); }); b.addEventListener('pointerup', e => e.stopPropagation()); });
$('#bRevive').onclick = () => { const h = G.hero; if (!h.dead || h.revAsked) return; if (NET.on) return NET.quiz(h, 'revive'); h.revAsked = true; askQuestion('revive', ok => { if (ok) { h.dead = G.time + Math.max(1, (h.dead - G.time) / 2); banner('ฟื้นเร็วขึ้น!', '#9fffb0'); } }); };
$('#bShop').onclick = () => { if (!G.paused) openShop(); };
$('#itemBar').onclick = () => { if (!G.paused) openShop(); };
addEventListener('resize', () => { const b = $('#itemBar'); if (b) b.dataset.k = ''; });
$('#bPause').onclick = pauseMenu; $('#bSnd').onclick = () => { Snd.toggle(); $('#bSnd').textContent = Snd.on ? '🔊' : '🔇'; };
// เต็มจอ: มือถือกดเริ่มเกมแล้วเข้าเต็มจอ + ล็อกแนวนอนเอง · iPhone ไม่รองรับ API นี้ (ซ่อนปุ่ม)
const FS_OK = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen) && document.fullscreenEnabled !== false;
const isFs = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function goFull(on = true, user = false) { const d = document.documentElement; try {
  if (on && !user && window.KKFull && KKFull.needGuide) return;   // iPhone: หน้าสอนเพิ่มไปหน้าจอโฮม เปิดเฉพาะตอนผู้เล่นกดปุ่มเต็มจอเอง
  if (on && !isFs()) Promise.resolve((d.requestFullscreen || d.webkitRequestFullscreen).call(d, { navigationUI: 'hide' })).then(() => screen.orientation?.lock?.('landscape')).catch(() => { });
  else if (!on && isFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) { } }
function fsLabel() { const f = isFs(); $('#bFs').textContent = f ? '🗗' : '⛶'; $('#fsT').textContent = f ? '🗗 ออกจากเต็มจอ' : '⛶ เต็มจอ'; setTimeout(resize, 120); }
['fullscreenchange', 'webkitfullscreenchange'].forEach(e => document.addEventListener(e, fsLabel));
const FRAMED = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
const CAN_POP = FRAMED && !FS_OK && /^https?:$/.test(location.protocol);   // อยู่ในกรอบที่ไม่อนุญาตเต็มจอ › เปิดแท็บใหม่แทน (แบบ KG.popOut)
const fsAct = () => { if (FS_OK) goFull(!isFs(), true); else if (CAN_POP) window.open(location.href.split('#')[0] + '#popout', 'krukan_game_popout'); };
if (!FS_OK && !CAN_POP) { $('#bFs').classList.add('hidden'); $('#fsT').classList.add('hidden'); }
// มือถือแนวนอนเป็นหลัก: ถือแนวตั้ง › ป้ายให้หมุนเครื่อง (CSS โชว์เอง) เกมพักให้ · ปุ่มเต็มจอจะล็อกแนวนอนให้ในเครื่องที่รองรับ
{ const PORT = matchMedia('(orientation:portrait) and (pointer:coarse)'), rf = $('#rotFs'); if (!FS_OK && !CAN_POP) rf.classList.add('hidden'); rf.onclick = () => { Snd.init(); fsAct(); };
  PORT.addEventListener?.('change', e => { if (e.matches && G.hero && !G.paused && !G.over) pauseMenu(); }); }
$('#bFs').onclick = fsAct; $('#fsT').onclick = () => { Snd.init(); Snd.play('tap', 0.5); fsAct(); };
(() => {   // ปุ่มเต็มจอลอย เหมือน KG.setupFsFab ของเกมอื่น
  const TOUCH = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window, b = $('#fsFab'); let wasFs = false, left = false, pt = null;
  ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(ev => b.addEventListener(ev, e => e.stopPropagation()));
  b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); b.classList.remove('pulse'); Snd.init(); Snd.play('tap', 0.5); fsAct(); });
  const vis = id => { const e = $(id); return !!e && !e.classList.contains('hidden') && getComputedStyle(e).display !== 'none'; };
  const place = () => { const sy = $('#sys'), W = innerWidth, H = innerHeight, bw = b.offsetWidth || 64, bh = b.offsetHeight || 50;
    if (vis('#game') && sy) { const r = sy.getBoundingClientRect(); b.style.left = Math.round(r.left - bw - 8) + 'px'; b.style.top = Math.round(r.top) + 'px'; }
    else { b.style.left = Math.round(W - bw - 8) + 'px'; b.style.top = '8px'; } };
  const sync = () => { const fs = isFs();
    if (wasFs && !fs) { left = true; b.classList.add('pulse'); clearTimeout(pt); pt = setTimeout(() => b.classList.remove('pulse'), 7000); } else if (fs) b.classList.remove('pulse');
    wasFs = fs;
    const show = !!((TOUCH || left) && !fs && (FS_OK || CAN_POP) && !vis('#loading') && !vis('#vs') && !vis('#modal') && !vis('#lan'));
    b.classList.toggle('on', show); if (show) place(); };
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(e => document.addEventListener(e, sync)); addEventListener('resize', () => setTimeout(sync, 300)); setInterval(sync, 600); sync();
})();
const NOQ = () => G.cfg?.grade === -1;   // โหมดเล่นอย่างเดียว ไม่มีคำถาม
function levelQuiz() { const h = G.hero; if (!h || !h.pending || G.paused || h.dead || NET.on) return;
  if (![0, 1, 2].some(i => canUp(h, i))) return banner('สกิลถึงเพดานของเลเวลนี้แล้ว เก็บแต้มไว้อัปเลเวลถัดไป', '#ffd25a', 1600);
  if (h.lvWait > G.time) return banner('รออีก ' + Math.ceil(h.lvWait - G.time) + ' วินาที แล้วตอบข้อใหม่', '#ffd25a', 1200);
  h.pending--; if (NOQ()) return skillPick(() => hideModal());
  askQuestion('level', ok => { if (!ok) { h.pending++; h.lvWait = G.time + 6; banner('ตอบผิด แต้มอัปสกิลยังอยู่ ลองข้อใหม่ได้ใน 6 วินาที', '#ffd25a', 1800); } }); }
const QNAME = { high: 'สูง (เงา+แสงเรือง)', mid: 'กลาง (มีเงา)', low: 'ต่ำ (ลื่นสุด)' };
let pickSrc = null;
function pickLine(k) { Snd.init(); try { pickSrc?.stop(); } catch (e) { } pickSrc = null; if (!Vo.on) return; Snd.load('@vo/p_' + k).then(b => { if (b && cfg0.hero === k && !G.hero) pickSrc = Snd.play('@vo/p_' + k, 0.95); }); }
function pauseMenu() { if (!G.hero || G.over || modalKind) return;
  showModal(`<h2>${NET.on ? 'เมนู · เล่นกับเพื่อนเกมจะไม่หยุด' : '⏸ พักเกม'}</h2><div class="exp">${howToHtml()}</div><div class="row"><b style="align-self:center">คุณภาพภาพ</b>${['high', 'mid', 'low'].map(q => `<button class="chip ${q === Q ? 'sel' : ''}" data-q="${q}">${QNAME[q]}</button>`).join('')}</div><div class="row"><b style="align-self:center">เสียงพากย์</b><button class="chip ${Vo.on ? 'sel' : ''}" id="mVo">${Vo.on ? '🎙 เปิด' : '🔇 ปิด'}</button></div>${VIB_OK ? `<div class="row"><b style="align-self:center">สั่นเครื่อง</b><button class="chip ${vibOn ? 'sel' : ''}" id="mVib">${vibOn ? '📳 เปิด' : '📴 ปิด'}</button></div>` : ''}<div class="row"><button class="btn gold" id="mResume">เล่นต่อ</button><button class="btn" id="mQuit">${NET.on ? 'ออกจากห้อง' : 'ออกไปหน้าแรก'}</button></div>`, 'pause');
  $('#mVo').onclick = () => { Vo.on = !Vo.on; save.set('vo', Vo.on); if (!Vo.on) Vo.stop(); $('#mVo').classList.toggle('sel', Vo.on); $('#mVo').textContent = Vo.on ? '🎙 เปิด' : '🔇 ปิด'; };
  document.querySelectorAll('#mCard [data-q]').forEach(b => b.onclick = () => { Q = b.dataset.q; save.set('quality', Q); applyQuality(); setupPost(); document.querySelectorAll('#mCard [data-q]').forEach(x => x.classList.toggle('sel', x === b)); });
  if ($('#mVib')) $('#mVib').onclick = () => { vibOn = !vibOn; save.set('vib', vibOn); $('#mVib').classList.toggle('sel', vibOn); $('#mVib').textContent = vibOn ? '📳 เปิด' : '📴 ปิด'; buzz(40); };
  $('#mResume').onclick = hideModal; $('#mQuit').onclick = goHome; }
// ปุ่มอ่านจากตำแหน่งบนแป้น (e.code) › แป้นภาษาไทยหรือเปิด Caps Lock ก็กด WASD และปุ่มสกิลได้
const keyOf = e => (/^Key[A-Z]$/.test(e.code) ? e.code[3] : /^Digit\d$/.test(e.code) ? e.code[5] : e.key || '').toLowerCase();
addEventListener('keydown', e => {
  const k = keyOf(e); if (e.repeat && !['w', 'a', 's', 'd', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'j', ' '].includes(k)) return;
  Snd.init();
  if (modalKind && ['1', '2', '3', '4'].includes(k)) { const b = document.querySelectorAll('#mCard .ch .btn')[+k - 1]; b?.click(); return; }
  if (modalKind && (k === 'enter' || k === ' ')) { const b = $('#mNext') || $('#mResume') || $('#mClose'); if (b) { b.click(); e.preventDefault(); } return; }
  input.keys.add(k); if (k === ' ') e.preventDefault(); if (!e.repeat && (k === 'j' || k === ' ')) { input.atkT = G.time + 0.8; input.atkMode = null; }
  if (k === 'k') useSkill(0); if (k === 'l') useSkill(1); if (k === 'i' || k === 'u') useSkill(2); if (k === 'b') G.hero && !G.paused && startRecall(G.hero);
  if (k === 'f' && G.hero && !G.paused) flash(G.hero, G.hero.aim);
  if (k === 'q') levelQuiz(); if (k === '1' || k === '2' || k === '3') upSkill(+k - 1); if (k === 'h') !G.paused && openShop(); if (k === 'p' || k === 'escape') { if (modalKind === 'pause') hideModal(); else pauseMenu(); }
});
addEventListener('keyup', e => input.keys.delete(keyOf(e))); addEventListener('blur', () => input.keys.clear());
addEventListener('blur', () => { input.keys.clear(); input.atk = false; });
function howToHtml() { return `<b>เป้าหมาย</b> ทำลายป้อมและ <b>ฐานแดง</b> ของศัตรู ก่อนศัตรูทำลายฐานฟ้าของเรา (โหมด 3 เลน: ต้องทำลายป้อมชั้นในอย่างน้อย 1 เลนก่อน ฐานจึงโดนตี)<br>
 <b>เคลื่อนที่</b> จอยซ้ายมือ หรือ W A S D / ลูกศร · <b>โจมตี</b> ปุ่ม ⚔ (กดค้าง) หรือ J / Space<br>
 <b>สกิล</b> K · L · ไม้ตาย I (สกิล 2 ปลดที่เลเวล 2 ไม้ตายเลเวล 4) · <b>วาร์ป</b> ⚡ F · <b>กลับฐาน</b> B · <b>ร้านค้า</b> H (ที่ฐาน)<br>
 <b>เล็งสกิล</b> กดปุ่มสกิลค้างแล้วลากไปทางที่ต้องการ จะเห็นลูกศรหรือวงบนพื้น ปล่อยนิ้วเพื่อใช้สกิล · แตะปุ่มเฉย ๆ เกมเล็งให้อัตโนมัติ · ลากไปที่ ✕ แล้วปล่อยเพื่อยกเลิก<br>
 <b>ความรู้</b>: เลเวลอัปแล้วกดปุ่มสีทอง (Q) ตอบถูกได้อัปสกิล 1 ขั้น (ตอบผิดลองข้อใหม่ได้) สเตตัสขึ้นเองตามสาย · ยืนบน <b>ศาลความรู้</b> ริมแม่น้ำ ตอบถูกได้พลังความรู้ 60 วินาที · ตอนถูกล้มตอบถูกฟื้นเร็วขึ้น · ตอบถูกติดกัน 3 ข้อขึ้นไปได้โบนัส<br>
 <b>แบ่งรางวัล</b> ล้มลูกน้องหรือมอนสเตอร์ป่าตอนอยู่คนเดียวได้ EXP และเหรียญเต็ม · อยู่กับเพื่อนต้องแบ่งกัน (2 คนได้คนละ 65% · 3 คนได้คนละ 47%) คนปิดบัญชีได้เหรียญมากสุด เพื่อนที่อยู่ใกล้ได้ส่วนแบ่ง<br>
 <b>เล่นอย่างเดียว</b> เลือกชุดคำถาม 🚫 ไม่มีคำถาม ที่หน้าแรก: เลเวลอัปกดปุ่มสีทองอัปสกิลพลังได้เลย ยืนบนศาลได้พลังทันที<br>
 <b>บทบาทฮีโร่</b> นักสู้ (ถึก ตีใกล้) · มือปืน (ยิงไกล) · นักเวท (สกิลแรง) · นักฆ่า (ฟันเงาวาร์ปไปหลังศัตรู ล่องหนได้) · แทงก์ (เลือดเยอะ ทุบพื้นให้ศัตรูมึน ยั่วศัตรูให้ตีตัวเอง)<br>
 <b>ป่า</b> ด้วงลาวา (พลังเพลิง) โกเลมคริสตัล (สกิลเร็ว) · <b>มังกรกลไก</b> กลางแม่น้ำ นาทีที่ 2:30 ล้มได้ลูกน้องแกร่ง 2 ระลอก · <b>ลูกแก้วเขียว</b> ฟื้นเลือด<br>
 <b>เคล็ดลับ</b> อย่าเข้าใต้ป้อมศัตรูถ้าไม่มีลูกน้องของเรานำหน้า ป้อมยิงแรงขึ้นทุกนัด · หลบวงแดงบนพื้น`; }

// ───────────────────────── หน้าแรก / เริ่มเกม ─────────────────────────
const cfg0 = { hero: save.get('hero', 'sword'), grade: save.get('grade', 0), diffKey: save.get('diff', 'easy'), mode: save.get('mode', 'lane1'), myLane: save.get('myLane', '1') };
function titleScreen() {
  LD.end(); $('#title').classList.remove('hidden');
  if (!ROSTER.includes(cfg0.hero)) cfg0.hero = ROSTER[0];
  const hs = $('#heroes'); hs.innerHTML = ROSTER.map(k => { const h = HEROES[k]; return `<div class="hc ${k === cfg0.hero ? 'sel' : ''}" data-k="${k}" data-kit="${h.kit}" style="--c:${h.css}"><i class="kd"></i><img src="${SAGA}portraits/${h.por}.webp" alt=""><div class="n" style="color:${h.css}">${h.short}</div><div class="r">${KIT_ROLE[h.kit]}</div></div>`; }).join('');
  const feat = k => { const h = HEROES[k], img = $('#fImg'); img.src = `${SAGA}portraits/${h.por}.webp`;   /* ภาพครึ่งตัวเหมือนกันทุกตัว */ img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    $('#fKit').textContent = KIT_ROLE[h.kit]; $('#fName').textContent = h.name; $('#fName').style.color = h.css; $('#fRole').textContent = h.role; $('#feat').style.setProperty('--c', h.css); $('#feat').dataset.kit = h.kit;
    { const b = h.base, st = [['พลังชีวิต', (b.hp - 600) / 700], ['พลังโจมตี', (b.atk - 40) / 30], ['ระยะโจมตี', (b.range - 2) / 7.5], ['ความเร็ว', (b.speed - 5) / 1.6]]; let e = $('#fSt'); if (!e) { e = document.createElement('div'); e.id = 'fSt'; $('#fSk').before(e); }
      e.innerHTML = st.map(([n, v]) => `<span><em>${n}</em><i><b style="width:${Math.round(clamp(v, 0.12, 1) * 100)}%"></b></i></span>`).join(''); }
    $('#fSk').innerHTML = h.sk.map((n, i) => '<div>' + skIconHtml(h.id, i) + '<b>' + (i === 2 ? '★ ' : '') + n + '</b> ' + skDesc(h, i) + '</div>').join(''); };
  feat(cfg0.hero);
  // จัดการ์ดให้พอดีช่อง: เลือกจำนวนคอลัมน์ที่ทำให้การ์ดใหญ่ที่สุดโดยไม่ต้องเลื่อน
  const fitH = () => { const n = hs.querySelectorAll('.hc:not(.off)').length, W = hs.clientWidth - 8, H = hs.clientHeight - 8, pc = innerWidth >= 1000 && innerHeight >= 600, g = pc ? 7 : 5, ar = pc ? 0.74 : 0.84; if (!n || W < 60 || H < 60) return; let bc = 1, bw = 0, bs = 0;
    for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), w = Math.min((W - g * (c - 1)) / c, ((H - g * (r - 1)) / r) * ar, 170); const sc = w * (n % c ? 1 : 1.14); if (sc > bs + 0.01) { bs = sc; bw = w; bc = c; } }
    hs.style.setProperty('--hc', bc); hs.style.setProperty('--hw', Math.floor(bw) + 'px'); hs.style.setProperty('--hh', Math.floor(bw / ar) + 'px'); };
  if (window.ResizeObserver) new ResizeObserver(fitH).observe(hs); addEventListener('resize', fitH); fitH();
  hs.querySelectorAll('.hc').forEach(c => c.onclick = () => { cfg0.hero = c.dataset.k; pickLine(c.dataset.k); hs.querySelectorAll('.hc').forEach(x => x.classList.toggle('sel', x === c)); feat(c.dataset.k); Snd.init(); Snd.play('tap', 0.5); });
  const kits = $('#kits'), KF = { all: 'ทั้งหมด', ...KIT_ROLE }; kits.innerHTML = Object.entries(KF).map(([k, v]) => `<button class="chip ${k === 'all' ? 'sel' : ''}" data-k="${k}"><i class="kd"></i>${v}</button>`).join('');
  kits.querySelectorAll('.chip').forEach(c => c.onclick = () => { kits.querySelectorAll('.chip').forEach(x => x.classList.toggle('sel', x === c)); hs.querySelectorAll('.hc').forEach(x => x.classList.toggle('off', c.dataset.k !== 'all' && x.dataset.kit !== c.dataset.k)); fitH(); Snd.init(); Snd.play('tap', 0.4); });
  const chips = (el, obj, key, lab) => { el.innerHTML = Object.entries(obj).map(([k, v]) => `<button class="chip ${String(k) === String(cfg0[key]) ? 'sel' : ''}" data-k="${k}">${lab(v)}</button>`).join(''); el.querySelectorAll('.chip').forEach(c => c.onclick = () => { cfg0[key] = key === 'grade' ? +c.dataset.k : c.dataset.k; el.querySelectorAll('.chip').forEach(x => x.classList.toggle('sel', x === c)); Snd.init(); Snd.play('tap', 0.5); }); };
  chips($('#modes'), MAPS, 'mode', v => v.name); chips($('#grades'), { 4: 'ป.4', 5: 'ป.5', 6: 'ป.6', 0: 'รวม', '-1': '🚫 ไม่มีคำถาม' }, 'grade', v => v); chips($('#diffs'), DIFF, 'diffKey', v => v.name);
  chips($('#lanesel'), { 0: 'เลนบน', 1: 'เลนกลาง', 2: 'เลนล่าง' }, 'myLane', v => v); const laneOpt = () => $('#laneOpt').classList.toggle('hidden', (MAPS[cfg0.mode] || MAPS.lane1).nl < 2); laneOpt(); $('#modes').querySelectorAll('.chip').forEach(c => c.addEventListener('click', laneOpt));
  $('#start').onclick = () => { Snd.init(); Snd.play('confirm', 0.6); if (MOBILE && FS_OK) goFull(true); startMatch(); };
  $('#lanBtn').onclick = () => { Snd.init(); Snd.play('tap', 0.5); NET.lobby(); };
  $('#howto').onclick = () => { Snd.init(); showModal(`<h2>วิธีเล่น</h2><div class="exp">${howToHtml()}</div><div class="row"><button class="btn gold" id="mClose">เข้าใจแล้ว</button></div>`, 'how'); $('#mClose').onclick = () => { $('#modal').classList.add('hidden'); modalKind = null; }; };
  Snd.bgm('menu');
}
function pickTeams(heroKey) {   // สุ่มเพื่อน/ศัตรูจากฮีโร่ที่เหลือ ให้ทีมมีบทบาทไม่ซ้ำกันถ้าเลือกได้
  const pool = ROSTER.filter(k => k !== heroKey).sort(() => Math.random() - 0.5), blue = [HEROES[heroKey]], red = [];
  const take = (team, n) => { while (team.length < n && pool.length) { const kits = team.map(d => d.kit); let i = pool.findIndex(k => !kits.includes(HEROES[k].kit)); if (i < 0) i = 0; team.push(HEROES[pool.splice(i, 1)[0]]); } };
  take(blue, M.team); take(red, M.team); return { blue, red };
}
function showVS(T) {   // ฉาก VS: ทีมฟ้า (ทีมเรา) ปะทะ ทีมแดง ก่อนเริ่มแมตช์
  const el = $('#vs'), big = T.blue.length === 1;
  const img = d => `${SAGA}portraits/${d.por}.webp`;   // ภาพครึ่งตัวเหมือนกันทุกตัว
  const card = (d, i, red) => `<div class="vc${!red && i === (T.me || 0) ? ' me' : ''}" style="--c:${d.css};--i:${i}"><div class="vg"></div><img src="${img(d)}" alt="">` +
    `<div class="vn"><b style="color:${d.css}">${d.short || d.name}</b><small>${KIT_ROLE[d.kit]}${!red && i === (T.me || 0) ? ' · คุณ' : !red && T.nk && T.nk[i] ? ' · ' + T.nk[i] : ''}</small></div></div>`;
  el.className = big ? 'one' : T.blue.length > 3 ? 'five' : '';
  el.innerHTML = `<div class="vsS b"><div class="vt">ทีมฟ้า <span>ทีมของเรา</span></div><div class="vr">${T.blue.map((d, i) => card(d, i, false)).join('')}</div></div>` +
    `<div class="vsS r"><div class="vt">ทีมแดง <span>ทีมศัตรู</span></div><div class="vr">${T.red.map((d, i) => card(d, i, true)).join('')}</div></div>` +
    `<div class="vsX">VS</div><div class="vsH">${big ? 'ดวล 1 ต่อ 1' : `ทีม ${T.blue.length} ต่อ ${T.blue.length}`} · แตะเพื่อเริ่ม</div>`;
  el.classList.remove('hidden'); void el.offsetWidth; el.classList.add('show');
  Snd.play('whoosh', 0.6); setTimeout(() => Snd.play('slam', 0.7), 450);
  // สุ่มตัวละคร: การ์ดเพื่อนและศัตรูหมุนเปลี่ยนหน้าเร็ว ๆ แล้วหยุดทีละใบ (ใบของผู้เล่นนิ่ง)
  const all = [...T.blue.map(d => [d, false]), ...T.red.map(d => [d, true])], cards = [...el.querySelectorAll('.vc')], pool = ROSTER.map(k => HEROES[k]), timers = []; let lastLock = 0;
  const order = []; for (let i = 0; i < T.blue.length; i++) if (T.nk ? !T.nk[i] : i > 0) order.push(i); for (let i = 0; i < T.red.length; i++) order.push(T.blue.length + i);
  const lock = k => { const c = cards[k], [d, red] = all[k]; if (!c || c.dataset.ok) return; c.dataset.ok = 1; c.classList.remove('roll'); c.querySelector('img').src = img(d); c.style.setProperty('--c', d.css);
    c.querySelector('.vn').innerHTML = `<b style="color:${d.css}">${d.short || d.name}</b><small>${KIT_ROLE[d.kit]}</small>`; c.classList.add('lock'); };
  order.forEach((k, n) => { const c = cards[k]; c.classList.add('roll'); c.querySelector('.vn').innerHTML = '<b>? ? ?</b><small>กำลังสุ่ม</small>'; const at = 900 + n * (order.length > 5 ? 260 : 380); lastLock = at;
    const iv = setInterval(() => { const r = pool[Math.random() * pool.length | 0]; c.querySelector('img').src = img(r); c.style.setProperty('--c', r.css); }, 75); timers.push(iv);
    timers.push(setTimeout(() => { clearInterval(iv); lock(k); Snd.play(all[k][1] ? 'slam' : 'confirm', 0.5); }, at)); });
  const tick = setInterval(() => Snd.play('tap', 0.22), 110); timers.push(tick); timers.push(setTimeout(() => clearInterval(tick), lastLock));
  return new Promise(res => { let done = false; const end = () => { if (done) return; done = true; timers.forEach(t => { clearInterval(t); clearTimeout(t); }); order.forEach(lock); el.classList.add('out'); setTimeout(() => { el.className = 'hidden'; el.innerHTML = ''; res(); }, 380); };
    let armed = false; setTimeout(() => armed = true, lastLock + 250); el.onpointerdown = () => { if (armed) end(); else { timers.forEach(t => { clearInterval(t); clearTimeout(t); }); order.forEach(lock); Snd.play('slam', 0.5); armed = true; } }; setTimeout(end, lastLock + 2400); });
}
async function startMatch() {
  const NS = NET.on ? NET.st : null, heroKey = NS ? NS.me : cfg0.hero; save.set('hero', cfg0.hero); save.set('grade', cfg0.grade); save.set('diff', cfg0.diffKey); save.set('mode', cfg0.mode); save.set('myLane', cfg0.myLane);
  if (G.hero) resetMatch();
  $('#title').classList.add('hidden'); LD.start('กำลังสร้างสนามรบ'); Snd.init();
  const C0 = NS || cfg0; M = MAPS[C0.mode] || MAPS.lane1;
  G.cfg = { mode: C0.mode, hero: heroKey, grade: C0.grade, diffKey: C0.diffKey, diff: DIFF[C0.diffKey], diffK: { tower: C0.diffKey === 'easy' ? 0.7 : 1 } };
  await new Promise(r => setTimeout(r, 30));
  clearWorld(); await buildMap();
  const T = NS ? { blue: NS.blue.map(k => HEROES[k]), red: NS.red.map(k => HEROES[k]), me: NS.slot, nk: NS.blue.map((k, i) => NS.hm[i] ? NS.hm[i].n : '') } : pickTeams(heroKey), needS = d => d.pose && A.manifest[d.pose + '-idle'] ? [] : Object.values(d.sheets || {});
  LD.text('กำลังโหลดฮีโร่และเสียง');
  const sndAll = Promise.all([...Object.values(Snd.wait), ...[...T.blue, ...T.red].flatMap(d => ['u_', 's_', 'k_', 'd_'].map(x => Snd.load('@vo/' + x + d.id)))].map(p => LD.add(p)));   // เสียงทั้งชุด (รอไม่เกิน 9 วินาที เน็ตช้าก็เข้าเกมได้)
  await Promise.all([loadSheets([...T.blue, ...T.red].flatMap(needS)), loadHeroArt([...T.blue, ...T.red]), ...[...T.blue, ...T.red].map(d => LD.add(preImg(`${SAGA}portraits/${d.por}.webp`))), Promise.race([sndAll, new Promise(r => setTimeout(r, 9000))])]);
  G.dying = []; if (NS) UID = 1;   // เล่นกับเพื่อน: เลขประจำหน่วยตรงกันทุกเครื่อง
  buildBases();
  // ผู้เล่นเลนกลาง (3 เลน) · บอทเพื่อนเลนบน/ล่าง · บอทศัตรูคนละเลน
  const myL = +cfg0.myLane || 0, rest = [1, 0, 0, 2, 2]; rest.splice(rest.indexOf(myL), 1); const lanes3 = [myL, ...rest], redLanes = [1, ...[0, 0, 2, 2].sort(() => Math.random() - 0.5)];   // 5 ต่อ 5: กลาง 1 บน 2 ล่าง 2
  T.blue.forEach((d, i) => { const hm = NS ? NS.hm[i] : null, mine = NS ? i === NS.slot : i === 0, u = spawnHero(BLUE, d, mine, M.nl > 1 ? (NS ? NS.bl[i] : lanes3[i]) : 0, i, NET.host && hm && !mine ? hm.id : null);
    if (hm) { u.nick = hm.n; u.hum = 1; u.tag.style.color = mine ? '#9fffb0' : '#ffe9a0'; } if (mine) G.hero = u; });
  T.red.forEach((d, i) => { const u = spawnHero(RED, d, false, M.nl > 1 ? (NS ? NS.rl[i] : redLanes[i]) : 0, i); if (i === 0) G.foe = u; });
  const hd = HEROES[heroKey];
  $('#hPor').style.backgroundImage = `url(${SAGA}portraits/${hd.por}.webp)`; $('#hName').textContent = hd.name; $('#hName').style.color = hd.css;
  const icon = (el, ic) => { el.style.backgroundImage = `url(${ART}icons.webp)`; el.style.backgroundSize = '400% 600%'; el.style.backgroundPosition = `${(ic % 4) * 100 / 3}% ${Math.floor(ic / 4) * 100 / 5}%`; };
  ['#bS1', '#bS2', '#bS3'].forEach((id, i) => { const el = $(id); if (!skIcon(el, hd.id, i) && A.art.icons) icon(el, hd.icons[i]); el.title = hd.sk[i]; });
  if (A.art.icons) { const r = $('#bRec'); icon(r, 9); r.firstChild.textContent = ''; if (!skIcon($('#bAtk'), hd.id, 3)) icon($('#bAtk'), 12); $('#bAtk').classList.add('img'); }
  // แถบทีม (รูปหน้า + เลือด)
  const ro = $('#roster'); ro.innerHTML = [BLUE, RED].map(t => `<div class="side ${t ? 'r' : 'b'}">${G.heroes.filter(h => h.team === t).map(h => `<div class="ri${h.hum ? ' hu' : ''}${h === G.hero ? ' me' : ''}" data-id="${h.id}"><img src="${SAGA}portraits/${h.def.por}.webp" alt=""><i></i><em></em></div>`).join('')}</div>`).join('');
  for (const h of G.heroes) h.rost = ro.querySelector(`[data-id="${h.id}"]`);
  ro.classList.toggle('hidden', M.team === 1);
  LD.text('กำลังเตรียมฉาก'); await warmGpu();
  if (NS) { LD.text('รอเพื่อนโหลดเกมให้ครบ'); await NET.ready(); if (!NET.on) return; }
  LD.end(); $('#game').classList.remove('hidden');
  camera.position.set(G.hero.x, 0, 0).add(CAM_OFF);
  applyQuality(); setupPost();
  G.paused = true; await showVS(T);
  G.paused = NET.client ? true : false; last = performance.now(); Snd.bgm(M.nl > 1 ? 'b5' : 'b3'); if (NS) NET.begin();
  announce('ศึกเลนเทคโน!', M.team > 1 ? `ทีม ${M.team} ต่อ ${M.team} · ทำลายฐานแดงให้ได้!` : 'ทำลายฐานแดงของ ' + T.red[0].name + ' ให้ได้!', '#ffe080'); setTimeout(() => { Vo.say('a_welcome', 4); Vo.say('voice/v_fight', 4, 9000); }, 250);   // ยินดีต้อนรับ › FIGHT!
  later(() => announce('FIGHT!', '', '#ffe080'), 4500);
  for (const d of [...T.blue, ...T.red]) for (const x of ['u_', 's_', 'k_', 'd_']) Snd.load('@vo/' + x + d.id);   // ตะโกนไม้ตายของฮีโร่ในแมตช์
  window.__lane = { NET, step, ALLY, botSim(maxT = 1500) { const h = G.hero; h.player = false; h.prof = ALLY; h.dmgMul = ALLY.dmg; h.hpMul = ALLY.hp; let n = 0; while (!G.over && G.time < maxT && n++ < 60000) step(0.05); const tw = t => G.towers.filter(x => x.team === t && x.alive).length; return { t: Math.round(G.time), over: !!G.over, core: G.towers.filter(x => x.kind === 'core').map(x => Math.round(x.hp)), towers: [tw(0), tw(1)], lv: G.heroes.map(x => x.lv), kd: G.heroes.map(x => x.kills + '/' + x.deaths) }; }, Snd, Vo, renderer, scene, sun, camera, blobs, G, M, KITS, castSkill, askQuestion, damage, gainXp, skUp, flash, projSprite, PROJ_DEF, playerPick, HEROES, input, LANES, terrainH, walkable, setQ: q => { Q = q; applyQuality(); setupPost(); },
    sim(sec, fn) { const n = Math.round(sec * 30); for (let i = 0; i < n && !G.paused; i++) { fn && fn(i); step(1 / 30); syncVisuals(1 / 30); } syncCamera(1); syncVisuals(0); syncBars(); drawMini(); syncHud(); render();
      const S = G.towers.map(t => Math.round(t.hp)); return { t: G.time.toFixed(1), hero: [G.hero.x.toFixed(1), G.hero.z.toFixed(1), Math.round(G.hero.hp), G.hero.lv, G.hero.dead ? 'dead' : 'alive'], heroes: G.heroes.map(h => (h.team ? 'R' : 'B') + h.def.id + ':' + h.lv + ':' + (h.dead ? 'X' : Math.round(100 * h.hp / h.maxHp)) + ':' + (h.mode || '-') + '@' + h.x.toFixed(0) + ',' + h.z.toFixed(0)), kills: G.kills.join(':'), towers: S.join(','), minions: G.units.filter(u => u.alive && u.kind === 'minion').length }; } };
}
function resetMatch() {   // ล้างแมตช์ในหน้าเดิม (ไม่โหลดหน้าใหม่: เร็ว และไม่หลุดเต็มจอบนมือถือ)
  try { Vo.stop(); } catch (e) { } try { pickSrc?.stop(); } catch (e) { }
  aimS = null; aimG = null; FX.length = 0; for (const f of floats) f.el.remove(); floats.length = 0; barsEl.innerHTML = '';
  $('#modal').classList.add('hidden'); modalKind = null; for (const id of ['#game', '#dead', '#recall', '#bLv', '#aimX']) $(id)?.classList.add('hidden');
  for (const id of ['#announce', '#banner', '#cutin', '#dangerV', '#ultDim']) $(id)?.classList.remove('show');
  input.mx = input.mz = 0; input.atk = false; input.atkT = 0; input.atkMode = null; input.skQ = null; G.lock = null; G.ping = null; G.camPeek = null; input.keys.clear(); NET.matchReset(); resetG(); clearWorld();
}
let switching = false;
async function goHome(keep) { if (switching) return; switching = true; try { if (NET.on && keep !== true) NET.leave(); resetMatch(); LD.start('กำลังกลับหน้าแรก'); await new Promise(r => setTimeout(r, 20)); M = MAPS[cfg0.mode] || MAPS.lane1; await buildMap(); titleScreen(); } finally { switching = false; } }
async function playAgain() { if (switching) return; switching = true; try { await startMatch(); } finally { switching = false; } }
function clearWorld() {   // ล้างฉากของเมนู (แผนที่ตัวอย่าง) ก่อนสร้างแผนที่จริง
  for (const m of [...billboards]) removeMesh(m); for (const b of [...blobs]) removeMesh(b);
  for (const o of [...scene.children]) if (o !== hemi && o !== sun && o !== sun.target) { scene.remove(o); o.geometry?.dispose(); }
  G.obstacles = []; G.tall = []; G.water = null; G.motes = null; NAV = null;
}

// @@LAN-BEGIN
// ═════════ รอบ 42 (9 ธ.ค. 2569): เล่นกับเพื่อนในวง Wi-Fi/แลนเดียวกัน ═════════
// ทุกคนอยู่ทีมฟ้า สู้ทีมบอทสีแดง 2–4 เครื่อง · เครื่องหัวหน้าห้องคำนวณเกมทั้งหมด เครื่องเพื่อนส่งปุ่มที่กดและรับภาพสถานะ ~12 ครั้งต่อวินาที
// เชื่อมต่อแบบเดียวกับ Techno Arena: WebRTC data channel ฝากข้อมูลเชื่อมต่อผ่านเซิร์ฟเวอร์เกม (partyHost/partyJoin/partyPoll/partyAnswer/partyClose) รหัสห้อง 4 หลัก
// ไฟล์นี้ถูกใส่เข้า game.js ระหว่างเครื่องหมาย LAN-BEGIN กับ LAN-END ด้วย patch_round42.py (แก้ที่นี่แล้วรันสคริปต์ใหม่)
const LAN_URL = 'https://script.google.com/macros/s/AKfycbzc0MyPQ_eiHeQAs_jV6373tYxpou37iRrisu9VRALQdSFkpoa_UTkZMOD4ug-bGxqK8Q/exec';
const LAN_ICE = [{ urls: 'stun:stun.l.google.com:19302' }], LAN_MAX = 4, LAN_QSEC = 20;
const LAN_LINK = 'เชื่อมต่อกับเครื่องหัวหน้าห้องไม่ได้ Wi-Fi ของโรงเรียนอาจกันไม่ให้เครื่องคุยกันเอง ลองให้ทุกเครื่องต่อฮอตสปอตจากมือถือเครื่องเดียวกัน แล้วสร้างห้องใหม่';
const LAN_GRADE = { 4: 'ป.4', 5: 'ป.5', 6: 'ป.6', 0: 'รวมทุกชั้น', '-1': 'ไม่มีคำถาม' };
const LAN_MT = ['melee', 'ranged', 'siege'], LAN_NT = ['beetle', 'beetle_s', 'golem', 'golem_s', 'dragon'];
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
const lanSleep = ms => new Promise(r => setTimeout(r, ms));
const lanWait = (fn, ms) => new Promise(res => { const t0 = performance.now(); (function chk() { const v = fn(); if (v) return res(v); if (performance.now() - t0 > ms) return res(null); setTimeout(chk, 120); })(); });
const lanEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lanName = s => String(s || '').replace(/[<>&"'\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12);
function human(u) { return !!u && (!!u.player || !!u.net); }   // ฮีโร่ที่คนบังคับ (เครื่องนี้หรือเครื่องเพื่อน)
function sayDo(kind, a) { if (kind === 'banner') banner(...a); else if (kind === 'announce') announce(...a); else if (kind === 'vo') Vo.say(...a); else if (kind === 'snd') Snd.play(...a); else if (kind === 'shake') shake(...a); }
function say(h, kind, ...a) { if (!h) return; if (h.player) sayDo(kind, a); else if (h.net) NET.to(h.net, { t: 'say', k: kind, a }); }   // ข้อความถึงคนบังคับฮีโร่ตัวนั้น
function sayAll(kind, ...a) { sayDo(kind, a); if (NET.host) NET.bcast({ t: 'say', k: kind, a }); }   // ข้อความถึงทุกเครื่อง

const NET = {
  ses: null, st: null, seq: 0, lastSnap: 0, lastIn: 0, fx: [], mob: new Map(), hero: new Map(), shots: new Map(), tq: null, cq: null, rxSeq: -1, rxAt: 0, hp: false, tapN: 0, tapT: 0, sid: 1, stallT: 0,
  get on() { return !!this.st; },
  get host() { return !!this.st && !!this.ses && this.ses.host; },
  get client() { return !!this.st && !!this.ses && !this.ses.host; },
  bcast(m, fast) { const s = this.ses; if (!s || !s.host) return; const j = typeof m === 'string' ? m : JSON.stringify(m); s.members.forEach(x => { if (x.peer && x.peer.open) x.peer.send(j, fast); }); },
  to(pid, m) { const s = this.ses, x = s && s.host && s.members.get(pid); if (x && x.peer && x.peer.open) x.peer.send(m); },
  send(m, fast) { const s = this.ses; if (s && !s.host && s.hostPeer && s.hostPeer.open) s.hostPeer.send(m, fast); },
  fxTo(h, e) { const s = this.ses, x = s && s.host && s.members.get(h.net); if (x && x.peer && x.peer.open && x.ofx.length < 40) x.ofx.push(e); },
  quiz(h, kind, i) { if (this.client) this.send({ t: 'qreq', k: kind, i: i | 0 }); else if (this.host) lanQuizOpen(h, kind, i | 0); },
  ping(ty) { if (this.client) this.send({ t: 'pg', ty }); else if (this.host) lanPing(G.hero, ty); },
  cCast(u, i, dir, tgt, pt) { if (u.dead || u.lv < (SK(u, i).lv || (i === 1 ? 2 : 1)) || u.skCd[i] > 0.6 || u.stun > G.time + 0.7) return true; this.send({ t: 'sk', i, d: dir ? [r2(dir[0]), r2(dir[1])] : 0, g: tgt ? tgt.id : 0, p: pt ? { x: r1(pt.x), z: r1(pt.z) } : 0 }); return true; },
  cFlash(u, dir) { if (u.dead || (u.flashCd || 0) > G.time) return false; this.send({ t: 'fl', d: dir ? [r2(dir[0]), r2(dir[1])] : 0 }); return true; },
  matchReset() { this.fx = []; this.mob = new Map(); this.hero = new Map(); this.shots = new Map(); this.tq = null; this.cq = null; this.rxSeq = -1; this.rxAt = 0; this.hp = false; this.lastSnap = 0; },
  leave() {   // ออกจากห้อง ปิดสายทั้งหมด (ไม่แตะหน้าจอ)
    const s = this.ses; this.st = null; this.ses = null; if (!s) return; s.closed = true; clearInterval(s.hb); clearTimeout(s.pollT); removeEventListener('pagehide', lanHide0);
    if (s.host) { s.members.forEach(x => { if (x.peer) { x.peer.send({ t: 'bye' }); const p = x.peer; p.onclose = null; setTimeout(() => p.close(), 150); } }); for (const p of Object.values(s.links)) { p.onclose = null; setTimeout(() => p.close(), 150); } lanSig('partyClose', { code: s.code, id: s.id }).catch(() => { }); }
    else if (s.hostPeer) { const p = s.hostPeer; p.send({ t: 'bye' }); p.onclose = null; setTimeout(() => p.close(), 150); }
  },
  lobby() { lanChoose(''); },
  async ready() {   // โหลดฉากเสร็จ: รอทุกเครื่องโหลดให้ครบก่อนเข้าฉากเปิดตัว
    const s = this.ses, st = this.st; if (!s || !st) return;
    this.hero = new Map(G.heroes.map(h => [h.id, h]));
    if (s.host) {
      s.members.forEach(m => { if (m.id === s.id) return; m.unit = G.heroes.find(h => h.net === m.id) || null; m.ofx = []; m.tapN = 0; if (m.unit) lanBind(m, m.peer && m.peer.open); });
      await lanWait(() => this.st !== st || [...s.members.values()].every(m => m.id === s.id || m.rdy || !m.peer || !m.peer.open), 45000);
      if (this.st === st) this.bcast({ t: 'go1', mid: st.mid });
    } else { this.send({ t: 'rdy', mid: st.mid }); await lanWait(() => this.st !== st || s.go1 === st.mid || s.closed, 60000); }
  },
  begin() {   // จบฉากเปิดตัว: เริ่มเดินเวลาเกมพร้อมกันทุกเครื่อง
    const s = this.ses, st = this.st; if (!s || !st) return; s.stage = 'play'; G.paused = true;
    for (const h of G.heroes) if (h.hum && h.rost && h.nick) h.rost.insertAdjacentHTML('beforeend', '<b>' + lanEsc(h.nick) + '</b>');
    const go = () => { if (this.st !== st || G.over) return; s.started = st.mid; if (this.tq || this.cq) return; G.paused = false; last = performance.now(); };
    if (s.host) lanWait(() => this.st !== st || [...s.members.values()].every(m => m.id === s.id || m.vs || !m.peer || !m.peer.open), 9000).then(() => { if (this.st !== st) return; this.bcast({ t: 'go', mid: st.mid }); go(); });
    else { this.send({ t: 'vs', mid: st.mid }); lanWait(() => this.st !== st || s.go === st.mid, 12000).then(go); }
  },
  hostEnd(win) { const s = this.ses; if (!s) return; s.stage = 'end'; lanSend(); this.bcast({ t: 'end', w: win ? 1 : 0, kd: G.heroes.map(h => [h.id, h.kills, h.deaths, h.assists, h.lv]) }); },
  endRow() { return this.ses && this.ses.host ? '<button class="btn gold" id="mRoom">กลับไปที่ห้อง เล่นอีกรอบ</button><button class="btn" id="mHome">ออกจากห้อง</button>' : '<span class="lanWaitH">รอหัวหน้าห้องพากลับไปที่ห้อง</span><button class="btn" id="mHome">ออกจากห้อง</button>'; },
  endBind() { $('#mHome').onclick = () => goHome(); const r = $('#mRoom'); if (r) r.onclick = () => { this.bcast({ t: 'room' }); lanBackToRoom(); }; },
  tick() {   // เรียกทุกเฟรมระหว่างแมตช์ (รวมตอนเกมหยุด)
    const s = this.ses, t = performance.now(); if (!s || !this.st) return;
    if (!s.host) {
      if (t - this.lastIn >= 50) { this.lastIn = t; let mx = input.mx, mz = input.mz; const k = input.keys;
        if (k.has('a') || k.has('arrowleft')) mx -= 1; if (k.has('d') || k.has('arrowright')) mx += 1; if (k.has('w') || k.has('arrowup')) mz -= 1; if (k.has('s') || k.has('arrowdown')) mz += 1;
        if (input.atkT > G.time && input.atkT !== this.tapT) { this.tapT = input.atkT; this.tapN++; }
        this.send({ t: 'in', x: r2(mx), z: r2(mz), a: input.atk || k.has('j') || k.has(' ') ? 1 : 0, m: input.atkMode || 0, n: this.tapN }, true); }
      if (this.rxAt && !G.over && s.started && t - this.rxAt > 2500 && t > this.stallT) { this.stallT = t + 4000; banner('รอสัญญาณจากเครื่องหัวหน้าห้อง', '#ffd25a', 2500); }
      return;
    }
    if (this.tq) lanQuizTick(t);
    s.members.forEach(m => { if (m.inp && t - (m.inAt || t) > 1200) { m.inp.mx = m.inp.mz = 0; m.inp.atk = false; } });
    if (!G.over && t - this.lastSnap >= (G.paused ? 250 : 80)) { this.lastSnap = t; lanSend(); }
  },
  cstep(dt) {   // เครื่องเพื่อน: ไม่คำนวณเกมเอง แค่เดินเวลา ขยับภาพตามสถานะล่าสุด และเดินฮีโร่ตัวเองล่วงหน้าให้ตอบสนองไว
    G.time += dt; coach();
    if (G.timers.length) { const due = G.timers.filter(x => x.t <= G.time); if (due.length) { G.timers = G.timers.filter(x => x.t > G.time); for (const x of due) x.fn(); } }
    const h = G.hero, k = 1 - Math.exp(-dt * 14);
    for (const u of G.heroes) { u.px = u.x; u.pz = u.z; }
    lanPredict(h, dt);
    for (const u of G.units) { if (!u.alive || u === h || u.tx === undefined) continue; u.x += (u.tx - u.x) * k; u.z += (u.tz - u.z) * k; }
    for (const u of G.heroes) { u.vx = (u.vx || 0) * 0.7 + (u.x - u.px) / dt * 0.3; u.vz = (u.vz || 0) * 0.7 + (u.z - u.pz) / dt * 0.3; }
    lanSense(h); lanShots(dt); tickFx(dt);
    const S = G.shrine; if (S) { const on = S.ready <= 0; S.glow.material.opacity = on ? 0.5 + 0.3 * Math.sin(G.time * 4) : 0.12; S.ring.material.color.set(on ? 0xffd25a : 0x667788); setFill(S, on ? S.prog : 0); S.fill.material.color.set(S.whoT === RED ? 0xff5a5a : 0xffd25a); }
    for (const o of G.orbs) if (o.mesh) o.mesh.position.y = terrainH(o.x, o.z) + 0.2 + Math.sin(G.time * 3) * 0.15;
    if (h.recall) $('#recI').style.width = (100 * (1 - h.recall / 4)) + '%';
    if (G.units.length > 160) G.units = G.units.filter(u => u.alive || (u.kind !== 'minion' && u.kind !== 'neutral'));
  },
};
function lanHide0() { const s = NET.ses; if (!s) return; if (s.host) NET.bcast({ t: 'bye' }); else if (s.hostPeer) s.hostPeer.send({ t: 'bye' }); }

// ───────── ฝากข้อมูลเชื่อมต่อผ่านเซิร์ฟเวอร์เกม (ชุดเดียวกับ Techno Arena) ─────────
async function lanSig(fn, args) {
  let res = null;
  for (let i = 0; ; i++) {
    const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 25000);   // ไม่รอคำตอบเกิน 25 วินาทีต่อครั้ง (สั้นกว่านี้คำขอที่เซิร์ฟเวอร์รับไปแล้วจะหาย)
    try { res = await fetch(LAN_URL, { method: 'POST', body: JSON.stringify({ fn, args: args || {} }), redirect: 'follow', signal: ac.signal }); clearTimeout(tm); break; }
    catch (e) { clearTimeout(tm); if (i >= 2) throw new Error(e && e.name === 'AbortError' ? 'เซิร์ฟเวอร์ตอบช้าเกินไป สัญญาณ Wi-Fi อาจไม่ดี ลองใหม่อีกครั้ง' : 'ต่ออินเทอร์เน็ตไม่ได้ ตรวจ Wi-Fi แล้วลองใหม่'); await lanSleep(600 * (i + 1)); }
  }
  let j = null; try { j = await res.json(); } catch (e) { }
  if (!j) throw new Error('เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง ลองใหม่อีกครั้ง');
  if (!j.ok) throw new Error(j.error || 'เกิดข้อผิดพลาด');
  return j.data;
}
function lanMyId() { let id = ''; try { id = sessionStorage.getItem('lane_pid') || ''; } catch (e) { }
  if (!/^[A-Za-z0-9]{8,16}$/.test(id)) { id = ''; const c = 'abcdefghijkmnpqrstuvwxyz23456789'; for (let i = 0; i < 10; i++) id += c[Math.floor(Math.random() * c.length)]; try { sessionStorage.setItem('lane_pid', id); } catch (e) { } }
  return id; }
// สายเชื่อมต่อหนึ่งเส้น: ช่อง s (เร็ว ไม่ส่งซ้ำ) สำหรับสถานะ · ช่อง e (ส่งครบตามลำดับ) สำหรับเหตุการณ์
function lanPeer() {
  const pc = new RTCPeerConnection({ iceServers: LAN_ICE });
  const s = pc.createDataChannel('s', { negotiated: true, id: 0, ordered: false, maxRetransmits: 0 }), e = pc.createDataChannel('e', { negotiated: true, id: 1, ordered: true });
  const peer = { pc, open: false, closed: false, last: performance.now(), onmsg: null, onclose: null }; let n = 0;
  const opened = () => { if (++n === 2 && !peer.closed) { peer.open = true; peer.last = performance.now(); } };
  const recv = ev => { peer.last = performance.now(); let m = null; try { m = JSON.parse(ev.data); } catch (x) { return; } if (m && peer.onmsg) { try { peer.onmsg(m); } catch (x) { console.error(x); } } };
  [s, e].forEach(ch => { ch.onopen = opened; ch.onmessage = recv; ch.onclose = () => peer.close(); });
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' || pc.connectionState === 'closed') peer.close(); };
  peer.close = () => { if (peer.closed) return; peer.closed = true; peer.open = false; try { pc.close(); } catch (x) { } const f = peer.onclose; peer.onclose = null; if (f) f(); };
  peer.send = (m, fast) => { const ch = fast ? s : e; if (ch.readyState !== 'open') return; if (fast && ch.bufferedAmount > 64000) return; try { ch.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch (x) { } };
  return peer;
}
function lanGathered(pc, ms) { return new Promise(res => { if (pc.iceGatheringState === 'complete') return res(); const done = () => { clearTimeout(t); pc.removeEventListener('icegatheringstatechange', chk); res(); }, chk = () => { if (pc.iceGatheringState === 'complete') done(); }, t = setTimeout(done, ms || 2500); pc.addEventListener('icegatheringstatechange', chk); }); }

// ───────── ห้อง ─────────
function lanNew(host, code) {
  NET.leave();
  const s = NET.ses = { host, code, id: lanMyId(), members: new Map(), roster: null, links: {}, answering: {}, hostPeer: null, hostId: '', stage: 'room', closed: false, cfg: { mode: cfg0.mode, grade: cfg0.grade, diffKey: cfg0.diffKey }, me: { n: lanName(save.get('lanName', '')) || 'ผู้เล่น', h: ROSTER.includes(cfg0.hero) ? cfg0.hero : ROSTER[0] } };
  if (host) { s.hostId = s.id; s.members.set(s.id, { id: s.id, n: s.me.n, h: s.me.h, peer: null }); }
  s.hb = setInterval(lanBeat, 2000); addEventListener('pagehide', lanHide0);
  return s;
}
function lanBeat() { const s = NET.ses; if (!s || s.closed) return; const t = performance.now();
  if (s.host) s.members.forEach(m => { if (!m.peer) return; if (m.peer.open) m.peer.send({ t: 'hb' }); if (t - m.peer.last > 20000) m.peer.close(); });
  else if (s.hostPeer && s.hostPeer.open) { s.hostPeer.send({ t: 'hb' }); if (t - s.hostPeer.last > 20000) s.hostPeer.close(); } }
const lanList = s => s.host ? [...s.members.values()].map(m => ({ id: m.id, n: m.n, h: m.h })) : (s.roster || [{ id: s.id, n: s.me.n, h: s.me.h }]);
function lanRoster() { const s = NET.ses; if (s && s.host) NET.bcast({ t: 'roster', code: s.code, host: s.id, cfg: s.cfg, m: lanList(s) }); }
const lanInp = () => ({ mx: 0, mz: 0, atk: false, keys: new Set(), atkT: 0, atkMode: null, skQ: null, lock: null });
function lanBind(m, on) { const u = m.unit; if (!u) return; if (on) { m.inp = u.inp = lanInp(); m.inAt = performance.now(); u.prof = null; u.dmgMul = 1; } else { m.inp = u.inp = null; u.prof = ALLY; } }   // on = คนบังคับ · off = บอทเล่นแทน
async function lanPoll() {   // หัวหน้าห้อง: ถามเซิร์ฟเวอร์ว่ามีใครขอเข้าห้อง
  const s = NET.ses; if (!s || s.closed || !s.host) return;
  try {
    const r = await lanSig('partyPoll', { code: s.code, id: s.id }); if (s !== NET.ses || s.closed) return;
    if (r.gone) { const r2_ = await lanSig('partyHost', { id: s.id }); if (s !== NET.ses || s.closed) return; s.code = r2_.code; s.answering = {}; lanRoster(); if (s.stage === 'room') lanRoom(); }   // ห้องหลุดจากความจำของเซิร์ฟเวอร์: ขอรหัสใหม่
    (r.wait || []).forEach(w => lanAccept(w.id, w.offer));
  } catch (e) { }
  if (s === NET.ses && !s.closed) s.pollT = setTimeout(lanPoll, s.stage === 'room' ? 1500 : 3000);
}
async function lanAccept(pid, offer) {
  const s = NET.ses; if (!s || s.answering[pid] === offer || !/^[A-Za-z0-9]{4,16}$/.test(pid)) return;
  s.answering[pid] = offer; const old = s.links[pid]; if (old) { old.onclose = null; old.close(); }
  const peer = lanPeer(); s.links[pid] = peer;
  peer.onmsg = m => lanHostMsg(pid, peer, m);
  peer.onclose = () => { if (s.links[pid] === peer) delete s.links[pid]; lanDrop(pid, peer); };
  try { await peer.pc.setRemoteDescription({ type: 'offer', sdp: offer }); await peer.pc.setLocalDescription(await peer.pc.createAnswer()); await lanGathered(peer.pc); if (peer.closed || s.closed) return;
    await lanSig('partyAnswer', { code: s.code, id: s.id, to: pid, answer: peer.pc.localDescription.sdp }); }
  catch (e) { console.warn('lan answer', e); peer.close(); return; }
  setTimeout(() => { if (!peer.open) peer.close(); }, 30000);
}
function lanDrop(pid, peer) {
  const s = NET.ses; if (!s || s.closed) return; const m = s.members.get(pid); if (!m || m.peer !== peer) return;
  if (s.stage === 'room') { s.members.delete(pid); lanRoster(); lanRoom(); return; }
  m.peer = null; lanBind(m, false);
  if (NET.st && G.hero && !G.over) sayAll('banner', m.n + ' หลุดการเชื่อมต่อ บอทเล่นแทนให้ก่อน', '#ffd25a', 2400);
  if (NET.tq && m.unit) { NET.tq.need.delete(m.unit.id); lanQuizCheck(); }
}
function lanHostMsg(pid, peer, m) {
  const s = NET.ses; if (!s || s.closed || !s.host) return;
  if (m.t === 'hello') {
    if (m.g !== 'lane') { peer.send({ t: 'full' }); return; }
    const old = s.members.get(pid), n = lanName(m.n) || 'เพื่อน', h = ROSTER.includes(m.h) ? m.h : ROSTER[0];
    if (s.stage !== 'room') {   // กำลังเล่นอยู่: รับเฉพาะคนเดิมที่สายหลุดแล้วต่อกลับมา
      if (!old || !m.re || !NET.st || m.mid !== NET.st.mid) { peer.send({ t: 'busy' }); return; }
      if (old.peer && old.peer !== peer) { old.peer.onclose = null; old.peer.close(); }
      old.peer = peer; old.ofx = []; lanBind(old, true); peer.send({ t: 'welcome', g: 'lane', id: s.id, re: 1 });
      if (G.hero && !G.over) sayAll('banner', old.n + ' กลับมาเชื่อมต่อแล้ว', '#9fffb0', 1800); return;
    }
    if (!old && s.members.size >= LAN_MAX) { peer.send({ t: 'full' }); return; }
    if (old && old.peer && old.peer !== peer) { old.peer.onclose = null; old.peer.close(); }
    s.members.set(pid, { id: pid, n, h, peer, ofx: [] }); peer.send({ t: 'welcome', g: 'lane', id: s.id }); lanRoster(); lanRoom(); Snd.play('confirm', 0.4); return;
  }
  const mb = s.members.get(pid); if (!mb || mb.peer !== peer) return;
  switch (m.t) {
    case 'hb': break;
    case 'bye': peer.close(); break;
    case 'prof': if (s.stage === 'room') { mb.n = lanName(m.n) || mb.n; if (ROSTER.includes(m.h)) mb.h = m.h; lanRoster(); lanRoom(); } break;
    case 'rdy': mb.rdy = !!NET.st && m.mid === NET.st.mid; break;
    case 'vs': mb.vs = !!NET.st && m.mid === NET.st.mid; break;
    default: if (NET.st && s.stage === 'play' && mb.unit && mb.inp && G.hero && !G.over) lanHostPlay(mb, m);
  }
}
const lanDir = d => Array.isArray(d) && isFinite(d[0]) && isFinite(d[1]) && (d[0] || d[1]) ? norm(+d[0], +d[1]) : null;
const lanUnit = id => G.units.find(u => u.id === id && u.alive) || null;
function lanHostPlay(mb, m) {   // คำสั่งจากเครื่องเพื่อน ตรวจทุกค่าก่อนใช้
  const u = mb.unit, inp = mb.inp;
  switch (m.t) {
    case 'in': inp.mx = clamp(+m.x || 0, -2, 2); inp.mz = clamp(+m.z || 0, -2, 2); inp.atk = !!m.a; inp.atkMode = m.m === 'minion' || m.m === 'tower' ? m.m : null; if (m.n !== mb.tapN) { mb.tapN = m.n; inp.atkT = G.time + 0.8; } mb.inAt = performance.now(); break;
    case 'sk': { if (G.paused) break; const i = m.i | 0; if (i < 0 || i > 2) break; const g = m.g ? lanUnit(m.g | 0) : null, p = m.p && isFinite(m.p.x) && isFinite(m.p.z) ? { x: clamp(+m.p.x, -M.W, M.W), z: clamp(+m.p.z, -M.D, M.D) } : null, a = [i, lanDir(m.d), g, p]; if (!castSkill(u, ...a)) queueSk(u, i, a); break; }
    case 'fl': if (!G.paused) flash(u, lanDir(m.d) || u.aim); break;
    case 'rc': if (!G.paused) startRecall(u); break;
    case 'lk': inp.lock = m.id ? lanUnit(m.id | 0) : null; break;
    case 'buy': { const it = ITEM_BY[m.id]; if (it && !itemBlock(u, it) && u.gold >= it.cost && (u.dead || dist(u, fountain(BLUE)) < 12)) { u.gold -= it.cost; buyItem(u, it); } break; }
    case 'sell': { const it = ITEM_BY[m.id]; if (it && u.items.includes(it.id)) u.gold += sellItem(u, it); break; }
    case 'up': { const i = m.i | 0; if (NOQ() && u.pending > 0 && !u.dead && i >= 0 && i <= 2 && canUp(u, i)) { u.pending--; skUp(u, i); } break; }
    case 'qreq': if (!G.paused && ['level', 'revive'].includes(m.k)) lanQuizOpen(u, m.k, clamp(m.i | 0, 0, 2)); break;
    case 'qa': lanQuizAnswer(u, !!m.ok); break;
    case 'pg': if (!G.paused) lanPing(u, m.ty); break;
  }
}
function lanPing(h, ty) { const tx = { gather: 'รวมพล! มารวมกันตรงนี้', attack: 'บุก! เข้าตีพร้อมกัน', retreat: 'ถอย! กลับมาตั้งหลักก่อน' }[ty]; if (!tx || !h) return;
  G.ping = { type: ty, until: G.time + 8, by: h }; for (const a of G.heroes) if (a.team === h.team && !human(a)) a.think = 0;
  sayAll('banner', (h.nick || h.def.name) + ' บอกว่า ' + tx, '#bfe6ff', 1600); sayAll('snd', 'unlock', 0.4, ty === 'retreat' ? 0.8 : 1.2); }
async function lanConnect(stage, re) {   // เครื่องเพื่อน: ขอเข้าห้อง แล้วต่อสายตรงกับเครื่องหัวหน้าห้อง
  const s = NET.ses; if (!s) throw new Error('ยกเลิกแล้ว');
  const peer = lanPeer(); s.hostPeer = peer; s.welcome = 0; s.full = s.busy = false;
  const dead = () => s.closed || NET.ses !== s;
  try {
    stage('กำลังส่งคำขอเข้าห้อง');
    await peer.pc.setLocalDescription(await peer.pc.createOffer()); await lanGathered(peer.pc); if (dead()) throw new Error('ยกเลิกแล้ว');
    await lanSig('partyJoin', { code: s.code, id: s.id, offer: peer.pc.localDescription.sdp });
    stage('รอเครื่องหัวหน้าห้องตอบรับ'); let ans = ''; const t0 = performance.now();
    while (!ans) { if (dead()) throw new Error('ยกเลิกแล้ว'); if (performance.now() - t0 > 30000) throw new Error('หัวหน้าห้องยังไม่ตอบรับ ให้หัวหน้าห้องเปิดหน้าห้องค้างไว้ แล้วลองเข้าใหม่');
      await lanSleep(1200); let r = {}; try { r = await lanSig('partyPoll', { code: s.code, id: s.id }); } catch (e) { }
      if (r.gone) throw new Error('ไม่พบห้องนี้แล้ว หัวหน้าห้องอาจปิดห้องไป ให้สร้างห้องใหม่'); ans = r.answer || ''; }
    stage('กำลังเชื่อมต่อกับเครื่องหัวหน้าห้อง');
    await peer.pc.setRemoteDescription({ type: 'answer', sdp: ans }); peer.onmsg = m => lanClientMsg(peer, m);
    if (!await lanWait(() => peer.open || peer.closed || dead(), 15000) || !peer.open) throw new Error(dead() ? 'ยกเลิกแล้ว' : LAN_LINK);
    peer.send({ t: 'hello', g: 'lane', n: s.me.n, h: s.me.h, re: re ? 1 : 0, mid: NET.st ? NET.st.mid : 0 });
    await lanWait(() => s.welcome || s.full || s.busy || peer.closed, 8000);
    if (s.full) throw new Error('เข้าห้องนี้ไม่ได้ ห้องอาจมีครบ 4 คนแล้ว หรือรหัสนี้เป็นห้องของเกมอื่น ให้ตรวจรหัสอีกครั้ง');
    if (s.busy) throw new Error('ห้องนี้กำลังเล่นกันอยู่ รอให้จบเกมก่อนแล้วเข้าใหม่');
    if (s.welcome !== 1) throw new Error(s.welcome === -1 ? 'รหัสนี้เป็นห้องของเกมอื่น ให้ตรวจรหัสอีกครั้ง' : LAN_LINK);
  } catch (e) { if (s.hostPeer === peer) { peer.onclose = null; peer.close(); } throw e; }
  peer.onclose = () => lanClientLost(peer);
}
async function lanClientLost(peer) {
  const s = NET.ses; if (!s || s.closed || s.hostPeer !== peer) return;
  if (s.hostBye) return lanFail('หัวหน้าห้องออกจากห้องแล้ว ห้องนี้จึงปิดลง');
  if (s.stage === 'room' || s.stage === 'end' || !NET.st) return lanFail('หลุดจากห้อง สายเชื่อมต่อกับเครื่องหัวหน้าห้องขาด ลองเข้าห้องใหม่อีกครั้ง');
  banner('สายหลุด กำลังต่อกลับไปหาเครื่องหัวหน้าห้อง', '#ffd25a', 4000); const t0 = performance.now(), st = NET.st;
  while (performance.now() - t0 < 25000 && NET.ses === s && !s.closed && NET.st === st) {
    try { await lanConnect(() => { }, true); if (NET.ses === s && G.hero) banner('กลับมาเชื่อมต่อแล้ว เล่นต่อได้เลย', '#9fffb0', 1800); return; } catch (e) { if (s.busy || s.full) break; await lanSleep(1500); }
  }
  if (NET.ses === s && !s.closed) lanFail('หลุดการเชื่อมต่อกับเครื่องหัวหน้าห้อง และต่อกลับไม่ได้ เกมรอบนี้จึงจบสำหรับเครื่องนี้');
}
function lanFail(msg) { NET.leave(); const go = async () => { if (switching) return setTimeout(go, 300); if (G.hero || $('#title').classList.contains('hidden')) await goHome(); lanMsg(msg); }; go(); }
function lanClientMsg(peer, m) {
  const s = NET.ses; if (!s || s.hostPeer !== peer) return; const live = !!NET.st && !!G.hero;
  switch (m.t) {
    case 'welcome': s.welcome = m.g === 'lane' ? 1 : -1; s.hostId = m.id; break;
    case 'full': s.full = true; break;
    case 'busy': s.busy = true; break;
    case 'bye': s.hostBye = true; peer.close(); break;
    case 'roster': s.cfg = m.cfg || s.cfg; s.code = m.code || s.code; s.hostId = m.host; s.roster = Array.isArray(m.m) ? m.m : s.roster; if (s.stage === 'room' && !NET.loadOn) lanRoom(); break;
    case 'start': { const slot = (m.hm || []).findIndex(x => x && x.id === s.id); if (slot < 0 || NET.st) break; s.stage = 'load'; s.go1 = s.go = s.started = 0; NET.st = Object.assign({}, m, { slot, me: m.blue[slot] }); lanHide(); lanStartLocal(); break; }
    case 'go1': s.go1 = m.mid; break;
    case 'go': s.go = m.mid; break;
    case 's': if (live && s.stage !== 'load') lanApply(m); break;
    case 'say': if (live) sayDo(m.k, Array.isArray(m.a) ? m.a : []); break;
    case 'kl': if (live) lanKillSay(m); break;
    case 'ci': { const u = NET.hero.get(m.u); if (live && u) cutIn(u, m.n, true); break; }
    case 'tq': if (live) lanQuizShow(m); break;
    case 'tqe': if (live) lanQuizResult(m); break;
    case 'tqx': if (live) lanQuizClose(); break;
    case 'end': if (live && !G.over) { for (const a of m.kd || []) { const u = NET.hero.get(a[0]); if (u) { u.kills = a[1]; u.deaths = a[2]; u.assists = a[3]; u.lv = a[4]; } } s.stage = 'end'; endGame(!!m.w); } break;
    case 'room': lanBackToRoom(); break;
  }
}
async function lanStartLocal() { if (switching) return setTimeout(lanStartLocal, 300); switching = true; try { await startMatch(); } catch (e) { console.error(e); } finally { switching = false; } }
function lanBackToRoom() {
  const s = NET.ses; if (!s || s.closed || s.stage === 'room') return; NET.st = null; s.stage = 'room';
  if (s.host) { for (const [id, m] of [...s.members]) { if (id !== s.id && (!m.peer || !m.peer.open)) s.members.delete(id); else { m.unit = m.inp = null; m.rdy = m.vs = false; } } lanRoster(); }
  const go = async () => { if (switching) return setTimeout(go, 300); await goHome(); if (NET.ses === s && !s.closed) lanRoom(); }; go();
}
function lanTeams(mode, keys) {   // ฮีโร่ของคนจริงอยู่ช่องแรก ๆ ของทีมฟ้า ที่เหลือสุ่มบอทให้บทบาทไม่ซ้ำถ้าเลือกได้
  const team = MAPS[mode].team, pool = ROSTER.filter(k => !keys.includes(k)).sort(() => Math.random() - 0.5), blue = keys.slice(0, team), red = [];
  const take = (t, n) => { while (t.length < n && pool.length) { const kits = t.map(k => HEROES[k].kit); let i = pool.findIndex(k => !kits.includes(HEROES[k].kit)); if (i < 0) i = 0; t.push(pool.splice(i, 1)[0]); } };
  take(blue, team); take(red, team); return { blue, red };
}
function lanHostStart() {
  const s = NET.ses; if (!s || !s.host || s.stage !== 'room') return; const list = [...s.members.values()], mode = MAPS[s.cfg.mode] ? s.cfg.mode : 'lane1', team = MAPS[mode].team;
  if (list.length < 2 || list.length > Math.min(LAN_MAX, team)) return;
  const T = lanTeams(mode, list.map(m => m.h)), hm = T.blue.map((k, i) => list[i] ? { id: list[i].id, n: list[i].n } : null), pat = [1, 0, 2, 0], left = [1, 0, 0, 2, 2], bl = [];
  for (let i = 0; i < team; i++) { let j = i < list.length ? left.indexOf(pat[i]) : 0; if (j < 0) j = 0; bl.push(left.length ? left.splice(j, 1)[0] : 1); }
  const msg = { t: 'start', mid: 1 + Math.floor(Math.random() * 1e9), mode, grade: s.cfg.grade, diffKey: DIFF[s.cfg.diffKey] ? s.cfg.diffKey : 'easy', blue: T.blue, red: T.red, bl, rl: [1, ...[0, 0, 2, 2].sort(() => Math.random() - 0.5)], hm };
  list.forEach(m => { m.rdy = m.vs = false; m.unit = m.inp = null; }); s.stage = 'load'; s.started = 0; NET.bcast(msg); NET.st = Object.assign({}, msg, { slot: 0, me: T.blue[0] });
  lanHide(); if (MOBILE && FS_OK) goFull(true); lanStartLocal();
}

// ───────── หัวหน้าห้อง: ส่งสถานะเกม ─────────
function lanShotDesc(s) { if (s.nd) return s.nd; let mp = 0; if (!s.tex && s.map) for (const k in A.fx) if (A.fx[k] === s.map) { mp = k; break; }
  return s.nd = [s.tex || 0, s.size || 0.7, s.tint ?? 0xffffff, s.color ?? 0xffffff, mp, s.spin || 0, s.tmap || 0, s.trail ? 1 : 0]; }
function lanSend() {
  const s = NET.ses; if (!s || !s.host || !G.hero) return; const T = G.time, hs = [], ms = [], ts = [], sh = [], S = G.shrine;
  for (const u of G.heroes) { const a = u.actor, fl = (u.stealth > T ? 1 : 0) | (u.buff > T ? 2 : 0) | (u.shield > 0 && u.shieldT > T ? 4 : 0) | (u.spin > T ? 8 : 0) | (u.stun > T ? 16 : 0) | (u.dash ? 32 : 0) | (u.recall ? 64 : 0) | (u.aimT > T - 0.45 ? 128 : 0);
    hs.push([u.id, r2(u.x), r2(u.z), Math.max(0, Math.ceil(u.hp)), u.maxHp, u.lv, u.dead ? Math.max(0.1, r1(u.dead - T)) : 0, u.face, a.cur, a.pn | 0, fl, r2(u.aimX || 0), r2(u.aimZ || 0), u.bush ?? -1, u.kills, u.deaths, u.assists]); }
  for (const u of G.units) { if (!u.alive) continue; const tg = u.target && u.target.alive ? u.target.id : 0;
    if (u.kind === 'minion') ms.push([u.id, u.team * 3 + LAN_MT.indexOf(u.type), r1(u.x), r1(u.z), Math.max(1, Math.round(255 * u.hp / u.maxHp)), (u.face < 0 ? 1 : 0) | (u.lunge > 0 ? 2 : 0) | (u.big ? 4 : 0), tg]);
    else if (u.kind === 'neutral') ms.push([u.id, 6 + LAN_NT.indexOf(u.type), r1(u.x), r1(u.z), Math.max(1, Math.round(255 * u.hp / u.maxHp)), (u.face < 0 ? 1 : 0) | (u.lunge > 0 ? 2 : 0), tg]);
    else if (u.kind === 'tower' || u.kind === 'core') ts.push([u.id, Math.max(1, Math.ceil(u.hp)), tg]); }
  for (const o of G.shots) { if (!o.sid) { o.sid = NET.sid++; o.nn = 0; } const p = o.m.position, e = [o.sid, r1(p.x), r1(p.y), r1(p.z)]; if (o.nn++ < 4) e.push(lanShotDesc(o)); sh.push(e); }
  const fx = NET.fx.length > 140 ? NET.fx.slice(0, 140) : NET.fx; NET.fx = [];
  const base = JSON.stringify({ t: 's', q: NET.seq++, tm: r2(T), pz: G.paused ? 1 : 0, k: G.kills, wv: G.wave, h: hs, m: ms, s: ts, o: sh, fx,
    sl: S ? [r1(Math.min(999, S.ready)), r2(S.prog), S.who ? S.who.team : -1, G.orbs.map(o => o.mesh ? 1 : 0), G.dragon] : 0 }).slice(0, -1);
  s.members.forEach(m => { if (!m.peer || !m.peer.open || !m.unit) return; const h = m.unit, rem = v => v > T ? r1(v - T) : 0;
    const me = [Math.floor(h.gold), Math.floor(h.xp), h.pending, h.skCd.map(r1), h.skR, rem(h.flashCd || 0), h.items, rem(h.buff), rem(h.emp), rem(h.fire), rem(h.ice), h.shield > 0 && h.shieldT > T ? Math.ceil(h.shield) : 0, rem(h.lvWait || 0),
      r2(h.speed * (h.haste > T ? 1.3 : 1) * (h.spin > T ? 1.3 : 1)), r2(h.range), r2(h.st?.cdr || 0), rem(h.stun), r2(h.recall || 0), h.revAsked ? 1 : 0, rem(h.atkLock || 0), rem(h.slow || 0), G.heroes.filter(t => t.team !== h.team && !t.dead && hidden(t, h)).map(t => t.id)];
    m.peer.send(base + ',"me":' + JSON.stringify(me) + ',"ofx":' + JSON.stringify(m.ofx) + '}', true); m.ofx = []; });
}
// เอฟเฟกต์ร่วม: จดการเรียกฟังก์ชันเอฟเฟกต์ชั้นนอกสุดของเครื่องหัวหน้าห้อง แล้วให้เครื่องเพื่อนเรียกซ้ำ
{ let depth = 0; const q = a => a.map(v => typeof v === 'number' ? (Number.isInteger(v) ? v : r2(v)) : v === undefined || typeof v === 'function' ? null : v);
  const wrap = (code, fn, enc) => function (...a) { if (NET.noFx) return null; if (depth || !NET.host) return fn.apply(this, a); depth++; try { const r = fn.apply(this, a), e = enc ? enc(a) : a; if (e) NET.fx.push([code, ...q(e)]); return r; } finally { depth--; } };
  const fxKey = m => { for (const k in A.fx) if (A.fx[k] === m) return k; return null; };
  pop = wrap('p', pop); groundFx = wrap('g', groundFx); burst = wrap('b', burst); smoke = wrap('m', smoke); ringFx = wrap('r', ringFx); slashFx = wrap('s', slashFx); arcFx = wrap('a', arcFx);
  diskFx = wrap('d', diskFx, a => a[4] > 30 ? null : a); falling = wrap('f', falling, a => [a[0], a[1], a[2], typeof a[3] === 'string' ? a[3] : a[3] ? '~' + (fxKey(a[3]) || '') : null, a[4], a[5], a[6]]);
  const play0 = Snd.play; Snd.play = function (n, v, rate, at) { const r = play0.call(this, n, v, rate, at); if (at && n && NET.host && typeof at.x === 'number') NET.fx.push(['S', n, v == null ? null : r2(v), rate == null ? null : r2(rate), r1(at.x), r1(at.z)]); return r; };
}
function lanFx(e) { const u = v => v == null ? undefined : v;
  switch (e[0]) {
    case 'p': pop(e[1], e[2], e[3], e[4], e[5], u(e[6]), u(e[7]), e[8] || {}); break;
    case 'g': groundFx(e[1], e[2], e[3], e[4], u(e[5]), u(e[6]), u(e[7]), u(e[8])); break;
    case 'b': burst(e[1], e[2], e[3], e[4], u(e[5]), u(e[6]), u(e[7]), u(e[8])); break;
    case 'm': smoke(e[1], e[2], e[3], u(e[4]), u(e[5]), u(e[6]), u(e[7])); break;
    case 'r': ringFx(e[1], e[2], e[3], e[4], u(e[5]), u(e[6]), u(e[7]), u(e[8])); break;
    case 's': slashFx(e[1], e[2], e[3], e[4], e[5], e[6], u(e[7])); break;
    case 'a': arcFx(e[1], e[2], e[3], e[4], e[5], u(e[6]), u(e[7])); break;
    case 'd': diskFx(e[1], e[2], e[3], e[4], e[5], u(e[6])); break;
    case 'f': { const mp = typeof e[4] === 'string' && e[4][0] === '~' ? A.fx[e[4].slice(1)] : u(e[4]); falling(e[1], e[2], e[3], mp, u(e[5]), u(e[6]), u(e[7]), () => { }); break; }
    case 'S': Snd.play(e[1], u(e[2]), u(e[3]), { x: e[4], z: e[5] }); break;
  }
}

// ───────── เครื่องเพื่อน: รับสถานะเกมมาแสดง ─────────
function lanMob(a) {   // สร้างลูกน้อง/มอนสเตอร์ป่าตามที่หัวหน้าห้องบอก (ใช้เลขประจำตัวเดียวกัน)
  const keep = UID; UID = a[0]; let u; NET.noFx = true;
  try { if (a[1] < 6) { const team = a[1] / 3 | 0, d0 = G.dragon[team]; G.dragon[team] = a[5] & 4 ? 1 : 0; u = spawnMinion(team, LAN_MT[a[1] % 3] || 'melee', 0, LANES[0]); G.dragon[team] = d0; if (a[5] & 4) u.mesh.material.color.set(0xffe9a0); }
    else u = spawnNeutral(LAN_NT[a[1] - 6] || 'beetle_s', a[2], a[3], null); }
  finally { NET.noFx = false; UID = Math.max(keep, a[0] + 1); }
  u.x = u.tx = u.lx = a[2]; u.z = u.tz = u.lz = a[3]; u.maxHp = 255; u.hp = a[4]; return u;
}
function lanGone(u) {   // หน่วยที่หายไปจากสถานะ = ถูกล้มแล้ว (เอฟเฟกต์ระเบิดมาจากรายการเอฟเฟกต์ร่วม)
  u.alive = false; u.hp = 0; const st = u.kind === 'tower' || u.kind === 'core';
  if (u.mesh) { G.dying.push({ m: u.mesh, t: 0, big: st || u.type === 'dragon' }); u.mesh = null; }
  if (st) { G.obstacles = G.obstacles.filter(o => o.st !== u); if (u.rangeRing) scene.remove(u.rangeRing); if (u.beam) { scene.remove(u.beam); u.beam = null; } }
  if (u.bar) { u.bar.remove(); u.bar = null; } if (u.tag) { u.tag.remove(); u.tag = null; } if (u.shadow) { removeMesh(u.shadow); u.shadow = null; } if (u.shadow2) { removeMesh(u.shadow2); u.shadow2 = null; }
  if (G.lock === u) G.lock = null;
}
function lanApply(m) {
  const s = NET.ses, me = G.hero; if (!me || m.q <= NET.rxSeq) return; NET.rxSeq = m.q; NET.rxAt = performance.now(); NET.hp = !!m.pz;
  if (Math.abs(G.time - m.tm) > 0.3) G.time = m.tm; else G.time += (m.tm - G.time) * 0.1;
  const T = G.time; G.kills = m.k; G.wave = m.wv;
  if (s.started && !G.over && !NET.cq && G.paused !== NET.hp) { G.paused = NET.hp; last = performance.now(); }   // หยุด/เล่นต่อตามเครื่องหัวหน้าห้อง
  for (const a of m.h) { const u = NET.hero.get(a[0]); if (!u) continue; const own = u === me, fl = a[10];
    const jump = u.tx === undefined || Math.hypot(a[1] - u.x, a[2] - u.z) > 6; u.tx = a[1]; u.tz = a[2]; if (jump) { u.x = u.px = a[1]; u.z = u.pz = a[2]; }
    if (a[3] < u.hp - 0.5 && u.hp > 0) u.flash = 0.12; u.hp = a[3]; u.maxHp = a[4];
    if (a[5] !== u.lv) { u.lv = a[5]; if (own) recalcLite(u); }
    if (a[6] > 0) { if (!u.dead) { u.deadAt = T; u.recall = 0; if (own) { $('#dead').classList.remove('hidden'); $('#recall').classList.add('hidden'); } } u.dead = T + a[6]; }
    else if (u.dead) { u.dead = 0; u.view = 'side'; if (own) { $('#dead').classList.add('hidden'); closeModalIf('revive'); Snd.play('@respawn', 0.55); Vo.say('a_respawn', 1); } }
    const moving = own && me.aim && !u.dead;
    if (!moving) u.face = a[7];
    if (a[9] !== u.npn) { u.npn = a[9]; const c = a[8], loop = c === 'idle' || c === 'run'; if (own && loop) { if (!moving && u.actor.cur !== 'run' && u.actor.cur !== 'idle') u.actor.play('idle'); } else if (!(loop && u.actor.cur === c)) u.actor.play(c, !loop); }
    u.stealth = fl & 1 ? T + 0.4 : 0; if (!own) { u.buff = fl & 2 ? T + 0.4 : 0; u.shield = fl & 4 ? 1 : 0; u.shieldT = fl & 4 ? T + 0.4 : 0; u.stun = fl & 16 ? T + 0.3 : 0; u.recall = fl & 64 ? 1 : 0; }
    u.spin = fl & 8 ? T + 0.3 : 0; u.dash = fl & 32 ? 1 : null; if (fl & 128) { u.aimT = T; u.aimX = a[11]; u.aimZ = a[12]; }
    u.bush = a[13]; u.kills = a[14]; u.deaths = a[15]; u.assists = a[16]; }
  const seen = new Set(); let u;
  for (const a of m.m) { seen.add(a[0]); u = NET.mob.get(a[0]); if (!u) { u = lanMob(a); NET.mob.set(a[0], u); }
    if (Math.hypot(a[2] - u.x, a[3] - u.z) > 5) { u.x = a[2]; u.z = a[3]; } u.tx = a[2]; u.tz = a[3]; if (a[4] < u.hp) u.flash = 0.12; u.hp = a[4];
    if (!(u.tdm)) u.face = a[5] & 1 ? -1 : 1; if (a[5] & 2) { if (!u.nl) { u.nl = 1; u.lunge = 0.2; if (!u.tdm) u.face = a[5] & 1 ? -1 : 1; } } else u.nl = 0;
    u.target = a[6] ? NET.hero.get(a[6]) || NET.mob.get(a[6]) || null : null; }
  for (const [id, x] of NET.mob) if (!seen.has(id)) { lanGone(x); NET.mob.delete(id); }
  seen.clear(); for (const a of m.s) seen.add(a[0]);
  for (const t of G.towers) { if (!t.alive) continue; if (!seen.has(t.id)) { lanGone(t); continue; } const a = m.s.find(x => x[0] === t.id); if (a[1] < t.hp) t.flash = 0.12; t.hp = a[1]; t.target = a[2] ? NET.hero.get(a[2]) || NET.mob.get(a[2]) || null : null; }
  seen.clear(); const now = performance.now();
  for (const a of m.o) { seen.add(a[0]); let o = NET.shots.get(a[0]);
    if (!o) { const d = a[4]; if (!d) continue; const ms = d[0] ? projSprite(d[0], d[1], d[2]) : fxSprite(d[3], d[1], { map: (d[4] && A.fx[d[4]]) || A.fx.orb || GLOW }); ms.position.set(a[1], a[2], a[3]); o = { m: ms, d, x: a[1], y: a[2], z: a[3], vx: 0, vy: 0, vz: 0, at: now, age: 0 }; NET.shots.set(a[0], o); continue; }
    const dt = Math.max(0.04, (now - o.at) / 1000); o.vx = (a[1] - o.x) / dt; o.vy = (a[2] - o.y) / dt; o.vz = (a[3] - o.z) / dt; o.x = a[1]; o.y = a[2]; o.z = a[3]; o.at = now; o.age = 0; }
  for (const [id, o] of NET.shots) if (!seen.has(id)) { scene.remove(o.m); o.m.material.dispose(); NET.shots.delete(id); }
  if (m.sl) { const S = G.shrine, q = m.sl; S.ready = q[0]; S.prog = q[1]; S.whoT = q[2]; G.dragon = q[4];
    G.orbs.forEach((o, i) => { const on = !!q[3][i]; if (on && !o.mesh) { o.mesh = makeSprite(artTex('n_orb'), 1.6 * artAspect('n_orb'), 1.6, 1); setFrame(o.mesh, { cols: 1, rows: 1 }, 0, false); o.mesh.position.set(o.x, 0, o.z); o.ring = diskFx(o.x, o.z, 1.3, 0x5aff8a, 999, 0.3); }
      else if (!on && o.mesh) { removeMesh(o.mesh); o.mesh = null; if (o.ring) { const f = FX.find(f => f.m === o.ring); if (f) f.life = 0; o.ring = null; } } }); }
  if (!G.paused) for (const e of m.fx || []) { try { lanFx(e); } catch (x) { } }
  const a = m.me; if (a) { const h = me;
    G.gold = a[0]; h.xp = a[1]; h.pending = a[2]; h.skCd = a[3]; h.skR = a[4]; h.flashCd = a[5] ? T + a[5] : 0;
    if (a[6].join() !== h.items.join()) { h.items = a[6]; if (modalKind === 'shop') openShop(); }
    h.buff = a[7] ? T + a[7] : 0; h.emp = a[8] ? T + a[8] : 0; h.fire = a[9] ? T + a[9] : 0; h.ice = a[10] ? T + a[10] : 0; h.shield = a[11]; h.shieldT = a[11] ? T + 1 : 0; h.lvWait = a[12] ? T + a[12] : 0;
    h.speed = a[13]; h.range = a[14]; h.st = { cdr: a[15] }; h.stun = a[16] ? T + a[16] : 0;
    if (!!a[17] !== !!h.recall) $('#recall').classList.toggle('hidden', !a[17]); h.recall = a[17]; h.revAsked = !!a[18]; h.atkLock = a[19] ? T + a[19] : 0; h.slow = a[20] ? T + a[20] : 0;
    for (const t of G.heroes) if (t.team !== h.team) t.netHid = a[21].includes(t.id); }
  if (!G.paused) for (const e of m.ofx || []) {
    if (e[0] === 'dmg') floatText(e[1], e[2], e[3], e[4], e[5] ? '#ff6a6a' : e[6] ? '#ffd25a' : '#fff', e[6] ? 32 : e[7] ? 26 : 18);
    else if (e[0] === 'gold') { if (!(G.coinT > G.time)) { G.coinT = G.time + 0.12; Snd.play('@coin', 0.32); } floatText(e[1], 3, e[2], '+' + e[3], '#ffd25a', 16); coinFly(e[1], 1.6, e[2], e[3]); } }
}
function recalcLite(u) { if (u.lv === 4) Vo.say('a_ultready', 2); }
function lanPredict(h, dt) {   // เดินฮีโร่ตัวเองทันทีที่กด แล้วค่อย ๆ ดึงเข้าหาตำแหน่งจริงจากเครื่องหัวหน้าห้อง
  if (h.tx === undefined) return; let mx = input.mx, mz = input.mz; const k = input.keys;
  if (k.has('a') || k.has('arrowleft')) mx -= 1; if (k.has('d') || k.has('arrowright')) mx += 1; if (k.has('w') || k.has('arrowup')) mz -= 1; if (k.has('s') || k.has('arrowdown')) mz += 1;
  const mL = Math.hypot(mx, mz), free = !h.dead && !(h.stun > G.time) && !h.dash, moving = mL > 0.15 && free; h.aim = mL > 0.15 ? [mx / mL, mz / mL] : null;
  const ex = h.tx - h.x, ez = h.tz - h.z, err = Math.hypot(ex, ez);
  if (!free || err > 3.5) { const c = err > 6 ? 1 : 1 - Math.exp(-dt * 16); h.x += ex * c; h.z += ez * c; return; }
  if (moving) { const fc = h.face; moveUnit(h, mx, mz, h.speed, dt); if (h.atkLock > G.time) h.face = fc; else if (h.actor.cur === 'idle') h.actor.play('run'); }
  else if (h.actor.cur === 'run' && err < 0.6) h.actor.play('idle');
  const c = 1 - Math.exp(-dt * (moving ? 2.5 : 10)); h.x += (h.tx - h.x) * c; h.z += (h.tz - h.z) * c;
}
function lanSense(u) {   // พุ่มที่เรายืนอยู่จางลง + เตือนป้อมกำลังยิงเรา (เหมือนเล่นคนเดียว)
  const b = u.dead ? -1 : bushAt(u.x, u.z);
  if (b !== G.myBush) { for (const [i, op] of [[G.myBush, 1], [b, 0.42]]) for (const sp of G.bushes[i]?.sp || []) { sp.material.opacity = op; sp.material.alphaTest = op < 1 ? 0.12 : 0.5; sp.material.needsUpdate = true; } G.myBush = b; }
  const on = !u.dead && G.towers.some(t => t.alive && t.target === u);
  if (on !== !!G.dangerOn) { G.dangerOn = on; $('#dangerV').classList.toggle('show', on); if (on) { buzz([40, 50, 40]); tip('tower', '⚠ ป้อมกำลังยิงคุณ! ถอยออกจากวงแดง', 3200); } }
  if (!u.dead && u.hp < u.maxHp * 0.25) { if (!u.lowB) { u.lowB = true; buzz([60, 80, 60]); } } else if (u.hp > u.maxHp * 0.4) u.lowB = false;
}
function lanShots(dt) { for (const o of NET.shots.values()) { o.age += dt; const k = Math.min(o.age, 0.2), p = o.m.position, d = o.d; p.set(o.x + o.vx * k, o.y + o.vy * k, o.z + o.vz * k);
  if (d[0] && !d[5] && (o.vx || o.vz)) aimSprite(o.m, o.vx, o.vy, o.vz); if (d[5]) o.m.material.rotation += d[5] * dt;
  if (d[7] && Math.random() < (Q === 'low' ? 0.3 : 0.8)) { const t = fxSprite(d[6] ? 0xffffff : d[3], d[1] * (d[6] ? 0.9 : 0.6), { op: 0.6, map: d[6] && A.fx[d[6]] }); t.position.copy(p); addFx({ m: t, life: 0.18, grow: 0.4, op: 0.6 }); } } }
function lanKillSay(m) {   // ประกาศการล้มฮีโร่ในมุมของเครื่องนี้
  const u = NET.hero.get(m.u), killer = NET.hero.get(m.k), me = G.hero; if (!u) return;
  Snd.play('kill1', 0.8); if (u === me) buzz(220); else if (killer === me) buzz([30, 40, 70]);
  const mine = u.team === RED, who = u === me ? 'คุณถูกล้ม!' : mine ? (killer === me ? 'คุณล้ม ' + u.def.name + '!' : 'ทีมเราล้ม ' + u.def.name + '!') : 'เพื่อน ' + (u.nick || u.def.name) + ' ถูกล้ม!', big = m.big || '';
  Vo.say(m.vo || (u === me ? 'a_dead' : killer === me ? 'a_kill' : mine ? 'a_teamkill' : 'a_allydown'), m.vo ? 3 : u === me || killer === me ? 2 : 1);
  if (u === me || killer === me || M.team === 1 || big) announce(big || who, big ? who + (m.shut ? ' โบนัส +150' : '') : '', mine ? '#9fffb0' : '#ff7a7a'); else banner(who, mine ? '#9fffb0' : '#ff8a8a', 1400);
}

// ───────── คำถามทีม: เกมหยุดทุกเครื่อง ทุกคนตอบข้อเดียวกัน ─────────
function lanQuizOpen(h, kind, i) {   // (หัวหน้าห้อง) h = ฮีโร่ที่ขอคำถาม
  if (!NET.host || G.over || !h) return; const S = G.shrine;
  if (NET.tq) { if (kind === 'shrine') S.ready = 4; else say(h, 'banner', 'มีคำถามค้างอยู่ รอข้อนี้จบก่อนแล้วกดใหม่', '#ffd25a', 1400); return; }
  if (kind === 'level') { if (!h.pending || h.dead || !canUp(h, i)) return; if (h.lvWait > G.time) return say(h, 'banner', 'รออีก ' + Math.ceil(h.lvWait - G.time) + ' วินาที แล้วตอบข้อใหม่', '#ffd25a', 1200); h.pending--; }
  else if (kind === 'revive') { if (!h.dead || h.revAsked) return; h.revAsked = true; }
  else if (kind !== 'shrine') return;
  const q = pickQuestion(), qi = QUESTIONS.indexOf(q), o = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  NET.tq = { h, kind, i, qi, ans: new Map(), need: new Set(G.heroes.filter(x => x.player || (x.net && x.inp)).map(x => x.id)), end: performance.now() + LAN_QSEC * 1000 + 600, done: 0 };
  G.paused = true; const m = { t: 'tq', k: kind, w: h.id, qi, o, s: LAN_QSEC }; NET.bcast(m); lanQuizShow(m);
}
function lanQuizAnswer(h, ok) { const q = NET.tq; if (!q || q.done || !h || q.ans.has(h.id)) return; q.ans.set(h.id, !!ok); lanQuizCheck(); }
function lanQuizCheck() { const q = NET.tq; if (q && !q.done && [...q.need].every(id => q.ans.has(id))) lanQuizEnd(); }
function lanQuizTick(t) { const q = NET.tq; if (!q) return; if (!q.done) { if (t >= q.end) lanQuizEnd(); return; }
  if (t >= q.done) { NET.tq = null; NET.bcast({ t: 'tqx' }); lanQuizClose(); } }
function lanQuizEnd() {
  const q = NET.tq, h = q.h, ok = q.ans.get(h.id) === true, S = G.shrine; q.done = performance.now() + 3800;
  if (q.kind === 'level') { if (ok) skUp(h, q.i); else { h.pending++; h.lvWait = G.time + 6; } }
  else if (q.kind === 'shrine') { if (ok) { giveBuff(h); S.ready = 60; } else S.ready = 25; }
  else if (q.kind === 'revive' && ok && h.dead) h.dead = G.time + Math.max(1, (h.dead - G.time) / 2);
  const r = []; for (const x of G.heroes) if (q.need.has(x.id) || x === h) { const a = q.ans.get(x.id); r.push([x.id, a === true ? 1 : a === false ? 0 : -1]); if (a === true && x !== h) { if (x.player) G.gold += 50; else x.gold += 50; } }
  const m = { t: 'tqe', r }; NET.bcast(m); lanQuizResult(m);
}
function lanQuizShow(m) {
  const q = QUESTIONS[m.qi], w = NET.hero.get(m.w); if (!q || !G.hero) return; const mine = w === G.hero, c = NET.cq = { m, q, mine, w, picked: null };
  G.paused = true; G.qAsked++; if (aimS) aimEnd(false);
  const title = mine ? { level: 'เลเวลอัป! ตอบถูกได้อัปสกิล 1 ขั้น', shrine: 'ศาลความรู้: ตอบถูกได้พลังความรู้ 60 วินาที', revive: 'ตอบถูก ฟื้นเร็วขึ้นครึ่งหนึ่ง' }[m.k] : 'คำถามของ ' + lanEsc(w ? w.nick || w.def.name : 'เพื่อน') + ' ตอบถูกด้วยได้ 50 เหรียญ';
  showModal(`<span class="tag2">${GRADES[q.g] || ''}</span><h2>${title}</h2><div class="lanQT"><i style="animation-duration:${m.s}s"></i></div><div class="lanQN">เกมหยุดรอทุกคนตอบข้อเดียวกัน มีเวลา ${m.s} วินาที</div><div class="q">${q.q}</div><div class="ch">${m.o.map(k => `<button class="btn" data-k="${k}">${q.c[k]}</button>`).join('')}</div><div id="mExp"></div>`, 'tq');
  Snd.play('pop', 0.5);
  document.querySelectorAll('#mCard .ch .btn').forEach(b => b.onclick = () => { if (NET.cq !== c || c.picked !== null) return; const k = +b.dataset.k, ok = k === 0; c.picked = k; if (ok) G.qRight++;
    document.querySelectorAll('#mCard .ch .btn').forEach(x => { if (+x.dataset.k === 0) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
    Snd.play(ok ? 'good' : 'wrong', 0.6); if (ok) Snd.play('@correct', 0.55); Vo.say(ok ? 'a_correct' : 'a_wrong', 2);
    $('#mExp').innerHTML = `<div class="exp"><b>${ok ? 'ถูกต้อง!' : 'ยังไม่ถูก'}</b> ${q.e}<br><small id="lanQW">รอเพื่อนตอบให้ครบ แล้วเกมจะเล่นต่อเอง</small></div>`;
    if (NET.host) lanQuizAnswer(G.hero, ok); else NET.send({ t: 'qa', ok: ok ? 1 : 0 }); });
}
function lanQuizResult(m) {
  const c = NET.cq; if (!c || modalKind !== 'tq') return; const q = c.q, right = m.r.filter(x => x[1] === 1).map(x => { const u = NET.hero.get(x[0]); return u === G.hero ? 'คุณ' : u ? u.nick || u.def.name : ''; }).filter(Boolean);
  const wOk = (m.r.find(x => c.w && x[0] === c.w.id) || [])[1] === 1, wn = c.mine ? 'คุณ' : c.w ? c.w.nick || c.w.def.name : 'เพื่อน';
  const out = { level: wOk ? wn + 'ได้อัปสกิล 1 ขั้น' : wn + 'ยังไม่ได้อัปสกิล ลองข้อใหม่ได้ใน 6 วินาที', shrine: wOk ? wn + 'ได้พลังความรู้ 60 วินาที' : 'ยังไม่ได้พลังจากศาลความรู้ ลองใหม่ได้ใน 25 วินาที', revive: wOk ? wn + 'จะฟื้นเร็วขึ้นครึ่งหนึ่ง' : wn + 'ต้องรอฟื้นตามเวลาเดิม' }[c.m.k] || '';
  if (c.picked === null) { c.picked = -1; document.querySelectorAll('#mCard .ch .btn').forEach(x => { if (+x.dataset.k === 0) x.classList.add('ok'); }); $('#mExp').innerHTML = `<div class="exp"><b>หมดเวลา</b> ${q.e}<br><small id="lanQW"></small></div>`; }
  const el = $('#lanQW'); if (el) el.textContent = (right.length ? 'ตอบถูก: ' + right.join(' · ') : 'รอบนี้ไม่มีใครตอบถูก') + ' › ' + out + ' › กำลังกลับเข้าเกม';
  const bar = $('#mCard .lanQT i'); if (bar) bar.style.animationPlayState = 'paused';
}
function lanQuizClose() { NET.cq = null; closeModalIf('tq'); if (NET.on && !G.over) { G.paused = false; last = performance.now(); } }

// ───────── หน้าจอห้อง ─────────
{ const st = document.createElement('style'); st.textContent = `
#lan{position:fixed;inset:0;z-index:35;display:flex;align-items:center;justify-content:center;background:rgba(3,10,24,.86);padding:max(14px,2.5vh) max(16px,var(--sr,0px)) max(14px,2.5vh) max(16px,var(--sl,0px));pointer-events:auto}
#lan .card{width:min(760px,100%);max-height:100%;touch-action:pan-y}
#lan label{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px;font-weight:600}
#lan input{font-family:inherit;font-size:18px;color:#fff;background:#0b1c3a;border:2px solid #4a7ac0;border-radius:12px;padding:8px 12px;min-width:0;width:11em;user-select:text;-webkit-user-select:text}
#lan input:focus{outline:none;border-color:#ffd25a}
#lanCode{letter-spacing:.3em;text-align:center;font-weight:800;width:7.5em!important}#lanCode::placeholder{letter-spacing:0;font-weight:600}
.lanTwo{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.lanTwo>div{display:flex;flex-direction:column;gap:8px;align-items:stretch;padding:12px;border-radius:14px;background:rgba(0,0,0,.28)}
.lanTwo>div>b{color:#bfe6ff}.lanTwo .btn{text-align:center}.lanTwo input{width:auto!important}
#lanErr{margin-top:10px;color:#ffb0b0;font-size:15px;line-height:1.45}#lanErr:empty{display:none}
.lanSpin{width:54px;height:54px;margin:16px auto 10px;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,210,90,0),#ffd25a);-webkit-mask:radial-gradient(circle,transparent 55%,#000 57%);mask:radial-gradient(circle,transparent 55%,#000 57%);animation:lanspin .9s linear infinite}
@keyframes lanspin{to{transform:rotate(360deg)}}
#lanStep{text-align:center;font-size:18px;font-weight:600}#lanLeft{text-align:center;color:#bfe6ff;font-size:14px;margin-top:6px}
.lanBar{height:8px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden;margin:12px auto 0;max-width:420px}.lanBar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd25a,#ff9a2a);transition:width .25s linear}
.lanCodeBox{display:flex;gap:14px;align-items:center;flex-wrap:wrap;padding:10px 14px;border-radius:14px;background:rgba(0,0,0,.3)}
.lanCodeBox b{font-size:clamp(34px,7vw,54px);letter-spacing:.18em;line-height:1;color:#ffd25a;text-shadow:0 3px 0 #3a1a00}
.lanCodeBox small{display:block;color:#bfe6ff;font-size:13px}.lanCodeBox span{flex:1;min-width:200px;font-size:14.5px;line-height:1.45;color:#dff2ff}
.lanMem{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.lanM{display:flex;gap:8px;align-items:center;padding:6px 12px 6px 6px;border-radius:12px;background:rgba(10,30,60,.85);border:1px solid rgba(140,210,255,.35);min-width:150px}
.lanM.me{border-color:#9fffb0}.lanM img{width:44px;height:44px;border-radius:9px;object-fit:cover;background:#0b1a33}
.lanM b{display:block;font-size:16px}.lanM small{display:block;color:#bfe6ff;font-size:12.5px}.lanM em{font-style:normal;color:#ffd25a}
.lanM.wait{opacity:.55;border-style:dashed}
.lanSub{margin:12px 0 6px;font-weight:800;color:#bfe6ff}
.lanHero{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:6px;max-height:34vh;overflow:auto;touch-action:pan-y}
.lanH{font-family:inherit;color:#fff;background:#0e2448;border:2px solid transparent;border-radius:11px;padding:3px 3px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
.lanH img{width:100%;aspect-ratio:1;object-fit:cover;object-position:top;border-radius:8px}.lanH span{font-size:11.5px;line-height:1.1;white-space:nowrap;overflow:hidden;max-width:100%;text-overflow:ellipsis}
.lanH small{font-size:10px;color:#bfe6ff}.lanH.sel{border-color:#ffd25a;background:#3a2a05}
.lanSet{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}.lanSet>b{min-width:5.2em;color:#bfe6ff;font-weight:600}
#lanNote{margin-top:10px;font-size:15px;color:#ffe9a0;text-align:center;line-height:1.45}
#lan .btn:disabled{opacity:.45;cursor:default}
.lanQT{height:8px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden;margin:6px 0}.lanQT i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ffd25a,#ff7a3a);transform-origin:left;animation:lanq linear forwards}
@keyframes lanq{to{transform:scaleX(0)}}
.lanQN{font-size:13.5px;color:#bfe6ff}
.lanWaitH{align-self:center;color:#bfe6ff;font-size:15px}
body:has(#roster .ri.hu) #pings{margin-top:13px}
#roster .ri.hu{overflow:visible;border-color:#ffd25a}#roster .ri.hu img{border-radius:8px}#roster .ri.me{border-color:#9fffb0}
#roster .ri b{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:1px;font-size:10px;font-weight:600;white-space:nowrap;color:#ffe9a0;text-shadow:0 1px 2px #000,0 0 3px #000}#roster .ri.me b{color:#9fffb0}
@media (max-height:500px){#roster .ri b{font-size:9px;max-width:40px;overflow:hidden;text-overflow:ellipsis}#roster:has(.ri.hu) .side{gap:12px}}
@media (max-height:520px){#lan .card{padding:12px 14px}#lan .card h2{font-size:19px}.lanHero{max-height:30vh;grid-template-columns:repeat(auto-fill,minmax(52px,1fr))}.lanM img{width:34px;height:34px}.lanM{min-width:120px}.lanSpin{width:40px;height:40px;margin:8px auto}.lanCodeBox{padding:6px 12px}.lanTwo>div{padding:8px}#lan .exp{font-size:14px;padding:8px 12px;margin-top:6px}}
@media (max-width:560px){.lanTwo{grid-template-columns:1fr}}`; document.head.appendChild(st); }
function lanShow(html) { let el = $('#lan'); if (!el) { el = document.createElement('div'); el.id = 'lan'; el.innerHTML = '<div class="card"></div>'; document.body.appendChild(el); } el.classList.remove('hidden'); const c = el.firstChild, keep = c.scrollTop; c.innerHTML = html; c.scrollTop = keep;
  c.querySelectorAll('input').forEach(i => { i.addEventListener('keydown', e => e.stopPropagation()); i.addEventListener('keyup', e => e.stopPropagation()); }); return c; }
function lanHide() { $('#lan')?.classList.add('hidden'); }
function lanMsg(text) { lanShow(`<h2>เล่นกับเพื่อน</h2><div class="exp">${lanEsc(text)}</div><div class="row"><button class="btn gold" id="lanOk">ตกลง</button></div>`); $('#lanOk').onclick = () => { Snd.play('tap', 0.5); lanHide(); }; }
function lanChoose(err) {   // หน้าเลือก: สร้างห้อง หรือ เข้าห้อง
  NET.loadOn = false;
  lanShow(`<h2>เล่นกับเพื่อนในวง Wi-Fi เดียวกัน</h2>
    <div class="exp">ทุกคนอยู่ทีมฟ้าด้วยกัน ช่วยกันสู้ทีมบอทสีแดง เล่นพร้อมกันได้ 2 ถึง 4 เครื่อง ทุกเครื่องต้องต่อ Wi-Fi หรือฮอตสปอตเดียวกัน ให้คนหนึ่งกดสร้างห้อง แล้วบอกรหัส 4 หลักให้เพื่อนพิมพ์เข้าห้อง</div>
    <label>ชื่อที่เพื่อนจะเห็น <input id="lanName" maxlength="12" autocomplete="off" placeholder="พิมพ์ชื่อเล่น" value="${lanEsc(lanName(save.get('lanName', '')))}"></label>
    <div class="lanTwo"><div><b>เป็นหัวหน้าห้อง</b><button class="btn gold" id="lanCreate">สร้างห้องใหม่</button></div>
    <div><b>เข้าห้องของเพื่อน</b><input id="lanCode" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="รหัส 4 หลัก"><button class="btn" id="lanJoin">เข้าห้อง</button></div></div>
    <div id="lanErr">${lanEsc(err || '')}</div><div class="row"><button class="btn" id="lanBack">กลับหน้าแรก</button></div>`);
  const nm = () => { const n = lanName($('#lanName').value); save.set('lanName', n); return n; }, errEl = $('#lanErr');
  $('#lanBack').onclick = () => { Snd.play('tap', 0.5); nm(); lanHide(); };
  $('#lanCreate').onclick = () => { Snd.play('confirm', 0.5); nm();
    lanLoad('กำลังสร้างห้อง', 30, async (stage, alive) => { stage('กำลังขอรหัสห้องจากเซิร์ฟเวอร์'); const id = lanMyId(), r = await lanSig('partyHost', { id }); if (!alive()) { lanSig('partyClose', { code: r.code, id }).catch(() => { }); return; } lanNew(true, r.code); lanPoll(); }).then(ok => ok && lanRoom()); };
  const join = () => { const code = $('#lanCode').value.replace(/\D/g, ''); if (code.length !== 4) { errEl.textContent = 'พิมพ์รหัสห้องให้ครบ 4 หลักก่อน แล้วกดเข้าห้อง'; Snd.play('wrong', 0.5); return; } Snd.play('confirm', 0.5); nm();
    lanLoad('กำลังเข้าห้อง ' + code, 50, async stage => { lanNew(false, code); await lanConnect(stage, false); }).then(ok => ok && lanRoom()); };
  $('#lanJoin').onclick = join; $('#lanCode').addEventListener('keydown', e => { if (e.key === 'Enter') join(); });
}
async function lanLoad(label, secs, run) {   // หน้ารอ: บอกขั้นตอน เวลาที่เหลือ ยกเลิกได้ และหมดเวลาเอง
  let done = false, cancelled = false; const t0 = performance.now(); NET.loadOn = true;
  lanShow(`<h2>${lanEsc(label)}</h2><div class="lanSpin"></div><div id="lanStep">กำลังเริ่ม</div><div class="lanBar"><i id="lanBarI"></i></div><div id="lanLeft"></div><div class="row"><button class="btn" id="lanCancel">ยกเลิก</button></div>`);
  const stage = t => { const el = $('#lanStep'); if (!done && el) el.textContent = t; };
  const tick = () => { const left = Math.max(0, secs - (performance.now() - t0) / 1000), a = $('#lanLeft'), b = $('#lanBarI'); if (a) a.textContent = 'รอได้อีก ' + Math.ceil(left) + ' วินาที ถ้ายังไม่สำเร็จจะยกเลิกให้เอง'; if (b) b.style.width = (100 * (1 - left / secs)) + '%'; };
  const iv = setInterval(tick, 250); tick(); let to = 0;
  const stop = new Promise((_, rej) => { $('#lanCancel').onclick = () => { Snd.play('tap', 0.5); cancelled = true; rej(new Error('ยกเลิกแล้ว')); }; to = setTimeout(() => rej(new Error('TIMEOUT')), secs * 1000); });
  try { await Promise.race([run(stage, () => !done), stop]); done = true; NET.loadOn = false; return true; }
  catch (e) { done = true; NET.leave(); lanChoose(cancelled ? '' : e.message === 'TIMEOUT' ? 'ใช้เวลานานเกินไป จึงยกเลิกให้แล้ว ตรวจสัญญาณ Wi-Fi แล้วลองใหม่อีกครั้ง' : e.message); return false; }
  finally { clearInterval(iv); clearTimeout(to); }
}
function lanRoom() {   // หน้าห้อง: รหัส สมาชิก เลือกฮีโร่ ตั้งค่า (หัวหน้าห้อง) เริ่มเกม
  const s = NET.ses; if (!s || s.closed || s.stage !== 'room') return; const list = lanList(s), cap = Math.min(LAN_MAX, (MAPS[s.cfg.mode] || MAPS.lane1).team), n = list.length;
  const por = k => `${SAGA}portraits/${(HEROES[k] || HEROES[ROSTER[0]]).por}.webp`;
  const mem = list.map(m => { const d = HEROES[m.h] || HEROES[ROSTER[0]]; return `<div class="lanM ${m.id === s.id ? 'me' : ''}"><img src="${por(m.h)}" alt=""><div><b>${lanEsc(m.n)}${m.id === s.id ? ' <em>(คุณ)</em>' : ''}</b><small>${d.short || d.name} · ${KIT_ROLE[d.kit]}${m.id === s.hostId ? ' · หัวหน้าห้อง' : ''}</small></div></div>`; }).join('')
    + (n < cap ? '<div class="lanM wait"><div><b>ที่ว่าง</b><small>รอเพื่อนเข้าห้อง</small></div></div>' : '');
  const heroes = ROSTER.map(k => { const d = HEROES[k]; return `<button class="lanH ${k === s.me.h ? 'sel' : ''}" data-k="${k}"><img src="${por(k)}" alt="" loading="lazy"><span style="color:${d.css}">${d.short || d.name}</span><small>${KIT_ROLE[d.kit]}</small></button>`; }).join('');
  const chips = (key, obj, lab) => Object.entries(obj).map(([k, v]) => `<button class="chip ${String(k) === String(s.cfg[key]) ? 'sel' : ''}" data-key="${key}" data-k="${k}">${lab(v)}</button>`).join('');
  const sets = s.host ? `<div class="lanSub">ตั้งค่าเกม (หัวหน้าห้องเป็นคนเลือก)</div><div class="lanSet"><b>โหมด</b>${chips('mode', MAPS, v => v.name)}</div><div class="lanSet"><b>ชุดคำถาม</b>${chips('grade', LAN_GRADE, v => v)}</div><div class="lanSet"><b>ความยาก</b>${chips('diffKey', DIFF, v => v.name)}</div>`
    : `<div class="lanSub">หัวหน้าห้องตั้งค่าเกมไว้ดังนี้</div><div class="exp" style="margin-top:0">โหมด ${(MAPS[s.cfg.mode] || MAPS.lane1).name} · ชุดคำถาม ${LAN_GRADE[s.cfg.grade] ?? 'รวมทุกชั้น'} · ความยาก ${(DIFF[s.cfg.diffKey] || DIFF.easy).name}</div>`;
  const note = !s.host ? 'รอหัวหน้าห้องกดเริ่มเกม ระหว่างนี้เลือกฮีโร่ของคุณได้เลย' : n < 2 ? 'รอเพื่อนเข้าห้องอย่างน้อย 1 คน จึงจะเริ่มเกมได้' : n > cap ? 'โหมดนี้เล่นพร้อมกันได้ ' + cap + ' คน ให้เปลี่ยนเป็นโหมด 3 เลน หรือให้เพื่อนออกจากห้อง 1 คน' : 'พร้อมแล้ว กดเริ่มเกมได้เลย ตำแหน่งที่เหลือในทีมบอทจะเล่นแทน';
  lanShow(`<h2>ห้องเล่นกับเพื่อน (${n} คน · โหมดนี้เล่นได้ ${cap} คน)</h2>
    <div class="lanCodeBox"><div><small>รหัสห้อง</small><b id="lanCodeV">${lanEsc(s.code)}</b></div><span>บอกรหัสนี้ให้เพื่อนที่ต่อ Wi-Fi เดียวกัน ให้เพื่อนกดปุ่ม เล่นกับเพื่อน แล้วพิมพ์รหัสนี้เพื่อเข้าห้อง</span></div>
    <div class="lanMem">${mem}</div><div class="lanSub">เลือกฮีโร่ของคุณ</div><div class="lanHero">${heroes}</div>${sets}
    <div id="lanNote">${note}</div><div class="row">${s.host ? `<button class="btn gold" id="lanGo" ${n < 2 || n > cap ? 'disabled' : ''}>เริ่มเกม</button>` : ''}<button class="btn" id="lanLeave">ออกจากห้อง</button></div>`);
  document.querySelectorAll('#lan .lanH').forEach(b => b.onclick = () => { const k = b.dataset.k; if (!ROSTER.includes(k)) return; s.me.h = cfg0.hero = k; Snd.play('tap', 0.5); pickLine(k);
    if (s.host) { s.members.get(s.id).h = k; lanRoster(); } else { const me = (s.roster || []).find(x => x.id === s.id); if (me) me.h = k; if (s.hostPeer) s.hostPeer.send({ t: 'prof', n: s.me.n, h: k }); } lanRoom(); });
  document.querySelectorAll('#lan .lanSet .chip').forEach(c => c.onclick = () => { if (!s.host) return; const key = c.dataset.key; s.cfg[key] = key === 'grade' ? +c.dataset.k : c.dataset.k; Snd.play('tap', 0.5); lanRoster(); lanRoom(); });
  if ($('#lanGo')) $('#lanGo').onclick = () => { Snd.play('confirm', 0.6); lanHostStart(); };
  $('#lanLeave').onclick = () => { Snd.play('tap', 0.5); NET.leave(); lanChoose(''); };
}
// @@LAN-END

// ───────────────────────── เริ่มต้น ─────────────────────────
(async () => {
  LD.start('กำลังโหลดภาพและแผนที่');
  await loadArt(); M = MAPS[cfg0.mode] || MAPS.lane1; await buildMap();
  LD.text('กำลังโหลดฮีโร่'); await Promise.race([Promise.all([...ROSTER.map(k => LD.add(preImg(`${SAGA}portraits/${HEROES[k].por}.webp`))), LD.add(preImg(ART + 'cover.webp')), LD.add(document.fonts?.ready || 0)]), new Promise(r => setTimeout(r, 7000))]);
  applyQuality(); requestAnimationFrame(frame);
  titleScreen();
  let again = false; try { again = sessionStorage.getItem('lane_again') === '1'; sessionStorage.removeItem('lane_again'); } catch (e) { }
  if (again) startMatch();
})();
