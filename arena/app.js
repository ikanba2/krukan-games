/* Techno Arena · KruKan.in.th · สร้างด้วย tools/arena/build.py */
const Catalog = {"version":2,"note":"แหล่งข้อมูลเดียวของไอเทม ราคา สกิล และสูตรแต้ม ใช้ทั้งเกม (build.py ฝังลงหน้าเว็บ) และเซิร์ฟเวอร์ (build.py เขียน Catalog.gs)","xp":{"perCourse":1000,"chapter":{"prac":40,"battle":30,"pre":10,"postPass":30,"postScore":20,"workGraded":50,"workPending":20},"final":150,"postPassAt":60},"level":{"div":25,"max":60},"duel":{"start":1000,"k":28,"perDay":10,"tpWin":12,"tpLose":4,"weekWin":3,"weekLose":1},"leagues":[{"id":"bronze","name":"Bronze","th":"บรอนซ์","min":0,"color":"#d08a52"},{"id":"silver","name":"Silver","th":"ซิลเวอร์","min":1050,"color":"#c8d4e6"},{"id":"gold","name":"Gold","th":"โกลด์","min":1150,"color":"#ffd34f"},{"id":"platinum","name":"Platinum","th":"แพลทินัม","min":1250,"color":"#5ef2d6"},{"id":"diamond","name":"Diamond","th":"ไดมอนด์","min":1350,"color":"#7fb4ff"},{"id":"legend","name":"Legend","th":"ตำนาน","min":1450,"color":"#ff5cc8"}],"slots":[{"id":"base","th":"ร่างและใบหน้า"},{"id":"hair","th":"ทรงผม"},{"id":"top","th":"เสื้อ/ชุด"},{"id":"bottom","th":"ท่อนล่าง"},{"id":"shoes","th":"รองเท้า"},{"id":"acc","th":"เครื่องประดับคอ"}],"partPrice":{"base":300,"hair":80,"top":120,"bottom":90,"shoes":60,"acc":50},"weapons":[{"id":"Dagger","th":"มีดสั้นไบต์","hand":"main","style":"blade","price":0,"atk":0.95,"spd":1.15,"range":1.9},{"id":"Bow_Wooden","th":"ธนูไม้สัญญาณ","hand":"both","style":"ranged","price":0,"atk":0.9,"spd":1.0,"range":9},{"id":"Orb_Data","th":"ลูกแก้วข้อมูล","hand":"main","style":"magic","price":0,"atk":0.92,"spd":1.0,"range":8,"code":true},{"id":"Axe_Small","th":"ขวานพิกเซล","hand":"main","style":"blade","price":120,"atk":1.05,"spd":1.0,"range":2.0},{"id":"Dagger_2","th":"มีดทองคำ","hand":"main","style":"blade","price":140,"atk":1.02,"spd":1.2,"range":1.9},{"id":"Hammer_Small","th":"ค้อนดีบัก","hand":"main","style":"blade","price":150,"atk":1.12,"spd":0.92,"range":2.0},{"id":"Axe","th":"ขวานศึกเซิร์ฟเวอร์","hand":"main","style":"blade","price":200,"atk":1.15,"spd":0.9,"range":2.2},{"id":"Bow_Wooden2","th":"ธนูพรานแบนด์วิดท์","hand":"both","style":"ranged","price":120,"atk":0.98,"spd":1.05,"range":9.5},{"id":"Staff_Crystal","th":"คทาคริสตัลควอนตัม","hand":"both","style":"magic","price":180,"atk":1.08,"spd":0.95,"range":9,"code":true},{"id":"Claymore","th":"ดาบใหญ่ไบนารี","hand":"both","style":"great","price":220,"atk":1.35,"spd":0.8,"range":2.7},{"id":"Bow_Golden","th":"ธนูทองเฟิร์มแวร์","hand":"both","style":"ranged","price":240,"atk":1.1,"spd":1.05,"range":10},{"id":"Axe_Double","th":"ขวานคู่โอเวอร์คล็อก","hand":"both","style":"great","price":260,"atk":1.42,"spd":0.76,"range":2.6},{"id":"Hammer_Double","th":"ค้อนยักษ์คอมไพล์","hand":"both","style":"great","price":280,"atk":1.48,"spd":0.72,"range":2.6},{"id":"Staff_Nova","th":"คทาโนวาซูเปอร์โนวา","hand":"both","style":"magic","price":300,"atk":1.2,"spd":0.95,"range":10,"code":true},{"id":"Bow_Evil","th":"ธนูไวรัสสีเลือด","hand":"both","style":"ranged","price":300,"atk":1.2,"spd":1.0,"range":10},{"id":"Scythe","th":"เคียวคอมไพเลอร์","hand":"both","style":"great","price":320,"atk":1.38,"spd":0.85,"range":2.9}],"offhands":[{"id":"none","th":"มือว่าง","price":0,"def":0,"block":false},{"id":"Shield_Round","th":"โล่กลมพิทักษ์","price":0,"def":0.1,"block":true},{"id":"Shield_Round_2","th":"โล่กลมขาวไฟร์วอลล์","price":140,"def":0.13,"block":true},{"id":"Shield_Heater","th":"โล่หยดน้ำแอนตี้ไวรัส","price":160,"def":0.16,"block":true},{"id":"Shield_Heater_2","th":"โล่เหล็กเข้ารหัส","price":180,"def":0.18,"block":true},{"id":"Shield_Celtic_Golden","th":"โล่ทองเคลติก","price":260,"def":0.22,"block":true},{"id":"Dagger_Off","th":"มีดมือรอง","mesh":"Dagger","price":150,"atk":0.1,"def":0,"block":false,"dual":true},{"id":"Orb_Off","th":"ลูกแก้วเสริมพลัง","code":true,"price":160,"atk":0.06,"def":0.06,"block":false}],"forge":{"max":5,"price":[80,140,220,320,450],"atk":0.05,"names":["มาตรฐาน","นีออน","พลาสมา","ทองคำ","ควอนตัม","ตำนาน"],"glow":["#9fb3c8","#38e8ff","#7b6cff","#ffd34f","#ff4fd8","#ffffff"]},"dyes":[{"id":"none","th":"สีเดิม","hex":"","price":0},{"id":"cyan","th":"ฟ้านีออน","hex":"#29d9ff","price":40},{"id":"pink","th":"ชมพูไรเดอร์","hex":"#ff3fa4","price":40},{"id":"violet","th":"ม่วงจักรวาล","hex":"#8b5cff","price":40},{"id":"lime","th":"เขียวไบต์","hex":"#7dff5a","price":40},{"id":"amber","th":"ส้มอำพัน","hex":"#ffab2e","price":40},{"id":"crimson","th":"แดงเพลิง","hex":"#ff3b4e","price":40},{"id":"ice","th":"ขาวน้ำแข็ง","hex":"#dff6ff","price":50},{"id":"night","th":"ดำราตรี","hex":"#2a2f45","price":50},{"id":"teal","th":"เขียวทะเล","hex":"#19c9a6","price":40},{"id":"sky","th":"น้ำเงินฟ้า","hex":"#3d7bff","price":40},{"id":"rose","th":"ทองชมพู","hex":"#ffb3c8","price":50}],"finishes":[{"id":"matte","th":"การ์ตูนมาตรฐาน","price":0},{"id":"chrome","th":"โครเมียม","price":160},{"id":"gold","th":"ทองคำ","price":260},{"id":"holo","th":"โฮโลแกรม","price":320},{"id":"obsidian","th":"หินออบซิเดียน","price":300},{"id":"crystal","th":"คริสตัล","price":380}],"auras":[{"id":"none","th":"ไม่มี","price":0},{"id":"frost","th":"เกล็ดน้ำแข็ง","color":"#9fe8ff","price":150},{"id":"flame","th":"เปลวเพลิง","color":"#ff7a2e","price":150},{"id":"volt","th":"สายฟ้า","color":"#fff06a","price":170},{"id":"leaf","th":"ใบไม้ผลิ","color":"#7dff8a","price":150},{"id":"void","th":"ความว่างเปล่า","color":"#b26bff","price":220},{"id":"star","th":"ฝุ่นดาว","color":"#ffe9a8","price":260}],"trails":[{"id":"cyan","th":"ฟ้า","color":"#38e8ff","price":0},{"id":"pink","th":"ชมพู","color":"#ff4fb8","price":60},{"id":"gold","th":"ทอง","color":"#ffd34f","price":60},{"id":"green","th":"เขียว","color":"#6dff8e","price":60},{"id":"violet","th":"ม่วง","color":"#a77bff","price":60},{"id":"white","th":"ขาวแสง","color":"#ffffff","price":90}],"families":[{"id":"CS","th":"วิทยาการคำนวณ","match":["วิทยาการคำนวณ","CS-"],"color":"#38e8ff","icon":"</>"},{"id":"DT","th":"ออกแบบและเทคโนโลยี","match":["ออกแบบ","DT-"],"color":"#ffab2e","icon":"DT"},{"id":"IT","th":"เทคโนโลยีสารสนเทศ","match":["สารสนเทศ","โปรแกรม","เว็บ","โครงงาน","IT-"],"color":"#6dff8e","icon":"IT"},{"id":"MATH","th":"คณิตศาสตร์","match":["คณิต","MATH"],"color":"#ff4fb8","icon":"Σ"},{"id":"GEN","th":"วิชาอื่น","match":[],"color":"#a77bff","icon":"★"}],"skills":[{"id":"loop_strike","family":"CS","th":"Loop Strike","desc":"พุ่งฟันวนซ้ำ 3 รอบ เหมือนลูปที่ทำงานซ้ำ","unlock":150,"cd":9,"kind":"dash3","power":0.75},{"id":"if_shield","family":"CS","th":"If Shield","desc":"ถ้าโดนโจมตีภายใน 3 วินาที สะท้อนความเสียหายกลับ","unlock":500,"cd":13,"kind":"reflect","power":1.2},{"id":"maker_turret","family":"DT","th":"Maker Turret","desc":"สร้างป้อมยิงอัตโนมัติ 7 วินาที","unlock":150,"cd":14,"kind":"turret","power":0.35},{"id":"proto_wall","family":"DT","th":"Prototype Wall","desc":"ตั้งกำแพงต้นแบบกันกระสุนและดันศัตรูออก","unlock":500,"cd":12,"kind":"wall","power":0.4},{"id":"firewall","family":"IT","th":"Firewall","desc":"วงไฟร์วอลล์เผาผู้บุกรุกรอบตัว","unlock":150,"cd":11,"kind":"ring","power":0.22},{"id":"packet_storm","family":"IT","th":"Packet Storm","desc":"ยิงแพ็กเก็ตข้อมูลติดตามเป้า 6 ลูก","unlock":500,"cd":12,"kind":"homing","power":0.38},{"id":"vector_lance","family":"MATH","th":"Vector Lance","desc":"ลำแสงเวกเตอร์พุ่งตรงทะลุทุกอย่าง","unlock":150,"cd":10,"kind":"beam","power":1.5},{"id":"prime_crit","family":"MATH","th":"Prime Crit","desc":"3 การโจมตีถัดไปติดคริติคอลแน่นอน","unlock":500,"cd":14,"kind":"crit3","power":1.0},{"id":"nova","family":"GEN","th":"Nova Burst","desc":"ระเบิดพลังรอบตัว ผลักศัตรูกระเด็น","unlock":150,"cd":10,"kind":"nova","power":1.1},{"id":"recover","family":"GEN","th":"Recover","desc":"ฟื้นพลังชีวิต 18%","unlock":500,"cd":16,"kind":"heal","power":0.18}],"ults":{"blade":{"th":"Rider Finisher","desc":"กระโดดฟันลงพื้นเกิดคลื่นกระแทก"},"great":{"th":"Quake Breaker","desc":"ทุบพื้นแตก ศัตรูรอบตัวลอยขึ้น"},"magic":{"th":"Meteor Code","desc":"เรียกอุกกาบาตข้อมูลถล่ม 5 ลูก"},"ranged":{"th":"Arrow Rain","desc":"ห่าธนูแสงตกลงรอบเป้าหมาย"},"dual":{"th":"Phantom Dance","desc":"หายตัวฟันรอบเป้า 6 ครั้ง"}},"names":{"bad":["ควย","เหี้ย","สัส","มึง","กู","ส้นตีน","หี","แตด","fuck","shit","bitch"]},"chars":[{"id":"shibu","th":"ชิบุ","en":"Shibu","male":false,"parts":["base","hair","top","bottom","shoes","acc"],"note":"เสื้อนักเรียนเท่ ๆ กับกระโปรงพลีต"},{"id":"shino","th":"ชิโนะ","en":"Shino","male":false,"parts":["base","hair","top","bottom","shoes","acc"],"note":"ผมยาวมัดสูง พร้อมลุยทุกด่าน"},{"id":"vita","th":"วีต้า","en":"Vita","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"ชุดกระโปรงยาวสายเวท"},{"id":"vivi","th":"วีวี่","en":"Vivi","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"เดรสสดใส ผมทวินเทล"},{"id":"rubin","th":"รูบิน","en":"Rubin","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"สง่างามสายอัศวินหญิง"},{"id":"dshibu","th":"ชิบุดาร์ก","en":"Dark Shibu","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"โหมดมืดของชิบุ"},{"id":"hairf","th":"ฮานะ","en":"Hana","male":false,"dress":true,"parts":["base","hair","top","shoes"],"note":"ผมสั้นคล่องแคล่ว"},{"id":"fumiriya","th":"ฟุมิริยะ","en":"Fumiriya","male":true,"parts":["base","hair","top","bottom","shoes","acc"],"note":"หนุ่มนักเรียนสายบู๊"},{"id":"hairm","th":"เคนตะ","en":"Kenta","male":true,"parts":["base","hair","top","bottom","shoes"],"note":"หนุ่มเสื้อฮู้ดสายเทค"}],"dyeSlots":["hair","top","bottom","shoes","acc"]};
const ArenaCfg = {"url": "https://script.google.com/macros/s/AKfycbzc0MyPQ_eiHeQAs_jV6373tYxpou37iRrisu9VRALQdSFkpoa_UTkZMOD4ug-bGxqK8Q/exec"};
/* ---- 10-engine.js ---- */
/* ===== Engine: ตัววาด 3D + แสงเรือง (bloom) + โทนสีภาพยนตร์ + มุมมืด + ภาพสั่นตอนโดนตี =====
   วาดฉากลงเป้า HDR แล้วผ่านชุดเชดเดอร์: ตัดส่วนสว่าง › เบลอแบบลดขนาดหลายชั้น › รวมกลับ › ACES › sRGB
   ปรับคุณภาพเองตามความเร็วเครื่อง (มือถือ/คอมช้าได้ภาพที่ลื่นก่อน) */
