// "Interviewer asks: what's the difference between a BAPI and a BAdI?" (cinematic engine, 10 Dec 2026)
// CREATIVE DIRECTION: "The restaurant". Analogy used from start to end: a restaurant. A BAPI is the ORDER WINDOW: your
// program walks up and orders a standard dish (create a sales order) - you call SAP, then ring the bell (commit) or
// nothing is kept. A BAdI is an empty SLOT in the kitchen's own recipe ("add your step here"): when the chef reaches it,
// SAP calls your code. One continuous restaurant wall: window on the left, chalk sign in the middle, recipe board on the
// right; the camera travels between them.
// Art: terracotta wall, dark wood counter and floor, black chalkboards with chalk lettering, cream order tickets,
// butter yellow and mint accents, warm pendant lamps.
// Motion: headline LETTERS FALL into place and bounce; the wrong answer is WIPED OFF a chalkboard by a duster; objects
// SLIDE through the window / into the slot; emphasis is a CHALK CIRCLE drawn around the key thing; numbers are not used,
// labels are chalk-on-slate tags.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette, TR } from './_depth.js';
const { cue, seqCues } = H_;
const TERRA = '#C2573A', TERRA2 = '#A94A31', WOOD = '#2A1F1A', WOOD2 = '#3B2C24', CREAM = '#F6E7C8', BUT = '#FFC94A', MINT = '#7ED3B2', SLATE = '#1E2422', CHALK = '#EDEDE6', INK = '#2A1F1A', RED = '#E5484D';
const C = {}, TAU = Math.PI * 2;
const WX = -800, BX = 800;   // order window, recipe board (world x)

// ───────── kit ─────────
function wall(g, cam) { g.fillStyle = TERRA; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.2, g2 => { g2.fillStyle = TERRA2; for (let x = -3000; x < 3000; x += 180) for (let y = -2000; y < 1400; y += 90) g2.fillRect(x + ((y / 90) % 2) * 90, y, 170, 82); }, { dof: 0.4 });
  layer(g, cam, 1.6, g2 => { [-1400, -400, 400, 1400].forEach(x => { g2.strokeStyle = '#1a1210'; g2.lineWidth = 4; g2.beginPath(); g2.moveTo(x, -2000); g2.lineTo(x, -760); g2.stroke(); g2.fillStyle = WOOD; g2.beginPath(); g2.moveTo(x - 70, -700); g2.lineTo(x + 70, -700); g2.lineTo(x + 40, -760); g2.lineTo(x - 40, -760); g2.fill();
    const gr = g2.createRadialGradient(x, -690, 0, x, -690, 420); gr.addColorStop(0, 'rgba(255,214,140,0.35)'); gr.addColorStop(1, 'rgba(255,214,140,0)'); g2.fillStyle = gr; g2.fillRect(x - 420, -690, 840, 600); }); }, { dof: 0.5 });
}
function floor(g) { g.fillStyle = WOOD; g.fillRect(-3000, 520, 6000, 1400); g.fillStyle = WOOD2; for (let x = -3000; x < 3000; x += 220) g.fillRect(x, 520, 6, 1400); }
function chalkTxt(g, s, x, y, px, o = {}) { txt(g, s, x, y, px, { fam: 'InterTight', wt: 800, color: CHALK, ...o }); }
function slate(g, w, h) { lift(g, 22); g.fillStyle = WOOD2; rr(g, -w / 2 - 18, -h / 2 - 18, w + 36, h + 36, 12); g.fill(); flat(g); g.fillStyle = SLATE; rr(g, -w / 2, -h / 2, w, h, 6); g.fill();
  g.fillStyle = 'rgba(237,237,230,0.05)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(-w / 3 + i * w / 7, -h / 4 + (i % 2) * h / 3, w / 6, h / 10, 0.3, 0, TAU); g.fill(); } }
function fallLetters(g, s, x, y, px, k, { color = CHALK, hl = false, align = 'center', wt = 900 } = {}) {   // headline: letters fall into place one by one and bounce
  g.save(); g.font = `${wt} ${px}px InterTight`; const tot = g.measureText(s).width; let xx = align === 'center' ? x - tot / 2 : x; const n = s.length;
  for (let i = 0; i < n; i++) { const ch = s[i], cw = g.measureText(ch).width, a = clamp(k * (n * 0.55 + 4) - i * 0.55); if (a > 0 && ch !== ' ') { const b = back(a, 2.2); g.save(); g.globalAlpha = clamp(a * 4);
    txt(g, ch, xx, y - (1 - b) * 220 * (1 - a * 0.3), px, { color: hl ? BUT : color, wt }); g.restore(); } xx += cw; } g.restore(); }
function chip(g, s, x, y, col = BUT, tc = INK, px = 30) { g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width + 56; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 1, px, { color: tc, align: 'center', wt: 800, ls: 2 }); }
function ticket(g, lines, { w = 380, title = 'ORDER', col = CREAM } = {}) { const h = 70 + lines.length * 40; lift(g, 14); g.fillStyle = col; g.beginPath(); g.moveTo(-w / 2, -h / 2);
  for (let x = -w / 2; x <= w / 2; x += 20) g.lineTo(x, -h / 2 + (((x / 20) | 0) % 2 ? 6 : 0)); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.closePath(); g.fill(); flat(g);
  txt(g, title, -w / 2 + 22, -h / 2 + 34, 24, { color: '#9A7E62', wt: 900, ls: 3 }); lines.forEach((l, i) => txt(g, l, -w / 2 + 22, -h / 2 + 80 + i * 40, 26, { color: INK, wt: 800, fam: 'JBMono' })); }
