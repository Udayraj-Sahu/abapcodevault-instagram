// CDS & RAP Mastery, Day 2: the new Open SQL syntax (cinematic engine, 11 Dec 2026)
// CREATIVE DIRECTION: "The shared office fridge". The database is a shared office fridge, your program is a laptop on the
// pantry counter. A SELECT statement is built from MAGNETIC WORD TILES on the fridge door. Change by change the old
// statement rebuilds itself into the new spelling: comma magnets click in, "@" name stickers peel onto your own variables
// (in a shared fridge you put your name on your own box), a host-expression tile joins, and INTO slides to the end.
// Art: night pantry, deep bottle-green walls, cream fridge enamel, mustard keyword magnets, tomato variable magnets, mint
// for every NEW piece of syntax. Motion: headline words SLIDE IN SIDEWAYS as magnets and click flat; wrong code LOSES GRIP
// and slides down off the door; stickers PEEL ON from a curled corner; emphasis = the key tile LIFTS toward camera while the
// rest dims; labels = sticky notes held by a round magnet; numbers = a CHANGE n/4 counter magnet that flips.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const WALL = '#0F2A22', WALL2 = '#163A2F', ENAMEL = '#EDE6D6', ENAMEL2 = '#D8CFBC', MUST = '#F2C14E', TOM = '#FF6B5A', MINT = '#2EE6A6', INK = '#18211D', NOTE = '#FFF4B8', RED = '#E5484D', MUTE = '#9FB5AA';
const C = {}, TAU = Math.PI * 2;
const DOOR = { x0: -440, x1: 440, y0: -820, y1: 760 }, COUNTER = { x: -1150, y: 380 };

// ───────── tiles: one id per magnet, text + colour per phase ─────────
const KW = 'kw', FD = 'fd', VR = 'vr', NW = 'nw';
const T = {
  sel: ['SELECT', KW], f1: ['vbeln', FD], c1: [',', NW], f2: ['erdat', FD], c2: [',', NW], f3: ['netwr', FD],
  from: ['FROM', KW], tab: ['vbak', FD], into: ['INTO TABLE', KW], lt: ['lt_orders', VR], where: ['WHERE', KW], k: ['kunnr', FD], eq: ['=', FD], lv: ['lv_kunnr', VR], dot: ['.', FD],
  and: ['AND', KW], f4: ['erdat', FD], ge: ['>=', FD], hx: ['@( sy-datum - 30 )', NW],
};
const PH = [   // rows per phase: 0 old, 1 commas, 2 @, 3 host expression, 4 INTO last
  [['sel', 'f1', 'f2', 'f3'], ['from', 'tab'], ['into', 'lt'], ['where', 'k', 'eq', 'lv', 'dot']],
  [['sel', 'f1', 'c1', 'f2', 'c2', 'f3'], ['from', 'tab'], ['into', 'lt'], ['where', 'k', 'eq', 'lv', 'dot']],
  [['sel', 'f1', 'c1', 'f2', 'c2', 'f3'], ['from', 'tab'], ['into', 'lt'], ['where', 'k', 'eq', 'lv', 'dot']],
  [['sel', 'f1', 'c1', 'f2', 'c2', 'f3'], ['from', 'tab'], ['into', 'lt'], ['where', 'k', 'eq', 'lv'], ['and', 'f4', 'ge', 'hx', 'dot']],
  [['sel', 'f1', 'c1', 'f2', 'c2', 'f3'], ['from', 'tab'], ['where', 'k', 'eq', 'lv'], ['and', 'f4', 'ge', 'hx'], ['into', 'lt', 'dot']],
];
const PX = 32, CW = 19.4, TH = 64, GAP = 12, ROW = 90, X0 = -380, Y0 = -360;
const label = (id, ph) => id === 'lv' ? (ph >= 2 ? '@lv_kunnr' : 'lv_kunnr') : id === 'lt' ? (ph >= 4 ? '@DATA(lt_orders)' : ph >= 2 ? '@lt_orders' : 'lt_orders') : T[id][0];
const tw = s => s.length * CW + 30;
function layout(ph) { const P = {}; PH[ph].forEach((row, r) => { let x = X0; row.forEach(id => { const w = tw(label(id, ph)); P[id] = { x, y: Y0 + r * ROW, w }; x += w + (id === 'c1' || id === 'c2' ? GAP * 0.5 : GAP); }); }); return P; }
const LAY = [0, 1, 2, 3, 4].map(layout);
function tile(g, x, y, w, text, kind, { a = 1, hot = 0, at = 0 } = {}) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; const col = { kw: MUST, fd: ENAMEL, vr: TOM, nw: MINT }[kind];
  const lf = 1 + hot * 0.12; g.translate(x + w / 2, y + TH / 2); g.scale(lf, lf); g.translate(-(x + w / 2), -(y + TH / 2));
  lift(g, 6 + hot * 22, 0.45); g.fillStyle = col; rr(g, x, y, w, TH, 10); g.fill(); flat(g);
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(x + 6, y + 5, w - 12, 5);
  txt(g, text, x + w / 2, y + TH / 2 + 2, PX, { color: INK, fam: 'JBMono', wt: 800, align: 'center' });
  if (at > 0 && at < 1) { const c = 1 - eo(at); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 * c + 10, y); g.lineTo(x, y + 40 * c + 10); g.closePath(); g.fill(); }   // name sticker peeling on (curl)
  g.restore(); }

