// Interview #30: transparent vs pooled vs cluster tables (cinematic engine, 29 Dec 2026)
// CREATIVE DIRECTION: "The steel kitchen shelf". How SAP keeps a table in the database = how a kitchen stores food:
// transparent = its own labelled jar (one SAP table = one DB table), pooled = one pinch in a shared masala dabba (many
// small tables in one table pool), cluster = a stacked tiffin carrier (related tables packed together per key, BSEG in
// RFBLG). Places along one steel kitchen shelf: JARS -> MASALA DABBA -> TIFFIN -> the S/4HANA shelf where all become jars.
// Motion: headline = letters POURED like grains from a spoon, filling each word bottom-up; wrong = the fresher's card is
// GRATED away into shreds; entrance = steel lids SPIN and screw on; emphasis = a STEAM puff rises around the key word;
// labels = MASKING-TAPE strips with marker writing; numbers = a kitchen WEIGHING-SCALE readout.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, ei, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const PLUM = '#1E1024', PLUM2 = '#2E1836', TILE = '#3A2442', STEEL = '#C5CBD3', STEEL2 = '#8E97A3', TAPE = '#EFE3B8', INK = '#17121A', PINK = '#FF5FA2', CHILLI = '#E0402A', HALDI = '#F2B705', ELAI = '#7FB56A', WHITE = '#F7F3F8', GRN = '#43D18A';
const C = {}, TAU = Math.PI * 2;
const FL = 420, JARS = 0, ROOM = -1350, DABBA = 1550, TIFFIN = 3050, S4 = 4550;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'kit';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function world(g) {
  g.fillStyle = PLUM2; g.fillRect(-3400, -2600, 10600, FL + 2600);
  for (let x = -3400; x < 7200; x += 160) for (let y = -2600; y < FL; y += 160) { g.fillStyle = (x / 160 + y / 160) % 2 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.06)'; g.fillRect(x, y, 156, 156); }   // wall tiles
  [-620, FL].forEach(y => { g.fillStyle = STEEL2; g.fillRect(-3400, y, 10600, 22); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-3400, y, 10600, 4); });   // steel shelves
  g.fillStyle = '#140A18'; g.fillRect(-3400, FL + 22, 10600, 1500);
}
function tapeLabel(g, x, y, plain, term, a, rot = -0.03) {   // masking-tape strip with marker writing
  if (a <= 0) return; g.save(); const k = eo(clamp(a * 1.5)); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 3);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 90;
  g.save(); g.beginPath(); g.rect(-w / 2, -60, w * k, 120); g.clip(); lift(g, 6, 0.3); g.fillStyle = TAPE; g.beginPath(); g.moveTo(-w / 2, -52);
  for (let i = 0; i <= 8; i++) g.lineTo(-w / 2 + (w * i) / 8, -52 + (i % 2) * 6); for (let i = 8; i >= 0; i--) g.lineTo(-w / 2 + (w * i) / 8, 52 - (i % 2) * 6); g.closePath(); g.fill(); flat(g);
  txt(g, plain, 0, -12, 34, { color: INK, align: 'center', wt: 900, fam: 'InterTight' }); txt(g, term, 0, 26, 22, { color: '#7A1240', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); g.restore();
}
function pour(g, lines, y0, size, t, t0, hot = []) {   // letters filled bottom-up like poured grains, a spoon above
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.25;
  lines.forEach((l, i) => { const w = g.measureText(l).width, lx = CX - w / 2, base = y0 + lh * (i + 0.5), k = eio(seg(t, t0 + i * 0.45, t0 + i * 0.45 + 0.7));
    if (k <= 0) return; g.save(); g.globalAlpha = 0.18; txt(g, l, lx, base, size, { color: WHITE, wt: 900 }); g.restore();
    g.save(); g.beginPath(); g.rect(lx - 10, base + size * 0.5 - size * 1.05 * k, w + 20, size * 1.1); g.clip(); let x = lx;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, base, size, { color: on ? PINK : WHITE, wt: 900 }); x += g.measureText(wd + ' ').width; }); g.restore();
    if (k < 1) { const sx = lx + w * ((t * 1.4) % 1); g.save(); g.fillStyle = STEEL; g.beginPath(); g.ellipse(sx, base - size, 34, 14, -0.3, 0, TAU); g.fill(); g.fillRect(sx + 20, base - size - 10, 90, 8);
      for (let j = 0; j < 6; j++) { g.fillStyle = HALDI; g.beginPath(); g.arc(sx - 6 + (j % 3) * 6, base - size + 20 + ((t * 600 + j * 23) % (size * 0.9)), 3, 0, TAU); g.fill(); } g.restore(); } });
  g.restore();
}
function jar(g, x, y, name, fill, a, lid = 1, hot = 0) {   // glass jar, the steel lid spins on
  if (a <= 0) return; g.save(); g.translate(x, y); g.globalAlpha = clamp(a * 3); const k = eo(clamp(a));
  lift(g, 10, 0.35); g.fillStyle = 'rgba(220,230,240,0.18)'; rr(g, -110, -260, 220, 260, 26); g.fill(); flat(g); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.stroke();
  g.fillStyle = fill; rr(g, -96, -190, 192, 180, 18); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-80, -240, 16, 210);
  const lk = eo(seg(a, 0.4, 1)) * lid; g.save(); g.translate(0, -270 - (1 - lk) * 120); g.rotate((1 - lk) * 6); g.fillStyle = STEEL; rr(g, -116, -20, 232, 40, 10); g.fill(); g.fillStyle = STEEL2; g.fillRect(-116, 4, 232, 6); g.restore();
  g.fillStyle = hot ? PINK : TAPE; rr(g, -92, -120, 184, 60, 6); g.fill(); txt(g, name, 0, -90, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
}
function dabba(g, x, y, t) {   // round masala dabba: seven small katoris inside one box = table pool
  g.save(); g.translate(x, y); const open = eo(at(C.poolW, 0.8)(t));
  lift(g, 16, 0.5); g.fillStyle = STEEL; g.beginPath(); g.arc(0, 0, 330, 0, TAU); g.fill(); flat(g); g.fillStyle = STEEL2; g.beginPath(); g.arc(0, 0, 300, 0, TAU); g.fill();
  const sp = [['A004', HALDI], ['A005', CHILLI], ['A017', ELAI], ['A018', '#8B4A2B'], ['A304', '#F0E1C0'], ['A305', '#C9442E'], ['A006', '#5B3A1E']];
  sp.forEach(([n, c], i) => { const a = i === 6 ? 0 : (i * TAU) / 6, r = i === 6 ? 0 : 190, xx = Math.cos(a) * r, yy = Math.sin(a) * r, ap = at(C.poolW + 0.3 + i * 0.15, 0.4)(t);
    g.fillStyle = '#E7EBF0'; g.beginPath(); g.arc(xx, yy, 92, 0, TAU); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(xx, yy, 76, 0, TAU); g.fill();
    if (ap > 0) { g.save(); g.globalAlpha = clamp(ap * 2); g.fillStyle = 'rgba(23,18,26,0.78)'; rr(g, xx - 74, yy - 22, 148, 44, 10); g.fill(); txt(g, n, xx, yy, 26, { color: WHITE, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); } });
  if (open < 1) { g.save(); g.globalAlpha = 1 - open; g.translate(open * 420, -open * 200); g.rotate(open * 0.8); g.fillStyle = STEEL; g.beginPath(); g.arc(0, 0, 330, 0, TAU); g.fill(); g.fillStyle = STEEL2; g.beginPath(); g.arc(0, 0, 40, 0, TAU); g.fill(); g.restore(); }
  g.restore();
  txt(g, 'POOL KAPOL  ·  ONE DB TABLE', x, y + 400, 30, { color: HALDI, align: 'center', wt: 900, ls: 2 });
}
function tiffin(g, x, y, t) {   // stacked tiffin carrier: one key, related tables packed into one box (cluster RFBLG)
  g.save(); const st = at(C.clW, 1.2)(t), comp = at(C.zipW, 0.6)(t);
  const tiers = [['BSEG', 'line items'], ['BSEC', 'one-time data'], ['BSED', 'bill of exchange']];
  txt(g, 'RFBLG  ·  ONE BOX PER DOCUMENT', x, y - 990, 34, { color: HALDI, align: 'center', wt: 900, ls: 2 });
  g.strokeStyle = STEEL; g.lineWidth = 14; g.beginPath(); g.moveTo(x - 220, y - 40); g.lineTo(x - 220, y - 700); g.arc(x, y - 700, 220, Math.PI, 0); g.lineTo(x + 220, y - 40); g.stroke();
  tiers.forEach(([n, d], i) => { const a = clamp((st - i * 0.25) * 2.2); if (a <= 0) return; const yy = y - 120 - i * 190 - (1 - eo(a)) * 300 - comp * i * 30;
    g.save(); g.globalAlpha = clamp(a * 2); lift(g, 10, 0.4); g.fillStyle = STEEL; rr(g, x - 200, yy - 85, 400, 170, 24); g.fill(); flat(g); g.fillStyle = STEEL2; g.fillRect(x - 200, yy + 50, 400, 10);
    txt(g, n, x, yy - 20, 44, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, d, x, yy + 26, 24, { color: '#3A3F48', align: 'center', wt: 800 }); g.restore(); });
  if (st > 0.8) { g.save(); g.globalAlpha = clamp((st - 0.8) * 4); g.fillStyle = PINK; rr(g, x + 240, y - 520, 300, 190, 30); g.fill(); txt(g, 'ONE KEY', x + 390, y - 470, 30, { color: INK, align: 'center', wt: 900 }); txt(g, 'BUKRS BELNR', x + 390, y - 420, 30, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'GJAHR', x + 390, y - 375, 30, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
  if (comp > 0) { g.save(); g.globalAlpha = comp; txt(g, 'packed + compressed (VARDATA)', x, y + 60, 28, { color: WHITE, align: 'center', wt: 900 }); g.restore(); }
  g.restore();
}
function steam(g, x, y, w, k) {   // steam puff rising around the key word
  if (k <= 0 || k >= 1) return; g.save(); for (let i = 0; i < 7; i++) { const p = (k + i / 7) % 1, xx = x - w / 2 + (i / 6) * w + Math.sin(p * 8 + i) * 16, yy = y - p * 140;
    g.globalAlpha = (1 - p) * 0.45 * Math.sin(k * Math.PI); g.fillStyle = WHITE; g.beginPath(); g.arc(xx, yy, 18 + p * 30, 0, TAU); g.fill(); } g.restore();
}
function grate(g, k, y, s) {   // wrong answer card slides into a steel grater: the part past the edge is gone, shreds fall
  if (k <= 0 || k >= 1) return; g.save(); const gx = CX + 300, slide = eio(clamp(k / 0.85)) * 640;
  g.save(); g.beginPath(); g.rect(0, y - 100, gx - 30, 200); g.clip(); g.translate(slide, 0); lift(g, 10, 0.4); g.fillStyle = TAPE; rr(g, CX - 620, y - 70, 540, 140, 12); g.fill(); flat(g);
  txt(g, s, CX - 350, y, 32, { color: INK, align: 'center', wt: 900 }); g.restore();
  g.fillStyle = STEEL; rr(g, gx - 40, y - 260, 80, 520, 14); g.fill(); for (let i = 0; i < 10; i++) { g.fillStyle = STEEL2; g.fillRect(gx - 26, y - 230 + i * 50, 52, 10); }
  if (k > 0.12) for (let i = 0; i < 26; i++) { const p = (k * 2.2 + i / 26) % 1; g.fillStyle = i % 2 ? TAPE : '#D9CC9A'; g.save(); g.translate(gx + 50 + (i * 13) % 120, y - 60 + p * 420); g.rotate(i); g.fillRect(-3, -13, 6, 26); g.restore(); }
  g.restore();
}
function vs(g, y, a, L, R) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[L, CHILLI, -1], [R, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(30,16,36,0.95)'; rr(g, x - 238, y - 80, 476, 160, 18); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 30 + i * 52, i ? 28 : 34, { color: i ? WHITE : col, align: 'center', wt: 900 })); }); g.restore(); }
function scale(g, x, y, n, k, label) {   // kitchen weighing-scale readout
  g.save(); lift(g, 10, 0.4); g.fillStyle = STEEL; rr(g, x - 220, y - 80, 440, 160, 26); g.fill(); flat(g); g.fillStyle = '#0E1A14'; rr(g, x - 180, y - 50, 360, 100, 12); g.fill();
  txt(g, String(Math.round(n * eo(clamp(k)))), x + 150, y + 2, 64, { color: GRN, align: 'right', wt: 900, fam: 'JBMono' }); txt(g, label, x, y + 110, 26, { color: HALDI, align: 'center', wt: 900 }); g.restore();
}
function bonusCard(g, t) {
  const k = at(C.s8, 0.6)(t); if (k <= 0) return; g.save(); g.fillStyle = 'rgba(30,16,36,' + (0.88 * clamp(k * 2)) + ')'; g.fillRect(0, 0, W, H); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4);
  g.translate(CX, 820); g.scale(s, s); g.translate(-CX, -820);
  lift(g, 20, 0.5); g.fillStyle = PINK; rr(g, 50, 470, 980, 700, 26); g.fill(); flat(g); g.fillStyle = PLUM; rr(g, 66, 486, 948, 668, 20); g.fill();
  txt(g, 'S/4HANA BONUS', CX, 545, 32, { color: PINK, align: 'center', wt: 900, ls: 4 });
  txt(g, 'Pools and clusters become', CX, 620, 44, { color: WHITE, align: 'center', wt: 900 }); txt(g, 'transparent tables', CX, 676, 44, { color: GRN, align: 'center', wt: 900 });
  const a = at(C.bsegW, 0.6)(t); ['BSEG', 'CDPOS', 'A004'].forEach((n, i) => jar(g, 280 + i * 260, 1000, n, [ELAI, HALDI, CHILLI][i], clamp(a * 1.4 - i * 0.2)));
  txt(g, '"BSEG can\u2019t be joined" = an ECC answer', CX, 1090, 28, { color: TAPE, align: 'center', wt: 800 });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: JARS, y: -60, dolly: -0.12, rot: 0 }], [C.s2, { x: JARS, y: -60, dolly: -0.18 }, 'o'], [C.s3 - 0.2, { x: JARS + 20, y: -60, dolly: -0.2 }, 'lin'],
    [C.s3 + 0.8, { x: ROOM, y: 40, dolly: -0.28, rot: 0.012 }, 'io'], [C.s4 - 0.2, { x: ROOM + 30, y: 40, dolly: -0.24 }, 'lin'],
    [C.s4 + 0.9, { x: JARS, y: -120, dolly: -0.1, rot: 0 }, 'io'], [C.s5 - 0.2, { x: JARS + 40, y: -120, dolly: -0.06 }, 'lin'],
    [C.s5 + 1.1, { x: DABBA, y: -80, dolly: -0.22, rot: -0.01 }, 'o'], [C.s6 - 0.2, { x: DABBA, y: -80, dolly: -0.16 }, 'lin'],
    [C.s6 + 1.1, { x: TIFFIN, y: -320, dolly: -0.3, rot: 0.008 }, 'io'], [C.s7 - 0.2, { x: TIFFIN, y: -320, dolly: -0.24 }, 'lin'],
    [C.s7 + 0.9, { x: S4, y: -160, dolly: -0.18, rot: 0 }, 'i'], [C.s8 - 0.2, { x: S4, y: -160, dolly: -0.14 }, 'lin'],
    [C.s9 + 0.2, { x: S4 - 200, y: -120, dolly: -0.3 }, 'io'], [C.end, { x: 1800, y: -200, dolly: -1.0, rot: -0.006 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = PLUM; g.fillRect(0, 0, W, H); keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,214,170,0.10)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#160B1B'; g2.fillRect(-6000, -3600, 15000, 4600); for (let x = -6000; x < 9000; x += 700) { g2.fillStyle = 'rgba(197,203,211,0.08)'; g2.beginPath(); g2.arc(x, -1500, 90, 0, TAU); g2.fill(); g2.fillRect(x - 6, -2400, 12, 900); } }, { dof: 0.4 });   // hanging ladles far back
  layer(g, cam, 1, g2 => { world(g2);
    // JARS: transparent tables
    [['VBAK', HALDI], ['MARA', CHILLI], ['KNA1', ELAI]].forEach(([n, c], i) => jar(g2, JARS - 300 + i * 300, FL, n, c, t < C.s4 + 0.5 ? 1 : at(C.trW + i * 0.25, 0.8)(t), 1, t > C.oneW && i === 0));
    txt(g2, 'ONE SAP TABLE = ONE DB TABLE', JARS, FL - 360, 30, { color: HALDI, align: 'center', wt: 900, ls: 2 });
    // ROOM: interviewer + fresher at the kitchen table
    g2.fillStyle = '#5A3A2A'; rr(g2, ROOM - 600, FL - 150, 1200, 40, 12); g2.fill();
    if (t < C.s5) { actor(g2, ROOM - 330, FL - 120, 1.2, t, 'boss', SEED() + 'int', { pose: t < C.s3 + 0.5 ? 'point' : 'cross', mood: t > C.wrW ? 'smug' : 'neutral', look: 1, talk: t < C.s2 + 0.2 });
      actor(g2, ROOM + 320, FL - 120, 1.2, t, 'intern', SEED(), { pose: t < C.wrW ? 'shrug' : 'facepalm', mood: t < C.wrW ? 'happy' : 'sweat', look: -1, talk: t > C.s3 && t < C.s3 + 1.5 }); }
    dabba(g2, DABBA, -100, t); tiffin(g2, TIFFIN, FL, t);
    // S/4 shelf: everything is a jar
    txt(g2, 'S/4HANA SHELF', S4, -760, 34, { color: GRN, align: 'center', wt: 900, ls: 3 });
    [['BSEG', ELAI], ['A004', HALDI], ['CDPOS', CHILLI]].forEach(([n, c], i) => jar(g2, S4 - 320 + i * 320, FL, n, c, at(C.s8 + 0.2 + i * 0.2, 0.8)(t)));
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(142,151,163,0.6)'; for (let x = -3400; x < 7200; x += 800) { g2.beginPath(); g2.ellipse(x, 1200, 220, 70, 0, 0, TAU); g2.fill(); g2.fillStyle = 'rgba(224,64,42,0.4)'; g2.beginPath(); g2.arc(x + 380, 1160, 60, 0, TAU); g2.fill(); g2.fillStyle = 'rgba(142,151,163,0.6)'; } }, { dof: 0.8 });   // steel thalis + tomatoes, blurred
  // ───── screen layer ─────
  if (t < C.s2) pour(g, ['Transparent, pooled,', 'cluster tables?'], 330, 70, t, -0.8, ['pooled', 'cluster']);
  else if (t < C.s3) pour(g, ['The end: the S/4HANA', 'line that sounds senior'], 330, 62, t, C.s2, ['senior']);
  else if (t < C.s4) { pour(g, ['\u201CTransparent = you', 'can see the data\u201D?'], 330, 64, t, C.s3, ['see']); grate(g, seg(t, C.wrW, C.wrW + 1.6), 1240, 'You can see its data'); }
  else if (t < C.s5) { pour(g, ['Its own jar'], 330, 80, t, C.s4, ['own']); tapeLabel(g, CX, 860, 'Same name, same fields', 'transparent table', at(C.oneW)(t)); }
  else if (t < C.s6) { pour(g, ['A pinch in a', 'shared box'], 320, 74, t, C.s5, ['shared']); tapeLabel(g, CX, 1420, 'Many small tables, one DB table', 'pooled table · table pool', at(C.poolT - 0.1)(t), 0.02); }
  else if (t < C.s7) { pour(g, ['One tiffin', 'per document'], 300, 74, t, C.s6, ['tiffin']); steam(g, CX, 1200, 500, seg(t, C.joinW - 0.2, C.joinW + 1.4));
    vs(g, 1330, at(C.joinW, 0.6)(t), ['ECC: cluster', 'no JOIN on BSEG'], ['transparent', 'JOIN works']); }
  else if (t < C.s8) { pour(g, ['How many tables', 'live in each?'], 300, 70, t, C.s7, ['each']); [['transparent', 1, 0], ['pool', 7, 1], ['cluster', 3, 2]].forEach(([l, n, i]) => scale(g, CX, 760 + i * 260, n, at(C.s7 + 0.4 + i * 0.6, 0.8)(t), l + ' \u2192 one DB table')); }
  else if (t < C.s9) bonusCard(g, t);
  else { pour(g, ['Own jar, shared box,', 'tiffin carrier'], 320, 66, t, C.s9, ['tiffin']);
    tapeLabel(g, CX, 1040, 'Which cluster held BSEG in ECC?', 'comment it', at(C.cmW - 0.1)(t));
    followChip(g, 1230, 'Question 30 of 100 · follow for #31', at(C.flW - 0.1)(t), { bg: PINK, fg: INK, icon: INK }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #30', { bg: 'rgba(30,16,36,0.85)', fg: WHITE, dot: PINK });
  bonusPill(g, t, C.s2, C.s8, 'S/4HANA BONUS', { bg: PINK, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  tease: S(2, s => [['pop', s.t0 + 0.1]]),
  ask: S(3, s => { C.wrW = Math.max(s.t0 + 0.4, K(s, 'wrong', 0.35)); return [['pop', s.t0 + 0.2], ['error', C.wrW + 0.4], ['tick', K(s, 'kitchen', 0.9)]]; }),
  transparent: S(4, s => { C.trW = s.t0 + 0.2; C.oneW = Math.max(s.t0 + 1.0, K(s, 'one', 0.45)); return [['land', C.oneW], ['tick', K(s, 'most', 0.8, C.oneW)]]; }),
  pooled: S(5, s => { C.poolW = Math.max(s.t0 + 0.6, K(s, 'shared', 0.3)); C.poolT = Math.max(C.poolW + 1.2, K(s, 'pool', 0.85, C.poolW)); return [['land', C.poolW], ['tick', C.poolT]]; }),
  cluster: S(6, s => { C.clW = Math.max(s.t0 + 0.6, K(s, 'tiffin', 0.2)); C.zipW = Math.max(C.clW + 1.4, K(s, 'compressed', 0.45, C.clW)); C.joinW = Math.max(C.zipW + 1.0, K(s, 'join', 0.88, C.zipW)); return [['land', C.clW], ['tick', C.zipW], ['error', C.joinW]]; }),
  count: S(7, s => [['tick', s.t0 + 0.4], ['tick', s.t0 + 1.0], ['tick', s.t0 + 1.6]]),
  bonus: S(8, s => { C.bsegW = Math.max(s.t0 + 1.2, K(s, 'bseg', 0.55)); return [['land', s.t0 + 0.1], ['snap', C.bsegW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'which', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
