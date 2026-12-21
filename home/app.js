/* TECHNO ENGINE · ตัวคุมหน้า: เลือกโหมด 3D/เบา ฉากเปิด ป้ายห้อง ห้อง ชัตเตอร์ เส้นทาง # เสียง ลูกโป่งคำพูด */
(function () {
'use strict';
const K = window.KK, { FORMS, ROOMS, RENDER, gameList, esc, soc } = window.Rooms;
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const ART = K.ART || {};
const store = {
  get: (k, d) => { try { const v = localStorage.getItem('h3d-' + k); return v == null ? d : v; } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem('h3d-' + k, v); } catch (e) { } },
};
const st = { mute: store.get('mute', '0') === '1', gameGrade: -1, gameCat: 'all', gameQ: '', room: null, busy: false, pushed: false, front: 0 };
// เลิกระบบชั้นของฉัน (ผู้ใช้ 7 ธ.ค. 69 "เอาตั้งเป็นชั้นของฉันออกจากเว็บไปเลย เพราะเด็กใช้คอมเครื่องเดียวกันทุกชั้น") ลบค่าที่เครื่องเคยจำไว้
try { localStorage.removeItem('h3d-class'); } catch (e) { }
const wait = ms => new Promise(r => setTimeout(r, ms));
const roomIdx = id => ROOMS.findIndex(r => r.id === id);
const body = document.body;

/* ---------- เสียง (เล่นหลังผู้ใช้แตะเท่านั้น) ---------- */
const sfx = new Audio('assets/sfx/henshin.mp3'); sfx.preload = 'auto';
function play(vol) {
  if (st.mute) return;
  try { sfx.pause(); sfx.currentTime = 0; sfx.volume = vol == null ? .9 : vol; const p = sfx.play(); p && p.catch(() => { }); } catch (e) { }
}
/* เสียงคลิกเมนู: สังเคราะห์สั้น ๆ นุ่ม ไม่ใช้เพลง (ผู้ใช้ 10 ธ.ค. 69 "เอาเสียงเพลงตอนคลิกเมนูออก ใช้เสียง effect สั้นๆ ไม่แสบหู") */
let actx = null;
function tap() {
  if (st.mute) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    actx = actx || new AC(); if (actx.state === 'suspended') actx.resume();
    const t = actx.currentTime, lp = actx.createBiquadFilter(), g = actx.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 1800; lp.connect(g); g.connect(actx.destination);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    [[523, 0], [784, 0.06]].forEach(([f, d]) => {
      const o = actx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(f, t + d); o.frequency.exponentialRampToValueAtTime(f * 1.12, t + d + 0.08);
      o.connect(lp); o.start(t + d); o.stop(t + 0.24);
    });
  } catch (e) { }
}
function setMute(m) { st.mute = m; store.set('mute', m ? '1' : '0'); body.classList.toggle('muted', m); $('#mute').setAttribute('aria-label', m ? 'เปิดเสียง' : 'ปิดเสียง'); if (m) sfx.pause(); }

/* ---------- ภาพ ---------- */
const loadImg = url => new Promise(r => { if (!url) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = url; });
const heroKey = form => (FORMS[form] && FORMS[form].hero) || 'hero-' + form;
const heroUrl = form => ART[heroKey(form)] || '';
const whoOf = form => FORMS[form].who || 'ไรเดอร์เทคโน ' + FORMS[form].th;
const missing = new Set();
function warnMissing(k) { if (!ART[k] && !missing.has(k)) { missing.add(k); console.warn('[home-3d] ยังไม่มีภาพเจน', k, '(ไม่วาดตัวละครแทน)'); } }

/* ---------- เลือกเครื่องยนต์ ---------- */
let eng = null, mode = '3d', liteEng = null;
const heroTex = {}, heroP = {};
const ld = p => { try { window.__ld && window.__ld(p); } catch (e) { } };
/* โหลดภาพร่างครั้งเดียวต่อเครื่องยนต์ 3D (สลับโหมดแล้วสร้างใหม่ start3d ล้างค่า) */
function heroLoad(f) {
  if (!heroUrl(f)) return Promise.resolve(null);
  if (!heroP[f]) { const e = eng; heroP[f] = e.texture(heroUrl(f)).then(t => { if (e === eng) heroTex[f] = t; return t; }); }
  return heroP[f];
}
function want3d() {
  if (store.get('mode', '') === 'lite') return false;
  if (!window.Engine || !Engine.supported()) return false;
  if (navigator.deviceMemory && navigator.deviceMemory <= 2) return false;
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) return false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return true;
}
/* กรอบว่างบนจอสำหรับฉาก 3D (พิกเซล): หักแผงซ้าย ไอคอนลอยขวา แถวเมนูลัดล่าง (จอนอน) · ป้ายห้อง (จอตั้ง) · เว้นระยะไม่ให้อะไรชนขอบ */
const ARW = 24;   // ที่ว่างข้างปลายวงการ์ดสำหรับปุ่มหมุน ‹ › (ปุ่มเกยปลายวงเล็กน้อยเหมือนมือจับ จึงกันที่ไว้แค่ครึ่งปุ่ม)
function safeArea(W, H, pt) {
  const box = s => { const el = $(s); if (!el) return null; const r = el.getBoundingClientRect(); return r.width && r.height && r.right > 0 && r.left < W && r.bottom > 0 && r.top < H ? r : null; };
  if (pt) { const f = box('#front'); return { l: 44, r: W - 44, t: 20, b: (f ? f.top : H) - 22, cut: f ? f.top : null }; }   // จอตั้ง: ขอบข้าง 44 (ปุ่ม ‹ › ยังห่างขอบจอ) ไรเดอร์ใหญ่ขึ้น · cut = ขอบบนแผงห้อง แท่นลอดใต้แผงครึ่งหนึ่ง (8 ธ.ค. 69)
  const fr = box('#front'), fe = box('#feat'), rw = box('#row'), hd = box('#hud');
  return { l: Math.max(fr ? fr.right : 0, fe && fe.height < H * .9 ? fe.right : 0) + 24 + ARW, r: (hd ? hd.left : W) - 24 - ARW, t: 22, b: (rw ? rw.top : H) - 16, cut: rw ? rw.top : null };
}
const handlers = { onFront, onActivate: i => openRoom(ROOMS[i].id), onRider: say, safe: safeArea, lowAA: store.get('aa', '1') === '0' };
async function start3d(imgs) {
  mode = '3d'; body.classList.remove('lite');
  eng = Engine.create($('#gl'), handlers);
  if (/debug/.test(location.search)) window.__eng = eng;
  eng.setRooms(ROOMS, imgs); ld(82);
  // ภาพร่าง: โหลดร่างที่ต้องใช้ก่อน ร่างอื่นโหลดพร้อมกันเบื้องหลัง (8 ธ.ค. 69 เดิมโหลดทีละภาพครบ 9 ร่างก่อนเปิด เว็บจริงรอนาน)
  for (const k of Object.keys(heroP)) delete heroP[k];
  for (const k of Object.keys(heroTex)) delete heroTex[k];
  const first = nowForm(); await heroLoad(first); ld(96);
  for (const f of Object.keys(FORMS)) { if (!heroUrl(f)) warnMissing(heroKey(f)); else heroLoad(f); }
  eng.setFront(st.front, true);
  curForm = null; await showForm(nowForm(), .6);
}
function startLite(imgs) {
  mode = 'lite'; body.classList.add('lite');
  liteEng = liteEng || Lite.create($('#lite'), handlers); liteEng.locked = false;   // สลับ เบา › 3D › เบา ต้องปลดล็อกการลากวงแหวน
  $('#lite').hidden = false;
  eng = liteEng; eng.setRooms(ROOMS, imgs); eng.setFront(st.front);
  curForm = null; showForm(nowForm());
}
let IMGS = null;
async function switchMode(to, why) {
  if (to === mode || st.busy) return;
  const f = eng ? eng.front : st.front; st.front = f < 0 ? 0 : f;
  if (mode === '3d' && eng) { eng.dispose(); $('#gl').style.display = 'none'; }
  if (to === 'lite') startLite(IMGS);
  else {
    // แคนวาสเดิมโดน forceContextLoss ตอน dispose ขอ WebGL ใหม่ไม่ได้ (เคยค้างที่ 2D + error 'precision') › ใช้แคนวาสใหม่ทุกครั้ง
    const old = $('#gl'), gl = old.cloneNode(false); gl.style.display = ''; old.replaceWith(gl);
    $('#lite').hidden = true; if (liteEng) liteEng.locked = true;
    try { await start3d(IMGS); }
    catch (e) { console.warn('[home-3d] กลับเป็น 3D ไม่ได้ ใช้โหมดเบาต่อ', e); gl.style.display = 'none'; if (liteEng) liteEng.locked = false; startLite(IMGS); to = 'lite'; why = 'เครื่องนี้เปิดโหมด 3 มิติไม่ได้ จึงใช้โหมดเบาต่อ'; }
  }
  $('#mode b').textContent = to === 'lite' ? '2D' : '3D';
  if (why) toast(why);
}

/* ---------- ป้ายห้องหน้าสุด ---------- */
/* ร่างของไรเดอร์ (ผู้ใช้ 7 ธ.ค. 69 "เอาให้ไรเดอร์เป็นร่างแรกตลอด แล้วพอเลือกเมนูไหน การ์ดค่อยมาเสียบเข็มขัดแล้วเปลี่ยนร่าง ... ยกเว้นหน้าติดต่อ ให้กลับเป็นร่างยูโตะ")
   หมุนดูการ์ดไม่เปลี่ยนร่าง · เข้าห้อง = การ์ดเสียบเข็มขัดแล้วแปลงเป็นร่างของห้องนั้น (ห้องติดต่อ = ยูโตะ ตาม rooms.js) · ออกจากห้อง = กลับร่างแรก */
