/*
 * Tikos tallreise – synthesized sound + music engine (Web Audio, no audio files).
 * Classic script. Defines window.SND.
 *
 *   SND.unlock()               call inside the first user gesture (safe to call repeatedly)
 *   SND.play(name, opts)       one-shot SFX ({n}, {pitch})
 *   SND.music(track|null)      crossfade to 'menu' | 'eng' | 'kveld' | 0..7, or fade out
 *   SND.intensity(0..2)        extra musical layers when the kid is on a roll
 *   SND.duck(bool)             lower music while TTS speaks
 *   SND.set({sfx, music})      toggles
 *   SND.state()                -> {sfx, music, ctx, unlocked, track, intensity, voices}
 *   SND.haptic(kind)           navigator.vibrate if present
 *   SND._renderOffline(name, seconds, opts) -> Promise<{peak, rms}>  (QA hook)
 *   SND._stats()               -> {voices, peakVoices, totalVoices}
 */
(function () {
  'use strict';

  var W = window;
  var AC = W.AudioContext || W.webkitAudioContext;
  var OAC = W.OfflineAudioContext || W.webkitOfflineAudioContext;

  /* ------------------------------------------------------------------ utils */
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function clamp(x, a, b) { return x < a ? a : (x > b ? b : x); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pickR(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function mod(a, n) { return ((a % n) + n) % n; }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    s = String(s); var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  var PENT = [0, 2, 4, 7, 9];          // major pentatonic semitones
  var MAJ = [0, 2, 4, 5, 7, 9, 11];
  var DOR = [0, 2, 3, 5, 7, 9, 10];
  var LYD = [0, 2, 4, 6, 7, 9, 11];

  /* ------------------------------------------------------------------ graph */
  function makeImpulse(c, sec) {
    var sr = c.sampleRate, len = Math.floor(sr * sec), b = c.createBuffer(2, len, sr);
    for (var ch = 0; ch < 2; ch++) {
      var d = b.getChannelData(ch), y = 0;
      for (var i = 0; i < len; i++) {
        var t = i / len;
        var x = (Math.random() * 2 - 1) * Math.pow(1 - t, 3);
        var a = 0.75 - 0.6 * t;               // tail gets darker -> warm
        y += a * (x - y);
        d[i] = y;
      }
    }
    return b;
  }
  function makeNoise(c) {
    var sr = c.sampleRate, len = sr, b = c.createBuffer(1, len, sr), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }

  function buildGraph(c) {
    var g = { c: c, voices: 0, peakVoices: 0, totalVoices: 0 };
    g.master = c.createGain(); g.master.gain.value = 0.9;
    g.comp = c.createDynamicsCompressor();
    g.comp.threshold.value = -14; g.comp.knee.value = 12; g.comp.ratio.value = 3;
    g.comp.attack.value = 0.004; g.comp.release.value = 0.25;
    g.soft = c.createBiquadFilter(); g.soft.type = 'lowpass'; g.soft.frequency.value = 13000; g.soft.Q.value = 0.5;
    g.comp.connect(g.soft); g.soft.connect(g.master); g.master.connect(c.destination);

    g.sfx = c.createGain(); g.sfx.gain.value = 0.6; g.sfx.connect(g.comp);
    g.musicBus = c.createGain(); g.musicBus.gain.value = 0.22; g.musicBus.connect(g.comp);
    g.duck = c.createGain(); g.duck.gain.value = 1; g.duck.connect(g.musicBus);

    // shared reverb, fed from both buses (+ extra per-voice sends into revIn)
    g.rev = c.createConvolver(); g.rev.buffer = makeImpulse(c, 1.6);
    g.revIn = c.createGain(); g.revIn.gain.value = 1;
    g.revIn.connect(g.rev); g.rev.connect(g.comp);
    var s1 = c.createGain(); s1.gain.value = 0.18; g.sfx.connect(s1); s1.connect(g.revIn);
    var s2 = c.createGain(); s2.gain.value = 0.3; g.musicBus.connect(s2); s2.connect(g.revIn);

    // music echo (used by cave / space tracks)
    g.echoIn = c.createGain(); g.echoIn.gain.value = 1;
    g.echo = c.createDelay(2); g.echo.delayTime.value = 0.4;
    g.echoFb = c.createGain(); g.echoFb.gain.value = 0.33;
    g.echoLp = c.createBiquadFilter(); g.echoLp.type = 'lowpass'; g.echoLp.frequency.value = 2200;
    g.echoIn.connect(g.echo); g.echo.connect(g.echoLp); g.echoLp.connect(g.echoFb); g.echoFb.connect(g.echo);
    g.echoLp.connect(g.duck);

    g.noise = makeNoise(c);
    return g;
  }

  /* ------------------------------------------------------------------ voices
   * A Voice owns all nodes for one note/event and disconnects them itself when
   * its last source has ended -> no node growth over long sessions.          */
  function Voice(g, dest, o) {
    var c = g.c; o = o || {};
    this.g = g; this.c = c; this.n = []; this.live = 0; this.done = false;
    var out = c.createGain(); this.out = out; this.n.push(out);
    if (o.pan && c.createStereoPanner) {
      var p = c.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1);
      out.connect(p); p.connect(dest); this.n.push(p); this.panner = p;
    } else out.connect(dest);
    if (o.rev) { var s = c.createGain(); s.gain.value = o.rev * (o.revScale || 0.6); out.connect(s); s.connect(g.revIn); this.n.push(s); }
    if (o.echo) { var e = c.createGain(); e.gain.value = o.echo; out.connect(e); e.connect(g.echoIn); this.n.push(e); }
    g.voices++; g.totalVoices++; if (g.voices > g.peakVoices) g.peakVoices = g.voices;
  }
  var VP = Voice.prototype;
  VP.add = function (x) { this.n.push(x); return x; };
  VP.gain = function (v) { var x = this.c.createGain(); x.gain.value = (v == null ? 1 : v); return this.add(x); };
  VP.filt = function (type, f, q) {
    var x = this.c.createBiquadFilter(); x.type = type; x.frequency.value = f; if (q != null) x.Q.value = q; return this.add(x);
  };
  VP.src = function (s, t0, t1, off) {
    var self = this; this.add(s); this.live++;
    s.onended = function () { self._end(); };
    if (off) s.start(t0, off); else s.start(t0);
    s.stop(t1);
    return s;
  };
  VP.osc = function (type, f, t0, t1) {
    var o = this.c.createOscillator(); o.type = type; o.frequency.value = f; return this.src(o, t0, t1);
  };
  VP.noise = function (t0, t1) {
    var s = this.c.createBufferSource(); s.buffer = this.g.noise; s.loop = true;
    return this.src(s, t0, t1, Math.random() * 0.8);
  };
  VP._end = function () {
    if (--this.live > 0 || this.done) return;
    this.done = true;
    for (var i = 0; i < this.n.length; i++) { try { this.n[i].disconnect(); } catch (e) { /* ignore */ } }
    this.n = null; this.g.voices--;
  };

  // envelopes
  function perc(p, t, a, peak, d) {
    peak = Math.max(peak, 0.0002);
    p.setValueAtTime(0, t); p.linearRampToValueAtTime(peak, t + a);
    p.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function sus(p, t, a, peak, hold, rel) {
    p.setValueAtTime(0, t); p.linearRampToValueAtTime(peak, t + a);
    p.setValueAtTime(peak, t + Math.max(hold, a + 0.001));
    p.setTargetAtTime(0, t + Math.max(hold, a + 0.001), rel / 4);
  }

  /* ------------------------------------------------------------------ instruments */
  // FM kalimba / marimba / bell
  function fm(g, dest, t, f, vel, o) {
    o = o || {};
    var dec = o.dec || 0.8, ratio = o.ratio || 3.5, idx = (o.idx == null ? 3 : o.idx), idxT = o.idxT || 0.08;
    idx *= clamp(700 / f, 0.35, 1);                 // tame brightness of high notes
    var v = new Voice(g, dest, o), end = t + 0.002 + dec + 0.03;
    var car = v.osc('sine', f, t, end), md = v.osc('sine', f * ratio, t, end);
    var mg = v.gain(0), amp = v.gain(0);
    mg.gain.setValueAtTime(idx * f * ratio, t);
    mg.gain.setTargetAtTime(0, t, idxT / 3);
    md.connect(mg); mg.connect(car.frequency);
    car.connect(amp); amp.connect(v.out);
    perc(amp.gain, t, o.atk || 0.002, vel, dec);
    if (o.body) {                                   // warm sub partial for wooden feel
      var b = v.osc('sine', f * 0.5, t, end), bg = v.gain(0);
      b.connect(bg); bg.connect(v.out); perc(bg.gain, t, 0.003, vel * o.body, dec * 0.6);
    }
    return end;
  }
  function kal(g, d, t, f, vel, o) { o = o || {}; o.ratio = o.ratio || 3.5; return fm(g, d, t, f, vel, o); }
  function mar(g, d, t, f, vel, o) {
    o = o || {}; o.ratio = 4; if (o.idx == null) o.idx = 2; o.idxT = 0.03; o.dec = o.dec || 0.45; if (o.body == null) o.body = 0.25;
    return fm(g, d, t, f, vel, o);
  }
  // additive glockenspiel
  var GLR = [1, 2.76, 5.4, 8.93], GLA = [1, 0.32, 0.12, 0.05], GLD = [1.6, 0.5, 0.22, 0.1];
  function glock(g, dest, t, f, vel, o) {
    o = o || {}; var dm = o.dec || 1, v = new Voice(g, dest, o), end = t + 1.7 * dm;
    for (var i = 0; i < 4; i++) {
      var pf = f * GLR[i]; if (pf > 12000) break;
      var os = v.osc('sine', pf, t, end), a = v.gain(0);
      if (o.detune) os.detune.value = o.detune;
      os.connect(a); a.connect(v.out); perc(a.gain, t, 0.0015, vel * GLA[i], GLD[i] * dm);
    }
    return end;
  }
  // soft pad: detuned triangles -> lowpass, slow attack
  function pad(g, dest, t, freqs, dur, vel, o) {
    o = o || {};
    var atk = o.atk || 0.5, rel = o.rel || 0.9, det = o.det || 7;
    var v = new Voice(g, dest, o), end = t + dur + rel + 0.05;
    var lp = v.filt('lowpass', o.cut || 1400, 0.5), amp = v.gain(0);
    lp.connect(amp); amp.connect(v.out);
    var per = 1 / Math.sqrt(freqs.length * 2);
    for (var i = 0; i < freqs.length; i++) {
      for (var k = -1; k <= 1; k += 2) {
        var os = v.osc('triangle', freqs[i], t, end); os.detune.value = k * det;
        var gg = v.gain(per); os.connect(gg); gg.connect(lp);
      }
    }
    sus(amp.gain, t, atk, vel, dur, rel);
    return end;
  }
  // filtered-saw pluck (ukulele-ish)
  function pluck(g, dest, t, f, vel, o) {
    o = o || {}; var dec = o.dec || 0.55, v = new Voice(g, dest, o), end = t + dec + 0.05;
    var s = v.osc('sawtooth', f, t, end), tr = v.osc('triangle', f, t, end);
    var lp = v.filt('lowpass', Math.min(f * 8, 6000), 0.8), sg = v.gain(0.45), amp = v.gain(0);
    lp.frequency.setValueAtTime(Math.min(f * 8, 6000), t);
    lp.frequency.setTargetAtTime(f * 1.6, t, 0.05);
    s.connect(sg); sg.connect(lp); tr.connect(lp); lp.connect(amp); amp.connect(v.out);
    perc(amp.gain, t, 0.003, vel, dec);
    return end;
  }
  function bass(g, dest, t, f, dur, vel, o) {
    o = o || {}; var v = new Voice(g, dest, o), end = t + dur + 0.05;
    var s = v.osc('sine', f, t, end), tr = v.osc('triangle', f * 2, t, end);
    var tg = v.gain(o.sub ? 0.05 : 0.22), lp = v.filt('lowpass', 700, 0.6), amp = v.gain(0);
    s.connect(lp); tr.connect(tg); tg.connect(lp); lp.connect(amp); amp.connect(v.out);
    perc(amp.gain, t, 0.012, vel, dur);
    return end;
  }
  function kick(g, dest, t, vel) {
    var v = new Voice(g, dest), end = t + 0.2;
    var s = v.osc('sine', 120, t, end), a = v.gain(0);
    s.frequency.setValueAtTime(130, t); s.frequency.exponentialRampToValueAtTime(52, t + 0.12);
    s.connect(a); a.connect(v.out); perc(a.gain, t, 0.004, vel, 0.17);
    return end;
  }
  function shaker(g, dest, t, vel, o) {
    var v = new Voice(g, dest, o), end = t + 0.1;
    var n = v.noise(t, end), hp = v.filt('highpass', 6500, 0.7), a = v.gain(0);
    n.connect(hp); hp.connect(a); a.connect(v.out); perc(a.gain, t, 0.006, vel, 0.07);
    return end;
  }
  function wood(g, dest, t, f, vel) {
    var v = new Voice(g, dest), end = t + 0.12;
    var s = v.osc('sine', f, t, end), a = v.gain(0);
    var n = v.noise(t, t + 0.03), bp = v.filt('bandpass', f * 2.2, 3), na = v.gain(0);
    s.connect(a); a.connect(v.out); perc(a.gain, t, 0.001, vel, 0.08);
    n.connect(bp); bp.connect(na); na.connect(v.out); perc(na.gain, t, 0.001, vel * 0.5, 0.02);
    return end;
  }
  // tiny soft-click for wooden "plink" transients
  function click(g, dest, t, f, vel) {
    var v = new Voice(g, dest), end = t + 0.04;
    var n = v.noise(t, end), bp = v.filt('bandpass', f, 2), a = v.gain(0);
    n.connect(bp); bp.connect(a); a.connect(v.out); perc(a.gain, t, 0.001, vel, 0.018);
    return end;
  }
  // mellow tone (for 'try')
  function mellow(g, dest, t, f, vel, dec) {
    return fm(g, dest, t, f, vel, { ratio: 2, idx: 0.6, idxT: 0.15, dec: dec || 0.45, atk: 0.015, rev: 0.2 });
  }

  /* ------------------------------------------------------------------ SFX */
  function pentMidi(base, k) { return base + 12 * Math.floor(k / 5) + PENT[mod(k, 5)]; }
  function majMidi(base, k) { return base + 12 * Math.floor(k / 7) + MAJ[mod(k, 7)]; }
  function P(o) { return (o && o.pitch) ? o.pitch : 1; }
  function N(o, lo, hi, def) { var n = o && o.n != null ? Math.round(+o.n) : def; if (!(n === n)) n = def; return clamp(n, lo, hi); }

  var SFX = {
    tap: function (g, t, o) {
      var f = rnd(840, 900) * P(o), v = new Voice(g, g.sfx), end = t + 0.11;
      var s = v.osc('sine', f, t, end), tr = v.osc('triangle', f * 2, t, end), a = v.gain(0), ta = v.gain(0);
      s.frequency.setValueAtTime(f, t); s.frequency.exponentialRampToValueAtTime(f * 0.7, t + 0.05);
      s.connect(a); a.connect(v.out); tr.connect(ta); ta.connect(v.out);
      perc(a.gain, t, 0.002, 0.55, 0.09); perc(ta.gain, t, 0.001, 0.08, 0.025);
    },
    pop: function (g, t, o) {
      var p = P(o) * rnd(0.95, 1.06), v = new Voice(g, g.sfx), end = t + 0.16;
      var s = v.osc('sine', 300 * p, t, end), a = v.gain(0);
      s.frequency.setValueAtTime(300 * p, t); s.frequency.exponentialRampToValueAtTime(1150 * p, t + 0.06);
      s.connect(a); a.connect(v.out); perc(a.gain, t, 0.004, 0.6, 0.13);
      glock(g, g.sfx, t + 0.045, mtof(96) * p, 0.1, { dec: 0.3 });
    },
    pick: function (g, t, o) {
      var p = P(o) * rnd(0.97, 1.04), v = new Voice(g, g.sfx), end = t + 0.18;
      var s = v.osc('sine', 520 * p, t, end), tr = v.osc('triangle', 520 * p, t, end), a = v.gain(0), tg = v.gain(0.3);
      s.frequency.setValueAtTime(520 * p, t); s.frequency.exponentialRampToValueAtTime(1040 * p, t + 0.09);
      tr.frequency.setValueAtTime(520 * p, t); tr.frequency.exponentialRampToValueAtTime(1040 * p, t + 0.09);
      s.connect(a); tr.connect(tg); tg.connect(a); a.connect(v.out); perc(a.gain, t, 0.004, 0.5, 0.15);
    },
    place: function (g, t, o) {
      var n = N(o, 1, 20, 1), m = pentMidi(53, n), special = (n % 5 === 0);
      var f = mtof(m) * P(o), vel = 0.62 * clamp(1.15 - (m - 55) / 70, 0.5, 1.1) * (special ? 1.15 : 1);
      mar(g, g.sfx, t, f, vel, { dec: 0.42, rev: special ? 0.3 : 0.1 });
      click(g, g.sfx, t, 2600, 0.14);
      if (special) {
        glock(g, g.sfx, t + 0.01, f * 2, 0.16, { dec: 0.7, rev: 0.4 });
        if (n % 10 === 0) {
          kal(g, g.sfx, t + 0.09, f * 1.5, 0.2, { dec: 0.6, rev: 0.4 });
          glock(g, g.sfx, t + 0.17, f * 3, 0.08, { dec: 0.5, rev: 0.5 });
        }
      }
    },
    whoosh: function (g, t, o) {
      var p = P(o), v = new Voice(g, g.sfx, { pan: -0.6 }), end = t + 0.5;
      var nz = v.noise(t, end), bp = v.filt('bandpass', 500, 1.2), a = v.gain(0);
      bp.frequency.setValueAtTime(500 * p, t);
      bp.frequency.exponentialRampToValueAtTime(2600 * p, t + 0.18);
      bp.frequency.exponentialRampToValueAtTime(900 * p, t + 0.44);
      nz.connect(bp); bp.connect(a); a.connect(v.out);
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(0.9, t + 0.15); a.gain.exponentialRampToValueAtTime(0.0001, t + 0.46);
      if (v.panner) { v.panner.pan.setValueAtTime(-0.6, t); v.panner.pan.linearRampToValueAtTime(0.6, t + 0.45); }
      var s = v.osc('sine', 320 * p, t, end), sa = v.gain(0);
      s.frequency.setValueAtTime(320 * p, t); s.frequency.exponentialRampToValueAtTime(720 * p, t + 0.3);
      s.connect(sa); sa.connect(v.out); sa.gain.setValueAtTime(0, t); sa.gain.linearRampToValueAtTime(0.12, t + 0.12); sa.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    },
    chomp: function (g, t, o) {
      var count = Math.random() < 0.5 ? 2 : 3, tt = t, p = P(o);
      for (var i = 0; i < count; i++) {
        var v = new Voice(g, g.sfx, { pan: rnd(-0.15, 0.15) }), end = tt + 0.12;
        var f0 = rnd(170, 230) * p * (i === 0 ? 0.92 : 1);
        var s = v.osc('sine', f0, tt, end), sa = v.gain(0);
        s.frequency.setValueAtTime(f0, tt); s.frequency.exponentialRampToValueAtTime(80, tt + 0.07);
        s.connect(sa); sa.connect(v.out); perc(sa.gain, tt, 0.003, 0.65, 0.08);
        var nz = v.noise(tt, tt + 0.08), bp = v.filt('bandpass', rnd(1400, 2400) * p, 1.5), na = v.gain(0);
        nz.connect(bp); bp.connect(na); na.connect(v.out); perc(na.gain, tt, 0.002, 0.55, 0.05);
        var hp = v.filt('highpass', 4000, 0.7), ha = v.gain(0);
        nz.connect(hp); hp.connect(ha); ha.connect(v.out); perc(ha.gain, tt, 0.001, 0.12, 0.025);
        tt += rnd(0.1, 0.135);
      }
    },
    burp: function (g, t, o) {
      var p = P(o) * rnd(0.92, 1.1), dur = rnd(0.3, 0.42), v = new Voice(g, g.sfx), end = t + dur + 0.05;
      var s = v.osc('sawtooth', 160 * p, t, end), sub = v.osc('sine', 160 * p, t, end);
      s.frequency.setValueAtTime(165 * p, t); s.frequency.exponentialRampToValueAtTime(rnd(98, 112) * p, t + dur);
      sub.frequency.setValueAtTime(165 * p, t); sub.frequency.exponentialRampToValueAtTime(rnd(98, 112) * p, t + dur);
      var lfo = v.osc('sine', rnd(24, 32), t, end), lg = v.gain(0.35), am = v.gain(0.6);
      lfo.connect(lg); lg.connect(am.gain);
      var lp = v.filt('lowpass', 1100, 1), pk = v.filt('peaking', 480, 1.5), amp = v.gain(0), sg = v.gain(0.5);
      pk.gain.value = 7;
      s.connect(lp); sub.connect(sg); sg.connect(lp); lp.connect(pk); pk.connect(am); am.connect(amp); amp.connect(v.out);
      amp.gain.setValueAtTime(0, t); amp.gain.linearRampToValueAtTime(0.32, t + 0.03);
      amp.gain.setValueAtTime(0.3, t + dur * 0.6); amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      // comedic little "pip" afterwards
      var v2 = new Voice(g, g.sfx, { rev: 0.2 }), t2 = t + dur + 0.05, e2 = t2 + 0.1;
      var q = v2.osc('sine', 900, t2, e2), qa = v2.gain(0);
      q.frequency.setValueAtTime(900, t2); q.frequency.exponentialRampToValueAtTime(1400, t2 + 0.05);
      q.connect(qa); qa.connect(v2.out); perc(qa.gain, t2, 0.003, 0.25, 0.08);
    },
    yum: function (g, t, o) {
      var p = P(o) * rnd(0.96, 1.05);
      function hum(t0, dur, f0, fPeak, f1, vel, vib) {
        var v = new Voice(g, g.sfx, { rev: 0.12 }), end = t0 + dur + 0.1;
        var s = v.osc('sawtooth', f0, t0, end), si = v.osc('sine', f0, t0, end);
        [s, si].forEach(function (x) {
          x.frequency.setValueAtTime(f0, t0);
          x.frequency.linearRampToValueAtTime(fPeak, t0 + dur * 0.4);
          x.frequency.linearRampToValueAtTime(f1, t0 + dur);
        });
        if (vib) {
          var l = v.osc('sine', 6, t0, end), lg = v.gain(0);
          lg.gain.setValueAtTime(0, t0); lg.gain.linearRampToValueAtTime(vib, t0 + dur);
          l.connect(lg); lg.connect(s.frequency); lg.connect(si.frequency);
        }
        var lp = v.filt('lowpass', 650, 0.7), pk = v.filt('peaking', 260, 1.2), sg = v.gain(0.5), amp = v.gain(0);
        pk.gain.value = 5;
        s.connect(lp); lp.connect(pk); si.connect(sg); sg.connect(pk); pk.connect(amp); amp.connect(v.out);
        sus(amp.gain, t0, 0.04, vel, dur, 0.12);
      }
      hum(t, 0.16, 230 * p, 245 * p, 235 * p, 0.15, 0);
      hum(t + 0.23, 0.5, 240 * p, 340 * p, 255 * p, 0.19, 7);
      kal(g, g.sfx, t + 0.78, mtof(84) * p, 0.12, { dec: 0.5, rev: 0.3 });
    },
    ok: function (g, t, o) {
      var p = P(o), notes = Math.random() < 0.5 ? [72, 76, 79, 84] : [72, 79, 76, 84];
      for (var i = 0; i < notes.length; i++) kal(g, g.sfx, t + i * 0.06, mtof(notes[i]) * p, 0.42, { dec: 0.7, rev: 0.18, pan: (i - 1.5) * 0.12 });
      glock(g, g.sfx, t + 0.18, mtof(96) * p, 0.13, { dec: 0.8, rev: 0.3 });
    },
    great: function (g, t, o) {
      var p = P(o), notes = [72, 76, 79, 84, 88, 91];
      for (var i = 0; i < notes.length; i++) {
        mar(g, g.sfx, t + i * 0.05, mtof(notes[i]) * p, 0.34, { dec: 0.5, rev: 0.3, pan: (i - 2.5) * 0.1 });
        glock(g, g.sfx, t + i * 0.05 + 0.01, mtof(notes[i] + 12) * p, 0.07, { dec: 0.6, rev: 0.4 });
      }
      kal(g, g.sfx, t + 0.32, mtof(84) * p, 0.3, { dec: 1.0, rev: 0.35 });
      kal(g, g.sfx, t + 0.32, mtof(79) * p, 0.22, { dec: 1.0, rev: 0.35 });
      var sp = [96, 100, 103, 108, 105];
      for (var k = 0; k < 4; k++) glock(g, g.sfx, t + 0.36 + k * 0.07, mtof(pickR(sp)) * p, 0.11 - k * 0.015, { dec: 0.5, rev: 0.5, pan: rnd(-0.6, 0.6) });
    },
    try: function (g, t, o) {
      var p = P(o);
      mellow(g, g.sfx, t, mtof(67) * p, 0.38, 0.4);
      mellow(g, g.sfx, t + 0.2, mtof(64) * p, 0.33, 0.6);
    },
    hint: function (g, t, o) {
      var p = P(o), notes = [81, 88, 93];
      for (var i = 0; i < 3; i++) glock(g, g.sfx, t + i * 0.08, mtof(notes[i]) * p, 0.26, { dec: 1.1, rev: 0.6, pan: (i - 1) * 0.3 });
      kal(g, g.sfx, t, mtof(69) * p, 0.18, { dec: 1.2, idx: 1, rev: 0.5 });
      glock(g, g.sfx, t + 0.3, mtof(100) * p, 0.06, { dec: 0.8, rev: 0.7, detune: 8 });
    },
    sparkle: function (g, t, o) {
      var p = P(o), tt = t, base = 84;
      for (var i = 0; i < 7; i++) {
        var k = Math.floor(rnd(0, 9));
        glock(g, g.sfx, tt, mtof(pentMidi(base, k)) * p, 0.3 - i * 0.025, { dec: 0.6, rev: 0.6, pan: rnd(-0.7, 0.7) });
        tt += 0.045 + Math.random() * 0.03;
      }
    },
    star: function (g, t, o) {
      var n = N(o, 1, 3, 1), p = P(o), m = [84, 88, 91][n - 1], f = mtof(m) * p;
      glock(g, g.sfx, t, f, 0.45, { dec: 1.3, rev: 0.45 });
      glock(g, g.sfx, t + 0.005, f * 2, 0.08, { dec: 0.9, rev: 0.6, detune: 9 });
      kal(g, g.sfx, t, f / 2, 0.3, { dec: 1.0, rev: 0.35 });
      for (var i = 0; i < 2 + n; i++) glock(g, g.sfx, t + 0.12 + i * 0.06, mtof(pentMidi(m + 5, i * 2)) * p, 0.09, { dec: 0.5, rev: 0.6, pan: rnd(-0.6, 0.6) });
    },
    win: function (g, t, o) {
      var p = P(o), D = g.sfx;
      var arps = [[60, 64, 67, 72], [65, 69, 72, 77], [67, 71, 74, 79]], starts = [0, 0.4, 0.75], bassN = [48, 53, 55];
      for (var a = 0; a < 3; a++) {
        for (var i = 0; i < 4; i++) mar(g, D, t + starts[a] + i * 0.085, mtof(arps[a][i]) * p, 0.36, { dec: 0.5, rev: 0.25, pan: (i - 1.5) * 0.15 });
        bass(g, D, t + starts[a], mtof(bassN[a]) * p, 0.4, 0.4);
      }
      var tf = t + 1.12, ch = [72, 76, 79, 84];
      for (var j = 0; j < 4; j++) {
        mar(g, D, tf, mtof(ch[j]) * p, 0.22, { dec: 0.9, rev: 0.3 });
        glock(g, D, tf + j * 0.05, mtof(ch[j] + 12) * p, 0.16, { dec: 1.0, rev: 0.5, pan: (j - 1.5) * 0.25 });
      }
      bass(g, D, tf, mtof(48) * p, 0.9, 0.45);
      pad(g, D, tf, [mtof(60) * p, mtof(64) * p, mtof(67) * p], 0.5, 0.14, { atk: 0.15, rel: 0.6, cut: 2200, rev: 0.4 });
    },
    fanfare: function (g, t, o) {
      var p = P(o), D = g.sfx, b = 0.22;
      var mel = [[0, 67, 1], [1, 72, 1], [2, 76, 1], [3, 79, 2], [5, 76, 1], [6, 79, 1], [7, 81, 1], [8, 79, 2], [10, 84, 4]];
      mel.forEach(function (e) {
        kal(g, D, t + e[0] * b, mtof(e[1]) * p, 0.38, { dec: 0.4 + e[2] * 0.25, rev: 0.3 });
        glock(g, D, t + e[0] * b, mtof(e[1] + 12) * p, 0.1, { dec: 0.4 + e[2] * 0.2, rev: 0.4 });
      });
      var chords = [[0, [60, 64, 67], 48], [3, [60, 64, 67], 48], [5, [65, 69, 72], 53], [7, [67, 71, 74], 55], [10, [72, 76, 79, 84], 48]];
      chords.forEach(function (c, ci) {
        var tc = t + c[0] * b;
        c[1].forEach(function (m) { mar(g, D, tc, mtof(m) * p, 0.16, { dec: ci === 4 ? 1.2 : 0.5, rev: 0.3 }); });
        bass(g, D, tc, mtof(c[2]) * p, ci === 4 ? 1.3 : 0.5, 0.4);
        kick(g, D, tc, ci === 4 ? 0.4 : 0.25);
      });
      pad(g, D, t, [mtof(60) * p, mtof(67) * p], 2.1, 0.08, { atk: 0.4, rel: 0.4, cut: 1600 });
      pad(g, D, t + 10 * b, [mtof(60) * p, mtof(64) * p, mtof(67) * p, mtof(72) * p], 0.8, 0.13, { atk: 0.1, rel: 0.9, cut: 2400, rev: 0.5 });
      for (var s = 0; s < 16; s++) shaker(g, D, t + s * b * 0.5 + (s % 2 ? 0.01 : 0), s % 2 ? 0.08 : 0.12);
      var up = [84, 88, 91, 96, 100, 103];
      for (var k = 0; k < up.length; k++) glock(g, D, t + 10 * b + 0.1 + k * 0.06, mtof(up[k]) * p, 0.14, { dec: 0.8, rev: 0.6, pan: rnd(-0.7, 0.7) });
      for (var q = 0; q < 5; q++) glock(g, D, t + 2.9 + q * 0.1, mtof(pentMidi(96, Math.floor(rnd(0, 6)))) * p, 0.06, { dec: 0.5, rev: 0.7, pan: rnd(-0.8, 0.8) });
    },
    count: function (g, t, o) {
      var n = N(o, 1, 20, 1), m = majMidi(67, n - 1), f = mtof(m) * P(o);
      var vel = 0.5 * clamp(1.15 - (m - 67) / 60, 0.55, 1);
      mar(g, g.sfx, t, f, vel, { dec: 0.2, idx: 1.5, body: 0.15 });
      click(g, g.sfx, t, 3200, 0.1);
    },
    hop: function (g, t, o) {
      var n = N(o, 0, 24, 0), f = mtof(majMidi(60, n)) * P(o), v = new Voice(g, g.sfx), end = t + 0.4;
      var s = v.osc('sine', f, t, end), tr = v.osc('triangle', f * 2, t, end), a = v.gain(0), tg = v.gain(0.12);
      [s, tr].forEach(function (x, i) {
        var m = i ? 2 : 1;
        x.frequency.setValueAtTime(f * 0.5 * m, t);
        x.frequency.exponentialRampToValueAtTime(f * 1.25 * m, t + 0.05);
        x.frequency.exponentialRampToValueAtTime(f * m, t + 0.12);
      });
      var l = v.osc('sine', 14, t, end), lg = v.gain(0);
      lg.gain.setValueAtTime(f * 0.07, t + 0.05); lg.gain.exponentialRampToValueAtTime(0.5, t + 0.36);
      l.connect(lg); lg.connect(s.frequency);
      s.connect(a); tr.connect(tg); tg.connect(a); a.connect(v.out);
      perc(a.gain, t, 0.01, 0.5, 0.34);
    },
    coin: function (g, t, o) {
      var p = P(o);
      glock(g, g.sfx, t, mtof(83) * p, 0.3, { dec: 0.15 });
      glock(g, g.sfx, t + 0.07, mtof(88) * p, 0.38, { dec: 0.55, rev: 0.3 });
      glock(g, g.sfx, t + 0.07, mtof(88) * p * 2.41, 0.05, { dec: 0.2 });
    },
    lid: function (g, t, o) {
      var p = P(o), v = new Voice(g, g.sfx, { rev: 0.35 }), end = t + 0.7, f = 1650 * p;
      var R = [1, 1.58, 2.31, 3.1], A = [0.2, 0.1, 0.06, 0.035];
      for (var i = 0; i < 4; i++) {
        var os = v.osc('sine', f * R[i], t + 0.03, end), a = v.gain(0);
        os.connect(a); a.connect(v.out); perc(a.gain, t + 0.03, 0.002, A[i], 0.55 / (1 + i * 0.6));
      }
      var nz = v.noise(t, t + 0.3), bp = v.filt('bandpass', 2500, 1.5), na = v.gain(0);
      bp.frequency.setValueAtTime(2500, t); bp.frequency.exponentialRampToValueAtTime(6500, t + 0.22);
      nz.connect(bp); bp.connect(na); na.connect(v.out);
      na.gain.setValueAtTime(0, t); na.gain.linearRampToValueAtTime(0.22, t + 0.08); na.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      mar(g, g.sfx, t, mtof(55) * p, 0.25, { dec: 0.15, idx: 1 });
    },
    giggle: function (g, t, o) {
      var p = P(o) * rnd(0.95, 1.07), cnt = Math.random() < 0.5 ? 4 : 5, tt = t;
      for (var i = 0; i < cnt; i++) {
        var f = rnd(640, 710) * p * (1 - i * 0.045), v = new Voice(g, g.sfx, { pan: rnd(-0.2, 0.2), rev: 0.1 }), end = tt + 0.12;
        var s = v.osc('sawtooth', f, tt, end), tr = v.osc('triangle', f, tt, end);
        [s, tr].forEach(function (x) {
          x.frequency.setValueAtTime(f * 0.9, tt);
          x.frequency.linearRampToValueAtTime(f * 1.12, tt + 0.035);
          x.frequency.linearRampToValueAtTime(f, tt + 0.075);
        });
        var f1 = v.filt('bandpass', 380, 4), f2 = v.filt('bandpass', 2400, 5), g2 = v.gain(0.9), tg = v.gain(0.35), amp = v.gain(0);
        s.connect(f1); s.connect(f2); f2.connect(g2); f1.connect(amp); g2.connect(amp); tr.connect(tg); tg.connect(amp); amp.connect(v.out);
        perc(amp.gain, tt + 0.015, 0.012, 0.9, 0.07);
        var nz = v.noise(tt, tt + 0.04), hp = v.filt('highpass', 2200, 0.7), na = v.gain(0);
        nz.connect(hp); hp.connect(na); na.connect(v.out); perc(na.gain, tt, 0.006, 0.09, 0.025);
        tt += rnd(0.095, 0.11);
      }
    },
    purr: function (g, t, o) {
      var p = P(o), v = new Voice(g, g.sfx), dur = 1.3, end = t + dur + 0.1;
      var s = v.osc('sawtooth', 72 * p, t, end);
      s.frequency.setValueAtTime(70 * p, t); s.frequency.linearRampToValueAtTime(78 * p, t + 0.6); s.frequency.linearRampToValueAtTime(72 * p, t + dur);
      var lp = v.filt('lowpass', 750, 1), pk = v.filt('peaking', 320, 1); pk.gain.value = 5;
      var lfo = v.osc('sine', 23, t, end), lg = v.gain(0.45), am = v.gain(0.55);
      lfo.connect(lg); lg.connect(am.gain);
      var amp = v.gain(0);
      s.connect(lp); lp.connect(pk); pk.connect(am); am.connect(amp); amp.connect(v.out);
      var gp = amp.gain; gp.setValueAtTime(0, t);
      gp.linearRampToValueAtTime(0.42, t + 0.3); gp.linearRampToValueAtTime(0.22, t + 0.62);
      gp.linearRampToValueAtTime(0.42, t + 0.92); gp.exponentialRampToValueAtTime(0.0001, t + dur);
      var h = v.osc('sine', 215 * p, t, end), ha = v.gain(0);
      h.connect(ha); ha.connect(v.out); sus(ha.gain, t, 0.3, 0.08, dur - 0.3, 0.3);
    },
    yawn: function (g, t, o) {
      var p = P(o), v = new Voice(g, g.sfx, { rev: 0.25 }), dur = 1.4, end = t + dur + 0.1;
      var s = v.osc('sawtooth', 520 * p, t, end), si = v.osc('sine', 520 * p, t, end);
      [s, si].forEach(function (x) {
        x.frequency.setValueAtTime(500 * p, t);
        x.frequency.linearRampToValueAtTime(610 * p, t + 0.25);
        x.frequency.exponentialRampToValueAtTime(230 * p, t + 1.3);
      });
      var vib = v.osc('sine', 5, t, end), vg = v.gain(10 * p); vib.connect(vg); vg.connect(s.frequency); vg.connect(si.frequency);
      var f1 = v.filt('bandpass', 800, 3), f2 = v.filt('bandpass', 1200, 4), g2 = v.gain(0.5), sg = v.gain(0.3), amp = v.gain(0);
      f1.frequency.setValueAtTime(850, t); f1.frequency.linearRampToValueAtTime(420, t + dur);
      f2.frequency.setValueAtTime(1250, t); f2.frequency.linearRampToValueAtTime(800, t + dur);
      s.connect(f1); s.connect(f2); f2.connect(g2); f1.connect(amp); g2.connect(amp); si.connect(sg); sg.connect(amp); amp.connect(v.out);
      amp.gain.setValueAtTime(0, t); amp.gain.linearRampToValueAtTime(0.75, t + 0.3);
      amp.gain.setValueAtTime(0.7, t + 0.9); amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      kal(g, g.sfx, t + 1.45, mtof(76) * p, 0.18, { dec: 0.9, idx: 1, rev: 0.4 });
      kal(g, g.sfx, t + 1.72, mtof(72) * p, 0.16, { dec: 1.2, idx: 1, rev: 0.4 });
    },
    unlock: function (g, t, o) {
      var p = P(o), seq = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96];
      for (var i = 0; i < seq.length; i++) glock(g, g.sfx, t + i * 0.035, mtof(seq[i]) * p, 0.16 + i * 0.01, { dec: 0.6, rev: 0.5, pan: (i / 10 - 0.5) });
      pad(g, g.sfx, t, [mtof(72) * p, mtof(76) * p, mtof(79) * p, mtof(83) * p], 0.6, 0.12, { atk: 0.3, rel: 0.8, cut: 2600, rev: 0.6 });
      kal(g, g.sfx, t + 0.42, mtof(84) * p, 0.34, { dec: 1.3, rev: 0.5 });
      kal(g, g.sfx, t + 0.42, mtof(91) * p, 0.2, { dec: 1.3, rev: 0.5 });
      for (var k = 0; k < 4; k++) glock(g, g.sfx, t + 0.6 + k * 0.08, mtof(pentMidi(96, Math.floor(rnd(0, 6)))) * p, 0.07, { dec: 0.5, rev: 0.7, pan: rnd(-0.7, 0.7) });
    },
    flower: function (g, t, o) {
      var p = P(o);
      pad(g, g.sfx, t, [mtof(67) * p, mtof(74) * p], 0.35, 0.07, { atk: 0.25, rel: 0.7, cut: 1800 });
      kal(g, g.sfx, t + 0.02, mtof(79) * p, 0.36, { dec: 1.4, idx: 1.5, rev: 0.45 });
      glock(g, g.sfx, t + 0.1, mtof(91) * p, 0.16, { dec: 1.0, rev: 0.6 });
      kal(g, g.sfx, t + 0.19, mtof(86) * p, 0.24, { dec: 1.3, idx: 1.2, rev: 0.5 });
    },
    dizzy: function (g, t, o) {
      var p = P(o), v = new Voice(g, g.sfx, { rev: 0.3 }), end = t + 1.3;
      [0, 1].forEach(function (k) {
        var s = v.osc('sine', 1100 * p, t, end), a = v.gain(0);
        s.frequency.setValueAtTime(1100 * p, t); s.frequency.exponentialRampToValueAtTime(480 * p, t + 1.15);
        if (k) s.detune.value = 22;
        var l = v.osc('sine', 5.5, t, end), lg = v.gain(40 * p); l.connect(lg); lg.connect(s.frequency);
        s.connect(a); a.connect(v.out);
        a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(k ? 0.12 : 0.3, t + 0.06);
        a.gain.setValueAtTime(k ? 0.1 : 0.26, t + 0.9); a.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      });
      kal(g, g.sfx, t + 1.25, mtof(72) * p, 0.24, { dec: 0.5, idx: 1.2 });
      kal(g, g.sfx, t + 1.4, mtof(79) * p, 0.22, { dec: 0.7, idx: 1.2, rev: 0.3 });
    }
  };

  /* ------------------------------------------------------------------ music */
  var P5 = [0, 1, 2, 4, 5];          // pentatonic scale-degree set within a major/lydian mode
  var P5m = [0, 2, 3, 4, 6];         // minor pentatonic within dorian
  var TRACKS = {
    menu:  { bpm: 90,  meter: 4, root: 60, mode: MAJ, pent: P5,  progs: [[0, 4, 5, 3], [0, 3, 4, 0]], lead: 'kal', leadOct: 12, leadVel: 0.3, acc: 'pad', bass: 'root', perc: 'none', density: 0.5, lo: -2, hi: 9, swing: 0 },
    eng:   { bpm: 100, meter: 4, root: 65, mode: MAJ, pent: P5,  progs: [[0, 3, 0, 4], [5, 3, 0, 4]], lead: 'mar', leadOct: 12, leadVel: 0.3, acc: 'arp', arpInst: 'kal', bass: 'root', perc: 'shaker', density: 0.55, lo: -2, hi: 8, swing: 0.12 },
    kveld: { bpm: 63,  meter: 3, root: 67, mode: MAJ, pent: P5,  progs: [[0, 3, 0, 4], [0, 5, 3, 4]], lead: 'kal', leadOct: 0, leadVel: 0.24, acc: 'pad', padCut: 900, padVel: 0.06, bass: 'root', bassVel: 0.18, perc: 'none', density: 0.35, lo: 0, hi: 7, swing: 0, calm: true, maxInt: 0 },
    0: { name: 'Skogen', bpm: 108, meter: 4, root: 62, mode: MAJ, pent: P5, progs: [[0, 3, 4, 0], [0, 5, 3, 4]], lead: 'kal', leadOct: 12, leadVel: 0.3, acc: 'offbeat', bass: 'rootfifth', perc: 'wood', density: 0.6, lo: -2, hi: 8, swing: 0.1 },
    1: { name: 'Stranda', bpm: 96, meter: 4, root: 57, mode: MAJ, pent: P5, progs: [[0, 4, 5, 3], [3, 0, 1, 4]], lead: 'pluck', leadOct: 24, leadVel: 0.26, acc: 'strum', bass: 'root', perc: 'shaker', density: 0.5, lo: -2, hi: 8, swing: 0.15, waves: true },
    2: { name: 'Fjellet', bpm: 80, meter: 3, root: 62, mode: LYD, pent: P5, sharp4: 0.12, progs: [[0, 0, 1, 0], [0, 4, 1, 0]], lead: 'glock', leadOct: 12, leadVel: 0.2, acc: 'pad', padCut: 2200, padVel: 0.05, bass: 'drone', perc: 'none', density: 0.45, lo: -1, hi: 9, swing: 0, calm: true },
    3: { name: 'Elva', bpm: 84, meter: 4, root: 63, mode: MAJ, pent: P5, progs: [[0, 5, 3, 4], [0, 2, 3, 4]], lead: 'kal', leadOct: 12, leadVel: 0.28, acc: 'arp', arpInst: 'mar', alsoPad: true, bass: 'root', perc: 'none', density: 0.4, lo: -2, hi: 9, swing: 0 },
    4: { name: 'Garden', bpm: 116, meter: 4, root: 67, mode: MAJ, pent: P5, progs: [[0, 3, 4, 0], [0, 0, 3, 4]], lead: 'mar', leadOct: 12, leadVel: 0.3, acc: 'oompah', bass: 'none', perc: 'wood', density: 0.65, lo: -2, hi: 8, swing: 0.06 },
    5: { name: 'Grotta', bpm: 76, meter: 4, root: 62, mode: DOR, pent: P5m, progs: [[0, 3, 0, 6], [0, 5, 3, 4]], lead: 'mar', leadOct: 12, leadVel: 0.26, echo: 0.35, acc: 'pad', padCut: 900, padVel: 0.07, bass: 'root', perc: 'none', density: 0.4, lo: -2, hi: 8, swing: 0, calm: true, drips: 0.06 },
    6: { name: 'Torget', bpm: 138, meter: 3, root: 58, mode: MAJ, pent: P5, progs: [[0, 4, 4, 0], [3, 0, 4, 0]], lead: 'kal', leadOct: 12, leadVel: 0.28, acc: 'waltz', bass: 'root', perc: 'tamb', density: 0.55, lo: -2, hi: 9, swing: 0 },
    7: { name: 'Rommet', bpm: 72, meter: 4, root: 65, mode: LYD, pent: P5, progs: [[0, 1, 0, 1], [0, 5, 3, 1]], lead: 'glock', leadOct: 12, leadVel: 0.16, echo: 0.4, acc: 'pad', padCut: 1800, padVel: 0.08, padAtk: 1.2, padDet: 12, bass: 'sub', perc: 'none', density: 0.3, lo: -1, hi: 9, swing: 0, calm: true, twinkle: 0.18 }
  };
  function trackKey(tr) { return tr == null ? null : String(tr); }

  function degMidi(def, d) { return def.root + 12 * Math.floor(d / 7) + def.mode[mod(d, 7)]; }
  function isPentDeg(def, d) { return def.pent.indexOf(mod(d, 7)) >= 0; }
  function pentMove(def, d, n) {
    var dir = n > 0 ? 1 : -1, c = Math.abs(n), guard = 0;
    while (c > 0 && guard++ < 20) { d += dir; if (isPentDeg(def, d)) c--; }
    return d;
  }
  function isChordTone(d, c) { var x = mod(d - c, 7); return x === 0 || x === 2 || x === 4; }
  function snapChord(d, c) {
    var off = [0, -1, 1, -2, 2, -3, 3];
    for (var i = 0; i < off.length; i++) if (isChordTone(d + off[i], c)) return d + off[i];
    return d;
  }
  function chordMidis(def, c, center) {
    var out = [];
    for (var i = 0; i < 3; i++) {
      var m = degMidi(def, c + i * 2);
      while (m > center + 12) m -= 12;
      while (m < center - 1) m += 12;
      out.push(m);
    }
    return out.sort(function (a, b) { return a - b; });
  }
  function bassMidi(def, d) {
    var m = degMidi(def, d) - 24;
    while (m > def.root - 13) m -= 12;
    while (m < def.root - 26) m += 12;
    return m;
  }

  // one bar of melody: array[spb] of null | {d, len}
  function genBar(def, r, d, chordDeg, ending) {
    var spb = def.meter * 2, ev = new Array(spb), last = -1, i;
    var limit = ending ? Math.floor(spb / 2) : spb;
    for (var s = 0; s < limit; s++) {
      var p = (s === 0 ? 0.9 : (s % 2 === 0 ? 0.62 : 0.22)) * (def.density / 0.5);
      if (r() < clamp(p, 0.05, 0.95)) {
        var x = r(), mv = x < 0.3 ? -1 : x < 0.6 ? 1 : x < 0.7 ? -2 : x < 0.8 ? 2 : 0;
        d = mv ? pentMove(def, d, mv) : d;
        if (d > def.hi) d = pentMove(def, d, -2);
        if (d < def.lo) d = pentMove(def, d, 2);
        if (def.sharp4 && r() < def.sharp4) d = 3 + 7 * Math.floor(d / 7);   // lydian #4 colour
        if (s === 0) d = snapChord(d, chordDeg);
        ev[s] = { d: d, len: 1 }; last = s;
      }
    }
    if (ending) {
      var target = ending === 2 ? 7 * Math.round(d / 7) : snapChord(d, chordDeg);
      if (ending === 2 && target > def.hi) target -= 7;
      if (ending === 2 && target < def.lo) target += 7;
      ev[limit] = { d: target, len: spb - limit }; d = target; last = limit;
    }
    // durations
    var prev = -1;
    for (i = 0; i < spb; i++) if (ev[i]) { if (prev >= 0) ev[prev].len = i - prev; prev = i; }
    if (prev >= 0 && !ending) ev[prev].len = spb - prev;
    return { ev: ev, end: d };
  }

  function newSection(inst) {
    var def = inst.def, r = inst.rng, prog;
    inst.section++;
    prog = inst.prog = def.progs[Math.floor(inst.section / 2) % def.progs.length];
    var d = inst.curD;
    if (!inst.A || r() < 0.45) {
      var a0 = genBar(def, r, d, prog[0], 0), a1 = genBar(def, r, a0.end, prog[1], 1);
      inst.A = [a0, a1];
    }
    var a2 = genBar(def, r, inst.A[0].end, prog[3], 1);
    var b0 = genBar(def, r, a2.end, prog[0], 0), b1 = genBar(def, r, b0.end, prog[1], 1);
    var a3 = genBar(def, r, inst.A[0].end, prog[3], 2);
    inst.restB = r() < 0.18;
    inst.form = [inst.A[0], inst.A[1], inst.A[0], a2, b0, b1, inst.A[0], a3];
    inst.curD = a3.end;
  }

  function makeInst(g, key, dest) {
    var def = TRACKS[key];
    var tg = g.c.createGain(); tg.gain.value = 1; tg.connect(dest || g.duck);
    if (def.echo) { try { g.echo.delayTime.setValueAtTime(stepDur(def) * 3, g.c.currentTime); } catch (e) { /* ignore */ } }
    var inst = {
      g: g, key: key, def: def, tg: tg, step: 0, next: 0, stopAt: Infinity, section: -1,
      rng: mulberry32(hashStr('tiko-' + key) ^ (Date.now() & 0xffff)), curD: 2, A: null
    };
    return inst;
  }
  function stepDur(def) { return 60 / def.bpm / 2; }

  function leadNote(inst, t, m, len, vel, pan) {
    var def = inst.def, g = inst.g, D = inst.tg, sd = stepDur(def), f = mtof(m);
    var o = { pan: pan, echo: def.echo || 0 };
    switch (def.lead) {
      case 'mar': o.dec = clamp(len * sd * 1.4, 0.35, 0.8); mar(g, D, t, f, vel, o); break;
      case 'glock': o.dec = clamp(len * sd * 1.2, 0.6, 1.4); glock(g, D, t, f, vel, o); break;
      case 'pluck': o.dec = clamp(len * sd * 1.5, 0.3, 0.8); pluck(g, D, t, f, vel, o); break;
      default: o.dec = clamp(len * sd * 1.8, 0.4, 1.6); o.idx = 2.2; kal(g, D, t, f, vel, o);
    }
  }

  function scheduleStep(inst, t, intensity) {
    var def = inst.def, g = inst.g, D = inst.tg, spb = def.meter * 2, sd = stepDur(def), r = inst.rng;
    var bar = Math.floor(inst.step / spb), s = inst.step % spb, barLen = sd * spb;
    if (bar % 8 === 0 && s === 0) newSection(inst);
    var prog = inst.prog, c = prog[bar % prog.length], fb = bar % 8;
    var lvl = Math.min(intensity, def.maxInt == null ? 2 : def.maxInt);
    var hum = function () { return (Math.random() - 0.5) * 0.008; };   // tiny timing humanisation

    // --- lead melody
    var bd = inst.form[fb], ev = bd && bd.ev[s];
    if (ev && !(inst.restB && (fb === 4 || fb === 5))) {
      var d = s === 0 ? snapChord(ev.d, c) : ev.d;
      var accent = s === 0 ? 1 : (s % 2 === 0 ? 0.85 : 0.72);
      leadNote(inst, t + hum(), degMidi(def, d) + def.leadOct, ev.len, def.leadVel * accent * rnd(0.9, 1.05), rnd(-0.15, 0.15));
    }

    // --- accompaniment
    var ch = chordMidis(def, c, def.root);
    var padIt = function (vel) {
      pad(g, D, t, ch.map(mtof), barLen * 0.92, vel, { cut: def.padCut || 1400, atk: def.padAtk || 0.5, det: def.padDet || 7, rel: 0.9 });
    };
    switch (def.acc) {
      case 'pad': if (s === 0) padIt(def.padVel || 0.07); break;
      case 'arp': {
        var tones = ch.concat([ch[0] + 12]), pat = [0, 1, 2, 3, 2, 1], m = tones[pat[inst.step % 6]];
        var fn = def.arpInst === 'mar' ? mar : kal;
        fn(g, D, t + hum(), mtof(m), 0.11 * (s === 0 ? 1.2 : 1), { dec: 0.5, idx: 1.5, pan: (pat[inst.step % 6] - 1.5) * 0.2 });
        if (def.alsoPad && s === 0) padIt(0.04);
        break;
      }
      case 'strum': {
        if (s === 0 || s === 3 || s === 4 || s === 6) {
          var up = chordMidis(def, c, def.root + 12), down = (s === 3);
          for (var i = 0; i < 3; i++) {
            var ii = down ? 2 - i : i;
            pluck(g, D, t + i * 0.014, mtof(up[ii]), (s === 0 ? 0.09 : 0.065), { dec: 0.4, pan: (ii - 1) * 0.25 });
          }
        }
        break;
      }
      case 'offbeat':
        if (s === 2 || s === 6) ch.forEach(function (m) { mar(g, D, t, mtof(m), 0.07, { dec: 0.22, idx: 1 }); });
        break;
      case 'oompah':
        if (s === 0 || s === 4) bass(g, D, t, mtof(bassMidi(def, s === 0 ? c : c + 4)), sd * 1.6, 0.32);
        if (s === 2 || s === 6) ch.forEach(function (m) { mar(g, D, t, mtof(m + 12), 0.065, { dec: 0.18, idx: 1.2 }); });
        break;
      case 'waltz':
        if (s === 2 || s === 4) ch.forEach(function (m) { mar(g, D, t, mtof(m), 0.07, { dec: 0.22, idx: 1 }); });
        break;
    }

    // --- bass
    var bv = def.bassVel || 0.3;
    switch (def.bass) {
      case 'root': if (s === 0) bass(g, D, t, mtof(bassMidi(def, c)), barLen * 0.9, bv); break;
      case 'sub': if (s === 0) bass(g, D, t, mtof(bassMidi(def, c)), barLen * 1.0, 0.26, { sub: true }); break;
      case 'rootfifth':
        if (s === 0) bass(g, D, t, mtof(bassMidi(def, c)), sd * 3, bv);
        if (s === spb / 2) bass(g, D, t, mtof(bassMidi(def, c + 4)), sd * 3, bv * 0.85);
        break;
      case 'drone':
        if (bar % 2 === 0 && s === 0) {
          pad(g, D, t, [mtof(def.root - 12), mtof(def.root - 5)], barLen * 2 - 0.2, 0.05, { cut: 800, atk: 0.8, rel: 1.2 });
          bass(g, D, t, mtof(def.root - 24), barLen * 1.8, 0.22);
        }
        break;
    }

    // --- percussion / texture
    var calm = !!def.calm;
    if (def.perc === 'wood' && (s === 2 || s === 6)) wood(g, D, t, mtof(def.root + 24 + (s === 6 ? 2 : 0)), 0.07);
    if (def.perc === 'shaker' && s % 2 === 1) shaker(g, D, t, 0.05 * rnd(0.7, 1.1));
    if (def.perc === 'tamb' && (s === 2 || s === 4)) shaker(g, D, t, 0.05);
    if (lvl >= 1 && !calm) {
      if (def.perc !== 'shaker' && s % 2 === 1) shaker(g, D, t, 0.035 * rnd(0.7, 1.1));
      if (s === 0) kick(g, D, t, 0.22);
      if (lvl >= 2 && s === spb / 2 && def.meter === 4) kick(g, D, t, 0.14);
    }
    if (lvl >= 1 && calm && r() < 0.1) glock(g, D, t, mtof(degMidi(def, pentMove(def, 7, Math.floor(r() * 5))) + 12), 0.035, { pan: rnd(-0.6, 0.6), dec: 0.8, echo: def.echo || 0 });
    if (lvl >= 2 && s % 2 === 0 && r() < 0.28) {
      var cm = chordMidis(def, c, def.root + 24)[Math.floor(r() * 3)];
      glock(g, D, t, mtof(cm), 0.045, { dec: 0.7, pan: rnd(-0.5, 0.5), echo: def.echo || 0 });
    }
    if (def.twinkle && r() < def.twinkle) {
      glock(g, D, t + r() * sd, mtof(degMidi(def, pentMove(def, 7, Math.floor(r() * 6))) + 12), 0.035, { pan: rnd(-0.8, 0.8), dec: 0.9, echo: 0.4 });
    }
    if (def.drips && r() < def.drips) {
      var df = mtof(degMidi(def, pentMove(def, 14, Math.floor(r() * 4))));
      kal(g, D, t + r() * sd, df, 0.04, { dec: 0.3, idx: 0.6, echo: 0.5, pan: rnd(-0.7, 0.7) });
    }
    if (def.waves && bar % 4 === 0 && s === 0) {
      var v = new Voice(g, D, { pan: rnd(-0.4, 0.4) }), e = t + barLen * 2;
      var nz = v.noise(t, e), lp = v.filt('lowpass', 400, 0.5), a = v.gain(0);
      lp.frequency.setValueAtTime(400, t); lp.frequency.linearRampToValueAtTime(1300, t + barLen * 0.8); lp.frequency.linearRampToValueAtTime(350, e);
      nz.connect(lp); lp.connect(a); a.connect(v.out);
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(0.06, t + barLen * 0.8); a.gain.linearRampToValueAtTime(0, e - 0.05);
    }
  }

  function advance(inst) {
    var def = inst.def, sd = stepDur(def), odd = inst.step % 2 === 0;   // step about to finish
    // swing: lengthen even 8ths, shorten odd ones
    inst.next += sd * (odd ? (1 + (def.swing || 0)) : (1 - (def.swing || 0)));
    inst.step++;
  }

  /* ------------------------------------------------------------------ runtime state */
  var ctx = null, G = null, unlocked = false, listenersOn = false;
  var settings = { sfx: true, music: true };
  var desired = null;            // desired track key (string) or null
  var current = null;            // current inst
  var fading = [];               // insts fading out
  var timer = null, curIntensity = 0, ducked = false, resumeFails = 0;
  var lastPlay = {};
  var LOOKAHEAD = 0.12, TICK = 25, MAXV = 96;

  function newCtx() {
    var c = null;
    try { c = new AC({ latencyHint: 'interactive' }); } catch (e) { try { c = new AC(); } catch (e2) { c = null; } }
    if (c) {
      try { c.onstatechange = function () { if (c.state === 'running') resumeFails = 0; }; } catch (e) { /* ignore */ }
    }
    return c;
  }
  function silentKick(c) {
    try {
      var b = c.createBuffer(1, 1, c.sampleRate), s = c.createBufferSource();
      s.buffer = b; s.connect(c.destination); s.start(0);
      s.onended = function () { try { s.disconnect(); } catch (e) { /* ignore */ } };
    } catch (e) { /* ignore */ }
  }
  function rebuild() {
    try { if (ctx && ctx.close) ctx.close(); } catch (e) { /* ignore */ }
    ctx = newCtx(); if (!ctx) { G = null; return; }
    G = buildGraph(ctx);
    if (!settings.sfx) G.sfx.gain.value = 0;
    current = null; fading = [];
    try { ctx.resume(); } catch (e) { /* ignore */ }
    silentKick(ctx);
    resumeFails = 0;
    if (desired != null && settings.music) startTrack(desired);
  }
  function ensureRunning(fromGesture) {
    if (!ctx) return;
    var st = ctx.state;
    if (st === 'running') { resumeFails = 0; return; }
    if (st === 'closed') { if (fromGesture) rebuild(); return; }
    if (fromGesture && resumeFails >= 3) { rebuild(); return; }
    try {
      if (st === 'interrupted' || resumeFails >= 1) {
        var c = ctx;
        Promise.resolve(c.suspend()).catch(function () {}).then(function () { return c.resume(); }).catch(function () {});
      } else {
        Promise.resolve(ctx.resume()).catch(function () {});
      }
    } catch (e) { /* ignore */ }
    if (fromGesture) silentKick(ctx);
    resumeFails++;
  }
  function onVisible() {
    if (document.hidden) return;
    ensureRunning(false);
    var now = ctx ? ctx.currentTime : 0;
    if (current) current.next = Math.max(current.next, now + 0.05);
  }
  function installListeners() {
    if (listenersOn) return; listenersOn = true;
    document.addEventListener('visibilitychange', onVisible);
    W.addEventListener('pageshow', onVisible);
    W.addEventListener('focus', onVisible);
    var g = function () { if (ctx && ctx.state !== 'running') ensureRunning(true); };
    document.addEventListener('pointerdown', g, true);
    document.addEventListener('touchend', g, true);
    document.addEventListener('pointerup', g, true);
  }

  function startTimer() { if (!timer) timer = setInterval(tick, TICK); }
  function stopTimerIfIdle() { if (timer && !current && !fading.length) { clearInterval(timer); timer = null; } }
  function tick() {
    if (!ctx || !G) return;
    if (document.hidden) return;
    var now = ctx.currentTime, horizon = now + LOOKAHEAD;
    var list = current ? fading.concat([current]) : fading.slice();
    for (var i = 0; i < list.length; i++) {
      var inst = list[i];
      if (inst.next < now - 0.2) inst.next = now + 0.03;     // fell behind (tab throttled): skip ahead
      var guard = 0;
      while (inst.next < horizon && inst.next < inst.stopAt && guard++ < 32) {
        try { scheduleStep(inst, inst.next, curIntensity); } catch (e) { /* keep running */ }
        advance(inst);
      }
    }
    for (var k = fading.length - 1; k >= 0; k--) if (now > fading[k].stopAt + 2.5) {
      try { fading[k].tg.disconnect(); } catch (e) { /* ignore */ }
      fading.splice(k, 1);
    }
    stopTimerIfIdle();
  }
  function fadeOutCurrent(sec) {
    if (!current) return;
    var now = ctx.currentTime, p = current.tg.gain;
    p.cancelScheduledValues(now); p.setValueAtTime(p.value, now); p.linearRampToValueAtTime(0, now + sec);
    current.stopAt = now + sec;
    fading.push(current); current = null;
  }
  function startTrack(key) {
    if (!ctx || !G || !TRACKS.hasOwnProperty(key)) return;
    fadeOutCurrent(1);
    var inst = makeInst(G, key), now = ctx.currentTime;
    inst.tg.gain.setValueAtTime(0, now); inst.tg.gain.linearRampToValueAtTime(1, now + 1);
    inst.next = now + 0.06;
    current = inst;
    startTimer();
  }

  /* ------------------------------------------------------------------ public API */
  var SND = {};
  SND.unlock = function () {
    try {
      if (!AC) return false;
      installListeners();
      if (navigator.audioSession) { try { navigator.audioSession.type = 'playback'; } catch (e) { /* ignore */ } }
      if (!ctx) {
        ctx = newCtx(); if (!ctx) return false;
        G = buildGraph(ctx);
        if (!settings.sfx) G.sfx.gain.value = 0;
      }
      if (ctx.state !== 'running') ensureRunning(true); else silentKick(ctx);
      if (!unlocked) { unlocked = true; if (desired != null && settings.music && !current) startTrack(desired); }
      return true;
    } catch (e) { return false; }
  };
  SND.play = function (name, opts) {
    try {
      if (!ctx || !G || !settings.sfx) return;
      var fn = SFX[name]; if (!fn) return;
      if (ctx.state !== 'running') { ensureRunning(false); return; }
      var nowMs = Date.now();
      if (lastPlay[name] && nowMs - lastPlay[name] < 30) return;     // no flams / stacking
      lastPlay[name] = nowMs;
      if (G.voices > MAXV) return;                                    // polyphony guard
      fn(G, ctx.currentTime + 0.01, opts || {});
    } catch (e) { /* never throw into game code */ }
  };
  SND.music = function (track) {
    try {
      var key = trackKey(track);
      if (key != null && !TRACKS.hasOwnProperty(key)) return;
      desired = key;
      if (!ctx || !G) return;
      if (key == null || !settings.music) { fadeOutCurrent(1); return; }
      if (current && current.key === key) return;
      startTrack(key);
    } catch (e) { /* ignore */ }
  };
  SND.intensity = function (level) { curIntensity = clamp(Math.round(+level || 0), 0, 2); };
  SND.duck = function (on) {
    try {
      ducked = !!on; if (!ctx || !G) return;
      var p = G.duck.gain, now = ctx.currentTime;
      p.cancelScheduledValues(now); p.setValueAtTime(p.value, now);
      if (ducked) p.linearRampToValueAtTime(0.3, now + 0.15); else p.linearRampToValueAtTime(1, now + 0.4);
    } catch (e) { /* ignore */ }
  };
  SND.set = function (o) {
    try {
      o = o || {};
      if (o.sfx != null) {
        settings.sfx = !!o.sfx;
        if (G) { var p = G.sfx.gain, now = ctx.currentTime; p.cancelScheduledValues(now); p.setValueAtTime(p.value, now); p.linearRampToValueAtTime(settings.sfx ? 0.6 : 0, now + 0.05); }
      }
      if (o.music != null) {
        settings.music = !!o.music;
        if (ctx && G) {
          if (!settings.music) fadeOutCurrent(0.6);
          else if (desired != null && (!current || current.key !== desired)) startTrack(desired);
        }
      }
    } catch (e) { /* ignore */ }
    return SND.state();
  };
  SND.state = function () {
    return {
      sfx: settings.sfx, music: settings.music, ctx: ctx ? ctx.state : 'none', unlocked: unlocked,
      track: desired, intensity: curIntensity, ducked: ducked, voices: G ? G.voices : 0
    };
  };
  var HAPTIC = { tap: 8, pick: 10, place: 12, ok: [12, 40, 12], great: [12, 30, 12, 30, 20], 'try': 25, win: [15, 40, 15, 40, 30], star: [10, 30, 20] };
  SND.haptic = function (kind) {
    try { if (navigator.vibrate) navigator.vibrate(HAPTIC[kind] || 10); } catch (e) { /* ignore */ }
  };
  SND.names = Object.keys(SFX).filter(function (k, i, a) { return a.indexOf(k) === i; });
  SND.tracks = ['menu', 'eng', 'kveld', 0, 1, 2, 3, 4, 5, 6, 7];
  SND._stats = function () { return G ? { voices: G.voices, peakVoices: G.peakVoices, totalVoices: G.totalVoices, fading: fading.length } : null; };

  // QA hook: render an sfx (or 'music:<track>' / number) offline -> {peak, rms}
  SND._renderOffline = function (name, seconds, opts) {
    return new Promise(function (resolve, reject) {
      if (!OAC) { reject(new Error('no OfflineAudioContext')); return; }
      var sr = 44100, sec = seconds || 3, oc = new OAC(2, Math.ceil(sr * sec), sr), g = buildGraph(oc);
      opts = opts || {};
      var isMusic = typeof name === 'number' || /^music:/.test(String(name));
      if (isMusic) {
        var key = trackKey(typeof name === 'number' ? name : String(name).slice(6));
        if (!TRACKS.hasOwnProperty(key)) { reject(new Error('no track ' + key)); return; }
        var inst = makeInst(g, key); inst.next = 0.02;
        var lvl = opts.intensity || 0;
        while (inst.next < sec - 0.05) { scheduleStep(inst, inst.next, lvl); advance(inst); }
      } else {
        if (!SFX[name]) { reject(new Error('no sfx ' + name)); return; }
        SFX[name](g, 0.02, opts);
      }
      var done = function (buf) {
        var peak = 0, sum = 0, n = 0;
        for (var ch = 0; ch < buf.numberOfChannels; ch++) {
          var d = buf.getChannelData(ch);
          for (var i = 0; i < d.length; i++) { var x = d[i], ax = x < 0 ? -x : x; if (ax > peak) peak = ax; sum += x * x; n++; }
        }
        resolve({ peak: peak, rms: Math.sqrt(sum / n), voices: g.totalVoices });
      };
      var pr = oc.startRendering();
      if (pr && pr.then) pr.then(done, reject); else oc.oncomplete = function (e) { done(e.renderedBuffer); };
    });
  };

  W.SND = SND;
})();