const Engine = (() => {
  const E = {};
  let renderer, W = 1, H = 1, dpr = 1, rtScene, bloomRTs = [], fsGeo, fsCam, fsScene, fsMesh;
  let matBright, matDown, matUp, matComp;
  const clock = { t: 0, dt: 0, last: performance.now(), scale: 1, hitstop: 0 };
  E.clock = clock;
  E.quality = 2; // 2 = สูง 1 = กลาง 0 = ประหยัด
  E.fx = { bloom: 0.62, threshold: 1.25, exposure: 0.98, vignette: 0.38, aberr: 0, flash: 0, flashColor: new THREE.Color(1, 1, 1), sat: 1.08 };
  E.loops = new Set();
  let scene = null, camera = null, fpsAcc = 0, fpsN = 0, fpsT = 0, autoQ = true;

  const vsFull = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

  function fsMat(frag, uniforms) {
    return new THREE.ShaderMaterial({ vertexShader: vsFull, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });
  }

  function makeTargets() {
    rtScene && rtScene.dispose(); bloomRTs.forEach(r => r.dispose()); bloomRTs = [];
    const w = Math.max(1, Math.floor(W * dpr)), h = Math.max(1, Math.floor(H * dpr));
    rtScene = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: E.quality >= 2 ? 4 : (E.quality === 1 ? 2 : 0), depthBuffer: true });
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
    renderer.setClearColor(0x050816, 1);
    const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1100);
    E.mobile = mobile;
    E.quality = mobile ? 1 : 2;
    const q = new URLSearchParams(location.search).get('q');
    if (q !== null) { E.quality = Math.max(0, Math.min(2, +q)); autoQ = false; }
    E.renderer = renderer;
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
    matComp = fsMat(`uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uBloom, uExp, uVig, uAb, uFlash, uSat, uTime;
      uniform vec3 uFlashC; uniform vec2 uRes; varying vec2 vUv;
      vec3 aces(vec3 x){ const float a=2.51, b=0.03, c=2.43, d=0.59, e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0); }
      vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
      void main(){
        vec2 d = vUv - 0.5; vec3 col;
        if (uAb > 0.0005) { vec2 off = d * uAb; col = vec3(texture2D(tScene, vUv + off).r, texture2D(tScene, vUv).g, texture2D(tScene, vUv - off).b); }
        else col = texture2D(tScene, vUv).rgb;
        col += texture2D(tBloom, vUv).rgb * uBloom;
        col *= uExp;
        col = aces(col);
        float l = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = mix(vec3(l), col, uSat);
        float v = smoothstep(0.95, 0.25, length(d * vec2(uRes.x / uRes.y, 1.0)) * 1.05); col *= mix(1.0 - uVig, 1.0, v);
        col = mix(col, uFlashC, uFlash);
        gl_FragColor = vec4(toSRGB(clamp(col, 0.0, 1.0)), 1.0);
      }`, {
      tScene: { value: null }, tBloom: { value: null }, uBloom: { value: 1 }, uExp: { value: 1 }, uVig: { value: 0.4 }, uAb: { value: 0 },
      uFlash: { value: 0 }, uFlashC: { value: new THREE.Color() }, uSat: { value: 1 }, uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }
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

  E.resize = function () {
    const el = renderer.domElement;
    W = el.clientWidth || innerWidth; H = el.clientHeight || innerHeight;
    dpr = Math.min(devicePixelRatio || 1, E.quality >= 2 ? 1.6 : (E.quality === 1 ? 1.25 : 1));
    renderer.setPixelRatio(1);
    renderer.setSize(Math.floor(W * dpr), Math.floor(H * dpr), false);
    makeTargets();
    if (camera) { camera.aspect = W / H; camera.updateProjectionMatrix(); }
    matComp.uniforms.uRes.value.set(W, H);
    E.W = W; E.H = H;
  };

  E.use = function (sc, cam) { scene = sc; camera = cam; if (cam) { cam.aspect = W / H; cam.updateProjectionMatrix(); } };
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
    u.uFlashC.value.copy(fx.flashColor); u.uSat.value = fx.sat; u.uTime.value = clock.t;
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

  function frame() {
    const now = performance.now();
    let raw = Math.min(0.05, (now - clock.last) / 1000); clock.last = now;
    if (clock.hitstop > 0) { clock.hitstop -= raw; raw *= 0.06; }
    clock.raw = raw;
    clock.dt = raw * clock.scale;
    clock.t += clock.dt;
    E.fx.flash = Math.max(0, E.fx.flash - raw * 3.2);
    E.fx.aberr = Math.max(0, E.fx.aberr - raw * 0.03);
    E.loops.forEach(fn => { try { fn(clock.dt, raw); } catch (e) { console.error(e); } });
    render();
    /* วัดความเร็ว 4 วินาทีแรกของแต่ละฉาก แล้วลดคุณภาพถ้าช้า */
    if (autoQ) {
      fpsAcc += raw; fpsN++; fpsT += raw;
      if (fpsT > 2.5) {
        const fps = fpsN / fpsAcc;
        if (fps < 38 && E.quality > 0) E.setQuality(E.quality - 1);
        else if (fps > 58 && E.quality < (E.mobile ? 1 : 2) && E.lowered) { /* ไม่ขึ้นกลับเอง กันกระพริบ */ }
        if (fps < 38) E.lowered = true;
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
/* ===== Fullscreen: ปุ่มเต็มจอที่อยู่ทุกหน้า (เบราว์เซอร์ที่ไม่รองรับ เช่น Safari บน iPhone จะซ่อนปุ่ม) ===== */
const FS = (() => {
  const F = {}, d = document, de = d.documentElement;
  const req = de.requestFullscreen || de.webkitRequestFullscreen, exit = d.exitFullscreen || d.webkitExitFullscreen;
  F.can = !!(req && (d.fullscreenEnabled || d.webkitFullscreenEnabled));
  F.on = () => !!(d.fullscreenElement || d.webkitFullscreenElement);
  F.toggle = function () {
    if (!F.can) return;
    if (F.on()) { try { exit.call(d); } catch (e) { } return; }
    try {
      const p = req.call(de, { navigationUI: 'hide' });
      if (p && p.catch) p.catch(() => { });
    } catch (e) { }
  };
  let btn = null;
  function paint() {
    if (!btn) return;
    const on = F.on();
    btn.classList.toggle('on', on);
    btn.title = on ? 'ออกจากโหมดเต็มจอ' : 'เต็มจอ';
    btn.setAttribute('aria-label', btn.title);
    d.body.classList.toggle('is-fs', on);
  }
  F.init = function () {
    if (!F.can || btn) return;
    btn = d.createElement('button');
    btn.id = 'fsbtn'; btn.className = 'icon-btn';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path class="i-in" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/><path class="i-out" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/></svg>';
    btn.onclick = (e) => { e.stopPropagation(); F.toggle(); };
    d.body.appendChild(btn); d.body.classList.add('has-fs');
    d.addEventListener('fullscreenchange', paint); d.addEventListener('webkitfullscreenchange', paint);
    paint();
  };
  return F;
})();

/* ---- 15-sfx.js ---- */
/* ===== Sfx: เสียงประกอบสังเคราะห์ด้วย WebAudio (ไม่ต้องโหลดไฟล์) ===== */
const Sfx = (() => {
  const S = {};
  let ctx = null, master = null, noiseBuf = null, muted = false;
  try { muted = localStorage.getItem('arena_mute') === '1'; } catch (e) { }
  S.muted = () => muted;
  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  addEventListener('pointerdown', () => { init(); ctx && ctx.state === 'suspended' && ctx.resume(); }, { capture: true });
  addEventListener('keydown', () => { init(); ctx && ctx.state === 'suspended' && ctx.resume(); }, { capture: true });
  S.mute = (m) => { muted = m; try { localStorage.setItem('arena_mute', m ? '1' : '0'); } catch (e) { } if (master) master.gain.value = m ? 0 : 0.5; };
  function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  function tone(type, f0, f1, dur, vol, delay) {
    const t = ctx.currentTime + (delay || 0); const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, 0.005, vol, dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, vol, fType, f0, f1, delay) {
    const t = ctx.currentTime + (delay || 0); const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = fType || 'bandpass'; fl.frequency.setValueAtTime(f0 || 2000, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur); fl.Q.value = 0.9;
    const g = ctx.createGain(); env(g, t, 0.004, vol, dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.05);
  }
  const last = {};
  S.play = function (name) {
    if (muted || !init()) return;
    const now = performance.now(); if (last[name] && now - last[name] < 45) return; last[name] = now;
    switch (name) {
      case 'swing': noise(0.16, 0.25, 'bandpass', 900, 3800); break;
      case 'hit': noise(0.09, 0.5, 'lowpass', 2600, 300); tone('square', 180, 60, 0.1, 0.18); break;
      case 'crit': noise(0.14, 0.6, 'lowpass', 4000, 300); tone('sawtooth', 320, 80, 0.18, 0.2); tone('sine', 1200, 1800, 0.12, 0.12, 0.02); break;
      case 'block': tone('triangle', 900, 700, 0.12, 0.25); noise(0.06, 0.25, 'highpass', 3000); break;
      case 'shoot': tone('sine', 700, 1500, 0.14, 0.18); noise(0.08, 0.12, 'highpass', 4000); break;
      case 'dodge': noise(0.22, 0.18, 'bandpass', 500, 1400); break;
      case 'skill': tone('sawtooth', 220, 880, 0.3, 0.15); tone('sine', 660, 1320, 0.25, 0.12, 0.05); break;
      case 'ult': tone('sawtooth', 110, 440, 0.6, 0.22); noise(0.7, 0.3, 'lowpass', 600, 4000); tone('sine', 880, 1760, 0.4, 0.15, 0.25); break;
      case 'boom': noise(0.5, 0.6, 'lowpass', 1200, 80); tone('sine', 90, 35, 0.5, 0.4); break;
      case 'heal': [523, 659, 784].forEach((f, i) => tone('sine', f, 0, 0.25, 0.14, i * 0.07)); break;
      case 'right': [660, 880, 1320].forEach((f, i) => tone('triangle', f, 0, 0.18, 0.18, i * 0.08)); break;
      case 'wrong': tone('square', 220, 150, 0.3, 0.13); break;
      case 'crystal': [1046, 1568, 2093].forEach((f, i) => tone('sine', f, 0, 0.3, 0.1, i * 0.06)); break;
      case 'buy': [784, 988, 1175, 1568].forEach((f, i) => tone('triangle', f, 0, 0.16, 0.15, i * 0.06)); break;
      case 'win': [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, 0, 0.35, 0.18, i * 0.12)); break;
      case 'lose': [392, 330, 262].forEach((f, i) => tone('sine', f, 0, 0.4, 0.15, i * 0.16)); break;
      case 'ko': noise(0.8, 0.5, 'lowpass', 2000, 60); tone('sine', 140, 40, 0.8, 0.35); break;
      case 'click': tone('sine', 1200, 900, 0.05, 0.08); break;
    }
  };
  return S;
})();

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

  const GLSL_HSV = `
    vec3 ar_rgb2hsv(vec3 c){ vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0); vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
      vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r)); float d = q.x - min(q.w, q.y); float e = 1.0e-10;
      return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x); }
    vec3 ar_hsv2rgb(vec3 c){ vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0); return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y); }
  `;

  /* สร้างวัสดุตัวละคร: map = แผ่นสีของ KayKit · opts: dye (hex|''), dyeOn (bool), finish, rim (hex), glow (hex|null) */
  M.hero = function (map, opts) {
    opts = opts || {};
    const mat = new THREE.MeshToonMaterial({ map: map || null, gradientMap: M.gradient() });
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
      uRim: { value: new THREE.Color(opts.rim || '#7fdcff') },
      uRimAmt: { value: opts.rimAmt != null ? opts.rimAmt : 0.55 },
      uGlitch: { value: opts.glitch || 0 },
      uHit: { value: 0 },
      uFade: { value: 1 }
    };
    mat.userData.u = u;
    if (opts.finish === 'holo' || opts.finish === 'crystal' || opts.glitch) { mat.transparent = true; mat.depthWrite = true; }
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vArW; uniform float uTime; uniform float uGlitch;')
        .replace('#include <skinning_vertex>', `#include <skinning_vertex>
          if (uGlitch > 0.0) { float band = step(0.93, fract(sin(floor(transformed.y * 9.0 + uTime * 13.0) * 91.7) * 4375.5));
            transformed.x += band * 0.12 * uGlitch * sin(uTime * 60.0); }`)
        .replace('#include <project_vertex>', '#include <project_vertex>\nvArW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vArW; uniform float uTime; uniform vec3 uDye; uniform float uDyeOn; uniform float uFin; uniform vec3 uRim; uniform float uRimAmt; uniform float uGlitch; uniform float uHit; uniform float uFade;' + GLSL_HSV)
        .replace('#include <map_fragment>', `#include <map_fragment>
          if (uDyeOn > 0.5) { // ย้อมทั้งชิ้น (ใช้เฉพาะผ้า/ผม) เก็บความสว่างเดิมไว้ ลายเส้นเข้มยังอยู่
            float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
            vec3 nc = uDye * clamp(l * 1.45, 0.0, 1.25) + vec3(0.04) * l;
            diffuseColor.rgb = mix(diffuseColor.rgb, nc, 0.88);
          }
          if (uFin > 3.5 && uFin < 4.5) diffuseColor.rgb = diffuseColor.rgb * 0.28 + vec3(0.02, 0.0, 0.05);
          if (uFin > 1.5 && uFin < 2.5) { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = vec3(1.0, 0.74, 0.28) * (0.45 + l * 0.9); }
          if (uFin > 0.5 && uFin < 1.5) { float l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l * 1.1), 0.75); }
          if (uFin > 4.5) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.85, 1.0), 0.42); }`)
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
          float fres = pow(1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0), 2.6);
          vec3 col = gl_FragColor.rgb;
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
    mat.customProgramCacheKey = () => 'arhero' + (mat.transparent ? 't' : 'o') + (mat.alphaTest ? 'a' : '');
    return mat;
  };

  /* เส้นขอบการ์ตูน: วาดด้านหลังของโมเดลที่ดันออกตามแนวตั้งฉากเล็กน้อย */
  M.outline = function (width, color) {
    const mat = new THREE.MeshBasicMaterial({ color: color || 0x0a0a1a, side: THREE.BackSide });
    const u = { uOut: { value: width }, uFade: { value: 1 } };
    mat.userData.u = u;
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uOut;')
        .replace('#include <skinning_vertex>', `#include <skinning_vertex>
          #ifdef USE_SKINNING
            transformed += normalize(objectNormal) * uOut;
          #else
            transformed += normalize(normal) * uOut;
          #endif`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uFade;')
        .replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a *= uFade;');
    };
    mat.customProgramCacheKey = () => 'arout';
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
      if (!loading[id]) loading[id] = loadGlb(baseUrl + manifest[id].file).then(g => { chars[id] = prepChar(id, g); return chars[id]; });
      return loading[id];
    }));
  };
  Mo.has = (id) => !!chars[id];
  /* ตัวละครที่ชุดนี้ต้องใช้ */
  Mo.lookIds = function (look) {
    const l = normLook(look);
    return [l.base, l.hair, l.top, l.bottom, l.shoes, l.acc].filter(x => x && x !== 'none');
  };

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
    const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion();
    anims.forEach(g => {
      const src = g.scene; const sB = {}; src.traverse(o => { sB[o.name] = o; });
      const mixer = new THREE.AnimationMixer(src);
      const tpose = g.animations.find(c => c.name === 'A_TPose');
      const refClip = tpose || g.animations[0];
      const ref = mixer.clipAction(refClip); ref.play(); mixer.setTime(0); src.updateMatrixWorld(true);
      const sRefW = {}; Object.keys(MAP).forEach(k => { if (sB[k]) sRefW[k] = sB[k].getWorldQuaternion(new THREE.Quaternion()); });
      const sHipsRef = sB.pelvis.getWorldPosition(new THREE.Vector3());
      const scale = tHipsH / Math.max(0.01, sHipsRef.y);
      ref.stop();
      g.animations.forEach(clip => {
        if (clip.name === 'A_TPose') return;
        const act = mixer.clipAction(clip); act.play();
        const fps = 30, n = Math.max(2, Math.ceil(clip.duration * fps) + 1);
        const times = new Float32Array(n), qs = {}, hp = new Float32Array(n * 3);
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
        }
        const tracks = [new THREE.VectorKeyframeTrack('J_Bip_C_Hips.position', times, hp)];
        Object.keys(qs).forEach(nm => tracks.push(new THREE.QuaternionKeyframeTrack(nm + '.quaternion', times, qs[nm])));
        clips[clip.name] = new THREE.AnimationClip(clip.name, clip.duration, tracks);
        act.stop();
      });
      mixer.stopAllAction();
    });
  }
  Mo.clips = () => clips;

  /* ---------- ประกอบฮีโร่ ---------- */
  function normLook(l) {
    l = JSON.parse(JSON.stringify(l || {}));
    const ch = Catalog.chars || [];
    const C = (id) => ch.find(c => c.id === id);
    if (!C(l.base)) l.base = 'shibu';
    const b = C(l.base);
    const okFor = (slot, id) => { const c = C(id); return c && c.parts.includes(slot) && (slot === 'hair' || !!c.male === !!b.male); };
    l.hair = okFor('hair', l.hair) ? l.hair : l.base;
    ['top', 'bottom', 'shoes'].forEach(s => { if (!okFor(s, l[s])) l[s] = b.parts.includes(s) ? l.base : (s === 'bottom' ? 'none' : l.base); });
    // ชุดเดรส (ตัวที่ไม่มีท่อนล่าง) ใส่ท่อนล่างไม่ได้
    const top = C(l.top); if (top && top.dress) l.bottom = 'none';
    else if (l.bottom === 'none') { const f = ch.find(c => !!c.male === !!b.male && c.parts.includes('bottom')); l.bottom = f ? f.id : 'none'; }
    if (l.acc !== 'none' && !okFor('acc', l.acc)) l.acc = b.parts.includes('acc') ? l.base : 'none';
    l.dye = l.dye || {};
    l.finish = l.finish || 'matte';
    l.weapon = (Catalog.weapons.find(w => w.id === l.weapon) || Catalog.weapons[0]).id;
    l.offhand = (Catalog.offhands.find(o => o.id === l.offhand) || Catalog.offhands[0]).id;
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
      const isFace = slot === 'face';
      const fin = (slot === 'top' || slot === 'bottom' || slot === 'shoes' || slot === 'acc') ? look.finish : 'matte';
      const mt = srcChar.mt[mn] || {};
      const mat = Mats.hero(src.material.map, {
        dye, dyeOn: !!dye, finish: fin, glitch: opts.glitch, rim: opts.rim, rimAmt: isFace ? 0.12 : 0.3,
        base: src.material.color, shade: mt.shade, src: src.material, face: isFace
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
        const om = Mats.outline(opts.outlineW || (slot === 'hair' ? 0.0045 : 0.0032), opts.outlineC);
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
    hero.spring = Spring.create(hero.springs, bones);

    // อาวุธ
    const forge = opts.forge || 0;
    const wp = Catalog.weapons.find(w => w.id === look.weapon) || Catalog.weapons[0];
    let oh = Catalog.offhands.find(o => o.id === look.offhand) || Catalog.offhands[0];
    if (wp.hand === 'both') oh = Catalog.offhands[0];
    hero.weapon = wp; hero.offhand = oh;
    hero.style = wp.style === 'blade' && oh.dual ? 'dual' : wp.style;
    hero.sockets.r = Weapons.socket(bones.J_Bip_R_Hand, 'r');
    hero.sockets.l = Weapons.socket(bones.J_Bip_L_Hand, 'l');
    hero.sockets.head = bones.J_Bip_C_Head; hero.sockets.chest = bones.J_Bip_C_UpperChest || bones.J_Bip_C_Chest;
    hero.weaponMeshes = [];
    const wm = Weapons.build(wp.id, forge, look.finish, opts);
    if (wm) { hero.sockets.r.add(wm.obj); hero.weaponMeshes.push(wm.obj); hero.mats.push(...wm.mats); hero.outlines.push(...wm.outlines); hero.tip = wm.tip; }
    if (oh.id !== 'none') {
      const om = Weapons.build(oh.id, forge, look.finish, opts, true);
      if (om) { hero.sockets.l.add(om.obj); hero.weaponMeshes.push(om.obj); hero.mats.push(...om.mats); hero.outlines.push(...om.outlines); }
    }
    hero.root.add(base);
    hero.root.scale.setScalar(opts.scale || 1);
    hero.height = 1.55;
    // ท่าทาง
    hero.mixer = new THREE.AnimationMixer(base);
    hero.actions = {};
    hero.play = (name, o) => playAnim(hero, name, o || {});
    let blinkT = 1 + Math.random() * 3, blinkV = 0, expr = null, exprV = 0;
    hero.setExpr = (name, v) => { expr = name; exprV = v == null ? 1 : v; };
    hero.update = (dt) => {
      hero.mixer.update(dt);
      hero.weaponMeshes.forEach(w => Weapons.tick(w, Engine.clock.t));
      base.updateMatrixWorld(true);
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

  const IDLE = { blade: 'Sword_Idle', great: 'Sword_Idle', dual: 'Sword_Idle', magic: 'Spell_Simple_Idle_Loop', ranged: 'Pistol_Idle_Loop', fist: 'Idle_Loop' };
  function idleFor(style) { return IDLE[style] || 'Idle_Loop'; }
  Mo.idleFor = idleFor;

  function playAnim(hero, name, o) {
    const clip = clips[name]; if (!clip) return null;
    let a = hero.actions[name];
    if (!a) { a = hero.mixer.clipAction(clip); hero.actions[name] = a; }
    const prev = hero.cur;
    if (prev === a && !o.restart) return a;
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
  return Mo;
})();

/* ===== Spring: ผม/กระโปรงไหวแบบเดียวกับ VRM (ปลายกระดูกตามแรงเฉื่อย + แรงคืนตัว + แรงโน้มถ่วง) ===== */
const Spring = (() => {
  const S = {};
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), q1 = new THREE.Quaternion(), m1 = new THREE.Matrix4();
  S.create = function (groups, bones) {
    const joints = [];
    groups.forEach(gr => gr.roots.forEach(rn => {
      const walk = (b) => {
        if (!b) return;
        const child = b.children.find(c => c.isBone);
        const tailLocal = child ? child.position.clone() : b.position.clone().normalize().multiplyScalar(0.07);
        if (tailLocal.lengthSq() < 1e-8) tailLocal.set(0, -0.05, 0);
        joints.push({ b, rest: b.quaternion.clone(), tailLocal, len: tailLocal.length(), prev: null, cur: null, stiff: gr.stiff, grav: gr.grav, drag: gr.drag });
        if (child) walk(child);
      };
      walk(bones[rn]);
    }));
    let inited = false;
    return {
      count: joints.length,
      reset() { inited = false; },
      update(dt) {
        if (!joints.length || dt <= 0) return;
        joints.forEach(j => {
          const b = j.b; const p = b.parent;
          p.updateWorldMatrix(true, false);
          // ตำแหน่งหัวกระดูก + ทิศพักในโลก
          b.quaternion.copy(j.rest); b.updateWorldMatrix(false, false);
          const head = v1.setFromMatrixPosition(b.matrixWorld);
          const restTail = j.tailLocal.clone().applyMatrix4(b.matrixWorld);
          if (!inited || !j.cur) { j.cur = restTail.clone(); j.prev = restTail.clone(); }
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

/* ---- 35-weapons.js ---- */
/* ===== Weapons: อาวุธ Quaternius (CC0) + อาวุธเวทสร้างด้วยโค้ด (คทา ลูกแก้ว เป็นของประกอบ ไม่ใช่ตัวละคร)
   ทุกชิ้นใช้เชดเดอร์ตัวละคร (ผิวพิเศษ + แสงขอบตามระดับตีบวก) และมีจุดปลายอาวุธ (tip) ไว้ปล่อยแสง/กระสุน ===== */
const Weapons = (() => {
  const W = {};
  const src = {}; // id › {meshes:[{geo,color}], size}
  const SCALE = 0.19;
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

  function glowOf(forge) { return Catalog.forge.glow[Math.min(forge || 0, 5)]; }

  /* สร้างอาวุธ · isOff = ของมือรอง */
  W.build = function (id, forge, finish, opts, isOff) {
    opts = opts || {};
    const def = (isOff ? Catalog.offhands : Catalog.weapons).find(x => x.id === id);
    if (!def) return null;
    const grp = new THREE.Group(); grp.name = 'wp_' + id;
    const mats = [], outlines = [];
    const glowHex = glowOf(forge);
    let tip = new THREE.Object3D();
    if (def.code) {
      buildMagic(id, grp, mats, glowHex, forge, finish);
      tip.position.set(0, id === 'Orb_Data' || id === 'Orb_Off' ? 0.12 : 1.08, 0);
    } else {
      const s = src[def.mesh || id]; if (!s) return null;
      const inner = new THREE.Group();
      s.meshes.forEach(m => {
        const mat = Mats.weapon(m.color, glowHex, forge || 0, finish);
        const mesh = new THREE.Mesh(m.geo, mat); mesh.castShadow = true; inner.add(mesh); mats.push(mat);
        if (opts.outline !== false) { const o = new THREE.Mesh(m.geo, Mats.outline(0.035, opts.outlineC)); inner.add(o); outlines.push(o); }
        if ((forge || 0) >= 1) { const gm = new THREE.Mesh(m.geo, Mats.glow(glowHex, 0.3 + forge * 0.2, { side: THREE.BackSide })); gm.scale.setScalar(1.06); inner.add(gm); }
      });
      inner.scale.setScalar(SCALE);
      const isShield = /^Shield/.test(id), isBow = /^Bow/.test(id);
      if (isShield) { inner.rotation.set(0, Math.PI / 2, Math.PI / 2); inner.position.set(0, 0, 0.06); }
      if (isBow) { inner.rotation.set(0, Math.PI, 0); }
      grp.add(inner);
      tip.position.set(0, s.box.max.y * SCALE * 0.92, 0);
    }
    grp.add(tip);
    if (opts.glitch) mats.forEach(m => m.userData.u && (m.userData.u.uGlitch.value = opts.glitch));
    return { obj: grp, mats, outlines, tip };
  };

  /* อาวุธเวท: ลูกแก้วข้อมูล / คทาคริสตัล / คทาโนวา */
  function buildMagic(id, grp, mats, glowHex, forge, finish) {
    const coreCol = id === 'Staff_Nova' ? '#ff5cd6' : id === 'Staff_Crystal' ? '#5ef2ff' : '#7fb4ff';
    const addGlow = (geo, col, k, pos, rot) => { const m = new THREE.Mesh(geo, Mats.glow(col, k)); if (pos) m.position.copy(pos); if (rot) m.rotation.copy(rot); grp.add(m); return m; };
    if (id === 'Orb_Data' || id === 'Orb_Off') {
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
/* ===== World: ฉาก 3D (ไม่มีตัวละครวาดด้วยโค้ด มีแต่ฉาก/แสง)
   ท้องฟ้า: ไล่สีกลางคืน ดาว แสงออโรราช้า ๆ · สนาม: แผ่นพื้นกระจกดำ ลายหกเหลี่ยมเรือง วงเวท
   เสา 8 ต้นแถบแสง วงแหวนโฮโลลอย เกาะลอยไกล ๆ ฝุ่นแสงลอยขึ้น · ห้องแต่งตัว: แท่นหมุน + สปอตไลต์ ===== */
const World = (() => {
  const Wd = {};

  function sky(theme, dim) {
    const g = new THREE.SphereGeometry(400, 48, 24);
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { uTime: Mats.time, uA: { value: new THREE.Color(theme.skyTop) }, uB: { value: new THREE.Color(theme.skyMid) }, uC: { value: new THREE.Color(theme.horizon) }, uAur: { value: new THREE.Color(theme.aurora) }, uDim: { value: dim || 1 } },
      vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w; }`,
      fragmentShader: `uniform float uTime, uDim; uniform vec3 uA, uB, uC, uAur; varying vec3 vP;
        float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        void main(){
          float y = vP.y;
          vec3 col = mix(uC, uB, smoothstep(-0.05, 0.28, y)); col = mix(col, uA, smoothstep(0.25, 0.85, y));
          col += uC * 1.6 * pow(1.0 - abs(y), 18.0);
          // ดาว: กริดบนทรงกลม สุ่มดวงละช่อง กะพริบช้า
          vec3 q = vP * 180.0; vec3 id = floor(q); float r = h(id);
          if (r > 0.985 && y > -0.02) { vec3 f = fract(q) - 0.5; float d = length(f); float tw = 0.6 + 0.4 * sin(uTime * (0.6 + r * 2.0) + r * 40.0);
            col += vec3(1.0, 0.95, 1.1) * smoothstep(0.22, 0.0, d) * tw * (1.5 + 2.0 * fract(r * 77.0)); }
          // ออโรรา 2 แถบ เคลื่อนช้า
          float a1 = sin(vP.x * 3.0 + uTime * 0.05) * 0.5 + sin(vP.z * 5.0 - uTime * 0.04) * 0.3;
          float band = smoothstep(0.12, 0.0, abs(y - 0.32 - a1 * 0.08)) * smoothstep(-0.3, 0.6, sin(atan(vP.z, vP.x) * 2.0 + uTime * 0.03));
          col += uAur * band * 0.55;
          gl_FragColor = vec4(col * uDim, 1.0);
        }`
    });
    const s = new THREE.Mesh(g, m); s.renderOrder = -10; s.frustumCulled = false;
    return s;
  }

  function floor(theme, R) {
    const g = new THREE.CircleGeometry(R, 96);
    g.rotateX(-Math.PI / 2);
    const m = new THREE.MeshStandardMaterial({ color: theme.floor, roughness: 0.32, metalness: 0.55 });
    const u = { uTime: Mats.time, uLine: { value: new THREE.Color(theme.line) }, uAcc: { value: new THREE.Color(theme.accent) }, uR: { value: R }, uPulse: { value: 0 } };
    m.userData.u = u;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFl = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vFl; uniform float uTime, uR, uPulse; uniform vec3 uLine, uAcc;
        float hexD(vec2 p){ p = abs(p); return max(dot(p, normalize(vec2(1.0, 1.732))), p.x); }
        vec4 hexCell(vec2 uv){ vec2 r = vec2(1.0, 1.732), h = r * 0.5; vec2 a = mod(uv, r) - h, b = mod(uv - h, r) - h;
          vec2 gv = dot(a, a) < dot(b, b) ? a : b; return vec4(gv, uv - gv); }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          { vec2 p = vFl.xz; float rr = length(p);
            vec4 hc = hexCell(p * 0.95); float e = 0.5 - hexD(hc.xy);
            float line = smoothstep(0.03, 0.0, e) * smoothstep(-0.02, 0.005, e);
            float wave = 0.5 + 0.5 * sin(rr * 0.9 - uTime * 1.6);
            float fadeOut = smoothstep(uR, uR * 0.55, rr);
            totalEmissiveRadiance += uLine * line * (0.1 + wave * 0.28) * fadeOut;
            vec2 cid = floor(hc.zw * 4.0 + 0.5); float cellRnd = fract(sin(dot(cid, vec2(41.3, 289.1))) * 9973.1);
            totalEmissiveRadiance += uAcc * step(0.93, cellRnd) * (0.5 + 0.5 * sin(uTime * 1.3 + cellRnd * 30.0)) * 0.16 * fadeOut * smoothstep(0.05, 0.12, e);
            // ขอบสนาม + วงเวทกลาง
            totalEmissiveRadiance += uAcc * smoothstep(0.18, 0.0, abs(rr - (uR - 0.6))) * 2.4;
            totalEmissiveRadiance += uLine * smoothstep(0.05, 0.0, abs(rr - 3.2)) * 1.2;
            float ang = atan(p.y, p.x);
            totalEmissiveRadiance += uLine * smoothstep(0.05, 0.0, abs(rr - 2.6)) * step(0.5, fract(ang * 6.0 / 6.2832 + uTime * 0.05)) * 1.1;
            totalEmissiveRadiance += uAcc * uPulse * smoothstep(1.2, 0.0, abs(rr - uPulse * uR)) * 2.0;
          }`);
    };
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true;
    // ขอบแผ่นลอยด้านล่าง (ความหนา)
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.82, 1.4, 96, 1, true), new THREE.MeshStandardMaterial({ color: theme.floor, roughness: 0.6, metalness: 0.4, side: THREE.DoubleSide, emissive: new THREE.Color(theme.accent).multiplyScalar(0.12) }));
    rim.position.y = -0.7;
    const under = new THREE.Mesh(new THREE.ConeGeometry(R * 0.82, 7, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0x0a0d1f, roughness: 0.9, side: THREE.DoubleSide }));
    under.position.y = -1.4 - 3.5; under.rotation.x = Math.PI;
    const grp = new THREE.Group(); grp.add(mesh, rim, under);
    grp.userData.floorMat = m;
    return grp;
  }

  function pillars(theme, R, n) {
    const grp = new THREE.Group();
    const bodyM = new THREE.MeshStandardMaterial({ color: 0x151a33, roughness: 0.4, metalness: 0.7 });
    const bandM = Mats.glow(theme.accent, 3.2, { blending: THREE.NormalBlending, transparent: false });
    const ringM = Mats.glow(theme.line, 1.6, { side: THREE.DoubleSide });
    const geo = new THREE.CylinderGeometry(0.55, 0.7, 7, 6);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.PI / n;
      const p = new THREE.Group(); p.position.set(Math.cos(a) * (R + 1.6), 0, Math.sin(a) * (R + 1.6));
      const b = new THREE.Mesh(geo, bodyM); b.position.y = 3.5; b.castShadow = true; p.add(b);
      for (let k = 0; k < 3; k++) { const band = new THREE.Mesh(new THREE.CylinderGeometry(0.6 - k * 0.02, 0.6 - k * 0.02, 0.12, 6), bandM); band.position.y = 1.4 + k * 2.1; p.add(band); }
      const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), Mats.glow(theme.accent, 4)); cap.position.y = 8; p.add(cap);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.03, 6, 40), ringM); ring.position.y = 8; ring.rotation.x = Math.PI / 2; p.add(ring);
      p.userData = { cap, ring, ph: i };
      grp.add(p);
    }
    grp.userData.tick = (t) => grp.children.forEach(p => { const u = p.userData; u.cap.rotation.y = t * 0.8 + u.ph; u.cap.position.y = 8 + Math.sin(t * 1.2 + u.ph) * 0.25; u.ring.rotation.z = t * 0.5 + u.ph; });
    return grp;
  }

  function haloRings(theme) {
    const grp = new THREE.Group();
    const specs = [[18, 0.04, 9, 0.06], [21, 0.03, 11.5, -0.04], [24.5, 0.05, 6, 0.025]];
    specs.forEach(([r, t, y, sp], i) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 160), Mats.glow(i === 1 ? theme.accent : theme.line, 1.4));
      m.rotation.x = Math.PI / 2 + (i - 1) * 0.06; m.position.y = y; m.userData.sp = sp; grp.add(m);
    });
    grp.userData.tick = (t) => grp.children.forEach(m => { m.rotation.z = t * m.userData.sp; });
    return grp;
  }

  function islands(theme) {
    const grp = new THREE.Group();
    const rock = new THREE.MeshStandardMaterial({ color: 0x1a1f3d, roughness: 0.95, flatShading: true });
    const top = new THREE.MeshStandardMaterial({ color: 0x24305e, roughness: 0.8, flatShading: true, emissive: new THREE.Color(theme.accent).multiplyScalar(0.05) });
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 14; i++) {
      const a = rnd() * Math.PI * 2, d = 55 + rnd() * 90, s = 2 + rnd() * 7;
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(s, s * 1.8, 6 + Math.floor(rnd() * 3), 1), rock); body.rotation.x = Math.PI; body.position.y = -s * 0.9;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(s, s * 0.95, s * 0.3, 7), top);
      g.add(body, cap);
      if (rnd() > 0.5) { const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(s * 0.25, 0), Mats.glow(rnd() > 0.5 ? theme.accent : theme.line, 2.5)); crystal.position.y = s * 0.45; crystal.scale.y = 2; g.add(crystal); }
      g.position.set(Math.cos(a) * d, -6 + rnd() * 26, Math.sin(a) * d);
      g.rotation.y = rnd() * 6; g.userData = { b: g.position.y, ph: rnd() * 6 };
      grp.add(g);
    }
    grp.userData.tick = (t) => grp.children.forEach(g => { g.position.y = g.userData.b + Math.sin(t * 0.25 + g.userData.ph) * 0.8; });
    return grp;
  }

  /* ฝุ่นแสงลอยขึ้น (จุดเรืองแบบ additive) */
  function motes(theme, count, R) {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(count * 3), s = new Float32Array(count);
    for (let i = 0; i < count; i++) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * R; p[i * 3] = Math.cos(a) * r; p[i * 3 + 1] = Math.random() * 14; p[i * 3 + 2] = Math.sin(a) * r; s[i] = Math.random(); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: Mats.time, uC: { value: new THREE.Color(theme.line).multiplyScalar(2.2) }, uC2: { value: new THREE.Color(theme.accent).multiplyScalar(2.2) }, uPx: { value: Engine.renderer ? Engine.renderer.getPixelRatio() : 1 } },
      vertexShader: `attribute float aS; uniform float uTime; varying float vS; varying float vA;
        void main(){ vec3 p = position; p.y = mod(p.y + uTime * (0.25 + aS * 0.5), 14.0); p.x += sin(uTime * 0.4 + aS * 20.0) * 0.4;
          vS = aS; vA = smoothstep(0.0, 2.0, p.y) * smoothstep(14.0, 9.0, p.y);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = (2.0 + aS * 5.0) * (60.0 / -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC, uC2; varying float vS; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(mix(uC, uC2, step(0.7, vS)) * a * vA, a * vA); }`
    });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false;
    return pts;
  }

  /* ลำแสงจากฟ้าลงกลางสนาม (กรวยไล่ความโปร่ง) */
  function shafts(theme) {
    const grp = new THREE.Group();
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(theme.line) }, uTime: Mats.time },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uTime; varying vec2 vUv; void main(){ float a = pow(vUv.y, 1.6) * 0.09 * (0.8 + 0.2 * sin(uTime * 0.7 + vUv.x * 30.0)); gl_FragColor = vec4(uC * a, a); }`
    });
    for (let i = 0; i < 3; i++) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(1.5 + i * 2.2, 5 + i * 3, 40, 32, 1, true), m);
      c.position.y = 20; grp.add(c);
    }
    return grp;
  }

  Wd.THEMES = {
    CS: { skyTop: '#04061a', skyMid: '#0b1640', horizon: '#1d6fd1', aurora: '#29d9ff', floor: '#0a0f24', line: '#38e8ff', accent: '#ff3fa4', fog: '#0b1638', key: '#cfe6ff', fill: '#5a3cff' },
    DT: { skyTop: '#0d0614', skyMid: '#2a1430', horizon: '#ff7a2e', aurora: '#ffcf4a', floor: '#140e18', line: '#ffab2e', accent: '#38e8ff', fog: '#2a1430', key: '#ffe2c2', fill: '#ff3f6c' },
    IT: { skyTop: '#03100e', skyMid: '#0a2a2a', horizon: '#19c9a6', aurora: '#7dff8a', floor: '#08161a', line: '#6dff8e', accent: '#a77bff', fog: '#0a2a2a', key: '#d4ffe8', fill: '#2b7bff' },
    MATH: { skyTop: '#11041a', skyMid: '#2a0b3a', horizon: '#ff4fb8', aurora: '#ff9ae0', floor: '#140a1e', line: '#ff4fb8', accent: '#ffd34f', fog: '#2a0b3a', key: '#ffe0f4', fill: '#7b6cff' },
    GEN: { skyTop: '#07051a', skyMid: '#1b1240', horizon: '#8b5cff', aurora: '#5ef2d6', floor: '#0e0b22', line: '#a77bff', accent: '#5ef2d6', fog: '#1b1240', key: '#e8e0ff', fill: '#ff4fd8' },
    RAID: { skyTop: '#0a0208', skyMid: '#2a0618', horizon: '#ff2e63', aurora: '#b26bff', floor: '#12060e', line: '#ff2e63', accent: '#b26bff', fog: '#2a0618', key: '#ffd6e0', fill: '#6b2bff' }
  };

  /* สร้างสนามประลอง · R = รัศมีสนาม */
  Wd.arena = function (themeId, R) {
    R = R || 15;
    const th = Wd.THEMES[themeId] || Wd.THEMES.CS;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(th.fog, 0.0105);
    scene.add(sky(th, 0.48));
    const hemi = new THREE.HemisphereLight(0x9fb6ff, 0x1a1030, 0.75); scene.add(hemi);
    const key = new THREE.DirectionalLight(th.key, 1.8); key.position.set(9, 18, 7); key.castShadow = true;
    const q = Engine.quality;
    key.shadow.mapSize.set(q >= 2 ? 2048 : 1024, q >= 2 ? 2048 : 1024);
    Object.assign(key.shadow.camera, { left: -R - 2, right: R + 2, top: R + 2, bottom: -R - 2, near: 1, far: 60 });
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03;
    scene.add(key);
    const rim = new THREE.DirectionalLight(th.fill, 0.9); rim.position.set(-10, 6, -12); scene.add(rim);
    const fl = floor(th, R); scene.add(fl);
    const pl = pillars(th, R, 8); scene.add(pl);
    const hr = haloRings(th); scene.add(hr);
    const isl = islands(th); scene.add(isl);
    const mo = motes(th, Engine.quality >= 1 ? 420 : 200, R + 6); scene.add(mo);
    const ticks = [pl.userData.tick, hr.userData.tick, isl.userData.tick];
    return { scene, theme: th, R, floorMat: fl.userData.floorMat, key, tick: (t) => ticks.forEach(f => f(t)) };
  };

  /* ห้องแต่งตัว/หน้าหลัก: แท่นยืนหมุน วงแสงใต้เท้า ฉากหลังมืดมีวงแหวน */
  Wd.hall = function (themeId) {
    const th = Wd.THEMES[themeId] || Wd.THEMES.CS;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(th.fog, 0.03);
    scene.add(sky(th, 0.42));
    scene.add(new THREE.HemisphereLight(0xaac4ff, 0x20102a, 0.75));
    const key = new THREE.DirectionalLight(th.key, 1.7); key.position.set(4, 8, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 30 }); key.shadow.bias = -0.0005;
    scene.add(key);
    const rim1 = new THREE.DirectionalLight(th.line, 1.1); rim1.position.set(-5, 3, -4); scene.add(rim1);
    const rim2 = new THREE.DirectionalLight(th.accent, 0.8); rim2.position.set(5, 2, -5); scene.add(rim2);
    const ped = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.75, 0.3, 64), new THREE.MeshStandardMaterial({ color: 0x12172e, roughness: 0.3, metalness: 0.8 }));
    top.position.y = -0.15; top.receiveShadow = true; ped.add(top);
    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.025, 8, 96), Mats.glow(th.line, 4)); glowRing.rotation.x = Math.PI / 2; glowRing.position.y = 0.01; ped.add(glowRing);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.16, 64, 1, 0, Math.PI * 1.4), Mats.glow(th.accent, 3, { side: THREE.DoubleSide })); ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.012; ped.add(ring2);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.4, 1.2, 64), new THREE.MeshStandardMaterial({ color: 0x0b0e20, roughness: 0.6, metalness: 0.5 }));
    base.position.y = -0.9; ped.add(base);
    scene.add(ped);
    const back = haloRings(th); back.scale.setScalar(0.3); back.position.set(0, -3.2, -6); scene.add(back);
    const mo = motes(th, 160, 6); mo.position.y = -2; scene.add(mo);
    return { scene, theme: th, ped, tick: (t) => { ring2.rotation.z = t * 0.6; back.userData.tick(t); } };
  };
  return Wd;
})();

/* ---- 45-vfx.js ---- */
/* ===== VFX: ประกายไฟ คลื่นกระแทก รอยฟัน กระสุนพลัง ห่าธนู ออร่า แสงตามอาวุธ ตัวเลขดาเมจ
   ทุกอย่างเป็นแสงเรือง (additive + bloom) ไม่มีเส้นขอบหนา ===== */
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
    scene = sc; camera = cam;
    if (root && root.parent) root.parent.remove(root);
    root = new THREE.Group(); root.name = 'vfx'; sc.add(root); root.add(pts);
    live.length = 0; pData.forEach(p => p.life = 0);
  };
  V.camera = (c) => { camera = c; };

  /* ---------- อนุภาค ---------- */
  const tmpC = new THREE.Color();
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
  V.ring = function (pos, o) {
    o = o || {};
    const g = new THREE.RingGeometry(0.85, 1, 64);
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(o.color || '#38e8ff').multiplyScalar(o.k || 3), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(g, m); mesh.rotation.x = -Math.PI / 2; mesh.position.copy(pos); mesh.position.y = (o.y || 0.06);
    root.add(mesh);
    let t = 0; const dur = o.dur || 0.5, R = o.radius || 3;
    live.push({ update(dt) { t += dt; const k = t / dur; const e = 1 - Math.pow(1 - Math.min(1, k), 3); mesh.scale.setScalar(0.2 + e * R); m.opacity = Math.max(0, 1 - k); if (k >= 1) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
  };

  /* ลำแสงตั้งจากพื้น (สกิล/อัลติ/ฟื้นพลัง) */
  V.pillar = function (pos, o) {
    o = o || {};
    const h = o.h || 6, rad = o.r || 0.7;
    const g = new THREE.CylinderGeometry(rad, rad * 1.2, h, 24, 1, true); g.translate(0, h / 2, 0);
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uC: { value: new THREE.Color(o.color || '#ffd34f').multiplyScalar(2.6) }, uA: { value: 1 }, uTime: Mats.time },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; uniform float uTime; varying vec2 vUv; void main(){ float a = pow(1.0 - vUv.y, 1.5) * (0.55 + 0.45 * sin(vUv.x * 40.0 + uTime * 9.0)) * uA; gl_FragColor = vec4(uC * a, a); }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.position.copy(pos); mesh.position.y = 0; root.add(mesh);
    let t = 0; const dur = o.dur || 0.8;
    live.push({ update(dt) { t += dt; const k = t / dur; mesh.scale.set(1 + k * 0.4, Math.min(1, k * 5), 1 + k * 0.4); m.uniforms.uA.value = Math.max(0, 1 - k); mesh.rotation.y += dt * 2; if (k >= 1) { root.remove(mesh); g.dispose(); m.dispose(); return false; } return true; } });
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
        void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); float hex = step(0.92, fract(vP.y * 9.0 + uTime)) * 0.4; float a = (f + hex * f) * uA; gl_FragColor = vec4(uC * a, a); }`
    });
    const mesh = new THREE.Mesh(g, m); mesh.position.y = o.y || 0.9; parent.add(mesh);
    return { mesh, set(v) { m.uniforms.uA.value = v; mesh.visible = v > 0.01; }, dispose() { parent.remove(mesh); g.dispose(); m.dispose(); } };
  };

  /* ---------- กระสุน ---------- */
  /* opts: {from, to(Vector3|fn), speed, color, size, homing, onHit(pos), arc, kind:'orb'|'arrow'|'meteor', maxT} */
  V.shoot = function (o) {
    const grp = new THREE.Group(); grp.position.copy(o.from);
    const col = o.color || '#38e8ff';
    let core;
    if (o.kind === 'arrow' && Weapons.arrowGeo()) {
      const inner = new THREE.Group();
      Weapons.arrowGeo().forEach(m => inner.add(new THREE.Mesh(m.geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2.2) }))));
      inner.scale.setScalar(0.17); grp.add(inner); core = inner;
    } else {
      core = new THREE.Mesh(new THREE.SphereGeometry(o.size || 0.16, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(3) }));
      const halo = new THREE.Mesh(new THREE.SphereGeometry((o.size || 0.16) * 2.1, 12, 10), Mats.glow(col, 1.6));
      grp.add(core, halo);
    }
    root.add(grp);
    const vel = new THREE.Vector3(); const tgt = new THREE.Vector3();
    const getT = () => typeof o.to === 'function' ? o.to() : o.to;
    tgt.copy(getT()); vel.subVectors(tgt, o.from).normalize().multiplyScalar(o.speed || 16);
    if (o.arc) vel.y += o.arc;
    let t = 0;
    live.push({
      update(dt) {
        t += dt;
        if (o.homing) { tgt.copy(getT()); const want = tgt.clone().sub(grp.position).normalize().multiplyScalar(o.speed || 14); vel.lerp(want, Math.min(1, dt * (o.homing || 4))); }
        if (o.grav) vel.y -= o.grav * dt;
        grp.position.addScaledVector(vel, dt);
        if (o.kind === 'arrow') grp.lookAt(grp.position.clone().add(vel)); // ลูกธนูชี้ตามทาง
        if (Math.random() < 0.9) V.spark(grp.position, { x: (Math.random() - 0.5) * 0.6, y: (Math.random() - 0.5) * 0.6, z: (Math.random() - 0.5) * 0.6 }, col, (o.size || 0.16) * 1.6, 0.28, 0, 2);
        const d = grp.position.distanceTo(getT());
        const hit = d < (o.hitR || 0.6) || (o.ground && grp.position.y <= 0.1);
        if (hit || t > (o.maxT || 2.2)) {
          if (hit && o.onHit) o.onHit(grp.position.clone());
          root.remove(grp); grp.traverse(x => { x.geometry && x.geometry.dispose(); x.material && x.material.dispose && x.material.dispose(); });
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
      fragmentShader: `uniform vec3 uC; uniform float uA; varying vec2 vUv; void main(){ float a = pow(1.0 - vUv.x, 1.4) * smoothstep(0.0, 0.5, vUv.y) * uA; gl_FragColor = vec4(uC * a, a); }`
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
  V.cutin = function (title, sub, color) {
    const el = document.createElement('div'); el.className = 'cutin';
    el.innerHTML = `<div class="ln"></div><div class="tx">${esc(title)}<small>${esc(sub || '')}</small></div>`;
    if (color) el.style.boxShadow = `inset 0 0 60px ${color}55`;
    document.body.appendChild(el); setTimeout(() => el.remove(), 1250);
  };
  V.banner = function (text, cls) {
    const el = document.createElement('div'); el.className = 'banner ' + (cls || ''); el.textContent = text;
    document.body.appendChild(el); setTimeout(() => el.remove(), 1450);
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  V.esc = esc;

  V.add = (o) => live.push(o);
  V.clear = function () { live.length = 0; pData.forEach(p => p.life = 0); const l = layer(); if (l) l.innerHTML = ''; };
  V.update = function (dt, raw) {
    if (!root) return;
    for (let i = live.length - 1; i >= 0; i--) { let keep = true; try { keep = live[i].update(dt, raw); } catch (e) { console.error(e); keep = false; } if (keep === false) live.splice(i, 1); }
    updParticles(dt);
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
  A.setToken = (t) => { token = t; try { t ? sessionStorage.setItem('arena_tok', t) : sessionStorage.removeItem('arena_tok'); } catch (e) { } };
  A.restore = () => { try { token = sessionStorage.getItem('arena_tok'); } catch (e) { } return token; };
  A.logout = () => { A.setToken(null); A.guest = false; };
  A.raidState = async (id) => {
    const r = await fetch(URL_ + (URL_.includes('?') ? '&' : '?') + 'fn=raidState&id=' + encodeURIComponent(id));
    const j = await r.json(); if (!j.ok) throw new Error(j.error); return j.data;
  };

  /* ---------- โหมดผู้เยี่ยมชม (จำลองฝั่งเซิร์ฟเวอร์อย่างย่อ) ---------- */
  const Local = (() => {
    const L = {};
    const KEY = 'techno_arena_guest_v2';
    const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } };
    const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } };
    function state() {
      let s = load();
      if (!s) { s = { heroName: 'ผู้มาเยือน', look: null, skills: [], owned: { part: [] }, forge: {}, spent: 0, bonus: 0, rating: 1000, wins: 0, losses: 0, starter: null, weekPts: 0 }; save(s); }
      return s;
    }
    const DEMO_XP = { 'CS-M1': 420, 'DT-M1': 260, 'IT-M1-1': 180, 'MATH-M2-ADD': 140 };
    function xp() {
      const by = {}; let total = 0;
      Object.keys(DEMO_XP).forEach(code => { const fam = code.split('-')[0] === 'MATH' ? 'MATH' : code.split('-')[0]; by[code] = { title: 'ตัวอย่าง ' + ({ 'CS-M1': 'วิทยาการคำนวณ', 'DT-M1': 'การออกแบบฯ', 'IT-M1-1': 'คอมพิวเตอร์ซอฟต์แวร์', 'MATH-M2-ADD': 'คณิตศาสตร์เพิ่มเติม' }[code] || code), family: fam, xp: DEMO_XP[code], chapters: [] }; total += DEMO_XP[code]; });
      return { total, byCourse: by };
    }
    function fullOwned(s) {
      const o = { part: s.owned.part.slice() };
      [['weapon', Catalog.weapons], ['offhand', Catalog.offhands], ['dye', Catalog.dyes], ['finish', Catalog.finishes], ['aura', Catalog.auras], ['trail', Catalog.trails]].forEach(([k, list]) => {
        const mine = s.owned[k] || []; o[k] = list.filter(x => !x.price || mine.includes(x.id)).map(x => x.id);
      });
      return o;
    }
    function unlocked(x) {
      const fam = {}; Object.values(x.byCourse).forEach(c => { fam[c.family] = (fam[c.family] || 0) + c.xp; });
      return Catalog.skills.filter(sk => (sk.family === 'GEN' ? x.total : (fam[sk.family] || 0)) >= sk.unlock).map(sk => sk.id);
    }
    function league(r) { let l = Catalog.leagues[0]; Catalog.leagues.forEach(x => { if (r >= x.min) l = x; }); return l.id; }
    function me() {
      const s = state(), x = xp(), lvl = Math.min(Catalog.level.max, Math.floor(Math.sqrt(x.total / Catalog.level.div)) + 1);
      return { key: 'guest', name: 'ผู้เยี่ยมชม', level: 'ม.1', room: 'ทดลองเล่น', number: 0, year: '', xp: x, lvl, tp: x.total + s.bonus - s.spent, spent: s.spent, bonus: s.bonus,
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
        if (a.kind === 'part') { const [id, slot] = a.id.includes(':') ? a.id.split(':') : [a.id, a.slot]; if (full.part.includes(id + ':' + slot)) fail('มีชิ้นส่วนนี้แล้ว ซื้อซ้ำไม่ได้'); price = Catalog.partPrice[slot]; if (me().tp < price) fail('แต้ม TP ไม่พอ'); s.owned.part.push(id + ':' + slot); }
        else if (a.kind === 'forge') { const lv = s.forge[a.id] || 0; if (lv >= Catalog.forge.max) fail('ตีบวกอาวุธนี้ถึงขั้นสูงสุดแล้ว'); price = Catalog.forge.price[lv]; if (me().tp < price) fail('แต้ม TP ไม่พอ'); s.forge[a.id] = lv + 1; }
        else { const list = { weapon: Catalog.weapons, offhand: Catalog.offhands, dye: Catalog.dyes, finish: Catalog.finishes, aura: Catalog.auras, trail: Catalog.trails }[a.kind]; const it = list && list.find(x => x.id === a.id); if (!it) fail('ไม่พบของชิ้นนี้ในร้าน'); if (full[a.kind].includes(it.id)) fail('มีของชิ้นนี้แล้ว ซื้อซ้ำไม่ได้'); price = it.price; if (me().tp < price) fail('แต้ม TP ไม่พอ'); (s.owned[a.kind] = s.owned[a.kind] || []).push(it.id); }
        s.spent += price; save(s); return me();
      }
      if (fn === 'opponents') return { list: Bots.list(me()) };
      if (fn === 'duel') {
        const K = Catalog.duel.k, opp = Bots.list(me()).find(o => o.id === a.opp) || { rating: 1000 };
        const exp = 1 / (1 + Math.pow(10, (opp.rating - s.rating) / 400)); const d = Math.round(K * ((a.win ? 1 : 0) - exp));
        s.rating += d; a.win ? s.wins++ : s.losses++; const tp = a.win ? Catalog.duel.tpWin : Catalog.duel.tpLose; s.bonus += tp; s.weekPts += a.win ? Catalog.duel.weekWin : Catalog.duel.weekLose; save(s);
        return { counted: true, ratingDelta: d, rating: s.rating, tpGain: tp, weekPts: s.weekPts, today: 0 };
      }
      if (fn === 'ranks') { const m = me(); const rows = Bots.list(m).map(b => ({ heroName: b.heroName, room: b.room, lvl: b.lvl, rating: b.rating, league: b.league, weekPts: Math.max(0, Math.round((b.rating - 950) / 12)), xp: b.lvl * b.lvl * 25 })); rows.push({ heroName: s.heroName, room: 'ทดลองเล่น', lvl: m.lvl, rating: s.rating, league: m.duel.league, weekPts: s.weekPts, xp: m.xp.total, me: true }); rows.sort((x, y) => y.weekPts - x.weekPts || y.rating - x.rating); rows.forEach((r, i) => r.rank = i + 1); return { rows, mine: rows.find(r => r.me) }; }
      if (fn === 'raidCurrent') return null;
      fail('ฟังก์ชันนี้ใช้ได้เมื่อเข้าสู่ระบบด้วยบัญชีนักเรียน');
    };
    L.reset = () => { try { localStorage.removeItem(KEY); } catch (e) { } };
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
    const same = ch.filter(c => !!c.male === !!b.male);
    const pick = (slot, pool) => { const p = pool.filter(c => c.parts.includes(slot)); return p.length ? p[Math.floor(r() * p.length)].id : 'none'; };
    const top = r() < 0.6 ? b.id : pick('top', same);
    const dyes = Catalog.dyes.filter(d => d.hex);
    const w = Catalog.weapons[Math.floor(r() * Catalog.weapons.length)];
    const offs = Catalog.offhands.filter(o => o.id !== 'none');
    return { base: b.id, hair: r() < 0.5 ? b.id : pick('hair', ch), top, bottom: pick('bottom', same), shoes: pick('shoes', same), acc: r() < 0.5 ? pick('acc', same) : 'none',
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

  /* เตรียมคลังตามผู้เล่น: ชั้นเดียวกัน · วิชาที่มีคะแนนได้น้ำหนักมากกว่า · course = เจาะจงวิชาเดียว (บอสห้อง) */
  Q.prepare = async function (me, onlyCourse) {
    await Q.index();
    const grade = (me && me.level) || 'ม.1';
    let codes;
    if (onlyCourse) codes = [onlyCourse];
    else {
      const mine = me && me.xp ? Object.keys(me.xp.byCourse || {}).filter(c => index.some(i => i.code === c)) : [];
      codes = index.filter(i => i.grade === grade).map(i => i.code);
      mine.forEach(c => { if (!codes.includes(c)) codes.push(c); });
      if (!codes.length) codes = index.map(i => i.code);
    }
    const all = await Promise.all(codes.map(course));
    pool = [];
    all.forEach(c => (c.items || []).forEach(it => pool.push(Object.assign({ course: c.code, title: c.title, family: c.family }, it))));
    // ถ้าคลังของวิชาเจาะจงว่าง ใช้วิชาของชั้นแทน
    if (!pool.length && onlyCourse) return Q.prepare(me, null);
    bag = [];
    stats = { right: 0, total: 0 };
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
  Q.stats = () => stats;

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
    const it = Q.next();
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
    const keys = (e) => { const k = { '1': 0, '2': 1, '3': 2, '4': 3 }[e.key]; if (k != null && !done) { const b = el.querySelector(`button[data-i="${k}"]`); b && b.click(); e.preventDefault(); e.stopPropagation(); } };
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
        if (right) stats.right++;
        Sfx.play(right ? 'right' : 'wrong');
        el.querySelectorAll('.opts button').forEach((b, k) => { if (it.opts[k].ok) b.classList.add('ok'); else if (k === i) b.classList.add('no'); b.disabled = true; });
        el.querySelector('.why').innerHTML = (right ? '<b style="color:var(--gn)">ถูกต้อง</b> ' : (i < 0 ? '<b style="color:var(--yl)">หมดเวลา</b> ' : '<b style="color:#ff8da0">ยังไม่ถูก</b> ')) + fmt(it.why || '', it.family);
        const btn = document.createElement('button'); btn.className = 'btn sm' + (right ? '' : ' gh'); btn.style.marginTop = '10px'; btn.textContent = right ? 'ไปต่อ ›' : 'เข้าใจแล้ว ›';
        el.appendChild(btn);
        const close = () => { removeEventListener('keydown', keys, true); removeEventListener('keydown', cont, true); el.remove(); if (o.slow != null) Engine.slowmo(prevScale || 1); res({ right, item: it }); };
        const cont = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); close(); } };
        btn.onclick = close;
        setTimeout(() => addEventListener('keydown', cont, true), 250);
        // ตอบถูกปิดเองเร็ว ตอบผิดให้เวลาอ่านเหตุผล
        setTimeout(() => { if (el.isConnected) close(); }, right ? 1700 : 6000);
        o.onAnswer && o.onAnswer(right);
      }
      el.querySelectorAll('.opts button').forEach(b => b.onclick = () => finish(+b.dataset.i));
      o.onShow && o.onShow(el);
    });
  };
  return Q;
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

  /* ท่าโจมตีตามสายอาวุธ · hit = จังหวะโดน (สัดส่วนของท่า) · max = เวลาล็อกท่าสูงสุด */
  const ATK = {
    blade: [{ clip: 'Sword_Regular_A', hit: 0.36, mult: 1, speed: 1.3, max: 0.5, lunge: 2.2 }, { clip: 'Sword_Regular_B', hit: 0.38, mult: 1.05, speed: 1.3, max: 0.5, lunge: 2.2, flip: true }, { clip: 'Sword_Regular_C', hit: 0.42, mult: 1.55, speed: 1.2, max: 0.7, lunge: 3, heavy: true }],
    dual: [{ clip: 'Sword_Regular_A', hit: 0.34, mult: 0.8, speed: 1.55, max: 0.4, lunge: 2 }, { clip: 'Melee_Hook', hit: 0.36, mult: 0.85, speed: 1.5, max: 0.42, lunge: 2, flip: true }, { clip: 'Sword_Regular_B', hit: 0.36, mult: 0.9, speed: 1.5, max: 0.42, lunge: 2 }, { clip: 'Sword_Regular_C', hit: 0.4, mult: 1.35, speed: 1.35, max: 0.6, lunge: 3, heavy: true }],
    great: [{ clip: 'Sword_Attack', hit: 0.42, mult: 1.6, speed: 1.1, max: 0.78, lunge: 2.4, ring: 2.2 }, { clip: 'Sword_Regular_C', hit: 0.45, mult: 2.05, speed: 1.0, max: 0.9, lunge: 3, heavy: true, ring: 3 }],
    magic: [{ clip: 'Spell_Simple_Shoot', hit: 0.3, mult: 1.05, speed: 1.35, max: 0.55, proj: 'orb' }, { clip: 'Spell_Simple_Shoot', hit: 0.3, mult: 1.05, speed: 1.45, max: 0.5, proj: 'orb' }, { clip: 'Spell_Simple_Shoot', hit: 0.3, mult: 1.5, speed: 1.2, max: 0.65, proj: 'orb', big: true }],
    ranged: [{ clip: 'Pistol_Shoot', hit: 0.22, mult: 0.95, speed: 1.25, max: 0.48, proj: 'arrow' }, { clip: 'Pistol_Shoot', hit: 0.22, mult: 0.95, speed: 1.35, max: 0.45, proj: 'arrow' }, { clip: 'Pistol_Shoot', hit: 0.22, mult: 1.4, speed: 1.1, max: 0.6, proj: 'arrow', big: true }]
  };
  const KEYMAP = { KeyJ: 'atk', KeyK: 'dodge', Space: 'dodge', ShiftLeft: 'dodge', KeyU: 's0', KeyI: 's1', KeyO: 's2', Digit1: 's0', Digit2: 's1', Digit3: 's2', KeyF: 'ult', Semicolon: 'ult' };

  /* ---------- สร้างนักสู้ ---------- */
  function makeFighter(spec, team) {
    const look = Models.normLook(spec.look);
    const forge = spec.forge != null ? spec.forge : 0;
    const hero = Models.buildHero(look, { forge, glitch: spec.glitch || 0, scale: spec.scale || 1, rim: spec.rim });
    S.scene.add(hero.root);
    const wp = hero.weapon, oh = hero.offhand, lvl = Math.max(1, spec.lvl || 1);
    const maxHp = Math.round((1300 + lvl * 32) * (spec.hpMul || 1));
    const atk = (34 + lvl * 1.7) * wp.atk * (1 + forge * Catalog.forge.atk) * (1 + (oh.atk || 0)) * (spec.atkMul || 1);
    const f = {
      id: spec.id || ('f' + Math.random().toString(36).slice(2, 7)), hero, team, name: spec.name || 'ฮีโร่', look, lvl, maxHp, hp: maxHp, lagHp: maxHp, atk, def: oh.def || 0, shield: !!oh.block,
      spd: wp.spd, range: wp.range * (spec.scale || 1), style: hero.style, pos: hero.root.position, yaw: team ? Math.PI : 0, kb: V(), intent: V(),
      state: 'idle', st: 0, combo: 0, comboT: 0, iframe: 0, armor: 0, cds: {}, ult: 0, buffs: {}, alive: true, flash: 0,
      skills: (spec.skills || []).map(id => Catalog.skills.find(s => s.id === id)).filter(Boolean).slice(0, 3),
      isPlayer: !!spec.isPlayer, ai: spec.ai || null, radius: 0.45 * (spec.scale || 1), scale: spec.scale || 1, spec, immortal: !!spec.immortal
    };
    const tr = Catalog.trails.find(t => t.id === look.trail) || Catalog.trails[0];
    f.color = tr.color;
    if (f.style !== 'magic' && f.style !== 'ranged') { const t = Vfx.trail(hero, tr.color); f.trail = t; Vfx.add({ update: () => f.disposed ? (t.dispose(), false) : t.update() }); }
    if (look.aura && look.aura !== 'none') { const a = Vfx.aura(hero, look.aura); if (a) Vfx.add({ update: (dt) => f.alive && !f.disposed && a.update(dt) }); }
    f.bubble = Vfx.bubble(hero.root, { r: 1.0, color: f.shield ? '#ffd34f' : '#38e8ff' }); f.bubble.set(0);
    hero.setExpr(null);
    S.fighters.push(f);
    return f;
  }

  const enemiesOf = (f) => S.fighters.filter(e => e.alive && e.team !== f.team);
  function target(f) {
    let best = null, bd = 1e9;
    enemiesOf(f).forEach(e => { const d = e.pos.distanceToSquared(f.pos); if (d < bd) { bd = d; best = e; } });
    return best;
  }
  const fwd = (f, out) => (out || V()).set(Math.sin(f.yaw), 0, Math.cos(f.yaw));
  const yawTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
  function faceTarget(f, maxD) { const t = target(f); if (t && t.pos.distanceTo(f.pos) < (maxD || 99)) f.yaw = yawTo(f.pos, t.pos); return t; }
  const chest = (f) => { const p = f.pos.clone(); p.y += 1.05 * f.scale; return p; };
  const canAct = (f) => f.alive && !S.over && !S.frozen && (f.state === 'idle' || f.state === 'move' || f.state === 'block');

  /* ---------- การกระทำ ---------- */
  function startAttack(f) {
    if (!canAct(f) && !(f.state === 'atk' && f.hitDone && f.st > f.hitAt + 0.08)) { if (f.state === 'atk') f.queued = true; return; }
    const seq = ATK[f.style] || ATK.blade;
    if (f.comboT <= 0) f.combo = 0;
    const a = seq[f.combo % seq.length];
    f.combo++; f.comboT = 1.0;
    faceTarget(f, a.proj ? 30 : 7);
    const sp = a.speed * f.spd;
    const dur = Models.clipDur(a.clip) / sp;
    f.state = 'atk'; f.st = 0; f.atkDef = a; f.atkL = Math.min(dur, a.max / f.spd); f.hitAt = Math.min(dur * a.hit, f.atkL * 0.7); f.hitDone = false; f.queued = false;
    f.hero.play(a.clip, { speed: sp, restart: true, fade: 0.06 });
    if (a.lunge) { const t = target(f); const d = t ? t.pos.distanceTo(f.pos) : 9; if (d > f.range * 0.7) f.kb.addScaledVector(fwd(f), Math.min(a.lunge, (d - f.range * 0.6) * 4)); }
    f.trail && f.trail.set(1);
    if (!a.proj && (f.isPlayer || target(f) === S.player)) Sfx.play('swing');
  }

  function doHit(f, a) {
    const t = target(f);
    if (a.proj) {
      const from = V(); (f.hero.tip || f.hero.sockets.r).getWorldPosition(from);
      const tg = t; const aim = tg ? () => chest(tg) : fwd(f).multiplyScalar(14).add(f.pos).setY(1);
      const fromC = from.clone();
      Vfx.shoot({
        from, to: aim, speed: a.proj === 'arrow' ? 26 : 17, color: f.color, size: a.big ? 0.26 : 0.17, kind: a.proj, homing: a.proj === 'orb' ? 3 : 0, hitR: 0.75 * (tg ? tg.scale : 1), maxT: 1.6,
        onHit: (p) => { if (!tg || !S || S.over) return; if (wallBlocks(fromC, p, f.team)) { Vfx.burst(p, { n: 14, color: '#ffd34f', speed: 4 }); return; } damage(f, tg, a.mult, { heavy: a.big, fromAtk: true, at: p }); Vfx.burst(p, { n: a.big ? 26 : 14, color: f.color, color2: '#ffffff', speed: 5 }); }
      });
      Vfx.burst(from, { n: 8, color: f.color, speed: 2.5, grav: 0 }); Sfx.play('shoot');
      return;
    }
    const yaw = f.yaw;
    Vfx.slash(f.pos, yaw, { radius: f.range * 0.85, width: 0.7 * f.scale, color: f.color, flip: a.flip, tilt: a.heavy ? 0.5 : 0.22, y: 1.0 * f.scale, arc: a.heavy ? 2.8 : 2.2 });
    if (a.ring) Vfx.ring(f.pos.clone().addScaledVector(fwd(f), 1.2), { color: f.color, radius: a.ring });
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
    if (!(canAct(f) || (f.state === 'atk' && f.hitDone))) return;
    const dir = f.intent.lengthSq() > 0.01 ? f.intent.clone().normalize() : fwd(f).negate();
    f.yaw = Math.atan2(dir.x, dir.z);
    f.state = 'dodge'; f.st = 0; f.dodgeDir = dir; f.iframe = 0.38; f.cds.dodge = 0.85;
    f.hero.play('Roll', { speed: 1.5, restart: true, fade: 0.05 });
    f.trail && f.trail.set(0);
    Vfx.burst(f.pos.clone().setY(0.2), { n: 10, color: f.color, speed: 2, flat: true, grav: 0 }); if (f.isPlayer) Sfx.play('dodge');
  }

  function setBlock(f, on) {
    if (on) {
      if (!canAct(f) || f.state === 'block') return;
      f.state = 'block'; f.st = 0;
      f.hero.play(f.shield ? 'Idle_Shield_Loop' : 'Sword_Block', { loop: f.shield, speed: 1.4, fade: 0.08 });
      f.bubble.set(f.shield ? 0.9 : 0.6);
    } else if (f.state === 'block') { f.state = 'idle'; f.bubble.set(0); }
  }

  /* ---------- ความเสียหาย ---------- */
  function damage(src, dst, mult, o) {
    o = o || {};
    if (!dst.alive || S.over) return 0;
    const at = o.at || chest(dst);
    if (dst.iframe > 0) { if (dst.isPlayer || src.isPlayer) Vfx.num(at, 'หลบได้!', 'info'); return 0; }
    if (dst.buffs.reflect > 0 && !o.reflected && src !== dst) {
      Vfx.num(at, 'สะท้อน!', 'info'); Vfx.burst(at, { n: 22, color: '#ffd34f', speed: 6 });
      const pw = (Catalog.skills.find(s => s.kind === 'reflect') || { power: 1.2 }).power;
      damage(dst, src, mult * pw, { reflected: true, heavy: true });
      return 0;
    }
    let crit = false;
    if (o.fromAtk && src.buffs.crit > 0) { crit = true; src.buffs.crit--; } else if (Math.random() < 0.08) crit = true;
    let dmg = src.atk * mult * (0.9 + Math.random() * 0.2) * (crit ? 1.8 : 1) * (1 - dst.def) * (src.buffs.atkUp > 0 ? 1.25 : 1);
    let blocked = false;
    if (dst.state === 'block') {
      tmp.subVectors(src.pos, dst.pos).setY(0).normalize();
      if (tmp.dot(fwd(dst, tmp2)) > -0.2) {
        if (o.heavy && !dst.shield) { dmg *= 0.55; guardBreak(dst); }
        else { dmg *= dst.shield ? 0.15 : 0.3; blocked = true; }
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
    Vfx.burst(at, { n: crit ? 30 : 16, color: blocked ? '#ffd34f' : src.color, color2: '#ffffff', speed: crit ? 7 : 5, size: 0.24 });
    if (src.isPlayer || dst.isPlayer) { Sfx.play(blocked ? 'block' : crit ? 'crit' : 'hit'); Engine.hitstop(crit || o.heavy ? 0.09 : 0.045); S.shake = Math.max(S.shake, crit || o.heavy ? 0.22 : 0.1); if (crit) Engine.kick(0.012); }
    if (dst.isPlayer && dmg > dst.maxHp * 0.06) Engine.flash('#ff2e63', 0.18);
    tmp.subVectors(dst.pos, src.pos).setY(0); if (tmp.lengthSq() < 1e-4) tmp.set(0, 0, 1); tmp.normalize();
    if (!blocked) {
      dst.kb.addScaledVector(tmp, o.heavy ? 7 : 2.4);
      if (dst.armor <= 0 && dst.state !== 'ult' && dst.state !== 'skill') hitReact(dst, o.heavy);
      dst.hero.setExpr(o.heavy ? 'Surprised' : 'Angry', 0.8); dst.exprT = 0.6;
    } else dst.kb.addScaledVector(tmp, 1.2);
    S.dealt[src.team] = (S.dealt[src.team] || 0) + dmg;
    if (dst.hp <= 0) die(dst, src);
    return dmg;
  }
  function hitReact(f, heavy) {
    f.state = 'hit'; f.st = 0; f.hitL = heavy ? 0.62 : 0.32; f.trail && f.trail.set(0); f.bubble.set(0);
    f.hero.play(heavy ? 'Hit_Knockback' : (Math.random() < 0.5 ? 'Hit_Chest' : 'Hit_Head'), { speed: heavy ? 1.3 : 1.6, restart: true, fade: 0.05 });
  }
  function guardBreak(f) {
    f.state = 'hit'; f.st = 0; f.hitL = 0.8; f.bubble.set(0);
    f.hero.play(f.shield ? 'Idle_Shield_Break' : 'Hit_Knockback', { speed: 1.2, restart: true });
    Vfx.num(chest(f), 'การ์ดแตก!', 'info');
  }
  function heal(f, amt) {
    amt = Math.round(amt); f.hp = Math.min(f.maxHp, f.hp + amt);
    Vfx.num(chest(f), '+' + amt, 'heal'); Sfx.play('heal'); Vfx.pillar(f.pos, { color: '#6dff8e', h: 4, r: 0.8, dur: 0.9 });
  }
  function die(f, by) {
    f.alive = false; f.state = 'dead'; f.st = 0; f.trail && f.trail.set(0); f.bubble.set(0);
    f.hero.play('Death01', { speed: 1, restart: true, fade: 0.08 }); Sfx.play('ko'); f.hero.setExpr('Sorrow', 0.9);
    Vfx.burst(chest(f), { n: 40, color: f.spec.glitch ? '#ff2e63' : by.color, color2: '#ffffff', speed: 7 });
    if (by && by.isPlayer) { Engine.slowmo(0.25); setTimeout(() => S && !S.over && Engine.slowmo(1), 450); }
    S.mode.onDeath && S.mode.onDeath(f, by);
  }

  /* ---------- สกิล ---------- */
  function useSkill(f, i) {
    const sk = f.skills[i]; if (!sk || (f.cds[sk.id] || 0) > 0 || !canAct(f)) return false;
    f.cds[sk.id] = sk.cd;
    const fn = SK[sk.kind]; if (!fn) return false;
    f.bubble.set(0);
    if (f.isPlayer) Vfx.num(chest(f).add(UP), sk.th, 'info'); Sfx.play('skill');
    fn(f, sk);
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
        f.pos.addScaledVector(dir, Math.max(0, d - 1.0)); f.pos.addScaledVector(V().set(dir.z, 0, -dir.x), (k - 1) * 0.6);
        Vfx.slash(f.pos, f.yaw, { radius: 1.6, color: f.color, flip: k % 2 === 1, tilt: 0.1 + k * 0.3 });
        if (t.pos.distanceTo(f.pos) < 2.2 + t.radius) damage(f, t, sk.power * 2, { fromAtk: false });
      });
    },
    reflect(f, sk) { lock(f, 'Shield_OneShot', 0.4, { speed: 1.5 }); f.buffs.reflect = 3; f.bubble.set(1); Vfx.ring(f.pos, { color: '#ffd34f', radius: 1.6 }); },
    turret(f, sk) {
      lock(f, 'Interact', 0.5, { speed: 1.6 });
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 0.5, 6), new THREE.MeshStandardMaterial({ color: 0x1a2040, metalness: 0.7, roughness: 0.35 })); base.position.y = 0.25;
      const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), Mats.glow('#ffab2e', 3)); head.position.y = 0.85;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 6, 28), Mats.glow('#38e8ff', 2.5)); ring.position.y = 0.85; ring.rotation.x = Math.PI / 2;
      g.add(base, head, ring); g.position.copy(f.pos).addScaledVector(V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)), 1.3);
      S.scene.add(g); Vfx.pillar(g.position, { color: '#ffab2e', h: 3, r: 0.5, dur: 0.6 });
      let life = 7, cd = 0.4;
      S.props.push({
        update(dt) {
          life -= dt; cd -= dt; head.rotation.y += dt * 4; ring.rotation.z += dt * 3; head.position.y = 0.85 + Math.sin(life * 5) * 0.05;
          if (cd <= 0) {
            cd = 0.7; const t = target({ pos: g.position, team: f.team });
            if (t && t.pos.distanceTo(g.position) < 14) { const from = g.position.clone().setY(0.9); Vfx.shoot({ from, to: () => chest(t), speed: 18, color: '#ffab2e', size: 0.12, homing: 2, onHit: (p) => { if (!wallBlocks(from, p, f.team)) damage(f, t, sk.power * 2, {}); } }); }
          }
          if (life <= 0 || S.over) { S.scene.remove(g); g.traverse(o => { o.geometry && o.geometry.dispose(); }); return false; }
          return true;
        }
      });
    },
    wall(f, sk) {
      lock(f, 'Shield_OneShot', 0.45, { speed: 1.4 });
      const t = faceTarget(f);
      const g = new THREE.Mesh(new THREE.BoxGeometry(3, 2.2, 0.08), Mats.glow('#ffab2e', 0.28, { side: THREE.DoubleSide }));
      const edge = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.05, 0.2), Mats.glow('#ffd34f', 3)); edge.position.y = 1.1; g.add(edge);
      g.position.copy(f.pos).addScaledVector(fwd(f), 1.7); g.position.y = 1.1; g.rotation.y = f.yaw;
      S.scene.add(g); g.updateMatrixWorld();
      const w = { mesh: g, team: f.team, life: 5, inv: new THREE.Matrix4().copy(g.matrixWorld).invert() };
      S.walls.push(w);
      if (t) { tmp.copy(t.pos).applyMatrix4(w.inv); if (Math.abs(tmp.x) < 1.6 && Math.abs(tmp.z) < 0.8) t.kb.addScaledVector(fwd(f), 9); }
      S.props.push({ update(dt) { w.life -= dt; g.material.opacity = Math.min(1, w.life * 2); edge.material.opacity = g.material.opacity; if (w.life <= 0 || S.over) { S.scene.remove(g); g.geometry.dispose(); S.walls.splice(S.walls.indexOf(w), 1); return false; } return true; } });
    },
    ring(f, sk) {
      lock(f, 'Spell_Simple_Enter', 0.45, { speed: 1.5 });
      const g = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.06, 8, 64), Mats.glow('#ff5a2e', 3)); g.rotation.x = Math.PI / 2; g.position.y = 0.15;
      f.hero.root.add(g);
      let life = 4.2, tick = 0;
      S.props.push({
        update(dt) {
          life -= dt; tick -= dt; g.rotation.z += dt * 2; g.scale.setScalar(1 + Math.sin(life * 12) * 0.03);
          for (let k = 0; k < 3; k++) { const a = Math.random() * 6.283; Vfx.spark(V().set(f.pos.x + Math.cos(a) * 2.6, 0.2, f.pos.z + Math.sin(a) * 2.6), { x: 0, y: 2 + Math.random() * 2, z: 0 }, Math.random() < 0.5 ? '#ff5a2e' : '#ffd34f', 0.22, 0.5, -1, 1); }
          if (tick <= 0) { tick = 0.5; enemiesOf(f).forEach(e => { if (e.pos.distanceTo(f.pos) < 2.6 + e.radius) damage(f, e, sk.power * 2, {}); }); }
          if (life <= 0 || !f.alive || S.over) { f.hero.root.remove(g); g.geometry.dispose(); return false; }
          return true;
        }
      });
    },
    homing(f, sk) {
      lock(f, 'Spell_Simple_Shoot', 0.6, { speed: 1.3 });
      const t = faceTarget(f); if (!t) return;
      for (let k = 0; k < 6; k++) later(0.12 + k * 0.08, () => {
        if (!t.alive) return;
        const from = chest(f).addScaledVector(V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)), (k % 2 ? 1 : -1) * (0.5 + k * 0.1)); from.y += 0.4;
        Vfx.shoot({ from, to: () => chest(t), speed: 13, color: '#6dff8e', size: 0.13, homing: 5, arc: 6, maxT: 2.5, onHit: (p) => { if (!wallBlocks(from, p, f.team)) { damage(f, t, sk.power * 2, {}); Vfx.burst(p, { n: 10, color: '#6dff8e' }); } } });
      });
    },
    beam(f, sk) {
      lock(f, 'Spell_Simple_Shoot', 0.7, { speed: 1.0 });
      faceTarget(f);
      later(0.22, () => {
        const L = 14, g = new THREE.CylinderGeometry(0.16, 0.16, L, 12, 1, true); g.rotateX(Math.PI / 2); g.translate(0, 0, L / 2);
        const core = new THREE.Mesh(g, Mats.glow('#ffffff', 4)); const halo = new THREE.Mesh(g, Mats.glow('#ff4fb8', 1.6)); halo.scale.set(3.2, 3.2, 1);
        const grp = new THREE.Group(); grp.add(core, halo); grp.position.copy(chest(f)); grp.rotation.y = f.yaw; S.scene.add(grp);
        S.shake = 0.18;
        const fw = fwd(f);
        enemiesOf(f).forEach(e => { tmp.subVectors(e.pos, f.pos).setY(0); const along = tmp.dot(fw); if (along < 0 || along > L) return; const side = tmp.addScaledVector(fw, -along).length(); if (side < 1.0 + e.radius) damage(f, e, sk.power * 2, { heavy: true }); });
        let life = 0.4;
        S.props.push({ update(dt) { life -= dt; grp.scale.set(Math.max(0.01, life / 0.4), Math.max(0.01, life / 0.4), 1); if (life <= 0) { S.scene.remove(grp); g.dispose(); return false; } return true; } });
      });
    },
    crit3(f, sk) { lock(f, 'Yes', 0.45, { speed: 1.6 }); f.buffs.crit = 3; Vfx.pillar(f.pos, { color: '#ff4fb8', h: 5, r: 0.7 }); Vfx.burst(chest(f), { n: 24, color: '#ff4fb8', color2: '#ffd34f', speed: 4, up: 2 }); },
    nova(f, sk) {
      lock(f, 'Spell_Simple_Exit', 0.5, { speed: 1.4 });
      later(0.15, () => {
        Vfx.ring(f.pos, { color: '#a77bff', radius: 4.5, dur: 0.45, k: 4 }); Vfx.ring(f.pos, { color: '#ffffff', radius: 3.2, dur: 0.35 });
        Vfx.burst(chest(f), { n: 50, color: '#a77bff', color2: '#5ef2d6', speed: 9, flat: true, grav: 0 });
        S.shake = 0.25; Engine.flash('#a77bff', 0.15); Sfx.play('boom');
        enemiesOf(f).forEach(e => { if (e.pos.distanceTo(f.pos) < 4.2 + e.radius) { damage(f, e, sk.power * 2, { heavy: true }); tmp.subVectors(e.pos, f.pos).setY(0).normalize(); e.kb.addScaledVector(tmp, 10); } });
      });
    },
    heal(f, sk) { lock(f, 'Spell_Simple_Idle_Loop', 0.55); heal(f, f.maxHp * sk.power); }
  };

  /* ---------- ท่าไม้ตาย ---------- */
  function useUlt(f) {
    if (f.ult < 100 || !canAct(f)) return false;
    const t = faceTarget(f); if (!t) return false;
    f.ult = 0; f.state = 'ult'; f.st = 0; f.armor = 99; f.iframe = 0; f.bubble.set(0);
    const u = Catalog.ults[f.style] || Catalog.ults.blade;
    if (f.isPlayer || S.mode.id === 'raid') Vfx.cutin(u.th, u.desc, f.color);
    Engine.slowmo(0.35); Engine.flash(f.color, 0.22); Sfx.play('ult');
    f.hero.setExpr('Joy', 0.7); f.exprT = 1.5;
    const end = (L) => later(L, () => { if (f.state === 'ult') { f.state = 'idle'; f.armor = 0; } if (S && !S.over) Engine.slowmo(1); });
    const ultDmg = (e, m, heavy) => { if (S.mode.ultHit) S.mode.ultHit(f, e, m); else damage(f, e, m, { heavy }); };
    const style = f.style;
    if (style === 'blade') {
      f.hero.play('NinjaJump_Start', { speed: 1.2, restart: true });
      later(0.18, () => { f.hero.play('NinjaJump_Idle_Loop', { loop: true }); f.leap = { from: f.pos.clone(), to: t.pos.clone().addScaledVector(tmp.subVectors(f.pos, t.pos).setY(0).normalize(), 0.9 * t.scale), t: 0, L: 0.35, h: 3.2 }; });
      later(0.56, () => { f.hero.play('Sword_Regular_C', { speed: 1.4, restart: true }); });
      later(0.68, () => { Vfx.ring(f.pos, { color: f.color, radius: 5, k: 4 }); Vfx.ring(f.pos, { color: '#ffffff', radius: 3, dur: 0.35 }); Vfx.burst(f.pos.clone().setY(0.3), { n: 60, color: f.color, color2: '#ffffff', speed: 10, up: 3 }); Vfx.pillar(f.pos, { color: f.color, h: 7, r: 1.2 }); S.shake = 0.45; Engine.flash('#ffffff', 0.3); Sfx.play('boom'); if (t.alive && t.pos.distanceTo(f.pos) < 3.5 + t.radius) ultDmg(t, 4.2, true); });
      end(1.3);
    } else if (style === 'great') {
      f.hero.play('Sword_Attack', { speed: 0.8, restart: true });
      later(0.15, () => Vfx.pillar(f.pos, { color: f.color, h: 5, r: 1 }));
      later(0.62, () => {
        S.shake = 0.5; Engine.flash('#ffd34f', 0.25); Sfx.play('boom');
        for (let k = 0; k < 3; k++) later(k * 0.12, () => Vfx.ring(f.pos, { color: k === 1 ? '#ffffff' : f.color, radius: 3 + k * 2, k: 4 }));
        for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283; const p = f.pos.clone().add(V().set(Math.cos(a) * 2.5, 0.1, Math.sin(a) * 2.5)); Vfx.burst(p, { n: 6, color: '#ffab2e', color2: f.color, speed: 5, up: 5 }); }
        enemiesOf(f).forEach(e => { if (e.pos.distanceTo(f.pos) < 6 + e.radius) { ultDmg(e, 3.8, true); e.launch = { t: 0, L: 0.8, h: 2.4 }; } });
      });
      end(1.4);
    } else if (style === 'magic') {
      f.hero.play('Spell_Simple_Enter', { speed: 1, restart: true });
      later(0.3, () => f.hero.play('Spell_Simple_Idle_Loop', { loop: true }));
      for (let k = 0; k < 5; k++) later(0.35 + k * 0.17, () => {
        const ang = Math.random() * 6.283, r = Math.random() * 1.6;
        const to = t.pos.clone().add(V().set(Math.cos(ang) * r, 0.05, Math.sin(ang) * r));
        const from = to.clone().add(V().set(-3 + Math.random() * 6, 14, -3));
        Vfx.shoot({ from, to, speed: 30, color: k % 2 ? '#a77bff' : f.color, size: 0.5, ground: true, hitR: 0.6, maxT: 2,
          onHit: (p) => { Sfx.play('boom'); Vfx.ring(p, { color: f.color, radius: 2.8, k: 3.5 }); Vfx.burst(p.setY(0.3), { n: 30, color: f.color, color2: '#ffffff', speed: 8, up: 3 }); S.shake = 0.3; if (t.alive && t.pos.distanceTo(p) < 2.3 + t.radius) ultDmg(t, 1.0, k === 4); } });
      });
      end(1.6);
    } else if (style === 'ranged') {
      f.hero.play('Pistol_Aim_Neutral', { speed: 1, restart: true });
      later(0.15, () => { const from = chest(f); from.y += 1; Vfx.shoot({ from, to: from.clone().setY(20), speed: 40, color: f.color, size: 0.3, maxT: 0.5 }); });
      for (let k = 0; k < 16; k++) later(0.45 + k * 0.06, () => {
        const ang = Math.random() * 6.283, r = Math.random() * 2.2;
        const to = t.pos.clone().add(V().set(Math.cos(ang) * r, 0.05, Math.sin(ang) * r));
        Vfx.shoot({ from: to.clone().add(V().set(0.8, 12, 0.5)), to, speed: 34, color: f.color, kind: 'arrow', ground: true, hitR: 0.4, maxT: 1.5,
          onHit: (p) => { Vfx.burst(p.setY(0.2), { n: 8, color: f.color, speed: 4, up: 2 }); if (t.alive && t.pos.distanceTo(p) < 1.3 + t.radius) ultDmg(t, 0.34, k === 15); } });
      });
      end(1.7);
    } else { // dual: Phantom Dance
      f.hero.setFade(0.35);
      for (let k = 0; k < 6; k++) later(0.1 + k * 0.16, () => {
        if (!t.alive) return;
        const a = k / 6 * 6.283 + Math.random() * 0.5;
        f.pos.copy(t.pos).add(V().set(Math.cos(a) * 1.3 * t.scale, 0, Math.sin(a) * 1.3 * t.scale)); f.yaw = yawTo(f.pos, t.pos);
        f.hero.play(k % 2 ? 'Sword_Regular_B' : 'Melee_Hook', { speed: 2.2, restart: true, fade: 0.02 });
        Vfx.slash(f.pos, f.yaw, { radius: 1.7, color: k % 2 ? '#ffffff' : f.color, flip: k % 2 === 1, tilt: Math.random() * 1.2 - 0.3, k: 4 });
        Vfx.burst(chest(t), { n: 14, color: f.color, speed: 6 });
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
  function aiTick(f, dt) {
    const ai = f.ai, t = target(f);
    f.intent.set(0, 0, 0);
    if (!t || !canAct(f) && f.state !== 'atk') return;
    ai.t = (ai.t || 0) - dt;
    const d = t.pos.distanceTo(f.pos);
    const ranged = f.style === 'magic' || f.style === 'ranged';
    const want = ai.want || (ranged ? 6.5 : f.range * 0.8 + t.radius);
    // ตอบสนองการโจมตีของคู่ต่อสู้
    if (t.state === 'atk' && !t.hitDone && d < t.range + 1.2 && !ai.reacted) {
      ai.reacted = true;
      const r = Math.random();
      if (r < ai.skill * 0.45) dodge(f);
      else if (r < ai.skill * 0.75 && !ranged) { setBlock(f, true); ai.blockT = 0.5 + Math.random() * 0.4; }
    }
    if (t.state !== 'atk') ai.reacted = false;
    if (f.state === 'block') { ai.blockT -= dt; if (ai.blockT <= 0) setBlock(f, false); return; }
    // คริสตัลคำถาม
    if (S.crystal && ai.goCrystal) { tmp.subVectors(S.crystal.pos, f.pos).setY(0); if (tmp.length() > 0.5) { f.intent.copy(tmp.normalize()); return; } }
    ai.atkCd = (ai.atkCd || 0) - dt;
    if (ai.t > 0) { if (ai.move) f.intent.copy(ai.move); return; }
    ai.t = 0.25 + (1 - ai.skill) * 0.4 + Math.random() * 0.2;
    ai.move = null;
    if (f.ult >= 100 && d < (ranged ? 12 : 4)) { useUlt(f); return; }
    if (f.skills.length && Math.random() < 0.08 + ai.skill * 0.14) {
      const i = Math.floor(Math.random() * f.skills.length), sk = f.skills[i];
      const okRange = sk.kind === 'heal' ? f.hp < f.maxHp * 0.6 : (['ring', 'nova', 'dash3'].includes(sk.kind) ? d < 4 : d < 12);
      if (okRange && useSkill(f, i)) return;
    }
    if (S.crystal && Math.random() < 0.25 + ai.skill * 0.25) { ai.goCrystal = true; return; }
    if (d > want + 0.4) { ai.move = tmp.subVectors(t.pos, f.pos).setY(0).normalize().clone(); if (Math.random() < 0.3) ai.move.add(V().set(ai.move.z, 0, -ai.move.x).multiplyScalar(Math.random() < 0.5 ? 0.6 : -0.6)).normalize(); }
    else if (ranged && d < want - 2.5) { ai.move = tmp.subVectors(f.pos, t.pos).setY(0).normalize().clone(); if (Math.random() < 0.4) startAttack(f); }
    else if (ai.atkCd <= 0 && Math.random() < 0.35 + ai.skill * 0.35) { startAttack(f); ai.chain = Math.random() < ai.skill * 0.6 ? 1 + (Math.random() < ai.skill ? 1 : 0) : 0; ai.atkCd = 0.9 - ai.skill * 0.45 + Math.random() * 0.4; }
    else if (ai.atkCd > 0 && d < want + 0.4) ai.move = V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)).multiplyScalar(Math.random() < 0.5 ? 0.7 : -0.7);
    else ai.move = V().set(Math.cos(f.yaw), 0, -Math.sin(f.yaw)).multiplyScalar(Math.random() < 0.5 ? 1 : -1);
    if (ai.move) f.intent.copy(ai.move);
  }

  /* ---------- อัปเดตนักสู้ ---------- */
  function updFighter(f, dt) {
    const h = f.hero;
    f.st += dt; f.comboT -= dt; f.iframe -= dt; f.armor -= dt;
    Object.keys(f.cds).forEach(k => f.cds[k] -= dt);
    ['reflect', 'atkUp'].forEach(k => { if (f.buffs[k] > 0) { f.buffs[k] -= dt; if (k === 'reflect' && f.buffs[k] <= 0 && f.state !== 'block') f.bubble.set(0); } });
    if (f.flash > 0) { f.flash = Math.max(0, f.flash - dt * 8); h.setHit(f.flash * 0.32); }
    if (f.exprT > 0) { f.exprT -= dt; if (f.exprT <= 0) h.setExpr(null); }
    f.lagHp += (f.hp - f.lagHp) * Math.min(1, dt * 2.5);
    if (f.alive && f.ai && !S.frozen) aiTick(f, dt);
    const moveSpd = 4.4 * (f.spd > 1.1 ? 1.06 : 1) * (f.scale > 1.5 ? 0.6 : 1);
    switch (f.state) {
      case 'idle': case 'move': {
        if (f.intent.lengthSq() > 0.01) {
          const m = Math.min(1, f.intent.length());
          f.pos.addScaledVector(tmp.copy(f.intent).normalize(), moveSpd * m * dt);
          const ty = Math.atan2(f.intent.x, f.intent.z); f.yaw = turn(f.yaw, ty, dt * 14);
          if (f.state !== 'move') { f.state = 'move'; } h.play('Jog_Fwd_Loop', { loop: true, speed: 0.9 + m * 0.35, fade: 0.12 });
        } else if (f.state !== 'idle' || !h.curName || h.curName === 'Jog_Fwd_Loop') { f.state = 'idle'; h.play(Models.idleFor(f.style), { loop: true, fade: 0.18 }); }
        break;
      }
      case 'atk':
        if (!f.hitDone && f.st >= f.hitAt) { f.hitDone = true; doHit(f, f.atkDef); }
        if (f.st >= f.atkL) { f.trail && f.trail.set(0); f.state = 'idle'; if (f.queued || (f.ai && f.ai.chain > 0)) { if (f.ai) f.ai.chain--; startAttack(f); } }
        break;
      case 'dodge': {
        const k = f.st / 0.5; f.pos.addScaledVector(f.dodgeDir, (1 - k) * 13 * dt);
        if (f.st > 0.5) { f.state = 'idle'; }
        break;
      }
      case 'block': f.yaw = turn(f.yaw, (target(f) ? yawTo(f.pos, target(f).pos) : f.yaw), dt * 10); break;
      case 'hit': if (f.st > f.hitL) f.state = 'idle'; break;
      case 'skill': if (f.st > f.lockL) { f.state = 'idle'; f.armor = 0; } break;
      case 'ult': break;
      case 'dead':
        if (f.spec.glitch && f.st > 1.4 && !f.gone) { f.gone = true; let a = 1; S.props.push({ update(dt) { a -= dt * 2; h.setFade(Math.max(0, a)); if (a <= 0) { removeFighter(f); return false; } return true; } }); }
        break;
    }
    // กระโดดฟัน / ลอยตัว
    if (f.leap) { const L = f.leap; L.t += dt; const k = Math.min(1, L.t / L.L); f.pos.lerpVectors(L.from, L.to, k); f.pos.y = Math.sin(k * Math.PI) * L.h; if (k >= 1) { f.pos.y = 0; f.leap = null; } }
    if (f.launch) { const L = f.launch; L.t += dt; const k = Math.min(1, L.t / L.L); f.pos.y = Math.sin(k * Math.PI) * L.h; if (k >= 1) { f.pos.y = 0; f.launch = null; } }
    // แรงกระเด็น
    if (f.kb.lengthSq() > 1e-4) { f.pos.addScaledVector(f.kb, dt); f.kb.multiplyScalar(Math.exp(-dt * 8)); }
    // ขอบสนาม
    const R = S.R - 1.0, r = Math.hypot(f.pos.x, f.pos.z);
    if (r > R) { f.pos.x *= R / r; f.pos.z *= R / r; }
    // กำแพงดันคู่ต่อสู้
    S.walls.forEach(w => { if (w.team === f.team) return; tmp.copy(f.pos).applyMatrix4(w.inv); if (Math.abs(tmp.x) < 1.6 && Math.abs(tmp.z) < 0.55) { const s = tmp.z >= 0 ? 1 : -1; tmp.z = 0.56 * s; tmp.y = 0; f.pos.copy(tmp.applyMatrix4(w.mesh.matrixWorld)).setY(f.pos.y); } });
    h.root.rotation.y = f.yaw;
    h.update(dt);
  }
  function turn(a, b, k) { let d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return a + d * Math.min(1, k); }
  function separate() {
    const L = S.fighters;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j]; if (!a.alive || !b.alive) continue;
      tmp.subVectors(b.pos, a.pos).setY(0); const d = tmp.length(), m = a.radius + b.radius + 0.2;
      if (d < m && d > 1e-4) { tmp.multiplyScalar((m - d) / d * 0.5); a.pos.sub(tmp); b.pos.add(tmp); }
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
    S.crystal = { g, pos: pos.clone(), t: 0 }; Sfx.play('crystal');
    if (S.hud) S.hud.crystalHint(true);
  }
  function updCrystal(dt) {
    const c = S.crystal; if (!c) return;
    c.t += dt; c.g.rotation.y += dt * 2; c.g.position.y = 1.1 + Math.sin(c.t * 3) * 0.12;
    if (Math.random() < 0.4) Vfx.spark(c.g.position, { x: (Math.random() - 0.5) * 1.2, y: Math.random() * 1.5, z: (Math.random() - 0.5) * 1.2 }, '#5ef2d6', 0.15, 0.6, 0, 1);
    for (const f of S.fighters) {
      if (!f.alive || f.pos.distanceTo(c.pos) > 1.1 + f.radius) continue;
      takeCrystal(f); break;
    }
  }
  function takeCrystal(f) {
    const c = S.crystal; S.crystal = null; S.nextCrystal = S.mode.crystalEvery || 16;
    S.scene.remove(c.g); c.g.traverse(o => o.geometry && o.geometry.dispose());
    Vfx.burst(c.pos.clone().setY(1.1), { n: 30, color: '#5ef2d6', color2: '#ffffff', speed: 6 });
    S.fighters.forEach(x => { if (x.ai) x.ai.goCrystal = false; });
    if (S.hud) S.hud.crystalHint(false);
    if (f.isPlayer) askQuiz(f, 'คริสตัลคำถาม');
    else if (f.ai) { // บอทตอบ: โอกาสถูกตามฝีมือ
      const ok = Math.random() < 0.45 + f.ai.skill * 0.35;
      Vfx.num(chest(f).add(UP), ok ? 'คู่แข่งตอบถูก!' : 'คู่แข่งตอบผิด', 'info');
      if (ok) reward(f);
    }
  }
  function reward(f) {
    f.ult = Math.min(100, f.ult + 45); f.buffs.atkUp = 8; heal(f, f.maxHp * 0.06);
    Vfx.pillar(f.pos, { color: '#ffd34f', h: 6, r: 0.9 });
  }
  async function askQuiz(f, tag) {
    S.frozen = true; S.quizOpen = true;
    f.intent.set(0, 0, 0); S.fighters.forEach(x => { if (x.state === 'block') setBlock(x, false); });
    const r = await Quiz.ask({ tag, time: S.mode.quizTime || 20, slow: 0.03 });
    if (!S) return;
    S.frozen = false; S.quizOpen = false; Engine.slowmo(1);
    if (r.right) { reward(f); Vfx.banner('ชาร์จพลัง!', 'go'); }
    S.mode.onQuiz && S.mode.onQuiz(r.right, f);
    return r.right;
  }

  /* ---------- HUD + ปุ่มควบคุม ---------- */
  function buildHud(o) {
    const ui = document.getElementById('ui');
    const el = document.createElement('div'); el.className = 'battle-ui';
    const me = S.player, sk = me.skills;
    const kcap = ['U', 'I', 'O'];
    el.innerHTML = `<div class="bhud">
        <div class="hpbox"><div class="nm">${Vfx.esc(me.name)} <small class="lv">Lv.${me.lvl}</small></div><div class="hp"><i class="lag"></i><i class="cur"></i></div><div class="ult"><i></i></div><div class="bf"></div></div>
        <div class="timer">--</div>
        <div class="hpbox r"><div class="nm"><span class="rn"></span></div><div class="hp"><i class="lag"></i><i class="cur"></i></div><div class="ult"><i></i></div><div class="rsub"></div></div>
      </div>
      <button class="icon-btn quit" title="ออก">✕</button>
      <div class="crys-hint">💎 คริสตัลคำถามโผล่แล้ว เดินไปแตะเพื่อตอบ</div>
      <div class="joy"><i></i></div>
      <div class="ctl">
        <button class="atk">โจมตี</button><button class="dg">หลบ</button><button class="bl">ป้องกัน</button>
        ${[0, 1, 2].map(i => `<button class="s${i + 1}" ${sk[i] ? '' : 'disabled'}>${sk[i] ? Vfx.esc(sk[i].th) : '–'}<span class="cd"></span></button>`).join('')}
        <button class="ul">ท่าไม้ตาย<span class="cd"></span></button>
      </div>
      <div class="keys-hint">WASD เดิน · J โจมตี · K หลบ · ค้าง L ป้องกัน<br>${sk.map((s, i) => kcap[i] + ' ' + Vfx.esc(s.th)).join(' · ') || 'ยังไม่มีสกิล'} · F ท่าไม้ตาย</div>`;
    ui.appendChild(el);
    const $ = (s) => el.querySelector(s);
    const L = $('.hpbox .hp .lag'), C = $('.hpbox .hp .cur'), U = $('.hpbox .ult i'), UB = $('.hpbox .ult');
    const RL = $('.hpbox.r .hp .lag'), RC = $('.hpbox.r .hp .cur'), RU = $('.hpbox.r .ult i'), RN = $('.hpbox.r .rn'), RS = $('.hpbox.r .rsub');
    const T = $('.timer'), BF = $('.bf');
    const sBtns = [$('.s1'), $('.s2'), $('.s3')], ulB = $('.ul');
    const tap = (btn, fn) => btn.addEventListener('pointerdown', (e) => { e.preventDefault(); fn(); });
    tap($('.atk'), () => S.input.press.atk = 1);
    tap($('.dg'), () => S.input.press.dodge = 1);
    $('.bl').addEventListener('pointerdown', (e) => { e.preventDefault(); S.input.blockTouch = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('.bl').addEventListener(ev, () => S.input.blockTouch = false));
    sBtns.forEach((b, i) => tap(b, () => S.input.press['s' + i] = 1));
    tap(ulB, () => S.input.press.ult = 1);
    $('.quit').onclick = () => o.onQuit && o.onQuit();
    // จอยสติ๊ก
    const joy = $('.joy'), knob = joy.querySelector('i'); let jid = null, jc = { x: 0, y: 0 };
    joy.addEventListener('pointerdown', (e) => { jid = e.pointerId; joy.setPointerCapture(jid); const r = joy.getBoundingClientRect(); jc = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; jm(e); });
    const jm = (e) => { if (e.pointerId !== jid) return; let dx = e.clientX - jc.x, dy = e.clientY - jc.y; const m = Math.hypot(dx, dy), R = 56; if (m > R) { dx *= R / m; dy *= R / m; } knob.style.transform = `translate(${dx}px, ${dy}px)`; S.input.joy = { x: dx / R, y: -dy / R }; };
    joy.addEventListener('pointermove', jm);
    const jend = (e) => { if (e.pointerId !== jid) return; jid = null; knob.style.transform = ''; S.input.joy = { x: 0, y: 0 }; };
    joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend);
    if (!matchMedia('(hover: none)').matches && !('ontouchstart' in window)) joy.style.display = 'none';
    return {
      el,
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
        ulB.querySelector('.cd').style.setProperty('--p', (100 - me.ult) + '%'); ulB.classList.toggle('ready', me.ult >= 100);
        const bf = []; if (me.buffs.atkUp > 0) bf.push('พลังโจมตี +25%'); if (me.buffs.crit > 0) bf.push('คริติคอล ×' + me.buffs.crit); if (me.buffs.reflect > 0) bf.push('สะท้อน');
        const s = bf.join(' · '); if (BF.textContent !== s) BF.textContent = s;
      }
    };
  }

  /* ---------- คีย์บอร์ด ---------- */
  const keys = {};
  function onKey(e) {
    if (!S || S.quizOpen) return;
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const down = e.type === 'keydown';
    keys[e.code] = down;
    if (down && !e.repeat && KEYMAP[e.code]) { S.input.press[KEYMAP[e.code]] = 1; e.preventDefault(); }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  }

  function playerInput(dt) {
    const f = S.player, I = S.input;
    let x = I.joy.x, y = I.joy.y;
    if (keys.KeyW || keys.ArrowUp) y += 1; if (keys.KeyS || keys.ArrowDown) y -= 1;
    if (keys.KeyA || keys.ArrowLeft) x -= 1; if (keys.KeyD || keys.ArrowRight) x += 1;
    const m = Math.min(1, Math.hypot(x, y));
    const a = S.camYaw; const fx = -Math.sin(a), fz = -Math.cos(a), rx = Math.cos(a), rz = -Math.sin(a);
    f.intent.set(fx * y + rx * x, 0, fz * y + rz * x); if (f.intent.lengthSq() > 1) f.intent.normalize();
    if (m < 0.12) f.intent.set(0, 0, 0);
    if (S.frozen) { f.intent.set(0, 0, 0); I.press = {}; return; }
    const blk = keys.KeyL || I.blockTouch;
    setBlock(f, !!blk && f.state !== 'atk');
    if (I.press.atk) startAttack(f);
    if (I.press.dodge) dodge(f);
    for (let i = 0; i < 3; i++) if (I.press['s' + i]) useSkill(f, i);
    if (I.press.ult) useUlt(f);
    I.press = {};
  }

  /* ---------- กล้อง ---------- */
  function camUpdate(dt, raw) {
    const p = S.player, t = S.mode.camTarget ? S.mode.camTarget() : target(p);
    const cam = S.cam;
    if (t) { const want = Math.atan2(p.pos.x - t.pos.x, p.pos.z - t.pos.z); if (t.pos.distanceTo(p.pos) > 1.2) S.camYaw = turn(S.camYaw, want, raw * 1.6); }
    /* มือถือแนวตั้ง: ถอยกล้องออกและยกสูงขึ้น ให้เห็นทั้งสองฝ่าย และดันฉากต่อสู้ขึ้นเหนือปุ่มควบคุม */
    const port = innerHeight > innerWidth * 1.1;
    const dist = (S.mode.camDist || 5.4) * (port ? 1.5 : 1), hgt = (S.mode.camH || 2.7) * (port ? 1.45 : 1);
    const want = tmp.set(p.pos.x + Math.sin(S.camYaw) * dist, hgt + p.pos.y * 0.5, p.pos.z + Math.cos(S.camYaw) * dist);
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
    S.fighters.forEach(f => { if (f !== S.player && f.alive && !f.ai) return; if (f !== S.player && f.alive) f.hero.play(win ? 'Idle_No_Loop' : 'Yes', { loop: !win }); });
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
    const world = World.arena(o.theme || 'CS', 15);
    const cam = new THREE.PerspectiveCamera(52, 1, 0.1, 900);
    S = { o, mode, world, scene: world.scene, cam, R: world.R, fighters: [], props: [], walls: [], timers: [], dealt: {}, input: { joy: { x: 0, y: 0 }, press: {} },
      time: mode.time || 99, shake: 0, camYaw: 0, look: V().set(0, 1, 0), crystal: null, nextCrystal: mode.firstCrystal || 9, onEnd: o.onEnd, t0: performance.now() };
    S.elapsed = () => (performance.now() - S.t0) / 1000;
    Vfx.attach(world.scene, cam);
    await Models.need([].concat(Models.lookIds(Models.normLook(o.me.look)), ...(o.foes || []).concat(o.bossLook ? [{ look: o.bossLook }] : []).map(s => Models.lookIds(Models.normLook(s.look)))));
    S.player = makeFighter(Object.assign({ isPlayer: true }, o.me), 0);
    S.player.pos.set(0, 0, 5.5); S.player.yaw = Math.PI;
    mode.setup && await mode.setup(S);
    S.foe = S.fighters.find(f => f.team === 1) || null;
    cam.position.set(0, 3.4, 12.2); S.look.set(0, 1.1, 0);
    S.hud = buildHud(o);
    Engine.use(world.scene, cam);
    addEventListener('keydown', onKey); addEventListener('keyup', onKey);
    B._loop = loop; Engine.loops.add(loop);
    Vfx.banner(mode.intro || 'FIGHT!', 'go');
    S.frozen = true; setTimeout(() => { if (S) S.frozen = false; }, 900);
    return S;
  };
  B.stop = function () {
    if (!S) return;
    Engine.loops.delete(B._loop);
    removeEventListener('keydown', onKey); removeEventListener('keyup', onKey);
    Object.keys(keys).forEach(k => keys[k] = false);
    S.fighters.slice().forEach(f => { f.disposed = true; f.hero.dispose(); });
    S.hud && S.hud.el.remove();
    document.querySelectorAll('.surge').forEach(e => e.remove());
    Vfx.clear(); Engine.slowmo(1);
    S.mode.dispose && S.mode.dispose();
    S = null;
  };
  B.state = () => S;
  B.spawnCrystal = (p) => spawnCrystal(p);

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
    /* มินิเกม: กลิตช์บุก เป็นระลอก ระลอกละมากขึ้น · คริสตัลคำถามเกิดหลังเคลียร์ระลอก */
    swarm(o) {
      let wave = 0, kills = 0, alive = 0, clearT = 0;
      const lk = o.foes && o.foes.length ? o.foes : Bots.list(null).slice(0, 4);
      function spawnWave() {
        wave++; const n = Math.min(2 + wave, 5);
        for (let i = 0; i < n; i++) {
          const sp = lk[(wave + i) % lk.length];
          const a = (i / n) * 6.283 + wave, r = 9 + Math.random() * 3;
          const f = makeFighter({ name: 'กลิตช์ ' + (i + 1), look: sp.look, lvl: Math.max(1, (o.me.lvl || 1) - 3 + wave), glitch: 1, hpMul: 0.16 + wave * 0.025, atkMul: 0.35 + wave * 0.04, ai: { skill: Math.min(0.7, 0.2 + wave * 0.06) }, skills: [] }, 1);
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
        id: 'raid', time: 9999, intro: 'BOSS RAID', crystals: false, firstCrystal: 9999, camDist: 8.5, camH: 4.4, lookMix: 0.5, quizTime: 25,
        setup(S) {
          const f = makeFighter({ name: raid.title || 'บอสกลิตช์', look: o.bossLook, lvl: 30, glitch: 1, scale: 2.3, hpMul: 1, atkMul: 0.25, immortal: true, ai: { skill: 0.35, want: 3.2 }, skills: ['nova'] }, 1);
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
          S.frozen = true; S.quizOpen = true;
          const r = await Quiz.ask({ tag: 'ตอบถูก = โจมตีบอส', time: 25, slow: 0.03 });
          if (!S) return;
          S.frozen = false; S.quizOpen = false; Engine.slowmo(1);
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
  return B;
})();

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
    cam = new THREE.PerspectiveCamera(30, 1, 0.1, 900);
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
    const W = Engine.W, H = Engine.H, p = St.pad;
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
    document.body.appendChild(el); return () => el.remove();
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
  function ring(p, col) { const r = 24, c = 2 * Math.PI * r; return `<svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="4"/><circle cx="27" cy="27" r="${r}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="${c * p} ${c}" style="filter:drop-shadow(0 0 4px ${col})"/></svg>`; }
  function lvlProgress(me) { const d = Catalog.level.div, l = me.lvl; if (l >= Catalog.level.max) return 1; const a = (l - 1) * (l - 1) * d, b = l * l * d; return Math.max(0, Math.min(1, (me.xp.total - a) / (b - a))); }
  U.portrait = (id) => `<img class="pt" src="assets/portraits/${id}.webp" alt="" onerror="this.style.visibility='hidden'">`;

  /* ---------- เข้าสู่ระบบ ---------- */
  U.login = function (cfg, onStudent, onTeacher, onGuest) {
    U.clear();
    const online = Api.online() && cfg && cfg.levels && cfg.levels.length;
    const el = U.mount(`<div class="scr dim"><div class="panel login">
      <div class="lg-logo"><span>TECHNO</span><b>ARENA</b></div>
      <p class="h-sub">ฮีโร่ของเธอเก่งขึ้นจากคะแนนเรียนทุกวิชา ม.1–3 ดวลกับร่างเงาของเพื่อน ตอบคำถามชาร์จท่าไม้ตาย และร่วมกันล้มบอสทั้งห้อง</p>
      <div class="tabs"><button data-t="st" class="on">นักเรียน</button><button data-t="tc">ครู</button><button data-t="gu">ทดลองเล่น</button></div>
      <div class="tb tb-st"></div><div class="tb tb-tc" hidden></div>
      <div class="tb tb-gu" hidden><p class="h-sub">เล่นได้ทันทีโดยไม่ต้องเข้าสู่ระบบ ข้อมูลเก็บในเครื่องนี้เท่านั้น คะแนนไม่ขึ้นอันดับและไม่นับเป็นคะแนนเรียน</p><button class="btn pk gu-go" style="width:100%">เข้าเล่นแบบทดลอง ›</button></div>
      <div class="err"></div></div></div>`);
    const $ = (s) => el.querySelector(s), err = $('.err');
    el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { el.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b)); el.querySelectorAll('.tb').forEach(t => t.hidden = !t.classList.contains('tb-' + b.dataset.t)); err.textContent = ''; });
    $('.gu-go').onclick = onGuest;
    if (!online) {
      const msg = Api.online() ? 'ยังเชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ลองรีเฟรชหน้าอีกครั้ง หรือเล่นแบบทดลองไปก่อน' : 'ระบบบันทึกคะแนนยังไม่เปิด เล่นแบบทดลองได้เลย';
      $('.tb-st').innerHTML = `<p class="h-sub">${msg}</p>`; $('.tb-tc').innerHTML = `<p class="h-sub">${msg}</p>`;
      return el;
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
    return el;
  };

  /* ---------- สร้างฮีโร่ (เลือกตัวเริ่มต้น + ตั้งชื่อ) ---------- */
  U.create = function (me, onDone) {
    U.clear();
    let pick = 'shibu';
    Stage.pad = { r: 0, b: Math.min(330, innerHeight * 0.46), l: 0, t: 0 };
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

  /* ---------- หน้าหลัก ---------- */
  U.hub = function (me, act) {
    U.clear();
    const h = me.hero, d = me.duel || {};
    const narrow = innerWidth <= 760;
    Stage.pad = narrow ? { r: 0, b: 330, l: 0, t: 70 } : { r: 360, b: 120, l: 0, t: 60 };
    Stage.zoom = 1;
    const byFam = {};
    Object.keys(me.xp.byCourse || {}).forEach(code => { const c = me.xp.byCourse[code]; (byFam[c.family] = byFam[c.family] || []).push(Object.assign({ code }, c)); });
    const famOrder = Catalog.families.map(f => f.id).filter(id => byFam[id]);
    const subj = famOrder.map(fid => byFam[fid].map(c => {
      const f = fam(fid); const pct = Math.min(100, c.xp / Catalog.xp.perCourse * 100);
      return `<div class="sj"><div class="t"><b style="color:${f.color}">${esc(c.title)}</b><span>${c.xp} XP</span></div><div class="bar"><i style="width:${pct}%;color:${f.color};background:${f.color}"></i></div></div>`;
    }).join('')).join('');
    const skills = Catalog.skills.map(s => { const on = me.unlocked.includes(s.id), f = fam(s.family); return `<span class="sk-tag ${on ? 'on' : ''}" style="${on ? 'background:' + f.color : ''}" title="${esc(s.desc)}">${esc(s.th)}</span>`; }).join('');
    const el = U.mount(`<div class="hud-top">
        <div class="prof"><div class="lvl-ring">${ring(lvlProgress(me), '#38e8ff')}<span>${me.lvl}</span><small>LV</small></div>
          <div><div class="nm">${esc(h.heroName)}</div><div class="sub">${U.leagueChip(d.league)} ${d.rating || 1000} · ชนะ ${d.wins || 0} แพ้ ${d.losses || 0}</div><div class="sub"><span class="tp">${me.tp}</span> TP · พลัง ${me.power}</div></div></div>
        <div class="top-r">${me.guest ? '<span class="chip">โหมดทดลอง</span>' : `<span class="chip">${esc(me.room)} เลขที่ ${me.number}</span>`}<button class="icon-btn snd" title="เสียง">${Sfx.muted() ? '🔇' : '🔊'}</button><button class="icon-btn out" title="ออกจากระบบ">⏻</button></div>
      </div>
      <div class="panel subj"><h4>XP จากการเรียน (รวม ${me.xp.total})</h4>${subj || '<p class="h-sub">ยังไม่มีคะแนนจากบทเรียน เรียนและทำแบบฝึกในบทเรียนแต่ละวิชาเพื่อเพิ่ม XP ทุกวิชานับรวมกันเป็นพลังของฮีโร่ตัวเดียว</p>'}
        <h4 style="margin-top:12px">สกิล (ปลดล็อกจาก XP ตามกลุ่มวิชา)</h4><div class="sk-tags">${skills}</div></div>
      <div class="hub-menu">
        <button class="mbtn main" data-a="duel"><span class="ic">⚔</span><b>ดวลจัดอันดับ</b><small>สู้ร่างเงาของเพื่อน วันนี้ ${d.today || 0}/${d.perDay || Catalog.duel.perDay}</small></button>
        <button class="mbtn" data-a="raid"><span class="ic">👾</span><b>บอสห้องเรียน</b><small>ตอบถูกเพื่อล้มบอสด้วยกัน</small><span class="live" hidden>LIVE</span></button>
        <button class="mbtn" data-a="swarm"><span class="ic">💥</span><b>กลิตช์บุก</b><small>มินิเกมเอาตัวรอด</small></button>
        <button class="mbtn" data-a="train"><span class="ic">🎯</span><b>ซ้อมกับบอท</b><small>ฝึกคอมโบ ไม่เสียแต้ม</small></button>
        <button class="mbtn" data-a="char"><span class="ic">🔄</span><b>เปลี่ยนตัวละคร</b><small>ฟรี เลือกใหม่ได้ทุกเมื่อ</small></button>
        <button class="mbtn" data-a="ward"><span class="ic">👗</span><b>แต่งตัว/อาวุธ</b><small>ใช้แต้ม TP ซื้อของ</small></button>
        <button class="mbtn" data-a="ranks"><span class="ic">🏆</span><b>อันดับ</b><small>คะแนนสัปดาห์นี้</small></button>
      </div>`);
    el.querySelectorAll('.mbtn').forEach(b => b.onclick = () => act(b.dataset.a));
    el.querySelector('.out').onclick = () => act('logout');
    el.querySelector('.snd').onclick = (e) => { Sfx.mute(!Sfx.muted()); e.target.textContent = Sfx.muted() ? '🔇' : '🔊'; };
    return { setRaidLive(on) { const t = el.querySelector('[data-a=raid] .live'); if (t) t.hidden = !on; } };
  };

  /* ---------- ตู้แต่งตัว / คลังอาวุธ ---------- */
  U.ward = function (me, onClose, startTab) {
    U.clear();
    const narrow = innerWidth <= 760;
    Stage.pad = narrow ? { r: 0, b: innerHeight * 0.64, l: 0, t: 10 } : { r: Math.min(520, innerWidth), b: 0, l: 0, t: 0 };
    let draft = Models.normLook(me.hero.look), skills = (me.hero.skills || []).slice(), tab = startTab || 'base', dirty = false;
    const owned = () => me.hero.owned;
    /* ร่างทุกตัวฟรี และชุดของตัวละครใส่กับร่างของตัวเองได้ฟรี (เหมือนฝั่งเซิร์ฟเวอร์) */
    const hasPart = (id, slot) => (slot === 'base') || (id === draft.base && (charOf(id).parts || []).includes(slot)) || owned().part.includes(id + ':' + slot);
    const has = (kind, id) => (owned()[kind] || []).includes(id);
    const base = () => charOf(draft.base);
    const TABS = [['base', 'ตัวละคร'], ['hair', 'ทรงผม'], ['top', 'เสื้อ/ชุด'], ['bottom', 'ท่อนล่าง'], ['shoes', 'รองเท้า'], ['acc', 'เครื่องประดับ'], ['dye', 'ย้อมสี'], ['finish', 'ผิวชุด'], ['weapon', 'อาวุธ'], ['offhand', 'มือรอง'], ['forge', 'ตีบวก'], ['aura', 'ออร่า'], ['trail', 'แสงตามดาบ'], ['skills', 'สกิล']];
    const el = U.mount(`<div class="ward"><div class="ward-head"><div><div class="h-title" style="font-size:22px">ตู้แต่งตัว</div><div class="stat-line"><span><span class="tp t-tp"></span> TP</span><span>พลัง <b class="t-pw"></b></span></div></div><button class="icon-btn x" title="ปิด">✕</button></div>
      <div class="ward-tabs">${TABS.map(t => `<button data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="items"></div><div class="ward-info h-sub" style="margin:4px 0"></div>
      <div class="ward-foot"><button class="btn gh sm undo">ยกเลิก</button><button class="btn pk save" style="flex:1">บันทึกชุดนี้</button></div></div>`);
    const $ = (s) => el.querySelector(s);
    const items = $('.items'), info = $('.ward-info');
    function stat() { $('.t-tp').textContent = me.tp; $('.t-pw').textContent = me.power; }
    const preview = (pose) => Stage.setLook(draft, { forge: (me.hero.forge || {})[draft.weapon] || 0, pose });
    function setDraft(k, v, sub) { if (sub) { draft.dye = Object.assign({}, draft.dye, { [sub]: v }); } else draft[k] = v; draft = Models.normLook(draft); dirty = true; preview(); draw(); }
    async function buy(kind, id, slot, label, price) {
      if (me.tp < price) { UI.toast('แต้ม TP ไม่พอ ต้องใช้ ' + price + ' TP (มี ' + me.tp + ') เรียนและทำแบบฝึกเพิ่มเพื่อรับ TP', true); return false; }
      if (!(await U.confirm('ซื้อ ' + label + ' ราคา ' + price + ' TP ใช่ไหม', 'ซื้อเลย'))) return false;
      const m = await U.run('กำลังซื้อ', () => Api.call('buy', slot ? { kind, id, slot } : { kind, id }));
      Object.assign(me, m); Sfx.play('buy'); UI.toast('ได้ ' + label + ' แล้ว'); stat(); return true;
    }
    function card(o) { return `<button class="item ${o.on ? 'on' : ''} ${o.lock ? 'lock' : ''}" data-k="${esc(o.key)}">${o.vis}<div class="nm">${esc(o.name)}</div><div class="pr">${o.own ? '<span class="own">' + (o.ownLabel || 'มีแล้ว') + '</span>' : (o.price ? `<span class="tp">${o.price}</span>` : 'ฟรี')}</div></button>`; }
    function draw() {
      el.querySelectorAll('.ward-tabs button').forEach(b => { b.classList.toggle('on', b.dataset.t === tab); if (b.dataset.t === tab && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
      const b = base(); let html = '', bind = {}; info.textContent = '';
      const slotTab = ['base', 'hair', 'top', 'bottom', 'shoes', 'acc'].includes(tab);
      if (slotTab) {
        const slot = tab;
        let list = Catalog.chars.filter(c => c.parts.includes(slot) && (slot === 'hair' || slot === 'base' || !!c.male === !!b.male));
        if (slot === 'bottom') { const top = charOf(draft.top); if (top && top.dress) info.textContent = 'ชุดที่ใส่อยู่เป็นชุดเดรส จึงไม่มีท่อนล่าง เปลี่ยนเสื้อเป็นแบบอื่นก่อนจึงจะเลือกท่อนล่างได้'; }
        if (slot === 'acc') html += card({ key: 'none', name: 'ไม่ใส่', vis: '<div class="sw">∅</div>', on: draft.acc === 'none', own: true });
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
        const slots = Catalog.dyeSlots || ['hair', 'top', 'bottom', 'shoes', 'acc'];
        html = slots.map(sl => `<div class="dye-row"><b>${esc((Catalog.slots.find(s => s.id === sl) || {}).th || sl)}</b><div class="dyes">${Catalog.dyes.map(dy => `<button class="dy ${(draft.dye[sl] || 'none') === dy.id ? 'on' : ''} ${dy.price && !has('dye', dy.id) ? 'lock' : ''}" data-s="${sl}" data-d="${dy.id}" title="${esc(dy.th)}${dy.price && !has('dye', dy.id) ? ' ' + dy.price + ' TP' : ''}" style="background:${dy.hex || 'linear-gradient(135deg,#444,#999)'}">${dy.id === 'none' ? '∅' : ''}</button>`).join('')}</div></div>`).join('');
        info.textContent = 'ซื้อสีครั้งเดียว ใช้ย้อมได้ทุกชิ้น · สีที่ยังไม่มีจะแสดงตัวอย่างก่อนซื้อ';
        items.innerHTML = html;
        items.querySelectorAll('.dy').forEach(x => x.onclick = () => { const dy = Catalog.dyes.find(d => d.id === x.dataset.d); setDraft('dye', dy.id, x.dataset.s); if (dy.price && !has('dye', dy.id)) showBuy('dye', dy.id, null, 'สี' + dy.th, dy.price); });
        return;
      } else if (tab === 'skills') {
        html = Catalog.skills.map(s => { const f = fam(s.family), un = me.unlocked.includes(s.id), on = skills.includes(s.id); const need = s.family === 'GEN' ? 'XP รวม' : 'XP กลุ่ม' + f.th; return `<button class="skill-card ${on ? 'on' : ''} ${un ? '' : 'lock'}" data-k="${s.id}"><span class="si" style="background:${f.color}">${esc(f.icon)}</span><span><b>${esc(s.th)} ${on ? '✓' : ''}</b><small>${esc(s.desc)} · คูลดาวน์ ${s.cd} วิ</small><small>${un ? 'ปลดล็อกแล้ว' : 'ปลดล็อกเมื่อมี' + need + ' ' + s.unlock}</small></span></button>`; }).join('');
        info.textContent = 'เลือกได้สูงสุด 3 สกิล ใช้ในการต่อสู้ด้วยปุ่ม U I O (หรือปุ่มบนจอ)';
        bind = (k) => { if (!me.unlocked.includes(k)) { UI.toast('สกิลนี้ยังไม่ปลดล็อก เรียนวิชากลุ่มนั้นเพิ่มเพื่อรับ XP', true); return; } const i = skills.indexOf(k); if (i >= 0) skills.splice(i, 1); else { if (skills.length >= 3) skills.shift(); skills.push(k); } dirty = true; draw(); };
      } else if (tab === 'forge') {
        const lv = (id) => (me.hero.forge || {})[id] || 0;
        html = Catalog.weapons.filter(w => has('weapon', w.id)).map(w => { const l = lv(w.id), mx = l >= Catalog.forge.max; return `<button class="item ${draft.weapon === w.id ? 'on' : ''}" data-k="${w.id}"><div class="sw" style="color:${Catalog.forge.glow[l]};text-shadow:0 0 14px currentColor">+${l}</div><div class="nm">${esc(w.th)}</div><div class="pr">${mx ? 'สูงสุดแล้ว' : `ขั้นต่อไป <span class="tp">${Catalog.forge.price[l]}</span>`}</div></button>`; }).join('');
        info.textContent = 'ตีบวกเพิ่มพลังโจมตีขั้นละ ' + Math.round(Catalog.forge.atk * 100) + '% และอาวุธจะเรืองแสงสีใหม่ (' + Catalog.forge.names.join(' › ') + ')';
        bind = async (k) => { const l = lv(k); if (l >= Catalog.forge.max) return; const w = Catalog.weapons.find(x => x.id === k); if (await buy('forge', k, null, w.th + ' +' + (l + 1), Catalog.forge.price[l])) { draft.weapon = k; draft = Models.normLook(draft); dirty = true; preview('Sword_Regular_C'); Vfx.pillar(new THREE.Vector3(), { color: Catalog.forge.glow[l + 1] }); draw(); } };
      } else {
        const kind = tab, list = { weapon: Catalog.weapons, offhand: Catalog.offhands, finish: Catalog.finishes, aura: Catalog.auras, trail: Catalog.trails }[kind];
        const wp = Catalog.weapons.find(w => w.id === draft.weapon);
        if (kind === 'offhand' && wp.hand === 'both') info.textContent = 'อาวุธที่ถืออยู่ใช้สองมือ จึงถือของมือรองไม่ได้ เปลี่ยนเป็นอาวุธมือเดียวก่อน';
        if (kind === 'weapon') info.textContent = 'สายอาวุธกำหนดท่าโจมตีและท่าไม้ตาย: ดาบเบา (คอมโบเร็ว) ดาบใหญ่ (ช้าแต่แรง) เวท (ยิงลูกพลัง) ธนู (ยิงไกล) ถือมีดสองมือ = สายคู่';
        const STY = { blade: 'ดาบเบา', great: 'ดาบใหญ่', magic: 'เวท', ranged: 'ธนู' };
        html = list.map(x => { const own = has(kind, x.id), sw = x.color || (kind === 'finish' ? '' : ''); const vis = kind === 'weapon' ? `<div class="sw wsw">${{ blade: '🗡', great: '⚔', magic: '🔮', ranged: '🏹' }[x.style]}<small>${STY[x.style]}</small></div>` : kind === 'offhand' ? `<div class="sw">${x.id === 'none' ? '∅' : x.block ? '🛡' : x.dual ? '🗡' : '🔮'}</div>` : kind === 'finish' ? `<div class="sw fin-${x.id}"></div>` : `<div class="sw" style="background:${sw ? 'radial-gradient(circle,' + sw + ',transparent 70%)' : 'rgba(255,255,255,.05)'}">${x.id === 'none' ? '∅' : ''}</div>`; return card({ key: x.id, name: x.th, vis, on: draft[kind] === x.id, own, price: x.price, lock: !own }); }).join('');
        bind = (k) => { const x = list.find(i => i.id === k); setDraft(kind, k); if (!has(kind, k)) showBuy(kind, k, null, x.th, x.price); else if (kind === 'weapon') Stage.pose(({ blade: 'Sword_Regular_A', great: 'Sword_Attack', magic: 'Spell_Simple_Shoot', ranged: 'Pistol_Shoot' })[x.style]); };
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

  /* ---------- เลือกคู่ดวล ---------- */
  U.opponents = function (list, me, onPick, onBack) {
    U.clear();
    Stage.pad = innerWidth <= 760 ? { r: 0, b: innerHeight * 0.6, l: 0, t: 0 } : { r: 0, b: 0, l: Math.min(560, innerWidth * 0.55), t: 0 };
    const d = me.duel;
    const el = U.mount(`<div class="panel list side-l"><button class="close-x">✕</button><div class="h-title">ดวลจัดอันดับ</div>
      <p class="h-sub">คู่ต่อสู้คือร่างเงาของเพื่อนชั้นเดียวกัน (ควบคุมด้วย AI ตามฝีมือ) · วันนี้ดวลไปแล้ว ${d.today}/${d.perDay} ครั้ง ${d.today >= d.perDay ? '(ครบโควตาวันนี้แล้ว ดวลได้แต่ไม่นับคะแนน)' : ''}</p>
      <div class="body">${list.map((o, i) => `<button class="opp" data-i="${i}" style="width:100%;text-align:left"><span>${U.portrait(o.look && o.look.base)}<b>${esc(o.heroName)}</b><small>${esc(o.room)} · Lv.${o.lvl} · พลัง ${o.power} · ${U.leagueChip(o.league)} ${o.rating}</small></span><span class="btn sm pk">ท้าดวล</span></button>`).join('') || '<p class="h-sub">ยังไม่มีเพื่อนสร้างฮีโร่ ลองซ้อมกับบอทก่อน</p>'}</div></div>`);
    el.querySelector('.close-x').onclick = onBack;
    el.querySelectorAll('.opp').forEach(b => { b.onclick = () => onPick(list[+b.dataset.i]); b.onmouseenter = () => Stage.setLook(list[+b.dataset.i].look); });
    if (list[0]) Stage.setLook(list[0].look);
  };

  /* ---------- ซ้อม: เลือกระดับ ---------- */
  U.trainPick = function (onPick, onBack) {
    U.clear();
    const el = U.mount(`<div class="scr dim"><div class="panel res"><button class="close-x">✕</button><div class="h-title">ซ้อมกับบอท</div><p class="h-sub">ฝึกคอมโบ หลบ ป้องกัน และสกิล ไม่เสียแต้มและไม่นับอันดับ</p>
      <div class="rows">${[['ง่าย', 0.25, 'บอทช้า หลบน้อย'], ['ปานกลาง', 0.55, 'หลบและป้องกันบ้าง'], ['ยาก', 0.85, 'อ่านทางเก่ง ใช้สกิลบ่อย']].map((x, i) => `<button class="btn ${i === 2 ? 'pk' : i === 1 ? '' : 'gh'}" data-s="${x[1]}" style="width:100%;justify-content:space-between"><span>${x[0]}</span><small style="font-weight:600">${x[2]}</small></button>`).join('')}</div></div></div>`);
    el.querySelector('.close-x').onclick = onBack;
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => onPick(+b.dataset.s));
  };

  /* ---------- ผลการแข่ง ---------- */
  U.result = function (r, extra, onAgain, onBack) {
    U.clear();
    const rows = (extra || []).map(x => `<div><span>${esc(x[0])}</span><b>${x[1]}</b></div>`).join('');
    const el = U.mount(`<div class="scr dim"><div class="panel res ${r.win ? 'yl' : ''}"><div class="big" style="color:${r.win ? 'var(--yl)' : '#c8d0ea'}">${esc(r.title || (r.win ? 'ชนะ!' : 'แพ้'))}</div>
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
      <div class="tabs"><button data-s="room" class="on">ในห้อง</button><button data-s="level">ทั้งชั้น</button></div><p class="h-sub">เรียงตามแต้มสัปดาห์ (ดวลชนะ ${Catalog.duel.weekWin} แต้ม แพ้ ${Catalog.duel.weekLose} แต้ม) แล้วตามเรตติ้ง เริ่มนับใหม่ทุกวันจันทร์</p><div class="body"></div></div></div>`);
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
      <div class="t-act" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="btn pk sm raid">เปิดศึกบอสห้องนี้</button><button class="btn sm board">จอบอส (ฉายหน้าห้อง)</button><button class="btn gh sm open"></button><button class="btn gh sm refresh">ดึงคะแนนใหม่</button><button class="btn gh sm subj">วิชาที่นับแต้ม</button></div>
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
    $('.open').onclick = async () => { const r = await U.run('กำลังตั้งค่า', () => Api.call('tSetOpen', { open: !open })); open = r.open; drawOpen(); UI.toast(open ? 'เปิดสนามแล้ว นักเรียนดวลและสู้บอสได้' : 'ปิดสนามแล้ว นักเรียนยังเข้ามาแต่งตัวได้'); };
    $('.refresh').onclick = async () => { const r = await U.run('กำลังดึงคะแนนจากทุกวิชา (อาจใช้เวลาสักครู่)', () => Api.call('tRefresh')); lv.courses = r.courses; UI.toast('ดึงคะแนนใหม่แล้ว พบ ' + r.courses.length + ' วิชา'); load(); };
    $('.subj').onclick = () => U.courseToggle(data ? data.courses : lv.courses, load);
    $('.raid').onclick = () => U.raidSetup(t, room, data ? data.courses.filter(c => c.enabled) : lv.courses, (raid) => act('board', raid));
    $('.board').onclick = () => { let id = null; try { id = (JSON.parse(localStorage.getItem('arena_raid_t') || '{}'))[room]; } catch (e) { } if (!id) { UI.toast('ห้องนี้ยังไม่มีศึกบอสที่ครูเปิดจากเครื่องนี้ กดเปิดศึกบอสก่อน', true); return; } act('board', { id, room }); };
    load();
  };
  U.courseToggle = function (courses, after) {
    const el = U.mount(`<div class="scr dim" style="z-index:40"><div class="panel res"><button class="close-x">✕</button><div class="h-title">วิชาที่นับแต้ม</div><p class="h-sub">วิชาใหม่ที่วางในโฟลเดอร์ของชั้นจะถูกพบเองภายใน 30 นาที (หรือกด "ดึงคะแนนใหม่") ปิดวิชาที่ไม่ต้องการนับได้</p>
      <div class="rows">${courses.map(c => `<label style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,.05)"><span style="color:${fam(c.family).color}">${esc(c.code)} · ${esc(c.title)}</span><input type="checkbox" data-c="${esc(c.code)}" ${c.enabled ? 'checked' : ''} style="width:22px;height:22px"></label>`).join('') || '<p class="h-sub">ยังไม่พบวิชา</p>'}</div></div></div>`);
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
  const forgeOf = (me) => ((me.hero.forge || {})[me.hero.look.weapon]) || 0;
  function mySpec() { const me = A.me; return { name: me.hero.heroName, look: me.hero.look, lvl: me.lvl, skills: me.hero.skills || [], forge: forgeOf(me) }; }

  A.start = async function () {
    if (Api.online()) { try { A.cfg = await Api.call('config'); } catch (e) { console.warn('config', e); } }
    await Stage.show(Bots.look(1 + Math.floor(Math.random() * 40)), { theme: 'CS' });
    Stage.pad = { l: innerWidth > 900 ? Math.min(660, innerWidth * 0.5) : 0, b: innerWidth > 900 ? 0 : innerHeight * 0.6, r: 0, t: 0 };
    // ต่อจากครั้งก่อนในแท็บเดิม
    const tok = Api.restore(), role = sessionStorage.getItem('arena_role');
    if (tok && role === 'student') { try { const me = await Api.call('me'); return enter(me); } catch (e) { Api.logout(); } }
    if (tok && role === 'teacher') { try { A.teacher = JSON.parse(sessionStorage.getItem('arena_t')); if (A.teacher) return teacherHome(); } catch (e) { Api.logout(); } }
    if (sessionStorage.getItem('arena_role') === 'guest') { Api.guest = true; return enter(await Api.call('me')); }
    A.toLogin();
  };

  A.toLogin = function () {
    Battle.stop(); Stage.show(null);
    Stage.pad = { l: innerWidth > 900 ? Math.min(660, innerWidth * 0.5) : 0, b: innerWidth > 900 ? 0 : innerHeight * 0.6, r: 0, t: 0 };
    UI.login(A.cfg,
      async (cred) => { const r = await Api.call('login', cred); Api.setToken(r.token); sessionStorage.setItem('arena_role', 'student'); enter(r.me); },
      async (cred) => { const r = await Api.call('tLogin', cred); Api.setToken(r.token); A.teacher = r; sessionStorage.setItem('arena_role', 'teacher'); sessionStorage.setItem('arena_t', JSON.stringify(r)); teacherHome(); },
      async () => { Api.guest = true; sessionStorage.setItem('arena_role', 'guest'); enter(await Api.call('me')); });
  };
  function logout() { Api.logout(); sessionStorage.removeItem('arena_role'); sessionStorage.removeItem('arena_t'); A.me = null; A.teacher = null; A.toLogin(); }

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
    const h = UI.hub(me, act);
    Stage.setLook(me.hero.look, { forge: forgeOf(me) });
    if (!me.guest) Api.call('raidCurrent').then(r => h.setRaidLive(!!(r && r.status === 'live'))).catch(() => { });
  }
  async function refreshMe() { try { A.me = await Api.call('me'); } catch (e) { if (e.relogin) return A.toLogin(); } }

  async function act(a) {
    const me = A.me;
    if (a === 'logout') return logout();
    if (a === 'ward') return UI.ward(me, () => hub());
    if (a === 'char') return UI.ward(me, () => hub(), 'base');
    if (a === 'ranks') return UI.ranks(() => hub());
    if (a === 'duel') {
      const r = await UI.run('กำลังหาคู่ดวล', () => Api.call('opponents'));
      return UI.opponents(r.list, me, (opp) => duel(opp), () => hub());
    }
    if (a === 'train') return UI.trainPick((skill) => train(skill), () => hub());
    if (a === 'swarm') return swarm();
    if (a === 'raid') {
      if (me.guest) { UI.toast('บอสห้องเรียนใช้ได้เมื่อเข้าสู่ระบบด้วยบัญชีนักเรียน และครูเปิดศึกในคาบเรียน', true); return; }
      const r = await UI.run('กำลังตรวจหาบอสของห้อง', () => Api.call('raidCurrent'));
      if (!r || r.status !== 'live') { UI.toast('ตอนนี้ห้องของเธอยังไม่มีบอส ครูจะเปิดศึกบอสในคาบเรียน', true); return; }
      return raid(r);
    }
  }

  /* ---------- เข้าสนาม ---------- */
  async function fight(o) {
    UI.clear(); Stage.hide();
    const done = UI.busy('กำลังเตรียมสนาม');
    try {
      await Quiz.prepare(A.me, o.course || null);
      await Battle.start(Object.assign({ me: mySpec(), theme: topFamily(A.me) }, o));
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
    Battle.stop(); Board.stop(); Stage.show(null); Stage.pad = { r: 0, b: 0, l: 0, t: 0 };
    UI.teacher(A.teacher, A.cfg || {}, (a, x) => { if (a === 'logout') logout(); if (a === 'board') Board.start(x, () => teacherHome()); });
  }
  return A;
})();

/* ===== Board: จอบอสสำหรับฉายหน้าห้อง (ครู) อ่านสถานะจากเซิร์ฟเวอร์ทุก 2.5 วินาที ===== */
const Board = (() => {
  const Bd = {};
  let st = null;
  Bd.start = async function (raid, onBack) {
    Bd.stop(); Stage.hide(); UI.clear();
    const w = World.arena('RAID', 15), cam = new THREE.PerspectiveCamera(42, 1, 0.1, 900);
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
    const w = World.hall('CS');
    const cam = new THREE.PerspectiveCamera(24, 1, 0.05, 900);
    const look = { base: qs.get('base') || 'shibu', weapon: 'Dagger' };
    await Models.need(Models.lookIds(look));
    const h = Models.buildHero(look, { forge: 0 });
    w.scene.add(h.root); h.play('Idle_Loop', { loop: true });
    Engine.use(w.scene, cam);
    Engine.fx.vignette = 0.2;
    Engine.loops.add((dt) => { h.update(dt * 0.0001); w.tick(0); const p = new THREE.Vector3(); h.bones.J_Bip_C_Head.getWorldPosition(p); h.root.rotation.y = -0.32; cam.position.set(p.x + 0.14, p.y + 0.04, p.z + 1.4); cam.lookAt(p.x, p.y - 0.03, p.z); });
    window.__h = h;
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
    setP(0.08, 'กำลังโหลดฮีโร่ 3D');
    await Models.load('assets/', p => setP(0.08 + p * 0.8));
    setP(0.92, 'กำลังเชื่อมต่อเซิร์ฟเวอร์');
    const test = new URLSearchParams(location.search).get('test');
    if (test && window.ArenaTest) { await ArenaTest(test); }
    else await App.start();
    setP(1, 'พร้อมลุย');
    setTimeout(() => document.getElementById('boot').classList.add('out'), 250);
  } catch (e) {
    console.error(e);
    msg.textContent = 'เปิดเกมไม่สำเร็จ: ' + (e && e.message ? e.message : e) + ' ลองรีเฟรชหน้าอีกครั้ง';
  }
})();
