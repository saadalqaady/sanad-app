/* Car Mirror — النواة المشتركة لكل الثيمات:
   الوقت والتاريخ الهجري، الأسماء، بيانات السيارة، الموقع، الطقس، مواقيت الصلاة (أم القرى)، القبلة،
   دعاء السفر، إذاعات القرآن، والنوافذ المشتركة (الصلاة، الإذاعات، الدعاء، الإعدادات، السيارة). */
(function () {
'use strict';
var CM = window.CM = {};
var T = window.CM_T || '';
var N = (window.CarApp && T && T.indexOf('__') !== 0) ? window.CarApp : null;
CM.N = N; CM.T = T; CM.live = !!N;

/* ---------------------------------------------------------------- أدوات */
function E(id) { return document.getElementById(id); }
CM.E = E;
function pref(k, d) { try { var v = N ? N.pref(T, k) : localStorage.getItem('cm_' + k); return (v === null || v === undefined || v === '') ? d : v; } catch (e) { return d; } }
function setPref(k, v) { try { if (N) N.setPref(T, k, String(v)); else localStorage.setItem('cm_' + k, String(v)); } catch (e) {} }
CM.pref = pref; CM.setPref = setPref;
function call(fn) { if (!N || typeof N[fn] !== 'function') return null; try { return N[fn].apply(N, [T].concat([].slice.call(arguments, 1))); } catch (e) { return null; } }
CM.call = call;
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
CM.esc = esc;
function arab(s) { return String(s).replace(/[0-9]/g, function (d) { return String.fromCharCode(0x660 + +d); }); }
CM.arab = arab;
CM.n = function (s, force) { return (force === true || (force !== false && pref('nums', 'latn') === 'arab')) ? arab(s) : String(s); };
function two(n) { return (n < 10 ? '0' : '') + n; }
CM.two = two;
var subs = {};
CM.on = function (ev, fn) { (subs[ev] = subs[ev] || []).push(fn); };
function emit(ev, a) { (subs[ev] || []).forEach(function (f) { try { f(a); } catch (e) { console.log(e); } }); }
CM.emit = emit;
function tap(el, fn) { if (typeof el === 'string') el = E(el); if (el) el.addEventListener('click', function (e) { fn(e, el); }); }
CM.tap = tap;

/* أيقونات خطية */
var P = {
  map: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  play: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.8 5.8 3.8 9s-1.2 6.2-3.8 9c-2.6-2.8-3.8-5.8-3.8-9S9.4 5.8 12 3z"/>',
  quran: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
  mosque: '<path d="M4 21V12M20 21V12M4 12a1.5 1.5 0 0 1 3 0v9M17 12a1.5 1.5 0 0 1 3 0"/><path d="M8 21v-6a4 4 0 0 1 8 0v6"/><path d="M7.5 12.5C7.5 9 12 8 12 4c0 4 4.5 5 4.5 8.5"/><path d="M3 21h18M12 2.5v1.5"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/><circle cx="12" cy="12" r="6.5"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M4 10h11"/><path d="M15 8l3 3v6a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  brush: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8l-.4-.9c-.5-1 .2-2.3 1.4-2.3H17a4 4 0 0 0 4-4c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
  road: '<path d="M8 3L4.5 21M16 3l3.5 18"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  book: '<path d="M12 6c-1.6-1.3-4-2-7-2v14c3 0 5.4.7 7 2 1.6-1.3 4-2 7-2V4c-3 0-5.4.7-7 2zM12 6v14"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/>',
  rain: '<path d="M7 15h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 6.5 4.3 4.3 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
  storm: '<path d="M7 15h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 6.5 4.3 4.3 0 0 0 7 15z"/><path d="M12.5 15l-2 3.5h3l-2 3.5"/>',
  fog: '<path d="M4 9h16M3 13h18M5 17h14"/>',
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  next: '<path d="M6 6v12l9-6zM18 6v12"/>',
  prev: '<path d="M18 6v12L9 12zM6 6v12"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  playf: '<path d="M7 4.5v15l12.5-7.5z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  car: '<path d="M5 16V11l2-5h10l2 5v5M4 16h16v3H4zM7 19v1.5M17 19v1.5M3 11h18"/><circle cx="7.5" cy="13.5" r=".8"/><circle cx="16.5" cy="13.5" r=".8"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  hands: '<path d="M7 21v-4.5L4.5 12a1.6 1.6 0 0 1 2.7-1.6L9 13V5.5a1.5 1.5 0 0 1 3 0V12M17 21v-4.5l2.5-4.5a1.6 1.6 0 0 0-2.7-1.6L15 13V5.5a1.5 1.5 0 0 0-3 0"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/>',
  speaker: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M3.5 10.5h6.3M14.2 10.5h6.3M12 14.2V21"/>',
  coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  food: '<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 0-4 2.5-4 7h4"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  more: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>'
};
CM.ic = function (name, size, sw, extra) {
  return '<svg class="cm-ic" width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.7) +
    '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '>' + (P[name] || '') + '</svg>';
};

/* ---------------------------------------------------------------- مسرح يتكيّف مع حجم الشاشة */
var fits = [];
/* opt.full: الثيم يرسم خلفيته تحت أزرار Android Auto ويبعد محتواه عنها بنفسه (--L و --R و CM.L و CM.R) */
CM.stage = function (el, baseH, minW, opt) {
  fits.push({ el: el, baseH: baseH || 900, minW: minW || 1200, full: !!(opt && opt.full), minS: (opt && opt.minS) || (opt && opt.full ? MIN_S : 0.62) });
  fitAll();
};
/* أصغر تكبير مسموح: تحته الكلام يصير صغير ما ينقرا في شاشات السيارة الصغيرة، فنكبّر ونخفي الزايد */
var MIN_S = 0.72;
CM.inset = { l: 0, t: 0, r: 0, b: 0 };
CM.L = 0; CM.R = 0; CM.T = 0; CM.B = 0;
window.cmInset = function () {
  var a = window.CM_IN || [0, 0, 0, 0], d = window.devicePixelRatio || 1;
  CM.inset = { l: a[0] / d, t: a[1] / d, r: a[2] / d, b: a[3] / d };
  var de = document.documentElement.style;
  de.setProperty('--cm-il', CM.inset.l + 'px'); de.setProperty('--cm-ir', CM.inset.r + 'px');
  fitAll();
};
function fitOne(f) {
  var vw = Math.max(1, window.innerWidth), vh = Math.max(1, window.innerHeight), I0 = CM.inset;
  /* الثيمات اللي ما ترسم تحت الأزرار: نبعد عن الجوانب بس (أزرار Android Auto فوق/تحت تختفي لحالها، وما نضيّع لها شريط فاضي) */
  var I = f.full ? I0 : { l: I0.l, r: I0.r, t: 0, b: 0 };
  var aw = Math.max(1, vw - I.l - I.r), ah = Math.max(1, vh - I.t - I.b);
  var s = ah / f.baseH, W = aw / s, H = f.baseH;
  if (W < f.minW) { s = aw / f.minW; W = f.minW; H = ah / s; }
  if (s < f.minS) { s = f.minS; W = aw / s; H = ah / s; }
  var r = { W: W, H: H, s: s, L: 0, R: 0, T: 0, B: 0 };
  if (f.full) {
    r.L = I.l / s; r.R = I.r / s; r.T = I.t / s; r.B = I.b / s; r.W = vw / s; r.H = vh / s;
    f.el.style.width = r.W + 'px'; f.el.style.height = r.H + 'px';
    f.el.style.transform = 'scale(' + s + ')';
    f.el.style.setProperty('--L', r.L + 'px'); f.el.style.setProperty('--R', r.R + 'px');
    f.el.style.setProperty('--T', r.T + 'px'); f.el.style.setProperty('--B', r.B + 'px');
  } else {
    f.el.style.width = W + 'px'; f.el.style.height = H + 'px';
    f.el.style.transform = (I.l ? 'translate(' + I.l + 'px,0) ' : '') + 'scale(' + s + ')';
  }
  return r;
}
function fitAll() {
  var r = null;
  fits.forEach(function (f, i) { var x = fitOne(f); if (i === 0) r = x; });
  if (r) {
    CM.W = r.W; CM.H = r.H; CM.scale = r.s; CM.L = r.L; CM.R = r.R; CM.T = r.T; CM.B = r.B;
    var b = document.body.classList, aw = r.W - r.L - r.R, ah = r.H - r.T - r.B;
    b.toggle('compact', aw < 1440); b.toggle('narrow', aw < 1280); b.toggle('tall', ah > 960);
    b.toggle('small', ah < 820); b.toggle('tiny', aw < 1180);
    emit('fit', r);
  }
}
window.addEventListener('resize', fitAll);

/* ---------------------------------------------------------------- الشريط السفلي في الشاشات الصغيرة
   لو الأزرار ما تكفي، نخفي الأقل استخداماً ونحطها في «المزيد» */
var HIDE_ORDER = ['المتصفح', 'الطريق', 'عكس الجوال', 'الأذكار', 'الإعدادات', 'يوتيوب', 'الصلاة', 'القرآن', 'الخرائط', 'سند'];
CM.moreItems = [];
CM.fitDock = function (box, defs, attr) {
  if (!box) return;
  function run() {
    var btns = [].slice.call(box.querySelectorAll('[' + attr + ']')), more = box.querySelector('.cm-more');
    if (!btns.length) return;
    btns.forEach(function (b) { b.style.display = ''; });
    if (more) more.style.display = 'none';
    var maxW = (CM.W || 1600) - (CM.L || 0) - (CM.R || 0) - 48;
    var over = function () { return box.scrollWidth > box.clientWidth + 1 || box.offsetWidth > maxW; };
    CM.moreItems = [];
    if (!over()) return;
    if (!more) {
      more = document.createElement('button');
      more.className = (btns[0].className || '').replace(/\b(hot|live|on)\b/g, '') + ' cm-more';
      var lab = btns[0].querySelector('span') ? '<span>المزيد</span>' : '';
      more.innerHTML = CM.ic('more', 27) + lab;
      box.appendChild(more);
      tap(more, function () { CM.open('more'); });
    }
    more.style.display = '';
    var hidden = [];
    for (var k = 0; k < HIDE_ORDER.length && over(); k++) {
      for (var i = 0; i < defs.length; i++) {
        if (defs[i][1] === HIDE_ORDER[k] && btns[i] && btns[i].style.display !== 'none') { btns[i].style.display = 'none'; hidden.push(i); }
      }
    }
    for (var j = btns.length - 1; j >= 0 && over(); j--) if (btns[j].style.display !== 'none') { btns[j].style.display = 'none'; hidden.push(j); }
    hidden.sort(function (a, b) { return a - b; });
    CM.moreItems = hidden.map(function (i) { return defs[i]; });
  }
  run();
  CM.on('fit', run);
  setTimeout(run, 300);
};

/* ---------------------------------------------------------------- بيانات السيارة */
CM.D = {};
function val(k) { var o = CM.D[k]; return (o && o.st === 1 && o.v !== null && o.v !== undefined) ? o.v : null; }
CM.val = val;
CM.car = function () {
  var f = val('fuel'), b = val('battery'), r = val('range'), s = val('speed'), o = val('odo');
  return {
    fuel: f === null ? null : Math.round(f), battery: b === null ? null : Math.round(b),
    range: r === null ? null : Math.round(r / 1000), speed: s === null ? null : Math.round(s * 3.6),
    odo: o === null ? null : Math.round(o > 2000000 ? o / 1000 : o), low: val('low'),
    make: val('make'), model: val('modelName'), year: val('year'), supported: CM.D.supported,
    needPerm: CM.D.supported !== false && (CM.D.permFuel === false || CM.D.permSpeed === false || CM.D.permMileage === false)
  };
};
window.onCarData = function (d) { CM.D = d || {}; emit('car', CM.car()); };
function loadCar() {
  if (N) { try { CM.D = JSON.parse(N.carData(T) || '{}'); } catch (e) { CM.D = {}; } }
  else CM.D = { demo: true, supported: true, permFuel: true, permSpeed: true, permMileage: true, ts: Date.now(),
    fuel: { v: 68, st: 1 }, battery: { v: 82, st: 1 }, range: { v: 742000, st: 1 }, low: { v: false, st: 1 }, speed: { v: 0, st: 1 },
    odo: { v: 18450, st: 1 }, make: { v: '', st: 1 }, modelName: { v: '', st: 1 }, year: { v: 2026, st: 1 } };
}

/* ---------------------------------------------------------------- الأسماء */
CM.userName = function () { return String(pref('user_name', '')).trim(); };
CM.carName = function () {
  var n = String(pref('car_name', '')).trim();
  if (n) return n;
  var c = CM.car();
  if (c.make || c.model) return [c.make, c.model].filter(Boolean).join(' ');
  return 'سيارتي';
};
CM.carModel = function () { var c = CM.car(); return [c.make, c.model].filter(Boolean).join(' '); };
CM.greet = function (withName) {
  var h = new Date().getHours(), g = h < 4 ? 'ليلة سعيدة' : h < 12 ? 'صباح الخير' : h < 17 ? 'يومك سعيد' : 'مساء الخير';
  var u = CM.userName();
  return (withName !== false && u) ? g + ' يا ' + u : g;
};

/* ---------------------------------------------------------------- الوقت والتاريخ */
CM.time = function (d) {
  d = d || new Date();
  var h = d.getHours(), h12 = pref('tfmt', '12') === '12';
  var hh = h12 ? (h % 12 === 0 ? 12 : h % 12) : h;
  return { hh: h12 ? String(hh) : two(hh), mm: two(d.getMinutes()), h12: h12, ap: h < 12 ? 'ص' : 'م', apLong: h < 12 ? 'صباحاً' : 'مساءً', h: h };
};
CM.hm = function (d, force) { var t = CM.time(d); return CM.n(t.hh + ':' + t.mm, force) + (t.h12 ? ' ' + t.ap : ''); };
function loc(d, cal, o, force) {
  var nu = (force === true || (force !== false && pref('nums', 'latn') === 'arab')) ? 'arab' : 'latn';
  try { return d.toLocaleDateString('ar-SA-u-ca-' + cal + '-nu-' + nu, o); } catch (e) { return ''; }
}
CM.gDate = function (d, force, withYear) { var o = { weekday: 'long', day: 'numeric', month: 'long' }; if (withYear) o.year = 'numeric'; return loc(d || new Date(), 'gregory', o, force); };
CM.hDate = function (d, force) { return loc(d || new Date(), 'islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }, force); };
CM.hMonth = function (d) { try { return +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric' }).format(d || new Date()); } catch (e) { return 0; } };
CM.day = function (d) { return loc(d || new Date(), 'gregory', { weekday: 'long' }, false); };

/* ---------------------------------------------------------------- الموقع */
var CITIES = [['الرياض', 24.7136, 46.6753], ['جدة', 21.4858, 39.1925], ['مكة المكرمة', 21.3891, 39.8579], ['المدينة المنورة', 24.4672, 39.6111],
  ['الدمام', 26.4207, 50.0888], ['الخبر', 26.2172, 50.1971], ['الطائف', 21.2703, 40.4158], ['أبها', 18.2164, 42.5053], ['خميس مشيط', 18.3, 42.7333],
  ['تبوك', 28.3835, 36.5662], ['بريدة', 26.3592, 43.9818], ['عنيزة', 26.0844, 43.9935], ['حائل', 27.5114, 41.7208], ['جازان', 16.8892, 42.5511],
  ['نجران', 17.4924, 44.1277], ['الأحساء', 25.3833, 49.5833], ['الجبيل', 27.0046, 49.6460], ['ينبع', 24.0895, 38.0618], ['الباحة', 20.0129, 41.4677],
  ['عرعر', 30.9753, 41.0381], ['سكاكا', 29.9697, 40.2064], ['حفر الباطن', 28.4328, 45.9708], ['القريات', 31.3318, 37.3428], ['الخرج', 24.1556, 47.3120]];
CM.CITIES = CITIES;
CM.loc = function () {
  if (pref('loc_mode', 'auto') === 'auto') {
    var j = call('location');
    if (j) { try { var o = JSON.parse(j); if (o && typeof o.lat === 'number') return { lat: o.lat, lon: o.lon, name: o.name || 'موقعك الحالي', src: 'gps' }; } catch (e) {} }
  }
  var name = pref('city', 'الرياض'), c = CITIES[0];
  CITIES.forEach(function (x) { if (x[0] === name) c = x; });
  return { lat: c[1], lon: c[2], name: c[0], src: 'city' };
};
window.onLoc = function () { recompute(true); loadWx(true); };

/* ---------------------------------------------------------------- مواقيت الصلاة (أم القرى) */
var DEG = Math.PI / 180;
function dsin(d) { return Math.sin(d * DEG); } function dcos(d) { return Math.cos(d * DEG); } function dtan(d) { return Math.tan(d * DEG); }
function dasin(x) { return Math.asin(x) / DEG; } function dacos(x) { return Math.acos(Math.max(-1, Math.min(1, x))) / DEG; }
function datan2(y, x) { return Math.atan2(y, x) / DEG; } function dacot(x) { return Math.atan(1 / x) / DEG; }
function fix(a, b) { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; }
function julian(y, m, d) { if (m <= 2) { y -= 1; m += 12; } var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5; }
function sunPos(jd) {
  var D = jd - 2451545, g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360),
    L = fix(q + 1.915 * dsin(g) + 0.02 * dsin(2 * g), 360), e = 23.439 - 0.00000036 * D,
    RA = fix(datan2(dcos(e) * dsin(L), dcos(L)) / 15, 24);
  return { decl: dasin(dsin(e) * dsin(L)), eqt: q / 15 - RA };
}
var PN = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
CM.PN = PN;
CM.prayers = function (date, L) {
  L = L || CM.loc();
  var lat = L.lat, lng = L.lon, y = date.getFullYear(), mo = date.getMonth(), d = date.getDate();
  var base = new Date(y, mo, d, 0, 0, 0).getTime(), tz = -new Date(y, mo, d, 12).getTimezoneOffset() / 60;
  var jd = julian(y, mo + 1, d) - lng / (15 * 24);
  function mid(t) { return fix(12 - sunPos(jd + t).eqt, 24); }
  function ang(a, t, ccw) { var dc = sunPos(jd + t).decl, v = dacos((-dsin(a) - dsin(dc) * dsin(lat)) / (dcos(dc) * dcos(lat))) / 15; return mid(t) + (ccw ? -v : v); }
  function asr(f, t) { var dc = sunPos(jd + t).decl; return ang(-dacot(f + dtan(Math.abs(lat - dc))), t); }
  var t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18 };
  for (var i = 0; i < 2; i++) t = { fajr: ang(18.5, t.fajr / 24, true), sunrise: ang(0.833, t.sunrise / 24, true), dhuhr: mid(t.dhuhr / 24), asr: asr(1, t.asr / 24), maghrib: ang(0.833, t.maghrib / 24) };
  for (var k in t) t[k] += tz - lng / 15;
  t.isha = t.maghrib + (CM.hMonth(date) === 9 ? 2 : 1.5);
  var fri = date.getDay() === 5;
  return ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].map(function (k) {
    return { k: k, n: (k === 'dhuhr' && fri) ? 'الجمعة' : PN[k], t: new Date(base + Math.round(t[k] * 60) * 60000) };
  });
};
CM.pt = []; CM.ptTomorrow = []; var ptDay = '', ptLoc = '';
function recompute(force) {
  var now = new Date(), L = CM.loc(), key = now.toDateString(), lk = L.lat.toFixed(2) + ',' + L.lon.toFixed(2);
  if (!force && key === ptDay && lk === ptLoc) return;
  ptDay = key; ptLoc = lk; CM.place = L;
  CM.pt = CM.prayers(now, L);
  CM.ptTomorrow = CM.prayers(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1), L);
  var send = CM.pt.concat([CM.ptTomorrow[0]]).filter(function (p) { return p.k !== 'sunrise'; }).map(function (p) { return { k: p.k, n: p.n, t: p.t.getTime() }; });
  call('setPrayers', JSON.stringify({ list: send, place: L.name, qibla: Math.round(CM.qibla(L)) }));
  emit('prayers');
}
CM.next = function () {
  var now = Date.now(), list = CM.pt.concat([CM.ptTomorrow[0]]);
  for (var i = 0; i < list.length; i++) { var p = list[i]; if (p && p.k !== 'sunrise' && p.t.getTime() > now) return { k: p.k, n: p.n, t: p.t, min: Math.ceil((p.t.getTime() - now) / 60000) }; }
  return null;
};
CM.current = function () { // الصلاة اللي دخل وقتها قبل أقل من ٢٠ دقيقة
  var now = Date.now(), r = null;
  CM.pt.forEach(function (p) { if (p.k !== 'sunrise' && now >= p.t.getTime() && now - p.t.getTime() < 20 * 60000) r = p; });
  return r;
};
CM.inText = function (min, force) {
  if (min <= 0) return 'الآن';
  if (min < 60) return 'بعد ' + CM.n(min, force) + ' د';
  var h = Math.floor(min / 60), m = min % 60;
  return 'بعد ' + CM.n(h, force) + ' س' + (m ? ' و' + CM.n(m, force) + ' د' : '');
};
/* مرحلة اليوم للسماء: night / dawn / day / dusk */
CM.phase = function () {
  if (!CM.pt.length) return 'day';
  var now = Date.now(), f = CM.pt[0].t.getTime(), sr = CM.pt[1].t.getTime(), mg = CM.pt[4].t.getTime(), is = CM.pt[5].t.getTime();
  if (now < f || now >= is) return 'night';
  if (now < sr + 25 * 60000) return 'dawn';
  if (now < mg - 50 * 60000) return 'day';
  return 'dusk';
};

/* ---------------------------------------------------------------- القبلة */
CM.qibla = function (L) {
  L = L || CM.loc();
  var p1 = L.lat * DEG, p2 = 21.4225 * DEG, dl = (39.8262 - L.lon) * DEG;
  return fix(Math.atan2(Math.sin(dl), Math.cos(p1) * Math.tan(p2) - Math.sin(p1) * Math.cos(dl)) / DEG, 360);
};
CM.dirName = function (b) {
  var n = ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'];
  return n[Math.round(b / 45) % 8];
};
CM.kaabaKm = function (L) {
  L = L || CM.loc();
  var a = L.lat * DEG, b = 21.4225 * DEG, dl = (39.8262 - L.lon) * DEG, da = b - a;
  var h = Math.sin(da / 2) * Math.sin(da / 2) + Math.cos(a) * Math.cos(b) * Math.sin(dl / 2) * Math.sin(dl / 2);
  return Math.round(6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)));
};