const HOME_FORM = 'base';
let curForm = null;
const nowForm = () => st.room ? ROOMS[roomIdx(st.room)].form : HOME_FORM;
function showForm(key, belt) {
  if (!eng || curForm === key) return Promise.resolve();
  curForm = key;
  if (mode !== '3d') return eng.setForm(FORMS[key], heroUrl(key));
  const e = eng;   // ภาพร่างอาจยังโหลดไม่เสร็จ รอก่อน แล้วเปลี่ยนเฉพาะถ้ายังเป็นร่างที่ต้องการ
  return heroLoad(key).then(t => (e === eng && curForm === key) ? eng.setForm(FORMS[key], t, belt) : undefined);
}
/* หัวข้อป้ายห้อง 1 บรรทัดเสมอ: ย่อขนาดตัวอักษรเมื่อยาวเกิน (ผู้ใช้ 7 ธ.ค. 69 "ทำให้หัวข้อเพียงพอใน 1 บรรทัด")
   ความสูงบรรทัดคงที่ (CSS --fs) ป้ายห้องจึงสูงเท่าเดิมทุกห้อง ปุ่มไม่ขยับ ("เมนูนี้ต้อง lock ตำแหน่ง") */
function fitTitle() {
  const t = $('.fr-t'); if (!t) return;
  t.style.fontSize = '';
  const w = t.clientWidth, s = t.scrollWidth;
  if (w && s > w + 1) t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * w / s * .97).toFixed(1) + 'px';
}
/* คอลัมน์ซ้ายจอนอน (ผู้ใช้ 7 ธ.ค. 69 "ช่วยทำตรงนี้ใหม่หน่อย มันดูไม่ลงตัว ไม่พอดีกัน"): ป้ายห้องกับห้ามพลาดซ้อนต่อกัน ช่องไฟ GAP_L
   ยอดป้ายห้องเท่าเดิม ท้ายห้ามพลาดตรงท้ายแถวเมนูลัด · ภาพย่อ 3×2 ถ้าที่พอ ไม่พอใช้ 6×1 · ที่เหลือ/ขาด ยืด/หดการ์ดใหญ่ (ภาพตัดขอบได้นิดหน่อย)
   ยืดสุดแล้วยังเหลือ › เพิ่มช่องไฟบนล่างในแผงทั้งสอง (รวมไม่เกิน 64px ขอบบน/ล่างคอลัมน์ยังตรงแนวเดิม) › ยังเหลืออีกจึงจัดทั้งคอลัมน์ไว้กลาง · fitDesc: กล่องคำอธิบายสูงเท่าห้องที่ยาวที่สุด ปุ่มไม่ขยับเวลาหมุนการ์ด และไม่มีบรรทัดว่าง */
const GAP_L = 14;
let descCtx = null;
function fitDesc() {
  const d = $('.fr-d'); if (!d || !d.clientWidth) return;
  const cs = getComputedStyle(d); descCtx = descCtx || document.createElement('canvas').getContext('2d');
  descCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const n = Math.max(...ROOMS.map(r => Math.ceil((descCtx.measureText(r.d).width + 4) / d.clientWidth)));
  $('#front').style.setProperty('--dl', Math.min(2, Math.max(1, n)));
}
function fitLeft() {
  const fr = $('#front'), fe = $('#feat'), stg = $('#feat .ft-stage');
  [fr, fe].forEach(e => { e.style.top = e.style.paddingTop = e.style.paddingBottom = ''; }); fe.style.bottom = ''; fe.classList.remove('th3'); if (stg) stg.style.height = '';
  fitDesc();
  if (body.classList.contains('portrait') || effH() < 560 || fe.hidden || !stg) return;
  const top = fr.getBoundingClientRect().top, rw = $('#row').getBoundingClientRect();
  const avail = (rw.height ? rw.bottom : effH() - 16) - top, total = () => fr.offsetHeight + GAP_L + fe.offsetHeight;
  fe.classList.add('th3'); if (total() > avail) fe.classList.remove('th3');
  const sw = stg.clientWidth, h0 = stg.clientHeight;
  stg.style.height = Math.max(sw / 2.4, Math.min(sw / 1.45, h0 + avail - total())).toFixed(1) + 'px';
  let rem = avail - total();
  if (rem > 1) { const x = Math.min(rem, 64) / 4; [fr, fe].forEach(e => { const cs = getComputedStyle(e); e.style.paddingTop = (parseFloat(cs.paddingTop) + x).toFixed(1) + 'px'; e.style.paddingBottom = (parseFloat(cs.paddingBottom) + x).toFixed(1) + 'px'; }); rem = avail - total(); }
  const t0 = top + Math.max(0, rem) / 2;
  fr.style.top = t0.toFixed(1) + 'px'; fe.style.top = (t0 + fr.offsetHeight + GAP_L).toFixed(1) + 'px'; fe.style.bottom = 'auto';
}
function onFront(i) {
  st.front = i;
  const r = ROOMS[i], f = FORMS[r.form];
  $('.fr-k').textContent = `ROOM ${r.no} · ${f.label}`;
  $('.fr-t').textContent = r.name; fitTitle();
  $('.fr-d').textContent = r.d;
  setVars(r);
  markRow();
  $('.fr-g').classList.toggle('off', r.id !== 'class');   // แผงปุ่มชั้นเฉพาะการ์ดห้องเรียน (ผู้ใช้ 7 ธ.ค. 69) ห้องอื่นเว้นที่ไว้ ป้ายห้องไม่ยืดหด
}
/* เมนูลัดค้างทุกหน้า ทั้งจอตั้งและจอนอน (ผู้ใช้ 19 ธ.ค. 69 "ทุกหน้าแสดงการ์ดแบบคงที่ไว้เลย และให้เพิ่มการ์ดหน้าแรก ไปอีกใบ และเอาคืนร่างออกไป"
   + 20 ธ.ค. 69 "แนวนอนด้วย") · การ์ดที่สว่าง = หน้าที่เปิดอยู่ (หน้าแรก หรือห้อง) */
