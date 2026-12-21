/* ห้องทั้ง 10 ของ TECHNO ENGINE: ข้อมูลฟอร์ม + ตัวสร้างเนื้อหาห้อง (ข้อมูลจริงจาก window.KK ที่ build.py ใส่ให้) */
(function () {
'use strict';
const K = window.KK;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const link = u => !u ? '#' : /^https?:/.test(u) ? u : K.SITE + u;
const A = (u, cls, inner, extra) => `<a class="${cls}" href="${esc(link(u))}" target="_blank" rel="noopener"${extra || ''}>${inner}</a>`;

/* ฟอร์มตามสีในเรื่อง (COLOR_RULES_v4) · 9 ห้อง 9 ร่างไม่ซ้ำ (ผู้ใช้ 7 ธ.ค. 69):
   Omni = แปลงร่างการเรียนรู้ · Twin ผสานดาบ–หอก (แคนอน) = นิยายมังงะ · ผสานดาบ–ปืนสั้น = อัปเดตล่าสุด · ยูโตะ (ไม่แปลงร่าง) = ที่มา ติดต่อ
   split = ร่างผ่าครึ่ง [ซ้ายจอ = ขวากายวิภาค, ขวาจอ = ซ้ายกายวิภาค] · hero = ชื่อภาพกลางวงแหวนถ้าไม่ใช่ hero-<key> · shout = คำบนชัตเตอร์ตอนเข้าห้อง
   ln = สีเส้นบนแท่น [เส้นนอก, เส้นใน] เฉพาะร่าง 2 สี · ไม่มี = c1 ทั้ง 2 เส้น */
const FORMS = {
  base:   { key: 'base',   label: 'BASE FORM',              th: 'ร่างพื้นฐาน',        c1: '#ff2d8f', c2: '#1a1c22', c3: '#cfd6e0', ink: '#fff', buckle: [.571, .617] },   // หัวเข็มขัดในภาพ hero-base (วัด 7 ธ.ค. 69)
  spear:  { key: 'spear',  label: 'HYPER LIGHTNING SPEAR',  th: 'หอกสายฟ้า',          c1: '#19dcff', c2: '#e3a708', c3: '#f6c531', ink: '#1b1402', ln: ['#19dcff', '#f6c531'] },
  sword:  { key: 'sword',  label: 'PHOTON OVERDRIVE SWORD', th: 'ดาบโฟตอน',           c1: '#ff7a2f', c2: '#13265e', c3: '#ff9c55', ink: '#fff' },
  rifle:  { key: 'rifle',  label: 'PHOTON RIFLE',           th: 'ปืนไรเฟิลโฟตอน',     c1: '#14c977', c2: '#0f2a1f', c3: '#c9d3cf', ink: '#fff' },
  fusion: { key: 'fusion', label: 'SWORD × GUN FUSION',     th: 'ร่างผสานดาบ–ปืนสั้น', c1: '#ff7a2f', c2: '#10263f', c3: '#14c977', ink: '#fff', ln: ['#ff7a2f', '#14c977'], split: [['#ff7a2f', '#13265e'], ['#14c977', '#0f2a1f']] },
  dagger: { key: 'dagger', label: 'TWIN DAGGERS',           th: 'มีดคู่',              c1: '#55c4ff', c2: '#dbe9f6', c3: '#ffffff', ink: '#0b2133' },
  omni:   { key: 'omni',   label: 'OMNI ARSENAL',           th: 'ร่างออมนิ อาร์เซนอล', c1: '#ff2a3d', c2: '#221c12', c3: '#f0bd2b', ink: '#fff', ln: ['#ff2a3d', '#f0bd2b'] },
  twin:   { key: 'twin',   label: 'TWIN · SWORD × SPEAR',   th: 'ร่างทวิน ผสานดาบ–หอก', c1: '#ff7a2f', c2: '#13265e', c3: '#19dcff', ink: '#fff', ln: ['#ff7a2f', '#19dcff'], split: [['#ff7a2f', '#13265e'], ['#19dcff', '#e3a708']] },
  // ห้องนิทาน = อาการิ (ผู้ใช้ 19 ธ.ค. 69 "นิทานไม่เอาตัวค้อนแล้ว เปลี่ยนเป็นอาการิมาแทน") แบบเดียวกับห้องติดต่อที่เป็นครูยูโตะ · สีครามคืนนอน + ทองดาว (กิ๊บดาวของอาการิ)
  akari:  { key: 'akari',  label: 'AKARI',                  th: 'อาการิ',             c1: '#6c5cff', c2: '#161a3a', c3: '#ffd36b', ink: '#fff', ln: ['#6c5cff', '#ffd36b'], hero: 'akari-story', shout: 'มาฟังนิทานกันนะ!', who: 'อาการิ', buckle: [.55, .672] },   // buckle = กลางปกหนังสือในมืออาการิ (การ์ดบินเข้าหนังสือ)
  yuto:   { key: 'yuto',   label: 'YUTO KANZAKI',           th: 'ครูยูโตะ',            c1: '#3f74ff', c2: '#14213d', c3: '#ffffff', ink: '#fff', hero: 'yuto-teacher', shout: 'สวัสดีครับ!', who: 'ครูยูโตะ คันซากิ' },
};

/* ลำดับบนวงแหวน: ร่างสีทองแดง (ดาบ ผสาน ทวิน) ไม่อยู่ติดกัน · short = ชื่อสั้นในเมนูลัด (บรรทัดเดียว) */
const ROOMS = [
  { id: 'class',  tag: 'CLASS', short: 'ห้องเรียน', name: 'ห้องเรียน',          en: 'CLASSROOMS',         form: 'base',   d: 'เลือกชั้น ป.1 ถึง ม.3 แล้วเข้าห้องเรียนของตัวเอง' },
  { id: 'games',  tag: 'GAMES', short: 'คลังเกม', name: 'คลังเกม',            en: 'GAME LIBRARY',       form: 'spear',  d: `เกมการเรียนรู้ ${K.GAMES.length} เกม เลือกตามชั้นและหมวดได้` },
  { id: 'video',  tag: 'VIDEO', short: 'วิดีโอ', name: 'วิดีโอ',              en: 'VIDEO',              form: 'sword',  d: 'คลิปสอน คลิปทัวร์เว็บ และ MV ไซเบอร์ไรเดอร์เทคโน' },
  { id: 'story',  tag: 'STORY', short: 'นิทาน', name: 'นิทานก่อนนอน',        en: 'BEDTIME STORIES',    form: 'akari',  d: `นิทานภาพ 2 ภาษา ไทย อังกฤษ${(K.STORIES || []).length ? ` ${K.STORIES.length} เรื่อง` : ''} มีเสียงอ่าน` },
  { id: 'novel',  tag: 'MANGA', short: 'นิยาย', name: 'นิยายมังงะ',          en: 'MANGA & NOVEL',      form: 'twin',   d: 'อ่านมังงะ ฟังนิยายเสียง และดู MV ไซเบอร์ไรเดอร์เทคโน' },
  { id: 'tools',  tag: 'TOOLS', short: 'เครื่องมือ', name: 'เครื่องมือครู',        en: 'TEACHER TOOLS',      form: 'rifle',  d: 'เครื่องมือห้องเรียน แผนการสอน คะแนน และตัวชี้วัด' },
  { id: 'learn',  tag: 'LEARN', short: 'แปลงร่าง', name: 'แปลงร่างการเรียนรู้',  en: 'LEARNING TRANSFORM', form: 'omni',   d: 'คาบคอมพิวเตอร์ที่เปลี่ยนไป พร้อมหลักฐานจริง' },
  { id: 'news',   tag: 'NEWS', short: 'อัปเดต', name: 'อัปเดตล่าสุด',        en: 'PATCH NOTES',        form: 'fusion', d: 'ของใหม่บนเว็บครูการ เรียงจากล่าสุด' },
  { id: 'domain', tag: 'DOMAIN', short: 'โดเมน', name: 'โดเมน .ไทย',         en: '.TH & .ไทย',          form: 'dagger', d: 'รู้จักชื่อโดเมนของประเทศไทย .th และ .ไทย' },
  { id: 'about',  tag: 'CONTACT', short: 'ติดต่อ', name: 'ที่มา ติดต่อ',         en: 'ABOUT & CONTACT',    form: 'yuto',   d: 'ที่มาของเว็บ ช่องทางติดต่อ และแผนที่เว็บไซต์' },
];
ROOMS.forEach((r, i) => {
  const f = FORMS[r.form], pl = (K.PLATES || {})[r.id];
  r.no = String(i + 1).padStart(2, '0'); r.c1 = f.c1; r.c2 = f.c2; r.c3 = f.c3;
  r.plateY = pl ? pl[0] : .868; r.plateDark = pl ? pl[1] > 120 : false;   // แผ่นป้ายสว่าง › ตัวหนังสือเข้ม
});

const thMonth = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const thDate = s => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? `${+m[3]} ${thMonth[+m[2] - 1]} ${+m[1] + 543}` : esc(s); };
const head = (r, sub) => `<div class="rh"><div class="rh-k">ROOM ${r.no} · ${esc(FORMS[r.form].label)}</div><h2><button type="button" class="rh-back" title="ย้อนกลับ" aria-label="ย้อนกลับไปวงแหวน"><svg viewBox="0 0 18 24" aria-hidden="true"><path d="M15 2 3 12l12 10z"/></svg></button><span>${esc(r.name)}</span></h2>${sub ? `<p>${sub}</p>` : ''}</div>`;

/* ---------- ชิ้นส่วนร่วม: ภาพ การ์ดภาพสีสด ช่องทางติดตาม ----------
   7 ธ.ค. 69 ผู้ใช้ "ปรับปรุงหน้า ที่กดเข้าไปอะ ยังไม่สวย ควรใช้สีสัน รูปภาพประกอบมากกว่านี้ ใช้ภาพปกการ์ดอันเดิมของเว็บเดิมก็ได้"
   › ทุกห้องใช้การ์ดภาพ (ภาพบน + พื้นสีไล่ด้านล่าง) จากภาพชุดเดิมของหน้า home (K.IMG ที่ build.py site_images() ย่อมาให้)
   · ไม่มีแถบสีที่ขอบการ์ดอีกแล้ว (แถบซ้ายโดนมุมเฉียงตัดเป็นเส้นแปลก ๆ ตามที่ผู้ใช้ทัก) */
const IMG = K.IMG || {};
const im = (k, cls, alt) => IMG[k] ? `<img${cls ? ` class="${cls}"` : ''} loading="lazy" src="${esc(IMG[k])}" alt="${esc(alt || '')}">` : '';
const pic = (src, cls) => src ? `<img${cls ? ` class="${cls}"` : ''} loading="lazy" src="${esc(src)}" alt="">` : '';
const featImg = k => ((K.FEAT || []).find(f => f.k === k) || {}).img || '';
const PAL = { pink: ['#ff2d8f', '#9b1660'], red: ['#ff3b4f', '#a3122c'], orange: ['#ff8a2a', '#c2410c'], gold: ['#f5a10b', '#b4470a'], teal: ['#10bfa6', '#08606a'],
  blue: ['#3d8bff', '#1f3fae'], violet: ['#8b5cf6', '#4c1d95'], navy: ['#3a5aa6', '#141b33'], green: ['#22b45a', '#0d5e33'] };
const pv = p => `--pa:${PAL[p][0]};--pb:${PAL[p][1]}`;
/* การ์ดภาพ: u = ลิงก์ (ว่าง = การ์ดเฉย ๆ), p = ชุดสี, img = <img>, k = ป้ายเล็ก, t = หัว, d = คำอธิบาย, go = ปุ่ม, ratio = '32' ถ้าภาพ 3:2 */
function PC(u, p, img, k, t, d, go, ratio) {
  const inner = `<span class="pc-img">${img}</span><span class="pc-b">${k ? `<i class="pc-k">${esc(k)}</i>` : ''}<b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}${go ? `<em class="pc-go">${esc(go)} ›</em>` : ''}</span>`;
  const cls = 'pc' + (ratio ? ' pc-' + ratio : '');
  return u ? A(u, cls, inner, ` style="${pv(p)}"`) : `<div class="${cls}" style="${pv(p)}">${inner}</div>`;
}
/* ช่องทางติดตาม (ชุดเดียวกับหน้า home เดิม: ไอคอน + ลิงก์จาก tools/home-lite/template.html) */
const soc = cls => (K.SOC || []).map(s => `<a class="si si-${esc(s.k)}${cls ? ' ' + cls : ''}" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}" title="${esc(s.label)}"><i>${s.svg}</i><span>${esc(s.name)}</span></a>`).join('');

/* ---------- ห้องเรียน: ฉากต่อสู้ + มอนสเตอร์ประจำชั้น (ภาพการ์ดชั้นเรียนของหน้า home เดิม) ---------- */
function rClass(r) {
  // ไม่มีปุ่มตั้งชั้นของฉันแล้ว (ผู้ใช้ 7 ธ.ค. 69 เด็กใช้คอมเครื่องเดียวกันทุกชั้น)
  const tiles = K.CLASSES.map((c, i) => `
    <div class="cls" style="--a:${esc(c.a)};--b:${esc(c.b)}">
      <div class="cls-art" aria-hidden="true">${im('cls-bg-' + i, 'cls-bg')}${im('cls-mon-' + i, 'cls-mon')}</div>
      <div class="cls-in">
        <div class="cls-s">${esc(c.short)}</div>
        <div class="cls-n">${esc(c.name)}</div>
        <div class="cls-d">${esc(c.desc)}</div>
        <div class="cls-act">${A(c.url, 'btn btn-w', 'เข้าห้องเรียน ›')}</div>
      </div>
    </div>`).join('');
  return head(r, 'เลือกชั้นของตัวเอง แล้วกด <b>เข้าห้องเรียน</b>') +
    `<div class="grid grid-cls">${tiles}</div>`;
}

/* ---------- คลังเกม: ปุ่มหมวดมีไอคอนหมวด (ภาพเจนชุดเดียวกับหน้า home เดิม) ---------- */
function rGames(r, st) {
  const g = st.gameGrade, cat = st.gameCat || 'all';
  const cats = [['all', 'ทุกหมวด']].concat(Object.entries(K.GROUP_LABELS).filter(([k]) => K.GAMES.some(x => x.g === k)));
  return head(r, 'เลือกชั้นแล้วเหลือเฉพาะเกมที่เหมาะ แตะการ์ดเพื่อเข้าเล่น') + `
    <div class="bar">
      <label class="srch"><span>ค้นหา</span><input id="gq" type="search" placeholder="ชื่อเกม หรือเรื่องที่อยากฝึก" value="${esc(st.gameQ || '')}"></label>
      <div class="chips" id="gg">${['ทุกชั้น'].concat(K.GRADES).map((t, i) => `<button type="button" class="chip-f${(i - 1) === g ? ' on' : ''}" data-g="${i - 1}">${esc(t)}</button>`).join('')}</div>
      <div class="chips" id="gc">${cats.map(([k, t]) => `<button type="button" class="chip-f chip-c${k === cat ? ' on' : ''}" data-c="${k}">${im('cat-' + k, 'ci')}${esc(t)}</button>`).join('')}</div>
    </div>
    <div class="grid grid-game" id="glist"></div>
    <p class="more">${A('/etc', 'btn btn-go', 'เปิดหน้ารวมเกมแบบเต็ม ›')}</p>`;
}
function gameList(st) {
  const q = (st.gameQ || '').trim().toLowerCase(), g = st.gameGrade, cat = st.gameCat || 'all';
  const list = K.GAMES.filter(x => (cat === 'all' || x.g === cat) &&
    (g < 0 || g == null || !x.r || (g >= x.r[0] && g <= x.r[1])) &&
    (!q || (x.t + ' ' + (x.en || '') + ' ' + (x.b || '')).toLowerCase().includes(q)));
  if (!list.length) return '<p class="empty">ยังไม่พบเกมที่ตรงกับที่เลือก ลองเลือกทุกชั้นหรือทุกหมวด</p>';
  return list.map(x => A(x.url, 'game', `
      <span class="game-img">${x.img ? `<img loading="lazy" src="${esc(x.img)}" alt="">` : ''}${x.nw ? '<i class="tag-new">ใหม่</i>' : ''}</span>
      <span class="game-t">${esc(x.t)}</span>
      <span class="game-m">${IMG['cat-' + x.g] ? `<img class="gm-ic" src="${esc(IMG['cat-' + x.g])}" alt="">` : ''}${esc(x.a || 'ทุกชั้น')} · ${esc(K.GROUP_LABELS[x.g] || '')}</span>
      <span class="game-b">${esc(x.b || '')}</span>`)).join('');
}

/* ---------- วิดีโอ: ป้ายหัวข้อเป็นสีของแต่ละคลิป ---------- */
const FEAT = [{ id: 'VAtTcKVff1Q', t: 'ทัวร์หน้าแรกโฉมใหม่ ครบ 9 ห้อง', topic: 'แนะนำเว็บ', c: '#ff7a2f' }, { id: 'I3ZYp_r4qE4', t: 'MV ไซเบอร์ไรเดอร์เทคโน', topic: 'MV', c: '#ff2d8f' }];
function rVideo(r) {
  const card = v => `<button type="button" class="vid" data-v="${esc(v.id)}" aria-label="เล่นคลิป ${esc(v.t)}" style="--vc:${esc(v.c || '#ff7a2f')}">
      <span class="vid-img"><img loading="lazy" src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt=""><i class="play"></i></span>
      <span class="vid-k">${esc(v.topic || '')}</span><span class="vid-t">${esc(v.t)}</span></button>`;
  return head(r, 'แตะคลิปเพื่อเล่นในหน้านี้') + `<h3 class="sub">แนะนำ <small>FEATURED</small></h3><div class="grid grid-vid grid-vid-big">${FEAT.map(card).join('')}</div>
    <h3 class="sub">คลิปสอน <small>LESSONS</small></h3><div class="grid grid-vid">${K.VIDEOS.map(card).join('')}</div>
    <p class="more"><a class="si si-yt" href="https://www.youtube.com/@krukan-th" target="_blank" rel="noopener noreferrer"><i>${((K.SOC || []).find(s => s.k === 'yt') || {}).svg || ''}</i><span>ดูทุกคลิปบนช่อง YouTube</span></a></p>`;
}

/* ---------- นิยายมังงะ: โปสเตอร์ชุดเดียวกับการ์ดห้ามพลาดของหน้า home เดิม ---------- */
function rNovel(r) {
  const it = [
    ['/Techno-Manga-Reader', 'violet', im('nov-manga'), 'READ · MANGA', 'อ่านมังงะ ไซเบอร์ไรเดอร์เทคโน', 'อ่านทีละตอน ภาพมังงะเต็มจอ', 'อ่านเลย'],
    ['https://www.youtube.com/playlist?list=PLF1d3PWLSr2k', 'red', im('nov-listen'), 'LISTEN · 24 ตอน', 'ฟังนิยายเสียง บน YouTube', 'นิยายภาค 1 อ่านให้ฟังทุกตอน', 'ฟังเลย'],
    ['https://youtu.be/I3ZYp_r4qE4', 'pink', pic(featImg('MV')), 'MV · FULL SONG', 'MV ไซเบอร์ไรเดอร์เทคโน', 'เพลงประจำเรื่อง เฮนชิน!', 'ดู MV'],
  ];
  return head(r, 'เรื่องราวของครูยูโตะกับไรเดอร์เทคโน') + `<div class="grid grid-pc grid-pc-2">${it.map(x => PC(...x)).join('')}</div>`;
}

/* ---------- นิทานก่อนนอน: ห้องของตัวเอง (ผู้ใช้ 19 ธ.ค. 69 "แยกนิทานก่อนนอนออกมาอีก 1 เมนู") ----------
   การ์ดเปิดชั้นหนังสือ + เพลย์ลิสต์ YouTube แล้วชั้นปกนิทานทุกเรื่องที่ขึ้นเว็บแล้ว (K.STORIES จาก build.py stories()) · แตะปกเปิดหน้านิทานในแท็บใหม่ */
function rStory(r) {
  const S = K.STORIES || [], pick = id => (S.find(x => x.id === id) || S[0] || {}).img;
  const it = [
    ['/etc/bedtime-stories', 'red', pic(featImg('STORY') || pick('moon')), S.length ? `STORY · ${S.length} เรื่อง` : 'STORY · ไทย EN', 'เปิดชั้นหนังสือนิทาน', 'อ่านเอง หรือฟังเสียงอ่าน ไทย อังกฤษ มีคำถามท้ายเรื่อง', 'เปิดนิทาน'],
    ['https://www.youtube.com/playlist?list=PLEjc5W7y_Oy8', 'navy', pic(pick('dragon'), 'top'), 'YOUTUBE · PLAYLIST', 'ดูนิทานเป็นคลิป', 'เพลย์ลิสต์นิทานก่อนนอน บนช่อง YouTube', 'ดูคลิป'],
  ];
  const shelf = S.map(x => A('/etc/bedtime-stories', 'sto', `<span class="sto-img"><img loading="lazy" src="${esc(x.img)}" alt=""></span><span class="sto-b"><b>${esc(x.th)}</b><small>${esc(x.en)}</small></span>`, ` style="--sc:${esc(x.c)}" title="${esc(x.th)}"`)).join('');
  return head(r, 'นิทานภาพ 2 ภาษา มีเสียงอ่าน ฟังก่อนนอนได้ทุกคืน') + `<div class="grid grid-pc grid-pc-2">${it.map(x => PC(...x)).join('')}</div>` +
    (shelf ? `<h3 class="sub">ชั้นหนังสือนิทาน <small>BOOKSHELF</small></h3><div class="grid grid-story">${shelf}</div>` : '');
}

/* ---------- เครื่องมือครู: จัดการชั้นเรียนขึ้นก่อน (ผู้ใช้ 7 ธ.ค. 69 "เมนูเครื่องมือ เอาจัดการชั้นเรียนขึ้นต้น") ---------- */
const MISSIONS = [
  ['/score_1', 'pink', 'mis-score', 'MISSION 01 · MAIN QUEST', 'ตรวจสอบคะแนน', 'ดูคะแนนและผลการเรียนรู้ เลือกเรื่องที่จะกลับไปทบทวน', 'เปิดดูคะแนน'],
  ['/poll', 'teal', 'mis-poll', 'MISSION 02 · SIDE QUEST', 'แบบสอบถาม', 'บอกสิ่งที่ชอบ จุดที่ติดขัด และสิ่งที่อยากให้พัฒนา', 'แสดงความคิดเห็น'],
  ['/indicator', 'blue', 'mis-indicator', 'MISSION 03 · KNOWLEDGE QUEST', 'ตัวชี้วัด', 'เลือกวิชาและระดับชั้น เพื่อดูตัวชี้วัดที่เกี่ยวข้อง', 'เปิดดูตัวชี้วัด'],
  ['https://ikanba2.github.io/krukan-plans/', 'orange', 'mis-plans', 'MISSION 04 · TEACHER QUEST', 'แผนการจัดการเรียนรู้', 'แผน ป.1 ถึง ม.3 เปิดอ่านหรือดาวน์โหลด', 'เปิดดูแผน'],
  ['https://ikanba2.github.io/krukan-slides/', 'violet', 'mis-slides', 'MISSION 05 · TEACHER QUEST', 'สไลด์การสอน', 'PowerPoint ป.1 ถึง ม.3 แผนละ 1 ไฟล์', 'เปิดดูสไลด์'],
];
function rTools(r) {
  const tool = n => K.TOOLS.find(t => t.name === n) || {};
  const logo = n => { const l = K.LOGOS[n]; return l ? `<img loading="lazy" class="${l.g ? 'lg-g' : 'lg-o'}" src="${esc(l.u)}" alt="">` : `<span class="lg-x">${esc(n.slice(0, 1))}</span>`; };
  const isCls = g => g.english === 'CLASSROOM';
  const groups = K.TOOL_GROUPS.filter(isCls).concat(K.TOOL_GROUPS.filter(g => !isCls(g)));
  const grp = (g, big) => `<h3 class="sub">${esc(g.title)} <small>${esc(g.english)}</small></h3>
      <div class="grid ${big ? 'grid-ct' : 'grid-tool'}">${g.items.map(([n, d]) => A(tool(n).url, 'tool' + (big ? ' tool-big' : ''), `${logo(n)}<b>${esc(n)}</b><span>${esc(d)}</span>`, ` style="--tc:${esc(tool(n).c || '#14c977')}"`)).join('')}</div>`;
  return head(r, 'เครื่องมือที่ใช้ในห้องเรียนจริง กดแล้วเปิดได้ทันที') +
    (groups.length && isCls(groups[0]) ? grp(groups.shift(), true) : '') +
    `<h3 class="sub">ภารกิจพัฒนาการเรียนรู้ <small>MISSIONS</small></h3>
     <div class="grid grid-pc grid-pc-2">${MISSIONS.map(([u, p, k, kk, t, d, go]) => PC(u, p, im(k), kk, t, d, go)).join('')}</div>` +
    groups.map(g => grp(g)).join('');
}

/* ศูนย์สถิติ KruKan (Apps Script) ปุ่มเดียวกับหน้า home เดิม */
const STATS = 'https://script.google.com/macros/s/AKfycbxZ2hyG0BxMaB1tGczpKr7BvaX2Y3TdSxbQngJ6yT2n8isiB3XlSYpZx6dYDfXZLRuo3w/exec';

/* ---------- แปลงร่างการเรียนรู้: ภาพการ์ตูน 5 ขั้นชุดเดียวกับหน้า home เดิม ---------- */
function rLearn(r) {
  const T = K.TRANSFORM, SP = ['gold', 'pink', 'teal', 'blue', 'violet'], STP = ['pink', 'teal', 'orange', 'blue'];
  return head(r, esc(T.goal)) + `<p class="note">${esc(T.target)}</p>
    <div class="grid grid-stat">${T.stats.map(([n, t], i) => `<div class="stat" style="${pv(STP[i % STP.length])}"><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</div>
    <h3 class="sub">เส้นทาง 5 ขั้น <small>5 STEPS</small></h3>
    <div class="grid grid-step">${T.steps.map((s, i) => PC(s.url, SP[i % SP.length], im('stp-' + i), `STEP ${s.no} · ${s.key}`, s.title, s.desc, 'เปิดดู', '32')).join('')}</div>
    <p class="more">${A('/learning-transform', 'btn btn-go', 'เปิดหน้าแปลงร่างการเรียนรู้แบบเต็ม ›')}${A(STATS, 'btn btn-line', 'เปิดศูนย์สถิติ KruKan ›')}</p>`;
}

/* ---------- โดเมน: ภาพประกอบชุดเดียวกับหน้า รู้จัก .th และ .ไทย ---------- */
const DOMAINS = [
  ['blue', 'dom-com', 'โดเมนประจำประเทศไทย', '.th และ .ไทย เป็นชื่อโดเมนระดับบนสุดของประเทศไทย บอกได้ทันทีว่าเป็นเว็บไซต์ของคนไทย'],
  ['violet', 'dom-check', 'ตรวจสอบตัวตนผู้จดทะเบียน', 'ผู้จดทะเบียนต้องยืนยันตัวตนด้วยเอกสาร ผู้เรียนและผู้ปกครองจึงมั่นใจได้ว่าเว็บนี้เป็นของครูจริง'],
  ['pink', 'dom-thai', '.ไทย ชื่อเว็บภาษาไทย', 'ตั้งชื่อเว็บเป็นภาษาไทยได้ทั้งหมด จำง่าย พิมพ์ง่าย เหมาะกับผู้เรียนตัวเล็ก'],
];
function rDomain(r) {
  return head(r, 'เว็บนี้ใช้ทั้ง krukan.in.th และ ครูการ.ไทย พิมพ์ชื่อไหนก็เข้าได้') +
    `<div class="dom-main"><div class="dom-lay"><div class="dom-hero">${im('dom-hero', 'dom-img', 'รู้จัก .th และ .ไทย โดเมนของประเทศไทย')}</div>
    <div class="grid grid-pc dom-pts">${DOMAINS.map(([p, k, t, d], i) => PC('', p, im(k), 'POINT 0' + (i + 1), t, d)).join('')}</div></div>
    <div class="dom-plates">
      <a class="dp" style="${pv('blue')}" href="https://www.krukan.in.th" target="_blank" rel="noopener"><small>ชื่อภาษาอังกฤษ</small><b>krukan.in.th</b><i>›</i></a>
      <a class="dp" style="${pv('gold')}" href="https://www.ครูการ.ไทย" target="_blank" rel="noopener noreferrer"><small>ชื่อภาษาไทย</small><b>ครูการ.ไทย</b><i>›</i></a>
      ${A('/domain-th', 'dp dp-go', '<small>บทเรียน + เกม</small><b>เรียนรู้ .th และ .ไทย</b><i>›</i>', ` style="${pv('teal')}"`)}
    </div></div>`;
}

/* ---------- อัปเดตล่าสุด: แผ่นวันที่เป็นสีไล่ (สลับสี) ฉบับล่าสุดเด่นสุด ---------- */
const NP = ['pink', 'teal', 'orange', 'blue', 'violet', 'green'];
function rNews(r) {
  return head(r, 'บันทึกการพัฒนาเว็บไซต์ เรียงจากใหม่ไปเก่า') + `<div class="news">${K.NEWS.map((h, i) => `<article class="nw${i ? '' : ' nw-top'}" style="${pv(NP[i % NP.length])}">
    <div class="nw-d">${i ? '' : '<i>ล่าสุด</i>'}<b>${thDate(h.date)}</b><small>v${esc(h.version)}</small></div>
    <ul>${(h.notes || []).map(n => `<li>${esc(n)}</li>`).join('')}</ul></article>`).join('')}</div>`;
}

/* ---------- ที่มา ติดต่อ: ผู้จัดทำ + PA + ช่องทางติดตาม + ตัวเลขของเว็บ + แผนที่เว็บไซต์ (มีภาพทุกช่อง) + ท้ายเว็บ (สัญญาอนุญาต การใช้ AI)
   ทุกอย่างที่หน้า home เดิมมี (ผู้ใช้ 7 ธ.ค. 69 "เช็คหน้า home เดิมด้วยนะ อะไรที่ไม่มีก็ใส่ให้ครบ") ---------- */
const MAPPAL = { class: 'blue', etc: 'pink', transform: 'gold', domain: 'teal', manga: 'red', origin: 'green', training: 'violet', score: 'orange', contact: 'navy' };
function rAbout(r) {
  const lane = (K.GAMES.find(g => g.p === 'techno-lane') || K.GAMES[0] || {}).img;
  const MAPIMG = { class: im('class-hero'), etc: pic(lane), transform: im('stp-4'), domain: im('dom-hero'), manga: im('nov-manga'), origin: pic(featImg('ORIGIN')),
    training: im('stp-0'), score: im('mis-score'), contact: pic(featImg('CONTACT')) };
  const top = [
    ['/Innovation-Model-KruKan', 'navy', pic(featImg('ORIGIN')), 'ORIGIN · TECHNO QUEST', 'ที่มาของเว็บ', 'แนวคิดและเส้นทางเบื้องหลังเว็บนี้ สรุปไว้ในภาพเดียว', 'เปิดดู'],
    ['/contact', 'blue', pic(featImg('CONTACT')), 'CONTACT · ครูการ', 'ติดต่อครูการ', 'ทักทาย สอบถาม หรือส่งความคิดเห็นถึงครูการได้ทุกช่องทาง', 'ติดต่อ'],
    ['/TcMeeting', 'orange', im('stp-0'), 'TRAINING', 'งานอบรม', 'เอกสารและสื่อการอบรมครู', 'เปิดดู'],
  ];
  const cnt = [[K.CLASSES.length, 'ห้องเรียน ป.1 ถึง ม.3', 'blue'], [K.GAMES.length, 'เกมการเรียนรู้', 'pink'], [K.VIDEOS.length + FEAT.length, 'คลิปวิดีโอ', 'red'], [K.TOOLS.length, 'เครื่องมือ', 'green']];
  const rest = K.MENU.filter(m => !['home'].includes(m.id));
  return head(r, 'เว็บครูการ เว็บเรียนรู้เทคโนโลยี ป.1 ถึง ม.3 ที่เปลี่ยนคาบคอมให้เป็นเวลาเรียนรู้') + `
    <div class="me">
      <div class="me-card">
        <div class="me-ph" title="ชี้หรือแตะเพื่อดูอีกด้าน">${im('prof-front', 'me-f', 'นายยุทธการ เจียตระกูล')}${im('prof-back', 'me-b')}</div>
        <div class="me-in">
          <small>ผู้จัดทำ · AUTHORIZED EDUCATOR</small>
          <b>นายยุทธการ เจียตระกูล</b>
          <span>ครูชำนาญการ · โรงเรียนวัดท่าชุมนุม · สพป.อ่างทอง</span>
        </div>
        <div class="pa" aria-label="รายงานข้อตกลงในการพัฒนางาน (Performance Agreement: PA)">${(K.PA || []).map(p => p.url
            ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><i>ON AIR</i>${esc(p.t)}</a>`
            : `<span><i>LOCKED</i>${esc(p.t)}</span>`).join('')}</div>
      </div>
      <div class="me-soc"><small>FOLLOW</small><b>ติดตามครูการ</b>${soc()}</div>
    </div>
    <div class="aw">
      <a class="aw-im" href="assets/cert/award-thnic-2569.webp" target="_blank" rel="noopener" title="เปิดเกียรติบัตรขนาดเต็ม"><img src="assets/cert/award-thnic-2569-s.webp" alt="เกียรติบัตรรางวัลชนะเลิศ การประกวดเว็บครูต้นแบบยอดเยี่ยม ระดับประเทศ ประจำปี พ.ศ. 2569" loading="lazy"></a>
      <div class="aw-in">
        <small>NATIONAL AWARD · 19 ธันวาคม 2569</small>
        <b>รางวัลชนะเลิศ</b>
        <span>การประกวดเว็บครูต้นแบบยอดเยี่ยม ระดับประเทศ ประจำปี พ.ศ. 2569</span>
        <p>โครงการอบรมเชิงปฏิบัติการ การสร้างเว็บไซต์ด้วยชื่อโดเมน .th และ .ไทย โดยมูลนิธิศูนย์สารสนเทศเครือข่ายไทย</p>
        <div class="aw-bt"><a href="assets/cert/award-thnic-2569.webp" target="_blank" rel="noopener">ดูเกียรติบัตร ›</a><a class="aw-2" href="https://cert.academy.thnic.or.th/s/nx6BH" target="_blank" rel="noopener noreferrer">ตรวจสอบเกียรติบัตร ›</a></div>
      </div>
    </div>
    <div class="cnts">${cnt.map(([n, t, p]) => `<div class="cnt" style="${pv(p)}"><b>${n}</b><span>${esc(t)}</span></div>`).join('')}</div>
    <div class="grid grid-pc">${top.map(x => PC(...x)).join('')}</div>
    <h3 class="sub">แผนที่เว็บไซต์ <small>SITE MAP</small></h3>
    <div class="grid grid-map">${rest.map(m => A(m.url, 'mp', `<span class="mp-img">${MAPIMG[m.id] || ''}</span><span class="mp-b"><b>${esc(m.title)}</b><small>${esc(m.en)}</small></span>`, ` style="${pv(MAPPAL[m.id] || 'navy')}"`)).join('')}</div>
    <footer class="site-foot">
      <div class="sf-row"><b class="sf-brand">KruKan.in.th</b><a href="https://www.ครูการ.ไทย" target="_blank" rel="noopener noreferrer">www.ครูการ.ไทย</a>
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener noreferrer">สัญญาอนุญาต CC BY-NC-SA 4.0</a></div>
      <p>© 2026 KruKan.in.th · www.ครูการ.ไทย · โรงเรียนวัดท่าชุมนุม · สพป.อ่างทอง · ผู้จัดทำ: นายยุทธการ เจียตระกูล</p>
      <details class="ai-d"><summary>การใช้ AI · AI Disclosure</summary><dl>${(K.AI || []).map(a => `<dt>${esc(a.dt)}</dt><dd>${esc(a.dd)}</dd>`).join('')}</dl></details>
    </footer>`;
}

const RENDER = { class: rClass, games: rGames, video: rVideo, novel: rNovel, story: rStory, tools: rTools, learn: rLearn, domain: rDomain, news: rNews, about: rAbout };
window.Rooms = { FORMS, ROOMS, RENDER, gameList, esc, soc };
})();