/* ---------------------------------------------------------------- الطقس */
CM.wx = null;
var WX = [[0, 'صافٍ', 'sun'], [1, 'صافٍ غالباً', 'sun'], [2, 'غائم جزئياً', 'cloud'], [3, 'غائم', 'cloud'], [45, 'ضباب', 'fog'], [48, 'ضباب', 'fog'],
  [51, 'رذاذ', 'rain'], [61, 'مطر', 'rain'], [71, 'ثلج', 'cloud'], [80, 'زخات مطر', 'rain'], [95, 'عاصفة رعدية', 'storm']];
function wxInfo(code) { var r = WX[0]; WX.forEach(function (w) { if (code >= w[0]) r = w; }); return { txt: r[1], icon: r[2] }; }
function loadWx(force) {
  var L = CM.loc();
  var c = null; try { c = JSON.parse(pref('wx2', '')); } catch (e) {}
  if (c && !force && Date.now() - c.at < 30 * 60000 && Math.abs(c.lat - L.lat) < 0.2 && Math.abs(c.lon - L.lon) < 0.2) { setWx(c, L); return; }
  if (c) setWx(c, L);
  var u = 'https://api.open-meteo.com/v1/forecast?latitude=' + L.lat.toFixed(3) + '&longitude=' + L.lon.toFixed(3) +
    '&current=temperature_2m,weather_code,relative_humidity_2m,is_day&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto';
  try {
    fetch(u).then(function (r) { return r.json(); }).then(function (w) {
      if (!w || !w.current) return;
      var o = { at: Date.now(), lat: L.lat, lon: L.lon, t: Math.round(w.current.temperature_2m), code: w.current.weather_code, hum: w.current.relative_humidity_2m,
        day: w.current.is_day, hi: w.daily ? Math.round(w.daily.temperature_2m_max[0]) : null, lo: w.daily ? Math.round(w.daily.temperature_2m_min[0]) : null };
      setPref('wx2', JSON.stringify(o)); setWx(o, L);
    }).catch(function () {});
  } catch (e) {}
}
function setWx(o, L) { var i = wxInfo(o.code); CM.wx = { t: o.t, txt: i.txt, icon: (i.icon === 'sun' && o.day === 0) ? 'moon' : i.icon, hum: o.hum, hi: o.hi, lo: o.lo, city: L.name }; emit('wx', CM.wx); }
CM.loadWx = loadWx;

/* ---------------------------------------------------------------- إذاعات القرآن */
CM.radio = { list: [], st: { playing: false, buffering: false, id: '', name: '' } };
var DEMO_RADIOS = [{ id: '109082', name: 'إذاعة القرآن الكريم - السعودية', f: 1 }, { id: '63', name: 'ماهر المعيقلي', f: 1 }, { id: '33', name: 'عبدالرحمن السديس', f: 1 },
  { id: '18', name: 'سعود الشريم', f: 1 }, { id: '58', name: 'ياسر الدوسري', f: 1 }, { id: '79', name: 'مشاري العفاسي', f: 1 }, { id: '10904', name: 'المختصر في تفسير القرآن الكريم', f: 1 }];
function loadRadios() {
  var j = call('radioList');
  try { CM.radio.list = j ? JSON.parse(j) : DEMO_RADIOS; } catch (e) { CM.radio.list = DEMO_RADIOS; }
  var s = call('radioState'); if (s) { try { CM.radio.st = JSON.parse(s); } catch (e) {} }
  emit('radios');
}
window.onRadio = function (s) { if (typeof s === 'string') { try { s = JSON.parse(s); } catch (e) { return; } } CM.radio.st = s || CM.radio.st; emit('radio', CM.radio.st); };
window.onRadioList = function () { loadRadios(); };
CM.radioPlay = function (id) { if (N) call('radioPlay', String(id)); else { var r = CM.radio.list.filter(function (x) { return x.id == id; })[0] || CM.radio.list[0]; window.onRadio({ playing: true, buffering: false, id: r.id, name: r.name }); } };
CM.radioToggle = function () {
  if (N) { call('radioToggle'); return; }
  var s = CM.radio.st; if (!s.id) CM.radioPlay(CM.radio.list[0].id); else window.onRadio({ playing: !s.playing, buffering: false, id: s.id, name: s.name });
};
CM.radioNext = function () { if (N) call('radioSkip', 1); else { var l = CM.radio.list, i = 0; l.forEach(function (x, k) { if (x.id == CM.radio.st.id) i = k; }); CM.radioPlay(l[(i + 1) % l.length].id); } };
CM.radioPrev = function () { if (N) call('radioSkip', -1); else { var l = CM.radio.list, i = 0; l.forEach(function (x, k) { if (x.id == CM.radio.st.id) i = k; }); CM.radioPlay(l[(i - 1 + l.length) % l.length].id); } };
CM.radioName = function () { var s = CM.radio.st; return s.name || (CM.radio.list[0] ? CM.radio.list[0].name : 'إذاعة القرآن الكريم'); };

/* ---------------------------------------------------------------- الأدعية */
CM.DUA = {
  travel: { t: 'دعاء السفر', s: 'رواه مسلم',
    x: 'اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، ﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ﴾، ' +
      'اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، ' +
      'اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ.' },
  ret: { t: 'عند الرجوع', s: 'رواه مسلم', x: 'آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ.' },
  ride: { t: 'دعاء الركوب', s: 'رواه أبو داود والترمذي',
    x: 'بِسْمِ اللهِ، الْحَمْدُ لِلَّهِ، ﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ﴾، الْحَمْدُ لِلَّهِ، الْحَمْدُ لِلَّهِ، الْحَمْدُ لِلَّهِ، ' +
      'اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، سُبْحَانَكَ اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.' }
};

