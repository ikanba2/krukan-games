/* ตู้คีบไข่สุ่มชื่อ · KruKan.in.th · สร้างด้วย tools/games/eggclaw/build.py */
"use strict";
const ART={"sign_fair": {"ar": 3.3127, "x": 0.1209, "y": 0.4485, "w": 0.7576, "h": 0.414}, "sign_space": {"ar": 3.3291, "x": 0.1322, "y": 0.395, "w": 0.734, "h": 0.3965}, "sign_candy": {"ar": 3.5175, "x": 0.1303, "y": 0.4194, "w": 0.7382, "h": 0.4045}, "sign_techno": {"ar": 3.3229, "x": 0.1001, "y": 0.4303, "w": 0.7993, "h": 0.3942}, "plate_name": {"ar": 2.4528, "x": 0.1521, "y": 0.376, "w": 0.6937, "h": 0.411}};
/* ตู้คีบไข่สุ่มชื่อ · KruKan · ส่วนกลาง: เครื่องมือย่อย ตัวสุ่ม คลังข้อมูลในเครื่อง ตัวอ่านรายชื่อจาก Excel */
const U = {
  $: (s, r = document) => r.querySelector(s),
  clamp: (v, a, b) => v < a ? a : v > b ? b : v,
  lerp: (a, b, t) => a + (b - a) * t,
  sm: t => t * t * (3 - 2 * t),
  io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  out: t => 1 - Math.pow(1 - t, 3),
  in2: t => t * t,
  back: t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  r: (a, b) => a + Math.random() * (b - a),
  pick: a => a[Math.floor(Math.random() * a.length)],
  esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  /* เลขสุ่ม 0 ถึง n-1 ที่ทุกคนมีโอกาสเท่ากัน (ตัวสุ่มระดับเข้ารหัสของเบราว์เซอร์ ทิ้งค่าที่ทำให้เอนเอียง) ใช้ตัดสินชื่อที่ได้ ส่วนการคีบเป็นการแสดง */
  rand(n) { const c = window.crypto; if (n < 2) return 0; if (!c || !c.getRandomValues) return Math.floor(Math.random() * n); const lim = Math.floor(4294967296 / n) * n, b = new Uint32Array(1); do { c.getRandomValues(b); } while (b[0] >= lim); return b[0] % n; }
};

/* ---------- อ่านรายชื่อ (วางจาก Excel / Google Sheets / พิมพ์เอง) ---------- */
const Names = (() => {
  const STRONG = ['ว่าที่ร้อยตรีหญิง', 'ว่าที่ร้อยตรี', 'เด็กชาย', 'เด็กหญิง', 'นางสาว', 'สามเณรี', 'สามเณร', 'ด.ช.', 'ด.ญ.', 'ด.ช', 'ด.ญ', 'ดช.', 'ดญ.', 'น.ส.', 'น.ส', 'นส.'];
  const WEAK = ['นาย', 'นาง'], SPACED = ['พระ', 'ครู', 'คุณ', 'Mr.', 'Mrs.', 'Ms.', 'Mr', 'Mrs', 'Ms', 'Miss', 'Master', 'Dr.', 'ดร.', 'ผศ.', 'รศ.', 'ศ.'];
  const norm = s => s.replace(/[\s.]/g, '').toLowerCase();
  const PSET = new Set([...STRONG, ...WEAK, ...SPACED, 'ชาย.', 'น.ส', 'ดช', 'ดญ', 'นส'].map(norm));
  const clean = s => String(s == null ? '' : s).replace(/[\u200b-\u200f\ufeff]/g, '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  const isPrefix = s => !!s && PSET.has(norm(s));
  function splitPrefix(s) {
    s = clean(s);
    for (const p of STRONG) if (s.startsWith(p) && s.length > p.length) return [p, s.slice(p.length).trim()];
    for (const p of [...WEAK, ...SPACED]) if (s.toLowerCase().startsWith(p.toLowerCase() + ' ')) return [s.slice(0, p.length), s.slice(p.length).trim()];
    for (const p of WEAK) if (s.startsWith(p) && s.length > p.length + 1 && /[ก-ฮเแโใไ]/.test(s[p.length])) return [p, s.slice(p.length).trim()];
    return ['', s];
  }
  /* ข้อความรวมช่องเดียว: "1. เด็กชายต้นกล้า ใจดี" */
  function fromFull(s, p0) {
    s = clean(s); const m = s.match(/^\d{1,5}\s*[.)\-:]?\s+(?=[^\d\s])/); if (m) s = s.slice(m[0].length);
    if (/^(เลขที่|คนที่|หมายเลข|No\.?)\s*\d+$/i.test(s)) return { p: '', f: s, l: '' };
    let p = p0 || ''; if (!p) [p, s] = splitPrefix(s);
    const t = s.split(' '); return { p, f: t[0] || '', l: t.slice(1).join(' ') };
  }
  function tsv(t) {   // ตาราง Excel: คั่นช่องด้วยแท็บ ช่องที่มีขึ้นบรรทัดใหม่จะมีอัญประกาศครอบ
    t = t.replace(/\r\n?/g, '\n'); const rows = []; let row = [], c = '', q = false, i = 0;
    while (i < t.length) {
      const ch = t[i];
      if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
      else if (ch === '"' && c === '' && /"(\t|\n|$)/.test(t.slice(i + 1))) q = true;
      else if (ch === '\t') { row.push(c); c = ''; }
      else if (ch === '\n') { row.push(c); rows.push(row); row = []; c = ''; }
      else c += ch;
      i++;
    }
    row.push(c); rows.push(row); return rows;
  }
  const HD = [
    ['no', /^(ที่|เลขที่|ลำดับ|ลำดับที่|เลข|no\.?|#)$/i],
    ['x', /^(รหัส|เลขประจำตัว|เลขบัตร|student ?id|id$|ชั้น|ห้อง|เพศ|วันเกิด|วัน\/|อายุ|หมายเหตุ|เบอร์|โทร|อีเมล|e-?mail|ชื่อเล่น|สถานะ|ที่อยู่|คะแนน|เกรด|ผู้ปกครอง|หมู่เลือด|ศาสนา|gender|class|room|nickname)/i],
    ['p', /^(คำนำหน้า(ชื่อ|นาม)?|คำนำ|prefix|title)$/i],
    ['full', /^(ชื่อ\s*[-–_\/,และ ]+\s*(นาม)?สกุล|ชื่อ\s*[-–_\/ ]*นามสกุล|ชื่อเต็ม|รายชื่อ(นักเรียน)?|ชื่อนักเรียน|full ?name|name|ชื่อสกุล)$/i],
    ['f', /^(ชื่อ|ชื่อจริง|ชื่อตัว|first ?name|given ?name)$/i],
    ['l', /^(สกุล|นามสกุล|last ?name|surname|family ?name)$/i]];
  const head = c => { for (const [r, x] of HD) if (x.test(c)) return r; return ''; };
  const text = c => /[ก-๙A-Za-z]{2,}/.test(c) && !/@/.test(c) && (c.match(/\d/g) || []).length < Math.max(3, c.replace(/[^ก-ฮเ-ไA-Za-z]/g, '').length);

  /* เดาว่าคอลัมน์ไหนคืออะไร › { grid, roles, start } ผู้ใช้แก้หน้าที่ของคอลัมน์ได้ในหน้าตรวจ */
  function analyse(raw) {
    const g = tsv(raw).map(r => r.map(clean)).filter(r => r.some(Boolean)); if (!g.length) return null;
    const nc = Math.max(...g.map(r => r.length)); g.forEach(r => { while (r.length < nc) r.push(''); });
    const fill = r => r.filter(Boolean).length;
    let start = 0, hr = null;
    for (let i = 0; i < Math.min(8, g.length); i++) {
      const hs = g[i].map(head), n = hs.filter(Boolean).length;
      if (n && !g[i].some(isPrefix) && (nc === 1 || n >= 2 || n === fill(g[i]))) { start = i + 1; hr = hs; }
    }
    const med = g.slice(start).map(fill).sort((a, b) => a - b)[Math.floor((g.length - start) / 2)] || 1;
    while (start < g.length && med >= 2 && fill(g[start]) === 1) start++;   // แถวหัวเรื่องที่ผสานเซลล์
    if (nc === 1) while (start < g.length && /^(รายชื่อ|โรงเรียน|ชั้น|ปีการศึกษา)/.test(g[start][0])) start++;
    const D = g.slice(start); if (!D.length) return null;
    const roles = Array(nc).fill('x'), st = [];
    for (let c = 0; c < nc; c++) {
      const v = D.map(r => r[c]).filter(Boolean), k = f => v.length ? v.filter(f).length / v.length : 0;
      st.push({ n: v.length / D.length, num: k(x => /^\d+$/.test(x)), len: Math.max(0, ...v.map(x => x.length)), pre: k(isPrefix), cls: k(x => /^(ป|ม|อ)\.?\s*\d/.test(x)), gen: k(x => /^(ช|ญ|ชาย|หญิง|m|f)\.?$/i.test(x)), txt: k(text), multi: k(x => / /.test(splitPrefix(x)[1].replace(/^\d+[.)]?\s+/, ''))) });
    }
    const h = c => hr ? hr[c] : '';
    let hasNo = false;
    st.forEach((s, c) => {
      if (s.pre > .6 && !roles.includes('p')) roles[c] = 'p';
      else if (s.num > .7 && s.len <= 4 && !hasNo && h(c) !== 'x') { roles[c] = 'no'; hasNo = true; }
    });
    const T = st.map((s, c) => c).filter(c => roles[c] === 'x' && h(c) !== 'x' && (st[c].txt > .5 || /^(f|l|full)$/.test(h(c))) && st[c].cls < .5 && st[c].gen < .9 && st[c].n > .3);
    const by = r => T.find(c => h(c) === r);
    let f = by('f'), l = by('l'), full = by('full');
    if (f == null && full == null && T.length) { f = T.find(c => c !== l); }
    if (full != null) { const nx = T.find(c => c > full && !h(c)); if (st[full].multi < .5 && nx != null) { f = full; l = nx; full = null; } }
    if (full != null && f == null) roles[full] = 'full';
    else if (f != null) {
      if (l == null) l = T.find(c => c > f && !h(c));
      if (l == null && st[f].multi > .5) roles[f] = 'full'; else { roles[f] = 'f'; if (l != null) roles[l] = 'l'; }
    } else if (nc === 1) roles[0] = 'full';
    if (!roles.some(r => r === 'f' || r === 'full')) { const c = st.findIndex((s, i) => !/^(p|no)$/.test(roles[i]) && s.n > .3 && s.num < .5), d = c >= 0 ? c : st.findIndex((s, i) => roles[i] !== 'p' && s.n > .3); if (d >= 0) roles[d] = 'full'; }
    return { grid: g, roles, start };
  }
  function build(a) {
    const at = r => a.roles.indexOf(r), cp = at('p'), cf = at('f'), cl = at('l'), cu = at('full'), cn = at('no'), out = [];
    const cells = r => r.filter(Boolean).length, med = a.grid.slice(a.start).map(cells).sort((x, y) => x - y)[Math.floor((a.grid.length - a.start) / 2)] || 1;
    for (const r of a.grid.slice(a.start)) {
      if (cells(r) === 1 && med >= 2 && /^(รวม|หมายเหตุ|ลงชื่อ|ชาย|หญิง|\()/.test(r.find(Boolean))) continue;
      let o; const p = cp >= 0 ? r[cp] : '';
      if (cu >= 0 && r[cu]) o = fromFull(r[cu], p);
      else if (cf >= 0 && (r[cf] || (cl >= 0 && r[cl]))) {
        o = { p, f: r[cf], l: cl >= 0 ? r[cl] : '' }; if (!p) [o.p, o.f] = splitPrefix(r[cf]);
        if (cl < 0 && / /.test(o.f)) { const t = o.f.split(' '); o.f = t[0]; o.l = t.slice(1).join(' '); }
      } else continue;
      if (!o.f && !o.l) continue; if (cn >= 0 && r[cn]) o.no = r[cn]; out.push(o);
    }
    return out;
  }
  const show = (o, pre = true) => [(pre ? o.p : '') + o.f, o.l].filter(Boolean).join(' ');
  return { analyse, build, fromFull, splitPrefix, isPrefix, clean, show, tsv };
})();

/* ---------- คลังข้อมูลในเครื่องนี้ (localStorage) ไม่ส่งออกอินเทอร์เน็ต ---------- */
const DB = (() => {
  const K = 'eggclaw.', D = {};
  const get = (k, d) => { try { const v = localStorage.getItem(K + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); return true; } catch (e) { document.dispatchEvent(new CustomEvent('ec-full')); return false; } };
  const SET0 = { title: 'ตู้คีบไข่ ใครได้ไปเลย!', theme: 'fair', secs: 15, mode: 'auto', remove: true, prefix: true, gfx: 'auto', music: true, sfx: true, vol: .8 };
  D.set = Object.assign({}, SET0, get('set', {}));
  D.logo = get('logo', '');
  D.rooms = get('rooms', null); if (!D.rooms || !D.rooms.length) D.rooms = [{ id: 'r1', name: 'ห้องของฉัน', rows: [], out: [] }];
  D.cur = get('cur', D.rooms[0].id);
  D.hist = get('hist', []);
  D.MAXN = 3000;   // รายชื่อสูงสุดต่อห้อง (ไข่ในตู้วาดสูงสุด 1,000 ใบ แต่สุ่มจากรายชื่อทั้งหมด)
  D.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  D.room = () => D.rooms.find(r => r.id === D.cur) || D.rooms[0];
  D.left = () => { const r = D.room(), o = new Set(r.out); return r.rows.filter(x => !o.has(x.i)); };
  D.saveSet = () => put('set', D.set);
  D.saveLogo = v => { D.logo = v; return put('logo', v); };
  D.saveRooms = () => { put('cur', D.cur); return put('rooms', D.rooms); };
  D.addHist = h => { D.hist.push(h); if (D.hist.length > 5000) D.hist.splice(0, D.hist.length - 5000); put('hist', D.hist); };
  D.saveHist = () => put('hist', D.hist);
  D.put = put; D.get = get;
  /* รายชื่อที่เคยใส่ไว้ในเครื่องมือห้องเรียนชุดเดิม (เว็บเดียวกัน เครื่องเดียวกัน) */
  D.oldRooms = () => { try { const s = JSON.parse(localStorage.getItem('kct.rooms') || 'null'); return s && s.rooms ? s.rooms.filter(r => r.names && r.names.length) : []; } catch (e) { return []; } };
  return D;
})();

/* ฟิสิกส์ไข่: ทรงกลมสูงสุด 1,000 ใบ แก้การซ้อนทับแบบตำแหน่ง (PBD) + แรงเสียดทานทำให้กลิ้งจริง + ไข่ที่นิ่งแล้วหลับไม่กินแรงเครื่อง
   ขอบเขตตู้ x ±BX, z ±BZ, พื้น y 0 · ช่องรับไข่มุมซ้ายหน้าเป็นเสาทึบกันไข่ตกลงไปเอง */
const Phys = (() => {
  const MAX = 1000, BX = 8.6, BZ = 2.9, CHX = -6.0, CHZ = .35, G = 22;
  const F = { MAX, BX, BZ, CHX, CHZ, R: .6, n: 0, hits: [], awake: 0 };
  const P = F.P = new Float32Array(MAX * 3), O = new Float32Array(MAX * 3), V = F.V = new Float32Array(MAX * 3), W = new Float32Array(MAX * 3), Q = F.Q = new Float32Array(MAX * 4);
  const on = F.on = new Uint8Array(MAX), slp = F.slp = new Uint8Array(MAX), still = new Float32Array(MAX);   // on: 0 ไม่มี 1 อิสระ 2 ถูกถือ (เคลื่อนตามกรงเล็บ)
  const next = new Int32Array(MAX); let head = new Int32Array(1), nx = 1, ny = 1, nz = 1, cs = 1;
  const MC = MAX * 14, ca = new Int32Array(MC), cb = new Int32Array(MC), cn = new Float32Array(MC * 3), cl = new Float32Array(MC); let nc = 0;
  F.kin = [];   // ทรงกลมของนิ้วกรงเล็บ {x,y,z,r}
  const cell = i => { const x = Math.min(nx - 1, Math.max(0, ((P[i * 3] + BX) / cs | 0) + 1)), y = Math.min(ny - 1, Math.max(0, (P[i * 3 + 1] / cs | 0))), z = Math.min(nz - 1, Math.max(0, ((P[i * 3 + 2] + BZ) / cs | 0) + 1)); return x + nx * (y + ny * z); };
  F.setup = function (n, R) {
    F.n = n; F.R = R; cs = R * 2.06; nx = Math.ceil(2 * BX / cs) + 3; nz = Math.ceil(2 * BZ / cs) + 3; ny = Math.ceil(26 / cs) + 2; head = new Int32Array(nx * ny * nz).fill(-1);
    on.fill(0); slp.fill(0); still.fill(0); V.fill(0); W.fill(0); F.kin = [];
  };
  F.place = function (i, x, y, z, vy = 0) {
    P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; V[i * 3] = V[i * 3 + 2] = 0; V[i * 3 + 1] = vy; W[i * 3] = U.r(-3, 3); W[i * 3 + 1] = U.r(-3, 3); W[i * 3 + 2] = U.r(-3, 3);
    let a = U.r(-1, 1), b = U.r(-1, 1), c = U.r(-1, 1), d = U.r(-1, 1); const l = Math.hypot(a, b, c, d) || 1; Q[i * 4] = a / l; Q[i * 4 + 1] = b / l; Q[i * 4 + 2] = c / l; Q[i * 4 + 3] = d / l;
    on[i] = 1; slp[i] = 0; still[i] = 0;
  };
  F.wake = function (x, y, z, r) { for (let i = 0; i < F.n; i++) if (on[i] === 1 && slp[i]) { const a = P[i * 3] - x, b = P[i * 3 + 1] - y, c = P[i * 3 + 2] - z; if (a * a + b * b + c * c < r * r) { slp[i] = 0; still[i] = 0; } } };
  F.remove = function (i) { on[i] = 0; F.wake(P[i * 3], P[i * 3 + 1], P[i * 3 + 2], F.R * 3); };
  F.hold = i => { on[i] = 2; slp[i] = 0; F.wake(P[i * 3], P[i * 3 + 1], P[i * 3 + 2], F.R * 2.8); };
  F.free = (i, vx, vy, vz) => { on[i] = 1; slp[i] = 0; still[i] = 0; V[i * 3] = vx; V[i * 3 + 1] = vy; V[i * 3 + 2] = vz; };

  function bounds(i, fr, h) {   // ชนผนัง พื้น และเสาช่องรับไข่ คืนแรงเสียดทานให้ไข่กลิ้ง
    const R = F.R, a = i * 3; let x = P[a], y = P[a + 1], z = P[a + 2], ax = 0, ay = 0, az = 0, d;
    if (y < R) { d = R - y; y = R; ay = d; }
    if (x < R - BX) { ax += R - BX - x; x = R - BX; } else if (x > BX - R) { ax -= x - BX + R; x = BX - R; }
    if (z < R - BZ) { az += R - BZ - z; z = R - BZ; } else if (z > BZ - R) { az -= z - BZ + R; z = BZ - R; }
    if (x < CHX + R && z > CHZ - R) {   // เสามุมซ้ายหน้า
      const dx = CHX - x, dz = z - CHZ;   // >0 = อยู่ในเสา
      if (dx > 0 && dz > 0) { if (dx + R < dz + R) { ax += dx + R; x = CHX + R; } else { az -= dz + R; z = CHZ - R; } }
      else if (dx > 0) { const p = z - (CHZ - R); if (p > 0) { az -= p; z -= p; } }
      else if (dz > 0) { const p = CHX + R - x; if (p > 0) { ax += p; x += p; } }
      else { const l = Math.hypot(dx, dz); if (l < R && l > 1e-6) { const p = (R - l) / l; ax += -dx * p; az += dz * p; x += -dx * p; z += dz * p; } }
    }
    P[a] = x; P[a + 1] = y; P[a + 2] = z; if (fr) { fr[0] += ax; fr[1] += ay; fr[2] += az; }
  }
  const fw = new Float32Array(3), wall = new Float32Array(MAX * 3), P0V = new Float32Array(MAX * 3);

  function sub(h) {
    const n = F.n, R = F.R, D = 2 * R, D2 = D * D, M2 = D2 * 1.05; let aw = 0;
    for (let i = 0; i < n; i++) {
      if (on[i] !== 1 || slp[i]) continue; aw++;
      const a = i * 3; O[a] = P[a]; O[a + 1] = P[a + 1]; O[a + 2] = P[a + 2]; V[a + 1] -= G * h;
      const s = Math.hypot(V[a], V[a + 1], V[a + 2]), mx = R * .8 / h; if (s > mx) { const k = mx / s; V[a] *= k; V[a + 1] *= k; V[a + 2] *= k; }
      P[a] += V[a] * h; P[a + 1] += V[a + 1] * h; P[a + 2] += V[a + 2] * h; wall[a] = wall[a + 1] = wall[a + 2] = 0; P0V[a] = V[a]; P0V[a + 2] = V[a + 2];
    }
    F.awake = aw; if (!aw && !F.kin.length) return;
    head.fill(-1); for (let i = 0; i < n; i++) if (on[i]) { const c = cell(i); next[i] = head[c]; head[c] = i; }
    nc = 0;
    for (let i = 0; i < n; i++) {
      if (!on[i] || slp[i]) continue; const a = i * 3, c = cell(i);
      for (let dz = -1; dz <= 1; dz++) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const k = c + dx + nx * (dy + ny * dz); if (k < 0 || k >= head.length) continue;
        for (let j = head[k]; j >= 0; j = next[j]) {
          if (j === i || (!slp[j] && j < i)) continue; const b = j * 3, x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], d2 = x * x + y * y + z * z;
          if (d2 < M2 && nc < MC) { ca[nc] = i; cb[nc] = j; cl[nc] = 0; nc++; }
        }
      }
    }
    for (let it = 0; it < 5; it++) {
      for (let k = 0; k < nc; k++) {
        const i = ca[k], j = cb[k], a = i * 3, b = j * 3; let x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], d2 = x * x + y * y + z * z; if (d2 >= D2) continue;
        let d = Math.sqrt(d2); if (d < 1e-5) { y = 1e-3; d = 1e-3; } const p = D - d;
        if (slp[j] && (p > R * .05 || V[a] * V[a] + V[a + 1] * V[a + 1] + V[a + 2] * V[a + 2] > 2.2)) { slp[j] = 0; still[j] = 0; O[b] = P[b]; O[b + 1] = P[b + 1]; O[b + 2] = P[b + 2]; V[b] = V[b + 1] = V[b + 2] = 0; wall[b] = wall[b + 1] = wall[b + 2] = 0; }
        const wi = on[i] === 1 ? 1 : 0, wj = on[j] === 1 && !slp[j] ? 1 : 0, w = wi + wj; if (!w) continue;
        const s = p / d / w * .96; if (wi) { P[a] -= x * s; P[a + 1] -= y * s; P[a + 2] -= z * s; } if (wj) { P[b] += x * s; P[b + 1] += y * s; P[b + 2] += z * s; }
        cl[k] += p; cn[k * 3] = x / d; cn[k * 3 + 1] = y / d; cn[k * 3 + 2] = z / d;
      }
      for (const s of F.kin) {
        const m = s.r + R, m2 = m * m;
        for (let i = 0; i < n; i++) {
          if (on[i] !== 1) continue; const a = i * 3, x = P[a] - s.x; if (x > m || x < -m) continue; const z = P[a + 2] - s.z; if (z > m || z < -m) continue; const y = P[a + 1] - s.y, d2 = x * x + y * y + z * z;
          if (d2 < m2 && d2 > 1e-6) { if (slp[i]) { slp[i] = 0; still[i] = 0; O[a] = P[a]; O[a + 1] = P[a + 1]; O[a + 2] = P[a + 2]; V[a] = V[a + 1] = V[a + 2] = 0; wall[a] = wall[a + 1] = wall[a + 2] = 0; } const d = Math.sqrt(d2), k = Math.min(m - d, R * .25) / d; P[a] += x * k; P[a + 1] += y * k * .4; P[a + 2] += z * k; }
        }
      }
      for (let i = 0; i < n; i++) if (on[i] === 1 && !slp[i]) { fw[0] = fw[1] = fw[2] = 0; bounds(i, fw); const a = i * 3; wall[a] += fw[0]; wall[a + 1] += fw[1]; wall[a + 2] += fw[2]; }
    }
    const ih = 1 / h;
    for (let i = 0; i < n; i++) {
      if (on[i] !== 1 || slp[i]) continue; const a = i * 3, vy0 = V[a + 1];
      V[a] = (P[a] - O[a]) * ih; V[a + 1] = (P[a + 1] - O[a + 1]) * ih; V[a + 2] = (P[a + 2] - O[a + 2]) * ih;
      const ux = P0V[a], uz = P0V[a + 2], uh = Math.max(3, Math.hypot(ux, uz)), nh = Math.hypot(V[a], V[a + 2]); if (nh > uh) { V[a] *= uh / nh; V[a + 2] *= uh / nh; } V[a + 1] = Math.min(V[a + 1], Math.max(vy0, 2));   // กันไข่กระเด็นแรงเกินจริงตอนถูกนิ้วคีบดัน
      if (wall[a + 1] > 0 && vy0 < -2.4) { V[a + 1] = -vy0 * .26; hit(-vy0); }
      // แรงเสียดทานกับพื้น/ผนัง: เปลี่ยนการไถลเป็นการกลิ้ง
      const w = Math.hypot(wall[a], wall[a + 1], wall[a + 2]);
      if (w > 1e-7) { const X = wall[a] / w, Y = wall[a + 1] / w, Z = wall[a + 2] / w; fric(i, -X, -Y, -Z, w * ih * .55, h); }
    }
    for (let k = 0; k < nc; k++) {
      if (cl[k] <= 0) continue; const i = ca[k], j = cb[k], a = i * 3, b = j * 3, X = cn[k * 3], Y = cn[k * 3 + 1], Z = cn[k * 3 + 2], wi = on[i] === 1 && !slp[i], wj = on[j] === 1 && !slp[j];
      // ความเร็วสัมพัทธ์ที่จุดสัมผัส
      let rx = V[b] - V[a], ry = V[b + 1] - V[a + 1], rz = V[b + 2] - V[a + 2]; const vn = rx * X + ry * Y + rz * Z; if (vn < -2.5) hit(-vn);
      const sx = (W[a] + W[b]) * R, sy = (W[a + 1] + W[b + 1]) * R, sz = (W[a + 2] + W[b + 2]) * R;
      rx -= vn * X + (sy * Z - sz * Y); ry -= vn * Y + (sz * X - sx * Z); rz -= vn * Z + (sx * Y - sy * X);
      const s = Math.hypot(rx, ry, rz); if (s < 1e-4) continue; const m = Math.min(.32 * cl[k] * ih * .5, s / 7) / s, jx = rx * m, jy = ry * m, jz = rz * m, q = 2.5 / R;
      const tx = (Y * jz - Z * jy) * q, ty = (Z * jx - X * jz) * q, tz = (X * jy - Y * jx) * q;
      if (wi) { V[a] += jx; V[a + 1] += jy; V[a + 2] += jz; W[a] += tx; W[a + 1] += ty; W[a + 2] += tz; }
      if (wj) { V[b] -= jx; V[b + 1] -= jy; V[b + 2] -= jz; W[b] += tx; W[b + 1] += ty; W[b + 2] += tz; }
    }
    const dv = Math.exp(-.5 * h), dw = Math.exp(-1.6 * h);
    for (let i = 0; i < n; i++) {
      if (on[i] !== 1 || slp[i]) continue; const a = i * 3; V[a] *= dv; V[a + 1] *= dv; V[a + 2] *= dv; let wx = W[a] *= dw, wy = W[a + 1] *= dw, wz = W[a + 2] *= dw; const wm = Math.hypot(wx, wy, wz); if (wm > 14) { const k = 14 / wm; wx = W[a] *= k; wy = W[a + 1] *= k; wz = W[a + 2] *= k; }
      spin(i, wx * h * .5, wy * h * .5, wz * h * .5);
      const e = V[a] * V[a] + V[a + 1] * V[a + 1] + V[a + 2] * V[a + 2] + (wx * wx + wy * wy + wz * wz) * R * R * .15;
      if (e < .1) { still[i] += h; if (still[i] > .4) { slp[i] = 1; V[a] = V[a + 1] = V[a + 2] = W[a] = W[a + 1] = W[a + 2] = 0; } } else still[i] = Math.max(0, still[i] - h * 2);
    }
  }
  function fric(i, X, Y, Z, mx, h) {
    const a = i * 3, R = F.R; let rx = -V[a], ry = -V[a + 1], rz = -V[a + 2]; const vn = rx * X + ry * Y + rz * Z, sx = W[a] * R, sy = W[a + 1] * R, sz = W[a + 2] * R;
    rx -= vn * X + (sy * Z - sz * Y); ry -= vn * Y + (sz * X - sx * Z); rz -= vn * Z + (sx * Y - sy * X);
    const s = Math.hypot(rx, ry, rz); if (s < 1e-4) return; const m = Math.min(mx, s / 3.5) / s, jx = rx * m, jy = ry * m, jz = rz * m, q = 2.5 / R;
    V[a] += jx; V[a + 1] += jy; V[a + 2] += jz; W[a] += (Y * jz - Z * jy) * q; W[a + 1] += (Z * jx - X * jz) * q; W[a + 2] += (X * jy - Y * jx) * q;
  }
  function spin(i, x, y, z) {
    const a = i * 4, qx = Q[a], qy = Q[a + 1], qz = Q[a + 2], qw = Q[a + 3];
    const nxq = qx + x * qw + y * qz - z * qy, nyq = qy + y * qw + z * qx - x * qz, nzq = qz + z * qw + x * qy - y * qx, nw = qw - x * qx - y * qy - z * qz, l = 1 / Math.hypot(nxq, nyq, nzq, nw);
    Q[a] = nxq * l; Q[a + 1] = nyq * l; Q[a + 2] = nzq * l; Q[a + 3] = nw * l;
  }
  F.spin = spin;
  let hitV = 0, hitN = 0; function hit(v) { hitN++; if (v > hitV) hitV = v; }
  F.takeHit = () => { const r = [hitV, hitN]; hitV = hitN = 0; return r; };
  let acc = 0;
  F.step = function (dt) { acc = Math.min(acc + dt, .05); const h = 1 / 120; while (acc >= h) { sub(h); acc -= h; } };
  F.settle = function (sec) { const n = Math.round(sec * 90); for (let i = 0; i < n; i++) { sub(1 / 90); if (!F.awake) return i; } return n; };

  /* ไข่ที่คีบได้: อยู่ใกล้จุดที่ขอ และไม่มีไข่อื่นทับด้านบน */
  F.top = function (x, z, spread = 2.5) {
    let best = -1, bs = -1e9; const R = F.R;
    for (let i = 0; i < F.n; i++) {
      if (on[i] !== 1) continue; const a = i * 3, d = Math.hypot(P[a] - x, P[a + 2] - z); let cov = 0;
      for (let j = 0; j < F.n && cov < 3; j++) if (j !== i && on[j] === 1) { const b = j * 3; if (P[b + 1] > P[a + 1] + R * .7 && Math.hypot(P[b] - P[a], P[b + 2] - P[a + 2]) < R * 1.5) cov++; }
      const s = P[a + 1] / R * .8 - d / spread * 2 - cov * 4; if (s > bs) { bs = s; best = i; }
    }
    return best;
  };
  /* ความมืดของไข่ที่ถูกทับ (ใช้แทนเงาซอกซอน) 0 ถึง 1 */
  F.cover = function (i) { let c = 0; const a = i * 3, R = F.R; if (head.length < 2) return 0; const k0 = cell(i); for (let dz = -1; dz <= 1; dz++) for (let dy = 0; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const k = k0 + dx + nx * (dy + ny * dz); if (k < 0 || k >= head.length) continue; for (let j = head[k]; j >= 0; j = next[j]) if (j !== i) { const b = j * 3, y = P[b + 1] - P[a + 1]; if (y > R * .5 && Math.hypot(P[b] - P[a], y, P[b + 2] - P[a + 2]) < R * 2.3) c++; } } return Math.min(1, c / 4); };
  return F;
})();

