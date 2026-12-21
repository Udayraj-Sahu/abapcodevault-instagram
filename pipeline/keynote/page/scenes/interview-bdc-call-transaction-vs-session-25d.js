// Interview: BDC call transaction vs session method (cinematic engine, 22 Dec 2026)
// CREATIVE DIRECTION: "The post office". One long graphite post-office hall the camera walks through. The analogy runs
// start to end: a thousand forms to hand in. CALL TRANSACTION = the COUNTER: the clerk enters each form now and you see
// the result at once, but nobody keeps a note of the failed ones. SESSION METHOD = the DROP BOX: forms are entered later
// in SM35, slower, but every rejected form waits in a log tray to be fixed and processed again.
// Places: interview desk (hook + wrong answer) -> recorder booth (term: BDC = your program types into SAP screens for
// you; recorded once in SHDB; the BDCDATA rows) -> counter window (call transaction) -> red pillar box + SM35 sorting
// room (session method + log tray) -> code desk (CALL TRANSACTION ... MODE 'N' MESSAGES INTO / BDC_OPEN_GROUP, BDC_INSERT,
// BDC_CLOSE_GROUP) -> pull-back over the hall (the hire line as a two-column card).
// Motion: headline = each line slides out of an opening ENVELOPE (the flap folds open first); wrong = the fresher's answer
// card is folded into a PAPER PLANE and flies off out of frame; entrance = forms SLIDE through a mail slot and drop;
// emphasis = wavy POSTAL CANCELLATION lines sweep behind the token; labels = PARCEL LABELS tied with string; numbers = a
// red-LED "NOW SERVING" token display counting up.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const GR = '#15181C', GR2 = '#22272E', LIME = '#B7F34A', POST = '#D8322E', KRAFT = '#C9A26B', CRM = '#F3EEE3', INK = '#16191D', GRN = '#3FD58A', RED = '#FF5A5F', BLUE = '#7CB8FF';
const C = {}, TAU = Math.PI * 2;
const FL = 330, DESK = -1550, REC = 0, CNT = 1550, BOX = 3050, CODE = 4550;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'po';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function hall(g) {
  g.fillStyle = GR2; g.fillRect(-3600, -2600, 11000, FL + 2600);
  g.fillStyle = 'rgba(183,243,74,0.05)'; g.fillRect(-3600, -260, 11000, 14);   // dado rail
  g.fillStyle = 'rgba(255,255,255,0.025)'; for (let x = -3600; x < 7400; x += 90) g.fillRect(x, -250, 45, FL + 250);   // wainscot panels
  g.fillStyle = '#0E1013'; g.fillRect(-3600, FL, 11000, 1400); g.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = -3600; x < 7400; x += 200) { g.fillRect(x, FL, 4, 1400); }
}
function cancel(g, x, y, w, k) {   // wavy postal cancellation lines sweep behind a token
  if (k <= 0) return; g.save(); g.strokeStyle = 'rgba(183,243,74,0.55)'; g.lineWidth = 4; const L = w * clamp(k);
  for (let j = 0; j < 4; j++) { g.beginPath(); for (let i = 0; i <= L; i += 8) { const yy = y - 18 + j * 12 + Math.sin(i / 14) * 5; i ? g.lineTo(x + i, yy) : g.moveTo(x + i, yy); } g.stroke(); } g.restore();
}
function plabel(g, x, y, plain, term, a, rot = 0, bg = KRAFT) {   // parcel label tied with string
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 2.5); g.scale(lerp(0.8, 1, back(clamp(a), 1.4)), lerp(0.8, 1, back(clamp(a), 1.4)));
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 80;
  g.strokeStyle = '#E8DCC0'; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2 - 60, -70); g.quadraticCurveTo(-w / 2 - 10, -40, -w / 2 + 24, -24); g.stroke();
  lift(g, 8, 0.45); g.fillStyle = bg; rr(g, -w / 2, -52, w, 104, 6); g.fill(); flat(g); g.fillStyle = CRM; rr(g, -w / 2 + 12, -40, w - 24, 80, 4); g.fill();
  g.fillStyle = GR2; g.beginPath(); g.arc(-w / 2 + 24, -24, 6, 0, TAU); g.fill();
  txt(g, plain, 6, -10, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 6, 24, 22, { color: '#3B6A10', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function form(g, x, y, s, col = CRM, a = 1, rot = 0, mark = '') { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 3); lift(g, 6, 0.35); g.fillStyle = col; rr(g, -70, -90, 140, 180, 6); g.fill(); flat(g);
  g.fillStyle = 'rgba(22,25,29,0.25)'; for (let i = 0; i < 5; i++) g.fillRect(-50, -60 + i * 26, 100 - (i % 2) * 30, 6); if (s) txt(g, s, 0, 70, 20, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  if (mark === 'ok') { g.strokeStyle = '#2E8B47'; g.lineWidth = 10; g.beginPath(); g.moveTo(-34, 4); g.lineTo(-8, 30); g.lineTo(40, -26); g.stroke(); }
  if (mark === 'x') { g.strokeStyle = POST; g.lineWidth = 10; g.beginPath(); g.moveTo(-30, -24); g.lineTo(30, 36); g.moveTo(30, -24); g.lineTo(-30, 36); g.stroke(); } g.restore(); }
function led(g, x, y, label, n, col = RED) { lift(g, 10, 0.4); g.fillStyle = '#0B0C0E'; rr(g, x - 230, y - 70, 460, 140, 12); g.fill(); flat(g); txt(g, label, x, y - 38, 22, { color: 'rgba(243,238,227,0.7)', align: 'center', wt: 900, ls: 3 });
  g.save(); g.shadowColor = col; g.shadowBlur = 14; txt(g, String(n).padStart(4, '0'), x, y + 18, 60, { color: col, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function deskPlace(g, t) {   // interview desk + the fresher's answer card that becomes a paper plane
  const x = DESK; g.fillStyle = '#3A2E26'; rr(g, x - 460, 60, 920, 270, 14); g.fill(); g.fillStyle = '#4A3C32'; g.fillRect(x - 460, 60, 920, 26);
  const fold = at(C.planeW, 0.6)(t), fly = at(C.planeW + 0.6, 1.1)(t);
  if (t > C.wrongW && fly < 1) { const a = at(C.wrongW, 0.4)(t); g.save(); g.globalAlpha = a; g.translate(x + 80 + fly * 1400, -330 - fly * 700); g.rotate(-fly * 0.6);
    if (fold < 0.5) { const sx = lerp(1, 0.2, fold * 2); g.scale(sx, 1); lift(g, 12, 0.4); g.fillStyle = '#FFE1E1'; rr(g, -330, -90, 660, 180, 12); g.fill(); flat(g);
      txt(g, '"Same thing.', 0, -28, 40, { color: '#9A1E2A', align: 'center', wt: 900 }); txt(g, 'Session is just slower."', 0, 28, 40, { color: '#9A1E2A', align: 'center', wt: 900 }); }
    else { lift(g, 10, 0.4); g.fillStyle = '#FFE1E1'; g.beginPath(); g.moveTo(140, 0); g.lineTo(-120, -70); g.lineTo(-70, 0); g.lineTo(-120, 70); g.closePath(); g.fill(); flat(g); g.strokeStyle = 'rgba(154,30,42,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(140, 0); g.lineTo(-70, 0); g.stroke(); }
    g.restore(); }
  if (t < C.s3) plabel(g, x, -620, 'Interview question', 'BDC: call transaction vs session', 1, -0.01, '#9DB86A');
}
const BDC = [['SAPLMGMM', '0060', 'X', '', ''], ['', '', '', 'RMMG1-MATNR', 'ZPEN-01'], ['', '', '', 'RMMG1-MBRSH', 'M'], ['', '', '', 'BDC_OKCODE', '/00']];
function recorder(g, t) {   // BDC = the program types into screens for you; recorded once in SHDB
  const x = REC, k = at(C.bdcW, 0.4)(t), rows = t > C.shdbW ? clamp((t - C.shdbW) / 1.6) * 4 : 0;
  lift(g, 18, 0.45); g.fillStyle = '#DDE2E8'; rr(g, x - 470, -830, 940, 420, 12); g.fill(); flat(g); g.fillStyle = '#2B4A6B'; rr(g, x - 470, -830, 940, 60, { upperLeft: 12, upperRight: 12 }); g.fill();
  txt(g, 'MM01  ·  Create Material', x - 440, -800, 26, { color: '#FFFFFF', wt: 900 });
  [['Material', 'ZPEN-01', -700], ['Industry sector', 'M', -620], ['Material type', 'FERT', -540]].forEach(([lab, v, yy], i) => { txt(g, lab, x - 430, yy, 28, { color: INK, wt: 800 }); g.fillStyle = '#FFFFFF'; rr(g, x - 60, yy - 30, 400, 60, 6); g.fill(); g.strokeStyle = '#9AA4B2'; g.lineWidth = 2; g.stroke();
    const n = Math.floor(clamp(k * 3 - i) * v.length); if (n > 0) txt(g, v.slice(0, n), x - 40, yy, 30, { color: INK, wt: 800, fam: 'JBMono' }); });
  // robot clerk hand typing
  if (k > 0 && k < 1) { g.fillStyle = LIME; g.beginPath(); g.arc(x + 380, -600 + Math.sin(t * 30) * 8, 22, 0, TAU); g.fill(); }
  // BDCDATA table recorded in SHDB
  lift(g, 14, 0.45); g.fillStyle = CRM; rr(g, x - 470, -330, 940, 380, 10); g.fill(); flat(g); g.fillStyle = INK; rr(g, x - 470, -330, 940, 56, { upperLeft: 10, upperRight: 10 }); g.fill();
  txt(g, 'BDCDATA  ·  recorded once in SHDB', x - 446, -302, 24, { color: LIME, wt: 900, ls: 1 });
  const cols = [['PROGRAM', -440], ['DYNPRO', -230], ['B', -110], ['FNAM', -60], ['FVAL', 220]]; cols.forEach(([h, dx]) => txt(g, h, x + dx, -240, 20, { color: '#6A6F76', wt: 900, fam: 'JBMono' }));
  BDC.forEach((r, i) => { const a = clamp(rows - i); if (a <= 0) return; g.save(); g.globalAlpha = a; r.forEach((v, j) => txt(g, v, x + cols[j][1], -184 + i * 56 + lerp(-16, 0, eo(a)), 22, { color: INK, wt: 700, fam: 'JBMono' })); g.restore(); });
}
function counter(g, t) {   // call transaction: the clerk enters each form now
  const x = CNT; if (!(t > C.ctNameW)) { g.fillStyle = '#2D343C'; rr(g, x - 480, -900, 960, 140, 14); g.fill(); txt(g, 'COUNTER 1  ·  RIGHT NOW', x, -830, 36, { color: LIME, align: 'center', wt: 900, ls: 3 }); }
  g.fillStyle = '#0E1013'; rr(g, x - 360, -720, 720, 520, 20); g.fill(); g.fillStyle = 'rgba(124,184,255,0.10)'; rr(g, x - 340, -700, 680, 480, 16); g.fill();   // glass window
  g.fillStyle = '#4A3C32'; g.fillRect(x - 480, -200, 960, 40); g.fillStyle = '#3A2E26'; rr(g, x - 480, -160, 960, 490, 10); g.fill();
  const k = at(C.ctW, 3.0)(t), n = Math.floor(k * 3), fail = at(C.ctFailW, 0.5)(t);
  for (let i = 0; i < 3; i++) { const a = clamp(k * 3 - i); if (a <= 0) continue; const xx = x - 220 + i * 220; form(g, xx, lerp(-420, -10, eo(clamp(a * 1.4))), '', CRM, 1, (i - 1) * 0.05, i === 2 ? (fail > 0 ? 'x' : '') : 'ok'); }
  if (fail > 0) { g.save(); g.globalAlpha = fail; txt(g, 'no note kept', x + 220, 150, 28, { color: RED, align: 'center', wt: 900 }); g.restore(); }
  led(g, x - 260, -560, 'NOW SERVING', 41 + n);
  if (t > C.ctW && t < C.s6 + 0.5) actor(g, x + 120, -380, 0.9, t, 'staff', SEED() + 'clerk', { pose: 'type', mood: 'neutral', look: -1 });
}
function postbox(g, t) {   // session method: drop box + SM35 log tray
  const x = BOX; lift(g, 18, 0.5); g.fillStyle = POST; rr(g, x - 210, -560, 420, 890, { upperLeft: 210, upperRight: 210, lowerLeft: 14, lowerRight: 14 }); g.fill(); flat(g);
  g.fillStyle = '#0B0C0E'; rr(g, x - 140, -360, 280, 40, 10); g.fill(); g.fillStyle = '#F4D9A0'; rr(g, x - 140, -230, 280, 120, 8); g.fill(); txt(g, 'DROP BOX', x, -190, 30, { color: INK, align: 'center', wt: 900, ls: 2 }); txt(g, 'processed later', x, -146, 22, { color: '#6A3A20', align: 'center', wt: 800 });
  const k = at(C.boxW, 1.6)(t); for (let i = 0; i < 4; i++) { const a = clamp(k * 4 - i); if (a <= 0 || a >= 1) continue; form(g, x - 260 + a * 260, lerp(-560, -340, a), '', CRM, 1 - a * 0.3, -0.3 + a * 0.3); }
  // SM35 sorting room to the right
  const sx = x + 720, s = at(C.sm35W, 0.6)(t); lift(g, 16, 0.45); g.fillStyle = '#DDE2E8'; rr(g, sx - 380, -820, 760, 720, 12); g.fill(); flat(g);
  g.fillStyle = '#2B4A6B'; rr(g, sx - 380, -820, 760, 60, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, 'SM35  ·  Batch Input sessions', sx - 352, -790, 26, { color: '#FFFFFF', wt: 900 });
  [['ZMAT_LOAD', '998 processed', '#2E8B47'], ['', '2 errors -> log', POST]].forEach(([nm, st, col], i) => { const a = clamp(s * 2 - i); if (a <= 0) return; g.save(); g.globalAlpha = a; txt(g, nm || 'ZMAT_LOAD', sx - 340, -690 + i * 70, 28, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, st, sx + 40, -690 + i * 70, 28, { color: col, wt: 900 }); g.restore(); });
  // log tray: rejected forms waiting, then fixed and processed again
  const fix = at(C.againW, 1.2)(t); g.fillStyle = '#3A2E26'; rr(g, sx - 300, -480, 600, 260, 14); g.fill(); txt(g, 'LOG  ·  rejected forms', sx, -450, 24, { color: CRM, align: 'center', wt: 900, ls: 2 });
  if (s > 0) [0, 1].forEach(i => form(g, sx - 90 + i * 180, -330 - (fix > i * 0.4 ? seg(fix, i * 0.4, i * 0.4 + 0.6) * 0 : 0), '', fix > i * 0.4 + 0.5 ? '#D9F7E6' : '#FFE1E1', s, (i - 0.5) * 0.08, fix > i * 0.4 + 0.5 ? 'ok' : 'x'));
  led(g, sx, -20, 'PROCESSED', fix > 0.9 ? 1000 : s > 0 ? 998 : 0, s > 0 ? LIME : RED);
}
const KW = /^(CALL|TRANSACTION|USING|MODE|UPDATE|MESSAGES|INTO|CALL FUNCTION)$/;
function codeDesk(g, t) {
  const x = CODE, a1 = at(C.codeW)(t), a2 = at(C.groupW)(t);
  [[-560, 'CALL TRANSACTION  ·  now', ["CALL TRANSACTION 'MM01' USING lt_bdc", "  MODE 'N' UPDATE 'S'", '  MESSAGES INTO lt_msg.'], a1, i => i === 2], [-80, 'SESSION  ·  later in SM35', ["'BDC_OPEN_GROUP'   \" create session", "'BDC_INSERT'       \" one per form", "'BDC_CLOSE_GROUP'  \" ready for SM35"], a2, i => false]].forEach(([y, title, lines, a, hot]) => {
    if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.translate(0, lerp(-60, 0, eo(a))); const w = 960, h = 110 + lines.length * 58;
    lift(g, 16, 0.45); g.fillStyle = CRM; rr(g, x - w / 2, y - h / 2, w, h, 8); g.fill(); flat(g); g.fillStyle = INK; rr(g, x - w / 2, y - h / 2, w, 58, { upperLeft: 8, upperRight: 8 }); g.fill(); txt(g, title, x - w / 2 + 24, y - h / 2 + 30, 24, { color: LIME, wt: 900, ls: 2 });
    lines.forEach((l, i) => { const yy = y - h / 2 + 100 + i * 58; if (hot(i)) cancel(g, x - w / 2 + 20, yy, 520, at(C.msgW, 0.8)(t));
      txt(g, l, x - w / 2 + 28, yy, 27, { color: l.includes('"') && !l.startsWith('C') ? INK : INK, wt: 700, fam: 'JBMono' }); }); g.restore(); });
  plabel(g, x, 140, "MODE: 'A' all screens, 'E' errors, 'N' none", 'no screens = fastest', at(C.modeW)(t), 0.015);
}
function hireCard(g, a) {   // the hire line: two columns
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const y0 = 470, k = eo(clamp(a * 1.3));
  [['CALL TRANSACTION', ['runs now, one by one', 'you catch the messages', 'fast'], -1, BLUE], ['SESSION (SM35)', ['runs later', 'automatic error log', 'reprocess the errors'], 1, LIME]].forEach(([h, rows, sd, col]) => {
    const x = CX + sd * 248 * k; g.fillStyle = 'rgba(14,16,19,0.95)'; rr(g, x - 236, y0, 472, 300, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 4; g.stroke();
    txt(g, h, x, y0 + 46, 28, { color: col, align: 'center', wt: 900, fam: 'JBMono' }); rows.forEach((r, i) => txt(g, r, x, y0 + 116 + i * 60, 30, { color: CRM, align: 'center', wt: 800 })); });
  g.restore();
}

function headline(g, lines, y0, size, t, t0, hot = []) {   // the flap of an envelope folds open and each line slides out
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.25, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 44, x0 = CX - bw / 2;
  const fk = eo(seg(t, t0, t0 + 0.35)), sk = eo(seg(t, t0 + 0.2, t0 + 0.7));
  g.fillStyle = '#E9DDC4'; rr(g, x0, y0, bw, bh, 8); g.fill();
  g.save(); g.beginPath(); g.rect(x0, y0, bw, bh); g.clip();
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + 0.25 + i * 0.15, t0 + 0.75 + i * 0.15)), base = y0 + 22 + lh * (i + 0.5) + lerp(bh, 0, k); let x = CX - g.measureText(l).width / 2;
    l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w']/g, '').toLowerCase()); g.font = `900 ${size}px InterTight`; if (on) cancel(g, x - 6, base, g.measureText(w).width + 12, k);
      txt(g, w, x, base, size, { color: on ? '#2F5A0A' : INK, wt: 900 }); x += g.measureText(w + ' ').width; }); });
  g.restore();
  // the flap: a triangle that folds up and back
  g.save(); g.translate(0, y0); g.scale(1, lerp(1, -0.25, fk)); g.fillStyle = fk < 0.5 ? '#D9CBAE' : '#C9B994'; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + bw, 0); g.lineTo(CX, Math.min(bh * 0.7, 160)); g.closePath(); g.globalAlpha = 1 - sk * 0.85; g.fill(); g.restore();
  g.restore();
}
function bubble(g, x, y, s, a, w = 860) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 30); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 80, 130); g.lineTo(-w / 2 + 190, 56); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 6); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: DESK, y: -300, dolly: 0.05, rot: 0.008 }], [C.s2 - 0.2, { x: DESK, y: -300, dolly: -0.02 }, 'o'],
    [C.s2 + 0.8, { x: DESK + 120, y: -320, dolly: -0.08, rot: -0.008 }, 'o'], [C.s3 - 0.2, { x: DESK + 160, y: -320, dolly: -0.05, rot: -0.008 }, 'lin'],
    [C.s3 + 1.1, { x: REC, y: -330, dolly: -0.08, rot: 0 }, 'io'], [C.s4 - 0.2, { x: REC, y: -330, dolly: -0.02 }, 'lin'],
    [C.s4 + 1.4, { x: (CNT + BOX) / 2, y: -350, dolly: -0.55, rot: 0 }, 'io'], [C.s5 - 0.2, { x: (CNT + BOX) / 2, y: -350, dolly: -0.5 }, 'lin'],
    [C.s5 + 1.0, { x: CNT, y: -380, dolly: -0.06, rot: 0.01 }, 'io'], [C.s6 - 0.2, { x: CNT, y: -360, dolly: 0.0, rot: 0.01 }, 'lin'],
    [C.s6 + 1.0, { x: BOX + 300, y: -350, dolly: -0.22, rot: -0.006 }, 'io'], [C.s7 - 0.2, { x: BOX + 450, y: -360, dolly: -0.18, rot: -0.006 }, 'lin'],
    [C.s7 + 1.4, { x: CODE, y: -300, dolly: -0.08, rot: 0 }, 'io'], [C.s8 - 0.2, { x: CODE, y: -300, dolly: -0.02 }, 'lin'],
    [C.s8 + 1.8, { x: 1500, y: -800, dolly: -1.0, rot: 0 }, 'io'], [C.s9 - 0.2, { x: 1500, y: -820, dolly: -1.05 }, 'lin'], [C.end, { x: 1500, y: -840, dolly: -1.1 }]];
  const cam = camAt(keys, t);
  g.fillStyle = GR; g.fillRect(0, 0, W, H); keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,230,190,0.11)' });
  layer(g, cam, 1.8, g2 => { g2.fillStyle = '#101215'; g2.fillRect(-4600, -3000, 14000, 3600); g2.fillStyle = 'rgba(183,243,74,0.04)'; for (let x = -4600; x < 9400; x += 380) { g2.beginPath(); g2.arc(x, -1100, 60, 0, TAU); g2.fill(); } }, { dof: 0.4 });   // far pendant lamps
  layer(g, cam, 1, g2 => { hall(g2); deskPlace(g2, t); recorder(g2, t); counter(g2, t); postbox(g2, t); codeDesk(g2, t);
    plabel(g2, REC, 150, 'Your program types into screens', 'BDC = batch data communication', at(C.bdcW + 0.3)(t), -0.015);
    plabel(g2, CNT, -830, 'At the counter, now', 'CALL TRANSACTION', at(C.ctNameW)(t), 0.015);
    plabel(g2, BOX + 400, -930, 'Drop box, entered later', 'session method  ·  SM35', at(C.sessNameW)(t), -0.015);
    if (t < C.s3 + 1.0) { actor(g2, DESK - 300, FL - 170, 1.25, t, 'boss', SEED() + 'iv', { pose: t < C.s2 ? 'point' : 'cross', mood: t > C.wrongW ? 'smug' : 'neutral', look: 1, talk: t < C.s2 });
      actor(g2, DESK + 330, FL - 170, 1.2, t, 'intern', SEED() + 'f2', { pose: t > C.planeW ? 'facepalm' : 'shrug', mood: t > C.planeW ? 'sweat' : 'happy', look: -1, talk: t > C.s2 && t < C.planeW }); }
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(10,11,13,0.85)'; [[-800, 1150], [2300, 1150], [5300, 1150]].forEach(([x, y]) => { rr(g2, x - 300, y, 600, 500, 30); g2.fill(); g2.fillRect(x - 20, y - 900, 40, 900); }); }, { dof: 0.8 });   // near queue posts, blurred
  if (t < C.s2) headline(g, ['Call transaction or', 'session method?'], 150, 76, t, -2, ['session']);
  else if (t < C.s3) headline(g, ['Most freshers say:', '"Same thing."'], 150, 78, t, C.s2, ['same']);
  else if (t < C.s4) headline(g, ['A program that', 'types for you'], 150, 82, t, C.s3, ['types']);
  else if (t < C.s5) headline(g, ['1,000 forms.', 'Two ways in.'], 150, 82, t, C.s4, ['two']);
  else if (t < C.s6) headline(g, ['1. The counter:', 'right now'], 150, 82, t, C.s5, ['now']);
  else if (t < C.s7) headline(g, ['2. The drop box:', 'later, with a log'], 150, 76, t, C.s6, ['log']);
  else if (t < C.s8) headline(g, ['Same BDC table,', 'two ways to run it'], 150, 74, t, C.s7, ['two']);
  else if (t < C.s9) { headline(g, ['The line that', 'gets you hired'], 150, 80, t, C.s8, ['hired']); hireCard(g, at(C.s8 + 0.6, 0.8)(t)); chip(g, 900, 'A BAPI exists? Use the BAPI first.', at(C.bapiW)(t), LIME, INK, 30); }
  else { headline(g, ['Now, or later', 'with a log'], 150, 82, t, C.s9, ['later']);
    chip(g, 1180, 'Which T-code processes sessions? Comment', at(C.cmW - 0.1)(t), LIME, INK, 30);
    chip(g, 1290, 'Send this to someone with an SAP interview', at(C.sendW - 0.1)(t), CRM, INK, 28); }
  if (t > C.s2 && t < C.s3) bubble(g, CX + 30, 470, '"Same thing. Session is just slower."', seg(t, C.s2 + 0.1, C.s2 + 0.5));
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  wrong: S(2, s => { C.wrongW = s.t0 + 0.3; C.planeW = Math.max(s.t0 + 1.8, s.t1 - 1.2); return [['pop', C.wrongW], ['error', C.planeW]]; }),
  term: S(3, s => { C.bdcW = Math.max(s.t0 + 0.4, K(s, 'screens', 0.2)); C.shdbW = Math.max(C.bdcW + 2.0, K(s, 'record', 0.7, C.bdcW)); return [['tick', C.bdcW], ['land', C.bdcW + 1.4], ['tick', C.shdbW]]; }),
  analogy: S(4, s => [['pop', s.t0 + 0.3]]),
  ct: S(5, s => { C.ctW = Math.max(s.t0 + 0.3, K(s, 'clerk', 0.15)); C.ctNameW = Math.max(C.ctW + 1.0, K(s, 'call', 0.45, C.ctW)); C.ctFailW = Math.max(C.ctNameW + 1.0, K(s, 'fails', 0.65, C.ctNameW)); return [['tick', C.ctW], ['land', C.ctNameW], ['error', C.ctFailW]]; }),
  session: S(6, s => { C.boxW = Math.max(s.t0 + 0.3, K(s, 'drop', 0.1)); C.sm35W = Math.max(C.boxW + 1.2, K(s, 'later', 0.3, C.boxW)); C.sessNameW = Math.max(C.sm35W + 0.6, K(s, 'session', 0.45, C.sm35W)); C.againW = Math.max(C.sessNameW + 1.2, K(s, 'fix', 0.8, C.sessNameW)); return [['tick', C.boxW], ['land', C.sessNameW], ['snap', C.againW]]; }),
  code: S(7, s => { C.codeW = s.t0 + 0.4; C.msgW = Math.max(C.codeW + 1.0, K(s, 'messages', 0.35)); C.modeW = Math.max(C.msgW + 0.4, K(s, 'mode', 0.3)); C.groupW = Math.max(C.msgW + 1.0, K(s, 'open', 0.65, C.msgW)); return [['tick', C.codeW], ['tick', C.msgW], ['tick', C.groupW]]; }),
  hired: S(8, s => { C.bapiW = Math.max(s.t0 + 2.5, K(s, 'exists', 0.75)); return [['land', s.t0 + 0.6], ['pop', C.bapiW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.45); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
