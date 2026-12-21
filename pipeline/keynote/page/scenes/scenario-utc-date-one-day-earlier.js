// Real project scenario: US users see the date one day early (UTC timestamps) (cinematic engine, 22 Dec 2026)
// CREATIVE DIRECTION: "The airport world-clock wall". One long wine-red departures hall the camera walks through.
// The analogy runs start to end: New Year's Eve: London cheers at midnight while New York is still at 7 PM on the 31st.
// A plain calendar date that was saved as a MOMENT (midnight UTC) is shown in New York as 7 PM the day before.
// Places: gate lounge (ask: lead + junior; junior checks the table and SU3, blames the US team) -> clock wall (term: UTC
// = the world's base clock; London 00:00, Pune 05:30 on the 22nd, New York 19:00 on the 21st) -> SE16N screen (senior: raw
// value 20261222000000 = midnight UTC is the clue) -> code board (fix: a date stays a date; a moment stays UTC and is
// converted with sy-zonlo) -> check-in desk (insider: sy-datum = server date, sy-datlo = the user's date).
// Motion: headline = each line slides out of a BOARDING-PASS PRINTER slot and the perforated stub tears off; wrong = the
// junior's card rides off on the BAGGAGE CONVEYOR through the rubber flap curtain; entrance = cards drop onto the belt
// and bump; emphasis = a row of yellow RUNWAY LIGHTS blinks on under the token; labels = LUGGAGE TAGS on a strap loop;
// numbers = CLOCK HANDS sweep to the time.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const WINE = '#261018', WINE2 = '#3A1824', STEEL = '#5B4650', YEL = '#FFD23F', CRM = '#F6EFE2', INK = '#1C1216', GRN = '#3FD58A', RED = '#FF5A5F', BLUE = '#7CC6FF';
const C = {}, TAU = Math.PI * 2;
const FL = 330, GATE = -1500, CLK = 0, SCR = 1550, CODE = 3050, DESK = 4500;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'ap';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function hall(g, t) {
  g.fillStyle = WINE2; g.fillRect(-3600, -2600, 11000, FL + 2600);
  g.fillStyle = 'rgba(255,255,255,0.035)'; for (let x = -3600; x < 7400; x += 300) g.fillRect(x, -2600, 150, FL + 2600);   // tall window bays
  g.fillStyle = '#1A0B11'; g.fillRect(-3600, FL, 11000, 1400); g.fillStyle = 'rgba(255,210,63,0.12)'; for (let x = -3600; x < 7400; x += 180) g.fillRect(x, FL + 30, 90, 6);   // floor guide line
}
function lights(g, x, y, w, k) {   // runway lights blink on under a token
  if (k <= 0) return; const n = Math.max(3, Math.floor(w / 34)); for (let i = 0; i < n; i++) { const on = clamp(k * n - i); if (on <= 0) continue;
    g.save(); g.globalAlpha = on; g.fillStyle = YEL; g.shadowColor = YEL; g.shadowBlur = 16; g.beginPath(); g.arc(x + (w * (i + 0.5)) / n, y, 6, 0, TAU); g.fill(); g.restore(); }
}
function ltag(g, x, y, plain, term, a, rot = 0, bg = YEL) {   // luggage tag on a strap loop: plain words big, term small
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot + Math.sin(a * 6) * 0.04 * (1 - a)); g.globalAlpha = clamp(a * 2.5);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 90;
  g.strokeStyle = '#2A1A20'; g.lineWidth = 6; g.beginPath(); g.moveTo(-w / 2 + 26, 0); g.quadraticCurveTo(-w / 2 - 30, -70, -w / 2 - 10, -100); g.stroke();
  lift(g, 8, 0.4); g.fillStyle = bg; rr(g, -w / 2, -50, w, 100, { upperLeft: 30, lowerLeft: 30, upperRight: 10, lowerRight: 10 }); g.fill(); flat(g);
  g.fillStyle = WINE2; g.beginPath(); g.arc(-w / 2 + 26, 0, 10, 0, TAU); g.fill();
  txt(g, plain, 18, -13, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 18, 24, 22, { color: '#7A1F3A', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function clock(g, x, y, city, zone, hh, mm, date, k, col) {   // world clock: hands sweep from 12:00 to the time
  const r = 170; lift(g, 16, 0.45); g.fillStyle = CRM; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 10; g.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.fillStyle = INK; g.save(); g.translate(x + Math.sin(a) * (r - 24), y - Math.cos(a) * (r - 24)); g.rotate(a); g.fillRect(-3, -12, 6, i % 3 ? 14 : 24); g.restore(); }
  const e = eio(clamp(k)), mins = (hh * 60 + mm) * e, ha = (mins / 720) * TAU, ma = ((mins % 60) / 60) * TAU;
  g.save(); g.translate(x, y); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ha) * 90, -Math.cos(ha) * 90); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ma) * 135, -Math.cos(ma) * 135); g.stroke(); g.fillStyle = col; g.beginPath(); g.arc(0, 0, 14, 0, TAU); g.fill(); g.restore();
  txt(g, city, x, y + r + 50, 40, { color: CRM, align: 'center', wt: 900 }); txt(g, zone, x, y + r + 92, 24, { color: 'rgba(246,239,226,0.65)', align: 'center', wt: 800, fam: 'JBMono' });
  if (k > 0.85) { const a = seg(k, 0.85, 1); g.save(); g.globalAlpha = a; g.fillStyle = col; rr(g, x - 130, y - r - 96, 260, 64, 12); g.fill(); txt(g, date, x, y - r - 64, 30, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
}
function belt(g, x, y, w) { g.fillStyle = '#2A1A20'; rr(g, x - w / 2, y, w, 70, 20); g.fill(); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < w; i += 60) g.fillRect(x - w / 2 + i, y + 8, 4, 54);
  g.fillStyle = '#140A0E'; rr(g, x + w / 2 - 140, y - 300, 160, 300, 12); g.fill(); g.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 6; i++) g.fillRect(x + w / 2 - 128 + i * 24, y - 280, 18, 270); }