function markRow() {
  const cur = st.room ? roomIdx(st.room) : -1;
  $$('#row .rc').forEach(b => {
    const on = b.classList.contains('rc-home') ? cur < 0 : +b.dataset.i === cur;
    b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'page' : 'false');
  });
  const it = $('#row .rc.on'), rw = $('#row');
  if (it && rw.scrollWidth > rw.clientWidth + 2) rw.scrollTo({ left: it.offsetLeft - (rw.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' });   // เลื่อนในแถวเอง ไม่ให้หน้า Sites เลื่อนตาม
}
function setVars(r) {
  const f = FORMS[r.form], s = body.style;
  s.setProperty('--c1', f.c1); s.setProperty('--c2', f.c2); s.setProperty('--c3', f.c3); s.setProperty('--ink', f.ink);
  body.dataset.form = r.form;
}

/* ---------- ชัตเตอร์ ---------- */
const sh = $('#shutter');
async function shutClose(r, text) {
  const f = FORMS[r.form];
  const L = f.split ? f.split[0] : [f.c1, f.c2], Rr = f.split ? f.split[1] : [f.c1, f.c2];   // ร่างผสาน: ชัตเตอร์ซ้าย/ขวาคนละสี
  sh.style.setProperty('--s1', L[0]); sh.style.setProperty('--s2', L[1]); sh.style.setProperty('--r1', Rr[0]); sh.style.setProperty('--r2', Rr[1]);
  $('.sh-t', sh).textContent = text; $('.sh-f', sh).textContent = f.label;
  sh.className = 'show'; void sh.offsetWidth; sh.className = 'show closed';
  await wait(360);
}
async function shutOpen() { sh.className = 'show closed opening'; await wait(460); sh.className = ''; }

/* ---------- ห้อง ---------- */
const room = $('#room');
/* ภาพสัญลักษณ์เล็ก ๆ ในแผงหลังตัวละคร 3 ชิ้นต่อห้อง ตามเรื่องของห้อง (ผู้ใช้ 7 ธ.ค. 69 "ดีเทลพื้นหลังหลังไรเดอร์หน้ารองรกตาเกินไป
   ให้ใส่เล็กๆน้อยๆเป็นภาพที่สัมพันกับเมนู") · ไอคอนเส้น 24×24 (ไม่ใช่ตัวละคร) สีจางตามหมึกของร่าง ลอยขึ้นลงช้า ๆ */
const ICO = {
  cap: 'M2 9l10-5 10 5-10 5z M6 11v5c3 2.5 9 2.5 12 0v-5 M22 9v6',
  book: 'M2 5c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1v14c-3-1.5-6-1.5-10 1-4-2.5-7-2.5-10-1z M12 6v14',
  pencil: 'M15 4l5 5L9 20H4v-5z M13 6l5 5',
  pad: 'M7 8h10a5 5 0 0 1 4.6 6.9 2.6 2.6 0 0 1-4.3.7L15.6 14H8.4l-1.7 1.6a2.6 2.6 0 0 1-4.3-.7A5 5 0 0 1 7 8z M7.5 10.5v3 M6 12h3 M15.5 11h.01 M17.5 13h.01',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.8 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0z M8 6H5a3 3 0 0 0 3 4 M16 6h3a3 3 0 0 1-3 4 M12 13v4 M9 17h6v4H9z',
  play: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M10 8l6 4-6 4z',
  clap: 'M3 10h18v10H3z M3 10l1.5-5 16-1.5L21 8 M8.5 4.6L7 9.5 M14 4.1l-1.5 5 M19 3.7l-1.3 5',
  cam: 'M3 7h12v10H3z M15 10l6-3v10l-6-3z',
  wrench: 'M14.5 3.5a5 5 0 0 0-6 6L3 15l3 3 5.5-5.5a5 5 0 0 0 6-6l-3 3-3-3z',
  clip: 'M8 3h8v3H8z M6 4.5H5V21h14V4.5h-1 M8 11h8 M8 15h5',
  timer: 'M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M12 10v4l2.5 2 M10 2h4 M12 2v4',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z M10 21h4',
  mega: 'M3 10v4h4l9 5V5L7 10z M19 9a4 4 0 0 1 0 6 M7 14l1.5 6h3L10 14',
  cal: 'M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5',
  globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M2 12h20 M12 2c3 3 4 6.5 4 10s-1 7-4 10c-3-3-4-6.5-4-10s1-7 4-10z',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  lock: 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4 M12 15v2',
  chart: 'M4 4v16h16 M7 16l4-5 3 3 5-7 M15 7h4v4',
  bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  target: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  phones: 'M3 17v-5a9 9 0 0 1 18 0v5 M3 15h4v6H3z M17 15h4v6h-4z',
  chat: 'M4 4h16v12H9l-5 4z M8 9h8 M8 12h5',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  heart: 'M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z',
  moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
};
const ROOM_ICO = { class: ['cap', 'book', 'pencil'], games: ['pad', 'star', 'trophy'], video: ['play', 'clap', 'cam'], tools: ['wrench', 'clip', 'timer'],
  news: ['bell', 'mega', 'cal'], domain: ['globe', 'link', 'lock'], learn: ['chart', 'target', 'bulb'], novel: ['book', 'phones', 'chat'], story: ['moon', 'book', 'star'], about: ['chat', 'mail', 'heart'] };
const decoIcons = id => (ROOM_ICO[id] || []).map((k, i) => `<svg class="rd-ic rd-ic${i + 1}" viewBox="0 0 24 24"><path d="${ICO[k]}"/></svg>`).join('');
/* หน้าปัดนาฬิกาครึ่งวงชิดขอบขวาของห้อง (เดิมเฟือง ผู้ใช้ 7 ธ.ค. 69 "ใส่เฟืองใหญ่ทางขวาด้วยให้เห็น 1/2" › เปลี่ยนเป็นกลไกนาฬิกา "ลองเปลี่ยนจากเฟืองเป็นกลไกของนาฬิกาแทน")
   ขอบหน้าปัด + ขีดนาที 60 + หลัก 12 + เลขโรมันตั้งตรง + ล้อนาฬิกาโผล่หลังหน้าปัด · เลื่อนลูกกลิ้ง = เข็มนาทีหมุน (--sr) เข็มชั่วโมง 1/12 ล้อหมุนสวน */
{
  const f = v => v.toFixed(1), C = window.Clock, P = (r, a) => `${f(Math.sin(a) * r)} ${f(-Math.cos(a) * r)}`;   // มุมตามเข็มจาก 12 นาฬิกา (พิกัดแกน y ลง)
  const circ = r => `M${f(r)} 0A${f(r)} ${f(r)} 0 1 0 ${f(-r)} 0A${f(r)} ${f(r)} 0 1 0 ${f(r)} 0Z`;
  const pp = (pts, k, cx, cy) => 'M' + pts.map(([x, y]) => f(cx + x * k) + ' ' + f(cy - y * k)).join('L') + 'Z';
  let tk = '';
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, big = i % 5 === 0, r0 = big ? 74 : 81, w = big ? 2.2 : .9;
    tk += `M${P(86, a - w / 86)}L${P(86, a + w / 86)}L${P(r0, a + w / r0)}L${P(r0, a - w / r0)}Z`; }
  const num = C.ROMAN.map((t, i) => { const a = i * Math.PI / 6; return `<text x="${f(Math.sin(a) * 62)}" y="${f(-Math.cos(a) * 62)}">${t}</text>`; }).join('');
  const wn = 30, wk = 64, wx = -50, wy = 66, wg = C.gearShape({ kind: 'wheel', n: wn, rp: C.rpOf(wn), cross: [C.rpOf(wn) - .14, .09, 5, .06] });
  const wheel = pp(wg.outer, wk, wx, wy) + wg.holes.map(h => pp(h, wk, wx, wy)).join('');
  const hand = (len, w, tail) => pp(C.hand(len, w, tail), 1, 0, 0);
  $('.rd-gear', room).innerHTML = `<path class="rdg-w" fill-rule="evenodd" style="transform-origin:${wx}px ${wy}px" d="${wheel}"/>`
    + `<path fill-rule="evenodd" d="${circ(97)}${circ(89)}"/><path d="${tk}"/><path fill="none" stroke="currentColor" stroke-width="1" d="${circ(46)}"/><g class="rdg-n">${num}</g>`
    + `<path class="rdg-h" d="${hand(48, 9, 10)}"/><path class="rdg-m" d="${hand(78, 6.5, 12)}"/><circle r="6"/>`;
}
let gearSr = 0;
function renderRoom(id) {
  const r = ROOMS[roomIdx(id)];
  setVars(r);
  room.dataset.room = id;
  $('.rd-ics', room).innerHTML = decoIcons(id);
  $('.rm-body', room).innerHTML = RENDER[id](r, st);
  { const rb = $('.rh-back', room); if (rb) rb.onclick = goBack; }   // ลูกศรย้อนกลับหน้าชื่อห้อง
  if (id === 'games') $('#glist').innerHTML = gameList(st);
  $('.rm-scroll', room).scrollTop = 0;
  const pose = ART['room-' + id] || heroUrl(r.form), pi = $('.rm-pose', room);
  if (!ART['room-' + id]) warnMissing('room-' + id);
  if (pose) { pi.src = pose; pi.hidden = false; pi.alt = whoOf(r.form); } else pi.hidden = true;
  pi.classList.remove('in'); void pi.offsetWidth; pi.classList.add('in');
  markRow();
  $$('.rm-tab', room).forEach(t => { const on = t.dataset.id === id; t.classList.toggle('on', on); t.setAttribute('aria-current', on ? 'page' : 'false'); });
  requestAnimationFrame(() => { fitOvf(); const t = $('.rm-tab.on', room); if (t && $('.rm-tabs', room).classList.contains('ovf')) t.scrollIntoView({ block: 'nearest', inline: 'center' }); });
  document.title = r.name + ' · KruKan TECHNO ENGINE';
}
/* ตารางการ์ดชุดสั้น (ไม่เกิน 3 แถว) ในห้อง: ลดคอลัมน์จนแถวสุดท้ายเต็มหรือขาดใบเดียว ไม่ให้มีใบโดด ๆ หรือแถวล่างโหรงเหรง
   (5 ใบ = 3+2, 9 ใบ = 5+4 หรือ 3+3+3, 11 ใบ = 4+4+3) กระชับ 7 ธ.ค. 69
   รายการยาว (คลังเกม 49 เกม) ไม่ยุ่ง เพราะลดคอลัมน์แล้วการ์ดใหญ่ขึ้นทั้งหน้า
   เรียกใหม่ทุกครั้งที่เนื้อหาห้องเปลี่ยน (MutationObserver) และเมื่อขนาดจอเปลี่ยน */
let balT = 0, relT = 0;
function balance() {
  for (const g of $$('.rm-body .grid')) {
    g.style.gridTemplateColumns = '';
    const last = g.lastElementChild; if (last) last.classList.remove('span2');
    const n = g.children.length, cols = getComputedStyle(g).gridTemplateColumns.split(' ').filter(x => parseFloat(x) > 0).length;
    let c = cols;
    if (cols > 2 && n > cols && n <= cols * 3) {
      while (c > 2 && n % c && n % c < c - 1) c--;
      if (c !== cols) g.style.gridTemplateColumns = `repeat(${c}, minmax(0, 1fr))`;
    }
    // ชุดสั้น 2 คอลัมน์ (มือถือ: ขั้นตอน 5 ขั้น แผนที่เว็บ 9 ช่อง) ใบสุดท้ายที่เหลือเดี่ยวกว้างเต็มแถว
    if (c === 2 && n % 2 === 1 && g.matches('.grid-step, .grid-map')) last.classList.add('span2');
  }
}
const balSoon = () => { cancelAnimationFrame(balT); balT = requestAnimationFrame(balance); };
/* อาการิต้นแถวเมนูลัด (ผู้ใช้ 7 ธ.ค. 69 "ตรงนี้เจนภาพอาการิใส่ไปด้วย ออกแบบให้เข้ากัน")
   ภาพครึ่งตัว (art/out/akari/akari-menu.png) เอวชิดขอบล่างแผง หัวโผล่พ้นแผงขึ้นไป · แถวเว้นที่ซ้ายเท่าลำตัว มือที่ผายยื่นเหนือป้าย "เมนูลัด"
   แสดงเฉพาะจอนอนที่ป้ายเมนูลัดแสดงอยู่ (กว้าง > 1180 และสูง > 559) · ไม่มีภาพ = ไม่แสดงอะไร */
const AK_POP = .5, AK_BODY = .82;   // หัวพ้นแผง = สัดส่วนของความสูงแผง · ลำตัวกินที่กี่ส่วนของความกว้างภาพ (ส่วนที่เหลือคือมือที่ผายเหนือป้าย)
function placeAk() {
  const ak = $('#rowAk'), rw = $('#row'); if (!ak || !rw) return;
  if (!ak.src && ART['akari-menu']) { ak.src = ART['akari-menu']; ak.onload = () => fitOvf(); }   // ภาพมาแล้วแถวกว้างขึ้น › จัดการ์ดให้พอดีใหม่
  const on = !!(ak.naturalWidth && !body.classList.contains('portrait') && !rw.classList.contains('noak') && innerHeight > 559);   // จอนอนไม่เตี้ย · ถ้าแถวแคบจนการ์ดไม่พอ (fitRow ใส่ .noak) ไม่แสดง
  ak.hidden = !on; rw.classList.toggle('has-ak', on); if (!on) return;
  const h0 = rw.offsetHeight, h = Math.round(h0 * (1 + AK_POP)), w = h * ak.naturalWidth / ak.naturalHeight;
  ak.style.height = h + 'px';
  rw.style.setProperty('--akw', Math.round(w * AK_BODY) + 'px');
  const r = rw.getBoundingClientRect();
  ak.style.left = Math.round(r.left + 6) + 'px'; ak.style.top = Math.round(r.bottom - h) + 'px';
}

/* แถบที่ล้นจอ: ใส่ .ovf ให้ขอบจางลง (ไม่ตัดแข็งชนขอบ) */
/* จอนอน: การ์ดเมนูลัด 11 ใบต้องเห็นครบ (จอ 1366 เดิมล้น ต้องเลื่อน) ไล่ทีละขั้นจนพอ: ซ่อนป้าย "เมนูลัด" › ลดความกว้างการ์ด (ไม่ต่ำกว่า 50px) › ไม่แสดงอาการิต้นแถว
   ยังไม่พอ (จอเล็กมาก) = เลื่อนแถวได้ ขอบจาง (.ovf) แบบเดิม */
function fitRow() {
  const rw = $('#row'); if (!rw) return;
  rw.classList.remove('tight', 'noak'); rw.style.removeProperty('--lw');
  if (body.classList.contains('portrait')) { placeAk(); return; }
  const over = () => rw.scrollWidth > rw.clientWidth + 2;
  const shrink = () => { const cs = $$('.rc', rw), d = rw.scrollWidth - rw.clientWidth; rw.style.setProperty('--lw', Math.max(50, Math.floor(cs[1].offsetWidth - d / cs.length)) + 'px'); };
  placeAk(); if (!over()) return;
  rw.classList.add('tight'); if (!over()) return;
  shrink(); if (!over()) return;
  rw.style.removeProperty('--lw'); rw.classList.add('noak'); placeAk(); if (over()) shrink();
}
function fitOvf() {
  fitRow(); for (const el of [$('.rm-tabs', room), $('#row')]) if (el) el.classList.toggle('ovf', el.scrollWidth > el.clientWidth + 2);
  // จอนอน: ระยะจากขอบบนเมนูลัดถึงล่างจอ › ห้องเว้นที่ล่าง + ภาพตัวละครของห้องยืนเหนือเมนู (style.css --rowtop)
  const rw = $('#row'); if (!rw || body.classList.contains('portrait')) return;
  const bot = body.classList.contains('vfit') ? body.getBoundingClientRect().bottom : innerHeight;
  body.style.setProperty('--rowtop', Math.max(0, Math.ceil(bot - rw.getBoundingClientRect().top)) + 'px');
}
function buildTabs() {
  $('.rm-tabs', room).innerHTML = ROOMS.map(r => `<button type="button" class="rm-tab" data-id="${r.id}" title="${esc(r.name)}" style="--tc:${FORMS[r.form].c1}">
    ${ART['card-' + r.id] ? `<img src="${ART['card-' + r.id]}" alt="">` : '<i></i>'}<span>${esc(r.short || r.name)}</span></button>`).join('');
  document.body.style.setProperty('--n', ROOMS.length + 1);   // จำนวนการ์ดเมนูลัด (หน้าแรก + ห้อง) › ขนาดการ์ดบนจอตั้ง (style.css)
  // การ์ดหน้าแรก (ผู้ใช้ 19 ธ.ค. 69) ใบแรกของเมนูลัดที่ค้างอยู่ทุกหน้า · ไม่มีภาพการ์ด = ใช้ตราสัญลักษณ์
  // ตัวหนังสืออังกฤษบนแผ่นป้ายของการ์ด (ผู้ใช้ 20 ธ.ค. 69 "ใส่ตัวหนังสือภาษาอังกฤษในการ์ดด้วย") วางตรงแผ่นป้ายตาม PLATES
  const PL = K.PLATES || {}, cardEn = (id, tag) => `<div class="rc-im"><img src="${ART['card-' + id]}" alt=""><svg class="rc-en" viewBox="0 0 100 150" aria-hidden="true"><rect x="3" y="${((PL[id] || [.812])[0] * 150 - 12).toFixed(1)}" width="94" height="24"/><text x="50" y="${((PL[id] || [.812])[0] * 150).toFixed(1)}" dy=".36em" style="font-size:${Math.min(19, 86 / (tag.length * .68)).toFixed(1)}px">${tag}</text></svg></div>`;
  const homeArt = ART['card-home'] ? cardEn('home', 'HOME') : ART.emblem ? `<img class="rc-em" src="${ART.emblem}" alt="">` : '<i></i>';
  $('#row').innerHTML = '<span class="row-k" aria-hidden="true"><small>เมนูลัด</small>เข้าห้องทันที</span>'
    + `<button type="button" class="rc rc-home" title="กลับหน้าแรก" style="--tc:${FORMS[HOME_FORM].c1}">${homeArt}<span>หน้าแรก</span><b class="rc-mk" aria-hidden="true"></b></button>` + ROOMS.map((r, i) => `<button type="button" class="rc" data-i="${i}" title="เข้าห้อง${esc(r.name)}" style="--tc:${FORMS[r.form].c1}">
    ${ART['card-' + r.id] ? cardEn(r.id, r.tag || '') : '<i></i>'}<span>${esc(r.short || r.name)}</span><b class="rc-mk" aria-hidden="true"></b></button>`).join('');
}

async function openRoom(id, quick) {
  const i = roomIdx(id); if (i < 0 || !eng) return;
  if (st.room === id) return;
  if (st.room) return switchRoom(id);
  if (st.busy) return; st.busy = true; hideBubble(); featOpen(false); if (!quick) tap();
  const r = ROOMS[i];
  if (location.hash !== '#/' + id) { history.pushState({ room: id }, '', '#/' + id); st.pushed = true; }
  if (quick) {   // เข้าห้องตรง (เมนูลัด / ลิงก์ห้อง): ชัตเตอร์ปิดก่อน แล้วค่อยหมุนวง + เปลี่ยนร่างหลังชัตเตอร์ ไม่เห็นการแปลงร่าง
    eng.locked = true;   // (ผู้ใช้ 19 ธ.ค. 69 "หน้าแรกตอนกดเปลี่ยนการ์ดไม่ต้องเปลี่ยนร่าง" "ดูเมนูอื่นๆแล้วทำให้เหมือนกัน" = เหมือนกดสลับห้องในห้อง)
    await shutClose(r, r.name);
    eng.setFront(i, true); showForm(r.form);
  } else {
    await eng.enter(i, () => { showForm(r.form); });   // การ์ดเสียบเข็มขัด › แปลงร่าง ให้เห็นร่างใหม่ก่อนชัตเตอร์ปิด
    await wait(420);
    await shutClose(r, FORMS[r.form].shout || 'เฮนชิน!');
  }
  st.room = id; renderRoom(id);
  room.hidden = false; body.classList.add('in-room');
  await shutOpen();
  st.busy = false;
  ($('#row .rc.on') || $('#back')).focus({ preventScroll: true });
}
async function switchRoom(id) {
  if (st.busy || st.room === id) return; st.busy = true; tap();
  const i = roomIdx(id), r = ROOMS[i];
  if (location.hash !== '#/' + id) history.replaceState({ room: id }, '', '#/' + id);
  await shutClose(r, r.name);
  st.room = id; renderRoom(id);
  if (eng) { eng.setFront(i, true); showForm(r.form); }
  await shutOpen(); st.busy = false;
}
async function closeRoom() {
  if (!st.room || st.busy) return; st.busy = true;
  const r = ROOMS[roomIdx(st.room)];
  await shutClose({ form: r.form }, 'คืนร่าง');
  room.hidden = true; body.classList.remove('in-room'); $('.rm-body', room).innerHTML = '';
  st.room = null; document.title = 'KruKan · TECHNO ENGINE';
  onFront(eng ? Math.max(0, eng.front) : st.front);
  showForm(HOME_FORM);   // คืนร่างแรกหลังชัตเตอร์ (การ์ดกลับเข้าวง)
  const back = eng ? eng.leave() : null;
  await shutOpen(); if (back) await back;
  st.busy = false;
  $('#enter').focus({ preventScroll: true });
}
function goBack() {
  if (!st.room) return;
  if (st.pushed && history.state && history.state.room) { st.pushed = false; history.back(); }
  else { history.replaceState(null, '', location.pathname + location.search); closeRoom(); }
}
function route() {
  const m = /^#\/([a-z]+)/.exec(location.hash), id = m && roomIdx(m[1]) >= 0 ? m[1] : null;
  const v = /\/v\/([\w-]+)/.exec(location.hash), vk = v && VIEWK[v[1]] ? v[1] : null;
  if (vk) showView(vk); else if (st.view) hideView();
  if (id && id !== st.room) openRoom(id, true);
  else if (!id && st.room) closeRoom();
}

/* ---------- ชั้นเปิดหน้าในเว็บ: ปิดใช้แล้ว 8 ธ.ค. 69 (ผู้ใช้ "กลับไปใช้แบบเดิมที่เปิดแท็บใหม่ ยกเลิกไปใช้แบบปกติให้หมด") build.py views() คืน {} จึงไม่มีหน้าไหนเปิดซ้อน โค้ดด้านล่างเก็บไว้เผื่อย้อนกลับ ----------
   เดิม (ผู้ใช้ 7 ธ.ค. 69 "ทำให้การกดไปเมนูต่างๆที่อยู่ภายในเว็บเรา ไม่ต้องขึ้น tab ใหม่" เลือก "รวมห้องเรียน ป.1–ม.3 ด้วย") ----------
   Google Sites ฝังหน้านี้ในกรอบ sandbox ที่ห้ามพาหน้าบนสุดไปที่อื่น (ตรวจเว็บจริง 7 ธ.ค. 69: ทั้งฝังโค้ดและแกดเจ็ต Apps Script) และหน้า Sites ห้ามเปิดซ้อน
   › หน้าที่มีต้นฉบับบน GitHub Pages (K.VIEW จาก build.py views(): เกม หน้าเลือกวิชา ป.1–ม.3 แปลงร่าง โดเมน นิยาย นิทาน ...) เปิดซ้อนเต็มจอในหน้านี้ มีปุ่มกลับ/แท็บใหม่
   › หน้าอื่นของ Sites: ถ้าอยู่ในกรอบ เปิดแท็บใหม่ (target=_top ไปไม่ได้ เดิมกดแล้วเงียบ) ถ้าเปิดหน้านี้ตรง ๆ ไปในแท็บเดิม
   ประวัติเบราว์เซอร์: #/v/ชื่อ (ในห้อง #/ห้อง/v/ชื่อ) ปุ่มย้อนกลับ/Esc/ปุ่มกลับ = ปิดชั้น กลับที่เดิม */
const VIEW = K.VIEW || {}, VIEWK = Object.fromEntries(Object.values(VIEW).map(([k, u]) => [k, u]));
const framed = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
const effH = () => document.body.clientHeight || innerHeight;   // ความสูงที่ใช้จริง (body ถูกย่อเหลือส่วนที่เห็น ดู fitVisible)
const viewOf = href => { try { const u = new URL(href, location.href); if (!/(^|\.)krukan\.in\.th$/i.test(u.hostname)) return null; const e = VIEW[decodeURI(u.pathname).replace(/\/+$/, '').toLowerCase()]; return e ? e[0] : null; } catch (e) { return null; } };
const viewer = $('#viewer');
function showView(k) {
  const url = VIEWK[k]; if (!url) return;
  const fr = $('.vw-frame', viewer); let ifr = $('iframe', fr);
  if (st.view !== k || !ifr) {
    if (ifr) ifr.remove();
    ifr = document.createElement('iframe');
    ifr.title = 'หน้าในเว็บครูการ'; ifr.allow = 'fullscreen; autoplay; clipboard-write; microphone; screen-wake-lock'; ifr.setAttribute('allowfullscreen', '');
    fr.classList.add('loading'); ifr.addEventListener('load', () => fr.classList.remove('loading'), { once: true });
    ifr.src = url; fr.append(ifr);
    $('.vw-new', viewer).href = url;
  }
  st.view = k; viewer.hidden = false; body.classList.add('viewing'); if (eng) eng.sleep = true;
  if (!bub.hidden) hideBubble();
  requestAnimationFrame(() => $('.vw-back', viewer).focus({ preventScroll: true }));
}
function hideView() {
  if (!st.view) return;
  st.view = null; viewer.hidden = true; body.classList.remove('viewing'); if (eng) eng.sleep = false;
  const ifr = $('iframe', viewer); if (ifr) ifr.remove();   // หยุดเสียงเกม/วิดีโอในหน้านั้นทันที
}
function openView(k) {
  if (st.view === k) return;
  history.pushState({ view: k, room: st.room || null }, '', (st.room ? '#/' + st.room : '#') + '/v/' + k); st.vpushed = true;
  showView(k);
}
function closeView() {
  if (!st.view) return;
  if (st.vpushed && history.state && history.state.view) { st.vpushed = false; history.back(); }
  else { history.replaceState(st.room ? { room: st.room } : null, '', st.room ? '#/' + st.room : location.pathname + location.search); hideView(); }
}
// ทุกลิงก์ในหน้า (ป้ายห้อง ห้ามพลาด ปุ่มชั้น การ์ดในห้อง): หน้าที่มีบน GitHub Pages เปิดซ้อน · หน้า Sites อื่นในกรอบ = แท็บใหม่ · กด Ctrl/กลางเมาส์ = ปล่อยเบราว์เซอร์
document.addEventListener('click', ev => {
  const a = ev.target.closest('a[href]'); if (!a || ev.defaultPrevented || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || a.closest('#viewer')) return;
  const k = viewOf(a.href);
  if (k) { ev.preventDefault(); openView(k); return; }
  if (framed && (a.target || '').toLowerCase() === '_top') { ev.preventDefault(); window.open(a.href, '_blank', 'noopener'); }
});

/* ---------- FEATURED ห้ามพลาด (ผู้ใช้ 7 ธ.ค. 69 "อย่าลืม FEATURED ห้ามพลาด นะ") ---------- */
const tgt = u => 'target="_blank" rel="noopener"';   // 8 ธ.ค. 69 ทุกลิงก์เปิดแท็บใหม่ (ผู้ใช้เลิกใช้หน้าซ้อน)
/* ห้ามพลาด: การ์ดใหญ่เต็มคอลัมน์ 1 ใบ (ภาพเต็ม ตัวหนังสือบนภาพ) + ภาพย่อ 6 ช่องไว้สลับ เลื่อนเองทุก 6 วิ
   (ผู้ใช้ 7 ธ.ค. 69 "หาวิธีจัดเลเอาท์ให้เมนูห้ามพลาดแสดงการ์ดได้ใหญ่กว่านี้") · หยุดเลื่อนเมื่อชี้/โฟกัสอยู่ หรืออยู่ในห้อง */
let featI = 0, featT = 0;
/* สีประจำช่องห้ามพลาด (ผู้ใช้ 7 ธ.ค. 69 "ตรงห้ามพลาดให้มีสีกำกับด้วย หาที่วางเก๋ๆ เพื่อง่ายต่อการสื่อสารกับนักเรียน")
   ครูบอกได้ว่า "กดอันสีเขียว" · เรียงสีรุ้ง มีชื่อสีเขียนบนป้ายด้วย (ไม่พึ่งสีอย่างเดียว) · [ชื่อ, สี, ตัวหนังสือเข้ม] */
const FCOL = [['แดง', '#e8283c'], ['ส้ม', '#ff7a12'], ['เหลือง', '#ffc21a', 1], ['เขียว', '#16a34a'], ['ฟ้า', '#1597e5'], ['ม่วง', '#8b3fe0'], ['ชมพู', '#ff3d9a'], ['น้ำตาล', '#98582c']];
const fcol = i => { const [n, c, dk] = FCOL[i % FCOL.length]; return { n, css: `--fc:${c};--kt:${dk ? '#2b2100' : '#fff'}` }; };
function renderFeat() {
  const F = K.FEAT || [];
  if (!F.length) { $('#feat').hidden = true; $('#featBtn').hidden = true; return; }
  const big = F.map((q, i) => `<div class="ft-s${i ? '' : ' on'}" style="${fcol(i).css}">
    <a class="ft-a" href="${esc(q.url)}" ${tgt(q.url)} title="${esc(q.d)}">
      <span class="ft-img">${q.img ? `<img src="${q.img}" alt="">` : ''}</span>
      <span class="ft-t"><small>${esc(q.en)}</small><b>${esc(q.t)}</b><i class="ft-col"></i><span class="ft-d">${esc(q.d)}</span><em>${esc(q.b)} ›</em></span></a>
    ${q.isNew ? '<i class="ft-new">NEW</i>' : ''}
    ${q.url2 ? `<a class="ft-2" href="${esc(q.url2)}" ${tgt(q.url2)}>${esc(q.b2 || 'ฟัง')} ›</a>` : ''}</div>`).join('');
  const th = F.map((q, i) => `<button type="button" class="ft-th${i ? '' : ' on'}" data-fi="${i}" aria-pressed="${i ? 'false' : 'true'}" aria-label="ดูการ์ดสี${fcol(i).n} ${esc(q.t)}" title="${esc(q.t)}" style="${fcol(i).css}"><span class="ft-im">${q.img ? `<img src="${q.img}" alt="">` : ''}${q.isNew ? '<i></i>' : ''}</span><i class="ft-cn"></i></button>`).join('');
  // จำนวนการ์ดไม่ตายตัว (9 ธ.ค. 69 เพิ่ม CHIBI HERO เป็นใบที่ 7): แถวเดียว = n ช่อง · สองแถว = ครึ่งหนึ่งปัดขึ้น
  $('.ft-list', $('#feat')).innerHTML = `<div class="ft-stage"><i class="ft-tag">★ ห้ามพลาด</i>${big}</div><div class="ft-ths" style="--fn:${F.length};--fn2:${Math.ceil(F.length / 2)}">${th}</div>`;
  featRun();
}
function featSet(i, user) {
  const S = $$('#feat .ft-s'), Th = $$('#feat .ft-th');
  if (!S.length) return;
  featI = (i + S.length) % S.length;
  S.forEach((s, k) => s.classList.toggle('on', k === featI));
  Th.forEach((t, k) => { t.classList.toggle('on', k === featI); t.setAttribute('aria-pressed', k === featI ? 'true' : 'false'); });
  if (user) featRun();
}
function featRun() {
  clearInterval(featT);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  featT = setInterval(() => {
    const f = $('#feat');
    if (document.hidden || document.body.classList.contains('in-room') || f.matches(':hover, :focus-within')) return;
    featSet(featI + 1);
  }, 6000);
}
function featOpen(on) {
  body.classList.toggle('feat-open', on);
  $('#featBtn').setAttribute('aria-expanded', on ? 'true' : 'false');
  if (on) { hideBubble(); const a = $('#feat .ft-s.on .ft-a'); a && a.focus({ preventScroll: true }); }
}

/* ---------- ลูกโป่งคำพูดของไรเดอร์ ---------- */
const TIPS = [
  () => `การ์ดหน้าสุดตอนนี้คือ "${ROOMS[st.front].name}" แตะการ์ดใบนั้นหรือปุ่มเข้าห้อง เพื่อเข้าห้องได้เลย`,
  () => 'อยากไปห้องไหน กดการ์ดห้องนั้นในแถวล่างได้เลย เข้าห้องทันทีไม่ต้องหมุนวงแหวน',
  () => 'ลากวงแหวนไปซ้ายหรือขวา หรือกดปุ่ม ‹ › เพื่อหมุนการ์ดห้องอื่นมาไว้ข้างหน้า',
  () => 'หมุนการ์ดห้องเรียนมาไว้ข้างหน้า จะมีแผงปุ่มชั้น ป.1 ถึง ม.3 กดชั้นของตัวเองแล้วเข้าห้องเรียนได้ทันที',
  () => 'อยู่ในห้องแล้ว กดปุ่มคืนร่าง หรือปุ่ม Esc หรือปุ่มย้อนกลับของเบราว์เซอร์ เพื่อกลับมาที่วงแหวน',
  () => 'ถ้าเครื่องช้า กดปุ่ม 3D ในแถวไอคอนด้านขวา เพื่อสลับเป็นโหมดเบา',
];
let tipN = 0, tipT = 0;
const bub = $('#bubble');
function say() {
  if (st.room || !eng) return;
  $('p', bub).textContent = TIPS[tipN++ % TIPS.length]();
  const p = eng.headPos(), w = Math.min(320, innerWidth - 24);
  bub.style.width = w + 'px';
  bub.style.left = Math.max(12, Math.min(innerWidth - w - 12, p.x)) + 'px';
  bub.style.top = Math.max(12, p.y - 20) + 'px';
  bub.hidden = false; bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop');
  clearTimeout(tipT); tipT = setTimeout(hideBubble, 6500);
}
function hideBubble() { bub.hidden = true; }

/* ---------- แผงปุ่มชั้น ป.1–ม.3 ท้ายป้ายห้อง (แสดงเฉพาะการ์ดห้องเรียน) กดแล้วไปหน้าห้องเรียนชั้นนั้นทันที ----------
   สีไล่รุ้งชั้นละสี · ชั้นสีอ่อน (ป.3 เหลือง) ใช้ตัวหนังสือเข้ม ที่เหลือตัวหนังสือขาว */
const GRADE_COL = { 'ป.1': '#e11d48', 'ป.2': '#ea580c', 'ป.3': '#f2b705', 'ป.4': '#16a34a', 'ป.5': '#0d9488', 'ป.6': '#0284c7', 'ม.1': '#2563eb', 'ม.2': '#7c3aed', 'ม.3': '#c026d3' };
function renderGrades() {
  $('.fr-g').innerHTML = K.CLASSES.filter(c => /^[ปม]\./.test(c.short)).map(c =>
    `<a href="${esc(c.url)}" ${tgt(c.url)} data-c="${esc(c.short)}" style="--g:${GRADE_COL[c.short] || c.a}${c.short === 'ป.3' ? ';--gt:#2a1c00;--gs:0' : ''}" aria-label="เข้าห้องเรียน ${esc(c.short)}" title="ห้องเรียน ${esc(c.short)}">${esc(c.short)}</a>`).join('');
}
/* ---------- นาฬิกาดิจิทัล (ผู้ใช้ 7 ธ.ค. 69 "หาที่เหมาะๆ ใส่เวลาดิจิทัลไว้ด้วย เอาให้สวยงาม") ----------
   มุมขวาบน (จอตั้ง: มุมซ้ายบน) เวลาเครื่องเดียวกับเข็มหน้าปัด · วันที่แบบไทย พ.ศ. · เดินตรงรอยต่อวินาที */
const TH_DAY = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
const TH_MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
function tickClock() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  $('.dc-h').textContent = p(d.getHours()); $('.dc-m').textContent = p(d.getMinutes()); $('.dc-s').textContent = p(d.getSeconds());
  const ds = `วัน${TH_DAY[d.getDay()]} ${d.getDate()} ${TH_MON[d.getMonth()]} ${d.getFullYear() + 543}`;
  if ($('.dc-d').textContent !== ds) $('.dc-d').textContent = ds;
  tickPeriod(d);
}
function startClock() { tickClock(); setTimeout(() => { tickClock(); setInterval(tickClock, 1000); }, 1000 - Date.now() % 1000); }

