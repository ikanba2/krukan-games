/* โหมดเบา: วงแหวนการ์ดด้วย CSS 3D (ไม่ใช้ WebGL) สำหรับเครื่องช้า/ไม่มี WebGL · API เดียวกับ Engine */
(function () {
'use strict';
/* กลไกนาฬิกาฉากหลังแบบ SVG (โหมดเบาไม่มี WebGL) รูปทรง/ตำแหน่ง/อัตราทดจาก clock.js ชุดเดียวกับ engine.js
   ผู้ใช้ 7 ธ.ค. 69 "ลองเปลี่ยนจากเฟืองเป็นกลไกของนาฬิกาแทน" · วาดครั้งเดียว ขยับด้วย CSS (เหมาะกับเครื่องช้า)
   ล้อหมุนเอง + หมุนตามวงการ์ดผ่าน --rot × --k · ล้อจังหวะเดินทีละก้าว (steps) · จักรตุ้ม/กระเดื่องแกว่ง · เข็มเวลาจริงตั้งทุก 1 วินาที (ไม่หมุนตามวง) · หน้าปัดขยาย DIAL.scale
   1 หน่วยฉาก = .2176 เท่าความสูงไรเดอร์ แล้ว .lg ย่อทั้งชุด .66 (จอตั้ง .56) เท่า haloScale ของฉาก 3D */
const TAU = Math.PI * 2, f3 = v => +v.toFixed(3), U = .2176, KD = 14, BEAT_W = TAU / 30 * 2;   // ความเร็วเฉลี่ยล้อจังหวะ (เรเดียน/วินาที)
const C = window.Clock;
const ptsP = pts => 'M' + pts.map(([x, y]) => f3(x) + ' ' + f3(y)).join('L') + 'Z';
const shapeP = o => ptsP(o.outer) + o.holes.map(ptsP).join('');
const deg = r => f3(r * 180 / Math.PI);
let gid = 0;
// ชิ้นหนึ่งชิ้น: div วางตำแหน่ง (x, y หน่วยฉาก แกน y ขึ้น) ขนาด 2R · inner วาดในพิกัดแกน y ขึ้น (กลับด้านด้วย scale(1 -1))
function part(x, y, R, inner, o) {
  o = o || {}; const Z = R * (o.zoom || 1);   // zoom = ขยายบนจอ (พิกัดภายใน viewBox เท่าเดิม)
  return `<div class="lgw${o.cls ? ' ' + o.cls : ''}" style="left:calc(var(--sh) * ${f3((x - Z) * U)});top:calc(var(--sh) * ${f3((-y - Z) * U)});width:calc(var(--sh) * ${f3(2 * Z * U)});--k:${f3(o.k || 0)}">`
    + `<svg class="lgs${o.scls ? ' ' + o.scls : ''}" viewBox="${f3(-R)} ${f3(-R)} ${f3(2 * R)} ${f3(2 * R)}" aria-hidden="true"${o.style ? ` style="${o.style}"` : ''}>${o.defs || ''}`
    + (o.flat ? inner : `<g transform="scale(1 -1)">${inner}</g>`) + '</svg></div>';
}
const jewelS = (x, y) => `<circle cx="${f3(x)}" cy="${f3(y)}" r=".062" fill="none" stroke="#c5ccd5" stroke-width=".024"/><circle cx="${f3(x)}" cy="${f3(y)}" r=".045" fill="#d8204e"/>`;
function arborSvg(a) {
  const id = 'lgc' + (gid++), R = Math.max(...a.g.map(g => g.r1 || g.rp + .05)) + .04;
  const gs = a.g.slice().sort((p, q) => p.z - q.z).map(g => {
    const fill = a.side ? '#8c95a0' : (g.kind === 'pinion' ? '#5a636e' : `url(#${id})`);   // เงินปืน (ผู้ใช้ 7 ธ.ค. 69 "เป็นสีเงินปืนแทนสีทอง") ตรงกับโหมด 3 มิติ
    return `<path d="${shapeP(C.gearShape(g))}" fill="${fill}" fill-rule="evenodd"/>`;
  }).join('');
  let extra = '';
  if (a.barrel) extra = `<path d="M${C.spiral(.36, a.g[0].cross[0] - .05, 6.5).map(([x, y]) => f3(x) + ' ' + f3(y)).join('L')}" fill="none" stroke="#a9b2bd" stroke-width=".045"/><circle r=".34" fill="#c5ccd5"/><circle r=".14" fill="#4b535d"/>`;
  if (a.jewel) extra += jewelS(0, 0);
  const w = a.w * BEAT_W, dur = TAU / Math.abs(w);
  return part(a.x, a.y, R, `<g transform="rotate(${deg(a.ph)})">${gs}${extra}</g>`, {
    cls: a.side ? 'side' : '', k: -a.w * KD,
    defs: `<defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#b3bcc7"/><stop offset="1" stop-color="#4b535d"/></linearGradient></defs>`,
    style: `animation-duration:${f3(dur)}s;animation-direction:${a.w > 0 ? 'reverse' : 'normal'}${a.id === 'esc' ? ';animation-timing-function:steps(30)' : ''}`
  });
}
function dialSvg() {
  const D = C.DIAL, R = D.bezelOut + .05, pt = (r, a) => `${f3(Math.sin(a) * r)} ${f3(-Math.cos(a) * r)}`;   // พิกัดแกน y ลง มุมตามเข็มจาก 12 นาฬิกา
  let s = `<circle r="${D.bezelIn + .01}" fill="#f4f7fb" fill-opacity=".44"/>`
    + `<path d="M${D.bezelOut} 0A${D.bezelOut} ${D.bezelOut} 0 1 0 ${-D.bezelOut} 0A${D.bezelOut} ${D.bezelOut} 0 1 0 ${D.bezelOut} 0ZM${D.bezelIn} 0A${D.bezelIn} ${D.bezelIn} 0 1 0 ${-D.bezelIn} 0A${D.bezelIn} ${D.bezelIn} 0 1 0 ${D.bezelIn} 0Z" fill="#77808c" fill-rule="evenodd"/>`
    + `<circle r="${D.inner}" fill="none" stroke="#4b535d" stroke-width=".024"/><g fill="#4b535d">`;
  for (let i = 0; i < 60; i++) s += `<rect x="-.011" y="${f3(-D.tickR - .043)}" width=".022" height=".085" transform="rotate(${i * 6})"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="-.037" y="${f3(-D.hourR - .11)}" width=".075" height=".22" transform="rotate(${i * 30})"/>`;
  s += '</g><g class="lg-num">';
  C.ROMAN.forEach((t, i) => { s += `<text transform="rotate(${i * 30}) translate(0 ${-D.numR})">${t}</text>`; });
  const hp = (len, w, tail, kind) => ptsP(C.hand(len, w, tail, kind).map(([x, y]) => [x, -y]));
  s += `</g><path class="lh lh-h" d="${hp(D.hourLen, .17, .24)}"/><path class="lh lh-m" d="${hp(D.minLen, .12, .28)}"/><path class="lh lh-s" d="${hp(D.secLen, .035, .44, 'sec')}"/><circle r=".1" fill="#77808c"/><circle r=".045" fill="#d8204e"/>`;
  return part(0, 0, R, s, { flat: true, scls: 'still', zoom: D.scale });
}
function clockSvg() {
  const tr = C.train(), arb = tr.arbors.slice().sort((a, b) => (b.side ? 1 : 0) - (a.side ? 1 : 0));   // ล้อใหญ่ข้างวาดก่อน (อยู่หลัง)
  const fs = C.forkShapes(), bs = C.balanceShapes(tr.bal.R);
  const fork = part(tr.fork.x, tr.fork.y, .62, fs.body.map(o => `<path d="${shapeP(o)}" fill="#5a636e"/>`).join('') + fs.stones.map(o => `<path d="${shapeP(o)}" fill="#d8204e"/>`).join('') + jewelS(0, 0), { scls: 'lg-fork' });
  const spring = part(tr.bal.x, tr.bal.y, tr.bal.R * .8, `<path d="M${bs.spring.map(([x, y]) => f3(x) + ' ' + f3(y)).join('L')}" fill="none" stroke="#c5ccd5" stroke-width=".022"/>`, { scls: 'lg-spr' });
  const bal = part(tr.bal.x, tr.bal.y, tr.bal.R + .08, `<path d="${shapeP(bs.rim)}" fill="#8c95a0" fill-rule="evenodd"/>` + bs.arms.map(o => `<path d="${shapeP(o)}" fill="#5a636e"/>`).join('')
    + bs.screws.map(o => `<path d="${shapeP(o)}" fill="#c5ccd5"/>`).join('') + `<path d="${shapeP(bs.hub)}" fill="#8c95a0" fill-rule="evenodd"/>` + jewelS(0, 0), { scls: 'lg-bal' });
  return '<div class="lg">' + arb.map(arborSvg).join('') + fork + spring + bal + dialSvg() + '</div>';
}
function create(root, opts) {
  opts = opts || {};
  const stage = root.querySelector('.lite-stage'), spin = root.querySelector('.lite-spin'), img = root.querySelector('.lite-rider');
  let rooms = [], n = 9, step = 40, rot = 0, front = -1, locked = false, drag = null, alive = true, cardEls = [];
  root.hidden = false;
  const gears = root.querySelector('.lite-gears');
  if (gears && !gears.firstChild) gears.innerHTML = clockSvg();
  /* เข็มเวลาจริงเสมอ (มุมสะสมไม่วนกลับ 0 จึงไม่หมุนย้อนตอนครบรอบ) */
  const tz = new Date().getTimezoneOffset() * 60000, s0 = Math.floor((Date.now() - tz) / 1000);
  function setHands() {
    const L = Date.now() - tz, sec = Math.floor(L / 1000);
    root.style.setProperty('--hs', ((s0 % 60) * 6 + (sec - s0) * 6).toFixed(1));
    root.style.setProperty('--hm', ((L / 60000) % 60 * 6).toFixed(2));
    root.style.setProperty('--hh', ((L / 3600000) % 12 * 30).toFixed(2));
  }
  setHands(); const handT = setInterval(() => alive && setHands(), 1000);
  /* จัดลงกรอบว่างของจอ (opts.safe จาก app.js ตัวเดียวกับฉาก 3D): h = ความสูงไรเดอร์
     เนื้อหาสูง 1.32h (ยอดมงกุฎเกินหัวราว .24h ใต้เท้า .08h ที่เงา) กว้าง 2(รัศมีวง + ครึ่งการ์ด) · เฟืองใหญ่ข้างล้นจอได้ ไม่นับ */
  let fitT = 0;
  function fit() {
    const W = innerWidth, Hh = document.body.clientHeight || innerHeight, pt = W / Hh < .88;   // ความสูงจริงของ body (ย่อเมื่อกรอบ Sites สูงเกินจอ) · เกณฑ์ตรงกับ engine.js
    const S = (opts.safe && opts.safe(W, Hh, pt)) || { l: 0, r: W, t: 0, b: Hh };
    const lr = pt ? .37 : .6;   // รัศมีวงการ์ดเทียบความสูงไรเดอร์ เท่าฉาก 3D
    const ch = pt ? 1.14 : 1.32;   // จอตั้ง: นับแค่หัวไรเดอร์ นาฬิกาหลังล้นขอบบนได้ ไรเดอร์จึงใหญ่ขึ้น (ผู้ใช้ 7 ธ.ค. 69)
    const h = Math.max(150, Math.min(Hh * .8, (S.b - S.t) / ch * .97, (S.r - S.l) / (2 * (lr + .03)) * .97));
    root.style.setProperty('--sh', h.toFixed(1) + 'px');
    root.style.setProperty('--lr', (h * lr).toFixed(1) + 'px');
    root.style.setProperty('--sx', ((S.l + S.r) / 2).toFixed(1) + 'px');
    root.style.setProperty('--sb', (Hh - S.b + ((S.b - S.t) - h * ch) / 2 + h * .08).toFixed(1) + 'px');
  }
  const ro = new ResizeObserver(() => { fit(); clearTimeout(fitT); fitT = setTimeout(() => alive && fit(), 480); }); ro.observe(root);
  fit();

  function setRooms(list, imgs) {
    rooms = list; n = list.length; step = 360 / n;
    spin.innerHTML = list.map((r, i) => `<div class="lc" data-i="${i}" style="--i:${i};--c1:${r.c1}">
      <div class="lc-f${imgs.cardUrl[r.id] ? '' : ' noimg'}">${imgs.cardUrl[r.id] ? `<img src="${imgs.cardUrl[r.id]}" alt="">` : ''}<b style="top:${(r.plateY * 100).toFixed(1)}%;color:${r.plateDark ? '#141a24' : '#fff'};text-shadow:${r.plateDark ? 'none' : '0 1px 4px rgba(0,0,0,.7)'}">${window.Rooms.esc(r.name)}</b></div>
      <div class="lc-b"></div></div>`).join('');
    cardEls = [...spin.children];
    apply();
  }
  function apply() {
    spin.style.setProperty('--r', rot + 'deg'); root.style.setProperty('--rot', rot.toFixed(2));   // กลไกหลังหมุนตามวงการ์ด
    const f = ((Math.round(-rot / step) % n) + n) % n;
    cardEls.forEach(c => { c.style.setProperty('--vis', 1); c.classList.remove('far'); });   // เห็นการ์ดครบทั้งวง (ชุดเดียวกับฉาก 3D, ผู้ใช้ 7 ธ.ค. 69)
    if (f !== front) { front = f; cardEls.forEach((c, i) => c.classList.toggle('on', i === f)); opts.onFront && opts.onFront(f); }
  }
  function setFront(i) {
    const cur = Math.round(-rot / step); let d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n;
    rot = -(cur + d) * step; apply();
  }
  function stepBy(k) { rot = (Math.round(rot / step) - k) * step; apply(); }
  function setForm(form, url) {
    root.style.setProperty('--fc', form.c1); root.style.setProperty('--fc2', form.c3 || form.c2);
    if (!url) return Promise.resolve();
    if (!img.getAttribute('src')) { img.src = url; return Promise.resolve(); }
    stage.classList.remove('flash'); void stage.offsetWidth; stage.classList.add('flash');
    return new Promise(r => setTimeout(() => { img.src = url; r(); }, 200));
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function enter(i, onInsert) {
    locked = true; setFront(i); await wait(420);
    const c = cardEls[i]; c.classList.add('fly'); await wait(520);
    onInsert && onInsert(); await wait(200);   // app.js เรียก setForm › แสงแปลงร่าง + เปลี่ยนภาพ
  }
  async function leave() {
    cardEls.forEach(c => c.classList.remove('fly')); stage.classList.remove('flash'); locked = false;
  }
  function intro() { root.classList.add('intro'); return wait(900); }
  // ปลายวงการ์ดซ้าย/ขวาบนจอ (วงอยู่ 40% จากหัวของกล่องไรเดอร์) ใช้วางปุ่มหมุน ‹ ›
  function ringEnds() {
    const cs = root.style, h = parseFloat(cs.getPropertyValue('--sh')), lr = parseFloat(cs.getPropertyValue('--lr')), sx = parseFloat(cs.getPropertyValue('--sx')), sb = parseFloat(cs.getPropertyValue('--sb'));
    return h ? { l: sx - lr, r: sx + lr, y: (document.body.clientHeight || innerHeight) - sb - h * .6 } : null;
  }
  function headPos() { const r = img.getBoundingClientRect(); return { x: r.left + r.width * .68, y: r.top + r.height * .1 }; }

  root.addEventListener('pointerdown', ev => { if (locked) return; drag = { x: ev.clientX, r: rot, moved: 0 }; root.setPointerCapture(ev.pointerId); });
  root.addEventListener('pointermove', ev => {
    if (!drag) return; const dx = ev.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx));
    rot = drag.r + dx * .35; spin.classList.add('drag'); root.classList.add('dragging'); apply();
  });
  root.addEventListener('pointerup', ev => {
    if (!drag) return; const d = drag; drag = null; spin.classList.remove('drag'); root.classList.remove('dragging');
    if (d.moved < 7) {
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      const c = el && el.closest('.lc');
      if (c) { const i = +c.dataset.i; if (i === front) opts.onActivate && opts.onActivate(i); else setFront(i); return; }
      if (el === img) { opts.onRider && opts.onRider(); return; }
    }
    rot = Math.round(rot / step) * step; apply();
  });
  root.addEventListener('wheel', ev => { if (locked) return; ev.preventDefault(); stepBy((ev.deltaY + ev.deltaX) > 0 ? 1 : -1); }, { passive: false });

  return {
    setRooms, setFront, stepBy, setForm, enter, leave, intro, headPos, ringEnds, measureFps() {}, relayout: fit,
    get front() { return front; }, get locked() { return locked; }, set locked(v) { locked = v; }, get portrait() { return innerWidth / (document.body.clientHeight || innerHeight) < .88; },
    dispose() { alive = false; clearInterval(handT); ro.disconnect(); root.hidden = true; spin.innerHTML = ''; img.removeAttribute('src'); }
  };
}
window.Lite = { create };
})();
