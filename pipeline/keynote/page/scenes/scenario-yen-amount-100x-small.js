// Interview-style scenario #29: yen amounts show 100x too small (cinematic engine, 29 Dec 2026)
// CREATIVE DIRECTION: "The airport forex counter at night". The price-tag gun always puts a dot before the last two
// digits: fine for rupees and dollars, wrong for yen (no decimals). Places along one terminal: RATE BOARD (hook) ->
// COUNTER (interviewer + fresher) -> PRICE GUN (1000 JPY becomes 10.00) -> DECIMALS CABINET (TCURX) -> REPORT SCREEN.
// Motion: headline = words ride in on a BAGGAGE BELT from the right and drop into place; wrong = the fresher's card goes
// through an X-RAY scanner, flashes red and falls into a bin; entrance = notes FAN OUT from a stack; emphasis = a
// SCANNER LASER sweeps across the key token; labels = LUGGAGE TAGS with an elastic loop; numbers = a NOTE-COUNTER LED.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, ei, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const BG = '#0D1117', TERM = '#1B222C', GLASS = '#8EC9E8', AMBER = '#FFB000', YEL = '#FFD23F', WHITE = '#F5F7FA', INK = '#10141A', GRN = '#2BB673', RED = '#FF4D4D', STEEL = '#5B6675';
const C = {}, TAU = Math.PI * 2;
const FL = 440, BOARD = 0, COUNTER = -1300, GUN = 1500, CAB = 3000, SCREEN = 4500;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'fx';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function world(g, t) {
  g.fillStyle = TERM; g.fillRect(-3400, -2600, 10600, FL + 2600);
  for (let x = -3400; x < 7200; x += 500) { g.fillStyle = 'rgba(142,201,232,0.06)'; g.fillRect(x, -2600, 420, 1900); g.fillStyle = 'rgba(142,201,232,0.12)'; g.fillRect(x, -2600, 4, 1900); }   // glass wall panels
  g.fillStyle = '#2A3340'; g.fillRect(-3400, FL, 10600, 30); g.fillStyle = '#151A21'; g.fillRect(-3400, FL + 30, 10600, 1500);
  for (let x = -3400; x < 7200; x += 220) { g.fillStyle = 'rgba(255,255,255,0.03)'; g.fillRect(x, FL + 30, 110, 1500); }   // floor tiles
}
function luggageTag(g, x, y, plain, term, a) {
  if (a <= 0) return; g.save(); const k = back(clamp(a * 1.4), 1.6); g.translate(x, y); g.scale(k, k); g.globalAlpha = clamp(a * 3);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 130;
  g.strokeStyle = YEL; g.lineWidth = 4; g.beginPath(); g.ellipse(-w / 2 - 30, 0, 40, 18, 0, 0, TAU); g.stroke();
  lift(g, 8, 0.4); g.fillStyle = WHITE; rr(g, -w / 2, -52, w, 104, 16); g.fill(); flat(g); g.fillStyle = YEL; rr(g, -w / 2, -52, 40, 104, 16); g.fill();
  g.fillStyle = BG; g.beginPath(); g.arc(-w / 2 + 20, 0, 8, 0, TAU); g.fill();
  txt(g, plain, 20, -13, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 20, 26, 22, { color: '#8A5A00', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function belt(g, lines, y0, size, t, t0, hot = []) {   // headline words ride in on a baggage belt and drop into place
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.25; let n = 0;
  g.fillStyle = '#2A3340'; rr(g, 40, y0 + lines.length * lh + 18, 1000, 26, 13); g.fill();
  for (let x = 60; x < 1040; x += 60) { g.fillStyle = '#3B4656'; g.fillRect(x - ((t * 200) % 60), y0 + lines.length * lh + 22, 30, 18); }
  lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; const base = y0 + lh * (i + 0.5);
    l.split(' ').forEach(wd => { const ww = g.measureText(wd + ' ').width, ts = t0 + n * 0.12, k = seg(t, ts, ts + 0.45); n++;
      if (k > 0) { const ride = eo(clamp(k / 0.7)), drop = k > 0.7 ? 0 : 0; const xx = lerp(1200, x, ride), yy = base - (k < 0.7 ? 0 : 0) + (1 - eo(seg(k, 0.6, 1))) * 0 + drop;
        const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); g.save(); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 14; g.shadowOffsetY = 6;
        txt(g, wd, xx, yy - Math.sin(ride * Math.PI) * 14, size, { color: on ? YEL : WHITE, wt: 900 }); g.restore(); }
      x += ww; }); });
  g.restore();
}
function rateBoard(g, x, y, t) {   // forex rate board
  g.save(); lift(g, 16, 0.5); g.fillStyle = '#05070A'; rr(g, x - 460, y - 330, 920, 660, 16); g.fill(); flat(g);
  txt(g, 'FOREX  ·  REPORT TOTALS', x, y - 280, 28, { color: AMBER, align: 'center', wt: 900, ls: 3, fam: 'JBMono' });
  [['INR', '1,000.00', 1], ['USD', '1,000.00', 1], ['JPY', '10.00', 0]].forEach(([c, v, ok], i) => { const yy = y - 170 + i * 150;
    g.fillStyle = '#111820'; rr(g, x - 420, yy - 55, 840, 110, 10); g.fill(); txt(g, c, x - 380, yy, 50, { color: AMBER, wt: 900, fam: 'JBMono' });
    const bad = !ok && (Math.floor(t * 3) % 2 || t > 3); txt(g, v, x + 380, yy, 54, { color: ok ? AMBER : (bad ? RED : AMBER), align: 'right', wt: 900, fam: 'JBMono' });
    if (!ok) txt(g, 'should be 1,000', x + 380, yy + 64, 24, { color: RED, align: 'right', wt: 800 }); });
  g.restore();
}
function priceGun(g, x, y, t) {   // 1000 typed, the gun prints a tag with a dot before the last two digits
  g.save(); const k1 = at(C.gunW, 0.6)(t), k2 = at(C.tagW, 0.8)(t);
  g.fillStyle = '#05070A'; rr(g, x - 480, y - 420, 960, 140, 14); g.fill(); txt(g, 'TYPED: 1000 JPY', x, y - 350, 46, { color: AMBER, align: 'center', wt: 900, fam: 'JBMono' });
  g.save(); g.translate(x - 120, y - 40); g.rotate(-0.15 + Math.sin(k1 * Math.PI) * 0.1); lift(g, 14, 0.5); g.fillStyle = YEL; rr(g, -200, -90, 330, 160, 30); g.fill(); g.fillStyle = '#C9A21E'; rr(g, -40, 50, 90, 200, 24); g.fill(); flat(g);
  g.fillStyle = INK; rr(g, -170, -60, 210, 70, 10); g.fill(); txt(g, '_ _ . _ _', -65, -25, 30, { color: AMBER, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
  if (k2 > 0) { const tx = lerp(x + 60, x + 260, eo(k2)); g.save(); g.translate(tx, y + 20); g.rotate(0.1 * (1 - k2)); lift(g, 10, 0.4); g.fillStyle = WHITE; rr(g, -150, -70, 300, 140, 14); g.fill(); flat(g);
    txt(g, '10.00', 0, -8, 60, { color: RED, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'stored value', 0, 46, 22, { color: STEEL, align: 'center', wt: 800 }); g.restore(); }
  g.restore();
}
function cabinet(g, x, y, t) {   // TCURX: drawers with decimals per currency
  g.save(); lift(g, 18, 0.5); g.fillStyle = '#3A4452'; rr(g, x - 420, y - 640, 840, 900, 18); g.fill(); flat(g);
  txt(g, 'TCURX  ·  DECIMALS PER CURRENCY', x, y - 590, 28, { color: YEL, align: 'center', wt: 900, ls: 2, fam: 'JBMono' });
  [['JPY', '0', C.d1W], ['KWD', '3', C.d2W], ['INR', 'not listed = 2', C.d3W]].forEach(([c, d, w], i) => { const yy = y - 450 + i * 230, a = at(w, 0.6)(t), pull = eo(a) * 90;
    g.fillStyle = '#28313C'; rr(g, x - 380, yy - 90, 760, 180, 12); g.fill(); g.save(); g.translate(pull, 0); g.globalAlpha = 0.3 + 0.7 * clamp(a * 2); lift(g, 8 * a, 0.4);
    g.fillStyle = '#4C5868'; rr(g, x - 360, yy - 75, 720, 150, 10); g.fill(); flat(g); g.fillStyle = STEEL; rr(g, x - 40, yy + 40, 80, 14, 7); g.fill();
    txt(g, c, x - 320, yy - 10, 56, { color: WHITE, wt: 900, fam: 'JBMono' }); txt(g, d, x + 320, yy - 10, d.length > 2 ? 36 : 70, { color: YEL, align: 'right', wt: 900, fam: 'JBMono' });
    // notes fanning out of the drawer
    if (a > 0.5) for (let j = 0; j < 4; j++) { const fa = eo(seg(a, 0.5 + j * 0.1, 0.9 + j * 0.1)); g.save(); g.translate(x + 120, yy - 70); g.rotate(-0.5 + j * 0.25 * fa); g.globalAlpha = fa * 0.8; g.fillStyle = i === 0 ? '#C8B6E2' : i === 1 ? '#9ED2B0' : '#E8C39E'; rr(g, -10, -80, 70, 120, 6); g.fill(); g.restore(); }
    g.restore(); });
  g.restore();
}
const KW = /^(WRITE|CURRENCY|CALL|FUNCTION|EXPORTING|IMPORTING|=|\.)$/;
function code(g, x, y, title, lines, o = {}) {
  const w = o.w || 1000, px = o.px || 28, lh = o.lh || 56, h = 100 + lines.length * lh; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1;
  lift(g, 16, 0.5); g.fillStyle = '#05070A'; rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); flat(g); g.strokeStyle = 'rgba(255,210,63,0.5)'; g.lineWidth = 3; g.stroke();
  txt(g, title, -w / 2 + 28, -h / 2 + 38, 24, { color: YEL, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = -h / 2 + 96 + i * lh; let xx = -w / 2 + 28;
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width;
      const col = tk.startsWith('"') ? '#7F8C9D' : tk.startsWith("'") ? GRN : KW.test(tk) ? GLASS : /waers|currency/i.test(tk) ? YEL : WHITE;
      const hk = o.hot ? o.hot(i, tk) : 0; txt(g, tk, xx, yy, px, { color: hk > 0.5 ? YEL : col, fam: 'JBMono', wt: 700 });
      if (hk > 0 && hk < 1) { g.save(); g.strokeStyle = RED; g.lineWidth = 4; g.shadowColor = RED; g.shadowBlur = 16; const lx = xx + tw * hk; g.beginPath(); g.moveTo(lx, yy - 30); g.lineTo(lx, yy + 30); g.stroke(); g.restore(); }   // scanner laser
      xx += tw; }); });
  g.restore();
}
function alv(g, x, y, t) {   // report screen with the right totals
  const k = at(C.okW, 0.8)(t); g.save(); lift(g, 16, 0.5); g.fillStyle = '#F2F4F7'; rr(g, x - 470, y - 300, 940, 600, 14); g.fill(); flat(g);
  g.fillStyle = '#354A5F'; rr(g, x - 470, y - 300, 940, 70, 14); g.fill(); txt(g, 'ZFI_DOC_TOTALS', x - 440, y - 265, 30, { color: WHITE, wt: 800 });
  ['Document', 'Amount', 'Curr.'].forEach((h, i) => txt(g, h, x - 440 + [0, 470, 690][i], y - 190, 26, { color: '#556', wt: 800 }));
  [['1900000041', '1,000', '10.00', 'JPY'], ['1900000042', '1,000.00', '1,000.00', 'USD'], ['1900000043', '1,000.00', '1,000.00', 'INR']].forEach(([d, good, bad, c], i) => { const yy = y - 110 + i * 90;
    g.fillStyle = i % 2 ? '#FFFFFF' : '#F7F9FB'; g.fillRect(x - 470, yy - 40, 940, 80); txt(g, d, x - 440, yy, 30, { color: '#0A6ED1', wt: 800, fam: 'JBMono' });
    const v = k > 0.5 ? good : bad, col = c === 'JPY' ? (k > 0.5 ? '#167A47' : RED) : '#223'; txt(g, v, x + 200, yy, 32, { color: col, align: 'right', wt: 900, fam: 'JBMono' }); txt(g, c, x + 250, yy, 30, { color: '#556', wt: 800, fam: 'JBMono' }); });
  g.restore();
}
function xray(g, k, y) {   // the wrong-answer card rides through an X-ray scanner, flashes red, drops into a bin
  if (k <= 0 || k >= 1) return; g.save(); const cx = lerp(-200, 640, eio(clamp(k / 0.6))), fall = ei(seg(k, 0.65, 1));
  g.fillStyle = '#2A3340'; rr(g, 120, y + 70, 840, 22, 11); g.fill();
  g.save(); g.translate(cx + fall * 160, y + fall * 520); g.rotate(fall * 1.1); const red = k > 0.45; lift(g, 10, 0.5); g.fillStyle = red ? '#FFD9D9' : WHITE; rr(g, -230, -60, 460, 120, 14); g.fill(); flat(g);
  txt(g, '\u201CWrong exchange rate\u201D', 0, 0, 34, { color: red ? '#B3261E' : INK, align: 'center', wt: 900 }); g.restore();
  g.fillStyle = 'rgba(60,72,90,0.92)'; rr(g, 380, y - 140, 300, 230, 20); g.fill(); g.fillStyle = k > 0.45 && k < 0.6 ? RED : '#0B0F14'; rr(g, 410, y - 110, 240, 60, 8); g.fill();
  txt(g, 'X-RAY', 530, y - 80, 26, { color: WHITE, align: 'center', wt: 900, fam: 'JBMono' });
  g.fillStyle = '#3B4656'; g.beginPath(); g.moveTo(700, y + 420); g.lineTo(980, y + 420); g.lineTo(950, y + 620); g.lineTo(730, y + 620); g.closePath(); g.fill(); g.restore();
}
function bubble(g, x, y, s, a, w = 900) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = WHITE; rr(g, -w / 2, -58, w, 116, 58); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 160, 50); g.lineTo(w / 2 - 110, 130); g.lineTo(w / 2 - 230, 54); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, L, R) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[L, RED, -1], [R, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(13,17,23,0.95)'; rr(g, x - 238, y - 80, 476, 160, 14); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 30 + i * 52, i ? 28 : 34, { color: i ? WHITE : col, align: 'center', wt: 900, fam: i ? 'JBMono' : 'InterTight' })); }); g.restore(); }
function led(g, x, y, n, k, label) {   // note-counting machine LED
  g.save(); lift(g, 10, 0.4); g.fillStyle = '#2A3340'; rr(g, x - 230, y - 70, 460, 140, 18); g.fill(); flat(g); g.fillStyle = '#05070A'; rr(g, x - 200, y - 50, 400, 100, 10); g.fill();
  const v = Math.round(n * eo(clamp(k))); txt(g, v.toLocaleString('en-US'), x + 180, y + 2, 64, { color: GRN, align: 'right', wt: 900, fam: 'JBMono' }); txt(g, label, x, y + 100, 26, { color: YEL, align: 'center', wt: 800 }); g.restore();
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.fillStyle = 'rgba(13,17,23,' + (0.88 * clamp(k * 2)) + ')'; g.fillRect(0, 0, W, H); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4);
  g.translate(CX, 820); g.scale(s, s); g.translate(-CX, -820);
  lift(g, 20, 0.5); g.fillStyle = YEL; rr(g, 50, 470, 980, 700, 24); g.fill(); flat(g); g.fillStyle = BG; rr(g, 66, 486, 948, 668, 18); g.fill();
  txt(g, 'SENIOR BONUS', CX, 545, 32, { color: YEL, align: 'center', wt: 900, ls: 4 });
  const x100 = at(C.x100W, 0.5)(t); g.save(); g.globalAlpha = 0.4 + 0.6 * clamp(x100 * 2); txt(g, 'amount * 100', CX, 630, 52, { color: RED, align: 'center', wt: 900, fam: 'JBMono' });
  if (x100 > 0) { g.strokeStyle = RED; g.lineWidth = 7; g.beginPath(); g.moveTo(CX - 200, 630); g.lineTo(CX - 200 + 400 * eo(x100), 630); g.stroke(); } g.restore();
  code(g, CX, 870, 'FOR BAPIS  ·  READS TCURX FOR YOU', ["CALL FUNCTION 'CURRENCY_AMOUNT_SAP_TO_BAPI'", '  EXPORTING currency   = lv_waers', '            sapamount  = lv_amount', '  IMPORTING bapiamount = lv_bapi.'], { w: 920, px: 25, lh: 50, a: at(C.fmW, 0.5)(t) });
  txt(g, '10.00 (stored)  \u2192  1000 JPY (real)', CX, 1090, 32, { color: GRN, align: 'center', wt: 900, fam: 'JBMono' });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: BOARD, y: -160, dolly: 0.05, rot: 0 }], [C.s2, { x: BOARD, y: -160, dolly: -0.12 }, 'o'], [C.s3 - 0.2, { x: BOARD, y: -150, dolly: -0.16 }, 'lin'],
    [C.s3 + 0.9, { x: COUNTER, y: 20, dolly: -0.28, rot: -0.01 }, 'io'], [C.s4 - 0.2, { x: COUNTER - 30, y: 20, dolly: -0.22 }, 'lin'],
    [C.s4 + 1.0, { x: GUN, y: -120, dolly: -0.2, rot: 0.01 }, 'io'], [C.s5 - 0.2, { x: GUN + 40, y: -120, dolly: -0.14 }, 'lin'],
    [C.s5 + 1.1, { x: CAB, y: -260, dolly: -0.28, rot: 0 }, 'o'], [C.s6 - 0.2, { x: CAB, y: -240, dolly: -0.2 }, 'lin'],
    [C.s6 + 1.2, { x: SCREEN, y: -420, dolly: -0.2, rot: -0.008 }, 'io'], [C.s7 - 0.2, { x: SCREEN, y: -420, dolly: -0.14 }, 'lin'],
    [C.s8 + 0.2, { x: SCREEN, y: -400, dolly: -0.3 }, 'io'], [C.end, { x: 1800, y: -300, dolly: -1.0, rot: 0.006 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = BG; g.fillRect(0, 0, W, H); keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(200,230,255,0.08)' });
  layer(g, cam, 2.0, g2 => { g2.fillStyle = '#0A0E14'; g2.fillRect(-6000, -3600, 15000, 4600); for (let i = 0; i < 40; i++) { const x = -6000 + i * 400, y = -1600 + (i % 5) * 70; g2.fillStyle = i % 3 ? 'rgba(255,176,0,0.25)' : 'rgba(142,201,232,0.25)'; g2.beginPath(); g2.arc(x, y, 6, 0, TAU); g2.fill(); }   // runway lights far away
    const px = (t * 260) % 9000 - 4500; g2.fillStyle = 'rgba(245,247,250,0.18)'; g2.beginPath(); g2.moveTo(px, -1900); g2.lineTo(px + 300, -1880); g2.lineTo(px, -1860); g2.closePath(); g2.fill(); }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { world(g2, t); rateBoard(g2, BOARD, -150, t);
    // COUNTER
    g2.fillStyle = '#2E3846'; rr(g2, COUNTER - 650, FL - 260, 1300, 260, 16); g2.fill(); g2.fillStyle = YEL; g2.fillRect(COUNTER - 650, FL - 270, 1300, 12);
    txt(g2, 'CURRENCY EXCHANGE', COUNTER, FL - 150, 40, { color: YEL, align: 'center', wt: 900, ls: 4 });
    if (t < C.s5) { actor(g2, COUNTER - 340, FL - 260, 1.25, t, 'boss', SEED() + 'int', { pose: t > C.s3 + 0.4 && t < C.s3 + 2.6 ? 'point' : 'cross', mood: t > C.xW ? 'smug' : 'neutral', look: 1, talk: t < C.s2 });
      actor(g2, COUNTER + 330, FL - 260, 1.2, t, 'intern', SEED(), { pose: t < C.xW ? 'shrug' : 'facepalm', mood: t < C.xW ? 'think' : 'sweat', look: -1, talk: t > C.s3 && t < C.s3 + 1.6 }); }
    priceGun(g2, GUN, -120, t); cabinet(g2, CAB, -20, t);
    alv(g2, SCREEN, -620, t);
    code(g2, SCREEN, -40, 'PRINT WITH THE CURRENCY KEY', ['WRITE ls_doc-wrbtr CURRENCY ls_doc-waers.', '" ALV field catalog:', "ls_fcat-cfieldname = 'WAERS'."], { w: 1000, px: 26, a: at(C.wrW - 0.3)(t), hot: (i, tk) => (i === 0 && tk === 'CURRENCY' ? at(C.wrW, 0.7)(t) : 0) || (i === 2 && tk === "'WAERS'." ? at(C.cfW, 0.7)(t) : 0) });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(40,49,60,0.92)'; for (let x = -3400; x < 7200; x += 900) { rr(g2, x, 1080, 380, 160, 40); g2.fill(); rr(g2, x + 40, 1000, 300, 110, 30); g2.fill(); } }, { dof: 0.8 });   // waiting-area seats, blurred
  // ───── screen layer ─────
  if (t < C.s2) belt(g, ['Yen shows 100x', 'too small. Why?'], 320, 76, t, -0.5, ['100x']);
  else if (t < C.s3) belt(g, ['Stay for the end:', 'the same bug in BAPIs'], 320, 66, t, C.s2, ['bapis']);
  else if (t < C.s4) { belt(g, ['Wrong exchange rate?'], 330, 70, t, C.s3, ['wrong']); xray(g, seg(t, C.xW, C.xW + 1.8), 1180); if (t > C.xW + 1.6) bubble(g, CX, 1220, 'A price gun that always adds .00', seg(t, C.xW + 1.6, C.xW + 2.0)); }
  else if (t < C.s5) { belt(g, ['Two decimals.', 'Always.'], 320, 80, t, C.s4, ['always']); luggageTag(g, CX, 1260, 'Yen has no decimals', '1000 JPY stored as 10.00', at(C.tagW + 0.3)(t)); }
  else if (t < C.s6) { belt(g, ['Real decimals live', 'in one table'], 320, 70, t, C.s5, ['one']); luggageTag(g, CX, 1180, 'Amount points to its currency', 'currency key · WAERS', at(C.keyW - 0.1)(t));
    vs(g, 1390, at(C.keyW + 0.9, 0.6)(t), ['raw value', '10.00'], ['with currency key', '1,000 JPY']); }
  else if (t < C.s7) { belt(g, ['Never print', 'the raw value'], 300, 72, t, C.s6, ['raw']); if (t > C.okW) led(g, CX, 1300, 1000, at(C.okW, 1.0)(t), 'JPY, as typed'); }
  else if (t < C.s8) bonusCard(g, t);
  else { belt(g, ['Stored with 2 decimals,', 'read with the currency'], 320, 62, t, C.s8, ['currency']);
    luggageTag(g, CX, 1050, 'Which table holds currency decimals?', 'comment it', at(C.cmW - 0.1)(t));
    followChip(g, 1240, 'Question 29 of 100 · follow for #30', at(C.flW - 0.1)(t), { bg: YEL, fg: INK, icon: INK }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #29', { bg: 'rgba(13,17,23,0.85)', fg: WHITE, dot: YEL });
  bonusPill(g, t, C.s2, C.s7, 'SENIOR BONUS', { bg: YEL, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  tease: S(2, s => [['pop', s.t0 + 0.1]]),
  ask: S(3, s => { C.xW = Math.max(s.t0 + 0.3, K(s, 'wrong', 0.2)); return [['pop', s.t0 + 0.2], ['error', C.xW + 0.8], ['tick', K(s, 'price', 0.7)]]; }),
  break: S(4, s => { C.gunW = Math.max(s.t0 + 0.8, K(s, 'yen', 0.3)); C.tagW = Math.max(C.gunW + 0.8, K(s, 'saved', 0.55, C.gunW)); return [['tick', C.gunW], ['snap', C.tagW], ['error', K(s, 'print', 0.85, C.tagW)]]; }),
  term: S(5, s => { C.d1W = Math.max(s.t0 + 0.9, K(s, 'yen', 0.35)); C.d2W = Math.max(C.d1W + 0.8, K(s, 'kuwaiti', 0.5, C.d1W)); C.d3W = C.d2W + 1.2; C.keyW = Math.max(C.d3W + 0.4, K(s, 'called', 0.85, C.d2W)); return [['land', C.d1W], ['land', C.d2W], ['tick', C.keyW]]; }),
  fix: S(6, s => { C.wrW = Math.max(s.t0 + 0.8, K(s, 'write', 0.3)); C.cfW = Math.max(C.wrW + 1.0, K(s, 'alv', 0.6, C.wrW)); C.okW = Math.max(C.cfW + 1.0, K(s, 'thousand', 0.85, C.cfW)); return [['tick', C.wrW], ['tick', C.cfW], ['snap', C.okW]]; }),
  bonus: S(7, s => { C.x100W = Math.max(s.t0 + 0.6, K(s, 'multiplying', 0.3)); C.fmW = Math.max(C.x100W + 0.8, K(s, 'convert', 0.55, C.x100W)); return [['land', s.t0 + 0.1], ['error', C.x100W], ['tick', C.fmW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'which', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
