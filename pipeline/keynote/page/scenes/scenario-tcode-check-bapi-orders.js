// Real project scenario: custom field filled for VA01 orders, empty for web-shop (BAPI) orders (cinematic engine, 13 Dec 2026)
// CREATIVE DIRECTION: "The shop with two doors". The sales order save is a packing table in the middle of a shop. Orders
// arrive as boxes through two doors: the FRONT COUNTER (a person types in VA01) on the left and the BACK DOOR (the web
// shop van, which calls a BAPI) on the right. Above the table hangs our USER EXIT: a stamp that prints the sales rep on
// every box. Its rule card says IF sy-tcode = 'VA01', so web boxes slide past unstamped. Fix: stamp every box, use
// T180-TRTYP (H create / V change) when create and change must differ. Trap: a Z copy of VA01 and the newer Fiori app
// are more doors that never say VA01.
// Art: warm night shop, kraft boxes, saffron and teal, yellow shelf-edge labels.
// Motion: headlines SLAP ON as stickers with a curled corner that flattens; the junior's checklist FLIPS OVER like a
// shop OPEN/CLOSED sign to show NOT THE CAUSE; boxes RIDE IN on the belts; emphasis = a saffron MARKER SCRIBBLE under the
// key word; labels = yellow SHELF-EDGE LABELS with a barcode; numbers = a RECEIPT printing out of a slot.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const BG = '#1A1410', BG2 = '#261C15', CREAM = '#F7EFE0', SAFF = '#FF9933', TEAL = '#2BB3A3', RED = '#E5484D', YEL = '#FFD23F', INK = '#1A1410', MUTE = '#A8988A', KRAFT = '#C8955C';
const C = {}, TAU = Math.PI * 2;
const FL = 300, FRONT = -1000, TABLE = 200, BACK = 1400, ZDOOR = 2050, FDOOR = 2550;
const Y = d => FL + 60 * (1 - d);   // camera y that puts the floor at screen y 900 for a dolly d

