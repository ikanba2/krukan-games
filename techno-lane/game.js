// ศึกเลนเทคโน (TECHNO LANE) — เกมฮีโร่สู้เลนเดียว เล่นคนเดียว + คำถามความรู้
// เอนจินใหม่: three.js (ฉาก 3 มิติ กล้องเอียงตามตัว) + ตัวละครภาพ 2.5D แบบบิลบอร์ด + UI เป็น DOM
import * as THREE from 'three';
import { QUESTIONS } from './questions.js';

// ───────────────────────── ค่าคงที่และข้อมูล ─────────────────────────
const SHEET = 'sheets/', ART = 'art/', SAGA = '../techno-saga/';
const FW = 320, FH = 250, FOOT = 232.5 / 250;
const BLUE = 0, RED = 1;
const X_CORE = 66, X_IN = 48, X_OUT = 28, X_FOUNT = 74, Z_MAX = 9.2;
const SHRINE = { x: 0, z: 7.4 };
const POCKETS = [-18, 0, 18];   // ช่องป่าฝั่งไกลกล้อง: แคมป์ด้วงลาวา · บอสมังกรกลไก · แคมป์โกเลมคริสตัล
const HERO_H = 4.4;
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rnd = (a, b) => a + Math.random() * (b - a);
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const save = { get(k, d) { try { const v = localStorage.getItem('krukan_lane_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('krukan_lane_' + k, JSON.stringify(v)); } catch (e) { } } };

const rng = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(20261202);

// ฮีโร่ที่เลือกได้ (ภาพจากชุดสไปรต์เทคโน 2.5D) · anims: [แผ่น, เฟรม, fps, วน]
const HEROES = {
  sword: { name: 'เทคโน ดาบโฟตอน', role: 'นักสู้ระยะประชิด · ถึก ฟันแรง', por: 'techno_sword', pose: 'hero-sword', color: 0xff8a2a, css: '#ff8a2a', kit: 'fighter', scale: 1,
    sheets: { move: 'V05-sword-move', act: 'V06-sword-action', run: 'R02-sword-run', sp: 'K01-sword-heavy' },
    anims: { idle: ['act', [0, 1], 2, 1], run: ['run', [0, 1, 2, 3, 4, 5, 6, 7], 14, 1], attack: ['act', [5, 6, 7], 12, 0], skill: ['sp', [2, 3, 4, 5, 6], 16, 0], hurt: ['act', [8, 9], 9, 0], ko: ['act', [10, 11], 4, 0] },
    base: { hp: 1000, hpL: 105, atk: 64, atkL: 6.5, range: 2.7, aspd: 1.0, speed: 6.4 }, icons: [0, 1, 2],
    sk: ['ฟันคลื่นแสง', 'พุ่งดาบ', 'พายุดาบเพลิง'] },
  gun: { name: 'เทคโน ปืนไรเฟิล', role: 'มือปืนระยะไกล · ยิงไว', por: 'techno_gun', pose: 'hero-gun', color: 0x3dff9a, css: '#3dff9a', kit: 'marksman', scale: 1,
    sheets: { move: 'V09-gun-move', act: 'V10-gun-action', run: 'R04-gun-run', sp: 'K03-gun-heavy' },
    anims: { idle: ['act', [0, 1], 2, 1], run: ['run', [0, 1, 2, 3, 4, 5, 6, 7], 14, 1], attack: ['act', [5, 6, 7], 13, 0], skill: ['sp', [3, 4, 5, 6], 14, 0], hurt: ['act', [8, 9], 9, 0], ko: ['act', [10, 11], 4, 0] },
    base: { hp: 800, hpL: 84, atk: 60, atkL: 6.6, range: 9, aspd: 1.05, speed: 6.2 }, icons: [3, 4, 5],
    sk: ['กระสุนพลังสูง', 'กลิ้งหลบ', 'ฝนกระสุน'] },
  akari: { name: 'อาการิ', role: 'นักเวทดวงดาว · สกิลแรง มีโล่', por: 'akari', pose: 'hero-akari', color: 0xffc83d, css: '#ffc83d', kit: 'mage', scale: 0.9,
    sheets: { move: 'V17-akari-move', act: 'V18-akari-action', run: 'R08-akari-run' },
    anims: { idle: ['act', [0, 1], 2, 1], run: ['run', [0, 1, 2, 3, 4, 5, 6, 7], 14, 1], attack: ['act', [9, 10], 9, 0], skill: ['act', [9, 10], 9, 0], buff: ['act', [7], 1, 0], hurt: ['act', [11], 6, 0], ko: ['act', [8], 1, 0] },
    base: { hp: 760, hpL: 80, atk: 52, atkL: 5.6, range: 8.5, aspd: 0.95, speed: 6.2 }, icons: [6, 7, 8],
    sk: ['การ์ดดาว', 'แสงคุ้มครอง', 'พายุดาวตก'] },
};
const RIDER_ANIMS = { idle: ['move', [8, 9], 2, 1], run: ['run', [0, 1, 2, 3, 4, 5, 6, 7], 14, 1], attack: ['act', [1, 2, 3], 12, 0], skill: ['act', [4, 5], 8, 0], hurt: ['act', [7, 8], 9, 0], ko: ['act', [9, 10], 4, 0], dash: ['act', [0], 1, 0] };
const ENEMIES = [
  { id: 'kaito', pose: 'hero-kaito', name: 'ไคโตะ', file: 'R01-kaito-rider', kit: 'fighter', color: 0xff4a3d, css: '#ff4a3d' },
  { id: 'rei', pose: 'hero-rei', name: 'เรย์', file: 'R02-rei-rider', kit: 'fighter', color: 0xff4d8d, css: '#ff4d8d' },
  { id: 'kei', pose: 'hero-kei', name: 'เคย์', file: 'R03-kei-rider', kit: 'mage', color: 0xb04dff, css: '#b04dff' },
  { id: 'kotono', pose: 'hero-kotono', name: 'โคโตโนะ', file: 'R04-kotono-rider', kit: 'marksman', color: 0xff8a3d, css: '#ff8a3d' },
];
const ENEMY_BASE = { fighter: { hp: 980, hpL: 100, atk: 60, atkL: 6, range: 2.7, aspd: 1, speed: 6 }, marksman: { hp: 800, hpL: 82, atk: 58, atkL: 6.3, range: 8.5, aspd: 1, speed: 5.9 }, mage: { hp: 760, hpL: 78, atk: 50, atkL: 5.4, range: 8, aspd: 0.95, speed: 5.9 } };
// ไอคอนสกิลในแผ่น art/icons (ตาราง 4x3): 0-2 ดาบ 3-5 ปืน 6-8 อาการิ 9 กลับฐาน 10 ความรู้ 11 เลเวลอัป
const DIFF = { easy: { name: 'ง่าย', dmg: 0.66, hp: 0.9, think: 0.55, skill: 0.45, retreat: 0.42, mob: 0.8, aggro: 0.25, xp: 0.75, shop: false }, normal: { name: 'ปกติ', dmg: 0.9, hp: 1, think: 0.32, skill: 0.75, retreat: 0.32, mob: 0.9, aggro: 0.08, xp: 0.95, shop: true }, hard: { name: 'ยาก', dmg: 1.15, hp: 1.15, think: 0.18, skill: 1, retreat: 0.25, mob: 1.02, aggro: -0.05, xp: 1.1, shop: true } };
const GRADES = { 4: 'ป.4', 5: 'ป.5', 6: 'ป.6', 0: 'รวมทุกชั้น' };
const ITEMS = [
  { id: 'blade', ic: '🗡️', name: 'ดาบพลังงาน', d: 'พลังโจมตี +22', cost: 300, ap: u => { u.bonus.atk += 22; } },
  { id: 'armor', ic: '🛡️', name: 'เกราะไซเบอร์', d: 'พลังชีวิตสูงสุด +260', cost: 300, ap: u => { u.bonus.hp += 260; u.hp += 260; } },
  { id: 'boots', ic: '👟', name: 'รองเท้าวาร์ป', d: 'ความเร็ว +12%', cost: 250, ap: u => { u.bonus.spd += 0.12; } },
  { id: 'chip', ic: '💠', name: 'ชิปเร่งสกิล', d: 'คูลดาวน์สกิล -15%', cost: 400, ap: u => { u.bonus.cdr += 0.15; } },
  { id: 'vamp', ic: '🔮', name: 'คริสตัลดูดพลัง', d: 'ดูดเลือดจากการโจมตี 12%', cost: 450, ap: u => { u.bonus.ls += 0.12; } },
  { id: 'core', ic: '⚡', name: 'แกนพลังเทคโน', d: 'พลังโจมตี +36 และชีวิต +220', cost: 800, ap: u => { u.bonus.atk += 36; u.bonus.hp += 220; u.hp += 220; } },
];
const PERKS = [
  { ic: '⚔️', name: 'คมความรู้', d: 'พลังโจมตี +8%', ap: u => { u.bonus.atkMul += 0.08; } },
  { ic: '❤️', name: 'ใจแกร่ง', d: 'พลังชีวิตสูงสุด +9%', ap: u => { u.bonus.hpMul += 0.09; u.hp += u.maxHp * 0.09; } },
  { ic: '⏱️', name: 'คิดไว', d: 'คูลดาวน์สกิล -8%', ap: u => { u.bonus.cdr += 0.08; } },
  { ic: '💨', name: 'ฝีเท้าไว', d: 'ความเร็ว +7%', ap: u => { u.bonus.spd += 0.07; } },
  { ic: '🩸', name: 'ฟื้นพลัง', d: 'ดูดเลือด +6%', ap: u => { u.bonus.ls += 0.06; } },
  { ic: '🎯', name: 'โจมตีรัว', d: 'ความเร็วโจมตี +10%', ap: u => { u.bonus.as += 0.1; } },
  { ic: '💰', name: 'นักลงทุน', d: 'ได้เหรียญทันที 250', ap: u => { G.gold += 250; } },
];

// ───────────────────────── ระบบเสียง ─────────────────────────
const Snd = {
  ctx: null, buf: {}, on: save.get('snd', true), music: null,
  init() { if (this.ctx) return; try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    ['voice/ma1', 'voice/ma2', 'voice/ma3', 'voice/ma4', 'voice/ma5', 'voice/mu1', 'voice/mu2', 'voice/mu3', 'voice/mh1', 'voice/mh2', 'voice/mh3', 'voice/mk1', 'voice/mk2', 'voice/fa1', 'voice/fa2', 'voice/fp1', 'voice/fp2', 'voice/fk1', 'voice/v_fight', 'voice/v_ko1', 'voice/v_ko2', 'hit1', 'hit2', 'swing1', 'swing2', 'slice1', 'shot', 'zap', 'boom', 'bigboom', 'ult', 'kill1', 'hurt', 'unlock', 'good', 'wrong', 'confirm', 'tap', 'win', 'lose', 'alarm', 'charge', 'whoosh', 'pop', 'fanfare', 'thunder', 'beam'].forEach(n =>
      fetch(SAGA + 'sfx/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).then(b => b && this.ctx.decodeAudioData(b)).then(d => { if (d) this.buf[n] = d; }).catch(() => { })); },
  play(n, v = 0.6, rate = 1) { if (!this.on || !this.ctx || !this.buf[n]) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = this.buf[n]; s.playbackRate.value = rate * rnd(0.96, 1.04); g.gain.value = v; s.connect(g).connect(this.ctx.destination); s.start(); },
  bgm(name) { if (this.music && this.music._n === name) return; if (this.music) this.music.pause(); if (!name) { this.music = null; return; }
    const a = new Audio(SAGA + 'music/' + name + '.mp3'); a.loop = true; a.volume = 0.32; a._n = name; this.music = a; if (this.on) a.play().catch(() => { }); },
  toggle() { this.on = !this.on; save.set('snd', this.on); if (this.music) this.on ? this.music.play().catch(() => { }) : this.music.pause(); },
};

// ───────────────────────── ฉาก three.js ─────────────────────────
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const LOWQ = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
renderer.setPixelRatio(Math.min(devicePixelRatio, LOWQ ? 1.5 : 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fd8ff);
scene.fog = new THREE.Fog(0xb8e4ff, 48, 120);
const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 400);
const CAM_OFF = new THREE.Vector3(0, 23, 18.5);
scene.add(new THREE.HemisphereLight(0xeaf6ff, 0x5a7a3a, 1.25));
const sun = new THREE.DirectionalLight(0xfff2d8, 1.6); sun.position.set(-30, 60, 30); scene.add(sun);
const loader = new THREE.TextureLoader();
const texCache = {};
function loadTex(url) { if (texCache[url]) return texCache[url]; texCache[url] = new Promise(res => loader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; res(t); }, undefined, () => res(null))); return texCache[url]; }
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const GLOW = canvasTex(64, 64, (g, w) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
const SHADOW = canvasTex(64, 64, (g, w) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(0.6, 'rgba(0,0,0,.28)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
const STAR = canvasTex(64, 64, (g) => { g.translate(32, 32); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 11 : 30; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); });

// ───────────────────────── บิลบอร์ด (ภาพหันหากล้อง) ─────────────────────────
const billboards = new Set();
class Sheet { constructor(tex) { this.tex = tex; this.cols = Math.max(1, Math.round(tex.image.width / FW)); this.rows = Math.max(1, Math.round(tex.image.height / FH)); } }
function makeSprite(tex, w, h, anchorY = 1, opts = {}) {
  const t = tex.clone(); t.needsUpdate = true;
  const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h * (anchorY - 0.5), 0);
  const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: opts.alphaTest ?? 0.42, depthWrite: true, fog: true, toneMapped: false });
  const m = new THREE.Mesh(geo, mat); m.userData.tex = t; billboards.add(m); scene.add(m); return m;
}
function setFrame(mesh, sheet, i, flip) {
  const t = mesh.userData.tex, c = i % sheet.cols, r = Math.floor(i / sheet.cols);
  t.repeat.set((flip ? -1 : 1) / sheet.cols, 1 / sheet.rows);
  t.offset.set((c + (flip ? 1 : 0)) / sheet.cols, 1 - (r + 1) / sheet.rows);
}
function shadowBlob(r) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 1.3), new THREE.MeshBasicMaterial({ map: SHADOW, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.04; m.renderOrder = 2; scene.add(m); return m; }
function removeMesh(m) { if (!m) return; scene.remove(m); billboards.delete(m); m.geometry?.dispose(); if (m.material) { m.material.map && m.material.map !== GLOW && m.material.map !== SHADOW && m.material.map !== STAR && m.userData.tex && m.material.map.dispose(); m.material.dispose(); } }

// ───────────────────────── ทรัพยากรภาพ ─────────────────────────
const A = { sheets: {}, art: {}, manifest: null };
async function loadArt() {
  try { A.manifest = await (await fetch(ART + 'manifest.json')).json(); } catch (e) { A.manifest = {}; }
  const names = Object.keys(A.manifest);
  await Promise.all(names.map(async n => { const t = await loadTex(ART + n + '.webp'); if (t) A.art[n] = t; }));
}
async function loadSheets(files) { await Promise.all(files.map(async f => { if (A.sheets[f]) return; const t = await loadTex(SHEET + f + '.webp'); if (t) A.sheets[f] = new Sheet(t); })); }
// ภาพสำรอง (ถ้ายังไม่มีไฟล์ภาพจาก GPT) วาดด้วยโค้ดเป็นรูปทรงง่าย ๆ
function fallbackArt(name) {
  const blue = /blue/.test(name), col = blue ? '#3ad0ff' : /red/.test(name) ? '#ff4a5a' : '#8fd06a';
  return canvasTex(128, 192, (g, w, h) => {
    g.fillStyle = col; g.strokeStyle = '#123'; g.lineWidth = 6;
    if (/tower/.test(name)) { g.fillRect(40, 40, 48, 140); g.strokeRect(40, 40, 48, 140); g.beginPath(); g.arc(64, 34, 24, 0, 7); g.fill(); g.stroke(); }
    else if (/core|shrine|fountain/.test(name)) { g.beginPath(); g.moveTo(64, 10); g.lineTo(110, 110); g.lineTo(64, 180); g.lineTo(18, 110); g.closePath(); g.fill(); g.stroke(); }
    else if (/^m_/.test(name)) { g.beginPath(); g.arc(64, 120, 44, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(80, 110, 10, 0, 7); g.fill(); }
    else { g.fillStyle = '#3a8a3a'; g.beginPath(); g.arc(64, 80, 54, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#6a4a2a'; g.fillRect(56, 120, 16, 66); }
  });
}
function artTex(name) { return A.art[name] || (A.art[name] = fallbackArt(name)); }
function artAspect(name) { const m = A.manifest[name]; if (m) return m[0] / m[1]; const t = A.art[name]; return t?.image ? t.image.width / t.image.height : 0.67; }

// ───────────────────────── แผนที่ ─────────────────────────
async function buildMap() {
  const [grass, path, water] = await Promise.all(['tex-grass', 'tex-path', 'tex-water'].map(n => loadTex(ART + n + '.webp')));
  const rep = (t, x, y) => { if (!t) return t; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); t.anisotropy = 4; return t; };
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 90), new THREE.MeshStandardMaterial({ color: grass ? 0xffffff : 0x6fbf4a, map: rep(grass, 44, 17), roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; scene.add(ground);
  // แม่น้ำกลางแผนที่
  const wmat = new THREE.MeshStandardMaterial({ color: water ? 0xffffff : 0x3ac8e8, map: rep(water?.clone?.() || water, 3, 12), roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.95 });
  const river = new THREE.Mesh(new THREE.PlaneGeometry(12, 90), wmat); river.rotation.x = -Math.PI / 2; river.position.y = 0.02; scene.add(river); G.water = wmat.map;
  // ขอบเลนจาง ๆ ด้วย alphaMap
  const fade = canvasTex(4, 64, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#000'); l.addColorStop(0.14, '#fff'); l.addColorStop(0.86, '#fff'); l.addColorStop(1, '#000'); g.fillStyle = l; g.fillRect(0, 0, w, h); });
  fade.colorSpace = THREE.NoColorSpace;
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(156, 15), new THREE.MeshStandardMaterial({ color: path ? 0xffffff : 0xc8b48a, map: rep(path, 48, 4.6), alphaMap: fade, transparent: true, roughness: 0.95 }));
  lane.rotation.x = -Math.PI / 2; lane.position.y = 0.05; lane.renderOrder = 1; scene.add(lane);
  for (const sx of [-1, 1]) {   // ลานฐานทั้งสองฝั่ง
    const pt = path ? path.clone() : null; if (pt) { pt.repeat.set(8, 8); pt.needsUpdate = true; }
    const pad = new THREE.Mesh(new THREE.CircleGeometry(13, 48), new THREE.MeshStandardMaterial({ color: sx < 0 ? 0xd8f2ff : 0xffe0dc, map: pt, roughness: 0.9 }));
    pad.rotation.x = -Math.PI / 2; pad.position.set(sx * 70, 0.06, 0); scene.add(pad);
    const ring = new THREE.Mesh(new THREE.RingGeometry(12.4, 13.2, 64), new THREE.MeshBasicMaterial({ color: sx < 0 ? 0x3ad0ff : 0xff4a5a, transparent: true, opacity: 0.7 }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(sx * 70, 0.08, 0); scene.add(ring);
  }
  for (const px of POCKETS) {   // ลานช่องป่า (บอสอยู่กลางแม่น้ำบนแท่นหิน)
    const pt = path ? path.clone() : null; if (pt) { pt.repeat.set(6, 6); pt.needsUpdate = true; }
    const r = px === 0 ? 7.5 : 6.6, pad = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshStandardMaterial({ color: px === 0 ? 0xfff0c8 : 0xe8ffe0, map: pt, roughness: 0.95, transparent: true, opacity: 0.95 }));
    pad.rotation.x = -Math.PI / 2; pad.position.set(px, 0.07, -14.5); scene.add(pad);
    const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.4, r, 64), new THREE.MeshBasicMaterial({ color: px === 0 ? 0xffd25a : px < 0 ? 0xff8a4a : 0x6ad8ff, transparent: true, opacity: 0.6 })); ring.rotation.x = -Math.PI / 2; ring.position.set(px, 0.09, -14.5); scene.add(ring);
    const link = new THREE.Mesh(new THREE.PlaneGeometry(5, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, map: pt, roughness: 0.95 })); link.rotation.x = -Math.PI / 2; link.position.set(px, 0.065, -9.5); scene.add(link);
  }
  // ต้นไม้ พุ่มไม้ หิน สองข้างเลน
  const props = [['tree1', 7.5, 1.3], ['tree2', 8.5, 1], ['bush', 3.2, 1.4], ['rocks', 2.6, 1.1], ['crystals', 3.2, 0.8], ['lantern', 2.8, 0.5]];
  for (let x = -96; x <= 96; x += 3.6) for (const side of [-1, 1]) {
    if (rng() < 0.12) continue;
    const near = rng() < 0.55, z = side * (near ? rnd(11.2, 15) : rnd(15, 30));
    if (side < 0 && POCKETS.some(px => Math.abs(x - px) < 10) && z > -25) continue;   // เว้นช่องป่า
    if (side > 0 && z < 30) { const low = [props[2], props[3]]; const q = low[Math.floor(rng() * 2)]; if (z > 17 && rng() < 0.6) continue;   // ฝั่งกล้อง: ของเตี้ยเท่านั้น ไม่บังเลน
      const h = q[1] * rnd(0.7, 1), sp = makeSprite(artTex(q[0]), h * artAspect(q[0]), h, 1, { alphaTest: 0.5 }); setFrame(sp, { cols: 1, rows: 1 }, 0, rng() < 0.5); sp.position.set(x + rnd(-1, 1), 0, z); continue; }
    if (Math.abs(x) < 7 && Math.abs(z) < 40) { if (rng() < 0.7) continue; }
    let k = rng(), p = props[0]; let acc = 0; const tot = props.reduce((s, q) => s + q[2], 0);
    for (const q of props) { acc += q[2] / tot; if (k <= acc) { p = q; break; } }
    if (!near && (p[0] === 'lantern')) p = props[0];
    const h = p[1] * rnd(0.85, 1.2), sp = makeSprite(artTex(p[0]), h * artAspect(p[0]), h, 1, { alphaTest: 0.5 });
    setFrame(sp, { cols: 1, rows: 1 }, 0, rng() < 0.5); sp.position.set(x + rnd(-1, 1), 0, z);
    if (h > 4) shadowBlob(h * 0.28).position.set(sp.position.x + 0.6, 0.03, z);
  }
  // หินขอบแม่น้ำ / โคมไฟริมเลน
  for (const sx of [-1, 1]) for (const zz of [-10.4, 10.4]) { const sp = makeSprite(artTex('lantern'), 2.6 * artAspect('lantern'), 2.6, 1); setFrame(sp, { cols: 1, rows: 1 }, 0, false); sp.position.set(sx * 7.5, 0, zz); }
}

// ───────────────────────── เอฟเฟกต์ ─────────────────────────
const FX = [];
function fxSprite(color, size, opts = {}) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: opts.map || GLOW, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: opts.op ?? 1, toneMapped: false })); m.scale.set(size, size, 1); m.renderOrder = 10; scene.add(m); return m; }
function addFx(o) { FX.push(Object.assign({ t: 0, life: 0.4 }, o)); }
function burst(x, y, z, color, n = 10, sp = 6, size = 0.6, life = 0.45) {
  for (let i = 0; i < n; i++) { const m = fxSprite(color, size * rnd(0.6, 1.3)); m.position.set(x, y, z); const a = rnd(0, Math.PI * 2), e = rnd(-0.3, 1.1);
    addFx({ m, life: life * rnd(0.7, 1.2), vx: Math.cos(a) * sp * rnd(0.4, 1), vy: e * sp * 0.7, vz: Math.sin(a) * sp * rnd(0.4, 1), g: -12, s0: m.scale.x }); }
}
function ringFx(x, z, r, color, life = 0.45, grow = 1.4, width = 0.35, op = 0.9) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r - width, r, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.12, z); m.renderOrder = 9; scene.add(m); addFx({ m, life, grow, op });
}
function arcFx(x, z, ang, r, color, spread = 1.9, life = 0.28) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r * 0.35, r, 32, 1, -spread / 2, spread), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = ang; m.position.set(x, 0.9, z); m.renderOrder = 9; scene.add(m); addFx({ m, life, grow: 1.25, op: 0.85 });
}
function diskFx(x, z, r, color, life, op = 0.35) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.1, z); m.renderOrder = 8; scene.add(m); addFx({ m, life, op, pulse: true }); return m;
}
function tickFx(dt) {
  for (let i = FX.length - 1; i >= 0; i--) {
    const f = FX[i]; f.t += dt; const k = f.t / f.life;
    if (k >= 1) { scene.remove(f.m); f.m.geometry?.dispose(); f.m.material.dispose(); FX.splice(i, 1); continue; }
    if (f.vx !== undefined) { f.vy += (f.g || 0) * dt; f.m.position.x += f.vx * dt; f.m.position.y = Math.max(0.1, f.m.position.y + f.vy * dt); f.m.position.z += f.vz * dt; f.m.scale.setScalar(f.s0 * (1 - k * 0.7)); f.m.material.opacity = 1 - k; }
    else if (f.grow) { const s = 1 + (f.grow - 1) * k; f.m.scale.set(s, s, s); f.m.material.opacity = f.op * (1 - k); }
    else if (f.pulse) f.m.material.opacity = f.op * (0.6 + 0.4 * Math.sin(f.t * 14)) * (k > 0.8 ? (1 - k) * 5 : 1);
    else if (f.fall) { f.m.position.y = f.y0 * (1 - k); }
  }
}