// ───────── world kit ─────────
function wall(g, cam) { g.fillStyle = WALL; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.2, g2 => { g2.fillStyle = WALL2; for (let i = -10; i < 10; i++) g2.fillRect(i * 260, -1600, 120, 3600);   // tall wall panels
    g2.fillStyle = 'rgba(255,230,170,0.08)'; g2.beginPath(); g2.ellipse(-300, -900, 900, 380, 0, 0, TAU); g2.fill(); }, { dof: 0.3 }); }
function floor(g) { g.fillStyle = '#0A1C17'; g.fillRect(-3000, 900, 6000, 1400); g.fillStyle = 'rgba(255,255,255,0.04)'; for (let x = -3000; x < 3000; x += 140) g.fillRect(x, 900, 4, 1400); }
function fridge(g, t, glow = 0) {
  lift(g, 30, 0.5); g.fillStyle = ENAMEL2; rr(g, DOOR.x0 - 40, DOOR.y0 - 40, DOOR.x1 - DOOR.x0 + 80, DOOR.y1 - DOOR.y0 + 160, 46); g.fill(); flat(g);
  g.fillStyle = ENAMEL; rr(g, DOOR.x0, DOOR.y0, DOOR.x1 - DOOR.x0, 300, 30); g.fill(); rr(g, DOOR.x0, DOOR.y0 + 320, DOOR.x1 - DOOR.x0, DOOR.y1 - DOOR.y0 - 320, 30); g.fill();
  g.fillStyle = '#BDB29C'; rr(g, DOOR.x1 - 40, DOOR.y0 + 60, 18, 180, 9); g.fill(); rr(g, DOOR.x1 - 40, DOOR.y0 + 380, 18, 260, 9); g.fill();
  if (glow > 0) { g.fillStyle = `rgba(200,255,240,${0.35 * glow})`; g.fillRect(DOOR.x1 - 4, DOOR.y0 + 330, 10, DOOR.y1 - DOOR.y0 - 340); }
}
function counter(g, t, glow) { const { x, y } = COUNTER;
  lift(g, 18); g.fillStyle = '#3A2F26'; g.fillRect(x - 380, y, 760, 40); g.fillStyle = '#2A221C'; g.fillRect(x - 360, y + 40, 720, 480); flat(g);
  lift(g, 14); g.fillStyle = '#1C2622'; rr(g, x - 170, y - 230, 340, 214, 12); g.fill(); flat(g); g.fillStyle = '#081210'; rr(g, x - 156, y - 216, 312, 186, 6); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? MUST : `rgba(46,230,166,${0.5 + 0.4 * glow})`; g.fillRect(x - 140 + (i % 3) * 14, y - 200 + i * 28, 70 + (i * 41 % 130), 10); }
  g.fillStyle = '#2C3833'; g.beginPath(); g.moveTo(x - 200, y); g.lineTo(x + 200, y); g.lineTo(x + 170, y - 16); g.lineTo(x - 170, y - 16); g.closePath(); g.fill();
  lift(g, 8); g.fillStyle = TOM; rr(g, x + 230, y - 120, 90, 120, 10); g.fill(); flat(g); g.fillStyle = NOTE; g.fillRect(x + 244, y - 84, 62, 36); txt(g, '@me', x + 275, y - 65, 22, { color: INK, align: 'center', fam: 'JBMono', wt: 900 }); }