/* ---------- คาบเรียนตอนนี้ + คาบต่อไป ใต้นาฬิกาดิจิทัล (ผู้ใช้ 7 ธ.ค. 69 "หาที่ใส่แจ้งเตือนคาบเรียนปัจจุบันและคาบถัดไปตามตารางนี้ไว้ด้วย") ----------
   ตารางสอนครู ภาคเรียนที่ 2 ปีการศึกษา 2569 (ไม่ใส่ชื่อบุคคลจากเอกสาร) · เปลี่ยนเทอมแก้ SLOTS/TT ที่นี่ที่เดียว
   TT[วัน 1 จันทร์ ถึง 5 ศุกร์][ช่อง] = [วิชา, ชั้น] · 0 = ว่าง · ช่อง 4 = พักกลางวัน
   คาบต่อไป = คาบถัดไปที่มีสอน (ข้ามคาบว่าง) · หลังเลิก/เสาร์อาทิตย์ = คาบแรกของวันเรียนถัดไป · ยังไม่รู้วันหยุดราชการ/ปิดภาค */
const SLOTS = [['โฮมรูม', '08.00', '08.30'], ['คาบ 1', '08.30', '09.30'], ['คาบ 2', '09.30', '10.30'], ['คาบ 3', '10.30', '11.30'], ['พักกลางวัน', '11.30', '12.30'],
  ['คาบ 4', '12.30', '13.30'], ['คาบ 5', '13.30', '14.30'], ['คาบ 6', '14.30', '15.30'], ['สอนเสริม', '15.30', '16.30']];