/* เสียงทั้งหมดสังเคราะห์สดด้วย Web Audio (ไม่มีไฟล์เสียง): เพลงงานวัด 3 อารมณ์ มอเตอร์ เสียงไข่กระทบ หัวใจเต้น แตรฉลอง */
const Snd = (() => {
  const S = {}; let c, out, mus, sfx, motor, mg, nb, mode = 'idle', step = 0, nxt = 0, timer;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  S.unlock = function () {
    if (!c) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return; c = new A();
      const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; out = c.createGain(); out.connect(cp).connect(c.destination); mus = c.createGain(); mus.connect(out); sfx = c.createGain(); sfx.connect(out);
      nb = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      motor = c.createOscillator(); motor.type = 'sawtooth'; const m2 = c.createOscillator(); m2.type = 'square'; mg = c.createGain(); mg.gain.value = 0; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 620; motor.connect(f); m2.connect(f); f.connect(mg).connect(sfx); motor.start(); m2.start(); S._m2 = m2;
      S.apply(); nxt = c.currentTime + .1; timer = setInterval(sched, 60);
    }
    if (c.state === 'suspended') c.resume();
  };
  S.apply = function () { if (!c) return; const t = c.currentTime, s = DB.set; out.gain.setTargetAtTime(s.vol, t, .05); mus.gain.setTargetAtTime(s.music ? .5 : 0, t, .1); sfx.gain.setTargetAtTime(s.sfx ? 1 : 0, t, .05); };
  function tone(f, d, ty = 'sine', v = .2, w = 0, f2 = 0, dst = sfx, at = .006) { if (!c || c.state !== 'running') return; const t = Math.max(c.currentTime, w > 100 ? w : c.currentTime + w), o = c.createOscillator(), g = c.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(dst); o.start(t); o.stop(t + d + .02); }
  function noise(d, v = .2, w = 0, f = 1200, q = 1, ty = 'bandpass', dst = sfx, f2 = 0) { if (!c || c.state !== 'running') return; const t = Math.max(c.currentTime, w > 100 ? w : c.currentTime + w), s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = nb; s.loop = true; b.type = ty; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(dst); s.start(t, Math.random() * .8); s.stop(t + d + .02); }
  /* เพลง: idle = งานวัดสบาย ๆ · play = เร่งจังหวะ · tense = เบสเต้นลุ้น · off */
  const CH = [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], ML = [[72, 0, 76, 79, 0, 76, 74, 0], [69, 0, 72, 76, 0, 72, 71, 0], [77, 0, 76, 74, 0, 72, 69, 0], [71, 0, 74, 79, 0, 77, 74, 71]], ML2 = [[84, 79, 76, 79, 84, 0, 83, 0], [81, 76, 72, 76, 81, 0, 79, 0], [77, 81, 84, 81, 77, 0, 76, 0], [79, 74, 71, 74, 79, 83, 86, 0]];
  const TC = [[45, 57], [44, 56], [43, 55], [44, 56]];
  function sched() {
    if (!c || c.state !== 'running' || mode === 'off' || !DB.set.music) { if (c) nxt = Math.max(nxt, c.currentTime + .05); return; }
    if (nxt < c.currentTime - .3) nxt = c.currentTime + .05;
    while (nxt < c.currentTime + .2) {
      const b = mode === 'idle' ? 60 / 112 / 2 : mode === 'play' ? 60 / 146 / 2 : 60 / 150 / 2, i = step % 8, bar = Math.floor(step / 8), k = bar % 4, t = nxt;
      if (mode === 'tense') {
        const a = TC[k]; tone(mtof(a[i % 2]), b * .9, 'sawtooth', .10, t, 0, mus); tone(mtof(a[0] - 12), b * .8, 'triangle', .22, t, 0, mus); if (i % 4 === 0) { tone(90, .16, 'sine', .5, t, 42, mus); } noise(.03, .05, t, 7000, 1, 'highpass', mus); if (i % 2) tone(mtof(a[1] + [12, 15, 19, 15][Math.floor(i / 2)]), b * .7, 'square', .035, t, 0, mus);
      } else {
        const a = CH[k], m = ((bar >> 2) % 2 ? ML2 : ML)[k][i], w = mode === 'play' ? 1 : .8;
        if (i % 2 === 0) tone(mtof(a[0] - 24 + (i % 4 ? 7 : 0)), b * 1.7, 'triangle', .26 * w, t, 0, mus); else a.forEach(n => tone(mtof(n), b * .7, 'triangle', .07 * w, t, 0, mus));
        if (m) { tone(mtof(m), b * 1.5, 'square', .045 * w, t, 0, mus); tone(mtof(m + 12), b * 1.2, 'sine', .05 * w, t, 0, mus); }
        if (mode === 'play') { if (i % 4 === 0) tone(110, .14, 'sine', .5, t, 45, mus); if (i % 4 === 2) noise(.1, .14, t, 1900, .7, 'bandpass', mus); }
        noise(.03, i % 2 ? .05 : .025, t, 8000, 1, 'highpass', mus);
      }
      nxt += b; step++;
    }
  }
  S.music = m => { if (m !== mode) { mode = m; step = 0; if (c) nxt = Math.max(nxt, c.currentTime + .06); } };
  S.motor = function (v) { if (!c) return; const t = c.currentTime; mg.gain.setTargetAtTime(Math.min(.09, v * .02), t, .05); const f = 70 + v * 16; motor.frequency.setTargetAtTime(f, t, .06); S._m2.frequency.setTargetAtTime(f * 1.503, t, .06); };
  let lastK = 0; S.clack = function (v) { if (!c) return; const t = c.currentTime; if (t - lastK < .028) return; lastK = t; const k = Math.min(1, v / 12); noise(.035, .05 + .16 * k, 0, 1500 + Math.random() * 1500, 3); tone(500 + Math.random() * 500, .04, 'triangle', .03 + .07 * k, 0, 260); };
  S.click = () => { tone(740, .06, 'triangle', .16); tone(1100, .05, 'sine', .08, .03); };
  S.press = () => { noise(.05, .3, 0, 900, 1); tone(180, .12, 'square', .16, 0, 90); [523, 784, 1047].forEach((f, i) => tone(f, .16, 'square', .08, .08 + i * .07)); };
  S.stick = on => { noise(.022, on ? .22 : .12, 0, on ? 3400 : 2200, 5); tone(on ? 1250 : 820, .025, 'square', on ? .06 : .035); };
  S.clamp = () => { noise(.09, .32, 0, 2600, 3); tone(340, .1, 'square', .12, 0, 170); tone(1500, .07, 'triangle', .08, .02); };
  S.whoosh = (d = .4) => noise(d, .22, 0, 500, .8, 'bandpass', sfx, 2400);
  S.slip = () => { tone(620, .55, 'sawtooth', .12, 0, 110); tone(625, .55, 'square', .06, 0, 108); };
  S.gasp = () => { tone(300, .16, 'square', .09, 0, 520); tone(300, .2, 'square', .09, .18, 240); };
  S.tick = p => tone(700 + p * 500, .05, 'square', .09);
  S.heart = (k = 1) => { tone(66, .16, 'sine', .75 * k, 0, 40); tone(62, .2, 'sine', .55 * k, .17, 38); };
  S.rattle = () => { for (let i = 0; i < 7; i++) { noise(.04, .2, i * .045, 1800 + i * 120, 4); tone(420 + (i % 2) * 90, .04, 'triangle', .1, i * .045); } };
  S.roll = (d = 1.2) => { const n = Math.floor(d / .045); for (let i = 0; i < n; i++) noise(.05, .03 + .16 * i / n, i * .045, 260, 1.1); };
  S.crack = () => { noise(.07, .5, 0, 3200, 1.4); noise(.12, .3, .05, 1200, 1); };
  S.chute = () => { for (let i = 0; i < 5; i++) { noise(.05, .22, i * .1, 700 - i * 60, 2); tone(260 - i * 22, .08, 'triangle', .16, i * .1); } };
  S.boom = () => { tone(150, .7, 'sine', .7, 0, 34); noise(.7, .4, 0, 900, .5, 'lowpass', sfx, 120); noise(1.4, .16, .02, 5200, .6, 'highpass'); };
  S.win = () => { const a = [[523, 659, 784], [587, 740, 880], [659, 831, 988], [784, 988, 1175, 1568]], w = [0, .16, .32, .5]; a.forEach((x, i) => x.forEach(f => { tone(f, i === 3 ? 1.5 : .2, 'square', .06, w[i]); tone(f / 2, i === 3 ? 1.5 : .2, 'triangle', .1, w[i]); })); for (let i = 0; i < 14; i++) tone(1568 * Math.pow(1.06, i % 7), .1, 'sine', .05, .7 + i * .07); };
  S.pour = () => noise(1.6, .12, 0, 700, .6, 'bandpass', sfx, 1500);
  S.hush = () => { if (mg) mg.gain.setTargetAtTime(0, c.currentTime, .04); };
  return S;
})();