// ───────────────────────── ตัวเลขลอย / หลอดเลือด (DOM) ─────────────────────────
const floats = [], floatsEl = $('#floats'), barsEl = $('#bars');
const V = new THREE.Vector3();
function toScreen(x, y, z) { V.set(x, y, z).project(camera); return [(V.x * 0.5 + 0.5) * innerWidth, (-V.y * 0.5 + 0.5) * innerHeight, V.z < 1]; }
function floatText(x, y, z, txt, color = '#fff', size = 18) {
  const el = document.createElement('span'); el.textContent = txt; el.style.color = color; el.style.fontSize = size + 'px'; floatsEl.appendChild(el);
  floats.push({ el, x: x + rnd(-0.4, 0.4), y, z, t: 0 }); if (floats.length > 40) { floats[0].el.remove(); floats.shift(); }
}
function tickFloats(dt) { for (let i = floats.length - 1; i >= 0; i--) { const f = floats[i]; f.t += dt; if (f.t > 0.9) { f.el.remove(); floats.splice(i, 1); continue; } const [sx, sy] = toScreen(f.x, f.y + f.t * 2.2, f.z); f.el.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,-50%) scale(${f.t < 0.12 ? 1.4 - f.t * 3 : 1})`; f.el.style.opacity = f.t > 0.6 ? (0.9 - f.t) / 0.3 : 1; } }

// ───────────────────────── สถานะเกม ─────────────────────────
const G = { timers: [], dragon: [0, 0], units: [], shots: [], time: 0, paused: true, over: false, gold: 0, kills: [0, 0], wave: 0, nextWave: 4, hero: null, foe: null, cfg: null, qAsked: 0, qRight: 0, used: new Set(), shrine: null, water: null, shake: 0 };

// ───────────────────────── หน่วย (ฮีโร่ ลูกน้อง ป้อม ฐาน) ─────────────────────────
let UID = 1;
class Unit {
  constructor(o) {
    Object.assign(this, { id: UID++, team: BLUE, kind: 'minion', x: 0, z: 0, r: 0.6, hp: 100, maxHp: 100, atk: 10, range: 1.5, aspd: 1, speed: 3, alive: true, face: 1, cd: 0, target: null, stun: 0, slow: 0, shield: 0, shieldT: 0, lastHurt: -9, lastHitBy: null, h: 2 }, o);
    G.units.push(this);
  }
  get foe() { return this.team === BLUE ? RED : BLUE; }
  pos() { return this; }
}
// หลอดเลือด DOM
function makeBar(u, cls, big) { const d = document.createElement('div'); d.className = 'hb ' + cls + (big ? ' big' : ''); d.innerHTML = '<i></i>'; d.style.width = (big ? 74 : u.kind === 'minion' ? 34 : 60) + 'px'; barsEl.appendChild(d); u.bar = d; u.barI = d.firstChild; }
function makeTag(u, txt, color) { const d = document.createElement('div'); d.className = 'tag'; d.textContent = txt; d.style.color = color; barsEl.appendChild(d); u.tag = d; }

// ภาพตัวละคร
class Actor {
  constructor(sheets, anims, height, flipBase = false) {
    this.sheets = sheets; this.anims = anims; this.h = height; const any = sheets[Object.keys(sheets)[0]];
    this.mesh = makeSprite(any.tex, height * FW / FH / 0.76 * 0.76 * 1.0, height, FOOT); this.cur = null; this.t = 0; this.flip = false; this.once = null;
  }
  play(name, force) { if (!this.anims[name]) name = 'idle'; if (this.cur === name && !force) return; this.cur = name; this.t = 0; const a = this.anims[name]; this.once = a[3] ? null : name; }
  dur(name) { const a = this.anims[name] || this.anims.idle; return a[1].length / a[2]; }
  update(dt, facing) {
    const a = this.anims[this.cur] || this.anims.idle; this.t += dt; let i = Math.floor(this.t * a[2]);
    if (a[3]) i %= a[1].length; else if (i >= a[1].length) i = a[1].length - 1;
    const sh = this.sheets[a[0]] || this.sheets.act || this.sheets.move; if (sh.tex !== this.mesh.userData.srcTex) { this.mesh.userData.srcTex = sh.tex; const t = sh.tex.clone(); t.needsUpdate = true; this.mesh.material.map.dispose(); this.mesh.material.map = t; this.mesh.userData.tex = t; }
    setFrame(this.mesh, sh, a[1][i], facing < 0);
    return !a[3] && this.t >= a[1].length / a[2];
  }
}
// ฮีโร่แบบภาพท่า (GPT วาด 6 ท่า: ยืน วิ่ง ง้าง ฟัน ร่ายสกิล โดนตี) ขยับด้วยโค้ด: กระโดดตอนวิ่ง เอียงตัว ยืดหด
const POSES = ['idle', 'run', 'wind', 'strike', 'cast', 'hurt'];
class PoseActor {
  constructor(key, height) {
    this.cur = null; this.t = 0; this.yo = 0; this.anims = { idle: 1, run: 1, attack: 1, skill: 1, buff: 1, hurt: 1, ko: 1, dash: 1 };
    const base = A.manifest[key + '-idle'], k = height / base[1]; this.parts = {};
    for (const p of POSES) { const n = key + '-' + p, m = A.manifest[n] || base, tex = A.art[n] || A.art[key + '-idle'], w = m[0] * k, h = m[1] * k, ax = m[2] ?? 0.5;
      const geo = new THREE.PlaneGeometry(w, h); geo.translate((0.5 - ax) * w, h / 2, 0); this.parts[p] = { geo, tex }; }
    this.mesh = new THREE.Mesh(this.parts.idle.geo, new THREE.MeshBasicMaterial({ map: this.parts.idle.tex, transparent: true, alphaTest: 0.4, toneMapped: false }));
    billboards.add(this.mesh); scene.add(this.mesh); this.show = 'idle';
  }
  play(name, force) { if (this.cur === name && !force) return; this.cur = name; this.t = 0; }
  dur(name) { return { attack: 0.3, skill: 0.42, buff: 0.42, hurt: 0.24 }[name] || 0.3; }
  set(p) { if (this.show === p) return; this.show = p; const P = this.parts[p]; this.mesh.geometry = P.geo; this.mesh.material.map = P.tex; }
  update(dt, facing) {
    this.t += dt; const t = this.t; let sx = 1, sy = 1, rot = 0, yo = 0, done = false, pose = 'idle';
    switch (this.cur) {
      case 'run': case 'dash': { pose = 'run'; const ph = t * 11; yo = Math.abs(Math.sin(ph)) * 0.32; sy = 1 + Math.cos(ph * 2) * 0.035; sx = 1 - Math.cos(ph * 2) * 0.02; rot = -0.07; break; }
      case 'attack': pose = t < 0.08 ? 'wind' : 'strike'; sx = t < 0.08 ? 0.96 : 1 + 0.06 * Math.max(0, 1 - (t - 0.08) / 0.2); rot = t < 0.08 ? 0.05 : -0.05; done = t >= 0.3; break;
      case 'skill': case 'buff': pose = t < 0.07 ? 'wind' : 'cast'; sy = 1 + Math.sin(Math.min(1, t / 0.42) * Math.PI) * 0.07; done = t >= 0.42; break;
      case 'hurt': pose = 'hurt'; rot = 0.1; sx = 0.97; done = t >= 0.24; break;
      case 'ko': pose = 'hurt'; rot = Math.min(1.3, t * 4.5); break;
      default: pose = 'idle'; sy = 1 + Math.sin(t * 3.2) * 0.02;
    }
    this.set(pose); this.mesh.scale.set(sx * (facing < 0 ? -1 : 1), sy, 1); this.mesh.userData.rot = rot * (facing < 0 ? -1 : 1); this.yo = yo;
    return done;
  }
}
function heroSheets(files) { const s = {}; for (const [k, f] of Object.entries(files)) if (A.sheets[f]) s[k] = A.sheets[f]; return s; }

function spawnHero(team, def, isPlayer) {
  const kit = def.kit, b = def.base, d = G.cfg.diff;
  const u = new Unit({ team, kind: 'hero', player: isPlayer, def, kit, x: team === BLUE ? -X_FOUNT + 2 : X_FOUNT - 2, z: 0, r: 0.85, h: 4.2 * (def.scale || 1), lv: 1, xp: 0, base: b, speed: b.speed,
    bonus: { atk: 0, hp: 0, spd: 0, cdr: 0, ls: 0, atkMul: 0, hpMul: 0, as: 0 }, skCd: [0, 0, 0], dead: 0, buff: 0, emp: 0, spin: 0, items: [], pending: 0, recall: 0, kills: 0, deaths: 0 });
  u.dmgMul = isPlayer ? 1 : d.dmg; u.hpMul = isPlayer ? 1 : d.hp;
  recalc(u); u.hp = u.maxHp;
  u.actor = def.pose && A.manifest[def.pose + '-idle'] ? new PoseActor(def.pose, HERO_H * (def.scale || 1)) : new Actor(heroSheets(def.sheets), def.anims, 4.1 * (def.scale || 1)); u.actor.play('idle');
  u.shadow = shadowBlob(0.95); makeBar(u, isPlayer ? 'me' : team === BLUE ? 'b' : 'r', true); makeTag(u, (isPlayer ? '' : '') + def.name, isPlayer ? '#9fffb0' : def.css);
  u.face = team === BLUE ? 1 : -1;
  return u;
}
function recalc(u) {
  const b = u.base, L = u.lv - 1, B = u.bonus, oldMax = u.maxHp || 1;
  u.maxHp = Math.round((b.hp + b.hpL * L + B.hp) * (1 + B.hpMul) * (u.hpMul || 1));
  u.atk = (b.atk + b.atkL * L + B.atk) * (1 + B.atkMul);
  u.range = b.range; u.aspd = b.aspd * (1 + 0.02 * L + B.as); u.speed = b.speed * (1 + B.spd);
  if (u.hp) u.hp = Math.min(u.maxHp, u.hp * u.maxHp / oldMax);
}
const MINION = {
  melee: { hp: 430, atk: 22, range: 1.7, aspd: 1.1, speed: 3.3, gold: 22, xp: 40, h: 1.5, r: 0.55 },
  ranged: { hp: 300, atk: 28, range: 6.2, aspd: 0.9, speed: 3.3, gold: 18, xp: 34, h: 1.45, r: 0.5 },
  siege: { hp: 950, atk: 58, range: 7, aspd: 0.6, speed: 2.7, gold: 50, xp: 80, h: 2.3, r: 0.85 },
};
function spawnMinion(team, type, i) {
  const s = MINION[type], dk = G.dragon[team] ? 1.6 : 1, mk = (team === RED ? G.cfg.diff.mob : 1) * dk, k = (1 + 0.05 * G.wave) * mk, ak = (1 + 0.035 * G.wave) * mk;
  const x = team === BLUE ? -X_CORE + 5 : X_CORE - 5, z = [-1.8, 0, 1.8, -0.9, 0.9, 0][i % 6] + rnd(-0.3, 0.3);
  const u = new Unit({ team, kind: 'minion', type, x: x - (team === BLUE ? 1 : -1) * Math.floor(i / 3) * 1.6, z, r: s.r, hp: s.hp * k, maxHp: s.hp * k, atk: s.atk * ak, range: s.range, aspd: s.aspd, speed: s.speed, gold: s.gold, xp: s.xp, h: s.h, lane: z });
  const name = 'm_' + (team === BLUE ? 'blue' : 'red') + '_' + type, tex = artTex(name), h = s.h * (G.dragon[team] ? 1.3 : 1.05);
  u.mesh = makeSprite(tex, h * artAspect(name), h, 1); u.flipArt = team === RED; setFrame(u.mesh, { cols: 1, rows: 1 }, 0, team === RED);
  u.shadow = shadowBlob(s.r * 1.3); u.bob = rnd(0, 6); makeBar(u, team === BLUE ? 'b' : 'r');
  return u;
}
function spawnStructure(team, kind, x, hp, name, h) {
  const u = new Unit({ team, kind, x, z: 0, r: kind === 'core' ? 3 : 1.9, hp, maxHp: hp, atk: kind === 'core' ? 150 : 175, range: kind === 'core' ? 8.5 : 9.5, aspd: 0.95, speed: 0, h, heroStack: 0 });
  u.mesh = makeSprite(artTex(name), h * artAspect(name), h, 1, { alphaTest: 0.5 }); setFrame(u.mesh, { cols: 1, rows: 1 }, 0, false);
  u.mesh.position.set(x, 0, 0); u.shadow = shadowBlob(u.r * 1.4); u.shadow.position.set(x + 0.8, 0.03, 0);
  makeBar(u, team === BLUE ? 'b' : 'r', true);
  const rr = new THREE.Mesh(new THREE.RingGeometry(u.range - 0.15, u.range, 64), new THREE.MeshBasicMaterial({ color: team === BLUE ? 0x3ad0ff : 0xff4a5a, transparent: true, opacity: 0, depthWrite: false }));
  rr.rotation.x = -Math.PI / 2; rr.position.set(x, 0.1, 0); scene.add(rr); u.rangeRing = rr;
  return u;
}
function buildBases() {
  G.struct = {
    bOut: spawnStructure(BLUE, 'tower', -X_OUT, 4300, 'tower_blue', 7.2), bIn: spawnStructure(BLUE, 'tower', -X_IN, 5100, 'tower_blue', 7.2), bCore: spawnStructure(BLUE, 'core', -X_CORE, 7000, 'core_blue', 6.6),
    rOut: spawnStructure(RED, 'tower', X_OUT, 4300, 'tower_red', 7.2), rIn: spawnStructure(RED, 'tower', X_IN, 5100, 'tower_red', 7.2), rCore: spawnStructure(RED, 'core', X_CORE, 7000, 'core_red', 6.6),
  };
  const s = G.struct; s.bIn.guard = s.bOut; s.bCore.guard = s.bIn; s.rIn.guard = s.rOut; s.rCore.guard = s.rIn;
  for (const [x, nm] of [[-X_FOUNT, 'fountain'], [X_FOUNT, 'fountain']]) { const m = makeSprite(artTex(nm), 3.8 * artAspect(nm), 3.8, 1); setFrame(m, { cols: 1, rows: 1 }, 0, false); m.position.set(x, 0, 0); if (x > 0) m.material.color.set(0xffb0b0); }
  // ศาลความรู้
  const sh = makeSprite(artTex('shrine'), 4.2 * artAspect('shrine'), 4.2, 1); setFrame(sh, { cols: 1, rows: 1 }, 0, false); sh.position.set(SHRINE.x, 0, SHRINE.z);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.75, 48), new THREE.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.85, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(SHRINE.x, 0.12, SHRINE.z); scene.add(ring);
  const fill = new THREE.Mesh(new THREE.CircleGeometry(2.4, 48, Math.PI / 2, 0.0001), new THREE.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.45, depthWrite: false }));
  fill.rotation.x = -Math.PI / 2; fill.position.set(SHRINE.x, 0.13, SHRINE.z); scene.add(fill);
  G.shrine = { mesh: sh, ring, fill, ready: 50, prog: 0, who: null, glow: fxSprite(0xffd25a, 3.5, { op: 0.6 }) };
  G.shrine.glow.position.set(SHRINE.x, 3.2, SHRINE.z);
}

// ───────────────────────── มอนสเตอร์ป่า / บอสมังกรกลไก / ลูกแก้วฟื้นพลัง ─────────────────────────
const NEUT = {
  beetle: { hp: 1700, atk: 46, range: 2.4, aspd: 0.9, speed: 4.6, h: 2.5, r: 1.2, xp: 150, gold: 90, art: 'n_beetle' },
  beetle_s: { hp: 520, atk: 16, range: 1.8, aspd: 1, speed: 4.6, h: 1.25, r: 0.6, xp: 40, gold: 25, art: 'n_beetle_s' },
  golem: { hp: 1900, atk: 42, range: 2.4, aspd: 0.8, speed: 4.2, h: 2.8, r: 1.3, xp: 150, gold: 90, art: 'n_golem' },
  golem_s: { hp: 560, atk: 15, range: 1.8, aspd: 1, speed: 4.2, h: 1.3, r: 0.6, xp: 40, gold: 25, art: 'n_golem_s' },
  dragon: { hp: 5400, atk: 70, range: 4.2, aspd: 0.55, speed: 3.2, h: 5.4, r: 2.5, xp: 320, gold: 300, art: 'n_dragon' },
};
const CAMPS = [{ id: 'fire', x: -18, z: -14, list: [['beetle', 0, 0], ['beetle_s', -2.6, 1.6], ['beetle_s', 2.6, 1.6]], first: 30, again: 80 },
  { id: 'ice', x: 18, z: -14, list: [['golem', 0, 0], ['golem_s', -2.6, 1.6], ['golem_s', 2.6, 1.6]], first: 30, again: 80 },
  { id: 'boss', x: 0, z: -15, list: [['dragon', 0, 0]], first: 150, again: 150 }];
function spawnNeutral(type, x, z, camp) {
  const s = NEUT[type], k = 1 + G.time / 360;
  const u = new Unit({ team: 2, kind: 'neutral', type, camp, x, z, hx: x, hz: z, r: s.r, hp: s.hp * k, maxHp: s.hp * k, atk: s.atk * k, range: s.range, aspd: s.aspd, speed: s.speed, h: s.h, xp: s.xp, gold: s.gold, face: x > 0 ? -1 : 1 });
  const h = s.h * 1.1; u.mesh = makeSprite(artTex(s.art), h * artAspect(s.art), h, 1); setFrame(u.mesh, { cols: 1, rows: 1 }, 0, u.face < 0);
  u.shadow = shadowBlob(s.r * 1.25); u.bob = rnd(0, 6); makeBar(u, 'n', type === 'dragon'); if (type === 'dragon') { u.slamT = 3; makeTag(u, 'มังกรกลไก', '#ffd25a'); }
  ringFx(x, z, s.r * 1.6, 0xffe080, 0.6, 1.6); return u;
}
function campTick(dt) {
  for (const c of CAMPS) { if (c.next === undefined) c.next = c.first; if (c.alive) continue; c.next -= dt;
    if (c.next <= 0) { c.alive = c.list.map(([t, dx, dz]) => spawnNeutral(t, c.x + dx, c.z + dz, c)); if (c.id === 'boss') announce('มังกรกลไกปรากฏตัวแล้ว!', 'ล้มได้ ลูกน้องของเราจะแข็งแกร่งขึ้น 2 ระลอก', '#ffd25a'); } }
}
function neutralThink(u, dt) {
  u.cd -= dt; const far = Math.hypot(u.x - u.hx, u.z - u.hz);
  let t = u.aggro; if (t && (!t.alive || (t.kind === 'hero' && t.dead) || Math.hypot(t.x - u.hx, t.z - u.hz) > 12)) t = u.aggro = null;
  if (!t && u.lastHitBy && u.lastHitBy.alive && u.lastHitBy.team !== 2 && G.time - u.lastHurt < 0.3 && !(u.lastHitBy.kind === 'hero' && u.lastHitBy.dead)) { t = u.aggro = u.lastHitBy; for (const m of u.camp.alive || []) if (m.alive && !m.aggro) m.aggro = t; }
  if (!t) { if (far > 0.4) { moveUnit(u, u.hx - u.x, u.hz - u.z, u.speed * 1.5, dt); } u.hp = Math.min(u.maxHp, u.hp + u.maxHp * (far > 0.4 ? 0.3 : 0.15) * dt); return; }
  if (u.type === 'dragon' && (u.slamT -= dt) <= 0) bossSlam(u, t);
  const d = dist(u, t) - t.r;
  if (d > u.range) moveUnit(u, t.x - u.x, t.z - u.z, u.speed, dt);
  else if (u.cd <= 0) { u.cd = 1 / u.aspd; u.lunge = 0.25; u.face = t.x >= u.x ? 1 : -1; later(() => { if (u.alive && t.alive && !(t.kind === 'hero' && t.dead) && dist(u, t) < u.range + t.r + 1.2) { damage(u, t, u.atk); if (u.type === 'dragon') { burst(t.x, 1, t.z, 0xffc040, 10, 7, 0.6); Snd.play('slam', 0.5); } } }, 200); }
}
function bossSlam(u, t) {
  u.slamT = 5.5; const c = { x: t.x, z: t.z }; diskFx(c.x, c.z, 4.4, 0xff2a2a, 1.15, 0.42); ringFx(c.x, c.z, 4.4, 0xff4a4a, 1.15, 1, 0.25, 0.9); Snd.play('alarm', 0.35);
  if (t.player) banner('มังกรจะทุบพื้น! หลบออกจากวงแดง', '#ff8a8a', 1100);
  later(() => { if (!u.alive || G.over) return; burst(c.x, 0.5, c.z, 0xffb040, 30, 12, 0.9, 0.6); ringFx(c.x, c.z, 4.4, 0xffd080, 0.5, 1.6, 0.6); Snd.play('bigboom', 0.6); shake(0.6);
    for (const h of G.units) if (h.alive && h.kind === 'hero' && !h.dead && dist(h, c) < 4.4 + h.r) { damage(u, h, 200 + G.time * 0.35, { big: true }); h.stun = G.time + 0.6; } }, 1150);
}
function neutralDie(u, src) {
  const c = u.camp; burst(u.x, 1.2, u.z, 0xffe080, 16, 8, 0.7); G.dying.push({ m: u.mesh, t: 0, big: u.type === 'dragon' }); u.mesh = null;
  if (u.bar) { u.bar.remove(); u.bar = null; } if (u.tag) { u.tag.remove(); u.tag = null; } if (u.shadow) { scene.remove(u.shadow); u.shadow = null; }
  const killer = src?.kind === 'hero' ? src : null;
  if (killer) { gainXp(killer, u.xp); if (killer.player) { G.gold += u.gold; floatText(u.x, 3, u.z, '+' + u.gold, '#ffd25a', 18); coinFly(u.x, 2, u.z, u.gold); } else killer.gold = (killer.gold || 0) + u.gold;
    if (u.type === 'beetle') { killer.fire = G.time + 70; if (killer.player) announce('ได้พลังเพลิง!', 'ตีแรงขึ้น 18% และทำให้ศัตรูช้าลง 70 วินาที', '#ff9a5a'); }
    if (u.type === 'golem') { killer.ice = G.time + 70; if (killer.player) announce('ได้พลังคริสตัล!', 'สกิลคูลดาวน์เร็วขึ้น 25% และฟื้นพลัง 70 วินาที', '#7ad8ff'); }
    if (u.type === 'dragon') { G.dragon[killer.team] = 2; Snd.play('fanfare', 0.7); announce(killer.player ? 'ล้มมังกรกลไกได้!' : 'ศัตรูล้มมังกรกลไก!', killer.player ? 'ลูกน้องของเราจะแข็งแกร่งขึ้น 2 ระลอก' : 'ลูกน้องศัตรูจะแข็งแกร่งขึ้น ระวัง!', killer.player ? '#ffd25a' : '#ff8a8a'); } }
  if (c && c.alive.every(m => !m.alive)) { c.alive = null; c.next = c.again; }
}
const ORBS = [{ x: -15, z: 6.2 }, { x: 15, z: 6.2 }];
function orbTick(dt) {
  for (const o of ORBS) {
    if (o.next === undefined) o.next = 40;
    if (!o.mesh) { o.next -= dt; if (o.next <= 0) { o.mesh = makeSprite(artTex('n_orb'), 1.6 * artAspect('n_orb'), 1.6, 1); setFrame(o.mesh, { cols: 1, rows: 1 }, 0, false); o.mesh.position.set(o.x, 0, o.z); o.ring = diskFx(o.x, o.z, 1.3, 0x5aff8a, 999, 0.3); } continue; }
    o.mesh.position.y = 0.2 + Math.sin(G.time * 3) * 0.15;
    const h = G.units.find(u => u.kind === 'hero' && !u.dead && Math.hypot(u.x - o.x, u.z - o.z) < 1.9);
    if (h) { h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.25); h.haste = G.time + 2.5; burst(o.x, 1, o.z, 0x6aff9a, 20, 6, 0.6); ringFx(o.x, o.z, 2, 0x6aff9a, 0.5, 1.8); Snd.play('good', 0.5);
      if (h.player) floatText(h.x, 4.5, h.z, '+' + Math.round(h.maxHp * 0.25) + ' ❤', '#7aff9a', 22);
      removeMesh(o.mesh); o.mesh = null; if (o.ring) { o.ring.material.opacity = 0; const f = FX.find(f => f.m === o.ring); if (f) f.life = 0; } o.next = 40; }
  }
}
// ───────────────────────── ความเสียหาย ─────────────────────────
function damage(src, tgt, amount, o = {}) {
  if (!tgt.alive || (tgt.kind === 'hero' && tgt.dead)) return 0;
  if (tgt.guard && tgt.guard.alive) { if (src?.kind === 'hero' && src.player) banner('ต้องทำลายป้อมด้านหน้าก่อน', '#ffd25a', 900); return 0; }
  let d = amount * (src?.dmgMul || 1);
  if (src?.buff > G.time) d *= 1.25; if (src?.fire > G.time) d *= 1.18;
  if (tgt.kind === 'tower' || tgt.kind === 'core') { const near = G.units.some(m => m.alive && m.kind === 'minion' && m.team === src?.team && dist(m, tgt) < 11); if (!near) d *= 0.35; if (src?.kind === 'hero') d *= 0.56; }
  if (tgt.kind === 'hero' && tgt.spin > G.time) d *= 0.8;
  if (tgt.shield > 0 && tgt.shieldT > G.time) { const a = Math.min(tgt.shield, d); tgt.shield -= a; d -= a; }
  d = Math.round(d); tgt.hp -= d; tgt.lastHurt = G.time; if (src) tgt.lastHitBy = src;
  if (src?.kind === 'hero' && src.bonus?.ls) src.hp = Math.min(src.maxHp, src.hp + d * src.bonus.ls);
  if (tgt.kind === 'hero' && tgt.recall) cancelRecall(tgt);
  if (src?.kind === 'hero' && tgt.kind === 'hero') src.lastHeroAtk = G.time;
  // ตัวเลขดาเมจ (เฉพาะที่เกี่ยวกับผู้เล่น)
  if (d > 0 && (src === G.hero || tgt === G.hero)) floatText(tgt.x, (tgt.h || 2) + 0.6, tgt.z, o.crit ? d + '!' : d, tgt === G.hero ? '#ff6a6a' : o.crit ? '#ffd25a' : '#fff', o.crit ? 32 : o.big ? 26 : 18);
  if (o.crit && src === G.hero) { G.hitstop = 0.06; shake(0.18); burst(tgt.x, 1.6, tgt.z, 0xffd25a, 10, 8, 0.6); Snd.play('slice1', 0.5, 1.2); }
  if (tgt.kind === 'hero' && tgt.actor && tgt.actor.cur !== 'attack' && tgt.actor.cur !== 'skill' && rnd(0, 1) < 0.35) { tgt.actor.play('hurt', true); tgt.hurtT = G.time + 0.22; }
  if (tgt.mesh || tgt.actor) { tgt.flash = 0.12; }
  if (tgt.hp <= 0) kill(tgt, src);
  return d;
}
function kill(u, src) {
  u.hp = 0;
  if (u.kind === 'hero') {
    u.dead = G.time + 5 + u.lv * 1.3; u.deaths++; u.revAsked = false; u.actor.play('ko', true); u.recall = 0; G.kills[u.foe]++;
    const killer = src?.kind === 'hero' ? src : G.units.find(h => h.kind === 'hero' && h.team === u.foe && !h.dead);
    const shut = (u.streak || 0) >= 3; u.streak = 0; G.anyKill = (G.anyKill || 0) + 1;
    if (killer) { gainXp(killer, 110 + u.lv * 12); killer.streak = (killer.streak || 0) + 1; const bonus = 220 + (shut ? 150 : 0);
      if (killer.player) { G.gold += bonus; floatText(u.x, 3.5, u.z, '+' + bonus + ' 💰', '#ffd25a', 22); coinFly(u.x, 2, u.z, bonus); } else killer.gold = (killer.gold || 0) + bonus; killer.kills++; }
    Snd.play('kill1', 0.8); Snd.play('voice/v_ko' + (1 + Math.floor(Math.random() * 2)), 0.7); voice(u, 'ko'); burst(u.x, 1.4, u.z, u.def.color, 22, 9, 0.9); shake(0.5); G.slowT = 0.35;
    const ks = killer?.streak || 1, who = u.player ? 'คุณถูกล้ม!' : 'ล้มฮีโร่ศัตรูได้!';
    const big = G.anyKill === 1 ? 'ล้มครั้งแรก!' : shut ? 'หยุดความเก่งกาจ!' : ks === 2 ? 'ล้มสองครั้งติด!' : ks === 3 ? 'กำลังฮึกเหิม!' : ks >= 4 ? 'ไม่มีใครหยุดได้!' : '';
    announce(big || who, big ? who + (shut ? ' โบนัส +150' : '') : '', u.player ? '#ff7a7a' : '#9fffb0');
    if (u.player) { $('#dead').classList.remove('hidden'); }
    return;
  }
  u.alive = false;
  if (u.kind === 'neutral') return neutralDie(u, src);
  if (u.kind === 'minion') {
    if (src?.player) { G.gold += u.gold; floatText(u.x, 2.4, u.z, '+' + u.gold, '#ffd25a', 15); coinFly(u.x, 1.6, u.z, u.gold); }
    for (const h of G.units) if (h.kind === 'hero' && h.team !== u.team && !h.dead && dist(h, u) < 13) gainXp(h, u.xp);
    burst(u.x, 0.9, u.z, u.team === BLUE ? 0x6ad8ff : 0xff6a5a, 8, 5, 0.45);
    G.dying.push({ m: u.mesh, t: 0 }); u.mesh = null;
  } else {
    Snd.play('bigboom', 0.9); shake(0.8); burst(u.x, 3, u.z, 0xffa040, 40, 12, 1.4, 0.8); ringFx(u.x, u.z, 3, 0xffc060, 0.7, 3);
    if (u.team === RED) G.gold += 160;
    G.dying.push({ m: u.mesh, t: 0, big: true }); u.mesh = null;
    if (u.kind === 'core') return endGame(u.team === RED);
    announce(u.team === RED ? 'ทำลายป้อมศัตรูได้!' : 'ป้อมของเราถูกทำลาย!', u.team === RED ? '+160 เหรียญ' : 'รีบกลับไปป้องกัน!', u.team === RED ? '#9fffb0' : '#ff7a7a'); if (u.team === RED) coinFly(u.x, 4, u.z, 160);
  }
  if (u.bar) { u.bar.remove(); u.bar = null; } if (u.shadow) { scene.remove(u.shadow); u.shadow = null; } if (u.rangeRing) { scene.remove(u.rangeRing); }
}
function gainXp(h, n) {
  if (h.lv >= 12) return; h.xp += n * (h.player ? 1 : G.cfg.diff.xp);
  while (h.lv < 12 && h.xp >= xpNeed(h.lv)) { h.xp -= xpNeed(h.lv); h.lv++; recalc(h); h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.12);
    ringFx(h.x, h.z, 1.6, 0xffe080, 0.6, 2); burst(h.x, 1.5, h.z, 0xffe080, 12, 5, 0.5);
    if (h.player) { h.pending++; Snd.play('unlock', 0.6); banner('เลเวล ' + h.lv + '!' + (h.lv === 2 ? ' ปลดล็อกสกิล 2' : h.lv === 4 ? ' ปลดล็อกไม้ตาย' : ''), '#ffe080', 1300); } }
}
const xpNeed = lv => 70 + 48 * lv;
function shake(k) { G.shake = Math.max(G.shake, k); }

// ───────────────────────── การโจมตีพื้นฐาน / กระสุน ─────────────────────────
function shot(src, tgt, o) {
  const m = fxSprite(o.color, o.size || 0.7, { map: o.map }); m.position.set(src.x, o.y0 ?? 1.4, src.z);
  G.shots.push(Object.assign({ src, tgt, m, speed: 22, dmg: src.atk, life: 3, trail: o.trail ?? true }, o));
}
function tickShots(dt) {
  for (let i = G.shots.length - 1; i >= 0; i--) {
    const s = G.shots[i]; s.life -= dt; const p = s.m.position;
    let tx, tz, ty = 1.2;
    if (s.tgt) { if (!s.tgt.alive || s.tgt.dead) { if (!s.dir) { scene.remove(s.m); G.shots.splice(i, 1); continue; } } else { tx = s.tgt.x; tz = s.tgt.z; ty = (s.tgt.h || 2) * 0.55; } }
    if (s.dir) { p.x += s.dir[0] * s.speed * dt; p.z += s.dir[1] * s.speed * dt; s.trav = (s.trav || 0) + s.speed * dt;
      for (const u of G.units) if (u.alive && u.team !== s.src.team && !(u.kind === 'hero' && u.dead) && !s.hit.has(u) && Math.hypot(u.x - p.x, u.z - p.z) < u.r + (s.w || 0.8) && u.kind !== 'core' && !(u.kind === 'tower' && u.guard?.alive)) {
        s.hit.add(u); damage(s.src, u, s.dmg, { big: true }); burst(u.x, 1.3, u.z, s.color, 6, 5, 0.4); if (!s.pierce) { s.life = 0; break; } }
      if (s.trav > s.range || s.life <= 0) { scene.remove(s.m); s.m.material.dispose(); G.shots.splice(i, 1); continue; }
    } else if (tx !== undefined) {
      const dx = tx - p.x, dz = tz - p.z, dy = ty - p.y, L = Math.hypot(dx, dz, dy), st = s.speed * dt;
      if (L <= st + 0.3) { if (s.onHit) s.onHit(s.tgt); else { damage(s.src, s.tgt, s.dmg, { crit: s.crit, big: s.crit }); if (s.src.fire > G.time && s.src.kind === 'hero') s.tgt.slow = G.time + 1.2; } burst(p.x, p.y, p.z, s.color, 5, 4, 0.35, 0.3); if (s.snd) Snd.play(s.snd, 0.35); scene.remove(s.m); s.m.material.dispose(); G.shots.splice(i, 1); continue; }
      p.x += dx / L * st; p.y += dy / L * st; p.z += dz / L * st;
    }
    if (s.trail && Math.random() < 0.8) { const t = fxSprite(s.color, (s.size || 0.7) * 0.6, { op: 0.6 }); t.position.copy(p); addFx({ m: t, life: 0.18, grow: 0.4, op: 0.6 }); }
  }
}
function basicAttack(u, t) {
  u.cd = 1 / u.aspd; u.face = t.x >= u.x ? 1 : -1;
  const ranged = u.range > 4;
  if (u.kind === 'hero') {
    u.actor.play('attack', true); u.atkLock = G.time + Math.min(0.35, u.actor.dur('attack'));
    const emp = u.emp > G.time; if (emp) u.emp = 0; const crit = Math.random() < (u.kit === 'fighter' ? 0.16 : 0.12); const dmg = u.atk * (emp ? 1.8 : 1) * (crit ? 1.75 : 1);
    if (ranged) { const col = u.def.color; later(() => { if (u.dead) return; shot(u, t, { color: col, dmg, crit, speed: 30, size: emp || crit ? 1.25 : 0.75, snd: 'hit2' }); Snd.play(u.kit === 'mage' ? 'zap' : 'shot', 0.4); }, 120); }
    else later(() => { if (u.dead || !t.alive || (t.kind === 'hero' && t.dead) || dist(u, t) > u.range + t.r + 1.2) return; damage(u, t, dmg, { big: emp || crit, crit }); if (u.fire > G.time) t.slow = G.time + 1.2; arcFx(u.x, u.z, Math.atan2(-(t.z - u.z), t.x - u.x), 2.6, u.def.color); burst(t.x, 1.3, t.z, 0xffffff, 5, 5, 0.35); Snd.play(emp ? 'slice1' : 'hit1', 0.45); }, 140);
    if (!ranged) Snd.play('swing1', 0.3);
  } else if (u.kind === 'minion') {
    u.lunge = 0.2;
    if (ranged) shot(u, t, { color: u.team === BLUE ? 0x6ad8ff : 0xff7a5a, dmg: u.atk, speed: 18, size: 0.45, trail: false, y0: 1.1 });
    else later(() => { if (t.alive && !(t.kind === 'hero' && t.dead)) damage(u, t, u.atk); }, 150);
  } else {   // ป้อม/ฐาน: ดาเมจใส่ฮีโร่เพิ่มขึ้นทุกนัดติดกัน
    let d = u.atk; if (t.kind === 'hero') { u.heroStack = u.heroTarget === t ? u.heroStack + 1 : 0; u.heroTarget = t; d = 210 * (1 + 0.3 * u.heroStack) * (t.player ? (G.cfg.diffK.tower || 1) : 1); } else u.heroStack = 0;
    shot(u, t, { color: u.team === BLUE ? 0x5ae0ff : 0xff5a3a, dmg: d, speed: 26, size: 1.1, y0: u.h * 0.85, snd: 'zap' });
  }
}

// ───────────────────────── สกิล ─────────────────────────
const KITS = {
  fighter: [
    { cd: 5, range: 4.5, cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.3; const ang = Math.atan2(-dir[1], dir[0]);
      arcFx(u.x, u.z, ang, 4.6, u.def.color, 2.2, 0.35); arcFx(u.x, u.z, ang, 3.4, 0xfff0c0, 1.6, 0.2); Snd.play('slice1', 0.6);
      for (const t of enemiesNear(u, 4.6)) { const a = Math.atan2(t.z - u.z, t.x - u.x), da = Math.abs(((a - Math.atan2(dir[1], dir[0])) + Math.PI * 3) % (Math.PI * 2) - Math.PI); if (da < 1.15) damage(u, t, 135 + u.atk * 1.0, { big: true }); } } },
    { cd: 9, range: 7, cast(u, dir) { u.actor.play('skill', true); const L = 7; u.dash = { vx: dir[0] * L / 0.22, vz: dir[1] * L / 0.22, t: 0.22, hit: new Set(), dmg: 105 + 0.8 * u.atk }; Snd.play('whoosh', 0.6); } },
    { cd: 40, range: 4.6, lv: 4, cast(u) { u.spin = G.time + 3; u.spinTick = 0; Snd.play('ult', 0.7); ringFx(u.x, u.z, 4.6, u.def.color, 0.6, 1.2, 0.6); banner(u.player ? 'พายุดาบเพลิง!' : '', u.def.css, 800); } },
  ],
  marksman: [
    { cd: 6, range: 15, cast(u, dir) { u.actor.play('skill', true); u.atkLock = G.time + 0.35; Snd.play('beam', 0.6);
      const m = fxSprite(u.def.color, 1.6); m.position.set(u.x, 1.4, u.z); G.shots.push({ src: u, m, dir, speed: 34, range: 15, w: 1.1, pierce: true, dmg: 150 + 1.05 * u.atk, color: u.def.color, hit: new Set(), life: 2, trail: true, size: 1.6 }); } },
    { cd: 8, range: 5, cast(u, dir) { const L = 5; u.dash = { vx: dir[0] * L / 0.25, vz: dir[1] * L / 0.25, t: 0.25, roll: true }; u.emp = G.time + 4; Snd.play('whoosh', 0.5); burst(u.x, 0.5, u.z, 0xd8c8a0, 8, 3, 0.6); } },
    { cd: 38, range: 12, lv: 4, cast(u, dir, tgt) { const c = tgt ? { x: tgt.x, z: tgt.z } : { x: u.x + dir[0] * 9, z: u.z + dir[1] * 9 }; u.actor.play('skill', true); Snd.play('charge', 0.6);
      diskFx(c.x, c.z, 5, u.def.color, 2.1, 0.3); ringFx(c.x, c.z, 5, u.def.color, 2.1, 1, 0.3);
      for (let k = 0; k < 6; k++) later(() => { if (G.over) return; for (let j = 0; j < 5; j++) { const m = fxSprite(u.def.color, 0.9); const x = c.x + rnd(-4, 4), z = c.z + rnd(-4, 4); m.position.set(x, 12, z); addFx({ m, life: 0.25, fall: true, y0: 12 }); later(() => burst(x, 0.3, z, u.def.color, 3, 4, 0.4, 0.3), 240); }
        Snd.play('shot', 0.4); for (const t of enemiesAt(u, c, 5)) damage(u, t, 55 + 0.42 * u.atk); }, 300 + k * 300); } },
  ],
  mage: [
    { cd: 5, range: 10, cast(u, dir, tgt) { u.actor.play('skill', true); u.atkLock = G.time + 0.35; const ts = tgt ? [tgt] : enemiesNear(u, 10).slice(0, 3); if (!ts.length) return false; Snd.play('zap', 0.5);
      for (let k = 0; k < 3; k++) later(() => { const t = ts[k % ts.length]; if (t.alive && !t.dead) shot(u, t, { color: u.def.color, dmg: 68 + 0.52 * u.atk, speed: 24, size: 1.0, map: STAR, snd: 'hit2' }); }, k * 110); } },
    { cd: 12, range: 0, cast(u) { u.actor.play(u.actor.anims.buff ? 'buff' : 'skill', true); u.atkLock = G.time + 0.3; u.shield = 170 + 34 * u.lv; u.shieldT = G.time + 4; u.hp = Math.min(u.maxHp, u.hp + 90 + 20 * u.lv); u.haste = G.time + 2.5;
      ringFx(u.x, u.z, 1.8, 0xfff0a0, 0.6, 1.6); burst(u.x, 1.6, u.z, 0xfff0a0, 14, 4, 0.6); Snd.play('good', 0.5); } },
    { cd: 42, range: 11, lv: 4, cast(u, dir, tgt) { const c = tgt ? { x: tgt.x, z: tgt.z } : { x: u.x + dir[0] * 8, z: u.z + dir[1] * 8 }; u.actor.play('skill', true); Snd.play('thunder', 0.6);
      diskFx(c.x, c.z, 5.5, u.def.color, 1.9, 0.28); const stunned = new Set();
      for (let k = 0; k < 5; k++) later(() => { if (G.over) return; const x = c.x + rnd(-3, 3), z = c.z + rnd(-3, 3), m = fxSprite(u.def.color, 2.4, { map: STAR }); m.position.set(x, 14, z); addFx({ m, life: 0.3, fall: true, y0: 14 });
        later(() => { burst(x, 0.4, z, u.def.color, 14, 8, 0.7); ringFx(x, z, 3, u.def.color, 0.4, 1.5); Snd.play('boom', 0.5); shake(0.25);
          for (const t of enemiesAt(u, { x, z }, 3.2)) { damage(u, t, 88 + 0.6 * u.atk, { big: true }); if (!stunned.has(t)) { stunned.add(t); t.stun = G.time + 0.8; } } }, 300); }, 200 + k * 300); } },
  ],
};
function enemiesNear(u, r) { return G.units.filter(t => t.alive && t.team !== u.team && !(t.kind === 'hero' && t.dead) && dist(u, t) < r + t.r && !(t.guard && t.guard.alive)).sort((a, b) => (a.kind === 'hero' ? -1 : 0) - (b.kind === 'hero' ? -1 : 0) || dist(u, a) - dist(u, b)); }
function enemiesAt(u, c, r) { return G.units.filter(t => t.alive && t.team !== u.team && !(t.kind === 'hero' && t.dead) && dist(c, t) < r + t.r && !(t.guard && t.guard.alive)); }
function skillReady(u, i) { const s = KITS[u.kit][i]; return !u.dead && u.lv >= (s.lv || (i === 1 ? 2 : 1)) && u.skCd[i] <= 0 && u.stun < G.time; }
function castSkill(u, i, dir, tgt) {
  if (!skillReady(u, i)) return false; const s = KITS[u.kit][i];
  if (!dir && u.kit === 'marksman' && i === 1) { const t = pickTarget(u, 9, true); dir = t ? norm(u.x - t.x, u.z - t.z) : [u.face, 0]; }
  if (!dir) { const t = tgt || pickTarget(u, Math.max(s.range, 6) * 1.2, true); dir = t ? norm(t.x - u.x, t.z - u.z) : [u.face, 0]; tgt = tgt || t; }
  if (dir[0]) u.face = dir[0] > 0 ? 1 : -1;
  if (s.cast(u, dir, tgt) === false) return false;
  if (i === 2) cutIn(u, u.def.sk ? u.def.sk[2] : 'ไม้ตาย'); else voice(u, 'atk');
  u.skCd[i] = s.cd * (1 - Math.min(0.45, u.bonus.cdr)) * (u.ice > G.time ? 0.75 : 1); if (u.recall) cancelRecall(u); return true;
}
function flash(u, dir) {
  if (u.dead || (u.flashCd || 0) > G.time || u.stun > G.time) return false; dir = dir || [u.face, 0];
  burst(u.x, 1.4, u.z, 0x9fe8ff, 16, 6, 0.6); ringFx(u.x, u.z, 1.4, 0x9fe8ff, 0.35, 1.8);
  u.x += dir[0] * 6.5; u.z += dir[1] * 6.5; collide(u); u.dash = null; if (dir[0]) u.face = dir[0] > 0 ? 1 : -1;
  ringFx(u.x, u.z, 1.6, 0x9fe8ff, 0.45, 2.2); burst(u.x, 1.4, u.z, 0xffffff, 16, 7, 0.6); u.flashCd = G.time + 28; Snd.play('zap', 0.7, 1.3); if (u.recall) cancelRecall(u); return true;
}
function later(fn, ms) { G.timers.push({ t: G.time + ms / 1000, fn }); }   // ตั้งเวลาด้วยนาฬิกาเกม (หยุดตอนพัก/ตอบคำถาม ช้าตอนสโลว์)
function norm(x, z) { const L = Math.hypot(x, z) || 1; return [x / L, z / L]; }
function pickTarget(u, r, heroFirst, hw = 6, noNeut) {
  let best = null, bd = 1e9;
  for (const t of G.units) { if (!t.alive || t.team === u.team || (t.kind === 'hero' && t.dead) || (t.guard && t.guard.alive) || (noNeut && t.kind === 'neutral')) continue; const d = dist(u, t) - t.r; if (d > r) continue; const score = d - (heroFirst && t.kind === 'hero' ? hw : 0) + (t.kind === 'core' || t.kind === 'tower' ? 2 : 0) + (t.kind === 'neutral' ? 3 : 0); if (score < bd) { bd = score; best = t; } }
  return best;
}

// ───────────────────────── การเคลื่อนที่ ─────────────────────────
function moveUnit(u, dx, dz, spd, dt) {
  const L = Math.hypot(dx, dz); if (L < 1e-4) return false; const s = spd * dt * (u.slow > G.time ? 0.6 : 1);
  u.x += dx / L * s; u.z += dz / L * s; if (Math.abs(dx) > 0.05) u.face = dx > 0 ? 1 : -1; return true;
}
function collide(u) {
  for (const o of G.units) {
    if (o === u || !o.alive || (o.kind === 'hero' && o.dead)) continue;
    const st = o.kind === 'tower' || o.kind === 'core'; if (!st && (u.kind === 'hero') !== (o.kind === 'hero')) continue; if (o.kind === 'core' && o.team === u.team) continue;
    const dx = u.x - o.x, dz = st && Math.abs(u.z - o.z) < 0.6 ? (u.z - o.z) + (u.z >= o.z ? 0.6 : -0.6) : u.z - o.z, d = Math.hypot(dx, dz), m = u.r + o.r * (st ? 1 : 0.8);   // ชนป้อมตรง ๆ ให้ไถลออกข้าง
    if (d < m && d > 1e-4) { const p = st ? (m - d) : (m - d) * 0.5; u.x += dx / d * p; u.z += dz / d * p; }
  }
  const pk = POCKETS.some(px => Math.abs(u.x - px) < 7.5) ? 9.5 : 0;
  u.x = clamp(u.x, -X_FOUNT - 3, X_FOUNT + 3); u.z = clamp(u.z, -Z_MAX - (Math.abs(u.x) > 60 ? 3 : pk), Z_MAX + (Math.abs(u.x) > 60 ? 3 : 0));
}

// ───────────────────────── AI ลูกน้อง / ป้อม ─────────────────────────
function minionThink(u, dt) {
  if (u.stun > G.time) return;
  u.cd -= dt;
  if (!u.target || !u.target.alive || (u.target.kind === 'hero' && u.target.dead) || dist(u, u.target) > 9) u.target = null;
  if (!u.target || (u.retarget -= dt) < 0) {
    u.retarget = 0.5; let best = null, bd = 1e9;
    for (const t of G.units) { if (!t.alive || t.team === u.team || t.kind === 'neutral' || (t.kind === 'hero' && t.dead)) continue; const d = dist(u, t) - t.r; if (d > 7.5) continue;
      let sc = d + (t.kind === 'hero' ? (t.lastHeroAtk > G.time - 2 ? -2 : 5) : 0) + (t.kind === 'tower' || t.kind === 'core' ? 3 : 0); if (t.guard && t.guard.alive) continue; if (sc < bd) { bd = sc; best = t; } }
    u.target = best;
  }
  const t = u.target;
  if (t) { const d = dist(u, t) - t.r; if (d > u.range) moveUnit(u, t.x - u.x, t.z - u.z, u.speed, dt); else if (u.cd <= 0) basicAttack(u, t); else u.face = t.x > u.x ? 1 : -1; }
  else { const goal = u.team === BLUE ? X_CORE : -X_CORE; moveUnit(u, goal - u.x, (u.lane - u.z) * 2, u.speed, dt); }
}
function towerThink(u, dt) {
  if (u.cd > 0) { u.cd -= dt; return; }
  const inR = t => t.alive && t.team !== u.team && t.kind !== 'neutral' && !(t.kind === 'hero' && t.dead) && dist(u, t) < u.range + t.r * 0.5;
  let t = u.target && inR(u.target) ? u.target : null;
  // ฮีโร่ศัตรูที่ตีฮีโร่ของเราใต้ป้อม = เป้าแรก
  const ally = G.units.find(h => h.kind === 'hero' && h.team === u.team && !h.dead && dist(h, u) < u.range + 3);
  const agg = G.units.find(h => h.kind === 'hero' && h.team !== u.team && inR(h) && ally && h.lastHeroAtk > G.time - 2);
  if (agg) t = agg;
  if (!t) { let bd = 1e9; for (const o of G.units) if (inR(o)) { const sc = dist(u, o) + (o.kind === 'hero' ? 30 : 0); if (sc < bd) { bd = sc; t = o; } } }
  u.target = t; if (t) basicAttack(u, t);
}

// ───────────────────────── ฮีโร่ (ผู้เล่น + AI) ─────────────────────────
const input = { mx: 0, mz: 0, atk: false, keys: new Set() };
function heroUpdate(u, dt) {
  if (u.dead) { if (G.time >= u.dead) respawn(u); else return; }
  u.cd -= dt; for (let i = 0; i < 3; i++) u.skCd[i] = Math.max(0, u.skCd[i] - dt);
  // ฟื้นพลังช้า ๆ + น้ำพุ
  u.hp = Math.min(u.maxHp, u.hp + u.maxHp * ((G.time - u.lastHurt > 5 ? 0.012 : 0.004) + (u.ice > G.time ? 0.015 : 0)) * dt);
  const fx = u.team === BLUE ? -X_FOUNT : X_FOUNT;
  if (Math.abs(u.x - fx) < 7) { u.hp = Math.min(u.maxHp, u.hp + u.maxHp * 0.14 * dt); }
  for (const e of G.units) if (e.kind === 'hero' && e.team !== u.team && !e.dead && Math.abs(e.x - fx) < 8) { if ((e.fountT || 0) < G.time) { e.fountT = G.time + 0.5; damage(null, e, e.maxHp * 0.25); ringFx(e.x, e.z, 1.2, 0x9ff0ff, 0.3, 2); } }
  if (u.stun > G.time) { u.actor.play('hurt'); return; }
  if (u.spin > G.time) { if ((u.spinTick -= dt) <= 0) { u.spinTick = 0.38; arcFx(u.x, u.z, G.time * 9, 4.4, u.def.color, 3.2, 0.3); arcFx(u.x, u.z, G.time * 9 + Math.PI, 4.4, 0xffe0a0, 3.2, 0.3); Snd.play('swing2', 0.35);
      for (const t of enemiesNear(u, 4.6)) damage(u, t, 55 + 0.45 * u.atk); } }
  if (u.dash) { const d = u.dash; d.t -= dt; u.x += d.vx * dt; u.z += d.vz * dt; collide(u);
    if (d.hit) for (const t of enemiesNear(u, 1.6)) if (!d.hit.has(t)) { d.hit.add(t); damage(u, t, d.dmg, { big: true }); burst(t.x, 1.2, t.z, u.def.color, 8, 6, 0.5); }
    if (Math.random() < 0.7) { const g = fxSprite(u.def.color, 1.3, { op: 0.5 }); g.position.set(u.x, 1.3, u.z); addFx({ m: g, life: 0.25, grow: 0.4, op: 0.5 }); }
    if (d.t <= 0) u.dash = null; u.actor.play(d.roll ? 'run' : 'skill'); return; }
  if (u.player) playerControl(u, dt); else heroAI(u, dt);
  if (u.recall) { u.recall -= dt; $('#recI').style.width = (100 * (1 - u.recall / 4)) + '%'; if (Math.random() < 0.4) { const m = fxSprite(0x7ad8ff, 0.6); m.position.set(u.x + rnd(-0.8, 0.8), 0.2, u.z + rnd(-0.5, 0.5)); addFx({ m, life: 0.6, vx: 0, vy: 4, vz: 0, g: 0, s0: 0.6 }); }
    if (u.recall <= 0) { u.recall = 0; u.x = (u.team === BLUE ? -1 : 1) * (X_FOUNT - 2); u.z = 0; ringFx(u.x, u.z, 2, 0x7ad8ff, 0.6, 2); Snd.play('pop', 0.5); if (u.player) $('#recall').classList.add('hidden'); } }
}
function respawn(u) { u.dead = 0; u.hp = u.maxHp; u.x = (u.team === BLUE ? -1 : 1) * (X_FOUNT - 2); u.z = 0; u.actor.play('idle', true); ringFx(u.x, u.z, 2, 0x9fffb0, 0.6, 2); if (u.player) { $('#dead').classList.add('hidden'); closeModalIf('revive'); } }
function startRecall(u) { if (u.dead || u.recall || Math.abs(u.x - (u.team === BLUE ? -X_FOUNT : X_FOUNT)) < 6) return; u.recall = 4; if (u.player) $('#recall').classList.remove('hidden'); Snd.play('charge', 0.4); }
function cancelRecall(u) { if (!u.recall) return; u.recall = 0; if (u.player) $('#recall').classList.add('hidden'); }

function playerControl(u, dt) {
  let mx = input.mx, mz = input.mz; const k = input.keys;
  if (k.has('a') || k.has('arrowleft')) mx -= 1; if (k.has('d') || k.has('arrowright')) mx += 1; if (k.has('w') || k.has('arrowup')) mz -= 1; if (k.has('s') || k.has('arrowdown')) mz += 1;
  const mL = Math.hypot(mx, mz); const moving = mL > 0.15;
  if (moving && u.recall) cancelRecall(u);
  u.aim = moving ? [mx / mL, mz / mL] : null;
  const locked = u.atkLock > G.time;
  if ((input.atk || k.has('j') || k.has(' ')) && !moving) {
    const t = pickTarget(u, u.range + 5, true, 1.5);
    if (t) { const d = dist(u, t) - t.r; if (d > u.range) { if (!locked) { moveUnit(u, t.x - u.x, t.z - u.z, u.speed * (u.haste > G.time ? 1.3 : 1), dt); u.actor.play('run'); } } else if (u.cd <= 0) basicAttack(u, t); else if (!locked) u.actor.play('idle'); u.face = t.x >= u.x ? 1 : -1; return; }
  }
  if (moving && !locked) { moveUnit(u, mx, mz, u.speed * Math.min(1, mL) * (u.haste > G.time ? 1.3 : 1) * (u.spin > G.time ? 1.3 : 1), dt); u.actor.play('run'); }
  else if (!locked && u.actor.cur !== 'hurt') u.actor.play('idle');
}
// AI ฮีโร่ศัตรู: ฟาร์มลูกน้อง › ตีฮีโร่เมื่อได้เปรียบ › ถอยเมื่อเลือดน้อย › แย่งศาลความรู้
function heroAI(u, dt) {
  const D = G.cfg.diff, me = G.hero, own = u.team === BLUE ? 1 : -1, home = own * -X_FOUNT;
  u.think = (u.think || 0) - dt;
  if (u.think <= 0) {
    u.think = D.think * rnd(0.8, 1.3);
    const hpR = u.hp / u.maxHp, meR = me.dead ? 0 : me.hp / me.maxHp;
    const myTower = nearestOwnTower(u), enemyTower = frontTower(u);
    const underEnemyTower = enemyTower && dist(u, enemyTower) < enemyTower.range + 1.5;
    const alliesTank = enemyTower && G.units.some(m => m.alive && m.kind === 'minion' && m.team === u.team && dist(m, enemyTower) < enemyTower.range);
    if (u.mode === 'retreat' && hpR > 0.92) u.mode = 'lane';
    if (hpR < D.retreat) u.mode = 'retreat';
    else if (!me.dead && dist(u, me) < 11 && (hpR > meR + D.aggro || meR < 0.25) && !(me.x * own < 0 && dist(me, nearestOwnTowerOf(me) || me) < 9.5 && hpR < 0.8)) u.mode = 'fight';
    else if (u.mode !== 'retreat' && u.mode !== 'jungle' && u.mode !== 'boss' && u.mode !== 'orb') u.mode = 'lane';
    if (u.mode === 'orb' && !ORBS.some(o => o.mesh)) u.mode = 'lane';
    if (u.mode === 'lane' && G.shrine.ready <= 0 && hpR > 0.5 && Math.abs(u.x - SHRINE.x) < 22) u.mode = 'shrine';
    u.goal = null;
    if (u.mode === 'retreat') { u.goal = { x: home, z: 0 }; if (Math.abs(u.x - home) > 26 && !u.recall && dist(u, me) > 12) { startRecall(u); } }
    else if (u.mode === 'fight') { u.target = me; }
    else if (u.mode === 'shrine') { u.goal = { x: SHRINE.x, z: SHRINE.z }; }
    else {   // ฟาร์ม: หาลูกน้องศัตรูใกล้สุดในแนวหน้า ไม่เดินเข้าใต้ป้อมศัตรูถ้าไม่มีลูกน้องตัวเองบัง
      const t = pickTarget(u, 14, false, 6, true);
      if (t && !(t.kind !== 'minion' && !alliesTank)) u.target = t;
      else { u.target = null; const front = frontLine(u); u.goal = { x: front - own * (u.range > 4 ? 6 : 3), z: rnd(-2, 2) }; if (underEnemyTower && !alliesTank) u.goal = { x: enemyTower.x - own * -(enemyTower.range + 3), z: 0 }; }
    }
    // สกิล
    if (!me.dead && dist(u, me) < 11 && Math.random() < D.skill) {
      const ds = dist(u, me);
      if (u.kit === 'fighter') { if (ds < 4.4) castSkill(u, 0, null, me); if (ds > 3 && ds < 7.5 && (u.mode === 'fight')) castSkill(u, 1, null, me); if (ds < 4 && u.mode === 'fight') castSkill(u, 2, null, me); }
      if (u.kit === 'marksman') { if (ds < 14) castSkill(u, 0, null, me); if (ds < 4) castSkill(u, 1, norm(u.x - me.x, u.z - me.z)); if (ds < 11 && me.hp / me.maxHp < 0.6) castSkill(u, 2, null, me); }
      if (u.kit === 'mage') { if (ds < 10) castSkill(u, 0, null, me); if (u.hp / u.maxHp < 0.6) castSkill(u, 1); if (ds < 10.5) castSkill(u, 2, null, me); }
    } else if (u.mode === 'lane' && Math.random() < D.skill * 0.25) { const n = enemiesNear(u, 5).length; if (n >= 3) castSkill(u, 0); }
    if (u.mode === 'retreat' && u.kit === 'marksman' && dist(u, me) < 6) castSkill(u, 1, [own * -1, 0]);
    if (G.cfg.diffKey !== 'easy' && !me.dead && u.hp / u.maxHp < 0.18 && dist(u, me) < 7) flash(u, [own * -1, 0]);
    // ลูกแก้วฟื้นพลัง / ป่าฝั่งตัวเอง / บอส
    const orb = ORBS.find(o => o.mesh && Math.hypot(o.x - u.x, o.z - u.z) < 15);
    if (orb && hpR < 0.75 && u.mode !== 'fight') { u.mode = 'orb'; u.goal = { x: orb.x, z: orb.z }; u.target = null; }
    const camp = CAMPS[own > 0 ? 0 : 1], boss = CAMPS[2];
    const threat = !me.dead && G.units.some(st => st.alive && st.team === u.team && (st.kind === 'tower' || st.kind === 'core') && dist(me, st) < 22);
    if (u.mode === 'lane' && camp.alive && hpR > 0.6 && !threat && (me.dead || dist(u, me) > 18) && G.time > (u.jungleCd || 0) && Math.random() < D.skill * 0.25) { u.mode = 'jungle'; u.jungleEnd = G.time + 18; u.jungleCd = G.time + 75; }
    if (u.mode === 'jungle' && (threat || G.time > u.jungleEnd)) u.mode = 'lane';
    if (u.mode === 'lane' && boss.alive && me.dead && hpR > 0.7 && G.cfg.diffKey !== 'easy') u.mode = 'boss';
    if ((u.mode === 'jungle' || u.mode === 'boss') && hpR > 0.4) { const c = u.mode === 'boss' ? boss : camp; const n = c.alive && c.alive.filter(m => m.alive).sort((a, b) => dist(u, a) - dist(u, b))[0]; if (n) { u.target = n; u.goal = null; } else u.mode = 'lane'; }
  }
  if (u.recall) { u.actor.play('idle'); return; }
  const locked = u.atkLock > G.time;
  const t = u.target && u.target.alive && !(u.target.kind === 'hero' && u.target.dead) && !(u.target.guard && u.target.guard.alive) ? u.target : null;
  if (u.mode !== 'retreat' && t) { const d = dist(u, t) - t.r; if (d > u.range) { if (!locked) { moveUnit(u, t.x - u.x, t.z - u.z, u.speed, dt); u.actor.play('run'); } } else { u.face = t.x >= u.x ? 1 : -1; if (u.cd <= 0) basicAttack(u, t); else if (!locked) u.actor.play('idle'); } return; }
  if (u.goal && !locked) { const d = Math.hypot(u.goal.x - u.x, u.goal.z - u.z); if (d > 0.6) { moveUnit(u, u.goal.x - u.x, u.goal.z - u.z, u.speed, dt); u.actor.play('run'); return; } }
  if (!locked) u.actor.play('idle');
}
function nearestOwnTower(u) { return [G.struct.bOut, G.struct.bIn, G.struct.bCore, G.struct.rOut, G.struct.rIn, G.struct.rCore].filter(s => s.alive && s.team === u.team).sort((a, b) => dist(u, a) - dist(u, b))[0]; }
function nearestOwnTowerOf(u) { return nearestOwnTower(u); }
function frontTower(u) { const s = G.struct, list = u.team === RED ? [s.bOut, s.bIn, s.bCore] : [s.rOut, s.rIn, s.rCore]; return list.find(t => t.alive); }
function frontLine(u) {   // ตำแหน่ง x ที่ลูกน้องฝั่งตัวเองไปถึงไกลสุด (หรือป้อมตัวเอง)
  const own = u.team === BLUE ? 1 : -1; let f = nearestOwnTower(u)?.x ?? 0;
  for (const m of G.units) if (m.alive && m.kind === 'minion' && m.team === u.team && (m.x - f) * own > 0) f = m.x;
  return f;
}

// ───────────────────────── ศาลความรู้ ─────────────────────────
function shrineUpdate(dt) {
  const S = G.shrine; S.ready -= dt;
  const on = S.ready <= 0; S.glow.material.opacity = on ? 0.5 + 0.3 * Math.sin(G.time * 4) : 0.12; S.ring.material.color.set(on ? 0xffd25a : 0x667788);
  if (!on) { S.prog = 0; setFill(S, 0); return; }
  const inside = G.units.filter(h => h.kind === 'hero' && !h.dead && Math.hypot(h.x - SHRINE.x, h.z - SHRINE.z) < 2.6);
  if (inside.length === 1) { const h = inside[0]; if (S.who !== h) { S.who = h; S.prog = 0; } S.prog += dt / (h.player ? 1.2 : 2.6); }
  else { S.prog = Math.max(0, S.prog - dt); if (!inside.length) S.who = null; }
  setFill(S, S.prog); S.fill.material.color.set(S.who && !S.who.player ? 0xff5a5a : 0xffd25a);
  if (S.prog >= 1) {
    const h = S.who; S.prog = 0; S.who = null;
    if (h.player) { S.ready = 9999; askQuestion('shrine', ok => { if (ok) { giveBuff(h); S.ready = 60; } else S.ready = 25; }); }
    else { giveBuff(h); S.ready = 60; banner('ศัตรูยึดศาลความรู้ได้!', '#ff8a8a'); }
  }
}
function setFill(S, p) { const k = Math.round(Math.min(1, p) * 40); if (S.fk === k) return; S.fk = k; S.fill.geometry.dispose(); S.fill.geometry = new THREE.CircleGeometry(2.4, 40, Math.PI / 2, Math.max(0.0001, Math.PI * 2 * k / 40)); }
function giveBuff(h) { h.buff = G.time + 60; h.shield = h.maxHp * 0.15; h.shieldT = G.time + 60; ringFx(h.x, h.z, 2.5, 0xffd25a, 0.8, 2.2); burst(h.x, 2, h.z, 0xffd25a, 24, 7, 0.8); Snd.play('fanfare', 0.5); if (h.player) banner('ได้พลังความรู้! ตีแรงขึ้น 25% + โล่', '#ffd25a', 1800); }

// ───────────────────────── คลื่นลูกน้อง / จบเกม ─────────────────────────
function waves(dt) {
  G.nextWave -= dt; if (G.nextWave > 0) return;
  G.wave++; G.nextWave = 25;
  for (const team of [BLUE, RED]) { const list = ['melee', 'melee', 'melee', 'ranged', 'ranged']; if (G.wave % 3 === 0) list.push('siege'); list.forEach((t, i) => { const m = spawnMinion(team, t, i); if (G.dragon[team]) { m.mesh.material.color.set(0xffe9a0); m.gold = Math.round(m.gold * 1.3); } }); if (G.dragon[team]) G.dragon[team]--; }
  if (G.wave === 1) banner('ลูกน้องออกเดินทางแล้ว!', '#bfe6ff');
}
function endGame(win) {
  if (G.over) return; G.over = true; G.paused = true; Snd.bgm(null); Snd.play(win ? 'win' : 'lose', 0.8);
  const mins = Math.floor(G.time / 60), secs = Math.floor(G.time % 60), acc = G.qAsked ? Math.round(100 * G.qRight / G.qAsked) : 0;
  const stars = win ? 1 + (acc >= 60 ? 1 : 0) + (G.hero.deaths <= 2 ? 1 : 0) : 0;
  const best = save.get('best', {}); const key = G.cfg.hero + '_' + G.cfg.diffKey; if (win && (!best[key] || best[key] < stars)) { best[key] = stars; save.set('best', best); }
  showModal(`<h2>${win ? '🏆 ชนะ! ทำลายฐานศัตรูได้' : '💥 แพ้… ฐานของเราถูกทำลาย'}</h2>
    <div style="font-size:42px;text-align:center;letter-spacing:6px">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <div class="exp">เวลา ${mins}:${String(secs).padStart(2, '0')} นาที · ล้มศัตรู ${G.hero.kills} ครั้ง · ถูกล้ม ${G.hero.deaths} ครั้ง · เลเวล ${G.hero.lv}<br>
    ตอบคำถามถูก ${G.qRight} จาก ${G.qAsked} ข้อ (${acc}%)<br><small>ดาว: ชนะ 1 · ตอบถูก 60% ขึ้นไป 1 · ถูกล้มไม่เกิน 2 ครั้ง 1</small></div>
    <div class="row"><button class="btn gold" id="mAgain">เล่นอีกครั้ง</button><button class="btn" id="mHome">หน้าแรก</button></div>`, 'end');
  $('#mAgain').onclick = () => { try { sessionStorage.setItem('lane_again', '1'); } catch (e) { } location.reload(); };
  $('#mHome').onclick = () => location.reload();
}

// ───────────────────────── คำถาม ─────────────────────────
function pickQuestion() {
  const g = G.cfg.grade; let pool = QUESTIONS.map((q, i) => [q, i]).filter(([q]) => !g || q.g === g);
  let fresh = pool.filter(([, i]) => !G.used.has(i)); if (!fresh.length) { pool.forEach(([, i]) => G.used.delete(i)); fresh = pool; }
  const [q, i] = fresh[Math.floor(Math.random() * fresh.length)]; G.used.add(i); return q;
}
function askQuestion(kind, done) {
  const q = pickQuestion(); G.paused = true; G.qAsked++;
  const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  const title = { level: '📘 เลเวลอัป! ตอบถูกได้การ์ดพลังพิเศษ', shrine: '⭐ ศาลความรู้: ตอบถูกได้พลังความรู้ 60 วินาที', revive: '💫 ตอบถูก ฟื้นเร็วขึ้นครึ่งหนึ่ง' }[kind];
  showModal(`<span class="tag2">${GRADES[q.g]}</span><h2>${title}</h2><div class="q">${q.q}</div><div class="ch">${order.map(k => `<button class="btn" data-k="${k}">${q.c[k]}</button>`).join('')}</div><div id="mExp"></div>`, kind);
  Snd.play('pop', 0.5);
  document.querySelectorAll('#mCard .ch .btn').forEach(b => b.onclick = () => {
    const k = +b.dataset.k, ok = k === 0; if (ok) G.qRight++; G.qStreak = ok ? (G.qStreak || 0) + 1 : 0; const sb = ok && G.qStreak >= 3 ? 60 * (G.qStreak - 2) : 0; if (sb) { G.gold += sb; }
    document.querySelectorAll('#mCard .ch .btn').forEach(x => { x.onclick = null; if (+x.dataset.k === 0) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
    Snd.play(ok ? 'good' : 'wrong', 0.7);
    $('#mExp').innerHTML = `<div class="exp">${ok ? '✅ ถูกต้อง!' : '❌ ยังไม่ถูก'} ${q.e}${sb ? `<br><b style="color:#ffd25a">🔥 ตอบถูกติดกัน ${G.qStreak} ข้อ! โบนัส +${sb} เหรียญ</b>` : ok && G.qStreak === 2 ? '<br><small>ตอบถูกติดกันอีก 1 ข้อ ได้โบนัสเหรียญ</small>' : ''}</div><div class="row"><button class="btn gold" id="mNext">${ok && kind === 'level' ? 'เลือกการ์ดพลัง ›' : 'เล่นต่อ ›'}</button></div>`;
    $('#mNext').onclick = () => { if (ok && kind === 'level') return perkPick(() => { hideModal(); done(ok); }); hideModal(); done(ok); };
  });
}
function perkPick(done) {
  const opts = PERKS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
  showModal(`<h2>🎴 เลือกการ์ดพลัง 1 ใบ</h2><div class="row">${opts.map((p, i) => `<button class="btn perk" data-i="${i}"><div class="ic">${p.ic}</div><b>${p.name}</b><br><small>${p.d}</small></button>`).join('')}</div>`, 'perk');
  document.querySelectorAll('#mCard .perk').forEach(b => b.onclick = () => { if (modalKind !== 'perk') return; modalKind = 'perk-done'; document.querySelectorAll('#mCard .perk').forEach(x => x.onclick = null); const p = opts[+b.dataset.i]; p.ap(G.hero); recalc(G.hero); Snd.play('unlock', 0.6); banner(p.ic + ' ' + p.name + ' · ' + p.d, '#ffe080', 1500); done(); });
}
let modalKind = null;
function showModal(html, kind) { $('#bLv').classList.add('hidden'); modalKind = kind; $('#mCard').innerHTML = html; $('#modal').classList.remove('hidden'); G.paused = true; }
function hideModal() { $('#modal').classList.add('hidden'); modalKind = null; if (!G.over) { G.paused = false; last = performance.now(); } }
function closeModalIf(kind) { if (modalKind === kind) hideModal(); }

// ───────────────────────── ร้านค้า ─────────────────────────
function canShop() { const h = G.hero; return h.dead || Math.abs(h.x + X_FOUNT) < 10; }
function openShop() {
  if (!canShop()) return banner('ซื้อของได้ที่ฐาน (กด 🏠 กลับฐาน) หรือตอนรอฟื้น', '#ffd25a', 1600);
  const h = G.hero;
  showModal(`<h2>🛒 ร้านค้าเทคโน <span style="float:right;color:#ffd25a">💰 ${Math.floor(G.gold)}</span></h2><div class="row">${ITEMS.map(it => { const own = h.items.includes(it.id); return `<button class="btn perk" data-id="${it.id}" ${own ? 'disabled style="opacity:.45"' : ''}><div class="ic">${it.ic}</div><b>${it.name}</b><br><small>${it.d}</small><br><b style="color:#ffd25a">${own ? 'มีแล้ว' : '💰 ' + it.cost}</b></button>`; }).join('')}</div><div class="row"><button class="btn gold" id="mClose">ปิด</button></div>`, 'shop');
  document.querySelectorAll('#mCard .perk').forEach(b => b.onclick = () => { const it = ITEMS.find(x => x.id === b.dataset.id); if (G.gold < it.cost) { Snd.play('wrong', 0.5); b.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 200); return; }
    G.gold -= it.cost; h.items.push(it.id); it.ap(h.bonus ? h : h); recalc(h); Snd.play('confirm', 0.6); openShop(); });
  $('#mClose').onclick = hideModal;
}
// AI ซื้อของเองเมื่ออยู่ฐาน
function aiShop(u) { if (Math.abs(u.x - X_FOUNT) > 10) return; u.gold = (u.gold || 0); for (const it of ITEMS) { if (u.items.includes(it.id) || u.gold < it.cost) continue; u.gold -= it.cost; u.items.push(it.id); it.ap(u); recalc(u); } }

// ───────────────────────── ประกาศกลางจอ / คัตอินไม้ตาย / เสียงพากย์ / เหรียญบิน ─────────────────────────
let annT = 0;
function announce(main, sub, color = '#ffe080') { const a = $('#announce'); a.innerHTML = `<b style="color:${color}">${main}</b>${sub ? '<small>' + sub + '</small>' : ''}`; a.classList.remove('show'); void a.offsetWidth; a.classList.add('show'); clearTimeout(annT); annT = setTimeout(() => a.classList.remove('show'), 2200); }
function cutIn(u, name) {
  const c = $('#cutin'), por = u.def.por || u.def.id, right = u.team === RED;
  c.className = right ? 'r' : ''; c.innerHTML = `<div class="band" style="--c:${u.def.css}"><img src="${SAGA}portraits/${por}.webp" alt=""><div><small>${u.player ? 'ไม้ตาย!' : 'ศัตรูใช้ไม้ตาย!'}</small><b>${name}</b></div></div>`;
  void c.offsetWidth; c.classList.add('show'); setTimeout(() => c.classList.remove('show'), 900);
  G.slowT = 0.45; shake(0.3); voice(u, 'ult'); Snd.play('ult', 0.7);
}
const VOICE = { m: { atk: ['ma1', 'ma2', 'ma3', 'ma4', 'ma5'], ult: ['mu1', 'mu2', 'mu3'], hurt: ['mh1', 'mh2', 'mh3'], ko: ['mk1', 'mk2'] }, f: { atk: ['fa1', 'fa2'], ult: ['fp1', 'fp2'], hurt: ['fa2'], ko: ['fk1'] } };
const FEMALE = new Set(['akari', 'rei', 'kotono']);
function voice(u, kind) { if (!u.def || (u.vT || 0) > G.time) return; u.vT = G.time + 0.6; const set = VOICE[FEMALE.has(u.def.id || u.def.por) ? 'f' : 'm'][kind]; if (set) Snd.play('voice/' + set[Math.floor(Math.random() * set.length)], 0.55, FEMALE.has(u.def.id || u.def.por) ? 1.05 : 0.95); }
function coinFly(x, y, z, n) {
  const [sx, sy] = toScreen(x, y, z), g = $('#gold').getBoundingClientRect();
  for (let i = 0; i < Math.min(5, 1 + Math.floor(n / 40)); i++) { const e = document.createElement('div'); e.className = 'coin'; e.style.left = sx + 'px'; e.style.top = sy + 'px'; document.body.appendChild(e);
    setTimeout(() => { e.style.transform = `translate(${g.left + 12 - sx}px,${g.top + 8 - sy}px) scale(.6)`; e.style.opacity = '.2'; }, 30 + i * 70); setTimeout(() => e.remove(), 800 + i * 70); }
}
// ───────────────────────── คำแนะนำระหว่างเล่น (ครั้งแรกของแต่ละเรื่อง) ─────────────────────────
const TIPS = save.get('tips', {});
function tip(key, txt, ms = 2600) { if (TIPS[key] && G.time > 1) return false; if (G.tipUntil > G.time) return false; TIPS[key] = 1; save.set('tips', TIPS); G.tipUntil = G.time + ms / 1000; banner(txt, '#bfe6ff', ms); return true; }
function coach() {
  const h = G.hero; if (!h || h.dead) return;
  if (G.time > 2 && !G.c1) G.c1 = tip('move', 'เดินไปทางขวาตามลูกน้องของเรา (จอยซ้าย หรือ D)');
  if (!G.c2 && enemiesNear(h, 9).length) G.c2 = tip('atk', 'กดค้างปุ่มดาบ ⚔ (J) เพื่อโจมตี · สกิลกด K L');
  if (!G.c3 && h.pending) G.c3 = tip('lv', 'เลเวลอัป! กดปุ่มสีทอง (Q) ตอบคำถาม รับการ์ดพลัง');
  if (!G.c4 && G.shrine.ready <= 0) G.c4 = tip('shrine', 'ศาลความรู้พร้อมแล้ว! ไปยืนบนวงทองริมแม่น้ำ');
  if (!G.c5 && frontTower(h) && dist(h, frontTower(h)) < 13) G.c5 = tip('tower', 'ระวังป้อมแดง! ให้ลูกน้องของเราเดินนำเข้าไปก่อน');
  if (!G.c7 && CAMPS[0].alive) G.c7 = tip('camp', 'มอนสเตอร์ป่าเกิดแล้ว (ฝั่งบน)! ล้มด้วงลาวาได้พลังเพลิง');
  if (!G.c8 && G.time > 20) G.c8 = tip('flash', 'กด ⚡ (F) วาร์ปหลบหรือไล่ตามได้ ทุก 28 วินาที');
  if (!G.c6 && h.hp / h.maxHp < 0.3) G.c6 = tip('low', 'เลือดน้อย! ถอยกลับ หรือกด 🏠 (B) กลับฐานไปฟื้นพลัง');
}
// ───────────────────────── ป้ายประกาศ ─────────────────────────
let bannerT = 0;
function banner(txt, color = '#fff', ms = 1400) { if (!txt) return; const b = $('#banner'); b.textContent = txt; b.style.color = color; b.classList.add('show'); clearTimeout(bannerT); bannerT = setTimeout(() => b.classList.remove('show'), ms); }

// ───────────────────────── อัปเดตภาพ ─────────────────────────
function syncVisuals(dt) {
  for (const u of G.units) {
    if (!u.alive) continue;
    if (u.kind === 'hero') {
      const m = u.actor.mesh, dead = !!u.dead; m.position.set(u.x, u.actor.yo || 0, u.z); u.shadow.position.set(u.x, 0.04, u.z); u.shadow.visible = !dead;
      if (u.hurtT && G.time > u.hurtT && u.actor.cur === 'hurt') { u.hurtT = 0; u.actor.play('idle'); }
      const done = u.actor.update(dt, u.face);
      if (done && (u.actor.cur === 'attack' || u.actor.cur === 'skill' || u.actor.cur === 'buff') && !u.dash) u.actor.play('idle');
      m.material.opacity = dead ? Math.max(0, 1 - (G.time - (u.dead - 5 - u.lv * 1.3)) * 0.8) : 1; m.visible = !dead || m.material.opacity > 0.02;
      const glow = u.buff > G.time; m.material.color.setRGB(u.flash > 0 ? 1 : 1, u.flash > 0 ? 0.55 : 1, u.flash > 0 ? 0.55 : glow ? 0.85 : 1);
      if (u.spin > G.time) { m.position.y = 0.15 + Math.abs(Math.sin(G.time * 18)) * 0.15; }
      if (u.shield > 0 && u.shieldT > G.time) { if (!u.shMesh) { u.shMesh = fxSprite(0xfff0a0, 3.6, { op: 0.35 }); } u.shMesh.position.set(u.x, 1.5, u.z); u.shMesh.material.opacity = 0.25 + 0.1 * Math.sin(G.time * 6); } else if (u.shMesh) { scene.remove(u.shMesh); u.shMesh = null; }
    } else if (u.kind === 'minion' || u.kind === 'neutral') {
      u.bob += dt * 4; const lunge = u.lunge > 0 ? (u.lunge -= dt, Math.sin((0.2 - u.lunge) / 0.2 * Math.PI) * 0.5 * u.face) : 0;
      u.mesh.position.set(u.x + lunge, 0.25 + Math.sin(u.bob) * 0.12, u.z); u.shadow.position.set(u.x, 0.04, u.z);
      setFrame(u.mesh, { cols: 1, rows: 1 }, 0, u.face < 0);
      u.mesh.material.color.setRGB(1, u.flash > 0 ? 0.5 : 1, u.flash > 0 ? 0.5 : 1);
    } else if (u.mesh) { u.mesh.material.color.setRGB(1, u.flash > 0 ? 0.6 : 1, u.flash > 0 ? 0.6 : 1); const showR = G.hero && !G.hero.dead && u.team === RED && dist(G.hero, u) < u.range + 4; u.rangeRing.material.opacity += ((showR ? 0.55 : 0) - u.rangeRing.material.opacity) * Math.min(1, dt * 8); }
    if (u.flash > 0) u.flash -= dt;
  }
  for (let i = G.dying.length - 1; i >= 0; i--) { const d = G.dying[i]; d.t += dt; const k = d.t / (d.big ? 1.2 : 0.5); if (k >= 1) { removeMesh(d.m); G.dying.splice(i, 1); continue; } d.m.material.opacity = 1 - k; d.m.material.alphaTest = 0.01; d.m.position.y -= dt * (d.big ? 2.5 : 1); if (d.big) d.m.scale.setScalar(1 - k * 0.3); }
  for (const m of billboards) { m.quaternion.copy(camera.quaternion); if (m.userData.rot) m.rotateZ(m.userData.rot); }
  if (G.water) G.water.offset.y = (G.water.offset.y + dt * 0.06) % 1;
  if (G.shrine) { G.shrine.glow.position.y = 3.2 + Math.sin(G.time * 2) * 0.25; }
}
function syncBars() {
  for (const u of G.units) {
    if (!u.bar) continue; const show = u.alive && !(u.kind === 'hero' && u.dead);
    if (!show) { u.bar.style.display = 'none'; if (u.tag) u.tag.style.display = 'none'; continue; }
    const [sx, sy, vis] = toScreen(u.x, (u.kind === 'hero' ? u.h + 0.9 : u.kind === 'minion' ? u.h * 1.25 + 0.5 : u.h + 0.6), u.z);
    if (!vis || sx < -80 || sx > innerWidth + 80 || sy < -40 || sy > innerHeight + 40) { u.bar.style.display = 'none'; if (u.tag) u.tag.style.display = 'none'; continue; }
    u.bar.style.display = ''; u.bar.style.transform = `translate(${sx | 0}px,${sy | 0}px) translate(-50%,0)`; u.barI.style.width = (100 * u.hp / u.maxHp) + '%';
    if (u.guard?.alive) u.bar.style.opacity = 0.55; else u.bar.style.opacity = 1;
    if (u.tag) { u.tag.style.display = ''; if (u.def) u.tag.textContent = 'Lv' + u.lv + ' ' + u.def.name; u.tag.style.transform = `translate(${sx | 0}px,${sy - 17 | 0}px) translate(-50%,0)`; }
  }
}
function syncCamera(dt) {
  const h = G.hero; const tx = clamp(h.x, -62, 62), tz = h.z * 0.6;
  const want = new THREE.Vector3(tx, 0, tz).add(CAM_OFF);
  camera.position.lerp(want, Math.min(1, dt * 5));
  if (G.shake > 0) { camera.position.x += rnd(-1, 1) * G.shake * 0.5; camera.position.y += rnd(-1, 1) * G.shake * 0.4; G.shake = Math.max(0, G.shake - dt * 2.5); }
  camera.lookAt(camera.position.x - CAM_OFF.x, 0, camera.position.z - CAM_OFF.z - 1.5);
}
const mini = $('#mini'), mctx = mini.getContext('2d');
function drawMini() {
  const W = mini.width, H = mini.height, sx = x => (x + 80) / 160 * W, sz = z => (z + 30) / 60 * H;
  mctx.clearRect(0, 0, W, H); mctx.fillStyle = '#1c4a2a'; mctx.fillRect(0, 0, W, H);
  mctx.fillStyle = '#c8b48a'; mctx.fillRect(sx(-75), sz(-7), sx(75) - sx(-75), sz(7) - sz(-7));
  mctx.fillStyle = '#3ac8e8'; mctx.fillRect(sx(-6), 0, sx(6) - sx(-6), H);
  const S = G.shrine; mctx.fillStyle = S.ready <= 0 ? '#ffd25a' : '#667'; mctx.beginPath(); mctx.arc(sx(SHRINE.x), sz(SHRINE.z), 6, 0, 7); mctx.fill();
  for (const u of G.units) { if (!u.alive || (u.kind === 'hero' && u.dead)) continue; const c = u.team === BLUE ? '#4cd4ff' : '#ff5a5a';
    mctx.fillStyle = c; if (u.kind === 'tower' || u.kind === 'core') { mctx.fillRect(sx(u.x) - 7, sz(u.z) - 7, 14, 14); mctx.strokeStyle = '#fff'; mctx.lineWidth = 2; mctx.strokeRect(sx(u.x) - 7, sz(u.z) - 7, 14, 14); }
    else if (u.kind === 'minion') { mctx.beginPath(); mctx.arc(sx(u.x), sz(u.z), 3.5, 0, 7); mctx.fill(); }
  }
  for (const u of G.units) if (u.alive && u.kind === 'neutral') { mctx.fillStyle = u.type === 'dragon' ? '#ffd25a' : '#c08aff'; mctx.beginPath(); mctx.arc(sx(u.x), sz(u.z), u.type === 'dragon' ? 9 : 5, 0, 7); mctx.fill(); }
  for (const o of ORBS) if (o.mesh) { mctx.fillStyle = '#5aff8a'; mctx.beginPath(); mctx.arc(sx(o.x), sz(o.z), 5, 0, 7); mctx.fill(); }
  for (const h of [G.foe, G.hero]) { if (h.dead) continue; mctx.fillStyle = h.player ? '#52ff6e' : '#ff3050'; mctx.strokeStyle = '#fff'; mctx.lineWidth = 3; mctx.beginPath(); mctx.arc(sx(h.x), sz(h.z), 9, 0, 7); mctx.fill(); mctx.stroke(); }
  const vx0 = sx(camera.position.x - CAM_OFF.x - 22), vx1 = sx(camera.position.x - CAM_OFF.x + 22); mctx.strokeStyle = 'rgba(255,255,255,.7)'; mctx.lineWidth = 2; mctx.strokeRect(vx0, 2, vx1 - vx0, H - 4);
}
function syncHud() {
  const h = G.hero; $('#hLv').textContent = h.lv; $('#hHp').style.width = (100 * h.hp / h.maxHp) + '%'; $('#hHpT').textContent = Math.ceil(h.hp) + ' / ' + h.maxHp;
  $('#hXp').style.width = (h.lv >= 12 ? 100 : 100 * h.xp / xpNeed(h.lv)) + '%'; $('#gold').textContent = '💰 ' + Math.floor(G.gold);
  $('#sB').textContent = G.kills[BLUE]; $('#sR').textContent = G.kills[RED]; const t = Math.floor(G.time); $('#sT').textContent = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
  const bf = []; if (h.buff > G.time) bf.push('⭐ ความรู้ ' + Math.ceil(h.buff - G.time)); if (h.emp > G.time) bf.push('🔥 นัดถัดไปแรง'); if (h.fire > G.time) bf.push('🌋 เพลิง ' + Math.ceil(h.fire - G.time)); if (h.ice > G.time) bf.push('💎 คริสตัล ' + Math.ceil(h.ice - G.time)); if (G.dragon[BLUE]) bf.push('🐉 ลูกน้องแกร่ง'); if (h.shield > 0 && h.shieldT > G.time) bf.push('🛡 ' + Math.ceil(h.shield)); $('#buffs').innerHTML = bf.map(x => '<span>' + x + '</span>').join('');
  ['#bS1', '#bS2', '#bS3'].forEach((id, i) => { const el = $(id), s = KITS[h.kit][i], need = s.lv || (i === 1 ? 2 : 1), cd = h.skCd[i], tot = s.cd * (1 - Math.min(0.45, h.bonus.cdr));
    el.classList.toggle('locked', h.lv < need); const c = el.firstChild; c.style.setProperty('--p', (cd > 0 ? 100 * cd / tot : 0) + '%'); c.textContent = cd > 0 ? Math.ceil(cd) : ''; el.classList.toggle('ready', h.lv >= need && cd <= 0 && i === 2); });
  { const f = $('#bF'), cd = Math.max(0, (h.flashCd || 0) - G.time); f.firstElementChild.style.setProperty('--p', (cd > 0 ? 100 * cd / 28 : 0) + '%'); f.firstElementChild.textContent = cd > 0 ? Math.ceil(cd) : ''; }
  const lv = $('#bLv'); lv.classList.toggle('hidden', !h.pending || !!h.dead); if (h.pending) lv.innerHTML = 'เลเวลอัป<br>ตอบ ❓' + (h.pending > 1 ? ' ×' + h.pending : '');
  if (h.dead) { const n = Math.max(0, Math.ceil(h.dead - G.time)); $('#deadN').textContent = n; $('#bRevive').classList.toggle('hidden', h.revAsked); }
  $('#bShop').style.opacity = canShop() ? 1 : 0.5; document.body.classList.toggle('low', !h.dead && h.hp / h.maxHp < 0.3);
}

// ───────────────────────── ลูปหลัก ─────────────────────────
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (G.slowT > 0) { G.slowT -= dt; dt *= 0.28; }
  if (G.hitstop > 0) { G.hitstop -= dt; dt = 0; }
  if (G.hero && !G.paused && dt > 0) step(dt);
  if (G.hero) { syncCamera(G.paused ? 0 : dt); syncVisuals(G.paused ? 0 : dt); syncBars(); if (!G.paused) { tickFloats(dt); drawMini(); syncHud(); } }
  else { const t = now / 1000; camera.position.set(Math.sin(t * 0.07) * 40, 26, 22); camera.lookAt(Math.sin(t * 0.07) * 40, 0, 0); for (const m of billboards) m.quaternion.copy(camera.quaternion); }
  renderer.render(scene, camera);
}
function step(dt) {
  G.time += dt; G.gold += 2.4 * dt; coach();
  if (G.timers.length) { const due = G.timers.filter(x => x.t <= G.time); if (due.length) { G.timers = G.timers.filter(x => x.t > G.time); for (const x of due) x.fn(); } }
  waves(dt); shrineUpdate(dt); campTick(dt); orbTick(dt);
  for (const u of G.units) { if (!u.alive) continue; if (u.kind === 'hero') heroUpdate(u, dt); else if (u.kind === 'minion') minionThink(u, dt); else if (u.kind === 'neutral') neutralThink(u, dt); else towerThink(u, dt); }
  for (const u of G.units) if (u.alive && (u.kind === 'minion' || u.kind === 'neutral' || (u.kind === 'hero' && !u.dead))) collide(u);
  G.foe.gold = (G.foe.gold || 0) + 2.6 * dt; if (G.cfg.diff.shop && (G.foe.dead || Math.abs(G.foe.x - X_FOUNT) < 10)) aiShop(G.foe);
  tickShots(dt); tickFx(dt);
  if (G.units.length > 120) G.units = G.units.filter(u => u.alive || (u.kind !== 'minion' && u.kind !== 'neutral'));
}
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 1.3 ? 52 : h < 520 ? 34 : 40; CAM_OFF.set(0, 23, 18.5).multiplyScalar(h < 520 ? 0.86 : 1); camera.updateProjectionMatrix(); }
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
hold($('#bAtk'), () => input.atk = true, () => input.atk = false);
const useSkill = i => { if (G.paused || !G.hero) return; const h = G.hero; if (h.lv < (KITS[h.kit][i].lv || (i === 1 ? 2 : 1))) return banner(i === 2 ? 'ไม้ตายปลดล็อกที่เลเวล 4' : 'สกิล 2 ปลดล็อกที่เลเวล 2', '#ffd25a', 1000); castSkill(h, i, h.aim || null); };
hold($('#bS1'), () => useSkill(0)); hold($('#bS2'), () => useSkill(1)); hold($('#bS3'), () => useSkill(2));
hold($('#bRec'), () => G.hero && !G.paused && startRecall(G.hero));
hold($('#bF'), () => { if (G.hero && !G.paused) flash(G.hero, G.hero.aim); });
hold($('#bLv'), () => levelQuiz());
$('#bRevive').onclick = () => { const h = G.hero; if (!h.dead || h.revAsked) return; h.revAsked = true; askQuestion('revive', ok => { if (ok) { h.dead = G.time + Math.max(1, (h.dead - G.time) / 2); banner('ฟื้นเร็วขึ้น!', '#9fffb0'); } }); };
$('#bShop').onclick = () => { if (!G.paused) openShop(); };
$('#bPause').onclick = pauseMenu; $('#bSnd').onclick = () => { Snd.toggle(); $('#bSnd').textContent = Snd.on ? '🔊' : '🔇'; };
$('#bFs').onclick = () => { const d = document.documentElement; if (!document.fullscreenElement) (d.requestFullscreen || d.webkitRequestFullscreen)?.call(d); else document.exitFullscreen?.(); };
function levelQuiz() { const h = G.hero; if (!h || !h.pending || G.paused || h.dead) return; h.pending--; askQuestion('level', () => { }); }
function pauseMenu() { if (!G.hero || G.over || modalKind) return; showModal(`<h2>⏸ พักเกม</h2><div class="exp">${howToHtml()}</div><div class="row"><button class="btn gold" id="mResume">เล่นต่อ</button><button class="btn" id="mQuit">ออกไปหน้าแรก</button></div>`, 'pause'); $('#mResume').onclick = hideModal; $('#mQuit').onclick = () => location.reload(); }
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); if (e.repeat && !['w', 'a', 's', 'd', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'j', ' '].includes(k)) return;
  Snd.init();
  if (modalKind && ['1', '2', '3', '4'].includes(k)) { const b = document.querySelectorAll('#mCard .ch .btn')[+k - 1]; b?.click(); return; }
  if (modalKind && (k === 'enter' || k === ' ')) { const b = $('#mNext') || $('#mResume') || $('#mClose'); if (b) { b.click(); e.preventDefault(); } return; }
  input.keys.add(k); if (k === ' ') e.preventDefault();
  if (k === 'k') useSkill(0); if (k === 'l') useSkill(1); if (k === 'i' || k === 'u') useSkill(2); if (k === 'b') G.hero && !G.paused && startRecall(G.hero);
  if (k === 'f' && G.hero && !G.paused) flash(G.hero, G.hero.aim);
  if (k === 'q') levelQuiz(); if (k === 'h') !G.paused && openShop(); if (k === 'p' || k === 'escape') { if (modalKind === 'pause') hideModal(); else pauseMenu(); }
});
addEventListener('keyup', e => input.keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => { input.keys.clear(); input.atk = false; });

function howToHtml() { return `<b>เป้าหมาย</b> พาลูกน้องบุกไปทำลาย <b>ป้อม 2 ป้อม</b> และ <b>ฐานแดง</b> ของศัตรู ก่อนศัตรูทำลายฐานฟ้าของเรา<br>
 <b>เคลื่อนที่</b> จอยซ้ายมือ หรือ W A S D / ลูกศร · <b>โจมตี</b> ปุ่ม ⚔ (กดค้าง) หรือ J / Space<br>
 <b>สกิล</b> K · L · ไม้ตาย I (สกิล 2 ปลดที่เลเวล 2 ไม้ตายเลเวล 4) · <b>กลับฐาน</b> B · <b>ร้านค้า</b> H (ที่ฐาน)<br>
 <b>ความรู้</b>: เลเวลอัปแล้วกดปุ่มสีทอง (Q) ตอบถูกได้การ์ดพลัง · ยืนบน <b>ศาลความรู้</b> ริมแม่น้ำ ตอบถูกได้พลังความรู้ 60 วินาที · ตอนถูกล้มตอบถูกฟื้นเร็วขึ้น<br>
 <b>วาร์ป</b> ⚡ F · <b>ป่า</b> ด้วงลาวา (พลังเพลิง) โกเลมคริสตัล (สกิลเร็ว) · <b>มังกรกลไก</b> กลางแม่น้ำ นาทีที่ 2:30 ล้มได้ลูกน้องแกร่ง 2 ระลอก · <b>ลูกแก้วเขียว</b> ฟื้นเลือด<br>
 <b>เคล็ดลับ</b> อย่าเข้าใต้ป้อมศัตรูถ้าไม่มีลูกน้องของเรานำหน้า ป้อมยิงแรงขึ้นทุกนัด · ตอบถูกติดกัน 3 ข้อขึ้นไปได้โบนัสเหรียญ`; }

// ───────────────────────── หน้าแรก / เริ่มเกม ─────────────────────────
const cfg0 = { hero: save.get('hero', 'sword'), grade: save.get('grade', 0), diffKey: save.get('diff', 'easy') };
function titleScreen() {
  $('#loading').classList.add('hidden'); $('#title').classList.remove('hidden');
  const hs = $('#heroes'); hs.innerHTML = Object.entries(HEROES).map(([k, h]) => `<div class="hc ${k === cfg0.hero ? 'sel' : ''}" data-k="${k}"><img src="${SAGA}portraits/${h.por}.webp" alt=""><div class="n" style="color:${h.css}">${h.name}</div><div class="r">${h.role}</div></div>`).join('');
  hs.querySelectorAll('.hc').forEach(c => c.onclick = () => { cfg0.hero = c.dataset.k; hs.querySelectorAll('.hc').forEach(x => x.classList.toggle('sel', x === c)); Snd.init(); Snd.play('tap', 0.5); });
  const chips = (el, obj, key, lab) => { el.innerHTML = Object.entries(obj).map(([k, v]) => `<button class="chip ${String(k) === String(cfg0[key]) ? 'sel' : ''}" data-k="${k}">${lab(v)}</button>`).join(''); el.querySelectorAll('.chip').forEach(c => c.onclick = () => { cfg0[key] = key === 'grade' ? +c.dataset.k : c.dataset.k; el.querySelectorAll('.chip').forEach(x => x.classList.toggle('sel', x === c)); Snd.init(); Snd.play('tap', 0.5); }); };
  chips($('#grades'), { 4: 'ป.4', 5: 'ป.5', 6: 'ป.6', 0: 'รวม' }, 'grade', v => v); chips($('#diffs'), DIFF, 'diffKey', v => v.name);
  $('#start').onclick = () => { Snd.init(); Snd.play('confirm', 0.6); startMatch(cfg0.hero); };
  $('#howto').onclick = () => { Snd.init(); showModal(`<h2>วิธีเล่น</h2><div class="exp">${howToHtml()}</div><div class="row"><button class="btn gold" id="mClose">เข้าใจแล้ว</button></div>`, 'how'); $('#mClose').onclick = () => { $('#modal').classList.add('hidden'); modalKind = null; }; };
  Snd.bgm('menu');
}
async function startMatch(heroKey) {
  save.set('hero', heroKey); save.set('grade', cfg0.grade); save.set('diff', cfg0.diffKey);
  if (G.hero) return location.reload();   // เล่นใหม่ = โหลดหน้าใหม่ (ล้างฉากทั้งหมด)
  $('#title').classList.add('hidden'); $('#loading').classList.remove('hidden'); $('#loading').textContent = 'กำลังเตรียมสนามรบ...';
  const foeDef = ENEMIES[Math.floor(Math.random() * ENEMIES.length)];
  const fd = { name: foeDef.name, css: foeDef.css, color: foeDef.color, kit: foeDef.kit, scale: 1, anims: RIDER_ANIMS, base: ENEMY_BASE[foeDef.kit], sheets: { move: 'C' + foeDef.file + '-move', act: 'C' + foeDef.file + '-action', run: 'C' + foeDef.file + '-run' } };
  const hd = HEROES[heroKey];
  fd.pose = foeDef.pose; fd.id = foeDef.id; const needS = d => d.pose && A.manifest[d.pose + '-idle'] ? [] : Object.values(d.sheets);
  await loadSheets([...needS(hd), ...needS(fd)]);
  G.cfg = { hero: heroKey, grade: cfg0.grade, diffKey: cfg0.diffKey, diff: DIFF[cfg0.diffKey], diffK: { tower: cfg0.diffKey === 'easy' ? 0.7 : 1 } };
  G.dying = [];
  buildBases();
  G.hero = spawnHero(BLUE, hd, true); G.foe = spawnHero(RED, fd, false);
  $('#hPor').style.backgroundImage = `url(${SAGA}portraits/${hd.por}.webp)`; $('#hName').textContent = hd.name; $('#hName').style.color = hd.css;
  const icon = (el, ic) => { el.style.backgroundImage = `url(${ART}icons.webp)`; el.style.backgroundSize = '400% 400%'; el.style.backgroundPosition = `${(ic % 4) * 100 / 3}% ${Math.floor(ic / 4) * 100 / 3}%`; };
  ['#bS1', '#bS2', '#bS3'].forEach((id, i) => { const el = $(id); if (A.art.icons) icon(el, hd.icons[i]); el.title = hd.sk[i]; });
  if (A.art.icons) { const r = $('#bRec'); icon(r, 9); r.firstChild.textContent = ''; icon($('#bAtk'), 12); $('#bAtk').classList.add('img'); }
  $('#loading').classList.add('hidden'); $('#game').classList.remove('hidden');
  camera.position.set(G.hero.x, 0, 0).add(CAM_OFF);
  G.paused = false; last = performance.now(); Snd.bgm('b3');
  announce('FIGHT!', 'ทำลายฐานแดงของ ' + fd.name + ' ให้ได้!', '#ffe080'); setTimeout(() => Snd.play('voice/v_fight', 0.8), 400);
  window.__lane = { G, KITS, castSkill, askQuestion, damage, HEROES, input,
    sim(sec, fn) { const n = Math.round(sec * 30); for (let i = 0; i < n && !G.paused; i++) { fn && fn(i); step(1 / 30); syncVisuals(1 / 30); } syncCamera(1); syncVisuals(0); syncBars(); drawMini(); syncHud(); renderer.render(scene, camera); return { t: G.time.toFixed(1), hero: [G.hero.x.toFixed(1), Math.round(G.hero.hp), G.hero.lv, G.hero.dead ? 'dead' : 'alive'], foe: [G.foe.x.toFixed(1), Math.round(G.foe.hp), G.foe.lv, G.foe.mode, G.foe.dead ? 'dead' : 'alive'], wave: G.wave, alive: G.units.filter(u => u.alive && u.kind === 'minion').length, gold: Math.floor(G.gold), struct: Object.fromEntries(Object.entries(G.struct).map(([k, v]) => [k, Math.round(v.hp)])) }; } };
}

// ───────────────────────── เริ่มต้น ─────────────────────────
(async () => {
  await loadArt(); await buildMap();
  requestAnimationFrame(frame);
  titleScreen();
  let again = false; try { again = sessionStorage.getItem('lane_again') === '1'; sessionStorage.removeItem('lane_again'); } catch (e) { }
  if (again) startMatch(cfg0.hero);
})();
