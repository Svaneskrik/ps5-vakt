window.ART = window.ART || {};
/* Tikos tallreise – procedural SVG character library (classic script, ES2019).
   ART.animal(key), ART.tiko(mood, hat), ART.hat(key), ART.ANIMALS, ART.HATS */
(function (ART) {
  'use strict';
  var EYE = '#2B2340', MOUTH = '#5B2A3A', MIN = '#7A2E45', TONGUE = '#FF7D93', BLUSH = '#FF8FA3';
  var CREAM = '#FFF1DC', NOSE = '#3B2530', WH = '#FFFFFF';

  function n(v) { return Math.round(v * 10) / 10; }

  /* ---------- colour ---------- */
  var cache = {};
  function sh(hex, dl) {
    if (dl == null) dl = -25;
    var key = hex + dl;
    if (cache[key]) return cache[key];
    var r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
    if (d) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h /= 6;
    }
    l = Math.max(0, Math.min(1, l + dl / 100));
    if (dl < 0) s = Math.min(0.8, s + 0.05);
    function f(p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; }
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    var o = [f(p, q, h + 1 / 3), f(p, q, h), f(p, q, h - 1 / 3)].map(function (v) { var x = Math.round(v * 255).toString(16); return x.length < 2 ? '0' + x : x; });
    return (cache[key] = '#' + o.join('').toUpperCase());
  }

  /* ---------- primitives ---------- */
  function P(d, f, s, x) { return '<path d="' + d + '" fill="' + f + '" stroke="' + (s || sh(f)) + '"' + (x || '') + '/>'; }
  function E(cx, cy, rx, ry, f, s, x) { return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + f + '" stroke="' + (s || sh(f)) + '"' + (x || '') + '/>'; }
  function C(cx, cy, r, f, s, x) { return '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="' + f + '" stroke="' + (s || sh(f)) + '"' + (x || '') + '/>'; }
  function R(x, y, w, h, rx, f, s, xx) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + n(rx) + '" fill="' + f + '" stroke="' + (s || sh(f)) + '"' + (xx || '') + '/>'; }
  function L(d, c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3.5) + '"' + (x || '') + '/>'; }
  function T(d, f, w, s) { return L(d, s || sh(f), w + 10) + L(d, f, w); } // outlined tube
  function rot(a, cx, cy) { return ' transform="rotate(' + a + ' ' + cx + ' ' + cy + ')"'; }
  function op(o) { return ' opacity="' + o + '"'; }
  function NS() { return ' stroke="none"'; }
  function G(cls, ox, oy, inner) { return '<g class="' + cls + '" style="transform-origin:' + ox + 'px ' + oy + 'px">' + inner + '</g>'; }
  function MIR(inner, ax) { ax = ax == null ? 100 : ax; return '<g transform="matrix(-1 0 0 1 ' + (2 * ax) + ' 0)">' + inner + '</g>'; }
  function SYM(inner, ax) { return inner + MIR(inner, ax); }

  // crescent on an ellipse between angles a1..a2 (deg, screen coords)
  function cres(cx, cy, rx, ry, col, a1, a2, k, o) {
    var r = Math.PI / 180, x1 = cx + rx * Math.cos(a1 * r), y1 = cy + ry * Math.sin(a1 * r), x2 = cx + rx * Math.cos(a2 * r), y2 = cy + ry * Math.sin(a2 * r);
    return '<path d="M' + n(x1) + ' ' + n(y1) + 'A' + n(rx) + ' ' + n(ry) + ' 0 0 1 ' + n(x2) + ' ' + n(y2) + 'A' + n(rx * k) + ' ' + n(ry * k) + ' 0 0 0 ' + n(x1) + ' ' + n(y1) + 'Z" fill="' + col + '" opacity="' + o + '" stroke="none"/>';
  }
  function SHD(cx, cy, rx, ry, f, o) { return cres(cx, cy, rx - 1.5, ry - 1.5, sh(f), -25, 112, 1.42, o || 0.2); }
  function HLT(cx, cy, rx, ry, o) {
    return cres(cx, cy, rx - 6, ry - 6, WH, 192, 262, 1.22, o || 0.34);
  }

  function star(cx, cy, r, f, s) {
    var d = '', i, a, rr;
    for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; rr = i % 2 ? r * 0.48 : r; d += (i ? 'L' : 'M') + n(cx + rr * Math.cos(a)) + ' ' + n(cy + rr * Math.sin(a)); }
    return P(d + 'Z', f, s, ' stroke-width="' + Math.max(2, r * 0.28).toFixed(1) + '"');
  }
  function sparkle(cx, cy, r, f) {
    return P('M' + cx + ' ' + (cy - r) + 'Q' + cx + ' ' + cy + ' ' + (cx + r) + ' ' + cy + 'Q' + cx + ' ' + cy + ' ' + cx + ' ' + (cy + r) + 'Q' + cx + ' ' + cy + ' ' + (cx - r) + ' ' + cy + 'Q' + cx + ' ' + cy + ' ' + cx + ' ' + (cy - r) + 'Z', f, null, ' stroke-width="2.5"');
  }
  // rounded spikes along an ellipse arc, closed under the body
  function spikes(cx, cy, rx, ry, a1, a2, cnt, len) {
    var r = Math.PI / 180, st = (a2 - a1) / cnt, d = '', i, a, m;
    for (i = 0; i <= cnt; i++) {
      a = (a1 + i * st) * r;
      var px = n(cx + rx * Math.cos(a)), py = n(cy + ry * Math.sin(a));
      if (!i) { d = 'M' + px + ' ' + py; continue; }
      m = (a1 + (i - 0.5) * st) * r;
      d += 'Q' + n(cx + (rx + len * 2) * Math.cos(m)) + ' ' + n(cy + (ry + len * 2) * Math.sin(m)) + ' ' + px + ' ' + py;
    }
    return d + 'Q' + cx + ' ' + n(cy + ry * 1.25) + ' ' + d.slice(1, d.indexOf('Q')) + 'Z';
  }
  // scalloped fluffy outline
  function cloud(cx, cy, rx, ry, cnt, off) {
    var r = Math.PI / 180, pts = [], i, a;
    for (i = 0; i < cnt; i++) { a = (i * 360 / cnt + (off || 0)) * r; pts.push([n(cx + rx * Math.cos(a)), n(cy + ry * Math.sin(a))]); }
    var d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (i = 1; i <= cnt; i++) {
      var p = pts[i % cnt], q = pts[i - 1], ch = Math.sqrt(Math.pow(p[0] - q[0], 2) + Math.pow(p[1] - q[1], 2));
      d += 'A' + n(ch * 0.58) + ' ' + n(ch * 0.58) + ' 0 0 1 ' + p[0] + ' ' + p[1];
    }
    return d + 'Z';
  }

  /* ---------- face (shared family construction) ---------- */
  function eye(x, y, s) {
    return '<g class="c-pupil">' + E(x, y, 7 * s, 8.6 * s, EYE, 'none') +
      C(x - 2.3 * s, y - 3.3 * s, 2.9 * s, WH, 'none') + C(x + 2.6 * s, y + 3.4 * s, 1.25 * s, WH, 'none') + '</g>';
  }
  function face(o) {
    var es = o.eyes || [[o.x - o.d, o.y, o.s], [o.x + o.d, o.y, o.s]];
    var ey = '', li = '', ha = '', sl = '', bl = '', i;
    for (i = 0; i < es.length; i++) {
      var x = es[i][0], y = es[i][1], s = es[i][2], sk = es[i][3] || o.skin;
      ey += eye(x, y, s);
      li += E(x, y, 8.8 * s, 10.6 * s, sk, 'none') + L('M' + n(x - 7.2 * s) + ' ' + n(y + 0.6 * s) + 'Q' + n(x) + ' ' + n(y + 7 * s) + ' ' + n(x + 7.2 * s) + ' ' + n(y + 0.6 * s), EYE, 3.8);
      ha += L('M' + n(x - 7.5 * s) + ' ' + n(y + 3 * s) + 'Q' + n(x) + ' ' + n(y - 7.5 * s) + ' ' + n(x + 7.5 * s) + ' ' + n(y + 3 * s), EYE, 4.2);
      sl += L('M' + n(x - 7.2 * s) + ' ' + n(y + 0.5 * s) + 'Q' + n(x) + ' ' + n(y + 6.5 * s) + ' ' + n(x + 7.2 * s) + ' ' + n(y + 0.5 * s), EYE, 4);
    }
    var bp = o.blush || [[o.x - o.bx, o.by], [o.x + o.bx, o.by]];
    for (i = 0; i < bp.length; i++) bl += E(bp[i][0], bp[i][1], o.bw || 8.5, o.bh || 5.2, BLUSH, 'none', op(0.38));
    var mx = o.mx == null ? o.x : o.mx, my = o.my, m = o.mouth, w = o.ow || 9, h = o.oh || 14, mc = o.mc || MOUTH;
    if (m == null) {
      if (o.mt === 'w') m = L('M' + (mx - 8) + ' ' + my + 'Q' + (mx - 4) + ' ' + (my + 5.5) + ' ' + mx + ' ' + (my + 1) + 'Q' + (mx + 4) + ' ' + (my + 5.5) + ' ' + (mx + 8) + ' ' + my, mc) + (o.ph ? L('M' + mx + ' ' + o.ph + 'L' + mx + ' ' + (my + 1), mc) : '');
      else { var mw = o.mw || 6; m = L('M' + (mx - mw) + ' ' + my + 'Q' + mx + ' ' + (my + mw) + ' ' + (mx + mw) + ' ' + my, mc); }
      m += o.mextra || '';
    }
    var opn = o.open;
    if (opn == null) {
      opn = P('M' + (mx - w) + ' ' + (my - 1) + 'Q' + mx + ' ' + (my - 3) + ' ' + (mx + w) + ' ' + (my - 1) + 'Q' + (mx + w) + ' ' + (my + h) + ' ' + mx + ' ' + (my + h) + 'Q' + (mx - w) + ' ' + (my + h) + ' ' + (mx - w) + ' ' + (my - 1) + 'Z', MIN, null, ' stroke-width="3.5"') +
        E(mx, my + h * 0.64, w * 0.55, h * 0.2, TONGUE, 'none') + (o.oextra || '');
    }
    return '<g class="c-blush">' + bl + '</g><g class="c-eyes">' + ey + '</g><g class="c-lids">' + li + '</g><g class="c-happy">' + ha + '</g><g class="c-sleep">' + sl + '</g><g class="c-mouth">' + m + '</g><g class="c-open">' + opn + '</g>';
  }
  function whisk(x, y, side, c) { // side -1 left, 1 right
    var s = side, d = '';
    d += 'M' + x + ' ' + y + 'Q' + (x + s * 12) + ' ' + (y - 4) + ' ' + (x + s * 24) + ' ' + (y - 5);
    d += 'M' + x + ' ' + (y + 5) + 'Q' + (x + s * 12) + ' ' + (y + 5) + ' ' + (x + s * 24) + ' ' + (y + 8);
    return L(d, c, 2.6);
  }
  function teeth(x, y, w, h) {
    return R(x - w, y, w, h, 2, WH, '#CFC3C8', ' stroke-width="2.5"') + R(x, y, w, h, 2, WH, '#CFC3C8', ' stroke-width="2.5"');
  }
  function leg(x, y0, y1, w, f, hoof, s) {
    return R(x - w / 2, y0, w, y1 - y0, w / 2.3, f, s) + (hoof ? R(x - w / 2 - 1, y1 - 10, w + 2, 12, 5.5, hoof) : '');
  }

  /* ---------- composer ---------- */
  function build(p, cls) {
    var hx = p.hx || 100, hy = p.hy || 130;
    return '<svg class="ch' + (cls ? ' ' + cls : '') + '" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false">' +
      '<g class="c-shadow"><ellipse cx="' + (p.sx || 100) + '" cy="192" rx="' + (p.sw || 54) + '" ry="7" fill="#000" opacity=".12" stroke="none"/></g>' +
      '<g class="c-all">' + (p.wrap ? '<g transform="' + p.wrap + '">' : '') + (p.back || '') + (p.body || '') +
      '<g class="c-head" style="transform-origin:' + hx + 'px ' + hy + 'px">' + p.head + '</g>' + (p.front || '') + (p.wrap ? '</g>' : '') + '</g></svg>';
  }

  var D = {};

  /* ================= TIKO ================= */
  var TK = { O: '#FF8A3D', Br: '#6B3A2A' };
  function tikoParts() {
    var O = TK.O, Br = TK.Br, Cr = CREAM;
    var tail = G('c-tail', 122, 170,
      P('M112 182 C150 194 196 182 196 146 C196 124 190 106 180 96 C172 90 162 94 164 104 C166 120 160 146 116 162Z', O) +
      cres(160, 146, 36, 40, sh(O), -10, 80, 1.5, 0.18) +
      P('M196 146 C196 124 190 106 180 96 C172 90 162 94 164 104 C165 110 165 116 164 121 Q172 119 176 129 Q184 127 188 138 Q194 139 196 146Z', Cr) +
      L('M178 160 C172 170 160 176 146 178', sh(O), 3.5));
    var body = E(100, 152, 39, 33, O) + SHD(100, 152, 39, 33, O) + HLT(100, 152, 39, 33) +
      E(100, 161, 24, 20, Cr) +
      SYM(E(66, 152, 9, 14, Br, null, rot(18, 66, 152))) +
      SYM(E(80, 185, 15, 8.5, Br) + L('M76 183 L76 188 M84 183 L84 188', sh(Br, 15), 2.5));
    var ear = G('c-ear', 74, 52,
      P('M46 72 C38 46 42 22 54 10 C68 12 86 28 96 46Z', O) +
      P('M55 60 C50 44 52 30 57 22 C66 26 76 36 81 46Z', '#FFD2B8') +
      P('M46 34 C46 22 50 14 54 10 C62 11 70 16 77 23 C66 23 55 27 46 34Z', Br));
    var head = SYM(ear) +
      P('M100 32 C140 32 160 58 160 86 C160 100 166 108 172 114 C158 117 150 126 136 131 C124 136 112 138 100 138 C88 138 76 136 64 131 C50 126 42 117 28 114 C34 108 40 100 40 86 C40 58 60 32 100 32Z', O) +
      cres(100, 85, 58, 51, sh(O), -20, 60, 1.45, 0.16) + HLT(100, 85, 58, 51) +
      P('M100 98 C114 98 126 106 142 114 C134 128 118 136 100 136 C82 136 66 128 58 114 C74 106 86 98 100 98Z', Cr) +
      P('M92 106 Q100 102 108 106 Q107 113 100 115 Q93 113 92 106Z', NOSE) + E(97, 106, 2.6, 1.6, WH, 'none', op(0.6));
    return { back: tail, body: body, head: head, faceO: { x: 100, y: 91, d: 25, s: 1.38, skin: O, mx: 100, my: 119, mt: 'w', ph: 115, bx: 40, by: 113, oh: 13 }, hy: 134, sw: 52 };
  }

  /* ================= ISLAND 1: SKOGEN ================= */
  D.ekorn = function () {
    var Cc = '#D9733C', Tl = '#E5884E', Dk = '#8E4527', Cr = CREAM;
    var tail = G('c-tail', 122, 176,
      P('M116 184 C170 193 199 152 195 104 C191 58 156 28 124 42 C102 52 108 88 134 80 C149 76 155 93 153 113 C150 143 140 162 116 168Z', Tl) +
      cres(160, 110, 34, 64, sh(Tl), -40, 80, 1.5, 0.2) +
      P('M128 50 C150 44 176 62 182 96 C186 122 180 148 164 164 C176 140 178 112 172 92 C166 70 150 56 128 50Z', '#F4A877', 'none', op(0.55)) +
      L('M132 70 C138 66 144 68 146 74', sh(Tl), 3.5));
    var body = E(96, 156, 35, 30, Cc) + SHD(96, 156, 35, 30, Cc) + HLT(96, 156, 35, 30) +
      E(96, 163, 22, 19, Cr) +
      E(78, 186, 14, 8, Cc) + E(114, 186, 14, 8, Cc);
    var front = P('M84 144 C84 158 90 168 96 174 C102 168 108 158 108 144Z', '#D9A05A') + L('M90 150 Q91 158 95 164', WH, 3, op(0.4)) +
      P('M80 146 C78 132 114 132 112 146 C104 150 88 150 80 146Z', '#9A6642') + L('M86 140 L90 144 M94 138 L98 143 M102 138 L106 143', sh('#9A6642', 12), 2.2) + L('M96 133 Q97 128 101 126', '#6B4230', 3.5) +
      E(82, 160, 8, 7.5, Cc) + E(110, 160, 8, 7.5, Cc);
    var ear = G('c-ear', 72, 52,
      P('M58 72 C50 52 52 34 61 24 C75 31 84 45 86 58Z', Cc) +
      P('M63 62 C59 50 61 40 64 34 C71 40 76 48 78 56Z', '#F7B98F') +
      P('M60 28 C55 18 59 9 67 5 C66 13 70 19 68 29Z', '#A9532C'));
    var head = SYM(ear, 96) + E(96, 88, 51, 46, Cc) + SHD(96, 88, 51, 46, Cc, 0.15) + HLT(96, 88, 51, 46) +
      E(96, 112, 19, 13.5, Cr) + E(96, 104, 6.5, 4.6, NOSE) + E(94.5, 102.8, 2, 1.2, WH, 'none', op(0.6));
    return { back: tail, body: body, front: front, head: head, faceO: { x: 96, y: 90, d: 24, s: 1.32, skin: Cc, my: 110, mt: 'w', ph: 108, bx: 37, by: 106, mextra: teeth(96, 113, 5, 7), oh: 12 }, hx: 96, hy: 132, sx: 108, sw: 60 };
  };

  D.pinnsvin = function () {
    var Sp = '#8C5E45', Sp2 = '#A87656', Fc = '#F6D7AE', Cr = '#FFE9CC';
    var back = P(spikes(100, 122, 66, 56, 150, 390, 14, 12), Sp) +
      P(spikes(100, 124, 54, 44, 165, 375, 11, 9), Sp2) +
      cres(100, 122, 66, 56, sh(Sp), -40, 20, 1.5, 0.25) +
      // apple stuck on the spikes
      C(150, 64, 13, '#FF5A5A') + HLT(150, 64, 13, 13) + L('M150 51 Q151 46 154 44', '#6B4230', 3) + E(158, 48, 6, 3.4, '#7CCB5B', null, rot(-25, 158, 48) + ' stroke-width="3"') +
      E(80, 186, 13, 8, '#D9A877') + E(120, 186, 13, 8, '#D9A877');
    var body = E(100, 165, 40, 22, Fc);
    var head = E(100, 128, 50, 46, Fc) + SHD(100, 128, 50, 46, Fc, 0.18) + HLT(100, 128, 50, 46) +
      E(100, 143, 16, 12, Cr) + C(100, 134, 7, NOSE) + C(98, 132, 2, WH, 'none', op(0.6));
    var front = SYM(E(64, 158, 8, 12, '#D9A877', null, rot(25, 64, 158)));
    return { back: back, body: body, head: head, front: front, faceO: { x: 100, y: 119, d: 23, s: 1.32, skin: Fc, my: 149, mw: 5, bx: 36, by: 140, ow: 7, oh: 11 }, hy: 172, sw: 64 };
  };

  D.ugle = function () {
    var B = '#8F86D6', W = '#7268BF', Cr = CREAM, Bk = '#FFB23D';
    var tufts = SYM(G('c-ear', 62, 48, P('M52 58 C42 40 42 22 48 12 C62 20 74 32 80 42Z', B)));
    var body = P('M100 26 C150 26 170 64 168 110 C166 158 138 188 100 188 C62 188 34 158 32 110 C30 64 50 26 100 26Z', B) +
      SHD(100, 107, 68, 81, B, 0.2) + HLT(100, 107, 68, 81) +
      E(100, 152, 36, 30, Cr) +
      L('M84 140 Q90 146 96 140 M104 140 Q110 146 116 140 M92 156 Q98 162 104 156 M100 170 Q106 176 112 170 M80 158 Q84 163 88 158', sh(Cr, -18), 3);
    var wings = G('c-wing', 44, 118, P('M40 112 C22 124 20 158 34 172 C46 160 54 136 50 114Z', W)) +
      MIR(G('c-wing', 44, 118, P('M40 112 C22 124 20 158 34 172 C46 160 54 136 50 114Z', W)));
    var feet = SYM(E(86, 189, 10, 5.5, Bk) + L('M82 187 L82 191 M90 187 L90 191', sh(Bk), 2.2));
    var head = C(74, 96, 26, Cr) + C(126, 96, 26, Cr) + L('M52 80 Q74 64 98 82 M102 82 Q126 64 148 80', sh(B), 3.5);
    var beakC = P('M91 114 Q100 108 109 114 Q105 127 100 130 Q95 127 91 114Z', Bk);
    var beakO = P('M90 112 Q100 106 110 112 Q106 120 100 121 Q94 120 90 112Z', Bk) + P('M93 124 Q100 121 107 124 Q105 133 100 135 Q95 133 93 124Z', sh(Bk, -6)) + E(100, 122.5, 6, 2.5, MIN, 'none');
    return { back: tufts, body: body + wings + feet, head: head, faceO: { x: 100, y: 97, d: 26, s: 1.48, skin: Cr, my: 120, mouth: beakC, open: beakO, bx: 46, by: 116 }, hy: 186, sw: 52 };
  };

  D.bjorn = function () {
    var B = '#A86A43', M = '#F1D0A9', In = '#E7AF86', Pot = '#5DA2E0', H = '#FFC93C';
    var back = sparkle(178, 120, 5, '#FFE27A');
    var body = E(100, 156, 52, 36, B) + SHD(100, 156, 52, 36, B) + HLT(100, 156, 52, 36) + E(100, 160, 33, 26, M) +
      SYM(E(70, 186, 19, 10, B) + E(70, 186, 9, 5, In, 'none'));
    var front = R(78, 140, 44, 40, 14, Pot) + SHD(100, 160, 22, 20, Pot, 0.2) + R(74, 136, 52, 10, 5, sh(Pot, 10)) +
      P('M80 138 Q100 132 120 138 L120 144 Q118 152 115 144 Q110 156 106 144 Q98 150 92 144 Q88 154 84 144 Z', H) +
      R(88, 152, 24, 16, 5, CREAM, null, ' stroke-width="3"') + E(100, 160, 5, 4, H, null, ' stroke-width="2.5"') +
      E(74, 158, 12, 13, B) + E(126, 158, 12, 13, B) +
      // little bee
      '<g class="c-bee" style="transform-origin:166px 40px">' + E(160, 30, 7, 5, WH, '#B8C6E0', op(0.85) + ' stroke-width="3"') + E(170, 30, 7, 5, WH, '#B8C6E0', op(0.85) + ' stroke-width="3"') +
      E(165, 42, 11, 8.5, H, null, ' stroke-width="3.5"') + L('M162 35 L162 49 M168 35 L168 49', NOSE, 3) + C(175, 41, 1.6, NOSE, 'none') + '</g>';
    var ears = SYM(G('c-ear', 54, 46, C(54, 42, 18, B) + C(56, 44, 9, In, 'none')));
    var head = ears + E(100, 82, 61, 52, B) + SHD(100, 82, 61, 52, B, 0.15) + HLT(100, 82, 61, 52) +
      E(100, 109, 25, 18, M) + E(100, 100, 10.5, 7, NOSE) + E(97, 98, 3.4, 2, WH, 'none', op(0.6));
    return { back: back, body: body, front: front, head: head, faceO: { x: 100, y: 87, d: 29, s: 1.4, skin: B, my: 112, mt: 'w', ph: 107, bx: 44, by: 106 }, hy: 134, sw: 66 };
  };

  /* ================= ISLAND 2: STRANDA ================= */
  D.krabbe = function () {
    var K = '#FF6F5E', Kd = '#F25A4C';
    var claw = 'M34 84 L46 63 A23 23 0 1 1 27.5 60 Z';
    var legsL = T('M54 160 Q36 164 28 178', K, 8) + T('M60 168 Q48 178 46 190', K, 8) + T('M50 150 Q30 150 22 162', K, 8);
    var back = SYM(legsL) + SYM(T('M52 132 Q36 122 34 102', K, 10));
    var claws = G('c-wing', 40, 110, P(claw, K) + HLT(32, 82, 22, 22)) + MIR(G('c-wing', 40, 110, P(claw, K) + HLT(32, 82, 22, 22)));
    var head = SYM(T('M84 104 Q80 88 78 74', K, 8)) +
      C(76, 64, 17, K) + C(124, 64, 17, K) + HLT(76, 64, 17, 17) + HLT(124, 64, 17, 17) +
      P('M38 142 C38 110 68 98 100 98 C132 98 162 110 162 142 C162 170 134 182 100 182 C66 182 38 170 38 142Z', K) +
      SHD(100, 140, 62, 42, K, 0.2) + HLT(100, 140, 62, 42) +
      C(70, 118, 4, '#FF9B8A', 'none') + C(132, 116, 5, '#FF9B8A', 'none') + C(142, 130, 3, '#FF9B8A', 'none') +
      L('M70 166 Q100 176 130 166', Kd, 3);
    return { back: back, body: '', head: head, front: claws, faceO: { eyes: [[76, 66, 1.2], [124, 66, 1.2]], x: 100, skin: K, my: 140, mw: 8, blush: [[72, 138], [128, 138]], ow: 11, oh: 15 }, hy: 182, sw: 72 };
  };

  D.maake = function () {
    var Wt = '#FAF8F2', S = '#B9C0CC', Gr = '#B7C3D6', Bk = '#FFC23D', Ft = '#FF9A3D';
    var back = SYM(T('M86 176 L84 186', Ft, 4) + P('M74 190 Q84 180 94 190 Q84 194 74 190Z', Ft, null, ' stroke-width="3.5"'));
    var body = E(100, 148, 46, 40, Wt, S) + cres(100, 148, 44.5, 38.5, S, -25, 112, 1.42, 0.25) + HLT(100, 148, 46, 40) +
      G('c-wing', 70, 124, P('M72 120 C56 128 52 154 60 172 C74 166 82 146 80 124Z', Gr) + L('M64 138 Q69 150 67 164', sh(Gr), 2.8)) +
      MIR(G('c-wing', 70, 124, P('M72 120 C56 128 52 154 60 172 C74 166 82 146 80 124Z', Gr) + L('M64 138 Q69 150 67 164', sh(Gr), 2.8)));
    var head = L('M96 34 Q92 20 102 16 M102 34 Q104 24 112 22', S, 4) +
      C(100, 78, 46, Wt, S) + cres(100, 78, 44.5, 44.5, S, -20, 70, 1.45, 0.2) + HLT(100, 78, 46, 46);
    var beakC = P('M82 99 Q100 90 118 99 Q114 110 100 116 Q86 110 82 99Z', Bk) + C(106, 107, 3.2, '#FF5A4E', 'none') + L('M86 101 Q100 104 114 101', sh(Bk), 2.5);
    var beakO = P('M81 96 Q100 88 119 96 Q112 104 100 106 Q88 104 81 96Z', Bk) + P('M86 110 Q100 106 114 110 Q110 120 100 123 Q90 120 86 110Z', Bk) + E(100, 107.5, 11, 3.5, MIN, 'none') + C(106, 116, 3, '#FF5A4E', 'none');
    return { back: back, body: body, head: head, faceO: { x: 100, y: 82, d: 21, s: 1.3, skin: Wt, my: 104, mouth: beakC, open: beakO, bx: 35, by: 98 }, hy: 122, sw: 50 };
  };

  D.sel = function () {
    var S = '#A6B7D0', Bl = '#E3EAF5', Sp = '#8597B5';
    var back = SYM(E(76, 188, 18, 7, S, null, rot(-14, 76, 188)));
    var body = P('M100 34 C138 34 154 62 152 96 C150 124 162 150 158 170 C154 188 130 190 100 190 C70 190 46 188 42 170 C38 150 50 124 48 96 C46 62 62 34 100 34Z', S) +
      SHD(100, 112, 56, 76, S, 0.2) + HLT(100, 112, 56, 76) +
      P('M100 120 C124 120 134 140 134 160 C134 178 120 186 100 186 C80 186 66 178 66 160 C66 140 76 120 100 120Z', Bl) +
      C(62, 124, 4, Sp, 'none') + C(140, 118, 5, Sp, 'none') + C(146, 134, 3, Sp, 'none') + C(58, 140, 3, Sp, 'none');
    var front = SYM(G('c-wing', 58, 140, E(54, 156, 11, 24, S, null, rot(32, 54, 156))));
    var head = C(90, 98, 9.5, Bl) + C(110, 98, 9.5, Bl) + E(100, 91, 7, 5, NOSE) + E(98, 89.5, 2.2, 1.3, WH, 'none', op(0.6)) +
      whisk(84, 98, -1, Sp) + whisk(116, 98, 1, Sp);
    return { back: back, body: body, front: front, head: head, faceO: { x: 100, y: 78, d: 23, s: 1.38, skin: S, my: 110, mw: 5, bx: 38, by: 96, ow: 8, oh: 12 }, hy: 150, sw: 58 };
  };

  D.hval = function () {
    var B = '#5E9EE8', Bl = '#DCEBFB', Wt = '#BFE3FF';
    var spout = '<g class="c-spout" style="transform-origin:84px 74px">' +
      T('M84 76 L84 48', Wt, 8) + T('M84 50 C76 30 60 30 52 42', Wt, 7) + T('M84 50 C92 30 108 30 116 42', Wt, 7) +
      C(52, 50, 4.5, Wt) + C(116, 50, 4.5, Wt) + C(70, 22, 3.5, Wt) + C(100, 20, 3.5, Wt) + '</g>';
    var tail = G('c-tail', 158, 150,
      T('M146 158 C164 150 172 136 172 112', B, 18) +
      P('M172 116 C160 116 148 106 150 90 C162 90 170 98 172 106 C174 96 184 88 196 88 C196 104 186 116 172 116Z', B));
    var head = spout +
      P('M14 140 C14 100 48 76 92 76 C130 76 150 100 162 126 C168 140 172 158 160 168 C146 182 120 186 92 186 C46 186 14 176 14 140Z', B) +
      SHD(92, 131, 78, 55, B, 0.2) + HLT(80, 131, 66, 55) +
      P('M22 156 C40 178 80 184 112 182 C132 180 148 174 156 164 C130 170 84 172 54 162 C40 158 30 156 22 156Z', Bl) +
      L('M60 168 Q64 174 70 176 M84 171 Q88 177 94 178 M108 171 Q112 177 118 177', sh(Bl), 3) +
      C(118, 104, 4, '#86B8F0', 'none') + C(132, 112, 3, '#86B8F0', 'none') + C(126, 92, 2.5, '#86B8F0', 'none') +
      G('c-wing', 98, 162, P('M96 160 C110 156 126 164 130 178 C116 182 102 176 96 160Z', sh(B, 6)));
    return { back: tail, body: '', head: head, faceO: { x: 66, y: 128, d: 21, s: 1.38, skin: B, mx: 64, my: 150, mw: 9, bx: 37, by: 146, ow: 11, oh: 13 }, hx: 92, hy: 186, sw: 82, sx: 100 };
  };

  /* ================= ISLAND 3: FJELLET ================= */
  function quad(o) { // frontal quadruped body
    var f = o.f, hoof = o.hoof, y0 = o.y0 || 160, bd = o.bd || 36, fd = o.fd || 16, w = o.w || 16;
    var back = leg(100 - bd, y0, 185, w, sh(f, -6), hoof && sh(hoof, -4), o.s) + leg(100 + bd, y0, 185, w, sh(f, -6), hoof && sh(hoof, -4), o.s);
    var body = E(100, o.cy || 154, o.rx || 46, o.ry || 28, f, o.s) + cres(100, o.cy || 154, (o.rx || 46) - 1.5, (o.ry || 28) - 1.5, o.s || sh(f), -25, 112, 1.42, 0.2) + HLT(100, o.cy || 154, o.rx || 46, o.ry || 28);
    var front = leg(100 - fd, y0 + 6, 190, w + 1, f, hoof, o.s) + leg(100 + fd, y0 + 6, 190, w + 1, f, hoof, o.s);
    return { back: back, body: body, front: front };
  }

  D.geit = function () {
    var G1 = '#D9AA7A', Cr = CREAM, Hn = '#9C8E84', Hf = '#8C7468';
    var q = quad({ f: G1, hoof: Hf, y0: 158 });
    var tail = G('c-tail', 140, 140, P('M140 140 Q152 128 150 120 Q140 124 136 136Z', G1, null, ' stroke-width="4"'));
    var horns = SYM(T('M84 48 C80 30 70 18 58 22', Hn, 10) + L('M78 36 L84 33 M72 26 L76 21', sh(Hn), 2.5));
    var ears = SYM(G('c-ear', 62, 82, P('M64 78 C48 74 32 80 26 92 C40 98 56 94 66 88Z', G1) + P('M58 82 C48 82 40 86 36 90 C46 92 54 90 60 87Z', '#F3B9A6', 'none')));
    var head = horns + ears + E(100, 82, 42, 46, G1) + SHD(100, 82, 42, 46, G1, 0.15) + HLT(100, 82, 42, 46) +
      P('M100 40 C108 40 110 60 108 80 L92 80 C90 60 92 40 100 40Z', Cr, 'none', op(0.75)) +
      P('M90 124 C92 140 98 150 104 150 C104 142 110 134 110 124Z', Cr) +
      E(100, 112, 27, 19, Cr) + E(93, 108, 2.6, 3.4, NOSE, 'none') + E(107, 108, 2.6, 3.4, NOSE, 'none');
    return { back: q.back + tail, body: q.body, front: q.front, head: head, faceO: { x: 100, y: 86, d: 22, s: 1.3, skin: G1, my: 118, mw: 6, bx: 34, by: 104, ow: 7, oh: 10 }, hy: 128, sw: 56 };
  };

  D.sau = function () {
    var Wl = '#FFFCF5', WS = '#D6CBBE', Fc = '#F6D9C6', Lg = '#5A4A58';
    var back = SYM(leg(80, 160, 189, 13, Lg) + R(73, 180, 14, 10, 5, sh(Lg, -6)));
    var body = P(cloud(100, 136, 66, 46, 15, 6), Wl, WS) + cres(100, 136, 64, 44, WS, -20, 110, 1.4, 0.22) + HLT(100, 136, 62, 44);
    var tuft = P(cloud(100, 56, 30, 14, 8, 0), Wl, WS);
    var ears = SYM(G('c-ear', 70, 86, E(60, 90, 17, 8, '#E9BBA4', null, rot(22, 60, 90))));
    var head = ears + E(100, 96, 34, 38, Fc) + SHD(100, 96, 34, 38, Fc, 0.15) + HLT(100, 96, 34, 38) + tuft +
      P('M96 112 Q100 110 104 112 Q102 116 100 116 Q98 116 96 112Z', '#E58A9A', null, ' stroke-width="2.5"');
    return { back: back, body: body, head: head, faceO: { x: 100, y: 100, d: 16, s: 1.22, skin: Fc, my: 120, mt: 'w', ph: 116, bx: 23, by: 114, bw: 6.5, bh: 4.4, ow: 7, oh: 10 }, hy: 132, sw: 62 };
  };

  D.rein = function () {
    var B = '#A8704A', Cr = '#F5DEC2', An = '#E8C690', Hf = '#7E5E50';
    var q = quad({ f: B, hoof: Hf, y0: 160, rx: 44 });
    var antL = T('M82 58 C76 42 68 30 58 16', An, 8) + T('M70 36 C62 34 54 38 44 32', An, 7) + T('M76 46 C84 38 88 30 86 20', An, 7);
    var ears = SYM(G('c-ear', 62, 86, P('M64 82 C50 72 34 76 28 86 C40 96 56 94 66 90Z', B)));
    var head = SYM(antL) + ears + E(100, 92, 46, 42, B) + SHD(100, 92, 46, 42, B, 0.15) + HLT(100, 92, 46, 42) +
      E(100, 118, 23, 15, Cr) + E(100, 108, 10, 7.5, '#FF4D5E') + E(96.5, 105.5, 3.2, 2, WH, 'none', op(0.7));
    var collar = P('M68 128 Q100 144 132 128 L134 136 Q100 154 66 136Z', '#4FA56B') + C(100, 148, 8, '#FFC93C') + L('M96 151 L104 151', sh('#FFC93C'), 2.5);
    return { back: q.back + G('c-tail', 140, 140, E(146, 136, 8, 10, Cr, null, rot(30, 146, 136))), body: q.body + E(100, 164, 26, 14, Cr, null, op(0.9)), front: q.front + collar, head: head, faceO: { x: 100, y: 94, d: 22, s: 1.3, skin: B, my: 124, mw: 5.5, bx: 36, by: 110, ow: 7, oh: 9 }, hy: 132, sw: 56 };
  };

  D.isbjorn = function () {
    var Wt = '#FBF8F2', S = '#BFC9DA', In = '#F4C4CF', Sc = '#E8414E';
    var back = sparkle(26, 70, 7, '#CFEAFF') + sparkle(176, 96, 5, '#CFEAFF');
    var body = E(100, 156, 53, 36, Wt, S) + cres(100, 156, 51.5, 34.5, S, -25, 112, 1.42, 0.28) + HLT(100, 156, 53, 36) +
      SYM(E(70, 186, 19, 10, Wt, S) + E(70, 187, 8, 4.5, '#DCE2EE', 'none')) +
      SYM(E(56, 158, 13, 16, Wt, S, rot(15, 56, 158)));
    var scarf = P('M50 124 Q100 146 150 124 L153 138 Q100 162 47 138Z', Sc) +
      L('M62 134 L60 142 M80 140 L79 148 M100 142 L100 151 M120 140 L121 148 M138 134 L140 142', WH, 4) +
      P('M124 142 L140 176 Q132 182 124 180 L112 148Z', Sc) + L('M120 158 L132 154 M124 168 L136 164', WH, 4);
    var ears = SYM(G('c-ear', 54, 44, C(54, 42, 16, Wt, S) + C(55, 43, 8, In, 'none')));
    var head = ears + E(100, 82, 60, 50, Wt, S) + cres(100, 82, 58.5, 48.5, S, -20, 60, 1.45, 0.2) + HLT(100, 82, 60, 50) +
      E(100, 108, 25, 17, WH, S) + E(100, 99, 10, 7, NOSE) + E(97, 97, 3.2, 2, WH, 'none', op(0.6));
    return { back: back, body: body, front: scarf, head: head, faceO: { x: 100, y: 87, d: 28, s: 1.4, skin: Wt, my: 111, mt: 'w', ph: 106, bx: 44, by: 104 }, hy: 130, sw: 66 };
  };

  /* ================= ISLAND 4: ELVA ================= */
  D.frosk = function () {
    var Gn = '#7CCB5B', Bl = '#E6F4A6', Sp = '#5FAE45';
    var back = SYM(E(54, 172, 22, 16, Gn, null, rot(-20, 54, 172)) + P('M30 188 Q34 178 44 182 Q48 176 56 182 Q62 180 64 188Z', Gn, null, ' stroke-width="4"'));
    var body = E(100, 162, 40, 27, Gn) + SHD(100, 162, 40, 27, Gn) + E(100, 166, 27, 19, Bl) +
      SYM(T('M80 160 Q76 176 78 184', Gn, 9) + P('M68 190 Q70 182 78 182 Q86 182 88 190Z', Gn, null, ' stroke-width="4"'));
    var head = P('M34 112 C34 88 42 76 50 72 C46 52 56 40 70 40 C84 40 93 50 93 64 C97 63 103 63 107 64 C107 50 116 40 130 40 C144 40 154 52 150 72 C158 76 166 88 166 112 C166 138 138 150 100 150 C62 150 34 138 34 112Z', Gn) +
      SHD(100, 104, 66, 46, Gn, 0.18) + HLT(100, 100, 64, 50) +
      C(52, 98, 4, Sp, 'none') + C(148, 96, 5, Sp, 'none') + C(140, 82, 3, Sp, 'none') +
      C(95, 92, 2.2, sh(Gn, -30), 'none') + C(105, 92, 2.2, sh(Gn, -30), 'none');
    var mouth = L('M60 110 Q100 138 140 110', MOUTH, 4) + L('M57 106 Q58 110 62 112 M143 106 Q142 110 138 112', MOUTH, 3.5);
    var open = P('M60 108 Q100 102 140 108 Q132 146 100 146 Q68 146 60 108Z', MIN, null, ' stroke-width="3.5"') + E(100, 134, 20, 7, TONGUE, 'none');
    return { back: back, body: body, head: head, faceO: { eyes: [[70, 64, 1.32], [130, 64, 1.32]], x: 100, skin: Gn, my: 110, mouth: mouth, open: open, blush: [[50, 114], [150, 114]] }, hy: 150, sw: 64 };
  };

  D.and = function () {
    var Y = '#FFD84D', Wg = '#F5C330', Bk = '#FF9F43';
    var back = P('M136 132 Q160 118 164 104 Q150 108 140 112Z', Y) +
      SYM(T('M86 178 L86 184', Bk, 4) + P('M72 190 Q78 180 86 182 Q94 180 100 190 Q86 194 72 190Z', Bk, null, ' stroke-width="3.5"'));
    var body = E(100, 148, 47, 39, Y) + SHD(100, 148, 47, 39, Y) + HLT(100, 148, 47, 39) +
      G('c-wing', 60, 130, P('M60 126 C42 128 36 152 46 166 C50 158 58 160 60 152 C66 150 68 136 66 128Z', Wg)) +
      MIR(G('c-wing', 60, 130, P('M60 126 C42 128 36 152 46 166 C50 158 58 160 60 152 C66 150 68 136 66 128Z', Wg)));
    var head = T('M98 34 C94 22 100 14 108 16', Y, 5) + T('M104 34 C106 26 114 24 118 28', Y, 4) +
      C(100, 74, 44, Y) + SHD(100, 74, 44, 44, Y, 0.15) + HLT(100, 74, 44, 44);
    var beakC = P('M76 96 C76 86 124 86 124 96 C124 104 112 108 100 108 C88 108 76 104 76 96Z', Bk) + L('M84 97 Q100 101 116 97', sh(Bk), 2.5) + E(92, 92, 2, 1.3, sh(Bk, -15), 'none') + E(108, 92, 2, 1.3, sh(Bk, -15), 'none');
    var beakO = P('M76 92 C76 82 124 82 124 92 C124 98 112 100 100 100 C88 100 76 98 76 92Z', Bk) + P('M82 106 C90 103 110 103 118 106 C118 116 110 120 100 120 C90 120 82 116 82 106Z', Bk) + E(100, 102.5, 16, 4, MIN, 'none');
    return { back: back, body: body, head: head, faceO: { x: 100, y: 78, d: 21, s: 1.3, skin: Y, my: 100, mouth: beakC, open: beakO, bx: 34, by: 96 }, hy: 116, sw: 52 };
  };

  D.bever = function () {
    var B = '#A0693F', M = '#E8C6A2', Tl = '#6E4A3A', St = '#C08A55';
    var tail = G('c-tail', 126, 176, P('M120 178 C140 186 176 188 190 172 C196 162 190 150 176 150 C160 150 140 162 120 166Z', Tl) +
      L('M136 162 L170 178 M150 156 L184 172 M146 176 L168 154 M162 180 L182 158', sh(Tl, -10), 2.8));
    var body = E(100, 156, 40, 32, B) + SHD(100, 156, 40, 32, B) + HLT(100, 156, 40, 32) + E(100, 162, 25, 22, M) +
      SYM(E(80, 186, 15, 8, Tl));
    var front = T('M52 150 L148 142', St, 9) + L('M60 149 L72 148 M120 144 L136 143', sh(St), 2.5) + E(150, 132, 8, 4.5, '#7CCB5B', null, rot(-30, 150, 132) + ' stroke-width="3"') +
      E(76, 150, 9, 10, B) + E(124, 146, 9, 10, B);
    var ears = SYM(G('c-ear', 60, 50, C(58, 50, 12, B) + C(59, 51, 6, sh(B, -10), 'none')));
    var head = ears + E(100, 84, 52, 46, B) + SHD(100, 84, 52, 46, B, 0.15) + HLT(100, 84, 52, 46) +
      E(100, 110, 26, 18, M) + E(100, 100, 9.5, 6.5, NOSE) + E(97, 98, 3, 1.8, WH, 'none', op(0.6));
    return { back: tail, body: body, front: front, head: head, faceO: { x: 100, y: 87, d: 25, s: 1.32, skin: B, my: 110, mt: 'w', ph: 106, bx: 40, by: 106, mextra: teeth(100, 113, 7, 11), ow: 9, oh: 12 }, hy: 130, sw: 70, sx: 112 };
  };

  D.elg = function () {
    var B = '#8E5B3C', Ns = '#B07A56', An = '#DDB57E', Hf = '#6E5248';
    var q = quad({ f: B, hoof: Hf, y0: 150, cy: 148, rx: 46, ry: 26, w: 15 });
    var antL = 'M72 58 C56 58 40 58 28 52 C16 46 10 36 12 24 C18 26 22 30 24 36 C24 26 26 18 32 12 C37 18 38 26 39 32 C41 22 47 15 54 13 C56 21 55 29 54 35 C60 30 66 28 72 30 C75 40 76 50 72 58Z';
    var bird = '<g class="c-bee" style="transform-origin:170px 14px">' + E(170, 14, 9, 7, '#6EC3F2') + E(166, 16, 5, 3, '#4BA7DE', 'none') + C(173, 12, 1.6, EYE, 'none') + P('M178 13 L183 15 L178 17Z', '#FFB23D', null, ' stroke-width="2"') + '</g>';
    var ears = SYM(G('c-ear', 66, 78, P('M68 74 C54 66 40 70 34 80 C46 88 60 86 70 82Z', B)));
    var head = SYM(G('c-ear', 70, 56, P(antL, An) + L('M30 44 Q46 50 64 48', sh(An), 2.8))) + bird + ears +
      E(100, 78, 38, 34, B) + SHD(100, 78, 38, 34, B, 0.15) + HLT(100, 78, 38, 34) +
      P('M96 128 C94 140 98 150 104 150 C108 142 108 134 106 128Z', B) +
      E(100, 112, 31, 22, Ns) + HLT(100, 112, 31, 22, 0.25) + E(89, 113, 3.4, 4.8, NOSE, 'none') + E(111, 113, 3.4, 4.8, NOSE, 'none');
    return { back: q.back + G('c-tail', 140, 136, E(144, 132, 6, 8, B, null, rot(30, 144, 132))), body: q.body, front: q.front, head: head, faceO: { x: 100, y: 80, d: 20, s: 1.28, skin: B, my: 124, mw: 6, bx: 31, by: 94, ow: 8, oh: 9 }, hy: 126, sw: 58 };
  };

  /* ================= ISLAND 5: GÅRDEN ================= */
  D.hone = function () {
    var Wt = '#FFF6E6', Cm = '#FF4E5B', Bk = '#FFB23D', Tl = '#E9A25A', Wg = '#F7E3C4';
    var back = G('c-tail', 140, 120, P('M136 124 C142 96 156 78 170 74 C170 92 160 108 146 124Z', Tl) + P('M140 130 C152 108 170 100 184 102 C178 118 164 130 148 136Z', sh(Tl, 8)) + P('M138 116 C136 90 142 70 152 60 C158 76 154 98 146 116Z', sh(Tl, -4))) +
      SYM(L('M88 180 L86 188 M86 188 L78 192 M86 188 L88 193 M86 188 L94 192', Bk, 4));
    var body = P('M100 38 C134 38 148 64 146 90 C168 98 176 130 166 158 C156 182 130 188 100 188 C70 188 44 182 34 158 C26 130 38 104 54 92 C52 64 66 38 100 38Z', Wt) +
      SHD(100, 120, 68, 68, Wt, 0.22) + HLT(100, 124, 66, 64) +
      G('c-wing', 54, 130, P('M52 124 C36 132 34 160 46 172 C58 166 66 148 62 128Z', Wg)) +
      MIR(G('c-wing', 54, 130, P('M52 124 C36 132 34 160 46 172 C58 166 66 148 62 128Z', Wg)));
    var head = G('c-ear', 100, 44, P('M80 46 C74 32 84 24 92 32 C92 18 108 16 110 30 C114 22 128 26 122 42 C110 38 92 38 80 46Z', Cm)) +
      P('M95 106 Q100 104 105 106 Q108 116 100 122 Q92 116 95 106Z', Cm, null, ' stroke-width="3.5"');
    var beakC = P('M90 96 Q100 90 110 96 Q104 106 100 108 Q96 106 90 96Z', Bk, null, ' stroke-width="4"');
    var beakO = P('M89 93 Q100 87 111 93 Q106 99 100 100 Q94 99 89 93Z', Bk, null, ' stroke-width="4"') + P('M92 103 Q100 100 108 103 Q104 110 100 111 Q96 110 92 103Z', Bk, null, ' stroke-width="4"') + E(100, 100.5, 7, 2.2, MIN, 'none');
    return { back: back, body: body, head: head, faceO: { x: 100, y: 84, d: 22, s: 1.28, skin: Wt, my: 100, mouth: beakC, open: beakO, bx: 35, by: 100 }, hy: 120, sw: 56 };
  };

  D.gris = function () {
    var Pk = '#FFAFC1', Sn = '#FF94AC', Hf = '#E7738F';
    var tail = G('c-tail', 140, 150, T('M138 152 C156 150 162 136 152 132 C144 130 146 142 156 142', Pk, 5));
    var body = E(100, 156, 46, 33, Pk) + SHD(100, 156, 46, 33, Pk) + HLT(100, 156, 46, 33) +
      SYM(R(68, 174, 20, 16, 7, Pk) + R(68, 182, 20, 9, 4.5, Hf)) + C(130, 158, 4.5, '#FF97AE', 'none');
    var ear = G('c-ear', 62, 54, P('M60 62 C48 46 46 28 54 18 C68 22 84 34 90 46 C80 50 70 56 60 62Z', Pk) + P('M62 52 C56 42 56 32 60 26 C68 30 76 38 80 44Z', Sn, 'none'));
    var head = SYM(ear) + E(100, 84, 56, 48, Pk) + SHD(100, 84, 56, 48, Pk, 0.15) + HLT(100, 84, 56, 48) +
      E(100, 110, 23, 15, Sn) + HLT(100, 110, 23, 15, 0.3) + E(92.5, 110, 3.6, 5.4, '#C9506E', 'none') + E(107.5, 110, 3.6, 5.4, '#C9506E', 'none');
    return { back: tail, body: body, head: head, faceO: { x: 100, y: 86, d: 28, s: 1.35, skin: Pk, my: 128, mw: 6, bx: 42, by: 106, ow: 8, oh: 3.5 + 0, oextra: '' }, hy: 132, sw: 58 };
  };

  D.ku = function () {
    var Wt = '#FFFDF8', S = '#C9C0BA', Sp = '#4E4152', Mz = '#FFBFCC', Hn = '#F3DFB0', Hf = '#7E6A72';
    var q = quad({ f: Wt, s: S, hoof: Hf, y0: 158, rx: 48 });
    q.back = leg(64, 158, 185, 16, '#EDE8E2', sh(Hf, -4), S) + leg(136, 158, 185, 16, '#EDE8E2', sh(Hf, -4), S);
    var spots = P('M64 144 C70 134 84 136 84 146 C84 156 72 160 66 154 C60 150 60 148 64 144Z', Sp) + P('M120 160 C124 150 140 150 142 160 C144 170 128 174 122 168Z', Sp) + E(132, 140, 6, 5, Sp);
    var tail = G('c-tail', 144, 142, T('M144 142 Q160 150 158 168', Wt, 4, S) + E(158, 172, 6, 7, Sp));
    var horns = SYM(T('M70 52 C62 46 60 38 64 30', Hn, 8));
    var ears = SYM(G('c-ear', 60, 76, P('M62 72 C48 64 32 68 26 80 C38 90 54 88 64 82Z', Wt, S) + P('M56 75 C46 72 38 75 34 80 C44 84 52 82 58 80Z', Mz, 'none')));
    var head = horns + ears + E(100, 80, 46, 42, Wt, S) + cres(100, 80, 44.5, 40.5, S, -20, 60, 1.45, 0.2) + HLT(100, 80, 46, 42) +
      P('M112 44 C122 38 138 44 140 58 C142 70 130 72 124 66 C116 60 108 52 112 44Z', Sp) +
      P('M90 40 C94 36 102 36 106 40 C104 46 100 50 96 48 C92 46 90 44 90 40Z', Sp) +
      E(100, 116, 36, 22, Mz) + HLT(100, 116, 36, 22, 0.3) + E(86, 114, 4, 5.5, '#D9768C', 'none') + E(114, 114, 4, 5.5, '#D9768C', 'none');
    var bell = P('M70 130 Q100 144 130 130 L131 137 Q100 152 69 137Z', '#E8414E') + P('M92 142 Q100 134 108 142 L110 156 Q100 160 90 156Z', '#FFC93C') + C(100, 158, 3, sh('#FFC93C'), 'none');
    return { back: q.back + tail, body: q.body + spots, front: q.front + bell, head: head, faceO: { x: 100, y: 84, d: 22, s: 1.3, skin: Wt, my: 126, mw: 7, bx: 37, by: 100, ow: 9, oh: 9 }, hy: 128, sw: 60 };
  };

  D.hest = function () {
    var B = '#C9814E', Mn = '#7A4532', Mz = '#F2D2B3', Hf = '#6E5650', Bl = '#FFF6EA';
    var q = quad({ f: B, hoof: Hf, y0: 154, cy: 150, rx: 46, ry: 27 });
    var tail = G('c-tail', 142, 138, P('M140 136 C164 136 176 156 170 180 C164 170 156 166 150 168 C154 158 150 146 138 144Z', Mn));
    var mane = P('M96 40 C120 30 146 44 150 70 C154 96 148 118 140 132 C134 120 136 108 130 98 C134 80 126 58 104 52Z', Mn);
    var ears = SYM(G('c-ear', 74, 46, P('M70 54 C64 40 66 28 72 20 C82 28 88 40 86 52Z', B) + P('M73 48 C70 40 71 32 73 28 C78 34 81 42 80 48Z', '#F3B9A6', 'none')));
    var head = ears + mane + E(100, 78, 40, 40, B) + SHD(100, 78, 40, 40, B, 0.15) + HLT(100, 78, 40, 40) +
      P('M100 48 C106 48 108 70 106 92 L94 92 C92 70 94 48 100 48Z', Bl, 'none', op(0.9)) +
      P('M78 46 C82 36 92 32 100 36 C108 32 118 36 118 46 C112 44 106 46 102 52 C96 46 86 44 78 46Z', Mn) +
      E(100, 113, 30, 22, Mz) + HLT(100, 113, 30, 22, 0.3) + E(89, 113, 3.4, 4.6, '#A9715A', 'none') + E(111, 113, 3.4, 4.6, '#A9715A', 'none');
    var rosette = '<g class="c-bee" style="transform-origin:126px 150px">' + P('M120 156 L114 180 L121 176 L124 183 L128 158Z', '#4D8FE8', null, ' stroke-width="3"') + P('M128 156 L134 180 L127 176 L124 183 L120 158Z', '#4D8FE8', null, ' stroke-width="3"') +
      P(cloud(124, 150, 11, 11, 9, 0), '#4D8FE8', null, ' stroke-width="3"') + C(124, 150, 6.5, '#FFC93C', null, ' stroke-width="3"') + '</g>';
    return { back: q.back + tail, body: q.body, front: q.front + rosette, head: head, faceO: { x: 100, y: 80, d: 21, s: 1.3, skin: B, my: 125, mw: 6, bx: 32, by: 96, ow: 8, oh: 8 }, hy: 126, sw: 58 };
  };

  /* ================= ISLAND 6: GROTTA ================= */
  D.mus = function () {
    var Gy = '#B8AFCB', In = '#FFC1CF', Pk = '#F7A6B8', Mz = '#ECE7F3', Ch = '#FFD24D';
    var tail = G('c-tail', 126, 178, T('M124 180 C160 188 180 168 172 150 C166 138 152 142 156 154', Pk, 5));
    var body = E(100, 164, 32, 26, Gy) + SHD(100, 164, 32, 26, Gy) + E(100, 170, 20, 16, Mz) + SYM(E(84, 188, 12, 6, Pk));
    var front = P('M80 166 L120 152 L120 170 L80 178Z', Ch) + P('M80 166 L120 152 L114 148 Z', sh(Ch, 8)) + C(100, 166, 3.5, sh(Ch, -12), 'none') + C(112, 164, 2.5, sh(Ch, -12), 'none') + C(90, 172, 2.2, sh(Ch, -12), 'none') +
      E(78, 168, 7, 7, Gy) + E(122, 160, 7, 7, Gy);
    var ear = G('c-ear', 66, 70, C(52, 54, 30, Gy) + C(53, 55, 19, In, 'none') + HLT(52, 54, 30, 30));
    var head = SYM(ear) + E(100, 98, 47, 40, Gy) + SHD(100, 98, 47, 40, Gy, 0.15) + HLT(100, 98, 47, 40) +
      E(100, 117, 18, 12, Mz) + E(100, 110, 6.5, 5, '#FF8FA3') + whisk(84, 114, -1, sh(Gy, -12)) + whisk(116, 114, 1, sh(Gy, -12));
    return { back: tail, body: body, front: front, head: head, faceO: { x: 100, y: 99, d: 22, s: 1.32, skin: Gy, my: 120, mt: 'w', ph: 115, bx: 35, by: 114, ow: 7, oh: 10 }, hy: 138, sw: 50 };
  };

  D.flaggermus = function () {
    var Pu = '#7E67B0', Wg = '#9C86CC', In = '#FFB3C6', Ch = '#B9A6E0';
    var wing = 'M80 118 C62 92 36 82 6 94 Q22 108 22 128 Q36 116 46 134 Q60 124 70 146 Z';
    var back = G('c-wing', 80, 124, P(wing, Wg) + L('M74 116 L22 126 M76 124 L44 132 M70 112 L24 104', sh(Wg), 2.8)) +
      MIR(G('c-wing', 80, 124, P(wing, Wg) + L('M74 116 L22 126 M76 124 L44 132 M70 112 L24 104', sh(Wg), 2.8)));
    var body = E(100, 148, 33, 34, Pu) + SHD(100, 148, 33, 34, Pu) + E(100, 154, 20, 20, Ch) + P(cloud(100, 132, 18, 7, 7, 0), Ch, 'none') + SYM(E(88, 184, 9, 6, sh(Pu, -8)));
    var ear = G('c-ear', 70, 66, P('M62 74 C52 54 50 34 56 20 C72 28 86 44 92 60Z', Pu) + P('M64 64 C59 52 58 40 61 32 C70 38 78 48 82 58Z', In, 'none'));
    var head = SYM(ear) + E(100, 94, 44, 40, Pu) + SHD(100, 94, 44, 40, Pu, 0.15) + HLT(100, 94, 44, 40) +
      P('M95 107 Q100 104 105 107 Q102 112 100 112 Q98 112 95 107Z', '#4A3A6A', null, ' stroke-width="2.5"');
    return { back: back, body: body, head: head, faceO: { x: 100, y: 96, d: 20, s: 1.32, skin: Pu, my: 116, mw: 7, bx: 33, by: 110, mextra: P('M103 119 L105 125 L108 118Z', WH, '#CFC3C8', ' stroke-width="2"'), ow: 7, oh: 10 }, hy: 134, sw: 54 };
  };

  D.grevling = function () {
    var Gy = '#9D99AF', Wt = '#FBF8F4', S = '#C8C2CF', Dk = '#6A6380', Lt = '#FFD45C';
    var body = E(100, 158, 44, 32, Gy) + SHD(100, 158, 44, 32, Gy) + HLT(100, 158, 44, 32) + E(100, 164, 26, 20, sh(Gy, -14)) + SYM(E(78, 186, 15, 8, Dk));
    var front = '<g class="c-bee" style="transform-origin:150px 128px">' + L('M150 128 L150 138', '#9A7A5A', 3) + R(140, 138, 20, 26, 6, '#FFE9A8', '#B98A4A') + E(150, 151, 6, 8, Lt, 'none') + R(138, 134, 24, 6, 3, '#9A7A5A') + R(138, 162, 24, 6, 3, '#9A7A5A') + '</g>' +
      E(140, 150, 8, 9, Dk) + E(64, 156, 8, 12, Dk, null, rot(20, 64, 156));
    var ears = SYM(G('c-ear', 58, 58, C(56, 58, 13, Gy) + C(57, 59, 6, Dk, 'none')));
    var head = ears + E(100, 88, 54, 46, Wt, S) + cres(100, 88, 52.5, 44.5, S, -20, 60, 1.45, 0.2) +
      SYM(P('M95 104 C86 108 64 104 59 90 C53 74 62 52 78 42 C86 38 92 42 92 50 C92 64 98 82 98 96 C98 100 98 102 95 104Z', '#5A5370')) +
      HLT(100, 88, 54, 46) +
      E(100, 113, 18, 12, WH, S) + E(100, 106, 8.5, 6, NOSE) + E(97, 102, 3, 1.8, WH, 'none', op(0.6));
    return { back: '', body: body, front: front, head: head, faceO: { x: 100, y: 90, d: 24, s: 1.32, skin: '#5A5370', my: 117, mt: 'w', ph: 110, bx: 40, by: 110, ow: 8, oh: 11 }, hy: 132, sw: 60 };
  };

  D.drage = function () {
    var Gn = '#4FC3A1', Bl = '#FFE39A', Wg = '#C3A6F0', Hn = '#FFF1DC', Mz = '#8EE0C2';
    var wing = 'M66 124 C52 100 32 88 12 92 Q20 104 18 118 Q30 112 36 126 Q46 120 52 136Z';
    var back = G('c-tail', 130, 176, T('M128 178 C160 182 178 166 180 140', Gn, 14) + P('M180 112 C190 122 194 134 186 142 C182 146 176 146 172 142 C166 134 170 122 180 112Z', Wg)) +
      G('c-wing', 66, 126, P(wing, Wg) + L('M60 118 L22 104 M58 126 L30 118', sh(Wg), 2.8)) + MIR(G('c-wing', 66, 126, P(wing, Wg) + L('M60 118 L22 104 M58 126 L30 118', sh(Wg), 2.8)));
    var body = E(100, 154, 42, 36, Gn) + SHD(100, 154, 42, 36, Gn) + HLT(100, 154, 42, 36) +
      E(100, 160, 26, 26, Bl) + L('M80 148 Q100 154 120 148 M77 162 Q100 168 123 162 M82 175 Q100 180 118 175', sh(Bl), 3) +
      SYM(E(78, 186, 15, 8.5, Gn) + C(70, 188, 2.2, WH, 'none') + C(77, 190, 2.2, WH, 'none')) + SYM(E(62, 156, 9, 13, Gn, null, rot(20, 62, 156)));
    var spk = P('M86 40 Q92 24 100 22 Q108 24 114 40Z', Wg) + P('M66 50 Q66 36 74 32 Q82 34 86 44Z', Wg) + P('M134 50 Q134 36 126 32 Q118 34 114 44Z', Wg);
    var horns = SYM(P('M70 52 C62 40 60 26 64 16 C74 22 82 34 84 44Z', Hn) + L('M66 30 L74 28 M64 40 L76 38', sh(Hn), 2.5));
    var ears = SYM(G('c-ear', 54, 84, P('M54 76 C40 70 30 74 26 84 C34 92 46 92 54 88Z', Wg)));
    var head = horns + spk + ears + E(100, 82, 52, 46, Gn) + SHD(100, 82, 52, 46, Gn, 0.15) + HLT(100, 82, 52, 46) +
      E(100, 108, 30, 18, Mz) + HLT(100, 108, 30, 18, 0.3) + E(91, 102, 3, 2.4, sh(Gn, -30), 'none') + E(109, 102, 3, 2.4, sh(Gn, -30), 'none');
    return { back: back, body: body, head: head, faceO: { x: 100, y: 86, d: 25, s: 1.38, skin: Gn, my: 112, mw: 9, bx: 40, by: 106, mextra: P('M92 115 L94 121 L97 116Z', WH, '#CFC3C8', ' stroke-width="2"') + P('M108 115 L106 121 L103 116Z', WH, '#CFC3C8', ' stroke-width="2"'), ow: 11, oh: 13 }, hy: 130, sw: 62 };
  };

  /* ================= ISLAND 7: TORGET ================= */
  D.katt = function () {
    var Gy = '#AEB7CB', St = '#8C96AE', In = '#FFB8C8', Wt = '#F8F8FB', S = '#C3C8D6';
    var tail = G('c-tail', 128, 176, T('M126 178 C162 180 172 146 160 120 C154 108 162 98 172 102', Gy, 12) + L('M162 160 L172 154 M166 136 L177 136', St, 4));
    var body = E(100, 158, 38, 32, Gy) + SHD(100, 158, 38, 32, Gy) + HLT(100, 158, 38, 32) + E(100, 164, 22, 20, Wt, S) + SYM(E(82, 186, 13, 8, Wt, S) + L('M78 184 L78 189 M86 184 L86 189', S, 2.4));
    var ear = G('c-ear', 70, 52, P('M50 72 C44 52 46 32 54 22 C68 28 82 40 88 52Z', Gy) + P('M55 62 C51 50 52 38 56 31 C64 36 72 44 76 52Z', In, 'none'));
    var head = SYM(ear) + E(100, 86, 55, 45, Gy) + SHD(100, 86, 55, 45, Gy, 0.15) + HLT(100, 86, 55, 45) +
      L('M100 44 L100 56 M88 46 L90 56 M112 46 L110 56', St, 4) +
      C(90, 108, 11, Wt, S) + C(110, 108, 11, Wt, S) + P('M94 100 Q100 97 106 100 Q103 105 100 106 Q97 105 94 100Z', '#FF8FA3', null, ' stroke-width="2.5"') +
      whisk(80, 106, -1, St) + whisk(120, 106, 1, St);
    return { back: tail, body: body, head: head, faceO: { x: 100, y: 89, d: 25, s: 1.38, skin: Gy, my: 109, mt: 'w', ph: 106, bx: 40, by: 106, ow: 8, oh: 11 }, hy: 130, sw: 56 };
  };

  D.hund = function () {
    var Wt = '#FFF6EA', Br = '#B47A4E', Cr = '#FFFCF6';
    var tail = G('c-tail wag', 134, 164, T('M134 164 C150 156 158 140 154 124', Wt, 11) + E(154, 122, 8, 9, Br));
    var body = E(100, 158, 40, 32, Wt) + SHD(100, 158, 40, 32, Wt, 0.25) + HLT(100, 158, 40, 32) + E(116, 160, 12, 10, Br, null, op(0.9)) +
      SYM(E(80, 186, 14, 8, Wt) + L('M76 184 L76 189 M84 184 L84 189', sh(Wt), 2.4));
    var collar = P('M64 130 Q100 146 136 130 L137 138 Q100 156 63 138Z', '#E8414E') + C(100, 150, 7, '#FFC93C') + star(100, 150, 3.5, '#FFF1B0', sh('#FFC93C'));
    var ear = G('c-ear', 62, 52, P('M60 46 C38 44 26 72 28 104 C30 122 46 126 54 112 C60 96 66 72 70 56Z', Br));
    var head = E(100, 84, 52, 46, Wt) + SHD(100, 84, 52, 46, Wt, 0.2) + HLT(100, 84, 52, 46) +
      P('M114 70 C120 62 138 62 144 74 C150 88 144 102 134 104 C124 104 116 96 114 86Z', Br, null, op(0.95)) +
      SYM(ear) + E(100, 110, 24, 17, Cr) + E(100, 101, 10, 7.5, NOSE) + E(97, 99, 3.2, 2, WH, 'none', op(0.6));
    return { back: tail, body: body, front: collar, head: head, faceO: { x: 100, y: 89, d: 25, s: 1.36, skin: Wt, eyes: [[75, 89, 1.36], [125, 89, 1.36, Br]], my: 112, mt: 'w', ph: 108, bx: 40, by: 108, mextra: P('M102 116 Q102 124 107 124 Q112 124 112 116Z', TONGUE, sh(TONGUE), ' stroke-width="2.5"'), ow: 9, oh: 13 }, hy: 130, sw: 56 };
  };

  D.kanin = function () {
    var B = '#E5C3A3', In = '#FFB8C8', Cr = '#FFF6EC';
    var back = C(140, 168, 13, Cr) + C(132, 160, 6, Cr, 'none');
    var body = E(100, 162, 36, 28, B) + SHD(100, 162, 36, 28, B) + HLT(100, 162, 36, 28) + E(100, 168, 21, 18, Cr) +
      SYM(E(80, 187, 17, 7, Cr)) + SYM(E(70, 160, 8, 11, B, null, rot(15, 70, 160)));
    var earL = G('c-ear', 84, 64, E(82, 38, 13, 32, B, null, rot(-8, 82, 38)) + E(82, 40, 6.5, 24, In, 'none', rot(-8, 82, 40)));
    var earR = G('c-ear', 116, 64, '<g transform="rotate(26 116 64)">' + E(118, 38, 13, 32, B) + E(118, 40, 6.5, 24, In, 'none') + '</g>');
    var head = earL + earR + E(100, 98, 48, 41, B) + SHD(100, 98, 48, 41, B, 0.15) + HLT(100, 98, 48, 41) +
      C(92, 118, 10, Cr) + C(108, 118, 10, Cr) + P('M95 110 Q100 107 105 110 Q103 115 100 115 Q97 115 95 110Z', '#FF8FA3', null, ' stroke-width="2.5"');
    return { back: back, body: body, head: head, faceO: { x: 100, y: 100, d: 22, s: 1.34, skin: B, my: 118, mt: 'w', ph: 115, bx: 36, by: 114, mextra: teeth(100, 122, 4.5, 6), ow: 7, oh: 11 }, hy: 138, sw: 52 };
  };

  D.elefant = function () {
    var B = '#A9B8D8', In = '#F6C1CF', Ts = '#FFF6E8', Bal = '#FF5A6E';
    var balloon = '<g class="c-bee" style="transform-origin:166px 70px">' + L('M134 98 C146 92 160 84 170 68', '#7E88A2', 2.5) + E(170, 40, 19, 23, Bal) + HLT(170, 40, 19, 23) + P('M166 63 L174 63 L170 69Z', Bal, null, ' stroke-width="3"') + '</g>';
    var body = E(100, 156, 50, 33, B) + SHD(100, 156, 50, 33, B) + HLT(100, 156, 50, 33) +
      SYM(R(64, 166, 24, 24, 9, B) + L('M68 186 L68 182 M76 187 L76 182 M84 186 L84 182', Ts, 3.5));
    var ear = G('c-ear', 66, 86, E(40, 86, 34, 40, B, null, rot(-10, 40, 86)) + E(42, 88, 23, 28, In, 'none', rot(-10, 42, 88)));
    var head = SYM(ear) + E(100, 82, 48, 46, B) + SHD(100, 82, 48, 46, B, 0.15) + HLT(100, 82, 48, 46) +
      G('c-trunk', 100, 96, T('M100 94 C100 108 106 116 117 116 C127 116 133 110 131 101', B, 14) + L('M95 106 L106 104 M108 117 L111 109 M120 116 L120 108', sh(B), 2.6));
    return { back: '', body: body, front: balloon, head: head, faceO: { x: 100, y: 82, d: 24, s: 1.38, skin: B, mx: 88, my: 121, mw: 5, blush: [[62, 102], [140, 102]], ow: 8, oh: 10 }, hy: 126, sw: 64 };
  };

  /* ================= ISLAND 8: ROMMET ================= */
  D.romvesen = function () {
    var Gn = '#B4E35A', Sp = '#93C83F', Ant = '#FF8FC8', Su = '#8C7BE0';
    var body = E(100, 162, 32, 26, Su) + SHD(100, 162, 32, 26, Su) + HLT(100, 162, 32, 26) + R(70, 160, 60, 8, 4, '#FFC93C') + C(100, 164, 5, '#5EE0F0') +
      SYM(E(84, 187, 13, 7, Gn)) + E(64, 158, 8, 12, Gn, null, rot(20, 64, 158)) +
      G('c-wing', 134, 150, E(140, 136, 8, 13, Gn, null, rot(-30, 140, 136)));
    var ant = SYM(G('c-ear', 82, 44, T('M84 44 C80 30 72 22 64 18', Gn, 6) + C(62, 16, 8, Ant) + C(60, 14, 2.4, WH, 'none', op(0.7))));
    var head = ant + E(100, 86, 62, 52, Gn) + SHD(100, 86, 62, 52, Gn, 0.15) + HLT(100, 86, 62, 52) +
      C(56, 70, 5, Sp, 'none') + C(146, 74, 6, Sp, 'none') + C(138, 58, 3.5, Sp, 'none') + C(64, 118, 3, Sp, 'none');
    return { back: '', body: body, head: head, faceO: { eyes: [[72, 94, 1.3], [128, 94, 1.3], [100, 72, 1.1]], x: 100, skin: Gn, my: 116, mw: 9, blush: [[52, 110], [148, 110]], mextra: P('M96 119 L98 124 L101 120Z', WH, '#CFC3C8', ' stroke-width="2"'), ow: 10, oh: 13 }, hy: 138, sw: 50 };
  };

  D.robot = function () {
    var M = '#BFD0E4', Dk = '#7E8FAD', Sc = '#CFF7F2', Rd = '#FF5D6C';
    var body = SYM(T('M66 146 Q52 152 50 166', M, 8) + C(48, 170, 8, Dk)) +
      R(62, 124, 76, 54, 16, M) + SHD(100, 151, 38, 27, M) + HLT(100, 151, 38, 27) +
      R(78, 136, 44, 28, 8, '#E9F0F8') + C(90, 150, 4.5, Rd) + C(100, 150, 4.5, '#FFC93C') + C(110, 150, 4.5, '#5EE0A0') +
      SYM(R(70, 176, 24, 14, 6, Dk));
    var ant = G('c-ear', 100, 30, L('M100 30 L100 14', Dk, 4) + C(100, 11, 7, Rd) + C(98, 9, 2.2, WH, 'none', op(0.7)));
    var head = ant + SYM(C(44, 76, 10, Dk) + L('M40 76 L48 76', sh(Dk), 2.5)) + R(46, 30, 108, 92, 28, M) +
      cres(100, 76, 52, 44, sh(M), -25, 70, 1.45, 0.18) + HLT(100, 76, 54, 46) +
      R(60, 46, 80, 62, 20, '#5B6E8E') + R(64, 50, 72, 54, 16, Sc, 'none') + R(68, 53, 40, 6, 3, WH, 'none', op(0.5)) +
      C(56, 38, 2.6, Dk, 'none') + C(144, 38, 2.6, Dk, 'none');
    return { back: '', body: body, head: head, faceO: { x: 100, y: 80, d: 20, s: 1.3, skin: Sc, my: 94, mw: 8, bx: 28, by: 92, bw: 6.5, bh: 4.2, ow: 8, oh: 8 }, hy: 124, sw: 54 };
  };

  D.enhjorning = function () {
    var Wt = '#FFF7FA', S = '#E0BFD0', Hn = '#FFD45C', Hf = '#D7A6E8', Mz = '#FFE0EA';
    var RB = ['#FF8FA3', '#FFB86B', '#FFE66D', '#8EE08A', '#7EC8F2', '#B39DF0'];
    var q = quad({ f: Wt, s: S, hoof: Hf, y0: 154, cy: 150, rx: 46, ry: 27 });
    q.back = leg(64, 154, 185, 16, '#F5E8EE', sh(Hf, -4), S) + leg(136, 154, 185, 16, '#F5E8EE', sh(Hf, -4), S);
    function strands(d, n0, dx, dy, w) {
      var out = '', i;
      for (i = n0 - 1; i >= 0; i--) out += '<g transform="translate(' + n(i * dx) + ' ' + n(i * dy) + ')">' + T(d, RB[i], w, sh(RB[i], -22)) + '</g>';
      return out;
    }
    var mane = strands('M104 40 C134 30 160 52 156 86 C153 108 158 122 168 132', 5, -7, 1, 9);
    var tl = strands('M142 140 C160 140 172 154 168 178', 4, -5, -3, 8);
    var lock = strands('M98 44 C86 40 74 46 72 58', 3, 3, 5, 7);
    var ears = SYM(G('c-ear', 74, 46, P('M70 54 C64 40 66 28 72 20 C82 28 88 40 86 52Z', Wt, S) + P('M73 48 C70 40 71 32 73 28 C78 34 81 42 80 48Z', '#FFC1D3', 'none')));
    var head = ears + mane + E(100, 80, 44, 42, Wt, S) + cres(100, 80, 42.5, 40.5, S, -20, 60, 1.45, 0.2) + HLT(100, 80, 44, 42) +
      P('M92 48 L100 8 L108 48 Q100 52 92 48Z', Hn) + L('M95 38 L106 34 M97 28 L104 25', sh(Hn), 2.8) +
      lock +
      E(100, 114, 28, 20, Mz, S) + E(90, 114, 3, 4.2, '#D9889E', 'none') + E(110, 114, 3, 4.2, '#D9889E', 'none') +
      sparkle(140, 18, 7, '#FFE66D') + sparkle(58, 26, 4.5, '#FFE66D');
    return { back: q.back + G('c-tail', 142, 136, tl), body: q.body, front: q.front, head: head, faceO: { x: 100, y: 84, d: 21, s: 1.32, skin: Wt, my: 125, mw: 6, bx: 33, by: 99, ow: 8, oh: 8 }, hy: 126, sw: 58 };
  };

  D.maanemonster = function () {
    var Pu = '#9D7BE6', Bl = '#CDB8F7', Hn = '#FFE7A8', Ft = '#7A58C8';
    var back = sparkle(26, 40, 8, '#FFE66D') + sparkle(178, 30, 6, '#FFE66D') + star(170, 70, 6, '#FFE66D', '#E0B63A') +
      SYM(E(74, 186, 18, 8, Ft));
    var horns = SYM(G('c-ear', 70, 50, P('M62 56 C56 42 58 30 66 24 C72 34 78 44 80 52Z', Hn)));
    var head = horns + P(cloud(100, 116, 72, 68, 20, 9), Pu) + SHD(100, 116, 70, 66, Pu, 0.2) + HLT(100, 116, 66, 62) +
      E(100, 150, 36, 28, Bl) + C(88, 146, 5, sh(Bl, -8), 'none') + C(110, 158, 4, sh(Bl, -8), 'none') + C(112, 140, 3, sh(Bl, -8), 'none') +
      P(cloud(100, 60, 22, 10, 7, 0), Pu, 'none') +
      SYM(E(36, 132, 10, 16, Pu, null, rot(30, 36, 132)));
    return { back: back, body: '', head: head, faceO: { x: 100, y: 104, d: 28, s: 1.6, skin: Pu, my: 126, mw: 12, bx: 46, by: 122, mextra: P('M91 129 L93 136 L97 131Z', WH, '#CFC3C8', ' stroke-width="2"') + P('M109 129 L107 136 L103 131Z', WH, '#CFC3C8', ' stroke-width="2"'), ow: 14, oh: 16 }, hy: 186, sw: 66 };
  };

  /* ---------- registry ---------- */
  var LIST = [
    ['ekorn', 'Ekorn', 'Ekornet', 0, 1], ['pinnsvin', 'Pinnsvin', 'Pinnsvinet', 0, 1], ['ugle', 'Ugle', 'Ugla', 0, 1], ['bjorn', 'Bjørn', 'Bjørnen', 1, 1],
    ['krabbe', 'Krabbe', 'Krabben', 0, 2], ['maake', 'Måke', 'Måken', 0, 2], ['sel', 'Sel', 'Selen', 0, 2], ['hval', 'Hval', 'Hvalen', 1, 2],
    ['geit', 'Geit', 'Geita', 0, 3], ['sau', 'Sau', 'Sauen', 0, 3], ['rein', 'Rein', 'Reinen', 0, 3], ['isbjorn', 'Isbjørn', 'Isbjørnen', 1, 3],
    ['frosk', 'Frosk', 'Frosken', 0, 4], ['and', 'And', 'Anda', 0, 4], ['bever', 'Bever', 'Beveren', 0, 4], ['elg', 'Elg', 'Elgen', 1, 4],
    ['hone', 'Høne', 'Høna', 0, 5], ['gris', 'Gris', 'Grisen', 0, 5], ['ku', 'Ku', 'Kua', 0, 5], ['hest', 'Hest', 'Hesten', 1, 5],
    ['mus', 'Mus', 'Musa', 0, 6], ['flaggermus', 'Flaggermus', 'Flaggermusa', 0, 6], ['grevling', 'Grevling', 'Grevlingen', 0, 6], ['drage', 'Drage', 'Dragen', 1, 6],
    ['katt', 'Katt', 'Katten', 0, 7], ['hund', 'Hund', 'Hunden', 0, 7], ['kanin', 'Kanin', 'Kaninen', 0, 7], ['elefant', 'Elefant', 'Elefanten', 1, 7],
    ['romvesen', 'Romvesen', 'Romvesenet', 0, 8], ['robot', 'Robot', 'Roboten', 0, 8], ['enhjorning', 'Enhjørning', 'Enhjørningen', 0, 8], ['maanemonster', 'Månemonster', 'Månemonsteret', 1, 8]
  ];
  var ANIMALS = {};
  LIST.forEach(function (r) { ANIMALS[r[0]] = { name: r[1], def: r[2], boss: !!r[3], island: r[4] }; });

  var memo = {};
  function partsSvg(p, cls) {
    var q = {}; for (var k in p) q[k] = p[k];
    q.head = p.head + face(p.faceO) + (p.headTop || '');
    return build(q, cls);
  }
  ART.ANIMALS = ANIMALS;
  ART.ANIMAL_KEYS = LIST.map(function (r) { return r[0]; });
  ART.animal = function (key, cls) {
    if (!D[key]) key = 'ekorn';
    var m = memo[key] || (memo[key] = partsSvg(D[key]()));
    return cls ? m.replace('class="ch"', 'class="ch ' + cls + '"') : m;
  };

  /* ================= HATS (frame 100x100, base centre ≈ 50,84) ================= */
  var HS = ' stroke-width="4.2"';
  function hp(d, f, s) { return P(d, f, s, HS); }
  function he(cx, cy, rx, ry, f, s) { return E(cx, cy, rx, ry, f, s, HS); }
  function hc(cx, cy, r, f, s) { return C(cx, cy, r, f, s, HS); }
  var HAT = {
    nisselue: function () {
      var Rd = '#E8414E';
      return hp('M18 76 C20 46 34 22 56 16 C70 12 84 22 86 38 C80 36 74 38 72 46 C78 56 82 66 84 76Z', Rd) + cres(52, 50, 30, 30, sh(Rd), -40, 60, 1.4, 0.2) +
        hp('M30 40 C36 30 46 24 56 22', 'none', WH).replace('fill="none" stroke="#FFFFFF"', 'fill="none" stroke="#FFFFFF" opacity=".35"') +
        hc(85, 42, 9.5, WH, '#D5D9E6') + R(10, 70, 80, 18, 9, WH, '#D5D9E6', HS) + C(26, 79, 3, '#E6EAF2', 'none') + C(46, 78, 3, '#E6EAF2', 'none') + C(66, 80, 3, '#E6EAF2', 'none');
    },
    krone: function () {
      var Gd = '#FFC93C';
      return hp('M16 84 L12 42 L32 58 L50 30 L68 58 L88 42 L84 84Z', Gd) + cres(50, 62, 34, 26, sh(Gd), -30, 80, 1.4, 0.2) +
        hc(12, 40, 6, Gd) + hc(50, 28, 7, Gd) + hc(88, 40, 6, Gd) + R(14, 72, 72, 13, 5, sh(Gd, 8), null, HS) +
        hc(32, 78, 4, '#FF5A6E') + hc(50, 78, 4.5, '#5DA2E0') + hc(68, 78, 4, '#5EE0A0') + E(40, 56, 4, 7, WH, 'none', op(0.4));
    },
    caps: function () {
      var Bl = '#4D8FE8';
      return hp('M54 76 C70 70 92 70 95 80 C93 88 72 88 54 84Z', sh(Bl, -6)) +
        hp('M14 80 C14 50 30 32 50 32 C70 32 86 50 86 80Z', Bl) +
        L('M50 34 L50 78', sh(Bl), 3) + hc(50, 31, 5, '#FFC93C') + star(34, 60, 9, '#FFF1B0', '#E0B63A') + E(30, 46, 4, 8, WH, 'none', op(0.35) + rot(30, 30, 46));
    },
    blomst: function () {
      var out = T('M10 80 Q50 64 90 80', '#6CC25A', 5).replace(/stroke-width="15"/, 'stroke-width="13"');
      var fl = [[16, 76, '#FF8FA3'], [33, 70, '#FFE66D'], [50, 67, '#B39DF0'], [67, 70, '#FF8FA3'], [84, 76, '#7EC8F2']], i, j;
      for (i = 0; i < 5; i++) {
        var x = fl[i][0], y = fl[i][1], c = fl[i][2], pet = '';
        for (j = 0; j < 5; j++) { var a = (j * 72 - 90) * Math.PI / 180; pet += C(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 5.5, c, null, ' stroke-width="3"'); }
        out += pet + C(x, y, 4.2, '#FFB23D', null, ' stroke-width="2.5"');
      }
      out += E(24, 66, 5, 2.6, '#6CC25A', null, rot(-30, 24, 66) + ' stroke-width="2.5"') + E(76, 64, 5, 2.6, '#6CC25A', null, rot(30, 76, 64) + ' stroke-width="2.5"');
      return out;
    },
    pirat: function () {
      var Bk = '#3E3858';
      return hp('M4 78 C8 58 22 52 30 58 C32 32 68 32 70 58 C78 52 92 58 96 78 C70 68 30 68 4 78Z', Bk) +
        L('M8 74 C30 64 70 64 92 74', '#FFC93C', 3.5) + hc(50, 50, 9, WH, '#C9C3D6') + C(46.5, 49, 2.2, Bk, 'none') + C(53.5, 49, 2.2, Bk, 'none') +
        L('M40 62 L60 70 M60 62 L40 70', WH, 3.5) + E(36, 42, 3, 6, WH, 'none', op(0.3) + rot(30, 36, 42));
    },
    trollmann: function () {
      var Pu = '#5B5FD9';
      return he(50, 80, 46, 10, sh(Pu, -6)) +
        hp('M18 80 C28 60 36 34 44 16 C47 8 54 6 58 12 C60 24 64 42 74 56 C78 62 82 70 84 80Z', Pu) +
        star(48, 50, 7, '#FFE66D', '#D9B23A') + star(64, 66, 5, '#FFE66D', '#D9B23A') + star(38, 68, 4.5, '#FFE66D', '#D9B23A') + star(54, 26, 4, '#FFE66D', '#D9B23A') +
        L('M24 76 C40 70 62 70 80 76', '#FFC93C', 4);
    },
    romhjelm: function () {
      return C(50, 46, 44, '#D7F1FF', '#9FD2F2', ' stroke-width="3" fill-opacity=".18"') +
        cres(50, 46, 40, 40, WH, 190, 260, 1.25, 0.6) + C(26, 54, 3, WH, 'none', op(0.6)) +
        R(18, 82, 64, 14, 7, '#D9E1EE', null, HS) + C(34, 89, 3, '#FF5D6C', 'none') + C(46, 89, 3, '#5EE0A0', 'none');
    },
    cowboy: function () {
      var Br = '#C0803F';
      return hp('M28 72 C24 46 30 26 40 26 C45 26 46 32 50 32 C54 32 55 26 60 26 C70 26 76 46 72 72Z', Br) + cres(50, 50, 22, 26, sh(Br), -40, 70, 1.4, 0.22) +
        R(27, 62, 46, 10, 3, '#6B3A2A', null, HS) + star(50, 67, 4.5, '#FFE66D', '#D9B23A') +
        hp('M2 70 C10 84 30 86 50 86 C70 86 90 84 98 70 C90 66 80 72 70 74 C56 76 44 76 30 74 C20 72 10 66 2 70Z', sh(Br, 4));
    },
    bobbel: function () {
      var Tl = '#5EC2B5', Y = '#FFD54D';
      return hc(50, 20, 12, Y) + C(46, 16, 3, WH, 'none', op(0.4)) +
        hp('M14 78 C14 46 30 28 50 28 C70 28 86 46 86 78Z', Tl) + cres(50, 60, 34, 32, sh(Tl), -30, 60, 1.4, 0.2) +
        L('M18 56 C38 50 62 50 82 56', '#FF8FA3', 6) +
        R(10, 70, 80, 16, 8, sh(Tl, -6), null, HS) + L('M22 72 L22 84 M34 72 L34 84 M46 72 L46 84 M58 72 L58 84 M70 72 L70 84 M80 72 L80 84', sh(Tl, -22), 2.5);
    },
    festhatt: function () {
      var Pk = '#FF7BAC';
      return hp('M24 82 L50 14 L76 82Z', Pk) + L('M38 54 L58 48 M32 72 L66 62 M45 34 L55 31', '#FFE66D', 5) + hc(50, 12, 7, '#7EC8F2') + R(18, 78, 64, 9, 4.5, '#FFE66D', null, HS);
    }
  };
  ART.HATS = { nisselue: 'Nisselue', krone: 'Krone', caps: 'Caps', blomst: 'Blomsterkrans', pirat: 'Piratlue', trollmann: 'Trollmannshatt', romhjelm: 'Romhjelm', cowboy: 'Cowboyhatt', bobbel: 'Bobbellue', festhatt: 'Festhatt' };
  ART.hat = function (key) {
    if (!HAT[key]) return '';
    return '<svg class="hat" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false">' + HAT[key]() + '</svg>';
  };

  /* ================= TIKO ================= */
  var MOODS = { idle: '', happy: 'is-happy', think: 'is-think', sleep: 'is-sleep', talk: 'is-talk' };
  ART.TIKO_MOODS = Object.keys(MOODS);
  ART.tiko = function (mood, hat) {
    var p = tikoParts(), q = {}, k;
    for (k in p) q[k] = p[k];
    q.head = p.head + face(p.faceO);
    if (hat && HAT[hat]) {
      // scale Tiko down a little to leave headroom for the hat
      q.wrap = 'translate(15 29.4) scale(.85)';
      var place = hat === 'romhjelm' ? 'translate(9 -4) scale(1.82)' : 'translate(40 -48) scale(1.2)';
      if (hat === 'romhjelm') q.head = '<g transform="' + place + '">' + R(18, 82, 64, 14, 7, '#D9E1EE', null, HS) + '</g>' + q.head + '<g transform="' + place + '">' + HAT.romhjelm().split('<rect')[0] + '</g>';
      else q.head += '<g class="c-hat" transform="' + place + '">' + HAT[hat]() + '</g>';
      q.sw = 46;
    }
    return build(q, MOODS[mood] || '');
  };
  ART._tools = { sh: sh }; // for QA
})(window.ART);