/* ตัววาดภาพ 3D: เป้า HDR › แสงเรือง (bloom) › โทนสี ACES · ปรับระดับเองตามความเร็วเครื่อง (3 สวยสุด … 0 ประหยัดสุด) */
const Gfx = (() => {
  const G = { q: 3, fx: { bloom: .26, th: 1.45, exp: 1, vig: .3, flash: 0, flashC: new THREE.Color(1, 1, 1) }, W: 1, H: 1 };
  let R, rt, bl = [], up = [], fsM, fsS, fsC, mB, mD, mU, mC, black, dpr = 1;
  const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const mat = (f, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false });
  const LV = { 3: { dpr: 1.5, ms: 4, bloom: 5, sh: 2048 }, 2: { dpr: 1, ms: 4, bloom: 4, sh: 1024 }, 1: { dpr: .85, ms: 0, bloom: 3, sh: 0 }, 0: { dpr: .6, ms: 0, bloom: 0, sh: 0 } };
  G.init = function (cv) {
    R = G.r = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' });
    R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.shadowMap.type = THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.setPixelRatio(1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    fsM = new THREE.Mesh(g, null); fsM.frustumCulled = false; fsS = new THREE.Scene(); fsS.add(fsM); fsC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const t = () => ({ value: null }), v2 = () => ({ value: new THREE.Vector2() });
    mB = mat('uniform sampler2D s;uniform float th;varying vec2 vUv;void main(){vec3 c=texture2D(s,vUv).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(min(c*smoothstep(th,th+.7,l),vec3(12.)),1.);}', { s: t(), th: { value: 1 } });
    mD = mat('uniform sampler2D s;uniform vec2 o;varying vec2 vUv;void main(){vec3 c=texture2D(s,vUv).rgb*4.;c+=texture2D(s,vUv+vec2(-o.x,-o.y)).rgb+texture2D(s,vUv+vec2(o.x,-o.y)).rgb+texture2D(s,vUv+vec2(-o.x,o.y)).rgb+texture2D(s,vUv+o).rgb;gl_FragColor=vec4(c/8.,1.);}', { s: t(), o: v2() });
    mU = mat('uniform sampler2D s,b;uniform vec2 o;varying vec2 vUv;void main(){vec3 c=texture2D(s,vUv+vec2(-o.x*2.,0.)).rgb+texture2D(s,vUv+vec2(o.x*2.,0.)).rgb+texture2D(s,vUv+vec2(0.,-o.y*2.)).rgb+texture2D(s,vUv+vec2(0.,o.y*2.)).rgb;c+=2.*(texture2D(s,vUv+vec2(-o.x,o.y)).rgb+texture2D(s,vUv+o).rgb+texture2D(s,vUv-o).rgb+texture2D(s,vUv+vec2(o.x,-o.y)).rgb);gl_FragColor=vec4(c/12.+texture2D(b,vUv).rgb,1.);}', { s: t(), b: t(), o: v2() });
    mC = mat(`uniform sampler2D s,b;uniform float kb,ex,vg,fl,asp;uniform vec3 fc;varying vec2 vUv;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
      void main(){vec3 c=texture2D(s,vUv).rgb+texture2D(b,vUv).rgb*kb;c=aces(c*ex*.92);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.12);vec2 d=(vUv-.5)*vec2(asp,1.);c*=mix(1.-vg,1.,smoothstep(1.12,.35,length(d)));c=mix(c,fc,fl);gl_FragColor=vec4(srgb(clamp(c,0.,1.)),1.);}`,
      { s: t(), b: t(), kb: { value: 1 }, ex: { value: 1 }, vg: { value: .3 }, fl: { value: 0 }, asp: { value: 1.78 }, fc: { value: new THREE.Color() } });
    black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); black.needsUpdate = true;
    addEventListener('resize', G.resize);
  };
  G.level = function (q) { G.q = q; R.shadowMap.enabled = !!LV[q].sh; G.shadow = LV[q].sh; G.resize(); G.onLevel && G.onLevel(q); };
  G.resize = function () {
    const el = R.domElement, L = LV[G.q]; G.W = el.clientWidth || innerWidth; G.H = el.clientHeight || innerHeight;
    dpr = Math.min(L.dpr, Math.max(1, devicePixelRatio || 1) * (L.dpr < 1 ? L.dpr : 1), Math.sqrt((G.q >= 3 ? 4.2e6 : 2.6e6) / (G.W * G.H)));
    const w = Math.max(2, Math.floor(G.W * dpr)), h = Math.max(2, Math.floor(G.H * dpr)); R.setSize(w, h, false);
    rt && rt.dispose(); bl.forEach(x => x.dispose()); up.forEach(x => x && x.dispose()); bl = []; up = [];
    rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: L.ms });
    let a = w >> 1, b = h >> 1; for (let i = 0; i < L.bloom; i++) { bl.push(new THREE.WebGLRenderTarget(Math.max(1, a), Math.max(1, b), { type: THREE.HalfFloatType, depthBuffer: false })); if (i < L.bloom - 1) up.push(new THREE.WebGLRenderTarget(Math.max(1, a), Math.max(1, b), { type: THREE.HalfFloatType, depthBuffer: false })); a >>= 1; b >>= 1; }
    G.onResize && G.onResize(G.W, G.H);
  };
  const pass = (m, t) => { fsM.material = m; R.setRenderTarget(t); R.render(fsS, fsC); };
  G.render = function (sc, cam) {
    R.setRenderTarget(rt); R.clear(); R.render(sc, cam); let tex = black;
    if (bl.length) {
      mB.uniforms.s.value = rt.texture; mB.uniforms.th.value = G.fx.th; pass(mB, bl[0]);
      for (let i = 1; i < bl.length; i++) { mD.uniforms.s.value = bl[i - 1].texture; mD.uniforms.o.value.set(1 / bl[i - 1].width, 1 / bl[i - 1].height); pass(mD, bl[i]); }
      let src = bl[bl.length - 1]; for (let i = bl.length - 2; i >= 0; i--) { mU.uniforms.s.value = src.texture; mU.uniforms.b.value = bl[i].texture; mU.uniforms.o.value.set(.5 / src.width, .5 / src.height); pass(mU, up[i]); src = up[i]; }
      tex = src.texture;
    }
    const u = mC.uniforms; u.s.value = rt.texture; u.b.value = tex; u.kb.value = bl.length ? G.fx.bloom : 0; u.ex.value = G.fx.exp; u.vg.value = G.fx.vig; u.fl.value = G.fx.flash; u.fc.value.copy(G.fx.flashC); u.asp.value = G.W / G.H; pass(mC, null);
  };
  /* ห้องแสงจำลองสำหรับเงาสะท้อนบนไข่และโลหะ */
  G.env = function (a, b) {
    const s = new THREE.Scene(), box = new THREE.BoxGeometry(), add = (c, k, x, y, z, w, h, d) => { const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
    const room = new THREE.Mesh(new THREE.SphereGeometry(30, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){gl_FragColor=vec4(mix(vec3(.10,.07,.16),vec3(.42,.38,.55),smoothstep(-.4,.9,p.y)),1.);}' })); s.add(room);
    add('#ffffff', 9, -5, 14, 4, 9, .4, 5); add('#fff1d6', 9, 8, 13, 2, 6, .4, 5); add(a, 7, -17, 4, 3, .4, 9, 5); add(b, 7, 17, 5, 3, .4, 9, 5); add('#ffffff', 3.2, 0, 6, 18, 16, 1.2, .4); add('#ffe2b0', 2.4, 0, 1, 18, 20, .5, .4); add(b, 2, -8, -2, 16, 3, 1, .4); add(a, 2, 9, -3, 16, 3, 1, .4);
    const p = new THREE.PMREMGenerator(R), t = p.fromScene(s, .025).texture; p.dispose(); return t;
  };
  return G;
})();

/* ตัวตู้ 3D: โครงตู้ ไฟวิ่ง ป้ายหน้าตู้ ผนังภาพ รางเลื่อน กรงเล็บ ช่องรับไข่ (ไข่และเวทีเปิดไข่อยู่ใน 45-eggs.js)
   ภาพผนัง ป้าย ฉากหลังเป็นภาพเจน (art/) */
const THEMES = [
  { id: 'fair', name: 'งานวัดยามค่ำ', body: '#b0102c', dark: '#3b0a2c', trim: '#ffbe4d', nA: '#ff2f7d', nB: '#ffb020', bulb: ['#ffd98a', '#ff9a2e'], spot: '#fff0d8', floor: '#2a0c3a' },
  { id: 'space', name: 'กาแล็กซี', body: '#dfe7fb', dark: '#141a4a', trim: '#8fd4ff', nA: '#19d8ff', nB: '#9a4dff', bulb: ['#bff3ff', '#a77bff'], spot: '#eef4ff', floor: '#0c1138' },
  { id: 'candy', name: 'แดนขนมหวาน', body: '#ff7fb6', dark: '#7a2c6e', trim: '#fff0dc', nA: '#ff5fb8', nB: '#59efc6', bulb: ['#fff6e0', '#ff8fd0'], spot: '#fff2f6', floor: '#5c2360' },
  { id: 'techno', name: 'ไรเดอร์เทคโน', body: '#0b0813', dark: '#0c0818', trim: '#c9d2ea', nA: '#ff1688', nB: '#2489ff', bulb: ['#ff8cc8', '#6db4ff'], spot: '#f3ecff', floor: '#120a26' }];

const M = (() => {
  const S = { claw: { x: 0, z: 0, y: 6, open: .35, yaw: 0, sx: 0, sz: 0, wsx: 0, wsz: 0, s: 1, vy: 0, speed: 0, drop: 0, wob: 0 }, REST: 6.0, CH: { x: -7.3, z: 1.62 }, held: -1, bulbMode: 'idle', T: 0, L: {}, mats: {}, level3: 3 };
  const V3 = THREE.Vector3, C = c => new THREE.Color(c), tl = new THREE.TextureLoader(), L = S.L, mats = S.mats;
  let sc, cam, th, envT, bulbs, nBulb = 0, wallM, bgM, signM, signT, gantry = {}, cg, fingers = [], cable, door, glass, chev, beacons = [], dirty = true;
  const m4 = new THREE.Matrix4(), v3 = new V3(), s3 = new V3(), col = new THREE.Color();
  S.dirty = () => { dirty = true; };

  function rrect(w0, h0, w1, h1, r) { const s = new THREE.Shape(); s.moveTo(w0 + r, h0); s.lineTo(w1 - r, h0); s.quadraticCurveTo(w1, h0, w1, h0 + r); s.lineTo(w1, h1 - r); s.quadraticCurveTo(w1, h1, w1 - r, h1); s.lineTo(w0 + r, h1); s.quadraticCurveTo(w0, h1, w0, h1 - r); s.lineTo(w0, h0 + r); s.quadraticCurveTo(w0, h0, w0 + r, h0); return s; }
  class Loop3 extends THREE.Curve { constructor(pts, z) { super(); this.p = pts; this.z = z; } getPoint(t, o = new V3()) { const n = this.p.length, f = ((t % 1) + 1) % 1 * n, i = Math.floor(f) % n, a = this.p[i], b = this.p[(i + 1) % n], k = f - Math.floor(f); return o.set(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, this.z); } }
  const loopPts = (sh, n) => sh.getSpacedPoints(n).slice(0, -1);
  const add = S.add = (g, m, x = 0, y = 0, z = 0, p = sc) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };

  S.init = function (scene, camera) {
    sc = scene; cam = camera; sc.add(cam); S.sc = sc; S.cam = cam;
    mats.body = new THREE.MeshPhysicalMaterial({ roughness: .42, metalness: .1, clearcoat: .5, clearcoatRoughness: .12, envMapIntensity: .3 }); mats.dark = new THREE.MeshStandardMaterial({ roughness: .55, metalness: .3 });
    mats.trim = new THREE.MeshStandardMaterial({ roughness: .2, metalness: 1 }); mats.chrome = new THREE.MeshStandardMaterial({ color: '#f1f5ff', roughness: .2, metalness: 1, envMapIntensity: 2.1 }); mats.steel = new THREE.MeshStandardMaterial({ color: '#8d95a8', roughness: .35, metalness: 1 });
    mats.side = new THREE.MeshBasicMaterial(); mats.floor = new THREE.MeshStandardMaterial({ roughness: .5, metalness: .2 }); mats.nA = new THREE.MeshBasicMaterial(); mats.nB = new THREE.MeshBasicMaterial(); mats.black = new THREE.MeshBasicMaterial({ color: '#05030a' });
    mats.acr = new THREE.MeshBasicMaterial({ transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide }); mats.lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.1, 1.9) });
    /* แสง */
    L.h = new THREE.HemisphereLight('#ffffff', '#5a3a7a', .6); L.d = new THREE.DirectionalLight('#ffffff', .95); L.d.position.set(-4, 9, 20);
    L.s = new THREE.SpotLight('#ffffff', 2.1, 0, .98, .55, 0); L.s.position.set(1.5, 13.5, 7.5); L.s.target.position.set(0, 0, -.6); L.s.shadow.bias = -.0008; L.s.shadow.normalBias = .035; L.s.shadow.camera.near = 4; L.s.shadow.camera.far = 24;
    L.a = new THREE.PointLight('#fff', 8, 13, 1.6); L.a.position.set(-8, 5, 1.6); L.b = new THREE.PointLight('#fff', 8, 13, 1.6); L.b.position.set(8, 5, 1.6); sc.add(L.h, L.d, L.s, L.s.target, L.a, L.b);
    /* ฉากหลังห้อง + ในตู้ */
    bgM = new THREE.MeshBasicMaterial({ color: '#9a9a9a', depthWrite: false }); S.bg = add(new THREE.PlaneGeometry(1, 1), bgM, 0, 3.6, -14); S.bg.renderOrder = -5;
    wallM = new THREE.MeshBasicMaterial(); add(new THREE.PlaneGeometry(17.4, 17.4 * 9 / 16), wallM, 0, 3.75, -2.98);
    const fl = add(new THREE.PlaneGeometry(17.4, 6.2), mats.floor, 0, 0, 0); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
    [-1, 1].forEach(k => { const w = add(new THREE.PlaneGeometry(6.3, 9), mats.side, k * 8.68, 4.2, 0); w.rotation.y = -k * Math.PI / 2; const u = w.geometry.attributes.uv; for (let i = 0; i < u.count; i++) { const a = u.getX(i) * .36, y = u.getY(i) * 9 - .3; u.setXY(i, k < 0 ? .36 - a : 1 - a, Math.min(1, (y + 1.145) / 9.79)); } });
    add(new THREE.BoxGeometry(17.6, .3, 6.4), mats.dark, 0, 7.75, 0);
    [-6, -2, 2, 6].forEach(x => { const o = add(new THREE.BoxGeometry(2.6, .06, .5), mats.lamp, x, 7.55, -1.9); o.rotation.x = .3; });
    /* โครงหน้าตู้ */
    const outer = rrect(-10.1, -2.45, 10.1, 8.35, 1.15), hole = rrect(-8.72, .02, 8.72, 6.72, .55); outer.holes.push(hole);
    add(new THREE.ExtrudeGeometry(outer, { depth: .55, bevelEnabled: true, bevelThickness: .16, bevelSize: .14, bevelSegments: 4, curveSegments: 10 }), mats.body, 0, 0, 3.2);
    const tube = (sh, z, r, m) => add(new THREE.TubeGeometry(new Loop3(loopPts(sh, 160), z), 220, r, 8, true), m);
    tube(rrect(-8.86, -.1, 8.86, 6.86, .6), 3.98, .075, mats.nA); tube(rrect(-9.98, -2.3, 9.98, 8.22, 1.05), 3.95, .07, mats.nB); tube(rrect(-8.7, .02, 8.7, 6.72, .5), 3.86, .1, mats.trim);
    const bp = loopPts(rrect(-9.42, -.62, 9.42, 7.42, .85), 84); nBulb = bp.length; bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(.15, 12, 8), new THREE.MeshBasicMaterial(), nBulb); bulbs.frustumCulled = false; bp.forEach((p, i) => { m4.makeTranslation(p.x, p.y, 3.98); bulbs.setMatrixAt(i, m4); bulbs.setColorAt(i, col.set('#fff')); }); sc.add(bulbs);
    const cups = new THREE.InstancedMesh(new THREE.TorusGeometry(.17, .045, 8, 18), mats.trim, nBulb); bp.forEach((p, i) => { m4.makeTranslation(p.x, p.y, 3.93); cups.setMatrixAt(i, m4); }); cups.frustumCulled = false; sc.add(cups);
    /* แผงคอนโซลด้านหน้า */
    const pf = new THREE.Shape([[3.4, .05], [3.95, -.02], [4.75, -.72], [4.85, -.95], [4.85, -2.62], [3.4, -2.62]].map(a => new THREE.Vector2(a[0], a[1]))), dg = new THREE.ExtrudeGeometry(pf, { depth: 19.4, bevelEnabled: true, bevelThickness: .12, bevelSize: .08, bevelSegments: 3 }); dg.rotateY(-Math.PI / 2); dg.translate(9.7, 0, 0); add(dg, mats.body); add(new THREE.BoxGeometry(19.5, .06, .06), mats.nA, 0, -.86, 4.93);
    /* ช่องรับไข่ */
    const dx = S.CH.x; add(new THREE.BoxGeometry(2.5, 1.36, .12), mats.trim, dx, -1.72, 4.93); add(new THREE.PlaneGeometry(2.24, 1.1), mats.black, dx, -1.72, 5.0); door = new THREE.Group(); door.position.set(dx, -1.18, 5.03); sc.add(door); const dm = add(new THREE.BoxGeometry(2.18, 1.04, .06), mats.dark, 0, -.53, 0, door); S.flap = add(new THREE.PlaneGeometry(2.14, 1), new THREE.MeshBasicMaterial({ transparent: true }), 0, -.53, .035, door); S.door = door; door.userData.a = 0;
    S.doorGlow = add(new THREE.PlaneGeometry(2.2, 1.06), new THREE.MeshBasicMaterial({ color: '#ffa53a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), dx, -1.72, 5.01);
    const ch = 3.05, zz = Phys.CHZ, xx = Phys.CHX, a1 = add(new THREE.PlaneGeometry(2.55, ch), mats.acr, xx, ch / 2, (2.9 + zz) / 2); a1.rotation.y = Math.PI / 2; add(new THREE.PlaneGeometry(2.6, ch), mats.acr, dx, ch / 2, zz);
    const ed = (w, h, d, x, y, z) => add(new THREE.BoxGeometry(w, h, d), mats.nB, x, y, z); ed(2.6, .05, .05, dx, ch, zz); ed(.05, .05, 2.55, xx, ch, (2.9 + zz) / 2); ed(.05, ch, .05, xx, ch / 2, zz); ed(.05, ch, .05, xx, ch / 2, 2.92);
    const hol = add(new THREE.PlaneGeometry(2.5, 2.45), mats.black, dx, .03, (2.9 + zz) / 2); hol.rotation.x = -Math.PI / 2;
    const cc = document.createElement('canvas'); cc.width = 128; cc.height = 256; const cx = cc.getContext('2d'); cx.strokeStyle = '#fff'; cx.lineWidth = 20; cx.lineCap = 'round'; cx.lineJoin = 'round'; [50, 178].forEach(y => { cx.beginPath(); cx.moveTo(24, y); cx.lineTo(64, y + 40); cx.lineTo(104, y); cx.stroke(); }); const ct = new THREE.CanvasTexture(cc); ct.wrapT = THREE.RepeatWrapping; chev = add(new THREE.PlaneGeometry(1.1, 2.2), new THREE.MeshBasicMaterial({ map: ct, transparent: true, opacity: .5, depthWrite: false }), dx, 1.45, zz + .06);
    /* กระจกหน้า */
    glass = add(new THREE.PlaneGeometry(17.4, 6.7), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { o: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float o;float b(float x,float c,float w){return smoothstep(w,0.,abs(x-c));}void main(){float x=v.x*2.6+v.y*.55+o;float k=b(x,.75,.16)*.6+b(x,1.02,.05)*.8+b(x,2.35,.22)*.45;k*=smoothstep(0.,.5,v.y);gl_FragColor=vec4(vec3(.75,.85,1.)*k*.11,1.);}' }), 0, 3.37, 3.16); glass.renderOrder = 6;
    /* ป้ายหน้าตู้ + ไฟหมุนสองมุม */
    signM = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .02 }); S.sign = add(new THREE.PlaneGeometry(1, 1), signM, 0, 7.7, 4.2); S.sign.renderOrder = 4;
    [-1, 1].forEach(k => { const g = new THREE.Group(); g.position.set(k * 8.35, 8.35, 3.6); sc.add(g); add(new THREE.CylinderGeometry(.55, .62, .22, 24), mats.trim, 0, .1, 0, g); const d = add(new THREE.SphereGeometry(.46, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: .92 }), 0, .2, 0, g); d.scale.y = 1.25; beacons.push(d); });
    /* รางเลื่อน + กรงเล็บ */
    [-2.7, 2.7].forEach(z => { const r = add(new THREE.CylinderGeometry(.09, .09, 17.4, 12), mats.chrome, 0, 7.12, z); r.rotation.z = Math.PI / 2; });
    gantry.b = add(new THREE.BoxGeometry(.4, .3, 5.7), mats.body, 0, 7.12, 0); gantry.t = add(new THREE.BoxGeometry(1, .42, 1), mats.trim, 0, 6.95, 0);
    cable = add(new THREE.CylinderGeometry(.06, .06, 1, 10), mats.steel); cable.castShadow = true;
    cg = new THREE.Group(); sc.add(cg); S.cg = cg; const pr = (a, m) => { const o = add(new THREE.LatheGeometry(a.map(p => new THREE.Vector2(p[0], p[1])), 32), m, 0, 0, 0, cg); o.castShadow = true; m.side = THREE.DoubleSide; return o; };
    mats.claw = new THREE.MeshPhysicalMaterial({ roughness: .22, clearcoat: 1, clearcoatRoughness: .05 }); mats.cBody = mats.chrome.clone();
    pr([[0, .62], [.16, .62], [.2, .56], [.2, .36], [.36, .34], [.4, .28]], mats.cBody); pr([[.4, .3], [.5, .24], [.54, .1], [.54, -.12], [.5, -.26], [.4, -.32]], mats.claw); pr([[.545, .06], [.585, .04], [.585, -.04], [.545, -.06]], mats.nB); pr([[.4, -.3], [.44, -.36], [.4, -.48], [.2, -.56], [0, -.58]], mats.cBody);
    const cl = new THREE.CatmullRomCurve3([[0, 0], [.36, -.2], [.52, -.62], [.47, -1.04], [.24, -1.38], [-.1, -1.5]].map(p => new V3(p[0], p[1], 0))).getPoints(22), fs = new THREE.Shape(), of = (i, d) => { const a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y), w = d * (1 - .35 * i / 22); return [cl[i].x - (b.y - a.y) / l * w, cl[i].y + (b.x - a.x) / l * w]; };
    cl.forEach((p, i) => { const a = of(i, .085); i ? fs.lineTo(a[0], a[1]) : fs.moveTo(a[0], a[1]); }); for (let i = 22; i >= 0; i--) { const a = of(i, -.085); fs.lineTo(a[0], a[1]); }
    const fg = new THREE.ExtrudeGeometry(fs, { depth: .28, bevelEnabled: true, bevelThickness: .03, bevelSize: .025, bevelSegments: 2 }); fg.translate(0, 0, -.14);
    for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.rotation.y = i * Math.PI * 2 / 3 + Math.PI / 2; cg.add(g); const p = new THREE.Group(); p.position.set(.3, -.42, 0); g.add(p); const f = add(fg, mats.chrome, 0, 0, 0, p); f.castShadow = true; const j = add(new THREE.CylinderGeometry(.1, .1, .3, 14), mats.trim, 0, 0, 0, p); j.rotation.x = Math.PI / 2; const t = add(new THREE.SphereGeometry(.1, 12, 8), mats.nA, -.1, -1.5, 0, p); t.scale.set(1.1, .75, 1.3); fingers.push({ g, p }); }
    Eggs.init(sc, cam); Joy.init();
  };

  /* ---------- ธีม ---------- */
  const texC = {}; S.tex = u => texC[u] || (texC[u] = new Promise(r => tl.load(u, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; r(t); }, undefined, () => r(null))));
  S.theme = async function (id) {
    th = THEMES.find(t => t.id === id) || THEMES[0]; S.th = th;
    mats.body.color.set(th.body); mats.dark.color.set(th.dark); mats.trim.color.set(th.trim); mats.floor.color.set(th.floor); mats.claw.color.set(th.nA); mats.acr.color.set(th.nB).lerp(C('#fff'), .5);
    mats.nA.color.set(th.nA).multiplyScalar(2.1); mats.nB.color.set(th.nB).multiplyScalar(2); L.s.color.set(th.spot); L.a.color.set(th.nA); L.b.color.set(th.nB); Eggs.fx.rays.material.uniforms.b.value.set(th.nA); beacons.forEach((b, i) => b.material.color.set(i ? th.nB : th.nA));
    if (envT) envT.dispose(); envT = Gfx.env(th.nA, th.nB); sc.environment = envT; sc.environmentIntensity = .72; dirty = true;
    const [w, b] = await Promise.all([S.tex('art/wall_' + th.id + '.webp'), S.tex('art/bg_' + th.id + '.webp')]);
    if (S.th.id !== id) return; wallM.map = w; wallM.color.setScalar(.82); wallM.needsUpdate = true; mats.side.map = w; mats.side.color.set('#8d86a0'); mats.side.needsUpdate = true; bgM.map = b; bgM.needsUpdate = true; await S.drawSign();
  };

  function drawFlap() {
    const cv = document.createElement('canvas'); cv.width = 642; cv.height = 300; const x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, '#2b1040'); g.addColorStop(1, '#12061f'); x.fillStyle = g; x.fillRect(0, 0, 642, 300); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = x.lineCap = 'round';
    x.shadowColor = th.nA; x.shadowBlur = 26; x.fillStyle = '#fff'; x.font = '700 96px Kanit, "Noto Sans Thai", sans-serif'; x.fillText('รับไข่ตรงนี้', 321, 112); x.strokeStyle = th.nB; x.shadowColor = th.nB; x.lineWidth = 13;[205, 321, 437].forEach(q => { x.beginPath(); x.moveTo(q - 30, 208); x.lineTo(q, 238); x.lineTo(q + 30, 208); x.stroke(); });
    const t = new THREE.CanvasTexture(cv), m = S.flap.material; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (m.map) m.map.dispose(); m.map = t; m.needsUpdate = true;
  }

  /* ---------- ป้ายหน้าตู้: ภาพกรอบ + โลโก้ + ชื่อตู้ ---------- */
  const imgC = {}; const img = u => imgC[u] || (imgC[u] = new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; }));
  S.drawSign = async function () {
    const t0 = th, a = ART['sign_' + th.id], I = await img('art/sign_' + th.id + '.webp'), lg = DB.logo ? await img(DB.logo) : null; await document.fonts.load('700 100px Kanit', 'กขค').catch(() => { }); if (t0 !== th) return; drawFlap();
    const W = 2048, H = Math.round(W / (a ? a.ar : 3.4)), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); if (I) x.drawImage(I, 0, 0, W, H);
    const r = a ? { x: a.x * W, y: a.y * H, w: a.w * W, h: a.h * H } : { x: W * .1, y: H * .3, w: W * .8, h: H * .5 }, pad = r.h * .1;
    const L0 = r.x + pad * 1.6, R0 = r.x + r.w - pad * 1.6, title = DB.set.title.trim(); let lw = 0, lh = 0;
    if (lg) { const s = Math.min((r.h - pad * 1.1) / lg.height, r.w * (title ? .34 : .9) / lg.width); lw = lg.width * s; lh = lg.height * s; }
    if (title) {
      let fs = r.h * .66; const F = s => `700 ${s}px Kanit, "Noto Sans Thai", sans-serif`, avail = R0 - L0 - (lw ? lw + pad * 1.5 : 0); x.font = F(fs); let tw = x.measureText(title).width; if (tw > avail) { fs *= avail / tw; x.font = F(fs); tw = x.measureText(title).width; }
      let X = r.x + r.w / 2 - (tw + (lw ? lw + pad * 1.5 : 0)) / 2; if (lw) { x.drawImage(lg, X, r.y + r.h / 2 - lh / 2, lw, lh); X += lw + pad * 1.5; }
      const y = r.y + r.h / 2 + fs * .06; x.textBaseline = 'middle'; x.textAlign = 'left'; const g = x.createLinearGradient(0, y - fs * .5, 0, y + fs * .5); g.addColorStop(0, '#ffffff'); g.addColorStop(.5, '#fff3c4'); g.addColorStop(1, '#ffc93c');
      x.shadowColor = th.nA; x.shadowBlur = fs * .32; x.fillStyle = g; x.fillText(title, X, y); x.shadowBlur = fs * .12; x.fillText(title, X, y); x.shadowBlur = 0; S.signFs = fs;
    } else if (lw) x.drawImage(lg, r.x + r.w / 2 - lw / 2, r.y + r.h / 2 - lh / 2, lw, lh);
    if (signT) signT.dispose(); signT = new THREE.CanvasTexture(cv); signT.colorSpace = THREE.SRGBColorSpace; signT.anisotropy = 8; signM.map = signT; signM.color.setScalar(1.12); signM.needsUpdate = true;
    const w = 11.8, h = w * H / W; S.sign.scale.set(w, h, 1); S.sign.position.y = 6.3 + h / 2;
  };

  /* ---------- กรงเล็บ ---------- */
  const OPEN = .78; let lx = 0, lz = 0, ly = 6, lvx = 0, lvz = 0;
  function clawStep(dt) {
    const c = S.claw, vx = (c.x - lx) / dt, vz = (c.z - lz) / dt, ax = U.clamp((vx - lvx) / dt, -60, 60), az = U.clamp((vz - lvz) / dt, -60, 60); c.vy = (c.y - ly) / dt; lx = c.x; lz = c.z; ly = c.y; lvx = vx; lvz = vz; c.speed = Math.hypot(vx, vz) + Math.abs(c.vy) * .8;
    const k = 26, d = 2.1; c.wsx += (-k * c.sx - d * c.wsx - ax * .34) * dt; c.wsz += (-k * c.sz - d * c.wsz + az * .34) * dt; c.sx = U.clamp(c.sx + c.wsx * dt, -.5, .5); c.sz = U.clamp(c.sz + c.wsz * dt, -.5, .5);
    gantry.b.position.x = c.x; gantry.t.position.set(c.x, 6.95, c.z); const top = 6.8, len = Math.max(.1, top - c.y); cg.position.set(c.x + Math.sin(c.sx) * len * .5, c.y, c.z - Math.sin(c.sz) * len * .5); cg.rotation.set(c.sz, c.yaw, c.sx, 'ZXY'); cg.scale.setScalar(c.s);
    const tx = cg.position.x, tz = cg.position.z, ty = c.y + .6 * c.s; v3.set(tx - c.x, ty - top, tz - c.z); const l = v3.length(); cable.position.set((tx + c.x) / 2, (ty + top) / 2, (tz + c.z) / 2); cable.scale.set(1, l, 1); cable.quaternion.setFromUnitVectors(s3.set(0, -1, 0), v3.normalize());
    fingers.forEach((f, i) => f.p.rotation.z = c.open * OPEN + (c.wob ? Math.sin(S.T * 31 + i * 2) * .03 * c.wob : 0));
    cg.updateMatrixWorld(true); Phys.kin = [];
    if (c.y < S.REST - .5 && S.held < 0) for (const f of fingers) for (const p of [[.53, -.62], [.42, -1.12], [-.02, -1.47]]) { v3.set(p[0], p[1], 0).applyMatrix4(f.p.matrixWorld); Phys.kin.push({ x: v3.x, y: v3.y, z: v3.z, r: .15 * c.s }); }
    if (S.held >= 0) { v3.set(0, -1.2 + c.drop, 0).applyMatrix4(cg.matrixWorld); const i = S.held, a = i * 3, P = Phys.P, k2 = 1; hOff.multiplyScalar(Math.exp(-dt * 9)); v3.add(hOff); Phys.V[a] = (v3.x - P[a]) / dt * k2; Phys.V[a + 1] = (v3.y - P[a + 1]) / dt * k2; Phys.V[a + 2] = (v3.z - P[a + 2]) / dt * k2; P[a] += (v3.x - P[a]) * k2; P[a + 1] += (v3.y - P[a + 1]) * k2; P[a + 2] += (v3.z - P[a + 2]) * k2; Phys.spin(i, c.wsz * dt * .3, 0, c.wsx * dt * .3); }
  }
  const hOff = new V3(); S.grab = i => { S.held = i; Phys.hold(i); S.claw.drop = 0; v3.set(0, -1.2, 0).applyMatrix4(cg.matrixWorld); hOff.set(Phys.P[i * 3], Phys.P[i * 3 + 1], Phys.P[i * 3 + 2]).sub(v3); };
  S.release = () => { const i = S.held; if (i < 0) return -1; S.held = -1; const a = i * 3; Phys.free(i, U.clamp(Phys.V[a], -4, 4), Math.min(0, Phys.V[a + 1]), U.clamp(Phys.V[a + 2], -4, 4)); return i; };

  S.level = function (q) {
    S.level3 = q; mats.body.clearcoat = q >= 2 ? .5 : 0; L.a.visible = L.b.visible = q >= 1; L.s.castShadow = q >= 2;
    if (q >= 2) { L.s.shadow.mapSize.set(Gfx.shadow, Gfx.shadow); if (L.s.shadow.map) { L.s.shadow.map.dispose(); L.s.shadow.map = null; } }
    sc.traverse(o => { if (o.isMesh && o.material && o.material.isMeshStandardMaterial) o.material.needsUpdate = true; }); Eggs.rebuild(); dirty = true;
  };

  const c1 = new THREE.Color(), c2 = new THREE.Color(); let bT = 0;
  S.step = function (dt) {
    S.T += dt; clawStep(dt); Joy.step(dt); Phys.step(dt); if (Eggs.step(dt)) dirty = true; const h = Phys.takeHit(); if (h[0] > 2.6) Snd.clack(h[0]); Snd.motor(S.claw.speed > .15 ? S.claw.speed : 0);
    if (S.claw.speed > .01) dirty = true;
    bT += dt; if (bT > .033) {   /* ไฟวิ่งรอบตู้ */
      bT = 0; const t = S.T, m = S.bulbMode; c1.set(th.bulb[0]); c2.set(th.bulb[1]);
      for (let i = 0; i < nBulb; i++) {
        if (m === 'win') { col.setHSL(((i / nBulb * 3 + t * .9) % 1 + 1) % 1, 1, .6).multiplyScalar(1.4 + 1.4 * ((i + Math.floor(t * 10)) % 2)); bulbs.setColorAt(i, col); continue; }
        const k = m === 'idle' ? .95 + 1.5 * Math.pow(Math.max(0, Math.sin(i * .3 - t * 2.2)), 4) : m === 'play' ? ((i + 4000 - Math.floor(t * 14) % 4) % 4 === 0 ? 2.6 : .35) : .25 + 2.1 * Math.pow(.5 + .5 * Math.sin(t * 9), 3); bulbs.setColorAt(i, col.copy(i % 2 ? c1 : c2).multiplyScalar(k));
      }
      bulbs.instanceColor.needsUpdate = true; const s = .5 + .5 * Math.sin(t * 12); beacons.forEach((b, i) => b.material.color.set(i ? th.nB : th.nA).multiplyScalar(m === 'idle' ? .8 : .5 + 2.2 * (i ? 1 - s : s))); chev.material.map.offset.y = (t * (m === 'idle' ? .3 : .9)) % 1;
    }
    { const p = cam.position; cam.getWorldDirection(v3); const k = (S.bg.position.z - p.z) / Math.min(-.2, v3.z); S.bg.position.x = (p.x + v3.x * k) * .94; S.bg.position.y = 3.6 + (p.y + v3.y * k - 3.2) * .9; }   // ฉากหลังเลื่อนตามกล้อง
    glass.material.uniforms.o.value = -cam.position.x * .06 + Math.sin(S.T * .13) * .1; door.rotation.x = -door.userData.a;
    if (dirty && S.level3 >= 2) { Gfx.r.shadowMap.needsUpdate = true; dirty = false; }
  };
  S.fitBg = function (w, h) { const H = 2 * (Cam.dist() + 14) * Math.tan(15 * Math.PI / 180) * 1.14, W = H * w / h, s = Math.max(W / 16, H / 9); S.bg.scale.set(s * 16, s * 9, 1); };
  return S;
})();

