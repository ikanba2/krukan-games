/* กลไกนาฬิกา (ผู้ใช้ 7 ธ.ค. 69 "ลองเปลี่ยนจากเฟืองเป็นกลไกของนาฬิกาแทน ประมาณ masked rider zio")
   ออกแบบเอง ไม่ลอกของจริง: หน้าปัดเลขโรมัน + เข็มบอกเวลาจริงหลังไรเดอร์ · ชุดล้อนาฬิกาเหนือไหล่ซ้าย/ขวา
   (ล้อฟันละเอียด + เฟืองเล็กแกนเดียวกัน ซ้อนเป็นชั้น เพชรทับทิมที่แกน) ·
   ขวา = ล้อจังหวะเดินทีละก้าว + กระเดื่อง + จักรตุ้มแกว่งพร้อมสปริงก้นหอย + ล้อใหญ่ · ซ้าย = ล้อทด 2 ตัว + ลานใหญ่มีสปริงลาน
   ใช้ร่วม engine.js (Three) / lite.js (SVG) / app.js (หน้าปัดครึ่งวงในห้อง)
   หน่วย = หน่วยฉากของ halo ก่อนย่อ · จุดกำเนิด = กลางหน้าปัด · แกน y ขึ้น · มุมบวก = ทวนเข็ม */