// ───────── world ─────────
function shop(g, cam) { g.fillStyle = BG; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.5, g2 => { for (let i = -8; i < 12; i++) { const x = i * 340; g2.fillStyle = BG2; g2.fillRect(x, -1500, 300, 1800);
      for (let j = 0; j < 6; j++) { g2.fillStyle = 'rgba(200,149,92,0.10)'; g2.fillRect(x + 20, -1300 + j * 200, 260, 120); } } }, { dof: 0.4 });
  layer(g, cam, 1.7, g2 => { for (let i = -5; i < 8; i++) { const x = i * 500; g2.strokeStyle = 'rgba(247,239,224,0.25)'; g2.lineWidth = 2; g2.beginPath(); g2.moveTo(x, -1500); g2.lineTo(x, -820); g2.stroke();
      g2.fillStyle = 'rgba(255,153,51,0.75)'; g2.beginPath(); g2.arc(x, -800, 26, 0, TAU); g2.fill();
      const gr = g2.createRadialGradient(x, -790, 0, x, -790, 460); gr.addColorStop(0, 'rgba(255,190,120,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g2.fillStyle = gr; g2.fillRect(x - 460, -790, 920, 920); } }, { dof: 0.6 }); }
function floor(g) { g.fillStyle = '#110D0A'; g.fillRect(-3000, FL + 40, 7000, 1800); g.fillStyle = 'rgba(255,153,51,0.06)'; for (let x = -3000; x < 4000; x += 200) g.fillRect(x, FL + 40, 3, 1800); }
function sign(g, x, y, s, col, w = 420) { lift(g, 14); g.fillStyle = col; rr(g, x - w / 2, y - 44, w, 88, 14); g.fill(); flat(g); txt(g, s, x, y + 2, 40, { color: INK, align: 'center', wt: 900, ls: 2 }); }
function counter(g, t) { const x = FRONT; lift(g, 18); g.fillStyle = '#5C3D27'; rr(g, x - 260, FL - 160, 520, 200, 12); g.fill(); flat(g);
  g.fillStyle = '#1F2A30'; rr(g, x - 120, FL - 330, 240, 160, 10); g.fill(); g.fillStyle = 'rgba(43,179,163,0.7)'; for (let i = 0; i < 4; i++) g.fillRect(x - 96, FL - 308 + i * 32, 60 + (i * 41 % 120), 10);
  sign(g, x, FL - 420, 'FRONT COUNTER · VA01', TEAL, 520); }
function van(g, t) { const x = BACK; lift(g, 22); g.fillStyle = '#E9E2D2'; rr(g, x - 120, FL - 300, 420, 300, 24); g.fill(); g.fillStyle = '#D8CFBC'; rr(g, x + 230, FL - 220, 170, 220, 20); g.fill(); flat(g);
  g.fillStyle = '#20262C'; [x - 20, x + 300].forEach(wx => { g.beginPath(); g.arc(wx, FL + 4, 44, 0, TAU); g.fill(); });
  g.fillStyle = '#4A8FD8'; g.fillRect(x + 250, FL - 200, 120, 80); txt(g, 'WEB SHOP', x + 90, FL - 180, 44, { color: INK, align: 'center', wt: 900 });
  txt(g, 'calls a BAPI', x + 90, FL - 120, 30, { color: '#5A5246', align: 'center', wt: 800, fam: 'JBMono' }); sign(g, x + 90, FL - 400, 'BACK DOOR · BAPI', SAFF, 460); }
function extraDoors(g, t) { if (!C.s8 || t < C.s8 - 0.3) return; const a = clamp(seg(t, C.s8, C.s8 + 0.8));
  [[ZDOOR, 'Z COPY · ZVA01', C.zW], [FDOOR, 'FIORI APP', C.fW]].forEach(([x, s, w]) => { const k = eo(seg(t, w - 0.2, w + 0.5)); if (k <= 0) return; g.save(); g.globalAlpha *= a * k; g.translate(0, (1 - k) * 200);
    lift(g, 18); g.fillStyle = '#3A2C22'; rr(g, x - 170, FL - 420, 340, 460, 16); g.fill(); flat(g); g.fillStyle = '#0D0A08'; rr(g, x - 120, FL - 360, 240, 400, 10); g.fill();
    sign(g, x, FL - 500, s, RED, 400); g.restore(); }); }
function stamp(g, t) { const x = TABLE; lift(g, 20); g.fillStyle = '#6A4A30'; rr(g, x - 280, FL - 20, 560, 40, 10); g.fill(); g.fillStyle = '#4A321F'; g.fillRect(x - 250, FL + 20, 26, 200); g.fillRect(x + 224, FL + 20, 26, 200); flat(g);
  g.fillStyle = '#3B3330'; g.fillRect(x - 14, -900, 28, 600);
  lift(g, 16); g.fillStyle = t > (C.fixW || 1e9) ? TEAL : SAFF; rr(g, x - 160, FL - 310, 320, 104, 20); g.fill(); flat(g); txt(g, 'USER EXIT', x, FL - 276, 36, { color: INK, align: 'center', wt: 900, ls: 2 });
  txt(g, 'stamps the sales rep', x, FL - 236, 22, { color: INK, align: 'center', wt: 800 });
  const pr = pressAt(t); g.fillStyle = '#2A2420'; g.fillRect(x - 10, FL - 206, 20, 20 + pr * 36); g.fillStyle = '#2A2420'; rr(g, x - 76, FL - 190 + pr * 36, 152, 30, 8); g.fill();
  // the rule card pinned to the machine
  lift(g, 8); g.fillStyle = CREAM; rr(g, x + 180, FL - 310, 290, 104, 8); g.fill(); flat(g);
  const fixed = t > (C.fixW || 1e9); txt(g, fixed ? 'EVERY ORDER' : "ONLY IF 'VA01'", x + 325, FL - 258, 30, { color: fixed ? '#16685E' : RED, align: 'center', wt: 900, fam: 'JBMono' }); }
const PER = 1.25, TRAVEL = 1.7;
function pressAt(t) { let m = 0; for (let k = Math.max(0, Math.floor((t - 3) / PER)); k <= Math.floor(t / PER); k++) { const ta = k * PER + TRAVEL, d = t - ta; if (d > 0 && d < 0.45 && willStamp(k, ta)) m = Math.max(m, Math.sin(d / 0.45 * Math.PI)); } return m; }
const isWeb = k => k % 2 === 1;
const willStamp = (k, ta) => !isWeb(k) || ta > (C.fixW || 1e9);
function box(g, x, y, web, rep, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); lift(g, 10, 0.35); g.fillStyle = KRAFT; rr(g, -80, -120, 160, 120, 8); g.fill(); flat(g);
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(-80, -70, 160, 10); txt(g, web ? 'WEB' : 'VA01', 0, -96, 26, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  g.fillStyle = rep ? YEL : 'rgba(0,0,0,0)'; g.strokeStyle = rep ? 'rgba(0,0,0,0)' : RED; g.lineWidth = 4; g.setLineDash(rep ? [] : [8, 6]); rr(g, -64, -52, 128, 40, 6); rep ? g.fill() : g.stroke(); g.setLineDash([]);
  txt(g, rep ? 'REP R-17' : 'REP ?', 0, -31, 22, { color: rep ? INK : RED, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function boxes(g, t) { for (let k = Math.max(0, Math.floor((t - 2.6) / PER)); k <= Math.floor(t / PER); k++) { const t0 = k * PER, d = t - t0; if (d < 0) continue; const web = isWeb(k), ta = t0 + TRAVEL;
    const from = web ? BACK - 80 : FRONT + 220, x = d < TRAVEL ? lerp(from, TABLE, eio(d / TRAVEL)) : TABLE, stamped = d > TRAVEL + 0.22 && willStamp(k, ta);
    const drop = clamp((d - TRAVEL - 0.5) / 0.4); if (drop >= 1) continue; box(g, x, FL - 20 + eio(drop) * 260, web, stamped, 1 - drop); } }

// ───────── overlays ─────────
function stickers(g, lines, y0, px, t0, t, hot = []) {   // each line slaps on as a sticker; its peeled corner flattens
  lines.forEach((l, i) => { const a = t0 + i * 0.2, k = seg(t, a, a + 0.22), c = seg(t, a + 0.15, a + 0.6); if (k <= 0) return; const y = y0 + i * (px * 1.32);
    g.font = `900 ${px}px InterTight`; const w = g.measureText(l).width + 60, s = 1 + (1 - eo(k)) * 0.25, on = hot.some(h => l.toLowerCase().includes(h));
    g.save(); g.translate(CX, y); g.rotate((i % 2 ? 1 : -1) * 0.018 * (1 + (1 - k) * 3)); g.scale(s, s); g.globalAlpha *= clamp(k * 2);
    lift(g, 10 * (1 - c) + 4, 0.4); g.fillStyle = on ? YEL : CREAM; rr(g, -w / 2, -px * 0.66, w, px * 1.3, 10); g.fill(); flat(g);
    const cs = 46 * (1 - eo(c)); if (cs > 1) { g.fillStyle = BG; g.beginPath(); g.moveTo(w / 2 - cs, px * 0.64); g.lineTo(w / 2, px * 0.64); g.lineTo(w / 2, px * 0.64 - cs); g.fill(); g.fillStyle = '#D8CDB8'; g.beginPath(); g.moveTo(w / 2 - cs, px * 0.64); g.lineTo(w / 2, px * 0.64 - cs); g.lineTo(w / 2 - cs, px * 0.64 - cs); g.fill(); }
    txt(g, l, 0, 2, px, { color: INK, align: 'center', wt: 900 }); g.restore(); }); }
function card(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 80, w = 920, lh = 50, h = 92 + lines.length * lh, f = o.flip || 0;
  g.save(); g.globalAlpha = clamp(a * 3); g.translate(CX, y + h / 2); g.scale(Math.abs(Math.cos(f * Math.PI)) || 0.001, 1); g.translate(-CX, -(y + h / 2)); g.translate(0, (1 - eo(clamp(a * 2))) * 30);
  lift(g, 16, 0.5); g.fillStyle = f > 0.5 ? RED : 'rgba(14,10,8,0.95)'; rr(g, x, y, w, h, 18); g.fill(); flat(g);
  if (f > 0.5) { txt(g, 'NOT THE CAUSE', CX, y + h / 2, 72, { color: CREAM, align: 'center', wt: 900, ls: 4 }); g.restore(); return; }
  g.strokeStyle = o.ring || 'rgba(247,239,224,0.15)'; g.lineWidth = 3; rr(g, x, y, w, h, 18); g.stroke(); txt(g, title, x + 32, y + 44, 27, { color: o.ring || MUTE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const p = o.reveal ? clamp(o.reveal(i)) : 1; if (p <= 0) return; g.save(); g.globalAlpha *= p; const hl = o.hl && o.hl(i);
    if (Array.isArray(l)) { l.forEach((c, j) => txt(g, c, x + 40 + [0, 210, 470][j], y + 102 + i * lh, 32, { color: j === 2 && c === '(empty)' ? RED : CREAM, fam: 'JBMono', wt: 700 })); }
    else txt(g, l, x + 32, y + 102 + i * lh, 32, { color: hl ? YEL : CREAM, fam: 'JBMono', wt: 700 }); g.restore(); });
  g.restore(); }
function scribble(g, x, y, w, a) { if (a <= 0) return; const k = eo(a); g.save(); g.strokeStyle = SAFF; g.lineWidth = 9; g.lineCap = 'round'; g.globalAlpha = 0.9; g.beginPath();
  for (let i = 0; i <= 40 * k; i++) { const p = i / 40, xx = x + p * w, yy = y + Math.sin(p * 18) * 5 + (i % 2) * 3; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.restore(); }
function label(g, x, y, plain, term, a, col = YEL) {   // shelf-edge label with a barcode
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 150;
  g.translate(x, y); g.translate(0, (1 - eo(clamp(a * 1.6))) * -30); lift(g, 12, 0.45); g.fillStyle = col; rr(g, -w / 2, 0, w, 120, 6); g.fill(); flat(g);
  g.fillStyle = INK; for (let j = 0; j < 14; j++) g.fillRect(-w / 2 + 16 + j * 6, 22, j % 3 ? 2 : 4, 76);
  txt(g, plain, 50, 46, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 50, 92, 24, { color: '#5A3A10', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function receipt(g, x, y, lines, a) { if (a <= 0) return; const w = 360, h = 70 + lines.length * 52, k = eo(a); g.save(); g.fillStyle = '#2A2420'; rr(g, x - w / 2 - 20, y - 30, w + 40, 40, 12); g.fill();
  g.beginPath(); g.rect(x - w / 2 - 10, y, w + 20, h * k + 4); g.clip(); g.fillStyle = CREAM; g.fillRect(x - w / 2, y + h * (k - 1), w, h);
  lines.forEach((l, i) => txt(g, l, x, y + h * (k - 1) + 52 + i * 52, i === lines.length - 1 ? 44 : 30, { color: i === lines.length - 1 ? RED : INK, align: 'center', fam: 'JBMono', wt: 800 })); g.restore(); }
function bubble(g, x, y, s, a, w = 700) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -64, w, 128, 26); g.fill(); g.beginPath(); g.moveTo(w / 2 - 70, 60); g.lineTo(w / 2 - 20, 118); g.lineTo(w / 2 - 140, 62); g.fill(); flat(g);
  txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
const SEED = () => (globalThis.STYLE || {}).cast_seed || 's2';

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); C.fixed = true;
  const keys = [[0, { x: TABLE + 40, y: 300, dolly: 0.25 }], [C.s2 - 0.1, { x: TABLE + 20, y: 300, dolly: 0.3 }, 'lin'],
    [C.s2 + 1.4, { x: TABLE, y: Y(-0.9), dolly: -0.9 }, 'o'], [C.s3 - 0.1, { x: TABLE + 30, y: Y(-0.92), dolly: -0.92 }, 'lin'],
    [C.doorW + 0.8, { x: FRONT + 40, y: Y(-0.15), dolly: -0.15, rot: -0.01 }, 'io'], [C.webW - 0.1, { x: FRONT + 60, y: Y(-0.12), dolly: -0.12 }, 'lin'],
    [C.webW + 0.9, { x: BACK + 60, y: Y(-0.15), dolly: -0.15, rot: 0.012 }, 'io'], [C.s4 - 0.1, { x: BACK + 80, y: Y(-0.12), dolly: -0.12 }, 'lin'],
    [C.s4 + 1.2, { x: TABLE, y: Y(0.18) - 40, dolly: 0.18 }, 'io'], [C.s5 - 0.1, { x: TABLE + 10, y: Y(0.22) - 40, dolly: 0.22 }, 'lin'],
    [C.s5 + 0.8, { x: FRONT + 300, y: Y(0.0), dolly: 0.0 }, 'io'], [C.s6 - 0.1, { x: TABLE - 100, y: Y(0.02), dolly: 0.02 }, 'lin'],
    [C.s6 + 0.8, { x: BACK - 200, y: Y(0.0), dolly: 0.0, rot: 0.014 }, 'io'], [C.s7 - 0.1, { x: TABLE + 100, y: Y(0.05), dolly: 0.05, rot: -0.006 }, 'lin'],
    [C.s7 + 1.2, { x: TABLE, y: Y(-0.45) - 60, dolly: -0.45 }, 'io'], [C.s8 - 0.1, { x: TABLE + 40, y: Y(-0.45) - 60, dolly: -0.45 }, 'lin'],
    [C.s8 + 1.4, { x: ZDOOR + 200, y: Y(-0.7), dolly: -0.7, rot: 0.01 }, 'io'], [C.s9 - 0.1, { x: ZDOOR + 260, y: Y(-0.72), dolly: -0.72 }, 'lin'],
    [C.s9 + 1.6, { x: 700, y: Y(-1.25) - 40, dolly: -1.25 }, 'o'], [C.end, { x: 680, y: Y(-1.3) - 40, dolly: -1.3 }]];
  const cam = camAt(keys, t);
  shop(g, cam); keyLight(g, { x: 200, y: 240, r: 1500, warm: 'rgba(255,180,110,0.12)' });
  layer(g, cam, 1, g2 => { floor(g2); counter(g2, t); van(g2, t); extraDoors(g2, t); stamp(g2, t); boxes(g2, t); });
  const sd = SEED();
  if (t < C.s2) { stickers(g, ['Client says:', 'web orders lose our field'], 330, 68, -1, t, ['web']);
    card(g, 1000, 'SALES ORDERS · ZZ_SALES_REP', [['4711', 'VA01', 'R-17'], ['4712', 'WEB', '(empty)'], ['4713', 'VA01', 'R-08'], ['4714', 'WEB', '(empty)']], 1, { ring: SAFF }); }
  else if (t < C.s3) { stickers(g, ['Same customer.', 'Why empty?'], 330, 76, C.s2 + 0.05, t, ['why']);
    const fa = seg(t, C.s2, C.s2 + 0.4); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 860, 1180, 1.2, t, 'boss', sd, { pose: 'point', mood: 'angry', look: -1 }); g.restore(); }
    bubble(g, 470, 1000, 'Why only web orders?', seg(t, C.askW, C.askW + 0.4), 640);
    receipt(g, 330, 1130, ['COMMISSION', 'web orders', 'Rs 0'], seg(t, C.zeroW - 0.3, C.zeroW + 0.6)); }
  else if (t < C.s4) { stickers(g, ['Two doors,', 'one save'], 330, 80, C.s3 + 0.05, t, ['two']);
    label(g, CX, 1010, 'A person types it', 'VA01 · the screen', seg(t, C.doorW - 0.1, C.doorW + 0.5), TEAL);
    label(g, CX, 1180, 'Another system calls it', 'BAPI · a function', seg(t, C.webW + 0.3, C.webW + 0.9)); }
  else if (t < C.s5) { stickers(g, ['Our code sits', 'in the save'], 330, 78, C.s4 + 0.05, t, ['save']);
    label(g, CX, 1020, 'Your code inside SAP’s save', 'USER EXIT · MV45AFZZ', seg(t, C.exitW, C.exitW + 0.6), SAFF);
    label(g, CX, 1200, 'Both doors pass it', 'every order', seg(t, C.bothW, C.bothW + 0.6), YEL); }
  else if (t < C.s6) { stickers(g, ['What a junior', 'checks'], 330, 78, C.s5 + 0.05, t, ['junior']);
    const fa = seg(t, C.s5, C.s5 + 0.4); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 170, 700, 0.95, t, 'dev', sd + 'j', { pose: t > C.flipW ? 'facepalm' : 'type', mood: t > C.flipW ? 'sweat' : 'neutral' }); g.restore(); }
    card(g, 1000, "JUNIOR'S CHECKLIST", ['[x] customer is fine', '[x] order type is fine', '[x] tested in VA01: works'], seg(t, C.s5 + 0.3, C.s5 + 0.7), { reveal: i => seg(t, C.s5 + 0.5 + i * 0.5, C.s5 + 0.8 + i * 0.5), flip: seg(t, C.flipW, C.flipW + 0.5) }); }
  else if (t < C.s7) { stickers(g, ['The real cause'], 330, 84, C.s6 + 0.05, t, ['cause']);
    card(g, 1000, 'MV45AFZZ · USEREXIT_SAVE_DOCUMENT_PREPARE', ["IF sy-tcode = 'VA01'.", '  vbak-zzsalesrep = lv_rep.', 'ENDIF.'], seg(t, C.s6 + 0.2, C.s6 + 0.6), { ring: RED, hl: i => i === 0 && t > C.ifW });
    scribble(g, 112, 1130, 410, seg(t, C.ifW, C.ifW + 0.6));
    label(g, CX, 1310, 'The transaction the user started', 'SY-TCODE', seg(t, C.tcW, C.tcW + 0.6), RED); }
  else if (t < C.s8) { stickers(g, ['Check the rule,', 'not the screen'], 330, 76, C.s7 + 0.05, t, ['rule']);
    card(g, 1000, 'THE FIX', ['" every door, every order', "IF t180-trtyp = 'H'.  \" create", '  vbak-zzsalesrep = lv_rep.', 'ENDIF.'], seg(t, C.fixW - 0.3, C.fixW + 0.1), { ring: TEAL, hl: i => i === 1 && t > C.trW });
    label(g, CX, 1340, 'H = create · V = change', 'T180-TRTYP', seg(t, C.trW + 0.3, C.trW + 0.9), TEAL); }
  else if (t < C.s9) { stickers(g, ['More doors', 'that never say VA01'], 330, 70, C.s8 + 0.05, t, ['va01']);
    label(g, CX, 1030, 'A Z copy of VA01', 'sy-tcode = ZVA01', seg(t, C.zW, C.zW + 0.6), RED); label(g, CX, 1200, 'The newer Fiori app', 'no VA01 at all', seg(t, C.fW, C.fW + 0.6), RED); }
  else { stickers(g, ['User exits run', 'for every door'], 330, 74, C.s9 + 0.05, t, ['every']);
    [['Every door passes the exit', 'VA01 · BAPI · Fiori'], ['Never trust it for rules', 'SY-TCODE'], ['Create or change?', 'T180-TRTYP']].forEach(([a, b], i) => label(g, CX, 600 + i * 165, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [YEL, RED, TEAL][i]));
    const fa = seg(t, C.ask - 0.3, C.ask + 0.2); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 880, 1200, 1.0, t, 'boss', sd, { pose: 'cheer', mood: 'happy' }); g.restore(); }
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = YEL; g.font = '800 36px InterTight'; const s = 'Which SY field fools freshers?'; const w = g.measureText(s).width + 64; rr(g, CX - 80 - w / 2, 1150, w, 76, 38); g.fill(); txt(g, s, CX - 80, 1189, 36, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05], ['land', s.t0 + 0.25]]),
  ask: S(2, s => { C.askW = K(s, 'why', 0.35); C.zeroW = Math.max(C.askW + 1.0, K(s, 'zero', 0.85, C.askW)); return [['pop', C.askW], ['error', C.zeroW]]; }),
  doors: S(3, s => { C.doorW = K(s, 'typed', 0.3); C.webW = Math.max(C.doorW + 1.6, K(s, 'web', 0.6, C.doorW)); return [['snap', C.doorW], ['snap', C.webW]]; }),
  exit: S(4, s => { C.exitW = K(s, 'exit', 0.25); C.bothW = Math.max(C.exitW + 1.2, K(s, 'every', 0.75, C.exitW)); return [['pop', C.exitW], ['tick', C.bothW]]; }),
  junior: S(5, s => { C.flipW = Math.max(s.t0 + 2.4, K(s, 'works', 0.85)); return [['tick', s.t0 + 0.5], ['tick', s.t0 + 1.0], ['tick', s.t0 + 1.5], ['error', C.flipW]]; }),
  cause: S(6, s => { C.ifW = K(s, 'equals', 0.25); C.tcW = Math.max(C.ifW + 1.0, K(s, 'transaction', 0.5, C.ifW)); return [['snap', C.ifW], ['pop', C.tcW], ['error', s.t1 - 1.0]]; }),
  fix: S(7, s => { C.fixW = s.t0 + 0.4; C.trW = Math.max(C.fixW + 1.5, K(s, 'create', 0.6, s.t0 + 2)); return [['land', C.fixW], ['snap', C.trW]]; }),
  trap: S(8, s => { C.zW = K(s, 'copy', 0.4); C.fW = Math.max(C.zW + 0.8, K(s, 'fiori', 0.75, C.zW)); return [['error', C.zW], ['error', C.fW]]; }),
  recap: S(9, s => { C.rc = seqCues(s, ['every', 'never', 'use'], 0.05, 0.3); C.ask = K(s, 'which', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
