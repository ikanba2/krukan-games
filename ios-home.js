/* KruKan · เต็มจอบน iPhone (10 ธ.ค. 69)
   iPhone ไม่มี Fullscreen API ให้หน้าเว็บ (มีแค่ตัวเล่นวิดีโอ) ทางเดียวคือ "เพิ่มไปยังหน้าจอโฮม" แล้วเปิดจากไอคอน
   ไฟล์นี้: 1) บอกสถานะผ่าน window.KKFull  2) บน iPhone แทน requestFullscreen ด้วยหน้าสอนเพิ่มไปหน้าจอโฮม
   3) เปิดจากไอคอนแล้ว (standalone) ใส่คลาส kk-standalone ที่ <html> และไม่ทำอะไรเมื่อเกมขอเต็มจอ
   ใส่ทุกเกมโดย tools/github-games/ios_home.py ตอนเผยแพร่ (<script src="../ios-home.js"> ใน <head> ก่อนสคริปต์เกม)
   เกมเรียกเองได้: KKFull.guide() เปิดหน้าสอน · KKFull.needGuide = iPhone ที่ยังไม่ได้เปิดจากไอคอน */
(function () {
  if (window.KKFull) return;
  var d = document, de = d.documentElement, ua = navigator.userAgent || '';
  var touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  var IOS = /iPhone|iPod|iPad/.test(ua) || touchMac;
  var api = !!(de.requestFullscreen || de.webkitRequestFullscreen);
  var mm = function (q) { try { return matchMedia(q).matches; } catch (e) { return false; } };
  /* เปิดจากไอคอนอยู่หรือไม่ (แก้ 22 ธ.ค. 69: Android ปุ่มเต็มจอหายทั้งที่แถบ Chrome ยังโชว์)
     display-mode: fullscreen เป็นจริงได้ตอนหน้าเว็บขอเต็มจอเองหรือโหลดหน้าใหม่ตอนเต็มจอ จึงห้ามเชื่อค่าครั้งแรกครั้งเดียว:
     ยังเห็นแถบเบราว์เซอร์ (จอเตี้ยกว่าเครื่องเกิน 96 พิกเซล) = ไม่ใช่แอป · ตรวจซ้ำทุกครั้งที่จอเปลี่ยน แล้วแจ้งเกมด้วยเหตุการณ์ kkfull */
  var DROID = /Android/i.test(ua), usedApi = false, settled = false;
  var fsEl = function () { return !!(d.fullscreenElement || d.webkitFullscreenElement); };
  var bars = function () { var a = d.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return false; var s = screen, H = innerWidth > innerHeight ? Math.min(s.width, s.height) : Math.max(s.width, s.height); return H - innerHeight > 96; };
  var isApp = function () {
    if (navigator.standalone === true) return true;
    var f = mm('(display-mode: fullscreen)'), s = mm('(display-mode: standalone)');
    if (!f && !s) return false; if (DROID && bars()) return false;
    return s || settled || !(usedApi || fsEl());
  };
  var STAND = isApp();
  var inFrame = false; try { inFrame = window.top !== window.self; } catch (e) { inFrame = true; }
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|MicroMessenger/i.test(ua);
  var chromeIOS = /CriOS|EdgiOS|FxiOS/.test(ua);
  var need = IOS && !api && !STAND;
  if (STAND) de.classList.add('kk-standalone');
  if (need) de.classList.add('kk-ios-nofs');
  var OFF = 'kk_ios_guide_off';

  var css = '#kk-ios{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(20,28,52,.55);font-family:"Sarabun","Noto Sans Thai",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}'
    + '#kk-ios .kb{position:relative;width:min(560px,100%);max-height:calc(100% - 8px);overflow:auto;background:#fffdf5;border-radius:26px;padding:18px 20px 16px;box-shadow:0 0 0 4px #ffd23f,0 14px 40px rgba(0,0,0,.35);color:#1f2a44;animation:kkIn .3s ease-out}'
    + '@keyframes kkIn{from{transform:scale(.85);opacity:0}}'
    + '#kk-ios h3{margin:0 0 4px;font-size:22px;font-weight:900;color:#1a4fa8;line-height:1.25}'
    + '#kk-ios p.s{margin:0 0 10px;font-size:15px;color:#4a5878;line-height:1.4}'
    + '#kk-ios ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}'
    + '#kk-ios li{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:8px 12px;box-shadow:0 2px 8px rgba(31,42,68,.1);font-size:16px;line-height:1.35}'
    + '#kk-ios li i{flex:none;width:30px;height:30px;border-radius:50%;background:linear-gradient(180deg,#ffb84d,#ff8a1f);color:#fff;font-style:normal;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:17px}'
    + '#kk-ios li svg{flex:none;width:34px;height:34px}'
    + '#kk-ios .bt{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:12px}'
    + '#kk-ios button,#kk-ios a.go{border:0;border-radius:999px;padding:9px 18px;font:inherit;font-size:16px;font-weight:800;cursor:pointer;text-decoration:none}'
    + '#kk-ios .ok{background:linear-gradient(180deg,#4fc3ff,#1f8fe0);color:#fff;box-shadow:0 4px 10px rgba(31,143,224,.35)}'
    + '#kk-ios .no{background:#eef1f7;color:#4a5878}'
    + '#kk-ios a.go{background:linear-gradient(180deg,#ffb84d,#ff8a1f);color:#fff}'
    + '#kk-ios .note{margin:10px 0 0;font-size:13px;color:#6a7690;line-height:1.4}'
    + '@media (max-height:440px){#kk-ios .kb{padding:12px 16px 12px}#kk-ios h3{font-size:19px}#kk-ios ol{grid-template-columns:1fr 1fr 1fr}#kk-ios li{flex-direction:column;text-align:center;gap:6px;font-size:14px}#kk-ios p.s{font-size:14px;margin-bottom:8px}}';
  var SHARE = '<svg viewBox="0 0 34 34"><rect x="7" y="12" width="20" height="18" rx="3" fill="none" stroke="#1f8fe0" stroke-width="2.4"/><path d="M17 4v16M11.5 9.5 17 4l5.5 5.5" fill="none" stroke="#1f8fe0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ADD = '<svg viewBox="0 0 34 34"><rect x="5" y="5" width="24" height="24" rx="6" fill="none" stroke="#1f8fe0" stroke-width="2.4"/><path d="M17 11v12M11 17h12" stroke="#1f8fe0" stroke-width="2.6" stroke-linecap="round"/></svg>';
  var ICON = '<svg viewBox="0 0 34 34"><rect x="4" y="4" width="26" height="26" rx="7" fill="#ffd23f"/><path d="M13 11.5v11l9-5.5z" fill="#fff"/></svg>';

  function close(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
  function show(force) {
    if (!d.body) return;
    if (!force) { try { if (localStorage.getItem(OFF)) return; } catch (e) { } }
    if (d.getElementById('kk-ios')) return;
    if (!d.getElementById('kk-ios-css')) { var st = d.createElement('style'); st.id = 'kk-ios-css'; st.textContent = css; (d.head || de).appendChild(st); }
    var el = d.createElement('div'); el.id = 'kk-ios'; el.setAttribute('role', 'dialog');
    var html;
    if (inFrame || inApp) {
      html = '<h3>เปิดเกมในหน้าของตัวเองก่อน</h3>'
        + '<p class="s">iPhone ขยายเต็มจอจากหน้านี้ไม่ได้ ต้องเปิดเกมใน Safari แล้วเพิ่มไปยังหน้าจอโฮม</p>'
        + '<ol><li><i>1</i>' + (inApp ? 'แตะ ••• ที่มุมจอ แล้วเลือก "เปิดใน Safari"' : 'แตะปุ่ม "เปิดเกมในหน้าใหม่" ด้านล่าง') + '</li>'
        + '<li><i>2</i>ในหน้าใหม่ แตะปุ่มเต็มจออีกครั้ง แล้วทำตามที่บอก</li></ol>'
        + '<div class="bt"><button class="no" data-x="1">ปิด</button>' + (inFrame && !inApp ? '<a class="go" href="' + location.href.replace(/"/g, '%22') + '" target="_blank" rel="noopener">เปิดเกมในหน้าใหม่</a>' : '') + '</div>';
    } else {
      html = '<h3>เล่นเต็มจอบน iPhone</h3>'
        + '<p class="s">เพิ่มเกมไว้ที่หน้าจอโฮมครั้งเดียว แล้วเปิดจากไอคอน เกมจะเต็มจอ ไม่มีแถบเบราว์เซอร์</p>'
        + '<ol><li>' + SHARE + '<span>แตะปุ่มแชร์' + (chromeIOS ? ' ที่แถบที่อยู่' : ' (ถ้าไม่เห็น แตะ ••• ก่อน)') + '</span></li>'
        + '<li>' + ADD + '<span>เลือก "เพิ่มไปยังหน้าจอโฮม" แล้วแตะ "เพิ่ม"</span></li>'
        + '<li>' + ICON + '<span>เปิดเกมจากไอคอนบนหน้าจอโฮม</span></li></ol>'
        + '<p class="note">ดาวและของที่เก็บไว้ในเบราว์เซอร์จะไม่ตามไปที่ไอคอน ต้องเริ่มเก็บใหม่ครั้งเดียว</p>'
        + '<div class="bt"><button class="no" data-off="1">ไม่ต้องบอกอีก</button><button class="ok" data-x="1">เข้าใจแล้ว</button></div>';
    }
    el.innerHTML = '<div class="kb">' + html + '</div>';
    el.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('button,a') : null;
      if (e.target === el || (t && t.dataset.x)) close(el);
      else if (t && t.dataset.off) { try { localStorage.setItem(OFF, '1'); } catch (er) { } close(el); }
      else if (t && t.classList.contains('go')) setTimeout(function () { close(el); }, 300);
      e.stopPropagation();
    });
    ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(function (k) { el.addEventListener(k, function (e) { e.stopPropagation(); }, { passive: true }); });
    d.body.appendChild(el);
  }

  window.KKFull = { ios: IOS, standalone: STAND, frame: inFrame, needGuide: need, guide: function () { show(true); } };
  if (!IOS) {
    var again = function () {
      var v = isApp(); if (v === window.KKFull.standalone) return;
      STAND = window.KKFull.standalone = v; if (!v) settled = false; de.classList.toggle('kk-standalone', v);
      try { window.dispatchEvent(new Event('kkfull')); } catch (e) { }
    };
    var onFs = function () { if (fsEl()) usedApi = true; again(); };
    d.addEventListener('fullscreenchange', onFs); d.addEventListener('webkitfullscreenchange', onFs);
    ['resize', 'pageshow', 'load', 'orientationchange'].forEach(function (k) { window.addEventListener(k, again); });
    ['(display-mode: fullscreen)', '(display-mode: standalone)'].forEach(function (q) { try { matchMedia(q).addEventListener('change', again); } catch (e) { } });
    [250, 1200, 3000].forEach(function (t) { setTimeout(again, t); });
    setTimeout(function () { if (window.KKFull.standalone && !usedApi) settled = true; }, 3500);
  }
  if (!IOS || api) return;
  // iPhone: เกมเรียกเต็มจอ › หน้าสอน (เปิดจากไอคอนแล้ว = เต็มจออยู่แล้ว ไม่ต้องทำอะไร)
  var fake = function () { if (!STAND) show(false); return Promise.resolve(); };
  try { Element.prototype.requestFullscreen = fake; Element.prototype.webkitRequestFullscreen = fake; } catch (e) { }
  try { if (!d.exitFullscreen) d.exitFullscreen = function () { return Promise.resolve(); }; } catch (e) { }
  try { Object.defineProperty(d, 'fullscreenEnabled', { get: function () { return true; }, configurable: true }); } catch (e) { }
})();