// sticky note held by a round magnet: plain meaning big, SAP term small
function note(g, x, y, plain, term, a, col = NOTE) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3);
  g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 18) + 70, dy = (1 - eo(a)) * -40;
  g.translate(x, y + dy); g.rotate(-0.025); lift(g, 12, 0.4); g.fillStyle = col; g.fillRect(-w / 2, 0, w, 124); flat(g);
  g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(-w / 2, 104, w, 20); g.fillStyle = TOM; lift(g, 5, 0.4); g.beginPath(); g.arc(0, 4, 16, 0, TAU); g.fill(); flat(g);
  txt(g, plain, 0, 52, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 94, 25, { color: '#2E6B55', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
// headline: words slide in sideways as magnets and click flat
function slideHead(g, lines, y0, px, k, hl = []) { if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const hh = px * 1.3;
  let n = 0; const total = lines.reduce((s, l) => s + l.split(' ').length, 0);
  lines.forEach((l, li) => { const ws = l.split(' '), wd = ws.map(w => g.measureText(w).width + 34), tot = wd.reduce((a, b) => a + b, 0) + (ws.length - 1) * 10; let x = CX - tot / 2; const y = y0 + li * (hh + 18);
    ws.forEach((w, i) => { const p = clamp(k * (total + 2) * 0.55 - n * 0.55); n++; if (p <= 0) { x += wd[i] + 10; return; }
      const q = back(p, 2.2), xx = lerp(W + 60, x, q), on = hl.includes(w.replace(/[^\w@]/g, '').toLowerCase());
      lift(g, 10, 0.45); g.fillStyle = on ? MINT : ENAMEL; rr(g, xx, y, wd[i], hh, 12); g.fill(); flat(g);
      txt(g, w, xx + 17, y + hh / 2 + 2, px, { color: INK, wt: 900 }); x += wd[i] + 10; }); });
  g.restore(); }
function counterMag(g, n, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); const fl = Math.abs(Math.cos(clamp(a * 2) * Math.PI)); g.translate(900, 470); g.scale(1, Math.max(0.05, a < 0.5 ? fl : 1));
  lift(g, 12, 0.45); g.fillStyle = INK; rr(g, -120, -56, 240, 112, 22); g.fill(); flat(g); txt(g, 'CHANGE', 0, -22, 24, { color: MUTE, align: 'center', wt: 900, ls: 3 }); txt(g, n + ' / 4', 0, 20, 46, { color: MINT, align: 'center', wt: 900 }); g.restore(); }
function codeCard(g, x, y, w, title, lines, k, col) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const h = 90 + lines.length * 52;
  lift(g, 22, 0.5); g.fillStyle = 'rgba(10,24,19,0.97)'; rr(g, x, y, w, h, 22); g.fill(); flat(g); g.fillStyle = col; rr(g, x, y, w, 62, { upperLeft: 22, upperRight: 22 }); g.fill();
  txt(g, title, x + 28, y + 32, 28, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const p = clamp(k * lines.length * 1.2 - i); if (p <= 0) return; const s = l.slice(0, Math.ceil(l.length * p)); let xx = x + 30; g.font = '700 31px JBMono';
    s.split(/(\s+)/).forEach(tk => { const kw = /^(SELECT|FROM|INTO|TABLE|INNER|JOIN|ON|WHERE|AS|AND)$/.test(tk), nw = /[@~,]/.test(tk);
      txt(g, tk, xx, y + 116 + i * 52, 31, { color: kw ? MUST : nw ? MINT : ENAMEL, fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); });
  g.restore(); return h; }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -170, dolly: 0.22 }], [C.s2 - 0.1, { x: 0, y: -180, dolly: 0.3 }, 'lin'], [C.s2 + 1.6, { x: -560, y: -40, dolly: -0.9 }, 'o'], [C.s4 - 0.2, { x: -520, y: -60, dolly: -0.85 }],
    [C.s4 + 0.9, { x: -250, y: -330, dolly: 0.42, rot: -0.02 }, 'io'], [C.s5 - 0.2, { x: 140, y: -320, dolly: 0.48, rot: 0.012 }, 'io'],
    [C.s5 + 0.9, { x: -30, y: -170, dolly: 0.26, rot: 0 }, 'io'], [C.s6 - 0.2, { x: -40, y: -160, dolly: 0.3 }],
    [C.s6 + 1.0, { x: -20, y: -60, dolly: 0.24, rot: 0.01 }, 'io'], [C.s7 - 0.1, { x: -30, y: -50, dolly: 0.27 }],
    [C.s7 + 0.4, { x: -120, y: -140, dolly: 0.3, rot: -0.012 }, 'io'], [C.s7 + 1.9, { x: -20, y: -20, dolly: 0.24, rot: 0.006 }, 'io'],
    [C.joinW + 0.6, { x: 0, y: -200, dolly: -0.2 }, 'io'], [C.s8 - 0.3, { x: 0, y: -210, dolly: -0.15 }],
    [C.s8 + 0.8, { x: -10, y: -190, dolly: 0.08, rot: -0.02 }, 'io'], [C.s9 - 0.3, { x: -10, y: -180, dolly: 0.14, rot: 0.02 }, 'lin'],
    [C.s9 + 1.4, { x: -300, y: -260, dolly: -0.7, rot: 0 }, 'o'], [C.end, { x: -300, y: -280, dolly: -0.78 }]];
  const cam = camAt(keys, t);
  wall(g, cam); keyLight(g, { x: 240, y: 180, r: 1500, warm: 'rgba(255,220,160,0.12)' });
  // phase of the statement and its blend
  const pk = [[C.s4 + 0.25, 1], [C.atW + 0.2, 2], [C.hxW, 3], [C.lastW, 4]]; let ph = 0, mk = 1;
  pk.forEach(([tt, p]) => { if (t >= tt) { ph = p; mk = eio(seg(t, tt, tt + 0.7)); } });
  const A = LAY[Math.max(0, ph - 1)], B = LAY[ph];
  const statementOn = t >= C.s4 && t < C.s8 - 0.05 ? 1 : 0, hookOld = t < C.s4;
  layer(g, cam, 1, g2 => {
    floor(g2); counter(g2, t, seg(t, C.progW, C.progW + 1)); fridge(g2, t, seg(t, C.dbW, C.dbW + 1) * (1 - seg(t, C.s3, C.s3 + 1)));
    if (hookOld || statementOn) {   // the statement magnets on the door
      const P = hookOld ? LAY[0] : null;
      Object.keys(T).forEach(id => { const pa = hookOld ? P[id] : A[id], pb = hookOld ? P[id] : B[id]; if (!pb && !pa) return;
        let a = 1, x, y, w; if (pa && pb) { x = lerp(pa.x, pb.x, mk); y = lerp(pa.y, pb.y, mk); w = lerp(pa.w, pb.w, mk); }
        else if (pb) { const d = back(mk, 2); x = pb.x; y = pb.y - (1 - d) * 120; w = pb.w; a = clamp(mk * 3); } else return;
        const hot = id === 'c1' || id === 'c2' ? seg(t, C.s4 + 0.3, C.s4 + 0.8) * (1 - seg(t, C.s5 - 0.3, C.s5)) : id === 'lv' || id === 'lt' ? seg(t, C.atW, C.atW + 0.5) * (1 - seg(t, C.s6 - 0.3, C.s6)) * (id === 'lt' && ph >= 4 ? 0 : 1)
          : id === 'hx' ? seg(t, C.hxW + 0.3, C.hxW + 0.9) * (1 - seg(t, C.s7 - 0.4, C.s7)) : 0;
        const ph2 = hookOld ? 0 : ph; tile(g2, x, y, w, label(id, ph2), T[id][1] === VR && ph2 >= 2 ? NW : T[id][1], { a, hot, at: (id === 'lv' || id === 'lt') && ph2 >= 2 ? seg(t, C.atW + 0.2, C.atW + 0.9) : 0 }); });
    }
    // trap: a mixed statement on the door, its magnets lose grip and slide off
    if (t >= C.s8 - 0.1 && t < C.s9 + 0.3) { const rows = [['SELECT', KW], ['vbeln,', NW], ['erdat', FD]], rows2 = [['FROM', KW], ['vbak', FD], ['WHERE', KW], ['kunnr', FD], ['=', FD], ['lv_kunnr', VR]];
      const fall = seg(t, C.failW + 0.6, C.failW + 2.0); [rows, rows2].forEach((r, ri) => { let x = X0; r.forEach(([s, kd], i) => { const w = tw(s), fk = ei2(clamp(fall * 1.6 - i * 0.12 - ri * 0.2)); const yy = Y0 + 40 + ri * ROW + fk * 1500, rot = fk * (i % 2 ? 0.6 : -0.5);
        g2.save(); g2.translate(x + w / 2, yy + TH / 2); g2.rotate(rot); tile(g2, -w / 2, -TH / 2, w, s, kd, { hot: s === 'lv_kunnr' ? seg(t, C.failW - 0.2, C.failW + 0.3) * (1 - fall) : 0 }); g2.restore(); x += w + GAP; }); });
      const ring = seg(t, C.failW - 0.2, C.failW + 0.4) * (1 - fall); if (ring > 0) { let x = X0; rows2.slice(0, 5).forEach(([s]) => x += tw(s) + GAP); g2.save(); g2.strokeStyle = RED; g2.lineWidth = 8; g2.globalAlpha = ring; g2.beginPath(); g2.ellipse(x + tw('lv_kunnr') / 2, Y0 + 40 + ROW + TH / 2, tw('lv_kunnr') / 2 + 26, 58, -0.05, 0, TAU * eo(ring)); g2.stroke(); g2.restore(); } }
    // idea: notes on laptop and fridge
    if (t > C.s2 && t < C.s3 + 0.6) { const fo = 1 - seg(t, C.s3, C.s3 + 0.5); g2.save(); g2.globalAlpha = fo; g2.save(); g2.translate(COUNTER.x, COUNTER.y - 600); g2.scale(1.6, 1.6); note(g2, 0, 0, 'Your program', 'ABAP · APP SERVER', seg(t, C.progW - 0.1, C.progW + 0.7)); g2.restore();
      g2.save(); g2.translate(0, -560); g2.scale(1.6, 1.6); note(g2, 0, 0, 'Your data', 'DATABASE', seg(t, C.dbW - 0.1, C.dbW + 0.7), '#DFF8EE'); g2.restore(); g2.restore(); }
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = '#081712'; g2.fillRect(-2600, 1060, 5200, 900); g2.fillStyle = 'rgba(242,193,78,0.10)'; g2.fillRect(-2600, 1050, 5200, 10); }, { dof: 0.6 });
  // ───────── screen-space overlays ─────────
  if (t < C.s2) { slideHead(g, ['Old SELECT', 'vs new SELECT'], 200, 70, 1, ['new']);
      const q = seg(t, C.spotW - 0.1, C.spotW + 0.6); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = MINT; rr(g, CX - 250, 470, 500, 86, 43); g.fill(); txt(g, 'Spot 4 changes', CX, 515, 46, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  else if (t < C.s3) { slideHead(g, ['Open SQL: one language', 'for any database'], 200, 56, seg(t, C.s2 + 0.1, C.s2 + 1.2), ['open', 'sql']);
      const s = seg(t, C.sinceW - 0.1, C.sinceW + 0.6); if (s > 0) { g.save(); g.globalAlpha = s; g.fillStyle = INK; rr(g, CX - 330, 470, 660, 76, 38); g.fill(); txt(g, 'Since 7.40: stricter spelling', CX, 509, 38, { color: MINT, align: 'center', wt: 900 }); g.restore(); } }
  else if (t < C.s4) { slideHead(g, ['A shared', 'office fridge'], 200, 70, seg(t, C.s3 + 0.05, C.s3 + 1.0), ['fridge']); }
  else if (t < C.s5) { slideHead(g, ['Commas between', 'the fields'], 200, 68, seg(t, C.s4 + 0.05, C.s4 + 1.0), ['commas']); counterMag(g, 1, seg(t, C.s4 + 0.2, C.s4 + 0.9)); }
  else if (t < C.s6) { slideHead(g, ['@ marks YOUR', 'variables'], 200, 70, seg(t, C.s5 + 0.05, C.s5 + 1.0), ['@']); counterMag(g, 2, seg(t, C.s5 + 0.2, C.s5 + 0.9));
      note(g, CX, 1250, 'From your program', 'HOST VARIABLE', seg(t, C.hvW - 0.1, C.hvW + 0.7)); }
  else if (t < C.s7) { slideHead(g, ['A calculation', 'inside @( )'], 200, 70, seg(t, C.s6 + 0.05, C.s6 + 1.0), ['@(']); counterMag(g, 3, seg(t, C.s6 + 0.2, C.s6 + 0.9));
      note(g, CX, 1250, 'Today minus 30 days', 'HOST EXPRESSION', seg(t, C.heW - 0.1, C.heW + 0.7)); }
  else if (t < C.s8) {   // INTO last (camera already followed it); then the join card
      if (t < C.joinW - 0.2) { slideHead(g, ['INTO goes', 'last'], 200, 76, seg(t, C.s7 + 0.05, C.s7 + 0.9), ['last']); counterMag(g, 4, seg(t, C.s7 + 0.2, C.s7 + 0.9)); note(g, CX, 1250, 'Declares the table for you', 'INLINE DECLARATION', seg(t, C.inW - 0.1, C.inW + 0.7)); }
      else { g.save(); g.fillStyle = `rgba(6,16,12,${0.7 * seg(t, C.joinW - 0.2, C.joinW + 0.3)})`; g.fillRect(0, 0, W, H); g.restore();
        slideHead(g, ['Two tables?', 'table~field'], 200, 70, seg(t, C.joinW - 0.2, C.joinW + 0.8), ['table~field']);
        codeCard(g, 60, 500, 960, 'NEW OPEN SQL · JOIN', ['SELECT a~vbeln, b~posnr, b~matnr', '  FROM vbak AS a', '  INNER JOIN vbap AS b', '    ON b~vbeln = a~vbeln', '  WHERE a~kunnr = @lv_kunnr', '  INTO TABLE @DATA(lt_items).'], seg(t, C.joinW, C.joinW + 2.6), MINT); } }
  else if (t < C.s9) { slideHead(g, ['Mix old and new?', "Won't compile."], 200, 64, seg(t, C.s8 + 0.05, C.s8 + 1.0), ["won't", 'compile.']);
      const r = seg(t, C.ruleW - 0.1, C.ruleW + 0.6); if (r > 0) { g.save(); g.globalAlpha = r; g.fillStyle = INK; rr(g, 70, 1260, 940, 150, 26); g.fill(); txt(g, 'One comma or one @ =', CX, 1310, 40, { color: ENAMEL, align: 'center', wt: 900 }); txt(g, 'the whole statement goes new', CX, 1364, 40, { color: MINT, align: 'center', wt: 900 }); g.restore(); } }
  else { slideHead(g, ['New Open SQL', 'in 4 magnets'], 200, 66, seg(t, C.s9 + 0.05, C.s9 + 0.9), ['new']);
      const R = [[', ', 'Commas between fields'], ['@', 'On your own variables'], ['@( )', 'Calculations inline'], ['INTO', 'Goes last, with DATA( )']];
      R.forEach(([a, b], i) => { const k = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5); if (k <= 0) return; const x = lerp(W + 40, 110, back(k, 1.8)), y = 520 + i * 150;
        g.save(); lift(g, 12, 0.45); g.fillStyle = MINT; rr(g, x, y, 170, 110, 18); g.fill(); g.fillStyle = ENAMEL; rr(g, x + 186, y, 680, 110, 18); g.fill(); flat(g);
        txt(g, a, x + 85, y + 57, 46, { color: INK, align: 'center', fam: 'JBMono', wt: 900 }); txt(g, b, x + 216, y + 57, 42, { color: INK, wt: 900 }); g.restore(); });
      const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = MUST; g.font = '800 34px InterTight'; const s = 'How many did you spot? Comment it'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1150, w, 72, 36); g.fill(); txt(g, s, CX, 1187, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); }
      const nx = seg(t, C.nextW - 0.1, C.nextW + 0.5); if (nx > 0) { g.save(); g.globalAlpha = nx; g.fillStyle = 'rgba(46,230,166,0.95)'; rr(g, 90, 1250, 900, 66, 33); g.fill(); txt(g, 'DAY 3 · TOMORROW 10 AM · SQL EXPRESSIONS', CX, 1284, 30, { color: INK, align: 'center', wt: 900, ls: 1 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
function ei2(x) { return x * x; }
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.spotW = K(s, 'spot', 0.45); return [['pop', s.t0 + 0.25], ['pop', C.spotW]]; }),
  idea: S(2, s => { C.progW = K(s, 'program', 0.3); C.dbW = K(s, 'database', 0.45, C.progW); C.sinceW = Math.max(C.dbW + 0.8, K(s, 'since', 0.7, C.dbW)); return [['tick', C.progW + 0.2], ['tick', C.dbW + 0.2], ['pop', C.sinceW]]; }),
  fridge: S(3, s => { C.nameW = K(s, 'name', 0.6); return [['pop', s.t0 + 0.3]]; }),
  comma: S(4, s => [['land', s.t0 + 0.6], ['land', s.t0 + 0.8]]),
  at: S(5, s => { C.atW = K(s, 'sign', 0.3); C.hvW = Math.max(C.atW + 1.2, K(s, 'host', 0.85, C.atW)); return [['tick', C.atW + 0.3], ['tick', C.atW + 0.5], ['pop', C.hvW]]; }),
  expr: S(6, s => { C.hxW = K(s, 'minus', 0.35); C.heW = Math.max(C.hxW + 1.2, K(s, 'expression', 0.85, C.hxW)); return [['land', C.hxW + 0.5], ['pop', C.heW]]; }),
  into: S(7, s => { C.lastW = Math.max(s.t0 + 0.1, K(s, 'end', 0.25) - 0.4); C.inW = K(s, 'inline', 0.5, C.lastW); C.joinW = Math.max(C.inW + 1.4, K(s, 'joining', 0.62, C.inW)); return [['land', C.lastW + 0.6], ['pop', C.inW], ['pop', C.joinW]]; }),
  trap: S(8, s => { C.failW = K(s, 'compile', 0.35); C.ruleW = Math.max(C.failW + 1.8, K(s, 'one', 0.65, C.failW + 0.5)); return [['pop', s.t0 + 0.3], ['error', C.failW + 0.1], ['pop', C.ruleW]]; }),
  recap: S(9, s => { C.rc = seqCues(s, ['commas', 'at', 'calculations', 'into'], 0.05, 0.45); C.ask = K(s, 'how', 0.55, C.rc[3]); C.nextW = K(s, 'tomorrow', 0.8, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.nextW]]; }),
};