/* ---------------------------------------------------------------- إجراءات عامة */
CM.go = function (u) { location.href = u; };
CM.MAP = 'https://start.carmirror.app/map';
CM.useGoogle = function () { return pref('map_provider', 'google') !== 'sanad'; };
CM.map = function (q, mode) {
  /* الافتراضي: خرائط قوقل داخل سند، و«ابدأ/ودّني» تفتح خرائط قوقل في Android Auto */
  if (CM.useGoogle()) {
    if (mode === 'go' && q && N) { call('navigate', q); return; }
    if (mode === 'go' && q) { CM.go('https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q) + '&hl=ar'); return; }
    CM.go('https://www.google.com/maps' + (q ? '/search/' + encodeURIComponent(q) : '') + '?hl=ar');
    return;
  }
  CM.go(CM.MAP + (q ? '?q=' + encodeURIComponent(q) + (mode ? '&m=' + mode : '') : ''));
};
/* البحث عن مكان أو فئة يفتح خريطة سند داخل التطبيق (تشتغل دائماً)، ومنها تقدر تبدأ في خرائط قوقل */
CM.nav = function (q) { CM.map(q || ''); };
CM.gmaps = function (q) { if (N) call('navigate', q); };
CM.askNav = function () { CM.map(''); };
CM.ai = function () { if (N) call('aiListen'); else alert('سند يسمعك…'); };
CM.aiOpen = function () { if (N) call('aiOpen'); };
CM.aiAsk = function (q) { if (N) call('aiAsk', q); else alert('سند: ' + q); };
CM.mirror = function () { if (N) call('toggleMirror'); };
var readingIn = null;
CM.say = function (t) { if (N) { readingIn = openName || 'home'; call('speak', t); } };
/* لو طلعت من النافذة اللي بدأت منها القراءة، نوقف الصوت */
function stopReadingIf(next) { if (readingIn && readingIn !== next) { readingIn = null; if (N) call('speakStop'); } }
CM.youtube = function () { CM.go("https://m.youtube.com/"); };
CM.WEB = 'https://start.carmirror.app/web';
CM.web = function () { CM.go(CM.WEB); };
var askCb = {}, askN = 0;
CM.askText = function (hint, init, cb) {
  if (N && typeof N.askText === 'function') { var id = 'a' + (++askN); askCb[id] = cb; call('askText', hint, init || '', id); }
  else { var r = prompt(hint, init || ''); if (r !== null) cb(r); }
};
window.onAskText = function (id, text) { var f = askCb[id]; delete askCb[id]; if (f) f(text); };

/* ---------------------------------------------------------------- النوافذ */
var layer = null, openName = '', hdgTimer = null;
function ensureLayer() {
  if (layer) return layer;
  layer = document.createElement('div'); layer.id = 'cm-layer';
  layer.innerHTML = '<div id="cm-scrim"></div><div id="cm-stage"><div id="cm-sheet"></div></div>';
  document.body.appendChild(layer);
  CM.stage(E('cm-stage'), 900, 1200);
  tap('cm-scrim', function () { CM.close(); });
  return layer;
}
function head(title, sub, icon) {
  return '<div class="cm-h"><div class="cm-ht">' + (icon ? '<span class="cm-hi">' + CM.ic(icon, 30) + '</span>' : '') +
    '<div><h2>' + esc(title) + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></div>' +
    '<button class="cm-x" data-close>' + CM.ic('close', 26, 2) + '<span>إغلاق</span></button></div>';
}
CM.open = function (name, arg) {
  ensureLayer();
  stopReadingIf(name);
  if (openName === 'prayer' && name !== 'prayer') stopHeading();
  CM._same = (name === openName && layer.className === 'on');
  var s = E('cm-sheet'), keep = CM._same ? s.scrollTop : 0;
  openName = name;
  s.className = 'cm-' + name;
  s.innerHTML = (R[name] || R.settings)(arg);
  s.scrollTop = keep;
  [].forEach.call(s.querySelectorAll('[data-close]'), function (b) { tap(b, function () { CM.close(); }); });
  if (B[name]) B[name](s, arg);
  clearTimeout(closeT);
  layer.className = 'on';
  document.body.classList.add('cm-open');
};
var closeT = null;
CM.close = function () {
  if (!layer) return;
  stopHeading();
  stopReadingIf('');
  openName = '';
  document.body.classList.remove('cm-open');
  layer.className = 'on out';
  clearTimeout(closeT);
  closeT = setTimeout(function () { if (!openName) layer.className = ''; }, 170);
};
CM.isOpen = function () { return !!openName; };
function refreshOpen() { if (openName && openName !== 'settings') { var sc = E('cm-sheet').scrollTop; CM.open(openName); E('cm-sheet').scrollTop = sc; } }

var R = {}, B = {};

/* --- المزيد (الأزرار اللي ما وسعها الشريط) --- */
R.more = function () {
  return head('المزيد', '', 'more') + '<div class="cm-more-g">' + CM.moreItems.map(function (d, i) {
    return '<button data-mi="' + i + '">' + CM.ic(d[0], 34) + '<span>' + esc(d[1]) + '</span></button>';
  }).join('') + '</div>';
};
B.more = function (s) {
  [].forEach.call(s.querySelectorAll('[data-mi]'), function (b) {
    tap(b, function () { var d = CM.moreItems[+b.getAttribute('data-mi')]; CM.close(); if (d) setTimeout(d[2], 60); });
  });
};

/* --- الصلاة والقبلة --- */
R.prayer = function () {
  recompute(false);
  var nx = CM.next(), L = CM.place || CM.loc(), q = Math.round(CM.qibla(L));
  var rows = CM.pt.map(function (p) {
    var isN = nx && nx.k === p.k && p.t.toDateString() === nx.t.toDateString();
    return '<div class="cm-pr' + (isN ? ' on' : '') + (p.k === 'sunrise' ? ' sr' : '') + '"><b>' + p.n + '</b><span class="cm-pt">' + CM.hm(p.t) + '</span>' +
      (isN ? '<em>' + CM.inText(nx.min) + '</em>' : '') + '</div>';
  }).join('');
  if (nx && nx.t.getDate() !== new Date().getDate()) rows += '<div class="cm-pr on"><b>' + nx.n + ' (غداً)</b><span class="cm-pt">' + CM.hm(nx.t) + '</span><em>' + CM.inText(nx.min) + '</em></div>';
  var al = pref('adhan', 'notice');
  return head('الصلاة والقبلة', esc(L.name) + ' · ' + CM.hDate() + ' · أم القرى', 'mosque') +
    '<div class="cm-pgrid"><div class="cm-plist">' + rows + '</div>' +
    '<div class="cm-qcard"><div class="cm-dial" id="cmDial">' + dialSvg(q) + '</div>' +
    '<div class="cm-qtxt"><b>القبلة ' + CM.n(q) + '°</b><span>باتجاه ' + CM.dirName(q) + ' · ' + CM.n(CM.kaabaKm(L).toLocaleString('en-US')) + ' كم عن الكعبة</span>' +
    '<span id="cmHdg" class="cm-mut">السهم الذهبي يشير للقبلة بالنسبة للشمال (N)</span></div></div></div>' +
    '<div class="cm-row">' +
    '<button class="cm-btn pri" id="cmMosque">' + CM.ic('map', 22) + 'أقرب مسجد</button>' +
    '<button class="cm-btn" id="cmDua">' + CM.ic('hands', 22) + 'الأذكار</button>' +
    '<button class="cm-btn" id="cmAdhan">' + CM.ic('speaker', 22) + 'تنبيه الصلاة: ' + ({ off: 'مطفي', notice: 'إشعار', voice: 'إشعار + صوت' }[al] || 'إشعار') + '</button>' +
    '<button class="cm-btn" id="cmLoc">' + CM.ic('route', 22) + (L.src === 'gps' ? 'الموقع: تلقائي' : 'المدينة: ' + esc(L.name)) + '</button></div>';
};
function dialSvg(q) {
  var t = '';
  for (var i = 0; i < 72; i++) { var a = i * 5, L = i % 18 === 0 ? 14 : i % 2 === 0 ? 8 : 4; t += '<line x1="100" y1="' + (8) + '" x2="100" y2="' + (8 + L) + '" transform="rotate(' + a + ' 100 100)" stroke="currentColor" stroke-opacity="' + (i % 18 === 0 ? .9 : .35) + '" stroke-width="' + (i % 18 === 0 ? 2.4 : 1.2) + '"/>'; }
  var lab = [['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(function (x) { var r = 70, a = x[1] * DEG; return '<text x="' + (100 + r * Math.sin(a)).toFixed(1) + '" y="' + (100 - r * Math.cos(a) + 6).toFixed(1) + '" text-anchor="middle" font-size="17" font-weight="600" fill="currentColor" ' + (x[0] === 'N' ? 'class="cm-north"' : 'opacity=".55"') + '>' + x[0] + '</text>'; }).join('');
  return '<svg viewBox="0 0 200 200" width="100%" height="100%"><g id="cmRose">' +
    '<circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="2"/>' + t + lab +
    '<g transform="rotate(' + q + ' 100 100)"><path d="M100 30 L110 100 L100 92 L90 100 Z" class="cm-needle"/><rect x="92" y="14" width="16" height="16" rx="3" class="cm-kaaba"/><rect x="92" y="18.5" width="16" height="3" class="cm-kband"/></g>' +
    '<circle cx="100" cy="100" r="6" fill="currentColor"/></g>' +
    '<path d="M100 2 l7 11 h-14z" class="cm-ahead"/></svg>';
}
function stopHeading() { if (hdgTimer) { clearInterval(hdgTimer); hdgTimer = null; call('headingStop'); } }
B.prayer = function () {
  tap('cmMosque', function () { CM.close(); CM.nav('مسجد'); });
  tap('cmDua', function () { CM.open('athkar'); });
  tap('cmAdhan', function () { var o = ['off', 'notice', 'voice'], c = pref('adhan', 'notice'); setPref('adhan', o[(o.indexOf(c) + 1) % 3]); CM.open('prayer'); });
  tap('cmLoc', function () { CM.open('settings', 'loc'); });
  if (!N) return;
  call('headingStart');
  var q = CM.qibla(CM.place);
  hdgTimer = setInterval(function () {
    var j = call('heading'), h = null; try { h = j ? JSON.parse(j) : null; } catch (e) {}
    var rose = E('cmRose'), lab = E('cmHdg'); if (!rose) return;
    if (h && typeof h.deg === 'number') {
      rose.setAttribute('transform', 'rotate(' + (-h.deg).toFixed(1) + ' 100 100)');
      var rel = Math.round(fix(q - h.deg, 360)), side = rel < 8 || rel > 352 ? 'أمامك مباشرة' : rel < 180 ? 'على يمينك ' + CM.n(rel) + '°' : 'على يسارك ' + CM.n(360 - rel) + '°';
      lab.textContent = 'القبلة ' + side + (h.src === 'gps' ? ' (حسب اتجاه السير)' : ' (حسب بوصلة الجوال — تقريبي)');
    }
  }, 300);
};

/* --- الدعاء --- */
R.dua = function (k) {
  k = CM.DUA[k] ? k : 'travel';
  var d = CM.DUA[k], tabs = ['travel', 'ride', 'ret'].map(function (x) { return '<button class="cm-tab' + (x === k ? ' on' : '') + '" data-dua="' + x + '">' + CM.DUA[x].t + '</button>'; }).join('');
  var auto = pref('travel_auto', '0') === '1';
  return head('أذكار الطريق', 'من حصن المسلم', 'hands') +
    '<div class="cm-tabs"><button class="cm-tab" data-ath="1">‹ كل الأذكار</button>' + tabs + '</div>' +
    '<div class="cm-duatxt">' + esc(d.x) + '</div><p class="cm-mut cm-src">' + d.s + (k === 'ret' ? ' — يقولها مع دعاء السفر عند الرجوع' : '') + '</p>' +
    '<div class="cm-row"><button class="cm-btn pri" id="cmRead">' + CM.ic('speaker', 22) + 'اقرأه لي بصوت</button>' +
    '<button class="cm-btn" id="cmAuto">' + CM.ic('route', 22) + 'قراءة تلقائية عند بدء السفر: ' + (auto ? 'شغّالة' : 'مطفية') + '</button></div>';
};
B.dua = function (s, k) {
  [].forEach.call(s.querySelectorAll('[data-dua]'), function (b) { tap(b, function () { CM.open('dua', b.getAttribute('data-dua')); }); });
  [].forEach.call(s.querySelectorAll('[data-ath]'), function (b) { tap(b, function () { CM.open('athkar'); }); });
  tap('cmRead', function () { var d = CM.DUA[CM.DUA[k] ? k : 'travel']; CM.say(d.x); });
  tap('cmAuto', function () { setPref('travel_auto', pref('travel_auto', '0') === '1' ? '0' : '1'); CM.open('dua', k); });
};

/* --- الأذكار (حصن المسلم) --- */
var AT = {
  am: { t: 'أذكار الصباح', l: [
    ['أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. رب أسألك خير ما في هذا اليوم وخير ما بعده، وأعوذ بك من شر ما في هذا اليوم وشر ما بعده، رب أعوذ بك من الكسل وسوء الكبر، رب أعوذ بك من عذاب في النار وعذاب في القبر', 1],
    ['اللهم بك أصبحنا، وبك أمسينا، وبك نحيا، وبك نموت، وإليك النشور', 1],
    ['اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي، وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت', 1, 'سيد الاستغفار'],
    ['آية الكرسي', 1, 'اقرأها من حفظك', 1],
    ['قل هو الله أحد، وقل أعوذ برب الفلق، وقل أعوذ برب الناس', 3, 'المعوذات', 1],
    ['بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم', 3],
    ['رضيت بالله ربا، وبالإسلام دينا، وبمحمد صلى الله عليه وسلم نبيا', 3],
    ['اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت', 3],
    ['حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم', 7],
    ['يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله، ولا تكلني إلى نفسي طرفة عين', 1],
    ['سبحان الله وبحمده، عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته', 3],
    ['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير', 10],
    ['سبحان الله وبحمده', 100]] },
  pm: { t: 'أذكار المساء', l: [
    ['أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. رب أسألك خير ما في هذه الليلة وخير ما بعدها، وأعوذ بك من شر ما في هذه الليلة وشر ما بعدها، رب أعوذ بك من الكسل وسوء الكبر، رب أعوذ بك من عذاب في النار وعذاب في القبر', 1],
    ['اللهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير', 1],
    ['اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي، وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت', 1, 'سيد الاستغفار'],
    ['آية الكرسي', 1, 'اقرأها من حفظك', 1],
    ['قل هو الله أحد، وقل أعوذ برب الفلق، وقل أعوذ برب الناس', 3, 'المعوذات', 1],
    ['أعوذ بكلمات الله التامات من شر ما خلق', 3],
    ['بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم', 3],
    ['رضيت بالله ربا، وبالإسلام دينا، وبمحمد صلى الله عليه وسلم نبيا', 3],
    ['حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم', 7],
    ['يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله، ولا تكلني إلى نفسي طرفة عين', 1],
    ['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير', 10],
    ['سبحان الله وبحمده', 100]] },
  sal: { t: 'بعد الصلاة', l: [
    ['أستغفر الله', 3],
    ['اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام', 1],
    ['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، اللهم لا مانع لما أعطيت، ولا معطي لما منعت، ولا ينفع ذا الجد منك الجد', 1],
    ['سبحان الله', 33], ['الحمد لله', 33], ['الله أكبر', 33],
    ['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير', 1, 'تمام المئة'],
    ['آية الكرسي', 1, 'اقرأها من حفظك', 1]] },
  gen: { t: 'أذكار عامة', l: [
    ['سبحان الله وبحمده، سبحان الله العظيم', 10],
    ['لا حول ولا قوة إلا بالله', 10],
    ['سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر', 10],
    ['أستغفر الله وأتوب إليه', 100],
    ['اللهم صل وسلم على نبينا محمد', 10],
    ['لا إله إلا أنت سبحانك إني كنت من الظالمين', 3]] }
};
CM.ATHKAR = AT;
var atCount = {}, atDay = '';
function atDefault() {
  var h = new Date().getHours(), pt = CM.pt || [], t = {};
  pt.forEach(function (p) { t[p.k] = p.t.getHours() + p.t.getMinutes() / 60; });
  var hr = h + new Date().getMinutes() / 60;
  if (t.fajr != null && hr >= t.fajr && hr < (t.dhuhr || 12)) return 'am';
  if (t.asr != null && hr >= t.asr && hr < 24) return 'pm';
  return 'gen';
}
R.athkar = function (k) {
  var day = new Date().toDateString(); if (day !== atDay) { atDay = day; atCount = {}; }
  k = AT[k] ? k : atDefault();
  var tabs = ['am', 'pm', 'sal', 'gen'].map(function (x) { return '<button class="cm-tab' + (x === k ? ' on' : '') + '" data-at="' + x + '">' + AT[x].t + '</button>'; }).join('') +
    '<button class="cm-tab" data-road="1">أذكار الطريق والسفر</button>';
  var rows = AT[k].l.map(function (a, i) {
    var id = k + i, left = atCount[id] == null ? a[1] : atCount[id];
    return '<button class="cm-ath' + (left === 0 ? ' done' : '') + '" data-ai="' + i + '">' +
      '<span class="cm-atx">' + (a[2] && a[3] ? '<b>' + esc(a[0]) + '</b> — ' + esc(a[2]) : esc(a[0]) + (a[2] ? ' <em>(' + esc(a[2]) + ')</em>' : '')) + '</span>' +
      '<span class="cm-atn">' + (left === 0 ? '✓' : CM.n(left)) + '</span></button>';
  }).join('');
  return head('الأذكار', 'من حصن المسلم · اضغط على الذكر يعدّ لك', 'hands') +
    '<div class="cm-tabs">' + tabs + '</div><div class="cm-athl">' + rows + '</div>' +
    '<div class="cm-row"><button class="cm-btn pri" id="cmAtRead" data-k="' + k + '">' + CM.ic('speaker', 22) + 'اقرأها لي بصوت سند</button>' +
    '<button class="cm-btn" id="cmAtReset">' + CM.ic('route', 22) + 'تصفير العدّاد</button></div>';
};
B.athkar = function (s, k) {
  k = AT[k] ? k : atDefault();
  [].forEach.call(s.querySelectorAll('[data-at]'), function (b) { tap(b, function () { CM.open('athkar', b.getAttribute('data-at')); E('cm-sheet').scrollTop = 0; }); });
  [].forEach.call(s.querySelectorAll('[data-road]'), function (b) { tap(b, function () { CM.open('dua', 'travel'); }); });
  [].forEach.call(s.querySelectorAll('[data-ai]'), function (b) {
    tap(b, function () {
      var i = +b.getAttribute('data-ai'), id = k + i, a = AT[k].l[i], left = atCount[id] == null ? a[1] : atCount[id];
      if (left > 0) left--; atCount[id] = left;
      b.querySelector('.cm-atn').textContent = left === 0 ? '✓' : CM.n(left);
      if (left === 0) b.classList.add('done');
    });
  });
  tap('cmAtRead', function () {
    var t = AT[k].l.filter(function (a) { return !a[3]; }).map(function (a) { return a[0] + (a[1] > 1 && a[1] <= 10 ? ' (' + a[1] + ' مرات)' : a[1] > 10 ? ' (' + a[1] + ' مرة)' : ''); }).join('. ');
    CM.say(t);
  });
  tap('cmAtReset', function () { Object.keys(atCount).forEach(function (x) { if (x.indexOf(k) === 0) delete atCount[x]; }); CM.open('athkar', k); });
};
CM.athkar = function (k) { CM.open('athkar', k); };

/* --- الإذاعات --- */
R.radio = function () {
  if (!CM.radio.list.length) loadRadios();
  var st = CM.radio.st, feat = CM.radio.list.filter(function (r) { return r.f; }), rest = CM.radio.list.filter(function (r) { return !r.f; });
  function card(r) { var on = st.id == r.id; return '<button class="cm-rc' + (on ? ' on' : '') + '" data-r="' + esc(r.id) + '">' + (on && st.playing ? '<i class="cm-eq"><b></b><b></b><b></b></i>' : CM.ic('quran', 22)) + '<span>' + esc(r.name) + '</span></button>'; }
  return head('إذاعات القرآن الكريم', 'بث مباشر · ' + CM.n(CM.radio.list.length) + ' إذاعة', 'quran') +
    '<div class="cm-now"><div class="cm-nowart">' + CM.ic('quran', 46, 1.4) + '</div><div class="cm-nowt"><span class="cm-mut">' + (st.buffering ? 'يتحمّل…' : st.playing ? 'يُبث الآن' : st.error ? 'تعذّر التشغيل — جرّب إذاعة ثانية' : 'متوقف') + '</span><b>' + esc(CM.radioName()) + '</b></div>' +
    '<div class="cm-ctl"><button class="cm-cb" id="cmRPrev">' + CM.ic('prev', 26) + '</button><button class="cm-cb big" id="cmRTog">' + CM.ic(st.playing ? 'pause' : 'playf', 30, 2.2) + '</button><button class="cm-cb" id="cmRNext">' + CM.ic('next', 26) + '</button></div></div>' +
    '<div class="cm-row"><button class="cm-btn pri" id="cmKh">' + CM.ic('quran', 22) + 'ختمة الطريق — كمّل من وين وقفت</button></div>' +
    '<div class="cm-row"><button class="cm-btn" id="cmMs">' + CM.ic('book', 22) + '📖 المصحف — اقرأ والسيارة واقفة</button></div>' +
    '<p class="cm-mut cm-hint">' + CM.ic('wheel', 18) + ' أزرار الدركسون: التالي والسابق تغيّر الإذاعة، والتشغيل يوقف ويكمّل، وضغطتين سريعتين تفتح سند.</p>' +
    '<div class="cm-sec">مختارة</div><div class="cm-rgrid">' + feat.map(card).join('') + '</div>' +
    (rest.length ? '<div class="cm-sec">كل القرّاء والإذاعات</div><div class="cm-rgrid">' + rest.map(card).join('') + '</div>' : '');
};
B.radio = function (s) {
  [].forEach.call(s.querySelectorAll('[data-r]'), function (b) { tap(b, function () { CM.radioPlay(b.getAttribute('data-r')); }); });
  tap('cmRTog', function () { CM.radioToggle(); });
  tap('cmMs', function () { CM.go('https://start.carmirror.app/mushaf'); });
  tap('cmKh', function () { CM.open('khatma'); });
  tap('cmRNext', function () { CM.radioNext(); });
  tap('cmRPrev', function () { CM.radioPrev(); });
};

/* --- السيارة --- */
R.car = function () {
  var c = CM.car();
  function cell(t, v, u, sub, pct) {
    return '<div class="cm-cc"><span class="cm-mut">' + t + '</span><b>' + (v === null ? '--' : CM.n(v)) + (v === null ? '' : '<small>' + u + '</small>') + '</b>' +
      (pct !== undefined ? '<div class="cm-bar"><i style="width:' + (v === null ? 0 : Math.max(0, Math.min(100, v))) + '%"></i></div>' : '') + '<span class="cm-mut">' + (sub || '') + '</span></div>';
  }
  var note = c.supported === false ? 'السيارة ما ترسل بياناتها عبر Android Auto' : c.low === true ? 'الطاقة منخفضة — عبّي أو اشحن قريباً' : c.low === false ? 'مستوى الطاقة جيد' : '';
  return head(CM.carName(), esc(CM.carModel() || 'بيانات السيارة') + (c.year ? ' · ' + CM.n(c.year) : ''), 'car') +
    (c.needPerm ? '<div class="cm-row"><button class="cm-btn pri" id="cmPerm">السماح بقراءة بيانات السيارة</button></div>' : '') +
    '<div class="cm-cgrid">' + cell('الوقود', c.fuel, '%', '', 1) + cell('البطارية', c.battery, '%', '', 1) + cell('المدى المتبقي', c.range, ' كم', 'حسب السيارة') +
    cell('السرعة', c.speed, ' كم/س', '') + cell('عداد المسافة', c.odo === null ? null : c.odo.toLocaleString('en-US'), ' كم', '') +
    '<div class="cm-cc"><span class="cm-mut">الحالة</span><b style="font-size:26px">' + (note || 'بانتظار البيانات') + '</b></div></div>' +
    '<p class="cm-mut cm-hint">' + (pref('fuel_mode', 'range') === 'range' ? 'نسبة الوقود محسوبة من المدى: المدى ÷ ' + CM.n(pref('full_range_km', '650')) + ' كم (التانكي الفل). تقدر تغيّرها من الإعدادات.' : '') + '</p>' +
    '<p class="cm-mut cm-hint">القيم مثل ما ترسلها السيارة لـ Android Auto: وقود ' + (CM.D.rawFuel == null ? '--' : CM.n(Math.round(CM.D.rawFuel)) + '%') +
    ' · بطارية ' + (CM.D.rawBattery == null ? '--' : CM.n(Math.round(CM.D.rawBattery)) + '%') + '. قارنها بعداد السيارة.</p>' +
    '<div class="cm-row"><button class="cm-btn" id="cmFuel">' + CM.ic('fuel', 22) + 'أقرب محطة وقود</button><button class="cm-btn" id="cmCharge">' + CM.ic('plug', 22) + 'أقرب شاحن</button>' +
    '<button class="cm-btn" id="cmName">' + CM.ic('pen', 22) + 'تغيير اسم السيارة</button></div>' +
    '<div class="cm-row"><button class="cm-btn" id="cmLog">' + CM.ic('pen', 22) + 'دفتر السيارة</button><button class="cm-btn" id="cmTrip">' + CM.ic('route', 22) + 'بطاقة المشوار</button></div>' +
    statPicker() +
    '<p class="cm-mut cm-hint">Android Auto يوفّر فقط البيانات اللي ترسلها سيارتك (الوقود، البطارية، المدى، السرعة، العداد).</p>';
};
B.car = function () {
  tap('cmPerm', function () { call('requestCarPermissions'); });
  tap('cmLog', function () { CM.open('log'); });
  tap('cmTrip', function () { CM.open('trip'); });
  bindStatPicker(document, 'car');
  tap('cmFuel', function () { CM.close(); CM.nav('محطة وقود'); });
  tap('cmCharge', function () { CM.close(); CM.nav('محطة شحن سيارات كهربائية'); });
  tap('cmName', function () { CM.askText('اسم السيارة', pref('car_name', ''), function (t) { setPref('car_name', t.trim()); CM.open('car'); emit('names'); }); });
};

/* ---------------------------------------------------------------- اللي يظهر في الشاشة (أنت تختار) */
var STATK = { fuel: ['الوقود', 'fuel', '%'], battery: ['الكهرباء', 'bolt', '%'], range: ['المدى', 'route', 'كم'], speed: ['السرعة', 'car', 'كم/س'],
  odo: ['العداد', 'compass', 'كم'], trip: ['المشوار', 'road', 'كم'], drive: ['مدة القيادة', 'sun', 'د'] };
CM.STATK = STATK;
CM.statKeys = function () {
  var v = String(pref('stats', 'fuel,battery,range')).split(',').filter(function (k) { return STATK[k]; });
  return v.length ? v.slice(0, 4) : ['range'];
};
CM.statList = function () {
  var c = CM.car(), tr = CM.D.trip || {}, full = +pref('full_range_km', '650') || 650;
  return CM.statKeys().map(function (k) {
    var d = STATK[k], v = null, pct = null, low = false;
    if (k === 'fuel') { v = c.fuel; pct = v; low = v !== null && v < 15; }
    else if (k === 'battery') { v = c.battery; pct = v; low = v !== null && v < 15; }
    else if (k === 'range') { v = c.range; pct = v === null ? null : v / full * 100; low = v !== null && v < 60; }
    else if (k === 'speed') { v = c.speed; pct = v === null ? null : v / 1.6; }
    else if (k === 'odo') { v = c.odo; }
    else if (k === 'trip') { v = tr.km != null ? Math.round(tr.km * 10) / 10 : null; }
    else if (k === 'drive') { v = tr.min != null ? tr.min : null; }
    return { k: k, label: d[0], icon: d[1], unit: d[2], v: v, pct: pct, low: low };
  }).filter(function (x) { return x.v !== null; });   /* اللي السيارة ما تعطيه ما نعرضه أبد */
};
function chipsHTML(key, list, def) { var c = String(pref(key, def)); return '<div class="cm-chips">' + list.map(function (x) { return '<button class="cm-chip' + (c === x[0] ? ' on' : '') + '" data-k="' + key + '" data-v="' + esc(x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>'; }
function statPicker() {
  var on = CM.statKeys();
  return '<div class="cm-sec">وش يظهر في الشاشة الرئيسية (اختار لين ٤)</div><div class="cm-chips">' + Object.keys(STATK).map(function (k) {
    var i = on.indexOf(k);
    return '<button class="cm-chip' + (i >= 0 ? ' on' : '') + '" data-stat="' + k + '">' + (i >= 0 ? CM.n(i + 1) + ' · ' : '') + STATK[k][0] + '</button>';
  }).join('') + '</div>';
}
function bindStatPicker(s, sheet) {
  [].forEach.call(s.querySelectorAll('[data-stat]'), function (b) {
    tap(b, function () {
      var k = b.getAttribute('data-stat'), on = CM.statKeys(), i = on.indexOf(k);
      if (i >= 0) { if (on.length > 1) on.splice(i, 1); } else { on.push(k); if (on.length > 4) on.shift(); }
      setPref('stats', on.join(',')); emit('car', CM.car()); emit('prefs'); CM.open(sheet);
    });
  });
}
function J(fn) { try { return JSON.parse(call.apply(null, arguments) || '{}') || {}; } catch (e) { return {}; } }
function dur(m) { m = Math.round(m || 0); if (m < 60) return CM.n(m) + ' د'; return CM.n(Math.floor(m / 60)) + ' س ' + CM.n(m % 60) + ' د'; }

/* --- مزايا الطريق --- */
R.road = function () {
  var live = J('tripLive'), sh = J('shareInfo');
  function big(id, icon, t, sub) { return '<button class="cm-big" id="' + id + '">' + CM.ic(icon, 34, 1.6) + '<b>' + t + '</b><span class="cm-mut">' + sub + '</span></button>'; }
  return head('مزايا الطريق', 'سند معك في المشوار', 'road') +
    (live.active ? '<div class="cm-live">' + CM.ic('route', 22) + '<span>المشوار الحالي: <b>' + CM.n(live.km) + ' كم</b> · ' + dur(live.totalMin) + (live.prayed && live.prayed.length ? ' · صليت في ' + esc(live.prayed[0].place) : '') + '</span></div>' : '') +
    '<div class="cm-bigs">' + big('rdKh', 'quran', 'ختمة الطريق', 'كمّل من وين وقفت') + big('rdQz', 'spark', 'مسابقة الركاب', 'أسئلة وألغاز بالصوت') +
    big('rdTr', 'route', 'بطاقة المشوار', 'المسافة والوقت والتكلفة') + big('rdLog', 'pen', 'دفتر السيارة', 'الزيت والصيانة والمواعيد') +
    big('rdKid', 'spark', 'وضع الأطفال', 'قصص ومسابقات للعيال') + big('rdYr', 'check', 'سنتك مع سند', 'ملخص مشاويرك وقراءتك') +
    big('rdCo', 'car', 'مدرّب السواقة', 'درجتك ونصايح الأسبوع') + '</div>' +
    '<div class="cm-sec">🗺 الخريطة — قوقل داخل سند، و«ابدأ» يفتح خرائط قوقل في السيارة</div>' + chipsHTML('map_provider', [['google', 'خرائط قوقل'], ['sanad', 'خريطة سند']], 'google') +
    '<div class="cm-sec">🕳 المطبات — اللي تحفظها بصوتك («يا سند فيه مطب هنا») ينبهك عليها</div>' + chipsHTML('bumps_on', [['1', 'شغّالة'], ['0', 'مطفية']], '1') +
    '<div class="cm-sec">🎯 مدرّب السواقة</div>' + chipsHTML('coach_on', [['1', 'شغّال'], ['0', 'مطفي']], '1') +
    '<div class="cm-sec">🧳 تذكير رخص السفر (بعد ٨٠ كم)</div>' + chipsHTML('rukhsa', [['1', 'شغّال'], ['0', 'مطفي']], '1') +
    '<div class="cm-sec">🕋 تنبيه الميقات — لما تكون متجه لمكة</div>' + chipsHTML('miqat', [['1', 'شغّال'], ['0', 'مطفي']], '1') +
    '<div class="cm-sec">🌪 طقس الطريق — قبل السفر ينبهك إذا فيه غبار أو مطر على الطريق</div>' + chipsHTML('route_wx', [['1', 'شغّال'], ['0', 'مطفي']], '1') +
    '<div class="cm-sec">🕌 وقفة الصلاة الذكية — يقترح مسجد قدامك على الطريق قبل الأذان</div>' + chipsHTML('prayer_stop', [['1', 'شغّالة'], ['0', 'مطفية']], '1') +
    '<div class="cm-sec">⛽ رادار البنزين — ينبّهك لما يقل المدى ويدوّر محطة قدامك</div>' + chipsHTML('fuel_warn', [['0', 'مطفي'], ['50', 'تحت ٥٠ كم'], ['80', 'تحت ٨٠ كم'], ['120', 'تحت ١٢٠ كم']], '80') +
    '<div class="cm-sec">☕ تذكير الاستراحة</div>' + chipsHTML('rest_h', [['0', 'مطفي'], ['1.5', 'كل ساعة ونص'], ['2', 'كل ساعتين'], ['3', 'كل ٣ ساعات']], '2') +
    '<div class="cm-sec">🌙 سوالف الليل ضد النعاس (بعد ١١ بالليل)</div>' + chipsHTML('night_chat', [['1', 'شغّالة'], ['0', 'مطفية']], '1') +
    '<div class="cm-sec">📲 شارك وصولي</div><p class="cm-mut cm-hint">' + (sh.n ? 'أرقام محفوظة: ' + CM.n(sh.n) + ' · ' + (sh.mode === 'auto' ? 'يرسل تلقائي أول ما يبدأ الإرشاد' : sh.mode === 'off' ? 'مطفي' : 'زر «أرسل وقت وصولي» في خريطة سند') + (sh.ready ? '' : ' · ⚠️ اسمح بالرسائل من تطبيق سند على الجوال') : 'أضف أرقام أهلك من تطبيق سند على الجوال (قسم «شارك وصولي»).') + '</p>' +
    '<div class="cm-sec">⛽ حساب تكلفة البنزين في بطاقة المشوار</div>' +
    chipsHTML('fuel_price', [['2.18', 'بنزين ٩١ (٢٫١٨)'], ['2.33', 'بنزين ٩٥ (٢٫٣٣)']], '2.18') +
    chipsHTML('cons_l100', [['6', '٦ لتر/١٠٠كم'], ['8', '٨ لتر'], ['10', '١٠ لتر'], ['12', '١٢ لتر'], ['15', '١٥ لتر']], '8') +
    '<div class="cm-row"><button class="cm-btn" id="rdPrice">' + CM.ic('pen', 20) + 'سعر اللتر: ' + CM.n(pref('fuel_price', '2.18')) + '</button><button class="cm-btn" id="rdTank">' + CM.ic('fuel', 20) + 'سعة التانكي: ' + (+pref('tank_l', '0') ? CM.n(pref('tank_l', '0')) + ' لتر' : 'غير محددة') + '</button></div>' +
    '<p class="cm-mut cm-hint">لو حددت سعة التانكي، سند يحسب البنزين المستهلك من نقص المدى بدل الاستهلاك التقريبي.</p>';
};
function numIn(t) { return parseFloat(String(t).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; }).replace('٫', '.').replace(',', '.')); }
B.road = function (s) {
  tap('rdKh', function () { CM.open('khatma'); });
  tap('rdQz', function () { CM.close(); if (N) call('quiz', true); });
  tap('rdTr', function () { CM.open('trip'); });
  tap('rdLog', function () { CM.open('log'); });
  tap('rdKid', function () { CM.close(); if (N) call('kidsMode', true); });
  tap('rdYr', function () { CM.open('year'); });
  tap('rdCo', function () { CM.open('coach'); });
  tap('rdPrice', function () { CM.askText('سعر لتر البنزين بالريال (مثلاً 2.18)', pref('fuel_price', '2.18'), function (t) { var v = numIn(t); if (v > 0.2 && v < 20) setPref('fuel_price', String(v)); CM.open('road'); }); });
  tap('rdTank', function () { CM.askText('سعة التانكي باللتر (مثلاً 60) أو 0 لو ما تعرف', pref('tank_l', '0'), function (t) { var v = numIn(t); if (v >= 0 && v < 300) setPref('tank_l', String(v || 0)); CM.open('road'); }); });
  [].forEach.call(s.querySelectorAll('[data-k]'), function (b) { tap(b, function () { setPref(b.getAttribute('data-k'), b.getAttribute('data-v')); CM.open('road'); }); });
};

/* --- 🎯 مدرّب السواقة (نافذة لحالها، مو في الرئيسية) --- */
R.coach = function () {
  var o = J('coachJson');
  if (!N) o = { score: 84, prev: 79, trips: 12, km: 236, brakes: 3, accels: 5, speeding: 1, tip: 'دوس البنزين بالتدريج بعد الوقوف؛ التسارع الهادي يوفر لين ١٠٪ من البنزين.' };
  var sc = o.score, col = sc == null ? 'var(--cm-mut)' : sc >= 85 ? '#2fbf71' : sc >= 70 ? '#e8b200' : '#e5484d';
  var r = 70, c = 2 * Math.PI * r, d = (sc || 0) * c / 100;
  var ring = '<svg viewBox="0 0 170 170" width="170" height="170"><circle cx="85" cy="85" r="70" fill="none" stroke="var(--cm-ln)" stroke-width="12"/>' +
    '<circle cx="85" cy="85" r="70" fill="none" stroke="' + col + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + d.toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 85 85)"/>' +
    '<text x="85" y="96" text-anchor="middle" font-size="44" font-weight="600" fill="var(--cm-tx)">' + (sc == null ? '--' : CM.n(sc)) + '</text></svg>';
  function tile(ic, v, l) { return '<div class="cm-yt">' + CM.ic(ic, 28, 1.6) + '<b>' + CM.n(v || 0) + '</b><span class="cm-mut">' + l + '</span></div>'; }
  return head('مدرّب السواقة', 'درجتك آخر ٧ أيام' + (o.prev != null ? ' · الأسبوع اللي قبله ' + CM.n(o.prev) : ''), 'car') +
    '<div class="cm-co"><div>' + ring + '</div><div class="cm-yg" style="flex:1;margin:0">' + tile('route', o.trips, 'مشوار') + tile('bolt', o.brakes, 'فرامل قوية') + tile('spark', o.accels, 'تسارع مفاجئ') +
    tile('check', o.speeding, 'تجاوز الحد') + tile('route', o.km, 'كم') + '</div></div>' +
    '<div class="cm-live">' + CM.ic('spark', 22) + '<span>' + esc(o.tip || '') + '</span></div>';
};

/* --- 🚨 نافذة الطوارئ --- */
var sosEl = null, sosT = null;
window.cmSos = function (sec) {
  if (sec < 0) { if (sosEl) sosEl.className = ''; clearInterval(sosT); return; }
  if (!sosEl) {
    sosEl = document.createElement('div'); sosEl.id = 'cm-sos';
    sosEl.innerHTML = '<div class="sb"><h2>🚨 حسّيت بصدمة قوية</h2><p>أنت بخير؟ إذا ما رديت خلال الوقت، سند يرسل موقعك لأهلك.</p><b id="sosN"></b>' +
      '<div class="sr"><button id="sosOk">✅ أنا بخير</button><button id="sosGo">📲 أرسل لأهلي الحين</button></div><span>للإسعاف اتصل على ٩٩٧</span></div>';
    document.body.appendChild(sosEl);
    tap('sosOk', function () { call('sosCancel'); window.cmSos(-1); });
    tap('sosGo', function () { call('sosSend'); window.cmSos(-1); });
  }
  sosEl.className = 'on';
  var left = sec;
  E('sosN').textContent = CM.n(left);
  clearInterval(sosT);
  sosT = setInterval(function () { left = N ? call('sosLeft') : left - 1; E('sosN').textContent = CM.n(Math.max(0, left)); if (left <= 0) { clearInterval(sosT); setTimeout(function () { window.cmSos(-1); }, 1500); } }, 1000);
};

/* --- 📊 سنتك مع سند --- */
R.year = function () {
  var y = J('yearJson');
  if (!N) y = { year: 2026, km: 8420, trips: 312, min: 9100, longest: 486, pages: 214, prayed: 37, litres: 690, cost: 1504, top: 'الدوام', places: 23 };
  function tile(ic, v, l) { return '<div class="cm-yt">' + CM.ic(ic, 30, 1.6) + '<b>' + v + '</b><span class="cm-mut">' + l + '</span></div>'; }
  var h = Math.round((y.min || 0) / 60);
  return head('سنتك مع سند ' + CM.n(y.year || new Date().getFullYear()), 'كل شي محسوب من مشاويرك وقراءتك هالسنة', 'check') +
    '<div class="cm-yg">' + tile('route', CM.n(Math.round(y.km || 0)) + ' كم', 'مشيت') + tile('car', CM.n(y.trips || 0), 'مشوار') + tile('sun', CM.n(h), 'ساعة سواقة') +
    tile('bolt', CM.n(Math.round(y.longest || 0)) + ' كم', 'أطول مشوار') + tile('quran', CM.n(y.pages || 0), 'صفحة قريتها') + tile('mosque', CM.n(y.prayed || 0), 'وقفة صلاة بالطريق') +
    tile('fuel', CM.n(Math.round(y.litres || 0)) + ' لتر', 'بنزين تقريباً') + tile('check', CM.n(Math.round(y.cost || 0)) + ' ﷼', 'تكلفة البنزين') + tile('route', CM.n(y.places || 0), 'مكان مختلف') + '</div>' +
    (y.top ? '<div class="cm-live">' + CM.ic('route', 22) + '<span>أكثر مكان رحته: <b>' + esc(y.top) + '</b></span></div>' : '') +
    '<div class="cm-row"><button class="cm-btn pri" id="yrSay">' + CM.ic('spark', 22) + 'خل سند يقرأ لي ملخصي</button></div>';
};
B.year = function () { tap('yrSay', function () { CM.close(); if (N) call('yearSay'); }); };

/* --- 🌙 وضع رمضان --- */
var ramEl = null;
function ramTick() {
  var m = pref('ramadan', 'auto'), on = m === 'on' || (m === 'auto' && CM.hMonth() === 9);
  if (!ramEl) { ramEl = document.createElement('div'); ramEl.id = 'cm-ram'; document.body.appendChild(ramEl); tap(ramEl, function () { if (ramEl.getAttribute('data-go')) CM.map('مسجد'); }); }
  if (!on || !CM.pt.length) { ramEl.className = ''; return; }
  var now = Date.now(), fajr = CM.pt[0].t.getTime(), mg = CM.pt[4].t.getTime(), isha = CM.pt[5].t.getTime(), txt = '', go = '';
  function left(t) { var mn = Math.max(0, Math.round((t - now) / 60000)), h = Math.floor(mn / 60); return (h ? CM.n(h) + ' س ' : '') + CM.n(mn % 60) + ' د'; }
  if (now < fajr) txt = '🌙 باقي على الإمساك ' + left(fajr);
  else if (now < mg) txt = '🌙 باقي على الإفطار ' + left(mg);
  else if (now < isha + 3 * 3600e3) { txt = now < isha ? '🌙 تقبّل الله صيامك' : '🕌 التراويح — أقرب مسجد'; if (now >= isha) go = '1'; }
  else { var f2 = CM.ptTomorrow[0] ? CM.ptTomorrow[0].t.getTime() : 0; txt = f2 ? '🌙 باقي على الإمساك ' + left(f2) : ''; }
  ramEl.textContent = txt; ramEl.className = txt ? 'on' : ''; if (go) ramEl.setAttribute('data-go', '1'); else ramEl.removeAttribute('data-go');
  // تنبيهات بالصوت (مرة باليوم لكل وحدة)
  var day = new Date().toDateString();
  function once(k, cond, say) { if (cond && pref('ram_' + k, '') !== day) { setPref('ram_' + k, day); if (N) call('speakQuick', say); } }
  once('ift', mg - now > 0 && mg - now <= 10 * 60000, 'باقي عشر دقايق على الإفطار، تقبّل الله صيامك');
  once('ims', fajr - now > 0 && fajr - now <= 30 * 60000, 'باقي نص ساعة على الإمساك');
}
CM.on('minute', function () { try { ramTick(); } catch (e) {} });

/* --- بطاقة المشوار --- */
CM.tripText = function (t) {
  var x = 'الحمد لله على السلامة. قطعت ' + (t.km || 0) + ' كيلو في ' + Math.max(1, t.totalMin || 0) + ' دقيقة';
  if (t.cost >= 1) x += '، والبنزين كلّفك تقريباً ' + Math.round(t.cost) + ' ريال';
  if (t.prayed && t.prayed.length) x += '، وصليت في ' + t.prayed[0].place;
  return x + '.';
};
R.trip = function (arg) {
  var t = arg && arg.km != null ? arg : J('tripLast'), live = J('tripLive');
  if (!N && t.km == null) t = { km: 124.6, totalMin: 83, moveMin: 76, avg: 98, max: 128, litres: 9.9, cost: 21.6, prayed: [{ place: 'جامع الراجحي', prayer: 'العصر' }], from: 'الرياض', to: 'شقراء', start: Date.now() - 5e6, end: Date.now() - 1e5, stops: 1 };
  function row(ic, l, v) { return '<div class="cm-tr">' + CM.ic(ic, 24) + '<span class="cm-mut">' + l + '</span><b>' + v + '</b></div>'; }
  var body;
  if (t.km == null) body = '<p class="cm-mut cm-hint">ما فيه مشوار مسجّل للحين. أول ما تمشي بالسيارة سند يبدأ يحسب.</p>';
  else {
    var d = t.start ? new Date(t.start) : null;
    body = '<div class="cm-trh"><b>' + (t.from ? esc(t.from) : '') + (t.to && t.to !== t.from ? ' ← ' + esc(t.to) : '') + '</b><span class="cm-mut">' + (d ? CM.gDate(d) + ' · ' + CM.hm(d) : '') + '</span></div>' +
      '<div class="cm-trg">' + row('route', 'المسافة', CM.n(t.km) + ' كم') + row('sun', 'المدة', dur(t.totalMin)) + row('car', 'متوسط السرعة', t.avg ? CM.n(t.avg) + ' كم/س' : '--') +
      row('bolt', 'أعلى سرعة', t.max ? CM.n(t.max) + ' كم/س' : '--') + row('fuel', 'البنزين التقريبي', t.litres ? CM.n(t.litres) + ' لتر' : '--') + row('check', 'التكلفة التقريبية', t.cost ? CM.n(t.cost) + ' ريال' : '--') + '</div>' +
      (t.prayed && t.prayed.length ? '<div class="cm-sec">🕌 وين صليت</div>' + t.prayed.map(function (p) { return '<div class="cm-live">' + CM.ic('mosque', 22) + '<span>' + esc(p.prayer || '') + ' في <b>' + esc(p.place) + '</b></span></div>'; }).join('') : '');
  }
  if (t.coach && t.km >= 1) body += '<div class="cm-live">' + CM.ic('car', 22) + '<span>🎯 درجة السواقة: <b>' + CM.n(t.coach.score) + '</b> · فرامل قوية ' + CM.n(t.coach.brakes) + ' · تسارع مفاجئ ' + CM.n(t.coach.accels) + ' · تجاوز الحد ' + CM.n(t.coach.speeding) + '</span></div>';
  return head('بطاقة المشوار', 'آخر مشوار', 'route') + body +
    (live.active ? '<div class="cm-sec">المشوار الحالي</div><div class="cm-live">' + CM.ic('route', 22) + '<span><b>' + CM.n(live.km) + ' كم</b> · ' + dur(live.totalMin) + ' · أعلى سرعة ' + CM.n(live.max || 0) + ' كم/س</span></div>' : '') +
    '<div class="cm-row">' + (t.km != null ? '<button class="cm-btn pri" id="trSay">' + CM.ic('speaker', 22) + 'اقرأها لي</button>' : '') + '<button class="cm-btn" id="trRoad">' + CM.ic('road', 22) + 'مزايا الطريق</button></div>' +
    '<p class="cm-mut cm-hint">تكلفة البنزين تقريبية حسب السعر والاستهلاك اللي تحددها في «مزايا الطريق».</p>';
};
B.trip = function (s, arg) {
  var t = arg && arg.km != null ? arg : J('tripLast');
  tap('trSay', function () { CM.say(CM.tripText(t)); });
  tap('trRoad', function () { CM.open('road'); });
};

/* --- دفتر السيارة --- */
R.log = function () {
  var d = J('carLog');
  if (!N) d = { list: [{ k: 'oil', t: Date.now() - 40 * 864e5, odo: 15200, note: 'زيت 5W-30' }], due: [{ name: 'تغيير الزيت', s: 'باقي 6750 كيلو · باقي 140 يوم' }], kinds: [{ k: 'oil', name: 'تغيير الزيت' }, { k: 'tires', name: 'الكفرات' }, { k: 'service', name: 'الصيانة الدورية' }], odo: 18450 };
  var names = {}; (d.kinds || []).forEach(function (k) { names[k.k] = k.name; });
  var f = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
  return head('دفتر السيارة', d.odo != null ? 'العداد الحين ' + CM.n(Math.round(d.odo)) + ' كم' : 'سجل الصيانة والمواعيد', 'pen') +
    '<p class="cm-mut cm-hint">' + CM.ic('mic', 18) + ' تقدر تقول لسند: «غيرت الزيت اليوم» أو «بدلت الكفرات عند ٤٠ ألف»، ويسجّلها ويذكّرك بالموعد الجاي.</p>' +
    ((d.due || []).length ? '<div class="cm-sec">المواعيد الجاية</div>' + d.due.map(function (x) { return '<div class="cm-live' + (x.s.indexOf('⚠️') === 0 ? ' warn' : '') + '">' + CM.ic('check', 22) + '<span><b>' + esc(x.name) + '</b> · ' + esc(x.s) + '</span></div>'; }).join('') : '') +
    '<div class="cm-sec">سجّل الحين</div><div class="cm-chips">' + (d.kinds || []).map(function (k) { return '<button class="cm-chip" data-lk="' + k.k + '">+ ' + esc(k.name) + '</button>'; }).join('') + '</div>' +
    '<div class="cm-sec">السجل</div>' + ((d.list || []).length ? (d.list || []).map(function (e, i) {
      return '<div class="cm-lg"><div><b>' + esc(names[e.k] || 'ملاحظة') + '</b><span class="cm-mut">' + f.format(new Date(e.t)) + (e.odo != null ? ' · ' + CM.n(e.odo) + ' كم' : '') + (e.note ? ' · ' + esc(e.note) : '') + '</span></div><button class="cm-del" data-ld="' + i + '">' + CM.ic('close', 18, 2.2) + '</button></div>';
    }).join('') : '<p class="cm-mut cm-hint">فاضي للحين.</p>');
};
B.log = function (s) {
  [].forEach.call(s.querySelectorAll('[data-lk]'), function (b) {
    tap(b, function () {
      var k = b.getAttribute('data-lk');
      CM.askText('تفاصيل (اختياري): نوع الزيت، المكان، السعر…', '', function (t) { var r = call('carLogAdd', k, (t || '').trim()); if (r) CM.say(r); CM.open('log'); });
    });
  });
  [].forEach.call(s.querySelectorAll('[data-ld]'), function (b) { tap(b, function () { call('carLogDel', +b.getAttribute('data-ld')); CM.open('log'); }); });
};

/* --- ختمة الطريق --- */
R.khatma = function () {
  var k = J('khatma');
  if (!N) k = { surah: 18, name: 'الكهف', pct: 48.7, done: 17, count: 1, rec: 'afs', recName: 'مشاري العفاسي', on: false, recs: [{ id: 'afs', name: 'مشاري العفاسي' }, { id: 'maher', name: 'ماهر المعيقلي' }], surahs: [] };
  var sur = k.surahs || [];
  return head('ختمة الطريق', 'يحفظ وين وقفت ويكمل المشوار الجاي', 'quran') +
    '<div class="cm-now"><div class="cm-nowart">' + CM.ic('quran', 46, 1.4) + '</div><div class="cm-nowt"><span class="cm-mut">' + (k.buf ? 'يتحمّل…' : k.on ? 'يُتلى الآن · ' : k.err ? 'تعذّر التشغيل — جرّب قارئ ثاني · ' : 'متوقف · ') + esc(k.recName || '') + '</span><b>سورة ' + esc(k.name || '') + '</b></div>' +
    '<div class="cm-ctl"><button class="cm-cb" id="khPrev">' + CM.ic('prev', 26) + '</button><button class="cm-cb big" id="khTog">' + CM.ic(k.on ? 'pause' : 'playf', 30, 2.2) + '</button><button class="cm-cb" id="khNext">' + CM.ic('next', 26) + '</button></div></div>' +
    '<div class="cm-khp"><div class="cm-bar"><i style="width:' + Math.max(1, Math.min(100, k.pct || 0)) + '%"></i></div><span class="cm-mut">تقدّم الختمة ' + CM.n(k.pct || 0) + '% · أنهيت ' + CM.n(k.done || 0) + ' سورة' + (k.count ? ' · ختمات مكتملة: ' + CM.n(k.count) : '') + '</span></div>' +
    '<div class="cm-row"><button class="cm-btn" id="khMs">' + CM.ic('book', 22) + 'افتح المصحف</button></div>' +
    '<div class="cm-row"><button class="cm-btn" id="khTs">' + CM.ic('mic', 22) + 'سمّع لي سورة ' + esc(k.name || '') + '</button></div>' +
    '<p class="cm-mut cm-hint">🎧 «سمّع لي»: تقرأ من حفظك وسند يسمعك ويصحح لك. أو قل له: «سمّع لي سورة الملك».</p>' +
    '<p class="cm-mut cm-hint">' + CM.ic('wheel', 18) + ' أزرار الدركسون: التالي والسابق ينقلك بين السور، والتشغيل يوقف ويكمّل من نفس المكان.</p>' +
    '<div class="cm-sec">القارئ</div><div class="cm-chips">' + (k.recs || []).map(function (r) { return '<button class="cm-chip' + (r.id === k.rec ? ' on' : '') + '" data-rec="' + r.id + '">' + esc(r.name) + '</button>'; }).join('') + '</div>' +
    (sur.length ? '<div class="cm-sec">ابدأ من سورة</div><div class="cm-sgrid">' + sur.map(function (n, i) { return '<button class="cm-su' + (i + 1 === k.surah ? ' on' : '') + '" data-su="' + (i + 1) + '"><em>' + CM.n(i + 1) + '</em>' + esc(n) + '</button>'; }).join('') + '</div>' : '');
};
B.khatma = function (s) {
  var k = J('khatma');
  tap('khTog', function () { if (k.on) CM.radioToggle(); else call('khatmaPlay', -1); setTimeout(function () { if (openName === 'khatma') refreshOpen(); }, 600); });
  tap('khMs', function () { CM.go('https://start.carmirror.app/mushaf'); });
  tap('khTs', function () { if (k.on) CM.radioToggle(); CM.close(); call('tasmee', k.surah || 1); });
  tap('khNext', function () { call('khatmaPlay', Math.min(114, (k.surah || 1) + 1)); });
  tap('khPrev', function () { call('khatmaPlay', Math.max(1, (k.surah || 1) - 1)); });
  [].forEach.call(s.querySelectorAll('[data-rec]'), function (b) { tap(b, function () { call('khatmaReciter', b.getAttribute('data-rec')); setTimeout(function () { CM.open('khatma'); }, 300); }); });
  [].forEach.call(s.querySelectorAll('[data-su]'), function (b) { tap(b, function () { call('khatmaPlay', +b.getAttribute('data-su')); setTimeout(function () { CM.open('khatma'); E('cm-sheet').scrollTop = 0; }, 300); }); });
};
CM.on('radio', function () { if (openName === 'khatma') refreshOpen(); });

/* ---------------------------------------------------------------- الشكل: صورة السيارة والخلفية */
CM.CARS = [['t27', 'جانب ¾ أمامي'], ['t22', 'جانب أمامي'], ['t16', 'أمامي ¾'], ['t18', 'أمام'], ['t09', 'جانب'], ['t33', 'جانب خلفي'], ['t02', 'خلفي ¾'], ['t00', 'خلف']];
/* مستخدم جديد (مو صاحب الـ T2): ما نعرض صور T2، نعرض سيارة عامة ونطلب صورة سيارته */
CM.askCar = function () { return pref('car_setup', 't2') === 'ask' && pref('car_img', '') !== 'custom'; };
CM.carSrc = function () {
  var v = pref('car_img', '');
  if (v === 'custom') return 'carphoto.png?v=' + pref('cpv', '0');
  if (pref('car_setup', 't2') === 'ask') return 'car/generic.svg';
  if (/^t\d\d$/.test(v)) return 'car/' + v + '.webp';
  return null;
};
CM.applyLook = function () {
  var st = E('st'), b = document.body;
  // الخلفية (واجهة «الهادئ» لها خلفيتها الخاصة)
  if (st && !E('photo')) {
    var el = E('cm-wp');
    if (!el) { el = document.createElement('div'); el.id = 'cm-wp'; st.insertBefore(el, st.firstChild); }
    var on = pref('wp', '') === 'custom' && pref('wp_on', '1') === '1';
    b.classList.toggle('has-wp', on);
    if (on) { el.style.backgroundImage = 'url(wallpaper.img?v=' + pref('wpv', '0') + ')'; el.style.setProperty('--wpdim', pref('wp_dim', '0.45')); }
    var col = getComputedStyle(b).color.match(/\d+/g) || [255, 255, 255];
    b.classList.toggle('lightwp', (+col[0] + +col[1] + +col[2]) < 300);
  }
  if (E('photo')) { var pon = pref('wp', '') === 'custom' && pref('wp_on', '1') === '1'; b.classList.toggle('wp', pon); }
  // صورة السيارة
  var src = CM.carSrc();
  if (src) {
    ['car', 'refl'].forEach(function (id) { var i = E(id); if (i && i.tagName === 'IMG' && i.getAttribute('src') !== src) i.setAttribute('src', src); });
    var a = document.querySelector('#carw img'); if (a && a.getAttribute('src') !== src) a.setAttribute('src', src);
    // الهادئ: صوره متعددة داخل #car
    if (pref('car_setup', 't2') === 'ask' || pref('car_img', '') === 'custom') [].forEach.call(document.querySelectorAll('#car img'), function (i) { if (i.getAttribute('src') !== src) i.setAttribute('src', src); });
  }
  b.classList.toggle('generic-car', src === 'car/generic.svg');
  var ask = E('cm-carask');
  if (CM.askCar()) {
    if (!ask) { ask = document.createElement('div'); ask.id = 'cm-carask'; ask.innerHTML = '📷 أضف صورة سيارتك من تطبيق «سند» في الجوال'; document.body.appendChild(ask); tap(ask, function () { CM.open('settings', 'look'); }); }
  } else if (ask) ask.remove();
  b.classList.toggle('custom-car', pref('car_img', '') === 'custom');
};
CM.on('prefs', function () { CM.applyLook(); });
function lookHTML() {
  var cur = pref('car_img', ''), wp = pref('wp', '') === 'custom', mine = pref('cpv', '') !== '';
  return '<div class="cm-sec">صورة السيارة</div><div class="cm-cars">' +
    '<button class="cm-cimg' + (!cur ? ' on' : '') + '" data-ci=""><span>حسب الواجهة</span></button>' +
    (mine ? '<button class="cm-cimg' + (cur === 'custom' ? ' on' : '') + '" data-ci="custom"><img src="carphoto.png?v=' + pref('cpv', '0') + '" alt=""><span>صورتك</span></button>' : '') +
    (pref('car_setup', 't2') === 'ask' ? '' : CM.CARS.map(function (c) { return '<button class="cm-cimg' + (cur === c[0] ? ' on' : '') + '" data-ci="' + c[0] + '"><img src="car/' + c[0] + '.webp" alt=""><span>' + c[1] + '</span></button>'; }).join('')) + '</div>' +
    '<p class="cm-mut cm-hint">📷 تبغى صورة سيارتك؟ من تطبيق سند على الجوال: «صورة سيارتك»، وسند يقص الخلفية تلقائياً.</p>' +
    '<div class="cm-sec">الخلفية</div>' +
    (wp ? chips2('wp_on', [['1', 'صورتك'], ['0', 'خلفية الواجهة الأصلية']], '1') + chips2('wp_dim', [['0.25', 'فاتحة'], ['0.45', 'متوسطة'], ['0.65', 'غامقة']], '0.45')
      : '<p class="cm-mut cm-hint">🖼 اختر صورة خلفية من تطبيق سند على الجوال: «خلفية من صورك»، وبعدها تقدر تشغّلها أو تطفيها من هنا.</p>') +
    '<div class="cm-sec">🎬 الانترو (أول ما تشغّل سند)</div>' + chips2('intro', [['chime', 'مع نغمة'], ['voice', 'نغمة + ترحيب بالصوت'], ['quiet', 'بدون صوت'], ['off', 'مطفي']], 'chime') +
    '<button class="cm-chip" id="cmIntroTry" style="margin-top:12px">▶ شوف الانترو</button>';
}
function chips2(key, list, def) { return chipsHTML(key, list, def); }
function bindLook(s, sheet) {
  tap('cmIntroTry', function () { CM.close(); setTimeout(function () { CM.intro(true); }, 200); });
  [].forEach.call(s.querySelectorAll('[data-ci]'), function (b) { tap(b, function () { setPref('car_img', b.getAttribute('data-ci')); if (!b.getAttribute('data-ci') && N) call('reloadHome'); emit('prefs'); CM.open(sheet); }); });
}

/* --- 🚦 لوحة حد السرعة (تطلع لما نعرف حد الطريق) --- */
var limEl = null;
function drawLimit() {
  var L = CM.D.limit, c = CM.car();
  if (!limEl) { limEl = document.createElement('div'); limEl.id = 'cm-limit'; document.body.appendChild(limEl); }
  var ok = L && L.kmh > 0 && Date.now() - (L.t || 0) < 90000 && pref('speed_guard', '1') === '1';
  if (!ok) { limEl.className = ''; return; }
  var over = c.speed !== null && c.speed > L.kmh + (+pref('speed_tol', '10') || 10);
  limEl.className = 'on' + (over ? ' over' : '');
  limEl.innerHTML = '<b>' + CM.n(L.kmh) + '</b>' + (L.cam >= 0 ? '<i>📸 ' + CM.n(Math.round(L.cam / 50) * 50) + 'م</i>' : '');
}
CM.on('car', drawLimit);

/* --- 🩺 فحص سند --- */
var stLines = [], stRunning = false;
R.selftest = function () {
  var last = stLines.length ? stLines.join('\n') : '';
  if (!stLines.length && N) { try { last = call('selfTestLast') || ''; } catch (e) {} }
  return head('فحص سند', 'يفحص كل شي ويطلع تقرير — تقريباً دقيقة', 'check') +
    '<div class="cm-row"><button class="cm-btn pri" id="stRun">' + CM.ic('check', 22) + (stRunning ? 'يفحص الحين…' : 'ابدأ الفحص') + '</button></div>' +
    '<pre class="cm-rep" id="stOut">' + esc(last || 'اضغط «ابدأ الفحص». بعدها من تطبيق سند على الجوال اضغط «🩺 فحص سند» ← «مشاركة التقرير» وأرسله.') + '</pre>' +
    '<p class="cm-mut cm-hint">التقرير ينحفظ، وتقدر ترسله من تطبيق سند على الجوال.</p>';
};
B.selftest = function () {
  tap('stRun', function () {
    if (stRunning || !N) return;
    stRunning = true; stLines = []; call('selfTestRun'); CM.open('selftest');
  });
};
window.onSelfTest = function (l, done) {
  if (done) stRunning = false; else stLines.push(l);
  if (openName === 'selftest') { var o = E('stOut'); if (o) { o.textContent = stLines.join('\n'); var sh = E('cm-sheet'); sh.scrollTop = sh.scrollHeight; } if (done) refreshOpen(); }
};

/* --- الإعدادات --- */
CM.THEMES = [['horizon', 'الأفق', 'linear-gradient(180deg,#141538,#5a2f5e 55%,#f39a72 70%,#120c12 71%)'],
  ['editorial', 'الحبر', 'linear-gradient(135deg,#f1ece2 60%,#1b1814 60%,#1b1814 64%,#c2491b 64%)'],
  ['aurora', 'الشفق', 'radial-gradient(circle at 80% 10%,#46dcc8,transparent 50%),radial-gradient(circle at 10% 80%,#8264ff,transparent 55%),#0a0d22'],
  ['calm', 'الهادئ', 'radial-gradient(circle at 50% 110%,#17233a,#101826 60%)'],
  ['volt', 'الكهربائي', 'linear-gradient(90deg,#dfe3e8 0 58%,#f4f5f7 58%),linear-gradient(#fbfbfc,#fbfbfc)']];
/* الإعدادات مقسّمة: صفحة رئيسية فيها أقسام، وكل قسم صفحة قصيرة */
var setSec = null;
var SECS = {
  look: ['الشكل', 'brush', 'الأسماء، الواجهة، صورة السيارة، الخلفية'],
  screen: ['الشاشة والسيارة', 'car', 'وش يظهر، الوقود، الوقت والأرقام'],
  prayer: ['الصلاة والموقع', 'mosque', 'الموقع، تنبيه الأذان، دعاء السفر'],
  sanad: ['سند', 'spark', 'النداء، الإغلاق التلقائي، الملاحة'],
  road: ['مزايا الطريق', 'road', 'وقفة الصلاة، البنزين، الاستراحة، الختمة'],
  test: ['فحص سند', 'check', 'يفحص كل شي ويطلع تقرير'],
  about: ['عن سند', 'info', 'النسخة، التحديث، المطوّر']
};
R.settings = function (arg) {
  if (arg === 'loc') setSec = 'prayer';
  else if (arg === 'hub') setSec = null;
  else if (SECS[arg]) setSec = arg;
  else if (!CM._same) setSec = null; // فتح جديد من الشريط = الصفحة الرئيسية
  var th = pref('ui_theme', 'horizon'), u = CM.userName(), cn = pref('car_name', '');
  function chips(key, list, def) { var c = pref(key, def); return '<div class="cm-chips">' + list.map(function (x) { return '<button class="cm-chip' + (c === x[0] ? ' on' : '') + '" data-k="' + key + '" data-v="' + esc(x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>'; }
  function lbl(list, v) { for (var i = 0; i < list.length; i++) if (list[i][0] === v) return list[i][1]; return ''; }
  var ADHAN = [['off', 'مطفي'], ['notice', 'إشعار على الشاشة'], ['voice', 'إشعار + صوت سند']];
  var FUEL = [['range', 'محسوبة من المدى'], ['car', 'من السيارة'], ['swap', 'من السيارة (مبدّلة)'], ['hide', 'مخفية']];

  if (!setSec) {
    var thName = ''; CM.THEMES.forEach(function (t) { if (t[0] === th) thName = t[1]; });
    var sum = {
      look: thName + ' · ' + (pref('car_img', '') === 'custom' ? 'صورة سيارتك' : 'صورة السيارة الجاهزة') + (pref('wp', '') === 'custom' && pref('wp_on', '1') === '1' ? ' · خلفيتك' : ''),
      screen: CM.statKeys().map(function (k) { return STATK[k][0]; }).join('، '),
      prayer: CM.loc().name + ' · الأذان: ' + lbl(ADHAN, pref('adhan', 'notice')),
      sanad: '«يا سند» ' + (pref('wake', '0') === '1' ? 'شغّال' : 'مطفي') + ' · يتقفل ' + (pref('ai_idle', '15') === '0' ? 'يدوي' : 'بعد ' + CM.n(pref('ai_idle', '15')) + ' ث'),
      road: SECS.road[2],
      test: 'المايك، الموقع، الخريطة، الصوت، المحادثة المباشرة',
      about: 'النسخة ' + (CM.appInfo().version || '') + ' · البحث عن تحديث'
    };
    return head('الإعدادات', u ? 'هلا ' + esc(u) + ' — اختر القسم' : 'اختر القسم', 'gear') +
      '<div class="cm-hub">' + Object.keys(SECS).map(function (k) {
        return '<button class="cm-hubt" data-sec="' + k + '">' + CM.ic(SECS[k][1], 34, 1.6) + '<b>' + SECS[k][0] + '</b><span class="cm-mut">' + esc(sum[k]) + '</span></button>';
      }).join('') + '</div>' +
      '<p class="cm-mut cm-hint">' + CM.ic('wheel', 18) + ' أزرار الدركسون: التالي والسابق والتشغيل تتحكم بالقرآن ومقاطع المتصفح، وضغطتين سريعتين على زر التشغيل تفتح سند.</p>' +
      '<p class="cm-mut cm-hint">مفاتيح الذكاء الاصطناعي، الصوت واللهجة، وشارك وصولي: من تطبيق سند على الجوال.</p>';
  }
  var top = '<button class="cm-back" id="cmBackSet">‹ الإعدادات</button>';
  var H = head(SECS[setSec][0], SECS[setSec][2], SECS[setSec][1]) + top;
  if (setSec === 'look') return H +
    '<div class="cm-sec">الأسماء</div><div class="cm-names">' +
    '<button class="cm-name" id="cmUser"><span class="cm-mut">اسمك</span><b>' + (u ? esc(u) : 'اضغط واكتب اسمك') + '</b>' + CM.ic('pen', 20) + '</button>' +
    '<button class="cm-name" id="cmCar"><span class="cm-mut">اسم السيارة</span><b>' + (cn ? esc(cn) : esc(CM.carName()) + ' (تلقائي)') + '</b>' + CM.ic('pen', 20) + '</button></div>' +
    '<div class="cm-sec">الواجهة</div><div class="cm-themes">' + CM.THEMES.map(function (t) {
      return '<button class="cm-th' + (th === t[0] ? ' on' : '') + '" data-th="' + t[0] + '"><i style="background:' + t[2] + '"></i><span>' + t[1] + '</span></button>';
    }).join('') + '</div>' + lookHTML();
  if (setSec === 'screen') return H + statPicker() +
    '<div class="cm-sec">⏱ زر «طلعة سريعة» (فوق الشاشة): سند يرجع لحاله بعد</div>' + chips('peek_sec', [['15', '١٥ ثانية'], ['30', '٣٠ ثانية'], ['60', 'دقيقة'], ['120', 'دقيقتين']], '30') +
    '<div class="cm-sec">نسبة الوقود</div>' + chips('fuel_mode', FUEL, 'range') +
    '<button class="cm-name" id="cmFull"><span class="cm-mut">مدى التانكي الفل (لحساب النسبة من المدى)</span><b>' + CM.n(pref('full_range_km', '650')) + ' كم</b>' + CM.ic('pen', 20) + '</button>' +
    '<div class="cm-sec">الوقت والأرقام</div>' + chips('tfmt', [['12', '١٢ ساعة'], ['24', '٢٤ ساعة']], '12') + chips('nums', [['latn', '123'], ['arab', '١٢٣']], 'latn') +
    '<div class="cm-sec">قفل الشاشة أثناء القيادة</div>' + chips('drive_lock', [['0', 'مطفي'], ['1', 'شغّال']], '0') +
    '<div class="cm-sec">المصحف والسيارة ماشية</div>' + chips('mushaf_lock', [['0', 'يفتح عادي'], ['1', 'يقفل (تلاوة بس)']], '0');
  if (setSec === 'prayer') return H +
    '<div class="cm-sec" id="cmLocSec">الموقع (للصلاة والقبلة والطقس)</div>' + chips('loc_mode', [['auto', 'تلقائي من الجوال'], ['city', 'اختيار مدينة']], 'auto') +
    (pref('loc_mode', 'auto') === 'city' || !N ? chips('city', CITIES.map(function (c) { return [c[0], c[0]]; }), 'الرياض') :
      '<p class="cm-mut cm-hint">حالياً: ' + esc(CM.loc().name) + ' — لو ما ظهر موقعك، اسمح بالموقع من تطبيق سند على الجوال.</p>') +
    '<div class="cm-sec">تنبيه دخول وقت الصلاة</div>' + chips('adhan', ADHAN, 'notice') +
    '<div class="cm-sec">دعاء السفر</div>' + chips('travel_auto', [['0', 'يدوي'], ['1', 'سند يقرأه لما تبدأ مشوار']], '0') +
    '<div class="cm-sec">🌙 وضع رمضان (عداد الإفطار والإمساك والتراويح)</div>' + chips('ramadan', [['auto', 'تلقائي في رمضان'], ['on', 'شغّال الحين'], ['off', 'مطفي']], 'auto');
  if (setSec === 'sanad') return H +
    '<div class="cm-sec">نادِ «يا سند» بدون زر</div>' + chips('wake', [['0', 'مطفي'], ['1', 'شغّال']], '0') +
    '<p class="cm-mut cm-hint">المايك يسمع النداء بس وسند ظاهر على شاشة السيارة.</p>' +
    '<div class="cm-sec">سند يتقفل لحاله إذا ما كلمته</div>' + chips('ai_idle', [['10', '١٠ ثواني'], ['15', '١٥ ثانية'], ['30', '٣٠ ثانية'], ['0', 'لا']], '15') +
    '<div class="cm-sec">عند «ابدأ» أو «ودّني…»</div>' + chips('nav_app', [['sanad', 'يبقى في سند'], ['google', 'خرائط قوقل في السيارة']], 'sanad') +
    '<div class="cm-sec">سند يتعلّم مشاويرك ويقترح وجهتك</div>' + chips('habits', [['1', 'شغّال'], ['0', 'مطفي']], '1') +
    '<div class="cm-sec">روتين الصباح (أول ركوب قبل الظهر)</div>' + chips('routine', [['1', 'سند يرحّب ويعطيك ملخص'], ['0', 'مطفي']], '1') +
    '<p class="cm-mut cm-hint">الملخص: الجو، الصلاة الجاية، البنزين، ووجهتك المعتادة. وتقدر تمسح اللي تعلّمه سند من تطبيق الجوال.</p>';
  if (setSec === 'about') return H + aboutHTML();
  return H;
};
/* --- ℹ️ عن سند --- */
CM.appInfo = function () { try { return JSON.parse(call('appInfo') || '{}'); } catch (e) { return {}; } };
function updNow() { if (CM._upd) return CM._upd; try { return JSON.parse(call('updState') || '{}'); } catch (e) { return {}; } }
function mb(b) { return b > 0 ? CM.n((b / 1048576).toFixed(1)) + ' ميقا' : '—'; }
function updView(u) {
  var st = u.state || 'idle', msg = u.msg || '';
  if (st === 'idle') msg = 'نسختك ' + CM.n(u.current || '') + '. اضغط عشان أشوف إذا فيه أحدث.';
  if (st === 'ready') msg = 'نسخة ' + CM.n(u.latest || '') + ' نازلة وجاهزة ✅ وأنت واقف: افتح إشعار سند في جوالك واضغط «تحديث».';
  var btn = { checking: 'أدوّر…', available: 'نزّل التحديث', downloading: 'ينزل… ' + CM.n(u.progress || 0) + '٪', ready: 'جاهز في جوالك' }[st] || 'البحث عن تحديث';
  return { msg: msg, btn: btn, busy: st === 'checking' || st === 'downloading' || st === 'ready', bar: st === 'downloading' ? (u.progress || 0) : -1 };
}
function aboutHTML() {
  var a = CM.appInfo(), v = updView(updNow());
  var d = a.updated ? new Date(a.updated) : null;
  var rows = [['حجم التطبيق', mb(a.size)], ['أندرويد', CM.n(a.android || '') + ' (API ' + CM.n(a.sdk || '') + ')'], ['الجهاز', a.device || ''],
    ['آخر تحديث', d ? CM.n(d.getDate()) + ' ' + ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][d.getMonth()] + ' ' + CM.n(d.getFullYear()) : '—'],
    ['مصدر التثبيت', a.source || '']];
  return '<div class="cm-about"><img src="th/icon.webp" alt=""><div><b>سند</b><span class="cm-mut">النسخة ' + esc(CM.n(a.version || '')) + ' · ' + esc(a.flavor || '') + '</span></div></div>' +
    '<div class="cm-rows">' + rows.map(function (r) { return '<div><span class="cm-mut">' + r[0] + '</span><b>' + esc(String(r[1])) + '</b></div>'; }).join('') + '</div>' +
    '<div class="cm-sec">التحديثات</div><p class="cm-mut" id="cmUpdMsg" style="margin:0 0 12px;line-height:1.7">' + esc(v.msg) + '</p>' +
    '<div class="cm-updbar" id="cmUpdBar"' + (v.bar < 0 ? ' hidden' : '') + '><i style="width:' + Math.max(0, v.bar) + '%"></i></div>' +
    '<button class="cm-chip on" id="cmUpd"' + (v.busy ? ' disabled' : '') + '>' + esc(v.btn) + '</button>' +
    '<div class="cm-sec">تصميم وتطوير</div><p style="margin:0;font-size:20px;font-weight:600">' + esc(a.dev || 'سعد بن طارق القاضي') + '</p>' +
    '<p class="cm-mut cm-hint">سند: مشروع شخصي، ومو تابع لقوقل ولا Android Auto.</p>';
}
window.onUpd = function (u) {
  CM._upd = u;
  var m = E('cmUpdMsg'), b = E('cmUpd'), bar = E('cmUpdBar'); if (!m || !b) return;
  var v = updView(u); m.textContent = v.msg; b.textContent = v.btn; b.disabled = v.busy;
  if (bar) { bar.hidden = v.bar < 0; bar.firstChild.style.width = Math.max(0, v.bar) + '%'; }
};
B.settings = function (s, arg) {
  tap('cmUpd', function () { var st = (updNow().state || 'idle'); if (st === 'available') call('updDownload'); else if (st !== 'checking' && st !== 'downloading' && st !== 'ready') call('updCheck'); });
  [].forEach.call(s.querySelectorAll('[data-sec]'), function (b) {
    tap(b, function () { var k = b.getAttribute('data-sec'); if (k === 'road') { CM.open('road'); return; } if (k === 'test') { CM.open('selftest'); return; } CM.open('settings', k); E('cm-sheet').scrollTop = 0; });
  });
  tap('cmBackSet', function () { CM.open('settings', 'hub'); E('cm-sheet').scrollTop = 0; });
  tap('cmUser', function () { CM.askText('وش اسمك؟', CM.userName(), function (t) { setPref('user_name', t.trim()); CM.open('settings'); emit('names'); }); });
  tap('cmFull', function () { CM.askText('مدى التانكي الفل بالكيلو (مثلاً 650)', pref('full_range_km', '650'), function (t) { var v = parseInt(String(t).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; }), 10); if (v > 50 && v < 2000) setPref('full_range_km', String(v)); CM.open('settings'); }); });
  bindStatPicker(s, 'settings');
  bindLook(s, 'settings');
  tap('cmCar', function () { CM.askText('اسم السيارة', pref('car_name', ''), function (t) { setPref('car_name', t.trim()); CM.open('settings'); emit('names'); }); });
  [].forEach.call(s.querySelectorAll('[data-th]'), function (b) { tap(b, function () { setPref('ui_theme', b.getAttribute('data-th')); if (N) call('reloadHome'); else location.reload(); }); });
  [].forEach.call(s.querySelectorAll('[data-k]'), function (b) {
    tap(b, function () {
      var k = b.getAttribute('data-k'); setPref(k, b.getAttribute('data-v'));
      if (k === 'loc_mode' || k === 'city') { recompute(true); loadWx(true); }
      CM.open('settings'); emit('prefs'); tick(true);
    });
  });
  if (arg === 'loc') { var el = E('cmLocSec'); if (el) E('cm-sheet').scrollTop = el.offsetTop - 30; }
};

/* ---------------------------------------------------------------- النبض */
var lastMin = -1;
function tick(force) {
  var d = new Date();
  if (force || d.getMinutes() !== lastMin) {
    lastMin = d.getMinutes();
    recompute(false);
    emit('minute', d);
    if (openName === 'prayer') refreshOpen();
  }
  emit('tick', d);
}
CM.on('radio', function () { if (openName === 'radio') refreshOpen(); });
CM.on('car', function () { if (openName === 'car') refreshOpen(); });

/* ---------------------------------------------------------------- التمرير والتكبير من شاشة السيارة
   Android Auto يرسل حركات السحب للتطبيق (مو لمس حقيقي)، فنوجّهها للعنصر اللي يتمرّر:
   النافذة المفتوحة أولاً، وإلا أقرب عنصر قابل للتمرير في وسط الشاشة. */
function scrollable(el, horiz) {
  for (; el && el !== document.documentElement; el = el.parentElement) {
    if (el === document.body) break;
    var cs = getComputedStyle(el);
    if (horiz) { if (/(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 2) return el; }
    else if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2) return el;
  }
  return null;
}
function scaleOf(el) { var h = el.offsetHeight; return h ? el.getBoundingClientRect().height / h : 1; }
var scrollEl = null, scrollAt = 0;
window.cmScroll = function (dx, dy) {
  if (window.cmScrollHook && window.cmScrollHook(dx, dy)) return;
  var dpr = window.devicePixelRatio || 1, now = Date.now(), horiz = Math.abs(dx) > Math.abs(dy) * 1.4;
  var el = (now - scrollAt < 400) ? scrollEl : null;
  if (!el || !document.body.contains(el)) {
    var sheet = layer && layer.className === 'on' ? E('cm-sheet') : null;
    var cx = innerWidth / 2, cy = innerHeight / 2;
    if (sheet) { var r = sheet.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
    var hit = document.elementFromPoint(cx, cy);
    el = scrollable(hit, horiz) || (sheet && !horiz ? sheet : null);
    if (!el) { var all = document.querySelectorAll('*'); for (var i = 0; i < all.length && !el; i++) { var c = all[i]; if (c.offsetParent !== null && scrollable(c, horiz) === c) el = c; } }
  }
  scrollAt = now; scrollEl = el;
  if (!el) return;
  var k = dpr * scaleOf(el);
  if (horiz) el.scrollLeft += dx / k; else el.scrollTop += dy / k;
};
var flingT = null;
window.cmFling = function (vx, vy) {
  if (window.cmFlingHook && window.cmFlingHook(vx, vy)) return;
  var v = -vy / 60, h = -vx / 60; if (flingT) cancelAnimationFrame(flingT);
  (function step() { v *= 0.9; h *= 0.9; if (Math.abs(v) < 0.6 && Math.abs(h) < 0.6) { flingT = null; return; } window.cmScroll(h, v); flingT = requestAnimationFrame(step); })();
};
window.cmScale = function (f) { if (window.cmScaleHook) window.cmScaleHook(f); };

/* زر الرجوع في شريط السيارة يقفل النافذة المفتوحة */
window.cmBack = function () {
  if (openName === 'settings' && setSec && layer && layer.className === 'on') { CM.open('settings', 'hub'); E('cm-sheet').scrollTop = 0; return true; } if (openName) { CM.close(); return true; } return false; };

/* ---------------------------------------------------------------- 🎬 الانترو (أول ما تشغّل سند في السيارة) */
CM.intro = function (force) {
  var mode = pref('intro', 'chime');
  if (mode === 'off' && !force) return;
  var due = force ? '1' : (N ? call('introDue') : (sessionStorage.getItem('cm_intro') ? '0' : '1'));
  if (due !== '1') return;
  try { sessionStorage.setItem('cm_intro', '1'); } catch (e) {}
  var cars = carEls(); cars.forEach(function (c) { c.el.style.opacity = '0'; });
  var el = document.createElement('div'); el.id = 'cm-intro';
  var u = CM.userName(), g = CM.greet(true);
  el.innerHTML =
    '<div class="ci-glow"></div><div class="ci-badge">' +
    '<svg class="ci-mark" viewBox="0 0 200 200"><defs><linearGradient id="ciG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fd3ff"/><stop offset="1" stop-color="#b48cff"/></linearGradient></defs>' +
    '<circle class="ci-r1" cx="100" cy="100" r="86" fill="none" stroke="url(#ciG)" stroke-width="3"/>' +
    '<circle class="ci-r2" cx="100" cy="100" r="66" fill="none" stroke="url(#ciG)" stroke-width="2" opacity=".6"/>' +
    '<circle class="ci-dot" cx="100" cy="14" r="6" fill="#bfe9ff"/></svg>' +
    '<div class="ci-word">سند</div></div>' +
    '<div class="ci-line"></div>' +
    '<div class="ci-hi">' + esc(g) + '</div>' +
    '<div class="ci-car">' + esc(CM.carName()) + ' · جاهز للطريق</div>';
  document.body.appendChild(el);
  var done = false;
  function end() {
    if (done) return; done = true; el.className = 'out'; setTimeout(function () { el.remove(); }, 650);
    setTimeout(function () { carEnter(cars, mode !== 'quiet'); }, 220);
  }
  tap(el, end);
  setTimeout(end, 3600);
  if (mode === 'chime' || mode === 'voice') {
    try {
      var A = window.AudioContext || window.webkitAudioContext, ac = new A(), t0 = ac.currentTime + 0.25;
      [[659.25, 0], [987.77, 0.22], [1318.5, 0.44]].forEach(function (n) {
        var o = ac.createOscillator(), gn = ac.createGain();
        o.type = 'sine'; o.frequency.value = n[0];
        gn.gain.setValueAtTime(0, t0 + n[1]); gn.gain.linearRampToValueAtTime(0.13, t0 + n[1] + 0.03);
        gn.gain.exponentialRampToValueAtTime(0.0008, t0 + n[1] + 1.3);
        o.connect(gn); gn.connect(ac.destination); o.start(t0 + n[1]); o.stop(t0 + n[1] + 1.4);
      });
      setTimeout(function () { try { ac.close(); } catch (e) {} }, 2600);
    } catch (e) {}
  }
  if (mode === 'voice' && N) setTimeout(function () { call('speakQuick', g + '، يلّا على بركة الله'); }, 1300);
};

/* 🚙 السيارة تدخل الشاشة وتوقف مكانها (بعد الانترو) */
var CAR_DIR = { t27: 'r', t22: 'r', t33: 'r', t09: 'l' };
function carEls() {
  var out = [];
  [['car', 1], ['refl', -1], ['shadow', 0]].forEach(function (x) { var e = E(x[0]); if (e) out.push({ el: e, rot: x[1] }); });
  var a = document.querySelector('#carw img'); if (a) out.push({ el: a, rot: 1 });
  return out;
}
function carDir() {
  var v = pref('car_img', '');
  if (!v) { var c = E('car') || document.querySelector('#carw img'); var m = c && c.tagName === 'IMG' ? /car\/(t\d\d)/.exec(c.getAttribute('src') || '') : null; v = m ? m[1] : (E('car') ? 't27' : ''); }
  return CAR_DIR[v] || 'z';
}
function carEnter(cars, sound) {
  if (!cars.length) return;
  var d = carDir(), dur = 2300, ease = 'cubic-bezier(.3,.55,.25,1)';
  cars.forEach(function (c) {
    c.el.style.opacity = '';
    if (!c.el.animate) return;
    var k;
    if (d === 'z') {
      k = [{ scale: '.42', translate: '0 -9vh', opacity: 0 }, { scale: '1.025', translate: '0 .4vh', opacity: 1, offset: .8 }, { scale: '1', translate: '0 0', opacity: 1 }];
    } else {
      var from = d === 'r' ? '115vw' : '-115vw', over = d === 'r' ? '-1.4vw' : '1.4vw', pitch = (d === 'r' ? -1.3 : 1.3) * c.rot;
      k = [{ translate: from + ' 0', rotate: '0deg' }, { translate: over + ' 0', rotate: pitch + 'deg', offset: .78 },
        { translate: (d === 'r' ? '.3vw' : '-.3vw') + ' 0', rotate: (-pitch * .35) + 'deg', offset: .9 }, { translate: '0 0', rotate: '0deg' }];
    }
    try { c.el.animate(k, { duration: dur, easing: ease }); } catch (e) {}
  });
  if (sound) try {
    var A = window.AudioContext || window.webkitAudioContext, ac = new A(), n = ac.sampleRate * 1.8, buf = ac.createBuffer(1, n, ac.sampleRate), ch = buf.getChannelData(0);
    for (var i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    var src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime;
    src.buffer = buf; f.type = 'lowpass'; f.frequency.setValueAtTime(180, t); f.frequency.exponentialRampToValueAtTime(900, t + .7); f.frequency.exponentialRampToValueAtTime(140, t + 1.7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .45); g.gain.exponentialRampToValueAtTime(.001, t + 1.75);
    src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t); src.stop(t + 1.8);
    setTimeout(function () { try { ac.close(); } catch (e) {} }, 2200);
  } catch (e) {}
}
CM.carEnter = function () { carEnter(carEls(), true); };

/* ---------------------------------------------------------------- 🧭 اقتراح وجهة من عاداتك */
CM.suggest = function () {
  if (pref('habits', '1') !== '1' || !N) return;
  var s = J('suggestDest');
  if (!s || !s.name || openName) return;
  var el = E('cm-sugg');
  if (!el) { el = document.createElement('div'); el.id = 'cm-sugg'; document.body.appendChild(el); }
  el.innerHTML = '<span class="cs-i">' + CM.ic('route', 30) + '</span><div><b>رايح «' + esc(s.name) + '»؟</b><span>' + esc(s.why || 'من عاداتك') + '</span></div>' +
    '<button id="csGo">ابدأ</button><button id="csX">✕</button>';
  el.className = 'on';
  var hide = function () { el.className = ''; };
  tap('csGo', function () { hide(); CM.go(CM.MAP + '?q=' + encodeURIComponent(s.lat + ',' + s.lon) + '&n=' + encodeURIComponent(s.name) + '&m=go'); });
  tap('csX', function () { hide(); call('suggestSkip', s.name); });
  setTimeout(hide, 25000);
};

CM.start = function () {
  try { CM.intro(); } catch (e) {}
  setTimeout(function () { try { CM.suggest(); } catch (e) {} }, 4500);
  loadCar(); recompute(true); loadRadios();
  emit('car', CM.car()); emit('names');
  tick(true); setInterval(tick, 1000);
  loadWx(false); setInterval(function () { loadWx(false); }, 10 * 60000);
  if (N) call('locationRefresh');
  try { CM.applyLook(); } catch (e) {}
  // بطاقة آخر مشوار (لو ما شفتها)
  setTimeout(function () {
    var t = J('tripLast');
    if (t.km >= 1 && t.seen === false && Date.now() - (t.end || 0) < 12 * 3600e3 && !openName) { call('tripSeen'); CM.open('trip', t); }
  }, 2500);
};
})();
