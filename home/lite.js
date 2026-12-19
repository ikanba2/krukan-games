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
  return `<div class="lgw${o.cls ? ' ' + o.cls : ''}" style="left:calc(var(--gs) * ${f3((x - Z) * U)});top:calc(var(--gs) * ${f3((-y - Z) * U)});width:calc(var(--gs) * ${f3(2 * Z * U)});--k:${f3(o.k || 0)}">`
    + `<svg class="lgs${o.scls ? ' ' + o.scls : ''}" viewBox="${f3(-R)} ${f3(-R)} ${f3(2 * R)} ${f3(2 * R)}" aria-hidden="true"${o.style ? ` style="${o.style}"` : ''}>${o.defs || ''}`
    + (o.flat ? inner : `<g transform="scale(1 -1)">${inner}</g>`) + '</svg></div>';
}
const jewelS = (x, y) => `<circle cx="${f3(x)}" cy="${f3(y)}" r=".062" fill="none" stroke="#c5ccd5" stroke-width=".024"/><circle cx="${f3(x)}" cy="${f3(y)}" r=".045" fill="#d8204e"/>`;
function arborSvg(a) {
  const id = 'lgc' + (gid++), R = Math.max(...a.g.map(g => g.r1 || g.rp + .05)) + .04;
  const gs = a.g.slice().sort((p, q) => p.z - q.z).map(g => {
    const fill = a.side ? '#b3bcc7' : (g.kind === 'pinion' ? '#7d8692' : `url(#${id})`);   // เงินปืน (ผู้ใช้ 7 ธ.ค. 69 "เป็นสีเงินปืนแทนสีทอง") · 10 ธ.ค. 69 สว่างขึ้นให้เท่าสีที่ฉาก 3 มิติแสดงบนจอจริง (โลหะสะท้อนแสง) เดิม #8c95a0/#5a636e ทึบกว่า 3D
    return `<path d="${shapeP(C.gearShape(g))}" fill="${fill}" fill-rule="evenodd"/>`;
  }).join('');
  let extra = '';
  if (a.barrel) extra = `<path d="M${C.spiral(.36, a.g[0].cross[0] - .05, 6.5).map(([x, y]) => f3(x) + ' ' + f3(y)).join('L')}" fill="none" stroke="#c5ccd5" stroke-width=".04"/><circle r=".34" fill="#dfe5ec"/><circle r=".14" fill="#7d8692"/>`;
  if (a.jewel) extra += jewelS(0, 0);
  const w = a.w * BEAT_W, dur = TAU / Math.abs(w);
  return part(a.x, a.y, R, `<g transform="rotate(${deg(a.ph)})">${gs}${extra}</g>`, {
    cls: a.side ? 'side' : '', k: -a.w * KD,
    defs: `<defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#e3e8ee"/><stop offset=".55" stop-color="#aab3be"/><stop offset="1" stop-color="#6f7884"/></linearGradient></defs>`,
    style: `animation-duration:${f3(dur)}s;animation-direction:${a.w > 0 ? 'reverse' : 'normal'}${a.id === 'esc' ? ';animation-timing-function:steps(30)' : ''}`
  });
}
function dialSvg() {
  const D = C.DIAL, R = D.bezelOut + .05, pt = (r, a) => `${f3(Math.sin(a) * r)} ${f3(-Math.cos(a) * r)}`;   // พิกัดแกน y ลง มุมตามเข็มจาก 12 นาฬิกา
  let s = `<defs><linearGradient id="lgbz" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#e6ebf1"/><stop offset=".45" stop-color="#aab3be"/><stop offset=".7" stop-color="#c9d0d9"/><stop offset="1" stop-color="#7d8692"/></linearGradient></defs>`
    + `<circle r="${D.bezelIn + .01}" fill="#f4f7fb" fill-opacity=".5"/>`
    + `<path d="M${D.bezelOut} 0A${D.bezelOut} ${D.bezelOut} 0 1 0 ${-D.bezelOut} 0A${D.bezelOut} ${D.bezelOut} 0 1 0 ${D.bezelOut} 0ZM${D.bezelIn} 0A${D.bezelIn} ${D.bezelIn} 0 1 0 ${-D.bezelIn} 0A${D.bezelIn} ${D.bezelIn} 0 1 0 ${D.bezelIn} 0Z" fill="url(#lgbz)" fill-rule="evenodd"/>`
    + `<circle r="${D.bezelIn + .012}" fill="none" stroke="#5a636e" stroke-width=".02"/>`
    + `<circle r="${D.inner}" fill="none" stroke="#4b535d" stroke-width=".024"/><g fill="#4b535d">`;
  for (let i = 0; i < 60; i++) s += `<rect x="-.011" y="${f3(-D.tickR - .043)}" width=".022" height=".085" transform="rotate(${i * 6})"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="-.037" y="${f3(-D.hourR - .11)}" width=".075" height=".22" transform="rotate(${i * 30})"/>`;
  s += '</g><g class="lg-num">';
  C.ROMAN.forEach((t, i) => { s += `<text transform="rotate(${i * 30}) translate(0 ${-D.numR})">${t}</text>`; });
  const hp = (len, w, tail, kind) => ptsP(C.hand(len, w, tail, kind).map(([x, y]) => [x, -y]));
  s += `</g><path class="lh lh-h" d="${hp(D.hourLen, .17, .24)}"/><path class="lh lh-m" d="${hp(D.minLen, .12, .28)}"/><path class="lh lh-s" d="${hp(D.secLen, .035, .44, 'sec')}"/><circle r=".1" fill="#aab3be"/><circle r=".045" fill="#d8204e"/>`;
  return part(0, 0, R, s, { flat: true, scls: 'still', zoom: D.scale });
}
function clockSvg() {
  const tr = C.train(), arb = tr.arbors.slice().sort((a, b) => (b.side ? 1 : 0) - (a.side ? 1 : 0));   // ล้อใหญ่ข้างวาดก่อน (อยู่หลัง)
  const fs = C.forkShapes(), bs = C.balanceShapes(tr.bal.R);
  const fork = part(tr.fork.x, tr.fork.y, .62, fs.body.map(o => `<path d="${shapeP(o)}" fill="#7d8692"/>`).join('') + fs.stones.map(o => `<path d="${shapeP(o)}" fill="#d8204e"/>`).join('') + jewelS(0, 0), { scls: 'lg-fork' });
  const spring = part(tr.bal.x, tr.bal.y, tr.bal.R * .8, `<path d="M${bs.spring.map(([x, y]) => f3(x) + ' ' + f3(y)).join('L')}" fill="none" stroke="#c5ccd5" stroke-width=".022"/>`, { scls: 'lg-spr' });
  const bal = part(tr.bal.x, tr.bal.y, tr.bal.R + .08, `<path d="${shapeP(bs.rim)}" fill="#aab3be" fill-rule="evenodd"/>` + bs.arms.map(o => `<path d="${shapeP(o)}" fill="#7d8692"/>`).join('')
    + bs.screws.map(o => `<path d="${shapeP(o)}" fill="#e3e8ee"/>`).join('') + `<path d="${shapeP(bs.hub)}" fill="#aab3be" fill-rule="evenodd"/>` + jewelS(0, 0), { scls: 'lg-bal' });
  return '<div class="lg">' + arb.map(arborSvg).join('') + fork + spring + bal + dialSvg() + '</div>';
}
/* แท่นเรือนนาฬิกาใต้เท้า (10 ธ.ค. 69 ปรับโหมด 2D ให้เข้าชุดฉาก 3D: เดิมไรเดอร์ยืนลอยบนเงา) รูปทรง/สัดส่วนจากแท่นใน engine.js
   SVG ภาพเดียววาดครั้งเดียว ไม่ขยับ (เบาสำหรับเครื่องช้า) · หน่วย = 1% ของความสูงไรเดอร์ จุด 0,0 = ฝ่าเท้า (กลางผิวบนแท่น) · วงรีมองเฉียงลง k
   ชั้นบน หน้าปัดขาว วงนาที + หลักชั่วโมงนูน ขอบข้างลายร่องเหรียญ · ชั้นล่าง หน้าปัดขาว ขีด 60 ทับทิม 4 ทิศ ขอบข้างเงินปืนสลักเลขโรมัน (VI หน้าสุด) · วงพื้นเงินปืนเข้มหลักเงิน */