function card(g, x, y, s, sub, col, a = 1, rot = 0) { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 3); lift(g, 8, 0.4); g.fillStyle = col; rr(g, -210, -60, 420, 120, 12); g.fill(); flat(g);
  txt(g, s, 0, -14, 32, { color: INK, align: 'center', wt: 900 }); if (sub) txt(g, sub, 0, 24, 22, { color: 'rgba(28,18,22,0.7)', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function gate(g, t) {   // the lounge: the junior's checks ride onto the belt and off through the curtain
  const x = GATE; g.fillStyle = '#140A0E'; rr(g, x - 560, -860, 1120, 120, 14); g.fill(); txt(g, 'GATE 22  ·  US ROLLOUT', x, -800, 36, { color: YEL, align: 'center', wt: 900, fam: 'JBMono', ls: 3 });
  belt(g, x + 60, 120, 1040);
  const out = at(C.blameW + 0.9, 1.6)(t);
  [['Table says 22.12', 'VBAK-VDATU', GRN, C.tableW], ['SU3 format: fine', 'DD.MM.YYYY', GRN, C.su3W], ['Blame the US team', 'junior guess', RED, C.blameW]].forEach(([s, sub, col, w], i) => {
    const a = at(w, 0.4)(t); if (a <= 0) return; const drop = lerp(-260, 0, Math.min(1, eo(a))), bump = Math.sin(clamp(a) * Math.PI) * -18;
    const xx = x - 380 + i * 300 + out * 1200, yy = 50 + drop + bump - i * 0; card(g, xx, yy - (i === 2 ? 0 : 0), s, sub, col === RED ? '#FFC9CC' : '#D9F7E6', a * (1 - seg(out, 0.75, 1)), (i - 1) * 0.03); });
}
function se16n(g, t) {   // the raw value on screen
  const x = SCR, y = -360, k = at(C.rawW, 0.9)(t); lift(g, 18, 0.45); g.fillStyle = '#E9EDF2'; rr(g, x - 470, y - 300, 940, 600, 12); g.fill(); flat(g);
  g.fillStyle = '#2C3E5A'; rr(g, x - 470, y - 300, 940, 70, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, 'SE16N  ·  ZSHIP_DATES', x - 440, y - 265, 28, { color: '#FFFFFF', wt: 900, fam: 'JBMono' });
  txt(g, 'Order', x - 430, y - 180, 26, { color: '#5A6472', wt: 900 }); txt(g, 'VALID_FROM (timestamp)', x - 160, y - 180, 26, { color: '#5A6472', wt: 900 });
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x - 450, y - 150, 900, 3);
  ['4711', '4712', '4713'].forEach((o, i) => { const yy = y - 90 + i * 90; txt(g, o, x - 430, yy, 34, { color: INK, wt: 800, fam: 'JBMono' });
    const v = '20261222' + (i === 0 ? '000000' : i === 1 ? '000000' : '000000'); txt(g, v, x - 160, yy, 36, { color: INK, wt: 800, fam: 'JBMono' }); });
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 2); g.strokeStyle = YEL; g.lineWidth = 6; rr(g, x + 20, y - 128, 190, 76, 10); g.stroke(); g.restore(); lights(g, x + 26, y - 36, 180, k);
    ltag(g, x + 120, y + 200, 'Midnight on the world clock', '000000 = 00:00 UTC', seg(k, 0.4, 1), 0.02); }
}
const KW = /^(CONVERT|DATE|TIME|STAMP|INTO|ZONE|DATA|TYPE)$/;
function board(g, x, y, title, lines, o = {}) {   // departures-style code board (dark, yellow title strip)
  const w = o.w || 960, px = o.px || 28, h = 110 + lines.length * 58; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1;
  lift(g, 18, 0.5); g.fillStyle = '#140A0E'; rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); flat(g);
  g.fillStyle = YEL; rr(g, -w / 2, -h / 2, w, 60, { upperLeft: 14, upperRight: 14 }); g.fill(); txt(g, title, -w / 2 + 24, -h / 2 + 31, 25, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = -h / 2 + 102 + i * 58; let xx = -w / 2 + 28; const bad = o.bad && o.bad(i);
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
      const col = bad ? 'rgba(255,90,95,0.85)' : tk.startsWith('sy-') ? YEL : tk.startsWith("'") || tk.startsWith('"') ? '#FFB36B' : KW.test(tk) ? BLUE : CRM;
      txt(g, tk, xx, yy, px, { color: col, fam: 'JBMono', wt: 700 }); if (hot > 0) lights(g, xx, yy + 30, tw, hot); xx += tw; });
    if (bad) { g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.moveTo(-w / 2 + 24, yy); g.lineTo(-w / 2 + 24 + (w - 48) * clamp(bad), yy); g.stroke(); } });
  g.restore();
}
function desk(g, t) {   // check-in desk: server clock vs user clock
  const x = DESK; lift(g, 18, 0.45); g.fillStyle = STEEL; rr(g, x - 480, 40, 960, 290, 20); g.fill(); flat(g); g.fillStyle = '#6E5A63'; rr(g, x - 480, 40, 960, 40, { upperLeft: 20, upperRight: 20 }); g.fill();
  const a1 = at(C.datumW)(t), a2 = at(C.datloW)(t);
  [[x - 240, 'Server date', 'sy-datum', '22.12', 'Pune server', a1, CRM], [x + 240, 'Your date', 'sy-datlo', '21.12', 'New York user', a2, YEL]].forEach(([xx, plain, term, v, who, a, col]) => {
    if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const dy = lerp(-120, 0, back(clamp(a), 1.4)); g.translate(xx, -330 + dy);
    lift(g, 14, 0.45); g.fillStyle = '#140A0E'; rr(g, -220, -200, 440, 400, 18); g.fill(); flat(g);
    txt(g, plain, 0, -140, 36, { color: CRM, align: 'center', wt: 900 }); txt(g, term, 0, -92, 30, { color: col, align: 'center', wt: 800, fam: 'JBMono' });
    g.fillStyle = col; rr(g, -150, -40, 300, 120, 14); g.fill(); txt(g, v, 0, 22, 72, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
    txt(g, who, 0, 140, 26, { color: 'rgba(246,239,226,0.7)', align: 'center', wt: 800 }); g.restore(); });
  ltag(g, x, 190, 'What the user sees: datlo', 'sy-datlo / sy-timlo / sy-zonlo', at(C.userW)(t), -0.01);
}

function headline(g, lines, y0, size, t, t0, hot = []) {   // each line slides out of a boarding-pass printer slot; the stub tears off
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.3, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 150), x0 = CX - bw / 2;
  g.fillStyle = '#140A0E'; rr(g, x0 - 10, y0 - 20, bw + 20, 30, 10); g.fill();   // the printer slot
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + i * 0.22, t0 + i * 0.22 + 0.5)), tear = seg(t, t0 + i * 0.22 + 0.5, t0 + i * 0.22 + 0.9), y = y0 + i * (lh + 12);
    g.save(); g.beginPath(); g.rect(x0 - 20, y0 - 6, bw + 60, 600); g.clip(); g.translate(0, lerp(-lh - 20, 0, k));
    g.fillStyle = CRM; rr(g, x0, y, bw - 110, lh, { upperLeft: 10, lowerLeft: 10 }); g.fill();
    g.save(); g.translate(tear * 60, tear * 30); g.rotate(tear * 0.25); g.globalAlpha = 1 - tear * 0.8; g.fillStyle = YEL; rr(g, x0 + bw - 110, y, 110, lh, { upperRight: 10, lowerRight: 10 }); g.fill();
    txt(g, '22', x0 + bw - 55, y + lh / 2, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
    g.strokeStyle = 'rgba(28,18,22,0.4)'; g.setLineDash([6, 6]); g.lineWidth = 3; g.beginPath(); g.moveTo(x0 + bw - 110, y + 6); g.lineTo(x0 + bw - 110, y + lh - 6); g.stroke(); g.setLineDash([]);
    let x = x0 + (bw - 110) / 2 - g.measureText(l).width / 2; l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w']/g, '').toLowerCase()); g.font = `900 ${size}px InterTight`;
      txt(g, w, x, y + lh / 2 + 3, size, { color: on ? '#B0233F' : INK, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore(); });
  g.restore();
}
function bubble(g, x, y, s, a, w = 820) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 18); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 90, 50); g.lineTo(-w / 2 + 60, 130); g.lineTo(-w / 2 + 160, 56); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(20,10,14,0.95)'; rr(g, x - 238, y - 74, 476, 148, 14); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 26 + i * 50, i ? 26 : 32, { color: i ? CRM : col, align: 'center', wt: 900, fam: i ? 'InterTight' : 'JBMono' })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: CLK, y: -330, dolly: 0.06, rot: 0.01 }], [C.s2 - 0.2, { x: CLK, y: -320, dolly: -0.02, rot: 0 }, 'o'],
    [C.s2 + 1.0, { x: GATE + 80, y: -260, dolly: -0.1, rot: -0.008 }, 'io'], [C.s3 - 0.2, { x: GATE + 60, y: -250, dolly: -0.06, rot: -0.008 }, 'lin'],
    [C.s3 + 0.6, { x: GATE + 160, y: -200, dolly: -0.04, rot: 0 }, 'o'], [C.s4 - 0.2, { x: GATE + 260, y: -200, dolly: 0.0 }, 'lin'],
    [C.s4 + 1.2, { x: CLK, y: -320, dolly: -0.18, rot: 0.006 }, 'io'], [C.s5 - 0.2, { x: CLK, y: -320, dolly: -0.12 }, 'lin'],
    [C.s5 + 0.8, { x: CLK, y: -340, dolly: -0.16, rot: -0.006 }, 'o'], [C.s6 - 0.2, { x: CLK, y: -340, dolly: -0.1 }, 'lin'],
    [C.s6 + 1.1, { x: SCR, y: -330, dolly: 0.0, rot: 0.01 }, 'io'], [C.s7 - 0.2, { x: SCR + 40, y: -330, dolly: 0.06 }, 'lin'],
    [C.s7 + 1.1, { x: CODE, y: -330, dolly: -0.08, rot: 0 }, 'io'], [C.s8 - 0.2, { x: CODE, y: -330, dolly: -0.03 }, 'lin'],
    [C.s8 + 1.2, { x: DESK, y: -250, dolly: -0.12, rot: -0.01 }, 'o'], [C.s9 - 0.2, { x: DESK, y: -250, dolly: -0.06, rot: -0.01 }, 'lin'],
    [C.s9 + 2.0, { x: 1500, y: -420, dolly: -1.0, rot: 0 }, 'io'], [C.end, { x: 1500, y: -430, dolly: -1.05 }]];
  const cam = camAt(keys, t);
  g.fillStyle = WINE; g.fillRect(0, 0, W, H); keyLight(g, { x: 200, y: 220, r: 1500, warm: 'rgba(255,220,170,0.12)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#1C0A12'; g2.fillRect(-4600, -3000, 14000, 3600); g2.fillStyle = 'rgba(255,210,63,0.06)';   // far runway beyond the glass
    for (let x = -4600; x < 9400; x += 220) { g2.beginPath(); g2.arc(x, -200, 8, 0, TAU); g2.fill(); } }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { hall(g2, t); gate(g2, t);
    // clock wall
    g2.fillStyle = '#140A0E'; rr(g2, CLK - 560, -880, 1120, 90, 14); g2.fill(); txt(g2, 'WORLD CLOCK  ·  22 DEC', CLK, -835, 32, { color: YEL, align: 'center', wt: 900, fam: 'JBMono', ls: 3 });
    clock(g2, CLK, -560, 'London', 'UTC +0', 0, 0, '22.12', t < C.s4 ? 1 : at(C.utcW, 1.2)(t), YEL);
    clock(g2, CLK - 330, -110, 'Pune', 'IST +5:30', 5, 30, '22.12', at(C.indiaW, 1.2)(t), GRN);
    clock(g2, CLK + 330, -110, 'New York', 'EST -5', 19, 0, '21.12', at(C.nyW, 1.2)(t), RED);
    ltag(g2, CLK, 220 + 40, "The world's base clock", 'UTC  ·  a timestamp = a moment on it', at(C.baseW)(t), -0.015);
    se16n(g2, t);
    const fixd = t > C.dateW;
    board(g2, CODE, -620, 'WRONG  ·  INTERFACE', ["CONVERT DATE lv_date TIME '000000'", "  INTO TIME STAMP lv_ts TIME ZONE 'UTC'."], { w: 980, px: 27, bad: i => (t > C.dateW ? seg(t, C.dateW, C.dateW + 0.6) : 0) });
    board(g2, CODE, -200, 'RIGHT  ·  A DATE STAYS A DATE', ['DATA lv_valid TYPE d.   " no time zone'], { w: 980, px: 27, a: at(C.dateW)(t) });
    board(g2, CODE, 170, 'RIGHT  ·  A MOMENT: USER ZONE', ['CONVERT TIME STAMP lv_ts', '  TIME ZONE sy-zonlo', '  INTO DATE lv_d TIME lv_t.'], { w: 980, px: 27, a: at(C.momentW)(t), hot: (i, tk) => (i === 1 && tk === 'sy-zonlo' ? at(C.zoneW, 0.8)(t) : 0) });
    desk(g2, t);
    // cast: lead (asker), junior, senior
    if (t < C.s4 + 1.0) { actor(g2, GATE - 560, FL - 170, 1.25, t, 'boss', SEED(), { pose: t < C.s3 ? 'point' : 'cross', mood: t < C.s3 ? 'angry' : 'neutral', look: 1, talk: t > C.s2 && t < C.s2 + 2.5 });
      actor(g2, GATE + 560, FL - 170, 1.2, t, 'dev', SEED() + 'jr', { pose: t > C.blameW ? 'shrug' : 'type', mood: t > C.blameW ? 'sweat' : 'think', look: -1 }); }
    if (t > C.s6 && t < C.s7 + 0.6) actor(g2, SCR - 620, FL - 170, 1.2, t, 'dev', SEED() + 'sr', { pose: 'point', mood: 'smug', look: 1, alpha: seg(t, C.s6, C.s6 + 0.5) });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(20,10,14,0.7)'; [[-1900, 1120], [1500, 1180], [4300, 1100]].forEach(([x, y]) => { rr(g2, x - 260, y, 520, 420, 40); g2.fill(); g2.fillRect(x - 200, y - 140, 26, 160); }); }, { dof: 0.8 });   // foreground trolleys, blurred
  // screen layer
  if (t < C.s2) headline(g, ["US users see", "yesterday's date"], 150, 76, t, -1, ["yesterday's"]);
  else if (t < C.s3) { headline(g, ['Why only', 'New York?'], 150, 80, t, C.s2, ['only']); bubble(g, CX + 30, 470, 'Pune: 22nd. New York: 21st. Why?', seg(t, C.s2 + 0.1, C.s2 + 0.5)); }
  else if (t < C.s4) headline(g, ['The junior', 'checks the wrong things'], 150, 72, t, C.s3, ['wrong']);
  else if (t < C.s5) headline(g, ['A date saved', 'as a moment'], 150, 80, t, C.s4, ['moment']);
  else if (t < C.s6) headline(g, ['Same moment,', 'different date'], 150, 80, t, C.s5, ['different']);
  else if (t < C.s7) headline(g, ['The clue:', 'six zeros'], 150, 82, t, C.s6, ['zeros']);
  else if (t < C.s8) { headline(g, ['Dates stay dates.', 'Moments stay UTC.'], 150, 74, t, C.s7, ['dates.', 'utc.']); vs(g, 560, at(C.momentW, 0.6)(t), ['date -> UTC', 'NY sees 21.12'], ['date stays d', 'everyone 22.12']); }
  else if (t < C.s9) headline(g, ['Insider:', 'datum vs datlo'], 150, 82, t, C.s8, ['datlo']);
  else { headline(g, ['Dates stay dates,', 'moments stay UTC'], 150, 74, t, C.s9, ['utc']);
    chip(g, 1180, "Which field holds the user's time zone?", at(C.cmW - 0.1)(t), YEL, INK, 30);
    chip(g, 1290, 'Send this to the dev on your US rollout', at(C.sendW - 0.1)(t), CRM, INK, 28); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.nyW0 = K(s, 'york', 0.5); return [['pop', s.t0 + 0.2]]; }),
  junior: S(3, s => { C.tableW = K(s, 'table', 0.2); C.su3W = Math.max(C.tableW + 0.9, K(s, 'format', 0.5, C.tableW)); C.blameW = Math.max(C.su3W + 0.9, K(s, 'blames', 0.8, C.su3W)); return [['tick', C.tableW], ['tick', C.su3W], ['error', C.blameW]]; }),
  cause: S(4, s => { C.utcW = K(s, 'midnight', 0.2); C.nyW = Math.max(C.utcW + 1.0, K(s, 'seven', 0.45, C.utcW)); C.indiaW = 999; return [['tick', C.utcW], ['tick', C.nyW]]; }),
  term: S(5, s => { C.baseW = K(s, 'base', 0.15); C.indiaW = Math.max(C.baseW + 1.2, K(s, 'india', 0.55, C.baseW)); return [['land', C.baseW], ['tick', C.indiaW]]; }),
  senior: S(6, s => { C.rawW = Math.max(s.t0 + 0.8, K(s, 'raw', 0.3)); return [['land', C.rawW]]; }),
  fix: S(7, s => { C.dateW = Math.max(s.t0 + 0.4, K(s, 'calendar', 0.15)); C.momentW = Math.max(C.dateW + 1.2, K(s, 'moment', 0.45, C.dateW)); C.zoneW = Math.max(C.momentW + 0.8, K(s, 'zone', 0.7, C.momentW)); return [['snap', C.dateW], ['tick', C.momentW], ['land', C.zoneW]]; }),
  insider: S(8, s => { C.datumW = K(s, 'datum', 0.2); C.datloW = Math.max(C.datumW + 1.0, K(s, 'own', 0.5, C.datumW)); C.userW = Math.max(C.datloW + 0.8, K(s, 'sees', 0.75, C.datloW)); return [['tick', C.datumW], ['tick', C.datloW], ['land', C.userW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.45); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
