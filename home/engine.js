/* TECHNO ENGINE · ฉาก 3 มิติ (Three.js r170 แบบ global THREE)
   ไรเดอร์ = ภาพเจนบนแผ่นระนาบ (ห้ามวาดตัวละครด้วยโค้ด) · เฟือง วงแหวน แท่น การ์ด = เรขาคณิตจากโค้ด
   API: Engine.create(canvas, opts) › {setRooms, setFront, step, enter, leave, setForm, headPos, dispose, ...} */
(function () {
'use strict';
const T = window.THREE;
const TAU = Math.PI * 2;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeBack = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

function Tweens() {
  const L = [];
  return {
    add(dur, fn, ez) {
      return new Promise(res => L.push({ t0: performance.now(), dur, fn, ez: ez || ease, res }));
    },
    tick(now) {
      for (let i = L.length - 1; i >= 0; i--) {
        const w = L[i], k = Math.min(1, (now - w.t0) / w.dur);
        w.fn(w.ez(k), k);
        if (k >= 1) { L.splice(i, 1); w.res(); }
      }
    },
    get busy() { return L.length > 0; }
  };
}

/* รูปเฟือง: ฟัน n ซี่ รัศมีโคน r0 ปลาย r1 · ช่องซี่ล้อ (spokes) ระหว่าง hub กับ rim · รูกลาง hole */
function gearShape(r0, r1, n, o) {
  o = o || {};
  const s = new T.Shape(), st = TAU / n;
  for (let i = 0; i < n; i++) {
    const a = i * st;
    const P = [[r0, a], [r0, a + st * .2], [r1, a + st * .32], [r1, a + st * .6], [r0, a + st * .72]];
    P.forEach(([r, t], j) => { const x = Math.cos(t) * r, y = Math.sin(t) * r; (i === 0 && j === 0) ? s.moveTo(x, y) : s.lineTo(x, y); });
  }
  s.closePath();
  if (o.hole) { const h = new T.Path(); h.absarc(0, 0, o.hole, 0, TAU, true); s.holes.push(h); }
  if (o.spokes) {
    const m = o.spokes, g = o.gap || .16;
    for (let k = 0; k < m; k++) {
      const a0 = k * TAU / m + g, a1 = (k + 1) * TAU / m - g, h = new T.Path();
      h.absarc(0, 0, o.rim, a0, a1, false);
      h.absarc(0, 0, o.hub, a1, a0, true);
      s.holes.push(h);
    }
  }
  return s;
}
function gearGeo(r0, r1, n, depth, o) {
  const g = new T.ExtrudeGeometry(gearShape(r0, r1, n, o), { depth, bevelEnabled: true, bevelThickness: depth * .18, bevelSize: Math.min(.025, depth * .2), bevelSegments: 2, curveSegments: 40 });
  g.translate(0, 0, -depth / 2);
  return g;
}

function glowTexture(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, inner); gr.addColorStop(.35, outer); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}

/* แผนที่สะท้อนสำหรับโลหะ: ฉากไล่สีฟ้าขาว + แผ่นไฟ สร้างครั้งเดียวด้วย PMREM */
function envMap(renderer) {
  const sc = new T.Scene();
  const sky = new T.Mesh(new T.SphereGeometry(20, 32, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 v;void main(){float h=v.y;vec3 top=vec3(.86,.92,1.);vec3 mid=vec3(1.,1.,1.);vec3 bot=vec3(.42,.45,.52);' +
      'vec3 c=h>0.?mix(mid,top,smoothstep(0.,.8,h)):mix(mid,bot,smoothstep(0.,-.5,h));gl_FragColor=vec4(c,1.);}'
  }));
  sc.add(sky);
  const box = (w, h, x, y, z, c) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c, side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); sc.add(m); };
  box(8, 3, 0, 9, 6, 0xffffff); box(3, 6, -10, 3, 2, 0xffffff); box(3, 6, 10, 3, 2, 0xfff4fb); box(6, 1.2, 0, 2, -12, 0xdff8ff);
  const pm = new T.PMREMGenerator(renderer);
  const tex = pm.fromScene(sc, .03).texture;
  pm.dispose();
  return tex;
}