/* ไข่ในตู้ (วาดพร้อมกันได้ 1,000 ใบ) + เวทีเปิดไข่ (ไข่ใบใหญ่ แสงพุ่ง เศษกระดาษ) ลายไข่เป็นลวดลายเรขาคณิตในโค้ด */
const EGGC = [['#ff2d55', '#ffd43b'], ['#ff7a14', '#fff1cf'], ['#ffc814', '#ff4f8b'], ['#22cf72', '#f2ffc4'], ['#10bfe6', '#ffffff'], ['#2f68ff', '#ffd43b'], ['#9447ff', '#ffc9f2'], ['#ff4fb6', '#ffffff'], ['#ffffff', '#ff3b6b'], ['#00c9a7', '#ffec99'], ['#ff5a36', '#8be9ff'], ['#7a5cff', '#7dffcf']];
const Eggs = (() => {
  const E = { fx: {} }, fx = E.fx, V3 = THREE.Vector3; let sc, stage, hero, eggs, eA, eB, eT, defs = [], atl, aoT = 0, T = 0, wasAw = false;
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), v3 = new V3(), s3 = new V3(), col = new THREE.Color();

  /* ลาย 8 แบบในแผ่นเดียว: แดง = สีรอง เขียว = สีขาวมุก */
  function atlas() {
    const T = 512, cv = document.createElement('canvas'); cv.width = T * 4; cv.height = T * 2; const x = cv.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, cv.width, cv.height);
    const R = '#f00', G = '#0f0', K = [-1, 0, 1], tile = (i, f) => { x.save(); x.beginPath(); x.rect((i % 4) * T, (i >> 2) * T, T, T); x.clip(); x.translate((i % 4) * T, (i >> 2) * T); f(); x.restore(); };
    const band = (y, h, c) => { x.fillStyle = c; x.fillRect(0, y * T, T, h * T); }, dot = (u, v, r, c) => { x.fillStyle = c; for (const k of K) { x.beginPath(); x.ellipse((u + k) * T, v * T, r * T, r * T * 1.75, 0, 0, 7); x.fill(); } };
    const star = (u, v, r, c) => { x.fillStyle = c; for (const k of K) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .46 : r; x.lineTo((u + k + Math.cos(a) * q) * T, (v + Math.sin(a) * q * 1.75) * T); } x.fill(); } };
    const heart = (u, v, r, c) => { x.fillStyle = c; for (const k of K) { const X = (u + k) * T, Y = v * T, a = r * T, b = a * 1.75; x.beginPath(); x.moveTo(X, Y + b * .9); x.bezierCurveTo(X - a * 1.6, Y - b * .1, X - a * .9, Y - b * 1.05, X, Y - b * .35); x.bezierCurveTo(X + a * .9, Y - b * 1.05, X + a * 1.6, Y - b * .1, X, Y + b * .9); x.fill(); } };
    const wave = (y, h, m, n, c) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i <= 64; i++) x.lineTo(i / 64 * T, (y + Math.sin(i / 64 * Math.PI * 2 * n) * m) * T); for (let i = 64; i >= 0; i--) x.lineTo(i / 64 * T, (y + h + Math.sin(i / 64 * Math.PI * 2 * n) * m) * T); x.fill(); };
    const zig = (y, h, n, c) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i <= n * 2; i++) x.lineTo(i / (n * 2) * T, (y + (i % 2 ? h : 0)) * T); for (let i = n * 2; i >= 0; i--) x.lineTo(i / (n * 2) * T, (y + h * 1.1 + (i % 2 ? h : 0)) * T); x.fill(); };
    tile(0, () => { band(.5, .5, R); band(.485, .03, G); });
    tile(1, () => { wave(.24, .09, .035, 4, R); wave(.44, .1, .035, 4, G); wave(.66, .09, .035, 4, R); });
    tile(2, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) dot((i + (r % 2) * .5) / 6, .24 + r * .175, .042, r % 2 ? G : R); });
    tile(3, () => { for (let i = 0; i < 4; i++) { star(i / 4 + .02, .37, .068, R); star(i / 4 + .145, .62, .068, G); star(i / 4 + .145, .22, .03, G); star(i / 4 + .02, .8, .035, R); } });
    tile(4, () => { zig(.3, .09, 8, R); zig(.45, .09, 8, G); zig(.6, .09, 8, R); });
    tile(5, () => { x.fillStyle = R; for (let i = 0; i < 6; i++) for (const k of K) { x.beginPath(); for (let j = 0; j <= 20; j++) x.lineTo(((i / 6 + k) + j / 20 * .5) * T, j / 20 * T); for (let j = 20; j >= 0; j--) x.lineTo(((i / 6 + k + 1 / 12) + j / 20 * .5) * T, j / 20 * T); x.fill(); } });
    tile(6, () => { band(.52, .48, R); for (let i = 0; i < 5; i++) { heart(i / 5 + .1, .32, .05, R); heart(i / 5, .72, .05, G); } band(.5, .025, G); });
    tile(7, () => { for (let r = 0; r < 6; r++) for (let i = 0; i < 8; i++) if ((r + i) % 2) { x.fillStyle = r % 3 === 1 ? G : R; x.fillRect(i / 8 * T, (.17 + r * .11) * T, T / 8 + 1, .11 * T); } });
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return t;
  }
  function eggMat(ds) {
    const hi = M.level3 >= 2, m = hi ? new THREE.MeshPhysicalMaterial({ roughness: .22, metalness: 0, clearcoat: 1, clearcoatRoughness: .06 }) : new THREE.MeshStandardMaterial({ roughness: .2, metalness: 0, envMapIntensity: 1.15 });
    if (ds) m.side = THREE.DoubleSide;
    m.onBeforeCompile = s => {
      s.uniforms.uAtl = { value: atl };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aA,aB,aT;varying vec3 vA,vB,vT;varying vec2 vE;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA=aA;vB=aB;vT=aT;vE=uv;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uAtl;varying vec3 vA,vB,vT;varying vec2 vE;')
        .replace('#include <map_fragment>', `vec2 tE=(vec2(clamp(vE.x,.004,.996),clamp(1.-vE.y,.01,.99))+vT.xy)*vec2(.25,.5);tE.y=1.-tE.y;vec3 pE=texture2D(uAtl,tE).rgb;vec3 cE=mix(vA,vB,pE.r);cE=mix(cE,vec3(1.,.97,.9),pE.g);float sE=abs(vE.y-.5);cE*=1.-.5*smoothstep(.011,.003,sE);cE*=1.+.12*smoothstep(.02,.012,sE);
          ${ds ? 'if(!gl_FrontFacing)cE=vec3(1.,.86,.55);' : ''}diffuseColor.rgb=cE;`)
        .replace('#include <opaque_fragment>', 'outgoingLight*=mix(1.,.34,vT.z);\n#include <opaque_fragment>');
    };
    m.customProgramCacheKey = () => 'egg' + (ds ? 1 : 0) + hi; return m;
  }
  /* ทรงไข่: ปลายบนเรียวกว่า แกนยาวตามแนวตั้ง (หน่วย = รัศมีฟิสิกส์) */
  function eggGeo(v0, v1, nu, nv) {
    const p = [], n = [], u = [], ix = [], pr = f => [.955 * Math.sin(f) * (1 - .11 * Math.cos(f)), 1.13 * Math.cos(f) + .03];
    for (let j = 0; j <= nv; j++) { const v = v0 + (v1 - v0) * j / nv, f = v * Math.PI, a = pr(f), b = pr(f + .001), c = pr(f - .001); let nr = -(b[1] - c[1]), ny = b[0] - c[0]; const l = Math.hypot(nr, ny); nr /= l; ny /= l; for (let i = 0; i <= nu; i++) { const t = i / nu * Math.PI * 2; p.push(Math.cos(t) * a[0], a[1], Math.sin(t) * a[0]); n.push(Math.cos(t) * nr, ny, Math.sin(t) * nr); u.push(i / nu, 1 - v); } }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; if (v0 > 0 || j) ix.push(a, a + 1, b); if (v1 < 1 || j < nv - 1) ix.push(a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g;
  }
  const inst = (g, n) => { ['aA', 'aB', 'aT'].forEach(k => g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3))); return g; };
  const setDef = (g, i, d) => { col.set(d.c[0]); g.aA.setXYZ(i, col.r, col.g, col.b); col.set(d.c[1]); g.aB.setXYZ(i, col.r, col.g, col.b); g.aT.setXYZ(i, d.p % 4, d.p >> 2, 0); };

  E.init = function (scene, cam) {
    sc = scene; atl = atlas(); stage = new THREE.Group(); cam.add(stage); const add = M.add, glow = 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
    fx.dim = add(new THREE.PlaneGeometry(60, 34), new THREE.MeshBasicMaterial({ color: '#07031a', transparent: true, opacity: 0, depthWrite: false }), 0, 0, -13, stage); fx.dim.renderOrder = 20; fx.dim.visible = false;
    fx.rays = add(new THREE.PlaneGeometry(16, 16), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, k: { value: 0 }, a: { value: new THREE.Color('#ffd27a') }, b: { value: new THREE.Color('#ff5fae') } }, vertexShader: glow, fragmentShader: 'varying vec2 v;uniform float t,k;uniform vec3 a,b;void main(){float r=length(v),g=atan(v.y,v.x);float i=smoothstep(.25,.95,sin(g*9.+t*.5)*.5+.5)*.75+smoothstep(.45,1.,sin(g*14.-t*.33)*.5+.5)*.5;float f=pow(max(0.,1.-r),1.7);vec3 c=mix(a,b,smoothstep(.1,.75,r))*(i*f*1.5+pow(max(0.,1.-r*2.1),2.)*1.1);gl_FragColor=vec4(c*k,1.);}' }), 0, 0, -12, stage); fx.rays.renderOrder = 21; fx.rays.visible = false;
    hero = E.hero = new THREE.Group(); hero.visible = false; stage.add(hero);
    const zg = []; for (let i = 0; i < 96; i++) { const a = i / 96 * Math.PI * 2; zg.push(new V3(Math.cos(a) * .975, (i % 4 < 2 ? 1 : -1) * .045 + .03, Math.sin(a) * .975)); }
    fx.crack = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(zg, true), 300, .028, 6, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 3.6, 1.6), transparent: true, opacity: 0 }), 0, 0, 0, hero); fx.crack.renderOrder = 24;
    fx.orb = add(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: glow, fragmentShader: 'varying vec2 v;uniform float k;void main(){float r=length(v);gl_FragColor=vec4(vec3(1.,.86,.52)*pow(max(0.,1.-r),2.2)*k,1.);}' }), 0, 0, -7.6, stage); fx.orb.scale.setScalar(7); fx.orb.renderOrder = 26; fx.orb.visible = false;
    const N = 460; fx.conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.13, .085), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N); fx.conf.frustumCulled = false; for (let i = 0; i < N; i++) fx.conf.setColorAt(i, col.set('#fff')); fx.conf.count = 0; stage.add(fx.conf); fx.cp = Array.from({ length: N }, () => ({ l: 0, p: new V3(), v: new V3(), r: 0, w: 0, a: new V3(1, 0, 0) }));
  };
  E.set = (k, v) => { if (k === 'dim') { fx.dim.material.opacity = v; fx.dim.visible = v > .002; M.sign.material.color.setScalar(1.12 * Math.max(0, 1 - v * 1.25)); } else if (k === 'rays') { fx.rays.material.uniforms.k.value = v; fx.rays.visible = v > .002; } else if (k === 'orb') { fx.orb.material.uniforms.k.value = v; fx.orb.visible = v > .002; } else if (k === 'crack') { fx.crack.material.opacity = Math.min(1, v); fx.crack.visible = v > .002; } };

  E.rebuild = function () {
    if (!defs.length) return; if (eggs) { sc.remove(eggs); eggs.geometry.dispose(); eggs.material.dispose(); }
    const n = defs.length, big = n <= 420 ? 1 : 0, sg = M.level3 >= 2 ? [[18, 14], [30, 22]][big] : [[12, 10], [20, 14]][big];
    eggs = new THREE.InstancedMesh(inst(eggGeo(0, 1, sg[0], sg[1]), n), eggMat(false), n); eggs.frustumCulled = false; eggs.castShadow = eggs.receiveShadow = true; sc.add(eggs); const at = eggs.geometry.attributes; eA = at.aA; eB = at.aB; eT = at.aT; for (let i = 0; i < n; i++) setDef(at, i, defs[i]);
    [E.top, E.bot].forEach(o => { if (o) { hero.remove(o); o.geometry.dispose(); o.material.dispose(); } });
    ['top', 'bot'].forEach((k, i) => { const o = new THREE.InstancedMesh(inst(eggGeo(i ? .5 : 0, i ? 1 : .5, M.level3 >= 2 ? 64 : 32, M.level3 >= 2 ? 26 : 14), 1), eggMat(true), 1); o.setMatrixAt(0, new THREE.Matrix4()); o.frustumCulled = false; hero.add(o); E[k] = o; }); if (E.def) heroDef(E.def);
    sync(true);
  };
  E.R = n => U.clamp(Math.cbrt((2.35 + .75 * n / 1000) * 94 * .6 / (n * 4.19)), .31, .62);
  E.n = () => { let c = 0; for (let i = 0; i < Phys.n; i++) if (Phys.on[i]) c++; return c; };
  /* เติมไข่ n ใบ: 'pour' เทลงมาให้เห็น · 'now' วางให้นิ่งทันที */
  E.fill = function (n, how) {
    n = U.clamp(n, 1, Phys.MAX); const R = E.R(Math.max(n, 120)); M.held = -1; Phys.setup(n, R); M.claw.s = Math.max(.62, R / .62); defs = Array.from({ length: n }, () => ({ c: U.pick(EGGC), p: Math.floor(Math.random() * 8) }));
    const sl = [], g = R * 2.12, nx = Math.floor((17.2 - 2 * R) / g) + 1, nz = Math.floor((5.8 - 2 * R) / g) + 1; for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { const x = -8.6 + R + a * (17.2 - 2 * R) / (nx - 1), z = -2.9 + R + b * (5.8 - 2 * R) / Math.max(1, nz - 1); if (x < Phys.CHX + R && z > Phys.CHZ - R) continue; sl.push([x, z]); }
    let i = 0, lay = 0; while (i < n) { for (const [x, z] of sl.slice().sort(() => Math.random() - .5)) { if (i >= n) break; Phys.place(i, x + U.r(-.06, .06), (how === 'pour' ? 9.2 : .7) + lay * R * 2.2 + U.r(0, how === 'pour' ? .5 : .05), z + U.r(-.06, .06), how === 'pour' ? -5 : 0); i++; } lay++; }
    if (how !== 'pour') Phys.settle(6); E.rebuild();
  };
  function sync(all) {
    const P = Phys.P, Q = Phys.Q, R = Phys.R, ao = all || T - aoT > .25; if (ao) aoT = T;
    for (let i = 0; i < defs.length; i++) { if (!all && Phys.slp[i]) continue; if (!Phys.on[i]) m4.makeScale(0, 0, 0); else m4.compose(v3.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), q4.set(Q[i * 4], Q[i * 4 + 1], Q[i * 4 + 2], Q[i * 4 + 3]), s3.setScalar(R)); eggs.setMatrixAt(i, m4); }
    if (ao) { for (let i = 0; i < defs.length; i++) if (Phys.on[i]) { const c = Phys.on[i] === 2 ? 0 : Phys.cover(i), d = U.clamp(1 - P[i * 3 + 1] / 2.6, 0, 1) * .35; eT.setZ(i, U.lerp(eT.getZ(i), Math.min(1, c * .8 + d * c), all ? 1 : .5)); } eT.needsUpdate = true; }
    eggs.instanceMatrix.needsUpdate = true;
  }
  E.hide = i => { m4.makeScale(0, 0, 0); eggs.setMatrixAt(i, m4); eggs.instanceMatrix.needsUpdate = true; M.dirty(); };
  function heroDef(d) { E.def = d; [E.top, E.bot].forEach(o => { const g = o.geometry.attributes; setDef(g, 0, d);['aA', 'aB', 'aT'].forEach(a => g[a].needsUpdate = true); }); }
  /* ย้ายไข่ใบที่คีบได้ขึ้นเวที (พิกัดกล้อง) โดยเริ่มจากตำแหน่งโลก p */
  E.heroFrom = function (i, p) { heroDef(defs[i]); hero.visible = true; hero.scale.setScalar(Phys.R); hero.quaternion.set(Phys.Q[i * 4], Phys.Q[i * 4 + 1], Phys.Q[i * 4 + 2], Phys.Q[i * 4 + 3]); hero.position.copy(p); M.cam.updateMatrixWorld(true); M.cam.worldToLocal(hero.position); [E.top, E.bot].forEach(o => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.visible = true; }); E.set('crack', 0); };

  E.confetti = function (n, x = 0, y = 0, pw = 1) {
    const pal = ['#ff2d6f', '#ffd23f', '#22d3ff', '#39e58c', '#a66bff', '#ffffff', '#ff8a1f']; let k = 0; fx.conf.count = fx.cp.length;
    for (let i = 0; i < fx.cp.length && k < n; i++) { const p = fx.cp[i]; if (p.l > 0) continue; k++; const a = U.r(0, 6.28), e = U.r(.2, 1), v = U.r(1.6, 6.4) * pw; p.l = U.r(2.6, 5); p.p.set(x, y, -8 + U.r(-.5, 1)); p.v.set(Math.cos(a) * v * e, Math.sin(a) * v * e + 2.2, U.r(-1, 2.2)); p.r = U.r(0, 6); p.w = U.r(3, 12) * (Math.random() < .5 ? -1 : 1); p.a.set(U.r(-1, 1), U.r(-1, 1), U.r(-.4, .4)).normalize(); fx.conf.setColorAt(i, col.set(U.pick(pal)).multiplyScalar(1.15)); }
    fx.conf.instanceColor.needsUpdate = true;
  };
  E.step = function (dt) {
    T += dt; fx.rays.material.uniforms.t.value = T; const aw = Phys.awake > 0 || M.held >= 0 || E.force, mv = aw || wasAw; if (mv && eggs) sync(!aw); wasAw = aw;
    if (fx.conf.count) { let any = 0; fx.cp.forEach((p, i) => { if (p.l > 0) { any = 1; p.l -= dt; p.v.multiplyScalar(Math.exp(-1.7 * dt)); p.v.y -= 2.3 * dt; p.p.addScaledVector(p.v, dt); p.p.x += Math.sin(p.r) * dt * .35; p.r += p.w * dt; m4.compose(p.p, q4.setFromAxisAngle(p.a, p.r), s3.setScalar(Math.max(.001, Math.min(1, p.l * 2)))); } else m4.makeScale(0, 0, 0); fx.conf.setMatrixAt(i, m4); }); fx.conf.instanceMatrix.needsUpdate = true; if (!any) fx.conf.count = 0; }
    return mv;
  };
  return E;
})();