const HR = ['โฮมรูม', 'ป.6'], ADD = ['สอนเสริม'], PLC = ['PLC'], DT = 'ออกแบบและเทคโนโลยี', MATH = 'คณิตศาสตร์';
const TT = {
  1: [HR, 0, ['ICT', 'ป.2'], [DT, 'ม.2'], 0, 0, [DT, 'ม.3'], ['เทคโนโลยีสารสนเทศ 2', 'ม.2'], ADD],
  2: [HR, 0, [MATH, 'ป.4'], 0, 0, ['ICT', 'ป.1'], [MATH + ' (เสริม)', 'ป.6'], ['ชุมนุม'], ADD],
  3: [HR, ['ICT', 'ป.5'], ['คณิตศาสตร์เพิ่มเติม', 'ม.1'], 0, 0, ['เทคโนโลยีสารสนเทศ 4', 'ม.3'], 0, [MATH, 'ป.4'], ADD],
  4: [HR, ['ICT', 'ป.6'], [MATH, 'ป.4'], [DT, 'ม.1'], 0, 0, ['ICT', 'ป.4'], ['ลูกเสือ'], PLC],
  5: [HR, [MATH, 'ป.4'], ['ICT', 'ป.3'], [MATH + ' (เสริม)', 'ป.4'], 0, ['กราฟิกและสื่อประสม', 'ม.1'], 0, 0, PLC],
};
const LUNCH = 4, tMin = t => { const [h, m] = t.split('.').map(Number); return h * 60 + m; };
const isNum = i => /^คาบ/.test(SLOTS[i][0]);
// แต่ละรายการ = { h หัวบรรทัดบน, l เวลาที่เหลือ, w ชื่อวิชา ชั้น (บรรทัดล่าง) } · คาบเลขบอก "คาบ n" ส่วนโฮมรูม/สอนเสริม/PLC บอกชื่อเลย
function periodInfo(d) {
  const day = d.getDay(), m = d.getHours() * 60 + d.getMinutes(), row = TT[day];
  let now, next = null, from = SLOTS.length;   // from = หาคาบต่อไปของวันนี้ตั้งแต่ช่องนี้
  if (!row) now = { h: 'วันหยุด' };
  else if (m < tMin(SLOTS[0][1])) { now = { h: 'ยังไม่เข้าเรียน' }; from = 0; }
  else if (m >= tMin(SLOTS[SLOTS.length - 1][2])) now = { h: 'เลิกเรียนแล้ว' };
  else {
    const i = SLOTS.findIndex(s => m >= tMin(s[1]) && m < tMin(s[2])), c = row[i], left = tMin(SLOTS[i][2]) - m;
    if (i === LUNCH) now = { h: 'พักกลางวัน', l: `ถึง ${SLOTS[i][2]}` };
    else if (c) now = { h: isNum(i) ? SLOTS[i][0] : `${SLOTS[i][1]}–${SLOTS[i][2]}`, l: `อีก ${left} นาที`, w: c.join(' '), on: true };
    else now = { h: SLOTS[i][0], l: `ถึง ${SLOTS[i][2]}`, w: 'ว่าง' };
    from = i + 1;
  }
  const item = (pre, j, c) => ({ h: `${pre}${SLOTS[j][1]}${isNum(j) ? ' ' + SLOTS[j][0] : ''}`, w: c.join(' ') });
  if (row) for (let j = from; j < SLOTS.length && !next; j++) if (row[j]) next = item('', j, row[j]);
  if (!next) for (let k = 1; k <= 7; k++) {   // วันเรียนถัดไป
    const dd = (day + k) % 7, r = TT[dd]; if (!r) continue;
    const j = r.findIndex(Boolean); next = item((k === 1 ? 'พรุ่งนี้' : 'วัน' + TH_DAY[dd]) + ' ', j, r[j]); break;
  }
  return { now, next };
}
let periodKey = '';
function tickPeriod(d) {
  const p = periodInfo(d), key = JSON.stringify(p);
  if (key !== periodKey) {
    periodKey = key;
    const put = (el, o) => { $('.cp-h', el).textContent = o.h; $('.cp-l', el).textContent = o.l || ''; $('.cp-w', el).textContent = o.w || ''; };
    put($('.dc-now'), p.now); put($('.dc-nx'), p.next); $('.dc-now').classList.toggle('on', !!p.now.on);
  }
  // ไอคอนลอยจอนอนเริ่มใต้กล่องนาฬิกา+คาบเสมอ (ความสูงกล่องเปลี่ยนตามฟอนต์/ขนาดจอ)
  const b = Math.round($('#dclock').getBoundingClientRect().bottom) + 'px';
  if (document.documentElement.style.getPropertyValue('--dcb') !== b) document.documentElement.style.setProperty('--dcb', b);
}