function create(canvas, opts) {
  opts = opts || {};
  /* เบาเครื่อง (9 ธ.ค. 69 วัดแล้วงานวาดพิกเซลหนักสุด ไม่ใช่จำนวนรูปทรง): จอความละเอียดสูง (DPR ≥ 1.5) ขอบเรียบอยู่แล้ว ไม่ต้องใช้ MSAA
     เครื่องที่เคยวัดได้ช้า (opts.lowAA) ก็ปิด MSAA · ความละเอียดสูงสุด 1.5 เท่า (เดิม 1.75 ต่างกันจนตาแยกไม่ออก แต่พิกเซลน้อยลงราว 1 ใน 4) */
  const dpr0 = window.devicePixelRatio || 1;
  const renderer = new T.WebGLRenderer({ canvas, antialias: dpr0 < 1.5 && !opts.lowAA, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(dpr0, opts.maxDpr || 1.5));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);

  const scene = new T.Scene();
  scene.environment = envMap(renderer);
  scene.fog = new T.Fog(0xeef3f8, 10, 18);   // ระยะจริงตั้งใน layout() ตามระยะกล้อง: เฟืองฉากหลังจางราว 1 ใน 3
  const camera = new T.PerspectiveCamera(34, 1, .1, 100);
  const tw = Tweens();
  const loader = new T.TextureLoader();

  const H = 3.4;                       // ความสูงไรเดอร์ (หน่วยฉาก)
  let beltY = H * .6 + .1;             // ระดับเข็มขัด (ภาพเจนชุดนี้เข็มขัดอยู่ราว 60% จากเท้า) ปรับต่อภาพด้วย setForm(..., belt)
  const R = 1.95;                      // รัศมีวงแหวนการ์ด
  const CW = .66, CH = .99;            // ขนาดการ์ด 2:3

  /* แสง */
  scene.add(new T.HemisphereLight(0xeef4ff, 0x7c8494, 1.1));
  const key = new T.DirectionalLight(0xffffff, 2.2); key.position.set(3, 6, 6); scene.add(key);
  // ไฟส่องขอบหลังซ้าย/ขวา สีเงินคงที่ (7 ธ.ค. 69: เดิมเปลี่ยนสีตามร่าง ไรเดอร์เป็นภาพ MeshBasic ไม่รับแสงนี้ จึงมีผลแค่เป็นเส้นสีร่างตามขอบแท่น/เฟือง › ผู้ใช้สั่งเอาเส้นสีร่างออกให้หมด)
  const rimL = new T.PointLight(0xe6ebf2, 12, 12, 1.6); rimL.position.set(-3.2, 2.6, -1.5); scene.add(rimL);
  const rimR = new T.PointLight(0xcfd6e0, 10, 12, 1.6); rimR.position.set(3.2, 2.2, -1.5); scene.add(rimR);

  /* วัสดุ */
  const metal = new T.MeshStandardMaterial({ color: 0xe9edf3, metalness: .92, roughness: .26, envMapIntensity: 1.15 });
  const metalDark = new T.MeshStandardMaterial({ color: 0x2b3038, metalness: .85, roughness: .35 });
  const glowMat = new T.MeshBasicMaterial({ color: 0xff2d8f, toneMapped: false });
  /* นาฬิกา กลไก แท่น วงการ์ด เป็นสีเงินปืน (ผู้ใช้ 7 ธ.ค. 69 "ปรับพวกนาฬิกา และกลไกต่างๆเป็นสีเงินปืนแทนสีทอง") รุ่นทองเก็บไว้ _versions/gold-pedestal-before-gunmetal
     ไม่จางตามหมอก ยกเว้นล้อใหญ่ข้าง · gunMat ล้อหลัก/ขอบหน้าปัด · gunMat2 เฟืองเล็ก/แขน/กระเดื่อง (เข้มกว่า) · gunSide ล้อใหญ่ข้างกึ่งโปร่ง
     steelMat เหล็กขัดเงาสว่าง (สกรูจักรตุ้ม วงรอบทับทิม) ตัดกับเงินปืน · handMat เข็ม/เลข/ขีด สีถ่านเข้ม */
  const handMat = new T.MeshStandardMaterial({ color: 0x1f242c, metalness: .6, roughness: .32, envMapIntensity: .8, fog: false });   // เข็ม/เลขไม่จางตามหมอก อ่านเวลาได้
  const steelMat = new T.MeshStandardMaterial({ color: 0xc5ccd5, metalness: .9, roughness: .24, envMapIntensity: 1.05, emissive: 0x30363e, emissiveIntensity: .2 });
  const gunMat = new T.MeshStandardMaterial({ color: 0x77808c, metalness: .86, roughness: .28, envMapIntensity: 1.05, emissive: 0x262c34, emissiveIntensity: .32, fog: false });
  const gunMat2 = new T.MeshStandardMaterial({ color: 0x5a636e, metalness: .84, roughness: .34, envMapIntensity: .95, emissive: 0x1b2027, emissiveIntensity: .3, fog: false });
  const gunSide = new T.MeshStandardMaterial({ color: 0x8c95a0, metalness: .8, roughness: .36, envMapIntensity: .95, emissive: 0x2a3038, emissiveIntensity: .3, transparent: true, opacity: .82 });
  const rubyMat = new T.MeshStandardMaterial({ color: 0xd8204e, metalness: .2, roughness: .18, emissive: 0x5a0018, emissiveIntensity: .5 });

  /* แท่นกลม = เรือนนาฬิกา (ผู้ใช้ 7 ธ.ค. 69 "ปรับฐานด้านล่างกับวงแหวนรอบตัวให้ดูลงตัวกว่านี้ ให้เข้ากันกับพวกนาฬิกา พวกดีเทลต่างๆใส่ให้ชัดเจน")
     ชุดสีเดียวกับนาฬิกาหลัง: เงินปืน หน้าปัดขาว หมึกสีถ่าน ทับทิม
     - ชั้นล่าง: ขอบข้างเงินปืนสลักเลขโรมัน 12 ตัว + ขีดนาที · ผิวบนเป็นวงหน้าปัดขาว ขีด 60 + ทับทิมฝัง 4 ทิศ
     - ชั้นบน: ขอบข้างเงินปืนลายร่องเหรียญ · ผิวบนหน้าปัดขาว วงนาที + หลักชั่วโมงนูน 12 อัน · เส้นสีร่างวงในเดิม
     - วงพื้นล่างสุดเงินปืนเข้ม หลักเงิน หมุนตามวงการ์ดเหมือนเดิม
     ผิวบนสุดยังสูง .1 (เท้า/เงาวางระดับนี้) · รุ่นเหล็กเดิม _versions/pedestal-before */
  const stage = new T.Group(); scene.add(stage);
  const ANI = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const INK = '#1f242c', DIALW = '#eef1f5';
  const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = ANI; return t; };
  // ผิวบนวงกลมของทรงกระบอก: uv รัศมี .5 = ขอบ › วาดบนแคนวาส 1024 จากจุดกลาง P(r) = รัศมีจริงเป็นพิกเซล
  const capTex = (R0, draw) => canvasTex(1024, 1024, x => { x.translate(512, 512); draw(x, r => r / R0 * 512); });
  const annulus = (x, P, r0, r1, fill) => { x.beginPath(); x.arc(0, 0, P(r1), 0, TAU); if (r0 > 0) x.arc(0, 0, P(r0), 0, TAU, true); x.fillStyle = fill; x.fill(); };
  const radials = (x, P, n, r0, r1, wd, skip) => { x.strokeStyle = INK; x.lineWidth = wd; x.beginPath();
    for (let i = 0; i < n; i++) { if (skip && skip(i)) continue; const a = i * TAU / n, c = Math.cos(a), sn = Math.sin(a); x.moveTo(c * P(r0), sn * P(r0)); x.lineTo(c * P(r1), sn * P(r1)); } x.stroke(); };
  const gunRing = (x, P, r0, r1) => { const g = x.createRadialGradient(0, 0, P(r0), 0, 0, P(r1)); g.addColorStop(0, '#4b535d'); g.addColorStop(.35, '#b3bcc7'); g.addColorStop(.7, '#7d8692'); g.addColorStop(1, '#3e4650'); annulus(x, P, r0, r1, g); };
  // วัสดุลายวาด: สีจากภาพ + เรืองจากภาพเองเล็กน้อย ลายจึงอ่านออกแม้ฝั่งที่ไม่โดนไฟ · ไม่จางตามหมอกเหมือนชุดนาฬิกา
  const paintMat = (map, mt) => new T.MeshStandardMaterial({ map, metalness: mt, roughness: mt > .4 ? .34 : .5, envMapIntensity: mt > .4 ? .95 : .6, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: mt > .4 ? .26 : .2, fog: false });
  const floorMat = new T.MeshStandardMaterial({ color: 0x4f5864, metalness: .86, roughness: .32, envMapIntensity: 1, emissive: 0x161a20, emissiveIntensity: .3, fog: false });   // เงินปืนเข้ม
  const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  // ขอบข้างชั้นล่าง: เงินปืนเข้ม เลข/ขีดสีเงินสว่าง · u 0 = ด้านหน้า วนไปทางขวา · เลขเรียงแบบหน้าปัดวางราบ (VI หน้าสุด XII หลังสุด III ขวา IX ซ้าย)
  const bandTex = canvasTex(4096, 160, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#aab3be'); g.addColorStop(.1, '#636c78'); g.addColorStop(.55, '#4a525c'); g.addColorStop(.9, '#343a43'); g.addColorStop(1, '#22272e');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    const line = (y, th, c) => { x.fillStyle = c; x.fillRect(0, y, w, th); };
    line(12, 4, 'rgba(225,231,238,.8)'); line(16, 3, 'rgba(10,12,16,.55)'); line(h - 22, 4, 'rgba(225,231,238,.7)'); line(h - 18, 3, 'rgba(10,12,16,.5)');
    const SX = .455;   // ขอบข้างยาวราว 12.4 หน่วยต่อ 4096 px แต่สูง .22 ต่อ 160 px › บีบแนวนอนให้ตัวเลขไม่ยืด
    x.font = '700 84px "Times New Roman", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let k = 0; k < 12; k++) {
      const label = ROMAN[((6 - k) % 12 + 12) % 12], cx = k / 12 * w;
      (k ? [cx] : [0, w]).forEach(px => { x.save(); x.translate(px, h / 2 + 3); x.scale(SX, 1);
        x.fillStyle = 'rgba(8,10,14,.6)'; x.fillText(label, 0, 4); x.fillStyle = '#eef2f6'; x.fillText(label, 0, 0); x.restore(); });   // เลขสีเงินสว่างบนพื้นเงินปืนเข้ม
      for (let j = 1; j < 5; j++) { const px = (k + j / 5) / 12 * w; x.fillStyle = 'rgba(8,10,14,.55)'; x.fillRect(px - 3, h / 2 - 11, 8, 30); x.fillStyle = '#dfe5ec'; x.fillRect(px - 3, h / 2 - 14, 7, 29); }
    }
  });
  const base1Top = capTex(1.9, (x, P) => {
    annulus(x, P, 1.4, 1.9, DIALW);
    gunRing(x, P, 1.83, 1.9); annulus(x, P, 1.815, 1.83, INK);
    gunRing(x, P, 1.5, 1.565); annulus(x, P, 1.565, 1.578, INK);
    radials(x, P, 60, 1.72, 1.81, 6, i => i % 5 === 0);
    radials(x, P, 12, 1.64, 1.81, 13, i => i % 3 === 0);   // หลักชั่วโมง (ทิศหลักเว้นไว้ให้ทับทิม)
  });
  const fluteTex = canvasTex(64, 8, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#3e4650'); g.addColorStop(.3, '#b3bcc7'); g.addColorStop(.55, '#7d8692'); g.addColorStop(.85, '#555e69'); g.addColorStop(1, '#3e4650'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  fluteTex.wrapS = T.RepeatWrapping; fluteTex.repeat.set(150, 1);
  const base2Top = capTex(1.45, (x, P) => {
    annulus(x, P, 0, 1.45, DIALW);
    x.strokeStyle = 'rgba(70,84,102,.16)'; x.lineWidth = 2; for (let r = .2; r < 1.18; r += .07) { x.beginPath(); x.arc(0, 0, P(r), 0, TAU); x.stroke(); }   // ลายกลึงวงซ้อนจาง ๆ
    gunRing(x, P, 1.37, 1.45); annulus(x, P, 1.355, 1.37, INK);
    annulus(x, P, 1.222, 1.236, INK);
    radials(x, P, 60, 1.25, 1.34, 5, i => i % 5 === 0);
  });
  const base1 = new T.Mesh(new T.CylinderGeometry(1.9, 2.04, .22, 128), [paintMat(bandTex, .62), paintMat(base1Top, .08), floorMat]); base1.position.y = -.11; stage.add(base1);
  const base2 = new T.Mesh(new T.CylinderGeometry(1.45, 1.52, .1, 128), [paintMat(fluteTex, .7), paintMat(base2Top, .08), floorMat]); base2.position.y = .05; stage.add(base2);
  { // หลักชั่วโมงนูนบนวงนาทีชั้นบน + ทับทิมฝัง 4 ทิศบนชั้นล่าง (ชิ้นนูนจริง รับแสงเห็นชัดกว่าลายวาด)
    const bt = new T.InstancedMesh(new T.BoxGeometry(.05, .026, .12), steelMat, 12), o = new T.Object3D();
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; o.position.set(Math.sin(a) * 1.29, .113, Math.cos(a) * 1.29); o.rotation.set(0, a, 0); o.updateMatrix(); bt.setMatrixAt(i, o.matrix); }
    stage.add(bt);
    const gem = new T.CylinderGeometry(.05, .06, .04, 16), rim = new T.TorusGeometry(.072, .014, 6, 28);
    for (let q = 0; q < 4; q++) { const a = q * TAU / 4, x = Math.sin(a) * 1.725, z = Math.cos(a) * 1.725;
      const j = new T.Mesh(gem, rubyMat); j.position.set(x, .02, z); stage.add(j);
      const c = new T.Mesh(rim, steelMat); c.rotation.x = Math.PI / 2; c.position.set(x, .012, z); stage.add(c); }
  }
  // วงพื้นใต้แท่น = วงหน้าปัดเงินปืนเข้ม หลักชั่วโมง 12 + ขีด 60 ชื่อตัวแปรเดิม floorGear
  const floorGear = new T.Mesh(new T.ExtrudeGeometry((() => { const s = new T.Shape(); s.absarc(0, 0, 2.22, 0, TAU, false); const h = new T.Path(); h.absarc(0, 0, 2.0, 0, TAU, true); s.holes.push(h); return s; })(), { depth: .12, bevelEnabled: true, bevelThickness: .02, bevelSize: .016, bevelSegments: 2, curveSegments: 96 }).translate(0, 0, -.06), floorMat);
  floorGear.rotation.x = -Math.PI / 2; floorGear.position.y = -.29; stage.add(floorGear);   // ใต้ชั้นล่างพอดี ไม่บังแถบเลขโรมัน (เดิม -.16 บังครึ่งแถบ)
  { const mk = (n, w, h, r, mat) => { const m = new T.InstancedMesh(new T.BoxGeometry(w, h, .04), mat, n), o = new T.Object3D();
      for (let i = 0; i < n; i++) { const a = i * TAU / n; o.position.set(Math.cos(a) * r, Math.sin(a) * r, .085); o.rotation.set(0, 0, a - Math.PI / 2); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
      floorGear.add(m); };
    mk(12, .06, .16, 2.11, steelMat); mk(60, .016, .05, 2.17, gunMat); }
  /* เงาใต้เท้า (ผู้ใช้ 7 ธ.ค. 69 "เช็คเท้าระยะเงาให้พอดีกับฐาน ไม่ดูลอย"): เงาสัมผัสเข้มแคบใต้ฝ่าเท้า + เงานุ่มกว้างรอบตัว
     ไรเดอร์ไม่ลอยขึ้นลงแล้ว ฝ่าเท้าวางบนผิวแท่นพอดี (หาแนวฝ่าเท้าจากภาพจริง footOf) */
  // ภาพไล่ทึบวงกลม (ทึบกลาง จางที่ขอบ) วาดเอง · glowTexture เดิมใช้เป็นเงาไม่ได้ (ตรวจ 7 ธ.ค. 69 เงาไม่ขึ้นเลย)
  const shadeTex = stops => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    stops.forEach(([p, a]) => g.addColorStop(p, `rgba(12,14,20,${a})`)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  // เงานุ่มกว้างรอบตัว: เห็นพ้นขอบการ์ดหน้าสุดทั้งสองข้าง (การ์ดบังกลางตัว)
  const shadowSoft = new T.Mesh(new T.PlaneGeometry(2.6, .9), new T.MeshBasicMaterial({ map: shadeTex([[0, .52], [.45, .38], [.75, .13], [1, 0]]), transparent: true, depthWrite: false, toneMapped: false }));
  shadowSoft.rotation.x = -Math.PI / 2; shadowSoft.position.y = .104; stage.add(shadowSoft);
  // เงาสัมผัสเข้มแคบชิดฝ่าเท้า
  const shadow = new T.Mesh(new T.PlaneGeometry(1.3, .34), new T.MeshBasicMaterial({ map: shadeTex([[0, .8], [.5, .55], [.8, .15], [1, 0]]), transparent: true, depthWrite: false, toneMapped: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, .107, .03); stage.add(shadow);

  /* ฉากหลัง = กลไกนาฬิกา (ผู้ใช้ 7 ธ.ค. 69 "ลองเปลี่ยนจากเฟืองเป็นกลไกของนาฬิกาแทน ประมาณ masked rider zio") รูปทรง/ตำแหน่งจาก clock.js ใช้ร่วมโหมดเบา
     - หน้าปัดเลขโรมันหลังลำตัวช่วงบน ขยาย DIAL.scale (1.4) เข็มบอกเวลาจริงเสมอ (วินาทีเดินทีละก้าว) ไม่หมุนตามวงการ์ด
     - ชุดล้อนาฬิกาเหนือไหล่ อยู่หลังหน้าปัด: ขวา ล้อจังหวะเดินทีละก้าว + กระเดื่อง + จักรตุ้มแกว่ง · ซ้าย ล้อทด · ล้อใหญ่/ลานใหญ่ข้าง กึ่งโปร่ง ล้นจอได้
     - ทุกล้อขบกันจริง หมุนตามจังหวะ + ตามวงการ์ด (มุมที่วงหมุน × KD) แบบเดิม
     รุ่นเฟืองเดิมเก็บไว้ที่ _versions/gears-2026-12-07 */
  // (วัสดุเงินปืน/ทับทิม/สีถ่าน ย้ายไปไว้ส่วนวัสดุด้านบน แท่นกับวงการ์ดใช้ชุดเดียวกัน)
  const KD = 14;   // อัตราขับจากวงการ์ด
  const frac = v => v - Math.floor(v);
  const circ = (x, y, r) => { const h = new T.Path(); h.absarc(x, y, r, 0, TAU, true); return h; };
  function borePath(r) {   // รูเพลามีร่องลิ่ม
    const kw = r * .44, kd = r * .32, a0 = Math.asin(kw / 2 / r), pts = [];
    for (let i = 0; i <= 36; i++) { const t = a0 + (TAU - 2 * a0) * i / 36; pts.push(new T.Vector2(Math.cos(t) * r, Math.sin(t) * r)); }
    pts.push(new T.Vector2(r + kd, -kw / 2), new T.Vector2(r + kd, kw / 2));
    return new T.Path(pts);
  }
  // แผ่นกลม: o.inner รูกลาง · o.bore รูเพลา · o.holes [[x,y,r]] รูกลม · o.sec [rim, hub, k, กว้างซี่] ช่องระหว่างซี่ล้อ (ซี่กว้างเท่ากันตลอด)
  function plateGeo(rOut, depth, o) {
    const s = new T.Shape(); s.absarc(0, 0, rOut, 0, TAU, false);
    if (o.inner) s.holes.push(circ(0, 0, o.inner));
    if (o.bore) s.holes.push(borePath(o.bore));
    (o.holes || []).forEach(([x, y, r]) => s.holes.push(circ(x, y, r)));
    if (o.sec) { const [rm, hb, k, sw] = o.sec; for (let i = 0; i < k; i++) { const b0 = i * TAU / k, b1 = (i + 1) * TAU / k, go = sw / 2 / rm, gi = sw / 2 / hb, h = new T.Path(); h.absarc(0, 0, rm, b0 + go, b1 - go, false); h.absarc(0, 0, hb, b1 - gi, b0 + gi, true); s.holes.push(h); } }
    const bv = Math.min(.05, depth * .2);
    const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bv, bevelSize: bv * .8, bevelSegments: 2, curveSegments: 56 });
    g.translate(0, 0, -depth / 2); return g;
  }
  // รูปทรง 2 มิติจาก clock.js › แผ่นหนา depth
  const CK = window.Clock;
  function extGeo(o, depth) {
    const v = pts => pts.map(([x, y]) => new T.Vector2(x, y)), s = new T.Shape(v(o.outer));
    o.holes.forEach(h => s.holes.push(new T.Path(v(h))));
    const bv = Math.min(.012, depth * .2), g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bv, bevelSize: bv * .8, bevelSegments: 1, curveSegments: 6 });
    g.translate(0, 0, -depth / 2); return g;
  }
  const tube = (pts, r, z) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, z || 0))), pts.length * 2, r, 5, false);
  const jewel = (grp, z) => { const j = new T.Mesh(new T.CylinderGeometry(.045, .05, .03, 14), rubyMat); j.rotation.x = Math.PI / 2; j.position.z = z; grp.add(j);
    const c = new T.Mesh(new T.TorusGeometry(.062, .012, 6, 24), steelMat); c.position.z = z; grp.add(c); };
  const halo = new T.Group(); halo.position.set(0, H * .76, -3); scene.add(halo);   // หลังลำตัวช่วงบน
  const TR = CK.train(), clockParts = [];
  TR.arbors.forEach(a => {
    const grp = new T.Group(); grp.position.set(a.x, a.y, 0); grp.rotation.z = a.ph; halo.add(grp);
    let zf = -1;
    a.g.forEach(g => { const m = new T.Mesh(extGeo(CK.gearShape(g), g.depth), a.side ? gunSide : (g.kind === 'pinion' ? gunMat2 : gunMat)); m.position.z = g.z; grp.add(m); zf = Math.max(zf, g.z + g.depth / 2); });
    if (a.barrel) {   // ลานใหญ่: สปริงลานขดในวงฟัน + ดุม
      const rim = a.g[0].cross[0], z = a.g[0].z;
      grp.add(new T.Mesh(tube(CK.spiral(.36, rim - .05, 6.5), .022, z), gunSide));
      grp.add(new T.Mesh(plateGeo(.34, .08, { bore: .14 }), gunSide).translateZ(z));
    }
    if (a.jewel) jewel(grp, zf + .012);
    clockParts.push({ obj: grp, ph: a.ph, w: a.w });
  });
  // กระเดื่อง + ทับทิมปลายแขน
  const forkG = new T.Group(); forkG.position.set(TR.fork.x, TR.fork.y, -.03); halo.add(forkG);
  { const fs = CK.forkShapes(); fs.body.forEach(o => forkG.add(new T.Mesh(extGeo(o, .03), gunMat2))); fs.stones.forEach(o => forkG.add(new T.Mesh(extGeo(o, .036), rubyMat))); jewel(forkG, .03); }
  // จักรตุ้ม: ขอบ + ก้าน + สกรูเหล็กขัดเงา · สปริงก้นหอยสีรองของร่าง บิดตามครึ่งหนึ่งของมุมแกว่ง
  const balG = new T.Group(); balG.position.set(TR.bal.x, TR.bal.y, -.02); halo.add(balG);
  const springG = new T.Group(); springG.position.copy(balG.position); springG.position.z -= .03; halo.add(springG);
  { const bs = CK.balanceShapes(TR.bal.R);
    balG.add(new T.Mesh(extGeo(bs.rim, .05), gunMat)); bs.arms.forEach(o => balG.add(new T.Mesh(extGeo(o, .03), gunMat2)));
    bs.screws.forEach(o => balG.add(new T.Mesh(extGeo(o, .06), steelMat))); balG.add(new T.Mesh(extGeo(bs.hub, .05), gunMat)); jewel(balG, .045);
    springG.add(new T.Mesh(tube(bs.spring, .011), steelMat)); }   // สปริงก้นหอยเหล็ก ไม่เปลี่ยนสีตามร่างแล้ว
  const CROWN_TOP = TR.top;   // ยอดชุดล้อ (หน่วยฉากก่อนย่อ) ใช้คำนวณกรอบภาพ (ไม่รวมล้อใหญ่ข้าง)
  let haloScale = .66, rotLast = 0, drv = 0;
  // หน้าปัด: ขอบ + ตะเข็บสีร่าง + ขีดนาที 60 + หลักชั่วโมง 12 + เลขโรมัน + วงใน + เข็ม 3 เข็ม
  const D = CK.DIAL, dialG = new T.Group(); dialG.position.z = .02; dialG.scale.setScalar(D.scale); halo.add(dialG);
  dialG.add(new T.Mesh(plateGeo(D.bezelOut, .1, { inner: D.bezelIn }), gunMat));   // นาฬิกาเป็นเงินปืนทั้งเรือน (ผู้ใช้ 7 ธ.ค. 69 เดิมทอง › "เป็นสีเงินปืนแทนสีทอง")
  { const f = new T.Mesh(new T.CircleGeometry(D.bezelIn + .01, 96), new T.MeshBasicMaterial({ color: 0xf4f7fb, transparent: true, opacity: .44, depthWrite: false })); f.position.z = -.03; dialG.add(f); }   // กระจกหน้าปัดขาวขุ่น แยกเลข/เข็มออกจากชุดล้อด้านหลัง
  { const tk = (n, w, h, r, sk) => { const m = new T.InstancedMesh(new T.BoxGeometry(w, h, .03), gunMat2, n), o = new T.Object3D();
      for (let i = 0; i < n; i++) { const t = i * TAU / n; o.position.set(Math.cos(t) * r, Math.sin(t) * r, 0); o.rotation.set(0, 0, t - Math.PI / 2); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }
      dialG.add(m); };
    tk(60, .022, .085, D.tickR); tk(12, .075, .22, D.hourR); }
  dialG.add(new T.Mesh(new T.TorusGeometry(D.inner, .012, 6, 140), gunMat2));
  { const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), k = S / 2 / (D.hourR - .12);
    x.translate(S / 2, S / 2); x.fillStyle = '#1f242c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 ${Math.round(.36 * k)}px Georgia, "Times New Roman", serif`;
    CK.ROMAN.forEach((t, i) => { x.save(); x.rotate(i * TAU / 12); x.fillText(t, 0, -D.numR * k); x.restore(); });
    const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    const sz = 2 * (D.hourR - .12), m = new T.Mesh(new T.PlaneGeometry(sz, sz), new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: .92, fog: false })); m.position.z = .01; dialG.add(m); }
  const handOf = (len, w, tail, kind, mat, z) => { const m = new T.Mesh(extGeo({ outer: CK.hand(len, w, tail, kind), holes: [] }, .022), mat); m.position.z = z; dialG.add(m); return m; };
  const hourH = handOf(D.hourLen, .17, .24, 'lance', handMat, .05), minH = handOf(D.minLen, .12, .28, 'lance', handMat, .075), secH = handOf(D.secLen, .035, .44, 'sec', glowMat, .1);
  { const cap = new T.Mesh(new T.CylinderGeometry(.1, .1, .05, 24), gunMat); cap.rotation.x = Math.PI / 2; cap.position.z = .12; dialG.add(cap); jewel(dialG, .15); }

  /* ไรเดอร์ */
  const riderMat = new T.MeshBasicMaterial({ transparent: true, alphaTest: .04, toneMapped: false, depthWrite: true, fog: false });
  /* จอตั้งครึ่งตัว (8 ธ.ค. 69): ตัดภาพไรเดอร์ใต้ระดับ clipY (ขาที่อยู่ใต้แผงห้อง ไม่ให้โผล่ใต้แผง/แถวเมนูลัด) · จอนอน clipY ต่ำมาก = ไม่ตัด */
  let clipY = -1e3; const clipPl = new T.Plane(new T.Vector3(0, 1, 0), 1e3);
  renderer.localClippingEnabled = true; riderMat.clippingPlanes = [clipPl];
  /* แนวฝ่าเท้าในภาพ (สัดส่วนจากขอบล่าง): แถวทึบต่ำสุดในช่วงกลางภาพ 30–72% (ไม่นับปลายหอก/ดาบที่ยื่นข้าง) · เก็บไว้ในเทกซ์เจอร์ */
  function footOf(tex) {
    if (!tex || !tex.image) return 0;
    if (tex.userData.foot != null) return tex.userData.foot;
    let f = 0;
    try { const w = 128, h = 192, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(tex.image, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data, x0 = w * .3 | 0, x1 = w * .72 | 0;
      scan: for (let y = h - 1; y > h * .7; y--) for (let i = x0; i < x1; i++) if (d[(y * w + i) * 4 + 3] > 110) { f = (h - 1 - y) / h; break scan; }
    } catch (e) { f = 0; }
    return (tex.userData.foot = f);
  }
  let riderFoot = 0;
  let floorY = .1 * .88;   // ผิวบนแท่น (สูง .1 × stage.scale) ตั้งใหม่ใน layout
  const rider = new T.Mesh(new T.PlaneGeometry(H * 2 / 3, H), riderMat);
  rider.position.set(0, H / 2 + .1, 0); rider.renderOrder = 1; scene.add(rider);
  if (/debug/.test(location.search)) window.__three = { T, scene, camera, stage, shadow, shadowSoft, rider };   // ตรวจฉากตอนพัฒนา (?debug) เท่านั้น
  let riderImg = null; // สำหรับตรวจว่าแตะโดนตัวจริง (ไม่ใช่พื้นโปร่ง)
  /* หัวเข็มขัดในภาพร่างที่แสดงอยู่ (FORMS[].buckle = [สัดส่วนจากซ้าย, สัดส่วนจากล่าง]) ร่างแรกหัวเข็มขัดอยู่ขวาของกลางภาพ
     ผู้ใช้ 7 ธ.ค. 69 "ตอนเลือกเมนูแปลงร่างตำแหน่งการ์ดให้วิ่งไปตรงกับหัวเข็มขัดด้วย" · onRay(z) = จุดบนเส้นจากกล้องถึงหัวเข็มขัดที่ความลึก z บนจอจึงตรงหัวเข็มขัดพอดี */
  let curBuckle = [.5, .6];
  const buckleAt = () => new T.Vector3(rider.position.x + (curBuckle[0] - .5) * H * 2 / 3, rider.position.y - H / 2 + curBuckle[1] * H, 0);
  const onBuckle = z => { const c = camera.position.clone(); return c.lerp(buckleAt(), (c.z - z) / c.z); };
  const flash = new T.Sprite(new T.SpriteMaterial({ map: glowTexture('rgba(255,255,255,1)', 'rgba(255,45,143,.55)'), blending: T.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, opacity: 0, fog: false }));
  flash.scale.set(3, 3, 1); flash.renderOrder = 9; scene.add(flash);
  const flashTex = {};   // แสงแปลงร่างแยกตามสี (สร้างครั้งเดียวต่อสี)
  /* แสงอยู่ที่การ์ด (ผู้ใช้ 7 ธ.ค. 69 "ปรับ effect แสงต่างๆให้เข้ากับการเปลี่ยนแปลงครั้งนี้ด้วย แสงอาจจะต้องไปอยู่ที่การ์ดแทน")
     ไรเดอร์เป็นร่างแรกตลอดตอนหมุนดู แสงสีของห้องจึงไปอยู่ที่การ์ด: แสงเรืองหลังการ์ดหน้าสุดเป็นสีห้อง + จุดแสงสีห้องส่องวงแหวน/แท่นรอบการ์ด
     ตอนเข้าห้อง แสงตามการ์ดไปถึงเข็มขัด แล้วระเบิดเป็นแสงแปลงร่างสีร่างใหม่ (setForm) */
  const cardLight = new T.PointLight(0xffffff, 0, 2.8, 1.6); scene.add(cardLight);
  const cardC = new T.Color(), cardP = new T.Vector3();

  /* วงแหวนการ์ด */
  const pivot = new T.Group(); pivot.rotation.x = .27; scene.add(pivot);
  const spin = new T.Group(); pivot.add(spin);
  /* วงการ์ด = ขอบหน้าปัดเงินปืน (ผู้ใช้ 7 ธ.ค. 69 "ปรับฐานด้านล่างกับวงแหวนรอบตัวให้ดูลงตัวกว่านี้ ให้เข้ากันกับพวกนาฬิกา") รุ่นเหล็กเดิม _versions/pedestal-before
     ขอบนอกเงินปืนมีร่องเหรียญรอบขอบ › ร่องหน้าปัดขาวลึกลงไป ขีดนาที 60 สีถ่าน › เส้นแสงสีร่างที่ขอบใน · ทับทิมฝังระหว่างการ์ดทุกใบ (สร้างใน setRooms) */
  const dialWMat = new T.MeshStandardMaterial({ color: 0xeef1f5, metalness: .08, roughness: .45, envMapIntensity: .6, emissive: 0xeef1f5, emissiveIntensity: .12, fog: false });
  const ringGear = new T.Mesh(plateGeo(R + .06, .08, { inner: R - .1 }), gunMat); ringGear.rotation.x = -Math.PI / 2; spin.add(ringGear);
  const ringEnamel = new T.Mesh(plateGeo(R - .1, .05, { inner: R - .22 }), dialWMat); ringEnamel.rotation.x = -Math.PI / 2; spin.add(ringEnamel);
  { const o = new T.Object3D(), put = (m, i, r, y, a, sx, sz) => { o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.rotation.set(0, Math.PI / 2 - a, 0); o.scale.set(sx, 1, sz); o.updateMatrix(); m.setMatrixAt(i, o.matrix); };
    const tk = new T.InstancedMesh(new T.BoxGeometry(.014, .008, .07), handMat, 60);   // ขีดนาทีบนร่องงาช้าง ทุก 5 ขีดหนาและยาวกว่า
    for (let i = 0; i < 60; i++) { const big = i % 5 === 0; put(tk, i, big ? R - .16 : R - .15, .04, i * TAU / 60, big ? 2.3 : 1, big ? 1.45 : 1); } spin.add(tk);
    const rb = new T.InstancedMesh(new T.BoxGeometry(.013, .05, .02), gunMat2, 144);   // ร่องเหรียญรอบขอบนอก
    for (let i = 0; i < 144; i++) put(rb, i, R + .075, 0, i * TAU / 144, 1, 1); spin.add(rb); }
  // (เส้นแสงสีร่างขอบในวงการ์ด เส้นสีบนแท่น 2 เส้น ตะเข็บหน้าปัด: ถอดเส้นที่เปลี่ยนสีตามร่างทั้งหมด (ผู้ใช้ 7 ธ.ค. 69 "เอาไอ้เส้นที่เคยเปลี่ยนสีตามร่างออกให้หมด"))
  const ringJewels = new T.Group(); spin.add(ringJewels);
  const jewelGeo = new T.CylinderGeometry(.034, .042, .03, 16), jewelRim = new T.TorusGeometry(.052, .011, 6, 24);
  let rooms = [], cards = [], step = TAU / 9, rot = 0, target = 0, front = -1, quiet = false;
  const cardGeo = new T.PlaneGeometry(CW, CH);
  const clampGeo = new T.BoxGeometry(.22, .1, .12);
  // แสงเรืองหลังการ์ดหน้าสุด: แกนขาว (แยกการ์ดออกจากชุดเกราะ) ขอบเป็นสีห้อง (ห้ามเส้นขอบหนา จึงใช้แสงเรือง)
  const cardGlowGeo = new T.PlaneGeometry(CW * 1.9, CH * 1.55);

  /* หลังการ์ด (ผู้ใช้ 7 ธ.ค. 69 "ด้านหลังของการ์ดยังดูไม่สวย เส้นมันลายตาเกินไป"): เลิกลายเส้นเฉียง
     เหลือพื้นโลหะเข้มเรียบ + กรอบในเส้นบางสีร่าง 1 เส้น + แสงนุ่มหลังตราสัญลักษณ์กลางการ์ด */
  function cardBackTexture(color, emblem) {
    const W = 512, H = 768, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    const notch = (m, k) => { x.beginPath(); x.moveTo(m + k, m); x.lineTo(W - m, m); x.lineTo(W - m, H - m - k); x.lineTo(W - m - k, H - m); x.lineTo(m, H - m); x.lineTo(m, m + k); x.closePath(); };
    notch(0, 44);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#323944'); g.addColorStop(.55, '#1c2028'); g.addColorStop(1, '#262b33');
    x.fillStyle = g; x.fill();
    x.save(); notch(0, 44); x.clip();
    const rg = x.createRadialGradient(W / 2, H * .46, 10, W / 2, H * .46, W * .62);
    rg.addColorStop(0, color); rg.addColorStop(1, 'rgba(0,0,0,0)');
    x.globalAlpha = .32; x.fillStyle = rg; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
    x.restore();
    notch(26, 30); x.strokeStyle = color; x.globalAlpha = .7; x.lineWidth = 2.5; x.stroke(); x.globalAlpha = 1;
    if (emblem && emblem.complete && emblem.naturalWidth) x.drawImage(emblem, W / 2 - 120, H * .46 - 120, 240, 240);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  function cardFaceTexture(room, img) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 768;
    const x = c.getContext('2d');
    if (img && img.naturalWidth) x.drawImage(img, 0, 0, 512, 768);
    else {   // ยังไม่มีภาพการ์ด: กรอบเฉียงสีฟอร์ม (ไม่ใช่ตัวละคร)
      const k = 46; x.beginPath(); x.moveTo(k, 0); x.lineTo(512, 0); x.lineTo(512, 768 - k); x.lineTo(512 - k, 768); x.lineTo(0, 768); x.lineTo(0, k); x.closePath();
      const g = x.createLinearGradient(0, 0, 512, 768); g.addColorStop(0, room.c2); g.addColorStop(1, '#14161b'); x.fillStyle = g; x.fill();
      x.fillStyle = room.c1; x.globalAlpha = .9; x.fillRect(40, 618, 432, 92); x.globalAlpha = 1;
    }
    // ชื่อห้องบนแผ่นป้ายล่างการ์ด
    const py = room.plateY || .868;
    x.font = '700 ' + (room.name.length > 9 ? 44 : 54) + 'px Kanit, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (room.plateDark) { x.shadowColor = 'rgba(255,255,255,.7)'; x.shadowBlur = 6; x.fillStyle = '#141a24'; }
    else { x.shadowColor = 'rgba(0,0,0,.65)'; x.shadowBlur = 10; x.fillStyle = '#fff'; }
    x.fillText(room.name, 256, 768 * py + 2, 380);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }

  function setRooms(list, imgs) {
    rooms = list; step = TAU / list.length;
    cards.forEach(cd => spin.remove(cd));
    ringJewels.clear();
    for (let i = 0; i < list.length; i++) { const a = (i + .5) * step, x = Math.sin(a) * (R - .02), z = Math.cos(a) * (R - .02);
      const j = new T.Mesh(jewelGeo, rubyMat); j.position.set(x, .07, z); ringJewels.add(j);
      const c = new T.Mesh(jewelRim, steelMat); c.rotation.x = Math.PI / 2; c.position.set(x, .06, z); ringJewels.add(c); }
    cards = list.map((room, i) => {
      const a = i * step, g = new T.Group();
      const faceMat = new T.MeshBasicMaterial({ map: cardFaceTexture(room, imgs.cards[room.id]), transparent: true, alphaTest: .05, toneMapped: false, fog: false });
      // การ์ดกึ่งกลางขอบวงแหวน (ผู้ใช้ 7 ธ.ค. 69 "ขยับการ์ดให้อยู่กึ่งกลางของขอบวงแหวน จัดองศาใหม่ให้สวยงาม") เดิมห้อยใต้วง
      const face = new T.Mesh(cardGeo, faceMat); face.userData.card = i; face.renderOrder = 2; g.add(face);
      const back = new T.Mesh(cardGeo, new T.MeshBasicMaterial({ map: cardBackTexture(room.c1, imgs.emblem), transparent: true, alphaTest: .05, toneMapped: false, fog: false }));
      back.rotation.y = Math.PI; back.position.set(0, 0, -.006); back.userData.card = i; g.add(back);
      const clamp = new T.Mesh(clampGeo, metal); clamp.position.set(0, 0, -.07); g.add(clamp);   // ตัวยึดอยู่หลังการ์ดตรงขอบวง
      const glow = new T.Mesh(cardGlowGeo, new T.MeshBasicMaterial({ map: glowTexture('rgba(255,255,255,.95)', hexA(room.c1, .62)), transparent: true, depthWrite: false, toneMapped: false, fog: false, opacity: 0 }));
      glow.position.set(0, 0, -.05); glow.renderOrder = 1.5; g.add(glow);   // children[3]
      g.position.set(Math.sin(a) * (R + .1), 0, Math.cos(a) * (R + .1)); g.rotation.y = a;
      g.userData = { i, a, face, home: g.position.clone(), hq: g.quaternion.clone() };
      spin.add(g); return g;
    });
    front = -1;
  }

  function setFront(i, instant) {
    const n = rooms.length; if (!n) return;
    // หมุนทางสั้นที่สุดไปการ์ด i
    const cur = Math.round(-target / step);
    let d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n;
    target = -(cur + d) * step;
    if (instant) rot = target;
  }
  function stepBy(k) { target = (Math.round(target / step) - k) * step; }

  /* สี/ฟอร์มของไรเดอร์ */
  const tmpC = new T.Color();
  function setForm(form, tex, belt) {
    if (belt) beltY = H * belt + .1;
    // สีฉาก (เข็มวินาที) ตามร่างของไรเดอร์ · ถอดเส้นที่เปลี่ยนสีตามร่างทั้งหมด (ผู้ใช้ 7 ธ.ค. 69 "เอาไอ้เส้นที่เคยเปลี่ยนสีตามร่างออกให้หมด") · เปลี่ยนพร้อมภาพตอนแสงสว่างสุด
    const swap = () => {
      tmpC.set(form.c1); glowMat.color.copy(tmpC);   // เหลือแค่เข็มวินาทีที่เป็นสีร่าง (ไฟขอบเป็นสีเงินคงที่แล้ว)
      if (tex) { riderMat.map = tex; riderMat.needsUpdate = true; riderImg = tex.image; riderFoot = footOf(tex); }
      curBuckle = form.buckle || [.5, .6];
    };
    if (!riderMat.map) { swap(); return Promise.resolve(); }
    // แสงแปลงร่างพุ่งออกจากเข็มขัด (ที่การ์ดเพิ่งเสียบ) สีของร่างใหม่ ขยายคลุมทั้งตัว
    flash.material.map = flashTex[form.c1] || (flashTex[form.c1] = glowTexture('rgba(255,255,255,1)', hexA(form.c1, .6))); flash.material.needsUpdate = true;
    flash.position.copy(onBuckle(.5));   // จากหัวเข็มขัดของร่างที่การ์ดเพิ่งเสียบ
    let done = false;
    return tw.add(560, (e, k) => {
      const p = Math.sin(k * Math.PI); flash.material.opacity = p; flash.scale.setScalar(1 + p * 5.2);
      if (k >= .45 && !done) { done = true; swap(); }
    }, t => t);
  }
  function hexA(h, a) { const c = new T.Color(h); return `rgba(${c.r * 255 | 0},${c.g * 255 | 0},${c.b * 255 | 0},${a})`; }

  /* กล้อง + จัดฉากตามสัดส่วนจอ */
  let ringScale = 1, introing = false, W = 1, Hh = 1, portrait = false, camBase = new T.Vector3(), look = new T.Vector3(), zoom = 0, par = { x: 0, y: 0, tx: 0, ty: 0 };
  /* จัดฉากลงพื้นที่ว่างจริงของจอ (รีวิว UI 7 ธ.ค. 69: เดิมเลื่อนด้วยเลขตายตัว ทำให้แท่น/เฟืองแตะแผงซ้าย เท้าชิดแถวเมนูลัด จอเตี้ยแถวเมนูบังเท้า
     มือถือป้ายห้องตัดไรเดอร์ที่เข่า) · opts.safe() จาก app.js คืนกรอบว่าง {l,r,t,b} เป็นพิกเซล
     เนื้อหาที่ต้องอยู่ในกรอบ: สูง = เท้า ถึงยอดหัว/ยอดมงกุฎเฟือง · กว้าง = วงการ์ดทั้งวง
     แล้วเลื่อนจุดกลางภาพไปกลางกรอบด้วย setViewOffset (ไม่เปลี่ยนมุมมอง) */
  let offX = 0, offY = 0, zbSet = -1;
  function layout() {
    W = canvas.clientWidth || window.innerWidth; Hh = canvas.clientHeight || window.innerHeight;
    renderer.setSize(W, Hh, false); camera.aspect = W / Hh;
    portrait = W / Hh < .88;   // 8 ธ.ค. 69 เดิม .82: iPad แนวตั้งหลังย่อให้พอดีส่วนที่เห็น (820×990 = .83) ต้องยังเป็นจอตั้ง · ต้องตรงกับ app.js mq() และ lite.js
    const tanH = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
    const S = (opts.safe && opts.safe(W, Hh, portrait)) || { l: 0, r: W, t: 0, b: Hh };
    ringScale = portrait ? .6 : 1; haloScale = portrait ? .56 : .66;   // จอตั้ง: วงการ์ดแคบลงเทียบตัวไรเดอร์ ไรเดอร์จึงใหญ่ขึ้น (ผู้ใช้ 7 ธ.ค. 69 "ในมือถือ...ขยายไรเดอร์ให้ใหญ่อีก")
    const ss = portrait ? .7 : .88; stage.scale.setScalar(ss); floorY = .1 * ss;   // จอตั้ง: แท่นเท่าวงการ์ด · จอนอนเล็กลงเล็กน้อย (แท่นเคยชนขอบล่างจอ 1920)
    stage.visible = !portrait;   // จอตั้งครึ่งตัว: แท่นอยู่ใต้แผงห้องทั้งหมด ไม่ต้องวาด
    let dd = 7.2, ym = 0;
    if (portrait) {
      /* จอตั้ง "ครึ่งตัว" (ผู้ใช้ 8 ธ.ค. 69 "ในมือถือซูมตัวละครเข้ามาอีก" › "ซูมแบบครึ่งตัวเลยก็ได้นะ"):
         ขอบบนแผงห้อง (S.cut) อยู่กลางต้นขา (.41H) หรือต่ำลงจนการ์ดหน้าสุดของวงพ้นขอบแผง .1 หน่วย · ยอดภาพไรเดอร์ + .1 ชิดขอบบน S.t
         วงการ์ดหดตามจอ (.36–.48) ปลายวงห่างขอบจอ 30px · ขาใต้แผงตัดด้วย clipY ต่ำกว่าขอบแผง 30px (ไม่โผล่ใต้แผง/แถวเมนูลัด)
         ขอบล่างการ์ดหน้าสุด: การ์ดยื่น .26 ขยาย 1.08 วงเอียง pivot.rotation.x (ด้านหน้าต่ำลง) · นาฬิกาหลังย่อให้รัศมีราว 46% ของความกว้างจอ */
      const cutPx = S.cut != null ? S.cut : S.b, fhc = Math.max(.25, (cutPx - S.t) / Hh), yt = H + .1, RW = R + .13;
      let yc = H * .41;
      for (let k = 0; k < 8; k++) {
        ringScale = Math.max(.36, Math.min(.48, (W / 2 - 30) * 2 * dd * tanH / (Hh * RW)));
        dd = Math.max(4.2, (yt - yc) / (2 * tanH * fhc * .97), RW * .36 / (tanH * camera.aspect * Math.max(.25, (W - 40) / W)));
        ym = yc + (cutPx - (S.t + S.b) / 2) * (2 * dd * tanH) / Hh;
        const cy = ym + .3, rr = (R + .36) * ringScale, tl = pivot.rotation.x;
        const ry = beltY - .12 - rr * Math.sin(tl) - CH / 2 * 1.08 * ringScale, rz = rr * Math.cos(tl);
        yc = Math.min(H * .41, cy + (ry - cy) * dd / (dd - rz) - .08);
      }
      clipY = yc - 30 * 2 * dd * tanH / Hh;
      haloScale = Math.max(.3, Math.min(.56, W * .46 / (2.94 * Hh / (2 * dd * tanH) * dd / (dd + 3))));
    } else {
      // ยอดมงกุฎ (ลึก 3 หน่วย ภาพย่อราว .76) · เฟืองใหญ่ข้างล้นจอได้ ไม่นับ
      const yt = Math.max(H + .25, H * .62 + (halo.position.y + CROWN_TOP * haloScale - H * .62) * .76);
      const xw = 2.08 * ringScale;   // ครึ่งความกว้างวงการ์ดทั้งวง (จอ 4:3 ปลายวงเคยแตะขอบแผงซ้าย/ลอดใต้ไอคอนลอย)
      const fw = Math.max(.25, (S.r - S.l) / W);
      /* ขอบหน้าแท่นอยู่ใกล้กล้อง บนจอจึงต่ำกว่าระดับพื้นที่ z 0 มาก (เคยชนขอบล่างจอ 1920) › ฉายขอบหน้าแท่นลงระนาบ z 0 หาเส้นล่างจริง วนซ้ำให้ลู่เข้า */
      /* จอนอน: ฉากเดินหน้าเข้ามา ให้แท่นเฟืองที่เท้าลอดใต้แถวเมนูลัดราว 20% ของความสูงแท่นบนจอ (ผู้ใช้ 7 ธ.ค. 69 "ให้เฟืองที่เท้าโดนกรอบด้านล่างทับสัก 20เปอเซน")
         S.cut = ขอบบนแถวเมนูลัด › ยึดเส้น 20% จากล่างของแท่นไว้ที่เส้นนี้ (ไม่จัดกลาง) */
      const anch = S.cut != null, cutPx = anch ? S.cut : S.b, fhc = Math.max(.25, (cutPx - S.t) / Hh);
      let yb = -.05, yc = -.05;
      for (let k = 0; k < 6; k++) {
        dd = Math.max(7.2, (yt - yc) / (2 * tanH * fhc * .94), xw / (tanH * camera.aspect * fw * .96));
        ym = anch ? yc + (cutPx - (S.t + S.b) / 2) * (2 * dd * tanH) / Hh : (yt + yb) / 2;
        const cy = ym + .3, pr = (y, z) => cy + (y * ss - cy) * dd / (dd - z * ss);   // ฉายจุดของแท่นลงระนาบ z 0
        yb = Math.min(-.05, pr(-.39, 2.22));   // ขอบล่างวงพื้น (ลดลงไปใต้ชั้นล่าง 7 ธ.ค. 69)
        yc = anch ? yb + .2 * (Math.max(pr(.1, -1.45), pr(0, -1.9), pr(-.1, -2.22)) - yb) : yb;
      }
      clipY = -1e3;
    }
    look.set(0, ym, 0); camBase.set(0, ym + .3, dd);
    offX = W / 2 - (S.l + S.r) / 2; offY = Hh / 2 - (S.t + S.b) / 2; zbSet = -1;
    scene.fog.near = dd + .6; scene.fog.far = dd + 8;   // เฟืองฉากหลังลึก 3 หน่วย จางราว 1 ใน 3
    if (!introing) { pivot.scale.setScalar(ringScale); halo.scale.setScalar(haloScale); }
    camera.updateProjectionMatrix();
  }

  /* ตัวชี้ + การลาก */
  const ray = new T.Raycaster(), ndc = new T.Vector2();
  let drag = null, hover = -1, lastMove = 0;
  function pick(ev) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects([rider].concat(cards.map(c => c.children[0]), cards.map(c => c.children[1])), false);
    for (const h of hits) {
      if (h.object === rider) { if (riderHit(h.uv)) return { rider: true }; continue; }
      if ((cards[h.object.userData.card].userData.vis ?? 1) < .35) continue;   // การ์ดฝั่งหลังที่จางอยู่ กดไม่ได้
      return { card: h.object.userData.card };
    }
    return null;
  }
  let alphaCanvas = null, alphaSrc = null;
  function riderHit(uv) {
    if (!riderImg || !uv) return false;
    if (alphaSrc !== riderImg) {
      alphaSrc = riderImg; alphaCanvas = document.createElement('canvas'); alphaCanvas.width = 96; alphaCanvas.height = 144;
      alphaCanvas.getContext('2d', { willReadFrequently: true }).drawImage(riderImg, 0, 0, 96, 144);
    }
    const a = alphaCanvas.getContext('2d').getImageData(Math.min(95, uv.x * 96 | 0), Math.min(143, (1 - uv.y) * 144 | 0), 1, 1).data[3];
    return a > 40;
  }
  const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); return () => el.removeEventListener(ev, fn, o); };
  const offs = [];
  let locked = false;
  offs.push(on(canvas, 'pointerdown', ev => {
    if (locked) return;
    drag = { x: ev.clientX, y: ev.clientY, t: target, moved: 0, v: 0, lx: ev.clientX, lt: performance.now() };
    canvas.setPointerCapture(ev.pointerId);
  }));
  offs.push(on(canvas, 'pointermove', ev => {
    par.tx = (ev.clientX / W - .5); par.ty = (ev.clientY / Hh - .5);
    if (drag) {
      const dx = ev.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(ev.clientY - drag.y));
      const now = performance.now(); drag.v = (ev.clientX - drag.lx) / Math.max(1, now - drag.lt); drag.lx = ev.clientX; drag.lt = now;
      target = drag.t + dx * (portrait ? .011 : .0062);
      return;
    }
    if (locked || now() - lastMove < 40) return; lastMove = now();
    const p = pick(ev), h = p && p.card !== undefined ? p.card : -1;
    canvas.style.cursor = p ? 'pointer' : 'grab';
    if (h !== hover) { hover = h; }
  }));
  const now = () => performance.now();
  offs.push(on(canvas, 'pointerup', ev => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.moved < 7) {
      const p = pick(ev);
      if (p && p.rider) opts.onRider && opts.onRider();
      else if (p && p.card !== undefined) { if (p.card === front) opts.onActivate && opts.onActivate(p.card); else setFront(p.card); }
      target = Math.round(target / step) * step;
      return;
    }
    target = Math.round((target + Math.max(-1.6, Math.min(1.6, d.v)) * 70 * (portrait ? .011 : .0062)) / step) * step;   // ปัดตามแรงเหวี่ยง
  }));
  offs.push(on(canvas, 'pointerleave', () => { par.tx = par.ty = 0; hover = -1; }));
  offs.push(on(canvas, 'wheel', ev => { if (locked) return; ev.preventDefault(); if (Math.abs(ev.deltaY) + Math.abs(ev.deltaX) > 4) wheelStep(ev.deltaY + ev.deltaX); }, { passive: false }));
  let wheelT = 0;
  function wheelStep(d) { const t = now(); if (t - wheelT < 260) return; wheelT = t; stepBy(d > 0 ? 1 : -1); }

  /* เข้าห้อง: การ์ดหน้าสุดลอยออกมาเสียบเข็มขัด */
  let inserted = null, entering = -1;
  async function enter(i, onInsert) {
    locked = true; setFront(i); entering = i;
    for (let k = 0; k < 60 && Math.abs(rot - target) > .004; k++) await new Promise(r => setTimeout(r, 16));
    rot = target;
    const cd = cards[i]; inserted = cd;
    scene.attach(cd);
    const p0 = cd.position.clone(), q0 = cd.quaternion.clone(), qF = new T.Quaternion();
    const p2 = onBuckle(.34), p1 = new T.Vector3(p2.x * .5 + look.x * .3, beltY + .9, 1.6);   // กลางการ์ดลงตรงหัวเข็มขัดจริงในภาพ (บนจอ)
    await tw.add(360, e => { cd.position.lerpVectors(p0, p1, e); cd.quaternion.slerpQuaternions(q0, qF, e); cd.scale.setScalar(1 + e * .25); }, easeOut);
    await tw.add(230, e => { cd.position.lerpVectors(p1, p2, e); cd.scale.setScalar(1.25 - e * 1.0); cd.rotation.x = -e * .25; }, t => t * t);
    onInsert && onInsert();   // app.js เรียก setForm › แสงแปลงร่างจากเข็มขัด
    await tw.add(120, e => { cd.scale.setScalar(.25 * (1 - e)); });
    cd.visible = false;
    zoomTo(1, 540);
  }
  async function leave() {
    zoomTo(0, 800);
    const cd = inserted;
    if (cd) {
      spin.attach(cd);
      cd.position.copy(cd.userData.home); cd.quaternion.copy(cd.userData.hq); cd.scale.setScalar(.01); cd.rotation.x = 0; cd.visible = true;
      cd.quaternion.copy(cd.userData.hq);
      await tw.add(560, e => cd.scale.setScalar(Math.max(.01, e)), easeBack);
    }
    inserted = null; entering = -1;
    locked = false;
  }
  function zoomTo(z, ms) { const z0 = zoom; return tw.add(ms, e => { zoom = z0 + (z - z0) * e; }); }

  /* ฉากเปิด: วงแหวนหมุนเข้าพร้อมกางออก */
  async function intro() {
    introing = true; quiet = true;
    pivot.scale.setScalar(.01); halo.scale.setScalar(.6 * haloScale);
    rot = target - TAU * 1.25;
    await Promise.all([
      tw.add(1100, e => { pivot.scale.setScalar(Math.max(.01, e * ringScale)); }, easeBack),
      tw.add(1300, e => { halo.scale.setScalar((.6 + .4 * e) * haloScale); }, easeOut),
    ]);
    for (let k = 0; k < 90 && Math.abs(rot - target) > .01; k++) await new Promise(r => setTimeout(r, 16));
    introing = false; quiet = false; front = -1;
  }

  /* จุดเหนือหัวไรเดอร์บนจอ (สำหรับลูกโป่งคำพูด) */
  const v3 = new T.Vector3();
  /* ปลายวงการ์ดซ้าย/ขวาบนจอ (พิกเซล) ณ ท่าพัก ไม่รวมพารัลแลกซ์ ใช้วางปุ่มหมุน ‹ › (app.js placeArrows) */
  const cam2 = new T.PerspectiveCamera();
  function ringEnds() {
    cam2.copy(camera); cam2.position.copy(camBase); cam2.lookAt(look.x, look.y, 0);
    cam2.setViewOffset(W, Hh, offX, offY, W, Hh); cam2.updateMatrixWorld();
    const x = (R + .13) * ringScale, y = beltY - .12, pr = s => { v3.set(s * x, y, 0).project(cam2); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * Hh]; };
    const l = pr(-1), r = pr(1); return { l: l[0], r: r[0], y: (l[1] + r[1]) / 2 };
  }
  function headPos() { v3.set(rider.position.x + .35, rider.position.y + H * .42, 0).project(camera); return { x: (v3.x + 1) / 2 * W, y: (1 - v3.y) / 2 * Hh }; }
  function beltPos() { v3.copy(buckleAt()).project(camera); return { x: (v3.x + 1) / 2 * W, y: (1 - v3.y) / 2 * Hh }; }

  /* วนเฟรม */
  const qA = new T.Quaternion(), qB = new T.Quaternion(), AX_X = new T.Vector3(1, 0, 0), AX_Y = new T.Vector3(0, 1, 0), CARD_LEAN = -.12;
  let raf = 0, last = now(), alive = true, frames = 0, fpsT0 = 0, fpsLast = 0, fpsCb = null, sleeping = false, capMs = 0, drawT = 0;   // capMs = จำกัดเฟรม (เครื่องช้า 30 เฟรม/วิ ฉากขยับช้าอยู่แล้ว ภาพเหมือนเดิม)   // sleeping = มีชั้นเปิดหน้าทับเต็มจอ ไม่ต้องวาด (ประหยัดเครื่องตอนเล่นเกม)
  const cp = new T.Vector3();
  function frame(t) {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    if (sleeping) { last = t; fpsLast = 0; return; }
    if (capMs && t - drawT < capMs * .75) return; drawT = t;   // .75: จอ 60 Hz วาดเว้นเฟรม · จอที่โดนจำกัด 30 อยู่แล้ววาดทุกเฟรม
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    tw.tick(t);
    rot += (target - rot) * Math.min(1, dt * (drag ? 22 : 7.5));
    spin.rotation.y = rot;
    const n = rooms.length;
    if (n && !quiet) {
      const f = ((Math.round(-rot / step) % n) + n) % n;
      if (f !== front) { front = f; opts.onFront && opts.onFront(f); }
      const lit = entering >= 0 ? entering : (locked ? -1 : front);   // การ์ดที่มีแสง: หน้าสุด หรือใบที่กำลังลอยไปเสียบเข็มขัด
      { const c = cards[lit], on = c && c.scale.x > .2;
        if (c) { c.userData.face.getWorldPosition(cardP); cardLight.position.set(cardP.x, cardP.y + .1, cardP.z + .55); cardLight.color.lerp(cardC.set(rooms[lit].c1), Math.min(1, dt * 6)); }
        cardLight.intensity += ((on ? 5 : 0) - cardLight.intensity) * Math.min(1, dt * 5); }
      cards.forEach((c, i) => {   // การ์ดที่อยู่หน้าสุด/ชี้เมาส์ สว่างขึ้น
        // เห็นการ์ดครบทั้งวงอีกครั้ง (ผู้ใช้ 7 ธ.ค. 69 "ทำให้เห็นการ์ดที่อยู่ด้านหลังแบบตอนแรกเลย แต่ว่าจัดตำแหน่งให้อยู่ด้านหน้าของเฟืองหลัง")
        // การ์ดฝั่งหลังลึกราว 1.9 หน่วย เฟืองฉากหลังลึก 3 หน่วย การ์ดจึงอยู่หน้าเฟืองเสมอ (renderOrder 2 + depthTest ไม่มีเฟืองทับการ์ด)
        const vis = 1;
        c.userData.vis = vis; c.visible = vis > .01;
        c.userData.face.material.opacity = vis; c.children[1].material.opacity = vis; c.children[2].visible = vis > .5;
        const gl = c.children[3], gw = (i === lit ? .9 : 0) * vis;
        gl.material.opacity += (gw - gl.material.opacity) * Math.min(1, dt * 6); gl.visible = gl.material.opacity > .01;
        const m = c.userData.face.material, want = i === front ? 1.0 : (i === hover ? .95 : .78);
        const v = m.color.r + (want - m.color.r) * Math.min(1, dt * 8); m.color.setScalar(v);
        if (c !== inserted) {   // การ์ดหน้าสุด/ที่ชี้ ยื่นออกมาเล็กน้อย
          // ตั้งตรงในโลก (หักมุมเอียงของวงออก) แล้วเอนหลังเล็กน้อยรับกล้องที่มองลงมา การ์ดทุกใบจึงตั้งฉากสวยไม่ล้มหน้าล้มหลังตามวง
          qA.setFromAxisAngle(AX_Y, -rot); qB.setFromAxisAngle(AX_X, -pivot.rotation.x); qA.multiply(qB);
          qB.setFromAxisAngle(AX_Y, rot + c.userData.a); qA.multiply(qB); qB.setFromAxisAngle(AX_X, CARD_LEAN); qA.multiply(qB); c.quaternion.copy(qA);
          // การ์ดหน้าสุดยื่นออกมาและใหญ่ขึ้น การ์ดอื่นเล็กลงเล็กน้อย (รีวิว UI 7 ธ.ค. 69)
          const ws = i === front ? 1.08 : (i === hover ? 1.02 : .92), wz = i === front ? .26 : 0;
          c.scale.setScalar(c.scale.x + (ws - c.scale.x) * Math.min(1, dt * 10));
          const f = c.userData.face; f.position.z += (wz - f.position.z) * Math.min(1, dt * 8); c.children[1].position.z = f.position.z - .006; c.children[3].position.z = f.position.z - .05;
        }
      });
    }
    // กลไกหลัง + วงพื้นหมุนตามวงการ์ด (ผู้ใช้ "เฟืองการ์ดกับเฟืองหลังให้มันสัมพันธ์กัน")
    const dr = rot - rotLast; rotLast = rot;
    // กลไกนาฬิกา: ล้อจังหวะเดินทีละก้าว (+ มุมวงการ์ด × KD) ล้ออื่นตามอัตราทด · จักรตุ้ม/กระเดื่องแกว่ง · เข็มบอกเวลาจริงเสมอ ไม่หมุนตามวง (ผู้ใช้ 7 ธ.ค. 69 "แสดงผลตามเวลาจริง")
    drv += dr * KD; const bt0 = CK.beat(t / 1000), u = bt0.u + drv;
    clockParts.forEach(p => { p.obj.rotation.z = p.ph + u * p.w; });
    balG.rotation.z = CK.balAngle(bt0.bt); springG.rotation.z = balG.rotation.z * .35; forkG.rotation.z = CK.forkAngle(bt0.bt);
    { const ha = CK.handAngles(); hourH.rotation.z = ha.h; minH.rotation.z = ha.m; secH.rotation.z = ha.s; }
    floorGear.rotation.z -= dt * .04 + dr * .9;
    const bob = Math.sin(t / 900) * .02;
    pivot.position.set(0, beltY - .12 + bob * .6, 0);
    rider.position.y = H / 2 + floorY - riderFoot * H - .01;   // ฝ่าเท้าจมผิวแท่น .01 ไม่ลอย (ไม่ขยับขึ้นลงตาม bob)
    par.x += (par.tx - par.x) * Math.min(1, dt * 3); par.y += (par.ty - par.y) * Math.min(1, dt * 3);
    // กล้อง: ลอยตามเมาส์เล็กน้อย + ซูมเข้าเข็มขัดตอนเข้าห้อง
    cp.copy(camBase); cp.x += par.x * .7; cp.y -= par.y * .35;
    const zb = ease(zoom);
    clipPl.constant = -(clipY - zb * 30);   // ซูมเข้าเข็มขัด (เข้าห้อง) เลิกตัดขา
    if (zb !== zbSet) { zbSet = zb; camera.setViewOffset(W, Hh, offX * (1 - zb), offY * (1 - zb), W, Hh); }   // ซูมเข้าเข็มขัด: กลับมากลางจอ
    cp.lerp(new T.Vector3(0, beltY + .25, 3.1), zb);
    camera.position.copy(cp);
    camera.lookAt(look.x * (1 - zb), look.y + (beltY - look.y) * zb, 0);
    renderer.render(scene, camera);
    if (fpsCb) {
      // หน้าอยู่ในแท็บ/แผงที่ซ่อน เฟรมโดนหน่วง (ช่องว่างเกินครึ่งวินาที) › เริ่มวัดใหม่ ไม่ตัดสินว่าเครื่องช้า
      // (เคยสลับเป็นโหมดเบาเองทั้งที่เครื่องไม่ช้า ผู้ใช้เห็นฟันเฟืองหาย 7 ธ.ค. 69)
      if (document.hidden || (fpsLast && t - fpsLast > 500)) { frames = 0; fpsT0 = 0; }
      fpsLast = t; frames++; if (!fpsT0) fpsT0 = t;
      if (t - fpsT0 > 2500) { const cb = fpsCb; fpsCb = null; cb(frames * 1000 / (t - fpsT0)); }
    }
  }
  function measureFps(cb) { frames = 0; fpsT0 = 0; fpsLast = 0; fpsCb = cb; }
  function capFps(f) { capMs = f ? 1000 / f : 0; }

  // จัดใหม่ทันที + อีกครั้งหลังแผงต่าง ๆ เลื่อนเสร็จ (transition .35 วิ) กรอบว่างจึงไม่ค้างค่าระหว่างเลื่อน
  let rlT = 0;
  const ro = new ResizeObserver(() => { layout(); clearTimeout(rlT); rlT = setTimeout(() => alive && layout(), 480); }); ro.observe(canvas);
  layout(); raf = requestAnimationFrame(frame);

  return {
    setRooms, setFront, stepBy, setForm, enter, leave, intro, headPos, beltPos, ringEnds, measureFps, capFps, loader, relayout: layout,
    _dbg: { scene, rider, pivot, spin, halo, camera, renderer },
    get front() { return front; }, get locked() { return locked; }, set locked(v) { locked = v; },
    get portrait() { return portrait; }, set sleep(v) { sleeping = !!v; },
    texture(url) { return new Promise(res => loader.load(url, t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; res(t); }, undefined, () => res(null))); },
    dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); offs.forEach(f => f()); renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); }
  };
}

function supported() {
  try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; }
}
window.Engine = { create, supported };
})();