/* คันโยก + ปุ่มคีบ 3 มิติบนแผงหน้าตู้: ลากด้วยเมาส์หรือนิ้ว ลูกศร/WASD และจอยเกม USB จริง
   โหมดตู้คีบเอง คันโยกเอียงตามการเลื่อนของกรงเล็บเหมือนมีคนจับอยู่ */
const Joy = (() => {
  const S = { drag: false }, V3 = THREE.Vector3, PX = 4.05, TILT = .5; let red, tap = false, stick, boot, cap, capM, mark, beam, T = 0, x = 0, z = 0, vx = 0, vz = 0, dir = 0, press = 0, id = null, ox = 0, oy = 0, padOn = false, padB = false, lcx = 0, lcz = 0, sink = 0, joyG, btnG;
  const v = new V3(), w = new V3();
  const rr = (a, b, r) => { const s = new THREE.Shape(); s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s; };
  const slab = (a, b, r, h, bv) => { const g = new THREE.ExtrudeGeometry(rr(a, b, r), { depth: h, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 4, curveSegments: 8 }); g.rotateX(-Math.PI / 2); g.translate(0, -h - bv, 0); return g; };
  const lathe = (a, n = 36) => new THREE.LatheGeometry(a.map(p => new THREE.Vector2(p[0], p[1])), n);

  S.init = function () {
    const m = M.mats, add = M.add, rub = new THREE.MeshStandardMaterial({ color: '#1b1820', roughness: .7 }), plate = new THREE.MeshStandardMaterial({ color: '#b9c0cf', roughness: .38, metalness: 1 }), gold = m.trim;
    red = new THREE.MeshPhysicalMaterial({ color: '#e0041c', emissive: '#ff1a3c', emissiveIntensity: 0, roughness: .14, clearcoat: 1, clearcoatRoughness: .03 });
    const pod = px => {
      const g = new THREE.Group(); g.position.set(px, -.22, 4.62); g.rotation.x = TILT; M.sc.add(g); add(slab(1.2, .84, .34, .7, .09), m.body, 0, 0, 0, g); add(slab(1.06, .7, .26, .03, .02), plate, 0, .05, 0, g);
      const p = rr(1.14, .78, .3).getSpacedPoints(64).slice(0, -1).map(q => new V3(q.x, .015, -q.y)); add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, true), 120, .035, 8, true), m.nA, 0, 0, 0, g);
      [[-.92, -.56], [.92, -.56], [-.92, .56], [.92, .56]].forEach(q => { const s = add(new THREE.SphereGeometry(.055, 10, 6), m.chrome, q[0], .055, q[1], g); s.scale.y = .5; }); return g;
    };
    /* คันโยก: แหวนโครเมียม ยางหุ้มจีบ ก้านเหล็ก ลูกบอลแดง */
    joyG = pod(-PX); const cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d'); c.translate(128, 128); c.fillStyle = '#2a2436'; for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(0, -122); c.lineTo(20, -94); c.lineTo(-20, -94); c.fill(); }
    const ar = add(new THREE.PlaneGeometry(1.36, 1.36), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }), 0, .062, 0, joyG); ar.rotation.x = -Math.PI / 2;
    const ring = add(new THREE.TorusGeometry(.47, .06, 10, 40), m.chrome, 0, .07, 0, joyG); ring.rotation.x = Math.PI / 2;
    boot = new THREE.Group(); boot.position.y = .06; joyG.add(boot); add(lathe([[.44, 0], [.46, .06], [.35, .1], [.39, .17], [.27, .21], [.31, .28], [.2, .32], [.23, .38], [.13, .42], [.1, .5]]), rub, 0, 0, 0, boot);
    stick = new THREE.Group(); stick.position.y = .06; joyG.add(stick); add(new THREE.CylinderGeometry(.075, .085, 1.22, 18), m.chrome, 0, .7, 0, stick); add(new THREE.CylinderGeometry(.13, .15, .07, 20), m.chrome, 0, .56, 0, stick); add(new THREE.SphereGeometry(.37, 40, 28), red, 0, 1.5, 0, stick); add(new THREE.CylinderGeometry(.16, .13, .1, 24), m.chrome, 0, 1.15, 0, stick);
    /* ปุ่มคีบ: ขอบทอง ตัวปุ่มเรืองแสง ยุบลงเมื่อกด */
    btnG = pod(PX); const rg = add(new THREE.TorusGeometry(.62, .085, 12, 48), gold, 0, .08, 0, btnG); rg.rotation.x = Math.PI / 2;
    const bc = document.createElement('canvas'); bc.width = bc.height = 512; S.cv = bc; capM = new THREE.MeshPhysicalMaterial({ color: '#0fae52', emissive: '#0fae52', emissiveIntensity: .35, roughness: .2, clearcoat: 1 }); cap = new THREE.Group(); cap.position.y = .07; btnG.add(cap); add(lathe([[.56, 0], [.56, .16], [.53, .22], [.47, .25], [.44, .255]], 48), capM, 0, 0, 0, cap);
    S.face = new THREE.MeshBasicMaterial({ color: '#cfcfcf' }); const fc = add(new THREE.CircleGeometry(.45, 40), S.face, 0, .256, 0, cap); fc.rotation.x = -Math.PI / 2; document.fonts.load('700 100px Kanit', 'คีบ').catch(() => { }).then(face); face();
    /* ตัวชี้ไข่ที่จะคีบ + เส้นเล็ง ช่วยกะระยะลึก */
    mark = add(new THREE.ConeGeometry(.34, .6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.7, 1.7), depthTest: false, transparent: true })); mark.renderOrder = 9; mark.rotation.x = Math.PI; mark.visible = false; beam = add(new THREE.CylinderGeometry(.018, .018, 1, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .55, depthWrite: false })); beam.visible = false;
    pointer();
  };
  function face() { const x = S.cv.getContext('2d'), g = x.createRadialGradient(256, 200, 30, 256, 256, 270); g.addColorStop(0, '#5dff9f'); g.addColorStop(.6, '#14c75f'); g.addColorStop(1, '#078a3c'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); x.font = '700 216px Kanit, "Noto Sans Thai", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 22; x.strokeStyle = '#04592a'; x.strokeText('คีบ!', 256, 282); x.fillStyle = '#fff'; x.fillText('คีบ!', 256, 282); if (S.face.map) S.face.map.dispose(); const t = new THREE.CanvasTexture(S.cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; S.face.map = t; S.face.needsUpdate = true; }

  /* พิกัดจอของจุดบนแผง */
  const scr = (g, y, o) => { o.set(0, y, 0); g.localToWorld(o); o.project(M.cam); return o.set((o.x * .5 + .5) * innerWidth, (-o.y * .5 + .5) * innerHeight, 0); };
  const unit = () => { scr(joyG, 0, v); scr(btnG, 0, w); return Math.hypot(w.x - v.x, w.y - v.y) / (2 * PX); };   // พิกเซลต่อหน่วย
  S.ball = () => { scr(stick, 1.5, v); return [v.x, v.y]; }; S.btn = () => { scr(btnG, .3, v); return [v.x, v.y]; };
  /* นิ้วใหญ่กว่าเมาส์: พื้นที่จับคันโยกและปุ่มกว้างขึ้น */
  const onStick = (px, py, u, big) => { const a = S.ball(), b = scr(joyG, .1, w), dx = b.x - a[0], dy = b.y - a[1], t = U.clamp(((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy + 1e-6), 0, 1); return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t) < (big ? Math.max(48, u * 1.05) : Math.max(26, u * .62)); };
  const onBtn = (px, py, u, big) => { const a = S.btn(); return Math.hypot(px - a[0], (py - a[1]) * 1.25) < (big ? Math.max(48, u * 1.1) : Math.max(30, u * .8)); };
  const buzz = n => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) { } };
  function pointer() {
    const free = e => !(e.target.closest && e.target.closest('button,.modal,input,select,textarea,#rev')) && !UI.isOpen();
    addEventListener('pointerdown', e => {
      const big = e.pointerType !== 'mouse'; document.documentElement.classList.toggle('touch', big);
      if (!free(e)) return; const st = Show.state, u = unit(); if (st !== 'idle' && st !== 'manual') return;
      if (onBtn(e.clientX, e.clientY, u, big)) { e.preventDefault(); buzz(30); UI.act(); return; }   // ใช้นิ้วที่สองกดได้ ทั้งที่นิ้วแรกยังจับคันโยก
      if (id !== null || (st === 'idle' && !onStick(e.clientX, e.clientY, u, big))) return;
      id = e.pointerId; tap = st === 'idle'; if (big) buzz(12); ox = e.clientX; oy = e.clientY; S.drag = true; document.body.style.cursor = 'grabbing'; e.preventDefault();
    });
    addEventListener('pointermove', e => {
      if (e.pointerId !== id) { if (e.pointerType === 'mouse' && (Show.state === 'idle' || Show.state === 'manual')) { const u = unit(), f = free(e); document.body.style.cursor = f && onBtn(e.clientX, e.clientY, u) ? 'pointer' : f && onStick(e.clientX, e.clientY, u) ? 'grab' : ''; } return; }
      const u = Math.max(46, unit() * .8); let a = (e.clientX - ox) / u, b = (e.clientY - oy) / u; const l = Math.hypot(a, b); if (l > 1) { a /= l; b /= l; ox = e.clientX - a * u; oy = e.clientY - b * u; } Show.ctl.x = a; Show.ctl.z = b; if (l > .25) { tap = false; S.want(); }
    });
    const free1 = () => { id = null; tap = false; S.drag = false; Show.ctl.x = Show.ctl.z = 0; document.body.style.cursor = ''; };
    addEventListener('pointerup', e => { if (e.pointerId !== id) return; const t = tap; free1(); if (t) S.want(); });   // แตะคันโยกเฉย ๆ ก็เริ่มรอบบังคับเอง
    addEventListener('pointercancel', e => { if (e.pointerId === id) free1(); }); addEventListener('blur', () => { if (id !== null) free1(); });
    addEventListener('touchmove', e => { if (id !== null && e.cancelable) e.preventDefault(); }, { passive: false }); addEventListener('contextmenu', e => { if (!(e.target.closest && e.target.closest('input,textarea'))) e.preventDefault(); });   // กันจอเลื่อน และเมนูคลิกขวาตอนกดค้างบนจอทัช
    if (matchMedia('(pointer:coarse)').matches) document.documentElement.classList.add('touch');
  }
  /* แตะคันโยกตอนตู้ว่าง = เริ่มรอบบังคับเอง */
  S.want = () => { if (Show.state === 'idle' && !UI.isOpen()) { DB.put('joy', 1); UI.start('manual'); } };
  S.push = () => { press = 1; };

  /* จอยเกม/แผงอาร์เคด USB: แกนซ้ายหรือปุ่มทิศทาง + ปุ่มใดก็ได้ใน 4 ปุ่มหลัก */
  function pads() {
    const g = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; let a = 0, b = 0, k = false; for (const p of g) { const q = i => p.buttons[i] && p.buttons[i].pressed, dz = t => Math.abs(t || 0) < .22 ? 0 : t; a += dz(p.axes[0]) + (q(15) ? 1 : 0) - (q(14) ? 1 : 0); b += dz(p.axes[1]) + (q(13) ? 1 : 0) - (q(12) ? 1 : 0); k = k || q(0) || q(1) || q(2) || q(3) || q(9); }
    const l = Math.hypot(a, b); if (l > 1) { a /= l; b /= l; } if (l > 0 || padOn) { if (!S.drag) { Show.ctl.x = a; Show.ctl.z = b; } padOn = l > 0; if (l > .5) S.want(); } if (k && !padB) UI.act(); padB = k;
  }
  S.step = function (dt) {
    const hide = !/full|player|stage|door/.test(Cam.shot) && M.cam.position.z < 16.6 ? -2.6 : 0; sink += (hide - sink) * (1 - Math.exp(-7 * dt)); joyG.position.y = btnG.position.y = -.22 + sink;   // กล้องซูมในตู้: คันโยกหลบลง ไม่บังไข่
    T += dt; pads(); const st = Show.state, man = st === 'manual', c = M.claw; let tx = 0, tz = 0;
    if (man || S.drag) { tx = Show.ctl.x; tz = Show.ctl.z; } else if (st === 'play' || st === 'drop') { tx = U.clamp((c.x - lcx) / dt / 5, -1, 1); tz = U.clamp((c.z - lcz) / dt / 3, -1, 1); if (Math.hypot(tx, tz) < .12) tx = tz = 0; } lcx = c.x; lcz = c.z;
    const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n; for (let i = 0; i < n; i++) { vx += ((tx - x) * 520 - vx * 24) * h; vz += ((tz - z) * 520 - vz * 24) * h; x += vx * h; z += vz * h; }
    red.emissiveIntensity += ((S.drag ? .55 : 0) - red.emissiveIntensity) * (1 - Math.exp(-14 * dt));
    const L = .46; stick.rotation.set(z * L - TILT + .12, 0, -x * L); boot.rotation.set((z * L - TILT + .12) * .62, 0, -x * L * .62);
    const d = Math.hypot(tx, tz) > .4 ? 1 + Math.round(Math.atan2(tz, tx) / (Math.PI / 4)) + 4 : 0; if (d !== dir) { if (man || S.drag) Snd.stick(!!d); dir = d; }
    press = Math.max(0, press - dt * 2.4); cap.position.y = .07 - .13 * Math.min(1, press * 2.2); const pu = man ? .5 + .5 * Math.sin(T * 7) : .15; capM.emissiveIntensity = .25 + pu * .9; S.face.color.setScalar(.82 + pu * .45);
    let i = -1; if (man) i = Phys.top(c.x, c.z, 1.1); mark.visible = beam.visible = i >= 0; if (i >= 0) { const P = Phys.P, a = i * 3, k = 1 - Math.exp(-dt * 14), y = P[a + 1] + Phys.R * 1.15 + .46 + Math.sin(T * 6) * .08; if (!S.on) mark.position.set(P[a], y, P[a + 2]); mark.position.x += (P[a] - mark.position.x) * k; mark.position.z += (P[a + 2] - mark.position.z) * k; mark.position.y += (y - mark.position.y) * k; mark.rotation.y = T * 3; const y0 = c.y - .6 * c.s, y1 = P[a + 1]; beam.position.set(c.x, (y0 + y1) / 2, c.z); beam.scale.y = Math.max(.01, y0 - y1); } S.on = i >= 0;
  };
  return S;
})();