/* ---------- ปุ่มเต็มจอ (ผู้ใช้ 7 ธ.ค. 69 "เพิ่มปุ่ม fullscreen ด้วยจ้า") ----------
   ท้ายแถบไอคอนขวา · กดซ้ำหรือ Esc ออก · เบราว์เซอร์/กรอบฝังที่ไม่อนุญาตเต็มจอ (fullscreenEnabled เป็น false) ไม่แสดงปุ่ม
   iPhone (10 ธ.ค. 69 ผู้ใช้สั่งให้ทุกเกมในเว็บกดเต็มจอบน iPhone ได้): iPhone ไม่มี Fullscreen API · ../ios-home.js (publish.py ใส่ให้) ตั้ง window.KKFull
   กดปุ่ม = หน้าสอนเพิ่มไปยังหน้าจอโฮม (KKFull.guide() เปิดเสมอ แม้เคยกด "ไม่ต้องบอกอีก" เพราะผู้ใช้กดปุ่มเอง) · เปิดจากไอคอนแล้ว (.kk-standalone) ซ่อนปุ่มใน style.css
   หน้านี้ไม่ขอเต็มจอเองตอนเปิดหน้าหรือแตะครั้งแรก หน้าสอนจึงไม่เด้งเอง */
function initFullscreen() {
  const b = $('#fs'), de = document.documentElement, K = window.KKFull; if (!b) return;
  if (K && K.needGuide) { b.onclick = () => K.guide(); return; }
  if (!(document.fullscreenEnabled || document.webkitFullscreenEnabled)) { b.remove(); return; }
  const isFs = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const sync = () => { const f = isFs(), t = f ? 'ออกจากเต็มจอ' : 'เต็มจอ'; body.classList.toggle('is-fs', f); b.setAttribute('aria-label', t); $('span', b).textContent = t; };
  b.onclick = () => {
    if (isFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else { const r = (de.requestFullscreen || de.webkitRequestFullscreen).call(de); if (r && r.catch) r.catch(() => toast('หน้านี้เปิดเต็มจอไม่ได้')); }
  };
  document.addEventListener('fullscreenchange', sync); document.addEventListener('webkitfullscreenchange', sync); sync();
}

/* ---------- ข้อความแจ้งสั้น ---------- */
let toastT = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 3200); }