function chalkCircle(g, x, y, rx, ry, k) { if (k <= 0) return; g.save(); g.strokeStyle = BUT; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); const n = 60; for (let i = 0; i <= n * k; i++) { const a = -Math.PI / 2 + i / n * TAU * 1.08, j = 1 + 0.04 * Math.sin(i * 1.7);
  const px = x + Math.cos(a) * rx * j, py = y + Math.sin(a) * ry * j; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); }
function arrow(g, x1, y1, x2, y2, k, col = BUT, wd = 10) { if (k <= 0) return; const x = lerp(x1, x2, k), y = lerp(y1, y2, k), a = Math.atan2(y2 - y1, x2 - x1); g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = wd; g.lineCap = 'round'; g.setLineDash([26, 18]);
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x, y); g.stroke(); g.setLineDash([]); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(10, 0); g.lineTo(-30, -24); g.lineTo(-30, 24); g.closePath(); g.fill(); g.restore(); }
function label2(g, n, plain, term, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(CX, 315); g.rotate(-0.012); lift(g, 16); g.fillStyle = WOOD2; rr(g, -505, -95, 1010, 190, 10); g.fill(); flat(g); g.fillStyle = SLATE; rr(g, -490, -80, 980, 160, 6); g.fill(); g.restore();
  g.save(); g.globalAlpha = a; fallLetters(g, n, 110, 300, 96, a, { color: BUT, align: 'left' }); g.restore();
  g.save(); g.globalAlpha = seg(a, 0.3, 1); chalkTxt(g, plain, 220, 290, 48, { wt: 900 }); txt(g, term, 220, 350, 27, { color: MINT, fam: 'JBMono', wt: 800 }); g.restore(); }