/* กล้อง + ผู้กำกับการคีบ: วางจังหวะลุ้น (ส่าย หลอก เฉียด หลุด) ให้พอดีเวลาที่ครูตั้ง แล้วคีบจริง ปล่อยลงช่อง ไข่เด้งขึ้นเวที เปิดเจอชื่อ */
const Cam = (() => {
  const S = { k: 2.4, shake: 0, shot: null }, V3 = THREE.Vector3, p = new V3(0, 4.6, 27), l = new V3(0, 3.55, 4), tp = new V3(), tl = new V3(); let cam, T = 0, dist = 22.6, asp = 1.78;
  S.init = c => { cam = c; S.to('full', 99); };
  S.fit = a => { asp = a; const t = Math.tan(15 * Math.PI / 180); dist = Math.max(6.02 / t, 10.62 / (t * a)) + 4.4; };
  S.dist = () => dist;
  const c = () => M.claw;
  const SH = {
    full: () => { tp.set(Math.sin(T * .21) * .5, 4.5 + Math.sin(T * .17) * .15, dist); tl.set(0, 3.55, 4); },
    follow: () => { tp.set(c().x * .62, 3, 15.5); tl.set(c().x * .72, 3.2, 0); },
    player: () => { const k = asp > 1.6 ? .13 : .06; tp.set(c().x * k, 3.3, 19 * Math.max(1, 1.68 / asp)); tl.set(c().x * k, 2.1, 3); },
    near: () => { tp.set(c().x * .82, Math.max(3.4, c().y - .4), 12.6); tl.set(c().x, Math.max(1.6, c().y - 1.5), c().z * .6); },
    lift: () => { tp.set(c().x * .7, 4.1, 14.2); tl.set(c().x * .92, c().y - 1.1, 0); },
    chute: () => { tp.set(c().x * .7, 4.2, 13.4); tl.set(c().x * .93, 3.3, 1); },
    door: () => { tp.set(-5.6, .4, 13); tl.set(-6.9, -1.1, 4.6); },
    stage: () => { tp.set(Math.sin(T * .3) * .25, 4.3, dist - 2.2); tl.set(0, 3.5, 4); }
  };
  S.to = (s, k = 2.4) => { S.shot = s; S.k = k; if (k >= 99) { SH[s](); p.copy(tp); l.copy(tl); } };
  S.step = function (dt) { T += dt; SH[S.shot](); const a = 1 - Math.exp(-S.k * dt); p.lerp(tp, a); l.lerp(tl, a); S.shake = Math.max(0, S.shake - dt * 1.6); const h = S.shake * S.shake * .5; cam.position.set(p.x + (Math.random() - .5) * h, p.y + (Math.random() - .5) * h, p.z); cam.lookAt(l); };
  return S;
})();

const Show = (() => {
  const S = { state: 'boot', speed: 1, el: 0, total: 15, win: null, stats: {}, ctl: { x: 0, z: 0 } }, c = M.claw; let tasks = [], eggI = -1, pending = null, cx = 0, cz = 0;
  /* ---------- ตัวเดินเวลา ---------- */
  const tw = (d, f, e = U.sm) => new Promise(r => { if (d <= 0) { f && f(1); r(); return; } tasks.push({ t: 0, d, f, e, r }); });
  const wait = d => tw(d, null);
  S.step = function (dt) {
    dt *= S.speed; if (S.state === 'play' || S.state === 'manual' || S.state === 'drop') { S.el += dt; UI.time(Math.max(0, S.total - S.el), S.total); }
    if (S.state === 'manual') manual(dt);
    const a = tasks; tasks = []; for (const k of a) { k.t += dt; const q = Math.min(1, k.t / k.d); k.f && k.f(k.e(q)); if (q >= 1) k.r(); else tasks.push(k); }
  };
  const go = (x, z, d, e = U.io) => { const x0 = c.x, z0 = c.z, L = Phys.BX - .9 * c.s; x = U.clamp(x, -L, L); z = U.clamp(z, -2, 2); return tw(d, t => { c.x = U.lerp(x0, x, t); c.z = U.lerp(z0, z, t); }, e); };
  const yto = (y, d, e = U.sm) => { const y0 = c.y; return tw(d, t => { c.y = U.lerp(y0, y, t); }, e); };
  const fin = (o, d, e = U.out) => { const o0 = c.open; return tw(d, t => { c.open = U.lerp(o0, o, t); }, e); };
  const shut = () => U.clamp((Phys.R / c.s - .5) / .12, 0, 1) * .13;
  const eggY = i => Phys.P[i * 3 + 1] + 1.2 * c.s;
  const say = (k, d) => UI.call(U.pick(LINES[k]), d);
  const LINES = {
    roam: ['ใครน้า', 'เล็งใครอยู่นะ', 'ใบไหนดี', 'ทางนี้หรือทางนั้น', 'ใจเต้นแล้วสิ'], stare: ['จ้องแล้วนะ', 'หรือจะเป็นใบนี้', 'นิ่ง ๆ ไว้', 'ใบนี้ใช่ไหม'], dip: ['หลอกเล่นน่า', 'ยังไม่คีบหรอก', 'ตกใจล่ะสิ', 'เปลี่ยนใจแล้ว'],
    miss: ['เฉียดไปนิดเดียว', 'พลาด!', 'ลื่นจัง', 'รอดไปหนึ่งคน'], slip: ['หลุดมือ!', 'โอ๊ะ ร่วงแล้ว', 'เกือบแล้วเชียว', 'รอดตัวไปได้'], grab: ['คีบได้แล้ว!', 'จับแน่นเลย', 'ได้ตัวแล้ว!'], hold: ['อย่าหลุดนะ', 'จะหลุดไหมเนี่ย', 'ลุ้น ๆ'], final: ['คราวนี้แหละ', 'เตรียมตัว!', 'ลงไปเลย!'], drop: ['ลงช่องแล้ว!']
  };
  const spot = far => { let x, z, n = 0; do { x = U.r(-5, 7.4); z = U.r(-.4, 1.9); n++; } while (Math.abs(x - c.x) < far && n < 20); return [x, z]; };
  const nearest = () => { let b = -1, bd = 1e9; for (let i = 0; i < Phys.n; i++) if (Phys.on[i] === 1) { const a = i * 3, d = Math.hypot(Phys.P[a] - c.x, (Phys.P[a + 1] - c.y + 1.2 * c.s) * .8, Phys.P[a + 2] - c.z); if (d < bd) { bd = d; b = i; } } return b; };

  /* ---------- จังหวะลุ้นแต่ละแบบ (เวลามาตรฐานเป็นวินาที คูณ k ให้ลงตัวกับเวลาที่ตั้ง) ---------- */
  const BEAT = {
    roam: { d: 1.35, async f(k) { Cam.to('follow'); if (Math.random() < .45) say('roam', 1.1 * k); const [x, z] = spot(4); await go(x, z, 1.15 * k); await wait(.2 * k); } },
    stare: { d: 1.5, async f(k) { Cam.to('near', 2); say('stare', 1.2 * k); for (let i = 0; i < 2; i++) { Snd.tick(i * .5); await fin(.25, .2 * k); await fin(.95, .25 * k); } await wait(.6 * k); } },
    spin: { d: 1.5, async f(k) { Cam.to('near', 2); Snd.whoosh(1.1 * k); const y0 = c.yaw; await tw(1.2 * k, t => { c.yaw = y0 + t * Math.PI * 4; }, U.io); c.yaw = y0; await wait(.3 * k); } },
    dip: { d: 2.3, async f(k) { const [x, z] = spot(2.5); Cam.to('follow'); await go(x, z, .7 * k); Cam.to('near', 2.4); const i = Phys.top(c.x, c.z), y = i < 0 ? 3.6 : eggY(i) + .55; await yto(y, .6 * k, U.in2); Snd.gasp(); say('dip', 1 * k); await fin(.2, .2 * k); await yto(M.REST, .6 * k); await fin(.95, .2 * k); } },
    miss: { d: 5, async f(k) { say('final', 1.2 * k); tense(1); const i = await aim(1.0 * k, 3); Cam.to('near', 2.4); if (i < 0) return tense(0); await yto(eggY(i), 1.05 * k, U.io); await pinch(.4 * k); Cam.to('lift'); await yto(c.y + 1.15, .75 * k); Snd.slip(); say('miss', 1.3 * k); await letGo(.35 * k); tense(0); Cam.shake = .45; await yto(M.REST, .8 * k); await wait(.65 * k); } },
    slip: { d: 6.6, async f(k) { say('final', 1.2 * k); tense(1); const i = await aim(1.0 * k, 3); Cam.to('near', 2.4); if (i < 0) return tense(0); await yto(eggY(i), 1.05 * k, U.io); await pinch(.4 * k); say('grab', 1 * k); Cam.to('lift'); await yto(M.REST, 1.1 * k); UI.call(U.pick(LINES.hold), 1 * k); Cam.to('follow'); c.wob = 1.6; await go(U.r(-4.6, -2.6), 1.2, 1.35 * k); c.drop = -.12; Snd.rattle(); await wait(.45 * k); Snd.slip(); say('slip', 1.5 * k); await letGo(.35 * k); tense(0); Cam.shake = .6; await wait(.9 * k); } }
  };
  /* ไฟกับเพลงลุ้นเปิดทุกครั้งที่ลงคีบ ทั้งรอบหลอกและรอบจริง ไม่ให้ใบ้ว่าครั้งไหนติด */
  const tense = on => { if (S.state !== 'play' && S.state !== 'drop') return; M.bulbMode = on ? 'tense' : 'play'; Snd.music(on ? 'tense' : 'play'); };
  async function aim(d, far) { const [x, z] = spot(far), i = Phys.top(x, z); Cam.to('follow'); if (i < 0) { await go(x, z, d); return -1; } await go(Phys.P[i * 3], Phys.P[i * 3 + 2], d); return i; }
  async function pinch(d) { Snd.clamp(); Joy.push(); const i = nearest(); if (i >= 0) M.grab(i); await fin(shut(), d); return i; }
  async function letGo(d) { c.wob = 0; const i = M.release(); if (i >= 0) { Phys.V[i * 3] += U.r(-1.5, 1.5); } await fin(.95, d); }

  /* เลือกจังหวะให้รวมเวลาได้พอดี: เวลาน้อย = คีบเลย เวลามาก = หลอกหลายรอบ และเก็บ "หลุดกลางทาง" ไว้ใกล้ตอนจบ */
  const FINAL = 6.9;
  S.plan = function (T) {
    let left = T - FINAL, last = '', out = [], fall = 0; const maxFall = left < 8 ? 0 : 1 + Math.floor((left - 8) / 13), end = left >= 8.5 ? 'slip' : left >= 6 ? 'miss' : ''; if (end) left -= BEAT[end].d;
    while (left > .9) { const o = ['roam', 'roam', 'stare', 'spin', 'dip', 'dip', 'miss', 'slip'].filter(b => b !== last && BEAT[b].d <= left + .45 && !((b === 'miss' || b === 'slip') && fall >= maxFall - 1)); if (!o.length) break; const b = U.pick(o); if (b === 'miss' || b === 'slip') fall++; out.push(b); left -= BEAT[b].d; last = b; }
    if (end) out.push(end); const sum = out.reduce((a, b) => a + BEAT[b].d, 0) + FINAL; return { beats: out, k: T / sum };
  };

  S.go = async function (how) {
    if (S.state !== 'idle') return false; const L = DB.left(); if (!L.length) { UI.noNames(); return false; }
    const win = L[U.rand(L.length)];   // ตัดสินชื่อตรงนี้ด้วยตัวสุ่มที่ทุกคนมีโอกาสเท่ากัน การคีบเป็นการแสดง
    if (Eggs.n() < Math.min(20, L.length)) S.refill('now');
    S.win = win; S.mode = how || DB.set.mode; S.speed = 1; S.el = 0; S.total = DB.set.secs; S.landed = null; pending = win; Snd.press(); UI.mode('play'); M.bulbMode = 'play'; Snd.music('play'); c.open = .95; c.wob = 0;
    if (S.mode === 'manual') { S.state = 'manual'; Cam.to('player', 3.2); UI.call('โยกแล้วกดคีบ! ถ้าช้าไป ตู้จะคีบให้เองนะ', 2.8); if (await new Promise(r => { S._drop = r; }) === 'x') return abort(); S.state = 'drop'; UI.mode('drop'); Joy.push(); await wait(.12); await final(1, true); }
    else { S.state = 'play'; const p = S.plan(S.total); S.last = p; for (const b of p.beats) { if (S.speed > 1) break; await BEAT[b].f(p.k); } await final(p.k, false); }
    return true;
  };
  function abort() { S.state = 'closing'; UI.mode('idle'); M.bulbMode = 'idle'; Snd.music('idle'); Cam.to('full', 2.8); go(0, 0, .8).then(() => { S.state = 'idle'; UI.sync(); }); return false; }
  S.cancel = () => { if (S.state === 'manual' && S._drop) { const r = S._drop; S._drop = null; S.ctl.x = S.ctl.z = 0; cx = cz = 0; r('x'); } };
  async function final(k, here) {
    let i; M.bulbMode = 'tense'; Snd.music('tense');
    if (here) { i = Phys.top(c.x, c.z, 1.1); if (i >= 0) await go(Phys.P[i * 3], Phys.P[i * 3 + 2], .45); } else { say('final', 1.2 * k); i = await aim(1.1 * k, 3.4); }
    if (i < 0) i = nearest(); Cam.to('near', 2.6); await yto(i >= 0 ? eggY(i) : 2.4, 1.2 * k, U.io); i = await pinch(.45 * k); eggI = i; say('grab', 1.1 * k); Cam.to('lift'); await yto(M.REST, 1.25 * k);
    Cam.to('chute', 1.7); c.wob = 1.2; const d = 1.6 * k; say('hold', 1.2 * k); await Promise.all([go(M.CH.x, M.CH.z, d), (async () => { await wait(d * .42); c.drop = -.13; Snd.rattle(); Snd.heart(); await wait(d * .3); c.drop = 0; })()]); await wait(.35 * k); c.wob = 0;
    /* ปล่อยลงช่อง */
    M.held = -1; Eggs.force = true; Phys.V.fill(0, i * 3, i * 3 + 3); Snd.clamp(); fin(.95, .25); const P = Phys.P, a = i * 3, y0 = P[a + 1], x0 = P[a], z0 = P[a + 2]; await tw(.62, t => { P[a] = U.lerp(x0, M.CH.x, Math.min(1, t * 2)); P[a + 2] = U.lerp(z0, M.CH.z, Math.min(1, t * 2)); P[a + 1] = y0 - (y0 + 1.4) * t; Phys.spin(i, .03, .01, .02); }, U.in2);
    Phys.remove(i); Eggs.hide(i); Eggs.force = false; Snd.chute(); say('drop', .9); Cam.to('door', 4.2); await wait(.32 * Math.min(1, k)); await open(i);
  }

  /* ---------- เวทีเปิดไข่ ---------- */
  async function open(i) {
    S.state = 'open'; S.speed = 1; UI.mode('open'); const door = M.door.userData, h = Eggs.hero, V3 = THREE.Vector3, Q = THREE.Quaternion; Snd.music('off');
    tw(.25, t => { door.a = t * 1.45; M.doorGlow.material.opacity = t * .5; }); Eggs.heroFrom(i, new V3(M.CH.x, -1.72, 4.9)); Snd.whoosh(.5); await wait(.22);
    M.cam.updateMatrixWorld(true); h.position.set(M.CH.x, -1.72, 5.4); M.cam.worldToLocal(h.position); Cam.to('stage', 3); const p0 = h.position.clone(), q0 = h.quaternion.clone(), q1 = new Q(), r0 = Phys.R, sp = new Q(), ax = new V3(.3, 1, .2).normalize(), end = new V3(0, -.15, -9);
    await tw(1.05, t => { h.position.lerpVectors(p0, end, t); h.position.y += Math.sin(t * Math.PI) * 1.5; h.scale.setScalar(U.lerp(r0, 1.22, t)); sp.setFromAxisAngle(ax, (1 - t) * 9); h.quaternion.copy(q0).slerp(q1, U.sm(t)).multiply(sp); Eggs.set('dim', t * .8); Eggs.set('rays', t * .35); }, U.sm);
    tw(.4, t => { door.a = (1 - t) * 1.45; M.doorGlow.material.opacity = (1 - t) * .5; }); Cam.shake = .3; Snd.clack(12); UI.call('ใครกันนะ', 9);
    for (let s = 0; s < 3; s++) { await wait(.42 - s * .06); Snd.heart(.8 + s * .2); Snd.rattle(); Cam.shake = .22 + s * .14; const A = .09 + s * .07; await tw(.42, t => { const w = Math.sin(t * Math.PI); h.rotation.set(0, 0, Math.sin(t * Math.PI * 6) * A * w); h.scale.setScalar(1.22 + w * .05 * (s + 1)); h.position.y = -.15 + Math.abs(Math.sin(t * Math.PI * 3)) * .1 * (s + 1); Eggs.set('crack', (s + t) / 3 * .8); Eggs.set('rays', .35 + (s + t) * .12); }, t => t); }
    Snd.roll(.95); UI.call('', 0); await tw(.95, t => { const w = .02 + t * .06; h.rotation.set(0, 0, Math.sin(t * 70) * w); h.position.x = Math.sin(t * 90) * w * .5; h.scale.setScalar(1.22 + t * .14); Eggs.set('crack', .8 + t * .4); Eggs.set('rays', .7 + t * .5); Eggs.set('orb', t * t * .9); }, t => t);
    /* แตก! */
    h.position.set(0, -.15, -9); h.rotation.set(0, 0, 0); Snd.crack(); Snd.boom(); Cam.shake = 1; Gfx.fx.flash = .85; M.bulbMode = 'win'; Eggs.set('crack', 0); Eggs.confetti(260, 0, 0, 1.15); S.state = 'show'; record(); UI.reveal(S.win); setTimeout(() => Snd.win(), 160);
    tw(1.25, t => { const a = Eggs.top, b = Eggs.bot; a.position.set(t * 1.1, t * 3.4, -t * 1.5); a.rotation.set(-t * 2.4, t * 1.5, -t * 1.7); b.position.set(-t * .5, -t * 3.2, -t * 1); b.rotation.set(t * .9, 0, t * .8); if (t >= 1) h.visible = false; }, U.out);
    tw(1.1, t => Eggs.set('orb', (1 - t) * 1.7)); tw(.8, t => { Eggs.set('rays', 1.2 - t * .35); Eggs.set('dim', .8 + t * .04); }); await wait(.55); Eggs.confetti(110, -3.4, -1.6, .9); Eggs.confetti(110, 3.4, -1.6, .9); await wait(.9); Snd.music('idle'); Eggs.confetti(120, 0, 2.4, .8);
  }
  function record() { const r = DB.room(), w = S.win; if (DB.set.remove) { r.out.push(w.i); DB.saveRooms(); } const h = { t: Date.now(), room: r.name, rid: r.id, i: w.i, p: w.p, f: w.f, l: w.l }; if (w.no) h.no = w.no; S.histRef = h; DB.addHist(h); pending = null; UI.sync(); }

  /* จบรอบ: back = ใส่ไข่คืนตู้ (เช่น นักเรียนไม่มา) */
  S.close = async function (back) {
    if (S.state !== 'show') return; S.state = 'closing'; if (back) { const r = DB.room(); r.out = r.out.filter(x => x !== S.win.i); DB.saveRooms(); if (S.histRef) { S.histRef.back = 1; DB.saveHist(); } UI.sync(); }
    UI.mode('idle'); UI.hideReveal(); M.bulbMode = 'idle'; Snd.music('idle'); Cam.to('full', 2.6); const r0 = .85; await tw(.45, t => { Eggs.set('dim', .84 * (1 - t)); Eggs.set('rays', r0 * (1 - t)); }); Eggs.set('dim', 0); Eggs.set('rays', 0); Eggs.hero.visible = false;
    if ((back || !DB.set.remove) && eggI >= 0) { Phys.place(eggI, U.r(-3, 4), 8.6, U.r(-1, 1), -3); } go(0, 0, .8); await wait(.15); S.state = 'idle'; UI.sync();
    if (!DB.left().length) UI.allDone();
  };
  S.next = async function () { if (S.state !== 'show') return; await S.close(false); if (DB.left().length) S.go(); };
  S.skip = () => { if (S.state === 'play' || S.state === 'drop') S.speed = 7; };

  /* จำนวนไข่ในตู้: 1 ใบต่อ 1 คน (สูงสุด 1,000 ใบ ถ้ารายชื่อเกินนี้ผู้โชคดีก็ยังสุ่มจากทุกคน เพียงแต่ในตู้เห็นไข่ 1,000 ใบ) ถ้ารายชื่อน้อยกว่า 120 เติมให้เต็มตู้สวย ๆ ตัวเลขคนที่เหลือดูจากแผงหน้าตู้ */
  S.eggsFor = () => { const n = DB.room().rows.length, l = DB.left().length; return n >= 120 ? U.clamp(l, 1, Phys.MAX) : 120 - (n - l); };
  S.refill = how => { Eggs.fill(S.eggsFor(), how); if (how === 'pour') Snd.pour(); };

  /* ---------- นักเรียนบังคับเอง ---------- */
  function manual(dt) { const k = 1 - Math.exp(-dt * 7), L = Phys.BX - .9 * c.s; cx += (S.ctl.x * 4.3 - cx) * k; cz += (S.ctl.z * 2.9 - cz) * k; c.x = U.clamp(c.x + cx * dt, -5.1, L); c.z = U.clamp(c.z + cz * dt, -2, 2); if (S.el >= S.total) S.drop(); }
  S.drop = () => { if (S.state === 'manual' && S._drop) { cx = cz = 0; S.ctl.x = S.ctl.z = 0; const r = S._drop; S._drop = null; r(); } };
  return S;
})();