window.Clock = (function () {
'use strict';
const TAU = Math.PI * 2, P = .1, AD = .045, DD = .055;   // ระยะฟันเท่ากันทุกตัวจึงขบกันได้ · ความสูงหัวฟัน · ความลึกโคนฟัน
const frac = v => v - Math.floor(v), rpOf = n => n * P / TAU;
const pol = (r, a, cx, cy) => [(cx || 0) + Math.cos(a) * r, (cy || 0) + Math.sin(a) * r];
function circle(r, cx, cy, seg) { const o = []; seg = seg || 64; for (let i = 0; i < seg; i++) o.push(pol(r, i * TAU / seg, cx, cy)); return o; }
/* ฟันล้อนาฬิกา หัวมนโค้งแหลม (แบบไซคลอยด์โดยประมาณ) ฟันกว้าง tw ของระยะฟัน · ฟันซี่ที่ i อยู่กลางมุม i × 2π/n */
function teeth(n, rp, tw) {
  const st = TAU / n, hw = st * (tw || .5) / 2, rr = rp - DD, o = [];
  for (let i = 0; i < n; i++) {
    const c = i * st;
    o.push(pol(rr, c - st / 2), pol(rr, c - hw), pol(rp, c - hw));
    for (let k = 1; k < 6; k++) { const u = -1 + k / 3; o.push(pol(rp + AD * Math.cos(u * Math.PI / 2), c + u * hw)); }
    o.push(pol(rp, c + hw), pol(rr, c + hw));
  }
  return o;
}
/* ฟันล้อจังหวะ: ฟันเอียงปลายแหลมแบบตะขอ */
function escTeeth(n, r0, r1) {
  const st = TAU / n, d = r1 - r0, o = [];
  for (let i = 0; i < n; i++) {
    const a = i * st;
    o.push(pol(r0, a), pol(r0 + d * .45, a + st * .14), pol(r1, a + st * .44), pol(r1 - .012, a + st * .53), pol(r0 + d * .4, a + st * .48), pol(r0, a + st * .64));
  }
  return o;
}
/* ช่องระหว่างก้านล้อ k ก้าน ก้านกว้าง sw เท่ากันตลอด (ช่องอยู่ระหว่างวงขอบ rim กับดุม hub) */
function crossings(rim, hub, k, sw, rot) {
  const H = []; rot = rot || 0;
  for (let i = 0; i < k; i++) {
    const b0 = rot + i * TAU / k, b1 = b0 + TAU / k, go = sw / 2 / rim, gi = sw / 2 / hub, h = [];
    for (let j = 0; j <= 20; j++) h.push(pol(rim, b0 + go + (b1 - b0 - 2 * go) * j / 20));
    for (let j = 0; j <= 6; j++) h.push(pol(hub, b1 - gi - (b1 - b0 - 2 * gi) * j / 6));
    H.push(h);
  }
  return H;
}
/* แท่งเหลี่ยมจาก (x0,y0) ถึง (x1,y1) กว้าง w (ปลายมน) */
function bar(x0, y0, x1, y1, w) {
  const a = Math.atan2(y1 - y0, x1 - x0), o = [], r = w / 2;
  for (let j = 0; j <= 6; j++) o.push(pol(r, a - Math.PI / 2 - Math.PI * j / 6, x0, y0));
  for (let j = 0; j <= 6; j++) o.push(pol(r, a + Math.PI / 2 - Math.PI * j / 6, x1, y1));
  return o;
}
/* สปริงก้นหอย จากรัศมี r0 ถึง r1 จำนวน turns รอบ (เส้นโพลีไลน์ สำหรับเส้นบาง) */
function spiral(r0, r1, turns, seg) {
  const o = []; seg = seg || Math.round(turns * 48);
  for (let i = 0; i <= seg; i++) { const t = i / seg; o.push(pol(r0 + (r1 - r0) * t, t * turns * TAU)); }
  return o;
}
/* เข็มนาฬิกา ชี้แกน +y ยาว len กว้าง w หางยาว tail · แบบ 'lance' หัวหอก / 'baton' แท่งเรียว */
function hand(len, w, tail, kind) {
  if (kind === 'sec') return [[-w / 2, -tail], [w / 2, -tail], [w * .35, len], [-w * .35, len]];
  return [[0, -tail], [w * .5, -tail * .6], [w * .5, len * .12], [w * .36, len * .7], [w * .9, len * .8], [0, len], [-w * .9, len * .8], [-w * .36, len * .7], [-w * .5, len * .12], [-w * .5, -tail * .6]];
}
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/* ชุดแกนล้อ: แต่ละแกน {id, x, y, ph, w อัตรา (เทียบล้อจังหวะ = 1), g: [ล้อบนแกน], jewel, side}
   ล้อ g: {kind: 'wheel'|'pinion'|'esc', n, rp, z, depth, cross: [rim, hub, k, sw]} · ขบกัน: ฟันกลางของแม่ ณ จุดสัมผัส ตรงกลางร่องของลูก */
function train() {
  const A = [];
  const arbor = (id, x, y, ph, w, g, o) => { const a = Object.assign({ id, x, y, ph, w, g }, o || {}); A.push(a); return a; };
  // ลูก c ใช้ล้อ cn ขบกับล้อ pn ของแม่ p ทิศ deg
  function meshTo(id, p, pn, cn, deg, g, o) {
    const th = deg * Math.PI / 180, d = rpOf(pn) + rpOf(cn), u = frac((th - p.ph) / (TAU / pn));
    return arbor(id, p.x + Math.cos(th) * d, p.y + Math.sin(th) * d, th + Math.PI + (u + .5) * TAU / cn, -p.w * pn / cn, g, o);
  }
  const W = (n, z, depth, k, side) => { const rp = rpOf(n); return { kind: 'wheel', n, rp, z, depth, cross: [rp - DD - (side ? .16 : .09), Math.max(.07, rp * .17), k, side ? .12 : Math.max(.045, rp * .07)] }; };
  const Pn = (n, z, depth) => ({ kind: 'pinion', n, rp: rpOf(n), z, depth });
  // ขวา: ล้อที่ 4 › ล้อจังหวะ (เฟืองเล็กของมันขบล้อที่ 4) › กระเดื่อง › จักรตุ้ม · ล้อใหญ่ขวาขบเฟืองเล็กของล้อที่ 4
  const w4 = arbor('w4', 2.45, 1.8, 0, -8 / 56, [W(56, -.1, .05, 5), Pn(8, -.17, .08)], { jewel: true });
  const esc = meshTo('esc', w4, 56, 8, 95, [Pn(8, -.1, .07), { kind: 'esc', n: 15, r0: .3, r1: .44, z: -.04, depth: .045, cross: [.25, .07, 4, .04] }], { jewel: true });
  // ล้อจังหวะ › กระเดื่อง › จักรตุ้ม เรียงเส้นตรงแนวนอน (แขนกระเดื่องหันเข้าล้อจังหวะพอดี)
  const fork = { id: 'fork', x: esc.x + .66, y: esc.y };
  const bal = { id: 'bal', x: fork.x + .78, y: fork.y, R: .58 };
  meshTo('bigR', w4, 8, 96, -35, [W(96, -.24, .06, 6, true)], { side: true });
  // ซ้าย: ล้อที่ 3 › ล้อเล็กบนสุด (เฟืองเล็กขบล้อที่ 3) · ลานใหญ่ซ้ายขบเฟืองเล็กของล้อที่ 3
  const w3 = arbor('w3', -2.5, 1.75, 0, .06, [W(64, -.1, .05, 5), Pn(10, -.18, .08)], { jewel: true });
  meshTo('w2', w3, 64, 8, 100, [Pn(8, -.1, .07), W(36, -.04, .045, 4)], { jewel: true });
  meshTo('barrel', w3, 10, 110, 205, [W(110, -.24, .07, 0, true)], { side: true, barrel: true });
  const top = Math.max(bal.y + bal.R + .04, ...A.filter(a => !a.side).map(a => a.y + Math.max(...a.g.map(g => (g.r1 || g.rp + AD))) ));
  return { arbors: A, fork, bal, top };
}
/* รูปทรง 2 มิติของล้อหนึ่งตัว {outer, holes} (หมุน/วางตำแหน่งภายหลัง) */
function gearShape(g) {
  const outer = g.kind === 'esc' ? escTeeth(g.n, g.r0, g.r1) : teeth(g.n, g.rp, g.kind === 'pinion' ? .42 : .5);
  const holes = [];
  if (g.cross && g.cross[2]) holes.push(...crossings(g.cross[0], g.cross[1] + .02, g.cross[2], g.cross[3]));
  else if (g.cross) holes.push(circle(g.cross[0]));   // ลาน: วงฟันกลวง เห็นสปริงลานข้างใน
  holes.push(circle(g.kind === 'pinion' ? .03 : .04, 0, 0, 20));   // รูแกน
  return { outer, holes };
}
/* จักรตุ้ม: ขอบวง + ก้าน 3 + สกรูรอบขอบ · สปริงก้นหอยแยก (เส้น) */
function balanceShapes(R) {
  const rim = { outer: circle(R, 0, 0, 72), holes: [circle(R - .065, 0, 0, 72)] };
  const arms = [0, 1, 2].map(i => ({ outer: bar(0, 0, Math.cos(i * TAU / 3 + Math.PI / 2) * (R - .04), Math.sin(i * TAU / 3 + Math.PI / 2) * (R - .04), .05), holes: [] }));
  const screws = []; for (let i = 0; i < 12; i++) screws.push({ outer: circle(.028, Math.cos(i * TAU / 12) * (R + .02), Math.sin(i * TAU / 12) * (R + .02), 12), holes: [] });
  return { rim, arms, screws, hub: { outer: circle(.08, 0, 0, 24), holes: [circle(.03, 0, 0, 12)] }, spring: spiral(.12, R * .72, 5.5) };
}
/* กระเดื่อง (ชี้ +x ไปทางจักรตุ้ม แขนซ้ายสองข้างไปหาล้อจังหวะ) · stones = ทับทิมปลายแขน */
function forkShapes() {
  const a1 = Math.PI - .62, a2 = Math.PI + .62, L = .36;
  return {
    body: [bar(0, 0, Math.cos(a1) * L, Math.sin(a1) * L, .07), bar(0, 0, Math.cos(a2) * L, Math.sin(a2) * L, .07), bar(0, 0, .46, 0, .05), bar(.46, 0, .54, .05, .03), bar(.46, 0, .54, -.05, .03)].map(o => ({ outer: o, holes: [] })),
    stones: [a1, a2].map(a => ({ outer: bar(Math.cos(a) * (L - .02), Math.sin(a) * (L - .02), Math.cos(a) * (L + .07), Math.sin(a) * (L + .07), .05), holes: [] }))
  };
}
/* การเคลื่อน: ล้อจังหวะเดินทีละก้าว 2 ครั้ง/วินาที (ก้าวละ 1/30 รอบ) จักรตุ้มแกว่งรอบละ 1 วินาที */
function beat(t) { const bt = t * 2, k = Math.floor(bt), f = bt - k, e = Math.min(1, f / .13); return { u: (k + (1 - Math.pow(1 - e, 3))) * TAU / 30, bt }; }
const balAngle = bt => 2.3 * Math.sin(Math.PI * bt);
const forkAngle = bt => .17 * Math.tanh(5 * Math.sin(Math.PI * bt));
/* เวลาจริง (มุมตามเข็ม หน่วยเรเดียน ทวนเข็ม = บวก) วินาทีเดินทีละก้าว */
function handAngles(d) {
  d = d || new Date();
  const s = d.getSeconds() + d.getMilliseconds() / 1000, sk = Math.floor(s) + Math.min(1, (s % 1) / .16), m = d.getMinutes() + s / 60, h = d.getHours() % 12 + m / 60;
  return { h: -h / 12 * TAU, m: -m / 60 * TAU, s: -sk / 60 * TAU };
}
/* ขนาดหน้าปัด · scale = ขยายทั้งหน้าปัด (ผู้ใช้ 7 ธ.ค. 69 "ขยายนาฬิกาด้านหลังให้ใหญ่ขึ้นอีก 40%") ชุดล้อขนาดเท่าเดิม */
const DIAL = { scale: 1.4, bezelOut: 2.3, bezelIn: 2.06, accent: 2.01, tickR: 1.95, hourR: 1.86, numR: 1.55, inner: 1.32, hourLen: 1.3, minLen: 1.86, secLen: 1.96 };
return { TAU, P, rpOf, pol, circle, teeth, escTeeth, crossings, bar, spiral, hand, ROMAN, train, gearShape, balanceShapes, forkShapes, beat, balAngle, forkAngle, handAngles, DIAL };
})();