/* ---------- ฉากเปิด: ครูยูโตะแปลงร่างเองทันทีที่โหลดเสร็จ ราว 1.3 วินาที ----------
   ผู้ใช้ 9 ธ.ค. 69 "โหลดแล้วยูโตะแปลงร่างเข้าหน้าโฮมอัตโนมัติ และแปลงร่างอย่างรวดเร็ว" · ไม่มีปุ่มกด แตะจอ = ข้าม
   เสียงเล่นได้เฉพาะเมื่อเบราว์เซอร์ยอม (ยังไม่มีการแตะ มักเงียบ) */
async function opening() {
  const op = $('#opening');
  const a = $('.op-a', op), b = $('.op-b', op), c = $('.op-c', op);
  if (!ART['yuto-teacher']) { warnMissing('yuto-teacher'); return; }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  a.src = ART['yuto-teacher']; if (ART['yuto-card']) b.src = ART['yuto-card']; if (ART['yuto-henshin']) c.src = ART['yuto-henshin'];
  op.hidden = false; body.classList.add('op-on'); op.classList.add('run');
  await Promise.race([Promise.all([a, b, c].map(i => !i.src || i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))), wait(1200)]);
  let skip = false; op.onclick = () => { skip = true; };
  const step = async ms => { for (let t = 0; t < ms && !skip; t += 40) await wait(40); };
  try { play(); } catch (e) { }
  await step(140); op.classList.add('s1');           // ชูการ์ด เข็มขัดปรากฏ
  await step(400); op.classList.add('s2');           // เกราะประกอบ
  await step(360); if (!skip) op.classList.add('s3');   // แสงวาบ
  await step(200);
  op.classList.add('out'); await wait(240);
  op.hidden = true; body.classList.remove('op-on');
}
function startRoomHash() { const m = /^#\/([a-z]+)/.exec(location.hash); return !!(m && roomIdx(m[1]) >= 0); }
function seenOpening() { try { return sessionStorage.getItem('h3d-op') === '1'; } catch (e) { return false; } }

/* ---------- ปุ่มหมุนวงแหวน ‹ › ข้างปลายวงการ์ด ----------
   ผู้ใช้ 7 ธ.ค. 69 "เพิ่มลูกศรซ้ายขวาให้กดด้วยใช้ในการหมุน เด็กเล็กๆคลิกค้างไม่ค่อยเป็น" · กด 1 ครั้ง = หมุน 1 การ์ด
   ตำแหน่งตามปลายวงจริงบนจอ (eng.ringEnds) ตรวจทุก 250 มิลลิวินาที เพราะแผง/ขนาดจอเปลี่ยนได้หลายทาง (เขียนเมื่อค่าเปลี่ยนเท่านั้น) */
let arrLast = '';
function placeArrows() {
  const L = $('#rarL'), Rb = $('#rarR');
  if (!L || document.hidden || st.room || !eng || !eng.ringEnds) return;
  const e = eng.ringEnds(); if (!e || !isFinite(e.l) || !isFinite(e.y)) return;
  const w = L.offsetWidth || 56, h = L.offsetHeight || 74, W = innerWidth, cl = x => Math.max(w / 2 + 18, Math.min(W - w / 2 - 18, x));   // ห่างขอบจอ 18px (จอตั้งครึ่งตัว ปลายวงชิดขอบจอ 8 ธ.ค. 69)
  const xl = cl(e.l + 4 - w / 2), xr = cl(e.r - 4 + w / 2); let ay = e.y;
  // จอตั้ง: ไอคอนลอยขวา (#hud) ยาวลงมาถึงระดับปลายวง ปุ่ม › จะโดนบัง › เลื่อนปุ่มทั้งคู่ลงมาใต้ไอคอน (ยังอยู่ข้างฉาก ไม่ทับป้ายห้อง)
  const hr = $('#hud') && $('#hud').getBoundingClientRect();
  if (hr && hr.height && xr + w / 2 > hr.left - 6 && ay - h / 2 < hr.bottom + 6) ay = hr.bottom + 8 + h / 2;
  const k = [xl, xr, ay].map(v => v.toFixed(0)).join(',');
  if (k === arrLast) return; arrLast = k;
  const [a, b, y] = k.split(',');
  L.style.left = a + 'px'; Rb.style.left = b + 'px'; L.style.top = Rb.style.top = y + 'px';
}

/* ---------- ปุ่มและแป้นพิมพ์ ---------- */
function bind() {
  $('#enter').onclick = () => openRoom(ROOMS[st.front].id);
  $('.nav-p').onclick = () => eng && !st.room && eng.stepBy(-1);
  $('.nav-n').onclick = () => eng && !st.room && eng.stepBy(1);
  const turn = k => { if (!eng || st.room) return; eng.stepBy(k); $$('.rarr').forEach(b => b.classList.add('used')); };
  $('#rarL').onclick = () => turn(-1); $('#rarR').onclick = () => turn(1);
  setInterval(placeArrows, 250);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);
  $('#back').onclick = goBack;
  $('.vw-back', viewer).onclick = closeView;
  $('#mute').onclick = () => setMute(!st.mute);
  initFullscreen();
  $('#mode').onclick = () => switchMode(mode === '3d' ? 'lite' : '3d', mode === '3d' ? 'เปลี่ยนเป็นโหมดเบาแล้ว' : 'เปลี่ยนเป็นโหมด 3 มิติแล้ว').then(() => store.set('mode', mode === 'lite' ? 'lite' : ''));
  $('.rm-tabs').onclick = ev => { const t = ev.target.closest('.rm-tab'); if (t) switchRoom(t.dataset.id); };
  // เมนูลัด: กดแล้วเข้าห้องทันที (วงแหวนหมุนไปการ์ดนั้นแล้วเฮนชินเอง)
  $('#row').onclick = ev => { const b = ev.target.closest('.rc'); if (!b || !eng) return; if (b.classList.contains('rc-home')) { goBack(); return; } if (!st.room && !st.busy) tap(); openRoom(ROOMS[+b.dataset.i].id, true); };   // เมนูลัด = เข้าห้องทันที ไม่มีฉากแปลงร่าง (ปุ่มเข้าห้องบนวงยังแปลงร่างเหมือนเดิม)
  bub.onclick = hideBubble;
  // เนื้อหาในห้อง
  const rb = $('.rm-body');
  rb.addEventListener('click', ev => {
    const g = ev.target.closest('[data-g]'); if (g) { st.gameGrade = +g.dataset.g; $$('#gg .chip-f').forEach(x => x.classList.toggle('on', x === g)); $('#glist').innerHTML = gameList(st); return; }
    const c = ev.target.closest('[data-c]'); if (c) { st.gameCat = c.dataset.c; $$('#gc .chip-f').forEach(x => x.classList.toggle('on', x === c)); $('#glist').innerHTML = gameList(st); return; }
    const v = ev.target.closest('[data-v]');
    if (v) vidPlay(v);
  });
  /* คลิปเล่นตรงที่การ์ดนั้นอยู่ (ผู้ใช้ 8 ธ.ค. 69 "แทนที่จะเล่นตำแหน่งของมัน มันดันไปสร้างตัวเล่นด้านบนแทน")
     การ์ดที่กดกลายเป็นตัวเล่นกว้างเต็มแถวในตำแหน่งเดิม · กดคลิปอื่น การ์ดเดิมกลับเป็นภาพปก (หยุดเสียงทันที) */
  let vidOn = null;
  function vidStop() { if (vidOn && vidOn.box.isConnected) vidOn.box.replaceWith(vidOn.btn); vidOn = null; }
  function vidPlay(v) {
    vidStop();
    const box = document.createElement('div');
    box.className = 'vid vid-on'; box.style.cssText = v.style.cssText;
    box.innerHTML = `<span class="vid-img"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.dataset.v)}?autoplay=1&rel=0&playsinline=1" title="เครื่องเล่นวิดีโอ" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></span>`
      + ($('.vid-k', v) ? $('.vid-k', v).outerHTML : '') + ($('.vid-t', v) ? $('.vid-t', v).outerHTML : '');
    v.replaceWith(box); vidOn = { btn: v, box };
    requestAnimationFrame(() => box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  }
  rb.addEventListener('input', ev => { if (ev.target.id === 'gq') { st.gameQ = ev.target.value; $('#glist').innerHTML = gameList(st); } });
  addEventListener('keydown', ev => {
    if ($('#opening') && !$('#opening').hidden) return;
    if (ev.key === 'Escape') { if (st.view) closeView(); else if (body.classList.contains('feat-open')) featOpen(false); else if (!bub.hidden) hideBubble(); else goBack(); return; }
    if (st.view || st.room || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (ev.key === 'ArrowLeft') { eng && eng.stepBy(-1); ev.preventDefault(); }
    if (ev.key === 'ArrowRight') { eng && eng.stepBy(1); ev.preventDefault(); }
    if (ev.key === 'Enter' && document.activeElement === document.body) { openRoom(ROOMS[st.front].id); ev.preventDefault(); }
  });
  $('#featBtn').addEventListener('click', () => featOpen(!body.classList.contains('feat-open')));
  $('#feat').addEventListener('click', ev => { const t = ev.target.closest('.ft-th'); if (t) featSet(+t.dataset.fi, true); });
  $('#feat').addEventListener('pointerover', ev => { const t = ev.target.closest('.ft-th'); if (t && ev.pointerType === 'mouse') featSet(+t.dataset.fi, true); });
  $('#feat .ft-x').addEventListener('click', () => { featOpen(false); $('#featBtn').focus({ preventScroll: true }); });
  addEventListener('pointerdown', ev => { if (body.classList.contains('feat-open') && !ev.target.closest('#feat, #featBtn')) featOpen(false); }, true);
  addEventListener('popstate', route);
  addEventListener('hashchange', route);
  const mq = () => { const p = innerWidth / effH() < .88; if (p !== body.classList.contains('portrait')) { body.classList.toggle('portrait', p); markRow(); } };   // เกณฑ์ตรงกับ engine.js
  /* พอดีส่วนที่เห็นจริง (ผู้ใช้ 8 ธ.ค. 69 iPad "มันเห็นแค่นี้แล้วเวลาเลื่อนขึ้นมันก็เด้ง"): Google Sites ตั้งความสูงกรอบฝังเท่าจอตอนแถบเครื่องมือเบราว์เซอร์หุบ
     กรอบจึงยาวเลยขอบล่างจอที่เห็น แถวเมนูล่างจมหาย และหน้านี้เลื่อนไม่ได้ (เด้งกลับ)
     › IntersectionObserver บอกได้ว่ากรอบนี้เห็นถึงตรงไหน (ใช้ได้แม้อยู่ในกรอบต่างโดเมน) ถ้าล่างจมเกิน 6px ย่อ body ให้สูงเท่าส่วนที่เห็น
       body.vfit มี transform ทุกชิ้นที่ position:fixed จึงยึด body แทนกรอบ ฉาก 3D ก็ย่อตาม (ResizeObserver ของ canvas)
       ไม่ย่อถ้าเห็นน้อยกว่า 55% (เช่น ผู้ใช้เลื่อนหน้า Sites ลงไปเอง) · แถบเครื่องมือหุบ/กาง IO แจ้งใหม่แล้วปรับตาม */
  (function fitVisible() {
    if (!framed || !('IntersectionObserver' in window)) return;
    let cur = 0;
    const apply = vb => {
      const H = innerHeight, h = vb > H * .55 && vb < H - 6 ? Math.round(vb) : 0;
      if (Math.abs(h - cur) < 3) return;
      cur = h; body.style.height = h ? h + 'px' : ''; body.classList.toggle('vfit', !!h);
      dispatchEvent(new Event('resize'));
    };
    new IntersectionObserver(es => apply(es[es.length - 1].intersectionRect.bottom), { threshold: Array.from({ length: 201 }, (_, i) => i / 200) }).observe(document.documentElement);
  })();
  // แผงต่าง ๆ เลื่อนตำแหน่งแบบมี transition หลังเปลี่ยนขนาดจอ › วัดกรอบว่างของฉาก 3D ใหม่หลังแผงหยุดนิ่ง
  addEventListener('resize', () => { mq(); fitOvf(); fitTitle(); fitLeft(); if (st.room) balSoon(); clearTimeout(relT); relT = setTimeout(() => eng && eng.relayout && eng.relayout(), 480); }); mq(); setTimeout(fitOvf, 300);
  new MutationObserver(balSoon).observe($('.rm-body'), { childList: true, subtree: true });
  // ภาพพื้นหลังเลื่อนตามเมาส์เล็กน้อย (มิติ)
  addEventListener('pointermove', ev => { if (mode !== '3d') return; const x = ev.clientX / innerWidth - .5, y = ev.clientY / innerHeight - .5; $('.bg-img').style.transform = `translate3d(${-x * 18}px,${-y * 10}px,0) scale(1.06)`; });
}

/* ---------- เริ่ม ---------- */
(async function boot() {
  if (ART.emblem) $('.sh-em').src = ART.emblem; else $('.sh-em').hidden = true;
  if (!ART.emblem) warnMissing('emblem');
  const bgW = ART['hangar-wide'], bgT = ART['hangar-tall'];
  document.documentElement.style.setProperty('--bgw', bgW ? `url(${bgW})` : 'none');
  document.documentElement.style.setProperty('--bgt', bgT ? `url(${bgT || bgW})` : (bgW ? `url(${bgW})` : 'none'));
  setMute(st.mute); renderGrades(); startClock(); buildTabs(); renderFeat(); bind();
  { const sc = $('.rm-scroll', room); sc.addEventListener('scroll', () => room.classList.toggle('scrolled', sc.scrollTop > 24), { passive: true }); }
  // เฟืองครึ่งวงขวาหมุนตามลูกกลิ้งเมาส์ (หน้าที่เนื้อหาไม่ยาวพอให้เลื่อนก็ยังหมุน) · ลงหมุนตามเข็ม ขึ้นหมุนทวน
  room.addEventListener('wheel', ev => { const k = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? 400 : 1; gearSr += Math.max(-60, Math.min(60, ev.deltaY * k * .12)); $('.rd-gear', room).style.setProperty('--sr', gearSr.toFixed(1) + 'deg'); }, { passive: true });
  $('#hud').insertAdjacentHTML('afterbegin', soc());
  ld(40);
  try { await Promise.race([document.fonts.load('700 40px Kanit'), wait(1500)]); } catch (e) { }
  ld(46);
  const cardImgs = {}, cardUrl = {}; let nImg = 0;
  const tick = x => { nImg++; ld(46 + nImg / (ROOMS.length + 1) * 32); return x; };   // การ์ด 9 ใบ + ตรา = 46% › 78%
  const embP = loadImg(ART.emblem).then(tick);
  if (!startRoomHash()) ['yuto-teacher', 'yuto-card', 'yuto-henshin'].forEach(k => { if (ART[k]) loadImg(ART[k]); });   // ภาพฉากเปิดโหลดไปพร้อมการ์ด เปิดฉากได้ทันที
  await Promise.all(ROOMS.map(async r => { cardUrl[r.id] = ART['card-' + r.id] || ''; cardImgs[r.id] = tick(await loadImg(cardUrl[r.id])); if (!cardUrl[r.id]) warnMissing('card-' + r.id); }));
  IMGS = { cards: cardImgs, cardUrl, emblem: await embP };
  const m = /^#\/([a-z]+)/.exec(location.hash), startRoom = m && roomIdx(m[1]) >= 0 ? m[1] : null;
  if (startRoom) st.front = roomIdx(startRoom);
  const go3d = want3d();
  try { if (go3d) await start3d(IMGS); else startLite(IMGS); }
  catch (e) { console.warn('[home-3d] 3D เริ่มไม่ได้ ใช้โหมดเบา', e); $('#gl').style.display = 'none'; startLite(IMGS); }
  $('#mode b').textContent = mode === 'lite' ? '2D' : '3D';
  onFront(st.front); curForm = ROOMS[st.front].form;
  fitLeft(); eng.relayout && eng.relayout(); if (document.fonts) document.fonts.ready.then(() => fitOvf());   // ป้ายห้องมีตัวหนังสือครบแล้ว วัดคอลัมน์ซ้ายแล้ววางฉากใหม่
  ld(100);
  body.classList.remove('boot');
  { const vm = /\/v\/([\w-]+)/.exec(location.hash); if (vm && VIEWK[vm[1]] && !startRoom) showView(vm[1]); }   // รีโหลดตอนเปิดหน้าอยู่ = เปิดหน้าเดิมต่อ
  if (startRoom) { await openRoom(startRoom, true); return; }
  await opening();
  body.classList.add('ready');
  await eng.intro();
  // วัดความลื่น: ต่ำกว่า 24 เฟรมต่อวินาที สลับเป็นโหมดเบาให้เอง
  /* เบาเครื่องแบบไม่เสียความสวย (9 ธ.ค. 69): ต่ำกว่า 45 เฟรม › จำกัด 30 เฟรมต่อวิ (ฉากหมุนช้า ตาไม่เห็นต่าง)
     ต่ำกว่า 28 (ช้าจริง ไม่ใช่แค่โหมดประหยัดแบตที่ล็อก 30) › ครั้งหน้าปิด MSAA · วัดได้ 50 ขึ้นไปเปิดคืน · ต่ำกว่า 24 › โหมดเบาเหมือนเดิม */
  if (mode === '3d') eng.measureFps(fps => { console.info('[home-3d] fps', fps.toFixed(1)); if (fps < 45) eng.capFps(30); if (fps < 28) store.set('aa', '0'); else if (fps >= 50) store.set('aa', '1'); if (fps < 24 && !st.room) switchMode('lite', 'เครื่องนี้ภาพกระตุก จึงสลับเป็นโหมดเบาให้อัตโนมัติ'); });
})();
})();

/* ---------- ป้ายรางวัลชนะเลิศ + กล่องเกียรติบัตรเต็มจอ (21 ธ.ค. 69) ---------- */
(() => {
  const aw = document.getElementById('award'), box = document.getElementById('awbox'); if (!aw || !box) return;
  const put = () => { const c = document.getElementById('dclock'); if (c) document.documentElement.style.setProperty('--awt', Math.round(c.getBoundingClientRect().bottom + 10) + 'px'); };
  put(); addEventListener('resize', put); setTimeout(put, 1500); setTimeout(put, 5000);
  const open = on => { if (on) { const im = box.querySelector('img'); if (!im.src) im.src = 'assets/cert/award-thnic-2569.webp'; } box.hidden = !on; if (on) box.querySelector('.awb-x').focus(); else aw.focus(); };
  aw.addEventListener('click', () => open(true));
  box.addEventListener('click', ev => { if (ev.target === box || ev.target.closest('.awb-x')) open(false); });
  addEventListener('keydown', ev => { if (ev.key === 'Escape' && !box.hidden) { ev.stopPropagation(); open(false); } }, true);
})();