function laptop(g, mood) { lift(g, 14); g.fillStyle = '#3A3F4A'; rr(g, -120, -170, 240, 160, 12); g.fill(); g.fillStyle = '#7FB4FF'; rr(g, -104, -156, 208, 132, 6); g.fill(); g.fillStyle = '#5A606C'; g.beginPath(); g.moveTo(-150, -10); g.lineTo(150, -10); g.lineTo(170, 14); g.lineTo(-170, 14); g.fill(); flat(g);
  g.fillStyle = INK; g.beginPath(); g.arc(-36, -100, 10, 0, TAU); g.arc(36, -100, 10, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, -78, 26, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  txt(g, 'YOUR PROGRAM', 0, 50, 26, { color: CREAM, wt: 900, align: 'center', ls: 2 }); }

function recipe(g, t) {   // SAP's own recipe board with the empty slot
  slate(g, 560, 720); chalkTxt(g, "SAP's recipe", 0, -300, 44, { align: 'center', wt: 900 }); chalkTxt(g, 'save a sales order', 0, -250, 30, { align: 'center', color: '#BFC2BA' });
  const rows = [['1', 'Check the price'], ['2', 'Check the stock'], null, ['3', 'Save the order']];
  rows.forEach((r, i) => { const y = -150 + i * 120; if (!r) { g.save(); g.setLineDash([16, 12]); g.strokeStyle = BUT; g.lineWidth = 5; rr(g, -240, y - 44, 480, 88, 12); g.stroke(); g.restore();
      const fill = seg(t, C.plugW - 0.2, C.plugW + 0.6); if (fill < 1) chalkTxt(g, 'add your step here', 0, y, 32, { align: 'center', color: BUT, wt: 800 }); return; }
    chalkTxt(g, r[0], -220, y, 44, { color: MINT, wt: 900 }); chalkTxt(g, r[1], -170, y, 36); });
  // chef's pointer travels down the recipe
  const p = t < C.s5 ? 0 : seg(t, C.s5 + 0.6, C.slotW); const py = -150 + lerp(0, 240, eio(p));
  if (t > C.s5 + 0.3) { g.save(); g.translate(-300, py); g.fillStyle = BUT; g.beginPath(); g.moveTo(30, 0); g.lineTo(-10, -22); g.lineTo(-10, 22); g.closePath(); g.fill(); g.restore(); }
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -330, dolly: 0.45, rot: 0.03 }], [C.s2 - 0.2, { x: 0, y: -330, dolly: 0.5, rot: 0 }, 'o'],
    [C.s2 + 1.6, { x: 0, y: -60, dolly: -0.9 }, 'io'], [C.s3 - 0.3, { x: 0, y: -60, dolly: -0.86 }],
    [C.s3 + 1.0, { x: WX - 140, y: -20, dolly: 0.12, rot: -0.01 }, 'io'], [C.s4 - 0.3, { x: WX - 120, y: -20, dolly: 0.15 }],
    [C.s4 + 0.9, { x: WX + 60, y: 40, dolly: 0.3, rot: 0.01 }, 'io'], [C.s5 - 0.25, { x: WX + 80, y: 40, dolly: 0.34 }],
    [C.s5 + 0.45, { x: BX, y: -40, dolly: 0.12, rot: 0 }, 'i'], [C.s6 - 0.3, { x: BX, y: -40, dolly: 0.14 }],
    [C.s6 + 0.9, { x: BX, y: 60, dolly: 0.18, rot: -0.008 }, 'io'], [C.s7 - 0.3, { x: BX, y: 60, dolly: 0.21 }],
    [C.s7 + 1.0, { x: 0, y: -60, dolly: -0.9 }, 'io'], [C.end, { x: 0, y: -40, dolly: -0.95 }]];
  const cam = camAt(keys, t);
  wall(g, cam);
  layer(g, cam, 1, g2 => {
    floor(g2);
    // centre: the chalk sign BAPI vs BAdI
    g2.save(); g2.translate(0, -330); slate(g2, 560, 300); chalkTxt(g2, 'BAPI', -130, -20, 92, { align: 'center', wt: 900, color: MINT }); chalkTxt(g2, 'vs', 0, -10, 40, { align: 'center', color: '#BFC2BA' }); chalkTxt(g2, 'BAdI', 140, -20, 92, { align: 'center', wt: 900, color: BUT });
    chalkTxt(g2, "today's special", 0, 90, 30, { align: 'center', color: '#BFC2BA' }); g2.restore();
    // two directions (idea)
    if (t > C.s2 && t < C.s3 + 0.6) { const a = seg(t, C.oppW - 0.1, C.oppW + 0.8), fade = 1 - seg(t, C.s3, C.s3 + 0.6); g2.save(); g2.globalAlpha = fade;
      arrow(g2, -560, 60, 560, 60, a, MINT, 14); arrow(g2, 560, 240, -560, 240, seg(t, C.oppW + 0.5, C.oppW + 1.3), BUT, 14);
      if (a > 0.5) chalkBubble(g2, 'you call SAP', 0, 0, MINT); if (seg(t, C.oppW + 0.5, C.oppW + 1.3) > 0.5) chalkBubble(g2, 'SAP calls you', 0, 300, BUT); g2.restore(); }
    // left: order window + counter + bell
    g2.save(); g2.translate(WX, 0); lift(g2, 20); g2.fillStyle = WOOD2; rr(g2, -280, -240, 560, 460, 14); g2.fill(); flat(g2); g2.fillStyle = '#18120F'; rr(g2, -240, -200, 480, 360, 8); g2.fill();
    g2.fillStyle = MINT; g2.beginPath(); g2.moveTo(-300, -240); g2.lineTo(300, -240); g2.lineTo(270, -320); g2.lineTo(-270, -320); g2.fill(); txt(g2, 'ORDER HERE', 0, -280, 34, { color: INK, wt: 900, align: 'center', ls: 4 });
    g2.fillStyle = WOOD; g2.fillRect(-330, 160, 660, 50); g2.restore();
    g2.save(); g2.translate(WX - 420, 120); laptop(g2); g2.restore();
    // s1: the order ticket goes in, the dish comes back
    if (t > C.s3 - 0.1 && t < C.s5) { const go = eio(seg(t, C.s3 + 0.5, C.callW + 0.4)), back_ = eio(seg(t, C.dishW - 0.3, C.dishW + 0.6)); g2.save();
      g2.translate(lerp(WX - 420, WX + 40, go), lerp(-260, -60, go)); g2.rotate(lerp(-0.08, 0.02, go)); g2.globalAlpha = 1 - seg(back_, 0.6, 1) * 0.0; ticket(g2, ["CALL FUNCTION", "'BAPI_SALESORDER_", " CREATEFROMDAT2'"], { w: 420, title: 'ORDER' }); g2.restore();
      if (back_ > 0) { g2.save(); g2.translate(lerp(WX + 60, WX - 300, back_), 120); lift(g2, 12); g2.fillStyle = CREAM; g2.beginPath(); g2.ellipse(0, 0, 150, 40, 0, 0, TAU); g2.fill(); flat(g2); g2.fillStyle = BUT; g2.beginPath(); g2.ellipse(0, -14, 90, 26, 0, 0, TAU); g2.fill();
        txt(g2, 'Order 12345 ✓', 0, -80, 30, { color: CREAM, wt: 900, align: 'center' }); g2.restore(); } }
    // s2: other systems order at the same window; the bell = commit
    if (t > C.s4 - 0.1 && t < C.s5 + 0.3) { ['Website', 'Mobile app'].forEach((n, i) => { const a = eo(seg(t, C.outW - 0.2 + i * 0.35, C.outW + 0.5 + i * 0.35)); if (a <= 0) return; g2.save(); g2.translate(lerp(WX - 700, WX - 380 + i * 30, a), -330 + i * 150); g2.rotate(0.05 - i * 0.08); g2.scale(0.75, 0.75); ticket(g2, ['create order'], { w: 300, title: n.toUpperCase() }); g2.restore(); });
      const b = seg(t, C.bellW - 0.2, C.bellW + 0.3), ring = Math.sin(seg(t, C.bellW, C.bellW + 1.2) * Math.PI * 8) * (1 - seg(t, C.bellW, C.bellW + 1.2)); g2.save(); g2.translate(WX + 200, 150); g2.scale(back(b, 2), back(b, 2)); g2.rotate(ring * 0.25);
      if (b > 0) { lift(g2, 10); g2.fillStyle = BUT; g2.beginPath(); g2.arc(0, -10, 60, Math.PI, 0); g2.lineTo(70, 0); g2.lineTo(-70, 0); g2.closePath(); g2.fill(); g2.fillStyle = '#C9C2B4'; g2.fillRect(-80, 0, 160, 12); g2.beginPath(); g2.arc(0, -76, 10, 0, TAU); g2.fill(); flat(g2); } g2.restore();
      if (b > 0) { g2.save(); g2.globalAlpha = clamp(b * 2); g2.translate(WX + 200, 270); lift(g2, 8); g2.fillStyle = CREAM; rr(g2, -230, -30, 460, 60, 30); g2.fill(); flat(g2); txt(g2, 'BAPI_TRANSACTION_COMMIT', 0, 2, 24, { color: INK, wt: 900, align: 'center', fam: 'JBMono' }); g2.restore(); } }
    // right: the kitchen recipe board
    g2.save(); g2.translate(BX, -40); recipe(g2, t); g2.restore();
    g2.save(); g2.translate(BX + 380, 300); g2.fillStyle = '#C9C2B4'; g2.beginPath(); g2.ellipse(0, 0, 120, 30, 0, 0, TAU); g2.fill(); g2.fillStyle = '#8E877A'; g2.fillRect(-120, -100, 240, 100); g2.restore();
    // s3/s4: your code card slides into the slot
    const slotY = -40 - 150 + 240; if (t > C.s5 + 0.2) { const k = eio(seg(t, C.plugW - 0.4, C.plugW + 0.5)); const vis = seg(t, C.sauceW - 0.2, C.sauceW + 0.4);
      if (vis > 0) { g2.save(); g2.translate(lerp(BX + 760, BX, k), slotY + lerp(-200, 0, k)); g2.rotate(lerp(0.1, 0, k)); g2.globalAlpha = clamp(vis * 2); lift(g2, 16); g2.fillStyle = CREAM; rr(g2, -236, -42, 472, 84, 10); g2.fill(); flat(g2);
        txt(g2, k < 0.5 ? 'your sauce' : 'YOUR CODE: extra check', 0, 2, 30, { color: INK, wt: 900, align: 'center' }); g2.restore(); } }
    if (t > C.s6 && t < C.s7 + 0.4) { const a = seg(t, C.s6 + 0.3, C.s6 + 0.9); g2.save(); g2.globalAlpha = clamp(a * 2) * (1 - seg(t, C.s7, C.s7 + 0.4)); g2.translate(BX, slotY + 215); lift(g2, 14); g2.fillStyle = '#20252B'; rr(g2, -250, -62, 500, 136, 12); g2.fill(); flat(g2);
      ['IF discount > 20.', '  " stop the save', 'ENDIF.'].forEach((l, i) => { const r = seg(t, C.s6 + 0.6 + i * 0.25, C.s6 + 0.9 + i * 0.25); g2.globalAlpha = r * clamp(a * 2); txt(g2, l, -220, -28 + i * 36, 26, { color: i === 1 ? '#8FA29A' : MINT, wt: 800, fam: 'JBMono' }); }); g2.restore();
      const sealK = seg(t, C.untW - 0.1, C.untW + 0.5); if (sealK > 0) { g2.save(); g2.translate(BX + 200, -40 - 330); const s = back(sealK, 2); g2.scale(s, s); g2.rotate(-0.12); g2.fillStyle = MINT; g2.beginPath(); g2.arc(0, 0, 80, 0, TAU); g2.fill(); txt(g2, 'SAP CODE', 0, -14, 22, { color: INK, wt: 900, align: 'center' }); txt(g2, 'UNTOUCHED', 0, 16, 22, { color: INK, wt: 900, align: 'center' }); g2.restore(); } }
  });
  keyLight(g, { x: 260, y: 300, r: 1500, warm: 'rgba(255,222,170,0.14)' });
  // emphasis: chalk circle (screen space) around the slot / the commit bell
  if (t > C.s4 && t < C.s5) chalkCircle(g, 540 + (WX + 200 - cam.x) * (1 / (1 - cam.dolly)), 960 + (150 - cam.y) * (1 / (1 - cam.dolly)) - 20, 140, 120, seg(t, C.bellW + 0.2, C.bellW + 0.9));
  if (t > C.s5 && t < C.s6) chalkCircle(g, 540 + (BX - cam.x) * (1 / (1 - cam.dolly)), 960 + (slotYw() - cam.y) * (1 / (1 - cam.dolly)), 330, 80, seg(t, C.slotW - 0.1, C.slotW + 0.6));
  // tip: the two directions, big, on a dimmed frame
  if (t > C.s7 && t < C.s8) { const a = seg(t, C.s7 + 0.1, C.s7 + 0.6) * (1 - seg(t, C.s8 - 0.3, C.s8)); g.save(); g.fillStyle = `rgba(20,14,12,${0.6 * a})`; g.fillRect(0, 0, W, H); g.restore();
    [['BAPI', 'You', 'SAP', MINT, C.youW], ['BAdI', 'SAP', 'You', BUT, C.sapW]].forEach(([n, from, to, col, w], i) => { const k = seg(t, w - 0.2, w + 0.6); if (k <= 0) return; const y = 760 + i * 330; g.save(); g.globalAlpha = a; g.translate(0, (1 - eo(k)) * 80); lift(g, 16); g.fillStyle = SLATE; rr(g, 70, y - 130, 940, 260, 18); g.fill(); flat(g);
      txt(g, n, 120, y - 70, 60, { color: col, wt: 900 }); txt(g, from, 200, y + 40, 64, { color: CHALK, wt: 900, align: 'center' }); arrow(g, 330, y + 40, 760, y + 40, eo(seg(t, w, w + 0.7)), col, 12); txt(g, to, 880, y + 40, 64, { color: CHALK, wt: 900, align: 'center' });
      txt(g, i ? 'SAP calls your code' : 'you call SAP', 1000, y - 70, 32, { color: '#BFC2BA', wt: 800, align: 'right' }); g.restore(); }); }
  // 2D text (top band, clear of the captions)
  if (t < C.s2) { chip(g, 'INTERVIEW QUESTION', CX, 230);
    if (t < C.most - 0.2) { fallLetters(g, "What's the difference", CX, 340, 62, seg(t, -1.0, 0.35)); fallLetters(g, 'BAPI vs BAdI?', CX, 440, 84, seg(t, -0.8, 0.5), { hl: true }); }
    else { txt(g, 'Most freshers say', CX, 320, 44, { color: CREAM, align: 'center', wt: 800 });
      g.save(); g.translate(CX, 455); lift(g, 14); g.fillStyle = WOOD2; rr(g, -470, -78, 940, 156, 10); g.fill(); flat(g); g.fillStyle = SLATE; rr(g, -455, -63, 910, 126, 6); g.fill();
      const e = seg(t, C.oppW0 - 0.1, C.oppW0 + 0.7); g.save(); g.beginPath(); g.rect(-455 + 910 * eio(e), -63, 910, 126); g.clip(); chalkTxt(g, '“Same thing, one letter off.”', 0, 2, 46, { align: 'center', wt: 900 }); g.restore();
      if (e > 0 && e < 1) { const dx = -455 + 910 * eio(e); g.fillStyle = 'rgba(237,237,230,0.12)'; g.fillRect(-455, -63, dx + 455, 126); g.save(); g.translate(dx, 0); g.rotate(0.08); lift(g, 10); g.fillStyle = '#8B5E3C'; rr(g, -50, -70, 100, 140, 14); g.fill(); g.fillStyle = '#EDE6D6'; g.fillRect(-50, 40, 100, 30); flat(g); g.restore(); }
      g.restore(); if (e >= 1) fallLetters(g, "They're opposites.", CX, 455, 64, seg(t, C.oppW0 + 0.6, C.oppW0 + 1.2), { hl: true }); } }
  else if (t < C.s3) { chip(g, 'FIRST, THE SIMPLE IDEA', CX, 230, MINT, INK);
    if (t < C.restW - 0.2) { fallLetters(g, 'Both work with', CX, 340, 58, seg(t, C.s2 + 0.2, C.s2 + 0.9)); fallLetters(g, "SAP's standard code", CX, 425, 58, seg(t, C.s2 + 0.6, C.s2 + 1.3), { hl: true }); }
    else { fallLetters(g, 'Think of a', CX, 340, 58, seg(t, C.restW - 0.2, C.restW + 0.4)); fallLetters(g, 'restaurant', CX, 430, 80, seg(t, C.restW, C.restW + 0.7), { hl: true }); } }
  else if (t < C.s7) { const L = [['1', 'You order a standard dish', 'BAPI · you call SAP'], ['2', 'Then ring the bell to save', 'BAPI_TRANSACTION_COMMIT'], ['3', "An empty slot in SAP's recipe", 'BAdI · SAP calls your code'], ['4', 'Plug your code into the slot', 'SE18 find · SE19 implement']];
    const st = [C.s3, C.s4, C.s5, C.s6]; let i = 0; while (i < 3 && t >= st[i + 1]) i++; label2(g, L[i][0], L[i][1], L[i][2], seg(t, st[i], st[i] + 0.5)); }
  else if (t < C.s8) { chip(g, 'THE LINE THAT GETS YOU HIRED', CX, 230); fallLetters(g, 'Who calls whom?', CX, 360, 70, seg(t, C.s7 + 0.2, C.s7 + 0.9), { hl: true }); }
  else { fallLetters(g, 'BAPI vs BAdI', CX, 330, 84, seg(t, C.s8 + 0.1, C.s8 + 0.8), { hl: true });
    [['BAPI', 'order window', 'you call SAP', MINT], ['BAdI', 'slot in the recipe', 'SAP calls you', BUT]].forEach(([n, a, b, col], i) => { const k = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5); if (k <= 0) return; const y = 640 + i * 280; g.save(); g.globalAlpha = clamp(k * 2); g.translate((1 - eo(k)) * (i ? 300 : -300), 0);
      lift(g, 16); g.fillStyle = SLATE; rr(g, 80, y - 110, 920, 220, 16); g.fill(); flat(g); txt(g, n, 130, y - 40, 66, { color: col, wt: 900 }); txt(g, a, 130, y + 40, 40, { color: CHALK, wt: 800 }); txt(g, b, 960, y, 44, { color: col, wt: 900, align: 'right' }); g.restore(); });
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; chip(g, 'A check on sales order save:', CX, 1220, CREAM, INK, 34); chip(g, 'BAPI or BAdI?', CX, 1310, RED, '#fff', 40); g.restore(); } }
  vignette(g, 0.45); grain(g, t, 0.05); g.restore();
}
function slotYw() { return -40 - 150 + 240; }
function chalkBubble(g, s, x, y, col) { g.save(); g.font = '900 44px InterTight'; const w = g.measureText(s).width + 60; lift(g, 12); g.fillStyle = SLATE; rr(g, x - w / 2, y - 44, w, 88, 44); g.fill(); flat(g); txt(g, s, x, y + 2, 44, { color: col, wt: 900, align: 'center' }); g.restore(); }
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.most = K(s, 'most', 0.45); C.oppW0 = Math.max(C.most + 1.4, K(s, 'opposites', 0.85, C.most) - 0.7); return [['pop', s.t0 + 0.2], ['pop', s.t0 + 0.6], ['error', C.oppW0 + 0.2]]; }),
  idea: S(2, s => { C.oppW = K(s, 'opposite', 0.4); C.restW = Math.max(C.oppW + 1.2, K(s, 'restaurant', 0.75, C.oppW)); return [['tick', C.oppW + 0.3], ['tick', C.oppW + 0.9], ['pop', C.restW]]; }),
  s1: S(3, s => { C.callW = K(s, 'calls', 0.6); C.dishW = Math.max(C.callW + 0.6, K(s, 'back', 0.75, s.t0)); return [['land', s.t0 + 0.9], ['pop', C.dishW]]; }),
  s2: S(4, s => { C.outW = K(s, 'outside', 0.3); C.bellW = Math.max(C.outW + 1.0, K(s, 'commit', 0.65, C.outW)); return [['pop', C.outW], ['pop', C.outW + 0.35], ['tick', C.bellW + 0.1], ['tick', C.bellW + 0.4]]; }),
  s3: S(5, s => { C.slotW = Math.max(s.t0 + 1.6, K(s, 'reaches', 0.45)); C.sauceW = Math.max(C.slotW + 0.4, K(s, 'sauce', 0.65, C.slotW)); C.plugW = C.sauceW + 0.4; return [['land', s.t0 + 0.6], ['tick', C.slotW], ['pop', C.sauceW + 0.3]]; }),
  s4: S(6, s => { C.untW = K(s, 'untouched', 0.8); return [['pop', s.t0 + 0.7], ['land', C.untW + 0.1]]; }),
  tip: S(7, s => { C.youW = K(s, 'call', 0.4); C.sapW = Math.max(C.youW + 0.9, K(s, 'calls', 0.75, C.youW + 0.3)); return [['pop', C.youW], ['pop', C.sapW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['bappy', 'baddy'], 0.05, 0.3); C.ask = K(s, 'check', 0.6, C.rc[1]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
