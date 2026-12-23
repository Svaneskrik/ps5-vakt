window.ART = window.ART || {};
/* Tikos tallreise – world art: foods, props, scenes, icons.
   Classic script, ES2019. Plain SVG strings. */
(function (A) {
  'use strict';

  /* ---------- colour utils ---------- */
  function h2r(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function r2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2;
    if (mx !== mn) {
      var d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }
  function hsl2hex(h, s, l) {
    function f(p, q, t) {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    var r, g, b;
    if (s === 0) { r = g = b = l; } else {
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
      r = f(p, q, h + 1 / 3); g = f(p, q, h); b = f(p, q, h - 1 / 3);
    }
    function x(v) { var t = Math.round(v * 255).toString(16); return t.length < 2 ? '0' + t : t; }
    return '#' + x(r) + x(g) + x(b);
  }
  var _cache = {};
  function shade(hex, dl) {
    var k = hex + dl;
    if (_cache[k]) return _cache[k];
    var c = h2r(hex), x = r2hsl(c[0], c[1], c[2]);
    var l = Math.max(0, Math.min(1, x[2] + dl));
    var s = dl < 0 ? Math.min(1, x[1] * 1.04 + 0.02) : x[1];
    return (_cache[k] = hsl2hex(x[0], s, l));
  }
  function dk(h, a) { return shade(h, -(a == null ? 0.25 : a)); }
  function lt(h, a) { return shade(h, a == null ? 0.14 : a); }

  /* ---------- svg helpers ---------- */
  function r1(v) { return Math.round(v * 10) / 10; }
  // fill + outline attributes; w===0 → no stroke
  function F(f, w, sc) {
    if (w === 0) return ' fill="' + f + '"';
    return ' fill="' + f + '" stroke="' + (sc || dk(f)) + '" stroke-width="' + (w == null ? 4 : w) + '" stroke-linejoin="round" stroke-linecap="round"';
  }
  function X(ex) { return ex ? ' ' + ex : ''; }
  function p(d, f, w, sc, ex) { return '<path d="' + d + '"' + F(f, w, sc) + X(ex) + '/>'; }
  function cir(cx, cy, r, f, w, sc, ex) { return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '"' + F(f, w, sc) + X(ex) + '/>'; }
  function ell(cx, cy, rx, ry, f, w, sc, ex) { return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '"' + F(f, w, sc) + X(ex) + '/>'; }
  function rect(x, y, w, h, rx, f, sw, sc, ex) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + rx + '"' + F(f, sw, sc) + X(ex) + '/>'; }
  function ln(d, col, w, ex) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + X(ex) + '/>'; }
  function hl(d, op) { return '<path d="' + d + '" fill="#fff" opacity="' + (op || 0.42) + '"/>'; }
  function sd(d, col, op) { return '<path d="' + d + '" fill="' + col + '" opacity="' + (op || 0.2) + '"/>'; }
  function g(inner, tr, ex) { return '<g' + (tr ? ' transform="' + tr + '"' : '') + X(ex) + '>' + inner + '</g>'; }
  function starPts(cx, cy, ro, ri, n, rot) {
    n = n || 5; rot = rot == null ? -90 : rot;
    var s = '';
    for (var i = 0; i < n * 2; i++) {
      var a = (rot + i * 180 / n) * Math.PI / 180, r = i % 2 ? ri : ro;
      s += (i ? 'L' : 'M') + r1(cx + Math.cos(a) * r) + ' ' + r1(cy + Math.sin(a) * r) + ' ';
    }
    return s + 'Z';
  }
  function circD(cx, cy, r) { // circle as path (for evenodd)
    return 'M' + r1(cx - r) + ' ' + cy + ' a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0 a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z';
  }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var FONT = "'Baloo 2','Nunito','Arial Rounded MT Bold','Helvetica Rounded',Arial,sans-serif";
  function txt(x, y, s, size, fill, ex) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + FONT + '" font-weight="900" font-size="' + size + '" fill="' + fill + '"' + X(ex) + '>' + s + '</text>';
  }

  /* =========================================================
     FOODS  (viewBox 0 0 100 100, no defs)
     ========================================================= */
  var FOODS = {
    notte: { name: 'nøtt', color: '#C27A3C' },
    jordbaer: { name: 'jordbær', color: '#F4475A' },
    eple: { name: 'eple', color: '#DE3A2C' },
    sopp: { name: 'sopp', color: '#EF5238' },
    blabaer: { name: 'blåbær', color: '#4E66D6' },
    kirsebaer: { name: 'kirsebær', color: '#C81E44' },
    honning: { name: 'honning', color: '#F2A324' },
    reke: { name: 'reke', color: '#FF8D7E' },
    kjeks: { name: 'kjeks', color: '#DDA25F' },
    fisk: { name: 'fisk', color: '#36A6F2' },
    brod: { name: 'brød', color: '#D08F4E' },
    iskrem: { name: 'iskrem', color: '#6FD8BE' },
    gulrot: { name: 'gulrot', color: '#FF8A26' },
    kloever: { name: 'kløver', color: '#43B04A' },
    mais: { name: 'mais', color: '#FFD338' },
    paere: { name: 'pære', color: '#B4D94A' },
    smultring: { name: 'smultring', color: '#FF6FB0' },
    ost: { name: 'ost', color: '#FFC233' },
    banan: { name: 'banan', color: '#FFE04E' },
    pizza: { name: 'pizza', color: '#F5A23C' },
    vannmelon: { name: 'vannmelon', color: '#FF5470' },
    stjernebaer: { name: 'stjernebær', color: '#FFD43B' },
    batteri: { name: 'batteri', color: '#9466F0' },
    muffin: { name: 'muffin', color: '#8A5636' }
  };
  var FOOD_KEYS = Object.keys(FOODS);
  var GREEN = '#58B947', STEM = '#8A5A33';

  var FD = {
    notte: function () {
      var c = FOODS.notte.color;
      return p('M44 22 C34 12 24 12 18 16 C24 24 34 26 44 22Z', GREEN, 3.5) +
        p('M50 20 C70 20 84 38 84 58 C84 78 69 90 50 90 C31 90 16 78 16 58 C16 38 30 20 50 20Z', c) +
        sd('M79 50 C84 70 72 86 52 87 C67 79 77 66 79 50Z', dk(c)) +
        ln('M40 28 C33 42 33 58 37 70', dk(c), 3, 'opacity=".45"') +
        ln('M60 28 C67 42 67 58 63 70', dk(c), 3, 'opacity=".45"') +
        p('M24 76 C30 70 40 68 50 68 C60 68 70 70 76 76 C70 85 61 89 50 89 C39 89 30 85 24 76Z', '#F1CF94', 3.5, dk(c)) +
        p('M47 22 C47 15 49 11 51 8 C53 11 54 15 54 22Z', dk(c, .12), 3) +
        hl('M27 42 C30 32 37 26 45 25 C39 31 35 39 33 49 C29 50 26 47 27 42Z');
    },
    jordbaer: function () {
      var c = FOODS.jordbaer.color, s = '';
      s += p('M50 93 C30 87 11 63 13 42 C15 28 30 23 50 27 C70 23 85 28 87 42 C89 63 70 87 50 93Z', c);
      s += sd('M80 46 C82 64 68 82 52 90 C64 76 74 62 80 46Z', dk(c));
      [[33, 45], [50, 45], [67, 45], [25, 58], [42, 59], [58, 59], [75, 58], [34, 72], [50, 74], [66, 72], [50, 85]].forEach(function (q) {
        s += ell(q[0], q[1], 2.4, 3.6, '#FFE68A', 0);
      });
      s += p('M50 35 C42 36 29 34 22 26 C31 22 39 24 44 27 C42 20 45 14 50 10 C55 14 58 20 56 27 C61 24 69 22 78 26 C71 34 58 36 50 35Z', GREEN, 3.5);
      s += ln('M50 14 C50 10 52 6 55 4', dk(GREEN), 4);
      s += hl('M21 45 C21 37 28 33 36 34 C30 38 27 44 26 52 C23 52 21 49 21 45Z');
      return s;
    },
    eple: function () {
      var c = FOODS.eple.color;
      return p('M50 30 C42 22 22 22 16 40 C10 60 24 91 40 91 C45 91 47 88 50 88 C53 88 55 91 60 91 C76 91 90 60 84 40 C78 22 58 22 50 30Z', c) +
        sd('M79 46 C83 64 72 84 60 87 C70 77 78 63 79 46Z', dk(c)) +
        ln('M50 32 C50 24 52 17 56 11', STEM, 5) +
        p('M55 20 C61 9 75 9 82 13 C76 22 63 25 55 20Z', GREEN, 3.5) +
        hl('M24 46 C26 36 33 31 40 32 C34 37 31 45 30 55 C26 55 23 51 24 46Z');
    },
    sopp: function () {
      var c = FOODS.sopp.color;
      return p('M36 60 C34 72 31 82 35 87 C41 92 59 92 65 87 C69 82 66 72 64 60Z', '#F8EBD3', 4, '#C7A983') +
        sd('M58 64 C60 74 62 82 60 88 C64 86 66 84 65 80 C65 74 63 68 62 62Z', '#A9875E', .25) +
        p('M9 56 C9 30 29 13 50 13 C71 13 91 30 91 56 C91 63 84 65 50 65 C16 65 9 63 9 56Z', c) +
        cir(30, 40, 7, '#FFF7EE', 0) + cir(53, 26, 5.5, '#FFF7EE', 0) + cir(70, 45, 7.5, '#FFF7EE', 0) + cir(48, 51, 4.5, '#FFF7EE', 0) + cir(80, 31, 3.5, '#FFF7EE', 0) +
        sd('M84 44 C88 52 88 58 84 60 C72 62 70 60 84 44Z', dk(c), .2) +
        hl('M18 44 C20 32 28 24 38 20 C33 27 28 35 26 45 C22 47 18 47 18 44Z', .4);
    },
    blabaer: function () {
      var c = FOODS.blabaer.color, s = '';
      function berry(x, y, r) {
        return cir(x, y, r, c) +
          sd('M' + (x + r * .75) + ' ' + (y - r * .2) + ' C' + (x + r * .8) + ' ' + (y + r * .7) + ' ' + (x + r * .1) + ' ' + (y + r * .95) + ' ' + (x - r * .45) + ' ' + (y + r * .8) + ' C' + (x + r * .3) + ' ' + (y + r * .5) + ' ' + (x + r * .7) + ' ' + (y + r * .2) + ' ' + (x + r * .75) + ' ' + (y - r * .2) + 'Z', dk(c), .25) +
          p(starPts(x, y - r * .42, 5.5, 2.6, 5), dk(c, .2), 2, dk(c, .3)) +
          ell(x - r * .45, y - r * .35, r * .2, r * .3, '#fff', 0, null, 'opacity=".45" transform="rotate(30 ' + r1(x - r * .45) + ' ' + r1(y - r * .35) + ')"');
      }
      s += p('M56 20 C61 9 74 8 81 12 C75 21 64 24 56 20Z', GREEN, 3.5);
      s += ln('M50 22 C52 16 54 14 58 18', dk(GREEN), 3.5);
      s += berry(50, 38, 20) + berry(31, 66, 20) + berry(69, 66, 20);
      return s;
    },
    kirsebaer: function () {
      var c = FOODS.kirsebaer.color, s = '';
      s += ln('M33 55 C35 38 46 24 57 13', '#5E922F', 4.5);
      s += ln('M66 57 C67 42 62 26 57 13', '#5E922F', 4.5);
      s += p('M57 13 C66 4 80 6 87 12 C79 21 65 21 57 13Z', GREEN, 3.5);
      [[32, 70], [67, 72]].forEach(function (q) {
        var x = q[0], y = q[1];
        s += p('M' + x + ' ' + (y - 13) + ' C' + (x + 6) + ' ' + (y - 21) + ' ' + (x + 20) + ' ' + (y - 18) + ' ' + (x + 20) + ' ' + (y - 2) + ' C' + (x + 20) + ' ' + (y + 12) + ' ' + (x + 10) + ' ' + (y + 19) + ' ' + x + ' ' + (y + 19) + ' C' + (x - 10) + ' ' + (y + 19) + ' ' + (x - 20) + ' ' + (y + 12) + ' ' + (x - 20) + ' ' + (y - 2) + ' C' + (x - 20) + ' ' + (y - 18) + ' ' + (x - 6) + ' ' + (y - 21) + ' ' + x + ' ' + (y - 13) + 'Z', c);
        s += sd('M' + (x + 15) + ' ' + (y - 4) + ' C' + (x + 16) + ' ' + (y + 8) + ' ' + (x + 8) + ' ' + (y + 15) + ' ' + (x - 2) + ' ' + (y + 16) + ' C' + (x + 8) + ' ' + (y + 10) + ' ' + (x + 13) + ' ' + (y + 4) + ' ' + (x + 15) + ' ' + (y - 4) + 'Z', dk(c), .3);
        s += ell(x - 9, y - 5, 4, 6, '#fff', 0, null, 'opacity=".45" transform="rotate(25 ' + (x - 9) + ' ' + (y - 5) + ')"');
      });
      return s;
    },
    honning: function () {
      var c = '#E3963A', h = FOODS.honning.color;
      return ln('M58 40 L77 9', dk('#B47A44'), 10) + ln('M58 40 L77 9', '#C98C52', 5) +
        p('M25 42 C12 52 13 80 30 89 C40 94 60 94 70 89 C87 80 88 52 75 42Z', c) +
        sd('M76 56 C80 72 74 84 60 89 C70 80 75 68 76 56Z', dk(c), .25) +
        rect(20, 30, 60, 15, 7.5, lt(c, .06)) +
        p('M21 40 L79 40 L79 46 C79 52 72 52 72 47 C67 47 65 49 65 56 C65 62 57 62 57 56 L57 48 C51 48 47 48 45 52 C43 58 36 58 36 52 L36 48 C29 48 21 48 21 45Z', h, 3.5, dk(h, .22)) +
        ell(50, 71, 15, 11, '#FFF3D6', 3, dk(c, .1)) +
        p(starPts(50, 71, 7, 3.5, 5).replace(/L/g, 'L'), h, 2.5, dk(h, .22)) +
        hl('M26 56 C28 50 32 47 36 48 C33 54 32 62 33 70 C28 70 25 63 26 56Z', .4);
    },
    reke: function () {
      var c = FOODS.reke.color, d = dk(c);
      return ln('M80 22 C88 14 92 10 92 4', d, 3) + ln('M76 20 C80 10 80 6 76 2', d, 3) +
        p('M55 68 C64 63 76 64 82 72 C76 75 72 79 74 88 C65 90 58 86 55 80Z', lt(c, .04)) +
        p('M68 22 C40 12 14 32 16 56 C18 76 36 87 56 81 L57 67 C44 70 33 63 33 52 C33 39 48 32 64 38Z', c) +
        cir(70, 31, 13, c) +
        ln('M28 31 L38 41 M18 49 L33 51 M23 67 L36 61 M38 78 L44 67', d, 3, 'opacity=".55"') +
        ln('M48 42 L50 50 M42 46 L45 53', d, 2.5, 'opacity=".5"') +
        cir(74, 28, 3.6, '#2A2340', 0) + cir(75.2, 26.8, 1.2, '#fff', 0) +
        hl('M22 46 C24 34 34 25 46 22 C38 30 31 38 29 49 C26 50 22 50 22 46Z', .4);
    },
    kjeks: function () {
      var c = FOODS.kjeks.color, ch = '#6B3D22', s = '';
      s += p('M50 14 C66 13 86 26 86 50 C87 70 72 87 50 87 C29 88 13 72 14 51 C13 30 31 14 50 14Z', c);
      s += sd('M80 48 C82 68 68 84 50 84 C66 76 77 64 80 48Z', dk(c), .25);
      [[36, 38, 6, 5, 20], [59, 30, 5, 4, -10], [67, 53, 6, 5, 40], [42, 61, 6.5, 5, -20], [57, 74, 5, 4, 10], [27, 56, 4, 3.5, 0], [50, 47, 3.5, 3, 0], [72, 70, 3.5, 3, 0]].forEach(function (q) {
        s += ell(q[0], q[1], q[2], q[3], ch, 0, null, 'transform="rotate(' + q[4] + ' ' + q[0] + ' ' + q[1] + ')"');
      });
      s += hl('M22 46 C24 32 34 22 47 19 C40 26 32 35 29 48 C25 50 22 49 22 46Z', .38);
      return s;
    },
    fisk: function () {
      var c = FOODS.fisk.color, d = dk(c);
      return p('M38 33 C42 19 58 17 64 31Z', dk(c, .05), 3.5) +
        p('M44 70 C48 80 58 80 60 70Z', dk(c, .05), 3.5) +
        p('M12 52 C20 30 50 22 68 40 L88 25 C85 40 85 62 88 78 L68 63 C50 81 20 74 12 52Z', c) +
        p('M20 60 C32 71 52 72 63 62 C50 65 34 65 20 60Z', '#C8EBFF', 0) +
        ln('M44 40 C48 48 48 56 44 63', d, 3, 'opacity=".5"') +
        ln('M54 40 C57 48 57 56 54 63', d, 3, 'opacity=".35"') +
        cir(28, 47, 7.5, '#fff', 2.5, d) + cir(26.5, 47.5, 3.8, '#1E2540', 0) +
        ln('M18 58 C21 60 24 60 26 58', d, 2.5) +
        hl('M24 38 C32 30 44 27 54 29 C44 32 36 36 30 42 C26 43 23 41 24 38Z', .45);
    },
    brod: function () {
      var c = '#C98443', in_ = '#FBE3AE';
      return p('M22 84 L22 44 C9 40 9 15 29 11 C39 8 45 13 50 13 C55 13 61 8 71 11 C91 15 91 40 78 44 L78 84 C78 89 74 91 70 91 L30 91 C26 91 22 89 22 84Z', c) +
        p('M30 82 L30 39 C20 36 19 22 31 19 C40 17 44 21 50 21 C56 21 60 17 69 19 C81 22 80 36 70 39 L70 82Z', in_, 0) +
        sd('M62 40 C66 56 66 72 62 82 L70 82 L70 40Z', dk(in_, .2), .22) +
        ell(42, 50, 2.5, 2, dk(in_, .18), 0) + ell(56, 62, 3, 2.2, dk(in_, .18), 0) + ell(45, 72, 2, 1.6, dk(in_, .18), 0) + ell(58, 36, 2, 1.6, dk(in_, .18), 0) +
        hl('M33 34 C33 27 37 24 42 24 C38 29 37 34 37 42 C34 42 33 38 33 34Z', .5);
    },
    iskrem: function () {
      var c = FOODS.iskrem.color, cone = '#E8AE62', s = '';
      s += p('M28 54 L50 95 L72 54Z', cone);
      s += ln('M36 62 L58 82 M44 58 L64 72 M58 58 L40 78 M68 60 L48 88', dk(cone, .18), 2.6, 'opacity=".7"');
      s += p('M22 56 C13 52 15 37 26 34 C27 21 43 15 54 21 C67 16 83 24 80 39 C89 44 85 57 76 57 C72 63 66 57 62 61 C56 65 52 59 46 61 C40 63 36 57 30 59 C26 59 22 59 22 56Z', c);
      s += sd('M74 37 C80 44 80 52 74 54 C70 54 70 50 74 37Z', dk(c), .25);
      [[36, 44, 20], [52, 35, -15], [64, 47, 30], [46, 52, 0], [70, 33, 60]].forEach(function (q) {
        s += rect(q[0] - 3, q[1] - 1.8, 6, 3.6, 1.8, '#6B3D22', 0, null, 'transform="rotate(' + q[2] + ' ' + q[0] + ' ' + q[1] + ')"');
      });
      s += ln('M58 12 C59 8 62 5 66 4', '#5E922F', 3);
      s += cir(56, 18, 7, '#E5304A', 3);
      s += cir(53.5, 16, 2, '#fff', 0, null, 'opacity=".6"');
      s += hl('M24 44 C25 36 32 31 39 30 C34 35 31 40 30 48 C26 49 24 47 24 44Z', .45);
      return s;
    },
    gulrot: function () {
      var c = FOODS.gulrot.color, d = dk(c);
      var s = p('M50 30 C46 20 44 11 48 4 C54 9 55 18 50 30Z', GREEN, 3.5) +
        p('M47 31 C37 26 29 19 29 10 C38 10 46 19 47 31Z', GREEN, 3.5) +
        p('M53 31 C63 26 71 19 71 10 C62 10 54 19 53 31Z', GREEN, 3.5) +
        p('M30 36 C30 25 70 25 70 36 C70 56 58 79 52 92 C51 95 49 95 48 92 C42 79 30 56 30 36Z', c) +
        sd('M64 40 C64 56 56 74 51 88 C56 78 62 60 64 40Z', d, .3) +
        ln('M35 46 L45 47 M55 58 L64 56 M41 68 L49 69 M51 80 L56 79', d, 3, 'opacity=".55"') +
        hl('M35 36 C35 32 40 30 45 30 C41 34 39 40 39 48 C36 47 35 42 35 36Z', .45);
      return g(s, 'rotate(-28 50 54)');
    },
    kloever: function () {
      var c = FOODS.kloever.color, s = '';
      s += ln('M50 52 C52 66 58 80 66 92', dk(c), 8) + ln('M50 52 C52 66 58 80 66 92', lt(c, .04), 3.5);
      var heart = 'M0 0 C-7 -6 -22 -11 -22 -24 C-22 -33 -13 -37 -7 -35 C-3 -34 -1 -31 0 -28 C1 -31 3 -34 7 -35 C13 -37 22 -33 22 -24 C22 -11 7 -6 0 0Z';
      [0, 120, 240].forEach(function (a) {
        s += g(p(heart, c) + ln('M0 -4 L0 -24', dk(c, .12), 2.5, 'opacity=".6"') + ell(-11, -26, 4, 6, '#fff', 0, null, 'opacity=".4" transform="rotate(-30 -11 -26)"'), 'translate(50 50) rotate(' + a + ')');
      });
      s += cir(50, 50, 3.5, dk(c, .1), 0);
      return s;
    },
    mais: function () {
      var c = FOODS.mais.color, hu = '#6CC04A', d = dk(c, .2);
      var s = p('M50 10 C64 10 70 30 70 50 C70 70 62 84 50 84 C38 84 30 70 30 50 C30 30 36 10 50 10Z', c, 4, dk(c));
      s += ln('M33 30 C44 33 56 33 67 30 M31 42 C44 45 56 45 69 42 M30 54 C44 57 56 57 70 54 M32 66 C44 69 56 69 68 66', d, 2.4, 'opacity=".55"');
      s += ln('M42 13 C39 30 39 60 42 82 M50 10 L50 84 M58 13 C61 30 61 60 58 82', d, 2.4, 'opacity=".55"');
      s += hl('M37 26 C38 18 42 14 46 14 C43 22 42 32 41 44 C37 44 36 34 37 26Z', .5);
      s += p('M50 94 C28 90 16 70 18 44 C27 57 36 69 50 77Z', hu);
      s += p('M50 94 C72 90 84 70 82 44 C73 57 64 69 50 77Z', lt(hu, .05));
      s += ln('M50 94 L50 99', dk(hu), 5);
      return g(s, 'rotate(18 50 52)');
    },
    paere: function () {
      var c = FOODS.paere.color;
      return ln('M50 24 C50 17 52 11 55 7', STEM, 5) +
        p('M54 16 C60 6 72 6 78 10 C72 18 62 21 54 16Z', '#4FA83C', 3.5) +
        p('M50 22 C59 22 61 32 63 40 C66 50 83 56 83 72 C83 86 69 94 50 94 C31 94 17 86 17 72 C17 56 34 50 37 40 C39 32 41 22 50 22Z', c) +
        sd('M76 62 C80 76 72 88 56 90 C68 84 76 74 76 62Z', dk(c), .25) +
        ell(68, 78, 3, 2, dk(c, .15), 0, null, 'opacity=".5"') + ell(40, 84, 2.4, 1.8, dk(c, .15), 0, null, 'opacity=".5"') +
        hl('M26 66 C28 58 34 53 40 52 C36 58 33 64 32 74 C28 74 25 71 26 66Z', .45);
    },
    smultring: function () {
      var c = FOODS.smultring.color, dough = '#E7A55E', s = '';
      s += p(circD(50, 52, 38) + ' ' + circD(50, 52, 10), dough, 4, null, 'fill-rule="evenodd"');
      // wavy icing ring
      var d = '', N = 40;
      for (var i = 0; i <= N; i++) {
        var a = i / N * Math.PI * 2, r = 31 + 2.6 * Math.sin(a * 9) + (Math.sin(a * 9) < -0.6 ? -1.5 : 0);
        d += (i ? 'L' : 'M') + r1(50 + Math.cos(a) * r) + ' ' + r1(50 + Math.sin(a) * r) + ' ';
      }
      d += 'Z ' + circD(50, 50, 15);
      s += p(d, c, 3.5, null, 'fill-rule="evenodd"');
      var cols = ['#FFFFFF', '#FFE45C', '#5CC8F5', '#7ED957', '#FFFFFF', '#9B7BFF'];
      for (var k = 0; k < 12; k++) {
        var aa = (k / 12) * Math.PI * 2 + 0.3, rr = k % 2 ? 21 : 26;
        var x = 50 + Math.cos(aa) * rr, y = 50 + Math.sin(aa) * rr;
        s += rect(x - 4, y - 1.6, 8, 3.2, 1.6, cols[k % 6], 0, null, 'transform="rotate(' + Math.round(aa * 57 + 50 * (k % 3)) + ' ' + r1(x) + ' ' + r1(y) + ')"');
      }
      s += hl('M24 40 C28 30 36 24 44 22 C38 28 33 34 30 44 C26 45 23 44 24 40Z', .45);
      return s;
    },
    ost: function () {
      var c = FOODS.ost.color, top = '#FFDC6A', hole = dk(c, .12);
      return p('M11 54 L88 40 L88 80 C88 84 86 86 82 86 L15 88 C12 88 11 86 11 84Z', c) +
        p('M11 54 L68 21 C76 18 88 27 88 40Z', top) +
        sd('M78 44 L88 42 L88 80 C88 84 86 86 82 86 L76 86Z', dk(c), .2) +
        ell(33, 70, 7, 6, hole, 0) + ell(58, 61, 5, 4.6, hole, 0) + ell(70, 77, 5.5, 4.4, hole, 0) + ell(20, 79, 3.5, 3.2, hole, 0) + ell(46, 81, 3, 2.6, hole, 0) +
        ell(62, 33, 5, 2.6, dk(top, .1), 0) + ell(42, 42, 3.4, 1.8, dk(top, .1), 0) +
        hl('M22 52 L60 30 C56 36 44 44 26 55Z', .5);
    },
    banan: function () {
      var c = FOODS.banan.color, d = dk(c);
      return p('M14 22 C6 66 42 96 86 80 C92 78 92 68 85 66 C60 69 38 50 34 22 C33 15 15 15 14 22Z', c, 4, dk(c, .3)) +
        sd('M85 67 C58 71 36 52 33 28 C36 58 58 76 86 73Z', '#C98A1E', .35) +
        ln('M22 30 C24 56 44 76 74 77', d, 3, 'opacity=".35"') +
        rect(17, 12, 13, 11, 3, '#8A6A2E', 3) +
        ell(88, 73, 3.5, 4.5, '#6B4F22', 0) +
        hl('M18 32 C18 54 30 70 46 80 C30 74 20 58 18 32Z', .55);
    },
    pizza: function () {
      var cheese = '#FFB547', crust = '#DE9A55', pep = '#E0473E';
      return p('M15 26 L85 26 L53 91 C51.5 94 48.5 94 47 91Z', cheese, 4, dk(cheese, .22)) +
        p('M70 34 C72 44 70 50 66 52 C64 46 64 40 66 34Z', lt(cheese, .1), 0, null, 'opacity=".9"') +
        p('M9 22 C9 12 91 12 91 22 C91 31 86 33 80 31 L20 31 C14 33 9 31 9 22Z', crust) +
        cir(36, 44, 7.5, pep, 3) + cir(60, 47, 6.5, pep, 3) + cir(48, 66, 6, pep, 3) +
        ell(33, 42, 2, 1.5, '#fff', 0, null, 'opacity=".5"') +
        p('M60 60 C63 56 68 58 66 62 C64 65 61 64 60 60Z', '#4EA83A', 0) + p('M30 34 C33 30 38 32 36 36 C34 39 31 38 30 34Z', '#4EA83A', 0) +
        hl('M18 20 C22 16 34 15 44 16 C34 18 26 20 20 24 C18 24 17 22 18 20Z', .5);
    },
    vannmelon: function () {
      var c = FOODS.vannmelon.color, rind = '#43A648', seed = '#3A2230', s = '';
      s += p('M50 8 L93 72 C80 91 20 91 7 72Z', rind);
      s += p('M50 14 L86 68 C74 81 26 81 14 68Z', '#E6F7C2', 0);
      s += p('M50 15 L83 64 C72 75 28 75 17 64Z', c, 3.5);
      [[50, 34], [41, 50], [59, 50], [32, 62], [50, 63], [68, 62]].forEach(function (q) {
        s += ell(q[0], q[1], 2.4, 3.8, seed, 0);
      });
      s += sd('M74 52 L83 64 C76 71 66 74 56 75 C66 70 72 62 74 52Z', dk(c), .25);
      s += hl('M47 22 L30 52 C28 54 25 54 25 51 Z', .4);
      s += ln('M20 80 C35 86 65 86 80 80', dk(rind, .1), 2.5, 'opacity=".5"');
      return s;
    },
    stjernebaer: function () {
      var c = FOODS.stjernebaer.color;
      return cir(50, 52, 46, '#FFE680', 0, null, 'opacity=".28"') +
        cir(50, 52, 37, '#FFF3B0', 0, null, 'opacity=".5"') +
        p(starPts(50, 54, 35, 17, 5), c, 5, '#E0A315') +
        sd('M62 58 L76 46 L66 62 L70 80 L54 70Z', '#E0A315', .25) +
        hl(starPts(42, 44, 9, 4, 5), .55) +
        p(starPts(84, 18, 7, 2.2, 4, 0), '#FFFFFF', 0) + p(starPts(16, 82, 5, 1.6, 4, 0), '#FFFFFF', 0) +
        cir(18, 24, 2.5, '#FFF7C9', 0) + cir(85, 80, 2, '#FFF7C9', 0);
    },
    batteri: function () {
      var c = FOODS.batteri.color, d = dk(c);
      return rect(39, 9, 22, 12, 4, '#CBD2DE', 4, '#8A96AA') +
        rect(22, 18, 56, 74, 14, c) +
        sd('M66 22 C72 24 74 30 74 34 L74 80 C74 86 70 88 64 88 L58 88 C66 84 68 78 68 72 L68 30 C68 27 67 24 66 22Z', d, .3) +
        rect(30, 70, 40, 14, 6, lt(c, .12), 0) +
        p('M55 27 L35 56 L48 56 L43 80 L65 47 L52 47 L58 27Z', '#FFD43B', 3.5, '#D19B12') +
        hl('M28 32 C28 26 31 23 36 23 C34 28 33 40 33 56 C29 56 28 50 28 32Z', .45);
    },
    muffin: function () {
      var cup = '#4FB3E8', top = FOODS.muffin.color, s = '';
      s += p('M21 54 L79 54 L71 90 C70.5 93 68.5 94 66 94 L34 94 C31.5 94 29.5 93 29 90Z', cup);
      s += ln('M37 58 L40 92 M50 58 L50 92 M63 58 L60 92', dk(cup, .2), 3, 'opacity=".55"');
      s += sd('M70 56 L79 54 L71 90 C70.5 93 68.5 94 66 94 L64 94Z', dk(cup), .2);
      s += p('M15 56 C9 52 11 40 21 36 C21 21 37 14 50 18 C63 14 79 21 79 36 C89 40 91 52 85 56 C70 62 30 62 15 56Z', top);
      [[34, 34], [54, 28], [66, 44], [42, 48], [26, 48], [74, 52]].forEach(function (q, i) {
        s += ell(q[0], q[1], 3.5, 2.6, dk(top, .14), 0, null, 'transform="rotate(' + (i * 37) + ' ' + q[0] + ' ' + q[1] + ')"');
      });
      s += cir(50, 15, 6.5, '#E5304A', 3);
      s += cir(48, 13, 1.8, '#fff', 0, null, 'opacity=".6"');
      s += hl('M20 44 C22 34 30 28 38 26 C33 32 29 38 28 46 C24 48 20 48 20 44Z', .4);
      return s;
    }
  };

  function foodInner(key) { return (FD[key] || FD.notte)(); }
  A.FOODS = FOODS;
  A.FOOD_KEYS = FOOD_KEYS;
  A.food = function (key) {
    return '<svg class="fd" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + foodInner(key) + '</svg>';
  };

  /* =========================================================
     PROPS
     ========================================================= */
  function sv(vb, inner, cls) {
    return '<svg class="' + (cls || 'pr') + '" viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function coin(v) {
    var gold = v >= 10;
    var R = { 1: 36, 5: 44, 10: 39, 20: 47 }[v];
    var base = gold ? '#F4C24F' : '#CDD5E0', rim = gold ? '#B98418' : '#8C98AA', ink = gold ? '#7A520E' : '#46536A';
    var face = gold ? '#FFD86E' : '#E3E8EF';
    var s = '';
    var hole = gold ? 0 : Math.round(R * 0.15);
    var disc = circD(50, 50, R) + (hole ? ' ' + circD(50, 50, hole) : '');
    s += p(disc, base, 4, rim, 'fill-rule="evenodd"');
    if (v === 20 || v === 5) s += cir(50, 50, R - 2.5, 'none', 2.5, rim, 'stroke-dasharray="1.5 3.2" opacity=".55"');
    var inner = circD(50, 50, R - 6) + (hole ? ' ' + circD(50, 50, hole + 3) : '');
    s += p(inner, face, 2, rim, 'fill-rule="evenodd" stroke-opacity=".45"');
    // shade + highlight
    s += sd('M' + (50 + R * .78) + ' ' + (50 + R * .1) + ' A' + R * .82 + ' ' + R * .82 + ' 0 0 1 ' + (50 - R * .1) + ' ' + (50 + R * .78) + ' A' + R * .7 + ' ' + R * .7 + ' 0 0 0 ' + (50 + R * .78) + ' ' + (50 + R * .1) + 'Z', rim, .22);
    s += hl('M' + r1(50 - R * .8) + ' ' + r1(50 - R * .05) + ' A' + R * .82 + ' ' + R * .82 + ' 0 0 1 ' + r1(50 + R * .05) + ' ' + r1(50 - R * .8) + ' A' + R * .68 + ' ' + R * .68 + ' 0 0 0 ' + r1(50 - R * .8) + ' ' + r1(50 - R * .05) + 'Z', .5);
    var num = String(v);
    var ex = 'stroke="' + (gold ? '#FFF1BF' : '#FFFFFF') + '" stroke-width="3" paint-order="stroke" stroke-linejoin="round"';
    if (hole) {
      var fs = Math.round(R * 0.74);
      s += txt(50, r1(50 - hole - 3), num, fs, ink, ex);
      s += txt(50, r1(50 + hole + R * 0.4), 'kr', Math.round(R * 0.32), ink, 'opacity=".8"');
    } else {
      var fs2 = Math.round(R * (num.length > 1 ? 1.02 : 1.2));
      s += txt(50, r1(50 + fs2 * 0.30), num, fs2, ink, ex);
      s += txt(50, r1(50 + R * 0.74), 'kr', Math.round(R * 0.26), ink, 'opacity=".75"');
    }
    return sv('0 0 100 100', s, 'pr coin');
  }

  var WOOD = '#D9A060';
  function crate(o) {
    var food = o && o.food, s = '';
    var W = WOOD, back = '#B8783F';
    s += rect(8, 8, 184, 86, 10, back, 4, dk(back, .2));
    s += ln('M12 30 L188 30 M12 52 L188 52 M12 74 L188 74', dk(back, .15), 2.5, 'opacity=".5"');
    if (food) {
      var inner = foodInner(food);
      for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++) {
        s += '<svg x="' + r1(17 + c * 33.4) + '" y="' + (15 + r * 35) + '" width="33" height="33" viewBox="0 0 100 100">' + inner + '</svg>';
      }
    }
    s += rect(3, 4, 194, 12, 6, W);
    s += rect(3, 84, 194, 13, 6, W);
    s += rect(3, 4, 13, 93, 6, lt(W, .03));
    s += rect(184, 4, 13, 93, 6, W);
    s += sd('M186 10 L194 10 L194 92 L186 92Z', dk(W), .25);
    s += ln('M24 89 L60 89 M90 90 L150 90 M30 9 L80 9 M120 10 L170 10', dk(W, .15), 2, 'opacity=".55"');
    [[9.5, 10], [190.5, 10], [9.5, 90.5], [190.5, 90.5]].forEach(function (q) { s += cir(q[0], q[1], 2.2, dk(W, .3), 0); });
    s += hl('M20 6 L100 6 C70 8 40 9 20 10Z', .5);
    return sv('0 0 200 100', s, 'pr kasse');
  }

  function lid(o) {
    var c = (o && o.color) || '#D6DEEA', s = '';
    s += rect(140, 20, 20, 16, 5, dk(c, .06));
    s += ell(150, 18, 19, 11, lt(c, .04));
    s += hl('M138 16 C140 11 146 9 152 9 C146 12 143 14 142 18Z', .6);
    s += p('M30 136 C30 72 84 34 150 34 C216 34 270 72 270 136Z', c);
    s += sd('M232 70 C256 92 266 114 266 134 L236 134 C238 112 238 90 232 70Z', dk(c), .22);
    s += hl('M62 118 C64 86 90 60 124 50 C100 66 86 90 82 120Z', .55);
    s += hl('M136 44 C142 42 150 41 156 42 C150 44 144 45 138 47Z', .5);
    s += rect(12, 128, 276, 24, 12, dk(c, .1));
    s += hl('M24 133 L270 133 C200 136 90 137 24 138Z', .45);
    return sv('0 0 300 160', s, 'pr lokk');
  }

  function stone(o) {
    var top = '#D3DAE3', side = '#9AA6B6', s = '';
    s += ell(50, 46, 47, 12, '#33506E', 0, null, 'opacity=".14"');
    s += p('M5 30 C5 46 26 52 50 52 C74 52 95 46 95 30 C95 20 76 14 50 14 C24 14 5 20 5 30Z', side, 4, dk(side, .22));
    s += p('M9 27 C9 19 28 12 50 12 C72 12 91 19 91 27 C91 35 72 40 50 40 C28 40 9 35 9 27Z', top, 3, dk(top, .14));
    s += hl('M18 24 C22 18 34 15 46 15 C36 18 26 21 22 27 C19 28 17 27 18 24Z', .6);
    if (o && o.n != null) s += txt(50, 35, String(o.n), 24, '#3A4A60');
    return sv('0 0 100 60', s, 'pr stein');
  }

  function flower(o) {
    var v = ((o && o.v) || 0) % 8, s = '';
    var stemC = '#4FA83C', lf = '#62BC4C';
    var top = [34, 30, 26, 22, 34, 20, 30, 34][v];
    s += ln('M30 98 C31 80 29 ' + (top + 30) + ' 30 ' + (top + 6), dk(stemC, .12), 6);
    s += ln('M30 98 C31 80 29 ' + (top + 30) + ' 30 ' + (top + 6), stemC, 2.4);
    s += p('M30 86 C22 84 14 76 12 66 C22 66 28 74 30 86Z', lf, 3);
    s += p('M31 76 C38 72 46 66 48 56 C38 58 32 66 31 76Z', lf, 3);
    var cx = 30, cy = top, k;
    if (v === 0) { // tulip
      var c0 = '#F2484B';
      s += p('M16 ' + (cy - 12) + ' C14 ' + (cy + 4) + ' 20 ' + (cy + 14) + ' 30 ' + (cy + 14) + ' C40 ' + (cy + 14) + ' 46 ' + (cy + 4) + ' 44 ' + (cy - 12) + ' L37 ' + (cy - 4) + ' L30 ' + (cy - 15) + ' L23 ' + (cy - 4) + 'Z', c0);
      s += p('M23 ' + (cy - 4) + ' L30 ' + (cy - 15) + ' L37 ' + (cy - 4) + ' C35 ' + (cy + 6) + ' 25 ' + (cy + 6) + ' 23 ' + (cy - 4) + 'Z', lt(c0, .08), 0);
      s += hl('M19 ' + (cy - 4) + ' C19 ' + (cy - 9) + ' 21 ' + (cy - 10) + ' 22 ' + (cy - 8) + ' C22 ' + (cy - 2) + ' 22 ' + (cy + 4) + ' 23 ' + (cy + 8) + ' C20 ' + (cy + 6) + ' 19 ' + (cy + 2) + ' 19 ' + (cy - 4) + 'Z', .45);
    } else if (v === 1) { // daisy
      for (k = 0; k < 10; k++) s += ell(cx, cy - 12, 4.6, 9, '#FFFFFF', 2.5, '#C9CFDD', 'transform="rotate(' + k * 36 + ' ' + cx + ' ' + cy + ')"');
      s += cir(cx, cy, 7, '#FFC93A', 3);
      s += cir(cx - 2, cy - 2, 2, '#fff', 0, null, 'opacity=".5"');
    } else if (v === 2) { // bluebell (blåklokke)
      var c2 = '#6E7FEA';
      s = s.replace(/<path d="M30 98 C31 80 29 [^"]+"[^>]*\/>/g, '');
      s = ln('M30 98 C31 70 30 40 34 26 C38 18 44 18 46 24', dk(stemC, .12), 5.5) + ln('M30 98 C31 70 30 40 34 26 C38 18 44 18 46 24', stemC, 2.2) + s;
      [[46, 30, 1], [22, 44, 1]].forEach(function (q, i) {
        var x = q[0], y = q[1];
        if (i === 1) s += ln('M31 52 C26 46 23 42 22 38', stemC, 3);
        s += p('M' + (x - 9) + ' ' + (y + 12) + ' C' + (x - 9) + ' ' + y + ' ' + (x - 6) + ' ' + (y - 6) + ' ' + x + ' ' + (y - 6) + ' C' + (x + 6) + ' ' + (y - 6) + ' ' + (x + 9) + ' ' + y + ' ' + (x + 9) + ' ' + (y + 12) + ' L' + (x + 6) + ' ' + (y + 9) + ' L' + (x + 3) + ' ' + (y + 13) + ' L' + x + ' ' + (y + 9) + ' L' + (x - 3) + ' ' + (y + 13) + ' L' + (x - 6) + ' ' + (y + 9) + 'Z', c2, 3);
        s += hl('M' + (x - 5) + ' ' + (y + 6) + ' C' + (x - 5) + ' ' + y + ' ' + (x - 3) + ' ' + (y - 3) + ' ' + x + ' ' + (y - 3) + ' C' + (x - 2) + ' ' + y + ' ' + (x - 2) + ' ' + (y + 4) + ' ' + (x - 2) + ' ' + (y + 7) + 'Z', .45);
      });
    } else if (v === 3) { // sunflower
      for (k = 0; k < 12; k++) s += ell(cx, cy - 15, 5, 10, '#FFC928', 2.5, '#D99A12', 'transform="rotate(' + k * 30 + ' ' + cx + ' ' + cy + ')"');
      s += cir(cx, cy, 10, '#7A4A2A', 3);
      s += cir(cx - 3, cy - 3, 1.6, '#C08A5A', 0) + cir(cx + 3, cy, 1.6, '#C08A5A', 0) + cir(cx - 1, cy + 4, 1.6, '#C08A5A', 0);
    } else if (v === 4) { // cosmos (pink)
      for (k = 0; k < 6; k++) s += p('M' + cx + ' ' + cy + ' C' + (cx - 9) + ' ' + (cy - 6) + ' ' + (cx - 8) + ' ' + (cy - 18) + ' ' + cx + ' ' + (cy - 18) + ' C' + (cx + 8) + ' ' + (cy - 18) + ' ' + (cx + 9) + ' ' + (cy - 6) + ' ' + cx + ' ' + cy + 'Z', '#FF8CC6', 2.5, null, 'transform="rotate(' + k * 60 + ' ' + cx + ' ' + cy + ')"');
      s += cir(cx, cy, 5.5, '#FFD23E', 2.5);
    } else if (v === 5) { // lupin
      var cols = ['#B88CFF', '#A57AF5', '#9468E8', '#8558DA', '#7A4ECF'];
      for (k = 0; k < 5; k++) {
        var yy = cy + 34 - k * 9, w = 10 - k * 1.4;
        s += cir(cx - w * .7, yy, 5.2 - k * .5, cols[k], 2.5) + cir(cx + w * .7, yy - 2, 5.2 - k * .5, cols[k], 2.5);
      }
      s += cir(cx, cy - 10, 3.5, '#C9A8FF', 2.5);
    } else if (v === 6) { // poppy
      for (k = 0; k < 5; k++) s += cir(cx + Math.cos(k * 1.2566 - 1.57) * 9, cy + Math.sin(k * 1.2566 - 1.57) * 9, 9.5, '#FF8A3D', 3);
      s += cir(cx, cy, 9.5, '#FF8A3D', 0);
      s += cir(cx, cy, 4.5, '#5A2E2A', 0);
      s += hl('M' + (cx - 12) + ' ' + (cy - 6) + ' C' + (cx - 11) + ' ' + (cy - 12) + ' ' + (cx - 6) + ' ' + (cy - 15) + ' ' + (cx - 2) + ' ' + (cy - 15) + ' C' + (cx - 6) + ' ' + (cy - 11) + ' ' + (cx - 9) + ' ' + (cy - 7) + ' ' + (cx - 10) + ' ' + (cy - 3) + 'Z', .45);
    } else { // forget-me-not cluster
      s += ln('M30 50 C26 44 22 42 18 42 M30 48 C34 40 38 38 42 38', stemC, 3);
      [[18, 40, 7], [42, 36, 7], [30, 28, 8.5]].forEach(function (q) {
        for (var j = 0; j < 5; j++) s += cir(q[0] + Math.cos(j * 1.2566 - 1.57) * q[2] * .6, q[1] + Math.sin(j * 1.2566 - 1.57) * q[2] * .6, q[2] * .5, '#7EC8F5', 2, '#4A9CD0');
        s += cir(q[0], q[1], q[2] * .28, '#FFE45C', 0);
      });
    }
    return sv('0 0 60 100', s, 'pr blomst');
  }

  function sign(o) {
    var W = WOOD, s = '';
    s += rect(72, 50, 16, 66, 5, dk(W, .1));
    s += ell(80, 114, 26, 5, '#2B3A2B', 0, null, 'opacity=".15"');
    s += rect(8, 10, 144, 66, 14, W);
    s += sd('M140 14 C146 18 148 24 148 30 L148 64 C148 70 144 72 138 72 L30 72 C80 70 120 66 140 60Z', dk(W), .22);
    s += ln('M22 30 L70 30 M96 28 L136 28 M30 58 L90 58 M110 60 L134 60', dk(W, .14), 2.5, 'opacity=".45"');
    s += cir(20, 22, 2.6, dk(W, .3), 0) + cir(140, 22, 2.6, dk(W, .3), 0) + cir(20, 64, 2.6, dk(W, .3), 0) + cir(140, 64, 2.6, dk(W, .3), 0);
    s += hl('M18 18 L130 18 C100 20 50 22 18 24Z', .5);
    if (o && o.text) s += txt(80, 53, o.text, o.size || 30, '#5A3414');
    return sv('0 0 160 120', s, 'pr skilt');
  }

  function basket(o) {
    var c = '#D9A25B', s = '';
    s += ln('M30 50 C30 4 130 4 130 50', dk(c, .2), 11) + ln('M30 50 C30 4 130 4 130 50', c, 6);
    if (o && o.food) {
      var inner = foodInner(o.food);
      [[34, 10], [60, 4], [86, 10]].forEach(function (q) { s += '<svg x="' + q[0] + '" y="' + q[1] + '" width="40" height="40" viewBox="0 0 100 100">' + inner + '</svg>'; });
    }
    s += p('M14 48 L146 48 L132 100 C131 104 128 106 124 106 L36 106 C32 106 29 104 28 100Z', c);
    s += ln('M20 64 L140 64 M24 80 L136 80 M28 94 L132 94', dk(c, .16), 3, 'opacity=".6"');
    s += ln('M44 52 L46 104 M64 52 L65 104 M84 52 L84 104 M104 52 L103 104 M122 52 L118 104', dk(c, .16), 3, 'opacity=".45"');
    s += sd('M130 52 L146 48 L132 100 C131 104 128 106 124 106 L118 106Z', dk(c), .2);
    s += rect(6, 40, 148, 16, 8, lt(c, .05));
    s += ln('M18 48 L36 48 M50 48 L70 48 M84 48 L104 48 M118 48 L140 48', dk(c, .15), 2.5, 'opacity=".5"');
    s += hl('M16 44 L120 44 C90 46 50 47 16 48Z', .5);
    return sv('0 0 160 110', s, 'pr kurv');
  }

  function plate(o) {
    var s = '';
    s += ell(100, 50, 94, 26, '#2B3A55', 0, null, 'opacity=".12"');
    s += ell(100, 42, 94, 30, '#FFFFFF', 4, '#B9C6D8');
    s += ell(100, 42, 80, 23, 'none', 3, (o && o.color) || '#8CCBF2', 'opacity=".8"');
    s += ell(100, 43, 60, 15, '#EEF3F9', 0);
    s += sd('M150 52 C140 58 120 61 100 61 C130 58 146 54 150 46Z', '#7F90AA', .2);
    s += hl('M28 36 C40 24 70 18 100 17 C70 21 46 28 34 40Z', .9);
    return sv('0 0 200 80', s, 'pr tallerken');
  }

  function bigStar(o) {
    var on = !(o && o.on === false), s = '';
    if (on) {
      var c = '#FFC928';
      s += p(starPts(50, 54, 44, 21, 5), c, 6, '#D18E0E');
      s += p(starPts(50, 54, 30, 15, 5), lt(c, .1), 0);
      s += sd('M66 60 L88 42 L72 64 L80 88 L58 74Z', '#C2800A', .25);
      s += hl('M30 45 L44 40 L50 18 L46 42 L32 50Z', .6);
      s += p(starPts(86, 14, 8, 2.4, 4, 0), '#FFF6CC', 0) + cir(14, 20, 2.6, '#FFF6CC', 0);
    } else {
      s += p(starPts(50, 54, 44, 21, 5), '#E8EBF1', 6, '#B6BFCD');
      s += p(starPts(50, 54, 28, 13.5, 5), 'none', 3, '#CBD2DC', 'stroke-dasharray="4 6"');
    }
    return sv('0 0 100 100', s, 'pr stjerne' + (on ? '' : ' off'));
  }

  A.prop = function (key, o) {
    o = o || {};
    switch (key) {
      case 'mynt1': return coin(1);
      case 'mynt5': return coin(5);
      case 'mynt10': return coin(10);
      case 'mynt20': return coin(20);
      case 'kasse': return crate(o);
      case 'lokk': return lid(o);
      case 'stein': return stone(o);
      case 'blomst': return flower(o);
      case 'skilt': return sign(o);
      case 'kurv': return basket(o);
      case 'tallerken': return plate(o);
      case 'stjerne': return bigStar(o);
    }
    return sv('0 0 100 100', '');
  };

  /* =========================================================
     ICONS (48 box, ink + one accent)
     ========================================================= */
  var INK = '#22304A';
  function iF(f, w) { return f + '" stroke="' + INK + '" stroke-width="' + (w || 3.5) + '" stroke-linejoin="round" stroke-linecap="round'; }
  function ip(d, f, w, ex) { return '<path d="' + d + '" fill="' + iF(f, w) + '"' + X(ex) + '/>'; }
  function il(d, w, col) { return ln(d, col || INK, w || 3.5); }
  function thick(d, acc) { return ln(d, INK, 11) + ln(d, acc, 5); }
  function gearD(cx, cy, ro, ri, n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, t = Math.PI / n;
      var pts = [[ri, a - t * .95], [ro, a - t * .45], [ro, a + t * .45], [ri, a + t * .95]];
      pts.forEach(function (q, j) { s += (i === 0 && j === 0 ? 'M' : 'L') + r1(cx + Math.cos(q[1]) * q[0]) + ' ' + r1(cy + Math.sin(q[1]) * q[0]) + ' '; });
    }
    return s + 'Z';
  }
  var IC = {
    hjem: function () { return rect(31, 8, 6, 12, 2, '#FF8A5B', 3.5, INK) + ip('M6 25 L24 9 L42 25 L38.5 25 L38.5 39 C38.5 40.5 37.5 41.5 36 41.5 L12 41.5 C10.5 41.5 9.5 40.5 9.5 39 L9.5 25Z', '#FF8A5B') + ip('M19.5 41.5 L19.5 32 C19.5 29.5 21.5 28 24 28 C26.5 28 28.5 29.5 28.5 32 L28.5 41.5Z', INK, 2) + hl('M13 27 L24 17 L20 23 L14 30Z', .5); },
    lyd: function () { return ip('M7 18.5 L14.5 18.5 L25 9.5 L25 38.5 L14.5 29.5 L7 29.5Z', '#5BB8F5') + il('M31 18 C34 21 34 27 31 30') + il('M36 12.5 C42.5 19 42.5 29 36 35.5'); },
    tannhjul: function () { return ip(gearD(24, 24, 20, 14.5, 8), '#9FB4D6') + cir(24, 24, 6, '#FFFFFF', 3.5, INK) + hl('M12 18 C14 13 18 10 22 9.5 C19 12 16 15 15 19Z', .5); },
    spill: function () { return ip('M15 9.5 C15 7 17.8 5.8 20 7.2 L39.5 21 C41.5 22.4 41.5 25.6 39.5 27 L20 40.8 C17.8 42.2 15 41 15 38.5Z', '#3CC47C') + hl('M19 13 L23 15.5 L21 30 L19 31Z', .45); },
    tilbake: function () { return ip('M21 8 L5.5 24 L21 40 L21 31 L36 31 C40 31 42.5 28.5 42.5 25 L42.5 23 C42.5 19.5 40 17 36 17 L21 17Z', '#FFB238') + hl('M18 13 L9 23 L13 23 L18 17.5Z', .5); },
    pil: function () { return ip('M27 8 L42.5 24 L27 40 L27 31 L12 31 C8 31 5.5 28.5 5.5 25 L5.5 23 C5.5 19.5 8 17 12 17 L27 17Z', '#3CC47C') + hl('M9 21 C9 20 10 19.5 12 19.5 L26 19.5 L26 22 L11 22Z', .45); },
    eng: function () {
      return ip('M3.5 40 C10 31 38 31 44.5 40 L44.5 42.5 L3.5 42.5Z', '#6CCB5F') +
        ip('M24 32 L24 24 L31 18 L38 24 L38 33', '#FFFFFF', 3) +
        il('M12 36 L12 24', 3) + cir(12, 19, 5.5, '#FFFFFF', 3, INK) + cir(12, 19, 2, INK, 0);
    },
    kjokken: function () {
      return il('M17 12 C15 9 19 7 17 3.5 M24 12 C22 9 26 7 24 3.5 M31 12 C29 9 33 7 31 3.5', 3) +
        ip('M9 22 L39 22 L37 38 C36.6 40 35 41.5 33 41.5 L15 41.5 C13 41.5 11.4 40 11 38Z', '#FF7A59') +
        il('M5 22 L43 22', 4.5) + il('M4.5 28 L9.5 28 M38.5 28 L43.5 28', 4) +
        rect(21, 15, 6, 4, 2, INK, 0) + hl('M14 26 L17 26 L17.5 35 L15 35Z', .5);
    },
    stjerne: function () { return ip(starPts(24, 25.5, 20, 9.6, 5), '#FFC928', 3.5) + hl('M15 22 L21 20 L24 10 L22.5 21 L16.5 24Z', .55); },
    hake: function () { return thick('M10 25 L20 35 L38 13', '#3CC47C'); },
    kryss: function () { return thick('M13 13 L35 35 M35 13 L13 35', '#FF6B6B'); },
    lukk: function () { return cir(24, 24, 19, '#FF8A7A', 3.5, INK) + il('M17 17 L31 31 M31 17 L17 31', 4.5) + hl('M10 20 C11 14 15 9.5 21 8 C17 11 14 15 13 20Z', .45); },
    pluss: function () { return thick('M24 9 L24 39 M9 24 L39 24', '#5BB8F5'); },
    minus: function () { return thick('M9 24 L39 24', '#FF9F43'); },
    kart: function () {
      return ip('M5 12 L17 7.5 L31 12.5 L43 8 L43 36 L31 40.5 L17 35.5 L5 40Z', '#A6E07A') +
        il('M17 7.5 L17 35.5 M31 12.5 L31 40.5', 2.5) +
        ln('M9 33 C14 26 20 30 24 24 C27 20 30 22 34 18', INK, 2.5, 'stroke-dasharray="0.5 4.5"') +
        il('M34.5 15 L39.5 20 M39.5 15 L34.5 20', 3);
    }
  };
  function hand() {
    var W = '#FFFFFF', s = '';
    s += rect(30, 5, 21, 58, 10.5, W, 5, INK);
    s += rect(35, 11, 5, 26, 2.5, '#E2E9F3', 0);
    s += ip('M24 56 C24 46 30 42 38 42 L74 42 C82 42 87 48 87 56 L87 68 C87 82 75 91 61 91 L46 91 C32 91 24 82 24 70Z', W, 5);
    s += rect(50, 37, 14, 24, 7, W, 5, INK) + rect(63, 39, 13, 22, 6.5, W, 5, INK) + rect(75, 44, 12, 19, 6, W, 5, INK);
    s += ip('M30 61 C20 57 12 61 12 68 C12 75 20 78 30 78 L50 78 C57 78 59 70 52 66 C46 62 38 63 30 61Z', W, 5);
    s += ln('M56 84 C62 85 70 83 76 78', '#B9C5D8', 4);
    s += rect(33, 87, 46, 12, 6, '#FFC928', 5, INK);
    return '<svg class="ic ic-hand" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + g(s, 'translate(2 -4) rotate(-8 50 60)') + '</svg>';
  }
  A.icon = function (key) {
    if (key === 'hand') return hand();
    var f = IC[key];
    return '<svg class="ic" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">' + (f ? f() : '') + '</svg>';
  };
  A.ICON_KEYS = Object.keys(IC).concat(['hand']);

  /* =========================================================
     ISLANDS (UI palette)
     ========================================================= */
  A.ISLANDS = [
    { key: 'skogen', name: 'Skogen', sky: '#A3DAEE', ground: '#A5D882', c1: '#2E7D3E', c2: '#1D5729', c3: '#E7F5E4' },
    { key: 'stranda', name: 'Stranda', sky: '#8ED3F2', ground: '#F7DFA6', c1: '#0A72A8', c2: '#064E76', c3: '#E2F3FB' },
    { key: 'fjellet', name: 'Fjellet', sky: '#AFCDEE', ground: '#F2F6FB', c1: '#4A58B0', c2: '#323C82', c3: '#E9ECFA' },
    { key: 'elva', name: 'Elva', sky: '#A6DDEE', ground: '#9ED67F', c1: '#00796F', c2: '#00544D', c3: '#DFF5F2' },
    { key: 'garden', name: 'Gården', sky: '#A9D9F3', ground: '#A7DA86', c1: '#C0392B', c2: '#8A2418', c3: '#FCE8E3' },
    { key: 'grotta', name: 'Grotta', sky: '#2C2142', ground: '#6E5677', c1: '#8A3FA6', c2: '#622A78', c3: '#F4E8F8' },
    { key: 'torget', name: 'Torget', sky: '#A9D9F2', ground: '#EAD5AE', c1: '#B04E0C', c2: '#7E3606', c3: '#FDEEDF' },
    { key: 'rommet', name: 'Rommet', sky: '#191340', ground: '#B9B0DF', c1: '#3E2F96', c2: '#281E68', c3: '#E9E6FA' }
  ];

  /* =========================================================
     SCENES (viewBox 1200×500, slice)
     ========================================================= */
  var _uid = 0;
  function lg(id, stops, x2, y2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 == null ? 1 : y2) + '">' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') + '</linearGradient>';
  }
  function rg(id, col, op) {
    return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + col + '" stop-opacity="' + op + '"/><stop offset=".45" stop-color="' + col + '" stop-opacity="' + (op * 0.45) + '"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></radialGradient>';
  }
  function glow(id, x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + ')"/>'; }
  function wrap(defs, body, cls) {
    return '<svg class="scene ' + cls + '" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><defs>' + defs + '</defs>' + body + '</svg>';
  }
  function skyRect(id) { return '<rect x="0" y="0" width="1200" height="500" fill="url(#' + id + ')"/>'; }
  function ridge(pts, bottom) {
    bottom = bottom == null ? 520 : bottom;
    var d = 'M' + pts[0][0] + ' ' + bottom + ' L' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 1; i < pts.length - 1; i++) {
      var mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ' Q' + pts[i][0] + ' ' + pts[i][1] + ' ' + mx + ' ' + my;
    }
    var L = pts[pts.length - 1];
    return d + ' L' + L[0] + ' ' + L[1] + ' L' + L[0] + ' ' + bottom + 'Z';
  }
  function ry(pts, x) { // approx y on ridge
    for (var i = 0; i < pts.length - 1; i++) {
      if (x >= pts[i][0] && x <= pts[i + 1][0]) {
        var t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
        return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
      }
    }
    return pts[pts.length - 1][1];
  }
  function shift(pts, dy) { return pts.map(function (q) { return [q[0], q[1] + dy]; }); }
  function cloud(x, y, s, op, col) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M-70 22 C-92 22 -94 -4 -70 -6 C-68 -30 -34 -38 -18 -18 C-6 -42 34 -42 40 -12 C64 -18 80 4 66 22Z" fill="' + (col || '#FFFFFF') + '" opacity="' + (op || 0.9) + '"/>';
  }
  function pineD(x, y, h) {
    var w = h * 0.56;
    var P = [[0, -1], [.3, -.66], [.17, -.66], [.42, -.4], [.25, -.4], [.5, -.14], [-.5, -.14], [-.25, -.4], [-.42, -.4], [-.17, -.66], [-.3, -.66]];
    return P.map(function (q, i) { return (i ? 'L' : 'M') + r1(x + q[0] * w) + ' ' + r1(y + q[1] * h); }).join(' ') + 'Z';
  }
  function pine(x, y, h, col, sw, trunk) {
    var t = Math.max(6, h * 0.09);
    return rect(x - t / 2, y - h * 0.18, t, h * 0.18 + 4, 2, trunk || '#8A5A3A', sw ? sw * 0.8 : 0) + p(pineD(x, y, h), col, sw || 0);
  }
  function pineRow(xs, pts, dy, hmin, hmax, col, seed) { // many pines → one path
    var R = rng(seed), d = '';
    xs.forEach(function (x) { d += pineD(x, ry(pts, x) + dy, hmin + R() * (hmax - hmin)) + ' '; });
    return p(d, col, 0);
  }
  function blobD(cx, cy, r, n, seed) { // bumpy round crown
    var R = rng(seed), d = '', pts = [];
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2 - Math.PI / 2; var rr = r * (0.88 + R() * 0.16); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.92]); }
    d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]);
    for (var j = 0; j < n; j++) {
      var a0 = pts[j], a1 = pts[(j + 1) % n];
      var mx = (a0[0] + a1[0]) / 2, my = (a0[1] + a1[1]) / 2;
      var ox = mx - cx, oy = my - cy, L = Math.sqrt(ox * ox + oy * oy) || 1;
      var bump = r * 0.32;
      d += ' Q' + r1(mx + ox / L * bump) + ' ' + r1(my + oy / L * bump) + ' ' + r1(a1[0]) + ' ' + r1(a1[1]);
    }
    return d + 'Z';
  }
  function tree(x, y, s, col, sw, seed) { // round deciduous tree, base at (x,y)
    var tw = 12 * s, th = 46 * s;
    return p('M' + r1(x - tw / 2) + ' ' + y + ' L' + r1(x - tw / 3) + ' ' + r1(y - th) + ' L' + r1(x + tw / 3) + ' ' + r1(y - th) + ' L' + r1(x + tw / 2) + ' ' + y + 'Z', '#8A5A3A', sw ? sw * .8 : 0) +
      p(blobD(x, y - th - 30 * s, 36 * s, 7, seed || 3), col, sw || 0) +
      (sw ? hl(blobD(x - 12 * s, y - th - 40 * s, 13 * s, 5, (seed || 3) + 1), .25) : '');
  }
  function tuft(x, y, s, col) {
    return p('M' + (x - 12 * s) + ' ' + y + ' C' + (x - 12 * s) + ' ' + (y - 10 * s) + ' ' + (x - 14 * s) + ' ' + (y - 16 * s) + ' ' + (x - 18 * s) + ' ' + (y - 20 * s) + ' C' + (x - 8 * s) + ' ' + (y - 18 * s) + ' ' + (x - 5 * s) + ' ' + (y - 12 * s) + ' ' + (x - 4 * s) + ' ' + (y - 6 * s) + ' C' + (x - 3 * s) + ' ' + (y - 16 * s) + ' ' + (x) + ' ' + (y - 22 * s) + ' ' + (x + 3 * s) + ' ' + (y - 28 * s) + ' C' + (x + 6 * s) + ' ' + (y - 20 * s) + ' ' + (x + 6 * s) + ' ' + (y - 12 * s) + ' ' + (x + 5 * s) + ' ' + (y - 6 * s) + ' C' + (x + 8 * s) + ' ' + (y - 12 * s) + ' ' + (x + 12 * s) + ' ' + (y - 16 * s) + ' ' + (x + 18 * s) + ' ' + (y - 17 * s) + ' C' + (x + 14 * s) + ' ' + (y - 12 * s) + ' ' + (x + 12 * s) + ' ' + (y - 6 * s) + ' ' + (x + 12 * s) + ' ' + y + 'Z', col, 0);
  }
  function minifl(x, y, s, col) { // tiny 5-petal flower, single path
    var d = '';
    for (var j = 0; j < 5; j++) { var a = j * 1.2566 - 1.57; d += circD(r1(x + Math.cos(a) * 4 * s), r1(y + Math.sin(a) * 4 * s), r1(3.4 * s)) + ' '; }
    return p(d, col, 0) + cir(x, y, 2.2 * s, '#FFE45C', 0);
  }
  function gfood(key, x, y, s, rot) { return g(foodInner(key), 'translate(' + x + ' ' + y + ') scale(' + s + ')' + (rot ? ' rotate(' + rot + ' 50 50)' : '')); }
  function sparkle(x, y, r, col, op) { return p(starPts(x, y, r, r * 0.3, 4, 0), col || '#fff', 0, null, op ? 'opacity="' + op + '"' : ''); }
  function stars(n, seed, ymax, op) {
    var R = rng(seed), d = '', d2 = '';
    for (var i = 0; i < n; i++) {
      var x = r1(R() * 1200), y = r1(R() * ymax), r = r1(0.8 + R() * 2.2);
      if (i % 3) d += circD(x, y, r) + ' '; else d2 += circD(x, y, r) + ' ';
    }
    return p(d, '#FFFFFF', 0, null, 'opacity="' + (op || 0.85) + '"') + p(d2, '#FFF1B8', 0, null, 'opacity="' + ((op || 0.85) * 0.8) + '"');
  }
  function mount(cx, by, w, h, col, snow) {
    var tipL = cx - w * 0.07, tipR = cx + w * 0.07, ty = by - h * 0.96;
    var d = 'M' + (cx - w / 2) + ' ' + by + ' L' + r1(tipL) + ' ' + r1(ty) + ' Q' + cx + ' ' + r1(by - h * 1.04) + ' ' + r1(tipR) + ' ' + r1(ty) + ' L' + (cx + w / 2) + ' ' + by + 'Z';
    var s = p(d, col, 0);
    s += sd('M' + cx + ' ' + r1(by - h) + ' L' + (cx + w / 2) + ' ' + by + ' L' + r1(cx + w * 0.06) + ' ' + by + ' L' + r1(cx - w * 0.02) + ' ' + r1(by - h * 0.5) + 'Z', dk(col, .2), .25);
    if (snow) {
      var k = 0.34, xl = cx - w * 0.5 + (k / 0.96) * (w * 0.43) * 0 + w * (0.5 - 0.43 * (1 - k / 0.96)) * 0;
      var half = w * 0.07 + (w * 0.43) * (k / 0.96);
      xl = cx - half; var xr = cx + half, yk = by - h * (1 - k);
      s += p('M' + r1(tipL) + ' ' + r1(ty) + ' Q' + cx + ' ' + r1(by - h * 1.04) + ' ' + r1(tipR) + ' ' + r1(ty) + ' L' + r1(xr) + ' ' + r1(yk) + ' L' + r1(cx + half * 0.45) + ' ' + r1(yk - h * 0.07) + ' L' + r1(cx + half * 0.1) + ' ' + r1(yk + h * 0.04) + ' L' + r1(cx - half * 0.3) + ' ' + r1(yk - h * 0.08) + ' L' + r1(cx - half * 0.65) + ' ' + r1(yk + h * 0.02) + ' L' + r1(xl) + ' ' + r1(yk) + 'Z', snow, 0);
    }
    return s;
  }
  function mushroom(x, y, s) { return gfood('sopp', x - 50 * s, y - 90 * s, s); }

  /* ---- 0 Skogen ---- */
  function sSkogen() {
    var u = ++_uid, sk = 'sk' + u, gl = 'gl' + u;
    var defs = lg(sk, [[0, '#9FD7EE'], [0.7, '#D6F0EE'], [1, '#E9F7EC']]) + rg(gl, '#FFF6C9', 0.9);
    var far = [[-20, 252], [120, 214], [260, 240], [420, 204], [600, 236], [780, 200], [950, 230], [1100, 210], [1220, 240]];
    var mid = [[-20, 300], [150, 266], [330, 294], [520, 282], [700, 302], [880, 270], [1060, 292], [1220, 266]];
    var gnd = [[-20, 368], [200, 352], [420, 364], [640, 354], [860, 366], [1060, 350], [1220, 362]];
    var b = skyRect(sk) + glow(gl, 270, 100, 150) + cir(270, 100, 44, '#FFF4C4', 0);
    b += cloud(430, 92, 1, .9) + cloud(830, 60, .75, .8) + cloud(1070, 130, .55, .7);
    b += p(ridge(far), '#B9DFC9', 0);
    var xs = []; for (var x = -10; x < 1220; x += 34 + (x % 3) * 6) xs.push(x);
    b += pineRow(xs, far, 14, 36, 62, '#A2D2B6', 11);
    b += p(ridge(mid), '#92CC9B', 0);
    b += pineRow([10, 46, 82, 122, 160, 200, 238, 280, 326, 880, 920, 960, 998, 1040, 1080, 1120, 1160, 1196], mid, 18, 70, 120, '#69B37E', 7);
    b += p(ridge(gnd), '#A5D882', 0);
    b += p('M300 520 C380 430 520 398 600 398 C700 398 840 430 920 520Z', '#B7E29A', 0, null, 'opacity=".75"');
    // edge detail
    b += p(blobD(290, 478, 56, 7, 5), '#5FB36E', 5) + p(blobD(930, 482, 50, 7, 9), '#5FB36E', 5);
    b += hl(blobD(272, 460, 20, 5, 6), .25) + hl(blobD(914, 466, 18, 5, 10), .25);
    b += pine(30, 520, 360, '#3F905C', 5) + pine(125, 524, 320, '#3F905C', 5) + pine(212, 510, 220, '#4A9C66', 5) + pine(990, 514, 240, '#4A9C66', 5) + pine(1080, 524, 330, '#3F905C', 5) + pine(1172, 520, 360, '#3F905C', 5);
    b += mushroom(350, 476, .62) + mushroom(392, 492, .42) + mushroom(850, 484, .55) + mushroom(1000, 520, .4);
    b += tuft(420, 470, 1.4, '#8CCB6C') + tuft(780, 460, 1.2, '#8CCB6C') + tuft(560, 492, 1, '#97D178') + tuft(1000, 420, 1, '#8CCB6C') + tuft(200, 410, 1.1, '#8CCB6C');
    b += minifl(450, 440, 1, '#FFFFFF') + minifl(740, 432, .9, '#FFFFFF') + minifl(390, 496, 1.1, '#FFB3C8') + minifl(830, 500, 1, '#FFB3C8') + minifl(268, 400, .8, '#FFFFFF') + minifl(1000, 460, .9, '#FFFFFF');
    return wrap(defs, b, 's-skogen');
  }

  /* ---- 1 Stranda ---- */
  function sStranda() {
    var u = ++_uid, sk = 'sk' + u, sea = 'se' + u, gl = 'gl' + u, lh = 'lh' + u;
    var defs = lg(sk, [[0, '#86CFF1'], [1, '#DDF3FA']]) + lg(sea, [[0, '#3FA7D8'], [1, '#86D6EC']]) + rg(gl, '#FFF6C9', 0.9) + rg(lh, '#FFE58A', 0.8);
    var shore = [[-20, 344], [200, 334], [450, 348], [700, 338], [950, 352], [1220, 336]];
    var b = skyRect(sk) + glow(gl, 640, 90, 160) + cir(640, 90, 40, '#FFF4C4', 0);
    b += cloud(240, 80, .9, .9) + cloud(900, 60, .7, .85) + cloud(470, 150, .45, .6);
    b += ln('M160 140 q10 -10 20 0 q10 -10 20 0 M220 112 q7 -7 14 0 q7 -7 14 0 M800 140 q8 -8 16 0 q8 -8 16 0', '#5A6F8C', 3.5);
    b += p('M0 250 L1200 250 L1200 400 L0 400Z', 'url(#' + sea + ')', 0);
    b += rect(0, 248, 1200, 5, 0, '#FFFFFF', 0, null, 'opacity=".45"');
    b += p('M40 252 C90 222 190 214 280 252Z', '#83C29A', 0) + pineRow([120, 150, 175, 210], [[0, 236], [300, 236]], 0, 26, 36, '#5FA77A', 4);
    // sailboat
    b += p('M700 262 L760 262 L750 274 L712 274Z', '#E5604E', 3) + p('M730 258 L730 196 L764 256Z', '#FFFFFF', 3, '#C5D3E0') + p('M726 258 L726 210 L704 256Z', '#FFE3A8', 3, '#D9B776');
    b += ln('M120 300 q15 -8 30 0 q15 8 30 0 M420 280 q12 -6 24 0 q12 6 24 0 M620 312 q15 -8 30 0 q15 8 30 0 M860 288 q12 -6 24 0 q12 6 24 0 M300 330 q15 -8 30 0 q15 8 30 0', '#FFFFFF', 3.5, 'opacity=".55"');
    // lighthouse
    var lhs = '';
    lhs += glow(lh, 1070, 96, 120);
    lhs += p('M930 352 C940 300 980 284 1020 290 C1050 268 1110 266 1140 288 C1180 292 1214 318 1214 352Z', '#8F9BAE', 5);
    lhs += hl('M960 310 C980 296 1000 292 1020 296 C1000 302 984 310 972 322Z', .3);
    var L = function (y) { return 1030 + (292 - y) / 172 * 14; }, Rr = function (y) { return 1110 - (292 - y) / 172 * 14; };
    lhs += p('M1030 292 L1044 120 L1096 120 L1110 292Z', '#FFFFFF', 4, '#B9C4D4');
    [[150, 180], [212, 242], [266, 290]].forEach(function (q) {
      lhs += p('M' + r1(L(q[0])) + ' ' + q[0] + ' L' + r1(Rr(q[0])) + ' ' + q[0] + ' L' + r1(Rr(q[1])) + ' ' + q[1] + ' L' + r1(L(q[1])) + ' ' + q[1] + 'Z', '#E5483F', 0);
    });
    lhs += sd('M1084 120 L1096 120 L1110 292 L1092 292Z', '#5A6A86', .18);
    lhs += rect(1060, 252, 20, 40, 10, '#6A4A3A', 3) + rect(1062, 196, 16, 18, 8, '#7FC6EE', 3, '#4A86A8');
    lhs += rect(1034, 110, 72, 14, 5, '#C23A33', 4);
    lhs += rect(1050, 80, 40, 32, 6, '#FFE27A', 4, '#C89A2A') + ln('M1063 82 L1063 110 M1077 82 L1077 110', '#C89A2A', 3);
    lhs += p('M1044 82 C1044 58 1096 58 1096 82Z', '#E5483F', 4) + cir(1070, 56, 5, '#C23A33', 3);
    b += g(lhs, 'translate(-110 0)');
    // sand
    b += p(ridge(shift(shore, -12)), '#FFFFFF', 0, null, 'opacity=".75"');
    b += p(ridge(shift(shore, -4)), '#EAC98E', 0);
    b += p(ridge(shift(shore, 12)), '#F7DFA6', 0);
    b += p('M260 520 C360 440 520 412 620 412 C720 412 860 440 960 520Z', '#FBE8BC', 0, null, 'opacity=".7"');
    // shells & starfish at edges
    b += g(p('M0 0 C-22 0 -26 -26 0 -34 C26 -26 22 0 0 0Z', '#FFB3A7', 4) + ln('M0 -2 L0 -30 M-8 -3 L-14 -26 M8 -3 L14 -26', '#E08A7C', 2.5) + rect(-7, -3, 14, 7, 3, '#FFB3A7', 3), 'translate(200 470) rotate(-12)');
    b += g(p(starPts(0, 0, 26, 12, 5), '#FF8E6B', 4) + cir(-4, -6, 2, '#FFD3C2', 0) + cir(5, 2, 2, '#FFD3C2', 0) + cir(-2, 8, 2, '#FFD3C2', 0), 'translate(1010 462) rotate(15)');
    b += g(p(starPts(0, 0, 18, 8.5, 5), '#FFB24A', 3.5), 'translate(300 494) rotate(-20)');
    b += g(p('M-16 6 C-18 -10 -4 -18 8 -12 C18 -6 16 8 4 10Z', '#FFE0C2', 3.5) + ln('M-8 4 C-8 -4 0 -6 4 -2', '#D0A27C', 2.5), 'translate(900 488)');
    b += tuft(130, 384, 1.4, '#9CC56A') + tuft(160, 392, 1, '#AFCF78') + tuft(1090, 392, 1.2, '#9CC56A');
    return wrap(defs, b, 's-stranda');
  }

  /* ---- 2 Fjellet ---- */
  function sFjellet() {
    var u = ++_uid, sk = 'sk' + u, wt = 'wt' + u;
    var defs = lg(sk, [[0, '#A8CBEE'], [1, '#EAF2FB']]) + lg(wt, [[0, '#6BB0DE'], [1, '#9DD0EE']]);
    var b = skyRect(sk) + cir(980, 86, 36, '#FFF7DA', 0, null, 'opacity=".9"') + cir(980, 86, 58, '#FFF7DA', 0, null, 'opacity=".25"');
    b += cloud(300, 70, .8, .85) + cloud(760, 110, .6, .7);
    b += mount(140, 310, 440, 200, '#B3C2E6', '#FFFFFF') + mount(480, 310, 470, 250, '#B3C2E6', '#FFFFFF') + mount(800, 310, 520, 270, '#B3C2E6', '#FFFFFF') + mount(1110, 310, 440, 220, '#B3C2E6', '#FFFFFF');
    b += mount(50, 330, 380, 190, '#8EA3D4', '#F4F8FF') + mount(1160, 330, 420, 210, '#8EA3D4', '#F4F8FF') + mount(330, 330, 260, 110, '#97ABD8', '#F4F8FF') + mount(900, 330, 280, 120, '#97ABD8', '#F4F8FF');
    b += p('M0 300 L1200 300 L1200 360 L0 360Z', 'url(#' + wt + ')', 0);
    b += ln('M480 322 L560 322 M600 334 L700 334 M520 344 L580 344 M650 316 L720 316', '#FFFFFF', 3, 'opacity=".5"');
    var shore = [[-20, 318], [160, 300], [360, 330], [520, 352], [700, 352], [880, 330], [1060, 298], [1220, 314]];
    b += p(ridge(shore), '#7DB08A', 0);
    b += pineRow([10, 40, 70, 100, 135, 300, 330, 900, 930, 1100, 1130, 1160, 1190], shore, 10, 40, 64, '#4F8A6A', 21);
    // red cabin
    b += g(rect(-34, -28, 68, 30, 2, '#C9473B', 3) + p('M-42 -26 L0 -52 L42 -26Z', '#6D8F4E', 3) + rect(-8, -16, 12, 18, 2, '#FFFFFF', 0) + rect(14, -20, 12, 10, 2, '#FFE07A', 2.5, '#FFFFFF') + rect(-26, -20, 12, 10, 2, '#FFE07A', 2.5, '#FFFFFF'), 'translate(230 322)');
    var gnd = [[-20, 374], [220, 358], [480, 374], [720, 364], [960, 376], [1220, 358]];
    b += p(ridge(gnd), '#F3F7FC', 0);
    b += p('M-20 420 C80 400 200 404 280 430 C200 440 80 446 -20 446Z', '#DCE6F4', 0) + p('M900 440 C980 410 1100 404 1220 412 L1220 452 C1100 452 980 450 900 440Z', '#DCE6F4', 0);
    // near snowy pines
    function spine(x, y, h) {
      var w = h * .56;
      return pine(x, y, h, '#3F7E62', 5) + p('M' + x + ' ' + (y - h) + ' L' + r1(x + w * .2) + ' ' + r1(y - h * .78) + ' L' + r1(x + w * .05) + ' ' + r1(y - h * .82) + ' L' + r1(x - w * .1) + ' ' + r1(y - h * .76) + ' L' + r1(x - w * .2) + ' ' + r1(y - h * .78) + 'Z ' +
        'M' + r1(x - w * .3) + ' ' + r1(y - h * .66) + ' L' + r1(x - w * .17) + ' ' + r1(y - h * .66) + ' L' + r1(x - w * .32) + ' ' + r1(y - h * .5) + ' L' + r1(x - w * .42) + ' ' + r1(y - h * .52) + 'Z ' +
        'M' + r1(x + w * .3) + ' ' + r1(y - h * .66) + ' L' + r1(x + w * .17) + ' ' + r1(y - h * .66) + ' L' + r1(x + w * .3) + ' ' + r1(y - h * .52) + ' L' + r1(x + w * .4) + ' ' + r1(y - h * .52) + 'Z ' +
        'M' + r1(x - w * .42) + ' ' + r1(y - h * .4) + ' L' + r1(x - w * .25) + ' ' + r1(y - h * .4) + ' L' + r1(x - w * .4) + ' ' + r1(y - h * .26) + ' L' + r1(x - w * .48) + ' ' + r1(y - h * .26) + 'Z', '#FFFFFF', 0);
    }
    b += spine(40, 520, 340) + spine(130, 524, 300) + spine(220, 504, 200) + spine(990, 504, 210) + spine(1078, 524, 300) + spine(1170, 520, 340);
    b += p('M250 480 C262 450 300 446 316 470 C330 462 350 470 352 486Z', '#E4ECF7', 0) + p('M880 490 C892 466 926 462 940 480 C952 474 968 480 970 494Z', '#E4ECF7', 0);
    var R = rng(5), d = '';
    for (var i = 0; i < 26; i++) d += circD(r1(R() * 1200), r1(R() * 300), r1(1.5 + R() * 2)) + ' ';
    b += p(d, '#FFFFFF', 0, null, 'opacity=".8"');
    return wrap(defs, b, 's-fjellet');
  }

  /* ---- 3 Elva ---- */
  function sElva() {
    var u = ++_uid, sk = 'sk' + u, rv = 'rv' + u, gl = 'gl' + u;
    var defs = lg(sk, [[0, '#A0DAEE'], [1, '#E6F7F1']]) + lg(rv, [[0, '#7CC9EA'], [1, '#4FAEDC']]) + rg(gl, '#FFF6C9', 0.9);
    var b = skyRect(sk) + glow(gl, 1000, 90, 140) + cir(1000, 90, 40, '#FFF4C4', 0);
    b += cloud(260, 90, .9, .9) + cloud(640, 60, .6, .75);
    var far = [[-20, 260], [160, 226], [380, 250], [580, 236], [800, 254], [1000, 224], [1220, 250]];
    b += p(ridge(far), '#B6DEC5', 0);
    var gnd = [[-20, 306], [300, 294], [600, 302], [900, 292], [1220, 304]];
    b += tree(60, 300, 1.4, '#7CC08A', 0, 2) + tree(170, 296, 1.1, '#86C793', 0, 4) + tree(1040, 296, 1.2, '#86C793', 0, 6) + tree(1150, 300, 1.5, '#7CC08A', 0, 8) + tree(880, 290, .8, '#94CF9E', 0, 9);
    b += p(ridge(gnd), '#9ED67F', 0);
    b += p('M572 300 C560 340 470 380 420 420 C360 460 300 486 250 520 L970 520 C920 476 840 444 780 410 C700 372 640 340 628 300Z', 'url(#' + rv + ')', 5, '#7ABF6A');
    b += p('M592 304 C584 340 540 380 500 420 C470 450 450 480 440 520 L520 520 C530 470 560 430 600 400 C630 370 612 340 608 304Z', '#FFFFFF', 0, null, 'opacity=".16"');
    b += ln('M600 330 q10 -5 20 0 M540 380 q14 -6 28 0 M680 386 q14 -6 28 0 M430 456 q16 -7 32 0 M760 450 q16 -7 32 0 M600 476 q18 -8 36 0', '#FFFFFF', 3.5, 'opacity=".6"');
    // stepping stones
    [[492, 372, 30], [552, 360, 26], [618, 368, 28], [680, 356, 24]].forEach(function (q) {
      b += ell(q[0], q[1] + 5, q[2], q[2] * .4, '#8A96A8', 3.5) + ell(q[0], q[1], q[2] * .9, q[2] * .32, '#CBD3DE', 0);
    });
    // water lilies
    function lily(x, y, s, fl) {
      return g(p('M0 0 L18 -6 C14 -14 6 -16 0 -16 C-16 -16 -26 -8 -26 0 C-26 9 -14 14 0 14 C16 14 24 8 24 2Z', '#6FC36A', 3.5) + (fl ? p(starPts(-4, -2, 12, 5, 6), '#FFA6CF', 3, '#E07BAA') + cir(-4, -2, 3.5, '#FFE45C', 0) : ''), 'translate(' + x + ' ' + y + ') scale(' + s + ')');
    }
    b += lily(380, 472, 1.4, 1) + lily(860, 470, 1.2, 0) + lily(900, 498, 1.4, 1) + lily(470, 412, .8, 0);
    // reeds
    function reeds(x0, y0, n, seed) {
      var R = rng(seed), s = '', d = '', c = '';
      for (var i = 0; i < n; i++) {
        var x = x0 + i * 22 + R() * 8, h = 110 + R() * 70, bend = (R() - .5) * 26;
        d += 'M' + r1(x) + ' ' + y0 + ' Q' + r1(x + bend * .3) + ' ' + r1(y0 - h * .5) + ' ' + r1(x + bend) + ' ' + r1(y0 - h) + ' ';
        if (i % 2 === 0) c += '<rect x="' + r1(x + bend * .8 - 6) + '" y="' + r1(y0 - h + 6) + '" width="12" height="30" rx="6" fill="#9A6234" stroke="#6F421E" stroke-width="3" transform="rotate(' + r1(bend * .5) + ' ' + r1(x + bend * .8) + ' ' + r1(y0 - h + 20) + ')"/>';
      }
      s += ln(d, '#4E9A45', 5);
      return s + c + p('M' + (x0 - 20) + ' ' + (y0 + 10) + ' C' + (x0 + 10) + ' ' + (y0 - 60) + ' ' + (x0 + 30) + ' ' + (y0 - 60) + ' ' + (x0 + 40) + ' ' + (y0 + 10) + 'Z', '#5FAE52', 0) + p('M' + (x0 + 30) + ' ' + (y0 + 10) + ' C' + (x0 + 70) + ' ' + (y0 - 80) + ' ' + (x0 + 90) + ' ' + (y0 - 70) + ' ' + (x0 + 100) + ' ' + (y0 + 10) + 'Z', '#69B85A', 0);
    }
    b += reeds(70, 520, 7, 3) + reeds(990, 520, 7, 7);
    b += tuft(260, 380, 1.2, '#86C86A') + tuft(960, 370, 1.2, '#86C86A') + tuft(320, 340, .9, '#86C86A') + minifl(220, 420, 1, '#FFFFFF') + minifl(990, 410, 1, '#FFD34D') + minifl(300, 360, .8, '#FFB3C8');
    return wrap(defs, b, 's-elva');
  }

  /* ---- 4 Gården ---- */
  function sGarden() {
    var u = ++_uid, sk = 'sk' + u, gl = 'gl' + u;
    var defs = lg(sk, [[0, '#A2D6F3'], [1, '#EAF6FA']]) + rg(gl, '#FFF6C9', 0.9);
    var b = skyRect(sk) + glow(gl, 990, 86, 150) + cir(990, 86, 42, '#FFF4C4', 0);
    b += cloud(560, 80, .9, .9) + cloud(330, 140, .55, .7) + cloud(860, 150, .5, .65);
    var far = [[-20, 250], [200, 220], [420, 244], [660, 218], [900, 240], [1220, 222]];
    b += p(ridge(far), '#C3E3A9', 0);
    b += p('M380 260 C480 236 600 232 700 238 L720 262 C600 258 480 262 380 274Z', '#EADB8E', 0, null, 'opacity=".9"');
    b += p('M720 240 C820 230 940 232 1040 244 L1060 268 C940 258 820 258 740 262Z', '#B2D98E', 0);
    var mid = [[-20, 300], [200, 280], [450, 296], [700, 282], [950, 298], [1220, 280]];
    b += p(ridge(mid), '#ABDA8C', 0);
    b += ln('M420 300 C520 290 620 288 720 292 M440 312 C540 304 640 302 740 306 M820 300 C900 294 1000 294 1080 300', '#96C978', 4, 'opacity=".7"');
    // farmhouse right
    b += g(rect(-48, -40, 96, 42, 2, '#FFF3D9', 3, '#D3BE95') + p('M-56 -38 L0 -74 L56 -38Z', '#C8473C', 3) + rect(-36, -30, 14, 14, 2, '#7FC6EE', 2.5, '#FFFFFF') + rect(22, -30, 14, 14, 2, '#7FC6EE', 2.5, '#FFFFFF') + rect(-8, -24, 16, 26, 2, '#8A5A3A', 0) + rect(20, -86, 10, 20, 2, '#9E4A3A', 0), 'translate(930 296)');
    b += tree(1030, 300, .9, '#78BE7A', 0, 3) + tree(840, 298, .7, '#86C793', 0, 5);
    // barn
    var bc = '#D8473B', barn = '';
    barn += p('M70 350 L70 232 L200 172 L330 232 L330 350Z', bc, 5);
    barn += sd('M270 204 L330 232 L330 350 L290 350Z', dk(bc), .2);
    barn += p('M52 240 L200 160 L348 240 L334 250 L200 178 L66 250Z', '#5C4F58', 5);
    barn += rect(150, 262, 100, 88, 3, '#B73A30', 5, '#FFFFFF') + ln('M154 266 L246 346 M246 266 L154 346 M200 262 L200 350', '#FFFFFF', 5);
    barn += rect(182, 206, 36, 30, 3, '#FFE07A', 5, '#FFFFFF');
    barn += rect(92, 280, 34, 28, 3, '#FFE07A', 5, '#FFFFFF') + rect(274, 280, 34, 28, 3, '#FFE07A', 5, '#FFFFFF');
    barn += hl('M84 240 L196 186 L110 236 L84 250Z', .25);
    // silo
    barn += rect(340, 210, 56, 140, 26, '#C9D2DE', 5, '#8E9AAE') + p('M340 236 C340 196 396 196 396 236Z', '#9AA6BA', 5);
    b += g(barn, 'translate(110 0)');
    var gnd = [[-20, 360], [300, 348], [600, 360], [900, 348], [1220, 358]];
    b += p(ridge(gnd), '#A7DA86', 0);
    // fence back
    var fd = '', fx;
    for (fx = 420; fx <= 1200; fx += 56) fd += 'M' + fx + ' ' + r1(ry(gnd, fx) + 4) + ' L' + fx + ' ' + r1(ry(gnd, fx) - 40) + ' ';
    b += ln('M400 ' + r1(ry(gnd, 400) - 30) + ' L1220 ' + r1(ry(gnd, 1200) - 30) + ' M400 ' + r1(ry(gnd, 400) - 14) + ' L1220 ' + r1(ry(gnd, 1200) - 14), '#C9A97A', 9) + ln('M400 ' + r1(ry(gnd, 400) - 30) + ' L1220 ' + r1(ry(gnd, 1200) - 30) + ' M400 ' + r1(ry(gnd, 400) - 14) + ' L1220 ' + r1(ry(gnd, 1200) - 14), '#EBD4AA', 5);
    b += ln(fd, '#C9A97A', 12) + ln(fd, '#EBD4AA', 7);
    b += p('M320 520 C400 440 520 412 620 412 C720 412 840 440 920 520Z', '#B9E39C', 0, null, 'opacity=".6"');
    // hay bales
    function bale(x, y, s) {
      return g(rect(-40, -34, 70, 60, 12, '#F2CD6B', 4.5) + ell(30, -4, 14, 30, '#F7DB8A', 4.5, '#C9A042') + ln('M30 -20 C38 -14 38 6 30 12 M30 -10 C34 -6 34 2 30 4', '#C9A042', 3) + ln('M-30 -20 L18 -20 M-30 10 L18 10', '#D9B04E', 3, 'opacity=".6"'), 'translate(' + x + ' ' + y + ') scale(' + s + ')');
    }
    b += bale(970, 470, 1.3) + bale(1070, 432, 1);
    b += tuft(170, 400, 1.3, '#8CCB6C') + tuft(140, 476, 1.6, '#8CCB6C') + tuft(860, 470, 1.1, '#8CCB6C') + tuft(300, 470, 1.1, '#8CCB6C');
    b += minifl(160, 440, 1.1, '#FFFFFF') + minifl(940, 430, 1, '#FFD34D') + minifl(230, 490, 1, '#FFB3C8') + minifl(980, 500, 1.2, '#FFFFFF');
    return wrap(defs, b, 's-garden');
  }

  /* ---- 5 Grotta ---- */
  function sGrotta() {
    var u = ++_uid, sk = 'sk' + u, wa = 'wa' + u, gt = 'gt' + u, gp = 'gp' + u, gv = 'gv' + u;
    var defs = lg(sk, [[0, '#3B2C55'], [0.6, '#5A4270'], [1, '#6E5078']]) + rg(wa, '#FFB45A', 0.55) + rg(gt, '#6FF0DE', 0.6) + rg(gp, '#FF8FD8', 0.55) + rg(gv, '#B49BFF', 0.6);
    var b = skyRect(sk);
    b += glow(wa, 600, 330, 520);
    b += p('M240 520 C260 360 340 250 460 230 C520 220 560 240 600 236 C660 230 700 210 760 226 C880 256 950 360 960 520Z', '#5E4674', 0, null, 'opacity=".8"');
    // cave frame
    b += p('M-10 -10 L1210 -10 L1210 520 L1130 520 C1132 330 1040 160 860 116 C740 88 470 88 340 116 C170 160 66 330 72 520 L-10 520Z', '#33264A', 0);
    b += p('M-10 -10 L1210 -10 L1210 60 C1000 40 820 30 600 34 C380 30 200 40 -10 60Z', '#2A1F3E', 0);
    b += p('M380 112 L398 160 L416 108Z M470 98 L486 150 L502 96Z M560 92 L572 130 L584 92Z M650 92 L664 142 L678 92Z M740 96 L752 128 L764 98Z M820 106 L838 158 L856 112Z', '#33264A', 0);
    b += ln('M100 400 C110 300 170 200 280 150 M1100 400 C1090 300 1030 200 920 150', '#4A3866', 6, 'opacity=".9"');
    // lanterns
    function lantern(x, y) {
      return glow(wa, x, y + 20, 170) + ln('M' + x + ' 0 L' + x + ' ' + (y - 22), '#1E1630', 4) +
        p('M' + (x - 16) + ' ' + (y - 14) + ' L' + (x + 16) + ' ' + (y - 14) + ' L' + (x + 10) + ' ' + (y - 26) + ' L' + (x - 10) + ' ' + (y - 26) + 'Z', '#6B4A3A', 4, '#3E2A20') +
        rect(x - 15, y - 14, 30, 40, 8, '#FFD77A', 4, '#C7902E') + ell(x, y + 6, 6, 9, '#FFF6D8', 0) +
        rect(x - 18, y + 24, 36, 9, 4, '#6B4A3A', 4, '#3E2A20') + ln('M' + (x - 6) + ' ' + (y - 12) + ' L' + (x - 6) + ' ' + (y + 22) + ' M' + (x + 6) + ' ' + (y - 12) + ' L' + (x + 6) + ' ' + (y + 22), '#C7902E', 2.5, 'opacity=".7"');
    }
    b += lantern(330, 200) + lantern(880, 186);
    // crystals
    function crys(x, y, s, c, gid, flip) {
      var sh = p('M-14 0 L-18 -50 L-6 -70 L4 -48 L2 0Z', c, 4) + p('M-6 -70 L4 -48 L2 0 L-4 0Z', lt(c, .12), 0) +
        p('M4 0 L10 -44 L22 -58 L30 -40 L26 0Z', dk(c, .06), 4) + p('M-30 0 L-34 -28 L-26 -38 L-18 -26 L-16 0Z', lt(c, .04), 4) +
        hl('M-15 -48 L-7 -62 L-9 -20 L-13 -10Z', .45);
      return glow(gid, x, y - 40 * s, 110 * s) + g(sh, 'translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')');
    }
    var gnd = [[-20, 376], [250, 364], [600, 376], [950, 362], [1220, 374]];
    b += p(ridge(gnd), '#6E5677', 0);
    b += p('M300 520 C380 440 520 408 600 408 C700 408 840 440 920 520Z', '#86687E', 0, null, 'opacity=".6"');
    b += ell(260, 470, 40, 12, '#5A4464', 0) + ell(980, 486, 50, 14, '#5A4464', 0) + ell(420, 400, 22, 7, '#5E4868', 0) + ell(800, 396, 24, 7, '#5E4868', 0);
    b += crys(200, 476, 1.6, '#5FE0D0', gt) + crys(1010, 476, 1.7, '#F58FD6', gp, 1) + crys(250, 262, .8, '#A98BFF', gv) + crys(960, 270, .9, '#5FE0D0', gt, 1) + crys(1110, 380, .8, '#A98BFF', gv) + crys(100, 380, .8, '#F58FD6', gp, 1);
    // glowing mini mushrooms
    function gm(x, y, s) { return g(rect(-4, -12, 8, 14, 3, '#F3E6FF', 0) + p('M-14 -10 C-14 -24 14 -24 14 -10Z', '#7DEBFF', 3, '#3FB4D0') + cir(-4, -16, 2, '#FFFFFF', 0), 'translate(' + x + ' ' + y + ') scale(' + s + ')'); }
    b += gm(330, 456, 1.2) + gm(355, 470, .8) + gm(870, 470, 1.1) + gm(895, 458, .8) + gm(150, 400, .9);
    var R = rng(9), d = '';
    for (var i = 0; i < 18; i++) d += circD(r1(60 + R() * 1080), r1(150 + R() * 230), r1(1.8 + R() * 2.2)) + ' ';
    b += p(d, '#FFE58A', 0, null, 'opacity=".85"');
    return wrap(defs, b, 's-grotta');
  }

  /* ---- 6 Torget ---- */
  function sTorget() {
    var u = ++_uid, sk = 'sk' + u;
    var defs = lg(sk, [[0, '#A2D5F2'], [1, '#EEF7FB']]);
    var b = skyRect(sk);
    b += cloud(300, 70, .8, .9) + cloud(880, 90, .7, .85);
    var hill = [[-20, 236], [200, 166], [420, 200], [650, 146], [900, 186], [1220, 156]];
    b += p(ridge(hill), '#A6D0AE', 0);
    var R0 = rng(4), hd = '';
    for (var k = 0; k < 24; k++) { var hx = 40 + R0() * 1120, hy = ry(hill, hx) + 20 + R0() * 50; hd += 'M' + r1(hx) + ' ' + r1(hy) + ' h10 v-7 l-5 -5 l-5 5Z '; }
    b += p(hd, '#F4EFE6', 0, null, 'opacity=".9"');
    // Bryggen row
    var cols = ['#D9534A', '#F0B640', '#F4EFE6', '#E9833C', '#B8553A', '#F2D06B', '#D9534A', '#F4EFE6', '#E9833C', '#C8473C', '#F0B640'];
    var x = -30, base = 350, i = 0, R = rng(12);
    while (x < 1220) {
      var w = 96 + Math.round(R() * 34), h = 120 + Math.round(R() * 50), c = cols[i % cols.length];
      var top = base - h, peak = top - w * 0.48;
      b += p('M' + x + ' ' + base + ' L' + x + ' ' + top + ' L' + (x + w / 2) + ' ' + r1(peak) + ' L' + (x + w) + ' ' + top + ' L' + (x + w) + ' ' + base + 'Z', c, 4, dk(c, .22));
      b += ln('M' + (x + w * .25) + ' ' + (top + 4) + ' L' + (x + w * .25) + ' ' + base + ' M' + (x + w * .75) + ' ' + (top + 4) + ' L' + (x + w * .75) + ' ' + base, dk(c, .2), 2, 'opacity=".35"');
      var wd = '', ww = 16, wh = 20;
      [[.3, top + 22], [.7, top + 22], [.3, top + 62], [.7, top + 62]].forEach(function (q) { wd += 'M' + r1(x + w * q[0] - ww / 2) + ' ' + q[1] + ' h' + ww + ' v' + wh + ' h-' + ww + 'Z '; });
      wd += 'M' + r1(x + w / 2 - 7) + ' ' + r1(peak + w * .2) + ' h14 v14 h-14Z';
      b += p(wd, '#FFF6DE', 3, dk(c, .3));
      b += rect(x + w / 2 - 11, base - 34, 22, 34, 4, dk(c, .3), 0);
      x += w; i++;
    }
    b += ln('M0 ' + (base - 4) + ' L1200 ' + (base - 4), '#8E6A4A', 6, 'opacity=".4"');
    // bunting
    var bd = 'M-10 40 Q300 110 600 60 Q900 10 1210 70', fl = ['#FF6B6B', '#FFC93A', '#5BB8F5', '#6CCB5F', '#B88CFF'];
    b += ln(bd, '#7A5A3A', 2.5);
    var fs = '';
    for (var j = 0; j < 22; j++) {
      var t = j / 21, fx, fy;
      if (t < .5) { var tt = t * 2; fx = (1 - tt) * (1 - tt) * -10 + 2 * (1 - tt) * tt * 300 + tt * tt * 600; fy = (1 - tt) * (1 - tt) * 40 + 2 * (1 - tt) * tt * 110 + tt * tt * 60; }
      else { var t2 = t * 2 - 1; fx = (1 - t2) * (1 - t2) * 600 + 2 * (1 - t2) * t2 * 900 + t2 * t2 * 1210; fy = (1 - t2) * (1 - t2) * 60 + 2 * (1 - t2) * t2 * 10 + t2 * t2 * 70; }
      fs += p('M' + r1(fx - 12) + ' ' + r1(fy) + ' L' + r1(fx + 12) + ' ' + r1(fy) + ' L' + r1(fx) + ' ' + r1(fy + 26) + 'Z', fl[j % 5], 3);
    }
    b += fs;
    var gnd = [[-20, 360], [1220, 360]];
    b += p('M-20 352 L1220 352 L1220 520 L-20 520Z', '#EAD5AE', 0);
    b += p('M300 520 C380 440 520 412 600 412 C700 412 840 440 920 520Z', '#F1E0BF', 0, null, 'opacity=".8"');
    var cd = '', R2 = rng(33);
    for (var q = 0; q < 46; q++) {
      var cx = R2() < .5 ? R2() * 330 : 870 + R2() * 330, cy = 372 + R2() * 130;
      cd += 'M' + r1(cx) + ' ' + r1(cy) + ' h18 a5 5 0 0 1 0 10 h-18 a5 5 0 0 1 0 -10Z ';
    }
    b += p(cd, '#D8BE92', 0, null, 'opacity=".7"');
    // market stalls
    function stall(x, y, ca, goods) {
      var s = rect(x + 6, y - 150, 10, 150, 4, '#9A6A44', 4) + rect(x + 204, y - 150, 10, 150, 4, '#9A6A44', 4);
      var st = '';
      for (var k = 0; k < 7; k++) {
        var x0 = x - 10 + k * 34.3;
        st += p('M' + r1(x0) + ' ' + (y - 156) + ' L' + r1(x0 + 34.3) + ' ' + (y - 156) + ' L' + r1(x0 + 34.3) + ' ' + (y - 126) + ' A17.15 14 0 0 1 ' + r1(x0) + ' ' + (y - 126) + 'Z', k % 2 ? '#FFFFFF' : ca, 0);
      }
      s += p('M' + (x - 14) + ' ' + (y - 156) + ' L' + (x + 4) + ' ' + (y - 194) + ' L' + (x + 216) + ' ' + (y - 194) + ' L' + (x + 234) + ' ' + (y - 156) + 'Z', ca, 4);
      s += st + ln('M' + (x - 10) + ' ' + (y - 156) + ' L' + (x + 230) + ' ' + (y - 156), dk(ca), 4);
      s += rect(x - 4, y - 70, 228, 70, 8, '#D9A060', 4) + ln('M' + (x + 10) + ' ' + (y - 40) + ' L' + (x + 210) + ' ' + (y - 40), dk('#D9A060', .15), 3, 'opacity=".6"');
      goods.forEach(function (k, idx) { s += gfood(k, x + 4 + idx * 54, y - 116, .5); });
      s += hl('M' + x + ' ' + (y - 66) + ' L' + (x + 200) + ' ' + (y - 66) + ' C' + (x + 140) + ' ' + (y - 63) + ' ' + (x + 60) + ' ' + (y - 62) + ' ' + x + ' ' + (y - 60) + 'Z', .5);
      return s;
    }
    b += stall(96, 500, '#E5483F', ['eple', 'paere', 'eple', 'gulrot']) + stall(884, 500, '#3E8EE0', ['fisk', 'reke', 'ost', 'brod']);
    return wrap(defs, b, 's-torget');
  }

  /* ---- 7 Rommet ---- */
  function sRommet() {
    var u = ++_uid, sk = 'sk' + u, nb = 'nb' + u, nb2 = 'nc' + u;
    var defs = lg(sk, [[0, '#171140'], [0.7, '#33256E'], [1, '#4A3488']]) + rg(nb, '#B06BE0', 0.4) + rg(nb2, '#4FA0E8', 0.35);
    var b = skyRect(sk) + glow(nb, 420, 140, 320) + glow(nb2, 900, 260, 300);
    b += stars(70, 77, 330, .85);
    b += sparkle(180, 220, 10, '#FFF6CC') + sparkle(760, 60, 12, '#FFFFFF') + sparkle(1100, 260, 9, '#FFF6CC') + sparkle(520, 250, 7, '#FFFFFF') + sparkle(60, 80, 8, '#FFFFFF');
    // ringed planet
    var ring = function (sweep) { var d = 'M780 130 A100 26 0 0 ' + sweep + ' 980 130'; return ln(d, '#C9853A', 15) + ln(d, '#FFD49A', 8); };
    var pl = ring(1);
    pl += cir(880, 130, 60, '#FF9F5A', 5, '#C9612A');
    pl += ln('M828 104 C860 96 902 96 934 104 M822 140 C856 132 906 134 938 144', '#FFC08A', 7, 'opacity=".8"');
    pl += sd('M926 90 C952 120 946 168 906 188 C936 160 940 120 926 90Z', '#9C3F18', .3) + hl('M836 110 C844 90 862 78 882 74 C866 84 854 98 848 116Z', .35);
    pl += ring(0);
    b += g(pl, 'rotate(-14 880 130)');
    // blue planet
    b += g(cir(210, 110, 36, '#6EC6FF', 5, '#3C8FCC') + cir(198, 100, 7, '#4FA9E8', 0) + cir(224, 124, 5, '#4FA9E8', 0) + hl('M186 100 C188 88 196 82 206 80 C198 86 194 94 192 104Z', .45), 'translate(90 10)');
    b += cir(640, 66, 14, '#FF8FC8', 4, '#C9558E');
    var far = [[-20, 344], [200, 320], [450, 340], [700, 322], [950, 342], [1220, 320]];
    b += p(ridge(far), '#7D6FB6', 0);
    var gnd = [[-20, 376], [260, 362], [540, 376], [820, 364], [1220, 376]];
    b += p(ridge(gnd), '#B9B0DF', 0);
    b += p('M300 520 C380 440 520 412 600 412 C700 412 840 440 920 520Z', '#C9C2E8', 0, null, 'opacity=".6"');
    function crater(x, y, rx) { return ell(x, y, rx, rx * .3, '#9A90C8', 0) + p('M' + (x - rx) + ' ' + y + ' A' + rx + ' ' + r1(rx * .3) + ' 0 0 0 ' + (x + rx) + ' ' + y + ' A' + rx + ' ' + r1(rx * .22) + ' 0 0 1 ' + (x - rx) + ' ' + y + 'Z', '#D8D2F0', 0); }
    b += crater(190, 430, 60) + crater(280, 486, 34) + crater(1010, 440, 64) + crater(940, 492, 30) + crater(420, 396, 22) + crater(800, 398, 26) + crater(60, 386, 18) + crater(1170, 390, 20);
    b += p('M318 480 C316 460 330 448 346 450 C362 452 370 466 366 480Z', '#9C92CC', 4) + hl('M326 470 C328 460 336 455 344 456 C336 460 332 466 331 472Z', .4) + p('M846 478 C846 462 858 454 870 456 C882 458 888 468 886 478Z', '#9C92CC', 4) + hl('M853 470 C855 462 861 459 867 460 C861 463 858 467 857 472Z', .4);
    // flag
    b += g(ln('M1130 420 L1130 330', '#E3E7F2', 5) + p('M1132 332 L1180 344 L1132 360Z', '#FF6B6B', 4) + p(starPts(1148, 346, 6, 2.6, 5), '#FFE45C', 0), 'translate(-100 0)');
    return wrap(defs, b, 's-rommet');
  }

  /* ---- Engen (meadow) ---- */
  function sEng() {
    var u = ++_uid, sk = 'sk' + u, gl = 'gl' + u, pd = 'pd' + u;
    var defs = lg(sk, [[0, '#92D2F4'], [1, '#E4F5FA']]) + rg(gl, '#FFF3B0', 0.95) + lg(pd, [[0, '#8AD3EE'], [1, '#5DB6E2']]);
    var b = skyRect(sk) + glow(gl, 960, 80, 170) + cir(960, 80, 46, '#FFF1A8', 0);
    b += cloud(560, 80, .95, .92) + cloud(780, 46, .6, .8) + cloud(420, 160, .5, .7);
    var far = [[-20, 216], [160, 190], [380, 212], [600, 186], [820, 208], [1040, 184], [1220, 206]];
    b += p(ridge(far), '#C0E5B5', 0);
    var mid = [[-20, 252], [200, 232], [450, 248], [700, 236], [950, 250], [1220, 232]];
    b += p(ridge(mid), '#A9DB97', 0);
    b += tree(420, 248, .55, '#8FCB89', 0, 2) + tree(460, 250, .45, '#97D090', 0, 3) + tree(720, 240, .5, '#8FCB89', 0, 4) + tree(890, 248, .45, '#97D090', 0, 5);
    var gnd = [[-20, 278], [300, 268], [600, 276], [900, 266], [1220, 274]];
    b += p(ridge(gnd), '#A3DB80', 0);
    b += p('M160 520 C240 360 440 318 600 318 C780 318 980 360 1060 520Z', '#B3E394', 0, null, 'opacity=".55"');
    // fence
    var fd = '', fx;
    for (fx = 340; fx <= 790; fx += 50) fd += 'M' + fx + ' ' + r1(ry(gnd, fx) + 2) + ' L' + fx + ' ' + r1(ry(gnd, fx) - 34) + ' ';
    var rails = 'M330 ' + r1(ry(gnd, 340) - 26) + ' Q565 ' + r1(ry(gnd, 565) - 26) + ' 800 ' + r1(ry(gnd, 790) - 26) + ' M330 ' + r1(ry(gnd, 340) - 12) + ' Q565 ' + r1(ry(gnd, 565) - 12) + ' 800 ' + r1(ry(gnd, 790) - 12);
    b += ln(rails, '#C9A97A', 8) + ln(rails, '#EBD4AA', 4) + ln(fd, '#C9A97A', 11) + ln(fd, '#EFDAB2', 6);
    var tr_ = '';
    // big tree
    tr_ += p('M92 300 C100 250 98 200 102 150 L136 150 C138 200 136 250 146 300 C130 306 108 306 92 300Z', '#9A6A44', 5);
    tr_ += ln('M118 190 C100 170 90 160 72 150 M120 170 C140 150 150 140 168 132', '#9A6A44', 9);
    tr_ += p(blobD(118, 110, 108, 9, 21), '#68BE68', 6);
    tr_ += sd(blobD(150, 130, 70, 7, 22), '#3E8E46', .18) + hl(blobD(78, 76, 34, 6, 23), .25);
    tr_ += cir(80, 120, 7, '#F2483F', 3) + cir(150, 80, 7, '#F2483F', 3) + cir(170, 140, 7, '#F2483F', 3) + cir(110, 160, 6, '#F2483F', 3);
    tr_ += ell(124, 304, 70, 10, '#5E9E4C', 0, null, 'opacity=".25"');
    b += g(tr_, 'translate(90 0)');
    var pond_ = '';
    // pond
    pond_ += p('M940 312 C940 290 1010 284 1080 286 C1160 288 1200 296 1210 316 C1214 340 1150 352 1070 352 C990 352 940 336 940 312Z', 'url(#' + pd + ')', 5, '#7ABF6A');
    pond_ += ln('M990 318 q14 -6 28 0 M1080 330 q14 -6 28 0 M1040 300 q10 -4 20 0', '#FFFFFF', 3, 'opacity=".6"');
    pond_ += g(p('M0 0 L14 -5 C10 -11 5 -12 0 -12 C-12 -12 -20 -6 -20 0 C-20 7 -11 10 0 10 C12 10 18 6 18 2Z', '#6FC36A', 3) + p(starPts(-3, -1, 8, 3.4, 6), '#FFA6CF', 2.5, '#E07BAA'), 'translate(1130 322)');
    var rd = '';
    [1180, 1192, 1204].forEach(function (x, i) { rd += 'M' + x + ' 316 Q' + (x - 4) + ' 280 ' + (x - 8 + i * 6) + ' ' + (250 + i * 8) + ' '; });
    pond_ += ln(rd, '#4E9A45', 4.5) + rect(1166, 256, 9, 22, 4.5, '#9A6234', 2.5, '#6F421E');
    b += g(pond_, 'translate(-140 0)');
    // edge flowers & tufts (lower area kept open)
    b += tuft(110, 486, 1.5, '#8CCB6C') + tuft(1090, 490, 1.5, '#8CCB6C') + tuft(300, 330, 1, '#8CCB6C') + tuft(860, 340, 1, '#8CCB6C');
    b += minifl(140, 430, 1.3, '#FFFFFF') + minifl(170, 462, 1, '#FFB3C8') + minifl(1050, 430, 1.2, '#FFFFFF') + minifl(1030, 470, 1, '#FFD34D') + minifl(1080, 390, 1, '#B79CFF') + minifl(120, 370, 1, '#FFD34D') + minifl(60, 480, 1.2, '#FFB3C8') + minifl(1150, 480, 1.2, '#FFFFFF');
    // butterflies
    function bf(x, y, c) { return g(ell(-6, -4, 7, 6, c, 2.5) + ell(6, -4, 7, 6, c, 2.5) + ell(-4, 5, 5, 4, c, 2.5) + ell(4, 5, 5, 4, c, 2.5) + rect(-1.5, -8, 3, 16, 1.5, '#4A3A5A', 0), 'translate(' + x + ' ' + y + ') rotate(-15)'); }
    b += bf(380, 190, '#FFB3D1') + bf(820, 160, '#FFD34D');
    return wrap(defs, b, 's-eng');
  }

  /* ---- Kveld (sunset) ---- */
  function sKveld() {
    var u = ++_uid, sk = 'sk' + u, sg = 'sg' + u, wg = 'wg' + u;
    var defs = lg(sk, [[0, '#3E3482'], [0.38, '#8A5A9E'], [0.62, '#E8869A'], [0.82, '#FFB27A'], [1, '#FFD392']]) + rg(sg, '#FFD48A', 0.8) + rg(wg, '#FFD86B', 0.85);
    var b = skyRect(sk);
    b += stars(34, 15, 170, .85) + sparkle(420, 70, 9, '#FFF6CC') + sparkle(900, 40, 8, '#FFFFFF') + sparkle(620, 110, 6, '#FFFFFF');
    b += g(p('M196 52 C170 60 162 96 182 116 C200 134 230 130 242 114 C220 120 196 108 192 86 C190 70 196 58 206 52 C202 51 199 51 196 52Z', '#FFF1C2', 4, '#E5C27A'), 'translate(90 10)');
    b += glow(sg, 640, 300, 300) + cir(640, 300, 72, '#FFC36B', 0);
    b += cloud(380, 200, .9, .55, '#FFC3B8') + cloud(860, 170, .8, .5, '#F7B0C0') + cloud(1100, 230, .6, .45, '#FFC3B8');
    var far = [[-20, 292], [180, 262], [420, 288], [640, 272], [860, 290], [1060, 264], [1220, 286]];
    b += p(ridge(far), '#A07BA8', 0);
    var mid = [[-20, 326], [200, 304], [450, 320], [700, 310], [950, 326], [1220, 304]];
    b += p(ridge(mid), '#77668F', 0);
    b += pineRow([10, 40, 72, 104, 240, 280, 320, 1050, 1080, 1110, 1140, 1170, 1200], mid, 14, 50, 90, '#5E5480', 31);
    var gnd = [[-20, 368], [260, 354], [560, 366], [860, 352], [1220, 364]];
    b += p(ridge(gnd), '#58756A', 0);
    b += p('M240 520 C340 430 500 398 600 398 C700 398 820 430 900 520Z', '#698678', 0, null, 'opacity=".7"');
    // tree silhouette left
    b += p('M160 380 L166 250 L184 250 L192 380Z', '#4A3E56', 0) + p(blobD(176, 200, 78, 8, 41), '#4F5A6E', 0);
    // Tiko's den
    var dx = 890, dy = 400;
    b += glow(wg, dx + 54, dy - 110, 150);
    b += rect(dx + 70, dy - 200, 22, 46, 4, '#7A5A4A', 4) + rect(dx + 64, dy - 206, 34, 12, 4, '#8A6A5A', 4);
    b += ln('M' + (dx + 82) + ' ' + (dy - 214) + ' C' + (dx + 70) + ' ' + (dy - 236) + ' ' + (dx + 96) + ' ' + (dy - 248) + ' ' + (dx + 84) + ' ' + (dy - 272) + ' C' + (dx + 76) + ' ' + (dy - 288) + ' ' + (dx + 100) + ' ' + (dy - 298) + ' ' + (dx + 92) + ' ' + (dy - 316), '#E8D8F0', 9, 'opacity=".45"');
    b += p('M' + (dx - 170) + ' ' + (dy + 10) + ' C' + (dx - 170) + ' ' + (dy - 140) + ' ' + (dx - 80) + ' ' + (dy - 200) + ' ' + dx + ' ' + (dy - 200) + ' C' + (dx + 80) + ' ' + (dy - 200) + ' ' + (dx + 170) + ' ' + (dy - 140) + ' ' + (dx + 170) + ' ' + (dy + 10) + 'Z', '#6E8A5C', 6, '#4A6440');
    b += p('M' + (dx - 140) + ' ' + (dy - 90) + ' C' + (dx - 120) + ' ' + (dy - 150) + ' ' + (dx - 70) + ' ' + (dy - 182) + ' ' + (dx - 20) + ' ' + (dy - 188) + ' C' + (dx - 70) + ' ' + (dy - 170) + ' ' + (dx - 110) + ' ' + (dy - 130) + ' ' + (dx - 124) + ' ' + (dy - 80) + 'Z', '#FFFFFF', 0, null, 'opacity=".14"');
    b += tuft(dx - 60, dy - 186, 1.2, '#7E9C66') + tuft(dx + 40, dy - 194, 1, '#7E9C66');
    // door
    b += p('M' + (dx - 58) + ' ' + (dy + 8) + ' L' + (dx - 58) + ' ' + (dy - 50) + ' C' + (dx - 58) + ' ' + (dy - 90) + ' ' + (dx + 2) + ' ' + (dy - 90) + ' ' + (dx + 2) + ' ' + (dy - 50) + ' L' + (dx + 2) + ' ' + (dy + 8) + 'Z', '#9A6440', 6, '#5E3A22');
    b += ln('M' + (dx - 38) + ' ' + (dy - 72) + ' L' + (dx - 38) + ' ' + (dy + 6) + ' M' + (dx - 18) + ' ' + (dy - 72) + ' L' + (dx - 18) + ' ' + (dy + 6), '#7A4A2A', 3, 'opacity=".7"');
    b += cir(dx - 10, dy - 26, 4.5, '#FFD86B', 0);
    // round window lit
    b += cir(dx + 70, dy - 86, 32, '#FFD86B', 6, '#5E3A22') + cir(dx + 62, dy - 94, 12, '#FFF3C4', 0) + ln('M' + (dx + 70) + ' ' + (dy - 116) + ' L' + (dx + 70) + ' ' + (dy - 56) + ' M' + (dx + 40) + ' ' + (dy - 86) + ' L' + (dx + 100) + ' ' + (dy - 86), '#5E3A22', 5);
    // path stones
    b += ell(dx - 40, dy + 40, 26, 8, '#8D8AA8', 0) + ell(dx - 76, dy + 74, 30, 9, '#8D8AA8', 0) + ell(dx - 126, dy + 104, 32, 10, '#8D8AA8', 0);
    // fireflies
    var R = rng(51), d = '';
    for (var i = 0; i < 16; i++) d += circD(r1(R() < .5 ? R() * 400 : 760 + R() * 440), r1(300 + R() * 180), r1(2 + R() * 2.2)) + ' ';
    b += p(d, '#FFE58A', 0, null, 'opacity=".9"');
    b += tuft(300, 470, 1.4, '#4A6458') + tuft(880, 490, 1.3, '#4A6458') + tuft(40, 470, 1.6, '#4A6458');
    return wrap(defs, b, 's-kveld');
  }

  var SCENES = [sSkogen, sStranda, sFjellet, sElva, sGarden, sGrotta, sTorget, sRommet];
  A.scene = function (i) {
    if (i === 'eng') return sEng();
    if (i === 'kveld') return sKveld();
    var f = SCENES[((+i || 0) % 8 + 8) % 8];
    return f();
  };

  // exposed helpers (handy for the UI)
  A.shade = shade;
})(window.ART);