/* หน้าจอควบคุม: แผงหน้าตู้ ป้ายชื่อผู้ได้ รายชื่อ (วางจาก Excel) ประวัติ ตั้งค่า */
const UI = (() => {
  const S = {}, $ = U.$, esc = U.esc, H = document.documentElement; let toT, callT, openBox = null;
  const IC = {
    list: 'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01', hist: 'M3.5 12a8.5 8.5 0 1 0 2.6-6.1M3.5 4v4.5H8M12 7.5V12l3.2 2', gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 7a2 2 0 1 0 0-.01M9 17a2 2 0 1 0 0-.01', on: 'M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', off: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', exit: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5', x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14', trash: 'M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13M10.500 11v5.500M13.500 11v5.500', paste: 'M8 5H5.500v15h13V5H16M9 3.500h6v3.500H9zM9 12h6M9 15.500h6', back: 'M9 7L4 12l5 5M4 12h11a5 5 0 0 1 0 10h-2', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', down: 'M12 4v11M7 11l5 5 5-5M5 20h14', img: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9.500h.01'
  };
  const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
  const STEP = [5, 8, 10, 15, 20, 30, 45, 60, 90, 120, 180, 300], secT = (s, h) => { const m = s >= 60 && s % 60 === 0, n = m ? s / 60 : s, u = m ? 'นาที' : 'วินาที'; return h ? n + ' <i>' + u + '</i>' : n + ' ' + u; };

  S.init = function () {
    $('#app').innerHTML = `
      <div id="bar">
        <button id="room" title="เปลี่ยนห้องหรือแก้รายชื่อ"><small>ห้อง</small><b></b><span></span></button>
        <button id="go"><b>เริ่มคีบ!</b><small>กด Spacebar</small></button>
        <div id="sec"><small>เวลาลุ้น</small><div><button data-s="-1" aria-label="ลดเวลา">−</button><b></b><button data-s="1" aria-label="เพิ่มเวลา">+</button></div><button id="md"></button></div>
        <nav id="nav"><button data-a="names">${ic('list')}<span>รายชื่อ</span></button><button data-a="hist">${ic('hist')}<span>ประวัติ</span></button><button data-a="set">${ic('gear')}<span>ตั้งค่า</span></button><button data-a="mute"></button><button data-a="fs"></button></nav>
      </div>
      <div id="clock"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle id="ck" cx="50" cy="50" r="44" pathLength="100"/></svg><b></b><small>วินาที</small></div>
      <div id="call"></div>
      <button id="skip">ข้ามไปเปิดไข่</button>
      <div id="hint"><span><i class="t-off">ลากคันโยก หรือกดลูกศร</i><i class="t-on">ใช้นิ้วโยกคันโยก</i></span><span><i class="t-off">Spacebar = คีบ</i><i class="t-on">แตะปุ่มเขียว = คีบ</i></span><button id="stop">ยกเลิก</button></div>
      <div id="tip">ใช้นิ้วหรือเมาส์โยกเองได้เลย</div>
      <div id="rev"><div class="rv-n"></div><div class="rv-p"><img src="art/plate_name.webp" alt=""><div class="rv-t"><div></div></div></div><div class="rv-b"><button class="btn hot" data-r="next">คีบคนต่อไป</button><button class="btn" data-r="back">${ic('back')}ไม่อยู่ ใส่ไข่คืนตู้</button><button class="btn" data-r="home">กลับหน้าตู้</button></div></div>
      <div id="turn"><b>หมุนจอเป็นแนวนอน</b><span>ตู้คีบไข่ออกแบบให้เต็มจอทีวีแนวนอน</span></div>
      <div id="toast"></div>`;
    $('#go').onclick = () => start(); $('#room').onclick = () => { Snd.click(); S.names(); };
    $('#sec').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; Snd.click(); const d = +b.dataset.s, c = DB.set.secs; DB.set.secs = d > 0 ? (STEP.find(x => x > c) || 300) : ([...STEP].reverse().find(x => x < c) || 5); DB.saveSet(); S.sync(); };
    $('#md').onclick = () => { Snd.click(); DB.set.mode = DB.set.mode === 'auto' ? 'manual' : 'auto'; DB.saveSet(); S.sync(); S.toast(DB.set.mode === 'auto' ? 'ตู้คีบเองอัตโนมัติ ลุ้นตามเวลาที่ตั้ง' : 'ให้นักเรียนจับคันโยกบังคับกรงเล็บเอง ตามเวลาที่ตั้ง'); };
    $('#nav').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; Snd.unlock(); Snd.click(); ({ names: S.names, hist: S.hist, set: S.settings, mute: mute, fs: S.fs })[b.dataset.a](); };
    $('#skip').onclick = () => Show.skip(); $('#stop').onclick = () => { Snd.click(); Show.cancel(); };
    $('#rev').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; Snd.click(); const r = b.dataset.r; r === 'next' ? Show.next() : Show.close(r === 'back'); };
    keys(); addEventListener('pointerdown', () => Snd.unlock()); addEventListener('resize', seeFull); addEventListener('fullscreenchange', seeFull); addEventListener('fullscreenchange', S.sync); addEventListener('webkitfullscreenchange', S.sync);
    document.addEventListener('ec-full', () => S.toast('พื้นที่เก็บข้อมูลของเบราว์เซอร์เต็ม บันทึกไม่ได้')); document.addEventListener('paste', onPaste);
    S.mode('idle'); S.sync();
  };
  S.start = start; S.act = () => { const st = Show.state; if (st === 'idle') { if (!S.isOpen()) { Joy.push(); start(); } } else if (st === 'manual') Show.drop(); else if (st === 'show') Show.next(); };
  function start(how) { how = how === 'manual' ? how : ''; Snd.unlock(); if (openBox) return; if (!DB.room().rows.length) { Snd.click(); S.names(); return; } if (!DB.left().length) { S.allDone(); return; } Show.go(how); }
  function mute() { const s = DB.set, off = s.music || s.sfx; if (off) { s._m = s.music; s._s = s.sfx; s.music = s.sfx = false; } else { s.music = s._m !== false; s.sfx = s._s !== false; if (!s.music && !s.sfx) s.sfx = true; } DB.saveSet(); Snd.apply(); S.sync(); }

  /* ---------- เต็มจอ ---------- */
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  S.fs = function () { const r = H.requestFullscreen || H.webkitRequestFullscreen, no = () => S.toast('เบราว์เซอร์นี้เข้าเต็มจอเองไม่ได้ ให้กดปุ่ม F11 ที่แป้นพิมพ์'); if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else if (r) { try { const p = r.call(H); if (p && p.catch) p.catch(no); } catch (e) { no(); } } else no(); };

  /* ---------- หน้าต้อนรับ: ชวนเปิดเต็มจอทุกครั้งที่เข้า (เบราว์เซอร์บังคับให้ผู้ใช้กดเอง) ---------- */
  const isFull = () => !!fsEl() || navigator.standalone === true || matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches; let wel = null;
  S.welcome = function () {
    if (wel || isFull()) return; const can = !!(H.requestFullscreen || H.webkitRequestFullscreen) && document.fullscreenEnabled !== false && document.webkitFullscreenEnabled !== false;
    wel = document.createElement('div'); wel.id = 'wel'; wel.setAttribute('role', 'dialog'); wel.setAttribute('aria-label', 'แนะนำให้เปิดเต็มจอ');
    wel.innerHTML = `<div><h2>เปิดเต็มจอก่อนเริ่มคีบ</h2><p>ตู้จะใหญ่เต็มทีวี นักเรียนหลังห้องอ่านชื่อได้ชัด</p>${can ? `<button id="wfs">${ic('full')}<b>เปิดเต็มจอ</b></button><small class="t-off">หรือกด Enter ที่แป้นพิมพ์</small>` : '<p class="k">กดปุ่ม <kbd>F11</kbd> ที่แป้นพิมพ์</p>'}<button id="wno">${can ? 'ใช้ขนาดหน้าต่างนี้' : 'เข้าใช้งาน'}</button></div>`;
    document.body.append(wel); H.classList.add('wel'); wel.onclick = e => { const b = e.target.closest('button'); if (!b) return; Snd.unlock(); Snd.click(); S.bye(b.id === 'wfs'); };
  };
  S.bye = full => { if (!wel) return; const w = wel; wel = null; H.classList.remove('wel'); w.classList.add('off'); setTimeout(() => w.remove(), 350); if (full && !fsEl()) S.fs(); };
  const seeFull = () => { if (wel && isFull()) S.bye(); };

  /* ---------- แผงหน้าตู้ ---------- */
  S.sync = function () {
    const r = DB.room(), l = DB.left().length, n = r.rows.length, s = DB.set; $('#room b').textContent = r.name; $('#room span').innerHTML = n ? `เหลือ <em>${l.toLocaleString()}</em> จาก ${n.toLocaleString()} คน` : 'แตะเพื่อใส่รายชื่อ'; $('#room span').style.fontSize = n >= 1000 ? 'calc(var(--u)*1.2)' : ''; H.classList.toggle('empty', !n); H.classList.toggle('tip', !!n && !DB.get('joy', 0)); tipPos();
    $('#go b').textContent = n ? 'เริ่มคีบ!' : 'ใส่รายชื่อ'; $('#go small').textContent = n ? 'กด Spacebar' : 'วางจาก Excel ได้'; $('#sec b').innerHTML = secT(s.secs, 1); $('#md').textContent = s.mode === 'auto' ? 'ตู้คีบเอง' : 'บังคับด้วยคันโยก';
    const on = s.music || s.sfx, f = !!fsEl(); $('[data-a=mute]').innerHTML = ic(on ? 'on' : 'off') + `<span>${on ? 'เสียง' : 'ปิดเสียง'}</span>`; $('[data-a=fs]').innerHTML = ic(f ? 'exit' : 'full') + `<span>${f ? 'ย่อจอ' : 'เต็มจอ'}</span>`; $('[data-a=fs]').classList.toggle('hot', !f);
  };
  S.mode = m => { H.dataset.mode = m; if (m !== 'play' && m !== 'drop') S.call('', 0); if (m === 'play') H.dataset.ctl = Show.mode; };
  const tipPos = S.tipPos = () => { if (Show.state !== 'idle' || !M.cam) return; const b = Joy.ball(), t = $('#tip'), r = $('#app').getBoundingClientRect(); t.style.left = b[0] - r.left + 'px'; t.style.top = b[1] - r.top + 'px'; };
  /* ไม่แสดงเวลาที่เหลือระหว่างคีบ (ทั้งวงนาฬิกาและเสียงติ๊ก) เพราะคนดูจะเดาได้ว่ารอบไหนคีบไม่ติด 25 ธ.ค. 2569 */
  S.time = function () { };
  S.call = function (t, d) { const e = $('#call'); clearTimeout(callT); if (!t) { e.className = ''; return; } e.innerHTML = '<span></span>'; e.firstChild.textContent = t; e.className = ''; void e.offsetWidth; e.className = 'on'; if (d) callT = setTimeout(() => { e.className = ''; }, Math.max(600, d * 1000 / Math.max(1, Show.speed))); };
  S.toast = t => { const e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(toT); toT = setTimeout(() => { e.className = ''; }, 2600); };
  S.noNames = () => S.names();
  S.allDone = async () => { if (await S.ask('ครบทุกคนแล้ว', 'ไข่ของห้อง ' + DB.room().name + ' ถูกคีบครบทุกคนแล้ว เริ่มรอบใหม่โดยใส่ชื่อทุกคนกลับลงตู้ไหม', 'เริ่มรอบใหม่', 'ยังก่อน')) S.reset(); };
  S.reset = function () { DB.room().out = []; DB.room().t0 = Date.now(); DB.saveRooms(); S.sync(); Show.refill('pour'); S.toast('ใส่ไข่ครบทุกคนแล้ว'); };

  /* ---------- ป้ายชื่อผู้ได้ ---------- */
  function fit(el, w, h) { let lo = 8, hi = h; for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; el.style.fontSize = m + 'px'; if (el.offsetWidth <= w && el.offsetHeight <= h) lo = m; else hi = m; } el.style.fontSize = Math.floor(lo) + 'px'; }
  let cur = null; function layName() { if (!cur) return; const b = $('.rv-t'); fit($('.rv-t div'), b.clientWidth * .95, b.clientHeight * .87); }
  S.reveal = function (w) {
    cur = w; const p = DB.set.prefix ? w.p : '', a = ART.plate_name, t = $('.rv-t'); if (a) { t.style.left = a.x * 100 + '%'; t.style.top = a.y * 100 + '%'; t.style.width = a.w * 100 + '%'; t.style.height = a.h * 100 + '%'; $('.rv-p').style.aspectRatio = a.ar; }
    $('.rv-t div').innerHTML = `<b>${esc(p + w.f)}</b>${w.l ? `<span>${esc(w.l)}</span>` : ''}`; const l = DB.left().length; $('.rv-n').textContent = 'ผู้โชคดีคนที่ ' + DB.hist.filter(h => h.rid === DB.cur && !h.back && h.t >= (DB.room().t0 || 0)).length + ' · ' + DB.room().name; $('[data-r=next]').textContent = l ? 'คีบคนต่อไป' : 'ครบทุกคนแล้ว'; H.classList.add('rev'); layName(); document.fonts.ready.then(layName);
  };
  S.hideReveal = () => { H.classList.remove('rev'); cur = null; };
  addEventListener('resize', () => setTimeout(layName, 60));

  /* ---------- หน้าต่าง ---------- */
  function box(cls, title, html, onClose) {
    closeBox(); const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="box ${cls}"><header><h2>${title}</h2><button class="x" aria-label="ปิด">${ic('x')}</button></header><div class="body">${html}</div></div>`; $('#app').appendChild(m);
    m.close = () => { m.remove(); if (openBox === m) openBox = null; onClose && onClose(); }; m.addEventListener('pointerdown', e => { if (e.target === m) m._bg = 1; }); m.addEventListener('click', e => { if (e.target.closest('.x') || (e.target === m && m._bg)) { Snd.click(); m.close(); } m._bg = 0; }); openBox = m; return m;
  }
  const closeBox = () => { if (openBox) openBox.close(); };
  S.isOpen = () => !!openBox || !!wel || !!$('.ask');
  /* ถามยืนยันในหน้าเดียวกัน (กล่องของเบราว์เซอร์ทำให้หลุดเต็มจอ) */
  S.ask = (t, d, yes, no = 'ยกเลิก', danger) => new Promise(r => { const m = document.createElement('div'); m.className = 'modal ask'; m.innerHTML = `<div class="box sm"><header><h2>${esc(t)}</h2></header><div class="body"><p>${esc(d)}</p><div class="row end"><button class="btn" data-n>${esc(no)}</button><button class="btn ${danger ? 'red' : 'hot'}" data-y>${esc(yes)}</button></div></div></div>`; const end = v => { m.remove(); Snd.click(); r(v); }; m.addEventListener('click', e => { if (e.target.closest('[data-y]')) end(true); else if (e.target.closest('[data-n]') || e.target === m) end(false); }); m._end = end; $('#app').appendChild(m); $('[data-y]', m).focus(); });

  /* ---------- รายชื่อ ---------- */
  const PO = 'contenteditable="' + (() => { const d = document.createElement('div'); try { d.contentEditable = 'plaintext-only'; return d.contentEditable === 'plaintext-only' ? 'plaintext-only' : 'true'; } catch (e) { return 'true'; } })() + '"';
  let nm = null, changed = false;
  S.names = function () {
    if (Show.state !== 'idle') return; changed = false;
    nm = box('names', 'รายชื่อนักเรียน', '<aside></aside><section></section>', () => { nm = null; if (changed) { S.sync(); Show.refill('pour'); } }); drawNames();
    nm.addEventListener('click', namesClick); nm.addEventListener('input', e => { const td = e.target.closest('td[data-k]'); if (td) { const r = DB.room().rows.find(x => x.i === td.parentNode.dataset.i); if (r) { r[td.dataset.k] = Names.clean(td.textContent); changed = true; soon(); } } if (e.target.id === 'rn') { DB.room().name = e.target.value.trim() || 'ห้อง'; $('.rm.on b', nm).textContent = DB.room().name; soon(); S.sync(); } });
    nm.addEventListener('keydown', e => { const td = e.target.closest && e.target.closest('td[data-k]'); if (!td) return; if (e.key === 'Enter') { e.preventDefault(); const nx = td.parentNode.nextElementSibling; if (nx) $(`td[data-k=${td.dataset.k}]`, nx).focus(); else addRow(td.dataset.k); } });
  };
  let sv; const soon = () => { clearTimeout(sv); sv = setTimeout(() => { DB.saveRooms(); S.sync(); }, 250); };
  function drawNames() {
    if (!nm) return; const r = DB.room(), old = DB.oldRooms().filter(o => !DB.rooms.some(x => x.name === o.name && x.rows.length));
    $('aside', nm).innerHTML = '<div class="rms">' + DB.rooms.map(x => `<button class="rm${x === r ? ' on' : ''}" data-room="${x.id}"><b>${esc(x.name)}</b><small>${x.rows.length.toLocaleString()} คน</small></button>`).join('') + `</div><button class="btn wide" data-n="room">${ic('plus')}เพิ่มห้อง</button>${old.length ? `<button class="btn wide" data-n="old">ดึงจากเครื่องมือสุ่มชื่อเดิม (${old.length} ห้อง)</button>` : ''}<p class="note">รายชื่อเก็บไว้ในเครื่องนี้เท่านั้น ไม่ส่งขึ้นอินเทอร์เน็ต</p>`;
    const n = r.rows.length, out = new Set(r.out), sec = $('section', nm);
    sec.innerHTML = `<div class="row"><label class="fld">ชื่อห้อง<input id="rn" maxlength="40" value="${esc(r.name)}"></label><span class="sp"></span><b class="cnt">${n ? `รวม ${n.toLocaleString()} คน · อยู่ในตู้ ${DB.left().length.toLocaleString()} · คีบแล้ว ${(n - DB.left().length).toLocaleString()}` : ''}</b></div>
      <div class="row tools"><button class="btn hot" data-n="paste">${ic('paste')}วางจาก Excel</button><button class="btn" data-n="add">${ic('plus')}เพิ่มทีละคน</button><button class="btn" data-n="num">ใช้เลขที่แทนชื่อ</button><span class="sp"></span>${r.out.length ? `<button class="btn" data-n="reset">${ic('back')}ใส่ไข่คืนครบทุกคน</button>` : ''}${n ? '<button class="btn" data-n="clear">ล้างรายชื่อ</button>' : ''}${DB.rooms.length > 1 ? '<button class="btn" data-n="del">ลบห้องนี้</button>' : ''}</div>
      ${n ? `<div class="tbl"><table><thead><tr><th>ที่</th><th>คำนำหน้า</th><th>ชื่อ</th><th>สกุล</th><th>ไข่</th><th></th></tr></thead><tbody>${r.rows.map((x, i) => row(x, i, out)).join('')}</tbody></table></div>`
        : `<button class="zone" data-n="paste">${ic('paste')}<b>คัดลอกรายชื่อจาก Excel แล้วกด Ctrl + V ตรงนี้ได้เลย</b><span>แยกช่อง คำนำหน้า · ชื่อ · สกุล ให้เอง มีเลขที่หรือรหัสนักเรียนติดมาก็ได้ รองรับ 3,000 คนต่อห้อง</span></button>`}`;
  }
  const row = (x, i, out) => `<tr data-i="${x.i}"><td>${i + 1}</td><td data-k="p" ${PO}>${esc(x.p)}</td><td data-k="f" ${PO}>${esc(x.f)}</td><td data-k="l" ${PO}>${esc(x.l)}</td><td><button class="st${out.has(x.i) ? ' off' : ''}" data-n="tog">${out.has(x.i) ? 'คีบแล้ว' : 'อยู่ในตู้'}</button></td><td><button class="ico" data-n="rm" aria-label="ลบชื่อนี้">${ic('trash')}</button></td></tr>`;
  function addRow(k = 'p') { const r = DB.room(); if (r.rows.length >= DB.MAXN) { S.toast(`ห้องนี้เต็มแล้ว ใส่ได้สูงสุด ${DB.MAXN.toLocaleString()} คน`); return; } const x = { i: DB.uid(), p: '', f: '', l: '' }; r.rows.push(x); changed = true; if (r.rows.length === 1) drawNames(); else $('tbody', nm).insertAdjacentHTML('beforeend', row(x, r.rows.length - 1, new Set())); const t = $(`tr[data-i="${x.i}"] td[data-k=${k}]`, nm); t.focus(); t.scrollIntoView({ block: 'nearest' }); soon(); }
  async function namesClick(e) {
    const rb = e.target.closest('[data-room]'); if (rb) { Snd.click(); tidy(); if (rb.dataset.room !== DB.cur) { DB.cur = rb.dataset.room; changed = true; DB.saveRooms(); S.sync(); drawNames(); } return; }
    const b = e.target.closest('[data-n]'); if (!b) return; const a = b.dataset.n, r = DB.room(), tr = b.closest('tr'); if (a !== 'paste') Snd.click();
    if (a === 'room') { tidy(); const id = 'r' + DB.uid(); DB.rooms.push({ id, name: 'ห้อง ' + (DB.rooms.length + 1), rows: [], out: [] }); DB.cur = id; changed = true; DB.saveRooms(); drawNames(); const i = $('#rn', nm); i.focus(); i.select(); }
    else if (a === 'old') { DB.oldRooms().filter(o => !DB.rooms.some(x => x.name === o.name && x.rows.length)).forEach(o => DB.rooms.push({ id: 'r' + DB.uid(), name: o.name, rows: o.names.slice(0, DB.MAXN).map(s => ({ i: DB.uid(), ...Names.fromFull(s) })), out: [] })); if (!DB.room().rows.length) { DB.rooms = DB.rooms.filter(x => x.rows.length); DB.cur = DB.rooms[0].id; } changed = true; DB.saveRooms(); S.sync(); drawNames(); S.toast('ดึงรายชื่อมาแล้ว'); }
    else if (a === 'paste') { Snd.click(); try { const t = await navigator.clipboard.readText(); if (t && t.trim()) return preview(t); S.toast('ยังไม่ได้คัดลอกอะไรไว้ ไปเลือกรายชื่อใน Excel แล้วกด Ctrl + C ก่อน'); } catch (er) { preview(''); } }
    else if (a === 'add') addRow();
    else if (a === 'num') numDlg();
    else if (a === 'reset') { S.sync(); r.out = []; r.t0 = Date.now(); changed = true; DB.saveRooms(); drawNames(); S.sync(); }
    else if (a === 'clear') { if (await S.ask('ล้างรายชื่อ', `ลบรายชื่อทั้ง ${r.rows.length.toLocaleString()} คนของ ${r.name} ออกจากเครื่องนี้ (ประวัติการคีบยังอยู่)`, 'ล้างรายชื่อ', 'ยกเลิก', true)) { r.rows = []; r.out = []; changed = true; DB.saveRooms(); S.sync(); drawNames(); } }
    else if (a === 'del') { if (await S.ask('ลบห้องนี้', `ลบ ${r.name} และรายชื่อ ${r.rows.length.toLocaleString()} คน ออกจากเครื่องนี้ (ประวัติการคีบยังอยู่)`, 'ลบห้อง', 'ยกเลิก', true)) { DB.rooms = DB.rooms.filter(x => x !== r); DB.cur = DB.rooms[0].id; changed = true; DB.saveRooms(); S.sync(); drawNames(); } }
    else if (a === 'tog') { const i = tr.dataset.i, on = r.out.includes(i); r.out = on ? r.out.filter(x => x !== i) : [...r.out, i]; b.className = 'st' + (on ? '' : ' off'); b.textContent = on ? 'อยู่ในตู้' : 'คีบแล้ว'; changed = true; DB.saveRooms(); S.sync(); $('.cnt', nm).textContent = `รวม ${r.rows.length.toLocaleString()} คน · อยู่ในตู้ ${DB.left().length.toLocaleString()} · คีบแล้ว ${(r.rows.length - DB.left().length).toLocaleString()}`; }
    else if (a === 'rm') { r.rows = r.rows.filter(x => x.i !== tr.dataset.i); r.out = r.out.filter(x => x !== tr.dataset.i); changed = true; DB.saveRooms(); S.sync(); const top = $('.tbl', nm).scrollTop; drawNames(); if ($('.tbl', nm)) $('.tbl', nm).scrollTop = top; }
  }
  const tidy = () => { DB.rooms.forEach(r => { r.rows = r.rows.filter(x => x.f || x.l); }); };
  function numDlg() { const m = document.createElement('div'); m.className = 'modal ask'; m.innerHTML = '<div class="box sm"><header><h2>ใช้เลขที่แทนชื่อ</h2></header><div class="body"><div class="row"><label class="fld">เลขที่ 1 ถึง<input id="nn" type="number" min="2" max="3000" value="40"></label></div><p>ใช้แทนรายชื่อเดิมของห้องนี้</p><div class="row end"><button class="btn" data-no>ยกเลิก</button><button class="btn hot" data-ok>ใส่เลย</button></div></div></div>'; $('#app').appendChild(m); $('#nn', m).select(); m._end = () => m.remove(); m.addEventListener('click', e => { if (e.target.closest('[data-no]') || e.target === m) m.remove(); if (e.target.closest('[data-ok]')) { const n = U.clamp(Math.round(+$('#nn', m).value) || 40, 2, DB.MAXN); m.remove(); setRows(Array.from({ length: n }, (_, i) => ({ p: '', f: 'เลขที่ ' + (i + 1), l: '' })), false); } }); }
  function setRows(a, append) { const r = DB.room(), room = DB.MAXN - (append ? r.rows.length : 0), cut = a.length - Math.max(0, room); if (cut > 0) a = a.slice(0, Math.max(0, room)); const rows = a.map(o => ({ i: DB.uid(), ...o })); if (append) r.rows = r.rows.concat(rows); else { r.rows = rows; r.out = []; r.t0 = Date.now(); } changed = true; const ok = DB.saveRooms(); S.sync(); drawNames(); if (cut > 0) S.toast(`ใส่ได้สูงสุด ${DB.MAXN.toLocaleString()} คนต่อห้อง ตัดรายชื่อที่เกิน ${cut.toLocaleString()} คนออก`); else if (ok) S.toast(`ใส่รายชื่อแล้ว ${r.rows.length.toLocaleString()} คน`); }

  /* วางได้ทุกที่ในหน้ารายชื่อ และวางบนหน้าตู้ตรง ๆ ก็ได้ */
  function onPaste(e) {
    if (Show.state !== 'idle') return; const t = e.clipboardData && e.clipboardData.getData('text/plain'), el = e.target; if (!t) return; const cellish = el.closest && el.closest('td[data-k],input'), multi = /[\t\n]/.test(t.trim());
    if (el.id === 'pz') return; if (cellish && !multi) return; if ($('.ask') && !$('.pv')) return; if (openBox && !nm) return; e.preventDefault(); if (!nm) S.names(); preview(t);
  }
  const RL = { x: 'ไม่ใช้', no: 'เลขที่', p: 'คำนำหน้า', f: 'ชื่อ', l: 'สกุล', full: 'ชื่อและสกุล' };
  function preview(raw) {
    const old = $('.pv'); if (old) old.closest('.modal').remove(); const m = document.createElement('div'); m.className = 'modal ask'; $('#app').appendChild(m); m._end = () => m.remove(); let an = null;
    const draw = () => {
      an = raw.trim() ? Names.analyse(raw) : null; const has = DB.room().rows.length;
      m.innerHTML = `<div class="box pv"><header><h2>${an ? 'ตรวจรายชื่อที่วาง' : 'วางรายชื่อ'}</h2><button class="x" data-no aria-label="ปิด">${ic('x')}</button></header><div class="body">${an ? '<p class="pi"></p><div class="tbl"></div><div class="row end"><button class="btn" data-re>วางใหม่</button><span class="sp"></span>' + (has ? '<button class="btn" data-ap>ต่อท้ายรายชื่อเดิม</button><button class="btn hot" data-ok>แทนที่รายชื่อเดิม</button>' : '<button class="btn hot" data-ok>ใช้รายชื่อนี้</button>') + '</div>' : '<p>คลิกในช่องแล้วกด Ctrl + V หรือพิมพ์เองบรรทัดละ 1 คน</p><textarea id="pz" spellcheck="false" placeholder="เด็กชาย&#9;ต้นกล้า&#9;ใจดี&#10;เด็กหญิง&#9;น้ำใส&#9;รักเรียน"></textarea><div class="row end"><button class="btn" data-no>ยกเลิก</button><button class="btn hot" data-go>ตรวจรายชื่อ</button></div>'}</div></div>`;
      if (an) grid(); else { const z = $('#pz', m); z.focus(); z.addEventListener('paste', () => setTimeout(() => { raw = z.value; if (raw.trim()) draw(); }, 0)); }
    };
    const grid = () => {
      const rs = Names.build(an), seen = {}, dup = rs.filter(o => { const k = o.f + ' ' + o.l; return seen[k] ? true : (seen[k] = 1, false); }).length, nc = an.roles.length;
      $('.pi', m).innerHTML = rs.length ? `พบ <b>${rs.length.toLocaleString()}</b> คน ตัวอย่างชื่อที่จะขึ้นจอ: <b>${esc(Names.show(rs[0]))}</b>${dup ? ` · มีชื่อซ้ำ ${dup} คน (ใส่ให้ครบตามที่วาง)` : ''}${rs.length > DB.MAXN ? ` · <b class="warn">ห้องหนึ่งใส่ได้สูงสุด ${DB.MAXN.toLocaleString()} คน ส่วนที่เกินจะถูกตัดออก</b>` : ''}` : 'ยังไม่พบชื่อ ลองเลือกหัวตารางด้านล่างให้ตรงกับข้อมูล';
      $('.tbl', m).innerHTML = `<table><thead><tr>${an.roles.map((r, c) => `<th><select data-c="${c}">${Object.entries(RL).map(([k, v]) => `<option value="${k}"${k === r ? ' selected' : ''}>${v}</option>`).join('')}</select></th>`).join('')}</tr></thead><tbody>${an.grid.slice(an.start, an.start + 60).map(r => '<tr>' + Array.from({ length: nc }, (_, c) => `<td class="${an.roles[c] === 'x' ? 'dim' : ''}">${esc(r[c])}</td>`).join('') + '</tr>').join('')}</tbody></table>`; m.querySelectorAll('[data-ok],[data-ap]').forEach(b => { b.disabled = !rs.length; });
    };
    m.addEventListener('change', e => { const s = e.target.closest('[data-c]'); if (!s) return; const v = s.value, c = +s.dataset.c; if (v !== 'x') an.roles.forEach((r, i) => { if (r === v || (v === 'full' && 'fl'.includes(r)) || ('fl'.includes(v) && r === 'full')) an.roles[i] = 'x'; }); an.roles[c] = v; grid(); });
    m.addEventListener('click', e => { const q = s => e.target.closest(s); if (q('[data-no]') || e.target === m) { m.remove(); } else if (q('[data-re]')) { raw = ''; draw(); } else if (q('[data-go]')) { raw = $('#pz', m).value; if (raw.trim()) draw(); } else if (q('[data-ok]') || q('[data-ap]')) { const ap = !!q('[data-ap]'), rs = Names.build(an); m.remove(); setRows(rs, ap); } else return; Snd.click(); });
    draw();
  }

  /* ---------- ประวัติ (บันทึกเองทุกครั้งที่ไข่แตก) ---------- */
  const dt = t => new Date(t).toLocaleString('th-TH', { day: 'numeric', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  let hAll = false;
  S.hist = function () {
    if (Show.state !== 'idle') return; const m = box('hist', 'ประวัติการคีบ', '');
    const draw = () => { const a = DB.hist.filter(h => hAll || h.rid === DB.cur); $('.body', m).innerHTML = `<div class="row"><div class="seg"><button data-h="room" class="${hAll ? '' : 'on'}">${esc(DB.room().name)}</button><button data-h="all" class="${hAll ? 'on' : ''}">ทุกห้อง</button></div><b class="cnt">${a.length.toLocaleString()} ครั้ง</b><span class="sp"></span>${a.length ? `<button class="btn" data-h="copy">${ic('copy')}คัดลอกไปวาง Excel</button><button class="btn" data-h="csv">${ic('down')}ดาวน์โหลด CSV</button><button class="btn" data-h="clear">ล้างประวัติ</button>` : ''}</div>${a.length ? `<div class="tbl"><table><thead><tr><th>ครั้งที่</th><th>วันเวลา</th><th>ห้อง</th><th>ชื่อที่ได้</th><th></th></tr></thead><tbody>${a.map((h, i) => `<tr class="${h.back ? 'dim' : ''}"><td>${i + 1}</td><td>${dt(h.t)}</td><td>${esc(h.room)}</td><td>${esc(Names.show(h))}</td><td>${h.back ? 'ใส่ไข่คืนแล้ว' : ''}</td></tr>`).reverse().join('')}</tbody></table></div>` : '<div class="none">ยังไม่มีประวัติ คีบเมื่อไรระบบบันทึกให้เองในเครื่องนี้</div>'}`; };
    const rows = () => [['ครั้งที่', 'วันเวลา', 'ห้อง', 'เลขที่', 'คำนำหน้า', 'ชื่อ', 'สกุล', 'หมายเหตุ'], ...DB.hist.filter(h => hAll || h.rid === DB.cur).map((h, i) => [i + 1, dt(h.t), h.room, h.no || '', h.p, h.f, h.l, h.back ? 'ใส่ไข่คืน' : ''])];
    m.addEventListener('click', async e => {
      const b = e.target.closest('[data-h]'); if (!b) return; const a = b.dataset.h; Snd.click();
      if (a === 'room' || a === 'all') { hAll = a === 'all'; draw(); }
      if (a === 'copy') { const t = rows().map(r => r.join('\t')).join('\n'); try { await navigator.clipboard.writeText(t); S.toast('คัดลอกแล้ว ไปวางใน Excel ได้เลย'); } catch (er) { const x = document.createElement('textarea'); x.value = t; document.body.appendChild(x); x.select(); const ok = document.execCommand('copy'); x.remove(); S.toast(ok ? 'คัดลอกแล้ว ไปวางใน Excel ได้เลย' : 'เบราว์เซอร์ไม่ให้คัดลอก ลองดาวน์โหลด CSV แทน'); } }
      if (a === 'csv') { const q = s => /^[=+\-@]/.test(s) ? "'" + s : s, bl = new Blob(['\ufeff' + rows().map(r => r.map(c => '"' + q(String(c)).replace(/"/g, '""') + '"').join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }), l = document.createElement('a'); l.href = URL.createObjectURL(bl); l.download = 'ประวัติตู้คีบไข่.csv'; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 4000); }
      if (a === 'clear' && await S.ask('ล้างประวัติ', hAll ? 'ลบประวัติการคีบของทุกห้องออกจากเครื่องนี้ กู้คืนไม่ได้' : `ลบประวัติการคีบของ ${DB.room().name} ออกจากเครื่องนี้ กู้คืนไม่ได้`, 'ล้างประวัติ', 'ยกเลิก', true)) { DB.hist = hAll ? [] : DB.hist.filter(h => h.rid !== DB.cur); DB.saveHist(); draw(); }
    }); draw();
  };

  /* ---------- ตั้งค่า ---------- */
  S.settings = function () {
    if (Show.state !== 'idle') return; const s = DB.set, m = box('set', 'ตั้งค่าตู้คีบไข่', `
      <div class="col"><fieldset><legend>ป้ายหน้าตู้</legend><label class="fld grow">ชื่อตู้<input id="st" maxlength="60" value="${esc(s.title)}"></label><div class="lg"><div class="lp"></div><label class="btn">${ic('img')}เลือกโลโก้<input type="file" id="sl" accept="image/*" hidden></label><button class="btn" data-v="nologo">เอาโลโก้ออก</button></div></fieldset>
      <fieldset><legend>ธีมตู้</legend><div class="th">${THEMES.map(t => `<button data-theme="${t.id}" style="background-image:url(art/wall_${t.id}.webp)"><span>${t.name}</span></button>`).join('')}</div></fieldset></div>
      <div class="col"><fieldset><legend>การคีบ</legend><div class="ln"><span>เวลาลุ้นต่อครั้ง</span><div class="chips">${[5, 10, 15, 20, 30, 45, 60, 120].map(x => `<button data-sec="${x}">${secT(x)}</button>`).join('')}<label class="fld in">กำหนดเอง<input id="ss" type="number" min="5" max="600"> วินาที</label></div></div>
        <div class="ln"><span>วิธีคีบ</span><div class="seg"><button data-v="auto">ตู้คีบเอง</button><button data-v="manual">บังคับด้วยคันโยก</button></div></div>
        <div class="ln"><span>คนที่คีบแล้ว</span><div class="seg"><button data-v="rm1">เอาออกจากตู้ ไม่ซ้ำ</button><button data-v="rm0">ใส่กลับ มีสิทธิ์ซ้ำ</button></div></div>
        <div class="ln"><span>คำนำหน้าชื่อ</span><div class="seg"><button data-v="pf1">แสดง</button><button data-v="pf0">ไม่แสดง</button></div></div></fieldset>
      <fieldset><legend>ภาพและเสียง</legend><div class="ln"><span>ความละเอียดภาพ</span><div class="seg"><button data-g="auto">อัตโนมัติ</button><button data-g="3">สวยสุด</button><button data-g="2">กลาง</button><button data-g="1">ประหยัด</button><button data-g="0">ประหยัดสุด</button></div></div>
        <div class="ln"><span>เสียง</span><div class="seg"><button data-v="mu">เพลง</button><button data-v="sf">เสียงประกอบ</button></div><input type="range" id="sv" min="0" max="1" step=".05" value="${s.vol}" aria-label="ความดัง"></div></fieldset></div>`);
    const on = (q, v) => m.querySelectorAll(q).forEach(b => b.classList.toggle('on', !!v(b)));
    const draw = () => { on('[data-theme]', b => b.dataset.theme === s.theme); on('[data-sec]', b => +b.dataset.sec === s.secs); $('#ss', m).value = s.secs; on('[data-g]', b => b.dataset.g === String(s.gfx)); const v = { auto: s.mode === 'auto', manual: s.mode !== 'auto', rm1: s.remove, rm0: !s.remove, pf1: s.prefix, pf0: !s.prefix, mu: s.music, sf: s.sfx }; on('.seg [data-v]', b => v[b.dataset.v]); $('.lp', m).innerHTML = DB.logo ? `<img src="${DB.logo}" alt="">` : '<span>ยังไม่มีโลโก้</span>'; $('[data-v=nologo]', m).style.display = DB.logo ? '' : 'none'; DB.saveSet(); S.sync(); };
    let tt; $('#st', m).addEventListener('input', e => { s.title = e.target.value; DB.saveSet(); clearTimeout(tt); tt = setTimeout(M.drawSign, 250); });
    $('#ss', m).addEventListener('change', e => { s.secs = U.clamp(Math.round(+e.target.value) || 15, 5, 600); draw(); }); $('#sv', m).addEventListener('input', e => { s.vol = +e.target.value; DB.saveSet(); Snd.apply(); });
    $('#sl', m).addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const d = await shrink(f); if (!d) return S.toast('เปิดภาพนี้ไม่ได้ ลองไฟล์ PNG หรือ JPG'); if (DB.saveLogo(d)) { await M.drawSign(); draw(); S.toast('ใส่โลโก้บนป้ายตู้แล้ว'); } });
    m.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; const d = t.dataset; if (!(d.theme || d.sec || d.g || d.v)) return; Snd.click(); if (d.theme) { s.theme = d.theme; M.theme(s.theme); } if (d.sec) s.secs = +d.sec; if (d.g) { s.gfx = d.g === 'auto' ? 'auto' : +d.g; App.gfx(true); } const v = d.v; if (v === 'auto' || v === 'manual') s.mode = v; if (v === 'rm1' || v === 'rm0') s.remove = v === 'rm1'; if (v === 'pf1' || v === 'pf0') s.prefix = v === 'pf1'; if (v === 'mu') { s.music = !s.music; Snd.apply(); } if (v === 'sf') { s.sfx = !s.sfx; Snd.apply(); } if (v === 'nologo') { DB.saveLogo(''); M.drawSign(); } draw(); }); draw();
  };
  const shrink = f => new Promise(r => { const u = URL.createObjectURL(f), i = new Image(); i.onload = () => { const w = i.naturalWidth || 512, h = i.naturalHeight || 512, k = Math.min(1, 640 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); let d = c.toDataURL('image/webp', .92); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/png'); r(d); }; i.onerror = () => { URL.revokeObjectURL(u); r(null); }; i.src = u; });

  /* ---------- จอยและแป้นพิมพ์ ---------- */
  const dn = {}; const arrows = () => { Show.ctl.x = (dn.ArrowRight || dn.KeyD ? 1 : 0) - (dn.ArrowLeft || dn.KeyA ? 1 : 0); Show.ctl.z = (dn.ArrowDown || dn.KeyS ? 1 : 0) - (dn.ArrowUp || dn.KeyW ? 1 : 0); };
  function keys() {
    addEventListener('keydown', e => {
      const ed = e.target.closest && e.target.closest('input,textarea,select,[contenteditable]'); if (wel) { if (e.key === 'Escape') S.bye(); else if (!e.repeat && (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space' || e.code === 'KeyF')) { e.preventDefault(); Snd.unlock(); S.bye(document.activeElement && document.activeElement.id === 'wno' ? false : true); } return; }
      if (e.key === 'Escape') { const q = document.querySelectorAll('.ask'), a = q[q.length - 1]; if (a) { a._end(false); return; } if (openBox) { closeBox(); return; } if (Show.state === 'show') Show.close(false); else Show.cancel(); return; }
      if (ed || S.isOpen() || e.ctrlKey || e.metaKey || e.altKey) return; const c = e.code;
      if (/^(Arrow|Key[WASD]$)/.test(c) && (Show.state === 'manual' || (Show.state === 'idle' && c.startsWith('Arrow')))) { dn[c] = 1; arrows(); e.preventDefault(); if (Show.state === 'idle' && !e.repeat) Joy.want(); return; } if (e.repeat) { if (c === 'Space') e.preventDefault(); return; }
      if (c === 'Space' || c === 'Enter' || c === 'NumpadEnter' || c === 'PageDown') { e.preventDefault(); S.act(); }
      else if (c === 'KeyF') S.fs(); else if (c === 'KeyM') mute(); else if (Show.state === 'idle' && c === 'KeyN') S.names(); else if (Show.state === 'idle' && c === 'KeyH') S.hist();
    });
    addEventListener('keyup', e => { if (dn[e.code]) { dn[e.code] = 0; arrows(); } if (e.code === 'Space' && !(e.target.closest && e.target.closest('input,textarea,[contenteditable],.modal'))) e.preventDefault(); }); addEventListener('blur', () => { for (const k in dn) dn[k] = 0; arrows(); });
  }
  return S;
})();

/* เริ่มหน้า: โหลดภาพ สร้างตู้ เทไข่ วนวาดภาพ และปรับระดับภาพเองตามความเร็วเครื่อง */
const App = (() => {
  const A = { fps: 0 }; let sc, cam, last = 0, acc = 0, n = 0, warm = 0; const $ = U.$, mob = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1100);
  A.gfx = function (now) { const g = DB.set.gfx, lv = g === 'auto' ? U.clamp(DB.get('lv', mob ? 2 : 3), 0, 3) : g; warm = 0; acc = n = 0; if (now) { Gfx.level(lv); M.level(lv); } return lv; };
  const load = (k, t) => { $('#boot i').style.width = k + '%'; if (t) $('#boot p').textContent = t; };
  A.start = async function () {
    try {
      Gfx.init($('#gl')); sc = new THREE.Scene(); cam = new THREE.PerspectiveCamera(30, 1.78, .5, 260); load(20, 'กำลังประกอบตู้'); await new Promise(r => setTimeout(r, 30));
      M.init(sc, cam); Cam.init(cam); UI.init(); Gfx.onResize = (w, h) => { cam.aspect = w / h; cam.updateProjectionMatrix(); Cam.fit(w / h); M.fitBg(w, h); }; const lv = A.gfx(false); Gfx.level(lv); load(45, 'กำลังติดไฟหน้าตู้');
      await M.theme(DB.set.theme); load(80, 'กำลังเทไข่ลงตู้'); Eggs.fill(Show.eggsFor(), 'pour'); M.level(lv); Cam.to('full', 99); Cam.step(.016); Gfx.r.compile(sc, cam); Gfx.render(sc, cam); load(100); last = performance.now(); requestAnimationFrame(loop); setTimeout(() => { $('#boot').classList.add('off'); Show.state = 'idle'; UI.sync(); UI.welcome(); }, 250);
    } catch (e) { console.error(e); $('#boot p').textContent = 'เครื่องนี้เปิดภาพ 3 มิติไม่ได้ ลองเปิดด้วย Google Chrome รุ่นล่าสุด'; }
  };
  function loop(t) {
    requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; const dt = U.clamp(raw, .001, .05); A.tick(dt); Gfx.render(sc, cam);
    if (document.hidden || raw > .4) { acc = n = 0; return; } warm += raw; if (warm < 1.5) return; acc += raw; n++; if (acc > 2) { A.fps = n / acc; if (DB.set.gfx === 'auto' && A.fps < 40 && Gfx.q > 0) { DB.put('lv', Gfx.q - 1); A.gfx(true); } acc = n = 0; }
  }
  A.tick = function (dt) { Show.step(dt); M.step(dt); Cam.step(dt); Gfx.fx.flash = Math.max(0, Gfx.fx.flash - dt * 2.4); };
  A.draw = () => Gfx.render(sc, cam);
  return A;
})();
window.EC = { App, Show, Joy, M, Eggs, Phys, DB, UI, Gfx, Cam, Names, U, Snd };
App.start();