function baseSvg() {
  const k = .19, r2 = f3, rad = d => d * Math.PI / 180;
  const at = (r, a, y) => [r2(r * Math.sin(a)), r2(y + k * r * Math.cos(a))];   // a 0 = ด้านหน้า (ใกล้คนดู) วนไปทางขวา
  const ell = (r, y) => `M${r2(-r)} ${r2(y)}A${r2(r)} ${r2(k * r)} 0 1 0 ${r2(r)} ${r2(y)}A${r2(r)} ${r2(k * r)} 0 1 0 ${r2(-r)} ${r2(y)}Z`;
  const ring = (r0, r1, y, fill, extra) => `<path d="${ell(r1, y)}${ell(r0, y)}" fill="${fill}" fill-rule="evenodd"${extra || ''}/>`;
  const side = (y0, ra, y1, rb, fill) => `<path d="M${r2(-ra)} ${r2(y0)}A${r2(ra)} ${r2(k * ra)} 0 0 0 ${r2(ra)} ${r2(y0)}L${r2(rb)} ${r2(y1)}A${r2(rb)} ${r2(k * rb)} 0 0 1 ${r2(-rb)} ${r2(y1)}Z" fill="${fill}"/>`;
  const front = (r, y, st, w) => `<path d="M${r2(-r)} ${r2(y)}A${r2(r)} ${r2(k * r)} 0 0 0 ${r2(r)} ${r2(y)}" fill="none" stroke="${st}" stroke-width="${w}"/>`;
  const ticks = (n, r0, r1, y, skip) => { let d = ''; for (let i = 0; i < n; i++) { if (skip && skip(i)) continue; const a = i * TAU / n, p = at(r0, a, y), q = at(r1, a, y); d += `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`; } return d; };
  const Y1 = 2.6, Y2 = 8.3, YF = 8.6, YFB = 11.4;   // ผิวชั้นล่าง · ล่างชั้นล่าง · ผิววงพื้น · ล่างวงพื้น
  let s = `<defs>
    <radialGradient id="pbSh"><stop offset="0" stop-color="#141e32" stop-opacity=".26"/><stop offset=".7" stop-color="#141e32" stop-opacity=".1"/><stop offset="1" stop-color="#141e32" stop-opacity="0"/></radialGradient>
    <linearGradient id="pbCyl"><stop offset="0" stop-color="#2e343c"/><stop offset=".2" stop-color="#5d6672"/><stop offset=".4" stop-color="#a3acb7"/><stop offset=".56" stop-color="#6f7884"/><stop offset=".82" stop-color="#4a525c"/><stop offset="1" stop-color="#2a3038"/></linearGradient>
    <linearGradient id="pbFl"><stop offset="0" stop-color="#6f7884"/><stop offset=".3" stop-color="#e3e8ee"/><stop offset=".55" stop-color="#b3bcc7"/><stop offset=".85" stop-color="#7d8692"/><stop offset="1" stop-color="#5d6672"/></linearGradient>
    <linearGradient id="pbFloor"><stop offset="0" stop-color="#262b33"/><stop offset=".38" stop-color="#5d6672"/><stop offset=".6" stop-color="#434b56"/><stop offset="1" stop-color="#20252c"/></linearGradient>
    <linearGradient id="pbGun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c5ccd5"/><stop offset=".5" stop-color="#8c95a0"/><stop offset="1" stop-color="#5d6672"/></linearGradient>
    <linearGradient id="pbTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe5ec"/><stop offset="1" stop-color="#f6f8fb"/></linearGradient>
  </defs>`;
  s += `<ellipse cx="0" cy="${YFB + 1}" rx="64" ry="${r2(k * 64 + 2)}" fill="url(#pbSh)"/>`;   // เงานุ่มบนพื้นรอบแท่น
  // วงพื้นเงินปืนเข้ม หลักชั่วโมงเงิน 12 + ขีด 60
  s += side(YF, 57.4, YFB, 57.4, 'url(#pbFloor)');
  s += ring(51.5, 57.4, YF, '#4f5864');
  s += `<path d="${ticks(60, 56.2, 57, YF, i => i % 5 === 0)}" stroke="#8c95a0" stroke-width=".3"/><path d="${ticks(12, 54.2, 57, YF)}" stroke="#dfe5ec" stroke-width=".9"/>`;
  // ชั้นล่าง: ขอบข้างเงินปืน + เส้นเงิน 2 เส้น + เลขโรมัน/ขีดนาทีด้านหน้า
  s += side(Y1, 49.2, Y2, 52.8, 'url(#pbCyl)');
  s += front(49.4, Y1 + .55, 'rgba(225,231,238,.85)', .32) + front(52.6, Y2 - .6, 'rgba(225,231,238,.6)', .32);
  const ym = (Y1 + Y2) / 2, rm = 51;
  for (let h = -2; h <= 2; h++) {   // VIII VII VI V IV (VI หน้าสุด ซ้ายไปขวา เหมือนหน้าปัดวางราบ)
    const a = rad(h * 30), [x, y] = at(rm, a, ym), c = Math.cos(a), t = C.ROMAN[((6 - h) % 12 + 12) % 12];
    s += `<text transform="translate(${x} ${r2(y + .2)}) scale(${r2(c * .82)} 1)" class="pb-num" fill="rgba(8,10,14,.6)" y=".35">${t}</text><text transform="translate(${x} ${r2(y + .2)}) scale(${r2(c * .82)} 1)" class="pb-num" fill="#eef2f6">${t}</text>`;
    for (let j = 1; j < 5 && h < 2; j++) { const b = rad((h + j / 5) * 30), [tx, ty] = at(rm, b, ym); s += `<rect x="${r2(tx - .22 * Math.cos(b))}" y="${r2(ty - .75)}" width="${r2(.44 * Math.cos(b))}" height="1.5" fill="#dfe5ec"/>`; }
  }
  // ชั้นล่าง ผิวบน: หน้าปัดขาว ขอบเงินปืนนอก/ใน ขีด 60 หลักชั่วโมง + ทับทิม 4 ทิศ
  s += `<path d="${ell(49.2, Y1)}" fill="url(#pbTop)"/>`;
  s += ring(47.4, 49.2, Y1, 'url(#pbGun)') + ring(47.05, 47.4, Y1, '#1f242c') + ring(38.8, 40.5, Y1, 'url(#pbGun)') + ring(40.5, 40.85, Y1, '#1f242c');
  s += `<path d="${ticks(60, 44.6, 46.8, Y1, i => i % 5 === 0)}" stroke="#1f242c" stroke-width=".22"/><path d="${ticks(12, 42.6, 46.8, Y1, i => i % 3 === 0)}" stroke="#1f242c" stroke-width=".55"/>`;
  for (let q = 0; q < 4; q++) { const [x, y] = at(44.7, q * TAU / 4, Y1); s += `<ellipse cx="${x}" cy="${y}" rx="1.9" ry="${r2(1.9 * k * 1.6)}" fill="#c5ccd5"/><ellipse cx="${x}" cy="${r2(y - .15)}" rx="1.25" ry="${r2(1.25 * k * 1.6)}" fill="#d8204e"/><ellipse cx="${r2(x - .35)}" cy="${r2(y - .3)}" rx=".45" ry=".18" fill="#ff9ab4"/>`; }
  // ชั้นบน: ขอบข้างลายร่องเหรียญ
  s += side(0, 37.5, Y1, 39.3, 'url(#pbFl)');
  { let d = ''; for (let a = -84; a <= 84; a += 4) { const b = rad(a), p = at(37.5, b, .25), q = at(39.3, b, Y1 - .15); d += `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`; } s += `<path d="${d}" stroke="rgba(30,36,44,.32)" stroke-width=".22"/>`; }
  // ชั้นบน ผิวบน: หน้าปัดขาว ลายกลึงวงซ้อนจาง วงนาที หลักชั่วโมงนูน 12
  s += `<path d="${ell(37.5, 0)}" fill="url(#pbTop)"/>`;
  { let d = ''; for (let r = 5.2; r < 30.6; r += 1.8) d += ell(r, 0); s += `<path d="${d}" fill="none" stroke="rgba(70,84,102,.14)" stroke-width=".14"/>`; }
  s += ring(35.4, 37.5, 0, 'url(#pbGun)') + ring(35.05, 35.4, 0, '#1f242c') + ring(31.6, 31.92, 0, '#1f242c');
  s += `<path d="${ticks(60, 32.4, 34.6, 0, i => i % 5 === 0)}" stroke="#1f242c" stroke-width=".2"/>`;
  s += `<path d="${ticks(12, 32.1, 34.9, .35)}" stroke="rgba(20,24,30,.5)" stroke-width="1.1"/><path d="${ticks(12, 32.1, 34.9, 0)}" stroke="#dfe5ec" stroke-width="1"/>`;
  return `<div class="lite-base" aria-hidden="true"><svg viewBox="-62 -8.5 124 33" preserveAspectRatio="xMidYMid meet">${s}</svg></div>`;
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
  if (!stage.querySelector('.lite-base')) stage.insertAdjacentHTML('afterbegin', baseSvg());
  /* จัดลงกรอบว่างของจอ (opts.safe จาก app.js ตัวเดียวกับฉาก 3D): h = ความสูงไรเดอร์ ตั้งตัวแปร CSS ให้ style.css
     --sh สูงไรเดอร์ · --lr รัศมีวงการ์ด · --sx กลางกรอบ · --sb เท้าห่างขอบล่าง · --cw กว้างการ์ด · --gs ขนาดอ้างอิงชุดนาฬิกาหลัง (วาดชิ้นตามขนาดบนจอจริง ไม่วาดใหญ่แล้วย่อ ประหยัดหน่วยความจำกราฟิกจอตั้ง) · --clipb ตัดขาใต้แผง · --py แนววงการ์ด (จุดมองของ perspective)
     จอนอน: เนื้อหาสูง 1.44h (ยอดชุดล้อเกินหัว .24h ใต้เท้าเป็นแท่นนาฬิกา .2h ขอบหน้าแท่นลอดใต้แถวเมนูลัดได้นิดหน่อยเหมือนฉาก 3D) กว้าง 2(รัศมีวง + ครึ่งการ์ด) · เฟืองใหญ่ข้างล้นจอได้ ไม่นับ
     จอตั้ง: ครึ่งตัวเท่าฉาก 3D (ผู้ใช้ 8 ธ.ค. 69 "ในมือถือซูมตัวละครเข้ามาอีก" › "ซูมแบบครึ่งตัวเลยก็ได้นะ" · โหมด 2D ทำตาม 10 ธ.ค. 69 เดิมเต็มตัวเล็ก มีช่องว่างเหนือแผงห้อง)
       ขอบบนแผงห้อง (S.cut) อยู่กลางต้นขา .41h เหนือเท้า · ยอดภาพห่างขอบบน .03h · วงการ์ดหดตามจอ .2–.275h ปลายวงห่างขอบจอ 30px การ์ดเล็กตามวง
       ขาใต้แผงตัดทิ้งที่ 30px ใต้ขอบแผง · ไม่มีแท่น (อยู่ใต้แผง) · นาฬิกาหลังรัศมีราว 46% ของความกว้างจอ */
  const DIALR = C.DIAL.bezelOut * C.DIAL.scale * U;   // รัศมีหน้าปัดหลัง เทียบความสูงไรเดอร์ ก่อนย่อ
  let fitT = 0;
  function fit() {
    const W = innerWidth, Hh = document.body.clientHeight || innerHeight, pt = W / Hh < .88;   // ความสูงจริงของ body (ย่อเมื่อกรอบ Sites สูงเกินจอ) · เกณฑ์ตรงกับ engine.js
    const S = (opts.safe && opts.safe(W, Hh, pt)) || { l: 0, r: W, t: 0, b: Hh };
    let h, lr, sb, cw, lgs, clipb = 0;
    if (pt) {
      const cut = S.cut != null ? S.cut : S.b;
      h = Math.max(150, (cut - S.t) / .62);
      lr = Math.min(.275, Math.max(.2, (W / 2 - 30) / h));
      if (lr * h > W / 2 - 20) h = Math.max(150, (W / 2 - 20) / lr);   // จอแคบมาก: ย่อทั้งตัวแทน
      const top = S.t + .03 * h;
      sb = Hh - (top + h); cw = lr * h * .33;
      clipb = Math.max(0, top + h - (cut + 30));
      lgs = Math.min(.56, .46 * W / (DIALR * h));
    } else {
      lr = .6; const up = .24, dn = .2;
      h = Math.max(150, Math.min(Hh * .8, (S.b - S.t) / (1 + up + dn) * .97, (S.r - S.l) / (2 * (lr + .03)) * .97));
      sb = Hh - S.b + ((S.b - S.t) - h * (1 + up + dn)) / 2 + h * dn;
      cw = .156 * h; lgs = .66;
    }
    const set = (k, v) => root.style.setProperty(k, v);
    set('--sh', h.toFixed(1) + 'px'); set('--lr', (h * lr).toFixed(1) + 'px'); set('--cw', cw.toFixed(1) + 'px');
    set('--sx', ((S.l + S.r) / 2).toFixed(1) + 'px'); set('--sb', sb.toFixed(1) + 'px');
    set('--gs', (h * lgs / .66).toFixed(1) + 'px'); set('--clipb', clipb.toFixed(1) + 'px'); set('--py', (Hh - sb - h * .6).toFixed(1) + 'px');
    root.classList.toggle('half', pt);
  }
  const ro = new ResizeObserver(() => { fit(); clearTimeout(fitT); fitT = setTimeout(() => alive && fit(), 480); }); ro.observe(root);
  fit();

  function setRooms(list, imgs) {
    rooms = list; n = list.length; step = 360 / n;
    root.style.setProperty('--st', step + 'deg');   // มุมระหว่างการ์ด (9 ห้อง = 40deg, 10 ห้อง = 36deg) ใช้ใน style.css .lc/.lr-j
    if (imgs.emblem && imgs.emblem.src) root.style.setProperty('--em', `url("${imgs.emblem.src}")`);   // ตราสัญลักษณ์กลางหลังการ์ด (ชุดเดียวกับฉาก 3D)
    /* วงการ์ด = ขอบหน้าปัดเงินปืน (style.css .lite-spin::before/::after) + ขอบข้างให้ดูหนา (.lr-side) + ทับทิมฝังระหว่างการ์ดทุกใบ (.lr-j) ตามฉาก 3D */
    spin.innerHTML = '<div class="lr-side"></div>' + list.map((r, i) => `<i class="lr-j" style="--i:${i}"></i>`).join('') + list.map((r, i) => `<div class="lc" data-i="${i}" style="--i:${i};--c1:${r.c1}">
      <div class="lc-f${imgs.cardUrl[r.id] ? '' : ' noimg'}">${imgs.cardUrl[r.id] ? `<img src="${imgs.cardUrl[r.id]}" alt="" draggable="false">` : ''}<b style="top:${(r.plateY * 100).toFixed(1)}%;color:${r.plateDark ? '#141a24' : '#fff'};text-shadow:${r.plateDark ? 'none' : '0 1px 4px rgba(0,0,0,.7)'}">${window.Rooms.esc(r.name)}</b></div>
      <div class="lc-b"></div></div>`).join('');
    cardEls = [...spin.querySelectorAll('.lc')];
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
    locked = true; setFront(i); await wait(320);
    const c = cardEls[i]; c.classList.add('fly'); await wait(400);
    onInsert && onInsert(); await wait(150);   // app.js เรียก setForm › แสงแปลงร่าง + เปลี่ยนภาพ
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
  root.addEventListener('pointercancel', () => {   // เบราว์เซอร์ยกเลิกการลากกลางทาง: วางวงลงช่องที่ใกล้ที่สุด ไม่ค้างครึ่งทาง
    if (!drag) return; drag = null; spin.classList.remove('drag'); root.classList.remove('dragging'); rot = Math.round(rot / step) * step; apply();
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
