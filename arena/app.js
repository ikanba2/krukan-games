/* Techno Arena · KruKan.in.th · สร้างด้วย tools/arena/build.py */
const Catalog = {"version":3,"note":"แหล่งข้อมูลเดียวของไอเทม ราคา สกิล และสูตรแต้ม ใช้ทั้งเกม (build.py ฝังลงหน้าเว็บ) และเซิร์ฟเวอร์ (build.py เขียน Catalog.gs)","xp":{"perCourse":1000,"chapter":{"prac":40,"battle":30,"pre":10,"postPass":30,"postScore":20,"workGraded":50,"workPending":20},"final":150,"postPassAt":60},"level":{"div":25,"max":60},"daily":{"xp":30,"tp":20},"grind":{"secs":360,"stageBase":14,"stageStep":3,"quiz":8,"runMax":120,"dayMax":120,"share":0.3},"duel":{"start":1000,"k":28,"perDay":10,"tpWin":5,"tpLose":2,"weekWin":3,"weekLose":1},"leagues":[{"id":"bronze","name":"Bronze","th":"บรอนซ์","min":0,"color":"#d08a52"},{"id":"silver","name":"Silver","th":"ซิลเวอร์","min":1050,"color":"#c8d4e6"},{"id":"gold","name":"Gold","th":"โกลด์","min":1150,"color":"#ffd34f"},{"id":"platinum","name":"Platinum","th":"แพลทินัม","min":1250,"color":"#5ef2d6"},{"id":"diamond","name":"Diamond","th":"ไดมอนด์","min":1350,"color":"#7fb4ff"},{"id":"legend","name":"Legend","th":"ตำนาน","min":1450,"color":"#ff5cc8"}],"slots":[{"id":"base","th":"ร่างและใบหน้า"},{"id":"hair","th":"ทรงผม"},{"id":"top","th":"เสื้อ/ชุด"},{"id":"bottom","th":"ท่อนล่าง"},{"id":"shoes","th":"รองเท้า"},{"id":"acc","th":"เครื่องประดับคอ"}],"partPrice":{"base":300,"hair":80,"top":120,"bottom":90,"shoes":60,"acc":50},"weapons":[{"id":"Dagger","th":"มีดสั้นไบต์","hand":"main","style":"blade","price":0,"atk":0.95,"spd":1.15,"range":1.9},{"id":"Bow_Wooden","th":"ธนูไม้สัญญาณ","hand":"both","style":"ranged","price":0,"atk":0.9,"spd":1.0,"range":9},{"id":"Orb_Data","th":"คทาข้อมูล","hand":"both","style":"magic","price":0,"atk":0.92,"spd":1.0,"range":8,"code":true},{"id":"Twin_Blade","th":"ดาบคู่สายลม","hand":"both","style":"dual","twin":true,"mesh":"Claymore","scale":0.6,"tint":"#2fd3c4","tintK":0.7,"price":0,"atk":0.9,"spd":1.15,"range":1.9},{"id":"Axe_Small","th":"ขวานพิกเซล","hand":"main","style":"blade","price":120,"atk":1.05,"spd":1.0,"range":2.0},{"id":"Dagger_2","th":"มีดทองคำ","hand":"main","style":"blade","price":140,"atk":1.02,"spd":1.2,"range":1.9},{"id":"Hammer_Small","th":"ค้อนดีบัก","hand":"main","style":"blade","price":150,"atk":1.08,"spd":0.92,"range":2.0},{"id":"Twin_Fang","th":"เขี้ยวคู่ทองคำ","hand":"both","style":"dual","twin":true,"mesh":"Dagger_2","scale":1.25,"price":150,"atk":1.02,"spd":1.2,"range":1.85,"grant":"offhand:Dagger_Off"},{"id":"Axe","th":"ขวานศึกเซิร์ฟเวอร์","hand":"main","style":"blade","price":200,"atk":1.14,"spd":0.9,"range":2.2},{"id":"Bow_Wooden2","th":"ธนูพรานแบนด์วิดท์","hand":"both","style":"ranged","price":120,"atk":0.94,"spd":1.05,"range":9.5},{"id":"Staff_Crystal","th":"คทาคริสตัลควอนตัม","hand":"both","style":"magic","price":180,"atk":1.03,"spd":0.95,"range":9,"code":true},{"id":"Claymore","th":"ดาบใหญ่ไบนารี","hand":"both","style":"great","price":220,"atk":1.35,"spd":0.8,"range":2.7},{"id":"Bow_Golden","th":"ธนูทองเฟิร์มแวร์","hand":"both","style":"ranged","price":240,"atk":0.98,"spd":1.05,"range":10},{"id":"Axe_Double","th":"ขวานคู่โอเวอร์คล็อก","hand":"both","style":"great","price":260,"atk":1.48,"spd":0.76,"range":2.6},{"id":"Hammer_Double","th":"ค้อนยักษ์คอมไพล์","hand":"both","style":"great","price":280,"atk":1.54,"spd":0.72,"range":2.6},{"id":"Twin_Shade","th":"ดาบคู่เงาควอนตัม","hand":"both","style":"dual","twin":true,"mesh":"Claymore","scale":0.66,"tint":"#7a3cff","tintK":0.7,"price":280,"atk":1.04,"spd":1.18,"range":2.0},{"id":"Staff_Nova","th":"คทาโนวาซูเปอร์โนวา","hand":"both","style":"magic","price":300,"atk":1.18,"spd":0.95,"range":10,"code":true},{"id":"Bow_Evil","th":"ธนูไวรัสสีเลือด","hand":"both","style":"ranged","price":300,"atk":1.05,"spd":1.0,"range":10},{"id":"Scythe","th":"เคียวคอมไพเลอร์","hand":"both","style":"great","price":320,"atk":1.46,"spd":0.85,"range":2.9}],"offhands":[{"id":"none","th":"มือว่าง","price":0,"def":0,"block":false},{"id":"Shield_Round","th":"โล่กลมพิทักษ์","price":0,"def":0.1,"block":true},{"id":"Shield_Round_2","th":"โล่กลมขาวไฟร์วอลล์","price":140,"def":0.12,"block":true},{"id":"Shield_Heater","th":"โล่หยดน้ำแอนตี้ไวรัส","price":160,"def":0.14,"block":true},{"id":"Shield_Heater_2","th":"โล่เหล็กเข้ารหัส","price":180,"def":0.16,"block":true},{"id":"Shield_Celtic_Golden","th":"โล่ทองเคลติก","price":260,"def":0.18,"block":true},{"id":"Dagger_Off","th":"มีดมือรอง","mesh":"Dagger","price":150,"atk":0.1,"def":0,"block":false,"dual":true,"legacy":true},{"id":"Orb_Off","th":"ลูกแก้วเสริมพลัง","code":true,"price":160,"atk":0.06,"def":0.06,"block":false}],"forge":{"max":5,"price":[80,140,220,320,450],"atk":0.05,"names":["มาตรฐาน","นีออน","พลาสมา","ทองคำ","ควอนตัม","ตำนาน"],"glow":["#9fb3c8","#38e8ff","#7b6cff","#ffd34f","#ff4fd8","#ffffff"]},"dyes":[{"id":"none","th":"สีเดิม","hex":"","price":0},{"id":"cyan","th":"ฟ้านีออน","hex":"#29d9ff","price":40},{"id":"pink","th":"ชมพูไรเดอร์","hex":"#ff3fa4","price":40},{"id":"violet","th":"ม่วงจักรวาล","hex":"#8b5cff","price":40},{"id":"lime","th":"เขียวไบต์","hex":"#7dff5a","price":40},{"id":"amber","th":"ส้มอำพัน","hex":"#ffab2e","price":40},{"id":"crimson","th":"แดงเพลิง","hex":"#ff3b4e","price":40},{"id":"ice","th":"ขาวน้ำแข็ง","hex":"#dff6ff","price":50},{"id":"night","th":"ดำราตรี","hex":"#2a2f45","price":50},{"id":"teal","th":"เขียวทะเล","hex":"#19c9a6","price":40},{"id":"sky","th":"น้ำเงินฟ้า","hex":"#3d7bff","price":40},{"id":"rose","th":"ทองชมพู","hex":"#ffb3c8","price":50}],"finishes":[{"id":"matte","th":"การ์ตูนมาตรฐาน","price":0},{"id":"chrome","th":"โครเมียม","price":160},{"id":"gold","th":"ทองคำ","price":260},{"id":"holo","th":"โฮโลแกรม","price":320},{"id":"obsidian","th":"หินออบซิเดียน","price":300},{"id":"crystal","th":"คริสตัล","price":380}],"auras":[{"id":"none","th":"ไม่มี","price":0},{"id":"frost","th":"เกล็ดน้ำแข็ง","color":"#9fe8ff","price":150},{"id":"flame","th":"เปลวเพลิง","color":"#ff7a2e","price":150},{"id":"volt","th":"สายฟ้า","color":"#fff06a","price":170},{"id":"leaf","th":"ใบไม้ผลิ","color":"#7dff8a","price":150},{"id":"void","th":"ความว่างเปล่า","color":"#b26bff","price":220},{"id":"star","th":"ฝุ่นดาว","color":"#ffe9a8","price":260}],"trails":[{"id":"cyan","th":"ฟ้า","color":"#38e8ff","price":0},{"id":"pink","th":"ชมพู","color":"#ff4fb8","price":60},{"id":"gold","th":"ทอง","color":"#ffd34f","price":60},{"id":"green","th":"เขียว","color":"#6dff8e","price":60},{"id":"violet","th":"ม่วง","color":"#a77bff","price":60},{"id":"white","th":"ขาวแสง","color":"#ffffff","price":90}],"families":[{"id":"CS","th":"วิทยาการคำนวณ","match":["วิทยาการคำนวณ","CS-"],"color":"#38e8ff","icon":"</>"},{"id":"DT","th":"ออกแบบและเทคโนโลยี","match":["ออกแบบ","DT-"],"color":"#ffab2e","icon":"DT"},{"id":"IT","th":"เทคโนโลยีสารสนเทศ","match":["สารสนเทศ","โปรแกรม","เว็บ","โครงงาน","IT-"],"color":"#6dff8e","icon":"IT"},{"id":"MATH","th":"คณิตศาสตร์","match":["คณิต","MATH"],"color":"#ff4fb8","icon":"Σ"},{"id":"GEN","th":"วิชาอื่น","match":[],"color":"#a77bff","icon":"★"}],"skills":[{"id":"loop_strike","family":"CS","th":"Loop Strike","desc":"พุ่งฟันวนซ้ำ 3 รอบ เหมือนลูปที่ทำงานซ้ำ","unlock":150,"cd":9,"kind":"dash3","power":0.75},{"id":"if_shield","family":"CS","th":"If Shield","desc":"ถ้าโดนโจมตีภายใน 3 วินาที สะท้อนความเสียหายกลับ","unlock":500,"cd":13,"kind":"reflect","power":1.2},{"id":"maker_turret","family":"DT","th":"Maker Turret","desc":"สร้างป้อมยิงอัตโนมัติ 7 วินาที","unlock":150,"cd":14,"kind":"turret","power":0.35},{"id":"proto_wall","family":"DT","th":"Prototype Wall","desc":"ตั้งกำแพงต้นแบบกันกระสุนและดันศัตรูออก","unlock":500,"cd":12,"kind":"wall","power":0.4},{"id":"firewall","family":"IT","th":"Firewall","desc":"วงไฟร์วอลล์เผาผู้บุกรุกรอบตัว","unlock":150,"cd":11,"kind":"ring","power":0.22},{"id":"packet_storm","family":"IT","th":"Packet Storm","desc":"ยิงแพ็กเก็ตข้อมูลติดตามเป้า 6 ลูก","unlock":500,"cd":12,"kind":"homing","power":0.38},{"id":"vector_lance","family":"MATH","th":"Vector Lance","desc":"ลำแสงเวกเตอร์พุ่งตรงทะลุทุกอย่าง","unlock":150,"cd":10,"kind":"beam","power":1.5},{"id":"prime_crit","family":"MATH","th":"Prime Crit","desc":"3 การโจมตีถัดไปติดคริติคอลแน่นอน","unlock":500,"cd":14,"kind":"crit3","power":1.0},{"id":"nova","family":"GEN","th":"Nova Burst","desc":"ระเบิดพลังรอบตัว ผลักศัตรูกระเด็น","unlock":150,"cd":10,"kind":"nova","power":1.1},{"id":"recover","family":"GEN","th":"Recover","desc":"ฟื้นพลังชีวิต 18%","unlock":500,"cd":16,"kind":"heal","power":0.18}],"ults":{"blade":{"th":"Rider Finisher","desc":"กระโดดฟันลงพื้นเกิดคลื่นกระแทก"},"great":{"th":"Quake Breaker","desc":"ทุบพื้นแตก ศัตรูรอบตัวลอยขึ้น"},"magic":{"th":"Meteor Code","desc":"เรียกอุกกาบาตข้อมูลถล่ม 5 ลูก"},"ranged":{"th":"Arrow Rain","desc":"ห่าธนูแสงตกลงรอบเป้าหมาย"},"dual":{"th":"Phantom Dance","desc":"หายตัวฟันรอบเป้า 6 ครั้ง"}},"names":{"bad":["ควย","เหี้ย","สัส","มึง","กู","ส้นตีน","หี","แตด","fuck","shit","bitch"]},"chars":[{"id":"shibu","th":"ชิบุ","en":"Shibu","male":false,"parts":["base","hair","top","bottom","shoes","acc"],"note":"เสื้อนักเรียนเท่ ๆ กับกระโปรงพลีต"},{"id":"shino","th":"ชิโนะ","en":"Shino","male":false,"parts":["base","hair","top","bottom","shoes","acc"],"note":"ผมยาวมัดสูง พร้อมลุยทุกด่าน"},{"id":"vita","th":"วีต้า","en":"Vita","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"ชุดกระโปรงยาวสายเวท"},{"id":"vivi","th":"วีวี่","en":"Vivi","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"เดรสสดใส ผมทวินเทล"},{"id":"rubin","th":"รูบิน","en":"Rubin","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"สง่างามสายอัศวินหญิง"},{"id":"dshibu","th":"ชิบุดาร์ก","en":"Dark Shibu","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"โหมดมืดของชิบุ"},{"id":"hairf","th":"ฮานะ","en":"Hana","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"ผมสั้นคล่องแคล่ว"},{"id":"fumiriya","th":"ฟุมิริยะ","en":"Fumiriya","male":true,"parts":["base","hair","top","bottom","shoes","acc"],"note":"หนุ่มนักเรียนสายบู๊"},{"id":"hairm","th":"เคนตะ","en":"Kenta","male":true,"parts":["base","hair","top","bottom","shoes"],"note":"หนุ่มเสื้อฮู้ดสายเทค"},{"id":"preseta","th":"เอมิ","en":"Emi","male":false,"fixed":true,"parts":["base","hair","top","bottom","shoes"],"note":"ผมบ๊อบน้ำตาล เสื้อคลุมมีฮู้ดสบาย ๆ (ชุดตายตัว)"},{"id":"presetb","th":"มิโอะ","en":"Mio","male":false,"fixed":true,"parts":["base","hair","top","bottom","shoes"],"note":"ผมม่วงยาว หูกระต่าย แจ็กเก็ตเบสบอล (ชุดตายตัว)"},{"id":"presetc","th":"ริคุ","en":"Riku","male":true,"fixed":true,"parts":["base","hair","top","bottom","shoes"],"note":"หนุ่มผมดำ แจ็กเก็ตสปอร์ตคอสูง (ชุดตายตัว)"},{"id":"taiga","th":"ไทกะ","en":"Taiga","male":true,"parts":["base","hair","top","bottom","shoes","acc"],"note":"ผมแดงเพลิง เครื่องแบบแดงขลิบทอง"},{"id":"yuki","th":"ยูกิ","en":"Yuki","male":true,"parts":["base","hair","top","bottom","shoes"],"note":"ผมขาวเงิน ฮู้ดสองสีโทนน้ำแข็ง"},{"id":"raiden","th":"ไรเด็น","en":"Raiden","male":true,"parts":["base","hair","top","bottom","shoes"],"note":"ผมทองตาม่วง ฮู้ดลายสายฟ้า"}],"dyeSlots":["hair","top","bottom","shoes","acc"],"starter":[{"code":"CS-M1","title":"วิทยาการคำนวณ","family":"CS","xp":420},{"code":"DT-M1","title":"การออกแบบฯ","family":"DT","xp":260},{"code":"IT-M1-1","title":"คอมพิวเตอร์ซอฟต์แวร์","family":"IT","xp":180},{"code":"MATH-M2-ADD","title":"คณิตศาสตร์เพิ่มเติม","family":"MATH","xp":140}]};
const ArenaCfg = {"url": "https://script.google.com/macros/s/AKfycbzc0MyPQ_eiHeQAs_jV6373tYxpou37iRrisu9VRALQdSFkpoa_UTkZMOD4ug-bGxqK8Q/exec"};
/* ---- 10-engine.js ---- */
/* ===== Engine: ตัววาด 3D + แสงเรือง (bloom) + โทนสีภาพยนตร์ + มุมมืด + ภาพสั่นตอนโดนตี =====
   วาดฉากลงเป้า HDR แล้วผ่านชุดเชดเดอร์: ตัดส่วนสว่าง › เบลอแบบลดขนาดหลายชั้น › รวมกลับ › ACES › sRGB
   ความละเอียดภาพปรับเองตามความเร็วเครื่อง (dynamic resolution): เครื่องแรงวาดละเอียดกว่าจอ (คมขึ้น) เครื่องช้าลดทีละขั้นให้ลื่น
   ผู้เล่นเลือกเองได้: อัตโนมัติ / คมสุด / สูง / ประหยัด (เก็บในเครื่อง) · มีเชดเดอร์เพิ่มความคมแบบไม่เกิดขอบขาว */
const Engine = (() => {
  const E = {};
  let renderer, W = 1, H = 1, dpr = 1, rtScene, bloomRTs = [], fsGeo, fsCam, fsScene, fsMesh;
  let matBright, matDown, matUp, matComp;
  const clock = { t: 0, dt: 0, last: performance.now(), scale: 1, hitstop: 0 };
  E.clock = clock;
  E.quality = 2; // 2 = สูง 1 = กลาง 0 = ประหยัด
  E.fx = { bloom: 0.3, threshold: 1.55, exposure: 1.04, vignette: 0.16, aberr: 0, flash: 0, flashColor: new THREE.Color(1, 1, 1), sat: 1.1, sharp: 0.3 };
  E.GFX = { auto: 'อัตโนมัติ', ultra: 'คมสุด', high: 'สูง', low: 'ประหยัด' };
  let dprTarget = 1, dprWant = 1, dprMin = 0.7, slowStreak = 0, fastStreak = 0, downs = 0;
  E.loops = new Set();
  let scene = null, camera = null, fpsAcc = 0, fpsN = 0, fpsT = 0, autoQ = true, fpsSkip = 2;

  const vsFull = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

  function fsMat(frag, uniforms) {
    return new THREE.ShaderMaterial({ vertexShader: vsFull, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
  }

  function makeTargets() {
    rtScene && rtScene.dispose(); bloomRTs.forEach(r => r.dispose()); bloomRTs = [];
    const w = Math.max(1, Math.floor(W * dpr)), h = Math.max(1, Math.floor(H * dpr));
    rtScene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: E.quality >= 1 ? 4 : 0, depthBuffer: true });
    rtScene.texture.colorSpace = THREE.LinearSRGBColorSpace;
    const levels = E.quality >= 1 ? 5 : 4;
    let bw = Math.max(1, w >> 1), bh = Math.max(1, h >> 1);
    for (let i = 0; i < levels; i++) {
      bloomRTs.push(new THREE.WebGLRenderTarget(bw, bh, { type: THREE.HalfFloatType, depthBuffer: false }));
      bw = Math.max(1, bw >> 1); bh = Math.max(1, bh >> 1);
    }
  }

  E.init = function (canvas) {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0xbfe0f7, 1);
    const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1100);
    E.mobile = mobile;
    E.quality = mobile ? 1 : 2;
    E.renderer = renderer;
    let g = 'low'; try { g = localStorage.getItem('arena_gfx') || 'low'; } catch (e) { }
    const q = new URLSearchParams(location.search).get('q');
    if (q !== null) g = ['low', 'high', 'ultra'][Math.max(0, Math.min(2, +q))];
    applyGfx(E.GFX[g] ? g : 'low');
    fsGeo = new THREE.BufferGeometry();
    fsGeo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    fsGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    fsScene = new THREE.Scene();
    fsMesh = new THREE.Mesh(fsGeo, null); fsMesh.frustumCulled = false; fsScene.add(fsMesh);
    matBright = fsMat(`uniform sampler2D tSrc; uniform float uTh; varying vec2 vUv;
      void main(){ vec3 c = texture2D(tSrc, vUv).rgb; float l = max(c.r, max(c.g, c.b));
        float k = smoothstep(uTh, uTh + 0.6, l); gl_FragColor = vec4(min(c * k, vec3(24.0)), 1.0); }`, { tSrc: { value: null }, uTh: { value: 0.8 } });
    /* เบลอแบบ dual-kawase: ลดขนาดทีละครึ่งแล้วขยายกลับ ได้แสงฟุ้งกว้างแต่เบาเครื่อง */
    matDown = fsMat(`uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
      void main(){ vec2 o = uTexel; vec3 s = texture2D(tSrc, vUv).rgb * 4.0;
        s += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb; s += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb;
        s += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb; s += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb;
        gl_FragColor = vec4(s / 8.0, 1.0); }`, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    matUp = fsMat(`uniform sampler2D tSrc; uniform sampler2D tBase; uniform vec2 uTexel; uniform float uMix; varying vec2 vUv;
      void main(){ vec2 o = uTexel; vec3 s = vec3(0.0);
        s += texture2D(tSrc, vUv + vec2(-o.x * 2.0, 0.0)).rgb; s += texture2D(tSrc, vUv + vec2(o.x * 2.0, 0.0)).rgb;
        s += texture2D(tSrc, vUv + vec2(0.0, -o.y * 2.0)).rgb; s += texture2D(tSrc, vUv + vec2(0.0, o.y * 2.0)).rgb;
        s += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb * 2.0; s += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb * 2.0;
        s += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb * 2.0; s += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb * 2.0;
        gl_FragColor = vec4(s / 12.0 + texture2D(tBase, vUv).rgb * uMix, 1.0); }`,
      { tSrc: { value: null }, tBase: { value: null }, uTexel: { value: new THREE.Vector2() }, uMix: { value: 1 } });
    matComp = fsMat(`uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uBloom, uExp, uVig, uAb, uFlash, uSat, uTime, uSharp;
      uniform vec3 uFlashC; uniform vec2 uRes, uTexel; varying vec2 vUv;
      vec3 aces(vec3 x){ const float a=2.51, b=0.03, c=2.43, d=0.59, e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0); }
      vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
      vec3 tm(vec3 c, vec3 b){ return aces((c + b) * uExp); }
      void main(){
        vec2 d = vUv - 0.5; vec3 col;
        if (uAb > 0.0005) { vec2 off = d * uAb; col = vec3(texture2D(tScene, vUv + off).r, texture2D(tScene, vUv).g, texture2D(tScene, vUv - off).b); }
        else col = texture2D(tScene, vUv).rgb;
        vec3 bl = texture2D(tBloom, vUv).rgb * uBloom;
        col = tm(col, bl);
        if (uSharp > 0.001) { /* เพิ่มความคมแบบจำกัดในช่วงสีรอบข้าง (ไม่เกิดขอบขาว/ดำ) */
          vec3 n1 = tm(texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb, bl), n2 = tm(texture2D(tScene, vUv - vec2(uTexel.x, 0.0)).rgb, bl);
          vec3 n3 = tm(texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb, bl), n4 = tm(texture2D(tScene, vUv - vec2(0.0, uTexel.y)).rgb, bl);
          vec3 mn = min(col, min(min(n1, n2), min(n3, n4))), mx = max(col, max(max(n1, n2), max(n3, n4)));
          col = clamp(col + (col * 4.0 - n1 - n2 - n3 - n4) * uSharp, mn, mx);
        }
        float l = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = mix(vec3(l), col, uSat);
        float v = smoothstep(0.95, 0.25, length(d * vec2(uRes.x / uRes.y, 1.0)) * 1.05); col *= mix(1.0 - uVig, 1.0, v);
        col = mix(col, uFlashC, uFlash);
        gl_FragColor = vec4(toSRGB(clamp(col, 0.0, 1.0)), 1.0);
      }`, {
      tScene: { value: null }, tBloom: { value: null }, uBloom: { value: 1 }, uExp: { value: 1 }, uVig: { value: 0.4 }, uAb: { value: 0 },
      uFlash: { value: 0 }, uFlashC: { value: new THREE.Color() }, uSat: { value: 1 }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
      uSharp: { value: 0 }, uTexel: { value: new THREE.Vector2(1, 1) }
    });
    E.resize();
    addEventListener('resize', E.resize);
    renderer.setAnimationLoop(frame);
  };

  E.setQuality = function (q) {
    E.quality = q;
    renderer.shadowMap.enabled = q >= 1;
    E.resize();
    E.onQuality && E.onQuality(q);
  };
  /* ตั้งค่าภาพตามโหมด: ความละเอียดเป้าหมาย (เท่าของพิกเซลจอ) คุณภาพเงา/แสง และภาพผิวตัวละครชุดละเอียดสูง */
  function applyGfx(g) {
    E.gfx = g;
    const sys = devicePixelRatio || 1, mem = navigator.deviceMemory || 4;
    autoQ = g === 'auto'; slowStreak = fastStreak = downs = 0;
    if (g === 'ultra') { E.quality = 2; dprTarget = Math.max(1.5, Math.min(sys, 2)); E.hd = true; }
    else if (g === 'high') { E.quality = 2; dprTarget = Math.min(sys, E.mobile ? 1.5 : 1.6); E.hd = !E.mobile || mem >= 6; }
    else if (g === 'low') { E.quality = 0; dprTarget = Math.min(sys, 0.85); E.hd = false; }
    else { E.quality = E.mobile ? 1 : 2; dprTarget = E.mobile ? Math.min(sys, 1.75) : Math.max(1.25, Math.min(sys, 2)); E.hd = !E.mobile || mem >= 8; }
    dprWant = dprTarget; dprMin = Math.min(dprTarget, 0.7);
    renderer.shadowMap.enabled = E.quality >= 1;
    E.fx.sharp = E.quality >= 2 ? 0.3 : E.quality === 1 ? 0.22 : 0;
  }
  E.setGfx = function (g) {
    try { localStorage.setItem('arena_gfx', g); } catch (e) { }
    const hd0 = E.hd; applyGfx(g); E.resize(); E.onQuality && E.onQuality(E.quality);
    return hd0 !== E.hd; // true = ต้องเปิดเกมใหม่เพื่อเปลี่ยนชุดภาพผิวตัวละคร
  };
  E.pixelRatio = () => dpr;
  E.aniso = () => Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 1);

  E.resize = function () {
    const el = renderer.domElement;
    W = el.clientWidth || innerWidth; H = el.clientHeight || innerHeight;
    /* จำกัดจำนวนพิกเซลรวม (จอใหญ่มาก ๆ ไม่ให้เกิน ~5 ล้านพิกเซล) */
    dpr = Math.min(dprWant, Math.sqrt(5.2e6 / Math.max(1, W * H)));
    renderer.setPixelRatio(1);
    renderer.setSize(Math.floor(W * dpr), Math.floor(H * dpr), false);
    makeTargets();
    if (camera) { camera.aspect = W / H; camera.updateProjectionMatrix(); }
    matComp.uniforms.uRes.value.set(W, H);
    matComp.uniforms.uTexel.value.set(1 / Math.max(1, Math.floor(W * dpr)), 1 / Math.max(1, Math.floor(H * dpr)));
    E.W = W; E.H = H;
  };

  E.use = function (sc, cam) { if (sc !== scene) { fpsSkip = 2; fpsAcc = fpsN = fpsT = 0; } scene = sc; camera = cam; if (cam) { cam.aspect = W / H; cam.updateProjectionMatrix(); } };
  E.scene = () => scene;
  E.camera = () => camera;

  function pass(mat, target) { fsMesh.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); }

  function render() {
    if (!scene || !camera) { renderer.setRenderTarget(null); renderer.clear(); return; }
    renderer.setRenderTarget(rtScene); renderer.clear(); renderer.render(scene, camera);
    const fx = E.fx;
    let bloomTex = null;
    if (fx.bloom > 0.01) {
      matBright.uniforms.tSrc.value = rtScene.texture; matBright.uniforms.uTh.value = fx.threshold;
      pass(matBright, bloomRTs[0]);
      for (let i = 1; i < bloomRTs.length; i++) {
        matDown.uniforms.tSrc.value = bloomRTs[i - 1].texture;
        matDown.uniforms.uTexel.value.set(1 / bloomRTs[i - 1].width, 1 / bloomRTs[i - 1].height);
        pass(matDown, bloomRTs[i]);
      }
      /* ขยายกลับ: ผสมชั้นเล็กเข้าชั้นใหญ่ทีละขั้น (เขียนทับเป้าชั้นใหญ่ ใช้ชั้นเดิมเป็นฐาน) */
      for (let i = bloomRTs.length - 1; i > 0; i--) {
        matUp.uniforms.tSrc.value = bloomRTs[i].texture;
        matUp.uniforms.tBase.value = bloomRTs[i - 1].texture;
        matUp.uniforms.uTexel.value.set(1 / bloomRTs[i].width, 1 / bloomRTs[i].height);
        matUp.uniforms.uMix.value = 1;
        // เขียนลงเป้าชั่วคราวไม่ได้เพราะอ่านเป้าเดียวกัน › ใช้ swap กับ rtScene ไม่ได้ จึงผสมแบบบวกลงชั้นเล็กกว่าถัดไป
        pass(matUp, upTarget(i - 1));
        swapUp(i - 1);
      }
      bloomTex = bloomRTs[0].texture;
    }
    const u = matComp.uniforms;
    u.tScene.value = rtScene.texture; u.tBloom.value = bloomTex || blackTex(); u.uBloom.value = bloomTex ? fx.bloom : 0;
    u.uExp.value = fx.exposure; u.uVig.value = fx.vignette; u.uAb.value = fx.aberr; u.uFlash.value = fx.flash;
    u.uFlashC.value.copy(fx.flashColor); u.uSat.value = fx.sat; u.uTime.value = clock.t; u.uSharp.value = fx.sharp || 0;
    pass(matComp, null);
  }
  /* เป้าสำรองสำหรับขั้นขยาย (ขนาดเท่าชั้นนั้น) แล้วสลับเข้าแทน */
  const upRTs = [];
  function upTarget(i) {
    const b = bloomRTs[i];
    if (!upRTs[i] || upRTs[i].width !== b.width || upRTs[i].height !== b.height) {
      upRTs[i] && upRTs[i].dispose();
      upRTs[i] = new THREE.WebGLRenderTarget(b.width, b.height, { type: THREE.HalfFloatType, depthBuffer: false });
    }
    return upRTs[i];
  }
  function swapUp(i) { const t = bloomRTs[i]; bloomRTs[i] = upRTs[i]; upRTs[i] = t; }
  let _black = null;
  function blackTex() { if (!_black) { _black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); _black.needsUpdate = true; } return _black; }

  E.paused = false; // หยุดทั้งเกมชั่วคราว (เช่น มือถือหมุนเป็นแนวตั้ง) ไม่เดินเวลาและไม่วาดภาพ
  function frame() {
    const now = performance.now();
    if (E.paused) { clock.last = now; return; }
    let raw = Math.min(0.05, (now - clock.last) / 1000); clock.last = now;
    if (clock.hitstop > 0) { clock.hitstop -= raw; raw *= 0.06; }
    clock.raw = raw;
    clock.dt = raw * clock.scale;
    clock.t += clock.dt;
    E.fx.flash = Math.max(0, E.fx.flash - raw * 3.2);
    E.fx.aberr = Math.max(0, E.fx.aberr - raw * 0.03);
    E.loops.forEach(fn => { try { fn(clock.dt, raw); } catch (e) { console.error(e); } });
    render();
    /* ความละเอียดอัตโนมัติ: วัดทุก 2 วินาที ช้า › ลดความละเอียดทีละ 15% (สุดแล้วจึงลดเงา/แสง) เร็วต่อเนื่อง › เพิ่มกลับทีละ 10% */
    if (autoQ && !document.hidden) {
      fpsAcc += raw; fpsN++; fpsT += raw;
      if (fpsT > 2) {
        const fps = fpsN / fpsAcc;
        if (fpsSkip > 0) { fpsSkip--; } /* ช่วงแรกของฉากใหม่มีการคอมไพล์เชดเดอร์ ไม่นับ */
        else if (fps < 45) {
          slowStreak++; fastStreak = 0;
          if (slowStreak >= 2) {
            if (dprWant > dprMin + 0.01) { dprWant = Math.max(dprMin, dprWant * 0.85); downs++; E.resize(); }
            else if (E.quality > 0) { E.setQuality(E.quality - 1); }
            slowStreak = 0;
          }
        } else if (fps > 56) {
          fastStreak++; slowStreak = 0;
          if (fastStreak >= 3 && dprWant < dprTarget - 0.01 && downs < 4) { dprWant = Math.min(dprTarget, dprWant * 1.1); E.resize(); fastStreak = 0; }
        } else { slowStreak = 0; fastStreak = 0; }
        E.fps = Math.round(fps);
        fpsAcc = 0; fpsN = 0; fpsT = 0;
      }
    }
  }

  E.hitstop = (s) => { clock.hitstop = Math.max(clock.hitstop, s); };
  E.flash = (hex, a) => { E.fx.flashColor.set(hex); E.fx.flash = Math.max(E.fx.flash, a); };
  E.kick = (a) => { E.fx.aberr = Math.max(E.fx.aberr, a); };
  E.slowmo = (s) => { clock.scale = s; };
  E.snapshot = () => renderer.domElement.toDataURL('image/png');
  return E;
})();

/* ---- 12-fullscreen.js ---- */
/* ===== Fullscreen: ปุ่มเต็มจอที่อยู่ทุกหน้า (เบราว์เซอร์ที่ไม่รองรับจะซ่อนปุ่ม)
   iPhone (10 ธ.ค. 69): ios-home.js ที่ publish.py ใส่ให้ แทน requestFullscreen ด้วยหน้าสอนเพิ่มไปยังหน้าจอโฮม ปุ่มจึงโผล่ และกดแล้วขึ้นหน้าสอน
   เปิดจากไอคอนหน้าจอโฮมแล้ว (KKFull.standalone, <html class="kk-standalone">) = เต็มจออยู่แล้ว ไม่สร้างปุ่ม
   เกมห้ามขอเต็มจอเองเมื่อ KKFull.needGuide (หน้าสอนต้องขึ้นเฉพาะตอนผู้เล่นกดปุ่มเต็มจอเอง) ===== */
const FS = (() => {
  const F = {}, d = document, de = d.documentElement;
  const req = de.requestFullscreen || de.webkitRequestFullscreen, exit = d.exitFullscreen || d.webkitExitFullscreen;
  const KK = window.KKFull || {};
  F.standalone = !!KK.standalone;
  F.can = !F.standalone && !!(req && (d.fullscreenEnabled || d.webkitFullscreenEnabled));
  F.on = () => !!(d.fullscreenElement || d.webkitFullscreenElement);
  /* มือถือ = จอสัมผัสที่ด้านสั้นของจอไม่เกิน 600 (แท็บเล็ตไม่นับ) */
  F.phone = () => matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 600;
  F.lockLandscape = function () { try { const o = screen.orientation; if (o && o.lock) o.lock('landscape').catch(() => { }); } catch (e) { } };
  F.toggle = function (wantOn) {
    if (!F.can) return;
    if (F.on()) { if (wantOn !== true) { try { exit.call(d); } catch (e) { } } else if (F.phone()) F.lockLandscape(); return; }
    try {
      const p = req.call(de, { navigationUI: 'hide' });
      // มือถือ: เข้าเต็มจอแล้วล็อกแนวนอนให้เอง (Android ทำได้ iPhone ไม่มีคำสั่งนี้)
      if (p && p.then) p.then(() => { if (F.phone()) F.lockLandscape(); }).catch(() => { });
    } catch (e) { }
  };

  /* ---------- มือถือเล่นแนวนอนเท่านั้น (ผู้ใช้สั่ง 6 ธ.ค. 69: ไม่ต้องปรับหน้าจอสองแบบ)
     ถือแนวตั้ง › แผ่นบอกให้หมุนเครื่องบังทั้งจอ และหยุดเกมไว้ (การต่อสู้ไม่เดินระหว่างนั้น) ---------- */
  let gate = null;
  F.gated = () => F.phone() && innerHeight > innerWidth;
  function checkGate() {
    const on = F.gated();
    if (on && !gate) {
      gate = d.createElement('div'); gate.id = 'rotgate';
      gate.innerHTML = `<div class="rg-in"><svg class="rg-ph" viewBox="0 0 64 64" aria-hidden="true"><rect x="20" y="8" width="24" height="44" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M28 46h8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
        <b>หมุนมือถือเป็นแนวนอน</b><p>เกมนี้เล่นแนวนอนเท่านั้น สนามจะกว้างขึ้น ปุ่มและแผงเลือกของก็ใหญ่และกดง่ายกว่า</p>
        ${F.can ? '<button class="btn pk rg-go">เต็มจอแนวนอน</button>' : ''}<small>ถ้าหมุนเครื่องแล้วจอไม่หมุนตาม ให้ปิดล็อกการหมุนจอของมือถือก่อน</small></div>`;
      const go = gate.querySelector('.rg-go'); if (go) go.onclick = (e) => { e.stopPropagation(); F.toggle(true); };
      d.body.appendChild(gate);
    }
    if (gate) gate.hidden = !on;
    d.body.classList.toggle('rot-gate', on);
    if (typeof Engine !== 'undefined') Engine.paused = on;
  }
  F.checkGate = checkGate;
  let btn = null, gateBound = false;
  /* จอสัมผัส: หลุดเต็มจอเองกลางการต่อสู้ (ปัดจากขอบจอ = ท่าย้อนกลับของระบบ Android ซึ่งหน้าเว็บห้ามไม่ได้)
     › ยกนิ้วครั้งถัดไปกลับเข้าเต็มจอให้เอง · ออกด้วยปุ่มเต็มจอของเกม = ตั้งใจออก ไม่ดึงกลับ
     ไม่ทำบน iPad/iPhone (Safari มีกล่องเตือนของตัวเอง) และจำกัด 6 ครั้งต่อการเปิดหน้า */
  F.want = false; let backN = 0;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function inBattle() { try { const s = typeof Battle !== 'undefined' && Battle.state(); return !!(s && !s.over); } catch (e) { return false; } }
  function reenter() { if (F.want && !F.on() && !ios && !KK.needGuide && backN < 6 && matchMedia('(pointer: coarse)').matches && inBattle()) { backN++; F.toggle(true); } }
  function paint() {
    if (F.on()) F.want = true;
    if (!btn) return;
    const on = F.on();
    btn.classList.toggle('on', on);
    btn.title = on ? 'ออกจากโหมดเต็มจอ' : 'เต็มจอ';
    btn.setAttribute('aria-label', btn.title);
    d.body.classList.toggle('is-fs', on);
  }
  F.init = function () {
    checkGate();
    if (!gateBound) { gateBound = true; addEventListener('resize', checkGate); addEventListener('orientationchange', () => setTimeout(checkGate, 120)); }
    if (!F.can || btn) return;
    btn = d.createElement('button');
    btn.id = 'fsbtn'; btn.className = 'icon-btn';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path class="i-in" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/><path class="i-out" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/></svg>';
    /* ปุ่มนี้ห้ามถือโฟกัส: ถ้าโฟกัสค้าง การกด Space (หลบ) หรือ Enter ระหว่างเล่นจะเท่ากับกดปุ่มนี้ซ้ำ = หลุดเต็มจอ (แก้ 8 ธ.ค. 69) */
    btn.tabIndex = -1;
    btn.addEventListener('mousedown', (e) => e.preventDefault());
    btn.addEventListener('keydown', (e) => { e.preventDefault(); btn.blur(); });
    btn.onclick = (e) => { e.stopPropagation(); btn.blur(); if (F.on()) F.want = false; F.toggle(); };
    d.body.appendChild(btn); d.body.classList.add('has-fs');
    d.addEventListener('fullscreenchange', paint); d.addEventListener('webkitfullscreenchange', paint);
    addEventListener('pointerup', reenter, true);
    paint();
  };
  return F;
})();

/* ---- 15-sfx.js ---- */
/* ===== Sfx: เสียงประกอบสมจริง (6 ธ.ค. 69)
   - เสียงจริงจากไฟล์ assets/sfx/*.mp3 (Mixkit + CC0 ดู assets/sfx/README.txt) ผสมเสียงสังเคราะห์เป็นชั้นเนื้อเสียง (แรงกระแทกต่ำ ๆ)
   - เสียงมีตำแหน่ง: ดังซ้าย/ขวาตามทิศที่เกิดเมื่อเทียบกับกล้อง ไกลแล้วเบาและทุ้มลง + เสียงก้องสนามกลางแจ้ง (convolver สร้างเอง)
   - สุ่มระดับเสียงและความดังทุกครั้ง ไม่ให้ซ้ำแบบเครื่องจักร · จำกัดจำนวนเสียงพร้อมกัน · บรรยากาศป่าวนต่อเนื่อง
   - ไฟล์ยังโหลดไม่เสร็จ: ใช้เสียงสังเคราะห์แทน เกมไม่ต้องรอ ===== */
const Sfx = (() => {
  const S = {};
  S.base = 'assets/sfx/';
  let ctx = null, out = null, bus = null, revIn = null, noiseBuf = null, muted = false, voices = 0;
  try { muted = localStorage.getItem('arena_mute') === '1'; } catch (e) { }
  const bufs = {};
  const IDS = ['v3', 'v2', 'v1', 'vfight', 'vhunt', 'swish1', 'swish2', 'swish3', 'swish4', 'heavyswing', 'swoosh', 'slash1', 'slash2', 'pierce', 'clash1', 'clash2', 'clash3', 'ring', 'shieldhit',
    'thunk1', 'thunk2', 'spell1', 'spell2', 'zap', 'shatter', 'thunder', 'boom1', 'boom2', 'stomp', 'rock1', 'rock2', 'rock3', 'rock4', 'fire1', 'fire2', 'fire3',
    'incoming', 'slime1', 'slime2', 'gem1', 'gem2', 'coins', 'howl', 'bark1', 'bark2', 'growl1', 'growl2', 'growl3', 'growl4', 'roar1', 'roar2', 'roar3',
    'roar4', 'roar5', 'roar6', 'mgrowl1', 'mgrowl2', 'breath', 'hurt1', 'hurt2', 'hurt3', 'die'];
  S.muted = () => muted;
  S.debug = () => ({ state: ctx && ctx.state, loaded: Object.keys(bufs).length, of: IDS.length, voices, amb: !!ambSrc, ambLoaded: !!ambBuf });
  S.level = () => { if (!S.meter) return 0; const a = new Float32Array(S.meter.fftSize); S.meter.getFloatTimeDomainData(a); let m = 0; for (let i = 0; i < a.length; i++) m = Math.max(m, Math.abs(a[i])); return m; };
  S.ready = () => Object.keys(bufs).length;

  /* เสียงก้อง: ลานหินกลางแจ้ง (สั้น สะท้อนเบา ไม่ก้องแบบห้องปิด) */
  function makeIR(dur, decay) {
    const sr = ctx.sampleRate, n = Math.floor(sr * dur), b = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let lp = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n, w = Math.random() * 2 - 1;
        lp += (w - lp) * (0.12 + 0.5 * (1 - t)); // ยิ่งท้ายยิ่งทุ้ม
        d[i] = (i < sr * 0.012 ? 0 : lp) * Math.pow(1 - t, decay);
      }
    }
    return b;
  }
  function decode(ab) { return new Promise((ok, bad) => { const p = ctx.decodeAudioData(ab, ok, bad); if (p && p.then) p.then(ok, bad); }); }
  function loadAll() {
    let i = 0;
    const next = () => {
      if (i >= IDS.length) return;
      const id = IDS[i++];
      fetch(S.base + id + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(decode).then(b => { bufs[id] = b; }).catch(() => { }).then(next);
    };
    for (let k = 0; k < 4; k++) next(); // โหลดขนาน 4 ไฟล์
  }
  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    try { ctx = new AC(); } catch (e) { return false; }
    out = ctx.createGain(); out.gain.value = muted ? 0 : 1;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 5; comp.attack.value = 0.003; comp.release.value = 0.2;
    bus = ctx.createGain(); bus.gain.value = 0.8;
    bus.connect(comp); comp.connect(out); out.connect(ctx.destination);
    S.meter = ctx.createAnalyser(); S.meter.fftSize = 2048; out.connect(S.meter); // ใช้ตรวจว่ามีเสียงออกจริง (ทดสอบ)
    const rev = ctx.createConvolver(); rev.buffer = makeIR(1.5, 3.2);
    revIn = ctx.createGain(); revIn.gain.value = 1; revIn.connect(rev); const rg = ctx.createGain(); rg.gain.value = 0.32; rev.connect(rg); rg.connect(comp);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    loadAll();
    if (ambWant) ambStart();
    return true;
  }
  const wake = () => { if (init() && ctx.state === 'suspended') ctx.resume(); };
  addEventListener('pointerdown', wake, { capture: true });
  addEventListener('keydown', wake, { capture: true });
  S.mute = (m) => {
    muted = m; try { localStorage.setItem('arena_mute', m ? '1' : '0'); } catch (e) { }
    if (out) out.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, 0.05);
  };

  /* ---------- ตำแหน่งเสียงเทียบกับกล้อง ---------- */
  const camP = { x: 0, y: 0, z: 0 }, camR = { x: 1, y: 0, z: 0 };
  function space(at) {
    if (!at || typeof Engine === 'undefined' || !Engine.camera || !Engine.camera()) return { g: 1, pan: 0, lp: 22000, send: 0.18 };
    const cam = Engine.camera(); const e = cam.matrixWorld.elements;
    camP.x = e[12]; camP.y = e[13]; camP.z = e[14]; camR.x = e[0]; camR.y = e[1]; camR.z = e[2];
    const dx = at.x - camP.x, dy = (at.y || 0) - camP.y, dz = at.z - camP.z, d = Math.hypot(dx, dy, dz) || 1;
    const ref = 9; // ระยะกล้องถึงตัวผู้เล่น: ดังเต็มที่
    const g = Math.max(0.06, Math.min(1, ref / Math.max(ref, d)));
    const pan = Math.max(-1, Math.min(1, (dx * camR.x + dy * camR.y + dz * camR.z) / d)) * 0.8;
    return { g, pan, lp: Math.max(1400, 22000 * Math.pow(g, 1.6)), send: 0.16 + (1 - g) * 0.45 };
  }
  /* ปลายทางของเสียงหนึ่งเสียง: gain › (lowpass) › pan › bus + ส่งเข้าเสียงก้อง */
  function chain(vol, sp, o, t, life) {
    const g = ctx.createGain(); g.gain.value = vol;
    let node = g;
    const lpF = Math.min(sp.lp, o.lp || 22000);
    if (lpF < 20000) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lpF; f.Q.value = 0.5; node.connect(f); node = f; }
    if (o.hp) { const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = o.hp; node.connect(f); node = f; }
    let p = node;
    if (ctx.createStereoPanner && sp.pan) { p = ctx.createStereoPanner(); p.pan.value = sp.pan; node.connect(p); }
    p.connect(bus);
    const s = ctx.createGain(); s.gain.value = (o.wet != null ? o.wet : sp.send); p.connect(s); s.connect(revIn);
    voices++; setTimeout(() => { voices--; }, (t - ctx.currentTime + life) * 1000 + 50);
    return g;
  }
  const last = {};
  const pickId = (ids) => {
    if (typeof ids === 'string') return ids;
    const ok = ids.filter(i => bufs[i]); if (!ok.length) return null;
    const key = ids.join(); let i = Math.floor(Math.random() * ok.length);
    if (ok.length > 1 && ok[i] === last[key]) i = (i + 1) % ok.length;
    return (last[key] = ok[i]);
  };
  /* เล่นไฟล์เสียง: คืน false ถ้ายังไม่มีไฟล์ (ให้ผู้เรียกใช้เสียงสังเคราะห์แทน) */
  function smp(ids, o) {
    o = o || {};
    const id = pickId(ids), b = id && bufs[id]; if (!b) return false;
    if (voices > 28 && !o.must) return true;
    const sp = o.sp || space(o.at);
    const t = ctx.currentTime + (o.delay || 0);
    const src = ctx.createBufferSource(); src.buffer = b;
    const vary = o.vary != null ? o.vary : 0.07;
    src.playbackRate.value = (o.rate || 1) * (1 + (Math.random() * 2 - 1) * vary);
    const vol = (o.vol != null ? o.vol : 1) * (0.88 + Math.random() * 0.24) * sp.g;
    const life = Math.min(b.duration, o.dur || 99) / src.playbackRate.value;
    const g = chain(vol, sp, o, t, life);
    if (o.dur) { g.gain.setValueAtTime(vol, t + Math.max(0, life - 0.12)); g.gain.linearRampToValueAtTime(0.0001, t + life); }
    src.connect(g); src.start(t, o.off || 0, o.dur ? o.dur : undefined);
    return true;
  }
  /* เสียงสังเคราะห์ (ชั้นเนื้อเสียง/สำรอง) */
  function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  function tone(type, f0, f1, dur, vol, o) {
    o = o || {}; const sp = o.sp || space(o.at);
    const t = ctx.currentTime + (o.delay || 0); const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(f0, t); if (f1) osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, o.a || 0.005, vol * sp.g, dur); osc.connect(g); g.connect(chain(1, sp, o, t, dur + 0.1)); osc.start(t); osc.stop(t + dur + 0.05);
  }
  function noise(dur, vol, fType, f0, f1, o) {
    o = o || {}; const sp = o.sp || space(o.at);
    const t = ctx.currentTime + (o.delay || 0); const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = fType || 'bandpass'; fl.frequency.setValueAtTime(f0 || 2000, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur); fl.Q.value = o.q || 0.9;
    const g = ctx.createGain(); env(g, t, o.a || 0.004, vol * sp.g, dur); s.connect(fl); fl.connect(g); g.connect(chain(1, sp, o, t, dur + 0.1));
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  /* แรงกระแทกต่ำ ๆ (เนื้อเสียงหนัก) */
  const thump = (vol, o, f0) => tone('sine', f0 || 110, 38, 0.22, vol, o);
  /* สายธนูดีด: Karplus-Strong (สายสั่นจริงทางฟิสิกส์ ไม่ใช่เสียงบี๊บ) */
  let bowBuf = null;
  function bowString() {
    if (!bowBuf) {
      const sr = ctx.sampleRate, n = Math.floor(sr * 0.32), P = Math.floor(sr / 128); bowBuf = ctx.createBuffer(1, n, sr);
      const d = bowBuf.getChannelData(0), ring = new Float32Array(P); for (let i = 0; i < P; i++) ring[i] = Math.random() * 2 - 1;
      for (let i = 0; i < n; i++) { const j = i % P, nx = (j + 1) % P; const v = ring[j]; ring[j] = (ring[j] + ring[nx]) * 0.496; d[i] = v * (1 - i / n); }
    }
    return bowBuf;
  }

  /* ---------- เสียงมอนสเตอร์แต่ละตัว: [ไฟล์], อัตราเร็ว (ต่ำ = ทุ้มใหญ่), ความดัง ---------- */
  const MV = {
    wolf: { growl: [['growl1', 'growl4'], 1.05, 0.7], roar: [['howl'], 0.92, 0.95], bite: [['bark1', 'bark2'], 0.82, 0.85], hurt: [['hurt2', 'hurt1'], 1.05, 0.7], die: [['die'], 1.35, 0.9] },
    bull: { growl: [['breath', 'growl2'], 0.7, 0.8], roar: [['roar2', 'roar1'], 0.95, 1], bite: [['growl2'], 0.75, 0.7], hurt: [['hurt1'], 0.78, 0.8], die: [['die'], 1.0, 1] },
    mush: { growl: [['growl3', 'growl4'], 0.82, 0.7], roar: [['roar6', 'roar5'], 0.8, 1], bite: [['growl3'], 0.9, 0.6], hurt: [['hurt3'], 0.85, 0.8], die: [['die'], 0.9, 1] },
    ogre: { growl: [['growl1', 'growl2'], 0.68, 0.85], roar: [['roar3', 'roar5'], 0.72, 1], bite: [['growl2'], 0.7, 0.75], hurt: [['hurt1', 'hurt3'], 0.68, 0.85], die: [['die'], 0.75, 1] },
    dragon: { growl: [['mgrowl1', 'mgrowl2'], 0.72, 0.85], roar: [['roar4', 'roar2', 'roar5'], 0.66, 1], bite: [['roar4'], 0.85, 0.8], hurt: [['hurt3'], 0.62, 0.9], die: [['die', 'roar2'], 0.6, 1] },
    // บอสเพิ่ม 7 ธ.ค. 69: ใช้เสียงชุดเดิม ปรับระดับเสียงตามขนาดและชนิดตัว (หุ่นยนต์ใช้เสียงไฟฟ้า/โลหะ)
    spider: { growl: [['slime1', 'growl3'], 1.5, 0.6], roar: [['roar6', 'growl4'], 1.45, 0.85], bite: [['slime2'], 1.3, 0.7], hurt: [['hurt3'], 1.5, 0.7], die: [['die'], 1.5, 0.8] },
    raptor: { growl: [['growl1', 'growl4'], 1.35, 0.7], roar: [['roar4', 'roar2'], 1.4, 0.95], bite: [['bark1', 'bark2'], 1.1, 0.8], hurt: [['hurt2'], 1.3, 0.7], die: [['die'], 1.4, 0.9] },
    snake: { growl: [['breath'], 1.7, 0.75], roar: [['breath', 'roar6'], 1.35, 0.85], bite: [['slime2'], 1.2, 0.7], hurt: [['hurt3'], 1.4, 0.7], die: [['die'], 1.3, 0.8] },
    orc: { growl: [['growl1', 'growl2'], 0.85, 0.85], roar: [['roar3', 'roar5'], 0.88, 1], bite: [['growl2'], 0.85, 0.75], hurt: [['hurt1', 'hurt3'], 0.85, 0.85], die: [['die'], 0.9, 1] },
    stego: { growl: [['breath', 'growl2'], 0.62, 0.85], roar: [['roar2', 'roar1'], 0.74, 1], bite: [['growl2'], 0.66, 0.7], hurt: [['hurt1'], 0.66, 0.8], die: [['die'], 0.8, 1] },
    skel: { growl: [['mgrowl1', 'mgrowl2'], 1.25, 0.6], roar: [['roar5'], 1.15, 0.85], bite: [['growl3'], 1.3, 0.6], hurt: [['hurt3'], 1.25, 0.7], die: [['die'], 1.2, 0.9] },
    trice: { growl: [['breath', 'growl2'], 0.56, 0.9], roar: [['roar1', 'roar2'], 0.7, 1], bite: [['growl2'], 0.6, 0.75], hurt: [['hurt1'], 0.6, 0.85], die: [['die'], 0.7, 1] },
    leela: { growl: [['zap'], 0.7, 0.45], roar: [['zap', 'spell2'], 0.55, 0.8], bite: [['zap'], 0.9, 0.5], hurt: [['ring'], 0.75, 0.5], die: [['thunder'], 1.2, 0.8] },
    titan: { growl: [['zap'], 0.5, 0.5], roar: [['zap', 'spell2'], 0.42, 0.9], bite: [['zap'], 0.7, 0.55], hurt: [['ring'], 0.55, 0.55], die: [['thunder'], 0.9, 0.9] },
    trex: { growl: [['mgrowl1', 'mgrowl2'], 0.6, 0.95], roar: [['roar4', 'roar2', 'roar5'], 0.55, 1], bite: [['roar4'], 0.75, 0.85], hurt: [['hurt3'], 0.55, 0.9], die: [['die', 'roar2'], 0.5, 1] }
  };
  function mvoice(o) {
    const v = (MV[o.mon] || MV.ogre)[o.kind] || MV.ogre.growl;
    const sp = space(o.at);
    const ok = smp(v[0], { sp, rate: v[1], vol: v[2] * (o.vol || 1), vary: 0.05, wet: sp.send + 0.12, must: true });
    // ตัวใหญ่: ซ้อนเสียงคำรามอีกชั้นต่ำลงหนึ่งช่วง ให้ฟังหนักแน่น
    if (ok && o.kind === 'roar' && o.mon !== 'wolf') smp(v[0], { sp, rate: v[1] * 0.62, vol: v[2] * 0.55, delay: 0.03, vary: 0.02 });
    if (ok && o.kind === 'roar' && o.mon === 'wolf') smp(['howl'], { sp, rate: 0.78, vol: 0.5, delay: 0.42 });
    if (!ok) { tone('sawtooth', 95, 62, o.kind === 'roar' ? 1.0 : 0.45, 0.16, { sp }); noise(o.kind === 'roar' ? 1.0 : 0.45, 0.25, 'bandpass', 520, 260, { sp, q: 2 }); }
    if (o.kind === 'roar') thump(0.35, { sp }, 70);
  }

  /* ---------- ตัวเลือกเสียงตามเหตุการณ์ ---------- */
  S.play = function (name, o) {
    if (muted || !init()) return;
    o = o || {};
    const key = name + (o.kind || o.style || o.mon || '');
    const now = performance.now(); if (last['t' + key] && now - last['t' + key] < (o.gap || 45)) return; last['t' + key] = now;
    const at = o.at, sp = space(at), q = o.quiet ? 0.45 : 1;
    switch (name) {
      case 'swing': {
        if (o.style === 'great' || o.heavy) { smp('heavyswing', { sp, rate: o.style === 'great' ? 0.8 : 1.05, vol: 0.75 * q }) || noise(0.3, 0.3 * q, 'bandpass', 500, 1600, { sp }); noise(0.25, 0.08 * q, 'lowpass', 300, 120, { sp }); }
        else smp(['swish1', 'swish2', 'swish3', 'swish4'], { sp, rate: o.style === 'dual' ? 1.18 : 1, vol: 0.6 * q }) || noise(0.16, 0.25 * q, 'bandpass', 900, 3800, { sp });
        break;
      }
      case 'bow': {
        const t = ctx.currentTime, src = ctx.createBufferSource(); src.buffer = bowString(); src.playbackRate.value = 0.9 + Math.random() * 0.2;
        const g = chain(0.5 * sp.g * q, sp, { lp: 3800 }, t, 0.35); src.connect(g); src.start(t);
        smp(['swish2', 'swish3'], { sp, rate: 1.55, vol: 0.45 * q, delay: 0.015 }) || noise(0.1, 0.15 * q, 'highpass', 3000, 0, { sp });
        break;
      }
      case 'cast': smp(['spell1', 'spell2'], { sp, rate: o.big ? 0.78 : 1.05, vol: 0.55 * q }) || tone('sine', 700, 1500, 0.14, 0.18 * q, { sp }); break;
      case 'shoot': smp(['spell2'], { sp, vol: 0.5 * q }) || tone('sine', 700, 1500, 0.14, 0.18 * q, { sp }); break;
      case 'hit': {
        const big = o.big ? 1 : 0;
        if (o.style === 'boss') { smp('stomp', { sp, vol: 0.7, rate: 1.35, dur: 0.4 }) || noise(0.15, 0.5, 'lowpass', 1800, 200, { sp }); smp(['thunk1', 'thunk2'], { sp, vol: 0.5, rate: 0.6 }); }
        else if (o.proj === 'arrow') { smp(['thunk1', 'thunk2'], { sp, vol: 0.85, rate: 1 - big * 0.2 }); smp('pierce', { sp, vol: 0.35, rate: 1.25 }); }
        else if (o.proj) { smp('zap', { sp, vol: 0.4, rate: 0.85 }); smp('spell2', { sp, vol: 0.45, rate: 0.62 }) || noise(0.12, 0.35, 'lowpass', 2600, 300, { sp }); }
        else if (o.style === 'great' || o.heavy) { smp(['slash1', 'slash2'], { sp, vol: 0.85, rate: 0.78 }) || noise(0.12, 0.5, 'lowpass', 2600, 300, { sp }); smp('rock4', { sp, vol: 0.3, rate: 0.7 }); }
        else smp(['slash1', 'slash2', 'pierce'], { sp, vol: 0.72, rate: o.style === 'dual' ? 1.12 : 1 }) || noise(0.09, 0.5, 'lowpass', 2600, 300, { sp });
        thump((o.heavy || big ? 0.42 : 0.26) * (o.style === 'boss' ? 1.4 : 1), { sp }, big ? 85 : 120);
        if (o.crit) { smp('ring', { sp, vol: 0.5, rate: 1 + Math.random() * 0.25 }) || tone('sine', 1200, 1800, 0.12, 0.12, { sp }); }
        break;
      }
      case 'crit': S.play('hit', Object.assign({}, o, { crit: true })); break;
      case 'block': (o.shield ? smp(['shieldhit', 'clash2', 'clash3'], { sp, vol: 0.85, rate: 0.82 }) : smp(['clash1', 'clash2'], { sp, vol: 0.8 })) || tone('triangle', 900, 700, 0.12, 0.25, { sp }); thump(0.18, { sp }, 160); break;
      case 'dodge': smp('swoosh', { sp, rate: 1.7, vol: 0.32, dur: 0.5 }) || noise(0.22, 0.18, 'bandpass', 500, 1400, { sp }); noise(0.16, 0.08, 'bandpass', 700, 300, { sp, delay: 0.12 }); break;
      case 'step': { // รองเท้าบนลานหิน
        noise(0.045, 0.07 * (o.vol || 1), 'bandpass', 1500 + Math.random() * 1600, 0, { sp, q: 1.4, wet: 0.06 });
        tone('sine', 95 + Math.random() * 20, 60, 0.05, 0.05 * (o.vol || 1), { sp, wet: 0 });
        break;
      }
      case 'skill': skill(o.kind, sp); break;
      case 'ult': smp('thunder', { sp, vol: 0.75, dur: 2.4 }) || noise(0.7, 0.3, 'lowpass', 600, 4000, { sp }); tone('sawtooth', 110, 440, 0.6, 0.12, { sp }); smp('swoosh', { sp, vol: 0.5, rate: 0.8 }); break;
      case 'boom': smp(['boom1', 'boom2'], { sp, vol: 0.9 * (o.vol || 1), dur: o.short ? 1.3 : 2.4 }) || noise(0.5, 0.6, 'lowpass', 1200, 80, { sp }); thump(0.5 * (o.vol || 1), { sp }, 80); break;
      case 'heal': [523, 659, 784].forEach((f, i) => tone('sine', f, 0, 0.3, 0.11, { sp, delay: i * 0.07 })); smp('gem1', { sp, rate: 1.3, vol: 0.35 }); break;
      case 'right': smp('gem2', { rate: 1.25, vol: 0.55 }); [660, 880, 1320].forEach((f, i) => tone('triangle', f, 0, 0.2, 0.15, { delay: i * 0.08 })); break;
      case 'wrong': tone('square', 220, 150, 0.3, 0.16); tone('square', 165, 120, 0.32, 0.12, { delay: 0.05 }); break;
      case 'crystal': smp(['gem1', 'gem2'], { sp, vol: 0.7 }); [1046, 1568, 2093].forEach((f, i) => tone('sine', f, 0, 0.35, 0.07, { sp, delay: i * 0.06 })); break;
      case 'buy': smp('coins', { vol: 0.8 }) || [784, 988, 1175, 1568].forEach((f, i) => tone('triangle', f, 0, 0.16, 0.15, { delay: i * 0.06 })); break;
      case 'count': { // นับถอยหลังก่อนสู้: เสียงพาก (ไฟล์ v3 v2 v1 vfight vhunt) + เสียงจังหวะสังเคราะห์
        if (o.n > 0) { smp('v' + o.n, { vol: 1.15, vary: 0, wet: 0.2, must: true }); tone('triangle', 392, 392, 0.16, 0.16); tone('sine', 196, 150, 0.22, 0.2); }
        else { smp(o.voice || 'vfight', { vol: 1.2, vary: 0, wet: 0.25, must: true }); [523, 784, 1046].forEach((f, i) => tone('triangle', f, 0, 0.5, 0.2, { delay: i * 0.03 })); noise(0.5, 0.22, 'highpass', 2500, 0); thump(0.4, { g: 1, pan: 0, lp: 22000, send: 0.2 }, 60); }
        break;
      }
      case 'win': [523, 659, 784, 1046].forEach((f, i) => { tone('triangle', f, 0, 0.45, 0.34, { delay: i * 0.12 }); tone('sine', f * 2, 0, 0.3, 0.1, { delay: i * 0.12 }); }); smp('coins', { vol: 0.5, delay: 0.5 }); break;
      case 'lose': [392, 330, 262].forEach((f, i) => { tone('sine', f, 0, 0.5, 0.3, { delay: i * 0.18 }); tone('triangle', f / 2, 0, 0.5, 0.12, { delay: i * 0.18 }); }); break;
      case 'ko': smp(['thunk1', 'thunk2'], { sp, rate: 0.55, vol: 0.75 }); thump(0.45, { sp, delay: 0.05 }, 90); smp('rock4', { sp, rate: 0.6, vol: 0.25, delay: 0.08 }); break;
      case 'click': tone('sine', 1200, 900, 0.05, 0.07); break;
      // ---------- มอนสเตอร์ ----------
      case 'mvoice': mvoice(o); break;
      case 'mstep': { // เท้าตัวใหญ่กระทบพื้น (ยิ่งใหญ่ยิ่งทุ้ม)
        const s = o.size || 3;
        smp('stomp', { sp, rate: 2.1 - s * 0.28, vol: (0.12 + s * 0.05) * (o.vol || 1), dur: 0.45, wet: 0.08 }) || thump(0.12 + s * 0.04, { sp }, 70);
        if (s > 3.2) thump(0.08 * s, { sp }, 60);
        break;
      }
      case 'wing': smp('heavyswing', { sp, rate: 0.48, vol: 0.3, vary: 0.04 }) || noise(0.4, 0.2, 'lowpass', 500, 150, { sp }); break;
      case 'mswing': smp('heavyswing', { sp, rate: 0.62, vol: 0.85 }) || noise(0.35, 0.3, 'bandpass', 400, 1200, { sp }); noise(0.3, 0.1, 'lowpass', 260, 100, { sp }); break;
      case 'mimpact': {
        const fx = o.fx || '';
        if (fx === 'fireRing') { smp(['boom1', 'boom2'], { sp, vol: 1, dur: 2.0 }); smp(['fire1', 'fire2'], { sp, vol: 0.9, rate: 0.7 }); thump(0.6, { sp }, 65); break; }
        if (o.kind === 'claw') { smp(['slash1', 'slash2'], { sp, rate: 0.62, vol: 0.85 }); break; }
        smp('stomp', { sp, vol: o.heavy ? 1 : 0.75, rate: o.heavy ? 0.85 : 1.1 }) || noise(0.4, 0.6, 'lowpass', 900, 80, { sp });
        smp(['rock1', 'rock2', 'rock3'], { sp, vol: fx ? 0.8 : 0.45, delay: 0.03 });
        if (fx === 'spikes' || fx === 'spikesLine') smp(['rock2', 'rock3'], { sp, vol: 0.7, rate: 1.2, delay: 0.12 });
        thump(o.heavy ? 0.55 : 0.35, { sp }, 70);
        break;
      }
      case 'rockhit': smp('rock1', { sp, vol: 0.95 }); smp('stomp', { sp, vol: 0.8, rate: 0.95 }); thump(0.5, { sp }, 70); break;
      case 'firehit': smp(['boom1', 'boom2'], { sp, vol: 0.7, dur: 1.3, rate: 1.15 }); smp('fire3', { sp, vol: 0.7 }); thump(0.4, { sp }, 80); break;
      case 'throw': smp('heavyswing', { sp, rate: 0.7, vol: 0.7 }); break;
      case 'firecast': smp(['fire1', 'fire2'], { sp, vol: 0.9, rate: 0.85 }) || noise(0.8, 0.35, 'lowpass', 1600, 300, { sp }); noise(0.6, 0.12, 'lowpass', 400, 120, { sp }); break;
      case 'incoming': smp('incoming', { sp, vol: 0.5, rate: o.rate || 1 }); break;
      case 'spore': smp(['slime1', 'slime2'], { sp, vol: 0.7, rate: 0.85 }); noise(0.7, 0.12, 'highpass', 3500, 0, { sp, a: 0.1 }); break;
      case 'topple': smp('stomp', { sp, vol: 1, rate: 0.7 }); smp(['rock1', 'rock3'], { sp, vol: 0.7, delay: 0.06 }); thump(0.7, { sp }, 55); break;
      case 'charge': smp('swoosh', { sp, rate: 0.6, vol: 0.6 }); break;
    }
  };
  /* สกิลแต่ละชนิดมีเสียงของตัวเอง */
  function skill(kind, sp) {
    switch (kind) {
      case 'dash3': case 'flash': smp('swoosh', { sp, rate: 1.4, vol: 0.6, dur: 0.6 }); smp(['swish2', 'swish3'], { sp, vol: 0.5, delay: 0.08 }); break;
      case 'reflect': smp(['shieldhit', 'clash2'], { sp, vol: 0.7 }); smp('ring', { sp, vol: 0.5, rate: 1.2, delay: 0.05 }); break;
      case 'turret': smp('clash3', { sp, vol: 0.6, rate: 0.7 }); smp('zap', { sp, vol: 0.35, delay: 0.15 }); break;
      case 'wall': smp('stomp', { sp, vol: 0.8 }); smp(['rock1', 'rock3'], { sp, vol: 0.7, delay: 0.04 }); break;
      case 'ring': case 'nova': smp('spell1', { sp, vol: 0.7, rate: 0.75 }); smp('swoosh', { sp, rate: 0.9, vol: 0.4, dur: 0.8 }); break;
      case 'homing': [0, 0.09, 0.18].forEach(d => smp('spell2', { sp, vol: 0.45, rate: 1.1 + d, delay: d })); break;
      case 'beam': smp('zap', { sp, vol: 0.5, rate: 0.7 }); tone('sawtooth', 110, 90, 0.8, 0.07, { sp, a: 0.05 }); noise(0.8, 0.15, 'bandpass', 2200, 1200, { sp, a: 0.05 }); break;
      case 'crit3': smp('ring', { sp, vol: 0.55, rate: 1.3 }); smp('spell2', { sp, vol: 0.4, rate: 1.35 }); break;
      case 'heal': [523, 659, 784].forEach((f, i) => tone('sine', f, 0, 0.3, 0.1, { sp, delay: i * 0.07 })); break;
      case 'shadow': smp('swoosh', { sp, rate: 0.7, vol: 0.55, dur: 0.8 }); smp('spell1', { sp, vol: 0.4, rate: 0.6 }); break;
      case 'charge': smp('swoosh', { sp, rate: 1.0, vol: 0.6, dur: 0.8 }); thump(0.3, { sp }, 90); break;
      case 'leapshot': smp('swoosh', { sp, rate: 1.3, vol: 0.5, dur: 0.6 }); break;
      case 'frost': smp('shatter', { sp, vol: 0.75, rate: 0.9 }); noise(0.5, 0.1, 'highpass', 5000, 0, { sp }); break;
      default: smp(['spell1', 'spell2'], { sp, vol: 0.6 }) || tone('sawtooth', 220, 880, 0.3, 0.12, { sp });
    }
  }

  /* ---------- บรรยากาศป่า (วนต่อเนื่อง ทำรอยต่อให้กลืนด้วยการซ้อนเสียงท้ายเข้าหัว) ---------- */
  let ambWant = false, ambSrc = null, ambG = null, ambF = null, ambBuf = null, ambLoading = false, ambDusk = false;
  function loopable(b) {
    const sr = b.sampleRate, skip = Math.floor(sr * 0.06), X = Math.floor(sr * 1.5), N = b.length - skip, L = N - X;
    const o = ctx.createBuffer(b.numberOfChannels, L, sr);
    for (let c = 0; c < b.numberOfChannels; c++) {
      const s = b.getChannelData(c), d = o.getChannelData(c);
      for (let i = 0; i < L; i++) d[i] = s[i + skip];
      for (let i = 0; i < X; i++) { const t = i / X; d[i] = s[i + skip] * Math.sin(t * Math.PI / 2) + s[L + i + skip] * Math.cos(t * Math.PI / 2); }
    }
    return o;
  }
  function ambStart() {
    if (!ctx || ambSrc) return;
    if (!ambBuf) {
      if (ambLoading) return; ambLoading = true;
      fetch(S.base + 'amb_forest.mp3').then(r => r.arrayBuffer()).then(decode).then(b => { ambBuf = loopable(b); ambLoading = false; if (ambWant) ambStart(); }).catch(() => { ambLoading = false; });
      return;
    }
    ambSrc = ctx.createBufferSource(); ambSrc.buffer = ambBuf; ambSrc.loop = true;
    ambF = ctx.createBiquadFilter(); ambF.type = 'lowpass'; ambF.frequency.value = ambDusk ? 1500 : 12000;
    ambG = ctx.createGain(); ambG.gain.value = 0.0001;
    ambSrc.connect(ambF); ambF.connect(ambG); ambG.connect(out);
    ambSrc.start(ctx.currentTime, Math.random() * 30);
    ambG.gain.setTargetAtTime(ambDusk ? 0.32 : 0.6, ctx.currentTime, 1.2);
  }
  /* on: เปิด/ปิด · dusk: ฉากพลบค่ำ (เบาลง ทุ้มลง) */
  S.ambient = function (on, o) {
    ambWant = !!on; ambDusk = !!(o && o.dusk);
    if (!ctx) return;
    if (!on) { if (ambSrc) { const s = ambSrc; ambG.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4); setTimeout(() => { try { s.stop(); } catch (e) { } }, 1600); ambSrc = null; } return; }
    if (ambSrc) { ambF.frequency.setTargetAtTime(ambDusk ? 1500 : 12000, ctx.currentTime, 0.5); ambG.gain.setTargetAtTime(ambDusk ? 0.32 : 0.6, ctx.currentTime, 0.8); return; }
    ambStart();
  };
  return S;
})();

/* ---- 16-skillicons.js ---- */
/* สร้างโดย make_skill_icons.py ห้ามแก้มือ: ไอคอนปุ่มสกิลที่เจนแล้ว (assets/skill-icons/<id>.webp) */
const SKILL_ICONS = new Set(["attack", "axethrow", "barrage", "bash", "blackhole", "block", "charge", "crossdash", "crystal", "dodge", "firewall", "fissure", "flash", "flurry", "frost", "if_shield", "leapshot", "locked", "loop_strike", "maker_turret", "meteor_slam", "nova", "packet_storm", "pierce", "prime_crit", "proto_wall", "rapid", "reap", "rebound", "recover", "shadow", "slam", "snare", "spread", "ult_blade", "ult_dual", "ult_great", "ult_magic", "ult_ranged", "vector_lance", "virus", "warp", "wave", "whirl"]);

/* ---- 20-materials.js ---- */
/* ===== Materials: เชดเดอร์ตัวละครแนวอนิเมะ (แสงเงา 3 ขั้น + แสงขอบ) ย้อมสีเฉพาะผ้า/เกราะ ไม่ย้อมผิว
   วัสดุพิเศษ: โครเมียม ทองคำ โฮโลแกรม ออบซิเดียน คริสตัล · เส้นขอบตัวละครแบบการ์ตูน (inverted hull) ===== */
const Mats = (() => {
  const M = {};
  const FIN = { matte: 0, chrome: 1, gold: 2, holo: 3, obsidian: 4, crystal: 5 };
  M.FIN = FIN;
  M.time = { value: 0 };

  let grad = null;
  M.gradient = function () {
    if (grad) return grad;
    const d = new Uint8Array([118, 118, 118, 255, 178, 178, 178, 255, 236, 236, 236, 255, 255, 255, 255, 255]); // เงาอนิเมะ 2 ชั้น นุ่มกว่าเดิม
    grad = new THREE.DataTexture(d, 4, 1, THREE.RGBAFormat);
    grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.generateMipmaps = false; grad.needsUpdate = true;
    return grad;
  };

  /* ไล่เงานุ่มสำหรับเส้นผม (ไม่ตัดเป็นขั้นแบบผ้า) */
  let gradHair = null;
  M.gradientHair = function () {
    if (gradHair) return gradHair;
    const d = new Uint8Array(32 * 4); for (let i = 0; i < 32; i++) { const x = i / 31, v = Math.round(255 * (0.4 + 0.6 * x * x * (3 - 2 * x))); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; }
    gradHair = new THREE.DataTexture(d, 32, 1, THREE.RGBAFormat);
    gradHair.minFilter = gradHair.magFilter = THREE.LinearFilter; gradHair.generateMipmaps = false; gradHair.needsUpdate = true;
    return gradHair;
  };

  const GLSL_HSV = `
    vec3 ar_rgb2hsv(vec3 c){ vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0); vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
      vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r)); float d = q.x - min(q.w, q.y); float e = 1.0e-10;
      return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x); }
    vec3 ar_hsv2rgb(vec3 c){ vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0); return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y); }
  `;

  /* เส้นผมสมจริง (22 ธ.ค. 69): เส้นผมละเอียดตามแนว UV + โคนเข้มปลายอ่อน + แถบเงาตามเส้นผม 2 ชั้น (Kajiya-Kay)
     แนวเส้นผมหาจากทิศที่ค่า v ของ UV เพิ่มบนผิวจริง (อนุพันธ์จอ) จึงใช้ได้กับผมทุกทรงโดยไม่ต้องมี tangent ในไฟล์ */
  const HAIR_FN = `
    float ar_h1(float n){ return fract(sin(n * 127.1) * 43758.5453); }
    float ar_n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(ar_h1(i), ar_h1(i + 1.0), f); }
    float arStrand; vec3 arHairAlb;`;
  const HAIR_BASE = `{
    float sx = vMapUv.x, wob = 0.004 * sin(vMapUv.y * 9.0 + sx * 40.0);
    float fw = fwidth(sx);                       // ไกลจนเส้นเล็กกว่าพิกเซล › จางลายออก กันระยิบระยับ
    float fine = ar_n1((sx + wob) * 260.0), mid = ar_n1((sx + wob) * 70.0 + 13.0);
    float kf = 1.0 - smoothstep(0.0015, 0.005, fw), km = 1.0 - smoothstep(0.006, 0.02, fw);
    arStrand = mix(0.5, fine, kf) * 0.55 + mix(0.5, mid, km) * 0.45;
    diffuseColor.rgb *= 0.74 + 0.52 * arStrand;
    arHairAlb = diffuseColor.rgb;
  }`;
  const HAIR_SPEC = `{
    vec3 px = dFdx(vViewPosition), py = dFdy(vViewPosition); vec2 ux = dFdx(vMapUv), uy = dFdy(vMapUv);
    vec3 T = (px * uy.x - py * ux.x) * (ux.x * uy.y - ux.y * uy.x < 0.0 ? 1.0 : -1.0);
    vec3 dn = normalize((viewMatrix * vec4(0.0, -1.0, 0.0, 0.0)).xyz);
    T -= nV * dot(T, nV); float tl = length(T);
    T = tl > 1e-7 ? T / tl : normalize(dn - nV * dot(dn, nV) + vec3(1e-4));
    vec3 L = normalize((viewMatrix * vec4(0.25, 1.0, 0.35, 0.0)).xyz);
    #if NUM_DIR_LIGHTS > 0
      L = normalize(L + directionalLights[0].direction);
    #endif
    vec3 H = normalize(L + vV);
    float jit = (arStrand - 0.5) * 0.34;
    float d1 = dot(normalize(T + nV * (0.10 + jit)), H), d2 = dot(normalize(T + nV * (-0.16 + jit * 1.4)), H);
    float s1 = pow(sqrt(max(0.0, 1.0 - d1 * d1)), 110.0), s2 = pow(sqrt(max(0.0, 1.0 - d2 * d2)), 26.0);
    float lit = smoothstep(-0.25, 0.55, dot(nV, L));
    col += (vec3(0.30) + arHairAlb * 0.35) * s1 * lit * 0.45 + (arHairAlb * 0.5 + vec3(0.02)) * s2 * lit * (0.45 + 0.55 * arStrand);
  }`;

  /* สร้างวัสดุตัวละคร: map = แผ่นสีของ KayKit · opts: dye (hex|''), dyeOn (bool), finish, rim (hex), glow (hex|null) */
  M.hero = function (map, opts) {
    opts = opts || {};
    if (map && !map.userData.arAniso && Engine.renderer) { map.anisotropy = Engine.aniso(); map.userData.arAniso = 1; map.needsUpdate = true; }
    const mat = new THREE.MeshToonMaterial({ map: map || null, gradientMap: opts.hair ? M.gradientHair() : M.gradient() });
    if (opts.base) mat.color.copy(opts.base);
    const src = opts.src;
    if (src) { // ความโปร่งของวัสดุต้นฉบับ (ผม ขนตา ไฮไลต์ตา)
      mat.transparent = !!src.transparent; mat.alphaTest = src.alphaTest || 0; mat.depthWrite = src.depthWrite !== false; mat.side = src.side;
      mat.name = src.name;
    }
    const u = {
      uTime: M.time,
      uDye: { value: new THREE.Color(opts.dye || '#ffffff') },
      uDyeOn: { value: opts.dye && opts.dyeOn !== false ? 1 : 0 },
      uFin: { value: FIN[opts.finish] || 0 },
      uRim: { value: new THREE.Color(opts.rim || '#fff0d6') },
      uRimAmt: { value: opts.rimAmt != null ? opts.rimAmt : 0.4 },
      uGlitch: { value: opts.glitch || 0 },
      uHit: { value: 0 },
      uFade: { value: 1 },
      uPuff: { value: opts.puff || 0 },
      uBack: { value: opts.back || 0 }
    };
    mat.userData.u = u;
    if (opts.finish === 'holo' || opts.finish === 'crystal' || opts.glitch) { mat.transparent = true; mat.depthWrite = true; }
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vArW; uniform float uTime; uniform float uGlitch; uniform float uPuff; uniform float uBack;')
        .replace('#include <skinning_vertex>', `#include <skinning_vertex>
          if (uPuff > 0.0) transformed += normalize(objectNormal) * uPuff; // ผมข้ามร่าง: พองออกเล็กน้อยกันหัวทะลุ
          if (uGlitch > 0.0) { float band = step(0.93, fract(sin(floor(transformed.y * 9.0 + uTime * 13.0) * 91.7) * 4375.5));
            transformed.x += band * 0.12 * uGlitch * sin(uTime * 60.0); }`)
        .replace('#include <project_vertex>', `#include <project_vertex>
vArW = (modelMatrix * vec4(transformed, 1.0)).xyz;
          if (uBack > 0.0) { vec4 mvB = mvPosition; mvB.xyz += normalize(mvB.xyz) * uBack; vec4 cB = projectionMatrix * mvB; gl_Position.z = cB.z / cB.w * gl_Position.w; } // ผิวใต้ชุดข้ามร่าง: ถอยความลึกกันผิวทะลุผ้า`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vArW; uniform float uTime; uniform vec3 uDye; uniform float uDyeOn; uniform float uFin; uniform vec3 uRim; uniform float uRimAmt; uniform float uGlitch; uniform float uHit; uniform float uFade;' + GLSL_HSV + (opts.hair ? HAIR_FN : ''))
        .replace('#include <map_fragment>', `#include <map_fragment>
          if (uDyeOn > 0.5) { // ย้อมทั้งชิ้น (ใช้เฉพาะผ้า/ผม) เก็บความสว่างเดิมไว้ ลายเส้นเข้มยังอยู่
            float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
            vec3 nc = uDye * clamp(l * 1.45, 0.0, 1.25) + vec3(0.04) * l;
            diffuseColor.rgb = mix(diffuseColor.rgb, nc, 0.88);
          }
          ${opts.hair ? HAIR_BASE : ''}
          if (uFin > 3.5 && uFin < 4.5) diffuseColor.rgb = diffuseColor.rgb * 0.28 + vec3(0.02, 0.0, 0.05);
          if (uFin > 1.5 && uFin < 2.5) { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = vec3(1.0, 0.74, 0.28) * (0.45 + l * 0.9); }
          if (uFin > 0.5 && uFin < 1.5) { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l * 1.1), 0.75); }
          if (uFin > 4.5) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.85, 1.0), 0.42); }`)
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
          float fres = pow(1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0), 2.6);
          vec3 col = gl_FragColor.rgb;
          ${opts.hair ? HAIR_SPEC : ''}
          col += uRim * fres * uRimAmt;
          if (uFin > 0.5 && uFin < 2.5) { vec3 r = reflect(-vV, nV); float sky = smoothstep(-0.2, 0.9, r.y);
            vec3 env = mix(vec3(0.05, 0.06, 0.12), vec3(1.2, 1.25, 1.4), sky) + vec3(2.2) * pow(max(0.0, r.y), 24.0);
            if (uFin > 1.5) env *= vec3(1.25, 0.92, 0.45);
            col = mix(col, col * 0.35 + env * 0.75, 0.62); }
          if (uFin > 2.5 && uFin < 3.5) { float scan = 0.55 + 0.45 * sin(vArW.y * 70.0 - uTime * 5.0);
            col = col * 0.35 + vec3(0.2, 0.95, 1.2) * (0.35 + scan * 0.35) + vec3(0.6, 0.3, 1.4) * fres * 1.6;
            gl_FragColor.a = 0.62 + fres * 0.35; }
          if (uFin > 3.5 && uFin < 4.5) { col += vec3(0.7, 0.25, 1.6) * pow(fres, 1.5) * 1.4;
            float sp = step(0.985, fract(sin(dot(floor(vArW * 40.0), vec3(12.9, 78.2, 37.7))) * 43758.5)); col += vec3(1.4, 1.0, 2.0) * sp * (0.5 + 0.5 * sin(uTime * 3.0 + vArW.x * 9.0)); }
          if (uFin > 4.5) { float f2 = fract(dot(nV, vec3(3.1, 2.3, 1.7))); col = col * 0.85 + vec3(0.4, 0.75, 1.2) * fres * 1.1 + vec3(0.3, 0.5, 0.9) * step(0.82, f2) * 0.22;
            gl_FragColor.a = 0.78 + fres * 0.2; }
          if (uGlitch > 0.0) { float sc = step(0.5, fract(vArW.y * 22.0 + uTime * 3.0));
            col = mix(col, vec3(0.75, 0.15, 1.1) * (0.6 + sc * 0.8) + vec3(0.1, 0.9, 1.0) * fres * 2.0, 0.55 * uGlitch);
            gl_FragColor.a = 0.92; }
          col = mix(col, vec3(2.6, 2.4, 2.4), uHit);
          gl_FragColor.rgb = col; gl_FragColor.a *= uFade;`);
    };
    mat.customProgramCacheKey = () => 'arhero' + (mat.transparent ? 't' : 'o') + (mat.alphaTest ? 'a' : '') + (opts.hair ? 'h' : '');
    return mat;
  };

  /* เส้นขอบการ์ตูน: วาดด้านหลังของโมเดลที่ดันออกตามแนวตั้งฉากเล็กน้อย */
  M.outline = function (width, color, back, map, cut) { // cut = แผ่นภาพของผ้า: ส่วนที่ภาพโปร่งใสต้องไม่มีเส้นขอบ (ไม่งั้นเห็นเป็นผ้าคลุมดำ)
    const mat = new THREE.MeshBasicMaterial({ color: color || 0x0a0a1a, side: THREE.BackSide, map: map || cut || null, alphaTest: map || cut ? 0.5 : 0 });
    const u = { uOut: { value: width }, uFade: { value: 1 }, uBack: { value: back || 0 } };
    mat.userData.u = u;
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uOut; uniform float uBack;')
        .replace('#include <project_vertex>', `#include <project_vertex>
          if (uBack > 0.0) { vec4 mvB = mvPosition; mvB.xyz += normalize(mvB.xyz) * uBack; vec4 cB = projectionMatrix * mvB; gl_Position.z = cB.z / cB.w * gl_Position.w; } // ผิวใต้ชุดข้ามร่าง: ถอยความลึกกันผิวทะลุผ้า`)
        .replace('#include <skinning_vertex>', `#include <skinning_vertex>
          #ifdef USE_SKINNING
            transformed += normalize(objectNormal) * uOut;
          #else
            transformed += normalize(normal) * uOut;
          #endif`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uFade;')
        .replace('#include <map_fragment>', cut ? '#include <map_fragment>\ndiffuseColor.rgb = diffuse;' : '#include <map_fragment>')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a *= uFade;');
    };
    mat.customProgramCacheKey = () => 'arout' + (cut ? 'c' : '');
    return mat;
  };

  /* วัสดุเรืองแสง (ใช้กับ VFX/ของประดับ) สีเกิน 1 ทำให้ bloom ทำงาน */
  M.glow = function (hex, intensity, opts) {
    const c = new THREE.Color(hex).multiplyScalar(intensity || 3);
    return new THREE.MeshBasicMaterial(Object.assign({ color: c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }, opts || {}));
  };

  /* ไล่สีพื้นผิวอาวุธตามระดับตีบวก: ขอบเรืองสีประจำระดับ */
  M.weapon = function (color, glowHex, level, finish) {
    const fin = finish && finish !== 'matte' ? finish : (level >= 3 ? 'gold' : level >= 1 ? 'chrome' : 'matte');
    return M.hero(null, { base: new THREE.Color(color), finish: fin, rim: glowHex, rimAmt: 0.35 + level * 0.3 });
  };
  return M;
})();

/* ---- 30-models.js ---- */
/* ===== Models: ฮีโร่อนิเมะ (VRoid ตัวอย่าง CC0) แต่งตัวผสมข้ามตัวละครได้ + ท่าทาง Quaternius UAL (CC0)
   - ตัวละครทุกตัวใช้โครงกระดูกชื่อเดียวกัน (J_Bip_*) จึงยืมผม เสื้อ กางเกง/กระโปรง รองเท้า จากตัวอื่นมาใส่ได้
   - กระดูกเสริมที่ตัวหลักไม่มี (ปอยผม ชายกระโปรง) คัดลอกมาต่อกับกระดูกพ่อชื่อเดียวกัน
   - ท่าทางของหุ่น UAL แปลงลงโครง VRoid ครั้งเดียวตอนโหลด (เทียบท่า T ของทั้งสองโครงในพิกัดโลก)
   - ผมและกระโปรงไหวตามแรงเฉื่อย (สปริงจาก secondaryAnimation ของไฟล์ต้นทาง) ===== */
const Models = (() => {
  const Mo = {};
  const chars = {};      // id › {gltf, vrm, mats}
  const loading = {};
  let clips = {};
  const footLift = {};   // ชื่อท่า › ความสูงเท้าจากพื้นทีละเฟรม (30 fps) หน่วย = เท่าของความสูงสะโพก
  let manifest = {};
  let baseUrl = 'assets/';
  Mo.ready = false;

  const loader = () => new THREE.GLTFLoader();
  async function loadGlb(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('โหลดไฟล์ ' + url.split('/').pop() + ' ไม่สำเร็จ');
    const ab = await res.arrayBuffer();
    const g = await new Promise((ok, bad) => loader().parse(ab, '', ok, bad));
    g.vrm = (g.parser && g.parser.json.extensions && g.parser.json.extensions.VRM) || null;
    return g;
  }

  /* โหลดเริ่มต้น: รายชื่อตัวละคร + ท่าทาง + ตัวละครเริ่มต้น 1 ตัว (ตัวอื่นโหลดเมื่อจำเป็น) */
  Mo.load = async function (base, onProgress) {
    baseUrl = base;
    manifest = await (await fetch(base + 'vroid/manifest.json')).json();
    let done = 0; const tick = () => { done++; onProgress && onProgress(Math.min(1, done / 4)); };
    const [a1, a2] = await Promise.all([loadGlb(base + 'anim/ual1.glb').then(g => (tick(), g)), loadGlb(base + 'anim/ual2.glb').then(g => (tick(), g)),
      Mo.need(['shibu']).then(tick), Weapons.load(base)]);
    retargetAll([a1, a2]); tick();
    Mo.ready = true;
  };
  Mo.manifest = () => manifest;

  /* โหลดตัวละครตามรายการ id (ใช้ร่วมกันทั้งเกม) */
  Mo.need = function (ids) {
    return Promise.all([...new Set(ids)].filter(id => manifest[id]).map(id => {
      if (chars[id]) return chars[id];
      if (manifest[id].mix) { if (!loading[id]) loading[id] = prepMix(id, manifest[id]); return loading[id]; }
      /* ภาพผิวละเอียดสูง (2048) เมื่อเครื่องแรงพอ/เลือกภาพคมสุด ถ้าโหลดไม่ได้ใช้ชุดปกติแทน */
      const sd = baseUrl + manifest[id].file, hd = sd.replace('vroid/', 'vroid-hd/');
      if (!loading[id]) loading[id] = (Engine.hd ? loadGlb(hd).catch(() => loadGlb(sd)) : loadGlb(sd)).then(g => { chars[id] = prepChar(id, g); return chars[id]; });
      return loading[id];
    }));
  };
  Mo.has = (id) => !!chars[id];
  /* ตัวละครที่ชุดนี้ต้องใช้ */
  Mo.lookIds = function (look) {
    const l = normLook(look);
    return [l.base, l.hair, l.top, l.bottom, l.shoes, l.acc].filter(x => x && x !== 'none');
  };

  /* ตัวละครผสม (tools/arena/make_mix_chars.py): ร่าง+ชุดจากตัวหนึ่ง ทรงผมจากอีกตัว แล้วเปลี่ยนแผ่นภาพ/สีวัสดุ */
  async function prepMix(id, mf) {
    await Mo.need([mf.mix.body, mf.mix.hair]);
    const B = chars[mf.mix.body], H = chars[mf.mix.hair], tl = new THREE.TextureLoader(), maps = {};
    await Promise.all(Object.keys(mf.tex).map(async mn => {
      const t = await tl.loadAsync(baseUrl + mf.tex[mn]);
      t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; maps[mn] = t;
    }));
    const drop = mf.drop ? new RegExp(mf.drop) : null;
    const re = (list) => list.filter(o => !drop || !drop.test(o.material.name)).map(o => {
      const mn = o.material.name, m = o.clone(); m.material = o.material.clone(); m.material.name = mn;
      if (maps[mn]) { m.material.map = maps[mn]; m.material.color.set('#ffffff'); }
      if (mf.color[mn]) m.material.color.set(mf.color[mn]);
      return m;
    });
    const c = { id, g: B.g, vrm: B.vrm, bones: B.bones, parts: {}, mt: Object.assign({}, H.mt, B.mt), mixHair: H !== B };
    ['face', 'body', 'top', 'bottom', 'shoes', 'acc'].forEach(k => { c.parts[k] = re(B.parts[k]); });
    c.parts.hair = re(H.parts.hair);
    const isHair = (sp) => /Hair/.test(sp.roots.join(' '));
    c.springs = B.springs.filter(sp => !isHair(sp)).concat(H.springs.filter(isHair));
    chars[id] = c; return c;
  }

  /* แยกชิ้นส่วนของตัวละครตามชื่อวัสดุ */
  function prepChar(id, g) {
    const c = { id, g, vrm: g.vrm, parts: { face: [], body: [], top: [], bottom: [], shoes: [], acc: [], hair: [] }, bones: {} };
    g.scene.traverse(o => {
      if (o.isBone) c.bones[o.name] = o;
      if (!o.isSkinnedMesh) return;
      const n = (o.material && o.material.name) || '';
      let slot = null;
      if (/_HAIR/.test(n)) slot = 'hair';
      else if (/Tops/.test(n)) slot = 'top';
      else if (/Bottoms/.test(n)) slot = 'bottom';
      else if (/Shoes/.test(n)) slot = 'shoes';
      else if (/Accessory/.test(n)) slot = 'acc';
      else if (/_FACE|_EYE|Face_00/.test(n)) slot = 'face';
      else if (/Body_00_SKIN/.test(n)) slot = 'body';
      if (slot) c.parts[slot].push(o);
    });
    // ค่า MToon ที่ prep_vroid.py เก็บไว้ (สีเงา) ใช้ทำแสงเงาแบบอนิเมะ
    c.mt = {}; ((g.vrm && g.vrm.mat) || []).forEach(m => { c.mt[m.name] = m; });
    // สปริง: กลุ่มกระดูกผม/กระโปรง (อ้างด้วยชื่อ)
    const nodes = g.parser.json.nodes;
    const sa = (g.vrm && g.vrm.secondaryAnimation) || {};
    c.springs = (sa.boneGroups || []).filter(gr => !/Bust/i.test(gr.comment || '')).map(gr => ({
      stiff: gr.stiffiness != null ? gr.stiffiness : 1, grav: gr.gravityPower || 0, drag: gr.dragForce != null ? gr.dragForce : 0.4,
      roots: (gr.bones || []).map(i => nodes[i] && nodes[i].name).filter(Boolean)
    }));
    return c;
  }

  /* ---------- แปลงท่าทาง UAL › VRoid ---------- */
  const MAP = { pelvis: 'J_Bip_C_Hips', spine_01: 'J_Bip_C_Spine', spine_02: 'J_Bip_C_Chest', spine_03: 'J_Bip_C_UpperChest', neck_01: 'J_Bip_C_Neck', Head: 'J_Bip_C_Head' };
  [['l', 'L'], ['r', 'R']].forEach(([s, S]) => {
    Object.assign(MAP, {
      ['clavicle_' + s]: `J_Bip_${S}_Shoulder`, ['upperarm_' + s]: `J_Bip_${S}_UpperArm`, ['lowerarm_' + s]: `J_Bip_${S}_LowerArm`, ['hand_' + s]: `J_Bip_${S}_Hand`,
      ['thigh_' + s]: `J_Bip_${S}_UpperLeg`, ['calf_' + s]: `J_Bip_${S}_LowerLeg`, ['foot_' + s]: `J_Bip_${S}_Foot`, ['ball_' + s]: `J_Bip_${S}_ToeBase`
    });
    [['thumb', 'Thumb'], ['index', 'Index'], ['middle', 'Middle'], ['ring', 'Ring'], ['pinky', 'Little']].forEach(([f, F]) => {
      for (let k = 1; k <= 3; k++) MAP[`${f}_0${k}_${s}`] = `J_Bip_${S}_${F}${k}`;
    });
  });

  function retargetAll(anims) {
    const tgtChar = chars.shibu;
    const tWrap = new THREE.Group(); tWrap.rotation.y = Math.PI;
    const tScene = THREE.SkeletonUtils.clone(tgtChar.g.scene); tWrap.add(tScene); tWrap.updateMatrixWorld(true);
    const tB = {}; tScene.traverse(o => { if (o.isBone) tB[o.name] = o; });
    const inv = {}; Object.keys(MAP).forEach(k => { inv[MAP[k]] = k; });
    // ลำดับกระดูกเป้าหมาย พ่อก่อนลูก
    const order = []; (function walk(o) { if (o.isBone) order.push(o); o.children.forEach(walk); })(tScene);
    const tRefW = {}; order.forEach(b => { tRefW[b.name] = b.getWorldQuaternion(new THREE.Quaternion()); });
    const tHips = tB.J_Bip_C_Hips, tHipsRestPos = tHips.position.clone(), tHipsH = tHips.getWorldPosition(new THREE.Vector3()).y;
    const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion(), tmpV = new THREE.Vector3();
    anims.forEach(g => {
      const src = g.scene; const sB = {}; src.traverse(o => { sB[o.name] = o; });
      const mixer = new THREE.AnimationMixer(src);
      const tpose = g.animations.find(c => c.name === 'A_TPose');
      const refClip = tpose || g.animations[0];
      const ref = mixer.clipAction(refClip); ref.play(); mixer.setTime(0); src.updateMatrixWorld(true);
      const sRefW = {}; Object.keys(MAP).forEach(k => { if (sB[k]) sRefW[k] = sB[k].getWorldQuaternion(new THREE.Quaternion()); });
      const sHipsRef = sB.pelvis.getWorldPosition(new THREE.Vector3());
      const scale = tHipsH / Math.max(0.01, sHipsRef.y);
      // ความสูงข้อเท้า/โคนนิ้วเท้าตอนยืนตรง ใช้วัดว่าแต่ละเฟรมเท้ายกจากพื้นเท่าไร
      const sFeet = ['foot_l', 'ball_l', 'foot_r', 'ball_r'].filter(n => sB[n]);
      const sFeetRest = sFeet.map(n => sB[n].getWorldPosition(new THREE.Vector3()).y);
      ref.stop();
      g.animations.forEach(clip => {
        if (clip.name === 'A_TPose') return;
        const act = mixer.clipAction(clip); act.play();
        const fps = 30, n = Math.max(2, Math.ceil(clip.duration * fps) + 1);
        const times = new Float32Array(n), qs = {}, hp = new Float32Array(n * 3), fh = new Float32Array(n);
        order.forEach(b => { if (inv[b.name] && sB[inv[b.name]]) qs[b.name] = new Float32Array(n * 4); });
        const curW = {};
        for (let i = 0; i < n; i++) {
          const t = Math.min(clip.duration, i / fps); times[i] = t;
          mixer.setTime(t); src.updateMatrixWorld(true);
          order.forEach(b => {
            const pW = b.parent && curW[b.parent.name] ? curW[b.parent.name] : (b.parent ? b.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion());
            const sn = inv[b.name];
            let w;
            if (sn && sB[sn] && qs[b.name]) {
              sB[sn].getWorldQuaternion(tmpQ);
              w = tmpQ.clone().multiply(tmpQ2.copy(sRefW[sn]).invert()).multiply(tRefW[b.name]);
              const local = pW.clone().invert().multiply(w);
              local.toArray(qs[b.name], i * 4);
            } else {
              w = pW.clone().multiply(b.quaternion);
            }
            curW[b.name] = w;
          });
          // ความสูงสะโพก (ย่อ/กระโดด) ไม่เอาการเลื่อนแนวราบ ฮีโร่อยู่กับที่ เกมเป็นคนขยับเอง
          const p = sB.pelvis.getWorldPosition(new THREE.Vector3());
          const dy = (p.y - sHipsRef.y) * scale;
          hp[i * 3] = tHipsRestPos.x; hp[i * 3 + 1] = tHipsRestPos.y + dy; hp[i * 3 + 2] = tHipsRestPos.z;
          // เท้าข้างที่ต่ำสุดลอยจากพื้นเท่าไร (เทียบกับความสูงสะโพก) ตอนเล่นจะยกตัวให้เท้าตรงค่านี้ เท้าไม่จมดิน
          let lift = Infinity;
          sFeet.forEach((nm, k) => { lift = Math.min(lift, sB[nm].getWorldPosition(tmpV).y - sFeetRest[k]); });
          fh[i] = sFeet.length ? Math.max(0, lift) / Math.max(0.01, sHipsRef.y) : 0;
        }
        footLift[clip.name] = fh;
        const tracks = [new THREE.VectorKeyframeTrack('J_Bip_C_Hips.position', times, hp)];
        Object.keys(qs).forEach(nm => tracks.push(new THREE.QuaternionKeyframeTrack(nm + '.quaternion', times, qs[nm])));
        clips[clip.name] = new THREE.AnimationClip(clip.name, clip.duration, tracks);
        act.stop();
      });
      mixer.stopAllAction();
    });
  }
  Mo.clips = () => clips;

  const SKIN_BACK = 0.035; // ใส่เสื้อ/ท่อนล่างของร่างอื่น: ผิวตัวถอยความลึก 3.5 ซม. กันผิวทะลุผ้า (เช่นร่างรูบินใส่เสื้อชิบุ)
  const HAIR_PUFF = 0.007; // ผมของร่างอื่น: พองออก 7 มม. กันหัวของร่างที่ใหญ่กว่าทะลุ

  /* ---------- ประกอบฮีโร่ ---------- */
  function normLook(l) {
    l = JSON.parse(JSON.stringify(l || {}));
    const ch = Catalog.chars || [];
    const C = (id) => ch.find(c => c.id === id);
    if (!C(l.base)) l.base = 'shibu';
    const b = C(l.base);
    /* ชุดตายตัว (โมเดล VRoidPreset ของ pixiv ห้ามใช้ทำระบบสร้างตัวละคร): ใส่ทั้งชุดของตัวเอง ไม่ผสม ไม่ย้อม */
    if (b.fixed) { ['hair', 'top', 'bottom', 'shoes', 'acc'].forEach(s => { l[s] = b.parts.includes(s) ? b.id : 'none'; }); l.dye = {}; }
    const okFor = (slot, id) => { const c = C(id); return c && c.parts.includes(slot) && (!c.fixed || c.id === b.id) && (slot === 'hair' || !!c.male === !!b.male); };
    l.hair = okFor('hair', l.hair) ? l.hair : l.base;
    ['top', 'bottom', 'shoes'].forEach(s => { if (!okFor(s, l[s])) l[s] = b.parts.includes(s) ? l.base : (s === 'bottom' ? 'none' : l.base); });
    // ชุดเดรส (ตัวที่ไม่มีท่อนล่าง) ใส่ท่อนล่างไม่ได้
    const top = C(l.top); if (top && top.dress) l.bottom = 'none';
    else if (l.bottom === 'none') { const f = ch.find(c => !c.fixed && !!c.male === !!b.male && c.parts.includes('bottom')); l.bottom = f ? f.id : 'none'; }
    if (l.acc !== 'none' && !okFor('acc', l.acc)) l.acc = b.parts.includes('acc') ? l.base : 'none';
    l.dye = l.dye || {};
    l.finish = l.finish || 'matte';
    l.weapon = (Catalog.weapons.find(w => w.id === l.weapon) || Catalog.weapons[0]).id;
    l.offhand = (Catalog.offhands.find(o => o.id === l.offhand) || Catalog.offhands[0]).id;
    /* 8 ธ.ค. 69 สายดาบคู่มีอาวุธของตัวเอง: ฮีโร่รุ่นเก่าที่ถือ "อาวุธสายดาบ + มีดมือรอง" › เปลี่ยนเป็นอาวุธดาบคู่ชิ้นเริ่มต้น (ฟรี)
       และอาวุธสองมือทุกชนิดไม่มีของมือรอง */
    {
      const oh = Catalog.offhands.find(o => o.id === l.offhand); let wp = Catalog.weapons.find(w => w.id === l.weapon);
      if (oh && oh.dual) { if (wp.hand !== 'both') { const tw = Catalog.weapons.find(w => w.style === 'dual'); if (tw) { l.weapon = tw.id; wp = tw; } } l.offhand = 'none'; }
      if (wp.hand === 'both') l.offhand = 'none';
    }
    l.aura = l.aura || 'none'; l.trail = l.trail || 'cyan';
    return l;
  }
  Mo.normLook = normLook;

  /* look ตาม API.md (รุ่นอนิเมะ) · opts: {outline, glitch, forge, rim} · ต้องเรียก Models.need(Models.lookIds(look)) ก่อน */
  Mo.buildHero = function (look, opts) {
    opts = opts || {};
    look = normLook(look);
    const ids = Mo.lookIds(look).filter(id => !chars[id]);
    if (ids.length) { console.warn('ยังไม่ได้โหลดตัวละคร', ids, 'ใช้ชุดเดิมของตัวหลักแทน'); }
    const B = chars[look.base] || chars.shibu;
    const base = THREE.SkeletonUtils.clone(B.g.scene);
    base.rotation.y = Math.PI; // VRM 0.x หันไป -Z
    const bones = {};
    base.traverse(o => { if (o.isBone) bones[o.name] = o; });
    const remove = []; base.traverse(o => { if (o.isMesh) remove.push(o); });
    remove.forEach(o => o.parent && o.parent.remove(o));
    const hero = { root: new THREE.Group(), base, bones, meshes: [], mats: [], outlines: [], look, sockets: {}, springs: [], face: null };
    const holder = base;

    /* ต่อกระดูกที่ตัวหลักไม่มี (คัดลอกจากต้นทางตามโครงพ่อ) */
    const ensureBone = (sb) => {
      if (bones[sb.name]) return bones[sb.name];
      const parent = sb.parent && sb.parent.isBone ? ensureBone(sb.parent) : bones.Root || base;
      const nb = new THREE.Bone(); nb.name = sb.name;
      nb.position.copy(sb.position); nb.quaternion.copy(sb.quaternion); nb.scale.copy(sb.scale);
      parent.add(nb); bones[sb.name] = nb; return nb;
    };
    const slotFor = { hair: 'hair', top: 'top', bottom: 'bottom', shoes: 'shoes', acc: 'acc' };
    const addPart = (src, srcChar, slot) => {
      const mn = src.material.name || '';
      const dye = slot && look.dye && look.dye[slot] ? dyeHex(look.dye[slot]) : '';
      const isBack = /HairBack/.test(mn);
      const back = slot === 'body' && (look.top !== look.base || (look.bottom !== 'none' && look.bottom !== look.base)) ? SKIN_BACK : 0;
      const puff = slot === 'hair' && !isBack && (srcChar !== B || srcChar.mixHair) ? HAIR_PUFF : 0;
      const isFace = slot === 'face';
      const fin = (slot === 'top' || slot === 'bottom' || slot === 'shoes' || slot === 'acc') ? look.finish : 'matte';
      const mt = srcChar.mt[mn] || {};
      const mat = Mats.hero(src.material.map, {
        dye, dyeOn: !!dye, finish: fin, glitch: opts.glitch, rim: opts.rim, rimAmt: isFace ? 0.12 : slot === 'hair' ? 0.16 : 0.3,
        base: src.material.color, shade: mt.shade, src: src.material, face: isFace, puff, back, hair: slot === 'hair' && !!src.material.map
      });
      const sk = src.skeleton;
      const sb = sk.bones.map(b => ensureBone(b));
      const m = new THREE.SkinnedMesh(src.geometry, mat);
      if (src.morphTargetInfluences) { m.morphTargetInfluences = src.morphTargetInfluences.slice(); m.morphTargetDictionary = src.morphTargetDictionary; }
      m.bind(new THREE.Skeleton(sb, sk.boneInverses), src.bindMatrix);
      m.position.copy(src.position); m.quaternion.copy(src.quaternion); m.scale.copy(src.scale);
      m.name = mn; m.castShadow = !isFace; m.frustumCulled = false;
      m.renderOrder = mat.transparent ? 2 : 0;
      holder.add(m);
      hero.meshes.push(m); hero.mats.push(mat);
      if (isFace && m.morphTargetDictionary && !hero.face) hero.face = m;
      // เส้นขอบการ์ตูนเฉพาะผิว/ผ้า/ผม (ไม่ใส่ตา ขนตา คิ้ว)
      const outlineOk = opts.outline !== false && !/_EYE|Eyeline|Eyelash|Brow|Mouth|EyeExtra/.test(mn) && !mat.transparent;
      if (outlineOk) {
        /* ผม: ขอบบางและเป็นสีผมเข้ม ไม่ใช่เส้นดำ ไม่งั้นทุกปอยมีเส้นดำทับจนดูเป็นแผ่น */
        const isHair = slot === 'hair' && !opts.outlineC && !opts.outlineW;
        const om = isHair ? Mats.outline(0.0012 + puff, new THREE.Color(dye || '#ffffff').multiply(dye ? new THREE.Color(1, 1, 1) : src.material.color).multiplyScalar(0.3), back, dye ? null : src.material.map)
          : Mats.outline((opts.outlineW || (slot === 'hair' ? 0.0045 : 0.0032)) + puff, opts.outlineC, back, null, src.material.alphaTest > 0 || src.material.transparent ? src.material.map : null);
        const o = new THREE.SkinnedMesh(src.geometry, om);
        o.bind(m.skeleton, m.bindMatrix);
        o.position.copy(m.position); o.quaternion.copy(m.quaternion); o.scale.copy(m.scale);
        o.frustumCulled = false; holder.add(o); hero.outlines.push(o);
      }
      return m;
    };
    const take = (id, slot) => { const c = chars[id] || B; c.parts[slot].forEach(p => addPart(p, c, slot)); return c; };
    take(B.id, 'face'); take(B.id, 'body');
    const hc = take(look.hair, 'hair');
    if (look.top !== 'none') take(look.top, 'top');
    if (look.bottom !== 'none') take(look.bottom, 'bottom');
    take(look.shoes, 'shoes');
    if (look.acc !== 'none') take(look.acc, 'acc');
    // สปริงของผม (จากตัวต้นทางของผม) + กระโปรง (จากเจ้าของท่อนล่าง/เสื้อ)
    const springFrom = (c, re) => c.springs.forEach(sp => { if (re.test(sp.roots.join(' '))) hero.springs.push(sp); });
    springFrom(hc, /Hair/);
    [look.top, look.bottom].forEach(id => { const c = chars[id]; if (c) springFrom(c, /Skirt|Coat|Tops|Bottom/); });
    hero.spring = Spring.create(hero.springs, bones, bones.J_Bip_C_Head);

    // อาวุธ
    const forge = opts.forge || 0;
    const wp = Catalog.weapons.find(w => w.id === look.weapon) || Catalog.weapons[0];
    let oh = Catalog.offhands.find(o => o.id === look.offhand) || Catalog.offhands[0];
    if (wp.hand === 'both') oh = Catalog.offhands[0];
    hero.weapon = wp; hero.offhand = oh;
    hero.style = wp.style;
    hero.sockets.r = Weapons.socket(bones.J_Bip_R_Hand, 'r');
    hero.sockets.l = Weapons.socket(bones.J_Bip_L_Hand, 'l');
    hero.sockets.head = bones.J_Bip_C_Head; hero.sockets.chest = bones.J_Bip_C_UpperChest || bones.J_Bip_C_Chest;
    hero.weaponMeshes = [];
    const wm = Weapons.build(wp.id, forge, look.finish, Object.assign({}, opts, { rig: true }));
    // สายเวทถือคทามือซ้าย เพราะท่าร่ายเวท (Spell_Simple_Shoot) ยื่นมือซ้ายออกไป ลูกเวทจึงออกจากคทาในมือที่ยื่นจริง
    hero.wpSide = wp.style === 'magic' || (wm && wm.bow) ? 'l' : 'r'; // ธนูถือมือซ้าย มือขวาง้างสาย
    if (wm) { hero.sockets[hero.wpSide].add(wm.obj); hero.weaponMeshes.push(wm.obj); hero.mats.push(...wm.mats); hero.outlines.push(...wm.outlines); hero.tip = wm.tip; }
    hero.staff = wm && wp.style === 'magic' ? wm.obj : null;
    // อาวุธดาบคู่: ชิ้นเดียวกันอีกเล่มในมือซ้าย
    if (wp.twin) { const tm = Weapons.build(wp.id, forge, look.finish, opts); if (tm) { hero.sockets.l.add(tm.obj); hero.weaponMeshes.push(tm.obj); hero.mats.push(...tm.mats); hero.outlines.push(...tm.outlines); } }
    if (oh.id !== 'none') {
      const om = Weapons.build(oh.id, forge, look.finish, opts, true);
      if (om) { hero.sockets.l.add(om.obj); hero.weaponMeshes.push(om.obj); hero.mats.push(...om.mats); hero.outlines.push(...om.outlines); }
    }
    hero.root.add(base);
    hero.root.scale.setScalar(opts.scale || 1);
    hero.height = 1.55;
    /* ตรึงเท้าแตะพื้น: ท่าทางแปลงมาจากหุ่นตัวเดียว ตัวที่ขายาว/สั้นกว่าจะจมดินหรือลอย
       จึงวัดความสูงข้อเท้า/โคนนิ้วตอนยืนตรงของตัวนี้ไว้ แล้วทุกเฟรมเลื่อนสะโพกขึ้นลงให้เท้าข้างที่ต่ำสุดลอยเท่าท่าต้นฉบับ */
    const hipsB = bones.J_Bip_C_Hips;
    const feetB = ['J_Bip_L_Foot', 'J_Bip_L_ToeBase', 'J_Bip_R_Foot', 'J_Bip_R_ToeBase'].map(n => bones[n]).filter(Boolean);
    const invB = new THREE.Matrix4(), gv = new THREE.Vector3();
    base.updateMatrixWorld(true); invB.copy(base.matrixWorld).invert();
    const feetRest = feetB.map(b => gv.setFromMatrixPosition(b.matrixWorld).applyMatrix4(invB).y);
    const hipH = hipsB ? gv.setFromMatrixPosition(hipsB.matrixWorld).applyMatrix4(invB).y : 0.9;
    // จุดพื้นรองเท้าจริง (ส้น ปลายเท้า ขอบซ้ายขวา) ผูกกับกระดูกเท้า ใช้จับตอนเท้าเอียง/จิกปลายเท้า
    const soles = [];
    (() => {
      const pts = new Map(feetB.map(b => [b, []]));
      hero.meshes.forEach(m => {
        const g = m.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bs = m.skeleton.bones;
        if (!si || !sw) return;
        for (let i = 0; i < si.count; i++) {
          let bi = -1;
          for (let c = 0; c < 4; c++) if (sw.getComponent(i, c) > 0.5) { bi = si.getComponent(i, c); break; }
          const arr = bi >= 0 && pts.get(bs[bi]); if (!arr) continue;
          m.getVertexPosition(i, gv); gv.applyMatrix4(m.matrixWorld).applyMatrix4(invB);
          if (gv.y < 0.03) arr.push(gv.clone());
        }
      });
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [0.7, -0.7], [-0.7, 0.7], [-0.7, -0.7]];
      const bl = new THREE.Matrix4();
      pts.forEach((arr, b) => {
        if (!arr.length) return;
        bl.copy(invB).multiply(b.matrixWorld).invert();
        const pick = new Set(dirs.map(([dx, dz]) => arr.reduce((best, p) => (p.x * dx + p.z * dz > best.x * dx + best.z * dz ? p : best), arr[0])));
        pick.forEach(p => soles.push({ b, p: p.clone().applyMatrix4(bl), y0: p.y }));
      });
    })();
    const ground = () => {
      if (!hipsB || feetB.length < 2) return;
      let s = 0, ws = 0;
      for (const k in hero.actions) {
        const a = hero.actions[k], fl = footLift[k];
        if (!fl || !a.enabled || !hero.mixer._isActiveAction(a)) continue;
        const w = a.getEffectiveWeight(); if (w < 1e-3) continue;
        const f = Math.min(fl.length - 1, Math.max(0, a.time * 30)), i0 = Math.floor(f), i1 = Math.min(fl.length - 1, i0 + 1);
        s += w * (fl[i0] + (fl[i1] - fl[i0]) * (f - i0)); ws += w;
      }
      if (ws < 1e-3) return;
      base.updateMatrixWorld(true); invB.copy(base.matrixWorld).invert();
      let lift = Infinity;
      feetB.forEach((b, k) => { lift = Math.min(lift, gv.setFromMatrixPosition(b.matrixWorld).applyMatrix4(invB).y - feetRest[k]); });
      soles.forEach(s => { lift = Math.min(lift, gv.copy(s.p).applyMatrix4(s.b.matrixWorld).applyMatrix4(invB).y - s.y0); });
      hipsB.position.y += (s / ws) * hipH - lift;
    };
    // ท่าทาง
    hero.mixer = new THREE.AnimationMixer(base);
    hero.actions = {};
    hero.play = (name, o) => playAnim(hero, name, o || {});
    /* ท่าครึ่งบน (ยิงขณะเดิน / ยกโล่ขณะเดิน): มิกเซอร์ที่สองเขียนทับเฉพาะกระดูกเอวขึ้นไป แล้วผสมกับท่าขาตามน้ำหนัก
       + บิดเอวหันไปหาเป้า (hero.twist เรเดียน) ขาวิ่งไปทางหนึ่ง ตัวท่อนบนเล็งอีกทางได้ */
    const upMixer = new THREE.AnimationMixer(base);
    const upBones = []; base.traverse(o => { if (o.isBone && UPPER_BONE.test(o.name)) upBones.push(o); });
    const upSave = upBones.map(() => new THREE.Quaternion());
    const spineB = ['J_Bip_C_Spine', 'J_Bip_C_Chest', 'J_Bip_C_UpperChest'].map(n => bones[n]).filter(Boolean);
    const qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), WUP = new THREE.Vector3(0, 1, 0);
    let up = null, twistV = 0;
    hero.twist = 0;
    hero.upper = (name, o) => {
      o = o || {}; const c = upperClip(name); if (!c) return;
      const a = upMixer.clipAction(c);
      if (up && up.a !== a) up.a.stop();
      a.reset(); a.setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1); a.clampWhenFinished = true;
      a.timeScale = o.speed || 1; a.enabled = true; a.setEffectiveWeight(1); a.play();
      up = { a, name, w: up ? up.w : 0, on: true, fin: o.fade || 0.07, fout: 0.15 };
    };
    hero.upperOff = (fade) => { if (up) { up.on = false; up.fout = fade || 0.15; } };
    hero.upperName = () => (up && up.on ? up.name : null);
    const applyUpper = (dt) => {
      if (up) {
        up.w = up.on ? Math.min(1, up.w + dt / up.fin) : Math.max(0, up.w - dt / up.fout);
        if (up.w <= 0 && !up.on) { up.a.stop(); up = null; }
        else {
          upBones.forEach((b, i) => upSave[i].copy(b.quaternion));
          upMixer.update(dt);
          if (up.w < 1) upBones.forEach((b, i) => { qA.copy(b.quaternion); b.quaternion.copy(upSave[i]).slerp(qA, up.w); });
        }
      }
      twistV += (hero.twist - twistV) * Math.min(1, dt * 14);
      if (Math.abs(twistV) > 0.004 && spineB.length) {
        const per = twistV / spineB.length;
        spineB.forEach(b => {
          b.parent.getWorldQuaternion(qA);
          qB.setFromAxisAngle(WUP, per);
          b.quaternion.premultiply(qB.premultiply(qA.clone().invert()).multiply(qA));
        });
      }
    };
    let blinkT = 1 + Math.random() * 3, blinkV = 0, expr = null, exprV = 0;
    hero.setExpr = (name, v) => { expr = name; exprV = v == null ? 1 : v; };
    /* คทาตั้งตรงในมือเสมอ: ท่ายืนรอของจอมเวทยกมือแบฝ่ามือ ถ้าให้คทาชี้ตามแกนมือ คทาจะนอนขวางหน้าตัวละคร
       จึงหมุนคทารอบจุดจับ (ในกำมือ) ให้หัวคทาชี้ขึ้นฟ้า เอนไปข้างหน้าเล็กน้อย และเอียงตามมือนิดหน่อยให้ยังดูมีชีวิต */
    const _sq = new THREE.Quaternion(), _sd = new THREE.Vector3(), _sf = new THREE.Vector3(), _st = new THREE.Vector3(), _sy = new THREE.Vector3(0, 1, 0);
    function holdStaff() {
      const st = hero.staff; if (!st || !st.parent) return;
      st.parent.getWorldQuaternion(_sq);
      _st.set(0, 1, 0).applyQuaternion(_sq); // แกนนิ้วโป้ง = ทิศที่คทาจะชี้ถ้าไม่จัด
      hero.root.getWorldDirection(_sf); _sf.y = 0; if (_sf.lengthSq() > 1e-6) _sf.normalize();
      _sd.set(0, 1, 0).addScaledVector(_sf, 0.18).addScaledVector(_st, 0.3).normalize();
      _sd.applyQuaternion(_sq.invert());
      st.quaternion.setFromUnitVectors(_sy, _sd);
      st.updateMatrixWorld(true);
    }
    /* ===== จัดมือจับอาวุธ (ทำทับท่าทางทุกเฟรม) =====
       อาวุธหนัก: ยืน/วิ่ง = ตั้งการ์ดจับสองมือ · ตอนฟัน = มือซ้ายตามไปจับด้ามเท่าที่เอื้อมถึง
       ธนู: ถือคันมือซ้าย · ตอนยิง = หันข้าง เหยียดแขนซ้าย มือขวาง้างสายถึงแก้มแล้วปล่อย */
    const RIG = (() => {
      const st = wp.style, gp = Weapons.grip(wp.id), bow = wm && wm.bow;
      if (!(st === 'great' && gp) && !bow) return null;
      const arm = (s) => ({ u: bones['J_Bip_' + s + '_UpperArm'], l: bones['J_Bip_' + s + '_LowerArm'], h: bones['J_Bip_' + s + '_Hand'], s: hero.sockets[s.toLowerCase()] });
      const R = arm('R'), L = arm('L'); if (!R.u || !R.l || !R.h || !L.u || !L.l || !L.h) return null;
      const chest = hero.sockets.chest, neckB = [bones.J_Bip_C_Neck, bones.J_Bip_C_Head].filter(Boolean);
      const fing = []; Object.keys(bones).forEach(n => { const m = /^J_Bip_L_((Thumb|Index|Middle|Ring|Little)\d)$/.exec(n); if (m && bones['J_Bip_R_' + m[1]]) fing.push([bones[n], bones['J_Bip_R_' + m[1]]]); });
      const V3 = THREE.Vector3, Q = THREE.Quaternion;
      const a = new V3(), b = new V3(), c = new V3(), t = new V3(), e = new V3(), n = new V3(), x = new V3(), y = new V3(), z = new V3(), o = new V3(), p0 = new V3(), tg = new V3(), ax = new V3(), up3 = new V3(), aim = new V3(), rt = new V3(), ch = new V3();
      const q = new Q(), qp = new Q(), qr = new Q(), qs = new Q(), rootQ = new Q(), SOCK_INV = new Q().setFromAxisAngle(new V3(1, 0, 0), Math.PI / 2), mB = new THREE.Matrix4();
      const sv = [R.u, R.l, R.h, L.u, L.l, L.h].map(() => new Q());
      const rotW = (bone, qd) => { bone.parent.getWorldQuaternion(qp); bone.quaternion.premultiply(qr.copy(qp).invert().multiply(qd).multiply(qp)); bone.updateWorldMatrix(false, true); };
      const setW = (bone, qw) => { bone.parent.getWorldQuaternion(qp); bone.quaternion.copy(qp.invert().multiply(qw)); bone.updateWorldMatrix(false, true); };
      const ik = (A, target, pole) => {
        A.u.getWorldPosition(a); A.l.getWorldPosition(b); A.h.getWorldPosition(c);
        const l1 = a.distanceTo(b), l2 = b.distanceTo(c);
        t.copy(target).sub(a); let d = t.length(); t.normalize();
        d = Math.max(Math.abs(l1 - l2) + 0.01, Math.min(d, (l1 + l2) * 0.998));
        const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k));
        n.copy(pole).addScaledVector(t, -pole.dot(t)); if (n.lengthSq() < 1e-6) n.set(0, -1, 0); n.normalize();
        e.copy(a).addScaledVector(t, k).addScaledVector(n, h); tg.copy(a).addScaledVector(t, d);
        rotW(A.u, q.setFromUnitVectors(x.copy(b).sub(a).normalize(), y.copy(e).sub(a).normalize()));
        A.l.getWorldPosition(b); A.h.getWorldPosition(c);
        rotW(A.l, q.setFromUnitVectors(x.copy(c).sub(b).normalize(), y.copy(tg).sub(b).normalize()));
      };
      /* วางฝ่ามือ (ซ็อกเก็ต) ที่ pos · แกนอาวุธ = dir · หลังมือหันไปทาง back · pole = ทิศศอก */
      const place = (A, pos, dir, back, pole, sc) => {
        y.copy(dir).normalize(); x.crossVectors(y, back); if (x.lengthSq() < 1e-6) x.set(1, 0, 0); x.normalize(); z.crossVectors(x, y);
        qs.setFromRotationMatrix(mB.makeBasis(x, y, z)).multiply(SOCK_INV);
        o.copy(A.s.position).multiplyScalar(sc).applyQuaternion(qs);
        p0.copy(pos).sub(o);
        const qh = qs.clone(); ik(A, p0, pole); setW(A.h, qh);
      };
      const keep = (i0) => { for (let i = 0; i < 3; i++) sv[i0 + i].copy([R.u, R.l, R.h, L.u, L.l, L.h][i0 + i].quaternion); };
      const mix = (i0, w) => { if (w >= 0.999) return; const bs = [R.u, R.l, R.h, L.u, L.l, L.h]; for (let i = 0; i < 3; i++) { const bn = bs[i0 + i]; q.copy(bn.quaternion); bn.quaternion.copy(sv[i0 + i]).slerp(q, w); } bs[i0].updateWorldMatrix(false, true); };
      const fist = (w) => { if (w > 0.01) fing.forEach(([l, r]) => { q.set(r.quaternion.x, -r.quaternion.y, -r.quaternion.z, r.quaternion.w); l.quaternion.slerp(q, w); }); };
      const loc = (v, X, Y, Z) => v.set(X, Y, Z).applyQuaternion(rootQ);
      const sm = (v, to, dt, k) => v + (to - v) * Math.min(1, dt * k);
      const ease = (v) => v * v * (3 - 2 * v);
      let wR = 0, wL = 0, run = 0, wD = 0, wH = 0, hold = 0, snap = false;
      const d1 = new V3(), d2 = new V3(), pR = new V3(), pL = new V3(), bk = new V3(), pl = new V3();
      const PULL = 0.3;
      function great(dt) {
        const nm = hero.curName || '', upn = hero.upperName();
        const loco = /Jog|Walk|Sprint|Run/.test(nm), idle = /Idle/.test(nm);
        const guard = (idle || loco) && !upn;
        const K = snap ? 1e6 : 1;
        wR = sm(wR, guard ? 1 : 0, dt, 13 * K); wL = sm(wL, guard || /^Sword_/.test(nm) ? 1 : 0, dt, 13 * K); run = sm(run, loco ? 1 : 0, dt, 9 * K);
        const sc = hero.root.scale.x;
        chest.getWorldPosition(ch);
        if (wR > 0.002) {
          if (gp.pole) { loc(pR, -0.17 + 0.0 * run, -0.27 + 0.02 * run, 0.10 - 0.03 * run); loc(d1, 0.42, 0.62 - 0.12 * run, 0.62 + 0.1 * run); loc(bk, -0.85, -0.3, 0.3); }
          else { loc(pR, -0.05 - 0.08 * run, -0.22 + 0.12 * run, 0.27 - 0.09 * run); loc(d1, 0.12 - 0.44 * run, 0.82 + 0.06 * run, 0.55 - 0.8 * run); loc(bk, -1, 0, 0.25); }
          pR.multiplyScalar(sc).add(ch);
          keep(0); place(R, pR, d1, bk, loc(pl, -0.5, -0.75, -0.35), sc); mix(0, wR);
        }
        if (wL > 0.002) {
          R.s.getWorldPosition(pR); R.s.getWorldQuaternion(q); ax.set(0, 1, 0).applyQuaternion(q);
          pL.copy(pR).addScaledVector(ax, gp.lh * sc);
          L.u.getWorldPosition(a); L.l.getWorldPosition(b); L.h.getWorldPosition(c);
          const reach = a.distanceTo(b) + b.distanceTo(c), dist = a.distanceTo(pL);
          const wr = Math.max(0, Math.min(1, (reach * 1.12 - dist) / (reach * 0.14)));
          if (gp.pole) loc(bk, 0.45, 0.75, 0.35); else loc(bk, 1, 0, 0.25);
          keep(3); place(L, pL, ax, bk, loc(pl, 0.55, -0.75, -0.3), sc); mix(3, wL * wr); fist(wL * wr);
        }
      }
      function ranged(dt) {
        const nm = hero.curName || '', upn = hero.upperName();
        const drawing = upn === 'Pistol_Shoot' || /^Pistol_(Shoot|Aim)/.test(nm);
        const relax = /Idle|Jog|Walk|Sprint|Run/.test(nm);
        hold = drawing ? 0.45 : Math.max(0, hold - dt);
        const K = snap ? 1e6 : 1, dOn = drawing || (hold > 0 && relax);
        wD = sm(wD, dOn ? 1 : 0, dt, (dOn ? 22 : 7) * K); wH = sm(wH, relax || dOn ? 1 : 0, dt, 12 * K);
        const sc = hero.root.scale.x;
        let f = null;
        if (upn === 'Pistol_Shoot' && up) f = up.a.time / Math.max(1e-3, up.a.getClip().duration);
        else if (nm === 'Pistol_Shoot' && hero.cur) f = hero.cur.time / Math.max(1e-3, hero.cur.getClip().duration);
        up3.set(0, 1, 0).applyQuaternion(rootQ);
        // ถือคันธนูข้างตัวแบบผ่อนคลาย
        if (wH > 0.002 && wD < 0.999) {
          chest.getWorldPosition(ch);
          loc(pL, 0.2, -0.31, 0.13).multiplyScalar(sc).add(ch);
          keep(3); place(L, pL, loc(d1, 0.12, 0.5, 0.85), loc(bk, 1, 0.1, 0), loc(pl, 0.5, -0.4, -0.75), sc); mix(3, wH); fist(wH);
        }
        if (wD > 0.002) {
          // หันข้างให้ไหล่ซ้ายนำ แล้วหันหน้ากลับไปทางเป้า
          const th = -1.0 * wD;
          spineB.forEach(bn => rotW(bn, q.setFromAxisAngle(up3, th / spineB.length)));
          neckB.forEach(bn => rotW(bn, q.setFromAxisAngle(up3, -th * 0.85 / neckB.length)));
          aim.set(Math.sin(twistV), 0, Math.cos(twistV)).applyQuaternion(rootQ);
          rt.crossVectors(up3, aim).normalize(); // ซ้ายมือของตัวละคร
          L.u.getWorldPosition(a);
          pL.copy(a).addScaledVector(aim, 0.415 * sc).addScaledVector(up3, 0.02 * sc);
          y.copy(up3).addScaledVector(rt, -0.14).normalize(); d1.copy(y); bk.copy(rt);
          keep(3); place(L, pL, d1, bk, d2.copy(rt).addScaledVector(up3, -0.5), sc); mix(3, wD); fist(wD);
          // มือขวาที่สาย
          let p, ph, show;
          if (f == null) { p = ph = PULL * 0.6; show = true; }
          else if (f < 0.22) { p = ph = PULL * (0.4 + 0.6 * ease(f / 0.22)); show = true; }
          else { p = 0; ph = f < 0.42 ? PULL : PULL * (1 - ease(Math.min(1, (f - 0.42) / 0.3))) + 0.02; show = f > 0.66; }
          bow.set(wD > 0.5 ? p : 0, show && wD > 0.6);
          wm.obj.updateWorldMatrix(true, false);
          pR.set(bow.sx + ph, 0.012, 0).applyMatrix4(wm.obj.matrixWorld);
          keep(0); ik(R, pR, d2.copy(aim).multiplyScalar(-1).addScaledVector(rt, -0.7).addScaledVector(up3, 0.25)); mix(0, wD);
        } else bow.set(0, false);
      }
      const step = (dt) => { hero.root.getWorldQuaternion(rootQ); if (bow) ranged(dt); else great(dt); snap = false; base.updateMatrixWorld(true); };
      hero.rigSnap = () => { snap = true; };
      return step;
    })();
    hero.rigSnap = hero.rigSnap || (() => {});
    hero.update = (dt) => {
      hero.mixer.update(dt);
      ground();
      applyUpper(dt);
      hero.weaponMeshes.forEach(w => Weapons.tick(w, Engine.clock.t));
      base.updateMatrixWorld(true);
      if (RIG) RIG(dt);
      holdStaff();
      hero.spring && hero.spring.update(Math.min(dt, 0.033));
      // กะพริบตา + สีหน้า
      if (hero.face) {
        const d = hero.face.morphTargetDictionary, inf = hero.face.morphTargetInfluences;
        blinkT -= dt; if (blinkT < 0) { blinkV = 1; blinkT = 2 + Math.random() * 3.5; }
        blinkV = Math.max(0, blinkV - dt * 7);
        Object.keys(d).forEach(k => { inf[d[k]] = 0; });
        if (expr && d['ALL_' + expr] != null) inf[d['ALL_' + expr]] = exprV;
        if (d.EYE_Close != null && expr !== 'Joy') inf[d.EYE_Close] = Math.max(inf[d.EYE_Close], blinkV > 0.5 ? 1 - (blinkV - 0.5) * 2 : blinkV * 2);
        hero.meshes.forEach(m => { if (m !== hero.face && m.morphTargetInfluences && m.morphTargetDictionary === d) m.morphTargetInfluences.set(inf); });
      }
    };
    hero.setHit = (v) => hero.mats.forEach(m => m.userData.u && (m.userData.u.uHit.value = v));
    hero.setFade = (v) => { hero.mats.forEach(m => { m.transparent = true; m.userData.u && (m.userData.u.uFade.value = v); }); hero.outlines.forEach(o => { o.material.transparent = true; o.material.userData.u.uFade.value = v; }); };
    hero.dispose = () => { hero.mats.forEach(m => m.dispose()); hero.outlines.forEach(o => o.material.dispose()); };
    hero.play(idleFor(hero.style), { loop: true });
    return hero;
  };

  function dyeHex(id) { const d = Catalog.dyes.find(x => x.id === id); return d ? d.hex : ''; }

  const IDLE = { blade: 'Sword_Idle', great: 'Sword_Idle', dual: 'Sword_Idle', magic: 'Spell_Simple_Idle_Loop', ranged: 'Idle_Loop', fist: 'Idle_Loop' };
  function idleFor(style) { return IDLE[style] || 'Idle_Loop'; }
  Mo.idleFor = idleFor;

  function playAnim(hero, name, o) {
    const clip = clips[name]; if (!clip) return null;
    if (o.loop && clip.duration < 1e-3) o = Object.assign({}, o, { loop: false }); // ท่านิ่งเฟรมเดียว วนซ้ำแล้วค่ากระดูกพัง
    let a = hero.actions[name];
    if (!a) { a = hero.mixer.clipAction(clip); hero.actions[name] = a; }
    const prev = hero.cur;
    if (prev === a && !o.restart) { if (o.speed != null) a.timeScale = o.speed; return a; }
    a.reset();
    a.setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1);
    a.clampWhenFinished = !o.loop;
    a.timeScale = o.speed || 1;
    a.enabled = true; a.setEffectiveWeight(1);
    if (prev && prev !== a) { a.crossFadeFrom(prev, o.fade != null ? o.fade : 0.16, false); }
    a.play();
    hero.cur = a; hero.curName = name;
    return a;
  }
  Mo.clipDur = (n) => clips[n] ? clips[n].duration : 0.6;
  /* ท่าเฉพาะครึ่งบน: ตัดแทร็กให้เหลือกระดูกเอว อก คอ หัว แขน มือ นิ้ว */
  const UPPER_BONE = /^J_Bip_(C_(Spine|Chest|UpperChest|Neck|Head)|[LR]_(Shoulder|UpperArm|LowerArm|Hand|Thumb\d|Index\d|Middle\d|Ring\d|Little\d))$/;
  const upClips = {};
  function upperClip(name) {
    if (upClips[name]) return upClips[name];
    const c = clips[name]; if (!c) return null;
    return (upClips[name] = new THREE.AnimationClip(name + '__up', c.duration, c.tracks.filter(t => /\.quaternion$/.test(t.name) && UPPER_BONE.test(t.name.replace(/\.quaternion$/, '')))));
  }
  return Mo;
})();

/* ===== Spring: ผม/กระโปรงไหวแบบเดียวกับ VRM (ปลายกระดูกตามแรงเฉื่อย + แรงคืนตัว + แรงโน้มถ่วง) ===== */
const Spring = (() => {
  const S = {};
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), q1 = new THREE.Quaternion(), m1 = new THREE.Matrix4();
  /* ผม (กระดูกชื่อ HairJoint) ใช้กติกาเพิ่ม 22 ธ.ค. 69 ให้ไหวแบบผมจริง:
     - ผมเดินทางไปกับหัว 85% เหลือแรงเฉื่อย 15% (เดิมวิ่งแล้วผมเหยียดตรงไปข้างหลังทั้งหัว)
     - จำกัดมุมต่อข้อ โคนแข็ง ปลายพลิ้ว · ห้ามปอยผมจมเข้าหัว/หน้า · เวลาคงที่ 1/60 ไม่ขึ้นกับเฟรมเรต */
  S.create = function (groups, bones, headBone) {
    const joints = [];
    const hp = new THREE.Vector3(), hp0 = new THREE.Vector3(), hc = new THREE.Vector3(), dv = new THREE.Vector3(), ax = new THREE.Vector3();
    groups.forEach(gr => gr.roots.forEach(rn => {
      const isHair = !!headBone && /^Hair/.test(rn);
      const walk = (b, k) => {
        if (!b) return;
        const child = b.children.find(c => c.isBone);
        const tailLocal = child ? child.position.clone() : b.position.clone().normalize().multiplyScalar(0.07);
        if (tailLocal.lengthSq() < 1e-8) tailLocal.set(0, -0.05, 0);
        joints.push({ b, rest: b.quaternion.clone(), tailLocal, len: tailLocal.length(), prev: null, cur: null, stiff: gr.stiff, grav: gr.grav, drag: gr.drag, hair: isHair, maxA: Math.min(0.62, 0.16 + 0.13 * k) });
        if (child) walk(child, k + 1);
      };
      walk(bones[rn], 0);
    }));
    let inited = false;
    return {
      count: joints.length,
      reset() { inited = false; },
      update(dt) {
        if (!joints.length || dt <= 0) return;
        if (headBone) {
          headBone.updateWorldMatrix(true, false);
          hp.setFromMatrixPosition(headBone.matrixWorld); hc.set(0, 0.09, 0).applyMatrix4(headBone.matrixWorld);
          if (!inited || hp.distanceToSquared(hp0) > 4) { joints.forEach(j => { if (j.hair) j.cur = null; }); hp0.copy(hp); }
          dv.copy(hp).sub(hp0).multiplyScalar(0.85); hp0.copy(hp);
        }
        const steps = Math.max(1, Math.min(3, Math.round(dt * 60)));
        joints.forEach(j => {
          const b = j.b; const p = b.parent;
          p.updateWorldMatrix(true, false);
          // ตำแหน่งหัวกระดูก + ทิศพักในโลก
          b.quaternion.copy(j.rest); b.updateWorldMatrix(false, false);
          const head = v1.setFromMatrixPosition(b.matrixWorld);
          const restTail = j.tailLocal.clone().applyMatrix4(b.matrixWorld);
          if (!inited || !j.cur) { j.cur = restTail.clone(); j.prev = restTail.clone(); }
          if (j.hair) {
            const rd = restTail.clone().sub(head), L = rd.length(); if (L < 1e-6) return; rd.divideScalar(L);
            j.cur.add(dv); j.prev.add(dv);
            const nx = j.cur.clone(), keepD = restTail.distanceTo(hc) * 0.97;
            for (let n = 0; n < steps; n++) {
              const v = nx.clone().sub(j.prev).multiplyScalar(0.8 / (n ? 1 : steps)); j.prev.copy(nx);
              nx.add(v).addScaledVector(rd, (j.stiff * 1.6 + 0.35) / 60 * Math.min(1, dt * 60)); nx.y -= (j.grav + 0.05) / 60 * Math.min(1, dt * 60);
              const e = nx.clone().sub(hc), ed = e.length(); if (ed < keepD && ed > 1e-6) nx.addScaledVector(e, keepD / ed - 1);
              const d = nx.clone().sub(head).normalize(), an = d.angleTo(rd);
              if (an > j.maxA) { ax.crossVectors(rd, d); if (ax.lengthSq() > 1e-10) d.copy(rd).applyAxisAngle(ax.normalize(), j.maxA); else d.copy(rd); }
              nx.copy(head).addScaledVector(d, L);
            }
            j.cur.copy(nx);
            q1.setFromUnitVectors(rd, nx.sub(head).normalize());
            const pw = p.getWorldQuaternion(new THREE.Quaternion()), nw = q1.clone().multiply(pw.clone().multiply(j.rest));
            b.quaternion.copy(pw.invert().multiply(nw)); b.updateWorldMatrix(false, false);
            return;
          }
          const inertia = j.cur.clone().sub(j.prev).multiplyScalar(1 - j.drag);
          const stiffDir = restTail.clone().sub(head).normalize().multiplyScalar(j.stiff * dt * 1.0);
          const next = j.cur.clone().add(inertia).add(stiffDir).add(new THREE.Vector3(0, -j.grav * dt, 0));
          next.sub(head).normalize().multiplyScalar(j.len * b.matrixWorld.getMaxScaleOnAxis()).add(head);
          j.prev.copy(j.cur); j.cur.copy(next);
          // หมุนกระดูกให้ปลายชี้ไปที่ตำแหน่งใหม่
          const from = restTail.clone().sub(head).normalize(), to = next.clone().sub(head).normalize();
          q1.setFromUnitVectors(from, to);
          const pw = p.getWorldQuaternion(new THREE.Quaternion());
          const bw = pw.clone().multiply(j.rest);
          const nw = q1.clone().multiply(bw);
          b.quaternion.copy(pw.invert().multiply(nw));
          b.updateWorldMatrix(false, false);
        });
        inited = true;
      }
    };
  };
  return S;
})();

/* ---- 32-monsters.js ---- */
/* ===== Monsters: โมเดลมอนสเตอร์สำหรับโหมดล่าบอส (Quaternius Ultimate Monsters / Animated Animals · CC0)
   แต่ละไฟล์มีท่าทางของตัวเอง ไม่ต้องแปลงโครง · ใช้วัสดุการ์ตูนชุดเดียวกับฮีโร่ + เส้นขอบ
   คืนวัตถุหน้าตาเหมือนฮีโร่ (root, play, update, setHit, setFade, dispose ...) ให้ระบบต่อสู้เรียกได้เหมือนกัน ===== */
const Monsters = (() => {
  const M = {};
  const cache = {}, loading = {};
  M.base = 'assets/';
  /* ชื่อท่าในไฟล์ › ชื่อกลางที่โหมดล่าใช้ · h = ความสูงในเกม (เมตร) · tint = ย้อมสีตามชื่อวัสดุ */
  const CA = (n) => 'CharacterArmature|' + n;
  const UP = new THREE.Vector3(0, 1, 0);
  M.DEFS = {
    wolf: { file: 'Wolf', h: 2.4, rim: '#cfe2ff',
      clips: { idle: 'Idle', idle2: 'Idle_2', walk: 'Walk', run: 'Gallop', hit: 'Idle_HitReact_Left', hit2: 'Idle_HitReact_Right', death: 'Death', bite: 'Attack' },
      tint: { Main: '#4f5f86', Main_Light: '#c9d6f0', Nose: '#1d2233' } },
    bull: { file: 'Bull', h: 2.55, rim: '#ffd9a8',
      clips: { idle: 'Idle', idle2: 'Idle_2', walk: 'Walk', run: 'Gallop', hit: 'Idle_HitReact_Left', hit2: 'Idle_HitReact_Right', death: 'Death', butt: 'Attack_Headbutt', kick: 'Attack_Kick' },
      tint: { Main: '#4b5262', Main_Light: '#8d96a8', Horns: '#f1e2a8', Hooves: '#3a3027' } },
    mush: { file: 'Mushroom_King', h: 3.55, rim: '#f2d6ff',
      clips: { idle: CA('Idle'), walk: CA('Walk'), run: CA('Run'), hit: CA('HitReact'), death: CA('Death'), jump: CA('Jump'), punch: CA('Punch'), swing: CA('Weapon') },
      tint: { MushroomKing_Secondary: '#8a3fd0', MushroomKing_Main: '#d2ad86', Orc_Main: '#6f8f3a' } },
    ogre: { file: 'Blue_Demon', h: 3.9, rim: '#bfe9ff',
      clips: { idle: CA('Idle'), walk: CA('Walk'), run: CA('Run'), hit: CA('HitReact'), death: CA('Death'), jump: CA('Jump'), punch: CA('Punch'), swing: CA('Weapon') },
      tint: { BlueDemon_Main: '#2f6f9a', BlueDemon_Secondary: '#d9a425' } },
    dragon: { file: 'Dragon_Evolved', h: 4.3, rim: '#ffe0a0', fly: true,
      clips: { idle: CA('Flying_Idle'), walk: CA('Flying_Idle'), run: CA('Fast_Flying'), hit: CA('HitReact'), death: CA('Death'), butt: CA('Headbutt'), punch: CA('Punch') },
      tint: { Dragon_Main: '#c8401f', Dragon_Secondary: '#ffb648', Dragon_Horn: '#3a2a2a' } }
  };

  async function loadGlb(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('โหลดไฟล์ ' + url.split('/').pop() + ' ไม่สำเร็จ');
    const ab = await res.arrayBuffer();
    return new Promise((ok, bad) => new THREE.GLTFLoader().parse(ab, '', ok, bad));
  }
  M.load = function (id) {
    const d = M.DEFS[id]; if (!d) return Promise.reject(new Error('ไม่รู้จักมอนสเตอร์ ' + id));
    if (cache[id]) return Promise.resolve(cache[id]);
    if (!loading[id]) loading[id] = loadGlb(M.base + 'monsters/' + d.file + '.glb').then(g => (cache[id] = g));
    return loading[id];
  };

  M.build = function (id) {
    const d = M.DEFS[id], g = cache[id];
    if (!g) throw new Error('ยังไม่ได้โหลดมอนสเตอร์ ' + id);
    const root = new THREE.Group();
    const base = THREE.SkeletonUtils.clone(g.scene);
    base.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(base, true);
    const k = d.h / Math.max(0.1, box.max.y - (d.fly ? 0 : Math.min(0, box.min.y)));
    base.scale.multiplyScalar(k);
    // ตัวยาว (ไดโนเสาร์): ตัวไม่ได้อยู่กลางจุดหมุน › เลื่อนให้กลางลำตัวอยู่ที่จุดยืน · rotY = โมเดลที่หันคนละทางกับเกม
    const pivot = new THREE.Group(); pivot.add(base);
    if (d.rotY) pivot.rotation.y = d.rotY;
    if (d.center) { const c = box.getCenter(new THREE.Vector3()); base.position.x -= c.x * k; base.position.z -= c.z * k; }
    if (d.shiftZ) base.position.z += d.shiftZ * d.h;
    root.add(pivot);
    root.updateMatrixWorld(true);
    const hero = { root, base, pivot, meshes: [], mats: [], outlines: [], sockets: {}, weaponMeshes: [], tip: null, twist: 0, height: d.h, curName: null, def: d, id };
    const list = []; base.traverse(o => { if (o.isSkinnedMesh || o.isMesh) list.push(o); });
    list.forEach(src => {
      const mats = Array.isArray(src.material) ? src.material : [src.material];
      const nm = mats.map(m => {
        const tint = d.tint && d.tint[m.name];
        // โมเดลที่ใช้ภาพลายผิว (หุ่นยนต์ โครงกระดูก) เก็บภาพเดิมไว้ · ที่เหลือใช้สีเรียบตามชื่อวัสดุ
        const map = d.map && m.map ? m.map : null;
        const mat = Mats.hero(map, { base: tint ? new THREE.Color(tint) : map ? new THREE.Color('#ffffff') : m.color, rim: d.rim, rimAmt: 0.32 });
        if (d.glow && d.glow[m.name]) { mat.emissive = new THREE.Color(d.glow[m.name]); mat.emissiveIntensity = 1; }
        mat.name = m.name; mat.side = m.side; // บางชิ้น (หมวกเห็ด) เป็นแผ่นสองหน้า ต้องวาดทั้งสองด้าน
        hero.mats.push(mat); return mat;
      });
      src.material = Array.isArray(src.material) ? nm : nm[0];
      src.castShadow = true; src.frustumCulled = false;
      hero.meshes.push(src);
      // เส้นขอบการ์ตูน (หนาตามขนาดจริงในโลก ไม่ใส่ที่ตา)
      if (/Eye/.test(mats[0].name) || mats.some(m => m.side === THREE.DoubleSide)) return; // แผ่นสองหน้าใส่เส้นขอบไม่ได้ (จะบังผิวจริง)
      const ws = src.matrixWorld.getMaxScaleOnAxis() || 1;
      const om = Mats.outline(d.h * 0.0042 / ws, '#14121c');
      const o = src.isSkinnedMesh ? new THREE.SkinnedMesh(src.geometry, om) : new THREE.Mesh(src.geometry, om);
      if (src.isSkinnedMesh) o.bind(src.skeleton, src.bindMatrix);
      o.position.copy(src.position); o.quaternion.copy(src.quaternion); o.scale.copy(src.scale);
      o.frustumCulled = false; src.parent.add(o); hero.outlines.push(o);
    });
    // กระดูกสำคัญ: หัว (ปากพ่นไฟ/ปาหิน) มือขวา
    const bones = {}; base.traverse(o => { if (o.isBone) bones[o.name] = o; });
    hero.bones = bones;
    const find = (re) => Object.keys(bones).find(n => re.test(n));
    hero.sockets.head = bones[find(/^Head$|Head$/) || find(/Head/i) || find(/Neck/i)] || base;
    hero.sockets.r = bones[find(/(Hand|Fist|Wrist).*R$|R.*(Hand|Fist)|Hand\.R|HandR/i) || ''] || hero.sockets.head;
    hero.sockets.chest = bones[find(/Chest|Spine|Body/i) || ''] || base;
    const neck = bones[find(/^Neck$|^Neck2$|^Neck1$/) || ''] || null;
    // อาวุธในมือ (โครงกระดูกไม่มีอาวุธในไฟล์) ใช้อาวุธชุดเดียวกับฮีโร่ ขยายตามตัว
    if (d.weapon && typeof Weapons !== 'undefined') {
      const wp = Weapons.build(d.weapon.id, d.weapon.forge || 0, d.weapon.finish || 'matte', {});
      const hand = bones[find(/handslot\.r/i) || ''] || hero.sockets.r;
      if (wp && hand) {
        const ws = new THREE.Vector3(); hand.getWorldScale(ws);
        wp.obj.scale.setScalar((d.weapon.scale || 1) / Math.max(1e-4, ws.y));
        if (d.weapon.rot) wp.obj.rotation.set(d.weapon.rot[0], d.weapon.rot[1], d.weapon.rot[2]);
        hand.add(wp.obj); hero.weapon = wp; hero.tip = wp.tip;
        wp.mats.forEach(m => hero.mats.push(m)); wp.outlines.forEach(o => hero.outlines.push(o));
      }
    }

    // ท่าทาง
    hero.mixer = new THREE.AnimationMixer(base);
    const clipBy = {}; g.animations.forEach(c => { clipBy[c.name] = c; });
    const keyOf = (name) => {
      if (d.clips[name]) return name;
      if (/Death/i.test(name)) return 'death';
      if (/Hit/i.test(name)) return 'hit';
      if (/Jog|Run/i.test(name)) return 'run';
      if (/Walk/i.test(name)) return 'walk';
      return 'idle';
    };
    hero.actions = {};
    hero.clipDur = (key) => { const c = clipBy[d.clips[keyOf(key)]]; return c ? c.duration : 0.6; };
    hero.play = (name, o) => {
      o = o || {};
      const key = keyOf(name), clip = clipBy[d.clips[key]];
      // ไม่มีท่าล้มในไฟล์ (งู): ล้มตัวลงด้วยการเอียงทั้งตัว · เล่นท่าอื่นเมื่อไรก็ลุกขึ้น
      if (!clip) { if (key === 'death') hero.lean.topT = 1; return null; }
      if (key !== 'death') hero.lean.topT = 0;
      let a = hero.actions[key];
      if (!a) { a = hero.mixer.clipAction(clip); hero.actions[key] = a; }
      const prev = hero.cur;
      if (prev === a && !o.restart) { if (o.speed != null) a.timeScale = o.speed; return a; }
      a.reset();
      a.setLoop(o.loop ? THREE.LoopRepeat : THREE.LoopOnce, o.loop ? Infinity : 1);
      a.clampWhenFinished = !o.loop;
      a.timeScale = o.speed || 1; a.enabled = true; a.setEffectiveWeight(1);
      if (o.at) a.time = clip.duration * o.at;
      if (prev && prev !== a) a.crossFadeFrom(prev, o.fade != null ? o.fade : 0.18, false);
      a.play();
      hero.cur = a; hero.curName = key;
      return a;
    };
    /* ค้างท่าไว้ที่ช่วงหนึ่งของท่า (เช่น ล้มนอนอยู่) */
    hero.hold = (frac) => { const a = hero.cur; if (!a) return; a.time = a.getClip().duration * frac; a.timeScale = 0; };
    hero.has = (name) => !!clipBy[d.clips[name]];
    /* ท่าทางเสริมด้วยโค้ด (ทุกตัว แม้ตัวที่ไม่มีท่าสะดุ้งในไฟล์):
       lean = เอียงตัวเข้าโค้ง/โน้มไปหน้าตอนวิ่ง · flinch = สะดุ้งถอยตอนโดนตี (สปริง) · look = หันหัวมองเป้าหมาย */
    const L = hero.lean = { roll: 0, pitch: 0, rollT: 0, pitchT: 0, fl: 0, flv: 0, look: 0, lookT: 0, tp: 0, topT: 0 };
    const head = hero.sockets.head !== base ? hero.sockets.head : null;
    const hq0 = new THREE.Quaternion(), nq0 = new THREE.Quaternion(), pq = new THREE.Quaternion(), qw = new THREE.Quaternion(), qd = new THREE.Quaternion();
    let looked = false;
    const turnBone = (bone, a) => {
      bone.parent.getWorldQuaternion(pq);
      qw.setFromAxisAngle(UP, a);
      qd.copy(pq).invert().multiply(qw).multiply(pq);
      bone.quaternion.premultiply(qd);
    };
    hero.update = (dt) => {
      // คืนค่ากระดูกก่อนเล่นท่า (กันหมุนสะสมถ้าท่านั้นไม่ได้ขยับกระดูกหัว)
      if (looked) { head.quaternion.copy(hq0); if (neck) neck.quaternion.copy(nq0); looked = false; }
      hero.mixer.update(dt);
      const e = Math.min(1, dt * 7);
      L.roll += (L.rollT - L.roll) * e; L.pitch += (L.pitchT - L.pitch) * e;
      L.flv += (-L.fl * 160 - L.flv * 15) * dt; L.fl += L.flv * dt;
      if (Math.abs(L.fl) < 1e-4 && Math.abs(L.flv) < 1e-3) { L.fl = 0; L.flv = 0; }
      L.tp += (L.topT - L.tp) * Math.min(1, dt * 3.2);
      pivot.rotation.x = L.pitch + L.fl; pivot.rotation.z = L.roll + L.tp * 1.45;
      L.look += (L.lookT - L.look) * Math.min(1, dt * 5);
      if (head && dt > 0 && Math.abs(L.look) > 0.003) {
        hq0.copy(head.quaternion); if (neck) nq0.copy(neck.quaternion); looked = true;
        root.updateMatrixWorld(true);
        if (neck) { turnBone(neck, L.look * 0.45); neck.updateMatrixWorld(true); turnBone(head, L.look * 0.55); }
        else turnBone(head, L.look);
      }
    };
    hero.flinch = (k) => { L.flv -= 2.6 * Math.min(1.4, k || 1); };
    hero.setHit = (v) => hero.mats.forEach(m => m.userData.u && (m.userData.u.uHit.value = v));
    hero.setRim = (hex, amt) => hero.mats.forEach(m => { const u = m.userData.u; if (!u) return; u.uRim.value.set(hex); u.uRimAmt.value = amt; });
    hero.setFade = (v) => { hero.mats.forEach(m => { m.transparent = true; m.userData.u && (m.userData.u.uFade.value = v); }); hero.outlines.forEach(o => { o.material.transparent = true; o.material.userData.u.uFade.value = v; }); };
    hero.setExpr = () => { };
    hero.upper = () => { }; hero.upperOff = () => { }; hero.upperName = () => null;
    hero.dispose = () => { hero.mats.forEach(m => m.dispose()); hero.outlines.forEach(o => o.material.dispose()); };
    hero.play('idle', { loop: true });
    return hero;
  };
  return M;
})();

/* ---- 35-weapons.js ---- */
/* ===== Weapons: อาวุธ Quaternius (CC0) + อาวุธเวทสร้างด้วยโค้ด (คทา ลูกแก้ว เป็นของประกอบ ไม่ใช่ตัวละคร)
   ทุกชิ้นใช้เชดเดอร์ตัวละคร (ผิวพิเศษ + แสงขอบตามระดับตีบวก) และมีจุดปลายอาวุธ (tip) ไว้ปล่อยแสง/กระสุน ===== */
const Weapons = (() => {
  const W = {};
  const src = {}; // id › {meshes:[{geo,color}], size}
  const SCALE = 0.19;
  const STAFF_HOLD = 0.76; // จุดจับคทาวัดจากปลายล่าง (หัวคทาอยู่ที่ 1.08)
  const FILES = ['Axe', 'Axe_Double', 'Axe_Small', 'Bow_Evil', 'Bow_Golden', 'Bow_Wooden', 'Bow_Wooden2', 'Claymore', 'Dagger', 'Dagger_2',
    'Hammer_Double', 'Hammer_Small', 'Scythe', 'Shield_Celtic_Golden', 'Shield_Heater', 'Shield_Heater_2', 'Shield_Round', 'Shield_Round_2', 'Arrow'];

  W.load = async function (base) {
    const loader = new THREE.GLTFLoader();
    await Promise.all(FILES.map(async (f) => {
      try {
        const g = await new Promise((ok, bad) => loader.load(base + 'weapons/' + f + '.glb', ok, null, bad));
        const meshes = [];
        g.scene.updateMatrixWorld(true);
        g.scene.traverse(o => {
          if (!o.isMesh) return;
          const geo = o.geometry.clone(); geo.applyMatrix4(o.matrixWorld);
          meshes.push({ geo, color: o.material.color ? o.material.color.clone() : new THREE.Color(0.7, 0.7, 0.7) });
        });
        const box = new THREE.Box3(); meshes.forEach(m => { m.geo.computeBoundingBox(); box.union(m.geo.boundingBox); });
        src[f] = { meshes, box };
      } catch (e) { console.warn('โหลดอาวุธไม่ได้', f, e); }
    }));
  };

  /* จุดจับอาวุธในฝ่ามือ: ใบอาวุธ (แกน +Y ของโมเดล) ชี้ไปทางนิ้วโป้ง (หน้าตัวละคร -Z ของโครง VRoid) */
  W.socket = function (hand, side) {
    const s = new THREE.Object3D(); s.name = 'sock_' + side;
    if (!hand) return s;
    s.position.set(side === 'r' ? 0.055 : -0.055, -0.022, 0.004);
    s.rotation.set(-Math.PI / 2, 0, 0);
    hand.add(s);
    return s;
  };

  /* จุดจับของอาวุธสองมือ (ใช้เมื่อ opts.rig): dx dy = เลื่อนโมเดลในมือ (เมตร) · lh = ระยะมือซ้ายจากมือขวาตามแนวด้าม (+ ไปทางหัวอาวุธ) · pole = อาวุธด้ามยาว */
  const GRIP = { Claymore: { dy: -0.2, lh: -0.115 }, Axe_Double: { dx: -0.125, dy: 0.34, lh: 0.3, pole: 1 }, Hammer_Double: { dy: 0.2, lh: 0.28, pole: 1 }, Scythe: { dy: 0, lh: 0.28, pole: 1 } };
  W.grip = (id) => GRIP[id] || null;
  /* ธนูที่ง้างได้: สายเป็นเส้น 3 จุด (ปลายคันบน จุดพาดลูก ปลายคันล่าง) + ลูกธนูพาดสาย (ของประกอบ วาดด้วยโค้ดได้) */
  function makeBow(grp, sb, K) {
    const sx = (sb.min.x + sb.max.x) / 2 * K, sy = sb.max.y * K;
    const pos = new Float32Array([sx, sy, 0, sx, 0, 0, sx, -sy, 0]);
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const line = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0xf4f1e6 })); line.frustumCulled = false; grp.add(line);
    const arrow = new THREE.Group(), L = 0.62;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, L, 6), new THREE.MeshBasicMaterial({ color: 0xe6d6b0 })); shaft.rotation.z = Math.PI / 2; shaft.position.x = -L / 2; arrow.add(shaft);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.07, 6), new THREE.MeshBasicMaterial({ color: 0xdfe6f2 })); head.rotation.z = Math.PI / 2; head.position.x = -L - 0.03; arrow.add(head);
    [0, 1, 2].forEach(i => { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.022), new THREE.MeshBasicMaterial({ color: 0xff5a6a, side: THREE.DoubleSide })); f.position.set(-0.06, 0, 0); f.rotation.x = i * Math.PI / 3; arrow.add(f); });
    arrow.position.x = sx; arrow.visible = false; grp.add(arrow);
    return { sx, set(p, show) { pos[3] = sx + p; lg.attributes.position.needsUpdate = true; arrow.position.x = sx + p; arrow.visible = !!show; } };
  }

  function glowOf(forge) { return Catalog.forge.glow[Math.min(forge || 0, 5)]; }

  /* สร้างอาวุธ · isOff = ของมือรอง */
  W.build = function (id, forge, finish, opts, isOff) {
    opts = opts || {};
    const def = (isOff ? Catalog.offhands : Catalog.weapons).find(x => x.id === id);
    if (!def) return null;
    const grp = new THREE.Group(); grp.name = 'wp_' + id;
    const mats = [], outlines = [];
    const glowHex = glowOf(forge);
    let tip = new THREE.Object3D(), bow = null;
    if (def.code) {
      buildMagic(id, grp, mats, glowHex, forge, finish);
      // คทา: จับตรงใกล้หัวคทา (ใต้หัวราว 0.3 ม.) ไม่ใช่ปลายล่าง (ผู้ใช้สั่ง 6 ธ.ค. 69) › เลื่อนทั้งคทาลงให้มือตรงจุดนั้น
      const hold = id === 'Orb_Off' ? 0 : STAFF_HOLD;
      if (hold) grp.children.forEach(c => { c.position.y -= hold; });
      tip.position.set(0, id === 'Orb_Off' ? 0.12 : 1.08 - hold, 0);
    } else {
      const s = src[def.mesh || id]; if (!s) return null;
      const inner = new THREE.Group();
      const isShield = /^Shield/.test(id), isBow = /^Bow/.test(id);
      const K = SCALE * (def.scale || 1), tint = def.tint ? new THREE.Color(def.tint) : null; // scale/tint: อาวุธที่ใช้โมเดลร่วมกันแต่ขนาดและสีของตัวเอง
      const gp = opts.rig ? GRIP[id] : null;
      let strBox = null;
      s.meshes.forEach(m => {
        // ธนูของฮีโร่: ตัดสายแข็งของโมเดลออก (เส้นบางยาว) แล้วใช้สายที่ง้างได้แทน
        if (isBow && opts.rig) { const bb = m.geo.boundingBox; if (bb && (bb.max.x - bb.min.x) < (bb.max.y - bb.min.y) * 0.02) { strBox = bb; return; } }
        const mat = Mats.weapon(tint ? m.color.clone().lerp(tint, def.tintK != null ? def.tintK : 0.65) : m.color, glowHex, forge || 0, finish);
        if (isShield) mat.side = THREE.DoubleSide; // โมเดลโล่มีผิวด้านเดียว มองจากหลังจะทะลุ
        const mesh = new THREE.Mesh(m.geo, mat); mesh.castShadow = true; inner.add(mesh); mats.push(mat);
        if (opts.outline !== false) { const o = new THREE.Mesh(m.geo, Mats.outline(0.035, opts.outlineC)); inner.add(o); outlines.push(o); }
        if ((forge || 0) >= 1) { const gm = new THREE.Mesh(m.geo, Mats.glow(glowHex, 0.3 + forge * 0.2, { side: THREE.BackSide })); gm.scale.setScalar(1.06); inner.add(gm); }
      });
      inner.scale.setScalar(K);
      /* โล่: หน้าโล่ = แกน +Z ของโมเดล ให้ตรงแกน +Z ของซ็อกเก็ต (ด้านหลังมือ/นอกแขน ท่าตั้งโล่ชี้ไปหาศัตรู)
         ด้านบนโล่ = +Y · เลื่อนศูนย์กลางไปทางข้อศอก (+X) ให้ด้ามจับอยู่ในกำมือ */
      if (isShield) { inner.rotation.set(0, 0, 0); inner.position.set(0.04, 0, 0.08); }
      if (isBow) { if (opts.rig && strBox) { bow = makeBow(grp, strBox, K); } else inner.rotation.set(0, Math.PI, 0); }
      if (gp) inner.position.set(gp.dx || 0, gp.dy || 0, 0);
      grp.add(inner);
      // ธนู: ลูกออกจากกลางคัน (ตรงด้ามจับที่วางลูกธนู) ไม่ใช่ปลายคันด้านบน · อาวุธอื่นใช้ปลายใบ
      if (isBow) { tip.position.set(0, (s.box.min.y + s.box.max.y) / 2 * K, 0); tip.userData.bow = true; }
      else tip.position.set(0, s.box.max.y * K * 0.92 + (gp ? gp.dy || 0 : 0), 0);
    }
    grp.add(tip);
    if (opts.glitch) mats.forEach(m => m.userData.u && (m.userData.u.uGlitch.value = opts.glitch));
    return { obj: grp, mats, outlines, tip, bow };
  };

  /* อาวุธเวท (คทาสองมือทุกชิ้น): คทาข้อมูล (ตัวเริ่มต้น) / คทาคริสตัล / คทาโนวา · ลูกแก้วเสริมพลัง = ของมือรองของสายดาบ */
  function buildMagic(id, grp, mats, glowHex, forge, finish) {
    const coreCol = id === 'Staff_Nova' ? '#ff5cd6' : id === 'Staff_Crystal' ? '#5ef2ff' : '#7fb4ff';
    const addGlow = (geo, col, k, pos, rot) => { const m = new THREE.Mesh(geo, Mats.glow(col, k)); if (pos) m.position.copy(pos); if (rot) m.rotation.copy(rot); grp.add(m); return m; };
    if (id === 'Orb_Data') {
      /* คทาไม้ปลายแยกสองง่าม ประคองลูกแก้วข้อมูลไว้ตรงกลาง (ยาวเท่าคทาอื่น จับสองมือ) */
      const wood = Mats.weapon('#8a5a34', glowHex, forge || 0, finish);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.024, 1.08, 8), wood); shaft.position.y = 0.37; grp.add(shaft); mats.push(wood);
      const band = Mats.weapon('#cfd8e6', glowHex, forge || 0, 'chrome');
      [0.08, 0.84].forEach(y => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.035, 8), band); r.position.y = y; grp.add(r); }); mats.push(band);
      [-1, 1].forEach(s => { const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.015, 0.26, 6), wood); prong.position.set(s * 0.05, 1.0, 0); prong.rotation.z = -s * 0.42; grp.add(prong); });
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 1), Mats.hero(null, { base: new THREE.Color('#9fd8ff'), finish: 'crystal', rim: glowHex, rimAmt: 0.9 }));
      shell.position.y = 1.08; grp.add(shell); mats.push(shell.material);
      addGlow(new THREE.IcosahedronGeometry(0.036, 0), coreCol, 3.2, new THREE.Vector3(0, 1.08, 0));
      const ring = addGlow(new THREE.TorusGeometry(0.105, 0.005, 6, 40), glowHex, 2.4, new THREE.Vector3(0, 1.08, 0), new THREE.Euler(Math.PI / 2.4, 0, 0));
      grp.userData.spin = [ring, shell];
      return;
    }
    if (id === 'Orb_Off') {
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 1), Mats.hero(null, { base: new THREE.Color('#9fd8ff'), finish: 'crystal', rim: glowHex, rimAmt: 0.9 }));
      shell.position.y = 0.11; grp.add(shell); mats.push(shell.material);
      addGlow(new THREE.IcosahedronGeometry(0.04, 0), coreCol, 3.2, new THREE.Vector3(0, 0.11, 0));
      const ring = addGlow(new THREE.TorusGeometry(0.11, 0.006, 6, 40), glowHex, 2.4, new THREE.Vector3(0, 0.11, 0), new THREE.Euler(Math.PI / 2.4, 0, 0));
      grp.userData.spin = [ring, shell];
      return;
    }
    const shaftMat = Mats.weapon(id === 'Staff_Nova' ? '#2a2140' : '#dfe6f5', glowHex, forge || 0, finish);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 1.1, 8), shaftMat); shaft.position.y = 0.38; grp.add(shaft); mats.push(shaftMat);
    const capMat = Mats.weapon(id === 'Staff_Nova' ? '#ffd34f' : '#7fe8ff', glowHex, forge || 0, 'chrome');
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.02, 0.08, 6), capMat); cap.position.y = 0.95; grp.add(cap); mats.push(capMat);
    const crystal = addGlow(new THREE.OctahedronGeometry(0.075, 0), coreCol, 2.6, new THREE.Vector3(0, 1.08, 0));
    crystal.scale.y = 1.7;
    const r1 = addGlow(new THREE.TorusGeometry(0.12, 0.006, 6, 48), coreCol, 2.2, new THREE.Vector3(0, 1.08, 0), new THREE.Euler(Math.PI / 2, 0, 0));
    const r2 = id === 'Staff_Nova' ? addGlow(new THREE.TorusGeometry(0.16, 0.005, 6, 48), '#ffd34f', 2.0, new THREE.Vector3(0, 1.08, 0), new THREE.Euler(Math.PI / 3, 0.4, 0)) : null;
    grp.userData.spin = [crystal, r1, r2].filter(Boolean);
  }

  /* หมุนของประดับอาวุธเวท (เรียกทุกเฟรมจาก hero.update) */
  W.tick = function (obj, t) {
    obj.traverse(o => { if (o.userData.spin) o.userData.spin.forEach((m, i) => { m.rotation.y = t * (1.2 + i * 0.7); }); });
  };
  W.arrowGeo = () => src.Arrow ? src.Arrow.meshes : null;
  return W;
})();

/* ---- 40-world.js ---- */
/* ===== World: ฉากธรรมชาติโทนกลางวันสว่าง แบบเกมแฟนตาซีอนิเมะ (ไม่มีตัวละครวาดด้วยโค้ด มีแต่ฉาก/แสง)
   ท้องฟ้า: ไล่สีกลางวัน ดวงอาทิตย์ เมฆปุยเคลื่อนช้า · พื้นดิน: เนินหญ้า ทะเลสาบ ภูเขาไกลในหมอก
   สนาม: ลานหินโบราณปูเป็นวง วงเวทกลางลาน เสาหินพัง คริสตัลลอย · ต้นไม้/พุ่มไม้/หญ้าไหวตามลม ดอกไม้ กลีบไม้ปลิว
   เกาะลอยฟ้ามีน้ำตก · แต่ละกลุ่มวิชาได้ฤดู/ภูมิประเทศคนละแบบ ===== */
const World = (() => {
  const Wd = {};
  const C = (h) => new THREE.Color(h);
  const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  /* ---------- สัญญาณรบกวนแบบกำหนดผลได้ (ฉากเดิมทุกครั้ง) ---------- */
  function hash2(x, y) { let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  function vnoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y, o) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < (o || 4); i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; } return s / (1 - Math.pow(0.5, o || 4)); }
  function rng(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const GLSL_NOISE = `
    float w_h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float w_n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(w_h21(i), w_h21(i + vec2(1.0, 0.0)), f.x), mix(w_h21(i + vec2(0.0, 1.0)), w_h21(i + vec2(1.0, 1.0)), f.x), f.y); }
    float w_fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * w_n2(p); p = p * 2.02 + vec2(17.0, 9.0); a *= 0.5; } return s / 0.97; }`;

  /* ---------- ธีมประจำกลุ่มวิชา (ฤดู/ภูมิประเทศ) ---------- */
  Wd.THEMES = {
    CS: { name: 'ทุ่งหญ้าฟ้าใส', skyTop: '#2c74d8', skyMid: '#6fb2f0', horizon: '#d9f1ff', cloud: '#ffffff', sun: '#fff1d2', sunDir: [0.62, 0.6, -0.5], fog: '#c3e2f8',
      grass: ['#3f8f2c', '#6db53a', '#a9d955'], sand: '#e6d7a4', rock: '#8d919b', snow: '#f4f8ff', stone: '#e3dccd', stone2: '#b9ae9a', inlay: '#e0b44a',
      tree: 'round', leaf: ['#2f7f34', '#4fa03c', '#79c04a'], trunk: '#76503a', flowers: ['#ffffff', '#ffe066', '#8fc6ff', '#ff9ec7'], petal: ['#ffffff', '#fff3b0', '#d8ffd0'],
      accent: '#2fc8ff', line: '#7fe6ff', lake: 0.6, water: ['#3fb0e0', '#8fe8ee'] },
    DT: { name: 'หุบเขาใบไม้แดง', skyTop: '#3a78d0', skyMid: '#86b8ea', horizon: '#ffe9cc', cloud: '#fff8ee', sun: '#ffe2b8', sunDir: [0.7, 0.5, -0.5], fog: '#f2dcc4',
      grass: ['#8a8f2e', '#b3a63c', '#dcc462'], sand: '#e8d2a0', rock: '#9a8f86', snow: '#fff8f0', stone: '#e8dcc6', stone2: '#c0a98a', inlay: '#e88a2e',
      tree: 'round', leaf: ['#c9461c', '#e9792a', '#f4b23c'], trunk: '#5c3a26', flowers: ['#fff2d0', '#ffcf5a', '#ff8f5a'], petal: ['#f08a2a', '#e0541e', '#f6c04a'],
      accent: '#ff9a2e', line: '#ffcf7a', lake: 0.4, water: ['#3d8fc0', '#86d0d8'] },
    IT: { name: 'ทะเลสาบป่าสน', skyTop: '#2a70d2', skyMid: '#68b0ee', horizon: '#d6f6ff', cloud: '#ffffff', sun: '#f6fbff', sunDir: [0.55, 0.65, -0.52], fog: '#bfe6f0',
      grass: ['#2f8a52', '#4fae5c', '#8fd468'], sand: '#dccf9e', rock: '#88929a', snow: '#f8fcff', stone: '#dfe0d6', stone2: '#a9ada0', inlay: '#3ee0b0',
      tree: 'pine', leaf: ['#1f5f45', '#2e7d55', '#4a9e62'], trunk: '#5e4030', flowers: ['#ffffff', '#c8f0ff', '#fff59a'], petal: ['#ffffff', '#d8fff0'],
      accent: '#2fe0b0', line: '#9affde', lake: 1, water: ['#1f8fc0', '#6fe0d8'] },
    MATH: { name: 'เนินดอกซากุระ', skyTop: '#4a82dc', skyMid: '#8fbcf2', horizon: '#ffe6f2', cloud: '#fff6fb', sun: '#fff0f4', sunDir: [0.6, 0.58, -0.55], fog: '#f4dcea',
      grass: ['#5aa040', '#82bf4c', '#bfe07a'], sand: '#f0dcc0', rock: '#9c95a0', snow: '#fff6fb', stone: '#f0e6e0', stone2: '#c8b4b0', inlay: '#ff6fae',
      tree: 'round', leaf: ['#ff9fc4', '#ffbfd6', '#ffdbe8'], trunk: '#6a4436', flowers: ['#ffffff', '#ffc4dc', '#fff0a0'], petal: ['#ffc4dc', '#ffe0ec', '#ffffff'],
      accent: '#ff5fa8', line: '#ffb0d6', lake: 0.5, water: ['#4a9fd8', '#a0e4ee'] },
    GEN: { name: 'ทุ่งดอกไม้ยามเย็น', skyTop: '#4e78cc', skyMid: '#9bb6e8', horizon: '#ffd7a2', cloud: '#fff1de', sun: '#ffcf8a', sunDir: [0.78, 0.3, -0.55], fog: '#f2d8b8',
      grass: ['#6f9a34', '#a2b848', '#dccf62'], sand: '#ecd6a0', rock: '#9a8e86', snow: '#fff4e8', stone: '#efe0c8', stone2: '#c4a888', inlay: '#a77bff',
      tree: 'round', leaf: ['#4f8a34', '#7cae42', '#d8b848'], trunk: '#6a4630', flowers: ['#ffffff', '#ffd25a', '#c79aff', '#ff8fa8'], petal: ['#ffe9a0', '#ffffff', '#e0c8ff'],
      accent: '#a77bff', line: '#d6c4ff', lake: 0.5, water: ['#3f86c8', '#f0c890'] },
    RAID: { name: 'ลานศิลาโบราณยามพลบ', skyTop: '#3c3f9c', skyMid: '#8a74c8', horizon: '#ffb592', cloud: '#ffe0d8', sun: '#ffb07a', sunDir: [0.3, 0.2, -0.93], fog: '#d8aab8',
      grass: ['#4f7f46', '#6f9a52', '#a3bf6a'], sand: '#d8c09a', rock: '#8a8296', snow: '#ffeef0', stone: '#ddd0d0', stone2: '#a8949a', inlay: '#ff3e6c',
      tree: 'round', leaf: ['#5e4c9c', '#7c62b8', '#a888d8'], trunk: '#4a3640', flowers: ['#ffffff', '#ffb0c8', '#c8b0ff'], petal: ['#ffd0e0', '#e0d0ff'],
      accent: '#ff3e6c', line: '#ffa0b8', lake: 0.6, water: ['#4a5fb0', '#ffb0a0'] }
  };
  const SUN = (th) => new THREE.Vector3().fromArray(th.sunDir).normalize();

  /* ---------- ท้องฟ้ากลางวัน + เมฆปุย + ดวงอาทิตย์ ---------- */
  function skyMat(th, dim) {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { uTime: Mats.time, uTop: { value: C(th.skyTop) }, uMid: { value: C(th.skyMid) }, uHor: { value: C(th.horizon) }, uCloud: { value: C(th.cloud) },
        uSunC: { value: C(th.sun) }, uSun: { value: SUN(th) }, uGround: { value: C(th.grass[0]) }, uDim: { value: dim || 1 } },
      vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w; }`,
      fragmentShader: `uniform float uTime, uDim; uniform vec3 uTop, uMid, uHor, uCloud, uSunC, uSun, uGround; varying vec3 vP;` + GLSL_NOISE + `
        void main(){
          vec3 d = normalize(vP); float y = d.y;
          vec3 col = mix(uHor, uMid, smoothstep(0.0, 0.2, y)); col = mix(col, uTop, smoothstep(0.16, 0.8, y));
          col = mix(col, uGround * 0.8, smoothstep(0.0, -0.2, y));
          float sd = max(dot(d, uSun), 0.0);
          col += uSunC * (pow(sd, 5.0) * 0.22 + pow(sd, 48.0) * 0.6);
          col = mix(col, uSunC * 1.1, pow(sd, 3.0) * 0.22 * (1.0 - smoothstep(0.0, 0.45, y)));
          if (y > 0.0) {
            vec2 uv = d.xz / (y + 0.14) * 1.1 + vec2(uTime * 0.008, uTime * 0.003);
            float n = w_fbm(uv * 0.85);
            float cov = smoothstep(0.6, 0.7, n) * smoothstep(0.0, 0.1, y);
            float under = smoothstep(0.55, 0.85, w_fbm(uv * 0.85 + vec2(0.05, -0.04)));
            vec3 cc = mix(uCloud * 1.05, mix(uCloud, uHor, 0.45) * 0.86, under);
            cc += uSunC * pow(sd, 6.0) * 0.55;
            col = mix(col, cc, cov * 0.95);
          }
          col += uSunC * smoothstep(0.9992, 0.9996, sd) * 14.0;
          gl_FragColor = vec4(col * uDim, 1.0);
        }`
    });
  }
  function sky(th) { const s = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 24), skyMat(th)); s.renderOrder = -10; s.frustumCulled = false; return s; }

  /* แผนที่สะท้อนแสงรอบตัว (ให้หิน/โลหะสะท้อนฟ้า) สร้างครั้งเดียวต่อธีม */
  const envCache = {};
  function envFor(id, th) {
    if (envCache[id]) return envCache[id];
    const r = Engine.renderer; if (!r) return null;
    const sc = new THREE.Scene(); const m = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), skyMat(th)); sc.add(m);
    const pm = new THREE.PMREMGenerator(r);
    const rt = pm.fromScene(sc, 0.03, 0.1, 200);
    pm.dispose(); m.geometry.dispose(); m.material.dispose();
    return (envCache[id] = rt.texture);
  }

  /* ---------- ความสูงพื้นดิน: ลานราบ › เนินหญ้า › ทะเลสาบ › ภูเขาไกล ---------- */
  function makeHeight(R, th, seed) {
    const sx = seed * 13.1, sz = seed * 7.7;
    const la = (seed * 2.399) % (Math.PI * 2);
    const lake = th.lake ? { x: Math.cos(la) * (R + 52), z: Math.sin(la) * (R + 52), r: 18 + 16 * th.lake } : null;
    return (x, z) => {
      const r = Math.hypot(x, z);
      const n1 = fbm(x * 0.035 + sx, z * 0.035 + sz, 4), n2 = fbm(x * 0.009 + sz, z * 0.009 + sx, 3);
      let h = smooth(R + 3, R + 36, r) * (1.2 + n1 * 7.5) + smooth(55, 170, r) * (n2 * 44 - 6) + (n1 - 0.5) * 0.9 * smooth(R + 1, R + 7, r);
      const rid = 1 - Math.abs(2 * fbm(x * 0.0055 + sx, z * 0.0055 - sz, 4) - 1);
      h += smooth(240, 420, r) * (22 + Math.pow(rid, 2.2) * 130);
      if (lake) { const d = Math.hypot(x - lake.x, z - lake.z); h = h + (-3.2 - h) * smooth(lake.r, lake.r * 0.35, d); }
      return -0.32 + (h + 0.32) * smooth(R + 0.6, R + 3.2, r);
    };
  }
  const WATER_Y = -1.0;

  /* พื้นดินแบบตาข่ายวงกลม: ละเอียดใกล้สนาม หยาบไกลออกไป ระบายสีตามความชัน/ความสูง/สัญญาณรบกวน */
  function terrain(th, H, R, far) {
    const rings = []; let rr = Math.max(0.5, R - 2), step = 0.7;
    while (rr < far) { rings.push(rr); rr += step; step *= 1.05; }
    rings.push(far);
    const seg = 192, nV = rings.length * seg + 1;
    const pos = new Float32Array(nV * 3), col = new Float32Array(nV * 3), idx = [];
    pos[0] = 0; pos[1] = H(0, 0); pos[2] = 0;
    rings.forEach((r, i) => { for (let j = 0; j < seg; j++) { const a = j / seg * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r, k = (1 + i * seg + j) * 3; pos[k] = x; pos[k + 1] = H(x, z); pos[k + 2] = z; } });
    for (let j = 0; j < seg; j++) idx.push(0, 1 + (j + 1) % seg, 1 + j);
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < seg; j++) {
      const a = 1 + i * seg + j, b = 1 + i * seg + (j + 1) % seg, c = 1 + (i + 1) * seg + j, d = 1 + (i + 1) * seg + (j + 1) % seg;
      idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const nor = g.attributes.normal.array;
    const G0 = C(th.grass[0]), G1 = C(th.grass[1]), G2 = C(th.grass[2]), SA = C(th.sand), RO = C(th.rock), SN = C(th.snow), SKY = C(th.skyMid), tmp = new THREE.Color();
    for (let v = 0; v < nV; v++) {
      const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], ny = nor[v * 3 + 1];
      const p = fbm(x * 0.06 + 3.1, z * 0.06 - 1.7, 3), big = fbm(x * 0.012, z * 0.012, 3);
      tmp.copy(G0).lerp(G1, Math.min(1, p * 1.25)).lerp(G2, smooth(0.55, 0.85, big) * 0.7 + smooth(0.9, 1, ny) * 0.12);
      tmp.lerp(RO, smooth(0.86, 0.66, ny));
      tmp.lerp(SA, smooth(WATER_Y + 0.9, WATER_Y + 0.1, y));
      tmp.lerp(RO, smooth(38, 70, y) * 0.85);
      tmp.lerp(SN, smooth(105, 135, y + p * 18) * smooth(0.4, 0.7, ny));
      tmp.lerp(SKY, smooth(220, 430, Math.hypot(x, z)) * 0.32);
      col[v * 3] = tmp.r; col[v * 3 + 1] = tmp.g; col[v * 3 + 2] = tmp.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.MeshLambertMaterial({ vertexColors: true });
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true;
    return mesh;
  }

  /* ---------- น้ำ: พื้นน้ำเต็มแผนที่ เห็นเฉพาะที่พื้นดินต่ำ (ทะเลสาบ) ---------- */
  function water(th) {
    const m = new THREE.ShaderMaterial({
      fog: true,
      uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { uTime: Mats.time, uDeep: { value: C(th.water[0]) }, uShal: { value: C(th.water[1]) }, uSky: { value: C(th.skyMid) }, uSunC: { value: C(th.sun) } }),
      vertexShader: `varying vec3 vW;
        #include <fog_pars_vertex>
        void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
        }`,
      fragmentShader: `uniform float uTime; uniform vec3 uDeep, uShal, uSky, uSunC; varying vec3 vW;` + GLSL_NOISE + `
        #include <fog_pars_fragment>
        void main(){
          vec3 V = normalize(cameraPosition - vW); float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
          vec2 uv = vW.xz * 0.07; float w = w_n2(uv + uTime * 0.04) * 0.6 + w_n2(uv * 2.7 - uTime * 0.06) * 0.4;
          vec3 c = mix(uDeep, uShal, 0.2 + smoothstep(0.25, 0.85, w) * 0.5);
          c = mix(c, uSky * 1.15, fres * 0.75);
          float gl = smoothstep(0.82, 0.9, w_n2(vW.xz * 0.8 + vec2(uTime * 0.5, uTime * 0.35)) * w_n2(vW.xz * 1.7 - uTime * 0.3));
          c += uSunC * gl * 1.6;
          gl_FragColor = vec4(c, 1.0);
          #include <fog_fragment>
        }`
    });
    const g = new THREE.CircleGeometry(700, 64); g.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(g, m); mesh.position.y = WATER_Y;
    return mesh;
  }

  /* ---------- รวมรูปทรงหลายชิ้นเป็นชิ้นเดียว พร้อมสีประจำจุด และแนวตั้งฉากแบบทรงกลม (ใบไม้ดูนุ่ม) ---------- */
  function merge(parts) {
    let n = 0;
    const list = parts.map(p => { const g = p.g.index ? p.g.toNonIndexed() : p.g; if (!p.sphere) g.computeVertexNormals(); n += g.attributes.position.count; return { g, p }; });
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
    let o = 0; const v = new THREE.Vector3();
    list.forEach(({ g, p }) => {
      const P = g.attributes.position, N = g.attributes.normal;
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i);
        pos.set([v.x, v.y, v.z], (o + i) * 3);
        if (p.sphere) { const s = v.clone().sub(p.sphere).normalize(); nor.set([s.x, s.y, s.z], (o + i) * 3); }
        else nor.set([N.getX(i), N.getY(i), N.getZ(i)], (o + i) * 3);
        const k = p.shade ? p.shade(v) : 1;
        col.set([p.c.r * k, p.c.g * k, p.c.b * k], (o + i) * 3);
      }
      o += P.count;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }
  function blob(r, cx, cy, cz, seed, detail) {
    const g = new THREE.IcosahedronGeometry(r, detail == null ? 2 : detail); const P = g.attributes.position; const v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const n = fbm(v.x * 1.7 + seed, v.y * 1.7 + v.z * 1.3 - seed, 3); v.multiplyScalar(0.84 + n * 0.32); P.setXYZ(i, v.x + cx, v.y + cy, v.z + cz); }
    return g;
  }

  /* ต้นไม้แบบต่าง ๆ (สร้างรูปทรงครั้งเดียว ใช้ซ้ำแบบ instancing) */
  function treeGeo(th, kind) {
    const L = th.leaf.map(C), T = C(th.trunk), parts = [];
    const tr = new THREE.CylinderGeometry(0.16, 0.3, 2.6, 7); tr.translate(0, 1.3, 0); parts.push({ g: tr, c: T });
    if (kind === 'pine') {
      const lv = [[1.9, 2.6, 1.6], [1.5, 2.3, 2.9], [1.1, 2.0, 4.0], [0.7, 1.6, 4.9]];
      lv.forEach(([r, h, y], i) => { const cg = new THREE.ConeGeometry(r, h, 10, 1); cg.translate(0, y + h * 0.5 - 0.4, 0); parts.push({ g: cg, c: L[Math.min(2, i === 3 ? 2 : i === 0 ? 0 : 1)], shade: (p) => 0.7 + 0.3 * smooth(y - 0.4, y + h - 0.4, p.y) }); });
    } else {
      const b1 = new THREE.CylinderGeometry(0.07, 0.12, 1.4, 5); b1.rotateZ(0.8); b1.translate(0.45, 2.3, 0); parts.push({ g: b1, c: T });
      const b2 = new THREE.CylinderGeometry(0.07, 0.12, 1.3, 5); b2.rotateZ(-0.75); b2.rotateY(1.9); b2.translate(-0.3, 2.4, 0.3); parts.push({ g: b2, c: T });
      const bl = [[1.35, 0, 3.4, 0, 0], [1.0, 0.95, 3.0, 0.3, 1], [1.0, -0.85, 3.1, -0.4, 2], [0.95, 0.1, 4.25, -0.2, 2], [0.85, -0.2, 2.9, 0.9, 1], [0.8, 0.5, 3.1, -0.85, 0]];
      bl.forEach(([r, x, y, z, ci], i) => {
        const g = blob(r, x, y, z, i * 3.7 + 1); const ctr = new THREE.Vector3(x, y, z);
        parts.push({ g, c: L[ci], sphere: ctr, shade: (p) => 0.72 + 0.28 * smooth(2.2, 4.8, p.y) });
      });
    }
    return merge(parts);
  }
  function bushGeo(th) {
    const L = th.leaf.map(C), parts = [];
    [[0.7, 0, 0.45, 0, 1], [0.55, 0.6, 0.35, 0.1, 2], [0.5, -0.55, 0.32, -0.15, 0]].forEach(([r, x, y, z, ci], i) => parts.push({ g: blob(r, x, y, z, i * 5.1 + 2, 1), c: L[ci], sphere: new THREE.Vector3(x, y - 0.1, z), shade: (p) => 0.7 + 0.3 * smooth(0, 1, p.y) }));
    return merge(parts);
  }
  function rockGeo(th) {
    const g = new THREE.DodecahedronGeometry(1, 1); const P = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); v.multiplyScalar(0.8 + fbm(v.x * 2 + 5, v.z * 2 + v.y, 2) * 0.4); v.y *= 0.62; P.setXYZ(i, v.x, v.y, v.z); }
    return merge([{ g, c: C(th.rock), shade: (p) => 0.75 + 0.25 * smooth(-0.6, 0.6, p.y) }]);
  }

  /* วัสดุฉากแบบอนิเมะ (แสงเงา 4 ขั้นนุ่ม) + ไหวตามลม */
  let sceneGrad = null;
  function sceneGradient() {
    if (sceneGrad) return sceneGrad;
    sceneGrad = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 196, 196, 196, 255, 236, 236, 236, 255, 255, 255, 255, 255]), 4, 1, THREE.RGBAFormat);
    sceneGrad.minFilter = sceneGrad.magFilter = THREE.LinearFilter; sceneGrad.generateMipmaps = false; sceneGrad.needsUpdate = true;
    return sceneGrad;
  }
  function foliageMat(wind) {
    const m = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: sceneGradient() });
    if (wind) {
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = Mats.time;
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            { float sw = max(0.0, transformed.y - ${wind.toFixed(2)}); vec3 ip = vec3(0.0);
              #ifdef USE_INSTANCING
                ip = instanceMatrix[3].xyz;
              #endif
              transformed.x += sin(uTime * 1.25 + ip.x * 0.21 + ip.z * 0.13) * 0.045 * sw;
              transformed.z += cos(uTime * 1.05 + ip.x * 0.17) * 0.032 * sw; }`);
      };
      m.customProgramCacheKey = () => 'wfol' + wind;
    }
    return m;
  }

  function scatter(geo, mat, items) {
    const im = new THREE.InstancedMesh(geo, mat, items.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
    items.forEach((it, i) => {
      e.set(it.tilt || 0, it.yaw || 0, (it.tilt2 || 0)); q.setFromEuler(e); s.setScalar(it.s); if (it.sy) s.y *= it.sy; p.set(it.x, it.y, it.z);
      m4.compose(p, q, s); im.setMatrixAt(i, m4);
      c.setRGB(it.k, it.k, it.k); if (it.tint) c.multiply(it.tint); im.setColorAt(i, c);
    });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.frustumCulled = false;
    return im;
  }

  /* ---------- หญ้าไหวตามลม (ทุกใบรวมเป็นชิ้นเดียว วาดครั้งเดียว) ---------- */
  function grass(th, H, opts) {
    const { count, rIn, rOut, seed, avoid } = opts;
    const R = rng(seed), G = th.grass.map(C), tmp = new THREE.Color();
    const pos = [], hh = [], col = [], ph = [], idx = [];
    let made = 0, tries = 0;
    while (made < count && tries < count * 6) {
      tries++;
      const a = R() * Math.PI * 2, r = rIn + (rOut - rIn) * Math.pow(R(), 1.7);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (avoid && avoid(x, z)) continue;
      const y = H(x, z); if (y < WATER_Y + 0.25 || y > 30) continue;
      const patch = fbm(x * 0.16 + seed, z * 0.16, 3); if (patch < 0.38 && R() < 0.7) continue;
      const ht = (0.28 + R() * 0.36) * (0.7 + patch * 0.55) * (opts.hMul || 1), wd = 0.06 + R() * 0.05, yaw = R() * Math.PI * 2, bend = (R() - 0.5) * 0.5;
      const cx = Math.cos(yaw), sz = Math.sin(yaw), base = pos.length / 3;
      tmp.copy(G[0]).lerp(G[1], R()).lerp(G[2], smooth(0.5, 0.9, patch) * R());
      const lv = [[0, 1], [0.38, 0.78], [0.72, 0.46], [1, 0]];
      lv.forEach(([t, w], k) => {
        const off = bend * t * t * ht;
        if (k < 3) {
          pos.push(x - cx * wd * w + sz * off, y + t * ht, z - sz * wd * w - cx * off, x + cx * wd * w + sz * off, y + t * ht, z + sz * wd * w - cx * off);
          hh.push(t, t); col.push(tmp.r, tmp.g, tmp.b, tmp.r, tmp.g, tmp.b); ph.push(a * 7.0, a * 7.0);
        } else { pos.push(x + sz * off, y + ht, z - cx * off); hh.push(1); col.push(tmp.r, tmp.g, tmp.b); ph.push(a * 7.0); }
      });
      for (let k = 0; k < 2; k++) { const b = base + k * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
      idx.push(base + 4, base + 5, base + 6);
      made++;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aH', new THREE.Float32BufferAttribute(hh, 1));
    g.setAttribute('aC', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aPh', new THREE.Float32BufferAttribute(ph, 1));
    g.setIndex(pos.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
    const sun = SUN(th);
    const m = new THREE.ShaderMaterial({
      fog: true, side: THREE.DoubleSide,
      uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { uTime: Mats.time, uSunC: { value: C(th.sun) }, uLift: { value: sun.y } }),
      vertexShader: `attribute float aH; attribute vec3 aC; attribute float aPh; uniform float uTime; varying vec3 vC; varying float vH;
        #include <fog_pars_vertex>
        void main(){ vec3 p = position;
          float w = sin(uTime * 1.9 + aPh + p.x * 0.18 + p.z * 0.11) * 0.6 + sin(uTime * 0.8 + p.x * 0.05 + p.z * 0.04) * 0.5;
          p.x += w * 0.16 * aH * aH; p.z += w * 0.09 * aH * aH; vC = aC; vH = aH;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform vec3 uSunC; uniform float uLift; varying vec3 vC; varying float vH;
        #include <fog_pars_fragment>
        void main(){ vec3 c = vC * (0.5 + 0.62 * vH) * (0.75 + 0.35 * uLift) + uSunC * vH * vH * 0.08; gl_FragColor = vec4(c, 1.0);
          #include <fog_fragment>
        }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false;
    return mesh;
  }

  /* ดอกไม้เล็ก ๆ ในหญ้า (กลีบ 5 แฉก แบน หันขึ้นฟ้า) */
  function flowerGeo() {
    const parts = [];
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const p = new THREE.CircleGeometry(0.06, 6); p.rotateX(-Math.PI / 2); p.scale(1, 1, 1.6); p.translate(0, 0, 0.07); p.rotateY(a); parts.push({ g: p, c: C('#ffffff') }); }
    const c = new THREE.CircleGeometry(0.04, 6); c.rotateX(-Math.PI / 2); c.translate(0, 0.005, 0); parts.push({ g: c, c: C('#ffd23a') });
    const st = new THREE.CylinderGeometry(0.008, 0.01, 0.3, 3); st.translate(0, -0.15, 0); parts.push({ g: st, c: C('#4f8f30') });
    const g = merge(parts); g.translate(0, 0.3, 0);
    return g;
  }

  /* ---------- กลีบไม้/ใบไม้ปลิวตามลม ---------- */
  function petals(th, count, R, hTop) {
    const g = new THREE.BufferGeometry(), r = rng(91);
    const p = new Float32Array(count * 3), s = new Float32Array(count), cc = new Float32Array(count * 3);
    const P = th.petal.map(C);
    for (let i = 0; i < count; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * R; p[i * 3] = Math.cos(a) * d; p[i * 3 + 1] = r() * hTop; p[i * 3 + 2] = Math.sin(a) * d; s[i] = r();
      const c = P[i % P.length]; cc[i * 3] = c.r; cc[i * 3 + 1] = c.g; cc[i * 3 + 2] = c.b;
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1)); g.setAttribute('aC', new THREE.BufferAttribute(cc, 3));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uTime: Mats.time, uH: { value: hTop }, uR: { value: R }, uPx: { value: 1 } },
      vertexShader: `attribute float aS; attribute vec3 aC; uniform float uTime, uH, uR, uPx; varying vec3 vC; varying float vA; varying float vRot;
        void main(){ vec3 p = position; float t = uTime * (0.35 + aS * 0.4);
          p.y = mod(p.y - t * 1.2, uH); p.x = mod(p.x + t * 2.2 + sin(uTime * 0.9 + aS * 30.0) * 0.8 + uR, 2.0 * uR) - uR; p.z += cos(uTime * 0.7 + aS * 20.0) * 0.6;
          vC = aC; vA = smoothstep(0.0, 1.5, p.y) * smoothstep(uH, uH - 3.0, p.y); vRot = uTime * (1.0 + aS * 2.0) + aS * 10.0;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = clamp((0.16 + aS * 0.1) * 300.0 / -mv.z, 1.5, 11.0) * uPx; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA; varying float vRot;
        void main(){ vec2 q = gl_PointCoord - 0.5; float cs = cos(vRot), sn = sin(vRot); q = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);
          float d = length(q * vec2(1.0, 2.1)); float a = smoothstep(0.5, 0.38, d) * vA; if (a < 0.02) discard;
          gl_FragColor = vec4(vC * (0.85 + 0.3 * q.y), a); }`
    });
    m.onBeforeRender = () => { m.uniforms.uPx.value = Engine.pixelRatio ? Engine.pixelRatio() : 1; };
    const pts = new THREE.Points(g, m); pts.frustumCulled = false;
    return pts;
  }

  /* ---------- ลานหินโบราณ (สนาม) ปูหินเป็นวง วงเวทกลางลาน ขอบฝังทอง ---------- */
  function plaza(th, R) {
    const g = new THREE.CircleGeometry(R + 0.55, 160); g.rotateX(-Math.PI / 2);
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.3 });
    const u = { uMoss: { value: C(th.grass[0]) }, uTime: Mats.time, uA: { value: C(th.stone) }, uB: { value: C(th.stone2) }, uIn: { value: C(th.inlay) }, uAcc: { value: C(th.accent) }, uR: { value: R }, uPulse: { value: 0 } };
    m.userData.u = u;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPl = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vPl; uniform float uTime, uR, uPulse; uniform vec3 uA, uB, uIn, uAcc, uMoss;
        float pl_h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 9973.1); }
        float pl_n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(pl_h(i), pl_h(i + vec2(1.0, 0.0)), f.x), mix(pl_h(i + vec2(0.0, 1.0)), pl_h(i + vec2(1.0, 1.0)), f.x), f.y); }
        float pl_line(float d, float w){ float fw = fwidth(d) + 1e-4; return 1.0 - smoothstep(w - fw, w + fw, abs(d)); }`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec3 plEm = vec3(0.0);
          { vec2 p = vPl.xz; float r = length(p); float ang = atan(p.y, p.x);
            float rw = 1.45, rr = max(r - 3.7, 0.0); float ri = floor(rr / rw), rf = fract(rr / rw);
            float circ = 6.2832 * (3.7 + (ri + 0.5) * rw); float ns = max(8.0, floor(circ / 1.65));
            float af = (ang / 6.2832 + 0.5) * ns + ri * 0.37; float si = floor(af), sf = fract(af);
            float tid = pl_h(vec2(ri, si));
            float dEdge = min(min(rf, 1.0 - rf) * rw, min(sf, 1.0 - sf) * circ / ns);
            float inner = step(r, 3.7);
            dEdge = mix(dEdge, abs(r - 3.7), inner);
            float fw = fwidth(dEdge) + 1e-4;
            float grout = 1.0 - smoothstep(0.035 - fw, 0.035 + fw, dEdge);
            float grain = pl_n(p * 3.1) * 0.5 + pl_n(p * 9.0) * 0.25;
            vec3 st = mix(uA, uB, clamp(tid * 0.55 * (1.0 - inner) + grain * 0.45 + inner * 0.15, 0.0, 1.0));
            st *= 0.9 + 0.1 * smoothstep(0.0, 0.3, dEdge);
            float moss = smoothstep(0.55, 0.8, pl_n(p * 0.35 + 7.0)) * (1.0 - inner);
            st = mix(st, mix(st * 0.4, uMoss * 0.55, moss * 0.8), grout);
            st = mix(st, st * mix(vec3(1.0), uMoss * 1.6, 0.25), moss * smoothstep(0.25, 0.0, dEdge) * 0.6);
            st *= 0.8 + 0.12 * pl_n(p * 0.22);
            // ร่องสลักวงเวทกลางลาน (สีทอง) + เส้นเรืองบาง ๆ
            float rune = pl_line(r - 3.2, 0.05) + pl_line(r - 2.55, 0.035) + pl_line(r - 1.2, 0.03) * step(0.5, fract(ang * 8.0 / 6.2832 + 0.25));
            float spokes = pl_line(fract(ang * 12.0 / 6.2832) - 0.5, 0.012 / max(r, 0.4) * 12.0) * step(1.2, r) * step(r, 2.55);
            float edge = pl_line(r - (uR + 0.15), 0.07) + pl_line(r - (uR - 0.35), 0.03);
            st = mix(st, uIn, clamp(rune + spokes + edge, 0.0, 1.0) * 0.85);
            diffuseColor.rgb *= st;
            float glow = 0.5 + 0.5 * sin(uTime * 1.4);
            plEm = uAcc * (rune * (0.35 + glow * 0.35) + spokes * 0.3 + edge * 0.25);
            plEm += uAcc * uPulse * pl_line(r - uPulse * uR, 0.5) * 2.2;
          }`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += plEm;');
    };
    m.customProgramCacheKey = () => 'arplaza';
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.position.y = 0; // ผิวลาน = ระดับเท้าฮีโร่พอดี
    // ขอบลาน: ขั้นหินยกสูง
    const curbM = new THREE.MeshStandardMaterial({ color: C(th.stone2), roughness: 0.9, flatShading: true, envMapIntensity: 0.5 });
    const top = new THREE.Mesh(new THREE.RingGeometry(R + 0.55, R + 1.25, 128, 1), curbM); top.rotation.x = -Math.PI / 2; top.position.y = 0.17; top.receiveShadow = true;
    const side = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.25, R + 1.35, 0.7, 128, 1, true), curbM); side.position.y = -0.18;
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.55, R + 0.55, 0.16, 128, 1, true), curbM); inner.position.y = 0.09;
    const grp = new THREE.Group(); grp.add(mesh, top, side, inner);
    grp.userData.floorMat = m;
    return grp;
  }

  /* เสาหินโบราณ (บางต้นหัก) + คริสตัลลอยบนยอด */
  function pillars(th, R, n) {
    const grp = new THREE.Group();
    const r = rng(17);
    const stoneM = new THREE.MeshStandardMaterial({ color: C(th.stone2), roughness: 0.92, flatShading: true, envMapIntensity: 0.5 });
    const mossM = new THREE.MeshStandardMaterial({ color: C(th.grass[1]), roughness: 1, flatShading: true });
    const crysM = Mats.glow(th.accent, 2.4, { blending: THREE.NormalBlending, transparent: false });
    const ringM = Mats.glow(th.line, 1.3, { side: THREE.DoubleSide });
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.PI / n;
      const p = new THREE.Group(); p.position.set(Math.cos(a) * (R + 2.4), 0, Math.sin(a) * (R + 2.4)); p.rotation.y = -a;
      const broken = i % 3 === 1, hgt = broken ? 2.2 + r() * 1.4 : 5.2 + r() * 0.8;
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 1.7), stoneM); base.position.y = 0.27; base.castShadow = true; base.receiveShadow = true; p.add(base);
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.58, hgt, 10, 3), stoneM); sh.position.y = 0.55 + hgt / 2; sh.castShadow = true; p.add(sh);
      if (broken) { const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 0), stoneM); chunk.position.set(1.2, 0.3, 0.4); chunk.rotation.set(r() * 3, r() * 3, 0); chunk.castShadow = true; p.add(chunk); }
      else {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.4, 1.35), stoneM); cap.position.y = 0.55 + hgt + 0.2; cap.castShadow = true; p.add(cap);
        const crys = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), crysM); crys.position.y = 0.55 + hgt + 1.5; crys.scale.y = 1.7; p.add(crys);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.025, 6, 40), ringM); ring.position.y = crys.position.y; ring.rotation.x = Math.PI / 2; p.add(ring);
        p.userData = { crys, ring, y0: crys.position.y, ph: i };
      }
      const moss = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.22, 10), mossM); moss.position.y = 0.62; p.add(moss);
      grp.add(p);
    }
    grp.userData.tick = (t) => grp.children.forEach(p => { const u = p.userData; if (!u.crys) return; u.crys.rotation.y = t * 0.8 + u.ph; u.crys.position.y = u.y0 + Math.sin(t * 1.2 + u.ph) * 0.2; u.ring.rotation.z = t * 0.5 + u.ph; });
    return grp;
  }

  /* เกาะลอยฟ้าไกล ๆ มีหญ้า ต้นไม้ และน้ำตก */
  function islands(th, tGeo, tMat) {
    const grp = new THREE.Group(), r = rng(29);
    const rock = new THREE.MeshLambertMaterial({ color: C(th.rock) });
    const top = new THREE.MeshLambertMaterial({ color: C(th.grass[1]) });
    const fallM = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: Mats.time },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uTime; varying vec2 vUv; float h(float x){ return fract(sin(x * 91.7) * 4375.5); }
        void main(){ float col = floor(vUv.x * 9.0); float s = fract(vUv.y * 3.0 + uTime * (0.9 + h(col) * 0.5) + h(col) * 3.0);
          float a = (0.55 + 0.45 * smoothstep(0.2, 0.0, s)) * smoothstep(0.0, 0.25, vUv.y) * smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x);
          gl_FragColor = vec4(vec3(0.92, 0.97, 1.0) * 1.1, a * 0.85); }`
    });
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 + r() * 0.6, d = 120 + r() * 80, s = 6 + r() * 7;
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(s, s * 2.1, 8, 3), rock); body.rotation.x = Math.PI; body.position.y = -s * 1.05;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(s * 1.02, s, s * 0.28, 12), top);
      g.add(body, cap);
      const t1 = new THREE.Mesh(tGeo, tMat); t1.scale.setScalar(s * 0.22); t1.position.set(s * 0.3, s * 0.14, -s * 0.2); g.add(t1);
      if (r() > 0.4) { const t2 = new THREE.Mesh(tGeo, tMat); t2.scale.setScalar(s * 0.16); t2.position.set(-s * 0.4, s * 0.14, s * 0.3); g.add(t2); }
      if (i % 2 === 0) { const f = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.35, s * 3.2), fallM); f.position.set(0, -s * 1.5, s * 0.92); g.add(f); }
      g.position.set(Math.cos(a) * d, 40 + r() * 40, Math.sin(a) * d); g.rotation.y = r() * 6; g.userData = { b: g.position.y, ph: r() * 6 };
      grp.add(g);
    }
    grp.userData.tick = (t) => grp.children.forEach(g => { g.position.y = g.userData.b + Math.sin(t * 0.2 + g.userData.ph) * 1.2; });
    return grp;
  }

  /* ---------- ประกอบภูมิประเทศรอบพื้นที่กลาง (ใช้ทั้งสนามและห้องแต่งตัว) ---------- */
  function land(scene, id, th, o) {
    const q = Engine.quality, R = o.R, seed = o.seed || 3;
    const H = makeHeight(R, th, seed);
    scene.add(terrain(th, H, R, 650));
    scene.add(water(th));
    const tMat = foliageMat(1.6), tGeo = treeGeo(th, th.tree);
    const r = rng(seed * 101 + 7), trees = [], bushes = [], rocks = [];
    const avoid = o.avoid || (() => false);
    const okAt = (x, z, minR) => { const d = Math.hypot(x, z); if (d < minR || avoid(x, z)) return null; const y = H(x, z); return y > WATER_Y + 0.35 && y < 60 ? y : null; };
    const nT = q >= 2 ? 130 : q === 1 ? 80 : 45;
    const centers = []; for (let i = 0; i < 9; i++) { const a = r() * 6.283, d = R + 16 + r() * 70; centers.push([Math.cos(a) * d, Math.sin(a) * d]); }
    for (let i = 0; i < nT * 3 && trees.length < nT; i++) {
      let x, z;
      if (i % 3 === 0) { const a = r() * 6.283, d = R + 7 + r() * 130; x = Math.cos(a) * d; z = Math.sin(a) * d; }
      else { const c = centers[i % centers.length], a = r() * 6.283, d = Math.sqrt(r()) * 16; x = c[0] + Math.cos(a) * d; z = c[1] + Math.sin(a) * d; }
      const y = okAt(x, z, R + 6.5); if (y == null) continue;
      trees.push({ x, y: y - 0.15, z, s: 0.9 + r() * 0.9, yaw: r() * 6.283, tilt: (r() - 0.5) * 0.08, k: 0.85 + r() * 0.3 });
    }
    scene.add(scatter(tGeo, tMat, trees));
    const bMat = foliageMat(0.2), bGeo = bushGeo(th);
    for (let i = 0; i < 90 && bushes.length < (q >= 1 ? 50 : 28); i++) { const a = r() * 6.283, d = R + 2.2 + Math.pow(r(), 1.5) * 26; const x = Math.cos(a) * d, z = Math.sin(a) * d; const y = okAt(x, z, R + (o.bushMin || 2)); if (y == null) continue; bushes.push({ x, y: y - 0.05, z, s: 0.7 + r() * 0.8, yaw: r() * 6.283, k: 0.85 + r() * 0.3 }); }
    scene.add(scatter(bGeo, bMat, bushes));
    const rMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true, envMapIntensity: 0.4 }), rGeo = rockGeo(th);
    for (let i = 0; i < 80 && rocks.length < 34; i++) { const a = r() * 6.283, d = R + 2.5 + Math.pow(r(), 1.3) * 60; const x = Math.cos(a) * d, z = Math.sin(a) * d; const y = H(x, z); if (Math.hypot(x, z) < R + 2 || avoid(x, z)) continue; rocks.push({ x, y: y - 0.1, z, s: 0.35 + Math.pow(r(), 2) * 1.6, yaw: r() * 6.283, tilt: r() * 0.4, k: 0.85 + r() * 0.3 }); }
    scene.add(scatter(rGeo, rMat, rocks));
    // หญ้า + ดอกไม้
    const nG = Math.round((q >= 2 ? 22000 : q === 1 ? 10000 : 4000) * (o.grassMul || 1));
    scene.add(grass(th, H, { count: nG, rIn: R + 0.75, rOut: R + (o.grassSpan || 40), seed: seed * 31, avoid, hMul: o.grassH || 1 }));
    const fl = [], FC = th.flowers.map(C);
    for (let i = 0; i < 1400 && fl.length < (q >= 1 ? 420 : 160); i++) { const a = r() * 6.283, d = R + 1 + Math.pow(r(), 1.6) * (o.grassSpan || 40) * 0.8; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (avoid(x, z)) continue; const y = H(x, z); if (y < WATER_Y + 0.3 || fbm(x * 0.2 + 9, z * 0.2, 2) < 0.45) continue; fl.push({ x, y, z, s: 0.55 + r() * 0.45, yaw: r() * 6.283, tilt: (r() - 0.5) * 0.3, k: 1, tint: FC[Math.floor(r() * FC.length)] }); }
    scene.add(scatter(flowerGeo(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), fl));
    const isl = islands(th, tGeo, tMat); scene.add(isl);
    return { H, ticks: [isl.userData.tick] };
  }

  function lights(scene, th, shadowR, mapSize) {
    const sun = SUN(th);
    scene.add(new THREE.HemisphereLight(C(th.skyMid), C(th.grass[0]), 0.9));
    const key = new THREE.DirectionalLight(C(th.sun), 2.9);
    key.position.copy(sun).multiplyScalar(30); key.castShadow = true;
    key.shadow.mapSize.set(mapSize, mapSize);
    Object.assign(key.shadow.camera, { left: -shadowR, right: shadowR, top: shadowR, bottom: -shadowR, near: 1, far: 80 });
    key.shadow.bias = -0.0003; key.shadow.normalBias = 0.03; key.shadow.radius = 3;
    scene.add(key);
    const fill = new THREE.DirectionalLight(C(th.skyMid), 0.4); fill.position.set(-sun.x * 20, 8, -sun.z * 20); scene.add(fill);
    return key;
  }

  /* สร้างสนามประลอง · R = รัศมีสนาม */
  Wd.arena = function (themeId, R) {
    R = R || 15;
    const id = Wd.THEMES[themeId] ? themeId : 'CS', th = Wd.THEMES[id];
    const scene = new THREE.Scene(); scene.userData.theme = th;
    scene.fog = new THREE.Fog(C(th.fog), 110, 950);
    scene.add(sky(th));
    scene.environment = envFor(id, th);
    const q = Engine.quality;
    const key = lights(scene, th, R + 3, q >= 2 ? 4096 : q === 1 ? 2048 : 1024);
    const ld = land(scene, id, th, { R: R + 1.3, seed: 3 + (id.charCodeAt(0) % 5) });
    const fl = plaza(th, R); scene.add(fl);
    const pl = pillars(th, R, 8); scene.add(pl);
    const pe = petals(th, q >= 1 ? 260 : 120, R + 10, 14); scene.add(pe);
    const ticks = [pl.userData.tick].concat(ld.ticks);
    return { scene, theme: th, R, floorMat: fl.userData.floorMat, key, tick: (t) => ticks.forEach(f => f(t)) };
  };

  /* ห้องแต่งตัว/หน้าหลัก: แท่นหินกลางสวน หญ้า ดอกไม้ ต้นไม้ เนินเขา ฟ้าใส */
  Wd.hall = function (themeId) {
    const id = Wd.THEMES[themeId] ? themeId : 'CS', th = Wd.THEMES[id];
    const scene = new THREE.Scene(); scene.userData.theme = th;
    scene.fog = new THREE.Fog(C(th.fog), 70, 900);
    scene.add(sky(th));
    scene.environment = envFor(id, th);
    lights(scene, th, 4, Engine.quality >= 1 ? 2048 : 1024);
    // ไม่วางต้นไม้/หญ้าสูงบังกล้อง (กล้องอยู่ทาง +z)
    const avoid = (x, z) => z > 1.2 && Math.abs(x) < 9 + z * 0.4;
    const ld = land(scene, id, th, { R: 3.2, seed: 5 + (id.charCodeAt(0) % 5), grassMul: 0.5, grassSpan: 26, grassH: 0.6, bushMin: 6, avoid });
    const stoneM = new THREE.MeshStandardMaterial({ color: C(th.stone), roughness: 0.8, envMapIntensity: 0.6 });
    const stone2 = new THREE.MeshStandardMaterial({ color: C(th.stone2), roughness: 0.9, flatShading: true, envMapIntensity: 0.5 });
    const ped = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.68, 0.3, 64), stoneM); top.position.y = -0.15; top.receiveShadow = true; top.castShadow = true; ped.add(top);
    const step = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.25, 0.32, 12), stone2); step.position.y = -0.45; step.receiveShadow = true; ped.add(step);
    const inlay = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.022, 6, 96), new THREE.MeshStandardMaterial({ color: C(th.inlay), roughness: 0.35, metalness: 0.8, emissive: C(th.accent), emissiveIntensity: 0.35 }));
    inlay.rotation.x = Math.PI / 2; inlay.position.y = 0.005; ped.add(inlay);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.1, 64, 1, 0, Math.PI * 1.4), Mats.glow(th.accent, 1.6, { side: THREE.DoubleSide })); ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.012; ped.add(ring2);
    ped.position.y = 0; // ผิวแท่น = ระดับเท้าฮีโร่พอดี
    scene.add(ped);
    const pe = petals(th, 110, 7, 6); pe.position.y = -0.5; scene.add(pe);
    return { scene, theme: th, ped, tick: (t) => { ring2.rotation.z = t * 0.4; ld.ticks.forEach(f => f(t)); } };
  };
  return Wd;
})();

/* ---- 44-phys.js ---- */
/* ===== Phys: วัตถุจริงประกอบเอฟเฟกต์สกิล (ไม่ใช้แสงอย่างเดียว)
   เศษหิน คริสตัลแตก ลูกบาศก์ข้อมูล ปลอกกระสุน ใบไม้ ฝุ่นควัน รอยร้าวบนพื้น หนามหิน ลูกธนูปักพื้น อุกกาบาต
   ของทุกชิ้นมีแรงโน้มถ่วง เด้งพื้น หมุน ทอดเงา แล้วหดหาย/จมดินเอง
   (ฉากและของประกอบวาดด้วยโค้ดได้ ตัวละครยังเป็นโมเดลจริงเท่านั้น) ===== */
const Phys = (() => {
  const P = {};
  let root = null, theme = null;
  const V3 = () => new THREE.Vector3();
  const rnd = (a, b) => a + Math.random() * (b - a);
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = V3(), _v = V3(), _e = new THREE.Euler(), _c = new THREE.Color();
  const UP = new THREE.Vector3(0, 1, 0), ZERO = V3(), WHITE = new THREE.Color(1, 1, 1);
  const qual = () => (typeof Engine !== 'undefined' && Engine.quality != null ? Engine.quality : 1);
  const many = (n) => Math.max(1, Math.round(n * [0.5, 0.8, 1][Math.max(0, Math.min(2, qual()))]));
  const TH = () => theme || { rock: '#8d919b', stone: '#e3dccd', stone2: '#b9ae9a', sand: '#e6d7a4', grass: ['#3f8f2c', '#6db53a', '#a9d955'], accent: '#2fc8ff' };

  /* ---------- รูปทรง/วัสดุที่ใช้ซ้ำ (สร้างครั้งเดียว ไม่ต้องทิ้ง) ---------- */
  const G = {}, M = {};
  const geo = (k, mk) => G[k] || (G[k] = mk());
  const mat = (k, mk) => M[k] || (M[k] = mk());
  function jitter(g, amt, squash) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const h = Math.sin(x * 12.99 + y * 78.23 + z * 37.72) * 43758.55, k = 1 - amt + (h - Math.floor(h)) * amt * 2;
      p.setXYZ(i, x * k, y * k * (squash || 1), z * k);
    }
    g.computeVertexNormals(); return g;
  }
  /* ให้สีของแต่ละชิ้น (instance color) เรืองแสงอ่อน ๆ ด้วย เช่น คริสตัล */
  function instGlow(m, k, key) {
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      #ifdef USE_COLOR
        totalEmissiveRadiance += vColor * ${k.toFixed(3)};
      #endif`); };
    m.customProgramCacheKey = () => key;
    return m;
  }
  /* ลูกบาศก์ข้อมูล: ตัวโลหะเข้ม ขอบ/ร่องเส้นเรืองสี */
  function cubeMat(inst, hex) {
    const m = new THREE.MeshStandardMaterial({ color: '#1c2436', roughness: 0.35, metalness: 0.6, envMapIntensity: 0.9 });
    const u = { uEdge: { value: new THREE.Color(hex || '#6dff8e').multiplyScalar(2.4) } };
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;\nuniform vec3 uEdge;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec3 a = abs(vLoc) * 2.0; vec3 e = smoothstep(0.8, 0.92, a); float edge = clamp(e.x * e.y + e.y * e.z + e.x * e.z, 0.0, 1.0);
            vec3 gl = step(vec3(0.9), fract(vLoc * 5.0 + 0.5)); float grid = clamp(gl.x + gl.y + gl.z, 0.0, 1.0);
            ${inst ? 'vec3 ec = vColor * 2.4;' : 'vec3 ec = uEdge;'}
            totalEmissiveRadiance += ec * (edge + grid * 0.3); }`);
    };
    m.customProgramCacheKey = () => 'phcube' + (inst ? 'i' : 'u');
    return m;
  }
  const crystalMat = (hex) => mat('cry' + hex, () => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.08, metalness: 0.1, flatShading: true, emissive: hex, emissiveIntensity: 0.55, envMapIntensity: 1.6 }));
  const leafGeo = () => geo('leaf', () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.55, 0.35, 0, 1); s.quadraticCurveTo(-0.55, 0.35, 0, 0); return new THREE.ShapeGeometry(s, 4); });

  /* ---------- ชิ้นส่วนกระเด็น (InstancedMesh ใช้ซ้ำวนไป) ---------- */
  const pools = {};
  function pool(name, g, m, n, shadow) {
    const mesh = new THREE.InstancedMesh(g, m, n);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false; mesh.castShadow = !!shadow; mesh.name = 'phys_' + name;
    const bodies = [];
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < n; i++) { mesh.setMatrixAt(i, _m); mesh.setColorAt(i, _c.set(1, 1, 1)); bodies.push({ i, on: false, p: V3(), v: V3(), q: new THREE.Quaternion(), w: V3(), sc: V3() }); }
    pools[name] = { mesh, bodies, head: 0, n, dirty: true };
  }
  function initPools() {
    if (pools.rock) return;
    const sh = qual() >= 1;
    pool('rock', jitter(new THREE.IcosahedronGeometry(0.5, 0), 0.3, 0.78), new THREE.MeshStandardMaterial({ roughness: 0.92, flatShading: true, envMapIntensity: 0.5 }), many(260), sh);
    pool('shard', (() => { const g = new THREE.OctahedronGeometry(0.5, 0); g.scale(0.55, 1.7, 0.55); return g; })(),
      instGlow(new THREE.MeshStandardMaterial({ roughness: 0.08, metalness: 0.15, flatShading: true, envMapIntensity: 1.6 }), 0.45, 'phshard'), many(140), sh);
    pool('cube', new THREE.BoxGeometry(1, 1, 1), cubeMat(true), many(90), sh);
    pool('casing', (() => { const g = new THREE.CylinderGeometry(0.5, 0.5, 1, 8); return g; })(), new THREE.MeshStandardMaterial({ color: '#e2ad4a', metalness: 0.9, roughness: 0.28 }), many(50), false);
    pool('leaf', leafGeo(), instGlow(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6 }), 0.12, 'phleaf'), many(110), false);
  }
  P.emit = function (name, o) {
    const pl = pools[name]; if (!pl) return null;
    const b = pl.bodies[pl.head]; pl.head = (pl.head + 1) % pl.n;
    b.on = true; b.p.copy(o.p); b.v.copy(o.v || ZERO);
    if (o.q) b.q.copy(o.q); else b.q.setFromEuler(_e.set(rnd(0, 6.28), rnd(0, 6.28), rnd(0, 6.28)));
    b.w.set(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize().multiplyScalar(o.spin != null ? o.spin : 9);
    if (typeof o.s === 'number' || o.s == null) b.sc.setScalar(o.s || 0.2); else b.sc.copy(o.s);
    b.r = o.r != null ? o.r : Math.min(b.sc.x, b.sc.y, b.sc.z) * 0.42;
    b.life = b.max = o.life || 2.5; b.grav = o.grav != null ? o.grav : 16; b.bounce = o.bounce != null ? o.bounce : 0.35;
    b.rest = false; b.drag = o.drag || 0; b.fn = o.fn || null; b.age = 0; b.fade = o.fade || 'shrink'; b.data = o.data || null;
    pl.mesh.setColorAt(b.i, _c.set(o.color || '#ffffff')); pl.mesh.instanceColor.needsUpdate = true;
    return b;
  };
  function updPool(pl, dt) {
    const m = pl.mesh; let any = false;
    for (let j = 0; j < pl.n; j++) {
      const b = pl.bodies[j]; if (!b.on) continue;
      any = true; b.age += dt; b.life -= dt;
      if (b.fn) b.fn(b, dt);
      else if (!b.rest) {
        b.v.y -= b.grav * dt;
        if (b.drag) b.v.multiplyScalar(Math.exp(-b.drag * dt));
        b.p.addScaledVector(b.v, dt);
        const wl = b.w.length(); if (wl > 1e-3) { _q.setFromAxisAngle(_v.copy(b.w).divideScalar(wl), wl * dt); b.q.premultiply(_q); }
        if (b.p.y < b.r && b.grav > 0) {
          b.p.y = b.r;
          if (b.v.y < -1.4) { b.v.y = -b.v.y * b.bounce; b.v.x *= 0.55; b.v.z *= 0.55; b.w.multiplyScalar(0.55); }
          else { b.v.set(0, 0, 0); b.w.set(0, 0, 0); b.rest = true; }
        }
      }
      if (b.life <= 0) { b.on = false; _m.makeScale(0, 0, 0); m.setMatrixAt(b.i, _m); continue; }
      let k = 1;
      if (b.life < 0.55) { const f = b.life / 0.55; if (b.fade === 'sink') b.p.y -= dt * b.sc.y * 1.6; else k = f; }
      if (P.cam) { const dc = b.p.distanceTo(P.cam.position); if (dc < 3.2) k *= Math.max(0, (dc - 1.4) / 1.8); } // ชิ้นที่บินเข้าใกล้กล้องหดหาย ไม่บังจอ
      _s.copy(b.sc).multiplyScalar(k);
      _m.compose(b.p, b.q, _s); m.setMatrixAt(b.i, _m);
    }
    if (any || pl.dirty) { m.instanceMatrix.needsUpdate = true; pl.dirty = any; }
  }

  /* สีหินตามธีมฉาก (หินลาน + หินภูเขา คละกัน) */
  P.rockColor = (dark) => new THREE.Color(TH().stone2).lerp(_c.set(TH().rock), Math.random() * 0.7).multiplyScalar((dark ? 0.55 : 0.85) + Math.random() * 0.25);

  /* เศษหินกระเด็นจากพื้น · o: {n, speed, up, size, ring (รัศมีจุดเกิด), dir (ทิศหลัก), cone, color, dark, life} */
  P.rocks = function (pos, o) {
    o = o || {};
    const n = many(o.n || 10);
    for (let k = 0; k < n; k++) {
      const a = Math.random() * 6.283, rr = (o.ring || 0) * (0.6 + Math.random() * 0.5);
      const p = V3().set(pos.x + Math.cos(a) * rr, Math.max(0.05, pos.y || 0) + 0.08, pos.z + Math.sin(a) * rr);
      let dx = Math.cos(a), dz = Math.sin(a);
      if (o.dir) { const sp = o.cone == null ? 0.6 : o.cone; dx = o.dir.x + (Math.random() - 0.5) * sp * 2; dz = o.dir.z + (Math.random() - 0.5) * sp * 2; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; }
      const s = (o.size || 0.2) * rnd(0.45, 1.35), sp = (o.speed || 5) * rnd(0.45, 1.05);
      P.emit('rock', { p, v: V3().set(dx * sp, (o.up || 5) * rnd(0.55, 1.2), dz * sp), s: V3().set(s * rnd(0.8, 1.3), s * rnd(0.6, 1), s * rnd(0.8, 1.3)), color: o.color || P.rockColor(o.dark), life: (o.life || 2.6) * rnd(0.8, 1.2), spin: rnd(5, 14) });
    }
  };
  /* คริสตัลแตกกระจาย */
  P.shards = function (pos, o) {
    o = o || {};
    const n = many(o.n || 7);
    for (let k = 0; k < n; k++) {
      const v = V3().set(Math.random() - 0.5, Math.random() * 0.8 + 0.1, Math.random() - 0.5).normalize().multiplyScalar((o.speed || 5) * rnd(0.5, 1.1));
      const s = (o.size || 0.12) * rnd(0.5, 1.3);
      P.emit('shard', { p: pos, v, s: V3().set(s, s, s), color: o.color || '#9fe8ff', life: rnd(1.2, 2), spin: rnd(8, 18), bounce: 0.45 });
    }
  };
  /* ลูกบาศก์ข้อมูลแตกเป็นก้อนเล็ก */
  P.cubes = function (pos, o) {
    o = o || {};
    const n = many(o.n || 6);
    for (let k = 0; k < n; k++) {
      const v = V3().set(Math.random() - 0.5, Math.random() * 0.9 + 0.2, Math.random() - 0.5).normalize().multiplyScalar((o.speed || 4.5) * rnd(0.5, 1.1));
      P.emit('cube', { p: pos, v, s: (o.size || 0.09) * rnd(0.6, 1.3), color: o.color || '#6dff8e', life: rnd(1.4, 2.2), spin: rnd(6, 14), bounce: 0.4 });
    }
  };
  /* ปลอกกระสุนเด้งออกข้างป้อม */
  P.casing = function (pos, side) {
    const v = V3().copy(side).multiplyScalar(rnd(1.6, 2.6)); v.y = rnd(2.2, 3.4);
    P.emit('casing', { p: pos, v, s: V3().set(0.026, 0.075, 0.026), r: 0.014, life: 2.4, spin: rnd(14, 24), bounce: 0.45 });
  };

  /* ---------- ฝุ่นควัน (ก้อนนุ่ม ไม่ใช่แสง) ---------- */
  let dust = null;
  function initDust() {
    if (dust) return;
    const n = many(220);
    const base = new THREE.PlaneGeometry(1, 1);
    const g = new THREE.InstancedBufferGeometry();
    g.index = base.index; g.setAttribute('position', base.attributes.position); g.setAttribute('uv', base.attributes.uv);
    const mk = (k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); a.setUsage(THREE.DynamicDrawUsage); return a; };
    const iPos = mk(3), iDat = mk(4), iCol = mk(3);
    g.setAttribute('iPos', iPos); g.setAttribute('iDat', iDat); g.setAttribute('iCol', iCol);
    g.instanceCount = n;
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      vertexShader: `attribute vec3 iPos; attribute vec4 iDat; attribute vec3 iCol; varying vec2 vUv; varying float vA; varying vec3 vC; varying float vS;
        void main(){ vUv = uv; vA = iDat.y; vC = iCol; vS = iDat.w;
          vec4 mv = modelViewMatrix * vec4(iPos, 1.0); float c = cos(iDat.z), s = sin(iDat.z);
          vec2 o = position.xy * iDat.x; mv.xy += vec2(c * o.x - s * o.y, s * o.x + c * o.y);
          gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec2 vUv; varying float vA; varying vec3 vC; varying float vS;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){ if (vA < 0.004) discard;
          vec2 p = vUv - 0.5; float r = length(p) * 2.0;
          float lump = n(p * 4.0 + vS * 31.0) * 0.6 + n(p * 9.0 - vS * 17.0) * 0.4;
          float a = smoothstep(1.0, 0.3, r + (lump - 0.5) * 0.7);
          float shade = 0.72 + 0.36 * vUv.y + (lump - 0.5) * 0.2;
          gl_FragColor = vec4(vC * shade, a * vA); }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 4; mesh.name = 'phys_dust';
    const ps = []; for (let i = 0; i < n; i++) ps.push({ on: false });
    dust = { mesh, ps, n, head: 0, iPos, iDat, iCol };
  }
  P.puff = function (p, o) {
    if (!dust) return;
    const k = dust.head; dust.head = (dust.head + 1) % dust.n;
    const q = dust.ps[k];
    q.on = true; q.x = p.x; q.y = p.y; q.z = p.z;
    q.vx = o.vx || 0; q.vy = o.vy || 0; q.vz = o.vz || 0; q.drag = o.drag == null ? 2.2 : o.drag; q.rise = o.rise == null ? 0.35 : o.rise;
    q.size = o.size || 0.8; q.grow = o.grow == null ? q.size * 1.2 : o.grow; q.life = q.max = o.life || 1.2; q.age = 0;
    q.a0 = o.alpha == null ? 0.6 : o.alpha; q.rot = rnd(0, 6.28); q.vr = rnd(-0.8, 0.8); q.seed = Math.random();
    _c.set(o.color || TH().sand).lerp(WHITE, o.light == null ? 0.25 : o.light);
    q.r = _c.r; q.g = _c.g; q.b = _c.b;
  };
  /* กลุ่มฝุ่น · o: {n, spread, size, up, out, life, alpha, color} */
  P.dust = function (pos, o) {
    o = o || {};
    const n = many(o.n || 6);
    for (let k = 0; k < n; k++) {
      const a = Math.random() * 6.283, r = Math.random() * (o.spread || 0.5);
      const out = (o.out || 1.2) * rnd(0.5, 1.1);
      P.puff(V3().set(pos.x + Math.cos(a) * r, Math.max(0.15, pos.y || 0) + Math.random() * 0.2, pos.z + Math.sin(a) * r),
        { vx: Math.cos(a) * out, vz: Math.sin(a) * out, vy: (o.up || 0.6) * rnd(0.5, 1.2), size: (o.size || 0.7) * rnd(0.7, 1.3), life: (o.life || 1.1) * rnd(0.8, 1.25), alpha: o.alpha, color: o.color, light: o.light, rise: o.rise });
    }
  };
  /* วงฝุ่นกระจายออกจากจุดกระแทก */
  P.dustRing = function (c, r, o) {
    o = o || {};
    const n = many(o.n || 12);
    for (let k = 0; k < n; k++) {
      const a = k / n * 6.283 + Math.random() * 0.4, out = (o.out || 4) * rnd(0.7, 1.1);
      P.puff(V3().set(c.x + Math.cos(a) * r, 0.25 + Math.random() * 0.15, c.z + Math.sin(a) * r),
        { vx: Math.cos(a) * out, vz: Math.sin(a) * out, vy: rnd(0.2, 0.8), size: (o.size || 0.9) * rnd(0.75, 1.25), life: (o.life || 1.3) * rnd(0.85, 1.2), alpha: o.alpha == null ? 0.65 : o.alpha, color: o.color, light: o.light, drag: 2.6 });
    }
  };
  function updDust(dt) {
    if (!dust) return;
    const P3 = dust.iPos.array, D = dust.iDat.array, Cc = dust.iCol.array;
    for (let i = 0; i < dust.n; i++) {
      const q = dust.ps[i];
      if (!q.on) { D[i * 4 + 1] = 0; continue; }
      q.life -= dt; q.age += dt;
      if (q.life <= 0) { q.on = false; D[i * 4 + 1] = 0; continue; }
      const dr = Math.exp(-q.drag * dt); q.vx *= dr; q.vz *= dr; q.vy = q.vy * dr + q.rise * dt;
      q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.size += q.grow * dt; q.rot += q.vr * dt;
      P3[i * 3] = q.x; P3[i * 3 + 1] = q.y; P3[i * 3 + 2] = q.z;
      let near = 1; if (P.cam) { const dx = q.x - P.cam.position.x, dy = q.y - P.cam.position.y, dz = q.z - P.cam.position.z, dc = Math.sqrt(dx * dx + dy * dy + dz * dz) - q.size * 0.5; if (dc < 3) near = Math.max(0, (dc - 0.8) / 2.2); }
      D[i * 4] = q.size; D[i * 4 + 1] = near * q.a0 * Math.min(1, q.age / 0.08) * Math.pow(Math.max(0, q.life / q.max), 1.3); D[i * 4 + 2] = q.rot; D[i * 4 + 3] = q.seed;
      Cc[i * 3] = q.r; Cc[i * 3 + 1] = q.g; Cc[i * 3 + 2] = q.b;
    }
    dust.iPos.needsUpdate = dust.iDat.needsUpdate = dust.iCol.needsUpdate = true;
  }

  /* ---------- รอยบนพื้น: รอยร้าว+หลุม / รอยไหม้ / ร่องยาว (ร้อนเรืองแล้วค่อยเย็นลง) ---------- */
  const decals = [];
  function makeDecal() {
    const u = { uA: { value: 0 }, uSeed: { value: 0 }, uKind: { value: 0 }, uHot: { value: 0 }, uCol: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() } };
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: u,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uA; uniform float uSeed; uniform float uKind; uniform float uHot; uniform vec3 uCol; uniform vec3 uGlow; varying vec2 vUv;
        float h1(float x){ return fract(sin(x * 91.345 + uSeed * 13.7) * 43758.5453); }
        float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)) + uSeed * 7.1) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }
        void main(){
          vec2 p = vUv * 2.0 - 1.0; float a = 0.0, hot = 0.0;
          if (uKind < 0.5) {
            float r = length(p), ang = atan(p.y, p.x), cr = 0.0;
            for (int k = 0; k < 10; k++) {
              float fk = float(k);
              float base = (fk + h1(fk) * 0.8) / 10.0 * 6.2832;
              float wob = (vn(vec2(r * 4.0, fk * 3.1)) - 0.5) * 0.7 + (vn(vec2(r * 12.0, fk * 7.7)) - 0.5) * 0.2;
              float d = abs(mod(ang - base - wob / max(r, 0.15) * 0.25 + 3.1416, 6.2832) - 3.1416) * r;
              float len = 0.5 + h1(fk + 20.0) * 0.48;
              float w = mix(0.05, 0.008, clamp(r / len, 0.0, 1.0));
              cr = max(cr, (1.0 - smoothstep(w * 0.35, w, d)) * step(r, len) * smoothstep(0.1, 0.22, r));
            }
            float crater = smoothstep(0.36, 0.05, r + (vn(p * 6.0) - 0.5) * 0.14);
            float rim = smoothstep(0.3, 0.38, r) * smoothstep(0.5, 0.38, r) * 0.25;
            a = max(max(cr * 0.92, crater * 0.6), rim);
            hot = max(cr * smoothstep(0.75, 0.05, r), crater * 0.8);
          } else if (uKind < 1.5) {
            float r = length(p); float nn = vn(p * 4.0) * 0.6 + vn(p * 9.0) * 0.4;
            a = smoothstep(1.0, 0.3, r + (nn - 0.5) * 0.55) * 0.7;
            hot = smoothstep(0.55, 0.0, r + (nn - 0.5) * 0.3) * 0.8;
          } else {
            float x = vUv.x; float y = p.y + (vn(vec2(x * 16.0, 1.0)) - 0.5) * 0.4;
            float w = 0.42 * smoothstep(0.0, 0.07, x) * smoothstep(1.0, 0.82, x);
            float core = 1.0 - smoothstep(w * 0.25, w * 0.55, abs(y));
            a = max(core * 0.9, (1.0 - smoothstep(w * 0.5, w, abs(y))) * 0.45);
            hot = core;
          }
          vec3 col = mix(uCol, uGlow, clamp(hot * uHot, 0.0, 1.0));
          gl_FragColor = vec4(col, a * uA); if (gl_FragColor.a < 0.004) discard; }`
    });
    const g = new THREE.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 1; mesh.visible = false; mesh.name = 'phys_decal';
    return { mesh, u, life: 0, max: 1, hot0: 0 };
  }
  /* o: {r, kind 0 ร้าว/1 ไหม้/2 ร่อง, hot (0..1), glow, life, yaw, len, w} */
  P.decal = function (pos, o) {
    o = o || {};
    if (!root) return;
    let d = decals.find(x => x.life <= 0);
    if (!d) { if (decals.length < 12) { d = makeDecal(); decals.push(d); root.add(d.mesh); } else d = decals.reduce((a, b) => (a.life < b.life ? a : b)); }
    const k = o.kind || 0;
    d.u.uKind.value = k; d.u.uSeed.value = Math.random() * 100; d.hot0 = o.hot == null ? 0.8 : o.hot;
    d.u.uCol.value.set(o.col || TH().rock).multiplyScalar(k === 1 ? 0.16 : 0.22);
    d.u.uGlow.value.set(o.glow || '#ff8a3a').multiplyScalar(2.6);
    d.life = d.max = o.life || 4;
    const mesh = d.mesh; mesh.visible = true; mesh.rotation.set(0, 0, 0);
    if (k === 2) {
      const len = o.len || 4, yaw = o.yaw || 0, w = o.w || 0.8;
      mesh.scale.set(len / 2, 1, w / 2); mesh.rotation.y = yaw - Math.PI / 2;
      mesh.position.set(pos.x + Math.sin(yaw) * len / 2, 0.012, pos.z + Math.cos(yaw) * len / 2);
    } else {
      const r = o.r || 2; mesh.scale.set(r, 1, r); mesh.rotation.y = Math.random() * 6.283; mesh.position.set(pos.x, 0.012, pos.z);
    }
  };
  function updDecals(dt) {
    decals.forEach(d => {
      if (d.life <= 0) { d.mesh.visible = false; return; }
      d.life -= dt; const age = d.max - d.life;
      d.u.uA.value = Math.min(1, age / 0.06) * Math.min(1, d.life / 1.0);
      d.u.uHot.value = d.hot0 * Math.exp(-age * 1.4);
    });
  }

  /* ---------- หนามหินพุ่งจากพื้น ---------- */
  const spikes = [];
  function spikeGeo() { return geo('spike', () => { const g = new THREE.ConeGeometry(0.5, 1, 6, 3); g.translate(0, 0.5, 0); return jitter(g, 0.22); }); }
  /* o: {h, r, delay, hold, out:{x,z} ทิศเอียงออก, tilt} */
  P.spike = function (pos, o) {
    o = o || {};
    if (!root) return;
    let s = spikes.find(x => !x.on);
    if (!s) {
      if (spikes.length >= 30) return;
      const m = new THREE.Mesh(spikeGeo(), mat('spikeM', () => new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true, envMapIntensity: 0.5 })));
      m.castShadow = qual() >= 1; m.receiveShadow = true; m.visible = false; root.add(m);
      s = { m }; spikes.push(s);
    }
    const h = o.h || 1.4, r = o.r || 0.45, t = o.tilt == null ? 0.35 : o.tilt, out = o.out || { x: 0, z: 0 };
    s.on = true; s.t = -(o.delay || 0); s.h = h; s.hold = o.hold || 1.1; s.pos = V3().copy(pos); s.started = false;
    s.m.scale.set(r * rnd(0.8, 1.2), h, r * rnd(0.8, 1.2)); s.m.rotation.set(out.z * t, Math.random() * 6.283, -out.x * t);
    s.m.position.set(pos.x, -h, pos.z); s.m.visible = false;
    M.spikeM.color.set(TH().rock).lerp(_c.set(TH().stone2), 0.35).multiplyScalar(0.8);
  };
  function updSpikes(dt) {
    spikes.forEach(s => {
      if (!s.on) return;
      s.t += dt; if (s.t < 0) return;
      if (!s.started) { s.started = true; s.m.visible = true; P.rocks(s.pos, { n: 3, speed: 3, up: 6, size: 0.16 }); P.dust(s.pos, { n: 2, size: 0.6 }); }
      const rise = 0.14, t = s.t;
      let k;
      if (t < rise) { const x = t / rise; k = 1 + 0.12 * Math.sin(x * Math.PI) - Math.pow(1 - x, 3); }
      else if (t < rise + s.hold) k = 1;
      else k = Math.max(0, 1 - (t - rise - s.hold) / 0.4);
      s.m.position.y = -s.h * (1 - Math.min(1.12, k));
      if (t > rise + s.hold + 0.4) { s.on = false; s.m.visible = false; }
    });
  }

  /* ---------- ของชิ้นเดี่ยว: ปักพื้นแล้วจม / หลุดร่วงตามแรงโน้มถ่วง / แอนิเมชันทั่วไป ---------- */
  const kept = [], loose = [], anims = [];
  /* ของปักพื้น (ลูกธนู หอก ดาบเงา) ค้างไว้ life วินาที แล้วจมดิน */
  P.stick = function (obj, o) {
    o = o || {};
    if (obj.parent !== root) { obj.updateMatrixWorld(true); const w = obj.matrixWorld.clone(); root.add(obj); obj.matrix.copy(w); obj.matrix.decompose(obj.position, obj.quaternion, obj.scale); }
    kept.push({ obj, life: o.life || 2.2, sink: o.sink || 0.6, wob: o.wobble == null ? 0.12 : o.wobble, t: 0, q0: obj.quaternion.clone(), ax: V3().set(Math.random() - 0.5, 0, Math.random() - 0.5).normalize(), onEnd: o.onEnd });
  };
  /* ของหลุดร่วง (แผ่นโล่ บล็อกกำแพง) · o: {v, w, life, r, bounce} */
  P.loose = function (obj, o) {
    o = o || {};
    if (obj.parent !== root) { obj.updateMatrixWorld(true); const w = obj.matrixWorld.clone(); root.add(obj); w.decompose(obj.position, obj.quaternion, obj.scale); }
    loose.push({ obj, v: V3().copy(o.v || ZERO), w: V3().copy(o.w || ZERO), life: o.life || 1.6, max: o.life || 1.6, r: o.r || 0.15, bounce: o.bounce == null ? 0.3 : o.bounce, s0: obj.scale.clone(), onEnd: o.onEnd });
  };
  P.anim = (o) => anims.push(o);
  function updObjs(dt) {
    for (let i = kept.length - 1; i >= 0; i--) {
      const k = kept[i]; k.t += dt;
      if (k.t < 0.35 && k.wob) { _q.setFromAxisAngle(k.ax, Math.sin(k.t * 40) * k.wob * (1 - k.t / 0.35)); k.obj.quaternion.copy(k.q0).multiply(_q); }
      if (k.t > k.life) k.obj.position.y -= dt * k.sink * 2.2;
      if (k.t > k.life + 0.5) { root.remove(k.obj); k.onEnd && k.onEnd(); kept.splice(i, 1); }
    }
    for (let i = loose.length - 1; i >= 0; i--) {
      const L = loose[i], o = L.obj; L.life -= dt;
      L.v.y -= 16 * dt; o.position.addScaledVector(L.v, dt);
      const wl = L.w.length(); if (wl > 1e-3) { _q.setFromAxisAngle(_v.copy(L.w).divideScalar(wl), wl * dt); o.quaternion.premultiply(_q); }
      if (o.position.y < L.r) { o.position.y = L.r; if (L.v.y < -1.4) { L.v.y *= -L.bounce; L.v.x *= 0.6; L.v.z *= 0.6; L.w.multiplyScalar(0.5); } else { L.v.set(0, 0, 0); L.w.multiplyScalar(0.8); } }
      if (L.life < 0.45) o.scale.copy(L.s0).multiplyScalar(Math.max(0.001, L.life / 0.45));
      if (L.life <= 0) { root.remove(o); L.onEnd && L.onEnd(); loose.splice(i, 1); }
    }
    for (let i = anims.length - 1; i >= 0; i--) { let keep = true; try { keep = anims[i].update(dt); } catch (e) { console.error(e); keep = false; } if (keep === false) anims.splice(i, 1); }
  }

  /* ---------- ชุดผลกระทบสำเร็จรูป ---------- */
  /* แรงกระแทกพื้น: รอยร้าว + หินกระเด็น + วงฝุ่น · o: {r, rocks, dust, crack, hot, glow, speed, up, size, dark} */
  P.impact = function (pos, o) {
    o = o || {};
    const r = o.r || 3;
    if (o.crack !== false) P.decal(pos, { r, kind: 0, hot: o.hot == null ? 0.9 : o.hot, glow: o.glow, life: o.life || 4.5 });
    P.rocks(pos, { n: o.rocks || 14, speed: o.speed || r * 1.8, up: o.up || 6, size: o.size || 0.2, ring: r * 0.18, dark: o.dark });
    P.dustRing(pos, r * 0.25, { n: o.dust || 12, out: r * 1.2, size: o.dsize || 0.95, color: o.dcol, light: o.light });
  };
  /* ใบไม้หมุนวนขึ้นรอบตัว (ฟื้นพลัง) */
  P.leaves = function (c, o) {
    o = o || {};
    const n = many(o.n || 16), cols = o.colors || TH().grass.concat(['#9be36a']);
    for (let k = 0; k < n; k++) {
      const a0 = Math.random() * 6.283, r0 = rnd(0.6, 1.1), y0 = rnd(0.05, 0.5), sp = rnd(2.2, 3.6), up = rnd(1.0, 1.8), sz = rnd(0.12, 0.2);
      P.emit('leaf', {
        p: V3().set(c.x, y0, c.z), s: sz, color: cols[k % cols.length], life: rnd(1.4, 2.0), spin: 0,
        fn: (b, dt) => { const a = a0 + b.age * sp, r = r0 * Math.max(0.25, 1 - b.age * 0.35); b.p.set(c.x + Math.cos(a) * r, y0 + b.age * up, c.z + Math.sin(a) * r); _e.set(b.age * 6 + a0, a, b.age * 3); b.q.setFromEuler(_e); }
      });
    }
  };
  /* ต้นกล้าโผล่จากพื้นรอบเท้า (ฟื้นพลัง) */
  P.sprouts = function (c, o) {
    o = o || {};
    const n = many(o.n || 10), cols = TH().grass;
    for (let k = 0; k < n; k++) {
      const a = k / n * 6.283 + Math.random() * 0.4, r = rnd(0.55, 1.05), x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r, sz = rnd(0.16, 0.28), dl = Math.random() * 0.25;
      [-1, 1].forEach(sd => {
        const q = new THREE.Quaternion().setFromEuler(_e.set(0, a + sd * 0.9, sd * 0.75, 'YXZ'));
        P.emit('leaf', {
          p: V3().set(x, 0.01, z), q, s: 0.001, color: cols[(k + (sd > 0 ? 1 : 0)) % cols.length], life: 2.2, spin: 0,
          fn: (b) => { const g = Math.max(0, Math.min(1, (b.age - dl) / 0.35)); const e = 1 - Math.pow(1 - g, 3); b.sc.setScalar(sz * (e + Math.sin(g * Math.PI) * 0.15) + 0.001); }
        });
      });
    }
  };

  /* ---------- โมเดลของประกอบ ---------- */
  function stdM(k, o) { return mat(k, () => new THREE.MeshStandardMaterial(o)); }
  /* ลูกธนูจริง: ด้ามไม้ หัวโลหะ ขนหางสีตามฮีโร่ (หัวชี้ +Z) */
  P.arrow = function (col, scale) {
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(geo('arShaft', () => { const x = new THREE.CylinderGeometry(0.012, 0.012, 0.74, 6); x.rotateX(Math.PI / 2); return x; }), stdM('arWood', { color: '#8b5e34', roughness: 0.75 }));
    const head = new THREE.Mesh(geo('arHead', () => { const x = new THREE.ConeGeometry(0.034, 0.12, 6); x.rotateX(Math.PI / 2); x.translate(0, 0, 0.42); return x; }), stdM('arMetal', { color: '#d7dde6', metalness: 0.85, roughness: 0.26 }));
    g.add(shaft, head);
    const fm = mat('arFl' + col, () => new THREE.MeshStandardMaterial({ color: col, side: THREE.DoubleSide, roughness: 0.6, emissive: col, emissiveIntensity: 0.3 }));
    const fg = geo('arFlG', () => { const x = new THREE.PlaneGeometry(0.035, 0.14); x.rotateX(Math.PI / 2); x.translate(0, 0.022, -0.3); return x; });
    for (let k = 0; k < 3; k++) { const f = new THREE.Mesh(fg, fm); f.rotation.z = k * 2.094; g.add(f); }
    g.traverse(o => { if (o.isMesh) o.castShadow = qual() >= 1; });
    g.scale.setScalar(scale || 1);
    return g;
  };
  /* หินอุกกาบาต: เปลือกหินเข้ม มีแกนลาวาเรืองโผล่ตามร่อง */
  /* หินอุกกาบาต: เปลือกหินเข้มอมสีธาตุ แกนเรืองใหญ่กว่าเปลือกเล็กน้อยเป็นรัศมีรอบก้อน (ไม่โผล่เป็นรูตา/ปาก) · col = สีแกน */
  P.meteor = function (size, col) {
    col = col || '#ff7a2e';
    const g = new THREE.Group();
    const shell = new THREE.Color(col).lerp(_c.set('#14182a'), 0.78);
    const rock = new THREE.Mesh(geo('meteor', () => jitter(new THREE.IcosahedronGeometry(1, 1), 0.28)), stdM('meteorM' + col, { color: shell, roughness: 0.9, flatShading: true, emissive: col, emissiveIntensity: 0.35 }));
    const halo = new THREE.Mesh(geo('meteorHalo', () => new THREE.SphereGeometry(1.4, 16, 12)), mat('meteorHaloM' + col, () => new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Color(col).multiplyScalar(2.2) } },
      vertexShader: `varying float vF; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; varying float vF; void main(){ float a = pow(clamp(vF, 0.0, 1.0), 2.4); gl_FragColor = vec4(uC * a, a); }` })));
    rock.castShadow = qual() >= 1; g.add(halo, rock); g.userData.halo = halo; g.scale.setScalar(size);
    return g;
  };
  /* หัวกระสุนพลังคริสตัล (ชี้ +Z) */
  P.crystalBolt = function (col, size) {
    const g = new THREE.Group();
    const c = new THREE.Mesh(geo('bolt', () => { const x = new THREE.OctahedronGeometry(1, 0); x.scale(0.42, 0.42, 1.5); return x; }), crystalMat(col));
    c.scale.setScalar(size * 1.25); g.add(c);
    const halo = new THREE.Mesh(geo('boltHalo', () => new THREE.SphereGeometry(1, 10, 8)), mat('halo' + col, () => Mats.glow(col, 1.1)));
    halo.scale.setScalar(size * 1.5); g.add(halo);
    g.userData.spinObj = c;
    return g;
  };
  /* ลูกบาศก์ข้อมูล (แพ็กเก็ต) */
  P.packet = function (col, size) {
    const m = new THREE.Mesh(geo('pkt', () => new THREE.BoxGeometry(1, 1, 1)), mat('pktM' + col, () => cubeMat(false, col)));
    m.scale.setScalar(size * 1.7); m.castShadow = qual() >= 1;
    return m;
  };
  /* หัวกระสุนโลหะ + เส้นแสงสั้น ๆ ด้านหลัง (ชี้ +Z) */
  P.bullet = function (col) {
    const g = new THREE.Group();
    const slug = new THREE.Mesh(geo('slug', () => { const x = new THREE.CapsuleGeometry(0.035, 0.1, 3, 8); x.rotateX(Math.PI / 2); return x; }), stdM('slugM', { color: '#c9a85a', metalness: 0.9, roughness: 0.25 }));
    const tr = new THREE.Mesh(geo('tracer', () => { const x = new THREE.CylinderGeometry(0.012, 0.004, 0.6, 6); x.rotateX(Math.PI / 2); x.translate(0, 0, -0.36); return x; }), mat('tr' + col, () => Mats.glow(col, 2.2)));
    g.add(slug, tr);
    return g;
  };
  /* กระสุนตามชนิด › {obj, align (หันตามทาง), tick, hit, keep (ปักพื้นได้), spark} */
  P.proj = function (kind, col, size) {
    size = size || 0.16;
    if (kind === 'arrow') {
      const sc = size >= 0.28 ? 1.7 : size >= 0.2 ? 1.25 : 1.05;
      return { obj: P.arrow(col, sc), align: true, keep: true, spark: 0.35, sparkSize: 0.12,
        hit: (p, v, ground) => { if (!ground) P.rocks(p, { n: 2, speed: 2, up: 3, size: 0.05, color: '#8b5e34' }); else P.dust(p, { n: 1, size: 0.35, life: 0.7 }); } };
    }
    if (kind === 'meteor') {
      const m = P.meteor(size * 1.25, col);
      return { obj: m, align: false, spark: 1, sparkCol: col, sparkSize: size * 1.4,
        tick: (grp, v, dt) => { m.rotation.x += dt * 3; m.rotation.z += dt * 2; if (Math.random() < 0.45) P.puff(grp.position, { size: size * 1.1, grow: size * 1.6, life: 0.5, alpha: 0.3, color: '#b9c3d8', light: 0.4, rise: 0.3, drag: 1.5 }); },
        hit: (p) => P.impact(p, { r: 2.8, rocks: 12, dust: 10, hot: 1, glow: col, dark: true, light: 0.3, size: 0.18 }) };
    }
    if (kind === 'packet') {
      const m = P.packet(col, size);
      const ax = V3().set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      return { obj: m, align: false, spark: 1, sparkSize: size * 1.3, tick: (grp, v, dt) => m.rotateOnAxis(ax, dt * 9), hit: (p) => P.cubes(p, { n: 6, color: col, size: size * 0.55 }) };
    }
    if (kind === 'bullet') return { obj: P.bullet(col), align: true, spark: 0.25, sparkSize: 0.08, hit: (p) => P.rocks(p, { n: 2, speed: 2.5, up: 2.5, size: 0.045, color: '#b8bcc6' }) };
    const b = P.crystalBolt(col, size);
    return { obj: b, align: true, spark: 0.8, sparkSize: size * 1.3, tick: (grp, v, dt) => { b.userData.spinObj.rotation.z += dt * 12; }, hit: (p) => P.shards(p, { n: size > 0.2 ? 10 : 6, color: col, size: size * 0.7 }) };
  };

  /* ป้อมปืนช่าง (ขาตั้งสามขา หัวป้อม ลำกล้องคู่ ตาเซนเซอร์) หันหัวเองได้ */
  P.turretModel = function () {
    const g = new THREE.Group();
    const white = stdM('tuW', { color: '#eef2f7', roughness: 0.42, metalness: 0.05 }), orange = stdM('tuO', { color: '#ff8a1f', roughness: 0.5 }), dark = stdM('tuD', { color: '#3a4152', roughness: 0.4, metalness: 0.7 });
    const legG = geo('tuLeg', () => { const x = new THREE.CylinderGeometry(0.03, 0.04, 0.8, 6); x.translate(0, -0.4, 0); return x; });
    for (let k = 0; k < 3; k++) { const L = new THREE.Mesh(legG, dark); L.position.y = 0.6; L.rotation.set(0.5, k * 2.094 + 0.5, 0, 'YXZ'); g.add(L); }
    const hub = new THREE.Mesh(geo('tuHub', () => new THREE.CylinderGeometry(0.15, 0.19, 0.16, 10)), orange); hub.position.y = 0.6; g.add(hub);
    const head = new THREE.Group(); head.position.y = 0.8; g.add(head);
    // หัวป้อมทรงโดมสีส้มมีเกราะหน้าเอียง ข้างเป็นแผ่นเกราะเข้ม แถบไฟฟ้าเรืองฟ้า (ไม่เป็นกล่องขาวเหมือนกล้อง)
    const body = new THREE.Mesh(geo('tuDome', () => { const x = new THREE.SphereGeometry(0.24, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2); x.scale(1, 0.85, 1.1); return x; }), orange); body.position.y = -0.06; head.add(body);
    const base = new THREE.Mesh(geo('tuBase', () => new THREE.CylinderGeometry(0.25, 0.22, 0.08, 14)), dark); base.position.y = -0.09; head.add(base);
    const plate = new THREE.Mesh(geo('tuPlate', () => new THREE.BoxGeometry(0.34, 0.16, 0.05)), white); plate.position.set(0, 0.0, 0.2); plate.rotation.x = -0.45; head.add(plate);
    const sideG = geo('tuSide', () => new THREE.BoxGeometry(0.05, 0.16, 0.26));
    [-1, 1].forEach(s => { const p = new THREE.Mesh(sideG, dark); p.position.set(s * 0.25, 0.0, 0); head.add(p); });
    const strip = new THREE.Mesh(geo('tuStrip', () => new THREE.TorusGeometry(0.245, 0.012, 6, 28)), mat('tuStripM', () => new THREE.MeshBasicMaterial({ color: new THREE.Color('#38e8ff').multiplyScalar(2.2) }))); strip.rotation.x = Math.PI / 2; strip.position.y = -0.05; head.add(strip);
    const box = new THREE.Mesh(geo('tuAmmo', () => new THREE.BoxGeometry(0.13, 0.12, 0.16)), dark); box.position.set(-0.33, -0.02, -0.06); head.add(box);
    const barG = geo('tuBar', () => { const x = new THREE.CylinderGeometry(0.028, 0.032, 0.42, 8); x.rotateX(Math.PI / 2); x.translate(0, 0, 0.21); return x; });
    const flashG = geo('tuFl', () => { const x = new THREE.ConeGeometry(0.07, 0.22, 7); x.rotateX(-Math.PI / 2); x.translate(0, 0, 0.11); return x; });
    const barrels = [-0.08, 0.08].map(x => {
      const b = new THREE.Group(); b.position.set(x, 0.02, 0.14); head.add(b);
      const tube = new THREE.Mesh(barG, dark); b.add(tube);
      const fl = new THREE.Mesh(flashG, mat('tuFlM', () => Mats.glow('#ffcf6a', 3))); fl.position.z = 0.43; fl.visible = false; b.add(fl);
      return { g: b, fl, z0: 0.14, kick: 0 };
    });
    const lens = new THREE.Mesh(geo('tuLens', () => new THREE.SphereGeometry(0.04, 10, 8)), mat('tuLensM', () => new THREE.MeshBasicMaterial({ color: new THREE.Color('#38e8ff').multiplyScalar(2.5) }))); lens.position.set(0, 0.09, 0.18); head.add(lens);
    g.traverse(o => { if (o.isMesh && o !== lens && o.material.blending !== THREE.AdditiveBlending) o.castShadow = qual() >= 1; });
    return { g, head, barrels };
  };
  /* บล็อกกำแพงต้นแบบ (หินตัดเป็นก้อน คละสี) */
  /* หินต้นแบบ: เนื้อหินเข้มคละสี + ร่องรอยต่อเรืองทองบาง ๆ วิ่งเป็นจังหวะ (ดูเป็นกำแพงพลังงาน ไม่ใช่กล่องเทาเรียบ) */
  function protoStoneMat(tone) {
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color('#a39a90').lerp(new THREE.Color(TH().rock), 0.3).multiplyScalar(0.72 + tone * 0.12), roughness: 0.96, flatShading: true, envMapIntensity: 0.18 });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = Mats.time;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;\nuniform float uTime;\nfloat sh3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\nfloat sn3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(sh3(i), sh3(i + vec3(1.0, 0.0, 0.0)), f.x), mix(sh3(i + vec3(0.0, 1.0, 0.0)), sh3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y), mix(mix(sh3(i + vec3(0.0, 0.0, 1.0)), sh3(i + vec3(1.0, 0.0, 1.0)), f.x), mix(sh3(i + vec3(0.0, 1.0, 1.0)), sh3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }')
        .replace('#include <color_fragment>', '#include <color_fragment>\n{ float g = sn3(vLoc * 6.0) * 0.6 + sn3(vLoc * 17.0) * 0.4; diffuseColor.rgb *= 0.62 + 0.55 * g - step(0.8, sn3(vLoc * 31.0)) * 0.12; }')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec3 d = 0.5 - abs(vLoc); float lo = min(d.x, min(d.y, d.z)), hi = max(d.x, max(d.y, d.z)), mid = d.x + d.y + d.z - lo - hi;
            float edge = smoothstep(0.055, 0.0, mid);
            float run = pow(max(0.5 + 0.5 * sin((vLoc.x + vLoc.y) * 9.0 - uTime * 5.0), 0.0), 6.0);
            totalEmissiveRadiance += vec3(1.0, 0.72, 0.22) * edge * (0.55 + 1.6 * run); }`);
    };
    m.customProgramCacheKey = () => 'phproto';
    return m;
  }
  P.block = function (w, h, d, tone) {
    const m = new THREE.Mesh(geo('blk', () => jitter(new THREE.BoxGeometry(1, 1, 1, 3, 3, 2), 0.035)), mat('blkP' + tone + TH().stone2, () => protoStoneMat(tone)));
    m.scale.set(w, h, d); m.castShadow = qual() >= 1; m.receiveShadow = true;
    return m;
  };
  /* หอกเวกเตอร์ (ชี้ +Z) */
  P.lance = function (col) {
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(geo('lnShaft', () => { const x = new THREE.CylinderGeometry(0.035, 0.035, 2.0, 8); x.rotateX(Math.PI / 2); return x; }), stdM('lnSh', { color: '#e9edf5', metalness: 0.8, roughness: 0.25 }));
    const head = new THREE.Mesh(geo('lnHead', () => { const x = new THREE.OctahedronGeometry(1, 0); x.scale(0.16, 0.16, 0.6); x.translate(0, 0, 1.5); return x; }), crystalMat(col));
    const guard = new THREE.Mesh(geo('lnGuard', () => { const x = new THREE.TorusGeometry(0.12, 0.025, 6, 20); x.translate(0, 0, 0); return x; }), stdM('lnG', { color: '#ffd34f', metalness: 0.9, roughness: 0.2 }));
    guard.position.z = 0.85;
    const tail = new THREE.Mesh(geo('lnTail', () => { const x = new THREE.ConeGeometry(0.09, 0.3, 4); x.rotateX(-Math.PI / 2); x.translate(0, 0, -1.1); return x; }), crystalMat(col));
    g.add(shaft, head, guard, tail);
    g.traverse(o => { if (o.isMesh) o.castShadow = qual() >= 1; });
    return g;
  };
  /* อัญมณีลอย (เลขจำนวนเฉพาะ › คริติคอล) */
  /* แท่งน้ำแข็งงอกจากพื้นล้อมเป้า (แช่แข็ง) ค้าง hold วินาที แล้วแตกเป็นเกล็ด · o: {n, r, h, hold} */
  P.ice = function (c, o) {
    o = o || {};
    if (!root) return;
    const n = o.n || 7, cm = crystalMat('#bfefff'), g = geo('icePr', () => { const x = new THREE.OctahedronGeometry(1, 0); x.scale(0.32, 1, 0.32); x.translate(0, 0.6, 0); return x; });
    const parts = [];
    for (let k = 0; k < n; k++) {
      const a = k / n * 6.283 + Math.random() * 0.5, r = (o.r || 0.55) * rnd(0.7, 1.1), h = (o.h || 1.1) * rnd(0.6, 1.15);
      const m = new THREE.Mesh(g, cm); m.castShadow = qual() >= 1;
      m.position.set(c.x + Math.cos(a) * r, 0, c.z + Math.sin(a) * r);
      m.rotation.set(Math.sin(a) * 0.45, Math.random() * 6.283, -Math.cos(a) * 0.45, 'YXZ');
      m.scale.set(0.001, 0.001, 0.001); root.add(m); parts.push({ m, h, w: rnd(0.35, 0.55), d: k * 0.015 });
    }
    P.decal(c, { kind: 0, r: (o.r || 0.55) * 2.4, hot: 0.5, glow: '#bfefff', col: '#dff6ff', life: (o.hold || 1.1) + 1 });
    let t = 0; const hold = o.hold || 1.1;
    P.anim({
      update(dt) {
        t += dt;
        parts.forEach(p => { const k = Math.min(1, Math.max(0, (t - p.d) / 0.12)); const e = 1 - Math.pow(1 - k, 3); p.m.scale.set(p.w * e + 0.001, p.h * e + 0.001, p.w * e + 0.001); });
        if (t >= hold) {
          parts.forEach(p => { const wp = p.m.position.clone(); wp.y = p.h * 0.5; P.shards(wp, { n: 3, color: '#cfefff', size: 0.09, speed: 3.5 }); root.remove(p.m); });
          P.dust(c, { n: 3, size: 0.55, color: '#e8f8ff', light: 1, out: 1.2 });
          return false;
        }
        return true;
      }
    });
  };

  P.gem = function (col) {
    const m = new THREE.Mesh(geo('gem', () => { const x = new THREE.OctahedronGeometry(0.13, 0); x.scale(1, 1.6, 1); return x; }), crystalMat(col));
    m.castShadow = qual() >= 1;
    return m;
  };

  /* ---------- วงจรชีวิต ---------- */
  P.attach = function (sc) {
    initPools(); initDust();
    theme = (sc.userData && sc.userData.theme) || theme;
    if (root && root.parent) root.parent.remove(root);
    root = new THREE.Group(); root.name = 'phys'; sc.add(root);
    Object.values(pools).forEach(pl => root.add(pl.mesh));
    root.add(dust.mesh);
    decals.length = 0; spikes.length = 0;
    P.clear();
  };
  P.clear = function () {
    Object.values(pools).forEach(pl => { pl.bodies.forEach(b => { if (b.on) { b.on = false; _m.makeScale(0, 0, 0); pl.mesh.setMatrixAt(b.i, _m); } }); pl.dirty = true; });
    if (dust) dust.ps.forEach(q => q.on = false);
    decals.forEach(d => { d.life = 0; d.mesh.visible = false; });
    spikes.forEach(s => { s.on = false; s.m.visible = false; });
    kept.forEach(k => root && root.remove(k.obj)); loose.forEach(l => root && root.remove(l.obj));
    kept.length = 0; loose.length = 0; anims.length = 0;
  };
  P.update = function (dt) {
    if (!root) return;
    Object.values(pools).forEach(pl => updPool(pl, dt));
    updDust(dt); updDecals(dt); updSpikes(dt); updObjs(dt);
  };
  P.root = () => root;
  return P;
})();

/* ---- 45-vfx.js ---- */
/* ===== VFX: ประกายไฟ คลื่นกระแทก รอยฟัน กระสุน ห่าธนู ออร่า แสงตามอาวุธ ตัวเลขดาเมจ
   แสงเรือง (additive + bloom) ไม่มีเส้นขอบหนา · วัตถุจริงประกอบ (หิน ฝุ่น รอยร้าว ลูกธนู ฯลฯ) อยู่ใน Phys ===== */
const Vfx = (() => {
  const V = {};
  let scene = null, root = null, camera = null;
  const live = []; // {update(dt) › false = จบ}
  const MAXP = 2200;
  let pts = null, pPos, pCol, pSize, pAlpha, pData = [], pHead = 0;

  function makePoints() {
    const g = new THREE.BufferGeometry();
    pPos = new Float32Array(MAXP * 3); pCol = new Float32Array(MAXP * 3); pSize = new Float32Array(MAXP); pAlpha = new Float32Array(MAXP);
    g.setAttribute('position', new THREE.BufferAttribute(pPos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aCol', new THREE.BufferAttribute(pCol, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(pAlpha, 1).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uScale: { value: 1 } },
      vertexShader: `attribute vec3 aCol; attribute float aSize; attribute float aAlpha; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC = aCol; vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale * (300.0 / -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); float a = smoothstep(0.5, 0.0, r); a = a * a * (0.6 + 0.4 * smoothstep(0.25, 0.0, r) * 2.0); gl_FragColor = vec4(vC * a * vA, a * vA); }`
    });
    pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5;
    for (let i = 0; i < MAXP; i++) pData.push({ life: 0 });
  }

  V.attach = function (sc, cam) {
    if (!pts) makePoints();
    scene = sc; camera = cam; Phys.cam = cam;
    if (root && root.parent) root.parent.remove(root);
    root = new THREE.Group(); root.name = 'vfx'; sc.add(root); root.add(pts);
    live.length = 0; pData.forEach(p => p.life = 0);
    Phys.attach(sc);
  };
  V.camera = (c) => { camera = c; Phys.cam = c; };

  /* ---------- อนุภาค ---------- */
  const tmpC = new THREE.Color(), UPV = new THREE.Vector3(0, 1, 0);
  V.spark = function (pos, vel, col, size, life, grav, drag) {
    const i = pHead; pHead = (pHead + 1) % MAXP;
    const p = pData[i];
    p.x = pos.x; p.y = pos.y; p.z = pos.z; p.vx = vel.x; p.vy = vel.y; p.vz = vel.z;
    tmpC.set(col); p.r = tmpC.r * 2.2; p.g = tmpC.g * 2.2; p.b = tmpC.b * 2.2;
    p.size = size; p.life = life; p.max = life; p.grav = grav || 0; p.drag = drag == null ? 1.6 : drag;
  };
  V.burst = function (pos, o) {
    o = o || {};
    const n = o.n || 24, sp = o.speed || 5, col = o.color || '#38e8ff', col2 = o.color2 || col;
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, b = (Math.random() - (o.up ? 0.1 : 0.5)) * Math.PI * (o.flat ? 0.15 : 0.9);
      const s = sp * (0.35 + Math.random() * 0.75);
      V.spark(pos, { x: Math.cos(a) * Math.cos(b) * s, y: Math.sin(b) * s + (o.up || 0), z: Math.sin(a) * Math.cos(b) * s },
        Math.random() < 0.5 ? col : col2, (o.size || 0.28) * (0.5 + Math.random()), (o.life || 0.55) * (0.6 + Math.random() * 0.6), o.grav == null ? 6 : o.grav, o.drag);
    }
  };
  function updParticles(dt) {
    for (let i = 0; i < MAXP; i++) {
      const p = pData[i];
      if (p.life <= 0) { pAlpha[i] = 0; continue; }
      p.life -= dt;
      const dr = Math.exp(-p.drag * dt);
      p.vx *= dr; p.vy = p.vy * dr - p.grav * dt; p.vz *= dr;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.02) { p.y = 0.02; p.vy *= -0.3; }
      const k = Math.max(0, p.life / p.max);
      pPos[i * 3] = p.x; pPos[i * 3 + 1] = p.y; pPos[i * 3 + 2] = p.z;
      pCol[i * 3] = p.r; pCol[i * 3 + 1] = p.g; pCol[i * 3 + 2] = p.b;
      pSize[i] = p.size * (0.4 + k * 0.6); pAlpha[i] = Math.min(1, k * 1.6);
    }
    const g = pts.geometry;
    g.attributes.position.needsUpdate = g.attributes.aCol.needsUpdate = g.attributes.aSize.needsUpdate = g.attributes.aAlpha.needsUpdate = true;
  }

  /* ---------- วัสดุแสงไล่จาง ---------- */
  function fadeMat(hex, k, opts) {
    return new THREE.ShaderMaterial(Object.assign({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(hex).multiplyScalar(k || 2.5) }, uA: { value: 1 }, uT: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; uniform float uT; varying vec2 vUv;
        void main(){ float edge = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.6, vUv.y); float sweep = smoothstep(uT - 0.6, uT, vUv.x) * step(vUv.x, uT + 0.02);
          float a = edge * sweep * uA; gl_FragColor = vec4(uC * a, a); }`
    }, opts || {}));
  }

  /* รอยฟันโค้ง: ring segment รอบตัวผู้โจมตี หมุนตามทิศหน้า */
  V.slash = function (origin, yaw, o) {
    o = o || {};
    const r = o.radius || 1.4, w = o.width || 0.55, arc = o.arc || 2.3;
    const g = new THREE.RingGeometry(r - w, r, 40, 1, -arc / 2, arc);
    // uv ของ RingGeometry: ทำใหม่ให้ x = ตามแนวโค้ง y = ตามรัศมี
    const pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); const a = Math.atan2(y, x); const rr = Math.hypot(x, y); uv.setXY(i, (a + arc / 2) / arc, (rr - (r - w)) / w); }
    const m = fadeMat(o.color || '#bff6ff', o.k || 3.2);
    const mesh = new THREE.Mesh(g, m);
    mesh.position.copy(origin); mesh.position.y += o.y != null ? o.y : 1.0;
    mesh.rotation.order = 'YXZ'; mesh.rotation.y = yaw - Math.PI / 2; mesh.rotation.x = -Math.PI / 2 + (o.tilt || 0.25); mesh.rotation.z = o.roll || 0;
    if (o.flip) mesh.scale.x = -1;
    root.add(mesh);
    let t = 0; const dur = o.dur || 0.22;
    live.push({ update(dt) { t += dt; const k = t / dur; m.uniforms.uT.value = Math.min(1.2, k * 1.4); m.uniforms.uA.value = k < 0.6 ? 1 : Math.max(0, 1 - (k - 0.6) / 0.6); mesh.scale.setScalar(1 + k * 0.12); if (o.flip) mesh.scale.x *= -1; if (k > 1.25) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };

  /* คลื่นกระแทกบนพื้น */
  /* o.dark = สีเข้มด้านนอกของวง (ผสม premultiplied เห็นชัดบนพื้นหินสว่าง) ขอบในสว่าง · วงสีขาวล้วนให้วาบสั้นไม่ค้างเป็นแผ่นขาว */
  V.ring = function (pos, o) {
    o = o || {};
    const white = /^#f{6}$/i.test(o.color || '');
    const dark = o.dark || (white ? null : RING_DARK[(o.color || '').toLowerCase()]);
    let g, m;
    if (dark) {
      g = new THREE.RingGeometry(0.62, 1, 72);
      m = new THREE.ShaderMaterial(Object.assign({
        side: THREE.DoubleSide,
        uniforms: { uC: { value: new THREE.Color(o.color || '#38e8ff').multiplyScalar(Math.min(2.2, o.k || 2)) }, uD: { value: new THREE.Color(dark) }, uA: { value: 1 } },
        vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uA; varying vec2 vP;
          void main(){ float x = clamp((length(vP) - 0.62) / 0.38, 0.0, 1.0);
            float I = smoothstep(0.0, 0.16, x) * smoothstep(1.0, 0.5, x) * uA;
            vec3 c = mix(uC, uD, smoothstep(0.12, 0.62, x));
            gl_FragColor = vec4(c * I, I * 0.78); }`
      }, PREMUL));
    } else {
      g = new THREE.RingGeometry(0.85, 1, 64);
      m = new THREE.MeshBasicMaterial({ color: new THREE.Color(o.color || '#38e8ff').multiplyScalar(white ? Math.min(1.3, o.k || 3) : (o.k || 3)), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    }
    const mesh = new THREE.Mesh(g, m); mesh.rotation.x = -Math.PI / 2; mesh.position.copy(pos); mesh.position.y = (o.y || 0.06); mesh.renderOrder = 2;
    root.add(mesh);
    let t = 0; const dur = white ? Math.min(0.2, o.dur || 0.5) : (o.dur || 0.5), R = o.radius || 3;
    live.push({ update(dt) { t += dt; const k = t / dur; const e = 1 - Math.pow(1 - Math.min(1, k), 3); mesh.scale.setScalar(0.2 + e * R); const a = Math.max(0, 1 - k); if (m.uniforms) m.uniforms.uA.value = a; else m.opacity = a; if (k >= 1) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };
  /* สีเข้มคู่ของสีสกิลที่ใช้บ่อย (ขอบนอกวงคลื่น) */
  const RING_DARK = { '#9fe8ff': '#1f7fd1', '#4fb8ff': '#1b4fa8', '#5ef2d6': '#0f8f86', '#a77bff': '#4b1fa8', '#6dff8e': '#1f9a4a', '#ff8a3a': '#9a2a08', '#ffd34f': '#a86400', '#ffc93a': '#a86400', '#d42cff': '#5a0f7a', '#38e8ff': '#0b5f9a', '#ff4fb8': '#8a1f6b', '#ff2e63': '#7a0f2a', '#4fc3ff': '#1b2f8f', '#ffab2e': '#9a4a00', '#5dff7a': '#1f8a3a' };

  /* ลำแสงตั้งจากพื้น (สกิล/อัลติ/ฟื้นพลัง) */
  V.pillar = function (pos, o) {
    o = o || {};
    const h = o.h || 6, rad = o.r || 0.7;
    const g = new THREE.CylinderGeometry(rad, rad * 1.25, h, 28, 1, true); g.translate(0, h / 2, 0);
    const col = new THREE.Color(o.color || '#ffd34f');
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: col.clone().multiplyScalar(1.8) }, uD: { value: new THREE.Color(o.dark || RING_DARK[(o.color || '').toLowerCase()] || col.clone().multiplyScalar(0.4)) }, uA: { value: 1 }, uTime: Mats.time, uSeed: { value: Math.random() * 40 } },
      // เสาแสงนุ่ม: กลางเสาสว่าง ขอบจางตามมุมมอง ริ้วแสงไหลขึ้นจาก noise (ไม่มีลายเส้นประ) · clamp ทุกฐานของ pow กันค่า NaN ที่ขอบบน
      vertexShader: `varying vec2 vUv; varying float vF; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uA; uniform float uTime; uniform float uSeed; varying vec2 vUv; varying float vF;` + NOISE + `
        void main(){ float y = clamp(vUv.y, 0.0, 1.0), an = vUv.x * 6.2832;
          float prof = smoothstep(0.0, 0.12, y) * pow(1.0 - y, 1.25);
          float face = pow(clamp(vF, 0.0, 1.0), 1.4);
          float str = n3(vec3(cos(an) * 1.7 + uSeed, sin(an) * 1.7, y * 2.8 - uTime * 2.6));
          float I = prof * face * (0.4 + 0.8 * smoothstep(0.3, 0.85, str)) * uA;
          vec3 c = mix(uD, uC, smoothstep(0.1, 0.5, I)) + smoothstep(0.5, 0.95, I) * 0.7;
          gl_FragColor = vec4(c * I, I * 0.6); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.position.copy(pos); mesh.position.y = 0; root.add(mesh);
    let t = 0; const dur = o.dur || 0.8;
    live.push({ update(dt) { t += dt; const k = t / dur; mesh.scale.set(1 + k * 0.4, Math.min(1, k * 5), 1 + k * 0.4); m.uniforms.uA.value = Math.max(0, 1 - k); mesh.rotation.y += dt * 2; if (k >= 1) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };

  /* ลำแสงหนา (เลเซอร์บอส): ท่อแสงจากจุดยิงถึงปลาย แกนสว่างขาว ขอบจางตามมุมมอง ริ้วแสงไหลตามลำ พองออกเร็วแล้วหดหาย (ไม่มีเส้นขอบ)
     o: {color, dark, r รัศมีลำ, dur} */
  V.beam = function (from, to, o) {
    o = o || {};
    const L = from.distanceTo(to), rad = o.r || 0.45;
    if (L < 0.05) return;
    const g = new THREE.CylinderGeometry(rad, rad, L, 24, 1, true); g.translate(0, L / 2, 0); g.rotateX(Math.PI / 2);
    const col = new THREE.Color(o.color || '#38e8ff');
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: col.clone().multiplyScalar(1.8) }, uD: { value: new THREE.Color(o.dark || col.clone().multiplyScalar(0.4)) }, uA: { value: 1 }, uL: { value: L }, uTime: Mats.time, uSeed: { value: Math.random() * 40 } },
      vertexShader: `varying vec2 vUv; varying float vF; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vF = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uA; uniform float uL; uniform float uTime; uniform float uSeed; varying vec2 vUv; varying float vF;` + NOISE + `
        void main(){ float y = clamp(vUv.y, 0.0, 1.0), an = vUv.x * 6.2832;
          float prof = smoothstep(0.0, 0.03, y) * (1.0 - smoothstep(0.82, 1.0, y));
          float face = clamp(vF, 0.0, 1.0);
          float str = n3(vec3(cos(an) * 1.4 + uSeed, sin(an) * 1.4, y * uL * 0.35 - uTime * 9.0));
          float I = prof * (0.3 + 0.7 * pow(face, 1.2)) * (0.55 + 0.6 * smoothstep(0.3, 0.85, str)) * uA;
          vec3 c = mix(uD, uC, smoothstep(0.1, 0.5, I)) + pow(face, 5.0) * 0.9 * uA;
          gl_FragColor = vec4(c * I, I * 0.72); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.position.copy(from); mesh.lookAt(to); mesh.renderOrder = 7; mesh.frustumCulled = false; root.add(mesh);
    let t = 0; const dur = o.dur || 0.5;
    live.push({ update(dt) { t += dt; const k = t / dur;
      const w = k < 0.15 ? 0.35 + k / 0.15 * 0.9 : 1.25 * Math.max(0, 1 - (k - 0.15) / 0.85) + 0.05;
      mesh.scale.set(w, w, 1); m.uniforms.uA.value = Math.max(0, 1 - Math.max(0, k - 0.3) / 0.7);
      if (k >= 1) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };

  /* โดมกันโจมตี (block / if_shield) ติดตัวฮีโร่ */
  V.bubble = function (parent, o) {
    o = o || {};
    const g = new THREE.IcosahedronGeometry(o.r || 1.05, 2);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uC: { value: new THREE.Color(o.color || '#38e8ff').multiplyScalar(1.8) }, uA: { value: 0 }, uTime: Mats.time },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float f = pow(max(1.0 - abs(dot(vN, vV)), 0.0), 2.2); float hex = step(0.92, fract(vP.y * 9.0 + uTime)) * 0.4; float a = (f + hex * f) * uA; gl_FragColor = vec4(uC * a, a); }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.position.y = o.y || 0.9; parent.add(mesh);
    return { mesh, set(v) { m.uniforms.uA.value = v; mesh.visible = v > 0.01; }, dispose() { parent.remove(mesh); g.dispose(); m.dispose(); } };
  };

  /* ---------- ไฟจริงจาก noise (ใช้ร่วมหลายสกิล) ----------
     ผสมแบบ premultiplied: สีเข้มบังพื้นได้ (เห็นชัดบนพื้นหินสว่าง) + แกนสว่างบวกแสงให้ bloom */
  const NOISE = `
    float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(h3(i), h3(i + vec3(1.0, 0.0, 0.0)), f.x), mix(h3(i + vec3(0.0, 1.0, 0.0)), h3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
                 mix(mix(h3(i + vec3(0.0, 0.0, 1.0)), h3(i + vec3(1.0, 0.0, 1.0)), f.x), mix(h3(i + vec3(0.0, 1.0, 1.0)), h3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }
    float fbm3(vec3 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * n3(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return v; }
    float fbm2o(vec3 p){ return n3(p) * 0.66 + n3(p * 2.1 + vec3(4.1, 1.3, 7.7)) * 0.34; }
    vec3 fireRamp(float I){
      vec3 c = mix(vec3(0.5, 0.04, 0.02), vec3(0.98, 0.22, 0.03), smoothstep(0.03, 0.36, I));
      c = mix(c, vec3(1.0, 0.5, 0.06), smoothstep(0.36, 0.7, I));
      c = mix(c, vec3(1.0, 0.84, 0.42), smoothstep(0.8, 0.99, I));
      return c * (1.0 + smoothstep(0.6, 1.0, I) * 0.75); }`;
  const PREMUL = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  V.NOISE = NOISE; V.PREMUL = PREMUL;

  /* กำแพงไฟวงกลม (ไฟร์วอลล์): เปลวไฟ 2 ชั้นไหวขึ้นและวนรอบตัว + พื้นวงไฟร้อน + ตารางหกเหลี่ยมไฟร์วอลล์สแกนเป็นคลื่น
     คืน {grp, set(grow, alpha), dispose()} · grow 0..1.3 = ความสูงเปลว (ลุกพรึ่บ/มอดลง) */
  const _fwP = new THREE.Vector3();
  V.fireWall = function (R) {
    const grp = new THREE.Group();
    const H = 1.7;
    const wallMat = (seed, spin, front) => new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uTime: Mats.time, uGrow: { value: 0 }, uA: { value: 1 }, uSeed: { value: seed }, uSpin: { value: spin }, uFront: { value: front }, uCam: { value: new THREE.Vector2(0, 1) } },
      vertexShader: `varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: NOISE + `
        uniform float uTime, uGrow, uA, uSeed, uSpin, uFront; uniform vec2 uCam; varying vec2 vUv; varying vec3 vP;
        void main(){
          float y = vUv.y;
          float near = smoothstep(0.2, 0.85, dot(normalize(vP.xz + vec2(1e-4)), uCam));   // ฝั่งที่ใกล้กล้อง: เปลวเตี้ยและบางลง ไม่บังศัตรู
          float ang = atan(vP.z, vP.x) + uTime * uSpin;
          vec2 cs = vec2(cos(ang), sin(ang));
          vec3 q = vec3(cs * 3.4, y * 1.5 - uTime * 1.9) + uSeed;
          float f = fbm3(q) * 0.8 + fbm2o(vec3(cs * 7.0, y * 3.2 - uTime * 3.1) + uSeed) * 0.4;
          float tall = 0.55 + 0.75 * n3(vec3(cs * 2.6, uTime * 0.9 + uSeed));   // ลิ้นไฟสูงต่ำไม่เท่ากัน
          float hgt = y / max(uGrow * tall * mix(1.0, 0.42, near), 0.001);
          float x = max(0.0, f * 1.7 - hgt * 1.3 - 0.16);
          float lick = n3(vec3(cs * 19.0, y * 3.5 - uTime * 4.2 + uSeed));   // ริ้วเปลวแนวตั้งละเอียด ไม่ให้โคนไฟเป็นแผ่นเรียบ
          float I = (1.0 - exp(-x * 1.9)) * (0.55 + 0.6 * lick) * smoothstep(0.0, 0.1, y);
          if (I < 0.02) discard;
          float a = smoothstep(0.02, 0.38, I) * uA * (gl_FrontFacing ? uFront : 1.0) * mix(1.0, 0.6, near);
          vec3 c = fireRamp(I);
          gl_FragColor = vec4(c * a, a * 0.92);
        }`
    }, PREMUL));
    const gWall = new THREE.CylinderGeometry(R * 1.1, R, H, 96, 1, true); gWall.translate(0, H / 2, 0);
    const gInner = new THREE.CylinderGeometry(R * 0.98, R * 0.9, H * 0.8, 96, 1, true); gInner.translate(0, H * 0.4, 0);
    const outer = new THREE.Mesh(gWall, wallMat(0, 0.55, 0.3)), inner = new THREE.Mesh(gInner, wallMat(13.7, -0.8, 0.22));
    outer.renderOrder = 6; inner.renderOrder = 5;
    // พื้น: แถบไฟร้อนใต้กำแพง + รัศมีไหม้ + ตารางหกเหลี่ยมสว่างเป็นคลื่นวิ่งออก (ไม่มีเส้นขอบหนา ใช้ไล่สีในช่อง)
    const S = R + 1.3, gFloor = new THREE.PlaneGeometry(S * 2, S * 2); gFloor.rotateX(-Math.PI / 2);
    const floorMat = new THREE.ShaderMaterial(Object.assign({
      uniforms: { uTime: Mats.time, uA: { value: 0 }, uR: { value: R }, uK: { value: 0 } },
      vertexShader: `varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: NOISE + `
        uniform float uTime, uA, uR, uK; varying vec2 vP;
        float hexD(vec2 p){ p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
        void main(){
          float r = length(vP), Rk = uR * uK;
          float n = n3(vec3(vP * 1.3, uTime * 0.8));
          float db = (r - Rk) / (0.28 + n * 0.12), dh = (r - Rk) / 0.7;
          float band = exp(-db * db);
          float halo = exp(-dh * dh) * 0.5;
          vec2 s = vec2(1.0, 1.7320508), hp = vP * 1.7;
          vec2 a = mod(hp, s) - s * 0.5, b = mod(hp - s * 0.5, s) - s * 0.5, gv = dot(a, a) < dot(b, b) ? a : b;
          vec2 id = hp - gv; float e = 0.5 - hexD(gv);
          float cid = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
          float wave = pow(max(0.5 + 0.5 * sin(r * 2.6 - uTime * 6.0), 0.0), 5.0);
          float inside = smoothstep(Rk + 0.05, Rk - 0.6, r) * smoothstep(0.35, 1.3, r);
          float fill = smoothstep(0.0, 0.5, e) * (0.25 + 0.75 * wave) * (0.55 + 0.45 * sin(uTime * 4.0 + cid * 6.283));
          float seam = smoothstep(0.07, 0.0, e) * (0.35 + 0.65 * wave);
          float hex = inside * (fill * 0.22 + seam * 0.7);
          vec3 hot = vec3(1.0, 0.45, 0.08) * band * 1.6 + vec3(1.0, 0.36, 0.04) * hex * 1.5 + vec3(1.0, 0.8, 0.4) * band * band * 0.9;
          float cov = clamp(band * 0.6 + halo * 0.22, 0.0, 1.0) * uA, hc = clamp(hex, 0.0, 1.0) * 0.45 * uA;
          vec3 col = mix(vec3(0.28, 0.04, 0.02), vec3(0.85, 0.22, 0.04), band) * cov + vec3(1.0, 0.42, 0.06) * hc + hot * uA * 0.5;
          cov = clamp(cov + hc, 0.0, 1.0);
          gl_FragColor = vec4(col, cov);
        }`
    }, PREMUL));
    const floor = new THREE.Mesh(gFloor, floorMat); floor.position.y = 0.025; floor.renderOrder = 3;
    grp.add(floor, inner, outer);
    return {
      grp,
      set(grow, alpha, spread) {
        if (camera) { grp.getWorldPosition(_fwP); const c = outer.material.uniforms.uCam.value.set(camera.position.x - _fwP.x, camera.position.z - _fwP.z); if (c.lengthSq() > 1e-6) c.normalize(); inner.material.uniforms.uCam.value.copy(c); }
        outer.material.uniforms.uGrow.value = grow; inner.material.uniforms.uGrow.value = grow * 0.9;
        outer.material.uniforms.uA.value = inner.material.uniforms.uA.value = alpha;
        floorMat.uniforms.uA.value = alpha; floorMat.uniforms.uK.value = spread;
        const sp = Math.max(0.05, spread); outer.scale.set(sp, 1, sp); inner.scale.set(sp, 1, sp);
      },
      dispose() { grp.parent && grp.parent.remove(grp); [gWall, gInner, gFloor].forEach(g => g.dispose()); [outer.material, inner.material, floorMat].forEach(m => m.dispose()); }
    };
  };

  /* โดมรังผึ้งพลังงาน (If Shield): ช่องหกเหลี่ยมประกอบตัวจากล่างขึ้นบน ขอบช่องเป็นแสงบาง ๆ (ไม่ใช่เส้นทึบ)
     แถบสแกนวิ่งขึ้น ช่องสุ่มประกาย สว่างวาบทั้งโดมเมื่อสะท้อน · คืน {mesh, set(k ประกอบ 0..1, alpha), hit(), dispose()} */
  V.hexDome = function (parent, o) {
    o = o || {};
    const R = o.r || 1.2, g = new THREE.SphereGeometry(R, 48, 28);
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(o.color || '#ffc93a') }, uA: { value: 1 }, uK: { value: 0 }, uFlash: { value: 0 }, uTime: Mats.time },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP; varying vec2 vUv;
        void main(){ vUv = uv; vP = position / ${R.toFixed(3)}; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uA, uK, uFlash, uTime; varying vec3 vN; varying vec3 vV; varying vec3 vP; varying vec2 vUv;
        float hexD(vec2 p){ p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
        void main(){
          float fres = pow(max(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0), 2.2);
          vec2 hp = vec2(vUv.x * 24.0, vUv.y * 13.0);
          vec2 s = vec2(1.0, 1.7320508), a = mod(hp, s) - s * 0.5, b = mod(hp - s * 0.5, s) - s * 0.5, gv = dot(a, a) < dot(b, b) ? a : b;
          vec2 id = hp - gv; float e = 0.5 - hexD(gv);
          float cid = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
          float h = vP.y * 0.5 + 0.5;
          float appear = smoothstep(0.0, 0.1, uK * 1.5 - h - cid * 0.35);
          float seam = smoothstep(0.075, 0.0, e), fill = smoothstep(0.02, 0.4, e);
          float scan = pow(max(0.5 + 0.5 * sin(vP.y * 7.0 - uTime * 4.5), 0.0), 10.0);
          float tw = smoothstep(0.9, 1.0, fract(cid * 7.13 + uTime * 0.7));
          float al = ((fres * 0.75 + 0.1) * (fill * 0.32 + seam) + scan * (seam * 0.7 + fill * 0.12) + tw * fill * 0.3) * appear;
          al += uFlash * (seam * 0.7 + fill * 0.12 + fres * 0.25);
          al = clamp(al, 0.0, 1.0) * uA * smoothstep(-0.12, 0.05, vP.y * ${R.toFixed(3)} + 0.85);
          vec3 c = uC * (0.9 + seam * 1.1 + uFlash * seam * 1.2 + scan * 0.5);
          gl_FragColor = vec4(c * al, al * 0.55);
        }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 6; parent.add(mesh);
    let flash = 0;
    return {
      mesh,
      set(k, a) { m.uniforms.uK.value = k; m.uniforms.uA.value = a; },
      hit() { flash = 1; },
      tick(dt) { flash = Math.max(0, flash - dt * 3.5); m.uniforms.uFlash.value = flash; },
      dispose() { parent.remove(mesh); g.dispose(); m.dispose(); }
    };
  };

  /* ฟื้นพลัง: วงแสงเขียวนุ่มบนพื้น + เกลียวละอองแสงลอยขึ้นรอบตัว + เสาแสงนุ่ม (ไม่เป็นกล่อง) */
  V.heal = function (pos, o) {
    o = o || {};
    const col = o.color || '#6dff8e';
    V.pillar(pos, { color: col, h: 3.2, r: 0.75, dur: 0.9 });
    V.ring(pos, { color: col, radius: 1.9, dur: 0.55, k: 1.8 });
    const p = new THREE.Vector3();
    for (let k = 0; k < 26; k++) {
      const a = k / 26 * 6.283 * 2, r = 0.55 + (k % 3) * 0.12;
      p.set(pos.x + Math.cos(a) * r, 0.1 + k * 0.03, pos.z + Math.sin(a) * r);
      V.spark(p, { x: -Math.sin(a) * 1.1, y: 1.6 + Math.random() * 1.4, z: Math.cos(a) * 1.1 }, k % 4 ? col : '#eaffd6', 0.16 + Math.random() * 0.1, 0.9 + Math.random() * 0.5, -0.4, 0.9);
    }
  };

  /* หางแสงตามวัตถุ (ลูกธนู ขวานขว้าง ลูกเวท): ริบบอนหันหากล้องเสมอ หัวสว่างแกนขาว หางจางนุ่ม ไม่มีขอบแข็ง
     o: {color, width, n จุด, fade วินาทีหลังหยุด} · คืน {push(pos), stop(), alive} ต้องเรียก push ทุกเฟรม (อัปเดตใน live เอง) */
  V.ribbon = function (o) {
    o = o || {};
    const N = o.n || 16, Wd = o.width || 0.22;
    const g = new THREE.BufferGeometry(), pos = new Float32Array(N * 2 * 3), uv = new Float32Array(N * 2 * 2), idx = [];
    for (let i = 0; i < N; i++) { uv.set([i / (N - 1), 0, i / (N - 1), 1], i * 4); if (i < N - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(o.color || '#38e8ff') }, uD: { value: o.dark ? new THREE.Color(o.dark) : new THREE.Color(o.color || '#38e8ff').multiplyScalar(0.42) }, uA: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uA; varying vec2 vUv;
        void main(){ float along = pow(clamp(1.0 - vUv.x, 0.0, 1.0), 1.4); float across = 1.0 - pow(min(abs(vUv.y * 2.0 - 1.0), 1.0), 1.6);
          float core = pow(max(across, 0.0), 6.0) * smoothstep(0.4, 1.0, 1.0 - vUv.x);
          float a = along * across * uA;
          vec3 c = mix(mix(uD, uC * 1.6, smoothstep(0.05, 0.6, across)), vec3(1.6), core);
          gl_FragColor = vec4(c * a, a * 0.78); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 7; root.add(mesh);
    const hist = []; let stopT = -1; const side = new THREE.Vector3(), seg = new THREE.Vector3(), view = new THREE.Vector3(), flat = new THREE.Vector3();
    const api = { alive: true, push(p) { if (hist.length && hist[0].distanceToSquared(p) < 1e-4) { hist[0].copy(p); return; } hist.unshift(p.clone()); if (hist.length > N) hist.pop(); }, stop() { if (stopT < 0) stopT = 0; } }; // ตำแหน่งซ้ำ (วัตถุหยุด/เฟรมเวลาหยุด) ไม่เพิ่มจุด กันริบบอนพับเป็นเส้น
    live.push({
      update(dt) {
        if (stopT >= 0) { stopT += dt; hist.push(hist[hist.length - 1]); hist.shift(); m.uniforms.uA.value = Math.max(0, 1 - stopT / (o.fade || 0.22)); if (stopT > (o.fade || 0.22)) { root.remove(mesh); g.dispose(); m.dispose(); api.alive = false; return false; } }
        if (hist.length < 2) return true;
        for (let i = 0; i < N; i++) {
          const p = hist[Math.min(i, hist.length - 1)], q = hist[Math.min(i + 1, hist.length - 1)], pr = hist[Math.max(0, Math.min(i, hist.length - 1) - 1)];
          seg.subVectors(pr, q); if (seg.lengthSq() < 1e-6) seg.set(0, 0, 1);
          if (camera) view.subVectors(camera.position, p); else view.set(0, 1, 0);
          /* หันหากล้อง แต่ถ้าแนวบินเกือบขนานกับสายตา (ยิงพุ่งออกจากกล้อง) ให้ค่อย ๆ วางแบนกับพื้น จะยังเห็นเป็นแถบจากด้านหลัง */
          seg.normalize(); view.normalize();
          side.crossVectors(seg, view); const sl = side.length();
          flat.crossVectors(seg, UPV); const fl = flat.length();
          if (sl > 1e-4) side.divideScalar(sl);
          if (fl > 1e-4) { flat.divideScalar(fl); if (side.dot(flat) < 0) flat.negate(); const w = Math.min(1, Math.max(0, (0.6 - sl) / 0.45)); side.lerp(flat, w).normalize(); }
          side.multiplyScalar(Wd * (1 - i / N * 0.5));
          pos.set([p.x + side.x, p.y + side.y, p.z + side.z, p.x - side.x, p.y - side.y, p.z - side.z], i * 6);
        }
        g.attributes.position.needsUpdate = true;
        return true;
      }
    });
    return api;
  };
  /* เส้นแสงพุ่ง (ท่าพุ่ง/วาร์ป): แถบแสงจากจุดเริ่มถึงจุดหยุด จางหายเร็ว */
  /* o: {color, dark, width, dur, rev หัวสว่างอยู่ที่จุดเริ่ม, jit สั่นข้างแบบสายฟ้า (เมตร)} */
  V.streak = function (from, to, o) {
    o = o || {};
    const n = o.jit ? 14 : 10;
    const r = V.ribbon({ color: o.color, dark: o.dark, width: o.width || 0.32, n: n + 1, fade: o.dur || 0.3 });
    const a = o.rev ? to : from, b = o.rev ? from : to, d = new THREE.Vector3().subVectors(b, a), sd = new THREE.Vector3(-d.z, 0, d.x).normalize();
    for (let i = 0; i <= n; i++) {
      const p = new THREE.Vector3().lerpVectors(a, b, i / n);
      if (o.jit && i > 0 && i < n) { p.addScaledVector(sd, (Math.random() - 0.5) * 2 * o.jit); p.y += (Math.random() - 0.5) * o.jit; }
      r.push(p);
    }
    r.stop();
  };

  /* ---------- วงเตือนบนพื้น (เห็นก่อนโดน หลบได้) ----------
     พื้นวงนุ่มสีเข้ม + แสงเติมจากกลางออกขอบตามเวลานับถอยหลัง ขอบเป็นประกายแสงวิ่ง (ไม่ใช่เส้นทึบ) ครบเวลาแล้ววาบหาย
     o: {r, dur, color, dark, hold (วินาทีค้างหลังครบ)} · คืน {pos, end()} */
  V.tele = function (pos, o) {
    o = o || {};
    const R = o.r || 3, col = new THREE.Color(o.color || '#ff8a3a');
    const g = new THREE.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2);
    const m = new THREE.ShaderMaterial(Object.assign({
      uniforms: { uC: { value: col.clone().multiplyScalar(1.7) }, uD: { value: new THREE.Color(o.dark || RING_DARK[(o.color || '').toLowerCase()] || col.clone().multiplyScalar(0.38)) }, uK: { value: 0 }, uA: { value: 0 }, uF: { value: 0 }, uTime: Mats.time },
      vertexShader: `varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uK; uniform float uA; uniform float uF; uniform float uTime; varying vec2 vP;
        void main(){ float r = length(vP); if (r > 1.0) discard; float an = atan(vP.y, vP.x);
          float body = smoothstep(1.0, 0.9, r) * (0.14 + 0.14 * r);
          float fill = smoothstep(uK, uK - 0.05, r) * (0.08 + 0.16 * r);
          float de = (r - 0.955) / 0.03, edge = exp(-de * de);
          float sp = pow(max(0.5 + 0.5 * sin(an * 12.0 - uTime * 9.0), 0.0), 5.0) + pow(max(0.5 + 0.5 * sin(an * 7.0 + uTime * 6.0), 0.0), 8.0) * 0.6;
          float df = (r - uK) / 0.04, front = exp(-df * df) * step(0.03, uK) * (1.0 - step(0.999, uK));
          float I = (body + fill + edge * (0.12 + 0.95 * sp) + front * 0.7 + uF * smoothstep(1.0, 0.2, r) * 0.6) * uA;
          vec3 c = mix(uD, uC, clamp(edge * sp + front + fill * 1.2 + uF, 0.0, 1.0));
          gl_FragColor = vec4(c * I, min(1.0, I) * 0.8); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.position.set(pos.x, 0.03, pos.z); mesh.scale.set(R, 1, R); mesh.renderOrder = 2; root.add(mesh);
    let t = 0, out = -1; const dur = o.dur || 0.6, hold = o.hold || 0;
    const api = { pos: mesh.position, end() { if (out < 0) out = 0; } };
    live.push({ update(dt) {
      t += dt; const u = m.uniforms;
      if (out < 0) { u.uA.value = Math.min(1, t / 0.1); u.uK.value = Math.min(1, t / dur); if (t >= dur + hold) out = 0; return true; }
      out += dt; u.uK.value = 1; u.uF.value = Math.max(0, 1 - out / 0.12); u.uA.value = Math.max(0, 1 - out / 0.22);
      if (out > 0.22) { root.remove(mesh); g.dispose(); m.dispose(); return false; }
      return true;
    } });
    return api;
  };
  /* แนวเตือนยาวบนพื้น (ธนูทะลวง): แถบนุ่มเติมแสงจากต้นถึงปลาย ประกายวิ่งตามขอบ · คืน {set(from, dir), fire(), end()} */
  V.lane = function (from, dir, o) {
    o = o || {};
    const L = o.len || 18, W = o.w || 1.4, col = new THREE.Color(o.color || '#ffc93a');
    const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); g.translate(0, 0, 0.5);
    const m = new THREE.ShaderMaterial(Object.assign({
      uniforms: { uC: { value: col.clone().multiplyScalar(1.8) }, uD: { value: new THREE.Color(o.dark || RING_DARK[(o.color || '').toLowerCase()] || col.clone().multiplyScalar(0.38)) }, uK: { value: 0 }, uA: { value: 0 }, uF: { value: 0 }, uTime: Mats.time, uL: { value: L } },
      vertexShader: `varying vec2 vP; void main(){ vP = vec2(position.x * 2.0, position.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform float uK; uniform float uA; uniform float uF; uniform float uTime; uniform float uL; varying vec2 vP;
        void main(){ float ax = abs(vP.x), x = vP.y;
          float ends = smoothstep(0.0, 0.03, x) * smoothstep(1.0, 0.86, x);
          float body = smoothstep(1.0, 0.6, ax) * ends;
          float fill = smoothstep(uK, uK - 0.04, x);
          float core = exp(-ax * ax / 0.05);
          float de = (ax - 0.88) / 0.08, edge = exp(-de * de);
          float sp = pow(max(0.5 + 0.5 * sin(x * uL * 1.4 - uTime * 16.0), 0.0), 6.0);
          float I = (body * (0.2 + 0.25 * fill) + core * fill * ends * (0.35 + uF * 1.4) + edge * sp * ends * 0.9) * uA;
          vec3 c = mix(uD, uC, clamp(core * fill + edge * sp + uF, 0.0, 1.0));
          gl_FragColor = vec4(c * I, min(1.0, I) * 0.8); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.scale.set(W, 1, L); mesh.renderOrder = 2; root.add(mesh);
    const set = (p, d) => { mesh.position.set(p.x, 0.035, p.z); mesh.rotation.y = Math.atan2(d.x, d.z); };
    set(from, dir);
    let t = 0, out = -1; const dur = o.dur || 0.5;
    live.push({ update(dt) {
      t += dt; const u = m.uniforms;
      if (out < 0) { u.uA.value = Math.min(1, t / 0.08); u.uK.value = Math.min(1, t / dur); return true; }
      out += dt; u.uK.value = 1; u.uF.value = Math.max(0, 1 - out / 0.25); u.uA.value = Math.max(0, 1 - out / 0.45);
      if (out > 0.45) { root.remove(mesh); g.dispose(); m.dispose(); return false; }
      return true;
    } });
    return { set, fire() { if (out < 0) out = 0; }, end() { if (out < 0) out = 0.2; } };
  };
  /* จานหมุนเกลียว (หลุมดำ/พายุหมุน): แขนเกลียวจาก noise ไล่สีเข้ม › สว่าง ขอบในเรือง ไม่มีเส้นขอบ
     o: {r, inner (0..1 สัดส่วนรูใน), color, dark, hot, spin, twist, alpha} · คืน {mesh, set(alpha), dispose()} (mesh วางเองได้) */
  V.swirl = function (o) {
    o = o || {};
    const col = new THREE.Color(o.color || '#9b5cff');
    const g = new THREE.PlaneGeometry(2, 2);
    const m = new THREE.ShaderMaterial(Object.assign({
      side: THREE.DoubleSide,
      uniforms: { uC: { value: col.clone().multiplyScalar(1.5) }, uD: { value: new THREE.Color(o.dark || '#1c0838') }, uH: { value: new THREE.Color(o.hot || '#ffd6ff').multiplyScalar(1.6) }, uA: { value: 0 }, uIn: { value: o.inner == null ? 0.35 : o.inner }, uSpin: { value: o.spin || 3 }, uTw: { value: o.twist || 2.2 }, uTime: Mats.time, uSeed: { value: Math.random() * 30 } },
      vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform vec3 uD; uniform vec3 uH; uniform float uA; uniform float uIn; uniform float uSpin; uniform float uTw; uniform float uTime; uniform float uSeed; varying vec2 vP;` + NOISE + `
        void main(){ float r = length(vP); if (r > 1.0) discard; float an = atan(vP.y, vP.x);
          float sp = an + log(r + 0.04) * uTw - uTime * uSpin;
          float n = fbm2o(vec3(cos(sp) * 1.8 + uSeed, sin(sp) * 1.8, r * 2.5 - uTime * 0.4));
          float band = smoothstep(uIn * 0.8, uIn * 1.15, r) * smoothstep(1.0, 0.5, r);
          float arms = smoothstep(0.38, 0.78, n);
          float dl = (r - uIn * 1.08) / 0.07, lip = exp(-dl * dl);
          float I = (band * (0.28 + 0.85 * arms) + lip * 0.9) * uA;
          vec3 c = mix(uD, uC, smoothstep(0.15, 0.75, arms * band)) + uH * lip;
          gl_FragColor = vec4(c * I, min(1.0, I) * 0.85); }`
    }, PREMUL));
    const mesh = new THREE.Mesh(g, m); mesh.scale.setScalar(o.r || 2); mesh.renderOrder = 3;
    return { mesh, set(a) { m.uniforms.uA.value = (o.alpha || 1) * a; }, dispose() { mesh.parent && mesh.parent.remove(mesh); g.dispose(); m.dispose(); } };
  };

  /* ---------- กระสุน: เป็นวัตถุจริง (ลูกธนู คริสตัล ลูกบาศก์ข้อมูล หัวกระสุน อุกกาบาต) มีแสงประกอบเล็กน้อย ---------- */
  /* opts: {from, to(Vector3|fn), speed, color, size, homing, onHit(pos), arc, kind:'orb'|'arrow'|'packet'|'bullet'|'meteor', maxT, ground} */
  V.shoot = function (o) {
    const grp = new THREE.Group(); grp.position.copy(o.from);
    const col = o.color || '#38e8ff';
    const pj = Phys.proj(o.kind || 'orb', col, o.size || 0.16);
    grp.add(pj.obj);
    root.add(grp);
    const vel = new THREE.Vector3(); const tgt = new THREE.Vector3();
    const prevP = new THREE.Vector3().copy(o.from), segL = new THREE.Line3(), segC = new THREE.Vector3();
    const getT = () => typeof o.to === 'function' ? o.to() : o.to;
    const getHit = o.hitTo || getT; // จุดตรวจโดน (ตัวเป้าจริง) แยกจากจุดเล็งได้ ลูกที่เล็งพลาดจะบินเลยไป
    tgt.copy(getT()); vel.subVectors(tgt, o.from).normalize().multiplyScalar(o.speed || 16);
    if (o.arc) vel.y += o.arc;
    let t = 0;
    const rb = o.trail ? V.ribbon({ color: o.trail === true ? col : o.trail, width: o.trailW || 0.16, n: o.trailN || 14 }) : null;
    if (rb) rb.push(grp.position);
    live.push({
      update(dt) {
        t += dt;
        if (o.homing) { tgt.copy(getT()); const want = tgt.clone().sub(grp.position).normalize().multiplyScalar(o.speed || 14); vel.lerp(want, Math.min(1, dt * (o.homing || 4))); }
        if (o.grav) vel.y -= o.grav * dt;
        prevP.copy(grp.position);
        grp.position.addScaledVector(vel, dt);
        if (pj.align) grp.lookAt(grp.position.clone().add(vel)); // หัวชี้ตามทางบิน
        if (rb) rb.push(grp.position);
        pj.tick && pj.tick(grp, vel, dt);
        if (Math.random() < pj.spark) V.spark(grp.position, { x: (Math.random() - 0.5) * 0.6, y: (Math.random() - 0.5) * 0.6, z: (Math.random() - 0.5) * 0.6 }, pj.sparkCol || col, pj.sparkSize || 0.2, 0.28, 0, 2);
        // ระยะจากเป้าถึงช่วงทางที่บินผ่านเฟรมนี้ (ลูกเร็วหรือเฟรมตกก็ไม่ทะลุผ่านเป้า)
        const hp = getHit(); segL.set(prevP, grp.position); segL.closestPointToPoint(hp, true, segC);
        const d = segC.distanceTo(hp);
        const hit = d < (o.hitR || 0.6) || (o.ground && grp.position.y <= 0.1);
        if (hit || t > (o.maxT || 2.2)) {
          const p = grp.position.clone();
          if (hit && o.onHit) o.onHit(p.clone());
          if (hit && pj.hit) pj.hit(p, vel, !!o.ground);
          if (hit && o.ground && pj.keep) { grp.position.y = 0.22 * pj.obj.scale.x; Phys.stick(grp, { life: o.stay || 2.2 }); }
          else root.remove(grp);
          if (rb) rb.stop();
          return false;
        }
        return true;
      }
    });
  };

  /* ---------- ออร่าและแสงตามอาวุธ ---------- */
  V.aura = function (hero, id) {
    const a = Catalog.auras.find(x => x.id === id); if (!a || !a.color) return null;
    let acc = 0; const p = new THREE.Vector3();
    const obj = {
      update(dt) {
        acc += dt * 26;
        while (acc > 1) {
          acc--;
          hero.root.getWorldPosition(p);
          const ang = Math.random() * 6.283, r = 0.35 + Math.random() * 0.35;
          p.x += Math.cos(ang) * r; p.z += Math.sin(ang) * r; p.y += Math.random() * 0.4;
          const up = id === 'flame' ? 2.6 : id === 'void' ? 0.6 : 1.4;
          V.spark(p, { x: (Math.random() - 0.5) * 0.3, y: up * (0.5 + Math.random() * 0.6), z: (Math.random() - 0.5) * 0.3 }, a.color, id === 'star' ? 0.12 : 0.17, 0.9 + Math.random() * 0.5, id === 'frost' ? 0.6 : -0.3, 0.6);
        }
        return true;
      }
    };
    return obj;
  };

  /* ริบบอนแสงตามปลายอาวุธ (เปิดระหว่างฟัน) */
  V.trail = function (hero, hex) {
    const N = 18;
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 2 * 3), uv = new Float32Array(N * 2 * 2), idx = [];
    for (let i = 0; i < N; i++) { uv[i * 4] = i / (N - 1); uv[i * 4 + 1] = 0; uv[i * 4 + 2] = i / (N - 1); uv[i * 4 + 3] = 1; if (i < N - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(hex || '#38e8ff').multiplyScalar(2.6) }, uA: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; varying vec2 vUv; void main(){ float a = pow(clamp(1.0 - vUv.x, 0.0, 1.0), 1.4) * smoothstep(0.0, 0.5, vUv.y) * uA; gl_FragColor = vec4(uC * a, a); }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; root.add(mesh);
    const hist = []; const a = new THREE.Vector3(), b = new THREE.Vector3();
    let on = 0;
    return {
      set(v) { on = v; },
      update() {
        if (!hero.tip || !hero.tip.parent) return true;
        hero.tip.parent.getWorldPosition(a); hero.tip.getWorldPosition(b);
        a.lerp(b, 0.25);
        hist.unshift([a.clone(), b.clone()]); if (hist.length > N) hist.pop();
        for (let i = 0; i < N; i++) { const h = hist[Math.min(i, hist.length - 1)]; pos.set([h[0].x, h[0].y, h[0].z, h[1].x, h[1].y, h[1].z], i * 6); }
        g.attributes.position.needsUpdate = true;
        m.uniforms.uA.value += ((on ? 1 : 0) - m.uniforms.uA.value) * 0.35;
        return true;
      },
      dispose() { root.remove(mesh); g.dispose(); m.dispose(); }
    };
  };

  /* ---------- ตัวเลขดาเมจ (DOM) ---------- */
  const layer = () => document.getElementById('fx-layer');
  const pv = new THREE.Vector3();
  V.num = function (pos, text, cls) {
    if (!camera) return;
    const el = document.createElement('div'); el.className = 'dmg ' + (cls || ''); el.textContent = text;
    layer().appendChild(el);
    const base = pos.clone(); const dx = (Math.random() - 0.5) * 50; let t = 0;
    live.push({
      update(dt) {
        t += dt;
        pv.copy(base); pv.y += t * 0.9; pv.project(camera);
        const x = (pv.x * 0.5 + 0.5) * innerWidth + dx * t, y = (-pv.y * 0.5 + 0.5) * innerHeight;
        const s = t < 0.12 ? 0.6 + t / 0.12 * 0.8 : Math.max(1, 1.4 - (t - 0.12) * 2);
        el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${s})`;
        el.style.opacity = String(Math.max(0, 1 - Math.max(0, t - 0.6) / 0.4));
        if (t > 1.0 || pv.z > 1) { el.remove(); return false; }
        return true;
      }
    });
  };

  /* ป้ายตัดฉาก (คัตอิน) และป้ายกลางจอ */
  /* ป้ายท่าไม้ตาย: แถบเฉียงสีประจำท่า (--uc) ไอคอนท่า + ชื่อ + คำอธิบาย แสงกวาดผ่านหนึ่งครั้ง และแสงเรืองขอบจอสั้น ๆ (ไม่มีลายเส้น) */
  V.cutin = function (title, sub, color, icon) {
    const el = document.createElement('div'); el.className = 'cutin';
    if (color) el.style.setProperty('--uc', color);
    const ic = icon && typeof SKILL_ICONS !== 'undefined' && SKILL_ICONS.has(icon) ? `<img class="cic" src="assets/skill-icons/${icon}.webp" alt="">` : '';
    el.innerHTML = `<div class="sw"></div>${ic}<div class="tx">${esc(title)}<small>${esc(sub || '')}</small></div>`;
    const edge = document.createElement('div'); edge.className = 'cutin-edge'; if (color) edge.style.setProperty('--uc', color);
    document.body.appendChild(edge); document.body.appendChild(el);
    setTimeout(() => el.remove(), 1250); setTimeout(() => edge.remove(), 600);
  };
  /* ตัวเลขนับถอยหลังกลางจอ: ตัวเลขไล่สี + วงแสงนุ่มขยายออก + ประกายแสงวิ่งออกรอบตัว (ไม่มีเส้นขอบ) · n = 0 แสดงข้อความเริ่ม */
  V.count = function (n, text) {
    document.querySelectorAll('.cnt').forEach(e => e.remove());
    const el = document.createElement('div'); el.className = 'cnt' + (n ? ' n' + n : ' go');
    let sp = ''; const N = n ? 10 : 18;
    for (let i = 0; i < N; i++) sp += `<i style="--a:${Math.round(i / N * 360 + (n * 17) % 36)}deg;--d:${(30 + (i * 37 % 20))}vmin;--s:${6 + (i * 13 % 7)}px"></i>`;
    el.innerHTML = `<span class="gl"></span>${n ? '' : '<span class="bd"></span>'}${sp}<b>${esc(n ? String(n) : (text || 'FIGHT!'))}</b>`;
    document.body.appendChild(el); setTimeout(() => el.remove(), n ? 780 : 1300);
  };
  V.banner = function (text, cls) {
    const el = document.createElement('div'); el.className = 'banner ' + (cls || ''); el.textContent = text;
    document.body.appendChild(el); setTimeout(() => el.remove(), 1450);
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  /* เอฟเฟกต์ตอนโดน แยกตามสายอาวุธ (22 ธ.ค. 69 ผู้ใช้สั่ง "effect หลากหลายขึ้น"): ดาบโล่ = รอยฟันเฉียง · ดาบคู่ = รอยกรีดไขว้ ·
     อาวุธหนัก = คลื่นกระแทก + สะเก็ดพุ่งขึ้น · ธนู = เส้นแสงทะลุเป้า · เวท = สุ่ม 3 แบบ (เสาแสง วงเวท ประกายดูดเข้า) · คริติคอล = แฉกดาว
     o: {style, color, dir (ทิศจากคนตีไปเป้า), crit, heavy} */
  V.hitFx = function (at, o) {
    o = o || {};
    const c = o.color || '#38e8ff', st = o.style || 'blade', big = !!(o.crit || o.heavy);
    const dir = (o.dir ? o.dir.clone() : new THREE.Vector3(0, 0, 1)).setY(0); if (dir.lengthSq() < 1e-4) dir.set(0, 0, 1); dir.normalize();
    const side = new THREE.Vector3(-dir.z, 0, dir.x);
    const P = (a, b, u) => new THREE.Vector3(at.x + side.x * a + dir.x * (u || 0), at.y + b, at.z + side.z * a + dir.z * (u || 0));
    const pick = (Math.random() * 3) | 0;
    if (st === 'dual') {
      const n = big ? 3 : 2;
      for (let i = 0; i < n; i++) { const a = (Math.random() - 0.5) * 0.5, L = 0.5 + Math.random() * 0.3, s = i % 2 ? 1 : -1; V.streak(P(-L * s, L * (0.6 + a)), P(L * s, -L * (0.6 - a)), { color: i === 1 ? '#ffffff' : c, width: 0.12, dur: 0.16 }); }
      V.burst(at, { n: 8, color: c, color2: '#ffffff', speed: 7, size: 0.16, life: 0.3 });
    } else if (st === 'great') {
      V.ring(at, { color: c, radius: big ? 2.2 : 1.5, dur: 0.32, k: 2.2 });
      V.streak(P(0, 0.9), P(0, -0.7), { color: '#ffffff', width: 0.26, dur: 0.18 });
      V.burst(at, { n: big ? 22 : 12, color: c, color2: '#ffe9b0', speed: 6, up: 3, size: 0.3 });
    } else if (st === 'ranged') {
      V.streak(P(0, 0, -0.9), P(0, 0, 1.3), { color: c, width: 0.1, dur: 0.2 });
      V.burst(at, { n: 9, color: c, color2: '#ffffff', speed: 4, flat: true, grav: 0, size: 0.18, life: 0.35 });
    } else if (st === 'magic') {
      if (pick === 0) V.pillar(at, { color: c, h: big ? 3.4 : 2.4, r: 0.3, dur: 0.32 });
      else if (pick === 1) { V.ring(at, { color: c, radius: 1.3, dur: 0.3, k: 2 }); V.burst(at, { n: 10, color: c, color2: '#ffffff', speed: 3, up: 3.5, grav: -2, size: 0.22, life: 0.6 }); }
      else for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + Math.random() * 0.4, r = 1.3; const p = new THREE.Vector3(at.x + Math.cos(a) * r, at.y + (Math.random() - 0.5) * 1.2, at.z + Math.sin(a) * r); V.spark(p, { x: (at.x - p.x) * 5, y: (at.y - p.y) * 5, z: (at.z - p.z) * 5 }, i % 2 ? c : '#ffffff', 0.24, 0.26, 0, 0); }
      V.burst(at, { n: 8, color: c, color2: '#ffffff', speed: 5, size: 0.2 });
    } else {
      const s = Math.random() < 0.5 ? 1 : -1, L = big ? 0.95 : 0.7;
      V.streak(P(-L * s, L * 0.7), P(L * s, -L * 0.7), { color: c, width: big ? 0.2 : 0.14, dur: 0.18 });
      V.burst(at, { n: big ? 18 : 10, color: c, color2: '#ffffff', speed: 5, size: 0.24 });
    }
    if (o.crit) {
      [[1, 0], [0, 1], [0.7, 0.7], [-0.7, 0.7]].forEach(([a, b]) => V.streak(P(-a * 0.9, -b * 0.9), P(a * 0.9, b * 0.9), { color: '#fff6c0', width: 0.08, dur: 0.22 }));
      V.burst(at, { n: 14, color: '#ffd34f', color2: '#ffffff', speed: 8, size: 0.22 });
    }
  };
  /* ล้มคู่ต่อสู้: เสาแสงสีของคนล้ม + วงคลื่นสองชั้น */
  V.koFx = function (pos, color) {
    V.pillar(pos, { color: color, h: 5, r: 0.55, dur: 0.55 });
    V.ring(pos, { color: color, radius: 3, dur: 0.5, k: 2.4 }); V.ring(pos, { color: '#ffffff', radius: 1.8, dur: 0.35, k: 2 });
  };
  /* ตัวนับคอมโบของผู้เล่น (ตีโดนต่อเนื่อง) โผล่กลางขวาจอ ครบ 10 20 30 มีป้ายชม */
  V.combo = function (n) {
    let el = document.getElementById('combo');
    if (!(n >= 3)) { if (el) el.classList.remove('on'); return; }
    if (!el) { el = document.createElement('div'); el.id = 'combo'; el.className = 'combo'; el.innerHTML = '<b></b><small>HIT</small>'; (document.getElementById('ui') || document.body).appendChild(el); }
    el.querySelector('b').textContent = n; el.classList.toggle('hot', n >= 10); el.classList.add('on'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  };
  V.esc = esc;

  V.add = (o) => live.push(o);
  V.clear = function () { live.length = 0; pData.forEach(p => p.life = 0); const l = layer(); if (l) l.innerHTML = ''; Phys.clear(); };
  V.update = function (dt, raw) {
    if (!root) return;
    for (let i = live.length - 1; i >= 0; i--) { let keep = true; try { keep = live[i].update(dt, raw); } catch (e) { console.error(e); keep = false; } if (keep === false) live.splice(i, 1); }
    updParticles(dt);
    Phys.update(dt);
  };
  return V;
})();

/* ---- 50-api.js ---- */
/* ===== Api: คุยกับเซิร์ฟเวอร์กลาง (Apps Script) ตาม API.md
   โหมดผู้เยี่ยมชม: ทดลองเล่นได้โดยไม่ต้องเข้าสู่ระบบ ข้อมูลเก็บในเครื่องนี้เท่านั้น ไม่ขึ้นอันดับ ===== */
const Api = (() => {
  const A = {};
  const URL_ = (ArenaCfg && ArenaCfg.url) || '';
  let token = null;
  A.guest = false;
  /* โหมดครูเล่นเกม (7 ธ.ค. 2569 ผู้ใช้: 'ทำให้userครู สามารถเล่นได้ด้วย เงินไม่จำกัด')
     ครูที่เข้าสู่ระบบแล้วกด "เล่นเกม" ในหน้าครู › ใช้ตัวจำลองในเครื่อง (ไม่ขึ้นอันดับนักเรียน) แต้ม TP ไม่จำกัด สกิลปลดล็อกครบ */
  A.teacherPlay = false; A.playLevel = null;
  A.online = () => !!URL_;

  async function call(fn, args, tries) {
    if (A.guest) return Local.call(fn, args || {});
    if (!URL_) throw new Error('ยังไม่ได้ตั้งค่าเซิร์ฟเวอร์ของเกม ลองเล่นแบบผู้เยี่ยมชมได้');
    let res;
    try {
      res = await fetch(URL_, { method: 'POST', body: JSON.stringify({ fn, args: args || {}, token }), redirect: 'follow' });
    } catch (e) {
      if ((tries || 0) < 2) { await new Promise(r => setTimeout(r, 700 * ((tries || 0) + 1))); return call(fn, args, (tries || 0) + 1); }
      throw new Error('ต่อเซิร์ฟเวอร์ไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่');
    }
    let j;
    try { j = await res.json(); } catch (e) { throw new Error('เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง ลองใหม่อีกครั้ง'); }
    if (!j.ok) { const err = new Error(j.error || 'เกิดข้อผิดพลาด'); if (/หมดเวลาเข้าใช้งาน/.test(j.error || '')) { A.logout(); err.relogin = true; } throw err; }
    return j.data;
  }
  A.call = call;
  A.setToken = (t) => { token = t; if (t) A.setMember(null, false, true); try { t ? sessionStorage.setItem('arena_tok', t) : sessionStorage.removeItem('arena_tok'); } catch (e) { } };
  A.restore = () => { try { token = sessionStorage.getItem('arena_tok'); } catch (e) { } return token; };
  A.logout = () => { A.setToken(null); A.setMember(null); A.guest = false; A.teacherPlay = false; };

  /* ---------- สมาชิกภายนอก (คนนอกโรงเรียนสมัครเอง) ----------
     เครื่องเก็บเฉพาะโทเค็นที่มีวันหมดอายุจากเซิร์ฟเวอร์ ไม่เก็บรหัสผ่าน
     เลือก "จำฉันไว้" = เก็บใน localStorage (อยู่ได้ 30 วัน) ไม่เลือก = sessionStorage (ปิดแท็บแล้วหาย) */
  A.member = false;
  const MK = 'arena_mtok';
  const tokExp = (t) => { const m = /^m1\.[a-z0-9]+\.\d+\.(\d+)\.[a-f0-9]+$/.exec(t || ''); return m ? +m[1] : 0; };
  // keepToken: เปลี่ยนไปใช้บัญชีอื่น (นักเรียน/ครู) ล้างแค่โทเค็นสมาชิก ไม่แตะโทเค็นที่เพิ่งตั้ง
  A.setMember = (t, remember, keepToken) => {
    try { localStorage.removeItem(MK); sessionStorage.removeItem(MK); if (t) (remember ? localStorage : sessionStorage).setItem(MK, t); } catch (e) { }
    if (t) { token = t; A.guest = false; A.teacherPlay = false; } else if (A.member && !keepToken) token = null;
    A.member = !!t;
  };
  A.remembered = () => { try { return !!localStorage.getItem(MK); } catch (e) { return false; } };
  /* เปิดเกมใหม่: ใช้โทเค็นที่ยังไม่หมดอายุ (หมดแล้วลบทิ้ง) */
  A.memberRestore = () => {
    let t = null; try { t = sessionStorage.getItem(MK) || localStorage.getItem(MK); } catch (e) { }
    if (t && tokExp(t) > Date.now() + 60000) { token = t; A.member = true; return true; }
    if (t) A.setMember(null);
    return false;
  };
  // ต่อเซิร์ฟเวอร์ไม่ได้ตอนเปิดเกม: ปล่อยโทเค็นไว้ในเครื่อง (ครั้งหน้าเข้าได้ต่อ) แต่หน้านี้ไม่ใช้
  A.memberPause = () => { token = null; A.member = false; };
  /* ข้อมูลโหมดทดลองเล่นในเครื่อง (ย้ายเข้าบัญชีตอนสมัครได้) มีเฉพาะเมื่อเคยสร้างฮีโร่แล้ว */
  const GK = 'techno_arena_guest_v2';
  A.guestData = () => { try { const g = JSON.parse(localStorage.getItem(GK) || 'null'); return g && g.starter ? g : null; } catch (e) { return null; } };
  A.clearGuest = () => { try { localStorage.removeItem(GK); } catch (e) { } };
  A.raidState = async (id) => {
    const r = await fetch(URL_ + (URL_.includes('?') ? '&' : '?') + 'fn=raidState&id=' + encodeURIComponent(id));
    const j = await r.json(); if (!j.ok) throw new Error(j.error); return j.data;
  };

  /* ---------- โหมดผู้เยี่ยมชม (จำลองฝั่งเซิร์ฟเวอร์อย่างย่อ) ---------- */
  const Local = (() => {
    const L = {};
    // ครูกับผู้เยี่ยมชมเก็บฮีโร่แยกกันคนละช่อง
    const KEY = () => A.teacherPlay ? 'techno_arena_teacher_v1' : 'techno_arena_guest_v2';
    const TP_INF = 999999;
    const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || null; } catch (e) { return null; } };
    const save = (s) => { try { localStorage.setItem(KEY(), JSON.stringify(s)); } catch (e) { } };
    function state() {
      let s = load();
      if (!s) { s = { heroName: A.teacherPlay ? 'ครูเทคโน' : 'ผู้มาเยือน', look: null, skills: [], owned: { part: [] }, forge: {}, spent: 0, bonus: 0, rating: 1000, wins: 0, losses: 0, starter: null, weekPts: 0 }; save(s); }
      return s;
    }
    /* EXP ต่อสู้ (โหมดเก็บเลเวลด้วยกัน) กติกาเดียวกับเซิร์ฟเวอร์: บวกเข้าเลเวลฮีโร่อย่างเดียว ไม่เพิ่มแต้ม TP มีเพดานต่อรอบและต่อวัน */
    const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const bx = (s) => ({ bxp: Math.max(0, s.bxp | 0), today: s.bxpDate === today() ? Math.max(0, s.bxpToday | 0) : 0 });
    function grindPlan(bxp, td, a) {
      const G = Catalog.grind, stages = Math.max(0, Math.min(200, a.stages | 0)), quiz = Math.max(0, Math.min(200, a.quiz | 0));
      let most = quiz * G.quiz; for (let k = 1; k <= stages; k++) most += G.stageBase + G.stageStep * k;
      const want = Math.min(Math.max(0, a.xp | 0), most, G.runMax), gain = Math.max(0, Math.min(want, G.dayMax - td));
      return { gain, bxp: bxp + gain, today: td + gain, dayMax: G.dayMax };
    }
    /* XP ตัวอย่าง: ชุดเดียวกับ XP เริ่มต้นของสมาชิก (catalog.json "starter" เซิร์ฟเวอร์ใช้ชุดเดียวกัน)
       ครู: ทุกกลุ่มวิชา 600 XP (เกิน 500) เพื่อปลดล็อกสกิลครบทุกตัว */
    function xp() {
      const by = {}; let total = 0;
      (Catalog.starter || []).forEach(c => { const v = A.teacherPlay ? 600 : c.xp; by[c.code] = { title: 'ตัวอย่าง ' + c.title, family: c.family, xp: v, chapters: [] }; total += v; });
      return { total, byCourse: by };
    }
    function fullOwned(s) {
      const o = { part: s.owned.part.slice() };
      [['weapon', Catalog.weapons], ['offhand', Catalog.offhands], ['dye', Catalog.dyes], ['finish', Catalog.finishes], ['aura', Catalog.auras], ['trail', Catalog.trails]].forEach(([k, list]) => {
        const mine = s.owned[k] || []; o[k] = list.filter(x => !x.price || mine.includes(x.id)).map(x => x.id);
      });
      // grant = "ชนิด:รหัส" ของรุ่นเก่าที่มีแล้วได้ชิ้นนี้ไปด้วย (คนที่เคยซื้อมีดมือรองได้ดาบคู่ชิ้นที่สอง)
      Catalog.weapons.forEach(w => { if (!w.grant || o.weapon.includes(w.id)) return; const [gk, gid] = w.grant.split(':'); if ((s.owned[gk] || []).includes(gid)) o.weapon.push(w.id); });
      return o;
    }
    function unlocked(x) {
      const fam = {}; Object.values(x.byCourse).forEach(c => { fam[c.family] = (fam[c.family] || 0) + c.xp; });
      return Catalog.skills.filter(sk => (sk.family === 'GEN' ? x.total : (fam[sk.family] || 0)) >= sk.unlock).map(sk => sk.id);
    }
    function league(r) { let l = Catalog.leagues[0]; Catalog.leagues.forEach(x => { if (r >= x.min) l = x; }); return l.id; }
    function me() {
      const s = state(), x = xp(), B = bx(s), lvl = Math.min(Catalog.level.max, Math.floor(Math.sqrt((x.total + B.bxp) / Catalog.level.div)) + 1), t = A.teacherPlay;
      return { key: t ? 'teacher' : 'guest', name: t ? 'ครู' : 'ผู้เยี่ยมชม', level: (t && A.playLevel) || 'ม.1', room: t ? 'โหมดครู' : 'ทดลองเล่น', number: 0, year: '', xp: x, lvl, bxp: B.bxp, bxpUse: B.bxp, grind: { today: B.today, dayMax: Catalog.grind.dayMax },
        tp: t ? TP_INF : x.total + s.bonus - s.spent, spent: s.spent, bonus: s.bonus, tpInf: t, teacherPlay: t,
        hero: { heroName: s.heroName, look: s.look, skills: s.skills, owned: fullOwned(s), forge: s.forge, starter: s.starter }, unlocked: unlocked(x), power: 100 + lvl * 8,
        duel: { rating: s.rating, league: league(s.rating), wins: s.wins, losses: s.losses, today: 0, perDay: Catalog.duel.perDay, weekPts: s.weekPts }, guest: true };
    }
    const fail = (m) => { throw new Error(m); };
    L.call = async function (fn, a) {
      await new Promise(r => setTimeout(r, 120));
      const s = state();
      if (fn === 'me') return me();
      if (fn === 'saveHero') {
        if (a.heroName) { const n = String(a.heroName).trim(); if (n.length < 2 || n.length > 16) fail('ชื่อฮีโร่ต้องยาว 2 ถึง 16 ตัวอักษร'); s.heroName = n; }
        if (a.skills) s.skills = a.skills.slice(0, 3);
        if (a.look) {
          const l = Models.normLook(a.look);
          if (!s.starter) { s.starter = l.base; const c = Catalog.chars.find(x => x.id === l.base); c.parts.forEach(p => s.owned.part.push(l.base + ':' + p)); }
          s.look = l;
        }
        save(s); return me();
      }
      if (fn === 'buy') {
        const full = fullOwned(s); let price = 0;
        if (a.kind === 'part') { const [id, slot] = a.id.includes(':') ? a.id.split(':') : [a.id, a.slot]; if ((Catalog.chars.find(x => x.id === id) || {}).fixed) fail('ชุดของตัวละครนี้เป็นชุดตายตัว ซื้อแยกชิ้นไม่ได้'); if (full.part.includes(id + ':' + slot)) fail('มีชิ้นส่วนนี้แล้ว ซื้อซ้ำไม่ได้'); price = Catalog.partPrice[slot]; if (me().tp < price) fail('แต้ม TP ไม่พอ'); s.owned.part.push(id + ':' + slot); }
        else if (a.kind === 'forge') { const lv = s.forge[a.id] || 0; if (lv >= Catalog.forge.max) fail('ตีบวกอาวุธนี้ถึงขั้นสูงสุดแล้ว'); price = Catalog.forge.price[lv]; if (me().tp < price) fail('แต้ม TP ไม่พอ'); s.forge[a.id] = lv + 1; }
        else { const list = { weapon: Catalog.weapons, offhand: Catalog.offhands, dye: Catalog.dyes, finish: Catalog.finishes, aura: Catalog.auras, trail: Catalog.trails }[a.kind]; const it = list && list.find(x => x.id === a.id); if (!it) fail('ไม่พบของชิ้นนี้ในร้าน'); if (full[a.kind].includes(it.id)) fail('มีของชิ้นนี้แล้ว ซื้อซ้ำไม่ได้'); price = it.price; if (me().tp < price) fail('แต้ม TP ไม่พอ'); (s.owned[a.kind] = s.owned[a.kind] || []).push(it.id); }
        if (!A.teacherPlay) s.spent += price; save(s); return me();
      }
      if (fn === 'opponents') return { list: Bots.list(me()) };
      if (fn === 'duel') {
        const K = Catalog.duel.k, opp = Bots.list(me()).find(o => o.id === a.opp) || { rating: 1000 };
        const exp = 1 / (1 + Math.pow(10, (opp.rating - s.rating) / 400)); const d = Math.round(K * ((a.win ? 1 : 0) - exp));
        s.rating += d; a.win ? s.wins++ : s.losses++; const tp = a.win ? Catalog.duel.tpWin : Catalog.duel.tpLose; s.bonus += tp; s.weekPts += a.win ? Catalog.duel.weekWin : Catalog.duel.weekLose; save(s);
        return { counted: true, ratingDelta: d, rating: s.rating, tpGain: tp, weekPts: s.weekPts, today: 0 };
      }
      if (fn === 'ranks') { const m = me(); const rows = Bots.list(m).map(b => ({ heroName: b.heroName, room: b.room, lvl: b.lvl, rating: b.rating, league: b.league, weekPts: Math.max(0, Math.round((b.rating - 950) / 12)), xp: b.lvl * b.lvl * 25 })); rows.push({ heroName: s.heroName, room: A.teacherPlay ? 'โหมดครู' : 'ทดลองเล่น', lvl: m.lvl, rating: s.rating, league: m.duel.league, weekPts: s.weekPts, xp: m.xp.total, me: true }); rows.sort((x, y) => y.weekPts - x.weekPts || y.rating - x.rating); rows.forEach((r, i) => r.rank = i + 1); return { rows, mine: rows.find(r => r.me) }; }
      if (fn === 'raidCurrent') return null;
      if (fn === 'grind') {
        const B = bx(s), p = grindPlan(B.bxp, B.today, a);
        s.bxp = p.bxp; s.bxpToday = p.today; s.bxpDate = today(); save(s);
        return { gain: p.gain, bxp: p.bxp, today: p.today, dayMax: p.dayMax, lvl: me().lvl };
      }
      fail('ฟังก์ชันนี้ใช้ได้เมื่อเข้าสู่ระบบด้วยบัญชีนักเรียน');
    };
    L.reset = () => { try { localStorage.removeItem(KEY()); } catch (e) { } };
    return L;
  })();
  A.resetGuest = () => Local.reset();
  return A;
})();

/* ===== Bots: คู่ซ้อม/ร่างเงาตัวอย่าง (ใช้ในโหมดซ้อมและโหมดผู้เยี่ยมชม) สร้างจากเมล็ดสุ่มคงที่ ===== */
const Bots = (() => {
  const B = {};
  const NAMES = ['ByteNinja', 'ดาบไบนารี', 'Pixel Rider', 'ลูปไม่รู้จบ', 'Firewall', 'ควอนตัมเกิร์ล', 'Debug Hero', 'แสงเลเซอร์', 'Null Pointer', 'Sigma Blade', 'เมฆข้อมูล', 'Kernel Ace'];
  function rnd(seed) { let x = seed; return () => (x = (x * 16807) % 2147483647) / 2147483647; }
  B.look = function (seed) {
    const r = rnd(seed * 97 + 13);
    const ch = Catalog.chars; const b = ch[Math.floor(r() * ch.length)];
    const mixable = ch.filter(c => !c.fixed), same = mixable.filter(c => !!c.male === !!b.male);
    const pick = (slot, pool) => { const p = pool.filter(c => c.parts.includes(slot)); return p.length ? p[Math.floor(r() * p.length)].id : 'none'; };
    const top = r() < 0.6 ? b.id : pick('top', same);
    const dyes = Catalog.dyes.filter(d => d.hex);
    const w = Catalog.weapons[Math.floor(r() * Catalog.weapons.length)];
    const offs = Catalog.offhands.filter(o => o.id !== 'none' && !o.dual); // มีดมือรองรุ่นเก่าไม่ใช้แล้ว (สายดาบคู่มีอาวุธของตัวเอง)
    return { base: b.id, hair: r() < 0.5 ? b.id : pick('hair', mixable), top, bottom: pick('bottom', same), shoes: pick('shoes', same), acc: r() < 0.5 ? pick('acc', same) : 'none',
      dye: { top: r() < 0.4 ? dyes[Math.floor(r() * dyes.length)].id : 'none', hair: r() < 0.25 ? dyes[Math.floor(r() * dyes.length)].id : 'none' },
      finish: Catalog.finishes[Math.floor(r() * r() * Catalog.finishes.length)].id, aura: r() < 0.35 ? Catalog.auras[1 + Math.floor(r() * (Catalog.auras.length - 1))].id : 'none',
      trail: Catalog.trails[Math.floor(r() * Catalog.trails.length)].id, weapon: w.id, offhand: w.hand === 'both' ? 'none' : offs[Math.floor(r() * offs.length)].id };
  };
  B.list = function (me) {
    const out = [];
    for (let i = 0; i < 8; i++) {
      const lvl = Math.max(1, (me ? me.lvl : 3) + (i % 5) - 2), rating = 960 + i * 22 + (i % 3) * 9;
      let l = Catalog.leagues[0]; Catalog.leagues.forEach(x => { if (rating >= x.min) l = x; });
      out.push({ id: 'bot' + i, heroName: NAMES[i], room: 'ร่างเงาฝึกซ้อม', lvl, rating, league: l.id, look: B.look(i + 1), skills: Catalog.skills.filter((s, k) => (k + i) % 4 === 0).slice(0, 2).map(s => s.id), power: 100 + lvl * 8, bot: true });
    }
    return out;
  };
  return B;
})();

/* ---- 55-quiz.js ---- */
/* ===== Quiz: คำถามชาร์จพลังจากบทเรียนทุกวิชาของชั้นนั้น (assets/q/*.json สร้างโดย make_questions.py)
   วิชาใหม่ที่ make_questions.py ดึงมาได้จะเข้าคลังเอง (อ่านจาก index.json) · สลับตัวเลือกทุกครั้ง
   เลือกวิชาที่นักเรียนมีคะแนนอยู่ก่อน ถ้าไม่มีใช้ทุกวิชาของชั้นนั้น ===== */
const Quiz = (() => {
  const Q = {};
  let index = null, pool = [], bag = [], courses = {}, stats = { right: 0, total: 0 };
  const seen = new Set();

  Q.index = async () => {
    if (!index) { try { index = await (await fetch('assets/q/index.json')).json(); } catch (e) { index = []; } }
    return index;
  };
  async function course(code) {
    if (!courses[code]) { try { courses[code] = await (await fetch('assets/q/' + encodeURIComponent(code) + '.json')).json(); } catch (e) { courses[code] = { items: [] }; } }
    return courses[code];
  }

  /* ขอบเขตคำถามที่ผู้เล่นเลือกก่อนเล่น (9 ธ.ค. 69): {grade, course ('' = ทุกวิชาของชั้น), ch (0 = ทุกเรื่อง)} จำไว้ในเครื่อง */
  const SCOPE_KEY = 'arena_qscope';
  Q.scope = () => { try { const s = JSON.parse(localStorage.getItem(SCOPE_KEY) || 'null'); return s && s.grade ? s : null; } catch (e) { return null; } };
  Q.setScope = (s) => { try { localStorage.setItem(SCOPE_KEY, JSON.stringify(s)); } catch (e) { } };
  Q.scopeText = (s) => { if (!s && QCustom.active()) return QCustom.TITLE + ' ' + QCustom.active().length + ' ข้อ'; s = s || Q.scope(); if (!s || !index) return ''; const c = s.course && index.find(i => i.code === s.course), h = c && s.ch && (c.chs || []).find(x => x.ch === s.ch); return s.grade + ' · ' + (c ? c.title : 'ทุกวิชา') + (h ? ' · บทที่ ' + h.ch + (h.title ? ' ' + h.title : '') : c ? ' · ทุกเรื่อง' : ''); };

  Q.quick = (it) => !it.code && !(it.tbl && it.tbl.length) && (it.ctx || '').length <= 60 && (it.q || '').length + (it.ctx || '').length <= 120 && Math.max.apply(null, it.opts.map(x => String(x).length)) <= 40;
  /* เตรียมคลังตามผู้เล่น: ชั้นเดียวกัน · วิชาที่มีคะแนนได้น้ำหนักมากกว่า · course = เจาะจงวิชาเดียว (บอสห้อง) */
  Q.prepare = async function (me, onlyCourse) {
    await Q.index();
    const grade = (me && me.level) || 'ม.1';
    let codes;
    const sc = onlyCourse ? null : Q.scope(), scCodes = sc ? index.filter(i => i.grade === sc.grade && (!sc.course || i.code === sc.course)).map(i => i.code) : [];
    if (onlyCourse) codes = [onlyCourse];
    else if (scCodes.length) codes = scCodes;
    else {
      const mine = me && me.xp ? Object.keys(me.xp.byCourse || {}).filter(c => index.some(i => i.code === c)) : [];
      codes = index.filter(i => i.grade === grade).map(i => i.code);
      mine.forEach(c => { if (!codes.includes(c)) codes.push(c); });
      if (!codes.length) codes = index.map(i => i.code);
    }
    const all = await Promise.all(codes.map(course));
    pool = [];
    all.forEach(c => (c.items || []).forEach(it => pool.push(Object.assign({ course: c.code, title: c.title, family: c.family }, it))));
    // เลือกเรื่องเดียว: ใช้เฉพาะคำถามของบทนั้น (ถ้ามีน้อยกว่า 4 ข้อ ใช้ทั้งวิชาแทน จะได้ไม่วนซ้ำเร็ว)
    if (scCodes.length && sc.course && sc.ch) { const one = pool.filter(it => it.ch === sc.ch); if (one.length >= 4) pool = one; }
    // ความรู้พื้นฐาน ตอบได้เร็ว (ผู้ใช้สั่ง 9 ธ.ค. 69): ใช้เฉพาะข้อสั้น ไม่มีโค้ด/ตาราง/สถานการณ์ยาว ตัวเลือกสั้น · เหลือน้อยกว่า 4 ข้อใช้ทั้งหมด
    { const qk = pool.filter(Q.quick); if (qk.length >= 4) pool = qk; }
    { const cu = onlyCourse ? null : QCustom.active(); if (cu) pool = cu; } // โหมดกำหนดคำถามเอง (18 ธ.ค. 69): ใช้ชุดที่ผู้เล่นหรือหัวหน้าห้องกำหนด แทนคลังบทเรียน
    // ถ้าคลังของวิชาเจาะจงว่าง ใช้วิชาของชั้นแทน
    if (!pool.length && onlyCourse) return Q.prepare(me, null);
    bag = [];
    stats = { right: 0, total: 0, miss: {}, buffs: 0 };
    return pool.length;
  };

  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  Q.next = function () {
    if (!pool.length) return null;
    if (!bag.length) { bag = shuffle(pool.map((x, i) => i).filter(i => !seen.has(pool[i].id))); if (!bag.length) { seen.clear(); bag = shuffle(pool.map((x, i) => i)); } }
    const it = pool[bag.pop()]; seen.add(it.id);
    const opts = shuffle(it.opts.map((t, i) => ({ t, ok: i === it.ans })));
    return Object.assign({}, it, { opts });
  };
  Q.key = false; Q.auto = null; // ตั้งจากหน้าหลักเมื่อผู้เล่นเป็นครู
  Q.stats = () => stats;
  Q.teamBuff = () => { stats.buffs = (stats.buffs || 0) + 1; };
  /* คำแนะนำหลังจบ: เรื่องที่ตอบผิดมากที่สุดในรอบนี้ · ไม่มีข้อผิด ดูวิชาที่ XP น้อยที่สุดของผู้เล่น */
  Q.advice = function (me) {
    const ms = Object.entries(stats.miss || {}).sort((a, b) => b[1] - a[1])[0];
    if (ms && index) {
      const [code, ch] = ms[0].split('|'), c = index.find(i => i.code === code), h = c && (c.chs || []).find(x => x.ch === +ch);
      if (c) return 'ควรกลับไปทบทวน ' + c.title + (h ? ' บทที่ ' + h.ch + (h.title ? ' ' + h.title : '') : '') + ' (ตอบผิด ' + ms[1] + ' ข้อ)';
    }
    const by = me && me.xp && me.xp.byCourse ? Object.values(me.xp.byCourse).filter(c => c && c.title) : [];
    if (by.length && !(me.guest || me.member || me.teacherPlay)) { const lo = by.slice().sort((a, b) => a.xp - b.xp)[0]; if (lo.xp < Catalog.xp.perCourse) return 'อยากให้ฮีโร่เลเวลขึ้นเร็ว กลับไปเรียน ' + lo.title + ' (ตอนนี้ ' + lo.xp + ' จาก ' + Catalog.xp.perCourse + ' XP)'; }
    return '';
  };

  /* เศษส่วนแบบตั้ง (ห้ามแสดงแบบ a/b) ใช้กับคณิตศาสตร์ */
  function fmt(s, fam) {
    let h = Vfx.esc(s);
    if (fam === 'MATH' && !/:\/\/|www\./.test(h)) h = h.replace(/(\(?[\w²³√−\-]+\)?)\/(\(?[\w²³√−\-]+\)?)/g, '<span class="fr"><b>$1</b><b>$2</b></span>');
    return h;
  }
  Q.fmt = fmt;

  /* แสดงคำถาม · o: {tag, time (วินาที), slow (สโลว์ระหว่างตอบ), onShow} › Promise<{right, skipped}> */
  Q.ask = function (o) {
    o = o || {};
    const it = o.item || Q.next(); // o.item = ข้อที่หัวหน้าห้องส่งมา (ควิซทีม ทุกคนได้ข้อเดียวกัน)
    if (!it) return Promise.resolve({ right: false, skipped: true });
    const ui = document.getElementById('ui');
    const el = document.createElement('div'); el.className = 'panel surge';
    const L = ['ก', 'ข', 'ค', 'ง', 'จ'];
    let tbl = '';
    if (it.tbl && it.tbl.length) tbl = '<table class="tbl qt">' + it.tbl.map((r, i) => '<tr>' + r.map(c => (i ? '<td>' : '<th>') + fmt(String(c), it.family) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table>';
    el.innerHTML = `<div class="tag"><span>${Vfx.esc(o.tag || 'คำถามชาร์จพลัง')} · ${Vfx.esc(it.title || '')}</span><span class="qs"></span></div>
      ${it.ctx ? `<div class="ctx">${fmt(it.ctx, it.family)}</div>` : ''}
      <div class="q">${fmt(it.q, it.family)}</div>${it.code ? `<pre>${Vfx.esc(it.code)}</pre>` : ''}${tbl}
      <div class="opts">${it.opts.map((x, i) => `<button data-i="${i}"><i>${L[i]}</i>${fmt(x.t, it.family)}</button>`).join('')}</div>
      <div class="tbar"><i></i></div><div class="why"></div>`;
    ui.appendChild(el);
    const prevScale = Engine.clock.scale;
    if (o.slow != null) Engine.slowmo(o.slow);
    const T = o.time || 20; let left = T, done = false;
    const bar = el.querySelector('.tbar i'), qs = el.querySelector('.qs');
    const keys = (e) => {
      const k = { '1': 0, '2': 1, '3': 2, '4': 3 }[e.key]; if (k != null && !done) { const b = el.querySelector(`button[data-i="${k}"]`); b && b.click(); e.preventDefault(); e.stopPropagation(); return; }
      // Space/Enter ระหว่างมีคำถาม: ห้ามไปกดปุ่มนอกแผ่นคำถามที่โฟกัสค้างอยู่ (เคยไปกดปุ่มเต็มจอ ทำให้หลุดเต็มจอ)
      if ((e.key === ' ' || e.key === 'Enter') && !el.contains(e.target)) e.preventDefault();
    };
    addEventListener('keydown', keys, true);
    return new Promise(res => {
      let iv = setInterval(() => {
        left -= 0.1; bar.style.width = Math.max(0, left / T * 100) + '%'; qs.textContent = Math.ceil(Math.max(0, left)) + ' วิ';
        if (left <= 0 && !done) finish(-1);
      }, 100);
      function finish(i) {
        if (done) return; done = true; clearInterval(iv);
        stats.total++;
        const right = i >= 0 && it.opts[i].ok;
        if (right) stats.right++; else if (it.course) { const k = it.course + '|' + (it.ch || 0); stats.miss = stats.miss || {}; stats.miss[k] = (stats.miss[k] || 0) + 1; }
        Sfx.play(right ? 'right' : 'wrong');
        el.querySelectorAll('.opts button').forEach((b, k) => { if (it.opts[k].ok) b.classList.add('ok'); else if (k === i) b.classList.add('no'); b.disabled = true; });
        el.querySelector('.why').innerHTML = (right ? '<b style="color:var(--gn)">ถูกต้อง</b> ' : (i < 0 ? '<b style="color:var(--yl)">หมดเวลา</b> ' : '<b style="color:var(--rd)">ยังไม่ถูก</b> ')) + fmt(it.why || '', it.family);
        const btn = document.createElement('button'); btn.className = 'btn sm' + (right ? '' : ' gh'); btn.style.marginTop = '10px'; btn.textContent = right ? 'ไปต่อ ›' : 'เข้าใจแล้ว ›';
        el.appendChild(btn);
        const close = () => { removeEventListener('keydown', keys, true); removeEventListener('keydown', cont, true); el.remove(); if (o.slow != null) Engine.slowmo(prevScale || 1); res({ right, item: it }); };
        const cont = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); close(); } }; // หยุดไม่ให้ปุ่มนี้ไปถึงเกม (Space = กลิ้งหลบ)
        btn.onclick = close;
        setTimeout(() => addEventListener('keydown', cont, true), 250);
        // ตอบถูกปิดเองเร็ว ตอบผิดให้เวลาอ่านเหตุผล
        setTimeout(() => { if (el.isConnected) close(); }, right ? 1700 : 6000);
        o.onAnswer && o.onAnswer(right);
      }
      el.querySelectorAll('.opts button').forEach(b => b.onclick = () => finish(+b.dataset.i));
      // โหมดครู (ผู้ใช้สั่ง 9 ธ.ค. 69): ครูเห็นเฉลยตั้งแต่คำถามขึ้น · เปิดสู้ออโต้ไว้ ระบบตอบข้อที่ถูกให้เองหลังครูได้อ่าน 3 วินาที
      if (Q.key) {
        const k = it.opts.findIndex(x => x.ok), b = el.querySelector(`.opts button[data-i="${k}"]`);
        if (b) { b.classList.add('key'); const t = document.createElement('em'); t.className = 'keyt'; t.textContent = 'เฉลย'; b.appendChild(t); }
        if (Q.auto && Q.auto()) setTimeout(() => { if (!done && Q.auto()) finish(k); }, 3000);
      }
      o.onShow && o.onShow(el);
    });
  };
  return Q;
})();

/* ---- 56-qcustom.js ---- */
/* ===== QCustom: โหมดกำหนดคำถามเอง (18 ธ.ค. 69) · ไฟล์นี้ใช้เหมือนกันทั้ง TECHNO ARENA และ CHIBI HERO
   - ชุดคำถามเก็บในเครื่องนี้ (localStorage) ไม่ส่งขึ้นเซิร์ฟเวอร์ · เปิดใช้แล้วคำถามระหว่างเล่นมาจากชุดนี้แทนคลังบทเรียน
   - วางทีละหลายข้อได้ 2 แบบ: (1) คัดลอกจาก Excel หรือ Google Sheets แถวละข้อ  (2) พิมพ์เป็นข้อ ๆ แบบข้อสอบ ใส่ * หน้าตัวเลือกที่ถูก
   - เล่นกับเพื่อน: เครื่องหัวหน้าห้องส่งชุดคำถามให้ทุกเครื่องในห้อง (QCustom.shared) อยู่ในความจำชั่วคราว ออกห้องแล้วหาย ===== */
const QCustom = (() => {
  const C = {};
  const KEY = 'qcustom:' + location.pathname.replace(/[^/]*$/, '');
  const MAX_ITEMS = 300, MAX_Q = 300, MAX_OPT = 120, MAX_WHY = 240;
  const TITLE = 'คำถามที่กำหนดเอง';
  const TH = ['ก', 'ข', 'ค', 'ง', 'จ'];
  let data = null;
  C.shared = null; // ชุดของหัวหน้าห้อง (เฉพาะตอนอยู่ในห้องเล่นกับเพื่อน)

  const txt = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  /* ตรวจและจัดรูปหนึ่งข้อ (ใช้ทั้งตอนวาง ตอนโหลด และตอนรับจากหัวหน้าห้อง) › ข้อที่ใช้ได้ หรือ null */
  function clean(it) {
    if (!it || typeof it !== 'object') return null;
    const q = txt(it.q, MAX_Q), opts = (Array.isArray(it.opts) ? it.opts : []).map(o => txt(o, MAX_OPT)).filter(Boolean).slice(0, 5);
    const ans = Math.round(+it.ans);
    if (!q || opts.length < 2 || !(ans >= 0 && ans < opts.length)) return null;
    if (new Set(opts).size !== opts.length) return null;
    return { q, opts, ans, why: txt(it.why, MAX_WHY) };
  }
  function load() {
    if (data) return data;
    data = { on: false, items: [] };
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (d && Array.isArray(d.items)) data = { on: !!d.on, items: d.items.map(clean).filter(Boolean).slice(0, MAX_ITEMS) };
    } catch (e) { }
    return data;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (e) { return false; } }
  C.items = () => load().items;
  C.count = () => load().items.length;
  C.on = () => { const d = load(); return d.on && d.items.length > 0; };
  C.setOn = (v) => { load().on = !!v; save(); };
  /* รูปที่เกมใช้ถาม: เศษส่วนที่พิมพ์แบบ 1/2 จะแสดงเป็นเศษส่วนแบบตั้ง (วันที่แบบ 1/2/2569 ไม่แปลง) */
  const frac = (s) => /(^|[^\d/])\d+\/\d+(?![\d/])/.test(s);
  const toGame = (it, i) => ({ id: 'cu' + i, q: it.q, opts: it.opts.slice(), ans: it.ans, why: it.why || '', title: TITLE, family: [it.q].concat(it.opts).some(frac) ? 'MATH' : '', custom: true });
  /* ชุดที่ต้องใช้ตอนนี้: อยู่ในห้องที่หัวหน้าห้องส่งชุดมา ใช้ชุดนั้น · ไม่อย่างนั้นใช้ชุดของเครื่องนี้เมื่อเปิดใช้ */
  C.active = () => {
    if (C.shared && C.shared.length) return C.shared.map(toGame);
    return C.on() ? load().items.map(toGame) : null;
  };
  /* ส่งให้เพื่อนในห้อง: ตัดเป็นท่อนเล็ก ๆ (ช่องข้อมูลรับข้อความยาวมากไม่ได้) */
  C.pack = () => {
    if (!C.on()) return [];
    const s = JSON.stringify(load().items.map(it => [it.q, it.opts, it.ans, it.why || ''])), out = [];
    for (let i = 0; i < s.length; i += 6000) out.push(s.slice(i, i + 6000));
    return out;
  };
  C.unpack = (parts) => {
    try {
      const a = JSON.parse(parts.join(''));
      const items = (Array.isArray(a) ? a : []).slice(0, MAX_ITEMS).map(r => clean({ q: r[0], opts: r[1], ans: r[2], why: r[3] })).filter(Boolean);
      return items.length ? items : null;
    } catch (e) { return null; }
  };

  /* ---------- แปลงข้อความที่วาง ---------- */
  const stripNo = (s) => s.replace(/^\s*(?:ข้อ(?:ที่)?\s*)?\d{1,3}\s*[.)]\s*/, '');
  const OPT_RE = /^\s*(\*)?\s*(?:\(?([ก-จA-Ea-e1-5])[.)])\s*(.+)$/;
  const ANS_RE = /^\s*(?:เฉลย|คำตอบ|ตอบ|answer|ans)\s*[:：]?\s*(.+)$/i;
  const WHY_RE = /^\s*(?:เหตุผล|อธิบาย|คำอธิบาย|why)\s*[:：]?\s*(.+)$/i;
  /* คำตอบที่เขียนเป็น 1-5, ก-จ, A-E หรือพิมพ์ข้อความของตัวเลือกที่ถูก › ลำดับตัวเลือก (เริ่มที่ 0) หรือ -1 */
  function keyOf(v, opts) {
    const s = txt(v, MAX_OPT).replace(/^ข้อ\s*/, '').replace(/[.)]$/, '');
    if (!s) return -1;
    let i = -1;
    if (/^[1-5]$/.test(s)) i = +s - 1;
    else if (TH.includes(s)) i = TH.indexOf(s);
    else if (/^[A-Ea-e]$/.test(s)) i = s.toUpperCase().charCodeAt(0) - 65;
    if (i >= 0) return i < opts.length ? i : -1;
    return opts.findIndex(o => o === s);
  }
  /* แบบตาราง: คำถาม | ตัวเลือก 2 ถึง 5 ช่อง | คำตอบ | เหตุผล (ไม่บังคับ) */
  function rowItem(cells) {
    const c = cells.map(x => txt(x, 400));
    while (c.length && !c[c.length - 1]) c.pop();
    if (c.length < 3 || !c[0]) return { err: 'ช่องไม่ครบ ต้องมีคำถาม ตัวเลือกอย่างน้อย 2 ช่อง และคำตอบ' };
    const q = stripNo(c[0]), rest = c.slice(1);
    const star = rest.findIndex(x => /^\*/.test(x));
    if (star >= 0) { // ใส่ * หน้าตัวเลือกที่ถูก ไม่ต้องมีช่องคำตอบ
      const opts = rest.map(x => x.replace(/^\*\s*/, '')).filter(Boolean);
      return { it: { q, opts: opts.slice(0, 5), ans: Math.min(star, 4) } };
    }
    for (const tail of [1, 2]) { // ช่องสุดท้าย = คำตอบ หรือ ช่องรองสุดท้าย = คำตอบ ตามด้วยเหตุผล
      if (rest.length - tail < 2) continue;
      const opts = rest.slice(0, rest.length - tail).filter(Boolean).slice(0, 5), k = keyOf(rest[rest.length - tail], opts);
      if (k >= 0 && opts.length >= 2) return { it: { q, opts, ans: k, why: tail === 2 ? rest[rest.length - 1] : '' } };
    }
    return { err: 'ไม่พบคำตอบ ช่องสุดท้ายต้องเป็นเลข 1 ถึง 5 หรือ ก ถึง จ หรือใส่ * หน้าตัวเลือกที่ถูก' };
  }
  /* แบบข้อสอบ: บรรทัดแรกคือคำถาม ตามด้วยตัวเลือก ก. ข. ค. ง. (ใส่ * หน้าข้อที่ถูก หรือมีบรรทัด เฉลย ค) */
  function blockItem(lines) {
    let q = '', why = '', ans = -1, key = '';
    const opts = [];
    lines.forEach(ln => {
      let m;
      if ((m = ANS_RE.exec(ln)) && opts.length) { key = m[1]; return; }
      if ((m = WHY_RE.exec(ln)) && opts.length) { why = m[1]; return; }
      if (q && (m = OPT_RE.exec(ln)) && opts.length < 5) { if (m[1]) ans = opts.length; opts.push(m[3].replace(/\s*\*\s*$/, (s) => { ans = opts.length; return ''; })); return; }
      if (!opts.length) q = q ? q + ' ' + ln.trim() : stripNo(ln);
    });
    if (!q) return null;
    const o2 = opts.map(o => txt(o, MAX_OPT));
    if (ans < 0 && key) ans = keyOf(key, o2);
    if (o2.length < 2) return { err: 'ไม่พบตัวเลือก ให้ขึ้นบรรทัดใหม่แล้วพิมพ์ ก. ข. ค. ง. นำหน้าตัวเลือก' };
    if (ans < 0) return { err: 'ไม่พบคำตอบ ให้ใส่ * หน้าตัวเลือกที่ถูก หรือเพิ่มบรรทัด เฉลย ตามด้วยตัวอักษรของข้อที่ถูก' };
    return { it: { q, opts: o2, ans, why } };
  }
  C.parse = function (text) {
    const out = [], errs = [];
    const push = (r, at, src) => {
      if (!r) return;
      const it = r.it ? clean(r.it) : null;
      if (it) out.push(it);
      else errs.push({ at, src: txt(src, 60), msg: r.err || (r.it && new Set(r.it.opts).size !== r.it.opts.length ? 'มีตัวเลือกซ้ำกัน' : 'ข้อมูลไม่ครบ ตรวจคำถาม ตัวเลือก และคำตอบ') });
    };
    const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
    let blk = [], blkAt = 0;
    const flush = () => { if (blk.length) push(blockItem(blk), blkAt, blk[0]); blk = []; };
    lines.forEach((ln, i) => {
      const sep = ln.indexOf('\t') >= 0 ? '\t' : (ln.split('|').length >= 4 ? '|' : '');
      if (sep) {
        flush();
        const cells = ln.split(sep);
        if (/^\s*(คำถาม|โจทย์|question)\s*$/i.test(cells[0])) return; // แถวหัวตาราง
        if (cells.some(c => c.trim())) push(rowItem(cells), i + 1, cells[0]);
        return;
      }
      if (!ln.trim()) { flush(); return; }
      // ข้อใหม่ที่ไม่ได้เว้นบรรทัด: ขึ้นต้นด้วยเลขข้อ และข้อก่อนหน้ามีตัวเลือกครบแล้ว
      if (blk.length && /^\s*(?:ข้อ(?:ที่)?\s*)?\d{1,3}\s*[.)]\s*\S/.test(ln) && blk.filter(x => /^\s*\*?\s*\(?[ก-จA-Ea-e][.)]/.test(x)).length >= 2) flush();
      if (!blk.length) blkAt = i + 1;
      blk.push(ln);
    });
    flush();
    return { items: out, errs };
  };
  /* เพิ่มเข้าชุด: ข้อที่คำถามซ้ำกับที่มีอยู่จะข้าม › {added, dup, over} */
  C.add = function (items) {
    const d = load(), have = new Set(d.items.map(x => x.q));
    let added = 0, dup = 0, over = 0;
    items.forEach(it => {
      if (have.has(it.q)) { dup++; return; }
      if (d.items.length >= MAX_ITEMS) { over++; return; }
      d.items.push(it); have.add(it.q); added++;
    });
    if (added && !save()) { d.items.length -= added; return { added: 0, dup, over, full: true }; }
    return { added, dup, over };
  };
  C.remove = (i) => { const d = load(); d.items.splice(i, 1); if (!d.items.length) d.on = false; save(); };
  C.clear = () => { data = { on: false, items: [] }; save(); };
  /* ส่งออกเป็นข้อความแบบตาราง เอาไปวางใน Excel หรือวางในเครื่องอื่นได้ */
  C.exportText = () => load().items.map(it => [it.q].concat(it.opts, [String(it.ans + 1)], it.why ? [it.why] : []).join('\t')).join('\n');

  /* ---------- หน้าจัดการชุดคำถาม ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SAMPLE_ROW = 'ข้อใดเป็นอุปกรณ์รับข้อมูล\tลำโพง\tคีย์บอร์ด\tจอภาพ\tเครื่องพิมพ์\t2\n1 กิโลไบต์ มีกี่ไบต์\t100\t1000\t1024\t2048\t3\tคอมพิวเตอร์นับเป็นเลขฐานสอง จึงเป็น 1024';
  const SAMPLE_BLK = '1. ข้อใดเป็นอุปกรณ์รับข้อมูล\nก. ลำโพง\n*ข. คีย์บอร์ด\nค. จอภาพ\nง. เครื่องพิมพ์\n\n2. 1 กิโลไบต์ มีกี่ไบต์\nก. 100\nข. 1000\nค. 1024\nง. 2048\nเฉลย ค';
  (function css() {
    const s = document.createElement('style');
    s.textContent = `
.qcu { position: fixed; inset: 0; z-index: 70; display: flex; padding: 10px; box-sizing: border-box; overflow-y: auto; overscroll-behavior: contain; background: rgba(8, 14, 32, .62); font-family: inherit; }
.qcu-p { width: min(980px, 100%); margin: auto; box-sizing: border-box; max-height: calc(100vh - 20px); display: flex; flex-direction: column; gap: 10px; padding: 16px 18px; color: #17203a; background: linear-gradient(160deg, #ffffff, #eef5ff); box-shadow: 0 18px 50px rgba(0, 10, 40, .45); overflow: hidden; }
.qcu-h { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.qcu-h b { font-size: 24px; font-weight: 900; }
.qcu-h span { font-size: 15px; font-weight: 800; color: #fff; padding: 3px 12px; background: linear-gradient(90deg, #ec3f8a, #ff7ac4); }
.qcu-x { font-size: 15px; font-weight: 800; color: #17203a; padding: 8px 16px; background: rgba(23, 32, 58, .1); cursor: pointer; border: 0; font-family: inherit; }
.qcu-g { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.qcu-c { min-height: 0; display: flex; flex-direction: column; gap: 8px; }
.qcu-c h5 { margin: 0; font-size: 17px; font-weight: 900; }
.qcu-c p { margin: 0; font-size: 14.5px; line-height: 1.5; color: #45506e; }
.qcu-c p b { color: #17203a; }
.qcu-ta { flex: 1; min-height: 150px; width: 100%; box-sizing: border-box; padding: 10px 12px; font: 600 15px/1.5 inherit; font-family: inherit; color: #17203a; background: #fff; border: 0; box-shadow: inset 0 0 0 1px rgba(23, 32, 58, .22); resize: none; white-space: pre; overflow: auto; tab-size: 14; }
.qcu-ta:focus { outline: none; box-shadow: inset 0 0 0 2px #109fd0; }
.qcu-r { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.qcu-b { font: 800 15px inherit; font-family: inherit; padding: 9px 16px; border: 0; cursor: pointer; color: #fff; background: linear-gradient(90deg, #109fd0, #38c8f0); }
.qcu-b.pk { background: linear-gradient(90deg, #ec3f8a, #ff7ac4); }
.qcu-b.gh { color: #17203a; background: rgba(23, 32, 58, .1); }
.qcu-b.rd { color: #b3203a; background: rgba(227, 64, 92, .14); }
.qcu-b:disabled { opacity: .45; cursor: default; }
.qcu-m { min-height: 20px; font-size: 14.5px; font-weight: 700; line-height: 1.45; color: #0b7a4b; }
.qcu-m.bad { color: #b3203a; }
.qcu-m ul { margin: 4px 0 0; padding-left: 18px; font-weight: 600; color: #7a2436; max-height: 96px; overflow: auto; }
.qcu-l { flex: 1; min-height: 120px; overflow-y: auto; overscroll-behavior: contain; display: grid; gap: 6px; align-content: start; padding-right: 4px; }
.qcu-i { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; padding: 8px 10px; background: rgba(16, 159, 208, .09); font-size: 14.5px; line-height: 1.4; }
.qcu-i b { font-weight: 800; }
.qcu-i small { grid-column: 1; color: #45506e; font-size: 13.5px; }
.qcu-i small u { text-decoration: none; font-weight: 800; color: #0b7a4b; }
.qcu-i button { grid-row: 1 / span 2; grid-column: 2; align-self: center; font: 800 13px inherit; font-family: inherit; padding: 6px 10px; border: 0; cursor: pointer; color: #b3203a; background: rgba(227, 64, 92, .14); }
.qcu-e { padding: 18px 10px; text-align: center; color: #6a7592; font-weight: 700; font-size: 15px; }
.qcu-t { display: flex; gap: 6px; }
.qcu-t button { flex: 1; font: 800 14px inherit; font-family: inherit; padding: 7px 8px; border: 0; cursor: pointer; color: #45506e; background: rgba(23, 32, 58, .08); }
.qcu-t button.on { color: #fff; background: linear-gradient(90deg, #17a35c, #109fd0); }
.qcu-ex { margin: 0; padding: 8px 10px; font: 600 13.5px/1.5 inherit; font-family: inherit; color: #26314f; background: rgba(23, 32, 58, .06); white-space: pre-wrap; max-height: 112px; overflow: auto; }
@media (max-width: 760px) {
  .qcu-p { padding: 10px 12px; gap: 6px; max-height: none; overflow: visible; }
  .qcu-g { grid-template-columns: 1fr; flex: none; }
  .qcu-ta { flex: none; height: 150px; min-height: 0; }
  .qcu-l { max-height: 260px; flex: none; }
  .qcu-h b { font-size: 20px; }
}
@media (max-height: 560px) and (min-width: 761px) {
  .qcu-p { padding: 10px 14px; gap: 6px; max-height: none; overflow: visible; }
  .qcu-g { flex: none; }
  .qcu-ta { flex: none; height: 130px; min-height: 0; }
  .qcu-l { flex: none; height: 250px; min-height: 0; }
  .qcu-ex { max-height: 66px; }
  .qcu-h b { font-size: 20px; }
}
}`;
    document.head.appendChild(s);
  })();
  /* เปิดหน้าจัดการ › Promise (จบเมื่อกดเสร็จ) */
  C.editor = function () {
    return new Promise(res => {
      const el = document.createElement('div'); el.className = 'qcu';
      let fmtTab = 'row';
      el.innerHTML = `<div class="qcu-p">
        <div class="qcu-h"><b>กำหนดคำถามเอง</b><span class="n"></span><button class="qcu-x" type="button">เสร็จ</button></div>
        <div class="qcu-g">
          <div class="qcu-c">
            <h5>1 วางคำถาม (ทีละหลายข้อได้)</h5>
            <div class="qcu-t"><button type="button" data-f="row">คัดลอกจาก Excel หรือ Sheets</button><button type="button" data-f="blk">พิมพ์แบบข้อสอบ</button></div>
            <p class="how"></p>
            <pre class="qcu-ex"></pre>
            <textarea class="qcu-ta" spellcheck="false" placeholder="วางคำถามที่นี่"></textarea>
            <div class="qcu-r"><button class="qcu-b pk add" type="button">เพิ่มเข้าชุดคำถาม</button><button class="qcu-b gh smp" type="button">ใส่ตัวอย่าง</button><button class="qcu-b gh cl" type="button">ล้างช่องนี้</button></div>
            <div class="qcu-m"></div>
          </div>
          <div class="qcu-c">
            <h5>2 ชุดคำถามในเครื่องนี้</h5>
            <p>ข้อที่ถูกเป็นตัวหนังสือสีเขียว ตอนเล่นเกมจะสลับลำดับตัวเลือกให้ทุกครั้ง</p>
            <div class="qcu-l"></div>
            <div class="qcu-r"><button class="qcu-b gh cp" type="button">คัดลอกทั้งชุด</button><button class="qcu-b rd del" type="button">ลบทั้งชุด</button></div>
          </div>
        </div></div>`;
      const $ = (q) => el.querySelector(q), ta = $('.qcu-ta'), msg = $('.qcu-m'), list = $('.qcu-l');
      const say = (h, bad) => { msg.innerHTML = h || ''; msg.classList.toggle('bad', !!bad); };
      const tab = () => {
        el.querySelectorAll('.qcu-t button').forEach(b => b.classList.toggle('on', b.dataset.f === fmtTab));
        $('.how').innerHTML = fmtTab === 'row'
          ? 'ในตาราง ให้ 1 แถวเป็น 1 ข้อ เรียงช่องเป็น <b>คำถาม › ตัวเลือก 2 ถึง 5 ช่อง › คำตอบ</b> (เลข 1 ถึง 5 หรือ ก ถึง จ) ต่อด้วยเหตุผลได้อีก 1 ช่อง แล้วลากคลุมทุกแถว คัดลอกมาวาง'
          : 'พิมพ์คำถาม 1 บรรทัด ตามด้วยตัวเลือกบรรทัดละข้อ ขึ้นต้นด้วย <b>ก. ข. ค. ง.</b> ใส่ <b>*</b> หน้าตัวเลือกที่ถูก หรือเพิ่มบรรทัด <b>เฉลย ค</b> เว้น 1 บรรทัดระหว่างข้อ';
        $('.qcu-ex').textContent = fmtTab === 'row' ? SAMPLE_ROW.replace(/\t/g, '   |   ') : SAMPLE_BLK;
      };
      const draw = () => {
        const items = C.items();
        $('.qcu-h .n').textContent = items.length + ' ข้อ';
        list.innerHTML = items.length ? items.map((it, i) => `<div class="qcu-i"><b>${i + 1}. ${esc(it.q)}</b><button type="button" data-i="${i}">ลบ</button><small>${it.opts.map((o, k) => (k === it.ans ? '<u>' : '') + TH[k] + '. ' + esc(o) + (k === it.ans ? '</u>' : '')).join(' &nbsp; ')}</small></div>`).join('')
          : '<div class="qcu-e">ยังไม่มีคำถาม วางคำถามในช่องด้านซ้ายแล้วกด เพิ่มเข้าชุดคำถาม</div>';
        list.querySelectorAll('button').forEach(b => b.onclick = () => { C.remove(+b.dataset.i); draw(); });
        $('.cp').disabled = $('.del').disabled = !items.length;
      };
      el.querySelectorAll('.qcu-t button').forEach(b => b.onclick = () => { fmtTab = b.dataset.f; tab(); });
      $('.smp').onclick = () => { ta.value = fmtTab === 'row' ? SAMPLE_ROW : SAMPLE_BLK; say(''); ta.focus(); };
      $('.cl').onclick = () => { ta.value = ''; say(''); ta.focus(); };
      $('.add').onclick = () => {
        if (!ta.value.trim()) { say('ยังไม่ได้วางคำถาม', true); return; }
        const r = C.parse(ta.value), a = C.add(r.items);
        const bits = [];
        if (a.added) bits.push('เพิ่มแล้ว ' + a.added + ' ข้อ');
        if (a.dup) bits.push('ข้ามข้อที่ซ้ำ ' + a.dup + ' ข้อ');
        if (a.over) bits.push('ชุดคำถามเต็ม ' + MAX_ITEMS + ' ข้อ เหลือ ' + a.over + ' ข้อที่ไม่ได้เพิ่ม');
        if (a.full) bits.push('เครื่องนี้เก็บข้อมูลเพิ่มไม่ได้ ลบข้อเก่าออกก่อน');
        const eh = r.errs.length ? 'อ่านไม่ได้ ' + r.errs.length + ' ข้อ แก้แล้ววางเฉพาะข้อนั้นซ้ำได้<ul>' + r.errs.slice(0, 20).map(e => `<li>บรรทัด ${e.at} "${esc(e.src)}" ${esc(e.msg)}</li>`).join('') + '</ul>' : '';
        say((bits.join(' · ') || (r.errs.length ? '' : 'ไม่พบคำถามในข้อความที่วาง')) + (bits.length && eh ? ' · ' : '') + eh, !a.added);
        if (a.added && !r.errs.length) ta.value = '';
        if (a.added && !load().on) C.setOn(true);
        draw();
      };
      $('.cp').onclick = async () => {
        const t = C.exportText();
        try { await navigator.clipboard.writeText(t); say('คัดลอกทั้งชุดแล้ว นำไปวางใน Excel หรือวางในช่องนี้ของเครื่องอื่นได้'); }
        catch (e) { ta.value = t; ta.select(); say('คัดลอกอัตโนมัติไม่ได้ ข้อความทั้งชุดอยู่ในช่องด้านซ้ายแล้ว กดคัดลอกเองได้'); }
      };
      let armed = 0;
      $('.del').onclick = () => {
        if (Date.now() - armed > 4000) { armed = Date.now(); say('กด ลบทั้งชุด อีกครั้งภายใน 4 วินาทีเพื่อยืนยัน คำถามทั้งหมดในเครื่องนี้จะหายไป', true); return; }
        armed = 0; C.clear(); say('ลบทั้งชุดแล้ว'); draw();
      };
      const stop = (e) => e.stopPropagation(); // พิมพ์ในช่องแล้วไม่ไปโดนปุ่มลัดของเกม
      ['keydown', 'keyup', 'keypress'].forEach(k => el.addEventListener(k, stop));
      $('.qcu-x').onclick = () => { el.remove(); res(); };
      tab(); draw();
      document.body.appendChild(el);
    });
  };
  C.MAX = MAX_ITEMS; C.TITLE = TITLE;
  return C;
})();

/* ---- 60-combat.js ---- */
/* ===== Battle: ระบบต่อสู้ 3D
   โหมด: duel (ดวลร่างเงาเพื่อน นับอันดับ) · train (ซ้อมกับบอท) · swarm (มินิเกมกลิตช์บุก) · raid (บอสห้องเรียน)
   ปุ่ม: WASD เดิน · J โจมตี (กดต่อเนื่องเป็นคอมโบ) · K หลบกลิ้ง · L ค้างป้องกัน · U I O สกิล · F ท่าไม้ตาย
   คริสตัลคำถามโผล่กลางสนามเป็นระยะ เดินไปแตะแล้วตอบถูก = ชาร์จท่าไม้ตาย + พลังโจมตีเพิ่มชั่วคราว ===== */
const Battle = (() => {
  const B = {};
  let S = null;
  const V = () => new THREE.Vector3();
  const tmp = V(), tmp2 = V(), UP = new THREE.Vector3(0, 1, 0);

  /* ท่าโจมตีตามสายอาวุธ · hit = จังหวะโดน (สัดส่วนของท่า) · max = เวลาล็อกท่าสูงสุด · rec = ต้องรอถึงสัดส่วนนี้ของท่าก่อนจึงกดตีต่อได้ (ไม่ใส่ = ต่อได้ทันทีหลังโดน)
     รุ่น 8 ธ.ค. 69 (ผู้ใช้สั่งแยกเอกลักษณ์ตามสาย): ดาบโล่ตีช้าแต่หนัก · ดาบคู่ตีรัว · อาวุธหนักช้าสุดแรงสุด
     เวทตีธรรมดาช้า (ไปแรงที่สกิล) · ธนูยิงรัวแต่เบาต่อดอก (แรงที่คริติคอลและจำนวนดอก) */
  const ATK = {
    blade: [{ clip: 'Sword_Regular_A', hit: 0.4, mult: 1.2, speed: 0.9, max: 0.72, rec: 0.95, lunge: 2.2 }, { clip: 'Sword_Regular_B', hit: 0.4, mult: 1.25, speed: 0.9, max: 0.72, rec: 0.95, lunge: 2.2, flip: true }, { clip: 'Sword_Regular_C', hit: 0.44, mult: 1.85, speed: 0.82, max: 0.95, rec: 0.95, lunge: 3, heavy: true }],
    dual: [{ clip: 'Sword_Regular_A', hit: 0.32, mult: 0.62, speed: 1.75, max: 0.34, rec: 0.8, lunge: 2 }, { clip: 'Melee_Hook', hit: 0.34, mult: 0.66, speed: 1.7, max: 0.36, rec: 0.8, lunge: 2, flip: true }, { clip: 'Sword_Regular_B', hit: 0.34, mult: 0.7, speed: 1.7, max: 0.36, rec: 0.8, lunge: 2 }, { clip: 'Sword_Regular_C', hit: 0.38, mult: 1.1, speed: 1.5, max: 0.5, rec: 0.8, lunge: 3, heavy: true }],
    great: [{ clip: 'Sword_Attack', hit: 0.42, mult: 1.62, speed: 1.1, max: 0.78, lunge: 2.4, ring: 2.2 }, { clip: 'Sword_Regular_C', hit: 0.45, mult: 2.05, speed: 1.0, max: 0.9, lunge: 3, heavy: true, ring: 3 }],
    // สายยิง: แรงต่อนัดต่ำกว่าสายประชิด เพราะยิงจากระยะไกลได้และเดินยิงได้ (ลูกไม่ไล่ตามเป้า หลบด้วยการเดินเลี่ยงได้)
    magic: [{ clip: 'Spell_Simple_Shoot', hit: 0.3, mult: 1.45, speed: 0.56, max: 0.8, rec: 0.95, proj: 'orb' }, { clip: 'Spell_Simple_Shoot', hit: 0.3, mult: 1.45, speed: 0.58, max: 0.78, rec: 0.95, proj: 'orb' }, { clip: 'Spell_Simple_Shoot', hit: 0.3, mult: 2.2, speed: 0.5, max: 0.95, rec: 0.95, proj: 'orb', big: true }],
    ranged: [{ clip: 'Pistol_Shoot', hit: 0.22, mult: 0.72, speed: 1.55, max: 0.38, rec: 0.85, proj: 'arrow' }, { clip: 'Pistol_Shoot', hit: 0.22, mult: 0.72, speed: 1.6, max: 0.36, rec: 0.85, proj: 'arrow' }, { clip: 'Pistol_Shoot', hit: 0.22, mult: 1.08, speed: 1.35, max: 0.48, rec: 0.85, proj: 'arrow', big: true }]
  };
  /* ---------- คลาสตามสายอาวุธ: จุดเด่นต่างกันแต่สมดุล ----------
     hp = คูณเลือด · move = ความเร็วเดิน (ม./วิ.) · projDef = ลดความเสียหายจากกระสุน · walk = เดินขณะยิงได้ (สัดส่วนความเร็ว)
     crit = โอกาสคริติคอล (ไม่ใส่ = 8%) · cancel = กลิ้งหลบตัดท่าโจมตีได้ทุกจังหวะ
     steady = โดนตีเบาจนสะดุ้งแล้ว ไม่สะดุ้งจากการตีเบาซ้ำอีกกี่วินาที (กันสายยิงโดนรัวจนขยับไม่ได้) · aiChain = บอทตีต่อเนื่องเพิ่มอีกกี่ครั้งต่อชุด
     ค่าชุดนี้จูนด้วยบอทดวลกัน 320 เกม (8 ธ.ค. 69) อาวุธเริ่มต้นทุกสายชนะ 44 ถึง 62% */
  const CLASS = {
    blade: { th: 'นักดาบโล่', hp: 1.23, move: 4.5, rangeAdd: 0.5, passBlock: 0.22, projPoise: true, projDef: 0.26, freeHand: 1.24, trait: 'ถึกที่สุด ตีช้าแต่หนัก ไม่สะดุ้งจากลูกธนูและลูกเวทธรรมดา กระสุนเจ็บน้อยลง 26% · ถือโล่แล้วโล่กันให้เอง 22% ของการโจมตีจากด้านหน้า (ขึ้น BLOCK เจ็บเหลือ 1 ใน 4 ไม่สะดุ้ง) และเดินป้องกันฝ่ากระสุนได้ · มือรองว่างตีแรงขึ้น 24% · มีสกิลพุ่งเข้าหาเป้า 1 สกิล ที่เหลือเป็นสกิลตีหมู่และป้องกัน' },
    dual: { th: 'นักดาบคู่', hp: 1.0, move: 5.4, projPoise: true, projDef: 0.15, aiChain: [1, 2], dodgeCd: 0.5, evade: 0.2, rangeAdd: 0.6, crit: 0.25, cancel: true, trait: 'ตีรัวที่สุด คริติคอล 25% เดินเร็วที่สุด กลิ้งหลบตัดท่าโจมตีได้ทุกจังหวะ เบี่ยงตัวหลบเอง 20% (ขึ้น MISS) หลบแล้วตีสวนแรงขึ้น 50% · สกิลเป็นท่าพุ่งฟันหลายท่า แต่เลือดน้อยกว่าสายดาบอื่น' },
    great: { th: 'นักรบอาวุธหนัก', hp: 1.36, move: 4.4, rangeAdd: 0.5, projPoise: true, projDef: 0.15, atkArmor: true, trait: 'ตีช้าที่สุดแต่แรงที่สุดต่อครั้ง เลือดมาก ไม่สะดุ้งจากลูกธนูและลูกเวทธรรมดา กระสุนเจ็บน้อยลง 15% ง้างท่าหนักอยู่ไม่สะดุ้ง · สกิลกวาดเป็นวงกว้างและฟื้นเลือดเองได้' },
    ranged: { th: 'พลธนู', hp: 0.95, move: 4.7, projDef: 0, walk: 0.6, crit: 0.25, steady: 1.1, aiChain: [2, 4], trait: 'สายตีธรรมดา ยิงรัว คริติคอล 25% เดินไปยิงไปได้ ระยะยิงไกล · สกิลยิงทีละหลายดอก มีลูกธนูตรึงให้เป้าหยุด และกระโดดถอยหนี · โดนตีแล้วตั้งหลักไว ไม่สะดุ้งซ้ำติดกัน แต่เลือดน้อย' },
    magic: { th: 'จอมเวท', hp: 0.9, move: 4.3, projDef: 0, walk: 0.35, steady: 1.1, trait: 'ตีธรรมดาช้าแต่หนัก สกิลแรงที่สุดและโดนเป็นวงกว้าง ลูกเวทเลี้ยวตามเป้าได้ · มีสกิลคูลดาวน์สั้นไว้ใช้เรื่อย ๆ มีแช่แข็ง และวาร์ปหนี · โดนตีแล้วตั้งหลักไว ไม่สะดุ้งซ้ำติดกัน แต่เลือดน้อย' }
  };
  B.classes = CLASS; B.atkTable = ATK;
  /* ---------- ชุดสกิลประจำสาย (ปุ่ม U I O) · ผู้ใช้สั่ง 8 ธ.ค. 69: แต่ละสายอาวุธสกิลต่างกันทั้งหมด ไม่มีสกิลซ้ำข้ามสาย ----------
     lv = เลเวลฮีโร่ที่ปลดล็อก (เลเวลมาจาก XP การเรียนทุกวิชา) · kind = ใช้ท่าในตาราง SK (ไม่ใส่ = ท่าในตาราง CSK ตาม id)
     ai = ระยะห่างจากเป้าที่บอทจะใช้สกิลนี้ [ต่ำสุด, สูงสุด] · ไอคอน = assets/skill-icons/<id>.webp
     ท่าในตาราง SK คิดดาเมจ power × 2 (ของเดิม) · ท่าในตาราง CSK คิด power ตรง ๆ */
  const KIT_LV = [1, 3, 5];
  const KIT = {
    blade: [
      { id: 'flash', th: 'ก้าวสายฟ้า', desc: 'พุ่งประชิดเป้าในระยะ 10 เมตรแล้วฟันทันที ระหว่างพุ่งไม่โดนโจมตี (สกิลพุ่งเข้าหาเป้าสกิลเดียวของสายนี้)', cd: 6, power: 1.6, ai: [3.5, 10] },
      { id: 'firewall', kind: 'ring', th: 'Firewall', desc: 'วงไฟร์วอลล์ลุกรอบตัว 4 วินาที เผาศัตรูทุกตัวที่อยู่ในวง', cd: 11, power: 0.24, ai: [0, 3.2] },
      { id: 'if_shield', kind: 'reflect', th: 'If Shield', desc: 'กางโดมโล่ 2 วินาที ทุกการโจมตีที่โดนในช่วงนี้ไม่เข้าและสะท้อนกลับไปหาคนตี', cd: 15, power: 1.0, dur: 2, ai: [0, 5] }
    ],
    dual: [
      { id: 'loop_strike', kind: 'dash3', th: 'Loop Strike', desc: 'พุ่งฟันวนซ้ำ 3 รอบใส่เป้าในระยะ 12 เมตร เหมือนลูปที่ทำงานซ้ำ', cd: 8, power: 0.55, ai: [0, 11] },
      { id: 'shadow', th: 'เงาสลับร่าง', desc: 'ทิ้งระเบิดควันแล้วโผล่หลังเป้าในระยะ 10 เมตร แทงสองครั้ง', cd: 7, power: 0.9, ai: [3, 10] },
      { id: 'prime_crit', kind: 'crit3', th: 'Prime Crit', desc: '4 การโจมตีถัดไปติดคริติคอลแน่นอน', cd: 12, power: 1, n: 4, ai: [0, 6] }
    ],
    great: [
      { id: 'charge', th: 'พุ่งทะลวง', desc: 'วิ่งชนไปข้างหน้าสูงสุด 9 เมตร ไม่สะดุ้งและรับดาเมจลดลง ชนแล้วเป้ากระเด็นมึน', cd: 7, power: 1.75, ai: [3, 8.5] },
      { id: 'slam', th: 'ทุบแผ่นดิน', desc: 'ทุบพื้นตรงหน้า หนามหินผุดเป็นรูปพัด 5 เมตร ศัตรูในแนวลอยขึ้นและมึน 0.7 วินาที', cd: 9, power: 2.2, ai: [0, 4.6] },
      { id: 'recover', kind: 'heal', th: 'Recover', desc: 'ฮึดสู้ ฟื้นพลังชีวิต 18%', cd: 16, power: 0.18, ai: [0, 30] }
    ],
    ranged: [
      { id: 'rapid', th: 'เร่งสายธนู', desc: '6 วินาที ยิงธรรมดาเร็วขึ้น 30% และทุกครั้งยิงลูกธนูเพิ่มอีก 2 ดอก', cd: 12, power: 0.32, dur: 6, ai: [0, 12] },
      { id: 'snare', th: 'ธนูตรึงเงา', desc: 'ยิงลูกธนูตรึง 3 ดอกติดกัน ดอกแรกที่โดนทำให้เป้าหยุดขยับไม่ได้ 1.6 วินาที (ยกโล่กันได้)', cd: 10, power: 0.6, hold: 1.6, ai: [0, 13] },
      { id: 'leapshot', esc: true, th: 'กระโดดถอยยิง', desc: 'ตีลังกาถอยหลัง 5 เมตร ยิงธนูเถาวัลย์ เป้าเดินช้าลง 1.5 วินาที', cd: 7, power: 1.5, ai: [0, 3.3] }
    ],
    magic: [
      { id: 'packet_storm', kind: 'homing', th: 'Packet Storm', desc: 'ยิงแพ็กเก็ตข้อมูลติดตามเป้า 4 ลูก คูลดาวน์สั้น ใช้ได้เรื่อย ๆ', cd: 4, power: 0.45, n: 4, ai: [0, 12] },
      { id: 'frost', th: 'น้ำแข็งตรึง', desc: 'ปล่อยไอเย็นรอบตัว 3.6 เมตร ศัตรูในวงติดสถานะแช่แข็ง ขยับไม่ได้ 1.5 วินาที', cd: 11, power: 1.6, hold: 1.5, ai: [0, 3.3] },
      { id: 'warp', esc: true, th: 'วาร์ปควอนตัม', desc: 'วาร์ปถอยหลัง 6 เมตร ทิ้งคริสตัล 3 ก้อนไว้ที่จุดเดิม ระเบิดหลัง 0.7 วินาที', cd: 9, power: 2.5, ai: [0, 3.4] }
    ]
  };
  Object.keys(KIT).forEach(c => KIT[c].forEach((s, i) => { s.lv = KIT_LV[i]; }));
  B.kits = KIT;
  /* ชุดสกิลของสายนั้นตามเลเวล: ช่องที่ยังไม่ปลดล็อกเป็น null (ตำแหน่งปุ่ม U I O คงที่) */
  const kitFor = (style, lvl) => (KIT[style] || KIT.blade).map(s => s.lv <= lvl ? s : null);
  /* สกิลประจำอาวุธ (ปุ่ม E) แต่ละอาวุธมีของตัวเอง (ผู้ใช้สั่ง 6 ธ.ค. 69) และไม่ซ้ำกับชุดสกิลประจำสาย (8 ธ.ค. 69) */
  const WSK = {
    // ดาบโล่: ของช่วยคุมสนามและตีหมู่ (ไม่มีท่าพุ่ง ท่าพุ่งมีแค่ก้าวสายฟ้าในชุดประจำสาย)
    Dagger: { id: 'maker_turret', kind: 'turret', th: 'Maker Turret', desc: 'สร้างป้อมยิงอัตโนมัติ 7 วินาที ช่วยยิงระหว่างที่เราตั้งรับ', cd: 14, power: 0.16, ai: [0, 12] },
    Dagger_2: { id: 'proto_wall', kind: 'wall', th: 'Prototype Wall', desc: 'กำแพงหินผุดจากพื้นตรงหน้า กระแทกศัตรูทุกตัวในระยะ 2.6 เมตรรอบกำแพงให้กระเด็น แล้วตั้งกันกระสุนอยู่ 5 วินาที', cd: 10, power: 0.7, ai: [0, 4.5] },
    Axe_Small: { id: 'axethrow', th: 'ขวานบูมเมอแรง', desc: 'ขว้างขวานหมุนออกไป 9 เมตรแล้วบินกลับเข้ามือ โดนได้ทั้งขาไปและขากลับ', cd: 7, power: 0.85, ai: [2.5, 8.5] },
    Hammer_Small: { id: 'bash', th: 'ทุบหยุดบั๊ก', desc: 'ก้าวเข้าไปทุบหัวเป้าตรงหน้า เป้ามึนขยับไม่ได้ 0.8 วินาที', cd: 8, power: 1.2, ai: [0, 3.4] },
    Axe: { id: 'fissure', th: 'ขวานผ่าแผ่นดิน', desc: 'จามขวานลงพื้น รอยแยกวิ่งไล่ตามเป้า 10 เมตร หนามหินผุดตามทาง เป้าลอยกระเด็น (กลิ้งหลบได้)', cd: 8, power: 1.5, ai: [2, 9.5] },
    // ดาบคู่: ท่าพุ่งฟันเพิ่มจากชุดประจำสาย
    Twin_Blade: { id: 'crossdash', th: 'พุ่งฟันกากบาท', desc: 'พุ่งทะลุเป้าในระยะ 9 เมตรไปโผล่ด้านหลัง ฟันทุกตัวในแนวพุ่งแล้วหันกลับฟันซ้ำ ระหว่างพุ่งไม่โดนโจมตี', cd: 5, power: 0.85, ai: [1.5, 8.5] },
    Twin_Fang: { id: 'flurry', th: 'ระบำใบมีด', desc: 'ฟันรัว 6 ครั้งใส่ศัตรูตรงหน้าใน 0.9 วินาที ครั้งสุดท้ายแรงขึ้นและเป้ากระเด็น', cd: 8, power: 0.52, ai: [0, 4.6] },
    Twin_Shade: { id: 'rebound', th: 'เงาพุ่งกลับ', desc: 'พุ่งฟันไปข้างหน้า 7 เมตรแล้วพุ่งกลับมาที่เดิม โดนทุกตัวในแนวทั้งขาไปและขากลับ ระหว่างพุ่งไม่โดนโจมตี', cd: 7, power: 1.0, ai: [1.5, 7] },
    // อาวุธหนัก
    Claymore: { id: 'wave', th: 'คลื่นดาบไบนารี', desc: 'ฟันปล่อยคลื่นดาบพุ่งไปข้างหน้า 12 เมตร ทะลุทุกตัวในแนว เป้ากระเด็นถอยหลัง', cd: 8, power: 1.85, ai: [3, 11] },
    Axe_Double: { id: 'whirl', th: 'พายุโอเวอร์คล็อก', desc: 'หมุนตัวเป็นพายุ 1.8 วินาที เดินบังคับทิศได้ ตีทุกคนรอบตัวทุก 0.3 วินาที ไม่สะดุ้งและรับดาเมจลดลง 40%', cd: 10, power: 0.42, ai: [0, 4.5] },
    Hammer_Double: { id: 'meteor_slam', th: 'กระโดดทุบอุกกาบาต', desc: 'กระโดดสูงไปลงที่เป้าในระยะ 11 เมตร ทุบพื้นยุบ ศัตรูในวง 3 เมตรกระเด็นและมึน 0.9 วินาที', cd: 9, power: 1.8, ai: [3, 11] },
    Scythe: { id: 'reap', th: 'เคียวเกี่ยววิญญาณ', desc: 'เหวี่ยงเคียวกวาดรอบตัว 5 เมตร ดึงศัตรูเข้าหาตัว ดูดเลือดคืนครึ่งหนึ่งของดาเมจ', cd: 9, power: 1.7, ai: [0, 4.8] },
    // ธนู: ยิงทีละหลายดอก
    Bow_Wooden: { id: 'spread', th: 'ยิงกระจายแบนด์วิดท์', desc: 'ยิงลูกธนู 5 ดอกเป็นรูปพัดแคบ ระยะ 6 เมตรโดน 3 ดอก ยิ่งใกล้ยิ่งโดนครบ 5 ดอก', cd: 6, power: 0.6, ai: [0, 7] },
    Bow_Wooden2: { id: 'barrage', th: 'ห่าธนูรัว', desc: 'ยืนยิงรัว 8 ดอกใส่เป้าใน 1 วินาที', cd: 9, power: 0.18, ai: [2, 13] },
    Bow_Golden: { id: 'pierce', th: 'ธนูทะลวงทองคำ', desc: 'ง้างสาย 0.5 วินาทีแล้วยิงลูกศรทองทะลุทุกตัวในแนว 18 เมตร เป้ากระเด็นถอยหลัง', cd: 10, power: 1.0, ai: [4, 16] },
    Bow_Evil: { id: 'virus', th: 'ธนูไวรัส', desc: 'ยิงลูกศรไวรัส เป้าติดเชื้อ เสียเลือดต่อเนื่อง 5 วินาที และเดินช้าลง 2 วินาทีแรก', cd: 9, power: 0.34, ai: [3, 14] },
    // เวท: สกิลแรงเป็นวงกว้าง
    Orb_Data: { id: 'vector_lance', kind: 'beam', th: 'Vector Lance', desc: 'ลำแสงเวกเตอร์พุ่งตรง 14 เมตร ทะลุทุกตัวในแนว แรงมาก', cd: 9, power: 2.3, ai: [2, 13] },
    Staff_Crystal: { id: 'nova', kind: 'nova', th: 'Nova Burst', desc: 'ระเบิดพลังรอบตัว 4 เมตร แรงมาก ผลักศัตรูกระเด็น', cd: 10, power: 2.3, ai: [0, 3.8] },
    Staff_Nova: { id: 'blackhole', th: 'หลุมดำโนวา', desc: 'สร้างหลุมดำที่เป้าในระยะ 12 เมตร ดูดศัตรูเข้ากลาง 2 วินาทีแล้วระเบิด', cd: 12, power: 2.5, ai: [3, 12] }
  };
  // สกิลสำรองของสาย (กรณีอาวุธไม่มีในตาราง) = สกิลของอาวุธเริ่มต้นสายนั้น
  CLASS.blade.sk = WSK.Dagger; CLASS.dual.sk = WSK.Twin_Blade; CLASS.great.sk = WSK.Claymore; CLASS.ranged.sk = WSK.Bow_Wooden; CLASS.magic.sk = WSK.Orb_Data;
  B.weaponSkill = (id) => WSK[id] || null;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const wrapA = (a) => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  const KEYMAP = { KeyJ: 'atk', KeyK: 'dodge', Space: 'dodge', ShiftLeft: 'dodge', KeyU: 's0', KeyI: 's1', KeyO: 's2', Digit1: 's0', Digit2: 's1', Digit3: 's2', KeyE: 'cls', Digit4: 'cls', KeyH: 'cls', KeyF: 'ult', Semicolon: 'ult' };

  /* ---------- สร้างนักสู้ ---------- */
  function makeFighter(spec, team) {
    const look = Models.normLook(spec.look);
    const forge = spec.forge != null ? spec.forge : 0;
    const hero = Models.buildHero(look, { forge, glitch: spec.glitch || 0, scale: spec.scale || 1, rim: spec.rim });
    S.scene.add(hero.root);
    const wp = hero.weapon, oh = hero.offhand, lvl = Math.max(1, spec.lvl || 1);
    const cls = CLASS[hero.style] || CLASS.blade;
    const maxHp = Math.round((1300 + lvl * 32) * (spec.hpMul || 1) * cls.hp);
    const atk = (34 + lvl * 1.7) * wp.atk * (1 + forge * Catalog.forge.atk) * (1 + (oh.atk || 0)) * (spec.atkMul || 1) * (hero.style === 'blade' && oh.id === 'none' ? (cls.freeHand || 1.12) : 1); // ดาบมือรองว่าง ตีแรงขึ้น
    const f = {
      id: spec.id || ('f' + Math.random().toString(36).slice(2, 7)), hero, team, name: spec.name || 'ฮีโร่', look, lvl, maxHp, hp: maxHp, lagHp: maxHp, atk, def: oh.def || 0, shield: !!oh.block,
      spd: wp.spd, range: (wp.range + (cls.rangeAdd || 0)) * (spec.scale || 1), style: hero.style, pos: hero.root.position, yaw: team ? Math.PI : 0, kb: V(), intent: V(),
      state: 'idle', st: 0, combo: 0, comboT: 0, iframe: 0, armor: 0, cds: {}, ult: 0, buffs: {}, alive: true, flash: 0,
      // ชุดสกิลประจำสายตามเลเวล (ช่องที่ยังล็อก = null) · noKit = ลูกสมุน ไม่มีสกิล · rawSkills = ระบุสกิลรุ่นเก่าเอง (บอสห้องเรียน)
      kit: KIT[hero.style] || KIT.blade,
      skills: spec.rawSkills ? spec.rawSkills.map(id => Catalog.skills.find(s => s.id === id)).filter(Boolean).slice(0, 3) : spec.noKit ? [] : kitFor(hero.style, lvl),
      isPlayer: !!spec.isPlayer, ai: spec.ai || null, radius: 0.45 * (spec.scale || 1), scale: spec.scale || 1, spec, immortal: !!spec.immortal,
      cls, wsk: WSK[wp.id] || cls.sk, vel: V(), lastPos: hero.root.position.clone(), freezeT: 0
    };
    const tr = Catalog.trails.find(t => t.id === look.trail) || Catalog.trails[0];
    f.color = tr.color;
    if (f.style !== 'magic' && f.style !== 'ranged') { const t = Vfx.trail(hero, tr.color); f.trail = t; Vfx.add({ update: () => f.disposed ? (t.dispose(), false) : t.update() }); }
    if (look.aura && look.aura !== 'none') { const a = Vfx.aura(hero, look.aura); if (a) Vfx.add({ update: (dt) => f.alive && !f.disposed && a.update(dt) }); }
    /* วงใต้เท้า: เงาสัมผัสพื้น + วงสีประจำฝ่าย (ฟ้า = เรา ชมพูแดง = ศัตรู) ช่วยให้รู้ตำแหน่งบนพื้นชัดขึ้น */
    hero.root.add(footRing(team === 0 ? (spec.isPlayer ? '#25c6ff' : '#5be3a0') : '#ff4f7a', 0.85));
    f.bubble = Vfx.bubble(hero.root, { r: 1.0, color: f.shield ? '#ffd34f' : '#38e8ff' }); f.bubble.set(0);
    hero.setExpr(null);
    S.fighters.push(f);
    return f;
  }

  function footRing(color, r) {
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uC: { value: new THREE.Color(color) }, uTime: Mats.time },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uTime; varying vec2 vUv;
        void main(){ float d = length(vUv); float fw = fwidth(d) * 1.5;
          float sh = smoothstep(0.78, 0.05, d) * 0.42;
          float ring = 1.0 - smoothstep(0.03 - fw, 0.03 + fw, abs(d - 0.88));
          float arc = 0.6 + 0.4 * step(0.0, sin(atan(vUv.y, vUv.x) * 3.0 + uTime * 2.2));
          float a = max(sh, ring * arc * 0.9);
          vec3 c = mix(vec3(0.03, 0.04, 0.08), uC * 1.4, clamp(ring * 1.4, 0.0, 1.0));
          gl_FragColor = vec4(c, a); }`
    });
    const g = new THREE.PlaneGeometry(r * 2, r * 2); g.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(g, m); mesh.position.y = 0.04; mesh.renderOrder = 1; mesh.frustumCulled = false;
    return mesh;
  }

  const enemiesOf = (f) => S.fighters.filter(e => e.alive && e.team !== f.team);
  function target(f) {
    if (f.forceT && f.forceT.alive && !f.forceT.disposed) return f.forceT; // ดวลกันเอง: ร่างเพื่อนเล็งเป้าเดียวกับบนเครื่องเจ้าของ
    let best = null, bd = 1e9;
    /* ศึกทีม: บอทจำเป้าไว้ช่วงสั้น ๆ และเลี่ยงเป้าที่เพื่อนรุมอยู่แล้ว จะได้ไม่รุมคนเดียวทั้งทีม */
    if (S.mode.team && f.ai) {
      if (f.tg && f.tg.alive && !f.tg.disposed && S.time > f.tgT) return f.tg;
      enemiesOf(f).forEach(e => { let n = 0; S.fighters.forEach(x => { if (x !== f && x.alive && x.team === f.team && x.tg === e) n++; }); const d = e.pos.distanceToSquared(f.pos) * (1 + 0.9 * n); if (d < bd) { bd = d; best = e; } });
      f.tg = best; f.tgT = S.time - 1.6; return best;
    }
    enemiesOf(f).forEach(e => { const d = e.pos.distanceToSquared(f.pos); if (d < bd) { bd = d; best = e; } });
    return best;
  }
  const fwd = (f, out) => (out || V()).set(Math.sin(f.yaw), 0, Math.cos(f.yaw));
  const yawTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
  function faceTarget(f, maxD) { const t = target(f); if (t && t.pos.distanceTo(f.pos) < (maxD || 99)) f.yaw = yawTo(f.pos, t.pos); return t; }
  const chest = (f) => { const p = f.pos.clone(); p.y += f.chestH || 1.05 * f.scale; return p; };
  const canAct = (f) => f.alive && !S.over && !S.frozen && (f.state === 'idle' || f.state === 'move' || f.state === 'block');

  /* ---------- การกระทำ ---------- */
  function startAttack(f) {
    if (!canAct(f) && !(f.state === 'atk' && f.hitDone && f.st > Math.max(f.hitAt + 0.08, f.recAt || 0))) { if (f.state === 'atk') f.queued = true; return; }
    const seq = ATK[f.style] || ATK.blade;
    if (f.comboT <= 0) f.combo = 0;
    const a = seq[f.combo % seq.length];
    f.combo++; f.comboT = 1.0;
    faceTarget(f, a.proj ? 30 : 7);
    const rapid = f.buffs.rapid > 0 && a.proj === 'arrow' ? 1.3 : 1; // เร่งสายธนู: ยิงเร็วขึ้น 30%
    const sp = a.speed * f.spd * rapid;
    const dur = Models.clipDur(a.clip) / sp;
    f.state = 'atk'; f.st = 0; f.atkDef = a; f.atkL = Math.min(dur, a.max / f.spd / rapid); f.hitAt = Math.min(dur * a.hit, f.atkL * 0.7); f.recAt = f.atkL * (a.rec || 0); f.hitDone = false; f.queued = false;
    // สายยิง: เล่นท่ายิงเฉพาะครึ่งบน ขาเดินต่อได้ (walkShoot ใน updFighter) · อาวุธหนัก: ตีอยู่ไม่สะดุ้ง
    if (f.cls.walk) f.hero.upper(a.clip, { speed: sp });
    else f.hero.play(a.clip, { speed: sp, restart: true, fade: 0.06 });
    if (f.cls.atkArmor && a.heavy) f.armor = Math.max(f.armor, f.hitAt + 0.05); // ไม่สะดุ้งเฉพาะตอนง้างท่าหนัก
    if (a.lunge) { const t = target(f); const d = t ? t.pos.distanceTo(f.pos) : 9; if (d > f.range * 0.7) f.kb.addScaledVector(fwd(f), Math.min(a.lunge, (d - f.range * 0.6) * 4)); }
    f.trail && f.trail.set(1);
    if (!a.proj) Sfx.play('swing', { style: f.style, heavy: a.heavy, at: f.pos, quiet: !(f.isPlayer || target(f) === S.player) });
  }

  /* จุดออกของกระสุน: ลูกเวทออกจากปลายคทา (มือที่ยื่น) · ลูกธนูออกจากกลางคันธนูแล้วเลื่อนไปหน้าคันเล็กน้อย (ตรงหัวลูกธนูที่พาดอยู่) */
  function muzzle(f, kind) {
    const from = V(); (f.hero.tip || f.hero.sockets[f.hero.wpSide || 'r'] || f.hero.root).getWorldPosition(from);
    if (kind === 'arrow') from.addScaledVector(fwd(f), 0.22 * f.scale);
    return from;
  }
  /* จุดปล่อยสกิลเวท (ท่า Spell_Simple_Shoot ยื่นมือซ้าย): สายเวท = ปลายคทา · สายอื่น = ฝ่ามือซ้าย */
  function castPt(f) {
    if (f.style === 'magic' && f.hero.tip) return muzzle(f, 'orb');
    const b = f.hero.bones && f.hero.bones.J_Bip_L_Hand, p = V();
    if (b) { b.getWorldPosition(p); return p.addScaledVector(fwd(f), 0.12 * f.scale); }
    return chest(f);
  }
  function doHit(f, a) {
    const t = target(f);
    if (a.proj) {
      const from = muzzle(f, a.proj);
      // ธนูวิ่งตรงไปจุดที่เล็ง (เผื่อทางเดินของเป้าไว้ครึ่งหนึ่ง) ไม่ไล่ตาม เป้าที่เดินเลี่ยงหลบได้ · ลูกเวทเลี้ยวตามได้เล็กน้อย
      const tg = t, spd = a.proj === 'arrow' ? 25 : 15;
      let aim;
      if (!tg) aim = fwd(f).multiplyScalar(14).add(f.pos).setY(1);
      else if (a.proj === 'arrow') { const c = chest(tg); aim = c.clone().addScaledVector(tg.vel, c.distanceTo(from) / spd * 0.55); aim.y = c.y; aim.sub(from).setLength(30).add(from); }
      else aim = () => chest(tg);
      const fromC = from.clone();
      Vfx.shoot({
        from, to: aim, hitTo: tg ? () => chest(tg) : null, speed: spd, color: f.color, size: a.big ? 0.26 : 0.17, kind: a.proj, homing: a.proj === 'orb' ? 1.0 : 0, hitR: tg ? (tg.hitR || 0.7 * tg.scale) : 0.7, maxT: a.proj === 'arrow' ? 0.9 : 1.5,
        onHit: (p) => { if (!tg || !S || S.over) return; if (wallBlocks(fromC, p, f.team)) { wallChip(p); return; } damage(f, tg, a.mult, { heavy: a.big, fromAtk: true, at: p, proj: a.proj }); Vfx.burst(p, { n: a.big ? 26 : 14, color: f.color, color2: '#ffffff', speed: 5 }); }
      });
      // เร่งสายธนู: ยิงเพิ่มอีก 2 ดอกขนาบข้าง เล็งจุดเดียวกับดอกหลัก (เบากว่าดอกหลัก)
      if (a.proj === 'arrow' && f.buffs.rapid > 0 && tg) {
        const side = V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw));
        [-1, 1].forEach(sd => {
          const fr = fromC.clone().addScaledVector(side, sd * 0.3); fr.y += 0.14;
          Vfx.shoot({ from: fr, to: aim.clone(), hitTo: () => chest(tg), speed: spd, color: '#ffc93a', size: 0.13, kind: 'arrow', hitR: tg.hitR || 0.7 * tg.scale, maxT: 0.9,
            onHit: (p) => { if (!S || S.over) return; if (wallBlocks(fromC, p, f.team)) { wallChip(p); return; } damage(f, tg, a.mult * (f.rapidMul || 0.32), { fromAtk: true, at: p, proj: 'arrow', noReact: true, kb: 0.4 }); } });
        });
      }
      Vfx.burst(from, { n: 8, color: f.color, speed: 2.5, grav: 0 }); Sfx.play(a.proj === 'arrow' ? 'bow' : 'cast', { at: from, big: a.big, quiet: !(f.isPlayer || tg === S.player) });
      return;
    }
    const yaw = f.yaw;
    Vfx.slash(f.pos, yaw, { radius: f.range * 0.85, width: 0.7 * f.scale, color: f.color, flip: a.flip, tilt: a.heavy ? 0.5 : 0.22, y: 1.0 * f.scale, arc: a.heavy ? 2.8 : 2.2 });
    if (a.ring) { const rp = f.pos.clone().addScaledVector(fwd(f), 1.2); Vfx.ring(rp, { color: f.color, radius: a.ring, k: 2 }); Phys.impact(rp, { r: a.ring, rocks: 8, dust: 7, hot: 0.55, glow: f.color, size: 0.15, speed: 4, up: 4.5 }); }
    else if (a.heavy) Phys.dust(f.pos.clone().addScaledVector(fwd(f), 0.9), { n: 3, size: 0.5, out: 1.4, spread: 0.3 });
    const fw = fwd(f);
    enemiesOf(f).forEach(e => {
      tmp.subVectors(e.pos, f.pos); tmp.y = 0; const d = tmp.length();
      if (d > f.range + e.radius + 0.35) return;
      if (d > 1.1 * f.scale && tmp.normalize().dot(fw) < 0.25) return;
      damage(f, e, a.mult, { heavy: a.heavy, fromAtk: true });
    });
  }

  function dodge(f) {
    if (!f.alive || S.over || S.frozen || (f.cds.dodge || 0) > 0) return;
    if (!(canAct(f) || (f.state === 'atk' && (f.hitDone || f.cls.cancel)))) return;
    const dir = f.intent.lengthSq() > 0.01 ? f.intent.clone().normalize() : fwd(f).negate();
    f.yaw = Math.atan2(dir.x, dir.z);
    f.state = 'dodge'; f.st = 0; f.dodgeDir = dir; f.iframe = 0.38; f.cds.dodge = f.cls.dodgeCd || 0.85;
    if (f.cls.dodgeCd) f.buffs.counter = 1.3; // คู่มีด: หลบแล้วตีสวนแรงขึ้น
    f.hero.play('Roll', { speed: 1.5, restart: true, fade: 0.05 });
    f.trail && f.trail.set(0);
    Vfx.burst(f.pos.clone().setY(0.2), { n: 4, color: f.color, speed: 2, flat: true, grav: 0 }); Phys.dust(f.pos, { n: 4, size: 0.55, out: 1.6, spread: 0.3, up: 0.4 }); if (f.isPlayer) Sfx.play('dodge', { at: f.pos });
  }

  function setBlock(f, on) {
    if (on) {
      if (!canAct(f) || f.state === 'block') return;
      f.state = 'block'; f.st = 0;
      // ถือโล่: ยกโล่เฉพาะครึ่งบน ขาเดินหน้า/ถอยได้ (เดินฝ่ากระสุนเข้าหาพลธนู)
      if (f.shield) f.hero.upper('Idle_Shield_Loop', { loop: true, speed: 1.4, fade: 0.08 });
      else f.hero.play('Sword_Block', { speed: 1.4, fade: 0.08 });
      f.bubble.set(f.shield ? 0.9 : 0.6);
    } else if (f.state === 'block') { f.state = 'idle'; f.bubble.set(0); f.hero.upperOff(0.12); }
  }

  /* ---------- ความเสียหาย ---------- */
  function damage(src, dst, mult, o) {
    o = o || {};
    // โหมดปาร์ตี้ (63-party.js): ร่างเพื่อนที่เล่นท่าซ้ำบนจอเรา ไม่ทำดาเมจจริง ยกเว้นดวลกันเอง ท่าของเพื่อนที่โดนตัวเราบนจอเรา = โดนจริง
    if (src.ghost && !(src.pvp && dst.isPlayer)) return 0;
    if (dst.ghost) return S.mode.ghostHit ? S.mode.ghostHit(src, dst, mult, o) : 0; // เราตีร่างเพื่อน: แค่ภาพ ดาเมจจริงคิดบนเครื่องเพื่อน
    if (!dst.alive || S.over) return 0;
    const at = o.at || chest(dst);
    if (dst.iframe > 0 && !o.dot) { if (dst.isPlayer || src.isPlayer) Vfx.num(at, 'หลบได้!', 'info'); return 0; }
    // คู่มีด: เบี่ยงตัวหลบเองตามโอกาส (ไม่หลบตอนโดนมึน/แช่แข็ง)
    if (dst.cls && dst.cls.evade && !o.reflected && !o.dot && dst.state !== 'hit' && Math.random() < dst.cls.evade) {
      if (dst.isPlayer || src.isPlayer ) { Vfx.num(at, 'MISS', 'miss'); Sfx.play('dodge', { at }); }
      if (dst.cls.dodgeCd) dst.buffs.counter = Math.max(dst.buffs.counter || 0, 1.3); // หลบเองก็ได้ตีสวน
      tmp.subVectors(dst.pos, src.pos).setY(0); dst.kb.add(V().set(tmp.z, 0, -tmp.x).normalize().multiplyScalar(Math.random() < 0.5 ? 3 : -3));
      return 0;
    }
    if (dst.buffs.reflect > 0 && !o.reflected && !o.dot && src !== dst) {
      Vfx.num(at, 'สะท้อน!', 'info'); Vfx.burst(at, { n: 12, color: '#ffd34f', speed: 6 }); dst.plates && dst.plates.hit();
      const pw = dst.reflectPw || 1.2;
      damage(dst, src, mult * pw, { reflected: true, heavy: true });
      return 0;
    }
    let crit = false;
    if (o.fromAtk && src.buffs.crit > 0) { crit = true; src.buffs.crit--; } else if (!src.noCrit && !o.dot && Math.random() < (src.cls && src.cls.crit != null ? src.cls.crit : 0.08)) crit = true; // ดาบคู่ 25% ธนู 22% สายอื่น 8%
    let dmg = src.atk * mult * (0.9 + Math.random() * 0.2) * (crit ? 1.8 : 1) * (1 - dst.def) * (src.buffs.atkUp > 0 ? 1.25 : 1) * (src.buffs.team > 0 ? 1.4 : 1);
    if (o.proj && dst.cls && dst.cls.projDef) dmg *= 1 - dst.cls.projDef;     // สายประชิดทนกระสุนกว่า
    if (dst.buffs.guard > 0) dmg *= 0.6;                                       // ระหว่างพุ่งทะลวง
    if (dst.takeMul) dmg *= dst.takeMul(o, src);                              // บอสล่า: ล้มอยู่โดนแรงขึ้น
    if (o.fromAtk && src.buffs.counter > 0) { dmg *= 1.5; src.buffs.counter = 0; if (src.isPlayer || dst.isPlayer) Vfx.num(chest(dst).add(UP), 'สวนกลับ!', 'info'); }
    let blocked = false, auto = false;
    // โล่กันเอง: ถือโล่อยู่ ไม่ได้มึน/ล้ม/กำลังออกท่า และโดนจากด้านหน้า มีโอกาสกันให้เองโดยไม่ต้องกดป้องกัน (ท่าหนักกันได้ครึ่งโอกาส)
    if (dst.shield && dst.cls && dst.cls.passBlock && !o.dot && !o.reflected && dst.state !== 'block' && dst.state !== 'hit' && dst.state !== 'stun' && dst.state !== 'down' && dst.state !== 'dead') {
      tmp.subVectors(src.pos, dst.pos).setY(0).normalize();
      if (tmp.dot(fwd(dst, tmp2)) > 0 && Math.random() < dst.cls.passBlock * (o.heavy ? 0.5 : 1)) { dmg *= o.heavy ? 0.45 : 0.25; blocked = auto = true; }
    }
    if (dst.state === 'block' && !o.dot) {
      tmp.subVectors(src.pos, dst.pos).setY(0).normalize();
      if (tmp.dot(fwd(dst, tmp2)) > -0.2) {
        if (o.heavy && !dst.shield) { dmg *= 0.55; guardBreak(dst); }
        else { dmg *= dst.shield ? (o.proj ? 0.3 : 0.15) : 0.3; blocked = true; }
      }
    }
    dmg = Math.max(1, Math.round(dmg));
    if (dst.immortal) {
      // บอสห้องเรียน: ดาเมจจริงคิดที่เซิร์ฟเวอร์ (ตอบคำถามถูก) การตีปกติแค่ทำให้บอสสะดุ้ง
      Vfx.burst(at, { n: 10, color: src.color, speed: 4 }); dst.flash = 1; src.ult = Math.min(100, src.ult + 2);
      return 0;
    }
    dst.hp = Math.max(0, dst.hp - dmg);
    src.ult = Math.min(100, src.ult + dmg / dst.maxHp * 70);
    dst.ult = Math.min(100, dst.ult + dmg / dst.maxHp * 45);
    dst.flash = 1;
    const cls = crit ? 'crit' : (dst.isPlayer ? 'me' : '');
    Vfx.num(at, (blocked ? '🛡 ' : '') + dmg, cls);
    if (auto && (dst.isPlayer || src.isPlayer)) { Vfx.num(chest(dst).add(UP), 'BLOCK', 'blk'); if (dst.state === 'idle' || dst.state === 'move') { dst.hero.upper('Idle_Shield_Loop', { loop: true, speed: 1.4, fade: 0.05 }); later(0.38, () => { if (dst.alive && dst.state !== 'block') dst.hero.upperOff(0.15); }); } }
    /* เอฟเฟกต์ตอนโดนแยกตามสายอาวุธ (เฉพาะจังหวะที่ผู้เล่นเกี่ยวข้อง นอกนั้นใช้ประกายแบบเบา) + ตัวนับคอมโบของผู้เล่น */
    if (blocked || o.dot || !(src.isPlayer || dst.isPlayer)) Vfx.burst(at, { n: crit ? 30 : 16, color: blocked ? '#ffd34f' : src.color, color2: '#ffffff', speed: crit ? 7 : 5, size: 0.24 });
    else Vfx.hitFx(at, { style: src.style, color: src.color, dir: tmp.subVectors(dst.pos, src.pos), crit, heavy: o.heavy });
    if (src.isPlayer && !o.dot) { S.cmbN = (S.cmbT > 0 ? S.cmbN || 0 : 0) + 1; S.cmbT = 2.4; Vfx.combo(S.cmbN); if (S.cmbN % 10 === 0) Vfx.num(chest(src).add(UP), S.cmbN >= 30 ? 'สุดยอด!' : S.cmbN >= 20 ? 'เยี่ยมมาก!' : 'เก่งมาก!', 'info'); }
    else if (dst.isPlayer && !blocked && !o.dot && S.cmbN) { S.cmbN = 0; S.cmbT = 0; Vfx.combo(0); }
    if (src.isPlayer || dst.isPlayer) { Sfx.play(blocked ? 'block' : 'hit', { at, crit, heavy: o.heavy, style: src.style, proj: o.proj, big: !!dst.boss, shield: dst.shield }); Engine.hitstop(crit || o.heavy ? 0.09 : 0.045); S.shake = Math.max(S.shake, crit || o.heavy ? 0.22 : 0.1); if (crit) Engine.kick(0.012); }
    if (dst.isPlayer && dmg > dst.maxHp * 0.06) Engine.flash('#ff2e63', 0.18);
    tmp.subVectors(dst.pos, src.pos).setY(0); if (tmp.lengthSq() < 1e-4) tmp.set(0, 0, 1); tmp.normalize();
    if (!blocked) {
      dst.kb.addScaledVector(tmp, (o.kb || (o.heavy ? 7 : 2.4)) * (dst.kbMul != null ? dst.kbMul : 1) * (o.proj && !o.heavy && dst.cls && dst.cls.projPoise ? 0.35 : 1));
      // สายประชิดไม่สะดุ้งจากลูกธนู/ลูกเวทธรรมดา (ลูกใหญ่ยังสะดุ้ง) จึงเดินฝ่ากระสุนเข้าไปได้
      const poise = o.proj && !o.heavy && dst.cls && dst.cls.projPoise;
      if (dst.armor <= 0 && dst.state !== 'ult' && dst.state !== 'skill' && !o.noReact && !poise && !(dst.steadyT > 0 && !o.heavy)) hitReact(dst, o.heavy);
      dst.hero.setExpr(o.heavy ? 'Surprised' : 'Angry', 0.8); dst.exprT = 0.6;
    } else dst.kb.addScaledVector(tmp, (o.kb ? o.kb * 0.3 : 1.2) * (dst.kbMul != null ? dst.kbMul : 1));
    S.dealt[src.team] = (S.dealt[src.team] || 0) + dmg;
    dst.onDamaged && dst.onDamaged(dmg, o, src);
    if (dst.hp <= 0) die(dst, src);
    return dmg;
  }
  function hitReact(f, heavy) {
    f.state = 'hit'; f.st = 0; f.hitL = heavy ? 0.62 : 0.32; f.trail && f.trail.set(0); f.bubble.set(0);
    if (f.cls && f.cls.steady) f.steadyT = f.hitL + f.cls.steady;
    f.hero.play(heavy ? 'Hit_Knockback' : (Math.random() < 0.5 ? 'Hit_Chest' : 'Hit_Head'), { speed: heavy ? 1.3 : 1.6, restart: true, fade: 0.05 });
  }
  function guardBreak(f) {
    f.state = 'hit'; f.st = 0; f.hitL = 0.8; f.bubble.set(0);
    f.hero.play(f.shield ? 'Idle_Shield_Break' : 'Hit_Knockback', { speed: 1.2, restart: true });
    Vfx.num(chest(f), 'การ์ดแตก!', 'info');
  }
  function heal(f, amt) {
    amt = Math.round(amt); f.hp = Math.min(f.maxHp, f.hp + amt);
    Vfx.num(chest(f), '+' + amt, 'heal'); Sfx.play('heal', { at: f.pos }); Vfx.heal(f.pos);
  }
  function die(f, by) {
    f.alive = false; f.state = 'dead'; f.st = 0; f.trail && f.trail.set(0); f.bubble.set(0);
    f.hero.play('Death01', { speed: 1, restart: true, fade: 0.08 }); if (!f.boss) Sfx.play('ko', { at: f.pos }); f.hero.setExpr('Sorrow', 0.9);
    Vfx.burst(chest(f), { n: 26, color: f.spec.glitch ? '#ff2e63' : by.color, color2: '#ffffff', speed: 7 });
    if (by && (by.isPlayer || f.isPlayer || f.boss)) Vfx.koFx(f.pos.clone(), f.spec.glitch ? '#ff2e63' : (by.color || '#ffd34f'));
    later(0.55, () => { if (S) Phys.dust(f.pos, { n: 6, size: 0.8, out: 1.6, spread: 0.6 }); });
    if (by && by.isPlayer) { Engine.slowmo(0.25); setTimeout(() => S && !S.over && Engine.slowmo(1), 450); }
    S.mode.onDeath && S.mode.onDeath(f, by);
  }

  /* ---------- สกิล ---------- */
  /* ร่ายสกิล 1 ตัว (ทั้งชุดประจำสายและสกิลประจำอาวุธ): มี kind = ท่าในตาราง SK · ไม่มี = ท่าในตาราง CSK ตาม id
     คืน false = ใช้ไม่ได้ตอนนี้ (เช่น เป้าไกลเกิน) จะไม่เสียคูลดาวน์ */
  function cast(f, sk) {
    const fn = sk.kind ? SK[sk.kind] : CSK[sk.id]; if (!fn) return false;
    if (f.state === 'block') setBlock(f, false);
    f.bubble.set(0);
    return fn(f, sk) !== false;
  }
  function useSkill(f, i) {
    const sk = f.skills[i]; if (!sk || (f.cds[sk.id] || 0) > 0 || !canAct(f)) return false;
    if (!cast(f, sk)) return false;
    f.cds[sk.id] = sk.cd;
    if (f.isPlayer) Vfx.num(chest(f).add(UP), sk.th, 'info'); Sfx.play('skill', { kind: sk.kind, at: f.pos, quiet: !f.isPlayer });
    return true;
  }
  function lock(f, clip, L, o) { f.state = 'skill'; f.st = 0; f.lockL = L; f.armor = L; if (clip) f.hero.play(clip, Object.assign({ restart: true, fade: 0.06 }, o || {})); }
  const later = (t, fn) => S.timers.push({ t, fn });
  const SK = {
    dash3(f, sk) {
      lock(f, 'Sword_Dash_RM', 0.75, { speed: 1.6 });
      for (let k = 0; k < 3; k++) later(k * 0.22, () => {
        const t = faceTarget(f, 12); if (!t || !f.alive) return;
        const dir = tmp.subVectors(t.pos, f.pos).setY(0); const d = dir.length(); dir.normalize();
        const from = f.pos.clone().setY(0);
        f.pos.addScaledVector(dir, Math.max(0, d - 1.0)); f.pos.addScaledVector(V().set(dir.z, 0, -dir.x), (k - 1) * 0.6);
        // ร่องเท้าลากบนพื้น + ฝุ่นตรงจุดออกตัว + เศษหินตรงจุดหยุด
        const mv = V().subVectors(f.pos, from).setY(0), ml = mv.length();
        if (ml > 0.4) Phys.decal(from, { kind: 2, len: ml, yaw: Math.atan2(mv.x, mv.z), w: 0.7, hot: 0.6, glow: f.color, life: 2.4 });
        Phys.dust(from, { n: 3, size: 0.55, out: 1.2, spread: 0.3 }); Phys.rocks(f.pos, { n: 4, dir: mv.normalize(), speed: 3, up: 4, size: 0.13 });
        Vfx.slash(f.pos, f.yaw, { radius: 1.9, width: 0.75, color: f.color, flip: k % 2 === 1, tilt: 0.1 + k * 0.3, k: 3.6 });
        Vfx.slash(f.pos, f.yaw, { radius: 1.75, width: 0.3, color: '#ffffff', flip: k % 2 === 1, tilt: 0.1 + k * 0.3, k: 2.2, dur: 0.18 });
        Vfx.burst(chest(f), { n: 8, color: f.color, color2: '#ffffff', speed: 5, flat: true, grav: 0, size: 0.2 });
        if (k === 2) Vfx.ring(f.pos, { color: f.color, radius: 2.4, dur: 0.35, k: 2.2 });
        if (t.pos.distanceTo(f.pos) < 2.2 + t.radius) damage(f, t, sk.power * 2, { fromAtk: false });
      });
    },
    reflect(f, sk) { lock(f, 'Shield_OneShot', 0.4, { speed: 1.5 }); f.buffs.reflect = sk.dur || 3; f.reflectPw = sk.power; Vfx.ring(f.pos, { color: '#ffc93a', radius: 1.8, dur: 0.4, k: 2 }); Vfx.burst(chest(f), { n: 14, color: '#ffc93a', color2: '#fff3c4', speed: 4, up: 1.5, size: 0.2 }); shieldPlates(f); },
    turret(f, sk) {
      lock(f, 'Interact', 0.5, { speed: 1.6 });
      // ป้อมปืนช่างตกจากฟ้าลงพื้น แล้วหันหัวเล็งยิงเอง ลำกล้องสลับซ้ายขวา มีแรงถีบ ปลอกกระสุนเด้งออกข้าง
      const T = Phys.turretModel(), g = T.g;
      const at = f.pos.clone().addScaledVector(V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)), 1.3).setY(0);
      g.position.copy(at).setY(3.4); g.rotation.y = 0; S.scene.add(g);
      let vy = 0, landed = false, life = 7, cd = 0.5, side = 0, aim = f.yaw, sink = 0;
      S.props.push({
        update(dt) {
          if (!landed) {
            vy -= 32 * dt; g.position.y += vy * dt;
            if (g.position.y <= 0) { g.position.y = 0; landed = true; Phys.dustRing(at, 0.3, { n: 8, out: 2.4, size: 0.6 }); Phys.rocks(at, { n: 5, speed: 3, up: 4, size: 0.12 }); Vfx.ring(at, { color: '#ffab2e', radius: 1.3, dur: 0.35, k: 2 }); }
            return true;
          }
          if (sink > 0) { sink += dt; g.position.y = -sink * 2.4; if (sink > 0.55 || S.over) { S.scene.remove(g); return false; } return true; }
          life -= dt; cd -= dt;
          const t = target({ pos: g.position, team: f.team });
          if (t) aim = turn(aim, Math.atan2(t.pos.x - g.position.x, t.pos.z - g.position.z), dt * 8);
          T.head.rotation.y = aim;
          T.barrels.forEach(b => { b.kick = Math.max(0, b.kick - dt * 7); b.g.position.z = b.z0 - b.kick * 0.09; b.fl.visible = b.kick > 0.7; });
          if (cd <= 0 && t && t.pos.distanceTo(g.position) < 14) {
            cd = 0.7; const b = T.barrels[side]; b.kick = 1;
            const from = V(); b.fl.getWorldPosition(from);
            Vfx.shoot({ from, to: () => chest(t), speed: 24, color: '#ffab2e', size: 0.12, kind: 'bullet', homing: 2, onHit: (p) => { if (wallBlocks(from, p, f.team)) wallChip(p); else damage(f, t, sk.power * 2, { proj: true, noReact: true, kb: 0.6 }); } });
            const cp = V(); T.head.getWorldPosition(cp); cp.y += 0.04;
            Phys.casing(cp, V().set(Math.cos(aim), 0, -Math.sin(aim)).multiplyScalar(side ? -1 : 1));
            side = 1 - side;
          }
          if (life <= 0 || S.over) { sink = 0.001; Phys.dust(at, { n: 5, size: 0.7, out: 1.2, spread: 0.4 }); }
          return true;
        }
      });
    },
    wall(f, sk) {
      lock(f, 'Shield_OneShot', 0.45, { speed: 1.4 });
      const t = faceTarget(f);
      // กำแพงบล็อกหิน 3×2 ก้อน ดันตัวขึ้นจากพื้นทีละก้อน · หมดเวลาแล้วพังร่วงลงพื้น
      const g = new THREE.Group();
      g.position.copy(f.pos).addScaledVector(fwd(f), 1.7); g.position.y = 1.1; g.rotation.y = f.yaw;
      const blocks = [];
      [-0.55, 0.53].forEach((y, row) => [-1, 0, 1].forEach((x, c) => {
        const b = Phys.block(0.95 - Math.random() * 0.04, row ? 1.0 : 1.06, 0.42 + Math.random() * 0.06, ((row * 3 + c) % 3) * 0.5);
        b.position.set(x + (Math.random() - 0.5) * 0.03, y - 2.4, (Math.random() - 0.5) * 0.05); b.rotation.y = (Math.random() - 0.5) * 0.05;
        g.add(b); blocks.push({ b, y0: y, d: (row * 3 + c) * 0.035 });
      }));
      const edge = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.02, 0.46), Mats.glow('#ffd34f', 1.6)); edge.position.y = 1.04; edge.visible = false; g.add(edge);
      S.scene.add(g); g.updateMatrixWorld();
      const w = { mesh: g, team: f.team, life: 5, inv: new THREE.Matrix4().copy(g.matrixWorld).invert() };
      S.walls.push(w);
      const wc = g.position.clone().setY(0);
      enemiesOf(f).forEach(e => { if (e.pos.distanceTo(wc) > 2.6 + e.radius) return; damage(f, e, sk.power * 2, { heavy: true, kb: 9 }); });
      Vfx.ring(wc, { color: '#ffd34f', radius: 2.6, dur: 0.35, k: 2 });
      const base = g.position.clone().setY(0), side = V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw));
      [-1.1, 0, 1.1].forEach(k => Phys.dust(base.clone().addScaledVector(side, k), { n: 2, size: 0.8, out: 1.3, spread: 0.3 }));
      Phys.rocks(base, { n: 8, speed: 3, up: 5, size: 0.15, ring: 1.2 });
      let t0 = 0;
      S.props.push({
        update(dt) {
          t0 += dt; w.life -= dt;
          blocks.forEach(o => { const k = Math.min(1, Math.max(0, (t0 - o.d) / 0.2)); const e = 1 - Math.pow(1 - k, 3); o.b.position.y = o.y0 - 2.4 * (1 - e) + Math.sin(k * Math.PI) * 0.05; });
          edge.visible = t0 > 0.3; edge.material.opacity = Math.min(1, w.life * 2);
          if (w.life <= 0 || S.over) {
            S.walls.splice(S.walls.indexOf(w), 1);
            if (!S.over) {
              g.updateMatrixWorld(true);
              blocks.forEach(o => Phys.loose(o.b, { v: V().set((Math.random() - 0.5) * 3, 1 + Math.random() * 2, (Math.random() - 0.5) * 3), w: V().set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 6), life: 1.3, r: 0.3 }));
              Phys.dust(base, { n: 6, size: 1.0, out: 1.6, spread: 1.4 });
            }
            S.scene.remove(g); edge.geometry.dispose(); edge.material.dispose();
            return false;
          }
          return true;
        }
      });
    },
    ring(f, sk) {
      lock(f, 'Spell_Simple_Enter', 0.45, { speed: 1.5 });
      // ไฟร์วอลล์: วงกำแพงไฟลุกพรึ่บจากพื้นรอบตัว เปลวไหววนรอบ (shader ไฟจริง 2 ชั้น) พื้นเป็นวงไฟร้อน + ตารางหกเหลี่ยมสแกน
      // ลูกไฟเล็กลอยขึ้นตลอด ควันบาง ๆ จากยอดเปลว ตอนจบเปลวมอดลงพื้นเหลือควันกับถ่านแดง
      const R = 2.6, FW = Vfx.fireWall(R), grp = FW.grp; grp.position.copy(f.pos).setY(0); S.scene.add(grp);
      Phys.dustRing(f.pos, R * 0.6, { n: 10, out: 3.5, size: 0.7, alpha: 0.35, color: '#5a4a48', light: 0 });
      Engine.flash('#ff7a2a', 0.08); S.shake = Math.max(S.shake || 0, 0.12);
      const LIFE = 4.2, wp = V(); let life = LIFE, tick = 0.15, tt = 0, ended = false;
      const ember = (big) => {
        const a = Math.random() * 6.283, r = R * (0.92 + Math.random() * 0.2);
        wp.set(grp.position.x + Math.cos(a) * r, 0.15 + Math.random() * (big ? 0.3 : 1.2), grp.position.z + Math.sin(a) * r);
        const out = big ? 2.4 + Math.random() * 2 : (Math.random() - 0.4) * 0.6, tg = -Math.sin(a) * 0.5, tz = Math.cos(a) * 0.5;
        Vfx.spark(wp, { x: Math.cos(a) * out + tg, y: big ? 2 + Math.random() * 3 : 1.2 + Math.random() * 2.2, z: Math.sin(a) * out + tz }, Math.random() < 0.6 ? '#ff8a2a' : '#ffd36a', big ? 0.2 : 0.09 + Math.random() * 0.1, 0.7 + Math.random() * 0.8, big ? 4 : -0.6, big ? 1.2 : 0.7);
      };
      for (let k = 0; k < 34; k++) ember(true);
      S.props.push({
        update(dt) {
          life -= dt; tick -= dt; tt += dt;
          grp.position.x = f.pos.x; grp.position.z = f.pos.z;
          const rise = Math.min(1, tt / 0.28), e = 1 - Math.pow(1 - rise, 3);
          const fall = Math.max(0, Math.min(1, life / 0.5));
          const grow = (e * (1 + Math.sin(Math.min(1, tt / 0.5) * Math.PI) * 0.3)) * (0.15 + 0.85 * fall) + Math.sin(tt * 7) * 0.02;
          FW.set(Math.max(0.001, grow), Math.min(1, tt / 0.08) * Math.min(1, life / 0.35 + 0.2), 0.35 + 0.65 * e);
          const rate = (fall > 0 ? 70 : 0) * dt; for (let k = 0; k < Math.floor(rate) + (Math.random() < rate % 1 ? 1 : 0); k++) ember(false);
          if (Math.random() < dt * 9 * fall) { const a = Math.random() * 6.283; Phys.puff(V().set(grp.position.x + Math.cos(a) * R, 1.4 + Math.random() * 0.5, grp.position.z + Math.sin(a) * R), { size: 0.45, grow: 1.1, life: 1.3, alpha: 0.22, color: '#3d3438', light: 0, rise: 1.3, drag: 1 }); }
          if (!ended && life < 0.4) {
            ended = true;
            for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283 + Math.random() * 0.4; Phys.puff(V().set(grp.position.x + Math.cos(a) * R, 0.3, grp.position.z + Math.sin(a) * R), { vx: Math.cos(a) * 0.6, vz: Math.sin(a) * 0.6, vy: 0.8, size: 0.6, grow: 1.4, life: 1.6, alpha: 0.32, color: '#463c3e', light: 0, rise: 0.9, drag: 1.4 }); }
            for (let k = 0; k < 20; k++) ember(true);
          }
          if (tick <= 0) {
            tick = 0.5;
            enemiesOf(f).forEach(e => {
              if (e.pos.distanceTo(f.pos) < R + e.radius) { damage(f, e, sk.power * 2, {}); Vfx.burst(chest(e), { n: 10, color: '#ff7a2a', color2: '#ffd36a', speed: 3, up: 2.5, grav: -1, size: 0.22 }); }
            });
          }
          if (life <= 0 || !f.alive || S.over) { FW.dispose(); return false; }
          return true;
        }
      });
    },
    homing(f, sk) {
      lock(f, 'Spell_Simple_Shoot', 0.6, { speed: 1.3 });
      const t = faceTarget(f); if (!t) return;
      // แพ็กเก็ตข้อมูลเป็นลูกบาศก์โลหะ ขอบเรืองเขียว หมุนตีลังกา โดนแล้วแตกเป็นก้อนเล็ก
      for (let k = 0, N = sk.n || 6; k < N; k++) later(0.12 + k * 0.08, () => {
        if (!t.alive) return;
        const from = castPt(f).addScaledVector(V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)), (k % 2 ? 1 : -1) * (0.08 + k * 0.03));
        Vfx.shoot({ from, to: () => chest(t), speed: 13, color: '#6dff8e', size: 0.17, kind: 'packet', trail: '#5dff7a', trailW: 0.1, trailN: 10, homing: 5, arc: 6, maxT: 2.5, onHit: (p) => { if (wallBlocks(from, p, f.team)) wallChip(p); else { damage(f, t, sk.power * 2, { proj: true }); Vfx.burst(p, { n: 6, color: '#6dff8e' }); } } });
      });
    },
    beam(f, sk) {
      lock(f, 'Spell_Simple_Shoot', 0.7, { speed: 1.0 });
      faceTarget(f);
      later(0.22, () => {
        // หอกเวกเตอร์พุ่งไปจริง ทิ้งลำแสงบาง ๆ ไถพื้นเป็นร่อง แล้วปักพื้นและแตกเป็นผลึก
        const L = 14, g = new THREE.CylinderGeometry(0.07, 0.07, L, 12, 1, true); g.rotateX(Math.PI / 2); g.translate(0, 0, L / 2);
        const core = new THREE.Mesh(g, Mats.glow('#ffffff', 2.6)); const halo = new THREE.Mesh(g, Mats.glow('#ff4fb8', 1.2)); halo.scale.set(2.4, 2.4, 1);
        const grp = new THREE.Group(); grp.add(core, halo); const start = castPt(f); grp.position.copy(start); grp.rotation.y = f.yaw; S.scene.add(grp);
        S.shake = 0.18;
        const fw = fwd(f), base = f.pos.clone().setY(0);
        enemiesOf(f).forEach(e => { tmp.subVectors(e.pos, f.pos).setY(0); const along = tmp.dot(fw); if (along < 0 || along > L) return; const side = tmp.addScaledVector(fw, -along).length(); if (side < 1.0 + e.radius) damage(f, e, sk.power * 2, { heavy: true }); });
        Phys.decal(base, { kind: 2, len: L, yaw: f.yaw, w: 1.1, hot: 0.9, glow: '#ff4fb8', life: 3.5 });
        const lance = Phys.lance('#ff4fb8'); lance.rotation.order = 'YXZ'; lance.rotation.y = f.yaw; lance.position.copy(start); S.scene.add(lance);
        let life = 0.4, tt = 0, emitted = 0, stuck = false;
        S.props.push({
          update(dt) {
            tt += dt; life -= dt;
            grp.scale.set(Math.max(0.01, life / 0.4), Math.max(0.01, life / 0.4), 1);
            if (!stuck) {
              const k = Math.min(1, tt / 0.22);
              lance.position.copy(start).addScaledVector(fw, k * L); lance.position.y = start.y + (0.55 - start.y) * k * k;
              while (emitted < Math.floor(k * 9)) { emitted++; const p = base.clone().addScaledVector(fw, emitted / 9 * L); Phys.rocks(p, { n: 2, speed: 2.5, up: 4.5, size: 0.13 }); Phys.dust(p, { n: 1, size: 0.6, out: 1 }); }
              if (k >= 1) {
                stuck = true; lance.rotation.x = 0.5; lance.position.y = 0.55;
                const end = base.clone().addScaledVector(fw, L);
                Phys.impact(end, { r: 1.7, rocks: 8, dust: 6, hot: 0.8, glow: '#ff4fb8', size: 0.15 });
                Phys.stick(lance, { life: 0.9, wobble: 0.1 });
                later(0.9, () => { const tp = end.clone().setY(0.9); Phys.shards(tp, { n: 12, color: '#ff4fb8', size: 0.1, speed: 4 }); });
              }
            }
            if (life <= 0 && stuck) { S.scene.remove(grp); g.dispose(); core.material.dispose(); halo.material.dispose(); return false; }
            return true;
          }
        });
      });
    },
    crit3(f, sk) { lock(f, 'Yes', 0.45, { speed: 1.6 }); f.buffs.crit = sk.n || 3; Vfx.pillar(f.pos, { color: '#ff4fb8', h: 3.5, r: 0.6 }); Vfx.burst(chest(f), { n: 12, color: '#ff4fb8', color2: '#ffd34f', speed: 4, up: 2 }); critGems(f); },
    nova(f, sk) {
      lock(f, 'Spell_Simple_Exit', 0.5, { speed: 1.4 });
      later(0.15, () => {
        Vfx.ring(f.pos, { color: '#a77bff', radius: 4.5, dur: 0.45, k: 3 }); Vfx.ring(f.pos, { color: '#ffffff', radius: 3.2, dur: 0.35, k: 2 });
        Vfx.burst(chest(f), { n: 22, color: '#a77bff', color2: '#5ef2d6', speed: 9, flat: true, grav: 0 });
        Phys.impact(f.pos, { r: 4.5, rocks: 20, dust: 16, hot: 0.9, glow: '#a77bff', speed: 9, up: 5 });
        S.shake = 0.25; Engine.flash('#a77bff', 0.15); Sfx.play('boom');
        enemiesOf(f).forEach(e => { if (e.pos.distanceTo(f.pos) < 4.2 + e.radius) { damage(f, e, sk.power * 2, { heavy: true }); tmp.subVectors(e.pos, f.pos).setY(0).normalize(); e.kb.addScaledVector(tmp, 10); } });
      });
    },
    heal(f, sk) { lock(f, 'Spell_Simple_Idle_Loop', 0.55); heal(f, f.maxHp * sk.power); Phys.leaves(f.pos, { n: 18 }); Phys.sprouts(f.pos, { n: 10 }); }
  };

  /* ---------- สกิลประจำอาวุธ (ปุ่มที่ 4) ทุกคลาสมีของตัวเอง ----------
     คืนค่า false = ใช้ไม่ได้ตอนนี้ (เช่น เป้าไกลเกิน) จะไม่เสียคูลดาวน์ */
  function useClassSkill(f) {
    const sk = f.wsk; if (!sk || (f.cds.cls || 0) > 0 || !canAct(f)) return false;
    if (!cast(f, sk)) return false;
    f.cds.cls = sk.cd;
    if (f.isPlayer) Vfx.num(chest(f).add(UP), sk.th, 'info');
    Sfx.play('skill', { kind: sk.kind, at: f.pos, quiet: !f.isPlayer });
    return true;
  }
  /* โดนทุกตัวที่อยู่ห่างเส้นทาง a›b ไม่เกิน w (ท่าพุ่งทะลุ คลื่นดาบ) · seen = ชุดกันโดนซ้ำ */
  function pathHit(f, a, b, w, mult, o, seen) {
    const ab = V().subVectors(b, a).setY(0), L = ab.length(); if (L > 1e-4) ab.divideScalar(L);
    let n = 0;
    enemiesOf(f).forEach(e => {
      if (seen && seen.has(e)) return;
      tmp.subVectors(e.pos, a).setY(0); const along = clamp(tmp.dot(ab), 0, L);
      if (tmp.addScaledVector(ab, -along).length() > w + e.radius) return;
      seen && seen.add(e); damage(f, e, mult, Object.assign({}, o)); n++;
    });
    return n;
  }
  /* ดึงจุดให้อยู่ในสนาม (ท่าพุ่ง/วาร์ปไม่ทะลุขอบ) */
  function inArena(p) { const R = S.R - 1.5, r = Math.hypot(p.x, p.z); if (r > R) { p.x *= R / r; p.z *= R / r; } return p; }
  /* แช่แข็ง: ขยับ/โจมตีไม่ได้ ท่าค้าง (ท่าไม้ตายและตอนหลบไม่โดน) */
  function freeze(e, L) {
    if (!e.alive || e.state === 'ult' || e.iframe > 0 || e.immortal) return false;
    if (e.onFreeze) return e.onFreeze(L); // บอสล่า: ตัวใหญ่ แช่แข็งได้สั้นกว่าและคิดแยก
    e.state = 'hit'; e.st = 0; e.hitL = L; e.freezeT = L; e.trail && e.trail.set(0); e.bubble.set(0); e.leap = null; e.dash = null;
    Phys.ice(e.pos, { n: 8, r: 0.55 * e.scale, h: 1.15 * e.scale, hold: L });
    Vfx.num(chest(e).add(UP), 'แช่แข็ง!', 'info');
    return true;
  }
  const CSK = {
    /* นักดาบ: พุ่งประชิด ทิ้งร่องลากบนพื้น ฟันเมื่อถึง */
    flash(f, sk) {
      const t = target(f); if (!t) return false;
      const d0 = t.pos.distanceTo(f.pos); if (d0 > 10.5) return false;
      const dir = V().subVectors(t.pos, f.pos).setY(0).normalize(), dist = Math.max(0, d0 - Math.max(1.15 * t.scale, t.radius + 0.75));
      lock(f, 'Sword_Dash_RM', 0.45, { speed: 1.8 }); f.iframe = 0.3; f.yaw = Math.atan2(dir.x, dir.z);
      const from = f.pos.clone().setY(0);
      f.dash = { from: f.pos.clone(), to: f.pos.clone().addScaledVector(dir, dist), t: 0, L: 0.16 };
      Phys.dust(from, { n: 3, size: 0.6, out: 1.4, spread: 0.3 });
      const FC = '#38e8ff'; // สีประจำสกิล (สายฟ้าฟ้า ตามไอคอน) ไม่ขึ้นกับสีแสงอาวุธ
      if (dist > 0.5) Phys.decal(from, { kind: 2, len: dist, yaw: f.yaw, w: 0.6, hot: 0.7, glow: FC, life: 2.2 });
      f.trail && f.trail.set(1);
      if (dist > 0.5) {
        const a = from.clone().setY(0.95), b = f.dash.to.clone().setY(0.95);
        Vfx.streak(a, b, { color: FC, dark: '#0b3a8f', width: 0.42, dur: 0.35 });
        for (let k = 0; k < 3; k++) Vfx.streak(a.clone().setY(0.45 + k * 0.45), b.clone().setY(0.55 + k * 0.4), { color: '#bff6ff', dark: '#0b3a8f', width: 0.08, dur: 0.18 + k * 0.04, jit: 0.28 });
      }
      later(0.17, () => {
        if (!f.alive) return;
        Vfx.slash(f.pos, f.yaw, { radius: 1.9, width: 0.7, color: FC, tilt: 0.35, arc: 2.6, k: 3.2 });
        Vfx.slash(f.pos, f.yaw, { radius: 1.75, width: 0.28, color: '#ffffff', tilt: 0.35, arc: 2.4, k: 2, dur: 0.16 });
        Vfx.burst(chest(f).addScaledVector(dir, 0.9), { n: 10, color: FC, color2: '#ffffff', speed: 6, size: 0.22 });
        Phys.rocks(f.pos, { n: 5, dir, speed: 3.5, up: 4, size: 0.13 });
        if (t.alive && t.pos.distanceTo(f.pos) < f.range + t.radius + 0.6) damage(f, t, sk.power, { fromAtk: true });
      });
    },
    /* คู่มีด: ระเบิดควันจริง (ลูกระเบิดเล็กกระเด็น + ควันดำ) แล้วโผล่หลังเป้า แทงสองครั้ง */
    shadow(f, sk) {
      const t = target(f); if (!t || t.pos.distanceTo(f.pos) > 10.5) return false;
      const smoke = (p) => { Phys.dust(p, { n: 7, size: 0.9, out: 1.1, spread: 0.5, up: 0.8, color: '#4a2a78', light: 0.15, alpha: 0.55 }); Phys.rocks(p.clone().setY(0.3), { n: 5, speed: 2.5, up: 2.5, size: 0.06, color: '#2a2530' }); Vfx.burst(p.clone().setY(0.9), { n: 10, color: '#b06bff', color2: '#e0b8ff', speed: 3.5, size: 0.2, grav: -0.5 }); };
      const p0 = f.pos.clone();
      smoke(p0);
      const back = V().set(Math.sin(t.yaw), 0, Math.cos(t.yaw)).negate();
      f.pos.copy(t.pos).addScaledVector(back, Math.max(1.15 * t.scale, t.radius + 0.75)).setY(0); f.yaw = yawTo(f.pos, t.pos); f.iframe = 0.3;
      smoke(f.pos.clone());
      Vfx.streak(p0.setY(1.0), f.pos.clone().setY(1.0), { color: '#b06bff', dark: '#3a1670', width: 0.3, dur: 0.2 });
      Vfx.ring(f.pos, { color: '#a77bff', radius: 1.3, dur: 0.3, k: 1.8 });
      lock(f, 'Melee_Hook', 0.6, { speed: 1.7 });
      [0.1, 0.3].forEach((dl, k) => later(dl, () => {
        if (!f.alive || !t.alive) return;
        if (k) f.hero.play('Sword_Regular_B', { speed: 2.2, restart: true, fade: 0.03 });
        Vfx.slash(f.pos, f.yaw, { radius: 1.5, color: k ? '#ffffff' : f.color, flip: k === 1, tilt: 0.2 + k * 0.4, k: 2 });
        if (t.pos.distanceTo(f.pos) < f.range + t.radius + 0.6) damage(f, t, sk.power, { fromAtk: k === 1 });
      }));
    },
    /* อาวุธหนัก: วิ่งชน ไม่สะดุ้ง ลดดาเมจ ฝุ่นและหินกระจายตามทาง ชนแล้วเป้ากระเด็น */
    charge(f, sk) {
      const t = target(f);
      const dir = t ? V().subVectors(t.pos, f.pos).setY(0).normalize() : fwd(f);
      const dist = t ? clamp(t.pos.distanceTo(f.pos) - 0.4, 2, 9) : 6;
      lock(f, 'Sword_Dash_RM', 0.62, { speed: 1.15 }); f.armor = 0.7; f.buffs.guard = 0.7; f.yaw = Math.atan2(dir.x, dir.z);
      const L = 0.42, from = f.pos.clone();
      f.dash = { from, to: from.clone().addScaledVector(dir, dist), t: 0, L };
      Vfx.streak(from.clone().setY(1.0), f.dash.to.clone().setY(1.0), { color: '#fff1c8', dark: '#b98a3e', width: 0.6, dur: 0.5 });
      for (let k = -1; k <= 1; k += 2) Vfx.streak(from.clone().setY(0.6).addScaledVector(V().set(-dir.z, 0, dir.x), k * 0.55), f.dash.to.clone().setY(0.7).addScaledVector(V().set(-dir.z, 0, dir.x), k * 0.7), { color: '#eef6ff', dark: '#7f93b0', width: 0.16, dur: 0.4 });
      const hitSet = new Set(); let tt = 0, puff = 0;
      S.props.push({
        update(dt) {
          tt += dt; puff -= dt;
          if (puff <= 0 && tt < L) { puff = 0.06; Phys.dust(f.pos.clone(), { n: 1, size: 0.6, out: 0.6, spread: 0.2, up: 0.5 }); Phys.rocks(f.pos, { n: 1, speed: 2, up: 3, size: 0.1 }); }
          if (!f.alive || S.over) return false;
          enemiesOf(f).forEach(e => {
            if (hitSet.has(e) || e.pos.distanceTo(f.pos) > 1.3 + e.radius) return;
            hitSet.add(e); damage(f, e, sk.power, { heavy: true, fromAtk: false }); e.kb.addScaledVector(dir, 9);
            Phys.impact(e.pos.clone().addScaledVector(dir, -0.5), { r: 1.4, rocks: 7, dust: 5, hot: 0.5, glow: '#ffd34f', size: 0.14 }); Vfx.burst(chest(e), { n: 12, color: '#fff1c8', color2: '#ffd34f', speed: 7 });
            S.shake = Math.max(S.shake, 0.3); if (f.dash) f.dash = null;
          });
          return tt < L + 0.05;
        }
      });
    },
    /* พลธนู: ตีลังกาถอยหลัง ยิงธนูเถาวัลย์กลางอากาศ โดนแล้วเถาวัลย์งอกพันขา เดินช้า */
    leapshot(f, sk) {
      const t = target(f);
      const away = t ? V().subVectors(f.pos, t.pos).setY(0).normalize() : fwd(f).negate();
      if (t) f.yaw = yawTo(f.pos, t.pos);
      lock(f, 'Jump_Loop', 0.55, { speed: 1.2 }); f.iframe = 0.32; f.hero.upper('Pistol_Shoot', { speed: 1.4 });
      Phys.dust(f.pos.clone(), { n: 4, size: 0.6, out: 1.4, spread: 0.3 });
      f.leap = { from: f.pos.clone(), to: f.pos.clone().addScaledVector(away, 5), t: 0, L: 0.48, h: 1.25 };
      if (f.isPlayer) S.camPull = 0.7; // กระโดดถอยเข้าหากล้อง: ถอยกล้องออกชั่วครู่
      later(0.16, () => {
        if (!f.alive || !t || !t.alive) return;
        const from = muzzle(f, 'arrow'); const fromC = from.clone();
        const c = chest(t), aim = c.clone().addScaledVector(t.vel, c.distanceTo(from) / 30 * 0.55); aim.y = c.y; aim.sub(from).setLength(30).add(from);
        Vfx.shoot({ from, to: aim, hitTo: () => chest(t), speed: 30, color: '#6dff8e', size: 0.32, kind: 'arrow', trail: '#5dff7a', trailW: 0.34, hitR: t.hitR || 0.75 * t.scale, maxT: 0.9,
          onHit: (p) => { if (!S || S.over) return; if (wallBlocks(fromC, p, f.team)) { wallChip(p); return; } damage(f, t, sk.power, { proj: true, at: p }); if (t.alive) { t.buffs.slow = 1.6; Phys.sprouts(t.pos, { n: 8 }); Vfx.num(chest(t).add(UP), 'ช้าลง!', 'info'); } } });
        Sfx.play('shoot');
      });
      later(0.48, () => { if (f.alive) Phys.dust(f.pos.clone(), { n: 3, size: 0.55, out: 1.2, spread: 0.3 }); });
    },
    /* จอมเวท: ไอเย็นแผ่รอบตัว พื้นเป็นเกล็ดน้ำแข็ง ศัตรูในวงถูกแท่งน้ำแข็งงอกขังไว้ */
    frost(f, sk) {
      lock(f, 'Spell_Simple_Exit', 0.5, { speed: 1.4 });
      later(0.14, () => {
        if (!f.alive || S.over) return;
        Vfx.ring(f.pos, { color: '#9fe8ff', dark: '#1f7fd1', radius: 3.6, dur: 0.45, k: 2 }); Vfx.tele(f.pos, { r: 3.6, dur: 0.12, hold: 0.15, color: '#4fb8ff', dark: '#1f7fd1' });
        Phys.decal(f.pos, { kind: 0, r: 3.8, hot: 0.6, glow: '#bfefff', col: '#e6f7ff', life: 3 });
        for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, p = f.pos.clone().add(V().set(Math.cos(a) * 3.3, 0.4, Math.sin(a) * 3.3)); Phys.shards(p, { n: 2, color: '#cfefff', size: 0.08, speed: 2.5 }); }
        Phys.dust(f.pos.clone(), { n: 8, size: 0.8, out: 3.2, spread: 0.6, color: '#eef9ff', light: 1, alpha: 0.6 });
        enemiesOf(f).forEach(e => { if (e.pos.distanceTo(f.pos) < 3.6 + e.radius) { damage(f, e, sk.power, {}); freeze(e, sk.hold || 0.9); } });
      });
    },

    /* ---------- สกิลประจำอาวุธชุดใหม่ (6 ธ.ค. 69) ---------- */
    /* ขวานพิกเซล: ขว้างขวานจริง (โมเดลเดียวกับในมือ) หมุนตีลังกาออกไป แล้วบินกลับเข้ามือ ตีได้ทั้งขาไปและขากลับ */
    axethrow(f, sk) {
      const t = faceTarget(f);
      const dir = t ? V().subVectors(t.pos, f.pos).setY(0).normalize() : fwd(f);
      f.yaw = Math.atan2(dir.x, dir.z);
      lock(f, 'OverhandThrow', 0.5, { speed: 1.5 });
      later(0.2, () => {
        if (!f.alive || S.over) return;
        const wm = Weapons.build(f.look.weapon, f.spec.forge || 0, f.look.finish, { outline: false }); if (!wm) return;
        const inHand = f.hero.weaponMeshes[0]; if (inHand) inHand.visible = false;
        const o = wm.obj; o.rotation.order = 'YXZ'; o.rotation.y = f.yaw; S.scene.add(o);
        const hand = () => { const p = V(); (f.hero.sockets[f.hero.wpSide || 'r'] || f.hero.root).getWorldPosition(p); return p; };
        const start = hand(), far = f.pos.clone().addScaledVector(dir, 9.5).setY(1.1), side = V().set(dir.z, 0, -dir.x), farP = far.clone();
        let tt = 0, back = false, prev = start.clone(); const hits = [new Set(), new Set()];
        const AC = '#4fa8ff', rb = Vfx.ribbon({ color: AC, dark: '#123c8a', width: 0.3, n: 16 });
        const done = () => { rb.stop(); if (o.parent) o.parent.remove(o); wm.mats.forEach(m => m.dispose()); if (inHand) inHand.visible = true; };
        S.props.push({
          update(dt) {
            if (!S || S.over || f.disposed) { done(); return false; }
            tt += dt; o.rotation.x -= dt * 24;
            /* บูมเมอแรง: ขาไปโค้งออกขวา ขากลับโค้งทางซ้าย เห็นทั้งสองเส้นทาง */
            if (!back) { const k = Math.min(1, tt / 0.42), e = 1 - Math.pow(1 - k, 2); o.position.lerpVectors(start, far, e).addScaledVector(side, Math.sin(e * Math.PI) * 1.5); if (k >= 1) { back = true; tt = 0; farP.copy(o.position); } }
            else { const h = hand(), k = Math.min(1, tt / 0.4), e = k * k; o.position.lerpVectors(farP, h, e).addScaledVector(side, -Math.sin(e * Math.PI) * 1.3); if (o.position.distanceTo(h) < 0.5 || k >= 1 || tt > 1.2 || !f.alive) { Vfx.burst(h, { n: 6, color: AC, speed: 3 }); done(); return false; } }
            if (!back && wallBlocks(prev, o.position, f.team)) { wallChip(o.position.clone()); back = true; tt = 0; farP.copy(o.position); }
            rb.push(o.position);
            if (Math.random() < 0.6) Vfx.spark(o.position, { x: 0, y: 0, z: 0 }, AC, 0.2, 0.25, 0, 2);
            const hs = hits[back ? 1 : 0];
            enemiesOf(f).forEach(e => { if (hs.has(e)) return; tmp.subVectors(e.pos, o.position).setY(0); if (tmp.length() < 1.0 + e.radius) { hs.add(e); damage(f, e, sk.power, { at: o.position.clone(), kb: 3 }); } });
            prev.copy(o.position);
            return true;
          }
        });
      });
    },
    /* ค้อนดีบัก: ก้าวเข้าไปทุบหัว เป้ามึน มีดาวหมุนเหนือหัว (ถ้ายกการ์ดกันได้ไม่มึน) */
    bash(f, sk) {
      const t = target(f); if (!t || t.pos.distanceTo(f.pos) > 3.6 + t.radius) return false;
      const dir = V().subVectors(t.pos, f.pos).setY(0).normalize(); f.yaw = Math.atan2(dir.x, dir.z);
      const dist = Math.max(0, t.pos.distanceTo(f.pos) - Math.max(1.0 * t.scale, t.radius + 0.7));
      lock(f, 'Sword_Regular_C', 0.55, { speed: 1.5 });
      if (dist > 0.3) f.dash = { from: f.pos.clone(), to: f.pos.clone().addScaledVector(dir, dist), t: 0, L: 0.14 };
      later(0.24, () => {
        if (!f.alive || !t.alive || S.over) return;
        const p = f.pos.clone().addScaledVector(dir, 1.0);
        Vfx.ring(p, { color: '#ffd34f', radius: 1.4, dur: 0.3, k: 2 }); Phys.impact(p, { r: 1.3, rocks: 6, dust: 4, hot: 0.4, glow: '#ffd34f', size: 0.12 });
        S.shake = Math.max(S.shake, 0.25);
        if (t.pos.distanceTo(f.pos) < f.range + t.radius + 0.9) { damage(f, t, sk.power, { heavy: true, kb: 1.5 }); if (t.state !== 'block') stun(t, 0.8); }
      });
    },
    /* ขวานศึก: จามพื้น รอยแยกเรืองไฟพุ่งไปข้างหน้า หนามหินผุดตามแนวทีละจุด โดนแล้วลอย */
    fissure(f, sk) {
      const t = faceTarget(f);
      const dir = t ? V().subVectors(t.pos, f.pos).setY(0).normalize() : fwd(f); f.yaw = Math.atan2(dir.x, dir.z);
      lock(f, 'Sword_Attack', 0.75, { speed: 1.25 }); f.armor = 0.75;
      // ก้าวพุ่งเข้าหาเป้าก่อนจาม (ไม่เกิน 4 ม. และไม่ทะลุตัวเป้า) ร่องเท้าลากบนพื้น
      const step = 0; // 8 ธ.ค. 69 ผู้ใช้สั่ง: สายดาบโล่มีท่าพุ่งเข้าหาเป้าสกิลเดียว (ก้าวสายฟ้า) ท่านี้จึงยืนจามอยู่กับที่ รอยแยกวิ่งไปหาเป้าเอง
      if (step > 0.4) { f.dash = { from: f.pos.clone(), to: f.pos.clone().addScaledVector(dir, step), t: 0, L: 0.3 }; Phys.decal(f.pos.clone().setY(0), { kind: 2, len: step, yaw: f.yaw, w: 0.6, hot: 0.5, glow: '#ff8a3a', life: 2 }); Phys.dust(f.pos.clone(), { n: 3, size: 0.6, out: 1.3, spread: 0.3 }); }
      later(0.42, () => {
        if (!f.alive || S.over) return;
        // รอยแยกวิ่งไปตามพื้นทีละ 1 ม. และเลี้ยวตามเป้า (ไม่เกิน 28° ต่อช่วง) เดินเลี่ยงยาก ต้องกลิ้งหลบ
        const hit = new Set(), p = f.pos.clone().setY(0), d = dir.clone();
        S.shake = Math.max(S.shake, 0.3); Sfx.play('boom', { at: f.pos });
        for (let k = 0; k < 10; k++) later(k * 0.05, () => {
          if (!S || S.over) return;
          const tt = target(f);
          if (tt) { const want = V().subVectors(tt.pos, p).setY(0); if (want.lengthSq() > 0.2) { const da = clamp(wrapA(Math.atan2(want.x, want.z) - Math.atan2(d.x, d.z)), -0.49, 0.49); d.applyAxisAngle(UP, da); } }
          const from = p.clone(); p.addScaledVector(d, k ? 1 : 1.2);
          Phys.decal(from, { kind: 2, len: 1.1, yaw: Math.atan2(d.x, d.z), w: 0.9, hot: 1, glow: '#ff8a3a', life: 3 });
          const side = V().set(d.z, 0, -d.x);
          Phys.spike(p.clone().addScaledVector(side, k % 2 ? 0.35 : -0.35), { h: 0.9 + k * 0.04, r: 0.34, hold: 0.6, out: { x: d.x, z: d.z }, tilt: 0.3 });
          Phys.rocks(p, { n: 2, speed: 2.5, up: 5, size: 0.12 });
          enemiesOf(f).forEach(e => { if (hit.has(e)) return; tmp.subVectors(e.pos, p).setY(0); if (tmp.length() < 1.2 + e.radius) { hit.add(e); damage(f, e, sk.power, { heavy: true }); if (e.alive && !e.boss && e.state !== 'block' && e.iframe <= 0) e.launch = { t: 0, L: 0.7, h: 1.4 }; } });
        });
      });
    },
    /* ขวานคู่: หมุนตัวเป็นพายุ เดินบังคับทิศได้ (บอทเดินเข้าหาเป้าเอง) ไม่สะดุ้ง ตีรอบตัวเป็นจังหวะ */
    whirl(f, sk) {
      lock(f, 'Sword_Regular_B', 1.8, { speed: 1.8, loop: true }); f.armor = 1.8; f.buffs.guard = 1.8;
      f.trail && f.trail.set(1);
      let tt = 0, tick = 0.05;
      /* พายุไฟหมุนบนพื้นตลอดเวลาสกิล = ขอบเขตที่โดน 2.4 เมตร */
      const sw = Vfx.swirl({ r: 2.6, inner: 0.22, color: '#ff5a1f', dark: '#5a1204', hot: '#ffd27a', spin: 6, twist: 1.6, alpha: 0.8 });
      sw.mesh.rotation.x = -Math.PI / 2; sw.mesh.position.set(f.pos.x, 0.04, f.pos.z); S.scene.add(sw.mesh);
      const swEnd = () => { sw.dispose(); };
      S.props.push({
        update(dt) {
          if (!S || S.over || !f.alive || f.state !== 'skill') { f.trail && f.trail.set(0); swEnd(); return false; }
          tt += dt; tick -= dt; f.yaw += dt * 15;
          sw.mesh.position.set(f.pos.x, 0.04, f.pos.z); sw.set(Math.min(1, tt / 0.15) * Math.min(1, (1.8 - tt) / 0.25));
          let mv = f.isPlayer && !f.ai ? f.intent : null;
          if (f.ai) { const t = target(f); if (t) { mv = tmp2.subVectors(t.pos, f.pos).setY(0); if (mv.length() < 1.2) mv = null; } }
          if (mv && mv.lengthSq() > 0.01) f.pos.addScaledVector(V().copy(mv).normalize(), (f.cls.move || 4.4) * 0.85 * dt);
          if (tick <= 0) {
            tick = 0.3; Sfx.play('swing', { style: 'great', at: f.pos, quiet: !f.isPlayer });
            Vfx.slash(f.pos, f.yaw, { radius: 2.3, color: Math.random() < 0.5 ? '#ff5a1f' : '#ffb43a', tilt: Math.random() * 0.6 - 0.3, arc: 3.8, k: 2.4 });
            Vfx.burst(f.pos.clone().setY(0.6), { n: 6, color: '#ff7a2e', color2: '#ffd27a', speed: 5, flat: true, grav: -1 });
            Phys.dust(f.pos.clone(), { n: 2, size: 0.6, out: 1.8, spread: 0.4 });
            enemiesOf(f).forEach(e => { if (e.pos.distanceTo(f.pos) < 2.4 + e.radius) damage(f, e, sk.power, { kb: 3.5 }); });
          }
          if (tt >= 1.8) { f.trail && f.trail.set(0); swEnd(); return false; }
          return true;
        }
      });
    },
    /* ค้อนยักษ์: กระโดดสูงลงทุบที่เป้า พื้นยุบร้าว ศัตรูในวงกระเด็นและมึน */
    meteor_slam(f, sk) {
      const t = target(f); if (!t) return false;
      const d0 = t.pos.distanceTo(f.pos); if (d0 > 11.5 + t.radius) return false;
      const dir = V().subVectors(t.pos, f.pos).setY(0).normalize(); f.yaw = Math.atan2(dir.x, dir.z);
      const to = d0 < 1.6 + t.radius ? f.pos.clone() : t.pos.clone().addScaledVector(dir, -Math.max(0.9 * t.scale, t.radius + 0.5)).setY(0);
      lock(f, 'NinjaJump_Start', 1.0, { speed: 1.3 }); f.armor = 1.0; f.iframe = 0.5;
      Phys.dust(f.pos.clone(), { n: 4, size: 0.7, out: 1.6, spread: 0.3 });
      Vfx.tele(to, { r: 3.1, dur: 0.6, color: '#ff8a3a' }); // วงเตือนจุดตก: เติมเต็มพอดีจังหวะทุบ
      later(0.12, () => { if (!f.alive) return; f.hero.play('NinjaJump_Idle_Loop', { loop: true }); f.leap = { from: f.pos.clone(), to, t: 0, L: 0.5, h: 3.6 }; });
      later(0.46, () => f.alive && f.hero.play('Sword_Attack', { speed: 2.2, restart: true, fade: 0.04 }));
      later(0.62, () => {
        if (!f.alive || S.over) return;
        const p = f.pos.clone().setY(0);
        S.shake = 0.42; Engine.flash('#ff8a3a', 0.15); Sfx.play('boom', { at: p });
        Vfx.ring(p, { color: '#ff8a3a', radius: 3.2, k: 2.6 }); Vfx.ring(p, { color: '#ffffff', radius: 2.0, dur: 0.3, k: 2 });
        Phys.impact(p, { r: 3.2, rocks: 18, dust: 12, hot: 1, glow: '#ff8a3a', speed: 8, up: 6, size: 0.2 });
        for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + Math.random() * 0.4, d = V().set(Math.cos(a), 0, Math.sin(a)); Phys.spike(p.clone().addScaledVector(d, 2.2), { h: 0.7 + Math.random() * 0.4, r: 0.3, delay: 0.03 * k, hold: 0.5, out: d, tilt: 0.5 }); }
        enemiesOf(f).forEach(e => { if (e.pos.distanceTo(p) < 3 + e.radius) { damage(f, e, sk.power, { heavy: true }); tmp.subVectors(e.pos, p).setY(0).normalize(); e.kb.addScaledVector(tmp, 7 * (e.kbMul != null ? e.kbMul : 1)); if (e.state !== 'block') stun(e, 0.9); } });
      });
    },
    /* เคียว: กวาดรอบตัววงกว้าง ดึงศัตรูเข้าหาตัว ดวงวิญญาณสีเขียวลอยกลับมาเติมเลือดครึ่งหนึ่งของดาเมจ */
    reap(f, sk) {
      const t = faceTarget(f);
      lock(f, 'Sword_Regular_A', 0.6, { speed: 1.1 }); f.armor = 0.4;
      later(0.2, () => {
        if (!f.alive || S.over) return;
        Vfx.slash(f.pos, f.yaw, { radius: 4.8, width: 0.9, color: '#a77bff', tilt: 0.05, arc: 6.2, k: 3 });
        Vfx.slash(f.pos, f.yaw + 1, { radius: 3.2, color: '#5ef2d6', tilt: 0.12, arc: 6.2, k: 2, flip: true });
        Phys.decal(f.pos, { kind: 0, r: 4.2, hot: 0.5, glow: '#a77bff', life: 2.5 }); Phys.dust(f.pos.clone(), { n: 6, size: 0.8, out: 3, spread: 0.5 });
        let total = 0;
        enemiesOf(f).forEach(e => {
          if (e.pos.distanceTo(f.pos) > 5 + e.radius) return;
          total += damage(f, e, sk.power, { kb: 0.01 });
          tmp.subVectors(f.pos, e.pos).setY(0); const dd = tmp.length();
          if (dd > 1.4) e.kb.addScaledVector(tmp.normalize(), Math.min(24, (dd - 1.2) * 8) * (e.kbMul != null ? e.kbMul : 1));
          for (let k = 0; k < 3; k++) later(0.05 + k * 0.08, () => { if (S && !S.over && f.alive) Vfx.shoot({ from: chest(e).add(V().set((Math.random() - 0.5) * 0.6, Math.random() * 0.4, (Math.random() - 0.5) * 0.6)), to: () => chest(f), speed: 8, color: '#6dff8e', size: 0.12, kind: 'orb', homing: 7, maxT: 1.4 }); });
        });
        if (total > 0) later(0.45, () => { if (S && !S.over && f.alive) heal(f, total * 0.5); });
      });
    },
    /* ธนูพราน: ยิง 5 ดอกเป็นรูปพัด ดอกที่พาดผ่านตัวเป้าจึงโดน */
    spread(f, sk) {
      const t = faceTarget(f);
      lock(f, 'Pistol_Shoot', 0.45, { speed: 1.3 });
      later(0.14, () => {
        if (!f.alive || S.over) return;
        const from = muzzle(f, 'arrow'), fromC = from.clone();
        const base = t ? Math.atan2(chest(t).x - from.x, chest(t).z - from.z) : f.yaw;
        for (let k = -2; k <= 2; k++) {
          const a = base + k * 0.1, to = from.clone().add(V().set(Math.sin(a) * 14, 0, Math.cos(a) * 14)); if (t) to.y = chest(t).y; // พัดแคบ: ระยะ 6 เมตรโดน 3 ดอก ประชิดโดนครบ 5
          Vfx.shoot({ from: from.clone(), to, hitTo: t ? () => chest(t) : undefined, speed: 30, color: '#38e8ff', size: 0.26, kind: 'arrow', trail: '#38e8ff', trailW: 0.24, trailN: 10, hitR: t ? (t.hitR || 0.7 * t.scale) : 0.01, maxT: 0.55,
            onHit: (p) => { if (!t || !S || S.over) return; if (wallBlocks(fromC, p, f.team)) { wallChip(p); return; } damage(f, t, sk.power, { proj: true, at: p, kb: 1.2 }); } });
        }
        Vfx.burst(from, { n: 8, color: '#38e8ff', speed: 4 }); Sfx.play('shoot');
        Vfx.slash(f.pos, base, { radius: 7, width: 6.2, arc: 0.95, color: '#38e8ff', y: 0.06, tilt: 0.0001, k: 1.1, dur: 0.28 }); // พัดแสงบนพื้น บอกมุมที่ยิง
      });
    },
    /* ธนูทอง: ง้างสายรวมแสงทอง แล้วยิงลูกศรทองทะลุทุกตัวในแนว ทิ้งลำแสงทอง */
    pierce(f, sk) {
      let t = faceTarget(f);
      lock(f, 'Pistol_Aim_Neutral', 0.85, { speed: 1 }); f.armor = 0.6;
      /* แนวเตือนยาว 18 เมตรบนพื้น ค่อย ๆ เติมแสงระหว่างง้างสาย (คู่ต่อสู้เห็นแล้วหลบออกจากแนวได้) */
      const aimDir = () => (t && t.alive ? V().subVectors(t.pos, f.pos).setY(0).normalize() : fwd(f));
      const lane = Vfx.lane(f.pos, aimDir(), { len: 18, w: 1.7, color: '#ffc93a', dark: '#8a4b00', dur: 0.5 });
      for (let k = 0; k < 6; k++) later(k * 0.08, () => {
        if (!f.alive || !S || S.over) return;
        const m = muzzle(f, 'arrow');
        for (let i = 0; i < 3; i++) { const p = m.clone().add(V().set((Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 1.6)); Vfx.spark(p, V().subVectors(m, p).multiplyScalar(4), '#ffd34f', 0.2, 0.25, 0, 1); }
        if (t && t.alive) f.yaw = yawTo(f.pos, t.pos);
        lane.set(f.pos, aimDir());
      });
      later(0.5, () => {
        if (!f.alive || S.over) { lane.end(); return; }
        t = target(f);
        f.hero.play('Pistol_Shoot', { speed: 1.4, restart: true, fade: 0.04 });
        if (t) f.yaw = yawTo(f.pos, t.pos);
        const from = muzzle(f, 'arrow'), dir = t ? chest(t).sub(from).setY(0).normalize() : fwd(f), L = 18;
        lane.set(f.pos, dir); lane.fire();
        Vfx.shoot({ from: from.clone(), to: from.clone().addScaledVector(dir, L), speed: 55, color: '#ffd34f', size: 0.45, kind: 'arrow', trail: '#ffc93a', trailW: 0.28, trailN: 18, maxT: 0.35 });
        /* ลำแสงทอง: แกนขาวอุ่น + รัศมีทองขอบส้มเข้ม (เห็นบนพื้นสว่าง) หัวสว่างที่คันธนู ค่อยหดหาย + รอยไหม้ตามแนว */
        const end = from.clone().addScaledVector(dir, L);
        Vfx.streak(from, end, { color: '#ffb52e', dark: '#8a4b00', width: 0.36, dur: 0.45, rev: true });
        Vfx.streak(from, end, { color: '#fff3c4', width: 0.1, dur: 0.3, rev: true });
        Phys.decal(f.pos, { kind: 2, len: L, yaw: Math.atan2(dir.x, dir.z), w: 0.9, hot: 0.9, glow: '#ffb52e', life: 2.4 });
        Vfx.burst(from, { n: 14, color: '#ffd34f', color2: '#fff3c4', speed: 6 });
        S.shake = Math.max(S.shake, 0.2); Sfx.play('shoot', { at: f.pos });
        enemiesOf(f).forEach(e => {
          const rel = V().subVectors(e.pos, f.pos).setY(0), along = rel.dot(dir); if (along < 0 || along > L) return;
          if (rel.addScaledVector(dir, -along).length() > 0.8 + e.radius) return;
          later(along / 55, () => { if (S && !S.over && e.alive && !wallBlocks(from, chest(e), f.team)) { damage(f, e, sk.power, { proj: true, heavy: true, kb: 9 }); Vfx.burst(chest(e), { n: 14, color: '#ffd34f', color2: '#ffffff', speed: 7 }); Vfx.ring(e.pos, { color: '#ffc93a', radius: 1.5, dur: 0.3, k: 1.8 }); } });
        });
      });
    },
    /* ธนูไวรัส: ลูกศรสีเลือด โดนแล้วติดเชื้อ เสียเลือดทุกวินาทีและเดินช้าลง */
    virus(f, sk) {
      const t = faceTarget(f); if (!t) return false;
      lock(f, 'Pistol_Shoot', 0.45, { speed: 1.3 });
      later(0.14, () => {
        if (!f.alive || !t.alive || S.over) return;
        const from = muzzle(f, 'arrow'), fromC = from.clone();
        const c = chest(t), aim = c.clone().addScaledVector(t.vel, c.distanceTo(from) / 28 * 0.55); aim.y = c.y; aim.sub(from).setLength(30).add(from);
        Vfx.shoot({ from, to: aim, hitTo: () => chest(t), speed: 28, color: '#ff2e63', size: 0.3, kind: 'arrow', trail: '#d42cff', trailW: 0.34, hitR: t.hitR || 0.75 * t.scale, maxT: 1.1,
          onHit: (p) => { if (!S || S.over) return; if (wallBlocks(fromC, p, f.team)) { wallChip(p); return; } damage(f, t, sk.power, { proj: true, at: p }); infect(f, t, 5, sk.power * 0.55); Phys.dust(p, { n: 5, size: 0.6, out: 1.2, spread: 0.3, up: 0.6, color: '#8a1f6b', light: 0.2, alpha: 0.6 }); Phys.decal(t.pos, { kind: 1, r: 1.3, hot: 0.8, glow: '#ff2e63', life: 2.5 }); } });
        Sfx.play('shoot');
      });
    },
    /* คทาคริสตัล: วาร์ปถอยหนี ทิ้งคริสตัล 3 ก้อนไว้ที่จุดเดิม ขยายตัวแล้วระเบิด */
    warp(f, sk) {
      const t = target(f);
      const away = t ? V().subVectors(f.pos, t.pos).setY(0).normalize() : fwd(f).negate();
      const from = f.pos.clone().setY(0), to = from.clone().addScaledVector(away, 6);
      const R = S.R - 1.5, r = Math.hypot(to.x, to.z); if (r > R) { to.x *= R / r; to.z *= R / r; }
      lock(f, 'Spell_Simple_Exit', 0.45, { speed: 1.6 }); f.iframe = 0.35; if (f.isPlayer) S.camPull = 0.6;
      Vfx.pillar(from, { color: '#5ef2d6', h: 3, r: 0.7, dur: 0.4 }); Phys.shards(chest(f), { n: 10, color: '#a77bff', size: 0.07, speed: 4 });
      f.pos.copy(to); if (t) f.yaw = yawTo(f.pos, t.pos);
      Vfx.pillar(to, { color: '#5ef2d6', h: 3, r: 0.7, dur: 0.4 }); Vfx.ring(to, { color: '#5ef2d6', radius: 1.4, dur: 0.3, k: 2 });
      Vfx.streak(from.clone().setY(1.0), to.clone().setY(1.0), { color: '#5ef2d6', width: 0.3, dur: 0.3 });
      const gems = [0, 1, 2].map(k => { const m = Phys.gem('#a77bff'); const a = k / 3 * 6.283; m.position.set(from.x + Math.cos(a) * 0.7, 0.9, from.z + Math.sin(a) * 0.7); m.scale.setScalar(1.6); S.scene.add(m); return m; });
      let tt = 0;
      S.props.push({
        update(dt) {
          if (!S || S.over) { gems.forEach(m => m.parent && m.parent.remove(m)); return false; }
          tt += dt;
          gems.forEach((m, k) => { m.rotation.y += dt * 4; m.position.y = 0.9 + Math.sin(tt * 10 + k) * 0.06; m.scale.setScalar(1.6 + tt * 1.4); });
          if (tt < 0.7) return true;
          gems.forEach(m => { Phys.shards(m.position, { n: 8, color: '#a77bff', size: 0.09, speed: 6 }); m.parent && m.parent.remove(m); });
          Vfx.ring(from, { color: '#a77bff', radius: 2.8, k: 2.4 }); Vfx.burst(from.clone().setY(0.9), { n: 22, color: '#a77bff', color2: '#5ef2d6', speed: 8 });
          Phys.impact(from, { r: 2.6, rocks: 10, dust: 6, hot: 0.7, glow: '#a77bff', size: 0.13 }); S.shake = Math.max(S.shake, 0.25); Sfx.play('boom', { at: from });
          enemiesOf(f).forEach(e => { if (e.pos.distanceTo(from) < 2.6 + e.radius) damage(f, e, sk.power, { heavy: true }); });
          return false;
        }
      });
    },
    /* คทาโนวา: หลุมดำลอยที่ตัวเป้า จานแสงหมุน ประกายถูกดูดเข้า ศัตรูถูกลากเข้ากลาง (เดินฝืนออกได้) แล้วระเบิด */
    blackhole(f, sk) {
      const t = faceTarget(f); if (!t || t.pos.distanceTo(f.pos) > 12.5 + t.radius) return false;
      lock(f, 'Spell_Simple_Shoot', 0.55, { speed: 1.2 });
      const at = t.pos.clone().setY(0);
      later(0.25, () => {
        if (!f.alive || S.over) return;
        const g = new THREE.Group(); g.position.copy(at).setY(1.0); S.scene.add(g);
        /* แกนดำใหญ่ + รัศมีม่วง + จานเกลียวเอียงหมุนรอบแกน · พื้น: วังวนดูดรัศมี 4.5 ม. + วงนับถอยหลังระเบิด 3.2 ม. */
        const geos = [new THREE.SphereGeometry(0.8, 24, 16), new THREE.SphereGeometry(1.02, 24, 16)];
        const mats = [new THREE.MeshBasicMaterial({ color: '#05010a' }), Mats.glow('#7a3cff', 0.8, { side: THREE.BackSide })];
        const ms = geos.map((gg, i) => new THREE.Mesh(gg, mats[i])); g.add(...ms);
        const disc = Vfx.swirl({ r: 2.6, inner: 0.36, color: '#9b5cff', dark: '#1c0838', hot: '#ffd6ff', spin: 3, twist: 2.4 }); disc.mesh.rotation.x = -Math.PI / 2 + 0.35; g.add(disc.mesh);
        const pull = Vfx.swirl({ r: 4.5, inner: 0.14, color: '#6a2fd0', dark: '#140528', hot: '#c9a2ff', spin: 1.8, twist: 2.8, alpha: 0.55 }); pull.mesh.rotation.x = -Math.PI / 2; pull.mesh.position.set(at.x, 0.04, at.z); S.scene.add(pull.mesh);
        Vfx.tele(at, { r: 3.2, dur: 2.0, color: '#b48cff', dark: '#4b1fa8' });
        const clean = () => { S && S.scene.remove(g); geos.forEach(x => x.dispose()); mats.forEach(x => x.dispose()); disc.dispose(); pull.dispose(); };
        let tt = 0, tick = 0.5; const L = 2.0;
        S.props.push({
          update(dt) {
            if (!S || S.over) { clean(); return false; }
            tt += dt; tick -= dt;
            g.scale.setScalar(Math.min(1, tt / 0.25) * (1 + Math.sin(tt * 12) * 0.04)); disc.set(Math.min(1, tt / 0.3)); pull.set(Math.min(1, tt / 0.4) * Math.min(1, (L - tt) / 0.2 + 0.3));
            for (let i = 0; i < 2; i++) { const a = Math.random() * 6.283, r = 2.2 + Math.random() * 1.6; const p = at.clone().add(V().set(Math.cos(a) * r, 0.4 + Math.random() * 1.4, Math.sin(a) * r)); Vfx.spark(p, V().subVectors(g.position, p).multiplyScalar(2.2), Math.random() < 0.5 ? '#a77bff' : '#ff6bd5', 0.26, 0.45, 0, 1); }
            enemiesOf(f).forEach(e => { tmp.subVectors(at, e.pos).setY(0); const d = tmp.length(); if (d < 4.5 + e.radius && d > 0.3) e.pos.addScaledVector(tmp.normalize(), Math.min(d, 1.9 * dt) * (e.boss ? 0.12 : 1)); });
            if (tick <= 0) { tick = 0.5; enemiesOf(f).forEach(e => { if (e.pos.distanceTo(at) < 2.0 + e.radius) damage(f, e, sk.power * 0.12, { noReact: true, kb: 0.01 }); }); }
            if (tt < L) return true;
            Vfx.ring(at, { color: '#a77bff', radius: 3.4, k: 2.6 }); Vfx.ring(at, { color: '#ffffff', radius: 2.2, dur: 0.3, k: 2 });
            Vfx.burst(g.position.clone(), { n: 28, color: '#a77bff', color2: '#ff6bd5', speed: 9 }); Phys.impact(at, { r: 3.2, rocks: 14, dust: 10, hot: 0.9, glow: '#a77bff', size: 0.16, speed: 8 });
            S.shake = Math.max(S.shake, 0.35); Engine.flash('#a77bff', 0.15); Sfx.play('boom', { at });
            enemiesOf(f).forEach(e => { if (e.pos.distanceTo(at) < 3.2 + e.radius) { damage(f, e, sk.power, { heavy: true }); tmp.subVectors(e.pos, at).setY(0).normalize(); e.kb.addScaledVector(tmp, 8 * (e.kbMul != null ? e.kbMul : 1)); } });
            clean(); return false;
          }
        });
      });
    },
    /* ---------- ท่าใหม่ของชุดสกิลแยกสาย (8 ธ.ค. 69) ---------- */
    /* ดาบคู่: พุ่งทะลุเป้าไปโผล่ด้านหลัง ฟันทุกตัวในแนวพุ่ง แล้วหันกลับฟันซ้ำ */
    crossdash(f, sk) {
      const t = target(f); if (!t || t.pos.distanceTo(f.pos) > 9.5) return false;
      const dir = V().subVectors(t.pos, f.pos).setY(0).normalize();
      const from = f.pos.clone().setY(0), to = inArena(t.pos.clone().addScaledVector(dir, Math.max(1.3 * t.scale, t.radius + 0.9)).setY(0));
      const C1 = '#c86bff';
      lock(f, 'Sword_Dash_RM', 0.5, { speed: 1.9 }); f.iframe = 0.32; f.yaw = Math.atan2(dir.x, dir.z);
      f.dash = { from: f.pos.clone(), to: to.clone(), t: 0, L: 0.14 };
      Phys.dust(from, { n: 3, size: 0.6, out: 1.4, spread: 0.3 });
      Phys.decal(from, { kind: 2, len: from.distanceTo(to), yaw: f.yaw, w: 0.6, hot: 0.7, glow: C1, life: 2 });
      Vfx.streak(from.clone().setY(0.95), to.clone().setY(0.95), { color: C1, dark: '#3a1670', width: 0.4, dur: 0.32 });
      Vfx.streak(from.clone().setY(0.6), to.clone().setY(1.25), { color: '#f0d8ff', dark: '#3a1670', width: 0.09, dur: 0.22, jit: 0.2 });
      f.trail && f.trail.set(1);
      later(0.08, () => {
        if (!f.alive || !S || S.over) return;
        pathHit(f, from, to, 1.15, sk.power, { fromAtk: true, kb: 1.2 });
        if (t.alive) Vfx.slash(t.pos, f.yaw + 0.8, { radius: 1.6, width: 0.6, color: C1, tilt: 0.7, arc: 2.4, k: 3, dur: 0.18 });
      });
      later(0.22, () => {
        if (!f.alive || !S || S.over) return;
        if (t.alive) f.yaw = yawTo(f.pos, t.pos);
        f.hero.play('Sword_Regular_B', { speed: 2.2, restart: true, fade: 0.03 });
        Vfx.slash(f.pos, f.yaw, { radius: 1.9, width: 0.7, color: C1, flip: true, tilt: 0.5, arc: 2.6, k: 3 });
        Vfx.slash(f.pos, f.yaw, { radius: 1.75, width: 0.28, color: '#ffffff', flip: true, tilt: 0.5, arc: 2.4, k: 2, dur: 0.16 });
        Phys.rocks(f.pos, { n: 4, dir: fwd(f), speed: 3, up: 3.5, size: 0.12 });
        enemiesOf(f).forEach(e => { if (e.pos.distanceTo(f.pos) < f.range + e.radius + 0.7) damage(f, e, sk.power, { fromAtk: true }); });
      });
    },
    /* ดาบคู่: ฟันรัวใส่ศัตรูตรงหน้า 6 ครั้ง ครั้งสุดท้ายหนัก */
    flurry(f, sk) {
      const t = faceTarget(f, 5.5);
      lock(f, 'Sword_Regular_A', 0.95, { speed: 2.4 });
      const clips = ['Sword_Regular_A', 'Melee_Hook', 'Sword_Regular_B'];
      if (t) { const d = t.pos.distanceTo(f.pos) - Math.max(1.0 * t.scale, t.radius + 0.7); if (d > 0.2 && d < 4.5) { const dir = V().subVectors(t.pos, f.pos).setY(0).normalize(); f.dash = { from: f.pos.clone(), to: f.pos.clone().addScaledVector(dir, d), t: 0, L: 0.12 }; } }
      f.trail && f.trail.set(1);
      for (let k = 0; k < 6; k++) later(0.1 + k * 0.13, () => {
        if (!f.alive || !S || S.over || f.state !== 'skill') return;
        faceTarget(f, 4.5);
        const last = k === 5;
        f.hero.play(last ? 'Sword_Regular_C' : clips[k % 3], { speed: last ? 2.0 : 2.6, restart: true, fade: 0.03 });
        Vfx.slash(f.pos, f.yaw, { radius: f.range * 0.92, width: last ? 0.85 : 0.55, color: k % 2 ? '#ffffff' : '#ff4fb8', flip: k % 2 === 1, tilt: -0.5 + k * 0.22, arc: last ? 2.8 : 2.3, k: 3, dur: 0.16 });
        if (last) { Vfx.ring(f.pos, { color: '#ff4fb8', radius: 2.2, dur: 0.3, k: 2 }); Phys.dust(f.pos.clone().addScaledVector(fwd(f), 0.9), { n: 3, size: 0.5, out: 1.4, spread: 0.3 }); }
        const fw = fwd(f);
        enemiesOf(f).forEach(e => {
          tmp.subVectors(e.pos, f.pos).setY(0); const d = tmp.length();
          if (d > f.range + e.radius + 0.5) return;
          if (d > 1.1 * f.scale && tmp.normalize().dot(fw) < 0.2) return;
          damage(f, e, sk.power * (last ? 1.6 : 1), { fromAtk: true, heavy: last, kb: last ? 5 : 0.6, noReact: !last });
        });
      });
    },
    /* ดาบคู่: พุ่งฟันผ่านแนวหน้าแล้วพุ่งกลับมาจุดเดิม โดนได้ทั้งขาไปและขากลับ */
    rebound(f, sk) {
      const t = faceTarget(f, 12);
      const dir = fwd(f), from = f.pos.clone().setY(0), to = inArena(from.clone().addScaledVector(dir, 7));
      const C1 = '#5ef2d6', len = from.distanceTo(to);
      lock(f, 'Sword_Dash_RM', 0.8, { speed: 1.5 }); f.iframe = 0.62;
      f.dash = { from: f.pos.clone(), to: to.clone(), t: 0, L: 0.16 };
      f.trail && f.trail.set(1);
      Phys.dust(from, { n: 3, size: 0.6, out: 1.4, spread: 0.3 });
      Phys.decal(from, { kind: 2, len, yaw: f.yaw, w: 0.6, hot: 0.7, glow: C1, life: 2.2 });
      Vfx.streak(from.clone().setY(0.95), to.clone().setY(0.95), { color: C1, dark: '#0b5a55', width: 0.4, dur: 0.3 });
      later(0.09, () => { if (f.alive && S && !S.over) pathHit(f, from, to, 1.15, sk.power, { fromAtk: true, kb: 1.2 }); });
      later(0.36, () => {
        if (!f.alive || !S || S.over) return;
        f.yaw = Math.atan2(-dir.x, -dir.z);
        f.hero.play('Sword_Dash_RM', { speed: 1.8, restart: true, fade: 0.03 });
        f.dash = { from: f.pos.clone(), to: from.clone(), t: 0, L: 0.16 };
        Vfx.streak(to.clone().setY(1.05), from.clone().setY(1.05), { color: '#ffffff', dark: '#0b5a55', width: 0.3, dur: 0.3 });
        Vfx.ring(to, { color: C1, radius: 1.4, dur: 0.3, k: 2 });
      });
      later(0.45, () => { if (f.alive && S && !S.over) pathHit(f, to, from, 1.15, sk.power, { fromAtk: true, kb: 1.2 }); });
      later(0.62, () => { if (f.alive && t && t.alive) f.yaw = yawTo(f.pos, t.pos); });
    },
    /* อาวุธหนัก: ทุบพื้นตรงหน้า หนามหินผุดเป็นรูปพัด ศัตรูในแนวลอยขึ้นและมึน */
    slam(f, sk) {
      faceTarget(f, 7);
      lock(f, 'Sword_Attack', 0.85, { speed: 1.0 }); f.buffs.guard = 0.85;
      const C1 = '#ffab2e';
      Vfx.tele(f.pos.clone().addScaledVector(fwd(f), 2.6), { r: 2.6, dur: 0.38, color: C1 });
      later(0.4, () => {
        if (!f.alive || !S || S.over) return;
        const fw = fwd(f), c = f.pos.clone().addScaledVector(fw, 1.4).setY(0), R = 5.2;
        Vfx.ring(c, { color: C1, radius: 3.2, dur: 0.4, k: 2.4 }); Vfx.ring(c, { color: '#ffffff', radius: 2, dur: 0.3, k: 2 });
        Phys.impact(c, { r: 3.0, rocks: 18, dust: 12, hot: 0.8, glow: C1, speed: 8, up: 6, size: 0.18 });
        for (let k = 0; k < 7; k++) { const a = f.yaw + (k - 3) * 0.26, d = V().set(Math.sin(a), 0, Math.cos(a)); for (let j = 1; j <= 3; j++) Phys.spike(f.pos.clone().addScaledVector(d, 1.0 + j * 1.3), { h: 0.5 + j * 0.3, r: 0.26, delay: 0.05 * j, hold: 0.6, out: d, tilt: 0.4 }); }
        S.shake = Math.max(S.shake, 0.4); Sfx.play('boom', { at: c });
        enemiesOf(f).forEach(e => {
          tmp.subVectors(e.pos, f.pos).setY(0); const d = tmp.length();
          if (d > R + e.radius) return;
          if (d > 1.4 && tmp.normalize().dot(fw) < 0.42) return;
          const wasBlock = e.state === 'block';
          damage(f, e, sk.power, { heavy: true, kb: 4 });
          if (e.alive && !e.boss && !e.immortal && !wasBlock && stun(e, 0.7)) e.launch = { t: 0, L: 0.55, h: 1.5 };
        });
      });
    },
    /* ดาบใหญ่: ฟันปล่อยคลื่นดาบวิ่งไปตามพื้น ทะลุทุกตัวในแนว */
    wave(f, sk) {
      faceTarget(f, 14);
      lock(f, 'Sword_Regular_C', 0.7, { speed: 1.25 });
      later(0.3, () => {
        if (!f.alive || !S || S.over) return;
        const fw = fwd(f), yaw = f.yaw, start = f.pos.clone().addScaledVector(fw, 0.8).setY(0), L = 12, SPD = 24, C1 = '#ffab2e';
        Vfx.slash(f.pos, yaw, { radius: f.range, width: 0.9, color: C1, tilt: 0.5, arc: 2.8, k: 3 });
        Phys.decal(start, { kind: 2, len: L, yaw, w: 0.9, hot: 0.8, glow: C1, life: 2.6 });
        S.shake = Math.max(S.shake, 0.2); Sfx.play('swing', { style: 'great', heavy: true, at: f.pos });
        let d = 0, emit = 0; const seen = new Set(), prev = start.clone(), p = start.clone();
        S.props.push({
          update(dt) {
            if (!S || S.over) return false;
            d = Math.min(L, d + SPD * dt); emit -= dt;
            p.copy(start).addScaledVector(fw, d);
            if (emit <= 0) {
              emit = 0.04;
              Vfx.slash(tmp2.copy(p).addScaledVector(fw, -1.5), yaw, { radius: 1.9, width: 0.8, color: C1, tilt: 0.1, arc: 2.1, k: 2.8, dur: 0.15, y: 0.9 });
              Vfx.slash(tmp2.copy(p).addScaledVector(fw, -1.4), yaw, { radius: 1.75, width: 0.3, color: '#ffffff', tilt: 0.1, arc: 1.9, k: 2, dur: 0.1, y: 0.9 });
              Phys.rocks(p, { n: 2, speed: 2.5, up: 3.5, size: 0.1 });
            }
            pathHit(f, prev, p, 1.5, sk.power, { heavy: true, kb: 6 }, seen); prev.copy(p);
            if (d >= L) { Phys.impact(p, { r: 1.5, rocks: 6, dust: 5, hot: 0.6, glow: C1, size: 0.13 }); return false; }
            return true;
          }
        });
      });
    },
    /* ธนู: เร่งสายธนู ยิงธรรมดาเร็วขึ้นและออกทีละ 3 ดอก (ผลอยู่ใน startAttack/doHit) */
    rapid(f, sk) {
      lock(f, 'Yes', 0.3, { speed: 2 }); f.buffs.rapid = sk.dur || 6; f.rapidMul = sk.power;
      Vfx.pillar(f.pos, { color: '#ffc93a', h: 3.2, r: 0.6 }); Vfx.ring(f.pos, { color: '#ffc93a', radius: 1.6, dur: 0.35, k: 2 });
      Vfx.burst(chest(f), { n: 14, color: '#ffc93a', color2: '#ffffff', speed: 4, up: 2 });
    },
    /* ธนู: ยิงลูกธนูตรึงเงา 3 ดอกติดกัน ดอกแรกที่โดนตรึงเป้าไว้กับที่ (ยกโล่กันได้ · บอสใหญ่ไม่หยุดแต่เดินช้า) */
    snare(f, sk) {
      const t = faceTarget(f); if (!t) return false;
      lock(f, 'Pistol_Shoot', 0.6, { speed: 1.6 });
      let held = false;
      for (let k = 0; k < 3; k++) later(0.12 + k * 0.14, () => {
        if (!f.alive || !t.alive || !S || S.over) return;
        if (k) f.hero.play('Pistol_Shoot', { speed: 2.0, restart: true, fade: 0.03 });
        f.yaw = yawTo(f.pos, t.pos);
        const from = muzzle(f, 'arrow'), fromC = from.clone();
        const c = chest(t), aim = c.clone().addScaledVector(t.vel, c.distanceTo(from) / 30 * 0.55); aim.y = c.y; aim.sub(from).setLength(30).add(from);
        Vfx.shoot({ from, to: aim, hitTo: () => chest(t), speed: 30, color: '#b06bff', size: 0.28, kind: 'arrow', trail: '#7a4dff', trailW: 0.3, hitR: t.hitR || 0.75 * t.scale, maxT: 1.0,
          onHit: (p) => {
            if (!S || S.over) return; if (wallBlocks(fromC, p, f.team)) { wallChip(p); return; }
            const wasBlock = t.state === 'block';
            damage(f, t, sk.power, { proj: true, at: p, kb: 0.3 });
            if (!t.alive || held || wasBlock) return;
            held = true;
            if (!stun(t, sk.hold || 1.2, 'ตรึง!')) t.buffs.slow = 2.2;
            Vfx.ring(t.pos, { color: '#b06bff', radius: 1.4 * t.scale, dur: 0.5, k: 2 }); Phys.decal(t.pos, { kind: 1, r: 1.2, hot: 0.7, glow: '#b06bff', life: 1.6 });
          } });
        Sfx.play('shoot');
      });
    },
    /* ธนู: ยืนยิงรัว 8 ดอกใส่เป้า */
    barrage(f, sk) {
      const t = faceTarget(f); if (!t) return false;
      lock(f, 'Pistol_Shoot', 0.98, { speed: 1.6 });
      for (let k = 0; k < 8; k++) later(0.1 + k * 0.105, () => {
        if (!f.alive || !t.alive || !S || S.over || f.state !== 'skill') return;
        f.yaw = yawTo(f.pos, t.pos);
        if (k % 2 === 0) f.hero.play('Pistol_Shoot', { speed: 2.4, restart: true, fade: 0.03 });
        const from = muzzle(f, 'arrow'), fromC = from.clone();
        const c = chest(t).add(V().set((Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.35, (Math.random() - 0.5) * 0.4));
        const aim = c.clone().addScaledVector(t.vel, c.distanceTo(from) / 32 * 0.5); aim.sub(from).setLength(30).add(from);
        Vfx.shoot({ from, to: aim, hitTo: () => chest(t), speed: 32, color: '#38e8ff', size: 0.2, kind: 'arrow', trail: '#38e8ff', trailW: 0.18, trailN: 8, hitR: t.hitR || 0.7 * t.scale, maxT: 0.8,
          onHit: (p) => { if (!S || S.over) return; if (wallBlocks(fromC, p, f.team)) { wallChip(p); return; } damage(f, t, sk.power, { proj: true, at: p, kb: 0.5, noReact: k < 7 }); } });
        if (k % 2 === 0) Sfx.play('shoot');
      });
    }
  };

  /* มึน: ขยับไม่ได้ช่วงสั้น ดาวหมุนเหนือหัว (บอสล่าไม่มึน ใช้การล้มจากดาเมจสะสมแทน) */
  function stun(e, L, label) {
    if (!e.alive || e.state === 'ult' || e.iframe > 0 || e.immortal || e.boss) return false;
    e.state = 'hit'; e.st = 0; e.hitL = L; e.trail && e.trail.set(0); e.bubble.set(0); e.leap = null; e.dash = null;
    e.hero.play('Hit_Head', { speed: 0.7, restart: true, fade: 0.05 });
    Vfx.num(chest(e).add(UP), label || 'มึน!', 'info');
    const g = new THREE.Group(), mat = Mats.glow('#ffd34f', 2.2), stars = [];
    for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(starGeo(), mat); g.add(m); stars.push(m); }
    S.scene.add(g); let t = 0;
    S.props.push({
      update(dt) {
        t += dt;
        g.position.set(e.pos.x, e.pos.y + 1.75 * e.scale, e.pos.z);
        stars.forEach((m, i) => { const a = t * 5 + i * 1.571; m.position.set(Math.cos(a) * 0.36, Math.sin(t * 6 + i) * 0.05, Math.sin(a) * 0.36); m.rotation.set(0, -a, t * 6); m.scale.setScalar(Math.max(0.01, Math.min(1, (L - t) * 4, t * 8))); });
        if (t >= L || !e.alive || !S || S.over || e.disposed) { S && S.scene.remove(g); mat.dispose(); return false; }
        return true;
      }
    });
    return true;
  }
  let _star = null;
  function starGeo() {
    if (_star) return _star;
    const sh = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + Math.PI / 2, r = i % 2 ? 0.045 : 0.1; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    _star = new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false }); _star.center();
    return _star;
  }
  /* ติดไวรัส: เสียเลือดทุกวินาที (ไม่สะดุ้ง) เดินช้าลง ฟองสีเลือดลอยจากตัว · โดนซ้ำแล้วนับเวลาใหม่ */
  function infect(src, e, L, mult) {
    if (!e.alive || e.immortal) return;
    e.buffs.slow = Math.max(e.buffs.slow || 0, Math.min(L, 2));
    if (e.virus) { e.virus.t = 0; return; }
    if (src.isPlayer || e.isPlayer) Vfx.num(chest(e).add(UP), 'ติดไวรัส!', 'info');
    const v = { t: 0, tick: 1 }; e.virus = v;
    S.props.push({
      update(dt) {
        if (!S || S.over || !e.alive || e.disposed) { e.virus = null; return false; }
        v.t += dt; v.tick -= dt;
        if (Math.random() < 0.5) Vfx.spark(chest(e).add(V().set((Math.random() - 0.5) * 0.6, (Math.random() - 0.3) * 0.8, (Math.random() - 0.5) * 0.6)), { x: 0, y: 0.9, z: 0 }, Math.random() < 0.5 ? '#ff2e63' : '#c13cff', 0.22, 0.55, 0, 1);
        if (v.tick <= 0) { v.tick = 1; damage(src, e, mult, { dot: true, noReact: true, kb: 0.01 }); Vfx.ring(e.pos, { color: '#d42cff', radius: 1.3 * e.scale, dur: 0.45, k: 2 }); Vfx.burst(chest(e), { n: 8, color: '#ff2e63', color2: '#d42cff', speed: 2.5, up: 1.5, grav: -1, size: 0.2 }); }
        if (v.t >= L) { e.virus = null; return false; }
        return true;
      }
    });
  }

  /* โดมรังผึ้งทองล้อมตัว (If Shield): ช่องหกเหลี่ยมประกอบจากล่างขึ้นบน สว่างวาบเมื่อสะท้อน หมดเวลาแล้วสลายเป็นเกล็ดทอง */
  function shieldPlates(f) {
    if (f.plates) f.plates.end();
    const grp = new THREE.Group(); grp.position.y = 0.95; f.hero.root.add(grp);
    const dome = Vfx.hexDome(grp, { r: 1.15, color: '#ffc93a' });
    let t = 0, done = false, out = -1;
    const api = {
      hit() { dome.hit(); },
      end() {
        if (done || out >= 0) return; f.plates = null;
        if (!S || S.over || f.disposed) { done = true; dome.dispose(); f.hero.root.remove(grp); return; }
        out = 0;
        const c = chest(f);
        for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, y = 0.2 + Math.random() * 1.4; Phys.shards(V().set(c.x + Math.cos(a) * 1.0, y, c.z + Math.sin(a) * 1.0), { n: 3, color: '#ffc93a', size: 0.07, speed: 2.5 }); }
      }
    };
    f.plates = api;
    S.props.push({
      update(dt) {
        if (done) return false;
        t += dt; dome.tick(dt);
        if (out >= 0) {
          out += dt; dome.set(Math.max(0, 1 - out / 0.35), 1); grp.scale.setScalar(1 + out * 0.4);
          if (out > 0.35) { done = true; dome.dispose(); f.hero.root.remove(grp); return false; }
          return true;
        }
        dome.set(Math.min(1, t / 0.35), 1);
        grp.rotation.y += dt * 0.35;
        if (!f.alive || S.over || f.disposed || (f.buffs.reflect || 0) <= 0) { api.end(); if (done) return false; }
        return true;
      }
    });
  }
  /* อัญมณีลอยรอบหัว 3 เม็ด = คริติคอล 3 ครั้ง ใช้ไป 1 ครั้งแตก 1 เม็ด */
  function critGems(f) {
    if (f.gems) f.gems.end(true);
    const gems = [0, 1, 2].map(() => { const m = Phys.gem('#ffd34f'); S.scene.add(m); return m; });
    let t = 0, done = false;
    const api = { end(silent) { done = true; f.gems = null; gems.forEach(m => { if (!m.parent) return; if (!silent) Phys.shards(m.position, { n: 6, color: '#ffd34f', size: 0.08 }); m.parent.remove(m); }); } };
    f.gems = api;
    S.props.push({
      update(dt) {
        if (done) return false;
        t += dt;
        const n = Math.max(0, Math.min(3, f.buffs.crit || 0));
        for (let i = gems.length - 1; i >= n; i--) { const m = gems[i]; if (m.parent) { Phys.shards(m.position, { n: 7, color: '#ffd34f', size: 0.08, speed: 4 }); m.parent.remove(m); } }
        gems.forEach((m, i) => { if (!m.parent) return; const a = t * 2.4 + i * 2.094; m.position.set(f.pos.x + Math.cos(a) * 0.62, f.pos.y + 1.78 * f.scale + Math.sin(t * 3 + i) * 0.08, f.pos.z + Math.sin(a) * 0.62); m.rotation.y = t * 3; });
        if (n === 0 || !f.alive || S.over || f.disposed) { api.end(S.over || f.disposed); return false; }
        return true;
      }
    });
  }
  /* กระสุนชนกำแพง: เศษหินกระเด็นจากผิวกำแพง */
  function wallChip(p) { Vfx.burst(p, { n: 6, color: '#ffd34f', speed: 4 }); Phys.rocks(p, { n: 4, speed: 2.5, up: 3, size: 0.07 }); }

  /* ---------- ท่าไม้ตาย ---------- */
  function useUlt(f) {
    if (f.ult < 100 || !canAct(f)) return false;
    const t = faceTarget(f); if (!t) return false;
    f.ult = 0; f.state = 'ult'; f.st = 0; f.armor = 99; f.iframe = 0; f.bubble.set(0);
    const u = Catalog.ults[f.style] || Catalog.ults.blade;
    /* สีประจำท่าไม้ตาย (ตรงกับไอคอน) ใช้ทั้งป้ายและเอฟเฟกต์ ไม่ขึ้นกับสีแสงอาวุธ */
    const uc = ({ blade: '#38e8ff', great: '#ffab2e', magic: '#4fc3ff', ranged: '#ffc93a', dual: '#c86bff' })[f.style] || f.color;
    if (f.isPlayer || S.mode.id === 'raid') Vfx.cutin(u.th, u.desc, uc, 'ult_' + (Catalog.ults[f.style] ? f.style : 'blade'));
    if (!f.ghost && !(S.mode.team && !f.isPlayer && t !== S.player)) { Engine.slowmo(0.35); Engine.flash(uc, 0.22); } Sfx.play('ult', { at: f.pos }); // ศึกทีม: ท่าไม้ตายของบอทที่ไม่ได้เล็งเรา ไม่ทำให้จอช้า // ท่าไม้ตายของเพื่อนในปาร์ตี้ไม่ทำให้จอเราช้าลง
    f.hero.setExpr('Joy', 0.7); f.exprT = 1.5;
    const end = (L) => later(L, () => { if (f.state === 'ult') { f.state = 'idle'; f.armor = 0; } if (S && !S.over && !f.ghost) Engine.slowmo(1); });
    const ultDmg = (e, m, heavy) => { if (S.mode.ultHit) S.mode.ultHit(f, e, m); else damage(f, e, m, { heavy }); };
    const style = f.style;
    if (style === 'blade') {
      f.hero.play('NinjaJump_Start', { speed: 1.2, restart: true });
      later(0.18, () => { f.hero.play('NinjaJump_Idle_Loop', { loop: true }); f.leap = { from: f.pos.clone(), to: t.pos.clone().addScaledVector(tmp.subVectors(f.pos, t.pos).setY(0).normalize(), 0.9 * t.scale), t: 0, L: 0.35, h: 3.2 }; Vfx.tele(f.leap.to, { r: 3.5, dur: 0.5, color: uc }); });
      later(0.56, () => { f.hero.play('Sword_Regular_C', { speed: 1.4, restart: true }); });
      later(0.68, () => {
        // ฟันลงพื้น: พื้นแตกร้าวเรือง หินกระเด็น หนามหินเล็กผุดรอบจุดกระแทก วงฝุ่น
        Vfx.ring(f.pos, { color: uc, radius: 5, k: 2.4 }); Vfx.ring(f.pos, { color: '#ffffff', radius: 3, dur: 0.35, k: 2 }); Vfx.burst(f.pos.clone().setY(0.3), { n: 24, color: uc, color2: '#ffffff', speed: 10, up: 3 }); Vfx.pillar(f.pos, { color: uc, h: 5, r: 1.0 });
        Phys.impact(f.pos, { r: 4.2, rocks: 24, dust: 18, hot: 1, glow: uc, speed: 9, up: 6, size: 0.2 });
        for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283 + Math.random() * 0.4, d = V().set(Math.cos(a), 0, Math.sin(a)); Phys.spike(f.pos.clone().addScaledVector(d, 2.1 + Math.random() * 0.4), { h: 0.8 + Math.random() * 0.5, r: 0.3, delay: 0.03 * k, hold: 0.7, out: d, tilt: 0.45 }); }
        S.shake = 0.45; Engine.flash('#ffffff', 0.3); Sfx.play('boom'); if (t.alive && t.pos.distanceTo(f.pos) < 3.5 + t.radius) ultDmg(t, 4.2, true);
      });
      end(1.3);
    } else if (style === 'great') {
      f.hero.play('Sword_Attack', { speed: 0.8, restart: true });
      Vfx.tele(f.pos, { r: 6, dur: 0.6, color: uc });
      later(0.15, () => Vfx.pillar(f.pos, { color: uc, h: 4, r: 0.9 }));
      later(0.62, () => {
        // ทุบพื้นแตก: รอยร้าวใหญ่ หนามหินพุ่งขึ้น 2 วง ศัตรูลอยขึ้น
        S.shake = 0.5; Engine.flash('#ffd34f', 0.25); Sfx.play('boom');
        for (let k = 0; k < 3; k++) later(k * 0.12, () => Vfx.ring(f.pos, { color: k === 1 ? '#ffffff' : uc, radius: 3 + k * 2, k: 2.4 }));
        Phys.impact(f.pos, { r: 6, rocks: 26, dust: 22, hot: 1, glow: '#ffab2e', speed: 10, up: 7, size: 0.21 });
        [[2.4, 8, 0], [4.0, 12, 0.12]].forEach(([rad, n, dl]) => { for (let k = 0; k < n; k++) { const a = k / n * 6.283 + Math.random() * 0.3, d = V().set(Math.cos(a), 0, Math.sin(a)); Phys.spike(f.pos.clone().addScaledVector(d, rad + Math.random() * 0.4), { h: 1.2 + Math.random() * 0.7, r: 0.42, delay: dl + Math.random() * 0.06, hold: 1.0, out: d, tilt: 0.38 }); } });
        enemiesOf(f).forEach(e => { if (e.pos.distanceTo(f.pos) < 6 + e.radius) { ultDmg(e, 3.8, true); e.launch = { t: 0, L: 0.8, h: 2.4 }; } });
      });
      end(1.4);
    } else if (style === 'magic') {
      f.hero.play('Spell_Simple_Enter', { speed: 1, restart: true });
      later(0.3, () => f.hero.play('Spell_Simple_Idle_Loop', { loop: true }));
      // ดาวหางน้ำแข็งสีฟ้า (ตามไอคอน): หินเปลือกน้ำเงินเข้ม แกนเรืองฟ้า หางแสงยาว · วงเตือนบนพื้นเติมเต็มพอดีจังหวะตก ลูกสุดท้ายใหญ่สุด
      for (let k = 0; k < 5; k++) later(0.35 + k * 0.17, () => {
        const ang = Math.random() * 6.283, r = Math.random() * 1.6, last = k === 4;
        const to = t.pos.clone().add(V().set(Math.cos(ang) * r, 0.05, Math.sin(ang) * r));
        const from = to.clone().add(V().set(-3 + Math.random() * 6, 14, -3));
        Vfx.tele(to, { r: last ? 2.8 : 2.3, dur: from.distanceTo(to) / 30, color: uc, dark: '#1b2f8f' });
        Vfx.shoot({ from, to, speed: 30, color: '#7fd8ff', size: last ? 0.8 : 0.5, kind: 'meteor', ground: true, hitR: 0.6, maxT: 2, trail: '#38a8ff', trailW: last ? 0.75 : 0.55, trailN: 12,
          onHit: (p) => { Sfx.play('boom', { at: p }); Vfx.ring(p, { color: uc, radius: last ? 3.4 : 2.8, k: 2.2 }); Vfx.burst(p.setY(0.3), { n: last ? 22 : 14, color: '#7fd8ff', color2: '#ffffff', speed: 8, up: 3 }); S.shake = last ? 0.42 : 0.3; if (last) Engine.flash(uc, 0.15); if (t.alive && t.pos.distanceTo(p) < 2.3 + t.radius) ultDmg(t, 1.0, last); } });
      });
      end(1.6);
    } else if (style === 'ranged') {
      f.hero.play('Pistol_Aim_Neutral', { speed: 1, restart: true });
      later(0.15, () => { const from = muzzle(f, 'arrow'); Vfx.shoot({ from, to: from.clone().setY(20), speed: 40, color: uc, size: 0.3, kind: 'arrow', trail: uc, trailW: 0.25, maxT: 0.5 }); });
      // ห่าธนูทองจริง ปักพื้นรอบเป้าหมายค้างไว้ครู่หนึ่ง แล้วจมหายไป · วงเตือนสีทองใต้เป้าตลอดช่วงฝนธนู
      const rainAt = t.pos.clone().setY(0);
      later(0.2, () => Vfx.tele(rainAt, { r: 3.1, dur: 1.2, color: uc }));
      for (let k = 0; k < 16; k++) later(0.45 + k * 0.06, () => {
        const ang = Math.random() * 6.283, r = Math.random() * 2.2;
        const to = rainAt.clone().add(V().set(Math.cos(ang) * r, 0.05, Math.sin(ang) * r));
        Vfx.shoot({ from: to.clone().add(V().set(0.8, 12, 0.5)), to, speed: 34, color: uc, size: 0.42, kind: 'arrow', trail: '#ffd34f', trailW: 0.22, trailN: 9, ground: true, hitR: 0.4, maxT: 1.5, stay: 1.8 + Math.random() * 0.6,
          onHit: (p) => { Vfx.burst(p.setY(0.2), { n: 5, color: uc, color2: '#fff3c4', speed: 4, up: 2 }); if (k === 15) { Vfx.ring(rainAt, { color: uc, radius: 3.4, k: 2 }); S.shake = Math.max(S.shake, 0.25); } if (t.alive && t.pos.distanceTo(p) < 1.3 + t.radius) ultDmg(t, 0.34, k === 15); } });
      });
      end(1.7);
    } else { // dual: Phantom Dance
      f.hero.setFade(0.35);
      // ทุกครั้งที่ฟัน อาวุธร่างเงาเล่มจริงจะพุ่งลงปักพื้นล้อมเป้าหมาย ครบแล้วค่อยจมหาย
      const tipLen = f.hero.tip ? Math.max(0.3, f.hero.tip.position.y) : 0.6;
      for (let k = 0; k < 6; k++) later(0.1 + k * 0.16, () => {
        if (!t.alive) return;
        const a = k / 6 * 6.283 + Math.random() * 0.5;
        f.pos.copy(t.pos).add(V().set(Math.cos(a) * 1.3 * t.scale, 0, Math.sin(a) * 1.3 * t.scale)); f.yaw = yawTo(f.pos, t.pos);
        f.hero.play(k % 2 ? 'Sword_Regular_B' : 'Melee_Hook', { speed: 2.2, restart: true, fade: 0.02 });
        Vfx.slash(f.pos, f.yaw, { radius: 1.7, color: k % 2 ? '#ffffff' : uc, flip: k % 2 === 1, tilt: Math.random() * 1.2 - 0.3, k: 3 });
        Vfx.burst(chest(t), { n: 8, color: uc, color2: '#f0d6ff', speed: 6 });
        const wm = Weapons.build(f.look.weapon, f.spec.forge || 0, f.look.finish, { outline: false });
        if (wm) {
          const b = a + 0.55, gp = t.pos.clone().add(V().set(Math.cos(b) * 1.0 * t.scale, 0, Math.sin(b) * 1.0 * t.scale));
          const o = wm.obj; o.rotation.set(Math.PI - 0.3, Math.random() * 6.283, 0, 'YXZ'); o.position.set(gp.x, 2.4, gp.z); S.scene.add(o);
          const yEnd = tipLen * 0.8; let vy = -16;
          Phys.anim({ update(dt) { if (!S) return false; o.position.y += vy * dt; if (o.position.y <= yEnd) { o.position.y = yEnd; Phys.rocks(gp, { n: 3, speed: 2.5, up: 3.5, size: 0.1 }); Phys.dust(gp, { n: 2, size: 0.5 }); Phys.stick(o, { life: 1.4 - k * 0.16, wobble: 0.14, onEnd: () => wm.mats.forEach(m => m.dispose()) }); return false; } return true; } });
        }
        ultDmg(t, 0.68, k === 5);
      });
      later(1.15, () => f.hero.setFade(1));
      end(1.3);
    }
    return true;
  }

  /* ---------- กำแพงกันกระสุน ---------- */
  function wallBlocks(a, b, team) {
    for (const w of S.walls) {
      if (w.team === team) continue;
      const pa = tmp.copy(a).applyMatrix4(w.inv), pb = tmp2.copy(b).applyMatrix4(w.inv);
      if ((pa.z > 0) === (pb.z > 0)) continue;
      const k = pa.z / (pa.z - pb.z); const x = pa.x + (pb.x - pa.x) * k, y = pa.y + (pb.y - pa.y) * k;
      if (Math.abs(x) < 1.6 && Math.abs(y) < 1.3) return true;
    }
    return false;
  }

  /* ---------- AI ---------- */
  const aiMore = (f) => { const c = f.cls.aiChain; return c ? c[0] + Math.floor(Math.random() * (c[1] - c[0] + 1)) : 0; };
  function aiTick(f, dt) {
    const ai = f.ai, t = target(f);
    f.intent.set(0, 0, 0);
    if (!t || !canAct(f) && f.state !== 'atk') return;
    ai.t = (ai.t || 0) - dt;
    // โหมดล่า: เห็นวงเตือนบนพื้นแล้วเดินออก ใกล้โดนจริงค่อยกลิ้งหลบ (โอกาสตามฝีมือ)
    if (S.mode.aiDanger && f.state !== 'atk') {
      const dz = S.mode.aiDanger(f);
      if (dz) {
        f.intent.copy(dz.out); ai.move = null; ai.t = 0;
        if (dz.t < 0.3 && !dz.rolled) { dz.rolled = true; if (Math.random() < 0.25 + ai.skill * 0.7) dodge(f); }
        return;
      }
    }
    const d = t.pos.distanceTo(f.pos);
    const ranged = f.style === 'magic' || f.style === 'ranged';
    const want = ai.want || (ranged ? 6.5 : f.range * 0.8 + t.radius);
    // ตอบสนองการโจมตีของคู่ต่อสู้
    if (t.state === 'atk' && !t.hitDone && d < t.range + 1.2 && !ai.reacted) {
      ai.reacted = true;
      const r = Math.random();
      const tRanged = t.style === 'magic' || t.style === 'ranged';
      if (f.shield && tRanged && r < 0.3 + ai.skill * 0.6) { setBlock(f, true); ai.blockT = 1.0 + Math.random() * 0.8; } // ยกโล่เดินฝ่าเข้าไป
      else if (r < ai.skill * 0.45) dodge(f);
      else if (r < ai.skill * 0.75 && !ranged) { setBlock(f, true); ai.blockT = 0.5 + Math.random() * 0.4; }
    }
    if (t.state !== 'atk') ai.reacted = false;
    if (f.state === 'block') {
      ai.blockT -= dt; if (ai.blockT <= 0) setBlock(f, false);
      if (f.shield && d > f.range * 0.8 + t.radius) f.intent.copy(tmp.subVectors(t.pos, f.pos).setY(0).normalize());
      return;
    }
    // คริสตัลคำถาม
    if (S.crystal && ai.goCrystal) { tmp.subVectors(S.crystal.pos, f.pos).setY(0); if (tmp.length() > 0.5) { f.intent.copy(tmp.normalize()); return; } }
    ai.atkCd = (ai.atkCd || 0) - dt;
    if (ai.t > 0) { if (ai.move) f.intent.copy(ai.move); return; }
    ai.t = 0.25 + (1 - ai.skill) * 0.4 + Math.random() * 0.2;
    ai.move = null;
    if (f.ult >= 100 && d < (ranged ? 12 : 4)) { useUlt(f); return; }
    // สายยิงโดนสายประชิดเข้าถึงตัว: หยิบสกิลเอาตัวรอด (esc) ก่อน แล้วจึงสกิลระยะใกล้ตัวอื่น (โอกาสตามฝีมือ)
    if (ranged && d < 3.4 && t.style !== 'magic' && t.style !== 'ranged' && Math.random() < 0.35 + ai.skill * 0.55) {
      const near = [];
      if (f.wsk && !(f.cds.cls > 0)) near.push(-1);
      f.skills.forEach((sk, i) => { if (sk && !(f.cds[sk.id] > 0)) near.push(i); });
      const skOf = (i) => i < 0 ? f.wsk : f.skills[i];
      near.sort((a, b) => (skOf(b).esc ? 1 : 0) - (skOf(a).esc ? 1 : 0));
      for (const i of near) {
        const sk = skOf(i), r = sk.ai || [0, 3.3];
        if (r[1] > 5 || d <= r[0] || d >= r[1] + t.radius) continue;
        if (i < 0 ? useClassSkill(f) : useSkill(f, i)) return;
      }
    }
    // สกิลประจำอาวุธ + ชุดสกิลประจำสาย: สุ่มหยิบตัวที่พร้อมใช้และอยู่ในระยะที่สกิลนั้นได้ผล (ai = [ใกล้สุด, ไกลสุด])
    if (Math.random() < 0.26 + ai.skill * 0.4) {
      const opts = [];
      if (f.wsk && !(f.cds.cls > 0)) opts.push(-1);
      f.skills.forEach((sk, i) => { if (sk && !(f.cds[sk.id] > 0)) opts.push(i); });
      while (opts.length) {
        const i = opts.splice(Math.floor(Math.random() * opts.length), 1)[0], sk = i < 0 ? f.wsk : f.skills[i], r = sk.ai || [0, 3.3];
        if (d <= r[0] || d >= r[1] + t.radius) continue;
        if (sk.kind === 'heal' && f.hp > f.maxHp * 0.6) continue;                       // ฟื้นเลือดเมื่อเลือดเหลือน้อย
        if (sk.kind === 'reflect' && t.state !== 'atk' && t.state !== 'skill') continue;  // โล่สะท้อนตอนอีกฝ่ายกำลังตี
        if ((sk.kind === 'crit3' || sk.id === 'rapid') && (f.buffs.crit > 0 || f.buffs.rapid > 0)) continue;
        if (i < 0 ? useClassSkill(f) : useSkill(f, i)) return;
      }
    }
    if (S.crystal && Math.random() < 0.25 + ai.skill * 0.25) { ai.goCrystal = true; return; }
    const tRanged = t.style === 'magic' || t.style === 'ranged';
    // เดินเข้าหา: ถ้าอีกฝ่ายยิงไกล เดินซิกแซกหลบลูกธนู
    if (d > want + 0.4) { ai.move = tmp.subVectors(t.pos, f.pos).setY(0).normalize().clone(); const zz = tRanged && !ranged ? 0.55 + ai.skill * 0.3 : 0.3; if (Math.random() < zz) ai.move.add(V().set(ai.move.z, 0, -ai.move.x).multiplyScalar((Math.random() < 0.5 ? 1 : -1) * (tRanged ? 0.85 : 0.6))).normalize(); }
    else if (ranged && d < want - 2.5) { ai.move = tmp.subVectors(f.pos, t.pos).setY(0).normalize().clone(); if (Math.random() < 0.55) { ai.move.add(V().set(ai.move.z, 0, -ai.move.x).multiplyScalar(Math.random() < 0.5 ? 0.5 : -0.5)).normalize(); ai.chain = aiMore(f); startAttack(f); } }
    else if (ai.atkCd <= 0 && Math.random() < 0.35 + ai.skill * 0.35) {
      startAttack(f); ai.chain = (Math.random() < ai.skill * 0.6 ? 1 + (Math.random() < ai.skill ? 1 : 0) : 0) + aiMore(f); ai.atkCd = 0.9 - ai.skill * 0.45 + Math.random() * 0.4;
      if (ranged && f.cls.walk) ai.move = V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)).multiplyScalar(Math.random() < 0.5 ? 1 : -1); // เดินด้านข้างไปยิงไป
    }
    else if (ai.atkCd > 0 && d < want + 0.4) ai.move = V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)).multiplyScalar(Math.random() < 0.5 ? 0.7 : -0.7);
    else ai.move = V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)).multiplyScalar(Math.random() < 0.5 ? 1 : -1);
    if (ai.move) f.intent.copy(ai.move);
  }

  /* ---------- อัปเดตนักสู้ ---------- */
  function updFighter(f, dt) {
    if (f.upd) { f.upd(f, dt); return; } // บอสล่า: สมองและการเคลื่อนที่ของตัวเอง (62-hunt.js)
    const h = f.hero;
    f.st += dt; f.comboT -= dt; f.iframe -= dt; f.armor -= dt; f.freezeT -= dt; if (f.steadyT > 0) f.steadyT -= dt;
    // ความเร็วเคลื่อนที่จริง (ใช้เล็งธนูดักทาง)
    if (dt > 0) { tmp.subVectors(f.pos, f.lastPos).setY(0).divideScalar(dt); if (tmp.length() > 12) tmp.setLength(12); f.vel.lerp(tmp, Math.min(1, dt * 10)); f.lastPos.copy(f.pos); }
    // เสียงฝีเท้าบนลานหิน (ผู้เล่นและคนที่อยู่ใกล้กล้อง) ตามระยะทางที่เดินจริง
    if (f.alive && (f.state === 'move' || f.state === 'atk') && !S.frozen) { const v = f.vel.length(); if (v > 1.2) { f.stepD = (f.stepD || 0) + v * dt; if (f.stepD > 1.15 * f.scale) { f.stepD = 0; Sfx.play('step', { at: f.pos, vol: f.isPlayer ? 1 : 0.6, gap: 0 }); } } }
    Object.keys(f.cds).forEach(k => f.cds[k] -= dt);
    ['reflect', 'atkUp', 'team', 'counter', 'guard', 'slow', 'rapid'].forEach(k => { if (f.buffs[k] > 0) { f.buffs[k] -= dt; if (k === 'reflect' && f.buffs[k] <= 0 && f.state !== 'block') f.bubble.set(0); } });
    // ท่าครึ่งบนใช้ได้เฉพาะตอนยิง ยกโล่ หรือใช้สกิล นอกนั้นปิด และคลายการบิดเอว
    if (f.state !== 'atk' && f.state !== 'block' && f.state !== 'skill' && h.upperName()) h.upperOff(0.1);
    if (f.state !== 'atk' && f.state !== 'block') h.twist = 0;
    if (f.flash > 0) { f.flash = Math.max(0, f.flash - dt * 8); h.setHit(f.flash * 0.32); }
    if (f.exprT > 0) { f.exprT -= dt; if (f.exprT <= 0) h.setExpr(null); }
    f.lagHp += (f.hp - f.lagHp) * Math.min(1, dt * 2.5);
    if (f.alive && f.ai && !S.frozen) { aiTick(f, dt); if (f === S.player && S.input.manOn) f.intent.copy(S.input.man); } // ออโต้: ลากจอยเมื่อไรเดินตามจอย
    const moveSpd = (f.cls.move || 4.4) * (f.scale > 1.5 ? 0.6 : 1) * (f.buffs.slow > 0 ? 0.72 : 1);
    switch (f.state) {
      case 'idle': case 'move': {
        if (f.intent.lengthSq() > 0.01) {
          const m = Math.min(1, f.intent.length());
          f.pos.addScaledVector(tmp.copy(f.intent).normalize(), moveSpd * m * dt);
          const ty = Math.atan2(f.intent.x, f.intent.z); f.yaw = turn(f.yaw, ty, dt * 14);
          if (f.state !== 'move') { f.state = 'move'; } h.play('Jog_Fwd_Loop', { loop: true, speed: (0.9 + m * 0.35) * moveSpd / 4.4, fade: 0.12 });
        } else if (f.state !== 'idle' || (!S.over && h.curName !== Models.idleFor(f.style))) {
          // จบท่าใดก็ตาม (โจมตี สกิล โดนตี หลบ) กลับท่ายืนเสมอ ไม่ค้างเฟรมสุดท้ายของท่าก่อน
          f.state = 'idle'; h.play(Models.idleFor(f.style), { loop: true, fade: 0.22 });
        }
        break;
      }
      case 'atk':
        if (f.cls.walk) walkShoot(f, dt, moveSpd);
        if (!f.hitDone && f.st >= f.hitAt) { f.hitDone = true; doHit(f, f.atkDef); }
        if (f.st >= f.atkL) { f.trail && f.trail.set(0); f.state = 'idle'; if (f.cls.walk) h.upperOff(0.14); if (f.queued || (f.ai && f.ai.chain > 0)) { if (f.ai) f.ai.chain--; startAttack(f); } }
        break;
      case 'dodge': {
        const k = f.st / 0.5; f.pos.addScaledVector(f.dodgeDir, (1 - k) * 13 * dt);
        if (f.st > 0.5) { f.state = 'idle'; }
        break;
      }
      case 'block': {
        f.yaw = turn(f.yaw, (target(f) ? yawTo(f.pos, target(f).pos) : f.yaw), dt * 10);
        if (f.shield) {
          // ยกโล่เดินได้ครึ่งความเร็ว หน้ายังหันเข้าเป้า เดินถอยใช้ท่าเดินถอยหลัง
          const m = Math.min(1, f.intent.length());
          if (m > 0.1) {
            f.pos.addScaledVector(tmp.copy(f.intent).normalize(), moveSpd * 0.5 * m * dt);
            const fw = Math.sin(f.yaw) * f.intent.x + Math.cos(f.yaw) * f.intent.z;
            h.play('Walk_Loop', { loop: true, speed: (fw < -0.3 * m ? -1 : 1) * (0.75 + m * 0.35), fade: 0.12 });
          } else if (h.curName === 'Walk_Loop' || h.curName === 'Jog_Fwd_Loop') h.play(Models.idleFor(f.style), { loop: true, fade: 0.15 });
        }
        break;
      }
      case 'hit': if (f.st > f.hitL) { f.state = 'idle'; f.freezeT = 0; } break;
      case 'skill': if (f.st > f.lockL) { f.state = 'idle'; f.armor = 0; h.upperOff(0.12); } break;
      case 'ult': break;
      case 'dead':
        if (f.spec.glitch && f.st > 1.4 && !f.gone) { f.gone = true; let a = 1; S.props.push({ update(dt) { a -= dt * 2; h.setFade(Math.max(0, a)); if (a <= 0) { removeFighter(f); return false; } return true; } }); }
        break;
    }
    // กระโดดฟัน / ลอยตัว
    if (f.leap) { const L = f.leap; L.t += dt; const k = Math.min(1, L.t / L.L); f.pos.lerpVectors(L.from, L.to, k); f.pos.y = Math.sin(k * Math.PI) * L.h; if (k >= 1) { f.pos.y = 0; f.leap = null; } }
    if (f.dash) { const D = f.dash; D.t += dt; const k = Math.min(1, D.t / D.L), e = 1 - Math.pow(1 - k, 2); f.pos.lerpVectors(D.from, D.to, e); f.pos.y = 0; if (k >= 1) f.dash = null; }
    if (f.launch) { const L = f.launch; L.t += dt; const k = Math.min(1, L.t / L.L); f.pos.y = Math.sin(k * Math.PI) * L.h; if (k >= 1) { f.pos.y = 0; f.launch = null; Phys.dust(f.pos, { n: 4, size: 0.7, out: 1.5, spread: 0.4 }); } }
    // แรงกระเด็น
    if (f.kb.lengthSq() > 1e-4) { f.pos.addScaledVector(f.kb, dt); f.kb.multiplyScalar(Math.exp(-dt * 8)); }
    // ขอบสนาม
    const R = S.R - 1.0, r = Math.hypot(f.pos.x, f.pos.z);
    if (r > R) { f.pos.x *= R / r; f.pos.z *= R / r; }
    // กำแพงดันคู่ต่อสู้
    S.walls.forEach(w => { if (w.team === f.team) return; tmp.copy(f.pos).applyMatrix4(w.inv); if (Math.abs(tmp.x) < 1.6 && Math.abs(tmp.z) < 0.55) { const s = tmp.z >= 0 ? 1 : -1; tmp.z = 0.56 * s; tmp.y = 0; f.pos.copy(tmp.applyMatrix4(w.mesh.matrixWorld)).setY(f.pos.y); } });
    h.root.rotation.y = f.yaw;
    h.update(f.freezeT > 0 ? 0 : dt); // แช่แข็ง: ท่าค้าง
  }
  /* พลธนู/จอมเวทเดินขณะยิง: เดินไปทางไหนขาก้าวทางนั้น ตัวท่อนบนบิดหันเข้าเป้า
     ถ้าเดินหนีเป้า (หันหลังเกิน 100°) ใช้ท่าเดินถอยหลังแทน หน้ายังมองเป้า */
  function walkShoot(f, dt, moveSpd) {
    const h = f.hero, t = target(f);
    const ty = t ? yawTo(f.pos, t.pos) : f.yaw;
    const m = Math.min(1, f.intent.length());
    if (m > 0.1) {
      f.pos.addScaledVector(tmp.copy(f.intent).normalize(), moveSpd * f.cls.walk * m * dt);
      const my = Math.atan2(f.intent.x, f.intent.z), d = wrapA(ty - my);
      let ry, legs, sp;
      if (Math.abs(d) <= 1.75) { ry = my + clamp(d, -0.55, 0.55); legs = f.cls.walk > 0.5 ? 'Jog_Fwd_Loop' : 'Walk_Loop'; sp = (f.cls.walk > 0.5 ? 0.7 : 0.85) * (0.6 + m * 0.4); }
      else { ry = wrapA(my + Math.PI); legs = 'Walk_Loop'; sp = -(f.cls.walk > 0.5 ? 1.25 : 0.9) * (0.6 + m * 0.4); }
      f.yaw = turn(f.yaw, ry, dt * 12);
      h.play(legs, { loop: true, speed: sp, fade: 0.12 });
    } else {
      f.yaw = turn(f.yaw, ty, dt * 12);
      if (h.curName === 'Jog_Fwd_Loop' || h.curName === 'Walk_Loop') h.play(Models.idleFor(f.style), { loop: true, fade: 0.15 });
    }
    h.twist = clamp(wrapA(ty - f.yaw), -1.35, 1.35);
  }
  function turn(a, b, k) { let d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return a + d * Math.min(1, k); }
  function separate() {
    const L = S.fighters;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j]; if (!a.alive || !b.alive) continue;
      tmp.subVectors(b.pos, a.pos).setY(0); const d = tmp.length(), m = a.radius + b.radius + 0.2;
      if (d < m && d > 1e-4) { const ma = a.mass || 1, mb = b.mass || 1; tmp.multiplyScalar((m - d) / d); a.pos.addScaledVector(tmp, -mb / (ma + mb)); b.pos.addScaledVector(tmp, ma / (ma + mb)); }
    }
  }
  function removeFighter(f) { f.disposed = true; S.scene.remove(f.hero.root); f.bubble.dispose(); f.hero.dispose(); S.fighters.splice(S.fighters.indexOf(f), 1); }

  /* ---------- คริสตัลคำถาม ---------- */
  function spawnCrystal(pos) {
    if (S.crystal || S.over) return;
    const g = new THREE.Group();
    const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), Mats.glow('#5ef2d6', 2.6)); c.scale.y = 1.6;
    const c2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), Mats.glow('#38e8ff', 0.6, { wireframe: true }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.03, 6, 40), Mats.glow('#ffd34f', 3)); ring.rotation.x = Math.PI / 2; ring.position.y = -0.9;
    g.add(c, c2, ring);
    if (!pos) { const a = Math.random() * 6.283, r = Math.random() * 4; pos = V().set(Math.cos(a) * r, 0, Math.sin(a) * r); }
    g.position.copy(pos).setY(1.1); S.scene.add(g);
    Vfx.pillar(pos, { color: '#5ef2d6', h: 8, r: 0.6, dur: 1 });
    S.crystal = { g, pos: pos.clone(), t: 0 }; Sfx.play('crystal', { at: pos });
    if (S.hud) S.hud.crystalHint(true);
    S.mode.onCrystal && S.mode.onCrystal(pos);
  }
  function updCrystal(dt) {
    const c = S.crystal; if (!c) return;
    c.t += dt; c.g.rotation.y += dt * 2; c.g.position.y = 1.1 + Math.sin(c.t * 3) * 0.12;
    if (Math.random() < 0.4) Vfx.spark(c.g.position, { x: (Math.random() - 0.5) * 1.2, y: Math.random() * 1.5, z: (Math.random() - 0.5) * 1.2 }, '#5ef2d6', 0.15, 0.6, 0, 1);
    for (const f of S.fighters) {
      if (!f.alive || f.pos.distanceTo(c.pos) > 1.1 + f.radius) continue;
      if (S.mode.onTake && !f.isPlayer) continue; // ควิซทีม: ผู้เล่นเท่านั้นที่เก็บได้
      takeCrystal(f); break;
    }
  }
  function takeCrystal(f) {
    if (!dropCrystal()) return;
    if (f.isPlayer && S.mode.onTake) return S.mode.onTake(f);
    if (f.isPlayer) askQuiz(f, 'คริสตัลคำถาม');
    else if (f.ai) { // บอทตอบ: โอกาสถูกตามฝีมือ
      const ok = Math.random() < 0.45 + f.ai.skill * 0.35;
      const who = f.team === S.player.team ? 'เพื่อนร่วมทีม' : 'คู่แข่ง';
      Vfx.num(chest(f).add(UP), ok ? who + 'ตอบถูก!' : who + 'ตอบผิด', 'info');
      if (ok) reward(f);
    }
  }
  /* เอาคริสตัลออกจากสนาม (ควิซทีม: เพื่อนเก็บไปแล้ว) */
  function dropCrystal() {
    const c = S && S.crystal; if (!c) return false;
    S.crystal = null; S.nextCrystal = S.mode.crystalEvery || 16;
    S.scene.remove(c.g); c.g.traverse(o => o.geometry && o.geometry.dispose());
    Vfx.burst(c.pos.clone().setY(1.1), { n: 30, color: '#5ef2d6', color2: '#ffffff', speed: 6 });
    S.fighters.forEach(x => { if (x.ai) x.ai.goCrystal = false; });
    if (S.hud) S.hud.crystalHint(false);
    return true;
  }
  function reward(f) {
    f.ult = Math.min(100, f.ult + 45); f.buffs.atkUp = 8; heal(f, f.maxHp * 0.06);
    Vfx.pillar(f.pos, { color: '#ffd34f', h: 6, r: 0.9 });
  }
  /* o (ควิซทีม): {item ข้อที่กำหนดมา, onAnswer, hold: () => Promise รอผลทั้งทีมก่อนปล่อยให้ขยับ} */
  async function askQuiz(f, tag, o) {
    o = o || {}; const mine = S;
    S.frozen = true; S.quizOpen = true; clearInput();
    f.intent.set(0, 0, 0); S.fighters.forEach(x => { if (x.state === 'block') setBlock(x, false); });
    const r = await Quiz.ask({ tag, time: S.mode.quizTime || 20, slow: 0.03, item: o.item, onAnswer: o.onAnswer });
    if (S !== mine) return;
    if (o.hold) { Engine.slowmo(0.03); await o.hold(); if (S !== mine) return; } // ควิซทีม: เกมหยุดจนทุกคนตอบครบ
    S.frozen = false; S.quizOpen = false; Engine.slowmo(1); clearInput();
    if (r.right) { reward(f); if (!o.hold) Vfx.banner('ชาร์จพลัง!', 'go'); }
    S.mode.onQuiz && S.mode.onQuiz(r.right, f);
    return r.right;
  }

  /* ---------- HUD + ปุ่มควบคุม ---------- */
  function buildHud(o) {
    const ui = document.getElementById('ui');
    const el = document.createElement('div'); el.className = 'battle-ui';
    const me = S.player, sk = me.skills;
    const kcap = ['U', 'I', 'O'];
    const kb = (k) => `<b class="kb">${k}</b>`; // ป้ายปุ่มลัดคีย์บอร์ดบนปุ่ม (ซ่อนบนมือถือที่ไม่มีคีย์บอร์ด)
    el.innerHTML = `<div class="bhud">
        <div class="hpbox"><div class="nm">${Vfx.esc(me.name)} <small class="lv">Lv.${me.lvl}</small></div><div class="hp"><i class="lag"></i><i class="cur"></i></div><div class="ult"><i></i></div><div class="bf"></div></div>
        <div class="timer">--</div>
        <div class="hpbox r"><div class="nm"><span class="rn"></span></div><div class="hp"><i class="lag"></i><i class="cur"></i></div><div class="ult"><i></i></div><div class="rsub"></div></div>
      </div>
      <button class="icon-btn quit" title="ออก">✕</button>
      <button class="autob" hidden><b>ออโต้</b><span>ปิด</span></button>
      <div class="goal"></div>
      <div class="crys-hint">💎 คริสตัลคำถามโผล่แล้ว เดินไปแตะเพื่อตอบ</div>
      <div class="joyzone"></div><div class="auto-tip">ออโต้เปิดอยู่ · กดสกิลและลากจอยเองได้</div>
      <div class="joy"><i></i></div>
      <div class="ctl">
        <button class="atk" data-ic="attack" title="โจมตี"><span class="lb">โจมตี</span>${kb('J')}</button><button class="dg" data-ic="dodge" title="หลบ"><span class="lb">หลบ</span>${kb('K')}</button><button class="bl" data-ic="block" title="ป้องกัน"><span class="lb">ป้องกัน</span>${kb('L')}</button>
        ${[0, 1, 2].map(i => { const s = sk[i], k = (me.kit || [])[i]; return `<button class="s${i + 1}${s ? '' : ' lk'}" ${s ? `data-ic="${s.id}" title="${Vfx.esc(s.th + ' · ' + s.desc)}"` : k ? `disabled data-ic="locked" title="${Vfx.esc(k.th + ' · ปลดล็อกที่ Lv.' + k.lv)}"` : 'disabled'}><span class="lb">${s ? Vfx.esc(s.th) : k ? 'Lv.' + k.lv : '–'}</span><span class="cd"></span>${s ? kb(kcap[i]) : k ? `<b class="lkv">Lv.${k.lv}</b>` : ''}</button>`; }).join('')}
        <button class="cs" data-ic="${me.wsk.id}" title="${Vfx.esc(me.wsk.th + ' · ' + me.wsk.desc)}"><span class="lb">${Vfx.esc(me.wsk.th)}</span><span class="cd"></span>${kb('E')}</button>
        <button class="ul" data-ic="ult_${me.style}" title="ท่าไม้ตาย"><span class="lb">ท่าไม้ตาย</span><span class="cd"></span>${kb('F')}</button>
      </div>
      <div class="keys-hint">WASD เดิน · J โจมตี · K หลบ · ค้าง L ป้องกัน${me.shield ? ' (ถือโล่เดินได้)' : ''}${me.cls.walk ? ' · เดินขณะยิงได้' : ''}<br>E ${Vfx.esc(me.wsk.th)} (สกิลอาวุธ) · ${sk.map((s, i) => s ? kcap[i] + ' ' + Vfx.esc(s.th) : '').filter(Boolean).join(' · ') || 'ยังไม่มีสกิลประจำสาย'} · F ท่าไม้ตาย</div>`;
    ui.appendChild(el);
    // ไอคอนปุ่ม (ภาพเจน assets/skill-icons) โหลดได้จึงแทนตัวหนังสือ ยังไม่มีไฟล์ก็แสดงชื่อเหมือนเดิม
    el.querySelectorAll('.ctl [data-ic]').forEach(b => { if (!SKILL_ICONS.has(b.dataset.ic)) return; const src = 'assets/skill-icons/' + b.dataset.ic + '.webp', im = new Image(); im.onload = () => { b.style.setProperty('--ic', 'url(' + src + ')'); b.classList.add('has-ic'); }; im.src = src; });
    const $ = (s) => el.querySelector(s);
    const L = $('.hpbox .hp .lag'), C = $('.hpbox .hp .cur'), U = $('.hpbox .ult i'), UB = $('.hpbox .ult');
    const RL = $('.hpbox.r .hp .lag'), RC = $('.hpbox.r .hp .cur'), RU = $('.hpbox.r .ult i'), RN = $('.hpbox.r .rn'), RS = $('.hpbox.r .rsub');
    const T = $('.timer'), BF = $('.bf');
    const sBtns = [$('.s1'), $('.s2'), $('.s3')], ulB = $('.ul');
    const tap = (btn, fn) => btn.addEventListener('pointerdown', (e) => { e.preventDefault(); fn(); });
    $('.atk').addEventListener('pointerdown', (e) => { e.preventDefault(); S.input.press.atk = 1; S.input.atkTouch = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('.atk').addEventListener(ev, () => S.input.atkTouch = false));
    tap($('.dg'), () => S.input.press.dodge = 1);
    $('.bl').addEventListener('pointerdown', (e) => { e.preventDefault(); S.input.blockTouch = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('.bl').addEventListener(ev, () => S.input.blockTouch = false));
    sBtns.forEach((b, i) => tap(b, () => S.input.press['s' + i] = 1));
    const csB = $('.cs'); tap(csB, () => S.input.press.cls = 1);
    tap(ulB, () => S.input.press.ult = 1);
    $('.quit').onclick = () => o.onQuit && o.onQuit();
    /* ออโต้ (เดิมมีเฉพาะครู · 22 ธ.ค. 69 เปิดให้ทุกคน): สมองบอทคุมฮีโร่ ผู้เล่นกดสกิลและลากจอยแทรกได้ กดปุ่มหรือปุ่ม T อีกครั้งกลับมาคุมเอง
       ไม่มีในบอสห้องเรียนและ PvP กับเพื่อน (ต้องสู้ด้วยฝีมือตัวเอง) · คำถามยังต้องตอบเองเสมอ */
    if (S.mode.id !== 'raid' && S.mode.id !== 'pvp' && !S.mode.noAuto && !S.player.spec.ai) {
      const b = $('.autob'), tip = $('.auto-tip'), teacher = typeof App !== 'undefined' && App.me && App.me.teacherPlay; b.hidden = false; b.title = 'ให้ฮีโร่สู้เอง กดสกิลแทรกได้ กดอีกครั้งเพื่อบังคับเอง (ปุ่ม T)';
      const set = (on) => { S.auto = on; S.player.ai = on ? { skill: teacher ? 0.7 : 0.55, auto: true } : null; S.player.intent.set(0, 0, 0); setBlock(S.player, false); if (!on) clearInput(); b.classList.toggle('on', on); b.querySelector('span').textContent = on ? 'เปิด' : 'ปิด'; tip.classList.toggle('on', on); if (on) setTimeout(() => tip.classList.remove('on'), 6000); try { localStorage.setItem('arena_auto', on ? '1' : ''); } catch (e) { } };
      b.onclick = () => { set(!S.auto); b.blur(); };
      S.toggleAuto = () => set(!S.auto);
      let on0 = false; try { on0 = !!localStorage.getItem('arena_auto'); } catch (e) { }
      set(on0);
    }
    { // เป้าหมายของโหมด: บอกชัดว่าต้องทำอะไร โชว์เต็ม 10 วินาทีแรกแล้วย่อเป็นบรรทัดเล็ก
      const GOALS = { duel: 'ลดพลังคู่ต่อสู้ให้หมดก่อนหมดเวลา · เก็บคริสตัลแล้วตอบถูกเพื่อชาร์จพลัง', team3: 'ล้มทีมตรงข้ามให้ครบ 3 คน · เก็บคริสตัลแล้วตอบถูกเพื่อชาร์จพลัง', hunt: 'ล้มบอสก่อนหมดเวลา · เห็นวงแดงบนพื้นให้รีบหลบ แล้วสวนตอนบอสเหนื่อย',
        swarm: 'กำจัดกลิตช์ให้หมดทีละระลอก · จบระลอกเก็บคริสตัลตอบคำถาม', raid: 'ตอบคำถามให้ถูกเพื่อชาร์จพลัง แล้วช่วยกันล้มบอสของห้อง', pvp: 'อยู่รอดเป็นคนสุดท้าย · อย่าออกนอกวงสนาม' };
      const g = $('.goal'), txt = S.mode.goal || GOALS[S.mode.id] || '';
      if (txt) { g.innerHTML = '<b>เป้าหมาย</b>' + Vfx.esc(txt); setTimeout(() => g.classList.add('min'), 10000); } else g.remove();
    }
    // จอยสติ๊ก
    const joy = $('.joy'), knob = joy.querySelector('i'); let jid = null, jc = { x: 0, y: 0 };
    joy.addEventListener('pointerdown', (e) => { jid = e.pointerId; joy.setPointerCapture(jid); const r = joy.getBoundingClientRect(); jc = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; jm(e); });
    const jm = (e) => { if (e.pointerId !== jid) return; let dx = e.clientX - jc.x, dy = e.clientY - jc.y; const m = Math.hypot(dx, dy), R = 56; if (m > R) { dx *= R / m; dy *= R / m; } knob.style.transform = `translate(${dx}px, ${dy}px)`; S.input.joy = { x: dx / R, y: -dy / R }; };
    joy.addEventListener('pointermove', jm);
    const jend = (e) => { if (e.pointerId !== jid) return; jid = null; knob.style.transform = ''; S.input.joy = { x: 0, y: 0 }; };
    joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend); joy.addEventListener('lostpointercapture', jend);
    /* จอยลอย: แตะตรงไหนก็ได้ในครึ่งซ้ายล่างของจอ จอยย้ายมาอยู่ใต้นิ้วทันที ไม่ต้องเล็งวงจอย ยกนิ้วแล้วกลับที่เดิม */
    const zone = $('.joyzone'), unfloat = () => { joy.classList.remove('float'); joy.style.left = joy.style.top = ''; };
    zone.addEventListener('pointerdown', (e) => {
      if (jid != null) return; e.preventDefault(); jid = e.pointerId; try { zone.setPointerCapture(jid); } catch (er) { }
      const x = Math.max(80, Math.min(innerWidth * 0.5, e.clientX)), y = Math.max(80, Math.min(innerHeight - 80, e.clientY));
      joy.classList.add('float'); joy.style.left = (x - 75) + 'px'; joy.style.top = (y - 75) + 'px'; jc = { x, y }; jm(e);
    });
    zone.addEventListener('pointermove', jm);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => zone.addEventListener(ev, (e) => { if (e.pointerId !== jid) return; jend(e); unfloat(); }));
    const joyReset = () => { jid = null; knob.style.transform = ''; unfloat(); if (S) S.input.joy = { x: 0, y: 0 }; };
    // กันจอยค้าง: ไม่มีนิ้วเหลือบนจอแล้ว = ปล่อยจอยและปุ่มป้องกันแน่นอน (บางจังหวะ เช่น หลุดเต็มจอ เบราว์เซอร์ไม่ส่ง pointerup มาที่จอย)
    const allUp = (e) => { if (!e.touches || !e.touches.length) { joyReset(); if (S) { S.input.blockTouch = false; S.input.atkTouch = false; } } };
    addEventListener('touchend', allUp, { passive: true }); addEventListener('touchcancel', allUp, { passive: true });
    if (!matchMedia('(hover: none)').matches && !('ontouchstart' in window)) { joy.style.display = 'none'; zone.style.display = 'none'; }
    return {
      el, joyReset,
      dispose() { removeEventListener('touchend', allUp); removeEventListener('touchcancel', allUp); },
      crystalHint(on) { $('.crys-hint').classList.toggle('on', on); },
      update() {
        const me = S.player, foe = S.mode.hudFoe ? S.mode.hudFoe() : S.foe;
        C.style.width = (me.hp / me.maxHp * 100) + '%'; L.style.width = (me.lagHp / me.maxHp * 100) + '%';
        U.style.width = me.ult + '%'; UB.classList.toggle('full', me.ult >= 100);
        if (foe) {
          RC.style.width = (foe.hp / foe.maxHp * 100) + '%'; RL.style.width = ((foe.lagHp != null ? foe.lagHp : foe.hp) / foe.maxHp * 100) + '%';
          RU.style.width = (foe.ult || 0) + '%'; if (RN.textContent !== foe.name) RN.textContent = foe.name;
        }
        if (S.mode.hudSub) RS.textContent = S.mode.hudSub();
        T.textContent = S.mode.timerText ? S.mode.timerText() : Math.max(0, Math.ceil(S.time));
        sBtns.forEach((b, i) => { const s = me.skills[i]; if (!s) return; const left = Math.max(0, me.cds[s.id] || 0); b.querySelector('.cd').style.setProperty('--p', (left / s.cd * 100) + '%'); });
        csB.querySelector('.cd').style.setProperty('--p', (Math.max(0, me.cds.cls || 0) / me.wsk.cd * 100) + '%');
        ulB.querySelector('.cd').style.setProperty('--p', (100 - me.ult) + '%'); ulB.classList.toggle('ready', me.ult >= 100);
        const bf = []; if (me.buffs.team > 0) bf.push('บัฟทีม โจมตี +40% (' + Math.ceil(me.buffs.team) + ' วิ)'); if (me.buffs.atkUp > 0) bf.push('พลังโจมตี +25%'); if (me.buffs.crit > 0) bf.push('คริติคอล ×' + me.buffs.crit); if (me.buffs.reflect > 0) bf.push('สะท้อน'); if (me.buffs.slow > 0) bf.push('เดินช้า'); if (me.buffs.counter > 0) bf.push('พร้อมสวนกลับ'); if (me.buffs.rapid > 0) bf.push('เร่งสายธนู ' + Math.ceil(me.buffs.rapid) + ' วิ');
        const s = bf.join(' · '); if (BF.textContent !== s) BF.textContent = s;
      }
    };
  }

  /* ---------- คีย์บอร์ด ---------- */
  const keys = {};
  function onKey(e) {
    if (!S) return;
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const down = e.type === 'keydown';
    /* ระหว่างตอบคำถาม: ไม่รับการกดใหม่ แต่ต้องจดว่าปล่อยปุ่มแล้ว
       (เดิมข้ามทั้งกดและปล่อย ปุ่มเดินที่กดค้างตอนเดินชนคริสตัลจึงค้างอยู่ ตอบเสร็จตัวละครวิ่งเอง · แก้ 8 ธ.ค. 69) */
    if (S.quizOpen) { if (!down) keys[e.code] = false; return; }
    keys[e.code] = down;
    if (down && !e.repeat && e.code === 'KeyT' && S.toggleAuto) { S.toggleAuto(); return; }
    if (down && !e.repeat && KEYMAP[e.code]) { S.input.press[KEYMAP[e.code]] = 1; e.preventDefault(); }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  }

  /* ล้างปุ่มที่ค้างทั้งหมด (คีย์บอร์ด จอยสติ๊ก ปุ่มป้องกัน) ใช้ตอนเปิด/ปิดคำถาม สลับหน้าต่าง เข้าออกเต็มจอ
     เพราะจังหวะพวกนี้เบราว์เซอร์อาจไม่ส่งเหตุการณ์ "ปล่อยปุ่ม/ยกนิ้ว" มาให้ */
  function clearInput() {
    Object.keys(keys).forEach(k => keys[k] = false);
    if (!S) return;
    S.input.press = {}; S.input.blockTouch = false; S.input.atkTouch = false; S.input.holdT = 0; S.input.manOn = false; S.input.joy = { x: 0, y: 0 };
    S.hud && S.hud.joyReset && S.hud.joyReset();
    if (S.player) S.player.intent.set(0, 0, 0);
  }
  const onLostFocus = () => { if (document.hidden || !document.hasFocus || !document.hasFocus()) clearInput(); };
  B.clearInput = clearInput;

  function playerInput(dt) {
    const f = S.player, I = S.input;
    /* ออโต้ (22 ธ.ค. 69 ผู้ใช้สั่ง "โหมดออโต้ทำให้ผู้ใช้สามารถกดสกิลเองซ้อนไปได้ด้วย"): สมองบอทเดินและตีให้
       แต่ผู้เล่นกดสกิล หลบ ป้องกัน ตี และลากจอยแทรกได้ทุกเมื่อ · บอททดสอบสมดุล (spec.ai) ไม่รับปุ่มเหมือนเดิม */
    if (f.ai && f.spec.ai) { I.press = {}; return; }
    const auto = !!f.ai, mi = auto ? (I.man || (I.man = f.intent.clone())) : f.intent;
    let x = I.joy.x, y = I.joy.y;
    if (keys.KeyW || keys.ArrowUp) y += 1; if (keys.KeyS || keys.ArrowDown) y -= 1;
    if (keys.KeyA || keys.ArrowLeft) x -= 1; if (keys.KeyD || keys.ArrowRight) x += 1;
    const m = Math.min(1, Math.hypot(x, y));
    const a = S.camYaw; const fx = -Math.sin(a), fz = -Math.cos(a), rx = Math.cos(a), rz = -Math.sin(a);
    mi.set(fx * y + rx * x, 0, fz * y + rz * x); if (mi.lengthSq() > 1) mi.normalize();
    if (m < 0.12) mi.set(0, 0, 0);
    I.manOn = auto && m >= 0.12;
    if (S.frozen) { mi.set(0, 0, 0); I.manOn = false; I.press = {}; I.buf = {}; return; }
    const blk = keys.KeyL || I.blockTouch;
    if (!auto) setBlock(f, !!blk && f.state !== 'atk');
    else if (blk) { I.manBlk = true; f.ai.blockT = 0.3; setBlock(f, f.state !== 'atk'); }
    else if (I.manBlk) { I.manBlk = false; setBlock(f, false); }
    /* กดปุ่มโจมตีค้าง = ตีต่อเนื่องเอง ไม่ต้องรัวนิ้ว · สายประชิดกดค้างตอนอยู่ไกล ฮีโร่วิ่งเข้าหาเป้าให้เองแล้วตีเมื่อถึงระยะ
       (22 ธ.ค. 69 ผู้ใช้สั่ง "บังคับง่ายขึ้น") ลากจอยเมื่อไรกลับมาคุมทางเดินเองทันที */
    const hold = !!(keys.KeyJ || I.atkTouch); I.holdT = hold ? (I.holdT || 0) + dt : 0;
    let swing = !!I.press.atk || I.holdT > 0.22;
    if (!auto && hold && m < 0.12 && f.style !== 'ranged' && f.style !== 'magic') {
      const tg = target(f);
      if (tg) { tmp.subVectors(tg.pos, f.pos).setY(0); const d = tmp.length(); if (d > f.range * 0.9 + tg.radius && d < 16) { swing = false; if (f.state === 'idle' || f.state === 'move') f.intent.copy(tmp.normalize()); } }
    }
    if (swing) startAttack(f);
    /* จำปุ่มสกิลไว้ 0.7 วินาที (8 ธ.ค. 69 ผู้ใช้แจ้งว่ากดสกิลไม่ค่อยติด): กดตอนกำลังฟัน กลิ้ง หรือสะดุ้งอยู่ ปุ่มไม่หาย
       พอขยับได้สกิลออกทันที · สกิลตัดท่าตีธรรมดาได้เลย ไม่ต้องรอท่าจบ */
    const buf = I.buf || (I.buf = {});
    ['dodge', 's0', 's1', 's2', 'cls', 'ult'].forEach(k => { if (I.press[k]) buf[k] = 0.7; });
    const cdOf = (k) => k === 'dodge' ? (f.cds.dodge || 0) : k === 'cls' ? (f.wsk ? f.cds.cls || 0 : 99) : k === 'ult' ? (f.ult >= 100 ? 0 : 99) : (f.skills[+k[1]] ? f.cds[f.skills[+k[1]].id] || 0 : 99);
    for (const k in buf) {
      if (!(buf[k] > 0)) continue;
      if (cdOf(k) > buf[k]) { buf[k] = 0; continue; } // ยังติดคูลดาวน์นานกว่าที่จำไว้ ทิ้งปุ่ม
      if (k !== 'dodge' && f.state === 'atk' && f.alive && !S.over && cdOf(k) <= 0) { f.trail && f.trail.set(0); f.state = 'idle'; f.queued = false; if (f.cls.walk) f.hero.upperOff(0.08); }
      let ok;
      if (k === 'dodge') { const st0 = f.state; dodge(f); ok = f.state !== st0 || (f.cds.dodge || 0) > 0; }
      else ok = k === 'cls' ? useClassSkill(f) : k === 'ult' ? useUlt(f) : useSkill(f, +k[1]);
      buf[k] = ok ? 0 : buf[k] - dt;
    }
    I.press = {};
  }

  /* ---------- กล้อง ---------- */
  function camUpdate(dt, raw) {
    const p = S.mode.camFocus ? S.mode.camFocus() : S.player, t = S.mode.camTarget ? S.mode.camTarget() : target(p);
    const cam = S.cam;
    if (t) { const want = Math.atan2(p.pos.x - t.pos.x, p.pos.z - t.pos.z); if (t.pos.distanceTo(p.pos) > 1.2) S.camYaw = turn(S.camYaw, want, raw * 1.6); }
    /* มือถือแนวตั้ง: ถอยกล้องออกและยกสูงขึ้น ให้เห็นทั้งสองฝ่าย และดันฉากต่อสู้ขึ้นเหนือปุ่มควบคุม */
    const port = innerHeight > innerWidth * 1.1;
    if (S.camPull > 0) S.camPull = Math.max(0, S.camPull - raw);
    const pull = 1 + 0.32 * Math.min(1, (S.camPull || 0) / 0.25); // ท่ากระโดด/วาร์ปถอยหลัง: กล้องถอยออกชั่วครู่ ตัวละครไม่ชนกล้อง
    const dist = (S.mode.camDist || 5.4) * (port ? 1.5 : 1) * pull, hgt = (S.mode.camH || 2.7) * (port ? 1.45 : 1) * (1 + (pull - 1) * 0.5);
    // ช่วงนับถอยหลัง: กล้องเริ่มจากด้านข้างที่ไกลกว่า แล้วกวาดเข้ามาอยู่หลังตัวละครพอดีตอนเริ่มสู้
    let ik = 0; if (S.introK > 0) { S.introK = Math.max(0, S.introK - raw / 2.7); ik = S.introK * S.introK * (3 - 2 * S.introK); }
    const cy = S.camYaw + ik * 0.95, cd = dist * (1 + ik * 0.5);
    const want = tmp.set(p.pos.x + Math.sin(cy) * cd, hgt * (1 + ik * 0.25) + p.pos.y * 0.5, p.pos.z + Math.cos(cy) * cd);
    cam.position.lerp(want, Math.min(1, raw * 6));
    const look = tmp2.copy(p.pos); if (t) look.lerp(t.pos, Math.max(S.mode.lookMix || 0.38, port ? 0.5 : 0)); look.y = (port ? 0.15 : 1.1) + (t ? (t.scale - 1) * 0.8 : 0);
    S.look.lerp(look, Math.min(1, raw * 8));
    if (S.shake > 0) { S.shake = Math.max(0, S.shake - raw * 1.6); cam.position.x += (Math.random() - 0.5) * S.shake; cam.position.y += (Math.random() - 0.5) * S.shake; }
    cam.lookAt(S.look);
  }

  /* ---------- วงรอบหลัก ---------- */
  function loop(dt, raw) {
    if (!S) return;
    if (!S.over && !S.frozen) {
      S.time -= dt;
      S.nextCrystal -= dt; if (S.mode.crystals !== false && S.nextCrystal <= 0 && !S.crystal) spawnCrystal();
    }
    playerInput(dt);
    if (S.cmbT > 0) { S.cmbT -= dt; if (S.cmbT <= 0) { S.cmbN = 0; Vfx.combo(0); } }
    for (let i = S.timers.length - 1; i >= 0; i--) { const tm = S.timers[i]; tm.t -= dt; if (tm.t <= 0) { S.timers.splice(i, 1); try { tm.fn(); } catch (e) { console.error(e); } } }
    S.fighters.slice().forEach(f => updFighter(f, dt));
    separate();
    for (let i = S.props.length - 1; i >= 0; i--) if (S.props[i].update(dt) === false) S.props.splice(i, 1);
    updCrystal(dt);
    if (S.world.floorMat && S.world.floorMat.userData.u) S.world.floorMat.userData.u.uPulse.value = Math.max(0, S.world.floorMat.userData.u.uPulse.value - dt * 0.6);
    S.world.tick(Engine.clock.t);
    Vfx.update(dt, raw);
    camUpdate(dt, raw);
    S.mode.tick && S.mode.tick(dt);
    S.hud.update();
    if (!S.over) { const r = S.mode.check(); if (r) finish(r); }
  }

  function finish(r) {
    S.over = true; S.fighters.forEach(f => { f.intent.set(0, 0, 0); f.trail && f.trail.set(0); });
    Engine.slowmo(0.3);
    const win = r.win;
    if (S.player.alive) { S.player.hero.play(win ? 'Dance_Loop' : 'Idle_No_Loop', { loop: true, fade: 0.3 }); S.player.hero.setExpr(win ? 'Joy' : 'Sorrow', 0.8); }
    S.fighters.forEach(f => { if (f !== S.player && f.alive && !f.ai) return; if (f !== S.player && f.alive) { const ally = f.team === S.player.team; f.hero.play(ally ? (win ? 'Dance_Loop' : 'Idle_No_Loop') : (win ? 'Idle_No_Loop' : 'Yes'), { loop: ally || !win, fade: 0.3 }); } });
    Vfx.banner(r.banner || (win ? 'ชนะ!' : 'แพ้'), win ? 'win' : 'lose'); Sfx.play(win ? 'win' : 'lose');
    if (win) Engine.flash('#ffd34f', 0.25);
    setTimeout(() => { if (S) Engine.slowmo(1); }, 900);
    r.quiz = Quiz.stats(); r.secs = Math.round(S.elapsed());
    setTimeout(() => { if (S && S.onEnd) S.onEnd(r); }, 2300);
  }

  /* ---------- เริ่ม/จบ ---------- */
  /* o: {mode, me (spec ผู้เล่น), foes:[spec], theme, onEnd(result), onQuit()} */
  B.start = async function (o) {
    B.stop();
    const mode = MODES[o.mode](o);
    const world = World.arena(o.theme || 'CS', mode.R || 15);
    Sfx.ambient(true, { dusk: o.theme === 'RAID' });
    const cam = new THREE.PerspectiveCamera(48, 1, 0.1, 1200);
    S = { o, mode, world, scene: world.scene, cam, R: world.R, fighters: [], props: [], walls: [], timers: [], dealt: {}, input: { joy: { x: 0, y: 0 }, press: {} },
      time: mode.time || 99, shake: 0, camYaw: 0, look: V().set(0, 1, 0), crystal: null, nextCrystal: mode.firstCrystal || 9, onEnd: o.onEnd, t0: performance.now() };
    S.elapsed = () => (performance.now() - S.t0) / 1000;
    Vfx.attach(world.scene, cam);
    await Models.need([].concat(Models.lookIds(Models.normLook(o.me.look)), ...(o.foes || []).concat(o.allies || []).concat(o.bossLook ? [{ look: o.bossLook }] : []).map(s => Models.lookIds(Models.normLook(s.look)))));
    S.player = makeFighter(Object.assign({ isPlayer: true }, o.me), 0);
    S.player.pos.set(0, 0, 5.5); S.player.yaw = Math.PI;
    mode.setup && await mode.setup(S);
    S.foe = S.fighters.find(f => f.team === 1) || null;
    cam.position.set(0, 3.4, 12.2); S.look.set(0, 1.1, 0);
    S.hud = buildHud(o);
    Engine.use(world.scene, cam);
    addEventListener('keydown', onKey); addEventListener('keyup', onKey);
    addEventListener('blur', clearInput); document.addEventListener('visibilitychange', onLostFocus);
    document.addEventListener('fullscreenchange', clearInput); document.addEventListener('webkitfullscreenchange', clearInput);
    // โฟกัสค้างบนปุ่มที่เพิ่งกด (เช่น ปุ่มเต็มจอ) จะทำให้ Space/Enter ไปกดปุ่มนั้นซ้ำระหว่างเล่น
    try { const ae = document.activeElement; if (ae && ae !== document.body && ae.blur && !/INPUT|TEXTAREA|SELECT/.test(ae.tagName)) ae.blur(); } catch (e) { }
    B._loop = loop; Engine.loops.add(loop);
    /* นับถอยหลัง 3 2 1 ก่อนเริ่มสู้ (9 ธ.ค. 69): ทุกคนขยับไม่ได้ กล้องกวาดเข้าหาตัว มีเสียงพากและแสงตามจังหวะ
       โหมดที่มีจังหวะเริ่มของตัวเอง (count: false) ใช้ป้ายเปิดฉากแบบเดิม */
    const mine = S;
    if (mode.count === false || o.noCount) { Vfx.banner(mode.intro || 'FIGHT!', 'go'); S.frozen = true; setTimeout(() => { if (S === mine) S.frozen = false; }, 900); }
    else {
      S.frozen = true; S.introK = 1;
      const tick = (n) => {
        if (S !== mine) return;
        if (n > 0) { B.countFx(n); setTimeout(() => tick(n - 1), 780); }
        else { S.frozen = false; B.countFx(0, mode.intro || 'FIGHT!', mode.boss || mode.id === 'hunt' || mode.id === 'party' ? 'vhunt' : 'vfight'); }
      };
      setTimeout(() => tick(3), 420);
    }
    return S;
  };
  B.stop = function () {
    if (!S) return;
    Engine.loops.delete(B._loop);
    removeEventListener('keydown', onKey); removeEventListener('keyup', onKey);
    removeEventListener('blur', clearInput); document.removeEventListener('visibilitychange', onLostFocus);
    document.removeEventListener('fullscreenchange', clearInput); document.removeEventListener('webkitfullscreenchange', clearInput);
    S.hud && S.hud.dispose && S.hud.dispose();
    Object.keys(keys).forEach(k => keys[k] = false);
    S.fighters.slice().forEach(f => { f.disposed = true; f.hero.dispose(); });
    S.hud && S.hud.el.remove();
    document.querySelectorAll('.surge').forEach(e => e.remove());
    Vfx.clear(); Engine.slowmo(1);
    S.mode.dispose && S.mode.dispose();
    Sfx.ambient(true); // กลับเสียงป่ากลางวัน
    S = null;
  };
  /* จังหวะนับถอยหลัง 1 ครั้ง: ตัวเลขใหญ่กลางจอ + เสียง + พื้นสนามกะพริบ · n = 0 คือสัญญาณเริ่ม (เสาแสงขึ้นที่นักสู้ทุกคน) */
  B.countFx = function (n, text, voice) {
    if (!S) return;
    Vfx.count(n, text); Sfx.play('count', { n, voice, gap: 0 });
    const fm = S.world.floorMat; if (fm && fm.userData.u) fm.userData.u.uPulse.value = n ? 0.55 : 1;
    if (!n) {
      Engine.flash('#ffffff', 0.2); S.shake = Math.max(S.shake, 0.12);
      S.fighters.forEach(f => { if (f.alive && !f.boss && f.scale < 1.6) Vfx.pillar(f.pos, { color: f.team === S.player.team ? '#38e8ff' : '#ff4f7a', h: 5, r: 0.7, dur: 0.6 }); });
    }
  };
  B.state = () => S;
  B.spawnCrystal = (p) => spawnCrystal(p);
  B.isAuto = () => !!(S && S.auto);
  B.dropCrystal = () => dropCrystal(); B.askQuiz = (f, tag, o) => askQuiz(f, tag, o);
  /* เครื่องมือสำหรับโหมดเสริมในไฟล์อื่น (62-hunt.js) */
  B.kit = { damage, chest, fwd, yawTo, turn, later, heal, footRing, enemiesOf, target, setBlock, wrapA, clamp, V, makeFighter, useSkill, useClassSkill, useUlt, die, doHit, ATK };

  /* ---------- โหมด ---------- */
  const MODES = {
    /* ดวล 1:1 (นับอันดับกับร่างเงาเพื่อน หรือซ้อมกับบอท) */
    duel(o) {
      return {
        id: o.mode, time: 99, intro: o.ranked ? 'RANKED DUEL' : 'TRAINING',
        setup(S) {
          const sp = o.foes[0];
          const f = makeFighter(Object.assign({ ai: { skill: sp.aiSkill != null ? sp.aiSkill : 0.55 }, atkMul: 0.85 }, sp), 1);
          f.pos.set(0, 0, -5.5); f.yaw = 0;
        },
        check() {
          const p = S.player, f = S.foe;
          if (!p.alive) return { win: false, banner: 'K.O.' };
          if (!f.alive) return { win: true, banner: 'K.O.!' };
          if (S.time <= 0) { const w = p.hp / p.maxHp >= f.hp / f.maxHp; return { win: w, banner: 'หมดเวลา', timeout: true }; }
          return null;
        }
      };
    },
    duel_train(o) { return MODES.duel(o); },
    /* ดวลทีม 3 ต่อ 3: ผู้เล่น + ร่างเงาเพื่อนร่วมทีม 2 คน สู้ร่างเงาคู่แข่ง 3 คนพร้อมกัน ทีมไหนล้มหมดก่อนแพ้
       ผู้เล่นหมดสติแล้วกล้องตามเพื่อนที่ยังยืนอยู่ ศึกเดินต่อจนรู้ผล · หมดเวลาตัดสินจากพลังชีวิตรวมของทีม */
    team3(o) {
      let box = null, bars = [], myKo = 0;
      const frac = (L) => L.reduce((s, f) => s + (f.alive ? f.hp / f.maxHp : 0), 0);
      const m = {
        id: 'team3', team: true, time: 150, intro: '3 VS 3', R: 17, camDist: 6.2, camH: 3.1, crystalEvery: 20,
        setup(S) {
          m.A = [S.player]; m.E = [];
          S.player.pos.set(0, 0, 6);
          (o.allies || []).slice(0, 2).forEach((sp, i) => {
            const f = makeFighter(Object.assign({ ai: { skill: sp.aiSkill != null ? sp.aiSkill : 0.5 } }, sp), 0);
            f.pos.set(i ? 3.8 : -3.8, 0, 6.8); f.yaw = Math.PI; m.A.push(f);
          });
          (o.foes || []).slice(0, 3).forEach((sp, i) => {
            const f = makeFighter(Object.assign({ ai: { skill: sp.aiSkill != null ? sp.aiSkill : 0.5 }, atkMul: 1 }, sp), 1);
            f.pos.set((i - 1) * 3.8, 0, i === 1 ? -6 : -6.8); f.yaw = 0; m.E.push(f);
          });
          // ศึกทีมโดนรุมได้ง่าย: เพิ่มพลังชีวิตทุกคนเท่ากัน ให้มีเวลาช่วยเพื่อนและพลิกเกมได้
          m.A.concat(m.E).forEach(f => { f.maxHp = Math.round(f.maxHp * (o.hpAll || 1.8)); f.hp = f.lagHp = f.maxHp; });
        },
        camFocus() { return S.player.alive ? S.player : (m.A.find(f => f.alive) || S.player); },
        hudFoe() { const n = m.E.filter(f => f.alive).length; return { name: 'ทีมคู่แข่ง · เหลือ ' + n + ' คน', hp: m.E.reduce((s, f) => s + Math.max(0, f.hp), 0), lagHp: m.E.reduce((s, f) => s + Math.max(0, f.lagHp), 0), maxHp: m.E.reduce((s, f) => s + f.maxHp, 0) || 1, ult: 0 }; },
        hudSub() { return ''; }, // รายชื่อรายคนอยู่ในแถบ .t3 แล้ว
        onDeath(f, by) {
          if (by && by.isPlayer && f.team === 1) myKo++;
          if (f === S.player && m.A.some(x => x.alive)) Vfx.banner('หมดสติ! เพื่อนสู้ต่อให้', 'lose');
          else if (f.team === 1 && m.E.some(x => x.alive)) Vfx.num(chest(f).add(UP), 'K.O.', 'crit');
        },
        tick() {
          if (!box && S.hud) { // แถบพลังชีวิตรายคน: เพื่อนร่วมทีมทางซ้าย คู่แข่งทางขวา
            box = document.createElement('div'); box.className = 't3';
            const row = (f) => `<div class="t3r"><span>${Vfx.esc(f.name)}</span><i><b></b></i></div>`;
            box.innerHTML = `<div class="t3s a">${m.A.slice(1).map(row).join('')}</div><div class="t3s e">${m.E.map(row).join('')}</div>`;
            S.hud.el.appendChild(box);
            bars = m.A.slice(1).concat(m.E).map((f, i) => ({ f, el: box.querySelectorAll('.t3r')[i], w: -1, ko: false }));
          }
          bars.forEach(b => {
            const w = Math.round(Math.max(0, b.f.hp) / b.f.maxHp * 100);
            if (w !== b.w) { b.w = w; b.el.querySelector('b').style.width = w + '%'; }
            if (b.ko !== !b.f.alive) { b.ko = !b.f.alive; b.el.classList.toggle('ko', b.ko); }
          });
        },
        check() {
          const a = m.A.filter(f => f.alive).length, e = m.E.filter(f => f.alive).length;
          const out = (win, banner, timeout) => ({ win, banner, timeout, left: a, foeDown: m.E.length - e, myKo, meAlive: S.player.alive });
          if (!e) return out(true, 'ชนะทั้งทีม!');
          if (!a) return out(false, 'ทีมเราล้มหมด');
          if (S.time <= 0) return out(frac(m.A) >= frac(m.E), 'หมดเวลา', true);
          return null;
        }
      };
      return m;
    },
    /* มินิเกม: กลิตช์บุก เป็นระลอก ระลอกละมากขึ้น · คริสตัลคำถามเกิดหลังเคลียร์ระลอก */
    swarm(o) {
      let wave = 0, kills = 0, alive = 0, clearT = 0;
      const lk = o.foes && o.foes.length ? o.foes : Bots.list(null).slice(0, 4);
      function spawnWave() {
        wave++; const n = Math.min(2 + wave, 5);
        for (let i = 0; i < n; i++) {
          const sp = lk[(wave + i) % lk.length];
          const a = (i / n) * 6.283 + wave, r = 9 + Math.random() * 3;
          const f = makeFighter({ name: 'กลิตช์ ' + (i + 1), look: sp.look, lvl: Math.max(1, (o.me.lvl || 1) - 3 + wave), glitch: 1, hpMul: 0.16 + wave * 0.025, atkMul: 0.35 + wave * 0.04, ai: { skill: Math.min(0.7, 0.2 + wave * 0.06) }, noKit: true }, 1);
          f.pos.set(Math.cos(a) * r, 0, Math.sin(a) * r); f.yaw = yawTo(f.pos, S.player.pos);
          Vfx.pillar(f.pos, { color: '#ff2e63', h: 5, r: 0.6 });
          alive++;
        }
        Vfx.banner('ระลอก ' + wave, 'go');
      }
      const m = {
        id: 'swarm', time: 150, intro: 'GLITCH SWARM', crystals: false, firstCrystal: 999,
        setup() { spawnWave(); },
        onDeath(f) { if (f.team === 1) { kills++; alive--; S.player.ult = Math.min(100, S.player.ult + 6); } },
        tick(dt) {
          if (S.over) return;
          if (alive <= 0 && clearT <= 0) { clearT = 2.2; spawnCrystal(V().set(0, 0, 0)); }
          if (clearT > 0 && !S.crystal && !S.quizOpen) { clearT -= dt; if (clearT <= 0) spawnWave(); }
        },
        onQuiz(right) { if (right) { kills += 2; } },
        hudFoe() { const e = S.fighters.filter(f => f.team === 1 && f.alive); const hp = e.reduce((s, f) => s + f.hp, 0), mx = e.reduce((s, f) => s + f.maxHp, 0) || 1; return { name: 'กลิตช์เหลือ ' + e.length, hp, maxHp: mx, ult: 0 }; },
        hudSub() { return 'ระลอก ' + wave + ' · คะแนน ' + kills; },
        check() {
          if (!S.player.alive) return { win: kills >= 10, banner: 'จบเกม', score: kills, wave };
          if (S.time <= 0) return { win: true, banner: 'รอดแล้ว!', score: kills, wave };
          return null;
        },
        score: () => kills
      };
      return m;
    },
    /* บอสห้องเรียน: พลังบอสจริงอยู่ที่เซิร์ฟเวอร์ ตอบถูกเท่านั้นจึงลดพลังบอส */
    raid(o) {
      const raid = o.raid; let qT = 3, busy = false, myDmg = 0, respawn = 0, poll = 0;
      const m = {
        id: 'raid', count: false, time: 9999, intro: 'BOSS RAID', crystals: false, firstCrystal: 9999, camDist: 8.5, camH: 4.4, lookMix: 0.5, quizTime: 25,
        setup(S) {
          const f = makeFighter({ name: raid.title || 'บอสกลิตช์', look: o.bossLook, lvl: 30, glitch: 1, scale: 2.3, hpMul: 1, atkMul: 0.25, immortal: true, ai: { skill: 0.35, want: 3.2 }, rawSkills: ['nova'] }, 1);
          f.pos.set(0, 0, -4); f.radius = 1.1;
          m.boss = f; m.hp = raid.hp; m.hpMax = raid.hpMax;
        },
        timerText() { const left = Math.max(0, Math.round((new Date(raid.endsAt).getTime() - Date.now()) / 1000)); return Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); },
        hudFoe() { return { name: raid.title || 'บอส', hp: m.hp, maxHp: m.hpMax, lagHp: m.hp, ult: 0 }; },
        hudSub() { return 'ดาเมจของฉัน ' + myDmg + ' · ตอบถูกเท่านั้นจึงลดพลังบอส'; },
        tick(dt) {
          const p = S.player;
          if (!p.alive) { respawn -= dt; if (respawn <= 0) { p.alive = true; p.hp = p.maxHp; p.state = 'idle'; p.pos.set(0, 0, 6); p.hero.setExpr(null); Vfx.pillar(p.pos, { color: '#38e8ff' }); } }
          poll -= dt;
          if (poll <= 0 && !busy) { poll = 4; Api.call('raidCurrent').then(r => { if (r && r.id === raid.id) { Object.assign(raid, r); m.hp = r.hp; } }).catch(() => { }); }
          if (S.over || busy || S.quizOpen) return;
          qT -= dt;
          if (qT <= 0) { busy = true; m.ask(); }
        },
        async ask() {
          const p = S.player;
          S.frozen = true; S.quizOpen = true; clearInput();
          const r = await Quiz.ask({ tag: 'ตอบถูก = โจมตีบอส', time: 25, slow: 0.03 });
          if (!S) return;
          S.frozen = false; S.quizOpen = false; Engine.slowmo(1); clearInput();
          if (r.right) {
            try {
              const res = await Api.call('raidHit', { id: raid.id, right: true });
              if (!S) return;
              m.hp = res.hp; m.hpMax = res.hpMax; myDmg = res.myDmg || (myDmg + res.dmg); raid.status = res.status;
              p.ult = 100; m.pendingDmg = res.dmg; if (p.alive) useUlt(p);
              Vfx.num(chest(m.boss).add(V().set(0, 2, 0)), '-' + res.dmg, 'crit');
            } catch (e) { UI.toast(e.message, true); }
          } else { try { await Api.call('raidHit', { id: raid.id, right: false }); } catch (e) { } }
          busy = false; qT = 4;
        },
        ultHit(f, e, mul) { Vfx.burst(chest(e), { n: 20, color: f.color, speed: 7 }); e.flash = 1; },
        onDeath(f) { if (f.isPlayer) respawn = 2.5; },
        camTarget() { return m.boss; },
        check() {
          if (raid.status && raid.status !== 'live') return { win: raid.status === 'won', banner: raid.status === 'won' ? 'ล้มบอสได้!' : (raid.status === 'lost' ? 'บอสหนีไปได้' : 'ครูปิดศึกแล้ว'), raid: true, myDmg };
          if (m.hp <= 0) return { win: true, banner: 'ล้มบอสได้!', raid: true, myDmg };
          if (Date.now() > new Date(raid.endsAt).getTime() + 3000) return { win: false, banner: 'หมดเวลา', raid: true, myDmg };
          return null;
        }
      };
      // ผู้เล่นไม่ตายถาวรในศึกบอส
      return m;
    }
  };
  B.modes = MODES;
  return B;
})();

/* ---- 62-hunt.js ---- */
/* ===== Hunt: โหมดล่าบอส (ล่ามอนสเตอร์ตัวใหญ่ในสนามกว้าง ยากพอประมาณ ไม่โหดเท่าเกมแนวนี้ทั่วไป)
   - มอนสเตอร์ 5 ตัว ปลดล็อกทีละตัว ทุกท่ามีวงเตือนสีแดงบนพื้นก่อนตีจริง: เดินออก กลิ้งหลบ หรือยกโล่รับได้
   - ตีสะสมจนบอสเซ ทุกครั้งที่ 3 บอสล้มนอน (โดนแรงขึ้น 30%) · เลือดต่ำกว่า 40% บอสคลั่ง ตีเร็วขึ้น
   - บอสออกท่าครบชุดแล้วหอบพัก = จังหวะบุก · หมดสติได้ 2 ครั้ง ครั้งที่ 3 ภารกิจล้มเหลว · เวลา 8 นาที
   - คริสตัลคำถามโผล่เป็นระยะ ตอบถูกฟื้นเลือด 30% + พลังโจมตีเพิ่ม ===== */
const Hunt = (() => {
  const H = {};
  const K = () => Battle.kit;
  const V = () => new THREE.Vector3();
  const rnd = (a, b) => a + Math.random() * (b - a);
  const tmp = new THREE.Vector3();
  /* วงเตือนทุกวงในสนาม (รวมวงที่สั่งปิดแล้วแต่ยังจางไม่หมด) เดินเวลาให้ทุกเฟรมจากที่เดียว
     เดิมเดินเวลาเฉพาะวงใน b.tele ซึ่งถูกล้างทิ้งทันทีหลังตี วงจึงค้างบนพื้นไม่หายไป */
  let TELES = [];

  /* ---------- รายชื่อมอนสเตอร์ (ชื่อและท่าคิดขึ้นเอง) ---------- */
  H.LIST = [
    { id: 'wolf', th: 'หมาป่าเงาจันทร์', star: 1, theme: 'IT', hpK: 125, pow: 0.92, radius: 1.25, walk: 3.2, run: 8, turn: 4.2, color: '#7f9cff',
      desc: 'ว่องไว กระโจนไกล งับเร็ว เหมาะเป็นตัวแรก' },
    { id: 'bull', th: 'กระทิงเหล็กกล้า', star: 2, theme: 'DT', hpK: 135, pow: 0.97, radius: 1.5, walk: 2.6, run: 7, turn: 2.6, color: '#ffb347',
      desc: 'พุ่งชนเป็นเส้นตรงไกลมาก อย่ายืนหลังมัน จะโดนเตะ' },
    { id: 'mush', th: 'ราชาเห็ดพิษ', star: 3, theme: 'MATH', hpK: 135, pow: 1.0, radius: 1.35, walk: 2.4, run: 5.5, turn: 3.0, color: '#b45cff',
      desc: 'กระโดดทุบ ปล่อยสปอร์พิษเป็นวงบนพื้น ยืนในวงนานเลือดลดและเดินช้า' },
    { id: 'ogre', th: 'ยักษ์กระบองคราม', star: 4, theme: 'GEN', hpK: 155, pow: 1.08, radius: 1.5, walk: 2.3, run: 5.5, turn: 2.4, color: '#4fc3ff',
      desc: 'ทุบกระบองหนักมาก ปาหินก้อนใหญ่ หนามหินพุ่งจากพื้น' },
    { id: 'dragon', th: 'มังกรเปลวสุริยะ', star: 5, theme: 'RAID', hpK: 170, pow: 1.12, radius: 1.7, walk: 2.6, run: 7, turn: 2.6, color: '#ff7a1a',
      desc: 'พ่นลูกไฟตกเป็นวง โฉบพุ่งต่ำ ตอนคลั่งปล่อยเปลวไฟรอบตัว' }
  ];
  H.get = (id) => H.LIST.find(m => m.id === id);
  /* ระดับความยาก (rank): 1 = 5 ตัวแรก · 2 = ยาก · 3 = โหด
     wind = เวลาง้าง (คูณ) · hp = เลือด · move = ความเร็วเดิน · idle = เวลาคิดก่อนออกท่า · rest = ออกกี่ท่าแล้วหอบ
     extraN = ลูกขว้างเพิ่ม · rageAt = คลั่งเมื่อเลือดต่ำกว่า · stalk = โอกาสเดินวนดูเชิงก่อนบุก · hop = กระโดดถอยเมื่อโดนรุมใกล้ */
  H.RANKS = {
    /* 8 ธ.ค. 69 ผู้ใช้แจ้งว่าบอสง่ายไป ให้เดือดขึ้น: ง้างเร็วขึ้น พักระหว่างท่าสั้นลง หอบน้อยลงและสั้นลง ตีแรงขึ้น
       ท่าชุดต่อเนื่องเพิ่ม (chain) ลูกขว้างเพิ่ม คลั่งเร็วขึ้น · dmg = คูณความเสียหาย · restL = เวลาหอบ (วินาที) */
    1: { th: 'ขั้นต้น', wind: 0.9, hp: 1.12, move: 1.1, idle: 0.36, rest: [8, 11], extraN: 0, rageAt: 0.5, stalk: 0.3, hop: 0.2, dmg: 1.1, chain: 0, restL: 3.0 },
    2: { th: 'ขั้นยาก', wind: 0.8, hp: 1.28, move: 1.2, idle: 0.27, rest: [10, 13], extraN: 1, rageAt: 0.55, stalk: 0.36, hop: 0.45, dmg: 1.2, chain: 1, restL: 2.5 },
    3: { th: 'ขั้นโหด', wind: 0.72, hp: 1.4, move: 1.3, idle: 0.2, rest: [12, 16], extraN: 2, rageAt: 0.6, stalk: 0.4, hop: 0.6, dmg: 1.3, chain: 1, restL: 2.1 }
  };
  H.rank = (def) => H.RANKS[def.rank || 1] || H.RANKS[1];

  /* ---------- ท่าของแต่ละตัว ----------
     kind: hit (ตีทันทีเมื่อครบเวลาง้าง) · leap (กระโดดไปตกที่เป้า) · dash (พุ่งเป็นเส้น) · proj (ขว้าง/พ่นของตกเป็นวง) · zone (วงพิษค้างบนพื้น)
     shape: cone (r, a = ครึ่งมุม) · rect (len, w) · circle (r) · at: self/target · rear = กรวยด้านหลัง
     clip + hitF = ท่าและจังหวะในท่าที่ตีโดน (ปรับความเร็วท่าให้ตรงกับเวลาง้าง) */
  const MOVES = {
    wolf: [
      { id: 'bite', th: 'งับ!', kind: 'hit', clip: 'bite', hitF: 0.42, shape: 'cone', r: 3.0, a: 0.8, wind: 0.5, rec: 0.55, dmg: 1.25, maxD: 3.0, w: 3, chainRage: 2 },
      { id: 'pounce', th: 'กระโจน!', kind: 'leap', clip: 'bite', shape: 'circle', at: 'target', r: 2.1, wind: 0.75, air: 0.55, h: 2.4, rec: 0.6, dmg: 1.6, heavy: true, minD: 4.5, maxD: 13, cd: 4, w: 2.2 },
      { id: 'lunge', th: 'พุ่งงับ!', kind: 'dash', clip: 'run', shape: 'rect', len: 9, w2: 2.2, wind: 0.6, spd: 20, rec: 0.55, dmg: 1.3, minD: 3.2, maxD: 9, cd: 3, w: 1.6 }
    ],
    bull: [
      { id: 'butt', th: 'ขวิด!', kind: 'hit', clip: 'butt', hitF: 0.5, shape: 'cone', r: 3.5, a: 0.72, wind: 0.65, rec: 0.7, dmg: 1.6, heavy: true, kb: 9, maxD: 3.4, w: 3 },
      { id: 'charge', th: 'พุ่งชน!', kind: 'dash', clip: 'run', windClip: 'idle2', shape: 'rect', len: 15, w2: 2.7, wind: 1.1, spd: 14, rec: 0.8, dmg: 2.0, heavy: true, kb: 12, minD: 4, maxD: 16, cd: 3.5, w: 2.6, chainRage: 1, fx: 'furrow' },
      { id: 'kick', th: 'เตะหลัง!', kind: 'hit', clip: 'kick', hitF: 0.5, shape: 'cone', rear: true, r: 3.5, a: 0.9, wind: 0.5, rec: 0.6, dmg: 1.6, heavy: true, kb: 10, maxD: 4.6, w: 0, behind: 9 },
      { id: 'stomp', th: 'กระทืบ!', kind: 'hit', clip: 'butt', hitF: 0.5, shape: 'circle', at: 'self', r: 4.3, wind: 0.95, rec: 0.8, dmg: 1.35, heavy: true, maxD: 4.5, cd: 6, w: 2, rage: true, fx: 'spikes' }
    ],
    mush: [
      { id: 'swing', th: 'ฟาดคทา!', kind: 'hit', clip: 'swing', hitF: 0.5, shape: 'cone', r: 3.9, a: 1.25, wind: 0.6, rec: 0.6, dmg: 1.4, maxD: 3.7, w: 3 },
      { id: 'punch', th: 'ต่อย!', kind: 'hit', clip: 'punch', hitF: 0.45, shape: 'cone', r: 3.1, a: 0.6, wind: 0.45, rec: 0.45, dmg: 1.1, maxD: 3.0, w: 2, chainRage: 1 },
      { id: 'slam', th: 'กระโดดทุบ!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 3.0, wind: 0.8, air: 0.75, h: 3.6, rec: 0.8, dmg: 1.8, heavy: true, kb: 9, minD: 3.5, maxD: 13, cd: 5, w: 2, fx: 'crack' },
      { id: 'spore', th: 'สปอร์พิษ!', kind: 'zone', clip: 'swing', hitF: 0.5, shape: 'circle', at: 'target', r: 2.4, n: 3, nRage: 5, wind: 1.0, rec: 0.7, life: 6, tick: 0.3, maxD: 15, cd: 9, w: 1.6 }
    ],
    ogre: [
      { id: 'smash', th: 'ทุบกระบอง!', kind: 'hit', clip: 'swing', hitF: 0.5, shape: 'rect', len: 5.6, w2: 2.1, wind: 0.8, rec: 0.9, dmg: 2.1, heavy: true, kb: 8, maxD: 5.0, w: 3, chainRage: 1, fx: 'spikesLine' },
      { id: 'sweep', th: 'กวาดกระบอง!', kind: 'hit', clip: 'punch', hitF: 0.5, shape: 'cone', r: 4.3, a: 1.5, wind: 0.6, rec: 0.6, dmg: 1.5, kb: 9, maxD: 4.0, w: 2 },
      { id: 'quake', th: 'กระโดดกระแทก!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 3.7, wind: 0.85, air: 0.8, h: 4.2, rec: 0.9, dmg: 2.2, heavy: true, kb: 10, minD: 4, maxD: 13, cd: 6, w: 1.6, fx: 'spikes' },
      { id: 'boulder', th: 'ปาหิน!', kind: 'proj', clip: 'swing', hitF: 0.55, shape: 'circle', at: 'target', r: 2.3, n: 1, nRage: 3, wind: 0.9, fly: 0.85, rec: 0.7, dmg: 1.6, heavy: true, minD: 5, maxD: 18, cd: 4, w: 1.7, ball: 'rock' }
    ],
    dragon: [
      { id: 'claw', th: 'ข่วน!', kind: 'hit', clip: 'punch', hitF: 0.55, shape: 'cone', r: 3.9, a: 1.0, wind: 0.65, rec: 0.6, dmg: 1.5, maxD: 3.7, w: 3, chainRage: 1 },
      { id: 'fire', th: 'ลูกไฟ!', kind: 'proj', clip: 'butt', hitF: 0.5, shape: 'circle', at: 'target', r: 2.3, n: 3, nRage: 5, wind: 0.85, fly: 0.9, rec: 0.7, dmg: 1.4, minD: 3, maxD: 18, cd: 4, w: 2.4, ball: 'fire' },
      { id: 'dive', th: 'โฉบพุ่ง!', kind: 'dash', clip: 'run', shape: 'rect', len: 14, w2: 3.0, wind: 1.0, spd: 15, rec: 0.8, dmg: 1.9, heavy: true, kb: 11, minD: 4, maxD: 15, cd: 4, w: 2 },
      { id: 'inferno', th: 'เปลวไฟรอบตัว!', kind: 'hit', clip: 'butt', hitF: 0.5, shape: 'circle', at: 'self', r: 5.6, wind: 1.3, rec: 1.0, dmg: 2.2, heavy: true, kb: 10, maxD: 6, cd: 8, w: 2.2, rage: true, fx: 'fireRing' }
    ]
  };
  H.MOVES = MOVES; // บอสเพิ่มเติมเติมท่าจากไฟล์ 63-bosses.js

  /* ลูกที่ขว้าง/พ่น แต่ละชนิด: ขนาด สี ควันตาม รอยบนพื้น เสียง */
  const BALLS = {
    rock: { size: 0.55, col: '#8a7f74', halo: false, sock: 'r' },
    fire: { size: 0.42, col: '#ff7a1a', puff: ['#ff7a1a', '#3a3336'], decal: { kind: 1, hot: 1, glow: '#ff7a1a' }, sock: 'head', sfx: 'fire' },
    venom: { size: 0.4, col: '#5dff7a', puff: ['#5dff7a', '#2a6a3a'], decal: { kind: 1, hot: 0.5, glow: '#5dff7a' }, sock: 'head', sfx: 'spit' },
    missile: { size: 0.3, col: '#ffb020', puff: ['#d8dde6', '#ffb020'], decal: { kind: 0, hot: 0.9, glow: '#ff8a3a' }, sock: 'r', arc: 0.45, sfx: 'fire' },
    bone: { size: 0.36, col: '#b48cff', puff: ['#b48cff', '#2a1f40'], decal: { kind: 1, hot: 0.6, glow: '#a77bff' }, sock: 'r', sfx: 'spit' },
    ice: { size: 0.45, col: '#9fe8ff', puff: ['#dff6ff', '#7fc8ff'], decal: { kind: 0, hot: 0.4, glow: '#9fe8ff' }, sock: 'head', sfx: 'spit' }
  };
  /* วงค้างบนพื้น: สปอร์เห็ด ใยแมงมุม บ่อพิษ วงสาป */
  const ZONES = {
    spore: { col: '#b45cff', puff: '#a66bff', props: true },
    web: { col: '#6fa8ff', puff: '#ffffff', decal: { kind: 0, glow: '#ffffff', hot: 0.2 }, slow: 1.6 },
    venom: { col: '#5dff7a', puff: '#5dff7a', decal: { kind: 1, glow: '#5dff7a', hot: 0.5 } },
    curse: { col: '#a77bff', puff: '#4b1fa8', decal: { kind: 1, glow: '#a77bff', hot: 0.6 } }
  };

  /* ---------- วงเตือนบนพื้น: สีจางทั้งพื้นที่ + สีเข้มไล่เต็มตามเวลาที่เหลือ (ไม่มีเส้นขอบหนา) ---------- */
  function teleMat(shape, color, half) {
    return new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6,
      uniforms: { uC: { value: new THREE.Color(color) }, uP: { value: 0 }, uS: { value: shape === 'circle' ? 0 : shape === 'cone' ? 1 : 2 }, uHalf: { value: half || 1 }, uFade: { value: 0 }, uTime: Mats.time },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uP, uS, uHalf, uFade, uTime; varying vec2 vUv;
        void main(){
          float ins, pr, ed;
          if (uS < 0.5) { vec2 q = vUv * 2.0 - 1.0; float d = length(q); ins = 1.0 - smoothstep(0.965, 1.0, d); pr = d; ed = smoothstep(0.86, 0.99, d); }
          else if (uS < 1.5) { vec2 q = vec2(vUv.x * 2.0 - 1.0, 1.0 - vUv.y * 2.0); float d = length(q); float an = abs(atan(q.x, q.y));
            ins = (1.0 - smoothstep(0.965, 1.0, d)) * (1.0 - smoothstep(uHalf - 0.02, uHalf + 0.01, an)); pr = d; ed = max(smoothstep(0.86, 0.99, d), smoothstep(uHalf - 0.09, uHalf, an)); }
          else { float sx = abs(vUv.x * 2.0 - 1.0); float y = 1.0 - vUv.y; ins = (1.0 - smoothstep(0.93, 1.0, sx)) * (1.0 - smoothstep(0.985, 1.0, y)); pr = y; ed = max(smoothstep(0.78, 0.98, sx), smoothstep(0.93, 0.995, y)); }
          ed *= ins;
          float fill = (1.0 - smoothstep(uP - 0.025, uP, pr)) * ins;
          float pulse = 0.8 + 0.2 * sin(uTime * 16.0);
          float a = (ins * 0.13 + fill * 0.3 + ed * 0.3 * pulse) * uFade;
          gl_FragColor = vec4(uC * (1.05 + fill * 0.55 + ed * 0.8), a); }`
    });
  }
  function makeTele(S, shape, o) {
    let g;
    if (shape === 'rect') { g = new THREE.PlaneGeometry(o.w2, o.len); g.rotateX(-Math.PI / 2); g.translate(0, 0, o.len / 2); }
    else { g = new THREE.PlaneGeometry(o.r * 2, o.r * 2); g.rotateX(-Math.PI / 2); }
    const mat = teleMat(shape, o.color || '#ff3d2e', o.a);
    const mesh = o.ghost ? new THREE.Object3D() : new THREE.Mesh(g, mat); mesh.renderOrder = 3; mesh.frustumCulled = false; mesh.position.y = 0.06;
    if (!o.ghost) S.scene.add(mesh);
    const T = { mesh, shape, r: o.r, a: o.a, len: o.len, w2: o.w2, yaw: 0, prog: 0, life: 0, dead: false, t0: o.t0 || 0, dur: o.dur || 1,
      place(p, yaw) { mesh.position.set(p.x, 0.06, p.z); mesh.rotation.y = yaw || 0; T.yaw = yaw || 0; },
      center() { return mesh.position; },
      set(p) { T.prog = p; mat.uniforms.uP.value = p; },
      tick(dt) { if (T.gone) return false; if (T.dead) { mat.uniforms.uFade.value -= dt * 6; if (mat.uniforms.uFade.value <= 0) { T.gone = true; S.scene.remove(mesh); g.dispose(); mat.dispose(); return false; } } else mat.uniforms.uFade.value = Math.min(1, mat.uniforms.uFade.value + dt * 8); return true; },
      kill() { T.dead = true; },
      gone: false,
      /* ตำแหน่ง p อยู่ในวงไหม (margin = รัศมีตัวเป้า) */
      hit(p, margin) {
        tmp.subVectors(p, mesh.position).setY(0);
        const fx = Math.sin(T.yaw), fz = Math.cos(T.yaw);
        if (shape === 'circle') return tmp.length() <= T.r + margin * 0.6;
        if (shape === 'cone') { const d = tmp.length(); if (d > T.r + margin) return false; if (d < 0.9) return true; const ang = Math.acos(Math.max(-1, Math.min(1, (tmp.x * fx + tmp.z * fz) / d))); return ang <= T.a + Math.atan2(margin, d); }
        const along = tmp.x * fx + tmp.z * fz, side = Math.abs(tmp.x * fz - tmp.z * fx);
        return along >= -margin && along <= T.len + margin && side <= T.w2 / 2 + margin;
      },
      /* ทางหนีที่สั้นที่สุด (บอทใช้) */
      out(p) {
        tmp.subVectors(p, mesh.position).setY(0);
        const fx = Math.sin(T.yaw), fz = Math.cos(T.yaw);
        if (shape === 'circle') { if (tmp.lengthSq() < 0.04) tmp.set(fz, 0, -fx); return tmp.clone().normalize(); }
        const s = tmp.x * fz - tmp.z * fx >= 0 ? 1 : -1;
        return V().set(fz * s, 0, -fx * s);
      }
    };
    if (!o.ghost) TELES.push(T);
    return T;
  }

  /* ---------- ของประกอบ: เห็ดพิษงอกจากพื้น (ฉาก/ของวาดด้วยโค้ดได้) ---------- */
  let mushGeo = null;
  function mushProp(S, p, col) {
    if (!mushGeo) {
      const st = new THREE.CylinderGeometry(0.07, 0.1, 0.36, 7); st.translate(0, 0.18, 0);
      const cap = new THREE.SphereGeometry(0.24, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); cap.scale(1, 0.7, 1); cap.translate(0, 0.33, 0);
      mushGeo = { st, cap };
    }
    const g = new THREE.Group();
    const a = new THREE.Mesh(mushGeo.st, new THREE.MeshToonMaterial({ color: '#efe3cf', gradientMap: Mats.gradient() }));
    const b = new THREE.Mesh(mushGeo.cap, new THREE.MeshToonMaterial({ color: col, gradientMap: Mats.gradient(), emissive: col, emissiveIntensity: 0.25 }));
    a.castShadow = b.castShadow = true; g.add(a, b);
    g.position.set(p.x, 0, p.z); g.rotation.set(rnd(-0.2, 0.2), rnd(0, 6.28), rnd(-0.2, 0.2)); g.scale.setScalar(0.001);
    S.scene.add(g);
    const s = rnd(0.8, 1.6);
    return { g, s, dispose() { S.scene.remove(g); a.material.dispose(); b.material.dispose(); } };
  }

  /* ---------- บอส ---------- */
  function makeBoss(S, def, o) {
    const kit = K();
    const hero = Monsters.build(def.id);
    S.scene.add(hero.root);
    const lvl = Math.max(1, o.me.lvl || 1);
    const RK = H.rank(def);
    const refAtk = 34 + lvl * 1.7, refHp = 1300 + lvl * 32;
    const maxHp = Math.round(refAtk * def.hpK * RK.hp * (o.hpMul || 1));
    const h = hero.height;
    const f = {
      id: 'boss', hero, team: 1, name: def.th, look: null, lvl, maxHp, hp: maxHp, lagHp: maxHp, atk: refHp * 0.1 * def.pow * (o.atkMul || 1), def: 0, shield: false,
      spd: 1, range: 3, style: 'boss', pos: hero.root.position, yaw: 0, kb: V(), intent: V(), state: 'idle', st: 0, combo: 0, comboT: 0, iframe: 0, armor: 1e9,
      cds: {}, ult: 0, buffs: {}, alive: true, flash: 0, skills: [], isPlayer: false, ai: null, radius: def.radius, scale: h / 1.55, chestH: h * 0.5, hitR: def.radius * 0.95,
      spec: {}, immortal: false, cls: { move: 0, sk: null, th: def.th }, vel: V(), lastPos: V(), freezeT: 0, bubble: { set() { }, dispose() { } },
      kbMul: 0.05, mass: 12, noCrit: true, color: def.color, boss: true
    };
    hero.root.add(kit.footRing('#ff4f7a', def.radius * 1.15));
    S.fighters.push(f);
    const moves = MOVES[def.id].map(m => Object.assign({}, m));
    const b = { f, def, moves, st: 'intro', t: 0, mv: null, cds: {}, nAct: 0, restAt: Math.round(rnd(RK.rest[0], RK.rest[1])), stg: 0, stgMax: maxHp * 0.085, nStg: 0,
      rage: false, roarQ: false, tele: [], zones: [], props: [], spdK: 1, frozenT: 0, frozeCd: 0, chain: 0, label: 0, rk: RK, v: 0, closeT: 0 };
    // ท่าเปิดตัว (เช่น โครงกระดูกลุกจากพื้น) ยืดเวลาเปิดฉากตามท่า
    b.introL = hero.has('awaken') ? Math.max(1.4, hero.clipDur('awaken') * 0.85) : 1.4;
    if (hero.has('awaken')) hero.play('awaken', { restart: true, fade: 0 });
    f.brain = b;
    f.takeMul = () => (b.st === 'down' ? 1.3 : 1);
    f.onDamaged = (dmg, od, src) => onDamaged(S, b, dmg, od, src);
    f.onFreeze = (L) => {
      if (b.frozeCd > 0 || b.st === 'dead') return false;
      b.frozenT = Math.min(0.6, L * 0.65); b.frozeCd = 7;
      Phys.ice(f.pos, { n: 12, r: def.radius * 0.9, h: h * 0.55, hold: b.frozenT + 0.2 });
      Vfx.num(kit.chest(f).setY(h + 0.4), 'แช่แข็ง!', 'info');
      return true;
    };
    f.upd = (ff, dt) => updBoss(S, b, dt);
    if (!hero.has('awaken')) hero.play('idle', { loop: true });
    return b;
  }

  const P = () => Battle.state().player;
  /* เป้าที่บอสไล่ล่า: ปกติคือผู้เล่น · โหมดปาร์ตี้ (63-party.js) เลือกจากทุกคนในทีม ส่วนการเช็กว่าโดนตียังใช้ P() = ผู้เล่นบนเครื่องนี้ */
  const AIM = () => { const s = Battle.state(); return (s.mode.aim && s.mode.aim()) || s.player; };
  const label = (b, text, cls) => Vfx.num(b.f.pos.clone().setY(b.f.hero.height + 0.6), text, cls || 'info');

  function onDamaged(S, b, dmg, o, src) {
    const f = b.f;
    if (src && src.isPlayer) src.ult = Math.min(100, src.ult + dmg / f.maxHp * 340); // ตีบอสชาร์จท่าไม้ตายได้ทันใช้
    if (!f.alive || b.st === 'dead') return;
    // สะดุ้งตามแรงตี (ทุกตัว รวมตัวที่ไม่มีท่าโดนตีในไฟล์)
    if (b.st !== 'down') f.hero.flinch(Math.min(1, 0.25 + dmg / f.maxHp * 22) * (o.heavy ? 1.3 : 1));
    b.stg += dmg * (o.heavy ? 1.6 : 1);
    if (b.stg >= b.stgMax && b.st !== 'down' && b.st !== 'stag' && b.st !== 'roar') {
      b.stg = 0; b.stgMax *= 1.15; b.nStg++;
      clearAct(S, b);
      if (b.nStg % 3 === 0) {
        b.st = 'down'; b.t = 0; f.hero.play('death', { restart: true, speed: 1.3, fade: 0.1 });
        label(b, 'ล้มแล้ว! บุกเลย', 'crit'); Engine.flash('#ffd34f', 0.18); S.shake = Math.max(S.shake, 0.35);
        Sfx.play('mvoice', { mon: b.def.id, kind: 'hurt', at: f.pos }); setTimeout(() => Sfx.play('topple', { at: f.pos }), 380);
        Phys.dust(f.pos, { n: 8, size: 1.2, out: 2.4, spread: f.radius }); Phys.rocks(f.pos, { n: 8, speed: 4, up: 4, size: 0.18, ring: f.radius });
      } else {
        b.st = 'stag'; b.t = 0;
        const hc = Math.random() < 0.5 && f.hero.has('hit2') ? 'hit2' : 'hit';
        if (f.hero.has(hc)) f.hero.play(hc, { restart: true, speed: 0.9, fade: 0.06 });
        else { f.hero.play('idle', { loop: true, speed: 0.4, fade: 0.1 }); f.hero.flinch(1.4); f.hero.lean.rollT = rnd(-0.12, 0.12); }
        label(b, 'เซ!', 'info'); Sfx.play('mvoice', { mon: b.def.id, kind: 'hurt', at: f.pos });
      }
    }
  }

  function clearAct(S, b) {
    b.tele.forEach(t => t.kill()); b.tele = [];
    b.mv = null; b.dash = null; b.leap = null; b.spin = null; b.chain = 0; b.chained = false;
    if (b.f.pos.y > 0 && !b.def.fly) b.fallY = b.f.pos.y;
  }

  function pick(b, d, ang) {
    const ok = [], ws = [];
    let tot = 0;
    b.moves.forEach(m => {
      if (b.cds[m.id] > 0) return;
      if (m.rage && !b.rage) return;
      let w = m.w || 0;
      if (m.behind) w = Math.abs(ang) > 1.9 && d < m.maxD ? m.behind : 0;
      if (w <= 0) return;
      if (m.minD && d < m.minD) w *= 0.08;
      else if (d <= m.maxD) w *= 3;
      ok.push(m); ws.push(w); tot += w;
    });
    if (!ok.length) return b.moves[0];
    let r = Math.random() * tot;
    for (let i = 0; i < ok.length; i++) { r -= ws[i]; if (r <= 0) return ok[i]; }
    return ok[ok.length - 1];
  }

  /* เริ่มง้างท่า: เล่นท่าให้จังหวะตีตรงกับเวลาง้างพอดี + วางวงเตือน */
  function startMove(S, b, m) {
    const f = b.f, p = AIM(), kit = K();
    const k = b.rage ? 0.76 : 1;
    b.mv = m; b.st = 'wind'; b.t = 0; b.seq = (b.seq || 0) + 1;
    // เวลาง้างตามระดับความยาก · ท่าแรกของชุดไม่ต่ำกว่า 0.4 วินาที (ยังหลบทันเสมอ) · ท่าต่อเนื่องในชุดเร็วขึ้น
    b.wind = m.wind * k * b.rk.wind * (b.chainK || 1);
    if ((b.chainK || 1) >= 1) b.wind = Math.max(b.wind, Math.min(m.wind, 0.4));
    b.chainK = 1;
    f.hero.lean.pitchT = 0; f.hero.lean.rollT = 0;
    if (m.kind === 'hop') { f.hero.play(m.clip || 'jump', { restart: true, speed: 0.3, fade: 0.1 }); return; }
    const hd = f.hero.clipDur(m.windClip || m.clip);
    if (m.kind === 'hit' || m.kind === 'proj' || m.kind === 'zone') {
      const sp = kit.clamp((m.hitF || 0.5) * hd / b.wind, 0.3, 2.6);
      f.hero.play(m.clip, { restart: true, speed: sp, fade: 0.12, at: Math.max(0, (m.hitF || 0.5) - b.wind * sp / hd) });
    } else if (m.kind === 'leap') f.hero.play(m.clip, { restart: true, speed: 0.25, fade: 0.12 });
    else if (m.kind === 'spin') { f.hero.play(m.clip, { restart: true, speed: 0.22, fade: 0.12 }); f.hero.lean.pitchT = 0.06; }
    else f.hero.play(m.windClip || 'idle', { loop: true, speed: m.windClip ? 1.6 : 0.6, fade: 0.15 });
    label(b, m.th, 'info');
    // เสียงขู่ก่อนออกท่า (ไม่ทุกครั้ง ท่าหนักขู่บ่อยกว่า) ช่วยให้ฟังจังหวะได้
    if (m.kind !== 'hit' || Math.random() < (m.heavy ? 0.75 : 0.35)) Sfx.play('mvoice', { mon: b.def.id, kind: 'growl', at: f.pos, vol: 0.8 });
    // วงเตือน
    const color = m.kind === 'zone' ? (ZONES[m.zfx || 'spore'] || ZONES.spore).col : (m.ball === 'fire' || m.fx === 'fireRing') ? '#ff7a1a' : '#ff3d2e';
    if (m.kind === 'proj' || m.kind === 'zone') {
      const n = (b.rage && m.nRage ? m.nRage : (m.n || 1)) + ((m.n || 1) > 1 || m.nRage ? b.rk.extraN : 0);
      for (let i = 0; i < n; i++) {
        const c = p.pos.clone();
        if (i > 0) { const a = rnd(0, 6.283), r = rnd(2.2, 5); c.x += Math.cos(a) * r; c.z += Math.sin(a) * r; }
        const R = S.R - 1.5, rr = Math.hypot(c.x, c.z); if (rr > R) { c.x *= R / rr; c.z *= R / rr; }
        const T = makeTele(S, 'circle', { r: m.r, color }); T.place(c, 0); T.off = i ? c.clone().sub(p.pos) : null; T.delay = i * (m.gap || 0.14);
        b.tele.push(T);
      }
    } else {
      const T = makeTele(S, m.shape, { r: m.r, a: m.a, len: m.len, w2: m.w2, color });
      b.tele.push(T);
      placeTele(b, T, true);
    }
  }
  function placeTele(b, T, track) {
    const f = b.f, m = b.mv, p = AIM();
    if (m.at === 'target') { if (track) T.place(p.pos, 0); return; }
    if (m.at === 'self') { T.place(f.pos, f.yaw); return; }
    const yaw = m.rear ? f.yaw + Math.PI : f.yaw;
    if (m.shape === 'rect') T.place(f.pos.clone().addScaledVector(K().fwd(f), -f.radius * 0.3), yaw);
    else T.place(f.pos, yaw);
  }

  /* ตีโดนจริง: เช็กว่าผู้เล่นอยู่ในวงไหม */
  function strike(S, b, m, T) {
    const f = b.f, p = P(), kit = K();
    S.mode.onStrike && S.mode.onStrike(b, m, T);
    const c = T.center().clone();
    const dmg = m.kind === 'spin' ? (m.tickDmg || m.dmg / (m.ticks || 3)) : m.dmg;
    if (p.alive && T.hit(p.pos, p.radius)) kit.damage(f, p, dmg * (b.rage ? 1.2 : 1) * (b.rk.dmg || 1), { heavy: m.heavy, kb: m.kb, proj: m.kind === 'proj', at: kit.chest(p) });
    S.shake = Math.max(S.shake, m.heavy ? 0.32 : 0.16);
    // ของจริงกระเด็นตามชนิดท่า
    const fw = kit.fwd(f);
    const col = m.color || b.def.color;
    if (m.kind === 'spin') {
      // หมุนกวาดรอบตัว: แสงคมเป็นวงรอบตัว + ฝุ่นกระจายเป็นวง (ไม่ระเบิดหินทุกจังหวะ)
      Vfx.slash(f.pos, f.yaw + rnd(0, 6.28), { radius: T.r * 0.92, width: 1.3, color: col, tilt: 0.0001, y: f.hero.height * 0.3, arc: 5.6, k: 1.6, dur: 0.24 });
      Phys.dustRing(f.pos, f.radius, { n: 8, out: T.r * 0.9, size: 0.9 });
      Sfx.play('mswing', { at: f.pos, gap: 0 });
      return;
    }
    if (m.fx === 'laser') {
      // ลำแสงเลเซอร์ยิงตามแนววงเตือน: ลำหนา (สีเข้มรอบนอก แกนสว่าง) + รอยไหม้ตามพื้น + ประกายปลายทาง
      const from = V(); (f.hero.sockets[m.sock || 'r'] || f.hero.root).getWorldPosition(from);
      if (from.y < 1) from.y = f.hero.height * 0.6;
      const end = c.clone().addScaledVector(V().set(Math.sin(T.yaw), 0, Math.cos(T.yaw)), T.len || T.r).setY(0.4);
      Vfx.beam(from, end, { color: col, dark: m.dark || '#7a0f2a', r: Math.max(0.35, (T.w2 || m.w2 || 1.6) * 0.24), dur: 0.55 });
      Vfx.streak(from, end, { color: '#fff3e8', width: 0.16, dur: 0.3, rev: true });
      Vfx.burst(from, { n: 10, color: col, color2: '#ffffff', speed: 5, up: 1.5 });
      Phys.decal(c, { kind: 2, len: (T.len || T.r) * 0.95, yaw: T.yaw, w: 1.2, hot: 1, glow: col, life: 3.5 });
      for (let k = 0; k < 5; k++) Vfx.burst(c.clone().addScaledVector(V().set(Math.sin(T.yaw), 0, Math.cos(T.yaw)), (T.len || T.r) * (0.2 + k * 0.18)).setY(0.3), { n: 4, color: col, color2: '#ffffff', speed: 4, up: 3 });
      Sfx.play('firehit', { at: end, gap: 0 });
      return;
    }
    if (m.fx === 'roar' || m.fx === 'shock') {
      // คลื่นเสียงคำราม / คลื่นไฟฟ้า: วงแสงซ้อนขยายออก ฝุ่นวงนอก (ไม่มีเส้นขอบหนา)
      const shock = m.fx === 'shock';
      for (let k = 0; k < 3; k++) setTimeout(() => Vfx.ring(f.pos, { color: shock ? '#38e8ff' : col, radius: T.r * (0.55 + k * 0.25), dur: 0.5, k: 1.6 }), k * 90);
      Phys.dustRing(f.pos, f.radius, { n: 16, out: T.r, size: 1.2 });
      if (shock) for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283 + rnd(-0.3, 0.3), q = f.pos.clone().add(V().set(Math.cos(a) * T.r * 0.9, 0.3, Math.sin(a) * T.r * 0.9)); Vfx.streak(f.pos.clone().setY(f.hero.height * 0.5), q, { color: '#9ff6ff', dark: '#0b5f9a', width: 0.12, dur: 0.3, jit: 0.4 }); }
      else Phys.rocks(f.pos, { n: 12, speed: 7, up: 5, size: 0.16, ring: f.radius });
      Engine.flash(shock ? '#38e8ff' : col, 0.12);
      Sfx.play('mimpact', { at: f.pos, heavy: true });
      return;
    }
    if (m.shape === 'cone') {
      const yaw = T.yaw, mid = c.clone().add(V().set(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(T.r * 0.6));
      Vfx.slash(f.pos, yaw, { radius: T.r * 0.9, width: 1.2, color: b.def.color, tilt: 0.3, y: f.hero.height * 0.35, arc: T.a * 2 + 0.4, k: 2 });
      Phys.rocks(mid, { n: 6, dir: V().set(Math.sin(yaw), 0, Math.cos(yaw)), speed: 4, up: 4, size: 0.16 });
      Phys.dust(mid, { n: 4, size: 0.9, out: 1.6, spread: 0.8 });
      if (m.heavy) Phys.decal(mid, { r: 1.6, kind: 0, hot: 0.4, life: 3 });
    } else if (m.shape === 'rect') {
      for (let k = 0; k < 4; k++) { const q = c.clone().addScaledVector(fw, T.len * (0.2 + k * 0.22)); Phys.dust(q, { n: 2, size: 0.9, out: 1.2, spread: 0.6 }); }
      if (m.fx === 'spikesLine') for (let k = 0; k < 6; k++) { const q = c.clone().addScaledVector(fw, 1.2 + k * 0.85); Phys.spike(q, { h: 1.1 + k * 0.12, r: 0.42, delay: k * 0.05, hold: 0.9, out: { x: fw.x, z: fw.z } }); }
      Phys.decal(c, { kind: 2, len: T.len * 0.9, yaw: T.yaw, w: 1.4, hot: 0.4, life: 3 });
    } else {
      const r = T.r;
      if (m.fx === 'fireRing') {
        for (let k = 0; k < 18; k++) { const a = k / 18 * 6.283, q = c.clone().add(V().set(Math.cos(a) * r * rnd(0.5, 0.95), 0.3, Math.sin(a) * r * rnd(0.5, 0.95))); Phys.puff(q, { vx: Math.cos(a) * 2, vz: Math.sin(a) * 2, vy: 2.5, size: 1.1, grow: 1.6, life: 0.9, alpha: 0.75, color: k % 3 ? '#ff6a10' : '#ffb020', light: 0, rise: 1.2 }); if (k % 3 === 0) Vfx.burst(q, { n: 4, color: '#ffb020', color2: '#ff4a10', speed: 4, up: 3 }); }
        Phys.decal(c, { kind: 1, r: r * 0.9, hot: 1, glow: '#ff7a1a', life: 5 });
        Phys.rocks(c, { n: 10, speed: 7, up: 5, size: 0.14, ring: r * 0.5, dark: true });
      } else {
        Phys.impact(c, { r: r, rocks: 14, dust: 14, hot: 0.6, glow: b.def.color, size: 0.2, speed: r * 2 });
        if (m.fx === 'spikes') for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; Phys.spike(c.clone().add(V().set(Math.cos(a) * r * 0.75, 0, Math.sin(a) * r * 0.75)), { h: 1.3, r: 0.4, delay: 0.05 + k * 0.02, hold: 0.8, out: { x: Math.cos(a), z: Math.sin(a) } }); }
        if (m.fx === 'crack') Phys.decal(c, { r: r * 1.1, kind: 0, hot: 0.6, glow: b.def.color, life: 4 });
      }
    }
    if (m.ball === 'rock') Sfx.play('rockhit', { at: c });
    else if (m.ball === 'fire' || m.ball === 'missile') Sfx.play('firehit', { at: c, gap: 0 });
    else Sfx.play('mimpact', { at: c, fx: m.fx, heavy: m.heavy, kind: (m.id === 'claw' || m.id === 'bite') ? 'claw' : '' });
  }

  /* ลูกที่ขว้าง/พ่น: หินก้อนใหญ่หรือลูกไฟ ลอยโค้งไปตกกลางวง */
  function throwBall(S, b, m, T, delay) {
    const f = b.f, kit = K();
    const B = BALLS[m.ball] || BALLS.rock;
    const from = V(); (f.hero.sockets[m.sock || B.sock] || f.hero.root).getWorldPosition(from);
    if (from.y < 1) from.y = f.hero.height * 0.7;
    const to = T.center().clone().setY(0);
    S.mode.onBall && S.mode.onBall(b, m, T, delay || 0);
    if (m.sky) from.copy(to).add(V().set(rnd(-4, 4), 15, rnd(-4, 4))); // ตกจากฟ้า (อุกกาบาต)
    const ball = m.ball === 'rock' ? Phys.meteor(B.size) : Phys.meteor(B.size, B.col);
    if (B.halo === false) ball.userData.halo.visible = false; // หินล้วน ไม่มีแสงลาวา
    if (m.ball === 'missile') ball.scale.set(0.7, 0.7, 1.6);
    ball.position.copy(from); S.scene.add(ball);
    let t = -(delay || 0), whooshed = false; const L = m.fly;
    const arc = m.sky ? 0.15 : (B.arc || 1), prev = from.clone();
    T.dur = L + (delay || 0); T.t0 = 0;
    S.props.push({
      update(dt) {
        t += dt;
        if (!S.props || Battle.state() !== S) { S.scene.remove(ball); T.kill(); return false; }
        if (t < 0) { ball.position.copy(from); T.set(Math.max(0, (t + delay) / (L + delay))); return true; }
        const k = Math.min(1, t / L);
        if (!whooshed && k > 0.32) { whooshed = true; Sfx.play('incoming', { at: to, gap: 0, rate: m.ball === 'fire' ? 1 : 0.8 }); }
        prev.copy(ball.position);
        ball.position.lerpVectors(from, to, k); ball.position.y += Math.sin(k * Math.PI) * (2.5 + from.distanceTo(to) * 0.18) * arc;
        if (m.ball === 'missile') { ball.lookAt(ball.position.clone().multiplyScalar(2).sub(prev)); }
        else { ball.rotation.x += dt * 5; ball.rotation.z += dt * 3; }
        T.set((t + delay) / (L + delay));
        if (B.puff && Math.random() < 0.8) Phys.puff(ball.position, { size: m.ball === 'missile' ? 0.45 : 0.6, grow: 1.2, life: 0.6, alpha: 0.6, color: Math.random() < 0.5 ? B.puff[0] : B.puff[1], light: 0.1, rise: 0.5 });
        if (k >= 1) {
          S.scene.remove(ball); T.kill();
          strike(S, b, m, T);
          if (B.decal) Phys.decal(to, Object.assign({ r: m.r, life: 4 }, B.decal));
          if (m.ball === 'rock') Phys.rocks(to, { n: 10, speed: 5, up: 5, size: 0.28, dark: true });
          else if (m.ball !== 'fire') Vfx.burst(to.clone().setY(0.4), { n: 10, color: B.col, color2: '#ffffff', speed: 6, up: 4 });
          return false;
        }
        return true;
      }
    });
  }

  /* วงสปอร์พิษ: เห็ดงอก ควันพิษลอย อยู่ในวงโดนพิษทุก 0.5 วินาที + เดินช้า */
  function sporeZone(S, b, m, T) {
    const c = T.center().clone(), kit = K(), f = b.f;
    S.mode.onZone && S.mode.onZone(b, m, T);
    const Z = ZONES[m.zfx || 'spore'] || ZONES.spore;
    const props = []; if (Z.props) for (let i = 0; i < 6; i++) { const a = rnd(0, 6.283), r = Math.sqrt(Math.random()) * m.r * 0.85; props.push(mushProp(S, c.clone().add(V().set(Math.cos(a) * r, 0, Math.sin(a) * r)), i % 2 ? '#b45cff' : '#8a3fd0')); }
    if (Z.decal) Phys.decal(c, Object.assign({ r: m.r * 1.05, life: m.life + 0.5 }, Z.decal));
    Phys.dust(c, { n: 8, size: 1.1, out: 2, spread: m.r * 0.6, color: Z.puff, light: 0.2, alpha: 0.7 });
    const z = { t: 0, tick: 0, dead: false };
    Sfx.play('spore', { at: c, gap: 0 });
    b.zones.push(z);
    S.props.push({
      update(dt) {
        z.t += dt;
        if (Battle.state() !== S || z.dead) { T.kill(); props.forEach(p => p.dispose()); return false; }
        const left = m.life - z.t;
        props.forEach(p => { const g = Math.min(1, z.t / 0.35), e = left < 0.6 ? Math.max(0.001, left / 0.6) : 1; p.g.scale.setScalar(p.s * (1 - Math.pow(1 - g, 3)) * e + 0.001); });
        if (Math.random() < (Z.props ? 0.5 : 0.35)) { const a = rnd(0, 6.283), r = Math.sqrt(Math.random()) * m.r; Phys.puff(c.clone().add(V().set(Math.cos(a) * r, 0.2, Math.sin(a) * r)), { vy: 0.5, size: 0.9, grow: 0.8, life: 1.4, alpha: m.zfx === 'web' ? 0.22 : 0.42, color: Z.puff, light: 0.25, rise: 0.4, drag: 1 }); }
        z.tick -= dt;
        const p = P();
        if (z.tick <= 0 && p.alive && !Battle.state().over) {
          z.tick = 0.5;
          tmp.subVectors(p.pos, c).setY(0);
          // ใยแมงมุม: เจ็บน้อยแต่ติดใยเดินช้านาน
          if (tmp.length() < m.r + p.radius * 0.4) { kit.damage(f, p, m.tick, {}); p.buffs.slow = Math.max(p.buffs.slow || 0, Z.slow || 1.0); }
        }
        if (left <= 0) { T.kill(); props.forEach(p => p.dispose()); z.dead = true; return false; }
        return true;
      }
    });
    // วงนี้ไม่ใช่วงเตือนแล้ว: เป็นวงพิษค้าง (บอทหลบออกเหมือนกัน)
    T.zone = true; T.set(1);
    return z;
  }

  function lockT(b) { return b.mv && b.mv.kind === 'dash' ? 0.8 : 0.62; }

  /* ---------- สมองบอส (ทุกเฟรม) ---------- */
  function updBoss(S, b, dt) {
    const f = b.f, h = f.hero, kit = K(), p = P();
    f.st += dt; f.iframe -= dt;
    if (f.flash > 0) { f.flash = Math.max(0, f.flash - dt * 8); h.setHit(f.flash * 0.3); }
    f.lagHp += (f.hp - f.lagHp) * Math.min(1, dt * 2.5);
    ['slow', 'atkUp'].forEach(k => { if (f.buffs[k] > 0) f.buffs[k] -= dt; });
    f.launch = null; f.leap = null; f.dash = null; // ท่าที่ทำให้คนตัวเล็กลอย ไม่มีผลกับบอส
    TELES = TELES.filter(T => T.tick(dt));
    b.tele = b.tele.filter(T => !T.dead);
    b.frozeCd -= dt;
    Object.keys(b.cds).forEach(k => b.cds[k] -= dt);
    if (!f.alive) {
      if (b.st !== 'dead') { b.st = 'dead'; clearAct(S, b); b.zones.forEach(z => z.dead = true); Sfx.play('mvoice', { mon: b.def.id, kind: 'die', at: f.pos }); setTimeout(() => Sfx.play('topple', { at: f.pos }), 750); }
      if (f.pos.y > 0) f.pos.y = Math.max(0, f.pos.y - dt * 9);
      h.root.rotation.y = f.yaw; h.update(dt); return;
    }
    if (b.frozenT > 0) { b.frozenT -= dt; h.root.rotation.y = f.yaw; h.update(0); return; }
    const spd = (b.rage ? 1.26 : 1) * (f.buffs.slow > 0 ? 0.8 : 1);
    const bdt = (S.frozen || S.over) ? 0 : dt * spd;
    if (bdt > 0) { think(S, b, bdt); stepSound(b, bdt); }
    // แรงกระเด็น (ตัวใหญ่ขยับนิดเดียว)
    if (f.kb.lengthSq() > 1e-4) { f.pos.addScaledVector(f.kb, dt); f.kb.multiplyScalar(Math.exp(-dt * 8)); }
    const R = S.R - f.radius * 0.6, r = Math.hypot(f.pos.x, f.pos.z);
    if (r > R) { f.pos.x *= R / r; f.pos.z *= R / r; if (b.dash) b.dash.stop = true; }
    if (b.fallY != null) { f.pos.y = Math.max(0, f.pos.y - dt * 10); if (f.pos.y <= 0) b.fallY = null; }
    h.root.rotation.y = f.yaw;
    h.update(S.frozen ? dt : dt * spd);
  }

  function face(b, dt, rate) {
    const f = b.f, p = AIM();
    const want = K().yawTo(f.pos, p.pos);
    f.yaw = K().turn(f.yaw, want, Math.min(1, dt * (rate || b.def.turn)));
  }

  /* เดินแบบมีน้ำหนัก: เร่ง/ผ่อนความเร็วทีละน้อย · ท่าเดินเร็วตามความเร็วจริง (เท้าไม่ไถล) · ก้าวเท้าตอนหมุนตัวอยู่กับที่
     เอียงตัวเข้าโค้ง โน้มตัวไปหน้าตอนวิ่ง */
  function loco(b, dt, wantYaw, target, run) {
    const f = b.f, h = f.hero, kit = K();
    b.v += (target - b.v) * Math.min(1, dt * (target > b.v ? 3.2 : 6));
    const y0 = f.yaw;
    f.yaw = kit.turn(f.yaw, wantYaw, Math.min(1, dt * b.def.turn * (run ? 0.8 : 1)));
    const av = kit.wrapA(f.yaw - y0) / Math.max(1e-4, dt);
    if (b.v > 0.02) f.pos.addScaledVector(kit.fwd(f), b.v * dt);
    const key = run ? 'run' : 'walk';
    const nom = (run && !b.def.runIsWalk ? b.def.run : b.def.walk) * (b.def.stride || 1);
    const ts = kit.clamp(Math.max(b.v, Math.abs(av) * f.radius * 0.6) / nom, 0.4, b.def.runIsWalk ? 2.6 : 1.8);
    h.play(key, { loop: true, fade: 0.28 });
    if (h.cur && h.curName === key) h.cur.timeScale = ts;
    h.lean.rollT = kit.clamp(-av * (run ? 0.07 : 0.04), -0.16, 0.16);
    h.lean.pitchT = run ? 0.06 * Math.min(1, b.v / b.def.run) : 0;
  }
  /* หยุดเดินแบบค่อย ๆ ช้าลง แล้วยืนนิ่ง */
  function settle(b, dt) {
    const f = b.f, h = f.hero;
    if (b.v > 0.05) { f.pos.addScaledVector(K().fwd(f), b.v * dt); b.v *= Math.exp(-dt * 6); }
    else b.v = 0;
    if (b.v < 0.7 && h.curName !== 'idle') h.play('idle', { loop: true, fade: 0.32 });
  }
  /* กระโดดถอย (ไม่ทำดาเมจ) เมื่อผู้เล่นมุดใต้ท้อง/หลังนานเกินไป */
  const HOP = { id: 'hop', kind: 'hop', clip: 'jump', wind: 0.28, air: 0.5, h: 1.4, dist: 5, rec: 0.25, cd: 5 };

  function think(S, b, dt) {
    const f = b.f, p = AIM(), me = P(), kit = K(), h = f.hero;
    b.t += dt;
    const d = tmp.subVectors(p.pos, f.pos).setY(0).length() - f.radius;
    const ang = kit.wrapA(kit.yawTo(f.pos, p.pos) - f.yaw);
    // หันหัวมองผู้เล่นตลอด (ยกเว้นตอนพุ่ง หมุน ล้ม) · ค่าเอียงตัวเริ่มที่ 0 ทุกเฟรม แล้วการเดินค่อยใส่ค่า
    const lookOn = p.alive && !(b.st === 'act' && b.mv && (b.mv.kind === 'dash' || b.mv.kind === 'spin')) && b.st !== 'down' && b.st !== 'getup' && b.st !== 'stag';
    h.lean.lookT = lookOn ? kit.clamp(ang, -0.85, 0.85) : 0;
    h.lean.rollT = 0; h.lean.pitchT = 0;
    // ผู้เล่นมุดอยู่ใต้ท้อง/ข้างหลังนาน › นับไว้ให้กระโดดถอย
    if (d < 1.2 && Math.abs(ang) > 1.4) b.closeT += dt; else b.closeT = Math.max(0, b.closeT - dt * 0.5);
    switch (b.st) {
      case 'intro':
        if (b.t > b.introL - 1.0) face(b, dt, 2);
        if (!b.introRoar && b.t > b.introL - 0.95) { b.introRoar = true; Sfx.play('mvoice', { mon: b.def.id, kind: 'roar', at: f.pos }); }
        if (b.t > b.introL) { b.st = 'idle'; b.t = 0; if (h.curName !== 'idle') h.play('idle', { loop: true, fade: 0.4 }); }
        break;
      case 'idle': {
        face(b, dt);
        settle(b, dt);
        if (b.roarQ) { b.roarQ = false; startRoar(S, b); break; }
        if (b.nAct >= b.restAt) { b.st = 'rest'; b.t = 0; b.nAct = 0; b.restAt = Math.round(rnd(b.rk.rest[0], b.rk.rest[1])); h.play('idle', { loop: true, speed: 0.45, fade: 0.3 }); label(b, 'หอบเหนื่อย! โอกาสโจมตี', 'info'); Sfx.play('mvoice', { mon: b.def.id, kind: 'growl', at: f.pos, vol: 0.55 }); break; }
        if (!p.alive) break;
        if (b.t < (b.rage ? 0.5 : 1) * b.rk.idle) break;
        b.next = pick(b, d, ang);
        if (b.rk.hop && b.closeT > 1.1 && h.has('jump') && !(b.cds.hop > 0) && Math.random() < b.rk.hop) { b.closeT = 0; startMove(S, b, HOP); break; }
        // เดินวนดูเชิงรอบตัวผู้เล่นก่อนบุก (บางครั้ง) แทนการยืนนิ่งแล้วพุ่งเข้าหา
        if (d < 10 && d > 1.5 && Math.random() < b.rk.stalk * (b.rage ? 0.6 : 1)) { b.st = 'stalk'; b.t = 0; b.stalkL = rnd(0.7, 1.4) * (b.rage ? 0.6 : 1); b.side = Math.random() < 0.5 ? -1 : 1; break; }
        b.st = 'move'; b.t = 0;
        break;
      }
      case 'stalk': {
        if (!p.alive) { b.st = 'idle'; b.t = 0; break; }
        const toP = kit.yawTo(f.pos, p.pos);
        const pref = kit.clamp((b.next.maxD || 4) * 0.85, 3, 8);
        const inOut = kit.clamp((d - pref) * 0.22, -0.5, 0.6);
        loco(b, dt, toP + b.side * (Math.PI / 2 - 0.3 - inOut), b.def.walk * 0.7 * b.rk.move, false);
        if (b.t > b.stalkL || d < 1.0) { b.st = 'move'; b.t = 0; }
        break;
      }
      case 'move': {
        const m = b.next;
        if (!p.alive) { b.st = 'idle'; b.t = 0; break; }
        const inRange = d <= m.maxD && (!m.minD || d >= m.minD * 0.7);
        const facing = Math.abs(ang) < (m.rear ? 9 : m.at === 'target' ? 1.2 : m.kind === 'spin' ? 9 : 0.45);
        if (m.rear || (inRange && facing) || b.t > 4) {
          if (!inRange && b.t > 4) { b.next = b.moves.find(x => x.kind === 'leap' || x.kind === 'dash' || x.kind === 'proj') || b.next; }
          startMove(S, b, b.next); break;
        }
        const toP = kit.yawTo(f.pos, p.pos);
        if (!inRange && d > m.maxD) {
          const run = d > 7 && b.def.run > b.def.walk;
          const sp = (run ? b.def.run : b.def.walk) * b.rk.move * Math.max(0.25, Math.cos(Math.min(1.5, Math.abs(ang))));
          loco(b, dt, toP, sp, run);
        } else if (m.minD && d < m.minD * 0.7) {
          // ใกล้เกินสำหรับท่านี้: เปลี่ยนเป็นท่าระยะประชิด (ไม่เดินถอยหลัง)
          const near = b.moves.find(x => (x.kind === 'hit' || x.kind === 'spin') && !x.rage && !x.behind && !(b.cds[x.id] > 0) && d <= x.maxD);
          if (near) b.next = near;
          else loco(b, dt, toP + (b.side || 1) * 1.6, b.def.walk * 0.7, false);
        } else loco(b, dt, toP, 0, false); // อยู่ในระยะแต่ยังไม่หันหน้า: ก้าวเท้าหมุนตัว
        break;
      }
      case 'wind': {
        const m = b.mv;
        const k = Math.min(1, b.t / b.wind);
        const track = k < lockT(b);
        if (b.v > 0.05) { f.pos.addScaledVector(kit.fwd(f), b.v * dt); b.v *= Math.exp(-dt * 8); }
        if (m.kind === 'spin') h.lean.pitchT = 0.1 * k;
        if (m.kind === 'hop') { if (b.t >= b.wind) beginAct(S, b); break; }
        if (track && !m.rear) face(b, dt, b.def.turn * (m.kind === 'dash' ? 1.6 : 1));
        b.tele.forEach(T => {
          if (m.kind === 'proj' || m.kind === 'zone') { if (track) T.place(T.off ? p.pos.clone().add(T.off) : p.pos, 0); }
          else if (track || m.at === 'self') placeTele(b, T, track);
          T.set(k);
        });
        if (m.kind === 'dash' && Math.random() < 0.3) Phys.dust(f.pos.clone().addScaledVector(kit.fwd(f), -f.radius * 0.6), { n: 1, size: 0.7, out: 0.8, spread: 0.3 });
        if (b.t >= b.wind) beginAct(S, b);
        break;
      }
      case 'act': {
        const m = b.mv;
        if (m.kind === 'dash') {
          const D = b.dash;
          const step = Math.min(m.spd * dt, D.left);
          f.pos.addScaledVector(D.dir, step); D.left -= step;
          if (Math.random() < 0.6) { Phys.dust(f.pos.clone(), { n: 1, size: 1.0, out: 1.0, spread: 0.6, up: 0.6 }); }
          if (m.fx === 'furrow' && Math.random() < 0.4) Phys.rocks(f.pos, { n: 1, speed: 3, up: 4, size: 0.14 });
          if (m.fx === 'spark' && Math.random() < 0.7) Vfx.burst(f.pos.clone().setY(f.hero.height * 0.4), { n: 3, color: '#9ff6ff', color2: '#38e8ff', speed: 3, up: 2, size: 0.18 });
          h.lean.pitchT = 0.09;
          if (!D.hitDone && me.alive) {
            tmp.subVectors(me.pos, f.pos).setY(0);
            if (tmp.length() < f.radius + me.radius + 0.35) { D.hitDone = true; kit.damage(f, me, m.dmg * (b.rage ? 1.2 : 1) * (b.rk.dmg || 1), { heavy: m.heavy, kb: m.kb }); S.shake = 0.35; Phys.impact(me.pos.clone(), { r: 1.6, rocks: 8, dust: 6, hot: 0.4, size: 0.16 }); }
          }
          if (D.left <= 0 || D.stop) {
            if (m.fx === 'furrow') Phys.decal(D.from, { kind: 2, len: D.from.distanceTo(f.pos), yaw: Math.atan2(D.dir.x, D.dir.z), w: 1.6, hot: 0.5, life: 3.5 });
            Phys.dust(f.pos, { n: 5, size: 1.1, out: 2, spread: 0.8 });
            endAct(S, b);
          }
        } else if (m.kind === 'leap') {
          const L = b.leap; L.t += dt;
          const k = Math.min(1, L.t / L.L);
          f.pos.lerpVectors(L.from, L.to, k); f.pos.y = Math.sin(k * Math.PI) * m.h;
          b.tele.forEach(T => T.set(1));
          if (k >= 1) {
            f.pos.y = 0;
            b.tele.forEach(T => { strike(S, b, m, T); T.kill(); }); b.tele = [];
            h.play('idle', { loop: true, fade: 0.2 });
            h.flinch(-0.9); // ย่อตัวรับแรงตอนลงพื้น
            endAct(S, b);
          }
        } else if (m.kind === 'hop') {
          const L = b.leap; L.t += dt;
          const k = Math.min(1, L.t / L.L);
          f.pos.lerpVectors(L.from, L.to, k); f.pos.y = Math.sin(k * Math.PI) * m.h;
          face(b, dt, 4);
          if (k >= 1) { f.pos.y = 0; Phys.dust(f.pos, { n: 5, size: 1.0, out: 1.8, spread: f.radius * 0.6 }); h.play('idle', { loop: true, fade: 0.2 }); h.flinch(-0.7); endAct(S, b); }
        } else if (m.kind === 'spin') {
          // หมุนตัวกวาด: ตัวหมุนจริงรอบทิศ ตีโดนเป็นจังหวะ วงเตือนติดตัวจนจบท่า
          const Sp = b.spin; Sp.t += dt;
          f.yaw = Sp.y0 + Math.min(1, Sp.t / Sp.L) * Math.PI * 2 * (m.turns || 1) * Sp.dir;
          if (m.drift && p.alive) { tmp.subVectors(p.pos, f.pos).setY(0); if (tmp.length() > 1) f.pos.addScaledVector(tmp.normalize(), m.drift * dt); }
          b.tele.forEach(T => { T.place(f.pos, 0); T.set(1); });
          while (Sp.done < Sp.n && Sp.t >= (Sp.done + 0.5) * Sp.L / Sp.n) { Sp.done++; b.tele.forEach(T => strike(S, b, m, T)); }
          if (Sp.t >= Sp.L) { b.tele.forEach(T => T.kill()); b.tele = []; b.spin = null; h.play('idle', { loop: true, fade: 0.25 }); endAct(S, b); }
        } else if (b.t >= (b.actL || 0.2)) endAct(S, b);
        break;
      }
      case 'rec':
        if (b.t >= b.recL) {
          // ท่าชุด: ออกท่าเดิมซ้ำทันที (ง้างสั้นลง) · ท่าที่มีชุดสลับท่า (combo) ใช้ท่าถัดไปในชุด
          if (b.chain > 0) {
            b.chain--; b.chainK = 0.6; b.chained = true; b.st = 'wind';
            const nx = b.mv.combo ? Object.assign({}, b.mv, b.mv.combo[(b.comboI = (b.comboI || 0) + 1) % b.mv.combo.length]) : b.mv;
            startMove(S, b, nx); break;
          }
          b.st = 'idle'; b.t = 0; b.mv = null; b.chained = false; b.comboI = 0;
        }
        break;
      case 'stag': if (b.t > 0.95) { b.st = 'idle'; b.t = 0; } break;
      case 'down':
        if (b.t > 0.75 && h.cur && h.cur.timeScale !== 0) h.hold(0.82);
        if (Math.random() < 0.05) Phys.dust(f.pos.clone().add(V().set(rnd(-1, 1), 0, rnd(-1, 1))), { n: 1, size: 0.6, out: 0.4, spread: 0.3 });
        if (b.t > 3.6) {
          // ลุกขึ้น: เล่นท่าล้มย้อนกลับ (ไม่วาร์ปจากนอนเป็นยืน)
          if (h.cur && h.curName === 'death' && h.cur.time > 0.1) { b.getL = h.cur.time / 1.7; h.cur.paused = false; h.cur.timeScale = -1.7; b.st = 'getup'; b.t = 0; }
          else { b.st = 'idle'; b.t = 0; h.play('idle', { loop: true, fade: 0.7, restart: true }); }
        }
        break;
      case 'getup':
        if (b.t >= b.getL * 0.9) { b.st = 'idle'; b.t = 0; h.play('idle', { loop: true, fade: 0.35, restart: true }); Phys.dust(f.pos, { n: 4, size: 1, out: 1.6, spread: f.radius * 0.6 }); }
        break;
      case 'rest':
        if (Math.random() < 0.08) Vfx.burst(f.pos.clone().setY(f.hero.height * 0.85), { n: 2, color: '#bfe9ff', speed: 1.5, size: 0.16 });
        if (b.t > (b.rk.restL || 3.4) * (b.rage ? 0.8 : 1)) { b.st = 'idle'; b.t = 0; h.play('idle', { loop: true, fade: 0.3 }); }
        break;
      case 'roar':
        if (b.t > 0.35 && !b.roared) {
          b.roared = true; S.shake = 0.5; Engine.flash('#ff2e63', 0.18); Sfx.play('mimpact', { at: f.pos, heavy: true });
          Vfx.ring(f.pos, { color: '#ff4f7a', radius: 7, dur: 0.6, k: 2 });
          Phys.dustRing(f.pos, f.radius, { n: 18, out: 7, size: 1.2 });
          Phys.rocks(f.pos, { n: 14, speed: 7, up: 5, size: 0.18, ring: f.radius });
          if (me.alive && me.pos.distanceTo(f.pos) < 7.5) { tmp.subVectors(me.pos, f.pos).setY(0).normalize(); me.kb.addScaledVector(tmp, 9); }
        }
        if (b.t > 1.7) { b.st = 'idle'; b.t = 0; h.play('idle', { loop: true, fade: 0.3 }); }
        break;
    }
    // เลือดต่ำ: คลั่ง (คำรามก่อน 1 ครั้ง) · ขั้นยากคลั่งเร็วกว่า
    if (!b.rage && f.hp < f.maxHp * b.rk.rageAt) { b.rage = true; b.roarQ = true; h.setRim('#ff3355', 0.9); }
  }

  function startRoar(S, b) {
    b.st = 'roar'; b.t = 0; b.roared = false;
    const h = b.f.hero, rc = ['roar', 'idle2', 'hit'].find(k => h.has(k));
    if (rc) h.play(rc, { restart: true, speed: 0.7, fade: 0.1 }); else { h.play('idle', { loop: true, speed: 2.2, fade: 0.1 }); h.flinch(-1.2); }
    label(b, b.def.th + ' คลั่งแล้ว!', 'crit');
    Sfx.play('mvoice', { mon: b.def.id, kind: 'roar', at: b.f.pos });
  }

  function beginAct(S, b) {
    const f = b.f, m = b.mv, kit = K(), p = P();
    b.st = 'act'; b.t = 0;
    if (m.kind !== 'hop') b.nAct++;
    b.cds[m.id] = m.cd || 0;
    if (m.kind === 'hop') {
      // กระโดดถอยหลังออกจากผู้เล่น หน้ายังหันหาผู้เล่น
      const back = kit.fwd(f).multiplyScalar(-m.dist), to = f.pos.clone().add(back).setY(0);
      const R = S.R - f.radius, rr = Math.hypot(to.x, to.z); if (rr > R) { to.x *= R / rr; to.z *= R / rr; }
      b.leap = { from: f.pos.clone(), to, t: 0, L: m.air };
      f.hero.play('jump', { restart: true, speed: f.hero.clipDur('jump') / m.air * 0.9, fade: 0.06 });
      Phys.dust(f.pos, { n: 5, size: 1, out: 1.8, spread: f.radius * 0.6 }); Sfx.play('mswing', { at: f.pos });
      return;
    }
    actSound(b, m);
    if (m.kind === 'hit') { b.tele.forEach(T => { T.set(1); strike(S, b, m, T); T.kill(); }); b.tele = []; b.actL = 0.12; }
    else if (m.kind === 'spin') {
      b.spin = { t: 0, L: m.spinT || 0.8, n: m.ticks || 3, done: 0, y0: f.yaw, dir: m.dir || (Math.random() < 0.5 ? -1 : 1) };
      f.hero.play(m.clip, { restart: true, loop: !!m.loopClip, speed: m.clipSpeed || f.hero.clipDur(m.clip) / (m.spinT || 0.8), fade: 0.06 });
    }
    else if (m.kind === 'dash') {
      const dir = kit.fwd(f);
      b.dash = { dir, left: m.len, from: f.pos.clone(), hitDone: false };
      f.hero.play(m.clip, { loop: true, speed: 1.5, fade: 0.08 });
      b.tele.forEach(T => T.kill()); b.tele = [];
    } else if (m.kind === 'leap') {
      const T = b.tele[0], to = T.center().clone().setY(0);
      tmp.subVectors(to, f.pos).setY(0); const dl = tmp.length();
      if (dl > f.radius * 0.4) to.addScaledVector(tmp.normalize(), -Math.min(dl, f.radius * 0.4)); // ตกให้ตัวอยู่กลางวง
      b.leap = { from: f.pos.clone(), to, t: 0, L: m.air };
      f.yaw = kit.yawTo(f.pos, to);
      f.hero.play(m.clip === 'jump' ? 'jump' : 'run', { restart: true, speed: m.clip === 'jump' ? 0.33 / m.air : 1.6, fade: 0.06 });
      Phys.dust(f.pos, { n: 6, size: 1.1, out: 2, spread: f.radius * 0.6 });
    } else if (m.kind === 'proj') {
      b.tele.forEach((T, i) => throwBall(S, b, m, T, T.delay || 0)); b.tele = [];
      b.actL = 0.25;
    } else if (m.kind === 'zone') {
      b.tele.forEach(T => sporeZone(S, b, m, T)); b.tele = [];
      b.actL = 0.3;
    }
    // ตั้งจำนวนท่าชุดครั้งเดียวตอนเริ่มชุด (เดิมตั้งซ้ำทุกครั้งที่ออกท่า ทำให้ตอนคลั่งตีวนไม่หยุด)
    if (!b.chained) {
      const n = (m.chainN || 0) + (m.chainRage ? (b.rk.chain || 0) + (b.rage ? m.chainRage : 0) : 0);
      if (n > 0) b.chain = Math.max(b.chain, n);
    }
  }
  /* เสียงตอนออกท่าจริง (เสียงกระแทกอยู่ใน strike) */
  function actSound(b, m) {
    const f = b.f, at = f.pos, mon = b.def.id;
    if (m.id === 'bite' || (mon === 'wolf' && m.kind !== 'hit')) Sfx.play('mvoice', { mon, kind: 'bite', at });
    if (m.kind === 'hit') { if (m.fx === 'fireRing') Sfx.play('firecast', { at }); else Sfx.play('mswing', { at }); }
    else if (m.kind === 'dash') { Sfx.play('charge', { at }); if (mon !== 'wolf') Sfx.play('mvoice', { mon, kind: 'roar', at, vol: 0.6 }); }
    else if (m.kind === 'leap') Sfx.play('mswing', { at });
    else if (m.kind === 'proj') Sfx.play(m.ball === 'fire' ? 'firecast' : 'throw', { at });
    else if (m.kind === 'zone') Sfx.play('mswing', { at });
  }
  /* ฝีเท้าตามระยะทางที่เดินจริง · มังกรบิน: เสียงกระพือปีกเป็นจังหวะ */
  function stepSound(b, dt) {
    const f = b.f, h = f.hero.height;
    if (!b.lp) b.lp = f.pos.clone();
    const mv = Math.hypot(f.pos.x - b.lp.x, f.pos.z - b.lp.z); b.lp.copy(f.pos);
    if (b.def.id === 'dragon' || f.hero.def.fly) {
      b.wingT = (b.wingT || 0) - dt * (b.st === 'act' ? 2.2 : 1);
      if (b.wingT <= 0 && b.st !== 'down') { b.wingT = 0.72; Sfx.play('wing', { at: f.pos }); }
      return;
    }
    if (f.pos.y > 0.15 || mv > 2) return;
    b.stepD = (b.stepD || 0) + mv;
    const sv = b.def.stepVol != null ? b.def.stepVol : b.def.id === 'wolf' ? 0.55 : 1;
    if (b.stepD > h * 0.55) { b.stepD = 0; if (sv > 0) Sfx.play('mstep', { at: f.pos, size: h, vol: sv, gap: 0 }); }
  }
  function endAct(S, b) {
    const m = b.mv;
    b.st = 'rec'; b.t = 0; b.recL = (m.rec || 0.6) * (b.rage ? 0.7 : 0.92);
    b.dash = null; b.leap = null;
  }

  /* ---------- โหมดเกม ---------- */
  H.mode = function (o) {
    const def = H.get(o.monster) || H.LIST[0];
    let b = null, faints = 0, respawn = 0;
    const m = {
      id: 'hunt', time: 480, intro: 'HUNT!', R: 22, camDist: 8.8, camH: 3.9, lookMix: 0.5,
      crystals: true, crystalEvery: 24, firstCrystal: 16, quizTime: 20,
      async setup(S) {
        TELES.forEach(T => { T.kill(); T.tick(1); }); TELES = [];
        await Monsters.load(def.id);
        b = makeBoss(S, def, o);
        m.boss = b.f;
        b.f.pos.set(0, 0, -7); b.f.yaw = 0;
        S.player.pos.set(0, 0, 8); S.player.yaw = Math.PI;
      },
      onDeath(f) {
        if (f.isPlayer) { faints++; respawn = 3; if (faints < 3) Vfx.banner('หมดสติ ' + faints + '/3', 'lose'); }
        else if (f === m.boss) { b.zones.forEach(z => z.dead = true); }
      },
      onQuiz(right, f) { if (right && f.isPlayer) { K().heal(f, f.maxHp * 0.3); } },
      tick(dt) {
        const p = S().player;
        if (!p.alive && faints < 3 && !S().over) {
          respawn -= dt;
          if (respawn <= 0) {
            // ฟื้นที่ขอบสนามฝั่งตรงข้ามบอส
            const bp = m.boss.pos, a = Math.atan2(bp.x, bp.z) + Math.PI;
            p.alive = true; p.hp = p.maxHp; p.lagHp = p.maxHp; p.state = 'idle'; p.iframe = 2; p.kb.set(0, 0, 0);
            p.pos.set(Math.sin(a) * 15, 0, Math.cos(a) * 15); p.yaw = a + Math.PI;
            p.hero.setExpr(null); Vfx.pillar(p.pos, { color: '#38e8ff' }); Vfx.num(K().chest(p), 'กลับมาสู้!', 'heal');
          }
        }
      },
      hudFoe() { const f = m.boss; return f ? { name: def.th + (b && b.rage ? ' · คลั่ง' : ''), hp: f.hp, maxHp: f.maxHp, lagHp: f.lagHp, ult: 0 } : null; },
      hudSub() {
        if (!b) return '';
        const st = b.st === 'down' ? 'ล้มอยู่! โจมตีแรงขึ้น' : b.st === 'rest' ? 'หอบเหนื่อย บุกเลย' : b.st === 'stag' ? 'เซ' : '';
        return 'หมดสติ ' + faints + '/3' + (st ? ' · ' + st : '');
      },
      timerText() { const t = Math.max(0, Math.ceil(S().time)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); },
      camTarget() { return m.boss; },
      /* บอททดสอบ: อยู่ในวงเตือนไหม เหลือเวลาเท่าไร หนีทางไหน */
      aiDanger(f) {
        if (!b) return null;
        let best = null;
        b.tele.forEach(T => {
          if (T.dead || !T.hit(f.pos, f.radius + 0.6)) return;
          const left = b.st === 'wind' ? Math.max(0, b.wind - b.t) : 0.2;
          if (!best || left < best.t) best = { t: left, out: T.out(f.pos) };
        });
        if (!best && b.st === 'act' && b.dash) { tmp.subVectors(f.pos, b.f.pos).setY(0); const ahead = tmp.dot(b.dash.dir); const side = Math.abs(tmp.x * b.dash.dir.z - tmp.z * b.dash.dir.x); if (ahead > 0 && ahead < 6 && side < b.f.radius + 1) best = { t: 0.1, out: V().set(b.dash.dir.z, 0, -b.dash.dir.x).multiplyScalar(tmp.x * b.dash.dir.z - tmp.z * b.dash.dir.x >= 0 ? 1 : -1) }; }
        return best;
      },
      check() {
        const s = S();
        if (m.boss && !m.boss.alive) return { win: true, banner: 'ล่าสำเร็จ!', hunt: def.id, faints, huntSecs: Math.round(480 - s.time) };
        if (faints >= 3) return { win: false, banner: 'ภารกิจล้มเหลว', hunt: def.id, faints, hpLeft: m.boss ? m.boss.hp / m.boss.maxHp : 1 };
        if (s.time <= 0) return { win: false, banner: 'หมดเวลา', hunt: def.id, faints, hpLeft: m.boss.hp / m.boss.maxHp };
        return null;
      },
      dispose() { TELES.forEach(T => { T.kill(); T.tick(1); }); TELES = []; if (b) { b.tele = []; b.zones.forEach(z => z.dead = true); } }
    };
    const S = () => Battle.state();
    return m;
  };

  /* เครื่องมือสำหรับโหมดปาร์ตี้ (63-party.js): สร้างบอสจำลองบนเครื่องลูกทีม แล้วเล่นท่าตามที่เครื่องหัวหน้าห้องส่งมา */
  H.kit = { MOVES, ZONES, makeBoss, makeTele, strike, throwBall, sporeZone, label, actSound, stepSound, teles: () => TELES, tickTeles(dt) { TELES = TELES.filter(T => T.tick(dt)); }, clearTeles() { TELES.forEach(T => { T.kill(); T.tick(1); }); TELES = []; } };

  /* ---------- สถิติในเครื่อง: ล่าสำเร็จกี่ครั้ง เวลาดีที่สุด ---------- */
  H.records = function () { try { return JSON.parse(localStorage.getItem('arena_hunt') || '{}'); } catch (e) { return {}; } };
  H.save = function (id, secs) {
    const r = H.records(); const x = r[id] || { wins: 0, best: 0 };
    x.wins++; if (!x.best || secs < x.best) x.best = secs; r[id] = x;
    try { localStorage.setItem('arena_hunt', JSON.stringify(r)); } catch (e) { }
    return x;
  };
  /* ตัวถัดไปปลดล็อกเมื่อล่าตัวก่อนหน้าสำเร็จ */
  H.unlocked = function (id) {
    const i = H.LIST.findIndex(m => m.id === id); if (i <= 0) return true;
    return !!(H.records()[H.LIST[i - 1].id] || {}).wins;
  };
  return H;
})();
Battle.modes.hunt = (o) => Hunt.mode(o);

/* ---- 63-bosses.js ---- */
/* ===== บอสโหมดล่าเพิ่มเติม 10 ตัว (7 ธ.ค. 2569) · โมเดล Quaternius CC0 (Animated Dinosaur / Easy Enemy / Animated Mech / Ultimate Monsters)
   + KayKit Skeletons (CC0) · ชื่อ ท่า และสีคิดขึ้นเอง
   rank 2 = ขั้นยาก (5 ตัว) · rank 3 = ขั้นโหด (5 ตัว) · ความยากตามขั้นอยู่ใน Hunt.RANKS (62-hunt.js)
   ท่าใช้ระบบเดียวกับบอสเดิม: hit / leap / dash / proj / zone + spin (หมุนกวาด) + combo (ท่าชุดสลับท่า) ===== */
(() => {
  const D = Monsters.DEFS;
  const pre = (p) => (n) => p + n;
  const SP = pre('SpiderArmature|Spider_'), SN = pre('SnakeArmature|Snake_'), CA = pre('CharacterArmature|');
  const DINO = (n) => { const A = pre('Armature|' + n + '_'); return { idle: A('Idle'), walk: A('Walk'), run: A('Run'), attack: A('Attack'), jump: A('Jump'), death: A('Death') }; };
  const MECH = { idle: 'Idle', walk: 'Walk', run: 'Run', hit: 'HitRecieve_1', hit2: 'HitRecieve_2', death: 'Death', jump: 'Jump', punch: 'Punch', kick: 'Kick', shoot: 'Shoot', slash: 'SwordSlash' };

  /* ---------- โมเดล ---------- */
  Object.assign(D, {
    spider: { file: 'Spider', h: 1.8, rim: '#ffc0d0', center: true, runIsWalk: true, stepVol: 0.45,
      clips: { idle: SP('Idle'), walk: SP('Walk'), run: SP('Walk'), attack: SP('Attack'), jump: SP('Jump'), death: SP('Death') },
      tint: { Material: '#3a3552', 'Material.001': '#ff2e63' }, glow: { 'Material.001': '#c0103a' } },
    raptor: { file: 'Velociraptor', h: 2.4, rim: '#bff6ff', center: true, stepVol: 0.6,
      clips: DINO('Velociraptor'),
      tint: { LightBrown: '#8fc4e8', Brown: '#2f5f8f', Black: '#14182a' } },
    snake: { file: 'Snake_angry', h: 4.0, rim: '#d8ffd0', center: true, stepVol: 0, runIsWalk: true,
      clips: { idle: SN('Idle'), walk: SN('Walk'), run: SN('Walk'), attack: SN('Attack'), jump: SN('Jump') },
      tint: { DarkGreen: '#2f9a5a', LightGreen: '#b8ecb0', Red: '#e8475f', Teeth: '#fff3e0', Purple: '#5a2f7a', Yellow: '#ffd34f', DarkRed: '#8a1f2e' } },
    orc: { file: 'Orc', h: 3.7, rim: '#e8ffc8',
      clips: { idle: CA('Idle'), walk: CA('Walk'), run: CA('Run'), hit: CA('HitReact'), death: CA('Death'), jump: CA('Jump'), punch: CA('Punch'), swing: CA('Weapon') },
      tint: { Orc_Main: '#7fae3a', Orc_Secondary: '#3f7a3a', Orc_Hair: '#2f7fd1', Gold: '#ffc93a' } },
    stego: { file: 'Stegosaurus', h: 3.3, rim: '#ffe6b8', center: true,
      clips: DINO('Stegosaurus'),
      tint: { LightBrown: '#ecdcb0', DarkBrown: '#5f8f45', Brown: '#e8603a' } },
    skel: { file: 'Skeleton_Warrior', h: 3.8, rim: '#e0d0ff', map: true,
      clips: { idle: 'Idle_Combat', idle2: 'Taunt', roar: 'Taunt', walk: 'Walking_A', run: 'Running_A', hit: 'Hit_A', hit2: 'Hit_B', death: 'Death_A',
        chop: '1H_Melee_Attack_Chop', slice: '1H_Melee_Attack_Slice_Diagonal', stab: '1H_Melee_Attack_Stab', chop2: '2H_Melee_Attack_Chop', spin: '2H_Melee_Attack_Spin',
        cast: 'Spellcast_Shoot', raise: 'Spellcast_Raise', awaken: 'Skeletons_Awaken_Floor' },
      glow: { Glow: '#b48cff' }, weapon: { id: 'Claymore', forge: 0, scale: 3.0, rot: [Math.PI, 0, 0] } },
    trice: { file: 'Triceratops', h: 3.0, rim: '#fff0c8', center: true,
      clips: DINO('Triceratops'),
      tint: { LightBrown: '#f2e6c8', Purple: '#5a4fb0', Brown: '#c98a3a' } },
    leela: { file: 'Leela', h: 4.6, rim: '#ffd6f0', map: true, clips: MECH },
    titan: { file: 'Stan', h: 5.2, rim: '#c8f0ff', map: true, clips: MECH },
    trex: { file: 'Trex', h: 4.6, rim: '#ffe0a0', center: true,
      clips: DINO('TRex'),
      tint: { LightYellow: '#e8cf8a', LightGreen: '#9aae5a', Green: '#4f6f3a', Black: '#1a1a1a', Red: '#c8323c' } }
  });

  /* ---------- รายชื่อในหน้าเลือกบอส (ต่อจาก 5 ตัวเดิม ปลดล็อกทีละตัว) ---------- */
  Hunt.LIST.push(
    { id: 'spider', th: 'แมงมุมพิษไซเบอร์', rank: 2, star: 1, theme: 'IT', hpK: 136, pow: 0.86, radius: 1.9, walk: 3.4, run: 8.5, turn: 4.0, color: '#ff2e63',
      desc: 'ยิงใยให้เดินช้า พ่นพิษเป็นชุด กระโดดตะครุบ อย่ายืนในวงใยนาน' },
    { id: 'raptor', th: 'แร็พเตอร์สายฟ้า', rank: 2, star: 2, theme: 'CS', hpK: 165, pow: 1.3, radius: 1.3, walk: 3.8, run: 10, turn: 5.0, color: '#38e8ff',
      desc: 'เร็วที่สุด ข่วนสามจังหวะติดกัน พุ่งสายฟ้าไกล หลบให้ครบทุกจังหวะ' },
    { id: 'snake', th: 'พญางูมรกต', rank: 2, star: 3, theme: 'MATH', hpK: 140, pow: 0.84, radius: 1.25, walk: 2.8, run: 6.5, turn: 3.6, color: '#5dff7a',
      desc: 'ฉกพุ่งไกลเป็นแนวยาว พ่นกรด บ่อพิษค้างบนพื้น ตอนคลั่งพ่นฝนพิษ' },
    { id: 'orc', th: 'ขุนศึกออร์คหมัดเหล็ก', rank: 2, star: 4, theme: 'GEN', hpK: 178, pow: 1.2, radius: 1.45, walk: 2.8, run: 6.5, turn: 3.2, color: '#8fd14f',
      desc: 'ฟันกระบองสองจังหวะ คำรามผลักกระเด็น ตอนคลั่งหมุนกระบองไล่ตาม' },
    { id: 'stego', th: 'สเตโกหนามผา', rank: 2, star: 5, theme: 'DT', hpK: 188, pow: 1.24, radius: 1.9, walk: 2.3, run: 6.5, turn: 2.4, color: '#ffab2e',
      desc: 'หางหนามฟาดทั้งข้างหลังและรอบตัว พุ่งชนไกล หินร่วงจากการกระทืบ' },
    { id: 'skel', th: 'อัศวินกระดูกทมิฬ', rank: 3, star: 1, theme: 'RAID', hpK: 140, pow: 0.8, radius: 1.3, walk: 2.7, run: 7, turn: 3.8, color: '#a77bff',
      desc: 'ลุกจากพื้นมาฟันสามจังหวะ แทงทะลวงยาว หมุนดาบพายุ วงสาปมืดบนพื้น' },
    { id: 'trice', th: 'ไทรเซราท็อปส์เขาเหล็ก', rank: 3, star: 2, theme: 'DT', hpK: 168, pow: 1.1, radius: 1.9, walk: 2.4, run: 8, turn: 2.4, color: '#ffd34f',
      desc: 'พุ่งชนสามรอบติดกัน ขวิดแรงมาก กระทืบหนามผุด ดูวงแดงแต่ละรอบให้ดี' },
    { id: 'leela', th: 'หุ่นรบเลล่า', rank: 3, star: 3, theme: 'CS', hpK: 162, pow: 1.1, radius: 1.4, walk: 3.0, run: 8, turn: 3.8, color: '#ff4fb8',
      desc: 'ดาบพลาสมา เลเซอร์ยิงเป็นแนวยาว มิสไซล์ตกเป็นชุด บูสต์กระโดดถึงตัว' },
    { id: 'titan', th: 'ไททันเหล็กกล้า', rank: 3, star: 4, theme: 'GEN', hpK: 178, pow: 1.08, radius: 1.9, walk: 2.2, run: 5.2, turn: 2.2, color: '#4fc3ff',
      desc: 'หุ่นยักษ์ ทุบเหล็กหนามผุด จรวดถล่ม ลำแสงยาวทั้งสนาม ตอนคลั่งปล่อยไฟฟ้ารอบตัว' },
    { id: 'trex', th: 'ทีเร็กซ์ราชันย์', rank: 3, star: 5, theme: 'RAID', hpK: 176, pow: 1.04, radius: 2.1, walk: 2.8, run: 9, turn: 2.4, color: '#ff5a1f',
      desc: 'บอสสุดท้าย งับขย้ำ ฟาดหางรอบตัว คำรามผลักกระเด็น ตอนคลั่งเรียกอุกกาบาต' }
  );

  /* ---------- ท่าของแต่ละตัว (รูปแบบเดียวกับ MOVES ใน 62-hunt.js) ---------- */
  Object.assign(Hunt.MOVES, {
    spider: [
      { id: 'fang', th: 'เขี้ยวพิษ!', kind: 'hit', clip: 'attack', hitF: 0.45, shape: 'cone', r: 3.4, a: 0.75, wind: 0.5, rec: 0.55, dmg: 1.25, maxD: 3.2, w: 3, chainRage: 1 },
      { id: 'pounce', th: 'กระโดดตะครุบ!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 2.6, wind: 0.7, air: 0.6, h: 3.2, rec: 0.6, dmg: 1.6, heavy: true, minD: 4.5, maxD: 13, cd: 4, w: 2.2, fx: 'crack' },
      { id: 'web', th: 'ยิงใยเหนียว!', kind: 'zone', zfx: 'web', clip: 'attack', hitF: 0.45, shape: 'circle', at: 'target', r: 2.7, n: 2, nRage: 3, wind: 0.85, rec: 0.6, life: 6, tick: 0.15, maxD: 15, cd: 8, w: 1.8 },
      { id: 'venom', th: 'พ่นพิษ!', kind: 'proj', ball: 'venom', clip: 'attack', hitF: 0.45, shape: 'circle', at: 'target', r: 2.1, n: 2, nRage: 3, wind: 0.8, fly: 0.75, rec: 0.6, dmg: 1.2, minD: 4, maxD: 17, cd: 5, w: 1.8 },
      { id: 'skitter', th: 'วิ่งพุ่งชน!', kind: 'dash', clip: 'run', shape: 'rect', len: 12, w2: 3.2, wind: 0.7, spd: 18, rec: 0.6, dmg: 1.4, kb: 8, minD: 3, maxD: 12, cd: 4, w: 1.4, rage: true }
    ],
    raptor: [
      { id: 'claw', th: 'กรงเล็บสามจังหวะ!', kind: 'hit', clip: 'attack', hitF: 0.5, shape: 'cone', r: 3.1, a: 0.85, wind: 0.45, rec: 0.45, dmg: 1.2, maxD: 3.0, w: 3, chainN: 2 },
      { id: 'pounce', th: 'กระโจนจู่โจม!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 2.2, wind: 0.6, air: 0.5, h: 2.8, rec: 0.55, dmg: 1.5, heavy: true, minD: 4, maxD: 14, cd: 3.5, w: 2.4 },
      { id: 'bolt', th: 'พุ่งสายฟ้า!', kind: 'dash', clip: 'run', shape: 'rect', len: 13, w2: 2.1, wind: 0.6, spd: 26, rec: 0.5, dmg: 1.35, kb: 9, minD: 3.5, maxD: 13, cd: 3, w: 2, fx: 'spark', chainRage: 1 },
      { id: 'tail', th: 'สะบัดหาง!', kind: 'spin', clip: 'run', loopClip: true, clipSpeed: 2, shape: 'circle', at: 'self', r: 3.3, wind: 0.55, spinT: 0.55, ticks: 1, rec: 0.5, dmg: 1.2, kb: 8, maxD: 3.2, cd: 5, w: 1.4 }
    ],
    snake: [
      { id: 'strike', th: 'ฉกพุ่ง!', kind: 'hit', clip: 'attack', hitF: 0.5, shape: 'rect', len: 6.5, w2: 2.0, wind: 0.6, rec: 0.65, dmg: 1.1, maxD: 6, w: 3, chainRage: 1 },
      { id: 'spit', th: 'พ่นกรด!', kind: 'proj', ball: 'venom', clip: 'attack', hitF: 0.5, shape: 'circle', at: 'target', r: 2.3, n: 1, nRage: 3, wind: 0.75, fly: 0.8, rec: 0.6, dmg: 1.3, minD: 5, maxD: 18, cd: 4.5, w: 2 },
      { id: 'acid', th: 'บ่อกรดพิษ!', kind: 'zone', zfx: 'venom', clip: 'attack', hitF: 0.5, shape: 'circle', at: 'target', r: 2.9, n: 2, nRage: 3, wind: 0.9, rec: 0.7, life: 6, tick: 0.24, maxD: 16, cd: 8, w: 1.6 },
      { id: 'coil', th: 'ฟาดหางรอบตัว!', kind: 'spin', clip: 'walk', loopClip: true, clipSpeed: 2.5, shape: 'circle', at: 'self', r: 4.2, wind: 0.8, spinT: 0.7, ticks: 2, rec: 0.7, dmg: 1.5, heavy: true, kb: 10, maxD: 4, cd: 5, w: 2 },
      { id: 'rain', th: 'ฝนพิษ!', kind: 'proj', ball: 'venom', clip: 'jump', hitF: 0.5, shape: 'circle', at: 'target', r: 2.0, n: 5, wind: 1.0, fly: 0.9, gap: 0.12, rec: 0.8, dmg: 1.1, maxD: 22, cd: 9, w: 2, rage: true, sky: true }
    ],
    orc: [
      { id: 'chop', th: 'ฟันกระบองสองจังหวะ!', kind: 'hit', clip: 'swing', hitF: 0.5, shape: 'cone', r: 3.8, a: 0.95, wind: 0.6, rec: 0.6, dmg: 1.35, maxD: 3.6, w: 3, chainN: 1, chainRage: 1 },
      { id: 'punch', th: 'หมัดเหล็ก!', kind: 'hit', clip: 'punch', hitF: 0.45, shape: 'cone', r: 3.0, a: 0.6, wind: 0.42, rec: 0.45, dmg: 1.1, maxD: 2.9, w: 2 },
      { id: 'slam', th: 'กระโดดทุบพื้น!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 3.3, wind: 0.8, air: 0.75, h: 3.8, rec: 0.8, dmg: 1.9, heavy: true, kb: 9, minD: 4, maxD: 13, cd: 5, w: 2, fx: 'crack' },
      { id: 'warcry', th: 'คำรามศึก!', kind: 'hit', clip: 'punch', hitF: 0.5, shape: 'circle', at: 'self', r: 5.2, wind: 0.85, rec: 0.7, dmg: 0.8, kb: 13, maxD: 5, cd: 9, w: 1.4, fx: 'roar' },
      { id: 'whirl', th: 'หมุนกระบองพายุ!', kind: 'spin', clip: 'swing', shape: 'circle', at: 'self', r: 3.9, wind: 0.7, spinT: 1.0, turns: 2, ticks: 4, rec: 0.8, dmg: 2.0, kb: 7, maxD: 3.8, cd: 6, w: 2, rage: true, drift: 2.0 }
    ],
    stego: [
      { id: 'tail', th: 'ฟาดหางหนาม!', kind: 'hit', clip: 'attack', hitF: 0.55, shape: 'cone', rear: true, r: 5.2, a: 1.0, wind: 0.6, rec: 0.7, dmg: 1.7, heavy: true, kb: 11, maxD: 5.2, w: 0, behind: 9 },
      { id: 'sweep', th: 'กวาดหางรอบตัว!', kind: 'spin', clip: 'walk', loopClip: true, clipSpeed: 3, shape: 'circle', at: 'self', r: 5.0, wind: 0.8, spinT: 0.75, ticks: 1, rec: 0.8, dmg: 1.8, heavy: true, kb: 11, maxD: 4.8, cd: 5, w: 2.6 },
      { id: 'spikes', th: 'หนามผาผุดรอบตัว!', kind: 'hit', clip: 'jump', hitF: 0.6, shape: 'circle', at: 'self', r: 4.6, wind: 0.95, rec: 0.8, dmg: 1.5, heavy: true, maxD: 4.5, cd: 6, w: 2, fx: 'spikes' },
      { id: 'charge', th: 'พุ่งชนหัวเกราะ!', kind: 'dash', clip: 'run', shape: 'rect', len: 14, w2: 2.9, wind: 1.0, spd: 14, rec: 0.8, dmg: 1.8, heavy: true, kb: 11, minD: 4, maxD: 15, cd: 4, w: 2.4, fx: 'furrow' },
      { id: 'rockfall', th: 'กระทืบหินร่วง!', kind: 'proj', ball: 'rock', clip: 'jump', hitF: 0.6, shape: 'circle', at: 'target', r: 2.4, n: 3, nRage: 5, wind: 0.9, fly: 0.85, rec: 0.7, dmg: 1.5, heavy: true, minD: 3, maxD: 18, cd: 6, w: 1.6, sky: true }
    ],
    skel: [
      { id: 'combo', th: 'ฟันสามจังหวะ!', kind: 'hit', clip: 'slice', hitF: 0.45, shape: 'cone', r: 3.6, a: 1.0, wind: 0.55, rec: 0.5, dmg: 0.85, maxD: 3.4, w: 3, chainN: 2,
        combo: [{}, { clip: 'chop', hitF: 0.5 }, { clip: 'chop2', hitF: 0.55, dmg: 1.5, heavy: true, kb: 9, shape: 'rect', len: 5.2, w2: 2.0 }] },
      { id: 'stab', th: 'แทงทะลวง!', kind: 'hit', clip: 'stab', hitF: 0.5, shape: 'rect', len: 6.5, w2: 1.6, wind: 0.55, rec: 0.55, dmg: 1.5, maxD: 6, cd: 3, w: 2 },
      { id: 'spin', th: 'ดาบพายุหมุน!', kind: 'spin', clip: 'spin', shape: 'circle', at: 'self', r: 3.9, wind: 0.75, spinT: 1.0, turns: 2, ticks: 3, rec: 0.8, dmg: 1.6, kb: 8, maxD: 3.8, cd: 6, w: 2, drift: 2.4 },
      { id: 'curse', th: 'วงสาปมืด!', kind: 'zone', zfx: 'curse', clip: 'cast', hitF: 0.5, shape: 'circle', at: 'target', r: 2.6, n: 2, nRage: 4, wind: 0.9, rec: 0.6, life: 5, tick: 0.2, maxD: 16, cd: 8, w: 1.6 },
      { id: 'bones', th: 'ลูกไฟวิญญาณ!', kind: 'proj', ball: 'bone', clip: 'cast', hitF: 0.5, shape: 'circle', at: 'target', r: 2.1, n: 3, nRage: 5, wind: 0.8, fly: 0.8, rec: 0.6, dmg: 1.05, minD: 5, maxD: 18, cd: 4.5, w: 1.8 }
    ],
    trice: [
      { id: 'gore', th: 'ขวิดเขาสามเขา!', kind: 'hit', clip: 'attack', hitF: 0.5, shape: 'cone', r: 3.9, a: 0.7, wind: 0.6, rec: 0.65, dmg: 1.7, heavy: true, kb: 11, maxD: 3.6, w: 3, chainRage: 1 },
      { id: 'rampage', th: 'พุ่งชนสามรอบ!', kind: 'dash', clip: 'run', shape: 'rect', len: 15, w2: 3.0, wind: 1.0, spd: 17, rec: 0.6, dmg: 1.55, heavy: true, kb: 12, minD: 4, maxD: 16, cd: 8, w: 2.6, fx: 'furrow', chainN: 2 },
      { id: 'stomp', th: 'กระทืบแผ่นดิน!', kind: 'hit', clip: 'jump', hitF: 0.6, shape: 'circle', at: 'self', r: 4.6, wind: 0.9, rec: 0.8, dmg: 1.5, heavy: true, maxD: 4.5, cd: 6, w: 2, fx: 'spikes' },
      { id: 'toss', th: 'ตักหินปา!', kind: 'proj', ball: 'rock', clip: 'attack', hitF: 0.5, shape: 'circle', at: 'target', r: 2.4, n: 2, nRage: 3, wind: 0.85, fly: 0.85, rec: 0.7, dmg: 1.6, heavy: true, minD: 5, maxD: 18, cd: 5, w: 1.6, sock: 'head' },
      { id: 'quake', th: 'กระโดดถล่ม!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 3.6, wind: 0.9, air: 0.8, h: 3.4, rec: 0.9, dmg: 2.0, heavy: true, kb: 10, minD: 4, maxD: 13, cd: 6, w: 1.6, fx: 'crack', rage: true }
    ],
    leela: [
      { id: 'blade', th: 'ดาบพลาสมาสองจังหวะ!', kind: 'hit', clip: 'slash', hitF: 0.5, shape: 'cone', r: 3.9, a: 1.05, wind: 0.5, rec: 0.5, dmg: 1.25, maxD: 3.6, w: 3, chainN: 1,
        combo: [{}, { clip: 'kick', hitF: 0.5, a: 1.4, r: 3.4, kb: 9 }] },
      { id: 'laser', th: 'เลเซอร์!', kind: 'hit', clip: 'shoot', hitF: 0.6, shape: 'rect', len: 16, w2: 1.7, wind: 0.9, rec: 0.6, dmg: 1.7, minD: 3, maxD: 16, cd: 4, w: 2.2, fx: 'laser', color: '#ff4fb8', dark: '#7a0f4a' },
      { id: 'missile', th: 'มิสไซล์ไล่ล่า!', kind: 'proj', ball: 'missile', clip: 'shoot', hitF: 0.6, shape: 'circle', at: 'target', r: 2.0, n: 3, nRage: 5, gap: 0.12, wind: 0.9, fly: 0.75, rec: 0.6, dmg: 1.1, minD: 4, maxD: 19, cd: 6, w: 1.8 },
      { id: 'boost', th: 'บูสต์กระแทก!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 2.8, wind: 0.6, air: 0.55, h: 3.2, rec: 0.6, dmg: 1.6, heavy: true, kb: 9, minD: 4, maxD: 14, cd: 4, w: 1.8, fx: 'crack' },
      { id: 'shock', th: 'คลื่นไฟฟ้า!', kind: 'hit', clip: 'punch', hitF: 0.6, shape: 'circle', at: 'self', r: 5.2, wind: 1.0, rec: 0.8, dmg: 1.5, kb: 10, maxD: 5, cd: 8, w: 1.5, fx: 'shock', rage: true }
    ],
    titan: [
      { id: 'smash', th: 'ทุบเหล็ก!', kind: 'hit', clip: 'punch', hitF: 0.55, shape: 'rect', len: 6.2, w2: 2.4, wind: 0.75, rec: 0.8, dmg: 2.0, heavy: true, kb: 9, maxD: 5.6, w: 3, fx: 'spikesLine', chainRage: 1 },
      { id: 'sweep', th: 'กวาดแขนเหล็ก!', kind: 'hit', clip: 'slash', hitF: 0.5, shape: 'cone', r: 4.8, a: 1.5, wind: 0.65, rec: 0.65, dmg: 1.5, kb: 10, maxD: 4.5, w: 2 },
      { id: 'rockets', th: 'จรวดถล่ม!', kind: 'proj', ball: 'missile', clip: 'shoot', hitF: 0.6, shape: 'circle', at: 'target', r: 2.2, n: 4, nRage: 6, gap: 0.12, wind: 1.0, fly: 0.85, rec: 0.7, dmg: 1.15, minD: 4, maxD: 20, cd: 7, w: 2 },
      { id: 'beam', th: 'ลำแสงไททัน!', kind: 'hit', clip: 'shoot', hitF: 0.6, shape: 'rect', len: 18, w2: 2.4, wind: 1.05, rec: 0.8, dmg: 1.9, heavy: true, minD: 3, maxD: 18, cd: 5, w: 1.8, fx: 'laser', color: '#38e8ff', dark: '#0b3a8f' },
      { id: 'quake', th: 'กระโดดถล่มพื้น!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 4.0, wind: 0.9, air: 0.85, h: 4.2, rec: 0.9, dmg: 2.1, heavy: true, kb: 10, minD: 4, maxD: 14, cd: 6, w: 1.6, fx: 'spikes' },
      { id: 'overload', th: 'โอเวอร์โหลด!', kind: 'hit', clip: 'shoot', hitF: 0.6, shape: 'circle', at: 'self', r: 6.2, wind: 1.25, rec: 1.0, dmg: 2.1, heavy: true, kb: 12, maxD: 6, cd: 9, w: 2, fx: 'shock', rage: true }
    ],
    trex: [
      { id: 'bite', th: 'งับขย้ำ!', kind: 'hit', clip: 'attack', hitF: 0.5, shape: 'cone', r: 4.4, a: 0.75, wind: 0.55, rec: 0.6, dmg: 1.8, heavy: true, maxD: 4.2, w: 3, chainN: 1, chainRage: 1 },
      { id: 'tail', th: 'ฟาดหางยักษ์!', kind: 'spin', clip: 'walk', loopClip: true, clipSpeed: 3, shape: 'circle', at: 'self', r: 5.6, wind: 0.75, spinT: 0.7, ticks: 1, rec: 0.8, dmg: 1.9, heavy: true, kb: 12, maxD: 5.4, cd: 5, w: 2.2 },
      { id: 'charge', th: 'พุ่งขย้ำ!', kind: 'dash', clip: 'run', shape: 'rect', len: 16, w2: 3.2, wind: 0.95, spd: 18, rec: 0.75, dmg: 2.0, heavy: true, kb: 12, minD: 4, maxD: 17, cd: 4.5, w: 2.4, fx: 'furrow', chainRage: 1 },
      { id: 'roar', th: 'คำรามสะท้านพื้น!', kind: 'hit', clip: 'attack', hitF: 0.6, shape: 'circle', at: 'self', r: 7.0, wind: 1.0, rec: 0.9, dmg: 0.9, kb: 15, maxD: 6.5, cd: 10, w: 1.4, fx: 'roar' },
      { id: 'stomp', th: 'ย่ำแผ่นดิน!', kind: 'leap', clip: 'jump', shape: 'circle', at: 'target', r: 3.8, wind: 0.85, air: 0.8, h: 3.3, rec: 0.9, dmg: 2.1, heavy: true, kb: 10, minD: 4, maxD: 13, cd: 6, w: 1.6, fx: 'spikes' },
      { id: 'meteor', th: 'อุกกาบาตยุคดึกดำบรรพ์!', kind: 'proj', ball: 'fire', clip: 'attack', hitF: 0.6, shape: 'circle', at: 'target', r: 2.4, n: 5, gap: 0.16, wind: 1.1, fly: 1.0, rec: 0.9, dmg: 1.5, maxD: 22, cd: 10, w: 2.2, rage: true, sky: true }
    ]
  });
  /* ---------- บอสตัวใหญ่ น่าเกรงขาม (ผู้ใช้สั่ง 9 ธ.ค. 69): ขยายทุกตัว (รวมบอสชุดแรกใน 32-monsters.js) ทั้งรูปร่าง ระยะชน และระยะท่าที่ออกจากตัว ---------- */
  const BIG = 1.6, RAD = 1.38, RNG = 1.25;
  Object.values(D).forEach(d => { d.h = +(d.h * BIG).toFixed(2); });
  Hunt.LIST.forEach(m => { m.radius0 = m.radius; m.radius = +(m.radius * RAD).toFixed(2); });
  Object.keys(Hunt.MOVES).forEach(id => {
    const def = Hunt.LIST.find(x => x.id === id), grow = def ? def.radius - def.radius0 : 0.3;
    Hunt.MOVES[id].forEach(m => {
      if (m.at !== 'target' && m.r) m.r = +(m.r * RNG).toFixed(2);   // ท่าที่ออกจากตัวบอส: วงกว้างตามตัว
      if (m.w2) m.w2 = +(m.w2 * RNG).toFixed(2);
      if (m.maxD && (m.kind === 'hit' || m.kind === 'spin' || m.kind === 'combo')) m.maxD = +(m.maxD + grow).toFixed(2);
    });
  });
})();

/* ---- 63-party.js ---- */
/* ===== Party: เล่นกับเพื่อน 2 ถึง 20 เครื่อง (หัวหน้าห้องกำหนดจำนวนที่รับ)ในวง Wi-Fi เดียวกัน (ล่าบอสด้วยกัน หรือดวลกันเอง PvP ดูท้ายไฟล์)
   - เครื่องคุยกันตรงด้วย WebRTC DataChannel · เซิร์ฟเวอร์เกม (Apps Script) ใช้แค่ฝากข้อมูลเชื่อมต่อตอนเข้าห้อง (รหัสห้อง 4 หลัก)
   - ใช้ STUN สาธารณะอย่างเดียว ไม่มีเซิร์ฟเวอร์ส่งต่อ ถ้า Wi-Fi กันเครื่องคุยกันเองจะต่อไม่ได้ และบอกเป็นภาษาไทยว่าต้องทำอย่างไร
   - หัวหน้าห้อง (เครื่องที่สร้างห้อง) คุมบอสจริง: สมองบอส เลือกเป้า รวมดาเมจจากทุกคน ส่งสถานะบอสให้ทุกเครื่อง
   - เครื่องลูกทีมมีบอสจำลองที่ขยับตามหัวหน้าห้อง และตรวจเองว่าตัวเองโดนตีไหม (หลบทันบนจอตัวเอง = หลบได้)
   - เพื่อนแต่ละคนเป็นโมเดลฮีโร่จริงตามชุดที่แต่งไว้ (ร่างเงา) ขยับนุ่มตามข้อมูล 20 ครั้งต่อวินาที เล่นสกิลซ้ำบนจอเราให้เห็นเอฟเฟกต์
   - ส่งเฉพาะชื่อฮีโร่ ชุด เลเวล สกิล ไม่มีชื่อจริงของนักเรียน ===== */
const Party = (() => {
  const P = {};
  const K = () => Battle.kit, HK = () => Hunt.kit;
  const V = () => new THREE.Vector3();
  const now = () => performance.now();
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const esc = (s) => UI.esc(s);
  const r2 = (v) => Math.round(v * 100) / 100;
  const ICE = [{ urls: 'stun:stun.l.google.com:19302' }];
  const MAX = 20, CAP_DEF = 4, FIGHT_SECS = 480; // MAX = เพดานของระบบ · จำนวนที่รับจริงหัวหน้าห้องกำหนดเอง (n.cap) (18 ธ.ค. 69)
  const HP_T = [1, 1.8, 2.5, 3.2], STG_T = [1, 1.35, 1.7, 2.0];
  const hpMul = (c) => c <= 4 ? HP_T[Math.max(1, c) - 1] : r2(3.2 + 0.6 * (c - 4));   // เกิน 4 คน: บอสทนขึ้นอีกคนละ 0.6 เท่า
  const stgMul = (c) => c <= 4 ? STG_T[Math.max(1, c) - 1] : r2(Math.min(3.6, 2.0 + 0.1 * (c - 4)));
  const capOf = (v) => Math.max(2, Math.min(MAX, Math.round(+v) || CAP_DEF));
  const savedCap = () => { try { return capOf(localStorage.getItem('pty_cap')); } catch (e) { return CAP_DEF; } };
  const pumpIv = () => { const c = N ? N.members.size : 2; return c <= 4 ? 50 : c <= 8 ? 66 : c <= 12 ? 90 : 120; }; // คนมาก: ส่งตำแหน่งถี่น้อยลง เครื่องหัวหน้าห้องจะไม่ล้น
  const qText = () => { const a = QCustom.active(); return a ? 'คำถามที่กำหนดเอง ' + a.length + ' ข้อ' : 'คำถามจากบทเรียน'; };
  /* คนในสนามเกิน 6: แถบข้างจอโชว์ 5 คนที่ควรดูก่อน (เป้า › หมดสติ › พลังชีวิตน้อย) ที่เหลือดูหลอดพลังเหนือหัว */
  const hudPick = (all, first) => all.length <= 6 ? all : all.slice().sort((a, b) => (first(b) ? 1 : 0) - (first(a) ? 1 : 0) || (a.alive ? 1 : 0) - (b.alive ? 1 : 0)
    || Math.floor(a.hp / (a.maxHp || 1) * 5) - Math.floor(b.hp / (b.maxHp || 1) * 5) || (a.pid < b.pid ? -1 : 1)).slice(0, 5);
  /* เก็บเลเวลด้วยกัน: ไล่ด่านทีละตัว เริ่มจากตัวที่ล้มง่าย (พลังชีวิตราวหนึ่งในห้าของตอนล่าบอส) แล้วแกร่งขึ้นทุกด่าน
     เวลาและจำนวนครั้งที่หมดสตินับรวมทั้งรอบ · EXP ต่อด่าน/ต่อข้อ/เพดาน อยู่ใน catalog.json "grind" (เซิร์ฟเวอร์ใช้ชุดเดียวกัน) */
  const GR = () => Catalog.grind || { secs: 360, stageBase: 14, stageStep: 3, quiz: 8, runMax: 320, dayMax: 400 };
  const grMon = (f) => Hunt.LIST[(f - 1) % Hunt.LIST.length];
  const grHp = (f) => Math.min(1, 0.22 + 0.025 * (f - 1)); // บอทเล่นคนเดียวที่ 0.28 + 0.035 ได้ 5 ด่านใน 6 นาที (ด่านละราว 1 นาที ช้าไป) จึงลดลงราวหนึ่งในห้า
  const grAtk = (f) => Math.min(1, 0.7 + 0.03 * (f - 1));
  const grXp = (f) => GR().stageBase + GR().stageStep * f;
  const ROLES = { t: 'ครู', g: 'ผู้เยี่ยมชม', m: 'สมาชิก', s: 'นักเรียน' };
  const mdOf = (v) => v === 'pvp' ? 'pvp' : v === 'lvl' ? 'lvl' : 'hunt';
  const MSG_LINK = 'เชื่อมต่อกับเครื่องหัวหน้าห้องไม่ได้ Wi-Fi ของโรงเรียนอาจกันไม่ให้เครื่องคุยกันเอง ลองให้ทุกเครื่องต่อฮอตสปอตจากมือถือเครื่องเดียวกัน แล้วสร้างห้องใหม่';
  const tv = new THREE.Vector3(), tmp = new THREE.Vector3();

  /* ---------- หน้าตา (ฉีด CSS จากไฟล์นี้ ไม่แตะ style.css) ---------- */
  (function css() {
    const s = document.createElement('style');
    s.textContent = `
.pty .body { display: grid; gap: 10px; align-content: start; }
.pty.room { width: min(940px, 96vw); }
.pty-cols { display: grid; gap: 12px; }
@media (min-width: 720px) {
  .pty-cols { grid-template-columns: 1fr 1.1fr; align-items: start; }
  /* จอแนวนอน: สองคอลัมน์สูงเต็มแผ่น เลื่อนดูบอสได้ในคอลัมน์ขวา รหัสห้องทางซ้ายอยู่บนจอตลอด */
  .pty.room .body { display: flex; flex-direction: column; overflow: hidden; }
  .pty.room .pty-cols { flex: 1; min-height: 0; grid-template-rows: minmax(0, 1fr); align-items: stretch; }
  .pty.room .pty-col { min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
  .pty.room .pty-col.mons { padding-right: 4px; }
}
.pty-col { display: grid; gap: 8px; align-content: start; }
.pty-go { position: sticky; bottom: 0; z-index: 2; display: grid; gap: 4px; padding: 10px 0 2px; background: linear-gradient(rgba(246, 250, 255, 0), #f6faff 10px); box-shadow: 0 14px 0 #f6faff; }
.pty-or { text-align: center; color: var(--dim); font-weight: 700; }
.pty-join { display: flex; gap: 8px; } .pty-join .inp { flex: 1; text-align: center; }
.pty-st { min-height: 22px; color: var(--dim); font-size: 15px; text-align: center; line-height: 1.45; } .pty-st.bad { color: var(--rd); font-weight: 700; }
.pty-code { display: flex; align-items: baseline; gap: 14px; justify-content: center; padding: 6px 0 2px; background: linear-gradient(90deg, transparent, rgba(236, 63, 138, .10), transparent); }
.pty-code span { font-weight: 800; color: var(--dim); }
.pty-code b { font-size: 50px; font-weight: 900; font-style: italic; letter-spacing: .2em; color: var(--pk); text-shadow: 0 0 22px rgba(236, 63, 138, .35); }
.pty-sec { font-weight: 900; font-style: italic; transform: skewX(-6deg); margin-top: 4px; }
.pty-mem { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; background: linear-gradient(100deg, rgba(16, 159, 208, .12), rgba(255, 255, 255, .5) 70%); clip-path: var(--cut-s); }
.pty-mem.me { background: linear-gradient(100deg, rgba(236, 63, 138, .14), rgba(255, 255, 255, .5) 70%); }
.pty-mem.wait { color: var(--dim); font-weight: 700; } .pty-mem small { color: var(--dim); font-weight: 700; }
.pty-mons { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 8px; }
.pty-mon { display: grid; gap: 4px; justify-items: center; padding: 8px 6px; color: var(--ink); font-weight: 800; font-size: 14px; line-height: 1.2; text-align: center; background: linear-gradient(160deg, color-mix(in srgb, var(--mc) 16%, transparent), rgba(255, 255, 255, .45)); clip-path: var(--cut-s); }
.pty-mon img { width: 68px; height: 68px; object-fit: cover; clip-path: var(--cut-s); background: color-mix(in srgb, var(--mc) 30%, #dfe9f5); }
.pty-mon.on { background: linear-gradient(160deg, color-mix(in srgb, var(--mc) 62%, #fff), color-mix(in srgb, var(--mc) 22%, #fff)); color: #10162a; }
.pty-mon.on::after { content: 'เลือกแล้ว'; font-size: 12px; color: #fff; padding: 1px 8px; background: linear-gradient(90deg, var(--pk), #ff7ac4); clip-path: var(--cut-s); }
.pty-mon.lock { filter: grayscale(.9); opacity: .5; }
.pty-mon small { font-size: 11.5px; color: var(--dim); }
.pty-mons .hrank { grid-column: 1 / -1; margin: 4px 0 0; padding: 3px 12px; } .pty-mons .hrank b { font-size: 14px; }
.pty-row { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.pty-cap { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; font-weight: 800; font-size: 14.5px; }
.pty-cap b { min-width: 34px; text-align: center; font-size: 22px; font-weight: 900; color: var(--pk); }
.pty-cap .cset { min-width: 30px; height: 30px; padding: 0 5px; font-size: 13.5px; }
.pty-cap button { min-width: 36px; height: 36px; padding: 0 8px; font: inherit; font-weight: 900; color: var(--ink); background: rgba(16, 159, 208, .16); clip-path: var(--cut-s); }
.pty-cap button.on { color: #fff; background: linear-gradient(90deg, var(--pk), #ff7ac4); }
.pty-cap button:disabled { opacity: .35; }
.pty-capn { margin: 0; font-size: 13.5px; color: var(--dim); line-height: 1.4; }
.pty-mems { display: grid; gap: 6px; } .pty-mems.many { grid-template-columns: 1fr 1fr; } .pty-mems.many .pty-mem { padding: 5px 9px; font-size: 14px; } .pty-mems.many .pty-mem .chip { display: none; }
.pty-qs { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; padding: 6px 10px; font-weight: 800; font-size: 14.5px; background: linear-gradient(100deg, rgba(255, 201, 60, .2), rgba(255, 255, 255, .4)); clip-path: var(--cut-s); }
.pty-qs span { flex: 1; min-width: 150px; } .pty-qs .bt { display: flex; flex-wrap: wrap; gap: 6px; flex: none; min-width: 0; }
.pty-hud .pmore { font-size: 12px; font-weight: 800; color: var(--ink); padding: 2px 9px; width: max-content; background: rgba(255, 255, 255, .78); clip-path: var(--cut-s); }
.pty-hud { position: fixed; left: calc(12px + env(safe-area-inset-left, 0px)); top: 96px; display: grid; gap: 5px; pointer-events: none; }
.pty-hud .pm { width: 172px; padding: 4px 9px 5px; font-size: 13px; font-weight: 800; color: var(--ink); background: linear-gradient(100deg, rgba(255, 255, 255, .86), rgba(255, 255, 255, .6)); clip-path: var(--cut-s); }
.pty-hud .pm small { color: var(--dim); } .pty-hud .pm .s { display: block; font-size: 11.5px; color: var(--dim); }
.pty-hud .pm em { font-style: normal; font-size: 11.5px; color: #fff; margin-left: 4px; padding: 0 6px; background: linear-gradient(90deg, var(--rd), #ff8a5c); clip-path: var(--cut-s); }
.pty-hud .bar { height: 7px; margin-top: 3px; background: rgba(29, 40, 64, .16); clip-path: polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%); position: relative; }
.pty-hud .bar i { position: absolute; left: 0; top: 0; bottom: 0; background: linear-gradient(90deg, #2bff9c, #38e8ff); box-shadow: 0 0 10px rgba(56, 232, 255, .6); transition: width .15s; }
.pty-hud .pm.ko { opacity: .6; } .pty-hud .pm.ko .bar i { background: linear-gradient(90deg, #9aa7c7, #c5cee3); box-shadow: none; }
.pty-tags { position: fixed; inset: 0; pointer-events: none; overflow: hidden; }
.pty-tag { position: absolute; left: 0; top: 0; padding: 1px 10px; font-size: 13px; font-weight: 900; color: #fff; white-space: nowrap; background: linear-gradient(90deg, rgba(23, 163, 92, .88), rgba(16, 159, 208, .88)); clip-path: var(--cut-s); text-shadow: 0 1px 2px rgba(0, 30, 40, .5); }
.pty-tag { display: grid; justify-items: center; gap: 2px; padding-bottom: 4px; }
.pty-tag .hb { display: block; width: 64px; height: 6px; background: rgba(10, 20, 40, .55); }
.pty-tag .hb u { display: block; height: 100%; background: linear-gradient(90deg, #2bff9c, #b6ffd9); transition: width .15s; }
.pty-tag .hb u.mid, .pty-hud .bar i.mid { background: linear-gradient(90deg, #ffc93c, #ffe58a); box-shadow: none; }
.pty-tag .hb u.lo, .pty-hud .bar i.lo { background: linear-gradient(90deg, #ff4f6d, #ff9a8a); box-shadow: none; }
.pty-hud .ph { font-size: 12px; font-weight: 900; letter-spacing: .05em; color: #fff; padding: 2px 10px; width: max-content; background: linear-gradient(90deg, #17a35c, #109fd0); clip-path: var(--cut-s); }
.pty-hud .pm .s { display: flex; justify-content: space-between; gap: 6px; } .pty-hud .pm .s b { color: var(--ink); font-weight: 800; }
.pty-hud .bar { height: 10px; }
.pty-tag.tg { background: linear-gradient(90deg, rgba(227, 64, 92, .9), rgba(255, 138, 92, .9)); }
.pty-tag.ko { filter: grayscale(1); opacity: .6; }
/* ดวลกันเอง */
.pty-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.pty-tab { padding: 9px 6px; font-weight: 900; font-style: italic; font-size: 15px; color: var(--dim); background: linear-gradient(100deg, rgba(16, 159, 208, .10), rgba(255, 255, 255, .5)); clip-path: var(--cut-s); }
.pty-tab.on { color: #fff; background: linear-gradient(100deg, #109fd0, #38e8ff); box-shadow: 0 0 18px rgba(56, 232, 255, .45); }
.pty-tab.pv.on { background: linear-gradient(100deg, #e3405c, #ff7ac4); box-shadow: 0 0 18px rgba(236, 63, 138, .45); }
.pty-tab.lv.on { background: linear-gradient(100deg, #0e9a61, #4fe0a0); box-shadow: 0 0 18px rgba(61, 220, 151, .45); }
.pty-pvp.lv { background: linear-gradient(120deg, rgba(61, 220, 151, .18), rgba(56, 232, 255, .08) 60%, rgba(255, 255, 255, .4)); } .pty-pvp.lv b { color: #0b8a55; }
.pty-mem .chip.ro-t { color: #3a2500; background: linear-gradient(100deg, #ffb020, #ffe07a); box-shadow: 0 0 12px rgba(255, 190, 60, .5); }
.pty-tab:disabled { cursor: default; } .pty-tab:disabled:not(.on) { opacity: .45; }
.pty-pvp { display: grid; gap: 4px; padding: 10px 14px; background: linear-gradient(120deg, rgba(236, 63, 138, .14), rgba(180, 77, 255, .08) 60%, rgba(255, 255, 255, .4)); clip-path: var(--cut-s); }
.pty-pvp b { font-size: 17px; font-weight: 900; font-style: italic; color: var(--pk); }
.pty-pvp p { margin: 0; font-size: 14px; line-height: 1.45; font-weight: 700; color: var(--ink); }
.pty-ars { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 6px; }
.pty-ar { padding: 8px 6px; font-weight: 800; font-size: 14px; color: var(--ink); background: linear-gradient(120deg, color-mix(in srgb, var(--ac) 18%, transparent), rgba(255, 255, 255, .5)); clip-path: var(--cut-s); }
.pty-ar.on { color: #10162a; background: linear-gradient(120deg, color-mix(in srgb, var(--ac) 60%, #fff), color-mix(in srgb, var(--ac) 22%, #fff)); box-shadow: 0 0 14px color-mix(in srgb, var(--ac) 50%, transparent); }
.pty-ar:disabled { cursor: default; }
.pty-hud .pm.en .bar i { background: linear-gradient(90deg, #ff4f7a, #ff9a5c); box-shadow: 0 0 10px rgba(255, 79, 122, .55); }
.pty-hud .kf { max-width: 230px; padding: 2px 10px; font-size: 12.5px; font-weight: 800; color: #fff; background: linear-gradient(90deg, rgba(29, 40, 64, .78), rgba(29, 40, 64, .35)); clip-path: var(--cut-s); }
.pty-hud .kf.me { background: linear-gradient(90deg, rgba(227, 64, 92, .9), rgba(255, 154, 92, .55)); }
.pty-tag.en { background: linear-gradient(90deg, rgba(227, 64, 92, .9), rgba(180, 77, 255, .85)); }
.pty-tag.en.tg { background: linear-gradient(90deg, rgba(255, 138, 40, .95), rgba(255, 79, 122, .95)); box-shadow: 0 0 14px rgba(255, 120, 60, .6); }
@media (max-height: 560px) and (orientation: landscape) {
  .pty-code b { font-size: 32px; } .pty-code { padding: 0; } .pty-mon { padding: 5px 4px; font-size: 12.5px; } .pty-mon img { width: 44px; height: 44px; } .pty-mons { grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 6px; }
  .pty-mem { padding: 3px 10px; font-size: 14px; } .pty-mem .chip { padding: 0 8px; font-size: 12px; min-height: 0; } .pty .h-sub { font-size: 12px; margin: 0 0 2px; line-height: 1.3; }
  .pty.room .pty-col { gap: 5px; } .pty-sec { margin-top: 0; font-size: 14px; } .pty-go .btn { min-height: 40px; }
  .pty-hud { top: 70px; } .pty-hud .pm { width: 138px; font-size: 12px; padding: 3px 7px 4px; } .pty-hud .pm .s { display: none; }
  .pty-tab { padding: 5px 4px; font-size: 13px; } .pty-pvp { padding: 6px 10px; gap: 2px; } .pty-pvp b { font-size: 14px; } .pty-pvp p { font-size: 12px; line-height: 1.35; }
  .pty-ar { padding: 5px 4px; font-size: 12.5px; } .pty-ars { grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); } .pty-hud .kf { font-size: 11px; max-width: 170px; }
}`;
    document.head.appendChild(s);
  })();

  /* ---------- ฝากข้อมูลเชื่อมต่อผ่านเซิร์ฟเวอร์เกม ---------- */
  const SIG = () => (typeof ArenaCfg !== 'undefined' && ArenaCfg && (ArenaCfg.partyUrl || ArenaCfg.url)) || '';
  async function sig(fn, args) {
    const url = SIG(); if (!url) throw new Error('ยังไม่ได้ตั้งค่าเซิร์ฟเวอร์ของเกม จึงเล่นกับเพื่อนไม่ได้');
    let res = null;
    for (let i = 0; ; i++) {
      const ac = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = ac && setTimeout(() => ac.abort(), 25000); // สัญญาณไม่ดี: ไม่รอคำตอบเกิน 25 วินาทีต่อครั้ง (สั้นกว่านี้คำขอที่เซิร์ฟเวอร์รับไปแล้วจะหาย)
      try { res = await fetch(url, { method: 'POST', body: JSON.stringify({ fn, args: args || {} }), redirect: 'follow', signal: ac ? ac.signal : undefined }); clearTimeout(tm); break; }
      catch (e) { clearTimeout(tm); if (i >= 2) throw new Error(e && e.name === 'AbortError' ? 'เซิร์ฟเวอร์ตอบช้าเกินไป สัญญาณ Wi-Fi อาจไม่ดี ลองใหม่อีกครั้ง' : 'ต่ออินเทอร์เน็ตไม่ได้ ตรวจ Wi-Fi แล้วลองใหม่'); await sleep(600 * (i + 1)); }
    }
    let j = null; try { j = await res.json(); } catch (e) { }
    if (!j) throw new Error('เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง ลองใหม่อีกครั้ง');
    if (!j.ok) throw new Error(j.error || 'เกิดข้อผิดพลาด');
    return j.data;
  }
  /* รหัสเครื่องในแท็บนี้ (สุ่ม ไม่ผูกกับตัวตน) รีเฟรชแล้วยังเป็นรหัสเดิม หัวหน้าห้องจึงรู้ว่าเป็นคนเดิมกลับมา */
  function myId() {
    let id = ''; try { id = sessionStorage.getItem('arena_pid') || ''; } catch (e) { }
    if (!/^[A-Za-z0-9]{8,16}$/.test(id)) {
      id = ''; const c = 'abcdefghijkmnpqrstuvwxyz23456789';
      for (let i = 0; i < 10; i++) id += c[Math.floor(Math.random() * c.length)];
      try { sessionStorage.setItem('arena_pid', id); } catch (e) { }
    }
    return id;
  }

  /* ---------- สายเชื่อมต่อหนึ่งเส้น: ช่อง s (เร็ว ไม่รอส่งซ้ำ) สำหรับตำแหน่ง · ช่อง e (ส่งครบตามลำดับ) สำหรับเหตุการณ์ ---------- */
  function makePeer() {
    const pc = new RTCPeerConnection({ iceServers: ICE });
    const s = pc.createDataChannel('s', { negotiated: true, id: 0, ordered: false, maxRetransmits: 0 });
    const e = pc.createDataChannel('e', { negotiated: true, id: 1, ordered: true });
    const peer = { pc, open: false, closed: false, last: now(), onmsg: null, onopen: null, onclose: null };
    let n = 0;
    const opened = () => { if (++n === 2 && !peer.closed) { peer.open = true; peer.last = now(); peer.onopen && peer.onopen(); } };
    const recv = (ev) => { peer.last = now(); let m = null; try { m = JSON.parse(ev.data); } catch (x) { return; } if (m && peer.onmsg) { try { peer.onmsg(m); } catch (x) { console.error(x); } } };
    [s, e].forEach(ch => { ch.onopen = opened; ch.onmessage = recv; ch.onclose = () => peer.close(); });
    pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' || pc.connectionState === 'closed') peer.close(); };
    peer.close = () => { if (peer.closed) return; peer.closed = true; peer.open = false; try { pc.close(); } catch (x) { } const f = peer.onclose; peer.onclose = null; if (f) f(); };
    peer.send = (m, fast) => {
      const ch = fast ? s : e; if (ch.readyState !== 'open') return;
      if (fast && ch.bufferedAmount > 64000) return; // เครือข่ายช้า: ทิ้งตำแหน่งเก่า ไม่ให้คิวยาว
      try { ch.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch (x) { }
    };
    return peer;
  }
  /* ไม่ส่งทีละชิ้น: รอเก็บทางเชื่อมต่อให้ครบ (หรือ 2.5 วินาที) แล้วฝากทีเดียว */
  function gathered(pc, ms) {
    return new Promise(res => {
      if (pc.iceGatheringState === 'complete') return res();
      const done = () => { clearTimeout(t); pc.removeEventListener('icegatheringstatechange', chk); res(); };
      const chk = () => { if (pc.iceGatheringState === 'complete') done(); };
      const t = setTimeout(done, ms || 2500);
      pc.addEventListener('icegatheringstatechange', chk);
    });
  }
  const waitFor = (fn, ms) => new Promise(res => { const t0 = now(); (function chk() { const v = fn(); if (v) return res(v); if (now() - t0 > ms) return res(null); setTimeout(chk, 120); })(); });

  /* ---------- ห้อง ---------- */
  let N = null, O = null, F = null, screen = '', roomEl = null, fightSeq = 0;
  function profOf(spec) {
    return { n: String(spec.name || 'ฮีโร่').slice(0, 24), lk: spec.look, lv: Math.max(1, Math.round(spec.lvl || 1)), sk: (spec.skills || []).slice(0, 3), fg: spec.forge || 0, ro: (O && ROLES[O.role]) ? O.role : '' };
  }
  function cleanProf(m) {
    const sk = Array.isArray(m.sk) ? m.sk.filter(id => typeof id === 'string' && Catalog.skills.some(s => s.id === id)).slice(0, 3) : [];
    return { n: String(m.n || 'เพื่อน').replace(/[<>]/g, '').slice(0, 24) || 'เพื่อน', lk: m.lk && typeof m.lk === 'object' ? m.lk : {}, lv: Math.max(1, Math.min(999, Math.round(+m.lv || 1))), sk, fg: Math.max(0, Math.min(10, Math.round(+m.fg || 0))), ro: ROLES[m.ro] ? m.ro : '' };
  }
  function newSession(host, code, spec) {
    leave();
    N = { host, code, cap: host ? savedCap() : CAP_DEF, qs: null, id: myId(), me: profOf(spec), mon: null, md: 'hunt', th: 'CS', hostId: '', members: new Map(), links: {}, answering: {}, hostPeer: null, stage: 'lobby', closed: false, timers: [], run: null, grind: null, nextStart: null };
    N.members.set(N.id, Object.assign({ id: N.id }, N.me));
    if (host) N.hostId = N.id;
    N.timers.push(setInterval(heartbeat, 2000));
    addEventListener('pagehide', onHide);
    return N;
  }
  const rosterList = (n) => [...n.members.values()].map(m => ({ id: m.id, n: m.n, lk: m.lk, lv: m.lv, sk: m.sk, fg: m.fg, ro: m.ro || '' }));
  function bcast(m, fast, except) {
    const n = N; if (!n || !n.host) return;
    const s = JSON.stringify(m);
    n.members.forEach(x => { if (x.peer && x.peer.open && x.id !== except) x.peer.send(s, fast); });
  }
  const bcastRoster = () => { const n = N; if (n && n.host) bcast({ t: 'roster', h: n.id, cap: n.cap, mon: n.mon, md: n.md, th: n.th, fi: n.stage === 'fight' ? 1 : 0, m: rosterList(n) }); };
  /* โหมดกำหนดคำถามเอง: ส่งชุดคำถามของหัวหน้าห้องให้ลูกทีม (peer = ส่งให้เครื่องเดียว) · ไม่ได้เปิดใช้ = บอกให้ล้างชุดเดิม */
  let qsSeq = 0;
  function sendQset(peer) {
    const n = N; if (!n || !n.host) return;
    const parts = QCustom.pack(), k = ++qsSeq, send = (m) => peer ? peer.send(m) : bcast(m);
    if (!parts.length) return send({ t: 'qs', k, n: 0 });
    parts.forEach((d, i) => send({ t: 'qs', k, i, n: parts.length, d }));
  }
  const toHost = (m, fast) => { const n = N; if (n && n.hostPeer && n.hostPeer.open) n.hostPeer.send(m, fast); };
  P.send = (m, fast) => { if (!N) return; if (N.host) bcast(m, fast); else toHost(m, fast); };

  function heartbeat() {
    const n = N; if (!n || n.closed) return;
    const t = now(), dead = n.members.size > 4 ? 20000 : 9000; // ห้องคนมาก เครื่องช้าโหลดตัวละครนานกว่า: รอสัญญาณชีพนานขึ้นก่อนตัดสาย
    if (n.host) {
      bcast({ t: 'hb' });
      n.members.forEach(m => { if (m.peer && t - m.peer.last > dead) m.peer.close(); });
    } else if (n.hostPeer && n.hostPeer.open) {
      toHost({ t: 'hb' });
      if (t - n.hostPeer.last > dead) n.hostPeer.close();
    }
  }
  function onHide() {
    const n = N; if (!n) return;
    try {
      if (n.host) { bcast({ t: 'bye' }); if (navigator.sendBeacon) navigator.sendBeacon(SIG(), JSON.stringify({ fn: 'partyClose', args: { code: n.code, id: n.id } })); }
      else toHost({ t: 'bye' });
    } catch (e) { }
  }
  /* ออกจากห้อง (หัวหน้าห้องออก = ปิดห้อง) */
  function leave() {
    const n = N; if (!n) return;
    if (n.host) { bcast({ t: 'bye' }); sig('partyClose', { code: n.code, id: n.id }).catch(() => { }); }
    else toHost({ t: 'bye' });
    N = null; n.closed = true; QCustom.shared = null;
    if (n.waitDone) { n.waitDone(); n.waitDone = null; }
    clearTimeout(n.pollT); n.timers.forEach(clearInterval);
    removeEventListener('pagehide', onHide);
    const close = (p) => { if (p) { p.onclose = null; setTimeout(() => p.close(), 250); } };
    n.members.forEach(m => close(m.peer)); Object.values(n.links).forEach(close); close(n.hostPeer);
  }
  P.leave = leave;

  /* ---------- หัวหน้าห้อง ---------- */
  async function hostCreate(spec) {
    const id = myId();
    const r = await sig('partyHost', { id });
    newSession(true, r.code, spec);
    const ok = Hunt.LIST.filter(m => Hunt.unlocked(m.id));
    N.mon = (ok.find(m => !(Hunt.records()[m.id] || {}).wins) || ok[ok.length - 1] || Hunt.LIST[0]).id;
    hostPoll();
  }
  async function hostPoll() {
    const n = N; if (!n || n.closed || !n.host) return;
    try {
      const r = await sig('partyPoll', { code: n.code, id: n.id });
      if (n !== N || n.closed) return;
      if (r.gone) { // ห้องหลุดจากความจำของเซิร์ฟเวอร์: ขอรหัสใหม่ เพื่อนที่อยู่ในห้องแล้วยังเล่นต่อได้
        const r2_ = await sig('partyHost', { id: n.id }); n.code = r2_.code; n.answering = {}; renderRoom();
        UI.toast('รหัสห้องเปลี่ยนเป็น ' + n.code + ' เพื่อนที่ยังไม่เข้าให้ใช้รหัสใหม่');
      }
      (r.wait || []).forEach(w => hostAccept(w.id, w.offer));
    } catch (e) { /* ลองใหม่รอบหน้า */ }
    if (n === N && !n.closed) n.pollT = setTimeout(hostPoll, n.stage === 'fight' ? 3000 : 1500);
  }
  async function hostAccept(pid, offer) {
    const n = N; if (!n || n.answering[pid] === offer || !/^[A-Za-z0-9]{4,16}$/.test(pid)) return;
    n.answering[pid] = offer;
    const old = n.links[pid]; if (old) { old.onclose = null; old.close(); }
    const peer = makePeer(); n.links[pid] = peer;
    peer.onmsg = (m) => hostMsg(pid, peer, m);
    peer.onclose = () => { if (n.links[pid] === peer) delete n.links[pid]; hostDrop(pid, peer); renderRoom(); };
    renderRoom();
    try {
      await peer.pc.setRemoteDescription({ type: 'offer', sdp: offer });
      await peer.pc.setLocalDescription(await peer.pc.createAnswer());
      await gathered(peer.pc);
      if (peer.closed || n.closed) return;
      for (let i = 0; ; i++) { // หลายเครื่องเข้าพร้อมกัน เซิร์ฟเวอร์อาจตอบว่าไม่ว่าง: ลองใหม่ได้ 3 ครั้ง
        try { await sig('partyAnswer', { code: n.code, id: n.id, to: pid, answer: peer.pc.localDescription.sdp }); break; }
        catch (e) { if (i >= 3 || peer.closed || n.closed || /หมดอายุ|ออกจากห้อง/.test(e.message || '')) throw e; await sleep(700 + Math.random() * 900); }
      }
    } catch (e) { console.warn('party answer', e); peer.close(); return; }
    setTimeout(() => { if (!peer.open) peer.close(); }, 30000);
  }
  function hostMsg(pid, peer, m) {
    const n = N; if (!n || n.closed) return;
    if (m.t === 'hello') {
      const others = [...n.members.values()].filter(x => x.id !== pid);
      if (others.length >= n.cap) { peer.send({ t: 'full', c: n.cap }); setTimeout(() => peer.close(), 400); return; }
      const was = n.members.get(pid);
      if (was && was.peer && was.peer !== peer) { was.peer.onclose = null; was.peer.close(); }
      const mem = Object.assign({ id: pid, peer, ack: was ? was.ack : 0 }, cleanProf(m));
      n.members.set(pid, mem); delete n.links[pid];
      peer.onclose = () => { hostDrop(pid, peer); renderRoom(); };
      peer.send({ t: 'welcome', id: pid });
      sendQset(peer);
      bcastRoster();
      if (!was) UI.toast(mem.n + ' เข้าห้องแล้ว');
      if (F && !F.over()) {
        // ล่าบอส: เข้าร่วมกลางคันได้ · ดวลกันเอง: เฉพาะคนในรอบนี้ที่หลุดแล้วต่อใหม่ (คนมาใหม่รอรอบถัดไป)
        if (!F.canJoin || F.canJoin(pid)) peer.send(Object.assign({}, n.startMsg, { late: 1 }, n.startMsg.md === 'pvp' ? {} : { m: rosterList(n) }));
        F.ghostSync();
      }
      renderRoom();
      return;
    }
    const mem = n.members.get(pid); if (!mem || mem.peer !== peer) return;
    if (m.t === 'bye') { if (F && F.bye) F.bye(pid); peer.close(); return; }
    if (m.t === 'hb') return;
    if (m.t === 'prof') { Object.assign(mem, cleanProf(m)); bcastRoster(); renderRoom(); return; }
    if (F) F.hostRecv(mem, m);
  }
  function hostDrop(pid, peer) {
    const n = N; if (!n || n.closed) return;
    const mem = n.members.get(pid); if (!mem || mem.peer !== peer) return;
    n.members.delete(pid); delete n.answering[pid];
    UI.toast(mem.n + ' ออกจากห้องแล้ว');
    bcastRoster();
    if (F) F.ghostSync();
  }
  function hostStart() {
    const n = N; if (!n || !n.host) return;
    const list = rosterList(n), c = list.length;
    sendQset(); // ชุดคำถามล่าสุดไปถึงทุกเครื่องก่อนข้อความเริ่มเกม (ช่องเดียวกัน เรียงตามลำดับ)
    if (n.md === 'lvl') { n.grind = { f: 1, tl: GR().secs, fa: 0 }; return grindGo(); } // เก็บเลเวล: เล่นคนเดียวก็เริ่มได้
    if (c < 2) { UI.toast('รอเพื่อนเข้าห้องอย่างน้อย 1 คนก่อน', true); return; }
    const lv = Math.round(list.reduce((a, m) => a + (m.lv || 1), 0) / c);
    n.startMsg = n.md === 'pvp' ? { t: 'start', md: 'pvp', th: n.th, lv, c, m: list } // ดวลกันเอง: ทุกคนใช้เลเวลเฉลี่ยของห้อง
      : { t: 'start', mon: n.mon, hm: hpMul(c), sm: stgMul(c), lv, c, fm: c + 2, m: list };
    bcast(n.startMsg);
    startFight(n.startMsg);
  }
  /* เก็บเลเวล: เปิดด่านตาม n.grind (ด่านที่ เวลาที่เหลือ หมดสติสะสม) จำนวนคนคิดใหม่ทุกด่าน คนเข้ากลางรอบจึงมีผลตั้งแต่ด่านถัดไป */
  function grindGo() {
    const n = N; if (!n || !n.host || !n.grind) return;
    const list = rosterList(n), c = Math.max(1, Math.min(MAX, list.length)), g = n.grind;
    const lv = Math.round(list.reduce((a, m) => a + (m.lv || 1), 0) / c);
    n.startMsg = { t: 'start', md: 'lvl', mon: grMon(g.f).id, hm: r2(hpMul(c) * grHp(g.f)), pm: hpMul(c), gs: r2(grHp(g.f)), sm: stgMul(c), am: r2(grAtk(g.f)),
      lv, c, fm: c + 2, m: list, g: { f: g.f, tl: Math.round(g.tl), fa: g.fa } };
    bcast(n.startMsg);
    startFight(n.startMsg);
  }

  /* ---------- ลูกทีม ---------- */
  async function clientJoin(code, spec, onStage) {
    newSession(false, code, spec);
    await connectHost(onStage);
  }
  async function connectHost(onStage) {
    const n = N; if (!n) throw new Error('ยกเลิกแล้ว');
    const peer = makePeer(); n.hostPeer = peer; n.welcome = false; n.full = false;
    const stage = (t) => { if (onStage && N === n) onStage(t); };
    try {
      stage('กำลังส่งคำขอเข้าห้อง');
      await peer.pc.setLocalDescription(await peer.pc.createOffer());
      await gathered(peer.pc);
      if (n.closed) throw new Error('ยกเลิกแล้ว');
      for (let i = 0; ; i++) { // หลายเครื่องเข้าพร้อมกัน เซิร์ฟเวอร์อาจตอบว่าไม่ว่าง: ลองใหม่ได้ 3 ครั้ง
        try { await sig('partyJoin', { code: n.code, id: n.id, offer: peer.pc.localDescription.sdp }); break; }
        catch (e) { if (i >= 3 || n.closed || /ไม่พบห้อง|หัวหน้าห้องอยู่แล้ว|รหัส/.test(e.message || '')) throw e; await sleep(900 + Math.random() * 900); }
      }
      stage('รอเครื่องหัวหน้าห้องตอบรับ');
      let ans = '';
      const t0 = now();
      while (!ans) {
        if (n.closed) throw new Error('ยกเลิกแล้ว');
        if (now() - t0 > 45000) throw new Error('หัวหน้าห้องยังไม่ตอบรับ ให้หัวหน้าห้องเปิดหน้าห้องค้างไว้ แล้วลองเข้าใหม่');
        await sleep(1200);
        let r = {}; try { r = await sig('partyPoll', { code: n.code, id: n.id }); } catch (e) { }
        if (r.gone) throw new Error('ไม่พบห้องนี้แล้ว หัวหน้าห้องอาจปิดห้องไป ให้สร้างห้องใหม่');
        ans = r.answer || '';
        // คำขอเข้าห้องหายจากเซิร์ฟเวอร์ (ชนจังหวะกับเครื่องอื่น): ส่งคำขอเดิมซ้ำ ไม่ต้องให้ผู้เล่นกดใหม่
        if (!ans && r.lost && now() - t0 > 2500) { try { await sig('partyJoin', { code: n.code, id: n.id, offer: peer.pc.localDescription.sdp }); } catch (e) { } }
      }
      stage('กำลังเชื่อมต่อกับเครื่องหัวหน้าห้อง');
      await peer.pc.setRemoteDescription({ type: 'answer', sdp: ans });
      peer.onmsg = (m) => clientMsg(peer, m);
      if (!await waitFor(() => peer.open || peer.closed, 15000) || !peer.open) throw new Error(MSG_LINK);
      peer.send(Object.assign({ t: 'hello' }, n.me));
      await waitFor(() => n.welcome || n.full || peer.closed, 8000);
      if (n.full) throw new Error('ห้องนี้มีครบ ' + n.full + ' คนแล้ว ให้หัวหน้าห้องเพิ่มจำนวนคนที่รับ หรือสร้างห้องใหม่อีกห้อง');
      if (!n.welcome) throw new Error(MSG_LINK);
    } catch (e) { if (n.hostPeer === peer) peer.close(); throw e; }
    peer.onclose = () => clientLost(peer);
  }
  function clientMsg(peer, m) {
    const n = N; if (!n || n.hostPeer !== peer) return;
    switch (m.t) {
      case 'welcome': n.welcome = true; break;
      case 'full': n.full = capOf(m.c); break;
      case 'hb': break;
      case 'roster':
        n.hostId = m.h; n.cap = capOf(m.cap); n.mon = m.mon; n.md = mdOf(m.md); n.th = World.THEMES[m.th] ? m.th : 'CS'; n.busy = !!m.fi;
        n.members = new Map((m.m || []).map(x => [x.id, x]));
        if (!n.members.has(n.id)) n.members.set(n.id, Object.assign({ id: n.id }, n.me));
        renderRoom(); if (F) F.ghostSync();
        break;
      case 'start':
        // เก็บเลเวล: ด่านถัดไปมักมาถึงก่อนฉากจบด่านบนเครื่องเราจะปิด เก็บไว้แล้วเปิดต่อทันทีที่ปิดฉาก (ด่านเดิม = ต่อสายใหม่ ไม่ต้องทำอะไร)
        if (F && F.grind && m.md === 'lvl') { if (((m.g || {}).f | 0) !== F.grind.f) { n.nextStart = m; if (!F.over()) F.jump(); } }
        else if (!F || F.over()) startFight(m);
        break;
      case 'qs': { // ชุดคำถามของหัวหน้าห้อง (โหมดกำหนดคำถามเอง) มาเป็นท่อน
        const tot = Math.round(+m.n) || 0;
        if (!tot || tot > 60) { QCustom.shared = null; n.qs = null; renderRoom(); break; }
        if (!n.qs || n.qs.k !== m.k) n.qs = { k: m.k, p: [], c: 0 };
        const i = m.i | 0;
        if (i >= 0 && i < tot && n.qs.p[i] == null) { n.qs.p[i] = String(m.d || '').slice(0, 7000); n.qs.c++; }
        if (n.qs.c === tot) { QCustom.shared = QCustom.unpack(n.qs.p); n.qs = null; renderRoom(); }
        break;
      }
      case 'bye': n.hostGone = true; peer.close(); break;
      default: if (F) F.clientRecv(m);
    }
  }
  async function clientLost(peer) {
    const n = N; if (!n || n.closed || n.hostPeer !== peer) return;
    if (n.hostGone) return hostLeft('หัวหน้าห้องออกจากเกมแล้ว');
    n.reconnecting = true; renderRoom(); if (F) F.netMsg('สัญญาณหลุด กำลังต่อใหม่');
    const t0 = now();
    while (N === n && !n.closed && now() - t0 < 25000) {
      try { await connectHost(); n.reconnecting = false; renderRoom(); if (F) { F.netMsg(''); F.resend(); } return; }
      catch (e) { if (/ไม่พบห้อง|มีครบ \d+ คน/.test(e.message || '')) break; await sleep(1500); }
    }
    if (N === n) hostLeft('ขาดการเชื่อมต่อกับหัวหน้าห้อง');
  }
  function hostLeft(msg) {
    const n = N; if (!n) return;
    if (F && !F.over()) { F.lost(msg); leave(); return; }
    const run = n.run, waiting = screen === 'wait';
    leave();
    if (waiting && run) return endGrind(run, { lost: msg }, false); // รอด่านถัดไปอยู่แล้วหัวหน้าห้องหาย: สรุป EXP ที่เก็บได้
    if (screen === 'room') { UI.toast(msg, true); showChoose(msg); }
  }

  /* ---------- หน้าจอห้อง ---------- */
  P.lobby = function (opts) {
    O = opts;
    if (N && !N.closed) return showRoom();
    showChoose();
  };
  P._test = { drop() { if (N && N.hostPeer) N.hostPeer.close(); } }; // ทดสอบสายหลุดแล้วต่อใหม่
  P.info = () => N ? { host: N.host, code: N.code, id: N.id, n: N.members.size, stage: N.stage, open: N.host ? [...N.members.values()].filter(m => m.peer && m.peer.open).length : (N.hostPeer && N.hostPeer.open ? 1 : 0) } : null;
  function showChoose(err) {
    screen = 'choose'; roomEl = null;
    UI.clear();
    const el = UI.mount(`<div class="scr dim"><div class="panel list pty"><button class="close-x">✕</button><div class="h-title">เล่นกับเพื่อน</div>
      <p class="h-sub tip">เล่นด้วยกันได้ถึง 20 คน (หัวหน้าห้องกำหนดจำนวนคนที่รับได้) ทุกเครื่องต้องต่อ Wi-Fi วงเดียวกัน นักเรียน สมาชิก ผู้เยี่ยมชม และครู เข้าห้องเดียวกันได้ คนหนึ่งกดสร้างห้องแล้วบอกรหัส 4 หลักให้เพื่อน เพื่อนพิมพ์รหัสแล้วกดเข้าห้อง หัวหน้าห้องเลือกได้ว่าจะล่าบอสด้วยกัน เก็บเลเวลด้วยกัน หรือดวลกันเองทุกคน</p>
      <div class="body">
        <button class="btn pk mk">สร้างห้องใหม่</button>
        <div class="pty-or">หรือเข้าห้องของเพื่อน</div>
        <div class="pty-join"><input class="inp code" inputmode="numeric" maxlength="4" placeholder="รหัส 4 หลัก" autocomplete="off"><button class="btn yl jn">เข้าห้อง</button></div>
        <div class="pty-st ${err ? 'bad' : ''}">${esc(err || '')}</div>
      </div></div></div>`);
    const stEl = el.querySelector('.pty-st'), inp = el.querySelector('.code'), mk = el.querySelector('.mk'), jn = el.querySelector('.jn');
    const say = (t, bad) => { stEl.textContent = t || ''; stEl.classList.toggle('bad', !!bad); };
    const lock = (on) => { mk.disabled = jn.disabled = inp.disabled = on; };
    el.querySelector('.close-x').onclick = () => { leave(); screen = ''; O.back(); };
    inp.oninput = () => { inp.value = inp.value.replace(/\D/g, '').slice(0, 4); };
    inp.onkeydown = (e) => { if (e.key === 'Enter') jn.click(); };
    /* หน้าโหลดตอนสร้างห้อง/เข้าห้อง: วงหมุน ขั้นตอนที่ทำอยู่ เวลาที่รอได้ ปุ่มยกเลิก และหมดเวลาเอง (สัญญาณแลนไม่ดีจะไม่ค้าง) */
    const withLoad = (label, secs, run) => new Promise((res, rej) => {
      lock(true); const t0 = Date.now(); let text = label, fin = false, iv = 0;
      const end = (fn, v) => { if (fin) return; fin = true; clearInterval(iv); stEl.classList.remove('load'); stEl.textContent = ''; fn(v); };
      const draw = () => {
        if (fin) return;
        const used = (Date.now() - t0) / 1000, left = Math.max(0, Math.ceil(secs - used));
        stEl.classList.remove('bad'); stEl.classList.add('load');
        stEl.innerHTML = `<span class="ld"><i class="spin"></i><b>${esc(text)}</b></span><span class="pb"><u style="width:${Math.min(100, used / secs * 100).toFixed(1)}%"></u></span><span class="ft"><small>${used > 8 ? 'สัญญาณอาจช้า ' : ''}รอได้อีก ${left} วินาที</small><button class="btn sm gh cx">ยกเลิก</button></span>`;
        stEl.querySelector('.cx').onclick = () => end(rej, new Error('ยกเลิกแล้ว'));
        if (left <= 0) end(rej, new Error('รอนานเกิน ' + secs + ' วินาทีแล้วยังไม่สำเร็จ สัญญาณ Wi-Fi อาจไม่ดี ขยับเข้าใกล้จุดปล่อยสัญญาณแล้วลองใหม่'));
      };
      iv = setInterval(draw, 500); draw();
      run((t) => { text = t; draw(); }).then(v => { if (fin) { if (screen === 'choose') leave(); return; } end(res, v); }, e => end(rej, e));
    });
    mk.onclick = async () => {
      try { await withLoad('กำลังสร้างห้อง', 30, () => hostCreate(O.spec)); showRoom(); }
      catch (e) { leave(); lock(false); say(e.message === 'ยกเลิกแล้ว' ? '' : (e.message || String(e)), true); }
    };
    jn.onclick = async () => {
      const code = inp.value.trim();
      if (!/^\d{4}$/.test(code)) { say('พิมพ์รหัสห้องเป็นตัวเลข 4 หลัก', true); return; }
      try { await withLoad('กำลังเข้าห้อง ' + code, 75, (st) => clientJoin(code, O.spec, st)); if (screen === 'choose') showRoom(); }
      catch (e) { leave(); if (screen !== 'choose') return; lock(false); say(e.message === 'ยกเลิกแล้ว' ? '' : (e.message || String(e)), true); }
    };
  }
  function showRoom() {
    const n = N; if (!n) return showChoose();
    screen = 'room';
    UI.clear();
    roomEl = UI.mount(`<div class="scr dim"><div class="panel list pty room"><button class="close-x">✕</button><div class="h-title">${n.host ? 'ห้องของฉัน' : 'ห้องของเพื่อน'}</div><div class="body"></div></div></div>`);
    roomEl.querySelector('.close-x').onclick = async () => {
      if (!await UI.confirm(n.host ? 'ปิดห้องแล้วกลับหน้าหลักไหม เพื่อนในห้องจะออกจากห้องด้วย' : 'ออกจากห้องแล้วกลับหน้าหลักไหม', 'ออก', 'อยู่ต่อ')) return;
      leave(); screen = ''; O.back();
    };
    renderRoom();
  }
  function renderRoom() {
    const n = N; if (screen !== 'room' || !roomEl || !n) return;
    const body = roomEl.querySelector('.body'); if (!body) return;
    const list = [...n.members.values()], pvp = n.md === 'pvp', lvm = n.md === 'lvl';
    const pend = n.host ? Object.keys(n.links).filter(id => !n.members.has(id) && n.links[id] && !n.links[id].closed).length : 0;
    const mon = Hunt.get(n.mon) || null;
    const lv = Math.round(list.reduce((a, m) => a + (m.lv || 1), 0) / Math.max(1, list.length));
    const rkOf = (m) => Hunt.RANKS[m.rank || 1] ? (m.rank || 1) : 1;
    const monCard = (m, on, lock) => `<button class="pty-mon ${on ? 'on' : ''} ${lock ? 'lock' : ''}" data-id="${m.id}" ${lock ? 'disabled' : ''} style="--mc:${m.color}"><img src="assets/portraits/mon_${m.id}.webp" alt="" loading="lazy">${esc(m.th)}<small>${esc(Hunt.RANKS[rkOf(m)].th)} ${'★'.repeat(m.star)}</small></button>`;
    // บอสแยกตามขั้นความยากเหมือนหน้าเลือกบอสของโหมดล่าบอส
    const monList = () => Hunt.LIST.map((m, i) => { const rk = rkOf(m), prev = Hunt.LIST[i - 1]; return (!prev || rkOf(prev) !== rk ? `<div class="hrank r${rk}"><b>${esc(Hunt.RANKS[rk].th)}</b></div>` : '') + monCard(m, m.id === n.mon, !Hunt.unlocked(m.id)); }).join('');
    const arena = (id) => `<button class="pty-ar ${id === n.th ? 'on' : ''}" data-th="${id}" ${n.host ? '' : 'disabled'} style="--ac:${World.THEMES[id].accent || '#38e8ff'}">${esc(World.THEMES[id].name || id)}</button>`;
    const hint = n.host ? 'บอกรหัสนี้ให้เพื่อน ให้เพื่อนกดเล่นกับเพื่อน แล้วพิมพ์รหัสเข้าห้อง' : n.reconnecting ? 'สัญญาณหลุด กำลังต่อกับหัวหน้าห้องใหม่'
      : n.busy ? 'เพื่อนในห้องกำลังเล่นรอบนี้อยู่ รอรอบถัดไป' : pvp ? 'รอหัวหน้าห้องกดเริ่มดวล' : lvm ? 'รอหัวหน้าห้องกดเริ่มเก็บเลเวล' : 'รอหัวหน้าห้องเลือกบอสแล้วกดเริ่มล่า';
    const G = GR(), gd = (O.me && O.me.grind) || null, mins = Math.round(G.secs / 60);
    const lvlCard = `<div class="pty-pvp lv">
        <b>ช่วยกันไล่ด่านเก็บ EXP</b>
        <p>มอนสเตอร์ออกมาทีละตัว เริ่มจากตัวที่ล้มง่าย แล้วแกร่งขึ้นทุกด่าน ล้มได้ก็ไปด่านถัดไปทันที เล่นคนเดียวก็ได้ มากันหลายคนมอนสเตอร์จะทนขึ้นตามจำนวนคน</p>
        <p>ทั้งรอบมีเวลา ${mins} นาที ผ่านด่านที่ 1 ได้ ${grXp(1)} EXP ด่านถัดไปได้เพิ่มขึ้นด่านละ ${G.stageStep} EXP ตอบคำถามจากคริสตัลถูกได้อีกข้อละ ${G.quiz} EXP</p>
        <p>EXP ต่อสู้ทำให้เลเวลฮีโร่ขึ้น (ไม่เพิ่มแต้ม TP) เก็บได้รอบละไม่เกิน ${G.runMax} และวันละไม่เกิน ${G.dayMax} EXP${gd ? ' · วันนี้ฉันเก็บแล้ว ' + gd.today + ' จาก ' + gd.dayMax : ''}</p>
      </div>`;
    const pvpCard = `<div class="pty-pvp">
        <b>ทุกคนในห้องเป็นศัตรูกัน</b>
        <p>ไม่มีบอส ตีโดนเพื่อนได้ทุกคน หมดสติแล้วตกรอบ ไม่ฟื้น เหลือคนสุดท้ายชนะ</p>
        <p>ทุกคนใช้เลเวลเท่ากันที่ Lv.${lv} (เฉลี่ยของห้อง) อาวุธ สกิล และท่าไม้ตายใช้ตามที่แต่งไว้</p>
        <p>เวลา 3 นาที ช่วงท้ายวงสนามจะหดเข้ามา ถ้าหมดเวลา คนที่พลังชีวิตเหลือมากที่สุดชนะ</p>
      </div>
      <div class="pty-sec">สนามดวล</div>
      <div class="pty-ars">${n.host ? Object.keys(World.THEMES).map(arena).join('') : arena(n.th)}</div>`;
    const goTxt = lvm ? 'เริ่มที่ด่าน 1 · เวลา ' + mins + ' นาที · หมดสติรวมกันได้ ' + (list.length + 1) + ' ครั้ง'
      : list.length < 2 ? 'รอเพื่อนเข้าห้องอย่างน้อย 1 คน'
      : pvp ? 'ดวลกัน ' + list.length + ' คน · ทุกคน Lv.' + lv + ' · เหลือคนสุดท้ายชนะ'
        : 'บอสพลังชีวิตมากขึ้น ' + hpMul(list.length) + ' เท่า · หมดสติรวมกันได้ ' + (list.length + 1) + ' ครั้ง';
    body.innerHTML = `<div class="pty-cols"><div class="pty-col">
      <div class="pty-code"><span>รหัสห้อง</span><b>${esc(n.code)}</b></div>
      <p class="h-sub" style="margin:0;text-align:center">${hint}</p>
      <div class="pty-sec">คนในห้อง ${list.length} จาก ${n.cap} คน</div>
      ${n.host ? `<div class="pty-cap"><span>รับได้สูงสุด</span><button class="cdn" ${n.cap <= Math.max(2, list.length) ? 'disabled' : ''}>−</button><b>${n.cap}</b><button class="cup" ${n.cap >= MAX ? 'disabled' : ''}>+</button><span>คน</span>${[4, 8, 12, 16, 20].map(v => `<button class="cset ${v === n.cap ? 'on' : ''}" data-v="${v}" ${v < list.length ? 'disabled' : ''}>${v}</button>`).join('')}</div>${n.cap > 8 ? '<p class="pty-capn">เกิน 8 คน เครื่องหัวหน้าห้องและ Wi-Fi ต้องแรงพอ ถ้าภาพกระตุกให้ลดจำนวนคนลง</p>' : ''}` : ''}
      <div class="pty-mems ${list.length > 6 ? 'many' : ''}">${list.map(m => `<div class="pty-mem ${m.id === n.id ? 'me' : ''}"><span><b>${esc(m.n)}</b> <small>Lv.${m.lv}${m.id === n.hostId ? ' · หัวหน้าห้อง' : ''}${m.id === n.id ? ' · ฉัน' : ''}</small></span><span class="chip ro-${ROLES[m.ro] ? m.ro : 'x'}">${ROLES[m.ro] || 'พร้อม'}</span></div>`).join('')}</div>
      ${pend ? `<div class="pty-mem wait">มีเพื่อนกำลังเชื่อมต่อ ${pend} คน</div>` : ''}
      ${n.host ? `<div class="pty-qs"><span>${esc(qText())}</span><span class="bt">${QCustom.count() ? `<button class="btn sm gh qt">${QCustom.on() ? 'ใช้คำถามจากบทเรียน' : 'ใช้คำถามที่กำหนดเอง'}</button>` : ''}<button class="btn sm gh qe">กำหนดคำถามเอง</button></span></div>`
    : QCustom.shared ? `<div class="pty-qs"><span>รอบนี้ใช้คำถามที่หัวหน้าห้องกำหนดเอง ${QCustom.shared.length} ข้อ</span></div>` : ''}
      </div><div class="pty-col mons">
      <div class="pty-tabs"><button class="pty-tab ${pvp || lvm ? '' : 'on'}" data-md="hunt" ${n.host ? '' : 'disabled'}>ล่าบอส</button><button class="pty-tab lv ${lvm ? 'on' : ''}" data-md="lvl" ${n.host ? '' : 'disabled'}>เก็บเลเวล</button><button class="pty-tab pv ${pvp ? 'on' : ''}" data-md="pvp" ${n.host ? '' : 'disabled'}>ดวลกัน PvP</button></div>
      ${pvp ? pvpCard : lvm ? lvlCard : `<div class="pty-sec">บอสที่จะล่า</div>
      ${n.host ? `<div class="pty-mons">${monList()}</div>`
    : `<div class="pty-mons">${mon ? monCard(mon, true, false) : '<span class="h-sub">หัวหน้าห้องยังไม่ได้เลือก</span>'}</div>`}`}
      ${n.host ? `<div class="pty-go"><button class="btn pk go" ${list.length < 2 && !lvm ? 'disabled' : ''}>${pvp ? 'เริ่มดวล' : lvm ? 'เริ่มเก็บเลเวล' : 'เริ่มล่า'} (${list.length} คน)</button>
        <div class="pty-st">${goTxt}</div></div>` : ''}
      </div></div>`;
    if (n.host) {
      body.querySelectorAll('.pty-mon:not(.lock)').forEach(b => b.onclick = () => { n.mon = b.dataset.id; bcastRoster(); renderRoom(); });
      body.querySelectorAll('.pty-tab').forEach(b => b.onclick = () => { n.md = mdOf(b.dataset.md); bcastRoster(); renderRoom(); });
      body.querySelectorAll('.pty-ar').forEach(b => b.onclick = () => { n.th = World.THEMES[b.dataset.th] ? b.dataset.th : 'CS'; bcastRoster(); renderRoom(); });
      const go = body.querySelector('.go'); if (go) go.onclick = () => hostStart();
      const setCap = (v) => { n.cap = Math.max(capOf(v), Math.min(MAX, list.length)); try { localStorage.setItem('pty_cap', String(n.cap)); } catch (e) { } bcastRoster(); renderRoom(); };
      body.querySelector('.cdn').onclick = () => setCap(n.cap - 1);
      body.querySelector('.cup').onclick = () => setCap(n.cap + 1);
      body.querySelectorAll('.cset').forEach(b => b.onclick = () => setCap(+b.dataset.v));
      body.querySelector('.qe').onclick = async () => { await QCustom.editor(); if (N === n) { sendQset(); renderRoom(); } };
      const qt = body.querySelector('.qt'); if (qt) qt.onclick = () => { QCustom.setOn(!QCustom.on()); sendQset(); renderRoom(); };
    }
  }

  /* ---------- เข้าสนาม ---------- */
  async function startFight(m) {
    const n = N; if (!n || !O) return;
    const pvp = m.md === 'pvp', mg = m.md === 'lvl' ? (m.g || {}) : null;
    const def = pvp ? null : Hunt.get(m.mon) || Hunt.LIST[0];
    const token = ++fightSeq;
    const grind = mg ? { f: Math.max(1, mg.f | 0), tl: Math.max(1, +mg.tl || GR().secs), fa: Math.max(0, mg.fa | 0) } : null;
    if (grind && !n.run) n.run = { stages: 0, top: 0, quiz: 0, xp: 0, f0: grind.f };
    const ctx = { tok: token, host: n.host, pvp, mon: def ? def.id : '', th: World.THEMES[m.th] ? m.th : 'CS', hpMul: +m.hm || 1, stgMul: +m.sm || 1, lv: Math.max(1, Math.round(+m.lv || 1)), count: m.c || 2, fmax: m.fm || 4, members: m.m || [], late: !!m.late,
      pm: +m.pm || +m.hm || 1, gs: +m.gs || 1, atkMul: +m.am || 1, grind, run: grind ? n.run : null };
    n.nextStart = null; if (n.waitDone) { n.waitDone(); n.waitDone = null; }
    n.stage = 'fight'; screen = 'fight'; roomEl = null;
    UI.clear(); Stage.hide();
    const done = UI.busy(pvp ? (ctx.late ? 'กำลังกลับเข้าสนามดวล' : 'กำลังเตรียมสนามดวล') : grind ? (ctx.late ? 'กำลังเข้าร่วมการเก็บเลเวล ด่าน ' + grind.f : 'ด่าน ' + grind.f + ' · ' + def.th) : ctx.late ? 'กำลังเข้าร่วมการล่าที่เริ่มไปแล้ว' : 'กำลังเตรียมสนามล่าบอส');
    try {
      if (!grind || !n.run.prep) { await Quiz.prepare(O.me, null); if (grind) n.run.prep = true; } // เก็บเลเวล: เตรียมคลังคำถามครั้งเดียวทั้งรอบ ข้อจึงไม่วนซ้ำทุกด่าน
      await Battle.start({
        mode: pvp ? 'pvp' : 'party', party: ctx,
        me: pvp ? Object.assign({}, O.spec, { lvl: ctx.lv }) : O.spec, // ดวลกันเอง: เลเวลเท่ากันทั้งห้อง
        theme: pvp ? ctx.th : def.theme,
        foes: ctx.members.filter(x => x.id !== n.id).map(x => ({ look: x.lk })),
        onQuit: async () => {
          const q = pvp ? (n.host ? 'ถ้าหัวหน้าห้องออก การดวลของทุกคนจะจบลง ออกจากการดวลไหม' : 'ออกจากการดวลแล้วกลับหน้าหลักไหม จะนับว่าตกรอบ')
            : grind ? (n.host ? 'ถ้าหัวหน้าห้องออก การเก็บเลเวลของทุกคนจะจบลง EXP ที่เก็บได้แล้วยังได้ครบ ออกไหม' : 'ออกจากการเก็บเลเวลแล้วกลับหน้าหลักไหม EXP ที่เก็บได้แล้วยังได้ครบ')
            : n.host ? 'ถ้าหัวหน้าห้องออก เกมของทุกคนจะจบลง ออกจากการล่าไหม' : 'ออกจากการล่าแล้วกลับหน้าหลักไหม';
          if (!await UI.confirm(q, 'ออก', 'สู้ต่อ')) return;
          const run = ctx.run;
          fightSeq++; leave(); Battle.stop(); screen = '';
          if (run && run.xp > 0) { const dn = UI.busy('กำลังบันทึก EXP'); let b = null; try { b = await bank(run); } finally { dn(); } if (b && b.gain) UI.toast('ได้ EXP ต่อสู้ ' + b.gain); else if (b && b.err) UI.toast('บันทึก EXP ไม่สำเร็จ: ' + b.err, true); }
          O.back();
        },
        onEnd: (r) => { if (token === fightSeq && (!r.tok || r.tok === token)) afterFight(r, ctx); } // ผลของรอบเก่าที่ค้างอยู่ไม่ปิดรอบใหม่
      });
    } catch (e) {
      console.error(e); UI.toast('เข้าสนามไม่สำเร็จ: ' + (e.message || e), true);
      if (grind && ctx.run) { if (N === n) { n.run = null; n.grind = null; } await bank(ctx.run); } // เปิดด่านไม่สำเร็จกลางรอบ: EXP ที่เก็บมาแล้วยังได้
      if (N === n) { n.stage = 'lobby'; bcastRoster(); showRoom(); } else O.back();
    } finally { done(); }
  }
  /* ส่ง EXP ต่อสู้ของรอบนี้ไปบันทึก (ครั้งเดียวต่อรอบ) stages = ด่านสูงสุดที่ผ่าน เซิร์ฟเวอร์ใช้ตรวจเพดาน */
  async function bank(run) {
    if (!run || run.banked) return null;
    run.banked = true;
    if (!(run.xp > 0) || !O || !O.grind) return { gain: 0 };
    try {
      const b = await O.grind({ xp: Math.round(run.xp), stages: run.top, quiz: run.quiz });
      if (b && b.me) O.me = b.me;
      if (b && b.spec) { // เลเวลขึ้น: ใช้ค่าพลังและชุดสกิลใหม่ตั้งแต่รอบถัดไป แล้วบอกคนในห้อง
        O.spec = b.spec;
        const n = N; if (n && !n.closed) { n.me = profOf(O.spec); const mine = n.members.get(n.id); if (mine) Object.assign(mine, n.me); if (n.host) bcastRoster(); else toHost(Object.assign({ t: 'prof' }, n.me)); }
      }
      return b;
    } catch (e) { console.warn('grind', e); return { gain: 0, err: e.message || String(e) }; }
  }
  /* จบด่านของโหมดเก็บเลเวล: ผ่านด่าน = ไปด่านถัดไปทันที (หัวหน้าห้องเป็นคนเปิด) · หมดเวลา/หมดแรง/หัวหน้าห้องหาย = สรุปผล */
  async function afterGrind(r, ctx) {
    const n = N, run = ctx.run, inRoom = !!(n && N === n && !n.closed);
    if (r.clr) { run.stages++; run.top = Math.max(run.top, ctx.grind.f); run.xp += grXp(ctx.grind.f); }
    if (r.clr && !r.done && !r.lost && inRoom) {
      if (n.host) { const g = r.g || {}; n.grind = { f: ctx.grind.f + 1, tl: Math.max(1, +g.tl || 1), fa: g.fa | 0 }; return grindGo(); }
      if (n.nextStart) { const m = n.nextStart; n.nextStart = null; return startFight(m); }
      screen = 'wait'; UI.clear();
      n.waitDone = UI.busy('ผ่านด่าน ' + ctx.grind.f + ' แล้ว รอหัวหน้าห้องเปิดด่านถัดไป');
      const tok = fightSeq;
      setTimeout(() => { if (N === n && screen === 'wait' && fightSeq === tok) { if (n.waitDone) { n.waitDone(); n.waitDone = null; } n.run = null; endGrind(run, { lost: 'หัวหน้าห้องไม่ได้เปิดด่านถัดไป' }, true); } }, 25000);
      return;
    }
    if (n) { n.stage = 'lobby'; n.grind = null; n.run = null; n.nextStart = null; if (n.waitDone) { n.waitDone(); n.waitDone = null; } bcastRoster(); }
    return endGrind(run, r, inRoom);
  }
  async function endGrind(run, r, inRoom) {
    screen = 'result';
    UI.clear();
    const dn = UI.busy('กำลังบันทึก EXP'); let b = null;
    try { b = await bank(run); } finally { dn(); }
    b = b || { gain: 0 };
    const stillIn = inRoom && N && !N.closed;
    const again = stillIn ? () => showRoom() : null, home = () => { leave(); screen = ''; O.back(); };
    await Stage.show(null); Stage.setLook(O.spec.look, { forge: O.spec.forge, pose: run.stages ? 'Dance_Loop' : 'Idle_No_Loop' }); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
    const rows = [['ผ่านได้', run.stages + ' ด่าน' + (run.top > run.stages ? ' (ถึงด่าน ' + run.top + ')' : '')]];
    if (run.quiz) rows.push(['ตอบคำถามถูก', run.quiz + ' ข้อ']);
    rows.push(['EXP ต่อสู้ที่ได้', '+' + (b.gain || 0)]);
    if (b.lvl) rows.push(['เลเวลฮีโร่', b.lvl0 && b.lvl > b.lvl0 ? 'Lv.' + b.lvl0 + ' › Lv.' + b.lvl : 'Lv.' + b.lvl]);
    if (b.dayMax) rows.push(['EXP ต่อสู้วันนี้', b.today + ' จาก ' + b.dayMax]);
    const cut = !b.err && Math.round(run.xp) > (b.gain || 0);
    const sub = 'เก็บเลเวลด้วยกัน' + (r.lost ? ' · ' + r.lost : '') + (b.err ? ' · บันทึก EXP ไม่สำเร็จ: ' + b.err : cut ? (b.dayMax && b.today >= b.dayMax ? ' · ครบเพดานของวันนี้แล้ว พรุ่งนี้มาเก็บต่อ' : ' · ครบเพดานต่อรอบแล้ว')
      : b.lvl0 && b.lvl > b.lvl0 ? ' · เลเวลขึ้นแล้ว!' : run.stages ? ' · เก่งมาก ยิ่งไปได้ไกลยิ่งได้ EXP มาก' : ' · ดูวงแดงบนพื้นแล้วหลบให้ทัน ลองใหม่อีกรอบ');
    const got = b.gain || 0;
    UI.result({ win: got > 0 || run.stages > 0, title: got ? 'เก็บได้ ' + got + ' EXP' : r.lost ? 'การเก็บเลเวลหยุดลง' : run.stages ? 'จบรอบเก็บเลเวล' : 'ยังไม่ผ่านด่านแรก', sub, againLabel: 'กลับห้อง' }, rows, again, home);
  }
  async function afterFight(r, ctx) {
    Battle.stop();
    if (ctx.grind) return afterGrind(r, ctx);
    const n = N; if (n) { n.stage = 'lobby'; bcastRoster(); }
    screen = 'result';
    const inRoom = n && N === n && !n.closed;
    const again = inRoom ? () => showRoom() : null, home = () => { leave(); screen = ''; O.back(); };
    await Stage.show(null); Stage.setLook(O.spec.look, { forge: O.spec.forge, pose: r.win ? 'Dance_Loop' : 'Idle_No_Loop' }); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
    if (ctx.pvp) {
      // ดวลกันเอง: อันดับ จำนวนที่ล้มได้ ดาเมจ (ไม่นับคะแนนดวลจัดอันดับ)
      const c = r.c || ctx.count, rank = Array.isArray(r.rank) ? r.rank : [];
      const rows = [['ดวลกัน', c + ' คน']];
      if (r.place) rows.push(['อันดับของฉัน', r.place + ' จาก ' + c]);
      if (!r.lost) rows.push(['ล้มคู่แข่งได้', (r.myKo || 0) + ' คน'], ['ดาเมจที่ทำได้', String(r.myDmg || 0)]);
      if (!r.win && rank[0]) rows.push(['ผู้ชนะ', esc(rank[0].n)]);
      UI.result({ win: r.win, title: r.win ? 'ชนะการดวล!' : r.lost ? 'การดวลหยุดลง' : r.place ? 'อันดับ ' + r.place : 'จบการดวล',
        sub: 'ดวลกันเอง' + (r.lost ? ' · ' + r.lost : r.win ? ' · เก่งที่สุดในห้อง' : ' · หลบให้ทันแล้วตีสวน ลองใหม่อีกรอบ'), againLabel: 'กลับห้อง' }, rows, again, home);
      return;
    }
    const def = Hunt.get(ctx.mon);
    if (r.win) Hunt.save(def.id, r.huntSecs || r.secs || 0);
    const rows = [['ล่าด้วยกัน', ctx.count + ' คน']];
    if (r.win) rows.push(['เวลาที่ใช้', UI.mmss(r.huntSecs || 0)]);
    else if (r.hpLeft != null) rows.push(['พลังบอสที่เหลือ', Math.round(r.hpLeft * 100) + '%']);
    rows.push(['ดาเมจของฉัน', String(Math.round(r.myDmg || 0))]);
    rows.push(['หมดสติรวมทั้งทีม', (r.faints || 0) + ' ครั้ง']);
    if (r.quiz) rows.push(['ตอบคำถามถูก', r.quiz.right + ' จาก ' + r.quiz.total + ' ข้อ']);
    UI.result({ win: r.win, title: r.win ? 'ล่าสำเร็จ!' : r.lost ? 'การล่าหยุดลง' : 'ล่าไม่สำเร็จ', sub: def.th + (r.lost ? ' · ' + r.lost : r.win ? ' · เก่งมากทั้งทีม' : ' · ช่วยกันดูวงแดงบนพื้น แล้วผลัดกันบุก'), againLabel: 'กลับห้อง' },
      rows, again, home);
  }

  /* ตำแหน่งย้อนหลัง 110 มิลลิวินาที แล้วเกลี่ยระหว่างสองข้อมูล ภาพจึงไม่กระตุก */
  function interp(buf, out) {
    const rt = now() - Math.max(110, pumpIv() * 1.7);
    while (buf.length > 2 && buf[1].t <= rt) buf.shift();
    if (!buf.length) return false;
    const a = buf[0], c = buf[1];
    if (c && a.t <= rt) {
      const k = Math.min(1, (rt - a.t) / Math.max(1, c.t - a.t));
      out.x = a.x + (c.x - a.x) * k; out.y = a.y + (c.y - a.y) * k; out.z = a.z + (c.z - a.z) * k; out.r = a.r + K().wrapA(c.r - a.r) * k;
    } else { const q = c && a.t > rt ? a : (c || a); out.x = q.x; out.y = q.y; out.z = q.z; out.r = q.r; }
    return true;
  }

  /* ---------- ร่างเงาของเพื่อน + ส่งท่าของฉัน (ใช้ร่วมกันทั้งล่าบอสและดวลกันเอง) ----------
     o.pvp: ร่างเงาอยู่ในรายการนักสู้ คนละทีมกันหมด ตีโดนตัวเราบนเครื่องเราได้ (ดาเมจที่เราโดนคิดบนเครื่องเรา)
     o.lv: เลเวลเท่ากันทั้งห้อง · o.allow(id): ใครมีร่างในสนามได้ · o.onDrop(g) · o.tagTg(g): ป้ายชื่อสีเด่น · o.tg(): เป้าของฉันที่ส่งไปกับท่าโจมตี */
  function crew(ctx, o) {
    const S = () => Battle.state();
    const host = !!ctx.host, myId_ = N ? N.id : '';
    const ghosts = new Map(), io = {};
    const A = { a: '', k: 1, l: 1, s: 1, f: 0.16, u: '', uk: 0, us: 1, ul: 0, dirty: true }; // ท่าของฉันที่ส่งให้เพื่อน
    const Lx = { hit: false, cds: {}, cls: 0, st: '' };                                     // ไว้จับว่าเพิ่งใช้สกิล
    let lastSend = 0, tagsEl = null;
    const teamOf = (id) => 1 + Math.max(0, (ctx.members || []).findIndex(x => x.id === id));
    function addGhost(mem) {
      const s = S(); if (!s || ghosts.has(mem.id) || mem.id === myId_ || (o.allow && !o.allow(mem.id))) return;
      const g = K().makeFighter({ name: mem.n, look: mem.lk, lvl: o.lv || mem.lv, skills: mem.sk, forge: mem.fg }, o.pvp ? teamOf(mem.id) : 0);
      if (o.pvp) { g.pvp = true; g.alive = false; g.upd = () => { }; } // ดวลกันเอง: อยู่ในรายการนักสู้ (ตีโดน/ชนกันได้) ขยับตามข้อมูลเท่านั้น ขึ้นสนามเมื่อข้อมูลแรกมาถึง
      else s.fighters.splice(s.fighters.indexOf(g), 1); // ล่าบอส: ไม่อยู่ในรายการนักสู้ ไม่ถูกบอสบนเครื่องนี้ตีเอง ไม่ชนกัน
      g.ghost = true; g.pid = mem.id; g.buf = []; g.seen = 0; g.q = false; g.nk = -1; g.nuk = -1; g.ns = 1;
      g.hero.root.visible = false;
      const h = g.hero, play = h.play, up = h.upper, off = h.upperOff;
      h.play = (nm, oo) => g.net ? play(nm, oo) : null; // ท่าทางมาจากเครื่องเจ้าของเท่านั้น
      h.upper = (nm, oo) => { if (g.net) up(nm, oo); };
      h.upperOff = (fd) => { if (g.net) off(fd); };
      ghosts.set(mem.id, g);
      return g;
    }
    function dropGhost(id) {
      const g = ghosts.get(id); if (!g) return;
      ghosts.delete(id);
      const was = g.disposed; g.disposed = true; g.alive = false;
      const s = S(); if (s) { s.scene.remove(g.hero.root); const i = s.fighters.indexOf(g); if (i >= 0) s.fighters.splice(i, 1); }
      g.bubble.dispose(); if (!was) g.hero.dispose(); if (g.tag) g.tag.remove();
      if (o.onDrop) o.onDrop(g);
    }
    async function ghostSync() {
      const s = S(); if (!s || !N) return;
      const ids = new Set([...N.members.keys()]);
      [...ghosts.keys()].forEach(id => { if (!ids.has(id)) dropGhost(id); });
      for (const mem of N.members.values()) {
        if (mem.id === myId_ || ghosts.has(mem.id) || (o.allow && !o.allow(mem.id))) continue;
        try { await Models.need(Models.lookIds(Models.normLook(mem.lk))); } catch (e) { }
        if (S() !== s || !N || !N.members.has(mem.id)) return;
        addGhost(mem);
      }
    }
    const netDo = (g, fn) => { g.net = true; try { fn(); } finally { g.net = false; } };
    function ghostState(g, s) {
      g.buf.push({ t: now(), x: s.x, y: s.y || 0, z: s.z, r: s.r }); if (g.buf.length > 40) g.buf.shift();
      if (!g.seen) { g.pos.set(s.x, s.y || 0, s.z); g.yaw = s.r; g.hero.root.visible = true; }
      g.seen = now();
      if (s.mh) g.maxHp = s.mh;
      if (s.hp < g.hp - 1) g.flash = 1;
      g.hp = s.hp;
      const al = !!s.al;
      if (!g.alive && al) Vfx.pillar(g.pos, { color: o.pvp ? '#ff4f7a' : '#5be3a0' });
      g.alive = al; g.q = !!s.q;
      if (s.k !== g.nk) { g.nk = s.k; g.ns = s.s; netDo(g, () => g.hero.play(s.a, { loop: !!s.l, speed: s.s || 1, restart: true, fade: s.fd != null ? s.fd : 0.14 })); }
      else if (s.s !== g.ns) { g.ns = s.s; netDo(g, () => g.hero.play(s.a, { loop: !!s.l, speed: s.s || 1 })); }
      if (s.uk !== g.nuk) { g.nuk = s.uk; netDo(g, () => { if (s.u) g.hero.upper(s.u, { loop: !!s.ul, speed: s.us || 1 }); else g.hero.upperOff(0.12); }); }
      g.hero.twist = s.w || 0;
    }
    function ghostTick(g, raw) {
      if (interp(g.buf, io)) { g.pos.set(io.x, io.y, io.z); g.yaw = io.r; }
      g.hero.root.rotation.y = g.yaw;
      g.st += raw;
      if (g.state === 'skill' && g.st > (g.lockL || 0.5)) g.state = 'idle';
      ['reflect', 'atkUp', 'counter', 'guard', 'slow', 'rapid'].forEach(k => { if (g.buffs[k] > 0) g.buffs[k] -= raw; });
      if (g.forceT && (now() > g.forceTt || !g.forceT.alive)) g.forceT = null;
      g.kb.set(0, 0, 0); g.leap = g.dash = g.launch = null; // ตำแหน่งมาจากเครื่องเจ้าของเท่านั้น
      if (g.flash > 0) { g.flash = Math.max(0, g.flash - raw * 8); g.hero.setHit(g.flash * 0.32); }
      g.lagHp += (g.hp - g.lagHp) * Math.min(1, raw * 2.5);
      g.hero.update(raw);
    }
    /* เล่นท่าโจมตี/สกิล/ท่าไม้ตายของเพื่อนซ้ำบนจอเรา
       ล่าบอส: ร่างเงาทำดาเมจไม่ได้ ดาเมจจริงส่งมาจากเครื่องเพื่อน · ดวลกันเอง: ท่าที่โดนตัวเราบนจอเรา = โดนจริง (tg = เป้าที่เพื่อนเล็งอยู่) */
    function replay(g, k, i, tg) {
      const s = S(); if (!s || s.over || !g || !g.alive) return;
      if (k === 'dg') { if (g.cls.dodgeCd) g.buffs.counter = 1.3; return; } // คู่มีดหลบแล้วพร้อมตีสวน
      if (o.pvp) { g.forceT = tg === myId_ ? s.player : (tg && ghosts.get(tg)) || null; g.forceTt = now() + 2500; }
      const fz = s.frozen; s.frozen = false;
      g.state = 'idle'; g.cds = {}; g.st = 0;
      try {
        if (k === 'sk') K().useSkill(g, i | 0);
        else if (k === 'cs') K().useClassSkill(g);
        else if (k === 'ul') { g.ult = 100; K().useUlt(g); }
        else if (k === 'at') { const a = (K().ATK[g.style] || K().ATK.blade)[i | 0]; if (a) K().doHit(g, a); }
      } catch (e) { console.warn('party replay', e); }
      s.frozen = fz;
    }

    /* ----- ท่าของฉัน: จดทุกครั้งที่เปลี่ยน แล้วส่งไปพร้อมตำแหน่ง ----- */
    function recAnim(h) {
      const play = h.play, up = h.upper, off = h.upperOff;
      A.a = h.curName || Models.idleFor(S().player.style);
      h.play = (nm, oo) => {
        const r = play(nm, oo); oo = oo || {};
        if (r) {
          const sp = oo.speed || 1;
          if (oo.restart || nm !== A.a) { A.k++; A.a = nm; A.l = oo.loop ? 1 : 0; A.s = sp; A.f = oo.fade != null ? oo.fade : 0.16; A.dirty = true; }
          else if (oo.speed != null && Math.abs(sp - A.s) > 0.08) { A.s = sp; A.dirty = true; }
        }
        return r;
      };
      h.upper = (nm, oo) => { up(nm, oo); oo = oo || {}; A.uk++; A.u = nm; A.us = oo.speed || 1; A.ul = oo.loop ? 1 : 0; A.dirty = true; };
      h.upperOff = (fd) => { off(fd); if (A.u) { A.u = ''; A.uk++; A.dirty = true; } };
    }
    function myState() {
      const s = S(), p = s.player;
      return { t: 'p', x: r2(p.pos.x), y: r2(p.pos.y), z: r2(p.pos.z), r: r2(p.yaw), a: A.a, k: A.k, l: A.l, s: r2(A.s), fd: A.f, u: A.u, uk: A.uk, us: r2(A.us), ul: A.ul,
        w: r2(p.hero.twist || 0), hp: Math.round(p.hp), mh: p.maxHp, al: p.alive ? 1 : 0, q: s.quizOpen ? 1 : 0 };
    }
    function sendFx(k, i) {
      const m = { t: 'fx', k, i };
      if (o.tg) { const t = o.tg(); if (t) m.tg = t; }
      if (host) { m.f = myId_; bcast(m); } else toHost(m);
    }
    function detectFx() {
      const p = S().player;
      const hitNow = p.state === 'atk' && !!p.hitDone;
      if (hitNow && !Lx.hit) { const sq = K().ATK[p.style] || K().ATK.blade, i = sq.indexOf(p.atkDef); if (i >= 0) sendFx('at', i); }
      Lx.hit = hitNow;
      p.skills.forEach((sk, i) => { if (!sk) return; const c = p.cds[sk.id] || 0; if (c > (Lx.cds[sk.id] || 0) + 0.05) sendFx('sk', i); Lx.cds[sk.id] = c; });
      const cc = p.cds.cls || 0; if (cc > Lx.cls + 0.05) sendFx('cs', 0); Lx.cls = cc;
      if (p.state === 'ult' && Lx.st !== 'ult') sendFx('ul', 0);
      if (o.pvp && p.state === 'dodge' && Lx.st !== 'dodge') sendFx('dg', 0);
      Lx.st = p.state;
    }
    /* ส่งตำแหน่ง/ท่าของฉัน 20 ครั้งต่อวินาที (เปลี่ยนท่าแล้วส่งเร็วขึ้น) */
    function pump(t) {
      const iv = pumpIv();
      if (t - lastSend > iv || (A.dirty && t - lastSend > iv / 2)) {
        lastSend = t; A.dirty = false;
        const st = myState();
        if (host) { st.f = myId_; bcast(st, true); } else toHost(st, true);
      }
    }

    /* ----- ป้ายชื่อบนหัว ----- */
    function mountTags() { tagsEl = document.createElement('div'); tagsEl.className = 'pty-tags'; document.getElementById('ui').appendChild(tagsEl); }
    function placeTags() {
      const s = S(), cam = s.cam, rect = Engine.renderer.domElement.getBoundingClientRect();
      ghosts.forEach(g => {
        if (!g.tag) { g.tag = document.createElement('div'); g.tag.className = 'pty-tag' + (o.pvp ? ' en' : ''); g.tag.innerHTML = '<span></span><i class="hb"><u></u></i>'; g.tag.firstChild.textContent = g.name; g.tagBar = g.tag.querySelector('u'); tagsEl.appendChild(g.tag); }
        { const k = Math.max(0, Math.min(1, g.hp / (g.maxHp || 1))), w = (k * 100).toFixed(0) + '%'; if (g.tagW !== w) { g.tagW = w; g.tagBar.style.width = w; g.tagBar.className = k < 0.3 ? 'lo' : k < 0.6 ? 'mid' : ''; } } // หลอดพลังเหนือหัวเพื่อน
        tv.copy(g.pos); tv.y += 2.05 * g.scale; tv.project(cam);
        const vis = g.seen && tv.z < 1 && Math.abs(tv.x) < 1.15 && Math.abs(tv.y) < 1.15;
        g.tag.style.display = vis ? '' : 'none';
        if (vis) g.tag.style.transform = `translate(${(rect.left + (tv.x + 1) / 2 * rect.width).toFixed(1)}px, ${(rect.top + (1 - tv.y) / 2 * rect.height).toFixed(1)}px) translate(-50%, -100%)`;
        g.tag.classList.toggle('ko', !g.alive);
        g.tag.classList.toggle('tg', !!(o.tagTg && o.tagTg(g)));
      });
    }
    function dispose() { [...ghosts.keys()].forEach(dropGhost); if (tagsEl) tagsEl.remove(); tagsEl = null; }
    return { ghosts, addGhost, dropGhost, ghostSync, ghostState, ghostTick, replay, recAnim, myState, sendFx, detectFx, pump, mountTags, placeTags, dispose };
  }

  /* ---------- โหมดในสนาม ---------- */
  P.mode = function (o) {
    const ctx = o.party, n = N, host = !!ctx.host, myId_ = n ? n.id : '';
    const def = Hunt.get(ctx.mon) || Hunt.LIST[0];
    const S = () => Battle.state();
    const G = ctx.grind || null, run = ctx.run || null, T0 = G ? G.tl : FIGHT_SECS; // G: โหมดเก็บเลเวล (ด่านที่ เวลาที่เหลือ หมดสติสะสม)
    let b = null, boss = null;
    let faints = G ? G.fa : 0, fmax = ctx.fmax || 4, respawn = 0, tl = T0, t0 = now(), endR = null, netMsg = '', aimId = '';
    let myDmg = 0, seq = 0, pend = [], hitDk = 0, pz = 0, roarSent = false;
    let lastSnap = 0, lastHud = 0, hudEl = null, hudKey = '';
    const dealt = {}, aggro = {}, acks = {};
    let aimF = null, aimT = 0;
    const pb = { buf: [] };                                                                  // บอสจำลอง (ลูกทีม)
    let mir = [];                                                                            // วงเตือนที่ลอกจากหัวหน้าห้อง
    const cnt = { st: 0, combo: 0, miss: 0, fl: 0 };                                         // นับข้อความบอส (ให้สคริปต์ทดสอบอ่าน)

    const io = {};
    /* ----- ร่างเงาของเพื่อนร่วมทีม (ใช้ชุดเดียวกับโหมดดวลกันเอง) ----- */
    const C = crew(ctx, { onDrop: (g) => { if (aimF === g) aimF = null; }, tagTg: (g) => aimId === g.pid });
    const { ghosts, addGhost, ghostSync, ghostState, ghostTick, replay, recAnim, detectFx } = C;

    /* ----- บอส: หัวหน้าห้อง ----- */
    const label = (text, cls) => HK().label(b, text, cls);
    const tIdx = (T) => T.shape === 'circle' ? 0 : T.shape === 'cone' ? 1 : 2;
    /* ท่าที่ส่งไปลูกทีม: เลขท่าตามรหัสท่า + ลำดับในท่าชุดสลับท่า (combo สร้างท่าใหม่จากท่าหลัก จึงหาเลขจากตัวท่าตรง ๆ ไม่ได้) */
    const mvI = (mv) => mv ? b.moves.findIndex(x => x.id === mv.id) : -1;
    const mvC = (mv) => mv && mv.combo && b.moves.indexOf(mv) < 0 ? (b.comboI || 0) % mv.combo.length : 0;
    const pos2 = (T) => ({ x: r2(T.mesh.position.x), z: r2(T.mesh.position.z) });
    function setupHost(s) {
      b = HK().makeBoss(s, def, { me: { lvl: ctx.lv }, hpMul: ctx.hpMul, atkMul: ctx.atkMul });
      b.stgMax *= ctx.stgMul;
      boss = b.f;
      /* บอสเดินด้วยเวลาจริง: ตอนหัวหน้าห้องตอบคำถามหรือใช้ท่าไม้ตาย (จอช้าลง) บอสของคนอื่นต้องไม่หยุดตาม */
      const drive = boss.upd; boss.upd = () => { };
      m.drive = (raw) => { const fz = s.frozen; if (s.quizOpen) s.frozen = false; try { drive(boss, raw); } finally { s.frozen = fz; } };
      const h = boss.hero, play = h.play, hold = h.hold;
      let la = { n: '', sp: 1 };
      h.play = (nm, oo) => {
        oo = oo || {};
        const sp = oo.speed || 1;
        if (oo.restart || nm !== la.n || Math.abs(sp - la.sp) > 0.05) { la = { n: nm, sp }; bcast({ t: 'ba', n: nm, o: { loop: oo.loop ? 1 : 0, speed: sp, restart: oo.restart ? 1 : 0, fade: oo.fade, at: oo.at } }); }
        return play(nm, oo);
      };
      h.hold = (v) => { bcast({ t: 'bh', v }); return hold(v); };
      const fl = h.flinch; h.flinch = (k) => { bcast({ t: 'fl', k: r2(k || 1) }, true); return fl(k); }; // สะดุ้งตอนโดนตี/ลงพื้น
      const od = boss.onDamaged;
      boss.onDamaged = (d, oo, src) => {
        od(d, oo, src);
        const id = src === s.player ? myId_ : (src && src.pid) || '';
        if (src === s.player) { myDmg += d; src.ult = Math.min(100, src.ult + d / boss.maxHp * 340 * (ctx.pm - 1) * ctx.gs); }
        if (id) { dealt[id] = (dealt[id] || 0) + d; aggro[id] = (aggro[id] || 0) + d; }
        bcast({ t: 'dn', d: Math.round(d), f: id });
      };
      const ofz = boss.onFreeze;
      boss.onFreeze = (L) => { const r = ofz(L); if (r) bcast({ t: 'fz', L: r2(b.frozenT) }); return r; };
    }
    function snap() {
      const f = boss, h = f.hero, L = h.lean, cur = h.cur;
      return { t: 'b', x: r2(f.pos.x), y: r2(f.pos.y), z: r2(f.pos.z), r: r2(f.yaw), hp: Math.round(f.hp), mh: f.maxHp, st: b.st, sq: b.seq || 0,
        mi: mvI(b.mv), ci: mvC(b.mv), rg: b.rage ? 1 : 0,
        // ท่าที่เล่นอยู่ + ความเร็วท่า (ท่าเดินปรับความเร็วตามก้าวจริง ท่าลุกเล่นย้อนกลับ ไม่ผ่าน play) + เอียงตัว/หันหัว
        cn: h.curName || '', ts: cur ? r2(cur.timeScale) : 1, lp: cur && cur.loop === THREE.LoopRepeat ? 1 : 0, ln: [r2(L.lookT), r2(L.rollT), r2(L.pitchT)], al: f.alive ? 1 : 0, dk: b.dash ? (b.seq || 0) : 0, tg: aimId, ak: acks,
        tl: Math.round(tl), fa: faints, fm: fmax,
        te: b.tele.filter(T => !T.dead).map(T => [tIdx(T), r2(T.mesh.position.x), r2(T.mesh.position.z), r2(T.yaw), r2(T.prog)]) };
    }
    function hostHit(mem, msg) {
      const sq = msg.s | 0; if (sq <= (acks[mem.id] || 0)) return; // ส่งซ้ำหลังต่อใหม่: นับครั้งเดียว
      acks[mem.id] = sq;
      const s = S(); if (!boss || !boss.alive || s.over) return;
      const d = Math.max(0, Math.min(Math.round(+msg.d || 0), Math.round(boss.maxHp * 0.2)));
      if (!d) return;
      const g = ghosts.get(mem.id);
      boss.hp = Math.max(0, boss.hp - d); boss.flash = 1;
      Vfx.num(K().chest(boss), String(d), '');
      boss.onDamaged(d, { heavy: !!msg.h }, g || { pid: mem.id, color: '#5be3a0' });
      if (boss.hp <= 0) K().die(boss, g || s.player);
    }
    function aim() {
      const s = S(); if (!host || !s || !boss) return null;
      const t = now();
      const ok = (f) => f && f.alive && !f.disposed && !(f === s.player ? s.quizOpen : f.q);
      if (!ok(aimF) || t > aimT) {
        aimT = t + 3500 + Math.random() * 1500;
        const cands = [s.player].concat([...ghosts.values()].filter(g => g.seen)).filter(ok);
        let best = null, bs = -1e9;
        cands.forEach(f => {
          const id = f === s.player ? myId_ : f.pid;
          const sc = -f.pos.distanceTo(boss.pos) + (aggro[id] || 0) / boss.maxHp * 60 + Math.random() * 3;
          if (sc > bs) { bs = sc; best = f; }
        });
        aimF = best;
        Object.keys(aggro).forEach(k => { aggro[k] *= 0.5; });
      }
      aimId = aimF ? (aimF === s.player ? myId_ : aimF.pid) : '';
      return aimF || s.player;
    }

    /* ----- บอส: ลูกทีม (บอสจำลองขยับตามหัวหน้าห้อง ตรวจว่าตัวเองโดนตีเอง) ----- */
    function setupPuppet(s) {
      b = HK().makeBoss(s, def, { me: { lvl: ctx.lv }, hpMul: ctx.hpMul, atkMul: ctx.atkMul });
      boss = b.f; pb.t0 = now();
      boss.onFreeze = () => false; // แช่แข็งจริงคิดที่หัวหน้าห้อง แล้วส่งภาพน้ำแข็งมาให้
      boss.onDamaged = (d, oo, src) => {
        if (src === s.player) {
          seq++; const hh = { s: seq, d: Math.round(d), h: oo && oo.heavy ? 1 : 0, t: now() }; pend.push(hh); myDmg += d;
          toHost({ t: 'hit', s: hh.s, d: hh.d, h: hh.h });
          src.ult = Math.min(100, src.ult + d / (boss.maxHp / ctx.pm) * 340 * ctx.gs);
        }
        if (boss.hp < 1) boss.hp = 1; // บอสล้มเมื่อหัวหน้าห้องบอกเท่านั้น
      };
      boss.upd = (ff, dt) => {
        const raw = Engine.clock.raw || dt;
        if (interp(pb.buf, io)) { boss.pos.set(io.x, io.y, io.z); boss.yaw = io.r; }
        if (boss.flash > 0) { boss.flash = Math.max(0, boss.flash - raw * 8); boss.hero.setHit(boss.flash * 0.3); }
        boss.lagHp += (boss.hp - boss.lagHp) * Math.min(1, raw * 2.5);
        HK().tickTeles(raw);
        boss.hero.root.rotation.y = boss.yaw;
        if (pz > 0) { pz -= raw; boss.hero.update(0); } else boss.hero.update(raw * (b.rage ? 1.16 : 1));
        if (!boss.alive) return;
        HK().stepSound(b, raw);
        const mv = b.mv;
        if (!pb.roared && b.st === 'intro' && (now() - pb.t0) / 1000 > b.introL - 0.95) { pb.roared = true; Sfx.play('mvoice', { mon: def.id, kind: 'roar', at: boss.pos }); }
        if (b.st === 'rest' && Math.random() < 0.08) Vfx.burst(boss.pos.clone().setY(boss.hero.height * 0.85), { n: 2, color: '#bfe9ff', speed: 1.5, size: 0.16 });
        if (b.st === 'down' && Math.random() < 0.05) Phys.dust(boss.pos.clone().add(tmp.set(Math.random() * 2 - 1, 0, Math.random() * 2 - 1)), { n: 1, size: 0.6, out: 0.4, spread: 0.3 });
        if (b.st === 'act' && mv && mv.kind === 'dash') {
          if (pb.dk !== b.dk) { pb.dk = b.dk; pb.dashFrom = boss.pos.clone(); }
          if (Math.random() < 0.5) Phys.dust(boss.pos.clone(), { n: 1, size: 1.0, out: 1.0, spread: 0.6, up: 0.6 });
          if (mv.fx === 'furrow' && Math.random() < 0.4) Phys.rocks(boss.pos, { n: 1, speed: 3, up: 4, size: 0.14 });
          if (mv.fx === 'spark' && Math.random() < 0.7) Vfx.burst(boss.pos.clone().setY(boss.hero.height * 0.4), { n: 3, color: '#9ff6ff', color2: '#38e8ff', speed: 3, up: 2, size: 0.18 });
          const me = s.player;
          if (b.dk && b.dk !== hitDk && me.alive && !s.quizOpen) {
            tmp.subVectors(me.pos, boss.pos).setY(0);
            if (tmp.length() < boss.radius + me.radius + 0.35) { hitDk = b.dk; K().damage(boss, me, mv.dmg * (b.rage ? 1.1 : 1), { heavy: mv.heavy, kb: mv.kb }); s.shake = 0.35; Phys.impact(me.pos.clone(), { r: 1.6, rocks: 8, dust: 6, hot: 0.4, size: 0.16 }); }
          }
        }
      };
    }
    const teleColor = (mv) => { const Z = HK().ZONES; return !mv ? '#ff3d2e' : mv.kind === 'zone' ? (Z[mv.zfx || 'spore'] || Z.spore).col : (mv.ball === 'fire' || mv.fx === 'fireRing') ? '#ff7a1a' : '#ff3d2e'; };
    const mvCache = {};
    function mvOf(i, c) {
      const base = b.moves[i]; if (!base) return null; // ท่ากระโดดถอย (ไม่ตีใคร) ไม่อยู่ในรายการ
      if (!c || !base.combo) return base;
      const k = i + ':' + c; return mvCache[k] || (mvCache[k] = Object.assign({}, base, base.combo[c % base.combo.length]));
    }
    const SHAPE = ['circle', 'cone', 'rect'];
    function bossSnap(sn) {
      const s = S();
      pb.buf.push({ t: now(), x: sn.x, y: sn.y || 0, z: sn.z, r: sn.r }); if (pb.buf.length > 40) pb.buf.shift();
      if (pb.buf.length === 1) { boss.pos.set(sn.x, sn.y || 0, sn.z); boss.yaw = sn.r; }
      const ack = (sn.ak || {})[myId_] || 0;
      const tn = now(); pend = pend.filter(h => h.s > ack && tn - h.t < 8000);
      boss.maxHp = sn.mh || boss.maxHp;
      boss.hp = Math.max(sn.al ? 1 : 0, sn.hp - pend.reduce((a, h) => a + h.d, 0));
      tl = sn.tl; faints = sn.fa; fmax = sn.fm || fmax; aimId = sn.tg || '';
      const mv = sn.mi >= 0 ? mvOf(sn.mi, sn.ci) : null;
      syncPose(sn);
      if (sn.rg && !b.rage) boss.hero.setRim('#ff3355', 0.9);
      b.rage = !!sn.rg; b.dk = sn.dk;
      if (sn.sq !== b.seq && sn.st === 'wind' && mv) { label(mv.th, 'info'); if (mv.kind !== 'hit' || Math.random() < (mv.heavy ? 0.75 : 0.35)) Sfx.play('mvoice', { mon: def.id, kind: 'growl', at: boss.pos, vol: 0.8 }); }
      b.seq = sn.sq;
      if (sn.st !== b.st) {
        const was = b.st; b.st = sn.st;
        if (was === 'act' && b.mv && b.mv.fx === 'furrow' && pb.dashFrom) { Phys.decal(pb.dashFrom, { kind: 2, len: pb.dashFrom.distanceTo(boss.pos), yaw: Math.atan2(boss.pos.x - pb.dashFrom.x, boss.pos.z - pb.dashFrom.z), w: 1.6, hot: 0.5, life: 3.5 }); pb.dashFrom = null; }
        if (sn.st === 'act' && mv) HK().actSound(b, mv);
        else if (sn.st === 'stag') { label('เซ!', 'info'); Sfx.play('mvoice', { mon: def.id, kind: 'hurt', at: boss.pos }); }
        else if (sn.st === 'down') {
          label('ล้มแล้ว! บุกเลย', 'crit'); Engine.flash('#ffd34f', 0.18); s.shake = Math.max(s.shake, 0.35);
          Sfx.play('mvoice', { mon: def.id, kind: 'hurt', at: boss.pos }); setTimeout(() => Sfx.play('topple', { at: boss.pos }), 380);
          Phys.dust(boss.pos, { n: 8, size: 1.2, out: 2.4, spread: boss.radius }); Phys.rocks(boss.pos, { n: 8, speed: 4, up: 4, size: 0.18, ring: boss.radius });
        } else if (sn.st === 'rest') { label('หอบเหนื่อย! โอกาสโจมตี', 'info'); Sfx.play('mvoice', { mon: def.id, kind: 'growl', at: boss.pos, vol: 0.55 }); }
        else if (sn.st === 'roar') { label(def.th + ' คลั่งแล้ว!', 'crit'); Sfx.play('mvoice', { mon: def.id, kind: 'roar', at: boss.pos }); }
        else if (sn.st === 'idle' && was === 'intro') { /* เริ่มสู้ */ }
      }
      b.mv = mv;
      if (!sn.al && boss.alive) {
        boss.alive = false; b.st = 'dead'; b.zones.forEach(z => { z.dead = true; });
        Sfx.play('mvoice', { mon: def.id, kind: 'die', at: boss.pos }); setTimeout(() => Sfx.play('topple', { at: boss.pos }), 750);
        Vfx.burst(K().chest(boss), { n: 26, color: def.color, color2: '#ffffff', speed: 7 });
      }
      // วงเตือนบนพื้น: ลอกตำแหน่งและความคืบหน้าจากหัวหน้าห้อง
      const te = sn.te || [];
      for (let i = 0; i < te.length; i++) {
        const [sh, x, z, yaw, pr] = te[i];
        let T = mir[i];
        if (!T || T.dead || T.sh !== sh || T.sq !== sn.sq) {
          if (T) T.kill();
          T = HK().makeTele(s, SHAPE[sh] || 'circle', { r: mv ? mv.r : 2, a: mv ? mv.a : 0.8, len: mv ? mv.len : 6, w2: mv ? mv.w2 : 2, color: teleColor(mv) });
          T.sh = sh; T.sq = sn.sq; mir[i] = T;
        }
        T.place({ x, z }, yaw); T.set(pr);
      }
      for (let i = te.length; i < mir.length; i++) if (mir[i]) mir[i].kill();
      mir.length = te.length;
    }
    /* ท่าโจมตีที่หัวหน้าห้องบอกว่า "ตีลงแล้ว": ตรวจบนเครื่องนี้ว่าเราอยู่ในวงไหม */
    /* ท่าทางของบอสจำลองให้ตรงกับหัวหน้าห้อง: ความเร็วท่า ท่าที่ค้าง/หลุด เอียงตัว หันหัว */
    function syncPose(sn) {
      const h = boss.hero;
      if (sn.ln) { const L = h.lean; L.lookT = sn.ln[0]; L.rollT = sn.ln[1]; L.pitchT = sn.ln[2]; }
      if (!sn.cn) return;
      if (h.curName !== sn.cn) {
        // ข้อความเปลี่ยนท่าหายหรือมาช้า (เช่น เข้าร่วมกลางคัน): เล่นท่าเดียวกับหัวหน้าห้องเอง
        if (!pb.mis) pb.mis = now(); else if (now() - pb.mis > 350) { h.play(sn.cn, { loop: !!sn.lp, speed: sn.ts || 1, fade: 0.2 }); pb.mis = 0; }
        return;
      }
      pb.mis = 0;
      const a = h.cur;
      if (a && sn.ts != null && Math.abs(a.timeScale - sn.ts) > 0.04) { a.timeScale = sn.ts; if (sn.ts !== 0) a.paused = false; }
    }
    function simStrike(msg) {
      const s = S(), mv = mvOf(msg.i, msg.c);
      cnt.st++; if (msg.c) cnt.combo++; if (!mv) cnt.miss++;
      if (!mv || s.over) return;
      const T = HK().makeTele(s, mv.shape || 'circle', { r: mv.r, a: mv.a, len: mv.len, w2: mv.w2, ghost: true });
      T.place({ x: msg.x, z: msg.z }, msg.y || 0);
      HK().strike(s, b, mv, T);
    }
    function simBall(msg) {
      const s = S(), mv = mvOf(msg.i, msg.c); if (!mv || s.over) return;
      const T = HK().makeTele(s, 'circle', { r: mv.r, color: teleColor(mv) });
      T.place({ x: msg.x, z: msg.z }, 0);
      HK().throwBall(s, b, mv, T, msg.d || 0);
    }
    function simZone(msg) {
      const s = S(), mv = mvOf(msg.i, msg.c); if (!mv || s.over) return;
      const T = HK().makeTele(s, 'circle', { r: mv.r, color: teleColor(mv) });
      T.place({ x: msg.x, z: msg.z }, 0);
      HK().sporeZone(s, b, mv, T);
    }
    function simRoar() {
      const s = S(), f = boss, me = s.player;
      s.shake = 0.5; Engine.flash('#ff2e63', 0.18); Sfx.play('mimpact', { at: f.pos, heavy: true });
      Vfx.ring(f.pos, { color: '#ff4f7a', radius: 7, dur: 0.6, k: 2 });
      Phys.dustRing(f.pos, f.radius, { n: 18, out: 7, size: 1.2 });
      Phys.rocks(f.pos, { n: 14, speed: 7, up: 5, size: 0.18, ring: f.radius });
      if (me.alive && me.pos.distanceTo(f.pos) < 7.5) { tmp.subVectors(me.pos, f.pos).setY(0).normalize(); me.kb.addScaledVector(tmp, 9); }
    }

    /* ----- กล่องเพื่อนร่วมทีม + ป้ายชื่อบนหัว ----- */
    function buildHud() {
      const ui = document.getElementById('ui');
      hudEl = document.createElement('div'); hudEl.className = 'pty-hud'; ui.appendChild(hudEl);
      C.mountTags();
    }
    function renderHud() {
      const t = now();
      const all = [...ghosts.values()], few = hudPick(all, (g) => aimId === g.pid);
      const html0 = few.map(g => {
        const pct = Math.max(0, Math.min(100, g.hp / (g.maxHp || 1) * 100));
        const stx = !g.seen || t - g.seen > 3000 ? 'สัญญาณขาด' : !g.alive ? 'หมดสติ รอฟื้น' : g.q ? 'กำลังตอบคำถาม' : 'สู้อยู่';
        return `<div class="pm ${g.alive ? '' : 'ko'}">${esc(g.name)} <small>Lv.${g.lvl}</small>${aimId === g.pid ? '<em>เป้าบอส</em>' : ''}<div class="bar"><i class="${pct < 30 ? 'lo' : pct < 60 ? 'mid' : ''}" style="width:${pct.toFixed(1)}%"></i></div><span class="s">${stx}<b>${Math.max(0, Math.round(g.hp))} / ${Math.round(g.maxHp || 0)}</b></span></div>`;
      }).join('');
      const html = html0 ? `<div class="ph">ปาร์ตี้ ${ghosts.size + 1} คน</div>` + html0 + (all.length > few.length ? `<div class="pmore">เพื่อนอีก ${all.length - few.length} คน · หมดสติอยู่ ${all.filter(g => !g.alive).length} คน</div>` : '') : '';
      if (html !== hudKey) { hudKey = html; hudEl.innerHTML = html; }
    }
    /* ----- ควิซทีม (9 ธ.ค. 69): คริสตัลดวงเดียวกันทั้งห้อง ใครเก็บ ทุกคนได้ข้อเดียวกัน (จากขอบเขตของหัวหน้าห้อง)
       บอสกับเวลาหยุดรอ · ตอบถูกมากกว่าผิด = บัฟทั้งทีม · โชว์ effect ที่ตัวคนตอบถูก/ผิด
       ข้อความ: cs (หัวหน้า›ทุกคน คริสตัลเกิด) ct (ลูกทีม›หัวหน้า เก็บแล้ว) cq (หัวหน้า›ทุกคน เริ่มข้อ) qa (คำตอบของแต่ละคน) qr (ผลทีม) ----- */
    let tq = null, tqEl = null;
    const TQ_BUFF = 15;
    function tqNames() { const a = [{ id: myId_, n: 'ฉัน' }]; ghosts.forEach(g => { if (g.seen && now() - g.seen < 4000) a.push({ id: g.pid, n: g.name }); }); return a; }
    function tqStrip() {
      if (!tq) return;
      if (!tqEl) { tqEl = document.createElement('div'); tqEl.className = 'tq'; const u = document.getElementById('ui'); u.appendChild(tqEl); u.classList.add('tq-on'); }
      const list = tq.names, r = list.filter(x => tq.ans[x.id] === 1).length, w = list.filter(x => tq.ans[x.id] === 0).length;
      tqEl.innerHTML = `<b>ควิซทีม</b><span class="g">ถูกมากกว่าผิด ได้บัฟทั้งทีม</span><div class="l">${list.map(x => `<i class="${tq.ans[x.id] === 1 ? 'ok' : tq.ans[x.id] === 0 ? 'no' : ''}">${esc(x.n)}<em>${tq.ans[x.id] === 1 ? 'ถูก' : tq.ans[x.id] === 0 ? 'ผิด' : 'กำลังคิด'}</em></i>`).join('')}</div><span class="sc"><u class="ok">ถูก ${r}</u><u class="no">ผิด ${w}</u></span>`;
    }
    function tqAns(pid, ok) {
      const s = S(); if (!tq || !s || tq.ans[pid] != null) return;
      tq.ans[pid] = ok ? 1 : 0;
      if (!tq.names.some(x => x.id === pid)) { const g = ghosts.get(pid); tq.names.push({ id: pid, n: g ? g.name : 'เพื่อน' }); }
      const f = pid === myId_ ? s.player : ghosts.get(pid);
      if (f && (pid === myId_ || f.hero.root.visible)) {
        const top = K().chest(f).setY(f.pos.y + 2.5 * (f.scale || 1));
        if (ok) { Vfx.pillar(f.pos, { color: '#3ddc84', h: 5, r: 0.7, dur: 0.9 }); Vfx.burst(top, { n: 14, color: '#3ddc84', color2: '#ffffff', speed: 3.5 }); Vfx.num(top, 'ตอบถูก!', 'heal'); }
        else { Vfx.burst(top, { n: 18, color: '#ff5470', color2: '#5a2a3a', speed: 4.5 }); Vfx.num(top, 'ตอบผิด', 'crit'); }
        if (pid !== myId_) Sfx.play(ok ? 'right' : 'wrong', { at: f.pos, vol: 0.45 });
      }
      tqStrip();
    }
    function tqStart(item) {
      const s = S(); if (!s || s.over || endR || tq || !item || !item.opts) return;
      Battle.dropCrystal();
      let res; const hold = new Promise(r => { res = r; });
      const q = tq = { ans: {}, res, t: now(), names: tqNames() };
      tqStrip();
      setTimeout(() => { if (tq === q) tqEnd(null); }, 36000); // หัวหน้าห้องหลุดกลางข้อ: ไม่ค้าง
      Battle.askQuiz(s.player, 'ควิซทีม · ตอบถูกมากกว่าผิดได้บัฟทั้งทีม', { item, hold: () => hold,
        onAnswer: (ok) => { tqAns(myId_, ok); if (host) bcast({ t: 'qa', f: myId_, ok: ok ? 1 : 0 }); else toHost({ t: 'qa', ok: ok ? 1 : 0 }); } });
    }
    function tqHostStart() { // หัวหน้าห้อง: เลือกข้อจากขอบเขตของตัวเองแล้วส่งให้ทุกคน
      if (!host || tq || endR) return;
      const it = Quiz.next(); if (!it) return;
      const item = { id: it.id, q: it.q, opts: it.opts, why: it.why, ctx: it.ctx, code: it.code, tbl: it.tbl, title: it.title, family: it.family, course: it.course, ch: it.ch };
      bcast({ t: 'cq', it: item }); tqStart(item);
    }
    function tqHostTick() {
      if (!host || !tq) return;
      const need = tqNames().map(x => x.id);
      if (!need.every(id => tq.ans[id] != null) && now() - tq.t < 23000) return;
      const v = Object.values(tq.ans), r = v.filter(x => x === 1).length, w = v.length - r + need.filter(id => tq.ans[id] == null).length;
      bcast({ t: 'qr', r, w }); tqEnd({ r, w });
    }
    function tqEnd(res) {
      const q = tq; if (!q) return; tq = null;
      if (tqEl) { const el = tqEl; tqEl = null; el.classList.add('out'); setTimeout(() => { el.remove(); if (!tqEl) document.getElementById('ui').classList.remove('tq-on'); }, 1800); }
      q.res();
      const s = S(); if (!s || s.over || !res) return;
      const p = s.player;
      if (res.r > res.w) {
        Quiz.teamBuff(); p.buffs.team = TQ_BUFF; p.ult = Math.min(100, p.ult + 40); if (p.alive) K().heal(p, p.maxHp * 0.2);
        Vfx.banner('บัฟทีม! โจมตีแรงขึ้น ' + TQ_BUFF + ' วินาที', 'go'); Sfx.play('win');
        [p, ...ghosts.values()].forEach(f => { if (f === p || f.hero.root.visible) Vfx.pillar(f.pos, { color: '#ffd34f', h: 7, r: 1 }); });
        Engine.shake && Engine.shake(0.25);
      } else Vfx.banner('ถูก ' + res.r + ' ผิด ' + res.w + ' · ยังไม่ได้บัฟทีม', 'lose');
    }
    /* ----- ตัวโหมด ----- */
    const m = {
      id: 'party', goal: G ? 'ล้มมอนสเตอร์ให้ได้มากด่านที่สุดก่อนหมดเวลา · เก็บคริสตัลแล้วทุกคนตอบ ถูกมากกว่าผิดได้บัฟทีม' : 'ช่วยกันล้มบอสก่อนหมดเวลา · เก็บคริสตัลแล้วทุกคนตอบ ถูกมากกว่าผิดได้บัฟทีม', count: !(G && G.f > 1), time: T0, intro: G ? 'ด่าน ' + G.f : 'HUNT!', R: 22, camDist: 8.8, camH: 3.9, lookMix: 0.5,
      crystals: true, crystalEvery: G ? 18 : 24, firstCrystal: G ? 9 : 16, quizTime: 20,
      async setup(s) {
        HK().clearTeles();
        await Monsters.load(def.id);
        if (host) setupHost(s); else setupPuppet(s);
        boss.pos.set(0, 0, -7); boss.yaw = 0;
        const list = ctx.members || [], idx = Math.max(0, list.findIndex(x => x.id === myId_));
        const a = (idx - (list.length - 1) / 2) * 0.45;
        s.player.pos.set(Math.sin(a) * 8, 0, Math.cos(a) * 8); s.player.yaw = Math.PI + a;
        recAnim(s.player.hero);
        list.forEach(x => addGhost(x));
        buildHud();
        t0 = now();
        F = ctl;
        ghostSync();
      },
      aim,
      onStrike(bb, mv, T) { if (host && bb === b && mv.kind !== 'proj') bcast(Object.assign({ t: 'st', i: mvI(mv), c: mvC(mv), y: r2(T.yaw) }, pos2(T))); },
      onBall(bb, mv, T, d) { if (host && bb === b) bcast(Object.assign({ t: 'bl', i: mvI(mv), c: mvC(mv), d: r2(d || 0) }, pos2(T))); },
      onZone(bb, mv, T) { if (host && bb === b) bcast(Object.assign({ t: 'zn', i: mvI(mv), c: mvC(mv) }, pos2(T))); },
      onDeath(f) {
        const s = S();
        if (f === s.player) {
          respawn = 3;
          if (host) faints++; else toHost({ t: 'ko' });
          Vfx.banner('หมดสติ รอฟื้น 3 วินาที', 'lose');
        } else if (f === boss) b.zones.forEach(z => { z.dead = true; });
      },
      onCrystal(pos) { if (host) bcast({ t: 'cs', x: r2(pos.x), z: r2(pos.z) }); },
      onTake() { if (host) tqHostStart(); else toHost({ t: 'ct' }); },
      onQuiz(right, f) {
        if (!right || !f.isPlayer) return;
        K().heal(f, f.maxHp * 0.3);
        if (G) { run.quiz++; run.xp += GR().quiz; Vfx.num(K().chest(f).setY(f.pos.y + 2.4 * f.scale), '+' + GR().quiz + ' EXP', 'heal'); }
      },
      tick(dt) {
        const s = S(), p = s.player, raw = Engine.clock.raw || dt, t = now();
        if (!host && !tq) s.nextCrystal = 999; // คริสตัลเกิดตามหัวหน้าห้องเท่านั้น
        if (host && tq) { t0 += raw * 1000; tqHostTick(); } // ควิซทีม: บอสกับเวลาหยุดรอทุกคนตอบ
        else if (host) {
          if (!s.over) tl = T0 - (t - t0) / 1000;
          m.drive(raw);
          if (b.st === 'roar' && b.roared && !roarSent) { roarSent = true; bcast({ t: 'rr' }); }
          if (b.st !== 'roar') roarSent = false;
        }
        ghosts.forEach(g => ghostTick(g, raw));
        // บอสเดินต่อตลอดเวลา: ระหว่างตอบคำถามหรือใช้ท่าไม้ตาย (จอเราช้าลง) จึงไม่โดนตี
        if (s.quizOpen) p.iframe = Math.max(p.iframe, 0.3);
        if (p.state === 'ult') p.iframe = Math.max(p.iframe, 0.15);
        if (!p.alive && !s.over && !endR) {
          respawn -= raw;
          if (respawn <= 0) {
            const bp = boss.pos, a = Math.atan2(bp.x, bp.z) + Math.PI + (Math.random() - 0.5) * 0.8;
            p.alive = true; p.hp = p.maxHp; p.lagHp = p.maxHp; p.state = 'idle'; p.iframe = 2; p.kb.set(0, 0, 0);
            p.pos.set(Math.sin(a) * 15, 0, Math.cos(a) * 15); p.yaw = a + Math.PI;
            p.hero.setExpr(null); Vfx.pillar(p.pos, { color: '#38e8ff' }); Vfx.num(K().chest(p), 'กลับมาสู้!', 'heal');
          }
        }
        if (!s.over) detectFx();
        C.pump(t);
        if (host && t - lastSnap > 66) { lastSnap = t; bcast(snap(), true); }
        if (t - lastHud > 150) { lastHud = t; renderHud(); }
        C.placeTags();
      },
      hudFoe() { return boss ? { name: def.th + (b && b.rage ? ' · คลั่ง' : ''), hp: boss.hp, maxHp: boss.maxHp, lagHp: boss.lagHp, ult: 0 } : null; },
      hudSub() {
        const st = !b ? '' : b.st === 'down' ? 'ล้มอยู่! โจมตีแรงขึ้น' : b.st === 'rest' ? 'หอบเหนื่อย บุกเลย' : b.st === 'stag' ? 'เซ' : '';
        return (G ? 'ด่าน ' + G.f + ' · EXP ' + Math.round(run.xp) + ' · ' : '') + 'หมดสติรวม ' + faints + '/' + fmax + (aimId === myId_ ? ' · บอสไล่เราอยู่' : '') + (st ? ' · ' + st : '') + (netMsg ? ' · ' + netMsg : '');
      },
      timerText() { const t = Math.max(0, Math.ceil(tl)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); },
      camTarget() { return boss; },
      /* สำหรับสคริปต์ทดสอบ: ดูสถานะอย่างเดียว */
      /* สำหรับสคริปต์ทดสอบ: ตั้งเวลาที่เหลือของหัวหน้าห้อง (วินาที) */
      _tl(sec) { if (host) t0 = now() - (T0 - sec) * 1000; },
      dbg() {
        const s = S();
        return { host, me: myId_, faints, fmax, tl: Math.round(tl), aimId, end: endR ? endR.banner : '', props: s ? s.props.length : 0, floor: G ? G.f : 0, run: run ? { stages: run.stages, top: run.top, quiz: run.quiz, xp: run.xp } : null,
          boss: boss ? { x: r2(boss.pos.x), z: r2(boss.pos.z), hp: Math.round(boss.hp), mh: boss.maxHp, st: b && b.st, alive: boss.alive, anim: boss.hero.curName,
            ts: boss.hero.cur ? r2(boss.hero.cur.timeScale) : 1, look: r2(boss.hero.lean.lookT), mv: b && b.mv ? b.mv.id : '', hit: b && b.mv ? b.mv.shape : '' } : null,
          net: cnt,
          ghosts: [...ghosts.values()].map(g => ({ id: g.pid, name: g.name, x: r2(g.pos.x), z: r2(g.pos.z), alive: g.alive, anim: g.hero.curName, up: g.hero.upperName(), st: g.state, seen: !!g.seen })) };
      },
      check() {
        if (endR) return endR;
        if (!host || !boss) return null;
        let r = null;
        if (G) { // เก็บเลเวล: ล้มได้ = ผ่านด่าน (clr) ไปต่อ เว้นแต่เวลาเหลือไม่ถึง 6 วินาที · หมดเวลา/หมดแรง = จบรอบ (done) EXP ที่เก็บแล้วยังได้
          if (!boss.alive) r = { win: true, clr: 1, done: tl < 6 ? 1 : 0, banner: 'ผ่านด่าน ' + G.f + '!' };
          else if (faints >= fmax) r = { win: false, done: 1, banner: 'หมดแรงทั้งทีม' };
          else if (tl <= 0) r = { win: G.f > 1, done: 1, banner: 'หมดเวลา' };
          if (r) r.g = { f: G.f, tl: Math.max(0, Math.round(tl)), fa: faints };
        }
        else if (!boss.alive) r = { win: true, banner: 'ล่าสำเร็จ!' };
        else if (faints >= fmax) r = { win: false, banner: 'ภารกิจล้มเหลว' };
        else if (tl <= 0) r = { win: false, banner: 'หมดเวลา' };
        if (!r) return null;
        Object.assign(r, { hunt: def.id, faints, huntSecs: Math.round(T0 - Math.max(0, tl)), hpLeft: boss.hp / boss.maxHp, dm: dealt });
        bcast({ t: 'end', r });
        endR = Object.assign({}, r, { myDmg, tok: ctx.tok });
        if (N) N.stage = 'lobby';
        return endR;
      },
      dispose() {
        HK().clearTeles(); mir = [];
        if (b) { b.tele = []; b.zones.forEach(z => { z.dead = true; }); }
        C.dispose();
        if (hudEl) hudEl.remove();
        if (F === ctl) F = null;
      }
    };
    /* ข้อความในสนาม */
    const ctl = {
      over: () => { const s = S(); return !s || s.over || !!endR; },
      ghostSync,
      grind: G,
      /* เก็บเลเวล: หัวหน้าห้องเปิดด่านถัดไปแล้วแต่เครื่องนี้ยังไม่ได้ข่าวว่าด่านนี้จบ (ข้อความหายตอนสายหลุด) = ทีมผ่านด่านนี้แล้ว */
      jump() { if (G && !endR) endR = { win: true, clr: 1, banner: 'ผ่านด่าน ' + G.f + '!', g: { f: G.f, tl: Math.max(0, Math.round(tl)), fa: faints }, faints, myDmg, tok: ctx.tok }; },
      netMsg(t) { netMsg = t; },
      lost(msg) { if (!endR) endR = { win: false, done: 1, banner: G ? 'การเก็บเลเวลหยุดลง' : 'การล่าหยุดลง', lost: msg, faints, hpLeft: boss ? boss.hp / boss.maxHp : 1, myDmg, tok: ctx.tok }; },
      resend() { pend.forEach(h => toHost({ t: 'hit', s: h.s, d: h.d, h: h.h })); }, // ต่อใหม่ได้: ส่งดาเมจที่ค้างซ้ำ (หัวหน้าห้องตัดตัวซ้ำด้วยเลขลำดับ)
      hostRecv(mem, msg) {
        const g = ghosts.get(mem.id);
        switch (msg.t) {
          case 'p': if (g) ghostState(g, msg); msg.f = mem.id; bcast(msg, true, mem.id); break;
          case 'fx': if (g) replay(g, msg.k, msg.i); msg.f = mem.id; bcast(msg, false, mem.id); break;
          case 'hit': hostHit(mem, msg); break;
          case 'ko': if (!endR) faints++; if (g) Vfx.num(K().chest(g), 'หมดสติ', 'info'); break;
          case 'ct': tqHostStart(); break;
          case 'qa': if (tq) { tqAns(mem.id, !!msg.ok); bcast({ t: 'qa', f: mem.id, ok: msg.ok ? 1 : 0 }, false, mem.id); } break;
        }
      },
      clientRecv(msg) {
        const s = S(); if (!s || !boss) return;
        switch (msg.t) {
          case 'p': { const g = ghosts.get(msg.f); if (g) ghostState(g, msg); break; }
          case 'fx': replay(ghosts.get(msg.f), msg.k, msg.i); break;
          case 'b': bossSnap(msg); break;
          case 'ba': { const o2 = msg.o || {}; boss.hero.play(msg.n, { loop: !!o2.loop, speed: o2.speed, restart: !!o2.restart, fade: o2.fade, at: o2.at }); break; }
          case 'bh': boss.hero.hold(msg.v); break;
          case 'fl': cnt.fl++; boss.hero.flinch(+msg.k || 1); break;
          case 'st': simStrike(msg); break;
          case 'bl': simBall(msg); break;
          case 'zn': simZone(msg); break;
          case 'rr': simRoar(); break;
          case 'cs': { const s2 = S(); if (s2 && !s2.crystal && !tq) Battle.spawnCrystal(K().V().set(+msg.x || 0, 0, +msg.z || 0)); break; }
          case 'cq': tqStart(msg.it); break;
          case 'qa': if (msg.f !== myId_) tqAns(msg.f, !!msg.ok); break;
          case 'qr': tqEnd({ r: msg.r | 0, w: msg.w | 0 }); break;
          case 'fz': pz = +msg.L || 0.4; Phys.ice(boss.pos, { n: 12, r: def.radius * 0.9, h: boss.hero.height * 0.55, hold: pz + 0.2 }); Vfx.num(K().chest(boss).setY(boss.hero.height + 0.4), 'แช่แข็ง!', 'info'); break;
          case 'dn': if (msg.f !== myId_) Vfx.num(K().chest(boss), String(msg.d), ''); break;
          case 'end': if (!endR) { endR = Object.assign({}, msg.r, { myDmg, tok: ctx.tok }); if (N) N.stage = 'lobby'; } break;
        }
      }
    };
    return m;
  };

  /* ---------- ดวลกันเอง (PvP): ไม่มีบอส ทุกคนในห้องเป็นศัตรูกัน เหลือคนสุดท้ายชนะ ----------
     - ทุกคนใช้เลเวลเดียวกัน (ค่าเฉลี่ยของห้อง) อาวุธ สกิล ตีบวก ใช้สมดุลเดียวกับโหมดดวล
     - ดาเมจคิดบนเครื่องคนที่โดน: ท่าของเพื่อนเล่นซ้ำบนจอเรา ถ้าโดนตัวเราบนจอเรา = โดนจริง (หลบทันบนจอตัวเอง = หลบได้)
       เราตีร่างเพื่อนบนจอเรา = ประกายไฟอย่างเดียว ตัวเลขดาเมจจริงส่งกลับมาจากเครื่องเพื่อน
     - หมดสติแล้วตกรอบ ไม่ฟื้น · หัวหน้าห้องนับคนตกรอบ ตัดสินผล ส่งเวลาให้ทุกเครื่อง · ช่วงท้ายวงสนามหดเข้ามา บังคับให้เข้าปะทะ */
  const PVP_SECS = 180, RING_AT = 80, RING_END = 20, RING_MIN = 6.5, GRACE = 2.6;
  P.pvp = function (o) {
    const ctx = o.party, host = !!ctx.host, myId_ = N ? N.id : '';
    const S = () => Battle.state();
    const roster = (ctx.members || []).map(x => x.id);
    const nameOf = (id) => { const x = (ctx.members || []).find(m => m.id === id); return x ? x.n : 'เพื่อน'; };
    let tl = PVP_SECS, t0 = now(), endR = null, netMsg = '', lastPv = 0, lastHud = 0, hudEl = null, hudKey = '';
    let ring = null, R0 = 15, ringOn = false, graceT = GRACE, graceN = 0, tgId = '';
    const out = [], kills = {}, dealt = {}, leftAt = {}, feed = [];
    const cnt = { pd: 0, rf: 0, hitG: 0 }; // ให้สคริปต์ทดสอบอ่าน
    const C = crew(ctx, { pvp: true, lv: ctx.lv, allow: (id) => roster.includes(id), tg: () => tgId, tagTg: (g) => g.pid === tgId, onDrop: (g) => { leftAt[g.pid] = now(); } });
    const { ghosts } = C;

    /* ----- ดาเมจ ----- */
    // เราโดนท่าของเพื่อน (คิดบนเครื่องเรา): บอกทุกเครื่องว่าใครตีเราเท่าไร
    function onHurt(d, oo, src) {
      if (!src || !src.ghost) return;
      const m = { t: 'pd', a: src.pid, d: Math.round(d) };
      if (host) { m.v = myId_; gotPd(m); bcast(m); } else toHost(m);
    }
    function gotPd(m) {
      const d = Math.max(0, Math.min(Math.round(+m.d || 0), 99999)); if (!d) return;
      dealt[m.a] = (dealt[m.a] || 0) + d; cnt.pd++;
      if (m.v === myId_) return;
      const g = ghosts.get(m.v);
      if (g) { Vfx.num(K().chest(g), String(d), m.a === myId_ ? 'crit' : ''); g.flash = 1; }
      if (m.a === myId_) { const p = S().player; p.ult = Math.min(100, p.ult + d / ((g && g.maxHp) || p.maxHp) * 70); }
    }
    // เพื่อนสะท้อนท่าของเรากลับมา: คิดดาเมจที่เราโดนบนเครื่องเรา
    function gotRf(m) {
      const s = S(); if (!s || s.over || m.to !== myId_) return;
      const g = ghosts.get(m.f), p = s.player; if (!g || !p.alive) return;
      cnt.rf++;
      K().damage(g, p, Math.max(0.1, Math.min(+m.m || 1, 8)), { reflected: true, heavy: true });
    }
    /* ----- ตกรอบ ----- */
    function gotKo(m) { // หัวหน้าห้องเท่านั้น
      if (!roster.includes(m.v) || out.includes(m.v)) return;
      const kf = { t: 'kf', v: m.v, by: m.by && m.by !== m.v && roster.includes(m.by) ? m.by : '', left: m.left ? 1 : 0 };
      bcast(kf); onKf(kf);
    }
    function onKf(kf) {
      if (!out.includes(kf.v)) out.push(kf.v);
      if (kf.by) kills[kf.by] = (kills[kf.by] || 0) + 1;
      const txt = kf.left ? nameOf(kf.v) + ' ออกจากการดวล' : kf.by ? nameOf(kf.by) + ' ล้ม ' + nameOf(kf.v) + ' แล้ว' : nameOf(kf.v) + ' ตกรอบ';
      feed.push({ t: now(), txt: kf.by === myId_ ? 'คุณล้ม ' + nameOf(kf.v) + ' แล้ว' : kf.v === myId_ ? 'คุณตกรอบ' + (kf.by ? ' (โดย ' + nameOf(kf.by) + ')' : '') : txt, me: kf.by === myId_ || kf.v === myId_ });
      if (feed.length > 4) feed.shift();
      const g = ghosts.get(kf.v); if (g && !kf.left) Vfx.num(K().chest(g), 'ตกรอบ!', 'info');
      if (kf.by === myId_) Vfx.banner('ล้มคู่แข่งได้!', 'win');
      hudKey = '';
    }
    const aliveIds = () => roster.filter(id => !out.includes(id));

    /* ----- วงสนามหดช่วงท้าย ----- */
    function makeRing(s) {
      const geo = new THREE.CylinderGeometry(1, 1, 3.4, 96, 1, true); geo.translate(0, 1.7, 0);
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        uniforms: { uT: { value: 0 }, uA: { value: new THREE.Color('#ff4f7a') }, uB: { value: new THREE.Color('#b44dff') } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform float uT; uniform vec3 uA, uB; varying vec2 vUv;
          void main(){ float h = clamp(vUv.y, 0.0, 1.0); float fade = pow(max(1.0 - h, 0.0), 1.7) * smoothstep(0.0, 0.06, h);
            float band = 0.5 + 0.5 * sin(vUv.x * 150.0 - uT * 3.2 + h * 7.0);
            float spark = pow(max(0.0, sin(vUv.x * 37.0 + uT * 1.3) * sin(h * 9.0 - uT * 2.4)), 6.0);
            vec3 c = mix(uA, uB, clamp(h * 1.4, 0.0, 1.0));
            gl_FragColor = vec4(c * (0.75 + 0.45 * band) + spark * 0.6, fade * (0.24 + 0.18 * band) + spark * fade * 0.45); }`
      });
      ring = new THREE.Mesh(geo, mat); ring.visible = false; ring.renderOrder = 2; ring.frustumCulled = false; s.scene.add(ring);
    }
    function tickRing(s) {
      const k0 = Math.max(0, Math.min(1, (RING_AT - tl) / (RING_AT - RING_END))), k = k0 * k0 * (3 - 2 * k0);
      const R = R0 + (RING_MIN - R0) * k;
      s.R = R; // ขอบสนามที่ทุกคนเดินออกไปไม่ได้ (updFighter ดันกลับเข้าวง)
      if (k0 > 0 && !ringOn && !s.over) { ringOn = true; Vfx.banner('วงสนามกำลังหด!', 'go'); }
      if (ring) { ring.visible = k0 > 0; ring.scale.set(R - 0.55, 1, R - 0.55); ring.material.uniforms.uT.value = Engine.clock.t; }
    }

    /* ----- กล่องคู่แข่ง + ข่าวการล้ม ----- */
    function renderHud() {
      const t = now();
      const all = [...ghosts.values()], few = all.length <= 6 ? all : hudPick(all.filter(g => !out.includes(g.pid)), (g) => tgId === g.pid);
      const html = (all.length > 6 ? `<div class="ph">เหลือ ${aliveIds().length} จาก ${roster.length} คน</div>` : '') + few.map(g => {
        const pct = Math.max(0, Math.min(100, g.hp / (g.maxHp || 1) * 100)), isOut = out.includes(g.pid);
        const stx = isOut ? 'ตกรอบแล้ว' : !g.seen || t - g.seen > 3000 ? 'สัญญาณขาด' : 'สู้อยู่';
        return `<div class="pm en ${isOut ? 'ko' : ''}">${esc(g.name)} <small>ล้ม ${kills[g.pid] || 0}</small>${tgId === g.pid ? '<em>เป้า</em>' : ''}<div class="bar"><i style="width:${pct.toFixed(1)}%"></i></div><span class="s">${stx}</span></div>`;
      }).join('') + feed.filter(f => t - f.t < 6000).map(f => `<div class="kf ${f.me ? 'me' : ''}">${esc(f.txt)}</div>`).join('');
      if (html !== hudKey) { hudKey = html; hudEl.innerHTML = html; }
    }

    /* ----- ตัวโหมด ----- */
    const m = {
      id: 'pvp', pvp: true, count: false, time: PVP_SECS, intro: 'PVP!', R: Math.min(24, 13 + Math.max(2, roster.length)), camDist: 6.2, camH: 3.1, lookMix: 0.36,
      crystals: false, firstCrystal: 9999,
      async setup(s) {
        R0 = s.R;
        const p = s.player, idx = Math.max(0, roster.indexOf(myId_)), c = Math.max(2, roster.length);
        const a = idx / c * Math.PI * 2, rr = Math.min(R0 * 0.72, Math.max(Math.min(8, R0 * 0.55), c * 0.45)); // คนมาก วงยืนกว้างขึ้น ไม่ยืนซ้อนกัน
        p.pos.set(Math.sin(a) * rr, 0, Math.cos(a) * rr); p.yaw = a + Math.PI; // ยืนรอบวง หันเข้ากลางสนาม
        p.onDamaged = onHurt;
        C.recAnim(p.hero);
        (ctx.members || []).forEach(x => C.addGhost(x));
        hudEl = document.createElement('div'); hudEl.className = 'pty-hud'; document.getElementById('ui').appendChild(hudEl);
        C.mountTags(); makeRing(s);
        t0 = now();
        F = ctl;
        C.ghostSync();
      },
      ghostHit(src, dst, mult, oo) {
        const s = S(); if (!dst.alive || s.over) return 0;
        if (oo.reflected && src === s.player) { // เราสะท้อนท่าของเพื่อน: เครื่องเพื่อนคิดดาเมจเอง
          const rf = { t: 'rf', to: dst.pid, m: r2(mult) };
          if (host) { rf.f = myId_; bcast(rf); } else toHost(rf);
          return 0;
        }
        if (src !== s.player) return 0;
        cnt.hitG++;
        const at = oo.at || K().chest(dst);
        dst.flash = 1;
        Vfx.burst(at, { n: oo.heavy ? 18 : 10, color: src.color, color2: '#ffffff', speed: oo.heavy ? 6 : 4.5, size: 0.22 });
        if (!oo.dot) { Sfx.play('hit', { at, heavy: oo.heavy, style: src.style, proj: oo.proj, shield: dst.shield }); Engine.hitstop(oo.heavy ? 0.06 : 0.035); }
        return Math.max(1, Math.round(src.atk * mult * (1 - (dst.def || 0)))); // ค่าประมาณ ให้สกิลดูดเลือดใช้
      },
      onDeath(f, by) {
        const s = S(); if (f !== s.player) return;
        const msg = { t: 'ko', by: by && by.ghost ? by.pid : '' };
        if (host) { msg.v = myId_; gotKo(msg); } else toHost(msg);
        Vfx.banner('ตกรอบ! ดูเพื่อนสู้ต่อ', 'lose');
      },
      tick(dt) {
        const s = S(), p = s.player, raw = Engine.clock.raw || dt, t = now();
        if (host) { if (!s.over) tl = PVP_SECS - (t - t0) / 1000; }
        else if (!s.over) tl -= raw;
        // เริ่มเกม: ยืนนิ่งพร้อมกันครู่หนึ่ง (เครื่องที่โหลดช้ากว่าไม่เสียเปรียบ)
        if (graceT > 0) { const gc = Math.ceil(graceT); if (gc !== graceN && gc >= 1 && gc <= 3) { graceN = gc; Battle.countFx(gc); } graceT -= raw; s.frozen = true; p.iframe = Math.max(p.iframe, 0.6); if (graceT <= 0) { s.frozen = false; Battle.countFx(0, 'สู้!'); } }
        ghosts.forEach(g => C.ghostTick(g, raw));
        const tg = K().target(p); tgId = tg && tg.ghost ? tg.pid : '';
        if (p.state === 'ult') p.iframe = Math.max(p.iframe, 0.15); // ท่าไม้ตาย: จอเราช้าลงคนเดียว
        tickRing(s);
        if (!s.over) C.detectFx();
        C.pump(t);
        if (host) {
          // สถานะตายที่ส่งมากับตำแหน่ง (เผื่อข้อความตกรอบหาย)
          ghosts.forEach(g => { if (g.seen && !g.alive && !out.includes(g.pid)) { g.deadT = g.deadT || t; if (t - g.deadT > 2000) gotKo({ v: g.pid, by: '' }); } else g.deadT = 0; });
          if (t - lastPv > 500) { lastPv = t; bcast({ t: 'pv', tl: Math.round(tl * 10) / 10, o: out }); }
        }
        if (t - lastHud > 150) { lastHud = t; renderHud(); }
        C.placeTags();
      },
      hudFoe() {
        const g = ghosts.get(tgId);
        return g ? { name: g.name, hp: g.hp, maxHp: g.maxHp, lagHp: g.lagHp, ult: 0 } : { name: 'ไม่มีคู่แข่งใกล้ ๆ', hp: 0, maxHp: 1, lagHp: 0, ult: 0 };
      },
      hudSub() {
        const s = S();
        return 'เหลือ ' + aliveIds().length + ' จาก ' + roster.length + ' คน · ล้มได้ ' + (kills[myId_] || 0) + ' คน'
          + (graceT > 0 ? ' · เริ่มใน ' + Math.ceil(graceT) : !s.player.alive ? ' · ตกรอบแล้ว ดูเพื่อนสู้ต่อ' : ringOn ? ' · วงสนามกำลังหด' : '') + (netMsg ? ' · ' + netMsg : '');
      },
      timerText() { const t = Math.max(0, Math.ceil(tl)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); },
      /* สำหรับสคริปต์ทดสอบ: ดูสถานะอย่างเดียว */
      dbg() {
        const s = S(), p = s ? s.player : null;
        return { host, me: myId_, pvp: true, tl: Math.round(tl), R: s ? r2(s.R) : 0, out: out.slice(), kills: Object.assign({}, kills), dealt: Object.assign({}, dealt), tg: tgId, end: endR ? endR.banner : '', net: cnt,
          hp: p ? Math.round(p.hp) : 0, mh: p ? p.maxHp : 0, lv: p ? p.lvl : 0, alive: p ? p.alive : false, x: p ? r2(p.pos.x) : 0, z: p ? r2(p.pos.z) : 0, frozen: s ? !!s.frozen : false,
          ghosts: [...ghosts.values()].map(g => ({ id: g.pid, name: g.name, x: r2(g.pos.x), z: r2(g.pos.z), alive: g.alive, hp: Math.round(g.hp), mh: g.maxHp, lv: g.lvl, team: g.team, anim: g.hero.curName, seen: !!g.seen, inF: s ? s.fighters.includes(g) : false })) };
      },
      _skip(sec) { if (host) t0 -= sec * 1000; }, // สคริปต์ทดสอบ: เลื่อนเวลาไปข้างหน้า (หัวหน้าห้อง)
      check() {
        if (endR) return endR;
        if (!host) return null;
        const s = S(), t = now();
        const alive = roster.filter(id => !out.includes(id) && (id === myId_ || (N && N.members.has(id)) || t - (leftAt[id] || 0) < 15000)); // หลุดไม่เกิน 15 วินาทียังรอได้
        let why = '';
        if (alive.length <= 1) why = alive.length ? 'last' : 'none';
        else if (tl <= 0) why = 'time';
        if (!why) return null;
        // อันดับ: คนที่ยังอยู่เรียงตามพลังชีวิตที่เหลือ แล้วต่อด้วยคนที่ตกรอบทีหลังก่อน
        const hpOf = (id) => { if (id === myId_) return s.player.hp / s.player.maxHp; const g = ghosts.get(id); return g ? g.hp / (g.maxHp || 1) : 0; };
        const rank = alive.slice().sort((a, b) => hpOf(b) - hpOf(a)).concat(out.slice().reverse(), roster.filter(id => !alive.includes(id) && !out.includes(id)));
        const r = { pvp: 1, why, c: roster.length, rank: rank.map(id => ({ id, n: nameOf(id), k: kills[id] || 0, d: Math.round(dealt[id] || 0) })) };
        bcast({ t: 'end', r });
        endR = mkEnd(r);
        if (N) N.stage = 'lobby';
        return endR;
      },
      dispose() {
        C.dispose();
        if (hudEl) hudEl.remove();
        if (ring) { if (ring.parent) ring.parent.remove(ring); ring.geometry.dispose(); ring.material.dispose(); ring = null; }
        if (F === ctl) F = null;
      }
    };
    function mkEnd(r) {
      const rank = Array.isArray(r.rank) ? r.rank : [], i = rank.findIndex(x => x.id === myId_), me = rank[i] || {};
      const win = i === 0;
      const banner = win ? (r.why === 'time' ? 'หมดเวลา! คุณชนะ' : 'ผู้รอดคนสุดท้าย!') : r.why === 'time' ? 'หมดเวลา' : 'จบการดวล';
      return Object.assign({}, r, { win, banner, place: i + 1, myKo: me.k || 0, myDmg: me.d || 0, tok: ctx.tok });
    }
    /* ข้อความในสนาม */
    const ctl = {
      over: () => { const s = S(); return !s || s.over || !!endR; },
      ghostSync: C.ghostSync,
      netMsg(t) { netMsg = t; },
      lost(msg) { if (!endR) endR = { pvp: 1, win: false, banner: 'การดวลหยุดลง', lost: msg, rank: [], c: roster.length, tok: ctx.tok }; },
      resend() { },
      canJoin: (pid) => roster.includes(pid) && !out.includes(pid), // ดวลกันเอง: เข้ากลางคันได้เฉพาะคนในรอบนี้ที่หลุดแล้วต่อใหม่
      bye(pid) { if (host) gotKo({ v: pid, by: '', left: 1 }); },
      hostRecv(mem, msg) {
        const g = ghosts.get(mem.id);
        switch (msg.t) {
          case 'p': if (g) C.ghostState(g, msg); msg.f = mem.id; bcast(msg, true, mem.id); break;
          case 'fx': if (g) C.replay(g, msg.k, msg.i, msg.tg); msg.f = mem.id; bcast(msg, false, mem.id); break;
          case 'pd': msg.v = mem.id; gotPd(msg); bcast(msg, false, mem.id); break;
          case 'rf': msg.f = mem.id; if (msg.to === myId_) gotRf(msg); else bcast(msg, false, mem.id); break;
          case 'ko': gotKo({ v: mem.id, by: msg.by }); break;
        }
      },
      clientRecv(msg) {
        const s = S(); if (!s) return;
        switch (msg.t) {
          case 'p': { const g = ghosts.get(msg.f); if (g) C.ghostState(g, msg); break; }
          case 'fx': C.replay(ghosts.get(msg.f), msg.k, msg.i, msg.tg); break;
          case 'pd': gotPd(msg); break;
          case 'rf': gotRf(msg); break;
          case 'kf': onKf(msg); break;
          case 'pv': tl = +msg.tl || 0; (msg.o || []).forEach(id => { if (!out.includes(id)) out.push(id); }); break;
          case 'end': if (!endR) { endR = mkEnd(msg.r || {}); if (N) N.stage = 'lobby'; } break;
        }
      }
    };
    return m;
  };

  return P;
})();
Battle.modes.party = (o) => Party.mode(o);
Battle.modes.pvp = (o) => Party.pvp(o);

/* ---- 65-stage.js ---- */
/* ===== Stage: ห้องโชว์ฮีโร่ (หน้าหลัก/ตู้แต่งตัว/สร้างฮีโร่) แท่นหมุน ลากหมุนตัวได้
   ใช้ setViewOffset เลื่อนภาพให้ฮีโร่อยู่กลางพื้นที่ว่าง ไม่โดนแผงเมนูบัง ===== */
const Stage = (() => {
  const St = {};
  let w = null, cam = null, hero = null, lookKey = '', theme = 'CS', loop = null, rotY = 0.35, drag = null, spin = 0, aura = null, building = 0;
  St.pad = { r: 0, b: 0, l: 0, t: 0 }; St.zoom = 1;

  function ensure(th) {
    if (w && th === theme) return;
    theme = th || theme;
    w = World.hall(theme);
    cam = new THREE.PerspectiveCamera(30, 1, 0.1, 1200);
    hero && w.scene.add(hero.root);
  }
  St.active = () => !!loop;
  St.show = async function (look, o) {
    o = o || {};
    ensure(o.theme || theme);
    if (!loop) {
      loop = (dt, raw) => {
        if (hero) { hero.update(dt); if (!drag) { rotY += spin * raw; spin *= Math.exp(-raw * 3); } hero.root.rotation.y = rotY + Math.sin(Engine.clock.t * 0.35) * 0.12; }
        w.tick(Engine.clock.t);
        Vfx.update(dt, raw);
        place();
      };
      Engine.loops.add(loop);
      const cv = Engine.renderer.domElement;
      cv.onpointerdown = (e) => { drag = { x: e.clientX, r: rotY }; spin = 0; cv.setPointerCapture(e.pointerId); };
      cv.onpointermove = (e) => { if (!drag) return; const dx = e.clientX - drag.x; const nr = drag.r + dx * 0.012; spin = (nr - rotY) * 30; rotY = nr; };
      cv.onpointerup = cv.onpointercancel = () => { drag = null; };
    }
    Engine.use(w.scene, cam);
    Vfx.attach(w.scene, cam); addAura();
    if (look) await St.setLook(look, o);
    return St;
  };
  St.setLook = async function (look, o) {
    o = o || {};
    look = Models.normLook(look);
    const key = JSON.stringify(look) + '|' + (o.forge || 0);
    if (key === lookKey && hero) return hero;
    const my = ++building;
    await Models.need(Models.lookIds(look));
    if (my !== building) return hero;
    const nh = Models.buildHero(look, { forge: o.forge || 0 });
    if (hero) { w.scene.remove(hero.root); hero.dispose(); }
    hero = nh; lookKey = key; w.scene.add(hero.root);
    Vfx.attach(w.scene, cam); addAura();
    if (o.pose) { hero.play(o.pose, { restart: true, speed: 1.1 }); setTimeout(() => hero === nh && hero.play(Models.idleFor(hero.style), { loop: true, fade: 0.3 }), Models.clipDur(o.pose) * 900); }
    return hero;
  };
  St.pose = (name, back) => { if (!hero) return; hero.play(name, { restart: true }); if (back !== false) setTimeout(() => hero && hero.play(Models.idleFor(hero.style), { loop: true, fade: 0.3 }), Models.clipDur(name) * 1000); };
  St.expr = (n, v) => hero && hero.setExpr(n, v);
  St.hero = () => hero;
  function addAura() { if (hero && hero.look.aura && hero.look.aura !== 'none') { aura = Vfx.aura(hero, hero.look.aura); aura && Vfx.add(aura); } }
  St.hide = function () {
    if (loop) { Engine.loops.delete(loop); loop = null; }
    const cv = Engine.renderer.domElement; cv.onpointerdown = cv.onpointermove = cv.onpointerup = cv.onpointercancel = null;
  };
  St.setTheme = (th) => { if (th !== theme) { const h = hero; w = null; ensure(th); if (h) w.scene.add(h.root); Engine.use(w.scene, cam); Vfx.attach(w.scene, cam); addAura(); } };
  St.screenshot = () => Engine.snapshot();

  function place() {
    // pad เป็นฟังก์ชันได้ (คำนวณใหม่ทุกเฟรม) ให้ภาพฮีโร่ย้ายตามแผงเมื่อหมุนจอ/ย่อหน้าต่าง
    const W = Engine.W, H = Engine.H, p = typeof St.pad === 'function' ? St.pad() : St.pad;
    const fw = Math.max(80, W - p.l - p.r), fh = Math.max(80, H - p.t - p.b);
    // ระยะกล้อง: ให้ทั้งตัว + แท่นพอดีความสูงพื้นที่ว่าง
    const need = 2.25 / St.zoom; // เมตรที่ต้องเห็นในแนวตั้ง
    const fov = 30 * Math.PI / 180;
    const visFrac = fh / H, aspectFree = fw / fh;
    let d = need / visFrac / (2 * Math.tan(fov / 2));
    if (aspectFree < 0.62) d *= 0.62 / aspectFree * 0.92;
    cam.position.set(0, 1.0 + 0.04 * d, d);
    cam.lookAt(0, 0.82, 0);
    const ox = (p.r - p.l) / 2, oy = (p.b - p.t) / 2;
    if (Math.abs(ox) > 1 || Math.abs(oy) > 1) cam.setViewOffset(W, H, ox, oy, W, H); else cam.clearViewOffset();
  }
  return St;
})();

/* ---- 70-ui.js ---- */
/* ===== UI: หน้าจอทั้งหมด (เข้าสู่ระบบ สร้างฮีโร่ หน้าหลัก ตู้แต่งตัว เลือกคู่ดวล ผลการแข่ง อันดับ ครู จอบอส) ===== */
const UI = (() => {
  const U = {};
  const ui = () => document.getElementById('ui');
  const esc = (s) => Vfx.esc(s == null ? '' : s);
  U.esc = esc;
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('.h-sub.tip'); if (t) t.classList.toggle('open'); });   // คำอธิบายยาวบนจอเตี้ยย่อเหลือ 1 บรรทัด แตะเพื่ออ่านเต็ม
  U.clear = () => { ui().innerHTML = ''; };
  U.mount = (html, cls) => { const el = document.createElement('div'); if (cls) el.className = cls; el.innerHTML = html; ui().appendChild(el); return el; };
  U.toast = function (msg, bad) {
    let w = document.querySelector('.toast-wrap'); if (!w) { w = document.createElement('div'); w.className = 'toast-wrap'; document.body.appendChild(w); }
    const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = msg; w.appendChild(t);
    setTimeout(() => t.remove(), bad ? 4200 : 2600);
  };
  U.busy = function (msg) {
    const el = document.createElement('div'); el.className = 'loading';
    el.innerHTML = `<div><div class="spin" style="margin:0 auto"></div><div class="lmsg">${esc(msg || 'กำลังโหลด')}</div></div>`;
    document.body.appendChild(el);
    // โหลดนาน (สัญญาณแลนไม่ดี): บอกผู้เล่นว่ายังทำงานอยู่ และเปิดทางออกเมื่อรอนานเกิน ไม่ให้ค้างหน้าโหลด
    const m = el.querySelector('.lmsg'), t0 = Date.now();
    const iv = setInterval(() => {
      const s = Math.floor((Date.now() - t0) / 1000);
      if (s >= 6 && !el.querySelector('.lslow')) { const d = document.createElement('div'); d.className = 'lslow'; m.after(d); }
      const sl = el.querySelector('.lslow'); if (sl) sl.textContent = 'ใช้เวลานานกว่าปกติ สัญญาณอาจช้า รอมาแล้ว ' + s + ' วินาที';
      if (s >= 30 && !el.querySelector('.lout')) { const b = document.createElement('button'); b.className = 'btn sm gh lout'; b.textContent = 'โหลดไม่ขึ้น กลับหน้าหลัก'; b.onclick = () => location.reload(); el.firstElementChild.appendChild(b); }
    }, 1000);
    return () => { clearInterval(iv); el.remove(); };
  };
  U.confirm = function (msg, yes, no) {
    return new Promise(res => {
      const el = document.createElement('div'); el.className = 'scr dim cf'; el.style.zIndex = 58;
      el.innerHTML = `<div class="panel res"><p class="q" style="font-size:19px;line-height:1.5;margin:6px 0 16px">${esc(msg)}</p><div style="display:flex;gap:8px;justify-content:center"><button class="btn pk y">${esc(yes || 'ตกลง')}</button><button class="btn gh n">${esc(no || 'ยกเลิก')}</button></div></div>`;
      document.body.appendChild(el);
      el.querySelector('.y').onclick = () => { el.remove(); res(true); };
      el.querySelector('.n').onclick = () => { el.remove(); res(false); };
    });
  };
  U.run = async function (msg, fn) { const done = U.busy(msg); try { return await fn(); } catch (e) { U.toast(e.message || String(e), true); if (e.relogin) App.toLogin(); throw e; } finally { done(); } };
  const fam = (id) => Catalog.families.find(f => f.id === id) || Catalog.families[Catalog.families.length - 1];
  const league = (id) => Catalog.leagues.find(l => l.id === id) || Catalog.leagues[0];
  const charOf = (id) => Catalog.chars.find(c => c.id === id);
  U.fam = fam; U.league = league;
  U.leagueChip = (id) => { const l = league(id); return `<span class="league" style="background:${l.color}">${esc(l.th)}</span>`; };
  function ring(p, col) { const r = 24, c = 2 * Math.PI * r; return `<svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="${r}" fill="none" stroke="rgba(29,40,64,.12)" stroke-width="4"/><circle cx="27" cy="27" r="${r}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="${c * p} ${c}" style="filter:drop-shadow(0 0 4px ${col})"/></svg>`; }
  function lvlProgress(me) { const d = Catalog.level.div, l = me.lvl; if (l >= Catalog.level.max) return 1; const a = (l - 1) * (l - 1) * d, b = l * l * d; return Math.max(0, Math.min(1, (me.xp.total + (me.bxpUse != null ? me.bxpUse : (me.bxp || 0)) - a) / (b - a))); }
  /* ไอคอนเส้น (วาดด้วยโค้ดได้ เพราะไม่ใช่ตัวละคร) ใช้แทนอีโมจิให้หน้าตาเหมือนกันทุกเครื่อง */
  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = U.ICON = {
    duel: svg('<path d="M4 4l11 11M20 4L9 15"/><path d="M13.5 17.5l4-4M10.5 17.5l-4-4"/><path d="M16.5 16.5l3.5 3.5M7.5 16.5L4 20"/>'),
    raid: svg('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M9.5 15.5h5"/>'),
    team3: svg('<circle cx="6" cy="8" r="2.3"/><circle cx="12" cy="5.5" r="2.3"/><circle cx="18" cy="8" r="2.3"/><path d="M2.5 20c0-3.6 1.6-6 3.5-6s3.5 2.4 3.5 6M8.5 18.5c0-4.6 1.6-7.5 3.5-7.5s3.5 2.9 3.5 7.5M14.5 20c0-3.6 1.6-6 3.5-6s3.5 2.4 3.5 6"/>'),
    swarm: svg('<path d="M12 2.5l2 6 6-2.2-3.4 5.5 4.9 2.4-6 .9.9 6.4-4.4-4.4-4.4 4.4.9-6.4-6-.9 4.9-2.4L4 6.3l6 2.2z"/>'),
    hunt: svg('<circle cx="6.5" cy="9.5" r="1.9"/><circle cx="10" cy="5.6" r="1.9"/><circle cx="14.6" cy="5.6" r="1.9"/><circle cx="18" cy="9.5" r="1.9"/><path d="M12.3 11.5c-3.2 0-5.8 3.2-5.8 5.6 0 1.7 1.4 2.5 2.8 2.5 1.3 0 2-.7 3-.7s1.7.7 3 .7c1.4 0 2.8-.8 2.8-2.5 0-2.4-2.6-5.6-5.8-5.6z"/>'),
    train: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'),
    char: svg('<circle cx="9" cy="8" r="3.4"/><path d="M3 20c.7-3.7 3-5.8 6-5.8 1.6 0 3 .6 4 1.6"/><path d="M15.5 13.5a4 4 0 0 1 6.5 1.5M22 12.5V15h-2.5"/><path d="M21.5 19a4 4 0 0 1-6.5-1.5M15 20v-2.5h2.5"/>'),
    ward: svg('<path d="M8 3l4 3 4-3 5 4-3 4-2-1.5V21H8V9.5L6 11 3 7z"/>'),
    ranks: svg('<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/><path d="M12 13v4M8 21h8M9.5 17h5"/>'),
    gfx: svg('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
    snd: svg('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
    mute: svg('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/>'),
    out: svg('<path d="M12 3v8"/><path d="M6.6 6.6a8 8 0 1 0 10.8 0"/>'),
    arms: svg('<path d="M19.5 4.5L9 15"/><path d="M19.5 4.5H16M19.5 4.5V8"/><path d="M6 12l6 6"/><path d="M7.5 16.5L4 20"/>'),
    party: svg('<circle cx="8" cy="7.5" r="2.8"/><circle cx="16" cy="7.5" r="2.8"/><path d="M2.5 19c.6-3.4 2.8-5.4 5.5-5.4s4.9 2 5.5 5.4"/><path d="M13.6 14.4c.7-.5 1.5-.8 2.4-.8 2.7 0 4.9 2 5.5 5.4"/>')
  };
  /* ไอคอนสายอาวุธ (คลาส) */
  const CLS_IC = U.CLS_IC = {
    blade: ICON.arms,
    dual: svg('<path d="M4 4l10 10M20 4L10 14"/><path d="M11.5 16.5l-3-3M12.5 16.5l3-3"/><path d="M9 15l-4.5 4.5M15 15l4.5 4.5"/>'),
    great: svg('<path d="M12 3v18"/><path d="M12 5.5c3.6 0 6.5 2 6.5 5.5S15.6 16 12 16"/><path d="M12 5.5C8.4 5.5 5.5 7.5 5.5 11S8.4 16 12 16"/>'),
    ranged: svg('<path d="M7 3c8 4 8 14 0 18"/><path d="M7 3v18"/><path d="M3 12h17"/><path d="M17 9l3 3-3 3"/>'),
    magic: svg('<path d="M5 21l9-12"/><circle cx="16.5" cy="6.5" r="3"/><path d="M21 2.5l-1 1M22 7h-1.5M17 1.5V3"/>')
  };
  ICON.user = svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5"/>');
  /* มือถือแนวนอน: จอเตี้ย (สูงไม่เกิน 560) และกว้างกว่าสูง › ใช้แผงด้านข้างแทนแผงล่าง ไม่งั้นแผงล่างเหลือที่ให้เลือกของแค่ไม่กี่สิบพิกเซล */
  U.short = () => innerHeight <= 560 && innerWidth > innerHeight;
  U.sideLayout = () => innerWidth > 760 || U.short();
  U.portrait = (id) => `<img class="pt" src="assets/portraits/${id}.webp" alt="" onerror="this.style.visibility='hidden'">`;

  /* ---------- เข้าสู่ระบบ ---------- */
  U.login = function (cfgIn, onStudent, onTeacher, onGuest, onMember) {
    U.clear();
    const el = U.mount(`<div class="scr dim"><div class="panel login">
      <div class="lg-logo"><span>TECHNO</span><b>ARENA</b></div>
      <p class="h-sub">ฮีโร่ของเธอเก่งขึ้นจากคะแนนเรียนทุกวิชา ม.1–3 ดวลกับร่างเงาของเพื่อน ตอบคำถามชาร์จท่าไม้ตาย และร่วมกันล้มบอสทั้งห้อง</p>
      <div class="tabs"><button data-t="st" class="on">นักเรียน</button><button data-t="mb">สมาชิก</button><button data-t="gu">ทดลองเล่น</button><button data-t="tc">ครู</button></div>
      <div class="tb tb-st"></div><div class="tb tb-tc" hidden></div><div class="tb tb-mb" hidden></div>
      <div class="tb tb-gu" hidden><p class="h-sub">เล่นได้ทันทีโดยไม่ต้องเข้าสู่ระบบ ข้อมูลเก็บในเครื่องนี้เท่านั้น คะแนนไม่ขึ้นอันดับและไม่นับเป็นคะแนนเรียน</p><button class="btn pk gu-go" style="width:100%">เข้าเล่นแบบทดลอง ›</button>
        <p class="h-sub" style="margin:12px 0 0">อยากเก็บฮีโร่ไว้เล่นต่อได้ทุกเครื่อง <button class="lnk gu-reg">สมัครสมาชิกฟรี ›</button></p></div>
      <div class="err"></div></div></div>`);
    const $ = (s) => el.querySelector(s), err = $('.err');
    const showTab = (t) => { el.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x.dataset.t === t)); el.querySelectorAll('.tb').forEach(x => x.hidden = !x.classList.contains('tb-' + t)); err.textContent = ''; };
    el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => showTab(b.dataset.t));
    $('.gu-go').onclick = onGuest;
    $('.gu-reg').onclick = () => { drawMb('reg'); showTab('mb'); };
    /* สมาชิกภายนอก: ไม่ต้องรอรายชื่อห้องจากเซิร์ฟเวอร์ · เคยเข้าเป็นสมาชิกในเครื่องนี้ = เปิดแท็บสมาชิกพร้อมชื่อผู้ใช้เดิม */
    let mbMode = 'in';
    const lastMember = (() => { try { return localStorage.getItem('arena_mlast') || ''; } catch (e) { return ''; } })();
    function drawMb(mode) {
      if (mode) mbMode = mode;
      const box = $('.tb-mb');
      if (!Api.online()) { box.innerHTML = '<p class="h-sub">ระบบสมาชิกต้องใช้เซิร์ฟเวอร์ของเกม ตอนนี้ยังไม่เปิด เล่นแบบทดลองได้เลย</p>'; return; }
      const g = Api.guestData();
      box.innerHTML = `<div class="seg"><button data-m="in" class="${mbMode === 'in' ? 'on' : ''}">เข้าสู่ระบบสมาชิก</button><button data-m="reg" class="${mbMode === 'reg' ? 'on' : ''}">สมัครสมาชิก</button></div>` + (mbMode === 'in' ? `
        <p class="h-sub">สำหรับผู้เล่นนอกโรงเรียน ฮีโร่และคะแนนเก็บไว้บนเซิร์ฟเวอร์ เข้าเล่นต่อได้ทุกเครื่อง</p>
        <div class="lbl">ชื่อผู้ใช้</div><input class="inp tx m-user" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="20" value="${esc(lastMember)}">
        <div class="lbl">รหัสผ่าน</div><input class="inp tx m-pw" type="password" autocomplete="current-password" maxlength="40">
        <label class="chk"><input type="checkbox" class="m-rem"><span>จำฉันไว้ในเครื่องนี้ 30 วัน (ไม่ควรเลือกถ้าใช้เครื่องร่วมกับคนอื่น)</span></label>
        <button class="btn pk m-go" style="width:100%;margin-top:10px">เข้าสู่ระบบ ›</button>
        <p class="h-sub mb-note">ลืมรหัสผ่าน: แจ้งชื่อผู้ใช้กับครูผู้ดูแลเกมทาง<a href="https://www.krukan.in.th/contact" target="_blank" rel="noopener">หน้าติดต่อเรา</a> ครูจะตั้งรหัสชั่วคราวให้ แล้วเธอตั้งรหัสใหม่เองหลังเข้าสู่ระบบ</p>` : `
        <p class="h-sub">สมัครฟรี สำหรับผู้เล่นนอกโรงเรียน กรอก 6 ช่อง อีเมลไม่บังคับ</p>
        <div class="lbl">ชื่อผู้ใช้ <small>a-z ตัวเลข _ . ยาว 4 ถึง 20 ตัว ขึ้นต้นด้วยตัวอักษร</small></div><input class="inp tx r-user" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="20">
        <div class="f2"><div><div class="lbl">รหัสผ่าน <small>6 ตัวขึ้นไป</small></div><input class="inp tx r-pw" type="password" autocomplete="new-password" maxlength="40"></div>
          <div><div class="lbl">ยืนยันรหัสผ่าน</div><input class="inp tx r-pw2" type="password" autocomplete="new-password" maxlength="40"></div></div>
        <div class="f2"><div><div class="lbl">ชื่อ</div><input class="inp tx r-first" autocomplete="given-name" maxlength="40"></div>
          <div><div class="lbl">นามสกุล</div><input class="inp tx r-last" autocomplete="family-name" maxlength="40"></div></div>
        <div class="lbl">โรงเรียน</div><input class="inp tx r-school" autocomplete="organization" maxlength="80">
        <div class="lbl">อีเมล (ไม่บังคับ)</div><input class="inp tx r-email" type="email" autocomplete="email" maxlength="80">
        <div class="pdpa"><b>ข้อมูลที่เก็บและเหตุผล</b> เก็บเฉพาะ 6 ช่องนี้กับข้อมูลการเล่นในเกม เพื่อให้เธอเข้าสู่ระบบ บันทึกฮีโร่และคะแนน และให้ครูผู้ดูแลเกมช่วยตั้งรหัสใหม่เมื่อลืม ผู้เล่นคนอื่นเห็นแค่ชื่อฮีโร่ ไม่เห็นชื่อจริง โรงเรียน หรืออีเมล รหัสผ่านเก็บแบบแฮชที่ถอดกลับไม่ได้ ลบบัญชีและข้อมูลทั้งหมดได้เองทุกเมื่อที่หน้าบัญชีของฉัน ถ้าอายุต่ำกว่า 10 ปี ให้ผู้ปกครองอ่านและกดยินยอม</div>
        <label class="chk"><input type="checkbox" class="r-ok"><span>อ่านแล้ว และยินยอมให้เก็บข้อมูลตามข้างบน</span></label>
        ${g ? `<label class="chk"><input type="checkbox" class="r-imp" checked><span>ย้ายฮีโร่ "${esc(g.heroName)}" จากโหมดทดลองเล่นในเครื่องนี้เข้าบัญชีใหม่ (ชุด อาวุธ และแต้มที่หาได้ เรตติ้งเริ่มใหม่)</span></label>` : ''}
        <label class="chk"><input type="checkbox" class="r-rem"><span>จำฉันไว้ในเครื่องนี้ 30 วัน</span></label>
        <button class="btn pk r-go" style="width:100%;margin-top:10px">สมัครสมาชิกและเข้าเล่น ›</button>`);
      box.querySelectorAll('.seg button').forEach(b => b.onclick = () => { err.textContent = ''; drawMb(b.dataset.m); });
      const v = (c) => { const x = box.querySelector(c); return x ? x.value.trim() : ''; }, ck = (c) => { const x = box.querySelector(c); return !!(x && x.checked); };
      // ตรวจรหัสแบบแฮชหลายรอบบนเซิร์ฟเวอร์ใช้เวลาราว 3 ถึง 7 วินาที บอกให้รอบนปุ่ม
      const send = async (btn, f) => {
        err.textContent = ''; btn.disabled = true; const label = btn.textContent;
        btn.textContent = f.register ? 'กำลังสมัครสมาชิก รอสักครู่' : 'กำลังตรวจรหัสผ่าน รอสักครู่';
        try { await onMember(f); } catch (e) { err.textContent = e.message; btn.disabled = false; btn.textContent = label; }
      };
      if (mbMode === 'in') {
        const go = box.querySelector('.m-go'), pw = box.querySelector('.m-pw');
        const submit = () => {
          if (!v('.m-user') || !pw.value) { err.textContent = 'กรอกชื่อผู้ใช้และรหัสผ่านก่อน'; return; }
          send(go, { register: false, args: { username: v('.m-user'), password: pw.value, remember: ck('.m-rem') } });
        };
        go.onclick = submit; pw.onkeydown = (e) => { if (e.key === 'Enter') submit(); };
      } else {
        const go = box.querySelector('.r-go');
        go.onclick = () => {
          const pw = box.querySelector('.r-pw').value;
          if (!v('.r-user') || !pw || !v('.r-first') || !v('.r-last') || !v('.r-school')) { err.textContent = 'กรอกชื่อผู้ใช้ รหัสผ่าน ชื่อ นามสกุล และโรงเรียนให้ครบ (อีเมลเว้นได้)'; return; }
          if (pw !== box.querySelector('.r-pw2').value) { err.textContent = 'รหัสผ่านสองช่องไม่ตรงกัน พิมพ์ใหม่อีกครั้ง'; return; }
          if (!ck('.r-ok')) { err.textContent = 'อ่านข้อความการเก็บข้อมูลแล้วกดยินยอมก่อนสมัคร'; return; }
          send(go, { register: true, args: { username: v('.r-user'), password: pw, firstName: v('.r-first'), lastName: v('.r-last'), school: v('.r-school'), email: v('.r-email'),
            consent: true, remember: ck('.r-rem'), guest: g && ck('.r-imp') ? g : null } });
        };
      }
    }
    drawMb();
    if (lastMember) showTab('mb');
    /* ยังรอเซิร์ฟเวอร์อยู่: แสดงหน้าเข้าเกมทันที แล้วเติมรายชื่อห้องเมื่อเชื่อมต่อได้ */
    if (cfgIn && typeof cfgIn.then === 'function') {
      const m = 'กำลังเชื่อมต่อเซิร์ฟเวอร์โรงเรียน ครั้งแรกของวันอาจใช้เวลาราว 20 วินาที ระหว่างรอ กด "ทดลองเล่น" ได้เลย';
      $('.tb-st').innerHTML = $('.tb-tc').innerHTML = `<div class="wait-row"><div class="spin sm"></div><p class="h-sub">${m}</p></div>`;
      cfgIn.then(c => { if (el.isConnected) fill(c); });
    } else fill(cfgIn);
    return el;
    function fill(cfg) {
    const online = Api.online() && cfg && cfg.levels && cfg.levels.length;
    if (!online) {
      const msg = Api.online() ? 'ยังเชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ลองรีเฟรชหน้าอีกครั้ง หรือเล่นแบบทดลองไปก่อน' : 'ระบบบันทึกคะแนนยังไม่เปิด เล่นแบบทดลองได้เลย';
      $('.tb-st').innerHTML = `<p class="h-sub">${msg}</p>`; $('.tb-tc').innerHTML = `<p class="h-sub">${msg}</p>`;
      return;
    }
    // นักเรียน: ชั้น › ห้อง › เลขที่ › รหัส
    const st = { level: null, room: null, number: null };
    const last = (() => { try { return JSON.parse(localStorage.getItem('arena_last') || 'null'); } catch (e) { return null; } })();
    function drawSt() {
      const lv = cfg.levels.find(l => l.level === st.level);
      const rooms = lv ? lv.rooms : [], nums = lv && st.room ? (lv.numbers[st.room] || []) : [];
      $('.tb-st').innerHTML = `<div class="lbl">ระดับชั้น</div><div class="pick-row lv">${cfg.levels.map(l => `<button data-v="${esc(l.level)}" class="${l.level === st.level ? 'on' : ''}">${esc(l.level)}</button>`).join('')}</div>
        ${lv ? `<div class="lbl">ห้อง</div><div class="pick-row rm">${rooms.map(r => `<button data-v="${esc(r)}" class="${r === st.room ? 'on' : ''}">${esc(r)}</button>`).join('')}</div>` : ''}
        ${st.room ? `<div class="lbl">เลขที่</div><div class="num-grid">${nums.map(n => `<button data-v="${n}" class="${n === st.number ? 'on' : ''}">${n}</button>`).join('')}</div>` : ''}
        ${st.number ? `<div class="lbl">รหัสผ่านของนักเรียน (รหัสเดียวกับที่ใช้เข้าบทเรียน)</div><input class="inp pin" type="password" inputmode="numeric" autocomplete="current-password" maxlength="12"><button class="btn pk go" style="width:100%;margin-top:12px">เข้าสู่สนามประลอง ›</button>` : ''}`;
      $('.tb-st').querySelectorAll('.lv button').forEach(b => b.onclick = () => { st.level = b.dataset.v; st.room = null; st.number = null; drawSt(); });
      $('.tb-st').querySelectorAll('.rm button').forEach(b => b.onclick = () => { st.room = b.dataset.v; st.number = null; drawSt(); });
      $('.tb-st').querySelectorAll('.num-grid button').forEach(b => b.onclick = () => { st.number = +b.dataset.v; drawSt(); setTimeout(() => { const p = $('.pin'); p && p.focus(); }, 30); });
      const go = $('.go'), pin = $('.pin');
      if (go) {
        const submit = async () => {
          err.textContent = ''; if (!pin.value) { err.textContent = 'ใส่รหัสผ่านก่อน'; return; }
          go.disabled = true;
          try { localStorage.setItem('arena_last', JSON.stringify({ level: st.level, room: st.room, number: st.number })); await onStudent(Object.assign({ pin: pin.value }, st)); }
          catch (e) { err.textContent = e.message; go.disabled = false; }
        };
        go.onclick = submit; pin.onkeydown = (e) => { if (e.key === 'Enter') submit(); };
      }
    }
    if (last && cfg.levels.some(l => l.level === last.level)) Object.assign(st, last);
    drawSt();
    // ครู
    let tl = cfg.levels[0].level;
    function drawTc() {
      $('.tb-tc').innerHTML = `<div class="lbl">ชั้นที่สอน</div><div class="pick-row">${cfg.levels.map(l => `<button data-v="${esc(l.level)}" class="${l.level === tl ? 'on' : ''}">${esc(l.level)}</button>`).join('')}</div>
        <div class="lbl">รหัสครู (รหัสเดียวกับหน้าครูของบทเรียน)</div><input class="inp tpw" type="password" autocomplete="current-password" maxlength="30"><button class="btn yl tgo" style="width:100%;margin-top:12px">เข้าหน้าครู ›</button>`;
      $('.tb-tc').querySelectorAll('.pick-row button').forEach(b => b.onclick = () => { tl = b.dataset.v; drawTc(); });
      const go = $('.tgo'), pw = $('.tpw');
      const submit = async () => { err.textContent = ''; go.disabled = true; try { await onTeacher({ level: tl, password: pw.value }); } catch (e) { err.textContent = e.message; go.disabled = false; } };
      go.onclick = submit; pw.onkeydown = (e) => { if (e.key === 'Enter') submit(); };
    }
    drawTc();
    }
  };

  /* ---------- สร้างฮีโร่ (เลือกตัวเริ่มต้น + ตั้งชื่อ) ---------- */
  U.create = function (me, onDone) {
    U.clear();
    let pick = 'shibu';
    Stage.pad = () => U.short() ? { r: 0, b: Math.min(200, innerHeight * 0.5), l: 0, t: 40 } : { r: 0, b: Math.min(330, innerHeight * 0.46), l: 0, t: 0 };
    const el = U.mount(`<div class="cr-head"><div class="h-title">เลือกฮีโร่ของเธอ</div><div class="h-sub">เลือกตัวที่ชอบ ได้ทรงผมและชุดของตัวนั้นทั้งชุด เปลี่ยนตัวละครได้ฟรีทุกเมื่อในตู้แต่งตัว ลากที่ตัวละครเพื่อหมุนดู</div></div>
      <div class="create"><div class="set-row">${Catalog.chars.map(c => `<button class="set-card ${c.id === pick ? 'on' : ''}" data-id="${c.id}">${U.portrait(c.id)}<b>${esc(c.th)}</b><small>${esc(c.note || '')}</small></button>`).join('')}</div>
      <div class="cr-row"><input class="inp nm" maxlength="16" placeholder="ตั้งชื่อฮีโร่ (2–16 ตัวอักษร)" value="${esc(me.hero && me.hero.heroName || '')}"><button class="btn pk go">ยืนยันฮีโร่ ›</button></div><div class="err"></div></div>`);
    const show = () => Stage.setLook({ base: pick, weapon: 'Dagger' }, { pose: 'Yes' });
    el.querySelectorAll('.set-card').forEach(b => b.onclick = () => { pick = b.dataset.id; el.querySelectorAll('.set-card').forEach(x => x.classList.toggle('on', x === b)); show(); });
    show();
    const nm = el.querySelector('.nm');
    nm.style.letterSpacing = '0'; nm.style.fontSize = '18px';
    el.querySelector('.go').onclick = async () => {
      const n = nm.value.trim(); const er = el.querySelector('.err');
      if (n.length < 2) { er.textContent = 'ตั้งชื่อฮีโร่อย่างน้อย 2 ตัวอักษร'; return; }
      try { const m = await U.run('กำลังสร้างฮีโร่', () => Api.call('saveHero', { look: { base: pick }, heroName: n })); onDone(m); }
      catch (e) { er.textContent = e.message; }
    };
  };

  /* สายอาวุธที่ถืออยู่ (แสดงใต้ปุ่มคลังอาวุธ) */
  const lookWp = (me) => { const l = Models.normLook(me.hero.look); return Catalog.weapons.find(x => x.id === l.weapon) || Catalog.weapons[0]; };
  function armsCls(me) { return lookWp(me).style; }
  function armsLabel(me) { return ((Battle.classes[armsCls(me)] || {}).th || '') + ' · ' + lookWp(me).th; }

  /* ---------- หน้าหลัก ---------- */
  U.hub = function (me, act) {
    U.clear();
    const h = me.hero, d = me.duel || {};
    // เมนูซ้าย + แผง XP ขวา (จอกว้างและมือถือแนวนอน) · จอแคบแนวตั้ง เมนูอยู่ล่าง
    Stage.pad = () => !U.sideLayout() ? { r: 0, b: 330, l: 0, t: 70 } : U.short() ? { r: Math.min(300, innerWidth * 0.32), b: 0, l: Math.min(296, innerWidth * 0.36), t: 46 } : { r: 360, b: 0, l: 330, t: 60 };
    Stage.zoom = 1;
    const byFam = {};
    Object.keys(me.xp.byCourse || {}).forEach(code => { const c = me.xp.byCourse[code]; (byFam[c.family] = byFam[c.family] || []).push(Object.assign({ code }, c)); });
    const famOrder = Catalog.families.map(f => f.id).filter(id => byFam[id]);
    const subj = famOrder.map(fid => byFam[fid].map(c => {
      const f = fam(fid); const pct = Math.min(100, c.xp / Catalog.xp.perCourse * 100);
      return `<div class="sj"><div class="t"><b style="color:${f.color}">${esc(c.title)}</b><span>${c.xp} XP</span></div><div class="bar"><i style="width:${pct}%;color:${f.color};background:${f.color}"></i></div></div>`;
    }).join('')).join('');
    // ชุดสกิลประจำสายอาวุธที่ถืออยู่ (ปลดล็อกตามเลเวลฮีโร่)
    const kCls = armsCls(me), skills = (Battle.kits[kCls] || []).map(s => { const on = me.lvl >= s.lv; return `<span class="sk-tag ${on ? 'on' : ''}" style="${on ? 'background:#38e8ff' : ''}" title="${esc(s.desc)}">${esc(s.th)}${on ? '' : ' · Lv.' + s.lv}</span>`; }).join('');
    // EXP ต่อสู้จากโหมดเก็บเลเวลด้วยกัน (บวกเข้าเลเวลฮีโร่ ไม่เพิ่มแต้ม TP)
    const gd = me.grind || { today: 0, dayMax: (Catalog.grind || {}).dayMax || 0 };
    const bxpRow = `<div class="sj bx"><div class="t"><b style="color:#12a86b">EXP ต่อสู้ (เก็บเลเวลกับเพื่อน)</b><span>${me.bxp || 0} EXP</span></div><div class="bar"><i style="width:${gd.dayMax ? Math.min(100, gd.today / gd.dayMax * 100) : 0}%;color:#3ddc97;background:#3ddc97"></i></div><div class="t"><span>วันนี้เก็บแล้ว ${gd.today} จาก ${gd.dayMax}${gd.share ? ' · นับเข้าเลเวล ' + (me.bxpUse || 0) + ' จากเพดาน ' + gd.cap + ' (' + Math.round(gd.share * 100) + '% ของ XP จากการเรียน)' : ''}</span></div></div>`;
    const el = U.mount(`<div class="hud-top">
        <div class="prof"><div class="lvl-ring">${ring(lvlProgress(me), '#38e8ff')}<span>${me.lvl}</span><small>LV</small></div>
          <div><div class="nm">${esc(h.heroName)}</div><div class="sub">${U.leagueChip(d.league)} <span class="rt">${d.rating || 1000} · ชนะ ${d.wins || 0} แพ้ ${d.losses || 0}</span></div><div class="sub"><span class="tp">${U.tpText(me)}</span> TP · พลัง ${me.power}</div></div></div>
        <div class="top-r${me.member ? ' mem' : ''}">${me.teacherPlay ? '<span class="chip t-chip">โหมดครู · TP ไม่จำกัด</span>' : me.guest ? '<span class="chip">โหมดทดลอง</span>' : me.member ? `<span class="chip">สมาชิก · ${esc(me.username)}</span><button class="icon-btn acct" title="บัญชีของฉัน">${ICON.user}</button>` : `<span class="chip">${esc(me.room)} เลขที่ ${me.number}</span>`}<button class="icon-btn gfx" title="คุณภาพภาพ">${ICON.gfx}</button><button class="icon-btn snd" title="เสียง">${Sfx.muted() ? ICON.mute : ICON.snd}</button><button class="icon-btn out" title="${me.teacherPlay ? 'กลับหน้าครู' : 'ออกจากระบบ'}">${ICON.out}</button></div>
      </div>
      <div class="panel subj"><div class="dq" hidden></div><h4>${me.member ? 'XP เริ่มต้นของสมาชิก' : 'XP จากการเรียน'} (รวม ${me.xp.total})</h4>${me.member ? '<p class="h-sub" style="margin:0 0 8px">สมาชิกทุกคนเริ่มที่ XP เท่ากัน ดวลจัดอันดับเพื่อรับแต้ม TP ไปซื้อชุดและอาวุธ</p>' : ''}${subj || '<p class="h-sub">ยังไม่มีคะแนนจากบทเรียน เรียนและทำแบบฝึกในบทเรียนแต่ละวิชาเพื่อเพิ่ม XP ทุกวิชานับรวมกันเป็นพลังของฮีโร่ตัวเดียว</p>'}
        ${bxpRow}
        <h4 style="margin-top:12px">สกิลสาย${esc((Battle.classes[kCls] || {}).th || '')} (ปลดล็อกตามเลเวล)</h4><div class="sk-tags">${skills}</div></div>
      <div class="hubm">
        <div class="mg g-fight"><h5>เล่น</h5>
          <button class="hb main" data-a="solo"><span class="ic">${ICON.duel}</span><b>เล่นคนเดียว</b><small>ดวล ล่าบอส ซ้อม ทีม 3 ต่อ 3 กลิตช์บุก</small></button>
          <button class="hb main fr" data-a="party"><span class="ic">${ICON.party}</span><b>เล่นกับเพื่อน</b><small>วงแลน เล่นได้ถึง 4 คน</small></button>
          <button class="hb s6" data-a="raid"><span class="ic">${ICON.raid}</span><b>บอสห้องเรียน</b><small>ครูเปิดในคาบ</small><span class="live" hidden>LIVE</span></button>
          <button class="hb s6${U.tutDone() ? '' : ' cta'}" data-a="tutor"><span class="ic">${ICON.train}</span><b>สอนเล่น</b><small>${U.tutDone() ? 'ทบทวนปุ่ม 1 นาที' : 'เล่นครั้งแรก กดตรงนี้'}</small></button></div>
        <div class="mg g-hero"><h5>ฮีโร่ของฉัน</h5>
          <button class="hb s3 arms" data-a="arms"><span class="ic">${CLS_IC[armsCls(me)] || ICON.arms}</span><b>อาวุธ</b><small>${esc(lookWp(me).th)}</small></button>
          <button class="hb s3" data-a="ward"><span class="ic">${ICON.ward}</span><b>แต่งตัว</b><small>ชุด สี ออร่า</small></button>
          <button class="hb s3" data-a="char"><span class="ic">${ICON.char}</span><b>ตัวละคร</b><small>เปลี่ยนฟรี</small></button>
          <button class="hb s3" data-a="ranks"><span class="ic">${ICON.ranks}</span><b>อันดับ</b><small>สัปดาห์นี้</small></button></div>
      </div>`);
    el.querySelectorAll('.hb').forEach(b => b.onclick = () => b.dataset.a === 'solo' ? U.modes(me, act) : act(b.dataset.a));
    el.querySelector('.out').onclick = () => act('logout');
    const acct = el.querySelector('.acct'); if (acct) acct.onclick = () => act('account');
    el.querySelector('.snd').onclick = (e) => { Sfx.mute(!Sfx.muted()); e.currentTarget.innerHTML = Sfx.muted() ? ICON.mute : ICON.snd; };
    el.querySelector('.gfx').onclick = () => U.gfx();
    return { setRaidLive(on) { const t = el.querySelector('[data-a=raid] .live'); if (t) t.hidden = !on; },
      /* ภารกิจประจำวัน: เก็บ XP จากบทเรียนวันนี้ให้ครบ รับกล่องของขวัญเป็นแต้ม TP */
      setDaily(q, onClaim) {
        const d = el.querySelector('.dq'); if (!d || !q || !q.goal) return;
        const pct = Math.min(100, q.gained / q.goal * 100);
        d.hidden = false; d.className = 'dq' + (q.claimed ? ' got' : q.done ? ' ready' : '');
        d.innerHTML = `<div class="t"><b>ภารกิจวันนี้</b><span>${q.claimed ? 'รับของขวัญแล้ว' : 'รางวัล ' + q.reward + ' TP'}</span></div>
          <p>${q.claimed ? 'เก่งมาก วันนี้ทำภารกิจสำเร็จแล้ว พรุ่งนี้กลับมาทำใหม่ได้' : q.done ? 'เก็บ XP จากบทเรียนครบแล้ว กดรับกล่องของขวัญได้เลย' : 'เรียนและทำแบบฝึกในบทเรียนวันนี้ให้ได้ XP เพิ่ม ' + q.goal + ' XP (แต้มจากบทเรียนอาจใช้เวลาสักครู่จึงขึ้น)'}</p>
          <div class="bar"><i style="width:${pct.toFixed(0)}%"></i></div><div class="t"><span>วันนี้ได้ ${Math.min(q.gained, q.goal)} จาก ${q.goal} XP</span>${q.done && !q.claimed ? '<button class="btn sm yl claim">รับ ' + q.reward + ' TP</button>' : ''}</div>`;
        const b = d.querySelector('.claim'); if (b) b.onclick = () => { b.disabled = true; onClaim && onClaim(); };
      } };
  };

  /* ---------- ตั้งค่าคุณภาพภาพ ---------- */
  U.gfx = function () {
    const desc = { auto: 'ปรับความละเอียดเองตามความเร็วเครื่อง เครื่องแรงได้ภาพคมเกินความละเอียดจอ เครื่องช้าลดลงให้ลื่น (แนะนำ)', ultra: 'วาดละเอียดอย่างน้อย 1.5 เท่าของจอ ภาพผิวตัวละครชุดละเอียดสูง เหมาะกับคอมที่มีการ์ดจอ',
      high: 'ภาพคม เงานุ่ม ไม่ลดคุณภาพเองระหว่างเล่น', low: 'ลดความละเอียดและปิดเงา สำหรับเครื่องรุ่นเก่าหรือแบตเตอรี่ใกล้หมด' };
    const el = document.createElement('div'); el.className = 'scr dim gfxp'; el.style.zIndex = 58;
    const draw = (note) => {
      el.innerHTML = `<div class="panel res" style="text-align:left"><button class="close-x">✕</button><div class="h-title">คุณภาพภาพ</div>
        <p class="h-sub">ความเร็วตอนนี้ ${Engine.fps ? Engine.fps + ' ภาพต่อวินาที' : 'กำลังวัด'} · วาดที่ ${Math.round(Engine.pixelRatio() * 100)}% ของจอ</p>
        <div class="gfx-opts">${Object.keys(Engine.GFX).map(k => `<button data-g="${k}" class="${Engine.gfx === k ? 'on' : ''}"><b>${Engine.GFX[k]}</b><small>${desc[k]}</small></button>`).join('')}</div>
        ${note ? `<div class="gfx-note">${note}</div>` : ''}</div>`;
      el.querySelector('.close-x').onclick = () => el.remove();
      el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
        const reload = Engine.setGfx(b.dataset.g);
        draw(reload ? 'ภาพผิวตัวละครชุดใหม่จะใช้เมื่อเปิดเกมอีกครั้ง <button class="btn sm pk rl">เปิดเกมใหม่ตอนนี้</button>' : 'บันทึกแล้ว ใช้ได้ทันที');
        const rl = el.querySelector('.rl'); if (rl) rl.onclick = () => location.reload();
      });
    };
    draw(); document.body.appendChild(el);
    el.onclick = (e) => { if (e.target === el) el.remove(); };
  };

  /* ครูเล่น: แต้ม TP ไม่จำกัด แสดงเป็น ∞ ซื้อของได้ทันทีโดยไม่หักแต้ม */
  U.tpText = (me) => me.tpInf ? '∞' : me.tp;
  U.buy = async function (me, kind, id, slot, label, price) {
    if (me.tpInf) {
      const m = await U.run('กำลังรับของ', () => Api.call('buy', slot ? { kind, id, slot } : { kind, id }));
      Object.assign(me, m); Sfx.play('buy'); UI.toast('ได้ ' + label + ' แล้ว (โหมดครูไม่หักแต้ม)'); return true;
    }
    if (me.tp < price) { UI.toast('แต้ม TP ไม่พอ ต้องใช้ ' + price + ' TP (มี ' + me.tp + ') เรียนและทำแบบฝึกเพิ่มเพื่อรับ TP', true); return false; }
    if (!(await U.confirm('ซื้อ ' + label + ' ราคา ' + price + ' TP ใช่ไหม', 'ซื้อเลย'))) return false;
    const m = await U.run('กำลังซื้อ', () => Api.call('buy', slot ? { kind, id, slot } : { kind, id }));
    Object.assign(me, m); Sfx.play('buy'); UI.toast('ได้ ' + label + ' แล้ว'); return true;
  };
  /* แผงขวา (ตู้แต่งตัว/คลังอาวุธ): จอแคบแนวตั้ง = แผงล่าง · จอกว้างหรือมือถือแนวนอน = แผงขวา (ขนาดต้องตรงกับ .ward ใน style.css)
     เป็นฟังก์ชันให้ Stage คำนวณใหม่ทุกเฟรม ฮีโร่จึงย้ายตามเมื่อหมุนจอ */
  const sidePad = () => !U.sideLayout() ? { r: 0, b: innerHeight * 0.64, l: 0, t: 10 } : { r: U.short() ? Math.min(600, innerWidth * 0.64) : Math.min(520, innerWidth), b: 0, l: 0, t: 0 };

  /* ---------- ตู้แต่งตัว (หน้าตาอย่างเดียว) ---------- */
  U.ward = function (me, onClose, startTab) {
    U.clear();
    Stage.pad = sidePad;
    let draft = Models.normLook(me.hero.look), skills = (me.hero.skills || []).slice(), tab = startTab || 'base', dirty = false;
    const owned = () => me.hero.owned;
    /* ร่างทุกตัวฟรี และชุดของตัวละครใส่กับร่างของตัวเองได้ฟรี (เหมือนฝั่งเซิร์ฟเวอร์) */
    const hasPart = (id, slot) => (slot === 'base') || (id === draft.base && (charOf(id).parts || []).includes(slot)) || owned().part.includes(id + ':' + slot);
    const has = (kind, id) => (owned()[kind] || []).includes(id);
    const base = () => charOf(draft.base);
    // อาวุธ มือรอง ตีบวก และสกิล ย้ายไปหน้า "คลังอาวุธ" (U.arsenal) ตู้แต่งตัวเหลือแต่เรื่องหน้าตา
    const TABS = [['base', 'ตัวละคร'], ['hair', 'ทรงผม'], ['top', 'เสื้อ/ชุด'], ['bottom', 'ท่อนล่าง'], ['shoes', 'รองเท้า'], ['acc', 'เครื่องประดับ'], ['dye', 'ย้อมสี'], ['finish', 'ผิวชุด'], ['aura', 'ออร่า'], ['trail', 'แสงตามดาบ']];
    const el = U.mount(`<div class="ward"><div class="ward-head"><div><div class="h-title" style="font-size:22px">ตู้แต่งตัว</div><div class="stat-line"><span><span class="tp t-tp"></span> TP</span><span>พลัง <b class="t-pw"></b></span></div></div><button class="icon-btn x" title="ปิด">✕</button></div>
      <div class="ward-tabs">${TABS.map(t => `<button data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="items"></div><div class="ward-info h-sub" style="margin:4px 0"></div>
      <div class="ward-foot"><button class="btn gh sm undo">ยกเลิก</button><button class="btn pk save" style="flex:1">บันทึกชุดนี้</button></div></div>`);
    const $ = (s) => el.querySelector(s);
    const items = $('.items'), info = $('.ward-info');
    function stat() { $('.t-tp').textContent = U.tpText(me); $('.t-pw').textContent = me.power; }
    const preview = (pose) => Stage.setLook(draft, { forge: (me.hero.forge || {})[draft.weapon] || 0, pose });
    function setDraft(k, v, sub) { if (sub) { draft.dye = Object.assign({}, draft.dye, { [sub]: v }); } else draft[k] = v; draft = Models.normLook(draft); dirty = true; preview(); draw(); }
    async function buy(kind, id, slot, label, price) { const ok = await U.buy(me, kind, id, slot, label, price); if (ok) stat(); return ok; }
    function card(o) { return `<button class="item ${o.on ? 'on' : ''} ${o.lock ? 'lock' : ''}" data-k="${esc(o.key)}">${o.vis}<div class="nm">${esc(o.name)}</div><div class="pr">${o.own ? '<span class="own">' + (o.ownLabel || 'มีแล้ว') + '</span>' : (o.price ? `<span class="tp">${o.price}</span>` : 'ฟรี')}</div></button>`; }
    function draw() {
      el.querySelectorAll('.ward-tabs button').forEach(b => { b.classList.toggle('on', b.dataset.t === tab); if (b.dataset.t === tab && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
      const b = base(); let html = '', bind = {}; info.textContent = '';
      const slotTab = ['base', 'hair', 'top', 'bottom', 'shoes', 'acc'].includes(tab);
      if (slotTab) {
        const slot = tab;
        let list = Catalog.chars.filter(c => c.parts.includes(slot) && (slot === 'base' || (b.fixed ? c.id === b.id : !c.fixed)) && (slot === 'hair' || slot === 'base' || !!c.male === !!b.male));
        if (slot === 'bottom') { const top = charOf(draft.top); if (top && top.dress) info.textContent = 'ชุดที่ใส่อยู่เป็นชุดเดรส จึงไม่มีท่อนล่าง เปลี่ยนเสื้อเป็นแบบอื่นก่อนจึงจะเลือกท่อนล่างได้'; }
        if (b.fixed && slot !== 'base') info.textContent = b.th + 'ใส่ชุดตายตัว เปลี่ยนเสื้อผ้าหรือทรงผมไม่ได้ แต่เปลี่ยนอาวุธ ผิวชุด ออร่า และแสงอาวุธได้';
        if (slot === 'acc' && !b.fixed) html += card({ key: 'none', name: 'ไม่ใส่', vis: '<div class="sw">∅</div>', on: draft.acc === 'none', own: true });
        if (slot === 'base') info.textContent = 'เปลี่ยนตัวละครได้ฟรีทุกเมื่อ เลือกแล้วจะได้ชุดของตัวนั้นทั้งชุด อาวุธและของที่ซื้อไว้ยังอยู่ครบ กดบันทึกเพื่อใช้ตัวละครนี้';
        list.forEach(c => { const own = hasPart(c.id, slot); html += card({ key: c.id, name: c.th, vis: U.portrait(c.id), on: draft[slot] === c.id, own, ownLabel: slot === 'base' ? 'ฟรี' : (c.id === draft.base && !owned().part.includes(c.id + ':' + slot) ? 'ชุดของร่างนี้' : ''), price: own ? 0 : Catalog.partPrice[slot], lock: !own }); });
        bind = (k) => {
          if (k === 'none') return setDraft('acc', 'none');
          const c = charOf(k);
          if (!hasPart(k, slot)) { draft[slot] = k; draft = Models.normLook(draft); preview(); draw(); showBuy('part', k, slot, (Catalog.slots.find(s => s.id === slot) || {}).th + ' ของ' + c.th, Catalog.partPrice[slot]); return; }
          if (slot === 'base') { draft = Models.normLook({ base: k, hair: k, top: k, shoes: k, bottom: k, acc: c.parts.includes('acc') ? k : 'none', weapon: draft.weapon, offhand: draft.offhand, finish: draft.finish, aura: draft.aura, trail: draft.trail }); dirty = true; preview('Yes'); draw(); return; }
          setDraft(slot, k);
        };
      } else if (tab === 'dye') {
        if (b.fixed) { info.textContent = b.th + 'ใส่ชุดตายตัว จึงย้อมสีไม่ได้'; items.innerHTML = ''; return; }
        const slots = Catalog.dyeSlots || ['hair', 'top', 'bottom', 'shoes', 'acc'];
        html = slots.map(sl => `<div class="dye-row"><b>${esc((Catalog.slots.find(s => s.id === sl) || {}).th || sl)}</b><div class="dyes">${Catalog.dyes.map(dy => `<button class="dy ${(draft.dye[sl] || 'none') === dy.id ? 'on' : ''} ${dy.price && !has('dye', dy.id) ? 'lock' : ''}" data-s="${sl}" data-d="${dy.id}" title="${esc(dy.th)}${dy.price && !has('dye', dy.id) ? ' ' + dy.price + ' TP' : ''}" style="background:${dy.hex || 'linear-gradient(135deg,#444,#999)'}">${dy.id === 'none' ? '∅' : ''}</button>`).join('')}</div></div>`).join('');
        info.textContent = 'ซื้อสีครั้งเดียว ใช้ย้อมได้ทุกชิ้น · สีที่ยังไม่มีจะแสดงตัวอย่างก่อนซื้อ';
        items.innerHTML = html;
        items.querySelectorAll('.dy').forEach(x => x.onclick = () => { const dy = Catalog.dyes.find(d => d.id === x.dataset.d); setDraft('dye', dy.id, x.dataset.s); if (dy.price && !has('dye', dy.id)) showBuy('dye', dy.id, null, 'สี' + dy.th, dy.price); });
        return;
      } else {
        const kind = tab, list = { finish: Catalog.finishes, aura: Catalog.auras, trail: Catalog.trails }[kind];
        html = list.map(x => { const own = has(kind, x.id), sw = x.color || ''; const vis = kind === 'finish' ? `<div class="sw fin-${x.id}"></div>` : `<div class="sw" style="background:${sw ? 'radial-gradient(circle,' + sw + ',transparent 70%)' : 'rgba(255,255,255,.05)'}">${x.id === 'none' ? '∅' : ''}</div>`; return card({ key: x.id, name: x.th, vis, on: draft[kind] === x.id, own, price: x.price, lock: !own }); }).join('');
        if (kind === 'trail') info.textContent = 'แสงที่ลากตามอาวุธตอนฟัน (สายดาบ คู่มีด อาวุธหนัก)';
        bind = (k) => { const x = list.find(i => i.id === k); setDraft(kind, k); if (!has(kind, k)) showBuy(kind, k, null, x.th, x.price); };
      }
      items.innerHTML = html;
      items.querySelectorAll('[data-k]').forEach(x => x.onclick = () => bind(x.dataset.k));
    }
    function showBuy(kind, id, slot, label, price) {
      info.innerHTML = `ยังไม่มี <b>${esc(label)}</b> <button class="btn yl sm bnow" style="margin-left:6px">ซื้อ <span class="tp" style="color:#071022">${price}</span></button>`;
      info.querySelector('.bnow').onclick = async () => { if (await buy(kind, id, slot, label, price)) { draft = Models.normLook(draft); draw(); } };
    }
    el.querySelectorAll('.ward-tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    $('.undo').onclick = () => { draft = Models.normLook(me.hero.look); skills = (me.hero.skills || []).slice(); dirty = false; preview(); draw(); };
    $('.save').onclick = async () => {
      // ตรวจของที่ยังไม่มีก่อนบันทึก
      const miss = [];
      ['base', 'hair', 'top', 'bottom', 'shoes', 'acc'].forEach(sl => { const v = draft[sl]; if (v && v !== 'none' && !hasPart(v, sl)) miss.push((Catalog.slots.find(s => s.id === sl) || {}).th + ' ของ' + charOf(v).th); });
      ['weapon', 'offhand', 'finish', 'aura', 'trail'].forEach(k => { if (!has(k, draft[k])) miss.push(({ weapon: Catalog.weapons, offhand: Catalog.offhands, finish: Catalog.finishes, aura: Catalog.auras, trail: Catalog.trails }[k].find(x => x.id === draft[k]) || {}).th); });
      Object.keys(draft.dye || {}).forEach(sl => { const d = draft.dye[sl]; if (d && d !== 'none' && !has('dye', d)) miss.push('สี' + Catalog.dyes.find(x => x.id === d).th); });
      if (miss.length) { UI.toast('ยังไม่ได้ซื้อ: ' + miss.join(', ') + ' ซื้อก่อนหรือเลือกของที่มีแล้ว', true); return; }
      const m = await U.run('กำลังบันทึกชุด', () => Api.call('saveHero', { look: draft, skills }));
      Object.assign(me, m); draft = Models.normLook(me.hero.look); dirty = false; stat(); Stage.pose('Yes'); Stage.expr('Joy', 0.8); setTimeout(() => Stage.expr(null), 1500); UI.toast('บันทึกชุดแล้ว');
    };
    $('.x').onclick = async () => { if (dirty && !(await U.confirm('ยังไม่ได้บันทึกชุดที่เปลี่ยน ออกเลยไหม', 'ออกโดยไม่บันทึก'))) return; onClose(); };
    stat(); draw(); preview();
  };

  /* ---------- คลังอาวุธ (แยกจากตู้แต่งตัว ผู้ใช้สั่ง 6 ธ.ค. 69) ----------
     เลือกสายอาวุธ (คลาส) › อาวุธในสายนั้น › ของมือรอง › ตีบวก และแท็บสกิลวิชา
     ถือของมือรองได้เฉพาะสายดาบ (โล่ ลูกแก้ว หรือมือว่าง) และสายคู่มีด (มีดมือรองเสมอ)
     สายอาวุธหนัก ธนู และเวท (คทา) ใช้สองมือ ถือของมือรองไม่ได้ */
  const CLS_ORDER = ['blade', 'dual', 'great', 'ranged', 'magic'];
  const CLS_POSE = { blade: 'Sword_Regular_A', dual: 'Sword_Regular_B', great: 'Sword_Attack', ranged: 'Pistol_Shoot', magic: 'Spell_Simple_Shoot' };
  const wpIc = (id) => `<img class="wi" src="assets/weapon-icons/${id}.webp" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;
  // ไอคอนสกิล (ภาพเจน) ถ้ายังไม่มีไฟล์ใช้วงกลมสีแทน
  const skIc = (id) => SKILL_ICONS.has(id) ? `<img class="ski" src="assets/skill-icons/${id}.webp" alt="" loading="lazy">` : '<span class="ski-ph">E</span>';
  U.arsenal = function (me, onClose, startTab) {
    U.clear();
    Stage.pad = sidePad;
    const WP = (id) => Catalog.weapons.find(w => w.id === id) || Catalog.weapons[0];
    const OH = (id) => Catalog.offhands.find(o => o.id === id) || Catalog.offhands[0];
    const clsOf = (l) => WP(l.weapon).style;
    const listOf = (c) => Catalog.weapons.filter(w => w.style === c); // แต่ละสายมีอาวุธของตัวเอง (ดาบคู่ไม่ยืมอาวุธสายดาบโล่แล้ว)
    const has = (kind, id) => (me.hero.owned[kind] || []).includes(id);
    const flv = (id) => (me.hero.forge || {})[id] || 0;
    let draft = Models.normLook(me.hero.look), skills = (me.hero.skills || []).slice(), dirty = false;
    let tab = startTab || clsOf(draft);
    const off0 = OH(draft.offhand);
    let bladeOff = !off0.dual && WP(draft.weapon).hand !== 'both' ? off0.id : 'none'; // ของมือรองล่าสุดของสายดาบโล่ (จำไว้ตอนสลับสาย)
    const el = U.mount(`<div class="ward arsenal"><div class="ward-head"><div><div class="h-title" style="font-size:22px">คลังอาวุธ</div><div class="stat-line"><span><span class="tp t-tp"></span> TP</span><span>พลัง <b class="t-pw"></b></span></div></div><button class="icon-btn x" title="ปิด">✕</button></div>
      <div class="ward-tabs ars-tabs">${CLS_ORDER.map(c => `<button data-t="${c}"><span class="ti">${CLS_IC[c]}</span>${esc(Battle.classes[c].th)}</button>`).join('')}<button data-t="skills" class="tsk">สกิลประจำสาย</button></div>
      <div class="ars-body"></div><div class="ward-info h-sub ars-info" style="margin:4px 0"></div>
      <div class="ward-foot"><button class="btn gh sm undo">ยกเลิก</button><button class="btn pk save" style="flex:1">ใช้อาวุธนี้</button></div></div>`);
    const $ = (q) => el.querySelector(q);
    const body = $('.ars-body'), info = $('.ars-info');
    const stat = () => { $('.t-tp').textContent = U.tpText(me); $('.t-pw').textContent = me.power; };
    const preview = (pose) => Stage.setLook(draft, { forge: flv(draft.weapon), pose });
    function setLook(patch, pose) { Object.assign(draft, patch); draft = Models.normLook(draft); dirty = true; preview(pose); draw(); }
    /* สลับสาย: ใช้อาวุธสายนั้นที่มีอยู่ (แพงสุด) ถ้ายังไม่มีเลยให้ลองถือชิ้นถูกสุดดูก่อน */
    function pickClass(c) {
      const cur = WP(draft.weapon), list = listOf(c);
      const wp = list.find(w => w.id === cur.id) || list.filter(w => has('weapon', w.id)).sort((a, b) => b.price - a.price)[0] || list.slice().sort((a, b) => a.price - b.price)[0];
      const off = c === 'blade' ? bladeOff : 'none';
      if (wp.id !== draft.weapon || off !== draft.offhand) setLook({ weapon: wp.id, offhand: off }, CLS_POSE[c]); else draw();
    }
    function missing() {
      const w = WP(draft.weapon), o = OH(draft.offhand), out = [];
      if (!has('weapon', w.id)) out.push({ kind: 'weapon', id: w.id, th: w.th, price: w.price });
      if (w.hand !== 'both' && o.id !== 'none' && !has('offhand', o.id)) out.push({ kind: 'offhand', id: o.id, th: o.th, price: o.price });
      return out;
    }
    function buyLine() {
      const m = missing();
      if (!m.length) { info.textContent = dirty ? 'กด "ใช้อาวุธนี้" เพื่อบันทึก' : ''; return; }
      info.innerHTML = m.map((x, i) => `ยังไม่มี <b>${esc(x.th)}</b> <button class="btn yl sm bnow" data-i="${i}" style="margin:0 8px 0 4px">ซื้อ <span class="tp" style="color:#071022">${x.price}</span></button>`).join('');
      info.querySelectorAll('.bnow').forEach(b => b.onclick = async () => { const x = m[+b.dataset.i]; if (await U.buy(me, x.kind, x.id, null, x.th, x.price)) { stat(); draw(); } });
    }
    const pct = (v) => Math.round(v * 100);
    function draw() {
      el.querySelectorAll('.ars-tabs button').forEach(b => { b.classList.toggle('on', b.dataset.t === tab); if (b.dataset.t === tab && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
      $('.save').textContent = 'ใช้อาวุธนี้';
      if (tab === 'skills') return drawSkills();
      const c = tab, C = Battle.classes[c], w = WP(draft.weapon), o = OH(draft.offhand), mine = clsOf(draft) === c;
      const cards = listOf(c).map(x => { const own = has('weapon', x.id), on = mine && draft.weapon === x.id, l = flv(x.id);
        return `<button class="item wcard ${on ? 'on' : ''} ${own ? '' : 'lock'}" data-w="${x.id}">${wpIc(x.id)}${l ? `<span class="fgb" style="color:${Catalog.forge.glow[l]}">+${l}</span>` : ''}<div class="nm">${esc(x.th)}</div><div class="ws"><span>แรง ${pct(x.atk)}</span><span>เร็ว ${pct(x.spd)}</span><span>ไกล ${x.range} ม.</span></div><div class="wsk">E ${esc((Battle.weaponSkill(x.id) || C.sk).th)}</div><div class="pr">${own ? '<span class="own">มีแล้ว</span>' : x.price ? `<span class="tp">${x.price}</span>` : 'ฟรี'}</div></button>`; }).join('');
      let offHtml = '';
      if (c === 'blade') {
        const offs = Catalog.offhands.filter(x => !x.dual);
        offHtml = `<div class="sec-t">มือรอง <small>ถือโล่ป้องกันได้ · มือว่างตีแรงขึ้น 12%</small></div><div class="igrid">${offs.map(x => { const own = x.id === 'none' || has('offhand', x.id), on = mine && (draft.offhand === x.id || (x.id === 'none' && OH(draft.offhand).id === 'none'));
          const note = x.id === 'none' ? 'แรง +24%' : x.block ? 'กันดาเมจ ' + pct(x.def) + '%' : 'แรง +' + pct(x.atk || 0) + '% กัน +' + pct(x.def || 0) + '%';
          return `<button class="item ocard ${on ? 'on' : ''} ${own ? '' : 'lock'}" data-o="${x.id}">${x.id === 'none' ? '<div class="sw nh">ว่าง</div>' : wpIc(x.id)}<div class="nm">${esc(x.th)}</div><div class="ws"><span>${note}</span></div><div class="pr">${own ? (x.price ? '<span class="own">มีแล้ว</span>' : 'ฟรี') : `<span class="tp">${x.price}</span>`}</div></button>`; }).join('')}</div>`;
      } else offHtml = `<div class="sec-t">มือรอง</div><p class="two-h">${c === 'magic' ? 'คทาเวทใช้สองมือ' : c === 'ranged' ? 'ธนูใช้สองมือ' : c === 'dual' ? 'ดาบคู่ถือมือละเล่ม' : 'อาวุธหนักใช้สองมือ'} จึงถือของมือรองไม่ได้</p>`;
      // ตีบวกอาวุธที่ถืออยู่
      let fg = '';
      if (mine) {
        const l = flv(w.id), mx = l >= Catalog.forge.max, own = has('weapon', w.id);
        fg = `<div class="sec-t">ตีบวก <small>พลังโจมตีขั้นละ +${pct(Catalog.forge.atk)}% อาวุธเรืองแสงสีใหม่</small></div><div class="ars-forge"><span class="fl" style="color:${Catalog.forge.glow[l]}">+${l}</span><div><b>${esc(w.th)}</b><small>${esc(Catalog.forge.names[l] || '')}</small></div>${!own ? '<small class="fn">ซื้ออาวุธนี้ก่อนจึงตีบวกได้</small>' : mx ? '<small class="fn">ตีบวกสูงสุดแล้ว</small>' : `<button class="btn yl sm fgo">ตีบวก +${l + 1} · <span class="tp" style="color:#071022">${Catalog.forge.price[l]}</span></button>`}</div>`;
      }
      // สกิลประจำอาวุธ (ปุ่ม E) ของอาวุธที่เลือกอยู่ แต่ละอาวุธมีของตัวเอง
      const sw = mine ? w : listOf(c)[0], wk = Battle.weaponSkill(sw.id) || C.sk;
      const wskHtml = `<div class="sec-t">สกิลของ${esc(sw.th)} <small>ปุ่ม E · เปลี่ยนอาวุธ สกิลก็เปลี่ยน</small></div><div class="ars-wsk">${skIc(wk.id)}<div><b>${esc(wk.th)}</b><small>${esc(wk.desc)} · คูลดาวน์ ${wk.cd} วินาที</small></div></div>`;
      // อาวุธขึ้นก่อน (มือถือแนวนอนเห็นการ์ดทันที) แล้วจึงสกิลอาวุธ มือรอง จุดเด่นของสาย และตีบวก
      body.innerHTML = `<div class="sec-t" style="margin-top:2px">อาวุธ${mine ? '' : ' <small>แตะอาวุธเพื่อเปลี่ยนเป็นสายนี้</small>'}</div><div class="igrid">${cards}</div>${wskHtml}${offHtml}
        <div class="sec-t">จุดเด่นของสาย${esc(C.th)}</div><div class="ars-cls"><span class="ic">${CLS_IC[c]}</span><div><b>${esc(C.th)}</b><small>${esc(C.trait)}</small></div></div>${fg}`;
      body.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const x = WP(b.dataset.w); const off = c === 'blade' ? bladeOff : 'none'; setLook({ weapon: x.id, offhand: off }, CLS_POSE[c]); });
      body.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        const x = OH(b.dataset.o);
        if (!mine) { pickClass(c); }
        if (c === 'blade') bladeOff = x.id;
        setLook({ offhand: x.id }, x.block ? 'Shield_OneShot' : null);
      });
      const fgo = body.querySelector('.fgo');
      if (fgo) fgo.onclick = async () => { const l = flv(w.id); if (await U.buy(me, 'forge', w.id, null, w.th + ' +' + (l + 1), Catalog.forge.price[l])) { stat(); preview('Sword_Regular_C'); Vfx.pillar(new THREE.Vector3(), { color: Catalog.forge.glow[l + 1] }); draw(); } };
      buyLine();
    }
    /* สกิลประจำสาย: แต่ละสายอาวุธมีสกิลของตัวเองทั้งชุด (U I O ตามสาย · E ตามอาวุธ · F ท่าไม้ตายของสาย) ไม่ต้องเลือก ปลดล็อกตามเลเวลฮีโร่ */
    function drawSkills() {
      const c = clsOf(draft), C = Battle.classes[c], kit = Battle.kits[c] || [], w = WP(draft.weapon), wk = Battle.weaponSkill(w.id) || C.sk, u = Catalog.ults[c] || {};
      const row = (key, s, lock, note, ic) => `<div class="skill-card kitc ${lock ? 'lock' : ''}"><span class="si" style="position:relative;overflow:hidden;background:linear-gradient(135deg,#38e8ff,#a77bff)">${esc(key)}${SKILL_ICONS.has(ic || s.id) ? `<img src="assets/skill-icons/${ic || s.id}.webp" alt="" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">` : ''}</span><span><b><i class="kkey">${esc(key)}</i> ${esc(s.th)}</b><small>${esc(s.desc)}${s.cd ? ' · คูลดาวน์ ' + s.cd + ' วิ' : ''}</small><small>${note}</small></span></div>`;
      body.innerHTML = `<p class="h-sub" style="margin:2px 0 8px">ชุดสกิลของสาย <b>${esc(C.th)}</b> · แต่ละสายอาวุธมีสกิลของตัวเองไม่ซ้ำกัน เปลี่ยนสายที่แท็บด้านบน สกิลจะเปลี่ยนทั้งชุด</p><div class="igrid">${
        kit.map((s, i) => row(['U', 'I', 'O'][i], s, me.lvl < s.lv, me.lvl < s.lv ? 'ปลดล็อกเมื่อฮีโร่ถึง Lv.' + s.lv + ' (ตอนนี้ Lv.' + me.lvl + ') เรียนเก็บ XP เพิ่มเพื่อเลื่อนเลเวล' : 'ปลดล็อกแล้ว')).join('')
        }${row('E', wk, false, 'สกิลของ' + esc(w.th) + ' · เปลี่ยนอาวุธ สกิลช่องนี้ก็เปลี่ยน')}${row('F', { id: 'ult_' + c, th: u.th || 'ท่าไม้ตาย', desc: u.desc || '' }, false, 'ท่าไม้ตายของสาย ใช้ได้เมื่อเกจเต็ม (ตอบคำถามถูกช่วยชาร์จ)')}</div>`;
      buyLine();
    }
    el.querySelectorAll('.ars-tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; body.scrollTop = 0; if (tab !== 'skills' && clsOf(draft) !== tab) pickClass(tab); else draw(); });
    $('.undo').onclick = () => { draft = Models.normLook(me.hero.look); skills = (me.hero.skills || []).slice(); dirty = false; tab = clsOf(draft); preview(); draw(); };
    $('.save').onclick = async () => {
      const m = missing();
      if (m.length) { UI.toast('ยังไม่ได้ซื้อ: ' + m.map(x => x.th).join(', ') + ' ซื้อก่อนหรือเลือกอาวุธที่มีแล้ว', true); return; }
      const r = await U.run('กำลังบันทึก', () => Api.call('saveHero', { look: draft }));
      Object.assign(me, r); draft = Models.normLook(me.hero.look); skills = (me.hero.skills || []).slice(); dirty = false; stat(); draw();
      Stage.pose(CLS_POSE[clsOf(draft)]); Stage.expr('Joy', 0.8); setTimeout(() => Stage.expr(null), 1500); UI.toast('ใช้อาวุธนี้แล้ว: ' + Battle.classes[clsOf(draft)].th);
    };
    $('.x').onclick = async () => { if (dirty && !(await U.confirm('ยังไม่ได้บันทึกอาวุธที่เปลี่ยน ออกเลยไหม', 'ออกโดยไม่บันทึก'))) return; onClose(); };
    stat(); draw(); preview();
  };

  /* ---------- เลือกคู่ดวล ---------- */
  U.opponents = function (list, me, onPick, onBack) {
    U.clear();
    Stage.pad = () => !U.sideLayout() ? { r: 0, b: innerHeight * 0.6, l: 0, t: 0 } : { r: 0, b: 0, l: U.short() ? Math.min(480, innerWidth * 0.58) : Math.min(560, innerWidth * 0.55), t: 0 };
    const d = me.duel;
    const el = U.mount(`<div class="panel list side-l"><button class="close-x">✕</button><div class="h-title">ดวลจัดอันดับ</div>
      <p class="h-sub tip">${me.member ? 'คู่ต่อสู้คือร่างเงาของสมาชิกคนอื่น (ควบคุมด้วย AI ตามฝีมือ) ถ้าสมาชิกยังน้อยจะมีร่างเงาฝึกซ้อมมาเติม' : 'คู่ต่อสู้คือร่างเงาของเพื่อนชั้นเดียวกัน (ควบคุมด้วย AI ตามฝีมือ)'} · วันนี้ดวลไปแล้ว ${d.today}/${d.perDay} ครั้ง ${d.today >= d.perDay ? '(ครบโควตาวันนี้แล้ว ดวลได้แต่ไม่นับคะแนน)' : ''}</p>
      <div class="body">${list.map((o, i) => `<button class="opp" data-i="${i}" style="width:100%;text-align:left"><span>${U.portrait(o.look && o.look.base)}<b>${esc(o.heroName)}</b><small>${esc(o.room)} · Lv.${o.lvl} · พลัง ${o.power} · ${U.leagueChip(o.league)} ${o.rating}</small></span><span class="btn sm pk">ท้าดวล</span></button>`).join('') || '<p class="h-sub">ยังไม่มีเพื่อนสร้างฮีโร่ ลองซ้อมกับบอทก่อน</p>'}</div></div>`);
    el.querySelector('.close-x').onclick = onBack;
    el.querySelectorAll('.opp').forEach(b => { b.onclick = () => onPick(list[+b.dataset.i]); b.onmouseenter = () => Stage.setLook(list[+b.dataset.i].look); });
    if (list[0]) Stage.setLook(list[0].look);
  };

  /* ---------- ดวลทีม 3 ต่อ 3: หน้าจัดทีม (สุ่มเพื่อนร่วมทีม 2 คน + คู่แข่ง 3 คนจากร่างเงา สุ่มใหม่ได้) ---------- */
  U.team3 = function (pool, me, onStart, onBack) {
    U.clear();
    let al = [], fo = [];
    const clsOf = (look) => { const l = Models.normLook(look), w = Catalog.weapons.find(x => x.id === l.weapon) || Catalog.weapons[0]; const st = w.twin ? 'dual' : w.style; return (Battle.classes[st] || Battle.classes.blade || {}).th || ''; };
    const card = (o, mine) => `<div class="t3c${mine ? ' me' : ''}">${U.portrait(o.look && o.look.base)}<b>${esc(o.heroName)}</b><small>${mine ? 'ฉัน · ' : ''}Lv.${o.lvl}${clsOf(o.look) ? ' · สาย' + esc(clsOf(o.look)) : ''}</small></div>`;
    const el = U.mount(`<div class="scr dim"><div class="panel res t3p"><button class="close-x">✕</button><div class="h-title">ดวลทีม 3 ต่อ 3</div>
      <p class="h-sub">เธอลงสนามพร้อมเพื่อนร่วมทีม 2 คน สู้พร้อมกันทั้ง 6 คน ทีมไหนล้มหมดก่อนแพ้ · เพื่อนและคู่แข่งคือร่างเงาที่ AI ควบคุม · ไม่นับเรตติ้ง</p>
      <div class="t3v"><div class="t3col a"><h5>ทีมของฉัน</h5><div class="cs"></div></div><div class="t3vs">VS</div><div class="t3col e"><h5>ทีมคู่แข่ง</h5><div class="cs"></div></div></div>
      <div style="display:flex;gap:8px;justify-content:center"><button class="btn gh re">สุ่มทีมใหม่</button><button class="btn pk go">เริ่มสู้</button></div></div></div>`);
    const roll = () => {
      const p = pool.slice(); for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
      al = p.slice(0, 2); fo = p.slice(2, 5);
      el.querySelector('.t3col.a .cs').innerHTML = card({ heroName: me.hero.heroName, look: me.hero.look, lvl: me.lvl }, true) + al.map(o => card(o)).join('');
      el.querySelector('.t3col.e .cs').innerHTML = fo.map(o => card(o)).join('');
    };
    roll();
    el.querySelector('.close-x').onclick = onBack;
    el.querySelector('.re').onclick = roll;
    el.querySelector('.go').onclick = () => onStart(al, fo);
  };

  /* ---------- เลือกขอบเขตคำถามก่อนเล่น: ชั้น › วิชา › เรื่อง (จำค่าล่าสุดไว้ในเครื่อง) · คืน Promise<ขอบเขต | null เมื่อกดกลับ> ---------- */
  U.scope = async function (me) {
    const idx = await Quiz.index();
    U.clear();
    const grades = [...new Set(idx.map(i => i.grade))].sort();
    let s = Quiz.scope() || { grade: grades.includes(me.level) ? me.level : grades[0], course: '', ch: 0 };
    if (!grades.includes(s.grade)) s = { grade: grades[0], course: '', ch: 0 };
    return new Promise(res => {
      const el = U.mount(`<div class="scr dim"><div class="panel res scp"><button class="close-x">✕</button><div class="h-title">เลือกขอบเขตคำถาม</div>
        <p class="h-sub">คำถามชาร์จพลังระหว่างเล่นจะมาจากเนื้อหาที่เลือก เลือกเรื่องที่กำลังเรียนในคาบเพื่อทบทวนไปด้วย</p>
        <div class="scb"></div>
        <div class="scf"><span class="cnt2"></span><span class="bt"><button class="btn gh back">กลับ</button><button class="btn pk go">เริ่มเล่น ›</button></span></div></div></div>`);
      const body = el.querySelector('.scb'), cnt = el.querySelector('.cnt2');
      const chip = (on, attr, label, sub) => `<button class="sc-c${on ? ' on' : ''}" ${attr}><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
      const draw = () => {
        const cs = idx.filter(i => i.grade === s.grade), c = cs.find(i => i.code === s.course);
        if (!c) { s.course = ''; s.ch = 0; }
        const chs = c ? (c.chs || []) : [];
        if (s.ch && !chs.some(x => x.ch === s.ch)) s.ch = 0;
        const total = cs.reduce((n, i) => n + i.count, 0), one = c && s.ch ? chs.find(x => x.ch === s.ch) : null;
        const cu = QCustom.on(), qn = QCustom.count();
        const qrow = `<div class="sc-r"><h5>ชุดคำถาม</h5><div class="sc-l">${chip(!cu, 'data-q="0"', 'คำถามจากบทเรียน')}${chip(cu, 'data-q="1"', 'คำถามที่กำหนดเอง', qn ? qn + ' ข้อ' : 'ยังไม่มีคำถาม')}${chip(false, 'data-q="e"', 'จัดการชุดคำถาม', 'เพิ่ม วาง ลบ')}</div></div>`;
        const qbind = () => body.querySelectorAll('[data-q]').forEach(b => b.onclick = async () => {
          const v = b.dataset.q;
          if (v === 'e' || (v === '1' && !QCustom.count())) { await QCustom.editor(); if (v === '1' && QCustom.count()) QCustom.setOn(true); }
          else QCustom.setOn(v === '1');
          draw();
        });
        if (cu) { // โหมดกำหนดคำถามเอง: ไม่ต้องเลือกชั้น วิชา เรื่อง
          body.innerHTML = qrow + '<div class="sc-r"><p class="h-sub" style="margin:0">คำถามระหว่างเล่นจะมาจากชุดที่กำหนดเองในเครื่องนี้ ถ้าเป็นหัวหน้าห้องเล่นกับเพื่อน ทุกเครื่องในห้องจะได้คำถามชุดนี้ด้วย</p></div>';
          cnt.textContent = 'คำถามที่กำหนดเอง ' + qn + ' ข้อ';
          qbind(); return;
        }
        body.innerHTML = qrow + `<div class="sc-r"><h5>1 ชั้นเรียน</h5><div class="sc-l">${grades.map(g => chip(g === s.grade, `data-g="${esc(g)}"`, g)).join('')}</div></div>
          <div class="sc-r"><h5>2 วิชา</h5><div class="sc-l">${chip(!c, 'data-c=""', 'ทุกวิชาของ ' + s.grade, total + ' ข้อ')}${cs.map(i => chip(i.code === s.course, `data-c="${esc(i.code)}"`, i.title.replace(/\s*ม\.\d$/, ''), i.count + ' ข้อ')).join('')}</div></div>
          <div class="sc-r"><h5>3 เรื่อง</h5><div class="sc-l">${c ? chip(!s.ch, 'data-h="0"', 'ทุกเรื่องในวิชานี้', c.count + ' ข้อ') + chs.map(x => chip(x.ch === s.ch, `data-h="${x.ch}"`, 'บทที่ ' + x.ch + (x.title ? ' ' + x.title : ''), x.count + ' ข้อ')).join('') : '<p class="h-sub" style="margin:0">เลือกวิชาก่อน จึงเลือกเรื่องได้</p>'}</div></div>`;
        const n = one ? one.count : c ? c.count : total;
        cnt.textContent = 'คำถามในขอบเขตนี้ ' + n + ' ข้อ' + (one && n < 4 ? ' (น้อยกว่า 4 ข้อ เกมจะใช้ทั้งวิชาแทน)' : '');
        body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { s = { grade: b.dataset.g, course: '', ch: 0 }; draw(); });
        body.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { s.course = b.dataset.c; s.ch = 0; draw(); });
        body.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { s.ch = +b.dataset.h; draw(); });
        qbind();
      };
      draw();
      el.querySelector('.close-x').onclick = el.querySelector('.back').onclick = () => res(null);
      el.querySelector('.go').onclick = () => { Quiz.setScope(s); res(s); };
    });
  };

  /* ---------- เล่นคนเดียว: เลือกโหมด พร้อมคำอธิบายสั้นว่าเล่นอย่างไรและได้อะไร (9 ธ.ค. 69) ---------- */
  U.tutDone = () => { try { return !!localStorage.getItem('arena_tut'); } catch (e) { return true; } };
  U.modes = function (me, act) {
    const d = me.duel || {}, hw = Hunt.LIST.filter(m => (Hunt.records()[m.id] || {}).wins).length;
    const L = [
      ['duel', ICON.duel, 'ดวลจัดอันดับ', 'สู้ 1 ต่อ 1 กับร่างเงาของเพื่อน', 'ชนะได้เรตติ้งและแต้ม TP · วันนี้ ' + (d.today || 0) + ' จาก ' + (d.perDay || Catalog.duel.perDay) + ' ครั้ง'],
      ['hunt', ICON.hunt, 'ล่าบอส', 'สู้บอสตัวใหญ่ หลบวงแดงแล้วสวนกลับ', 'ล้มแล้ว ' + hw + ' จาก ' + Hunt.LIST.length + ' ตัว'],
      ['team3', ICON.team3, 'ทีม 3 ต่อ 3', 'เรากับร่างเงาเพื่อน 2 คน สู้อีกทีม', 'ไม่นับเรตติ้ง เล่นได้ไม่จำกัด'],
      ['train', ICON.train, 'ซ้อมกับบอท', 'ฝึกมือกับบอท เลือกระดับได้', 'ไม่เสียแต้ม'],
      ['swarm', ICON.swarm, 'กลิตช์บุก', 'เอาตัวรอดจากฝูงกลิตช์ทีละระลอก', 'ทำคะแนนให้สูงที่สุด'],
      ['tutor', ICON.train, 'สอนเล่น', 'ฝึกเดิน โจมตี หลบ ใช้สกิล และเก็บคริสตัล', 'ใช้เวลาประมาณ 1 นาที']
    ];
    const el = U.mount(`<div class="scr dim"><div class="panel res mds"><button class="close-x">✕</button><div class="h-title">เล่นคนเดียว</div>
      <p class="h-sub">เลือกโหมดที่อยากเล่น ทุกโหมดมีคำถามจากบทเรียนให้ตอบเพื่อชาร์จพลัง</p>
      <div class="mdl">${L.map(x => `<button class="mdc" data-a="${x[0]}"><span class="ic">${x[1]}</span><b>${esc(x[2])}</b><span>${esc(x[3])}</span><small>${esc(x[4])}</small></button>`).join('')}</div></div></div>`);
    el.querySelector('.close-x').onclick = () => el.remove();
    el.querySelectorAll('.mdc').forEach(b => b.onclick = () => { el.remove(); act(b.dataset.a); });
  };

  /* ---------- ด่านสอนเล่น: ทำทีละขั้นด้วยมือตัวเอง (เดิน โจมตี หลบ ป้องกัน สกิล คริสตัล) ---------- */
  U.tutor = function () {
    const S0 = Battle.state(); if (!S0) return;
    const p = S0.player, touch = matchMedia('(pointer: coarse)').matches;
    { const ab = document.querySelector('.battle-ui .autob'); if (ab) { if (S0.auto) ab.click(); ab.hidden = true; S0.toggleAuto = null; } } // ด่านสอนเล่นต้องบังคับเอง
    const key = (k, t) => touch ? t : 'กด ' + k;
    const STEPS = [
      { t: 'เดินไปรอบสนาม', h: touch ? 'ลากจอยด้านซ้ายของจอ' : 'กด W A S D', ok: (c) => c.dist > 5 },
      { t: 'โจมตี 3 ครั้ง', h: key('J', 'แตะปุ่มดาบใหญ่'), ok: (c) => c.atk >= 3 },
      { t: 'กลิ้งหลบ', h: key('K', 'แตะปุ่มหลบ') + ' ตอนศัตรูตี จะไม่โดน', ok: (c) => c.dodge >= 1 },
      { t: 'ป้องกัน', h: touch ? 'แตะปุ่มโล่ค้างไว้' : 'กด L ค้างไว้', ok: (c) => c.block >= 1 },
      { t: 'ใช้สกิล', h: key('E', 'แตะปุ่มสกิลวงกลมเล็ก') + ' สกิลมีเวลารอก่อนใช้ซ้ำ', ok: (c) => c.skill >= 1 },
      { t: 'เก็บคริสตัลแล้วตอบคำถาม', h: 'เดินไปแตะคริสตัลสีฟ้า ตอบถูกได้ชาร์จพลัง', on: () => { const f = p.pos.clone(); f.x += Math.sin(p.yaw) * 3; f.z += Math.cos(p.yaw) * 3; const r = Math.hypot(f.x, f.z); if (r > 12) f.multiplyScalar(12 / r); Battle.spawnCrystal(f); }, ok: (c) => c.quiz >= 1 },
      { t: 'ล้มหุ่นซ้อมให้ได้', h: 'ใช้ทุกอย่างที่ฝึกมา พลังเต็มหลอดแล้วกดท่าไม้ตาย', ok: () => false }
    ];
    const el = document.createElement('div'); el.className = 'tut'; document.getElementById('ui').appendChild(el);
    const c = { dist: 0, atk: 0, dodge: 0, block: 0, skill: 0, quiz: 0 }; let i = 0, pst = 0, last = p.pos.clone(), prev = p.state, q0 = Quiz.stats().total, shown = -1;
    const draw = () => { if (shown === i) return; shown = i; const s = STEPS[i]; el.innerHTML = `<small>สอนเล่น ขั้นที่ ${i + 1} จาก ${STEPS.length}</small><b>${esc(s.t)}</b><span>${esc(s.h)}</span><i class="pb"><u style="width:${(i / (STEPS.length - 1) * 100).toFixed(0)}%"></u></i>`; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };
    draw();
    const iv = setInterval(() => {
      const S = Battle.state();
      if (S !== S0 || S.over) { clearInterval(iv); el.remove(); return; }
      const f = S.foe, last7 = i >= STEPS.length - 1;
      if (!last7) { S.nextCrystal = Math.max(S.nextCrystal, 60); S.time = Math.max(S.time, 80); if (f && f.alive) f.hp = Math.max(f.hp, f.maxHp * 0.6); if (p.alive) p.hp = Math.max(p.hp, p.maxHp * 0.6); }
      c.dist += p.pos.distanceTo(last); last.copy(p.pos);
      if (p.state === 'atk' && prev === 'atk' && p.st < pst - 0.05) c.atk++; // คอมโบต่อเนื่อง: ท่าใหม่เริ่มนับเวลาใหม่
      pst = p.st;
      if (p.state !== prev) { if (p.state === 'atk') c.atk++; if (p.state === 'dodge') c.dodge++; if (p.state === 'block') c.block++; if (p.state === 'skill' || p.state === 'ult') c.skill++; prev = p.state; }
      c.quiz = S.quizOpen ? 0 : Quiz.stats().total - q0;
      if (STEPS[i].ok(c)) { Sfx.play('right'); Vfx.num(Battle.kit.chest(p).setY(p.pos.y + 2.4), 'ทำได้แล้ว!', 'heal'); i++; Object.keys(c).forEach(k => { c[k] = 0; }); q0 = Quiz.stats().total; STEPS[i].on && STEPS[i].on(); draw(); }
    }, 120);
  };

  /* ---------- ซ้อม: เลือกระดับ ---------- */
  U.trainPick = function (onPick, onBack) {
    U.clear();
    const el = U.mount(`<div class="scr dim"><div class="panel res"><button class="close-x">✕</button><div class="h-title">ซ้อมกับบอท</div><p class="h-sub">ฝึกคอมโบ หลบ ป้องกัน และสกิล ไม่เสียแต้มและไม่นับอันดับ</p>
      <div class="rows">${[['ง่าย', 0.25, 'บอทช้า หลบน้อย'], ['ปานกลาง', 0.55, 'หลบและป้องกันบ้าง'], ['ยาก', 0.85, 'อ่านทางเก่ง ใช้สกิลบ่อย']].map((x, i) => `<button class="btn ${i === 2 ? 'pk' : i === 1 ? '' : 'gh'}" data-s="${x[1]}" style="width:100%;justify-content:space-between"><span>${x[0]}</span><small style="font-weight:600">${x[2]}</small></button>`).join('')}</div></div></div>`);
    el.querySelector('.close-x').onclick = onBack;
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => onPick(+b.dataset.s));
  };

  /* ---------- ล่าบอส: เลือกมอนสเตอร์ ---------- */
  const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.round(s) % 60).padStart(2, '0');
  U.mmss = mmss;
  U.huntPick = function (onPick, onBack) {
    U.clear();
    const rec = Hunt.records();
    const el = U.mount(`<div class="scr dim"><div class="panel list hunt"><button class="close-x">✕</button><div class="h-title">ล่าบอส</div>
      <p class="h-sub tip">ทุกท่าของบอสมีวงสีแดงขึ้นบนพื้นก่อนตีจริง เดินออกจากวงหรือกดหลบให้ทัน ตีสะสมจนบอสล้มแล้วรีบบุก · หมดสติได้ 2 ครั้ง · เวลา 8 นาที · แตะคริสตัลแล้วตอบถูกฟื้นเลือด</p>
      <div class="body">${Hunt.LIST.map((m, i) => {
        const r = rec[m.id] || {}, lock = !Hunt.unlocked(m.id), prev = Hunt.LIST[i - 1];
        const rk = m.rank || 1, st = Math.max(1, Math.min(5, m.star || 1));
        // หัวข้อแบ่งขั้นความยาก (ขั้นต้น / ขั้นยาก / ขั้นโหด) ก่อนตัวแรกของแต่ละขั้น
        const head = (!prev || (prev.rank || 1) !== rk) ? `<div class="hrank r${rk}"><b>${esc(Hunt.RANKS[rk].th)}</b><small>${rk === 1 ? 'เริ่มที่นี่ ท่าช้า วงเตือนนาน' : rk === 2 ? 'ง้างเร็วขึ้น ลูกขว้างมากขึ้น บอสกระโดดถอยเมื่อโดนรุมใกล้' : 'ง้างเร็วที่สุด ท่าชุดยาว คลั่งตั้งแต่เลือดเหลือครึ่ง'}</small></div>` : '';
        return head + `<button class="hcard ${lock ? 'lock' : ''}" data-id="${m.id}" ${lock ? 'disabled' : ''} style="--mc:${m.color}"><img src="assets/portraits/mon_${m.id}.webp" alt="" loading="lazy"><span class="t"><b>${esc(m.th)}</b><span class="st">${'★'.repeat(st)}<i>${'★'.repeat(5 - st)}</i><em class="rk r${rk}">${esc(Hunt.RANKS[rk].th)}</em></span><small>${esc(m.desc)}</small><small class="rc">${lock ? 'ล่า' + esc(prev.th) + 'สำเร็จก่อนจึงปลดล็อก' : r.wins ? 'ล่าสำเร็จ ' + r.wins + ' ครั้ง · เร็วที่สุด ' + mmss(r.best) : 'ยังไม่เคยล่า'}</small></span><span class="btn sm ${lock ? 'gh' : 'pk'}">${lock ? 'ล็อก' : 'ออกล่า'}</span></button>`;
      }).join('')}</div></div></div>`);
    el.querySelector('.close-x').onclick = onBack;
    el.querySelectorAll('.hcard:not(.lock)').forEach(b => b.onclick = () => onPick(b.dataset.id));
  };

  /* ---------- ผลการแข่ง ---------- */
  U.result = function (r, extra, onAgain, onBack) {
    U.clear();
    // สรุปหลังจบ: เติมผลตอบคำถาม จำนวนบัฟทีม และคำแนะนำว่าควรกลับไปเรียนอะไร (ถ้าหน้าที่เรียกยังไม่ได้ใส่มา)
    extra = (extra || []).slice();
    const qs = Quiz.stats() || {}, has = (w) => extra.some(x => String(x[0]).indexOf(w) >= 0);
    if (qs.total > 0 && !has('ตอบคำถาม')) extra.push(['ตอบคำถามถูก', qs.right + ' จาก ' + qs.total + ' ข้อ']);
    if (qs.buffs > 0) extra.push(['ได้บัฟทีม', qs.buffs + ' ครั้ง']);
    const adv = r.noAdvice ? '' : Quiz.advice(App.me);
    const rows = extra.map(x => `<div><span>${esc(x[0])}</span><b>${x[1]}</b></div>`).join('') + (adv ? `<p class="adv">${esc(adv)}</p>` : '');
    const el = U.mount(`<div class="scr dim"><div class="panel res ${r.win ? 'yl' : ''}"><div class="big" style="color:${r.win ? 'var(--yl)' : 'var(--dim)'}">${esc(r.title || (r.win ? 'ชนะ!' : 'แพ้'))}</div>
      <div class="h-sub">${esc(r.sub || '')}</div><div class="rows">${rows}</div>
      <div style="display:flex;gap:8px;justify-content:center">${onAgain ? '<button class="btn pk again">' + esc(r.againLabel || 'เล่นอีกครั้ง') + '</button>' : ''}<button class="btn gh back">กลับหน้าหลัก</button></div></div></div>`);
    if (onAgain) el.querySelector('.again').onclick = onAgain;
    el.querySelector('.back').onclick = onBack;
  };

  /* ---------- อันดับ ---------- */
  U.ranks = async function (onBack) {
    U.clear();
    let scope = 'room';
    const el = U.mount(`<div class="scr dim"><div class="panel list"><button class="close-x">✕</button><div class="h-title">อันดับสัปดาห์นี้</div>
      ${Api.member ? '<p class="h-sub" style="margin-bottom:4px">อันดับของสมาชิก (แยกจากอันดับนักเรียนของโรงเรียน)</p>' : '<div class="tabs"><button data-s="room" class="on">ในห้อง</button><button data-s="level">ทั้งชั้น</button></div>'}<p class="h-sub">เรียงตามแต้มสัปดาห์ (ดวลชนะ ${Catalog.duel.weekWin} แต้ม แพ้ ${Catalog.duel.weekLose} แต้ม) แล้วตามเรตติ้ง เริ่มนับใหม่ทุกวันจันทร์</p><div class="body"></div></div></div>`);
    el.querySelector('.close-x').onclick = onBack;
    const body = el.querySelector('.body');
    async function load() {
      body.innerHTML = '<div class="spin" style="margin:20px auto"></div>';
      try {
        const r = await Api.call('ranks', { scope });
        body.innerHTML = r.rows.map(x => `<div class="rk ${x.me ? 'me' : ''}"><span class="no">${x.rank}</span><span class="n"><b>${esc(x.heroName)}</b><small>${esc(x.room)} · Lv.${x.lvl}</small></span><span>${U.leagueChip(x.league)} ${x.rating}</span><b>${x.weekPts} แต้ม</b></div>`).join('')
          + (r.mine && !r.rows.some(x => x.me) ? `<div class="rk me"><span class="no">${r.mine.rank}</span><span class="n"><b>${esc(r.mine.heroName)}</b><small>อันดับของฉัน</small></span><span>${r.mine.rating}</span><b>${r.mine.weekPts} แต้ม</b></div>` : '');
      } catch (e) { body.innerHTML = `<p class="err">${esc(e.message)}</p>`; }
    }
    el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { scope = b.dataset.s; el.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b)); load(); });
    load();
  };

  /* ---------- หน้าครู ---------- */
  U.teacher = function (t, cfg, act) {
    U.clear();
    let room = t.rooms[0], data = null;
    const lv = (cfg.levels || []).find(l => l.level === t.level) || { courses: [], open: true };
    const el = U.mount(`<div class="scr dim"><div class="panel list teach"><div class="ward-head"><div><div class="h-title">หน้าครู · ${esc(t.level)}</div><div class="h-sub" style="margin:0">ดูพลังฮีโร่ของนักเรียน เปิดศึกบอสห้องเรียน และตั้งค่าเกมของชั้นนี้</div></div><button class="icon-btn out" title="ออกจากระบบ">⏻</button></div>
      <div class="pick-row rooms">${t.rooms.map(r => `<button data-r="${esc(r)}" class="${r === room ? 'on' : ''}">${esc(r)}</button>`).join('')}</div>
      <div class="t-act" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="btn yl sm play" title="ครูสร้างฮีโร่ของตัวเองและเล่นได้ทุกโหมด แต้ม TP ไม่จำกัด ไม่ขึ้นอันดับนักเรียน">เล่นเกม (TP ไม่จำกัด)</button><button class="btn pk sm raid">เปิดศึกบอสห้องนี้</button><button class="btn sm board">จอบอส (ฉายหน้าห้อง)</button><button class="btn gh sm open"></button><button class="btn gh sm refresh">ดึงคะแนนใหม่</button><button class="btn gh sm subj">วิชาที่นับแต้ม</button><button class="btn gh sm mem" title="ดูรายชื่อผู้เล่นนอกโรงเรียนที่สมัครเอง ตั้งรหัสชั่วคราวเมื่อลืมรหัส และลบบัญชี">สมาชิกภายนอก</button></div>
      <div class="body"><div class="spin" style="margin:20px auto"></div></div></div></div>`);
    const $ = (s) => el.querySelector(s), body = $('.body');
    let open = lv.open !== false;
    const drawOpen = () => { $('.open').textContent = open ? 'ปิดสนามชั่วคราว' : 'เปิดสนาม'; };
    drawOpen();
    async function load() {
      body.innerHTML = '<div class="spin" style="margin:20px auto"></div>';
      try {
        data = await Api.call('tOverview', { room });
        const cs = data.courses.filter(c => c.enabled);
        body.innerHTML = `<table class="tbl"><tr><th>เลขที่</th><th>ชื่อ</th><th>ฮีโร่</th><th>Lv</th><th>XP</th>${cs.map(c => `<th title="${esc(c.title)}" style="color:${fam(c.family).color}">${esc(c.code)}</th>`).join('')}<th>เรตติ้ง</th><th>ชนะ/แพ้</th><th>เข้าล่าสุด</th></tr>
          ${data.rows.map(r => `<tr><td>${r.number}</td><td>${esc(r.name)}</td><td>${esc(r.heroName || '–')}</td><td>${r.lvl}</td><td>${r.xp}</td>${cs.map(c => `<td>${r.byCourse[c.code] || 0}</td>`).join('')}<td>${r.rating}</td><td>${r.wins}/${r.losses}</td><td>${r.lastSeen ? new Date(r.lastSeen).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }) : '–'}</td></tr>`).join('')}</table>`;
      } catch (e) { body.innerHTML = `<p class="err">${esc(e.message)}</p>`; }
    }
    el.querySelectorAll('.rooms button').forEach(b => b.onclick = () => { room = b.dataset.r; el.querySelectorAll('.rooms button').forEach(x => x.classList.toggle('on', x === b)); load(); });
    $('.out').onclick = () => act('logout');
    $('.play').onclick = () => act('play');
    $('.open').onclick = async () => { const r = await U.run('กำลังตั้งค่า', () => Api.call('tSetOpen', { open: !open })); open = r.open; drawOpen(); UI.toast(open ? 'เปิดสนามแล้ว นักเรียนดวลและสู้บอสได้' : 'ปิดสนามแล้ว นักเรียนยังเข้ามาแต่งตัวได้'); };
    $('.refresh').onclick = async () => { const r = await U.run('กำลังดึงคะแนนจากทุกวิชา (อาจใช้เวลาสักครู่)', () => Api.call('tRefresh')); lv.courses = r.courses; UI.toast('ดึงคะแนนใหม่แล้ว พบ ' + r.courses.length + ' วิชา'); load(); };
    $('.subj').onclick = () => U.courseToggle(data ? data.courses : lv.courses, load);
    $('.mem').onclick = () => U.memberAdmin();
    $('.raid').onclick = () => U.raidSetup(t, room, data ? data.courses.filter(c => c.enabled) : lv.courses, (raid) => act('board', raid));
    $('.board').onclick = () => { let id = null; try { id = (JSON.parse(localStorage.getItem('arena_raid_t') || '{}'))[room]; } catch (e) { } if (!id) { UI.toast('ห้องนี้ยังไม่มีศึกบอสที่ครูเปิดจากเครื่องนี้ กดเปิดศึกบอสก่อน', true); return; } act('board', { id, room }); };
    load();
  };
  U.courseToggle = function (courses, after) {
    const el = U.mount(`<div class="scr dim" style="z-index:40"><div class="panel res"><button class="close-x">✕</button><div class="h-title">วิชาที่นับแต้ม</div><p class="h-sub">วิชาใหม่ที่วางในโฟลเดอร์ของชั้นจะถูกพบเองภายใน 30 นาที (หรือกด "ดึงคะแนนใหม่") ปิดวิชาที่ไม่ต้องการนับได้</p>
      <div class="rows">${courses.map(c => `<label style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(29,40,64,.05)"><span style="color:${fam(c.family).color}">${esc(c.code)} · ${esc(c.title)}</span><input type="checkbox" data-c="${esc(c.code)}" ${c.enabled ? 'checked' : ''} style="width:22px;height:22px"></label>`).join('') || '<p class="h-sub">ยังไม่พบวิชา</p>'}</div></div></div>`);
    el.querySelector('.close-x').onclick = () => { el.remove(); after && after(); };
    el.querySelectorAll('input[data-c]').forEach(x => x.onchange = async () => { try { await U.run('กำลังบันทึก', () => Api.call('tSetCourse', { code: x.dataset.c, enabled: x.checked })); } catch (e) { x.checked = !x.checked; } });
  };
  U.raidSetup = function (t, room, courses, onStart) {
    const el = U.mount(`<div class="scr dim" style="z-index:40"><div class="panel res"><button class="close-x">✕</button><div class="h-title">เปิดศึกบอส ${esc(room)}</div>
      <p class="h-sub">นักเรียนทุกคนในห้องเข้าเกมแล้วกด "บอสห้องเรียน" ตอบคำถามถูกจึงลดพลังบอส ช่วยกันทั้งห้องให้ล้มบอสก่อนหมดเวลา</p>
      <div class="lbl">คำถามจากวิชา</div><div class="pick-row cs"><button data-c="" class="on">ทุกวิชาของชั้น</button>${courses.map(c => `<button data-c="${esc(c.code)}">${esc(c.title)}</button>`).join('')}</div>
      <div class="lbl">เวลา (นาที)</div><div class="pick-row mn">${[5, 10, 15, 20].map(m => `<button data-m="${m}" class="${m === 10 ? 'on' : ''}">${m}</button>`).join('')}</div>
      <button class="btn pk go" style="width:100%">เริ่มศึกบอส ›</button></div></div>`);
    let course = '', minutes = 10;
    el.querySelectorAll('.cs button').forEach(b => b.onclick = () => { course = b.dataset.c; el.querySelectorAll('.cs button').forEach(x => x.classList.toggle('on', x === b)); });
    el.querySelectorAll('.mn button').forEach(b => b.onclick = () => { minutes = +b.dataset.m; el.querySelectorAll('.mn button').forEach(x => x.classList.toggle('on', x === b)); });
    el.querySelector('.close-x').onclick = () => el.remove();
    el.querySelector('.go').onclick = async () => {
      const raid = await U.run('กำลังเปิดศึกบอส', () => Api.call('tRaidStart', { room, course, minutes }));
      try { const m = JSON.parse(localStorage.getItem('arena_raid_t') || '{}'); m[room] = raid.id; localStorage.setItem('arena_raid_t', JSON.stringify(m)); } catch (e) { }
      el.remove(); onStart(raid);
    };
  };

  /* ---------- สมาชิกภายนอก: บัญชีของฉัน ---------- */
  const thDate = (s) => s ? new Date(s).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' }) : '–';
  U.account = async function (me, onGone) {
    const el = U.mount(`<div class="scr dim" style="z-index:40"><div class="panel res acc"><button class="close-x">✕</button><div class="h-title">บัญชีของฉัน</div><div class="body"><div class="spin" style="margin:20px auto"></div></div><div class="err"></div></div></div>`);
    const $ = (s) => el.querySelector(s), body = $('.body'), err = $('.err'), close = () => el.remove();
    $('.close-x').onclick = close;
    el.onclick = (e) => { if (e.target === el) close(); };
    let a;
    try { a = await Api.call('mAccount'); } catch (e) { close(); U.toast(e.message, true); if (e.relogin) App.toLogin(); return; }
    body.innerHTML = `<div class="rows"><div><span>ชื่อผู้ใช้</span><b>${esc(a.username)}</b></div><div><span>ชื่อ นามสกุล</span><b>${esc(a.firstName + ' ' + a.lastName)}</b></div>
        <div><span>โรงเรียน</span><b>${esc(a.school)}</b></div><div><span>อีเมล</span><b>${esc(a.email || 'ไม่ได้ใส่')}</b></div><div><span>สมัครเมื่อ</span><b>${thDate(a.createdAt)}</b></div></div>
      <p class="h-sub" style="margin:0 0 6px">ผู้เล่นคนอื่นเห็นแค่ชื่อฮีโร่ "${esc(me.hero.heroName)}" ไม่เห็นข้อมูลในกรอบนี้</p>
      <details class="acc-sec"><summary>เปลี่ยนรหัสผ่าน</summary>
        <div class="lbl">รหัสผ่านปัจจุบัน</div><input class="inp tx a-old" type="password" autocomplete="current-password" maxlength="40">
        <div class="f2"><div><div class="lbl">รหัสผ่านใหม่ <small>6 ตัวขึ้นไป</small></div><input class="inp tx a-new" type="password" autocomplete="new-password" maxlength="40"></div>
          <div><div class="lbl">ยืนยันรหัสผ่านใหม่</div><input class="inp tx a-new2" type="password" autocomplete="new-password" maxlength="40"></div></div>
        <button class="btn pk sm a-pw" style="margin-top:10px">บันทึกรหัสผ่านใหม่</button></details>
      <details class="acc-sec"><summary>ออกจากระบบทุกเครื่อง</summary><p class="h-sub">ใช้เมื่อเคยเข้าเกมจากเครื่องอื่นแล้วลืมออก ทุกเครื่องรวมทั้งเครื่องนี้ต้องเข้าสู่ระบบใหม่</p><button class="btn gh sm a-all">ออกจากระบบทุกเครื่อง</button></details>
      <details class="acc-sec"><summary>ลบบัญชี</summary><p class="h-sub">ลบชื่อ โรงเรียน อีเมล ฮีโร่ และคะแนนทั้งหมดออกจากระบบถาวร กู้คืนไม่ได้ ใส่รหัสผ่านเพื่อยืนยัน</p>
        <input class="inp tx a-delpw" type="password" autocomplete="current-password" maxlength="40" placeholder="รหัสผ่าน"><button class="btn sm danger a-del" style="margin-top:10px">ลบบัญชีถาวร</button></details>`;
    const val = (c) => $(c).value;
    // ข้อผิดพลาดแสดงในแผงนี้ที่เดียว (ไม่ขึ้นป้ายซ้ำ) · โทเค็นหมดอายุ › กลับหน้าเข้าเกม
    const call = async (msg, fn, args) => { const done = U.busy(msg); try { return await Api.call(fn, args); } catch (e) { if (e.relogin) { close(); App.toLogin(); } throw e; } finally { done(); } };
    $('.a-pw').onclick = async () => {
      err.textContent = '';
      if (!val('.a-old') || !val('.a-new')) { err.textContent = 'กรอกรหัสผ่านปัจจุบันและรหัสผ่านใหม่ก่อน'; return; }
      if (val('.a-new') !== val('.a-new2')) { err.textContent = 'รหัสผ่านใหม่สองช่องไม่ตรงกัน'; return; }
      const rem = Api.remembered();
      try {
        const r = await call('กำลังเปลี่ยนรหัสผ่าน', 'mPassword', { password: val('.a-old'), newPassword: val('.a-new'), remember: rem });
        Api.setMember(r.token, rem); Object.assign(me, r.me); close(); U.toast('เปลี่ยนรหัสผ่านแล้ว เครื่องอื่นที่เคยเข้าไว้ต้องเข้าสู่ระบบใหม่');
      } catch (e) { err.textContent = e.message; }
    };
    $('.a-all').onclick = async () => {
      if (!(await U.confirm('ออกจากระบบทุกเครื่อง รวมทั้งเครื่องนี้ใช่ไหม', 'ออกทุกเครื่อง'))) return;
      try { await call('กำลังออกจากระบบทุกเครื่อง', 'mLogoutAll'); } catch (e) { err.textContent = e.message; return; }
      close(); onGone('ออกจากระบบทุกเครื่องแล้ว เข้าสู่ระบบใหม่ได้ทุกเมื่อ');
    };
    $('.a-del').onclick = async () => {
      err.textContent = '';
      if (!val('.a-delpw')) { err.textContent = 'ใส่รหัสผ่านเพื่อยืนยันการลบบัญชี'; return; }
      if (!(await U.confirm('ลบบัญชี ' + a.username + ' ถาวร ฮีโร่ คะแนน และข้อมูลส่วนตัวหายทั้งหมด กู้คืนไม่ได้ ลบเลยไหม', 'ลบบัญชีถาวร', 'ไม่ลบ'))) return;
      try { await call('กำลังลบบัญชี', 'mDelete', { password: val('.a-delpw') }); } catch (e) { err.textContent = e.message; return; }
      try { localStorage.removeItem('arena_mlast'); } catch (e) { }
      close(); onGone('ลบบัญชีและข้อมูลทั้งหมดแล้ว');
    };
  };
  /* เข้าสู่ระบบด้วยรหัสชั่วคราวที่ครูตั้งให้ › ต้องตั้งรหัสใหม่ก่อนเล่น (รหัสชั่วคราวอยู่ในหน่วยความจำเท่านั้น ไม่เก็บลงเครื่อง) */
  U.mustChange = function (tempPw, remember, onDone) {
    U.clear();
    const el = U.mount(`<div class="scr dim"><div class="panel login"><div class="h-title">ตั้งรหัสผ่านใหม่</div>
      <p class="h-sub">เธอเข้าสู่ระบบด้วยรหัสชั่วคราวที่ครูตั้งให้ ตั้งรหัสผ่านใหม่ของเธอเองก่อนเล่นต่อ</p>
      <div class="lbl">รหัสผ่านใหม่ <small>6 ตัวขึ้นไป</small></div><input class="inp tx n1" type="password" autocomplete="new-password" maxlength="40">
      <div class="lbl">ยืนยันรหัสผ่านใหม่</div><input class="inp tx n2" type="password" autocomplete="new-password" maxlength="40">
      <button class="btn pk go" style="width:100%;margin-top:12px">บันทึกรหัสใหม่และเข้าเล่น ›</button><div class="err"></div></div></div>`);
    const $ = (s) => el.querySelector(s), err = $('.err'), go = $('.go');
    const submit = async () => {
      err.textContent = '';
      if (!$('.n1').value) { err.textContent = 'ใส่รหัสผ่านใหม่ก่อน'; return; }
      if ($('.n1').value !== $('.n2').value) { err.textContent = 'รหัสผ่านสองช่องไม่ตรงกัน'; return; }
      go.disabled = true; go.textContent = 'กำลังบันทึกรหัสใหม่ รอสักครู่';
      try { const r = await Api.call('mPassword', { password: tempPw, newPassword: $('.n1').value, remember }); Api.setMember(r.token, remember); tempPw = null; U.toast('ตั้งรหัสผ่านใหม่แล้ว'); onDone(r.me); }
      catch (e) { err.textContent = e.message; go.disabled = false; go.textContent = 'บันทึกรหัสใหม่และเข้าเล่น ›'; if (e.relogin) App.toLogin(); }
    };
    go.onclick = submit; $('.n2').onkeydown = (e) => { if (e.key === 'Enter') submit(); };
    setTimeout(() => $('.n1').focus(), 30);
  };

  /* ---------- หน้าครู: สมาชิกภายนอก (ดูรายชื่อ ตั้งรหัสชั่วคราว ลบบัญชี) ---------- */
  U.memberAdmin = function () {
    const el = U.mount(`<div class="scr dim" style="z-index:40"><div class="panel list teach madm"><button class="close-x">✕</button><div class="h-title">สมาชิกภายนอก</div>
      <p class="h-sub">ผู้เล่นนอกโรงเรียนที่สมัครเอง แยกจากนักเรียน ไม่อยู่ในห้องเรียนหรืออันดับของโรงเรียน · สมาชิกลืมรหัสผ่าน: กด "ตั้งรหัสชั่วคราว" แล้วแจ้งรหัสให้เจ้าของบัญชี ระบบจะให้ตั้งรหัสใหม่ทันทีที่เข้าสู่ระบบ</p>
      <div class="cr-row" style="margin-bottom:10px"><input class="inp tx q" placeholder="ค้นหาชื่อผู้ใช้ ชื่อ โรงเรียน หรืออีเมล" maxlength="40"><button class="btn sm go">ค้นหา</button></div>
      <div class="body"></div></div></div>`);
    const $ = (s) => el.querySelector(s), body = $('.body');
    $('.close-x').onclick = () => el.remove();
    let rows = [];
    async function load() {
      body.innerHTML = '<div class="spin" style="margin:20px auto"></div>';
      const q = $('.q').value.trim();
      try {
        const r = await Api.call('tMembers', { q });
        rows = r.rows;
        body.innerHTML = `<p class="h-sub" style="margin:0 0 6px">สมาชิกทั้งหมด ${r.total} คน${q ? ' · ตรงกับคำค้น ' + r.found + ' คน' : ''}${r.found > rows.length ? ' · แสดง ' + rows.length + ' คนล่าสุด' : ''}</p>`
          + (rows.length ? `<div class="tscroll"><table class="tbl"><tr><th>ชื่อผู้ใช้</th><th>ชื่อ นามสกุล</th><th>โรงเรียน</th><th>อีเมล</th><th>ฮีโร่</th><th>เรตติ้ง</th><th>ชนะ/แพ้</th><th>สมัคร</th><th>เข้าล่าสุด</th><th></th></tr>
            ${rows.map((x, i) => `<tr><td><b>${esc(x.username)}</b>${x.mustChange ? ' <span class="tag">รอตั้งรหัสใหม่</span>' : ''}</td><td>${esc(x.firstName + ' ' + x.lastName)}</td><td>${esc(x.school)}</td><td>${esc(x.email || '–')}</td><td>${esc(x.heroName || '–')}</td><td>${x.rating}</td><td>${x.wins}/${x.losses}</td><td>${thDate(x.createdAt)}</td><td>${thDate(x.lastSeen)}</td>
              <td><button class="btn gh sm rs" data-i="${i}">ตั้งรหัสชั่วคราว</button> <button class="btn sm danger dl" data-i="${i}">ลบ</button></td></tr>`).join('')}</table></div>`
            : `<p class="h-sub">${q ? 'ไม่พบสมาชิกที่ตรงกับคำค้น' : 'ยังไม่มีสมาชิกภายนอก'}</p>`);
        body.querySelectorAll('.rs').forEach(b => b.onclick = () => reset(rows[+b.dataset.i]));
        body.querySelectorAll('.dl').forEach(b => b.onclick = () => del(rows[+b.dataset.i]));
      } catch (e) { body.innerHTML = `<p class="err">${esc(e.message)}</p>`; if (e.relogin) { el.remove(); App.toLogin(); } }
    }
    async function reset(x) {
      if (!(await U.confirm('ตั้งรหัสชั่วคราวให้ ' + x.username + ' ใช่ไหม รหัสเดิมจะใช้ไม่ได้ทันที และทุกเครื่องที่เข้าไว้ต้องเข้าสู่ระบบใหม่', 'ตั้งรหัสชั่วคราว'))) return;
      let r; try { r = await U.run('กำลังตั้งรหัสชั่วคราว', () => Api.call('tMemberReset', { id: x.id })); } catch (e) { return; }
      const box = document.createElement('div'); box.className = 'scr dim'; box.style.zIndex = 60;
      box.innerHTML = `<div class="panel res"><div class="h-title">รหัสชั่วคราว</div><p class="h-sub">ของชื่อผู้ใช้ <b>${esc(r.username)}</b> แจ้งเจ้าของบัญชีโดยตรง รหัสนี้แสดงครั้งเดียว เมื่อเข้าสู่ระบบแล้วต้องตั้งรหัสใหม่ทันที</p>
        <div class="temp-pw">${esc(r.temp)}</div><div style="display:flex;gap:8px;justify-content:center"><button class="btn gh cp">คัดลอก</button><button class="btn pk ok">เสร็จแล้ว</button></div></div>`;
      document.body.appendChild(box);
      box.querySelector('.cp').onclick = () => { navigator.clipboard.writeText(r.temp).then(() => U.toast('คัดลอกแล้ว')).catch(() => U.toast('คัดลอกไม่ได้ จดรหัสจากหน้าจอแทน', true)); };
      box.querySelector('.ok').onclick = () => { box.remove(); load(); };
    }
    async function del(x) {
      if (!(await U.confirm('ลบบัญชี ' + x.username + ' (' + x.firstName + ') ถาวร ฮีโร่และคะแนนหายทั้งหมด กู้คืนไม่ได้ ลบเลยไหม', 'ลบบัญชีถาวร', 'ไม่ลบ'))) return;
      try { await U.run('กำลังลบบัญชี', () => Api.call('tMemberDelete', { id: x.id })); } catch (e) { return; }
      U.toast('ลบบัญชี ' + x.username + ' แล้ว'); load();
    }
    $('.go').onclick = load; $('.q').onkeydown = (e) => { if (e.key === 'Enter') load(); };
    load();
  };
  return U;
})();

/* ---- 90-app.js ---- */
/* ===== App: ลำดับหน้าจอและการเชื่อมทุกส่วนเข้าด้วยกัน ===== */
const App = (() => {
  const A = {};
  A.me = null; A.cfg = null; A.teacher = null;
  const hash = (s) => { let h = 7; String(s).split('').forEach(c => h = (h * 31 + c.charCodeAt(0)) % 100000); return h; };
  A.bossLook = (id) => Bots.look(hash(id) + 101);

  function topFamily(me) {
    const f = {}; Object.values((me && me.xp && me.xp.byCourse) || {}).forEach(c => { f[c.family] = (f[c.family] || 0) + c.xp; });
    const k = Object.keys(f).sort((a, b) => f[b] - f[a])[0];
    return World.THEMES[k] ? k : 'CS';
  }
  /* หน้าเข้าเกม: แผงเข้าสู่ระบบอยู่ซ้าย (จอกว้าง/มือถือแนวนอน) หรือล่าง (จอแคบแนวตั้ง) ฮีโร่อยู่ในที่ว่าง */
  const loginPad = () => innerWidth > 900 || UI.short() ? { l: Math.min(660, innerWidth * 0.5), b: 0, r: 0, t: 0 } : { l: 0, b: innerHeight * 0.6, r: 0, t: 0 };
  const forgeOf = (me) => ((me.hero.forge || {})[me.hero.look.weapon]) || 0;
  function mySpec() { const me = A.me; return { name: me.hero.heroName, look: me.hero.look, lvl: me.lvl, skills: me.hero.skills || [], forge: forgeOf(me) }; }

  A.start = async function () {
    /* เซิร์ฟเวอร์เริ่มเชื่อมต่อตั้งแต่ตอนโหลดโมเดล (99-main) รอไม่เกิน 1.5 วินาที ที่เหลือเติมทีหลัง */
    const cfgP = A.cfgP || Promise.resolve(null);
    const c = await Promise.race([cfgP, new Promise(r => setTimeout(() => r('wait'), 1500))]);
    if (c !== 'wait') A.cfg = c; else cfgP.then(v => { A.cfg = v; });
    await Stage.show(Bots.look(1 + Math.floor(Math.random() * 40)), { theme: 'CS' });
    Stage.pad = loginPad;
    // ต่อจากครั้งก่อนในแท็บเดิม
    const tok = Api.restore(), role = sessionStorage.getItem('arena_role');
    if (tok && role === 'student') { try { const me = await Api.call('me'); return enter(me); } catch (e) { Api.logout(); } }
    if (tok && role === 'teacher') { try { A.teacher = JSON.parse(sessionStorage.getItem('arena_t')); if (A.teacher) return sessionStorage.getItem('arena_play') === '1' ? teacherPlay() : teacherHome(); } catch (e) { Api.logout(); } }
    // สมาชิกภายนอก: โทเค็นที่ยังไม่หมดอายุ (จำไว้ 30 วัน หรือเฉพาะแท็บนี้) · ยังค้างรหัสชั่วคราว = ต้องเข้าสู่ระบบใหม่
    if (role !== 'student' && role !== 'teacher' && Api.memberRestore()) {
      try { const me = await Api.call('me'); if (!me.mustChange) return enter(me); Api.logout(); }
      catch (e) { if (!e.relogin) Api.memberPause(); }
    }
    if (sessionStorage.getItem('arena_role') === 'guest') { Api.guest = true; return enter(await Api.call('me')); }
    A.toLogin();
  };

  A.toLogin = function () {
    Battle.stop(); Stage.show(null);
    Stage.pad = loginPad;
    UI.login(A.cfg || A.cfgP || null,
      async (cred) => { const r = await Api.call('login', cred); Api.setToken(r.token); sessionStorage.setItem('arena_role', 'student'); enter(r.me); },
      async (cred) => { const r = await Api.call('tLogin', cred); Api.setToken(r.token); A.teacher = r; sessionStorage.setItem('arena_role', 'teacher'); sessionStorage.setItem('arena_t', JSON.stringify(r)); teacherHome(); },
      async () => { Api.setMember(null); Api.guest = true; sessionStorage.setItem('arena_role', 'guest'); enter(await Api.call('me')); },
      memberIn);
  };
  /* สมาชิกภายนอก: สมัครหรือเข้าสู่ระบบ (รหัสผ่านส่งใน POST body ไม่เก็บลงเครื่อง เครื่องเก็บแค่โทเค็น) */
  async function memberIn(f) {
    const rem = !!f.args.remember;
    const r = await Api.call(f.register ? 'mRegister' : 'mLogin', f.args);
    Api.setMember(r.token, rem); sessionStorage.removeItem('arena_role'); sessionStorage.removeItem('arena_tok');
    try { localStorage.setItem('arena_mlast', r.me.username); } catch (e) { }
    if (f.register) {
      if (r.imported) Api.clearGuest(); // ย้ายเข้าบัญชีแล้ว ไม่เก็บซ้ำในเครื่อง
      UI.toast(r.importNote || ('สมัครสมาชิกสำเร็จ ยินดีต้อนรับ ' + r.me.name), !!r.importNote);
    }
    if (r.mustChange) return UI.mustChange(f.args.password, rem, (m) => enter(m));
    enter(r.me);
  }
  function logout() { Api.logout(); sessionStorage.removeItem('arena_role'); sessionStorage.removeItem('arena_t'); sessionStorage.removeItem('arena_play'); A.me = null; A.teacher = null; A.toLogin(); }

  async function enter(me) {
    A.me = me;
    // ฮีโร่ที่ยังไม่ได้เลือกสกิล: ใส่สกิลที่ปลดล็อกแล้วให้ก่อน (เปลี่ยนได้ในตู้แต่งตัว)
    if (me.hero && me.hero.starter && !(me.hero.skills || []).length && (me.unlocked || []).length) { try { A.me = me = await Api.call('saveHero', { skills: me.unlocked.slice(0, 3) }); } catch (e) { } }
    if (!me.hero || !me.hero.look || !me.hero.starter) { Stage.show(null); UI.create(me, (m) => { Stage.pose('Yes'); enter(m); }); return; }
    hub();
  }

  async function hub() {
    Battle.stop();
    const me = A.me;
    await Stage.show(null, { theme: topFamily(me) });
    Stage.setTheme(topFamily(me));
    Quiz.key = !!me.teacherPlay; Quiz.auto = () => Battle.isAuto(); // ครูเห็นเฉลย และสู้ออโต้ตอบให้เอง
    const h = UI.hub(me, act);
    Stage.setLook(me.hero.look, { forge: forgeOf(me) });
    if (!me.guest && !me.member && !me.teacherPlay) { // ภารกิจประจำวัน (เฉพาะนักเรียน) โหลดตามหลัง ไม่ถ่วงหน้าหลัก
      const claim = async () => { try { const q = await UI.run('กำลังรับของขวัญ', () => Api.call('daily', { claim: true })); if (q.got) { UI.toast('ได้รับ ' + q.got + ' TP จากภารกิจวันนี้'); await refreshMe(); return hub(); } h.setDaily(q, claim); } catch (e) { } };
      Api.call('daily', {}).then(q => h.setDaily(q, claim)).catch(() => { });
    }
    if (!me.guest && !me.member) Api.call('raidCurrent').then(r => h.setRaidLive(!!(r && r.status === 'live'))).catch(() => { });
  }
  async function refreshMe() { try { A.me = await Api.call('me'); } catch (e) { if (e.relogin) return A.toLogin(); } }

  async function act(a) {
    const me = A.me;
    if (a === 'logout') return me.teacherPlay ? teacherHome() : logout();
    if (a === 'account') return UI.account(me, (msg) => { logout(); UI.toast(msg); });
    if (a === 'ward') return UI.ward(me, () => hub());
    if (a === 'arms') return UI.arsenal(me, () => hub());
    if (a === 'char') return UI.ward(me, () => hub(), 'base');
    if (a === 'ranks') return UI.ranks(() => hub());
    if (a === 'duel') {
      const r = await UI.run('กำลังหาคู่ดวล', () => Api.call('opponents'));
      // สมาชิกยังน้อย: เติมร่างเงาฝึกซ้อม (bot0 ถึง bot7 เซิร์ฟเวอร์รู้จักเรตติ้งเดียวกัน) ให้มีคู่ดวลครบ 8
      const list = me.member && r.list.length < 8 ? r.list.concat(Bots.list(me).slice(0, 8 - r.list.length)) : r.list;
      return UI.opponents(list, me, (opp) => duel(opp), () => hub());
    }
    if (a === 'team3') {
      const r = await UI.run('กำลังจัดทีม', () => Api.call('opponents'));
      // ร่างเงาเพื่อนไม่พอ 5 คน: เติมร่างเงาฝึกซ้อมให้ครบ
      let pool = (r.list || []).slice();
      if (pool.length < 5) pool = pool.concat(Bots.list(me).filter(b => !pool.some(p => p.id === b.id)).slice(0, 8 - pool.length));
      return UI.team3(pool, me, (al, fo) => team3(al, fo), () => hub());
    }
    if (a === 'tutor') return tutor();
    if (a === 'train') return UI.trainPick((skill) => train(skill), () => hub());
    if (a === 'swarm') return swarm();
    if (a === 'hunt') return UI.huntPick((id) => hunt(id), () => hub());
    if (a === 'party') { const sc = await UI.scope(me); if (!sc) return hub(); }
    if (a === 'party') return Party.lobby({
      me, spec: mySpec(), theme: (id) => Hunt.get(id).theme, back: () => hub(), refresh: refreshMe,
      // ใครเข้าห้องเดียวกันได้บ้าง: นักเรียน สมาชิก ผู้เยี่ยมชม และครู (ป้ายบอกประเภทในห้อง)
      role: me.teacherPlay ? 't' : me.guest ? 'g' : me.member ? 'm' : 's',
      // จบรอบเก็บเลเวล: ส่ง EXP ต่อสู้ไปบันทึก แล้วอ่านเลเวลใหม่กลับมา
      grind: async (a) => { const lvl0 = A.me.lvl, r = await Api.call('grind', a); await refreshMe(); return Object.assign({}, r, { lvl0, lvl: A.me.lvl, me: A.me, spec: mySpec() }); }
    });
    if (a === 'raid') {
      if (me.teacherPlay) { UI.toast('บอสห้องเรียนเป็นศึกของนักเรียน ครูเปิดศึกและฉายจอบอสได้จากหน้าครู', true); return; }
      if (me.member) { UI.toast('บอสห้องเรียนเป็นศึกของนักเรียนในโรงเรียน สมาชิกเล่นดวลจัดอันดับ ล่าบอส และโหมดอื่นได้ทุกโหมด', true); return; }
      if (me.guest) { UI.toast('บอสห้องเรียนใช้ได้เมื่อเข้าสู่ระบบด้วยบัญชีนักเรียน และครูเปิดศึกในคาบเรียน', true); return; }
      const r = await UI.run('กำลังตรวจหาบอสของห้อง', () => Api.call('raidCurrent'));
      if (!r || r.status !== 'live') { UI.toast('ตอนนี้ห้องของเธอยังไม่มีบอส ครูจะเปิดศึกบอสในคาบเรียน', true); return; }
      return raid(r);
    }
  }

  /* ---------- เข้าสนาม ---------- */
  async function fight(o) {
    // ก่อนเข้าสนามทุกโหมดที่มีคำถาม: เลือกขอบเขตเนื้อหา (บอสห้องเรียนใช้วิชาที่ครูเปิดศึก ไม่ต้องเลือก)
    if (!o.course && o.mode !== 'raid' && !o.noScope) { const sc = await UI.scope(A.me); if (!sc) return hub(); }
    UI.clear(); Stage.hide();
    const done = UI.busy('กำลังเตรียมสนาม');
    try {
      await Quiz.prepare(A.me, o.course || null);
      await Battle.start(Object.assign({ me: mySpec(), theme: topFamily(A.me) }, o));
      if (o.tutor) UI.tutor();
    } catch (e) { console.error(e); UI.toast('เข้าสนามไม่สำเร็จ: ' + e.message, true); hub(); } finally { done(); }
  }
  function quitAsk(onYes, msg) { return async () => { if (await UI.confirm(msg || 'ออกจากการต่อสู้ไหม', 'ออก', 'สู้ต่อ')) onYes(); }; }

  function duel(opp) {
    const me = A.me;
    const sk = Math.max(0.25, Math.min(0.85, 0.45 + (opp.rating - me.duel.rating) / 500 + (opp.lvl - me.lvl) * 0.01));
    let reported = false;
    const report = async (win, r) => {
      if (reported) return null; reported = true;
      const q = Quiz.stats();
      try { return await Api.call('duel', { opp: opp.id, win: !!win, quizRight: q.right, quizTotal: q.total, secs: r ? r.secs : 0 }); } catch (e) { UI.toast(e.message, true); return null; }
    };
    fight({
      mode: 'duel', ranked: true, foes: [{ id: opp.id, name: opp.heroName, look: opp.look, lvl: opp.lvl, skills: opp.skills || [], aiSkill: sk }],
      onQuit: quitAsk(async () => { await report(false); Battle.stop(); await refreshMe(); hub(); }, 'ออกตอนนี้นับเป็นแพ้ ออกเลยไหม'),
      onEnd: async (r) => {
        const res = await report(r.win, r);
        Battle.stop(); await refreshMe();
        await Stage.show(null, { theme: topFamily(A.me) }); Stage.setLook(A.me.hero.look, { forge: forgeOf(A.me), pose: r.win ? 'Dance_Loop' : 'Idle_No_Loop' });
        Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
        const rows = [];
        if (res) {
          if (res.counted) { rows.push(['เรตติ้ง', (res.ratingDelta >= 0 ? '+' : '') + res.ratingDelta + ' (' + res.rating + ')']); rows.push(['แต้ม TP โบนัส', '+' + res.tpGain]); rows.push(['แต้มสัปดาห์', res.weekPts]); }
          else rows.push(['การนับคะแนน', 'ครบ ' + Catalog.duel.perDay + ' ครั้งของวันนี้แล้ว รอบนี้ไม่นับ']);
        }
        rows.push(['ตอบคำถามถูก', r.quiz.right + ' จาก ' + r.quiz.total + ' ข้อ']);
        UI.result({ win: r.win, title: r.win ? 'ชนะ!' : 'แพ้', sub: 'คู่ต่อสู้: ' + opp.heroName + (r.timeout ? ' · ตัดสินจากพลังชีวิตที่เหลือ' : ''), againLabel: 'ดวลคนต่อไป' }, rows, () => act('duel'), () => hub());
      }
    });
  }

  /* ดวลทีม 3 ต่อ 3: ไม่ส่งผลไปเซิร์ฟเวอร์ ไม่นับเรตติ้ง · สถิติชนะติดต่อกันเก็บในเครื่อง */
  function team3(allies, foes) {
    const me = A.me;
    const near = (l) => Math.max(1, Math.min(me.lvl + 2, Math.max(me.lvl - 2, l || 1))); // เลเวลร่างเงาปรับเข้าใกล้เรา ให้สองทีมสูสี
    const sp = (o, sk) => ({ id: o.id, name: o.heroName, look: o.look, lvl: near(o.lvl), aiSkill: sk });
    fight({
      mode: 'team3', allies: allies.map(o => sp(o, 0.5)), foes: foes.map(o => sp(o, 0.5)),
      onQuit: quitAsk(() => { Battle.stop(); hub(); }, 'ออกจากศึกทีมแล้วกลับหน้าหลักไหม'),
      onEnd: async (r) => {
        Battle.stop();
        let st = { w: 0, l: 0, streak: 0, best: 0 };
        try { st = Object.assign(st, JSON.parse(localStorage.getItem('arena_team3') || '{}')); } catch (e) { }
        if (r.win) { st.w++; st.streak++; st.best = Math.max(st.best, st.streak); } else { st.l++; st.streak = 0; }
        try { localStorage.setItem('arena_team3', JSON.stringify(st)); } catch (e) { }
        await Stage.show(null); Stage.setLook(A.me.hero.look, { forge: forgeOf(A.me), pose: r.win ? 'Dance_Loop' : 'Idle_No_Loop' }); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
        UI.result({ win: r.win, title: r.win ? 'ทีมเราชนะ!' : 'ทีมเราแพ้', sub: 'ดวลทีม 3 ต่อ 3 · ไม่นับเรตติ้ง' + (r.timeout ? ' · ตัดสินจากพลังชีวิตรวมของทีม' : ''), againLabel: 'จัดทีมใหม่' },
          [['ทีมเราเหลือ', r.left + ' จาก 3 คน'], ['คู่แข่งที่ล้ม', r.foeDown + ' จาก 3 คน'], ['ฉันล้มคู่แข่งเอง', r.myKo + ' คน'], ['ชนะติดต่อกัน', st.streak + ' ครั้ง (มากสุด ' + st.best + ')'], ['ตอบคำถามถูก', r.quiz.right + ' จาก ' + r.quiz.total + ' ข้อ'], ['เวลา', r.secs + ' วินาที']], () => act('team3'), () => hub());
      }
    });
  }

  /* ด่านสอนเล่น: หุ่นซ้อมอ่อนมาก ทำภารกิจทีละขั้นตามป้ายบนจอ (UI.tutor) */
  function tutor() {
    const bots = Bots.list(A.me), b = bots[0];
    fight({
      mode: 'duel', ranked: false, tutor: true, noScope: true, foes: [{ name: 'หุ่นซ้อม', look: b.look, lvl: Math.max(1, A.me.lvl - 3), skills: [], aiSkill: 0.02 }],
      onQuit: quitAsk(() => { Battle.stop(); hub(); }, 'ออกจากด่านสอนเล่นไหม'),
      onEnd: async (r) => {
        try { localStorage.setItem('arena_tut', '1'); } catch (e) { }
        Battle.stop(); await Stage.show(null); Stage.setLook(A.me.hero.look, { forge: forgeOf(A.me), pose: r.win ? 'Dance_Loop' : 'Idle_No_Loop' }); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
        UI.result({ win: r.win, title: r.win ? 'ผ่านด่านสอนเล่น!' : 'ลองอีกรอบได้นะ', sub: 'ต่อไปลองซ้อมกับบอท หรือชวนเพื่อนล่าบอสด้วยกัน', againLabel: 'ฝึกอีกรอบ', noAdvice: true }, [['เวลา', r.secs + ' วินาที']], () => tutor(), () => hub());
      }
    });
  }
  function train(skill) {
    const bots = Bots.list(A.me), b = bots[Math.floor(Math.random() * bots.length)];
    fight({
      mode: 'duel', ranked: false, foes: [{ name: b.heroName + ' (บอท)', look: b.look, lvl: A.me.lvl, skills: b.skills, aiSkill: skill }],
      onQuit: quitAsk(() => { Battle.stop(); hub(); }),
      onEnd: async (r) => {
        Battle.stop(); await Stage.show(null); Stage.setLook(A.me.hero.look, { forge: forgeOf(A.me), pose: r.win ? 'Dance_Loop' : 'Idle_No_Loop' }); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
        UI.result({ win: r.win, title: r.win ? 'ชนะการซ้อม!' : 'ซ้อมต่ออีกนิด', sub: 'โหมดซ้อมไม่นับคะแนน', againLabel: 'ซ้อมอีกรอบ' }, [['ตอบคำถามถูก', r.quiz.right + ' จาก ' + r.quiz.total + ' ข้อ'], ['เวลา', r.secs + ' วินาที']], () => train(skill), () => hub());
      }
    });
  }

  function swarm() {
    fight({
      mode: 'swarm', theme: 'GEN', foes: Bots.list(A.me).slice(0, 5),
      onQuit: quitAsk(() => { Battle.stop(); hub(); }),
      onEnd: async (r) => {
        Battle.stop();
        let best = 0; try { best = +localStorage.getItem('arena_swarm_best') || 0; if (r.score > best) localStorage.setItem('arena_swarm_best', r.score); } catch (e) { }
        await Stage.show(null); Stage.setLook(A.me.hero.look, { forge: forgeOf(A.me), pose: 'Dance_Loop' }); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
        UI.result({ win: r.win, title: r.score > best ? 'สถิติใหม่!' : 'จบเกม', sub: 'กลิตช์บุก: กำจัดกลิตช์และตอบคำถามหลังจบแต่ละระลอก', againLabel: 'เล่นอีกครั้ง' },
          [['คะแนน', r.score], ['ถึงระลอก', r.wave], ['สถิติดีที่สุดในเครื่องนี้', Math.max(best, r.score)], ['ตอบคำถามถูก', r.quiz.right + ' จาก ' + r.quiz.total + ' ข้อ']], () => swarm(), () => hub());
      }
    });
  }

  /* ล่าบอส: สถิติเก็บในเครื่อง (ไม่ส่งเซิร์ฟเวอร์) ล่าสำเร็จแล้วปลดล็อกตัวถัดไป */
  function hunt(id) {
    const def = Hunt.get(id), idx = Hunt.LIST.indexOf(def), next = Hunt.LIST[idx + 1];
    const firstWin = !(Hunt.records()[id] || {}).wins;
    fight({
      mode: 'hunt', monster: id, theme: def.theme,
      onQuit: quitAsk(() => { Battle.stop(); hub(); }, 'เลิกล่าแล้วกลับหน้าหลักไหม'),
      onEnd: async (r) => {
        Battle.stop();
        const rec = r.win ? Hunt.save(id, r.huntSecs) : (Hunt.records()[id] || null);
        await Stage.show(null); Stage.setLook(A.me.hero.look, { forge: forgeOf(A.me), pose: r.win ? 'Dance_Loop' : 'Idle_No_Loop' }); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
        const grade = !r.win ? '' : r.faints === 0 && r.huntSecs <= 180 ? 'S' : r.faints <= 1 && r.huntSecs <= 300 ? 'A' : 'B';
        const rows = [];
        if (r.win) { rows.push(['ระดับการล่า', grade]); rows.push(['เวลาที่ใช้', UI.mmss(r.huntSecs)]); rows.push(['เร็วที่สุดของเครื่องนี้', UI.mmss(rec.best)]); }
        else rows.push(['พลังบอสที่เหลือ', Math.round((r.hpLeft || 0) * 100) + '%']);
        rows.push(['หมดสติ', r.faints + ' ครั้ง']);
        rows.push(['ตอบคำถามถูก', r.quiz.right + ' จาก ' + r.quiz.total + ' ข้อ']);
        if (r.win && firstWin && next) rows.push(['ปลดล็อกแล้ว', next.th]);
        UI.result({ win: r.win, title: r.win ? 'ล่าสำเร็จ!' : 'ล่าไม่สำเร็จ', sub: def.th + (r.win ? '' : ' · ลองสังเกตวงแดงบนพื้น แล้วหลบออกก่อนวงเต็ม'), againLabel: r.win ? 'เลือกตัวต่อไป' : 'ลองอีกครั้ง' }, rows, () => r.win ? act('hunt') : hunt(id), () => hub());
      }
    });
  }

  function raid(rd) {
    fight({
      mode: 'raid', theme: 'RAID', raid: rd, course: rd.course || null, bossLook: A.bossLook(rd.id),
      onQuit: quitAsk(() => { Battle.stop(); hub(); }, 'ออกจากศึกบอสไหม (กลับมาช่วยเพื่อนได้ตลอดจนกว่าจะหมดเวลา)'),
      onEnd: async (r) => {
        Battle.stop(); await Stage.show(null); Stage.setLook(A.me.hero.look, { forge: forgeOf(A.me), pose: r.win ? 'Dance_Loop' : 'Idle_No_Loop' }); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
        UI.result({ win: r.win, title: r.win ? 'ล้มบอสได้!' : 'ศึกจบแล้ว', sub: 'ศึกบอสห้อง ' + rd.room }, [['ดาเมจของฉัน', r.myDmg || 0], ['ตอบคำถามถูก', r.quiz.right + ' จาก ' + r.quiz.total + ' ข้อ']], null, () => hub());
      }
    });
  }

  /* ---------- ครู ---------- */
  function teacherHome() {
    // ออกจากโหมดเล่นเกมของครู (ถ้าอยู่) กลับไปใช้เซิร์ฟเวอร์ด้วยโทเค็นครูเดิม
    Api.guest = false; Api.teacherPlay = false; A.me = null; sessionStorage.removeItem('arena_play');
    Battle.stop(); Board.stop(); Stage.show(null); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
    UI.teacher(A.teacher, A.cfg || {}, (a, x) => { if (a === 'logout') logout(); if (a === 'board') Board.start(x, () => teacherHome()); if (a === 'play') teacherPlay(); });
  }
  /* ครูเล่นเกม: ฮีโร่ของครูเก็บในเครื่องนี้ แต้ม TP ไม่จำกัด สกิลครบ ไม่ส่งคะแนนขึ้นเซิร์ฟเวอร์ */
  async function teacherPlay() {
    Api.guest = true; Api.teacherPlay = true; Api.playLevel = (A.teacher && A.teacher.level) || null;
    sessionStorage.setItem('arena_play', '1');
    enter(await Api.call('me'));
  }
  return A;
})();

/* ===== Board: จอบอสสำหรับฉายหน้าห้อง (ครู) อ่านสถานะจากเซิร์ฟเวอร์ทุก 2.5 วินาที ===== */
const Board = (() => {
  const Bd = {};
  let st = null;
  Bd.start = async function (raid, onBack) {
    Bd.stop(); Stage.hide(); UI.clear();
    const w = World.arena('RAID', 15), cam = new THREE.PerspectiveCamera(42, 1, 0.1, 1200);
    Vfx.attach(w.scene, cam);
    const look = App.bossLook(raid.id);
    await Models.need(Models.lookIds(Models.normLook(look)));
    const boss = Models.buildHero(look, { glitch: 1, scale: 2.6 });
    w.scene.add(boss.root); boss.play('Sword_Idle', { loop: true });
    st = { raid, w, cam, boss, hp: raid.hp, hpMax: raid.hpMax, feedSeen: 0, t: 0, flash: 0, ended: false };
    const el = UI.mount(`<div class="raidboard"><div class="rb-top"><div class="rb-name"></div><div class="rb-hp"><i></i><span></span></div><div class="rb-time"></div></div>
      <div class="rb-feed"></div><div class="rb-side panel"><b>ผู้ทำดาเมจสูงสุด</b><div class="rb-list"></div><div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap"><button class="btn sm pk stop">ปิดศึก</button><button class="btn sm gh back">กลับ</button><button class="btn sm gh fs">เต็มจอ</button></div></div>
      <div class="rb-join">นักเรียน ${UI.esc(raid.room)} เข้าเกม › กด <b>บอสห้องเรียน</b> › ตอบคำถามถูกเพื่อโจมตีบอส</div></div>`);
    const $ = (s) => el.querySelector(s);
    $('.back').onclick = () => { Bd.stop(); onBack(); };
    $('.fs').onclick = () => FS.toggle();
    $('.stop').onclick = async () => { if (!(await UI.confirm('ปิดศึกบอสตอนนี้เลยไหม', 'ปิดศึก'))) return; try { const r = await UI.run('กำลังปิดศึก', () => Api.call('tRaidStop', { id: raid.id })); apply(r); } catch (e) { } };
    function apply(r) {
      if (!st) return;
      const drop = st.hp - r.hp;
      if (drop > 0) {
        const p = st.boss.root.position.clone(); p.y = 3.2;
        Vfx.num(p, '-' + drop, 'crit'); Vfx.burst(p, { n: 40, color: '#ff2e63', color2: '#ffffff', speed: 8 });
        st.boss.play(drop > r.hpMax * 0.05 ? 'Hit_Knockback' : 'Hit_Chest', { restart: true }); setTimeout(() => st && !st.ended && st.boss.play('Sword_Idle', { loop: true, fade: 0.3 }), 700);
        st.flash = 1; Engine.kick(0.01); Sfx.play('hit');
      }
      st.hp = r.hp; st.hpMax = r.hpMax; Object.assign(st.raid, r);
      $('.rb-name').textContent = 'บอส ' + (r.title || '') + ' · ' + r.room;
      $('.rb-hp i').style.width = (r.hp / r.hpMax * 100) + '%'; $('.rb-hp span').textContent = r.hp + ' / ' + r.hpMax;
      $('.rb-list').innerHTML = (r.top || []).map((x, i) => `<div class="fd">${i + 1}. ${UI.esc(x.heroName)} <b style="float:right">${x.dmg}</b></div>`).join('') || '<div class="h-sub">ยังไม่มีใครโจมตี</div>';
      const feed = (r.feed || []).filter(f => (Date.parse(f.at) || 0) > st.feedSeen).reverse();
      feed.forEach(f => { st.feedSeen = Math.max(st.feedSeen, Date.parse(f.at) || 0); const d = document.createElement('div'); d.className = 'fd'; d.innerHTML = `⚔ <b>${UI.esc(f.heroName || f.n)}</b> ตอบถูก -${f.dmg || f.d}`; $('.rb-feed').prepend(d); while ($('.rb-feed').children.length > 9) $('.rb-feed').lastChild.remove(); });
      if (r.status !== 'live' && !st.ended) {
        st.ended = true;
        if (r.status === 'won') { st.boss.play('Death01', { restart: true }); Vfx.banner('ล้มบอสได้!', 'win'); Sfx.play('win'); Engine.flash('#ffd34f', 0.4); }
        else { Vfx.banner(r.status === 'lost' ? 'บอสหนีไปได้' : 'ปิดศึกแล้ว', 'lose'); st.boss.play('Idle_No_Loop', { loop: true }); }
        $('.stop').hidden = true;
      }
    }
    st.apply = apply;
    apply(raid);
    let poll = 0;
    st.loop = (dt, raw) => {
      if (!st) return;
      st.t += raw; poll -= raw;
      if (poll <= 0) { poll = 2.5; Api.raidState(raid.id).then(apply).catch(() => { }); }
      const a = st.t * 0.12; cam.position.set(Math.sin(a) * 13, 5.2, Math.cos(a) * 13); cam.lookAt(0, 2.6, 0);
      if (st.flash > 0) { st.flash = Math.max(0, st.flash - raw * 4); st.boss.setHit(st.flash); }
      const left = Math.max(0, Math.round((new Date(st.raid.endsAt).getTime() - Date.now()) / 1000));
      const tm = el.querySelector('.rb-time'); if (tm) tm.textContent = st.ended ? '' : 'เหลือเวลา ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
      st.boss.update(dt); w.tick(Engine.clock.t); Vfx.update(dt, raw);
    };
    Engine.loops.add(st.loop);
    Engine.use(w.scene, cam);
  };
  Bd.stop = function () { if (!st) return; Engine.loops.delete(st.loop); st.boss.dispose(); Vfx.clear(); st = null; };
  return Bd;
})();

/* ---- 98-test.js ---- */
/* ===== ฉากทดสอบสำหรับนักพัฒนา (?test=hall|arena) ไม่มีผลกับผู้เล่น ===== */
window.ArenaTest = async function (what) {
  const qs = new URLSearchParams(location.search);
  const anim = qs.get('anim');
  if (what === 'hall') {
    const w = World.hall('CS');
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 900); cam.position.set(0, 1.25, 4.2); cam.lookAt(0, 0.9, 0);
    const look = { base: qs.get('base') || 'shibu', hair: qs.get('hair'), top: qs.get('top'), finish: qs.get('fin') || 'matte', weapon: qs.get('wp') || 'Claymore', offhand: qs.get('oh') || 'none', dye: { top: qs.get('dye') || '' } };
    await Models.need(Models.lookIds(look));
    const h = Models.buildHero(look, { forge: +(qs.get('forge') || 2) });
    w.scene.add(h.root);
    if (anim) h.play(anim, { loop: true });
    Engine.use(w.scene, cam);
    Engine.loops.add((dt) => { h.update(dt); w.tick(Engine.clock.t); h.root.rotation.y = +(qs.get('ry') || 0) + Math.sin(Engine.clock.t * 0.4) * 0.35; });
    window.__h = h; window.__cam = cam;
  } else if (what === 'portrait') {
    // ภาพหน้าตัวละครสำหรับการ์ดเลือกตัว (tools/arena/make_portraits.py)
    { const st = document.createElement('style'); st.textContent = '#fsbtn{display:none!important}'; document.head.appendChild(st); }
    const w = World.hall('CS');
    const cam = new THREE.PerspectiveCamera(24, 1, 0.05, 900);
    const look = { base: qs.get('base') || 'shibu', weapon: 'Dagger' };
    await Models.need(Models.lookIds(look));
    const h = Models.buildHero(look, { forge: 0 });
    w.scene.add(h.root); h.play('Idle_Loop', { loop: true });
    Engine.use(w.scene, cam);
    Engine.fx.vignette = 0.2;
    Engine.loops.add((dt) => { h.root.rotation.y = -0.32; h.update(dt * 0.0001); w.tick(0); const p = new THREE.Vector3(); h.bones.J_Bip_C_Head.getWorldPosition(p); h.root.rotation.y = -0.32; cam.position.set(p.x + 0.14, p.y + 0.04, p.z + 1.4); cam.lookAt(p.x, p.y - 0.03, p.z); });
    window.__h = h;
  } else if (what === 'monster') {
    // ภาพการ์ดมอนสเตอร์โหมดล่า (tools/arena/make_mon_portraits.py) · &id=wolf &ry=มุม &at=ช่วงของท่ายืน
    const w = World.hall(qs.get('th') || 'CS');
    const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 900);
    const id = qs.get('id') || 'wolf';
    await Monsters.load(id);
    const h = Monsters.build(id);
    w.scene.add(h.root); h.play('idle', { loop: true, at: +(qs.get('at') || 0.3) });
    h.root.rotation.y = +(qs.get('ry') || -0.5);
    Engine.use(w.scene, cam);
    Engine.fx.vignette = 0.2;
    const zoom = +(qs.get('zoom') || 1);
    document.querySelectorAll('#ui, #fsbtn').forEach(e => e.style.display = 'none');
    let box = null;
    Engine.loops.add(() => { h.update(0.0001); w.tick(0); h.root.updateMatrixWorld(true);
      if (!box) box = new THREE.Box3().setFromObject(h.base, true);
      const c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
      const span = Math.max(sz.y, Math.max(sz.x, sz.z) * 0.75) * zoom, d = span / (2 * Math.tan(15 * Math.PI / 180)) * 1.02;
      cam.position.set(c.x + d * 0.3, c.y + sz.y * 0.18, c.z + d); cam.lookAt(c.x, c.y + sz.y * 0.04, c.z); });
    window.__h = h;
  } else if (what === 'weapon') {
    // ไอคอนอาวุธในคลังอาวุธ (tools/arena/make_weapon_icons.py) · &id=Axe &off=1 (ของมือรอง)
    const w = World.hall('CS');
    const cam = new THREE.PerspectiveCamera(20, 1, 0.01, 900);
    const id = qs.get('id') || 'Axe', off = qs.get('off') === '1', shield = /^Shield/.test(id);
    const wm = Weapons.build(id, 0, 'matte', { outlineC: '#1d2840' }, off);
    const g = new THREE.Group(); g.add(wm.obj); w.scene.add(g);
    if (shield) { wm.obj.rotation.set(0.12, -0.5, 0); }
    else if (id === 'Orb_Off') { wm.obj.rotation.set(0, 0, 0); }
    else { wm.obj.rotation.set(0, 0.5, -Math.PI / 4); }
    g.position.set(0, 1.4, 0);
    g.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(g, true), c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
    const span = Math.max(sz.x, sz.y) * 1.16, d = span / (2 * Math.tan(10 * Math.PI / 180));
    // มองเงยขึ้นเล็กน้อยให้พื้นหลังเป็นท้องฟ้า อาวุธจะเด่นกว่าพื้นหญ้า
    cam.position.set(c.x, c.y - d * 0.42, c.z + d); cam.lookAt(c);
    Engine.use(w.scene, cam);
    Engine.fx.vignette = 0.15;
    document.querySelectorAll('#ui, #fsbtn').forEach(e => e.style.display = 'none');
    Engine.loops.add(() => { w.tick(0); });
  } else if (what === 'arena') {
    const a = World.arena(qs.get('th') || 'CS', 15);
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 900);
    const looks = [
      { base: 'shibu', weapon: 'Claymore', finish: 'matte' },
      { base: 'vita', weapon: 'Staff_Nova', finish: 'holo' },
      { base: 'fumiriya', weapon: 'Axe', offhand: 'Shield_Heater', finish: 'gold' },
      { base: 'shino', hair: 'vivi', weapon: 'Dagger', offhand: 'Dagger_Off', finish: 'obsidian', dye: { top: 'violet' } },
      { base: 'hairm', weapon: 'Bow_Golden', finish: 'crystal' },
      { base: 'rubin', hair: 'dshibu', weapon: 'Scythe', finish: 'chrome', dye: { top: 'pink', hair: 'ice' } }
    ];
    await Models.need([].concat(...looks.map(Models.lookIds)));
    const hs = looks.map((l, i) => { const h = Models.buildHero(l, { forge: i % 6 }); h.root.position.set((i - 2.5) * 1.5, 0, 0); a.scene.add(h.root); return h; });
    const anims = (qs.get('anims') || 'Sword_Idle,Spell_Simple_Idle_Loop,Sword_Regular_Combo,Melee_Hook,Pistol_Aim_Neutral,Dance_Loop').split(',');
    hs.forEach((h, i) => h.play(anims[i % anims.length], { loop: true }));
    window.__a = a; window.__hs = hs; window.__cam = cam;
    Engine.use(a.scene, cam);
    const orbit = qs.get('orbit') !== '0';
    Engine.loops.add((dt) => { hs.forEach(h => h.update(dt)); a.tick(Engine.clock.t); const t = orbit ? Engine.clock.t * 0.15 : 0; cam.position.set(Math.sin(t) * 9, 3.2, Math.cos(t) * 9); cam.lookAt(0, 1.0, 0); });
  }
};

/* ---- 99-main.js ---- */
/* ===== Main: บูตเกม ===== */
(async function main() {
  const fill = document.getElementById('boot-fill'), msg = document.getElementById('boot-msg');
  const setP = (p, m) => { fill.style.width = Math.round(p * 100) + '%'; if (m) msg.textContent = m; };
  try {
    FS.init();
    Engine.init(document.getElementById('gl'));
    Engine.loops.add((dt) => { Mats.time.value += dt; });
    App.cfgP = Api.online() ? Api.call('config').catch(e => { console.warn('config', e); return null; }) : Promise.resolve(null);
    setP(0.08, 'กำลังโหลดฮีโร่และฉาก 3D');
    await Models.load('assets/', p => setP(0.08 + p * 0.8));
    setP(0.92, 'กำลังจัดฉาก');
    const test = new URLSearchParams(location.search).get('test');
    if (test && window.ArenaTest) { await ArenaTest(test); }
    else { Sfx.ambient(true); await App.start(); } // เสียงป่าเริ่มเมื่อผู้เล่นแตะจอครั้งแรก (เบราว์เซอร์ห้ามเล่นเสียงเองก่อน)
    setP(1, 'พร้อมลุย');
    setTimeout(() => document.getElementById('boot').classList.add('out'), 250);
  } catch (e) {
    console.error(e);
    msg.textContent = 'เปิดเกมไม่สำเร็จ: ' + (e && e.message ? e.message : e) + ' ลองรีเฟรชหน้าอีกครั้ง';
  }
})();
