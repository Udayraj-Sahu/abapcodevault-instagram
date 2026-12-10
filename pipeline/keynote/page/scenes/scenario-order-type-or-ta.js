// Real project scenario: "the BAPI says order type OR doesn't exist" (cinematic engine, 11 Dec 2026)
// CREATIVE DIRECTION: "Nickname vs passport". An airport terminal at night. Every SAP code has a nickname (what the screen
// shows, OR) and a passport name (what the database stores, TA). The VA01 check-in desk has a translator who turns the
// nickname into the passport name for you (the conversion exit). The BAPI is a strict automatic e-gate: it reads only the
// passport, so the nickname bounces. One continuous hall: VA01 desk on the left, the translator booth in the middle, the
// BAPI e-gate on the right, the departure board above.
// Art: graphite terminal, cool window light, signage yellow, hot pink for the stored (passport) value, sky blue for the screen.
// Motion: headlines are REVEALED BY A SCANNER LASER sweeping down; the junior's checklist is SHREDDED into strips through a
// slot; cards SLIDE IN ON A TRAY; emphasis = a pink FLOOR SPOTLIGHT ring glides under the key object; labels = BOARDING-PASS
// STUBS with a perforated edge; numbers = gate display digits.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const GR = '#16171A', GR2 = '#24262B', PAPER = '#E9ECF2', PINK = '#FF5FA2', SKY = '#5AC8FA', SIGN = '#FFCC4D', INK = '#121317', RED = '#FF4D4D', GRN = '#3DDC84', MUTE = '#8B909B';
const C = {}, TAU = Math.PI * 2;
const DESK = -820, BOOTH = 0, GATE = 820, FL = 520;

// ───────── world kit ─────────
function hall(g, cam) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0C0D10'); gr.addColorStop(1, GR); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.5, g2 => { g2.fillStyle = '#1B2A3A'; for (let i = -8; i < 9; i++) g2.fillRect(i * 420 - 180, -900, 380, 1300);   // window bays
    g2.fillStyle = 'rgba(90,200,250,0.10)'; for (let i = -8; i < 9; i++) g2.fillRect(i * 420 - 170, -890, 360, 600);
    g2.fillStyle = '#0E1620'; for (let i = -3; i < 4; i++) { const x = i * 1100 + 200; g2.beginPath(); g2.moveTo(x - 260, 240); g2.lineTo(x + 260, 220); g2.lineTo(x + 280, 250); g2.lineTo(x - 240, 262); g2.closePath(); g2.fill(); g2.fillRect(x - 40, 150, 90, 90); }   // parked planes
    g2.fillStyle = 'rgba(255,204,77,0.5)'; for (let i = 0; i < 40; i++) g2.fillRect((i * 377) % 7000 - 3500, 300 + (i % 3) * 8, 8, 8); }, { dof: 0.35 }); }
function floor(g, t) { g.fillStyle = GR2; g.fillRect(-3200, FL, 6400, 1400); g.fillStyle = 'rgba(233,236,242,0.05)'; for (let x = -3200; x < 3200; x += 160) g.fillRect(x, FL, 3, 1400);
  g.fillStyle = 'rgba(255,204,77,0.6)'; g.fillRect(-3200, FL + 120, 6400, 6); }
function counter(g, t) { const x = DESK; lift(g, 18); g.fillStyle = '#3C3F47'; rr(g, x - 230, FL - 230, 460, 230, 14); g.fill(); flat(g); g.fillStyle = SKY; g.fillRect(x - 230, FL - 230, 460, 14);
  g.fillStyle = '#2A2D34'; g.fillRect(x - 12, FL - 600, 24, 370); lift(g, 10); g.fillStyle = SIGN; rr(g, x - 150, FL - 660, 300, 90, 12); g.fill(); flat(g); txt(g, 'VA01', x, FL - 614, 54, { color: INK, align: 'center', wt: 900, ls: 4 });
  // the agent (simple cut-paper figure)
  g.fillStyle = '#3B4A7A'; rr(g, x - 60, FL - 360, 120, 140, 40); g.fill(); g.fillStyle = '#C68B5E'; g.beginPath(); g.arc(x, FL - 400, 44, 0, TAU); g.fill(); g.fillStyle = '#1A1210'; g.beginPath(); g.arc(x, FL - 412, 44, Math.PI, TAU); g.fill(); }
function booth(g, t, on) { const x = BOOTH; lift(g, 22); g.fillStyle = '#2E3038'; rr(g, x - 190, FL - 420, 380, 420, 22); g.fill(); flat(g);
  g.fillStyle = `rgba(255,95,162,${0.15 + 0.5 * on})`; rr(g, x - 160, FL - 390, 320, 200, 14); g.fill(); txt(g, 'OR', x - 80, FL - 290, 70, { color: SKY, align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, '→', x, FL - 290, 60, { color: PAPER, align: 'center', wt: 900 }); txt(g, 'TA', x + 80, FL - 290, 70, { color: PINK, align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, 'TRANSLATOR', x, FL - 140, 34, { color: PAPER, align: 'center', wt: 900, ls: 4 }); txt(g, 'conversion exit', x, FL - 94, 28, { color: MUTE, align: 'center', fam: 'JBMono', wt: 700 }); }
function egate(g, t, state, msg) { const x = GATE;   // state: 0 idle, -1 red, 1 green
  lift(g, 20); g.fillStyle = '#33363E'; rr(g, x - 210, FL - 330, 90, 330, 16); g.fill(); rr(g, x + 120, FL - 330, 90, 330, 16); g.fill(); flat(g);
  const col = state < 0 ? RED : state > 0 ? GRN : SKY; g.fillStyle = col; g.globalAlpha = 0.85; g.fillRect(x - 120, FL - 200, 240 * (state > 0 ? 0.1 : 1), 26); g.globalAlpha = 1;
  g.fillStyle = '#2A2D34'; g.fillRect(x - 10, FL - 760, 20, 430); lift(g, 16); g.fillStyle = '#0D0E11'; rr(g, x - 250, FL - 860, 500, 300, 20); g.fill(); flat(g);
  g.strokeStyle = col; g.lineWidth = 6; rr(g, x - 236, FL - 846, 472, 272, 14); g.stroke(); txt(g, 'BAPI', x, FL - 800, 40, { color: PAPER, align: 'center', wt: 900, ls: 6 });
  (msg || []).forEach((l, i) => txt(g, l, x, FL - 730 + i * 46, 34, { color: col, align: 'center', wt: 800, fam: 'JBMono' })); }
// the document "passenger": a card with nickname on the front and passport name on the back
function card(g, x, y, flip, s = 1) { g.save(); g.translate(x, y); g.scale(s * Math.max(0.03, Math.abs(Math.cos(flip * Math.PI))), s); const back = flip > 0.5;
  lift(g, 14, 0.45); g.fillStyle = back ? '#2B1830' : PAPER; rr(g, -150, -96, 300, 192, 16); g.fill(); flat(g);
  if (!back) { g.fillStyle = SKY; rr(g, -150, -96, 300, 44, { upperLeft: 16, upperRight: 16 }); g.fill(); txt(g, 'ON SCREEN', 0, -73, 22, { color: INK, align: 'center', wt: 900, ls: 3 }); txt(g, 'OR', 0, 22, 92, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); }
  else { g.fillStyle = PINK; rr(g, -150, -96, 300, 44, { upperLeft: 16, upperRight: 16 }); g.fill(); txt(g, 'IN THE DATABASE', 0, -73, 22, { color: INK, align: 'center', wt: 900, ls: 2 }); txt(g, 'TA', 0, 22, 92, { color: PINK, align: 'center', wt: 900, fam: 'JBMono' }); }
  g.restore(); }
function spot(g, x, y, a, r = 200) { if (a <= 0) return; g.save(); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,95,162,${0.45 * a})`); gr.addColorStop(1, 'rgba(255,95,162,0)');
  g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, r, r * 0.3, 0, 0, TAU); g.fill(); g.strokeStyle = `rgba(255,95,162,${0.8 * a})`; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, r * 0.8 * eo(a), r * 0.24 * eo(a), 0, 0, TAU); g.stroke(); g.restore(); }

// ───────── screen-space kit ─────────
function scanHead(g, lines, y0, px, k, hl = []) {   // a scanner laser sweeps down and reveals the text
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const hh = px * 1.22, tot = lines.length * hh + 30, sy = y0 - 10 + tot * eo(k);
  g.fillStyle = 'rgba(10,11,14,0.78)'; rr(g, 50, y0 - 20, W - 100, tot + 20, 26); g.fill();
  g.save(); g.beginPath(); g.rect(0, y0 - 20, W, sy - y0 + 20); g.clip();
  lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; l.split(' ').forEach(w => { const on = hl.includes(w.replace(/[^\w']/g, '').toLowerCase()); txt(g, w, x, y0 + hh * (i + 0.55), px, { color: on ? PINK : PAPER, wt: 900 }); x += g.measureText(w + ' ').width; }); });
  g.restore(); if (k < 1) { g.fillStyle = RED; g.shadowColor = RED; g.shadowBlur = 24; g.fillRect(60, sy, W - 120, 4); g.shadowBlur = 0; } g.restore(); }
function stub(g, x, y, plain, term, a, col = PINK) {   // boarding-pass stub label
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 120; const dx = (1 - eo(a)) * 120;
  g.translate(x - w / 2 + dx, y); lift(g, 14, 0.45); g.fillStyle = PAPER; rr(g, 0, 0, w, 120, 14); g.fill(); flat(g); g.fillStyle = col; rr(g, 0, 0, 56, 120, { upperLeft: 14, lowerLeft: 14 }); g.fill();
  g.fillStyle = GR; for (let yy = 8; yy < 120; yy += 16) { g.beginPath(); g.arc(56, yy, 3.5, 0, TAU); g.fill(); }
  txt(g, plain, 80, 48, 40, { color: INK, wt: 900 }); txt(g, term, 80, 92, 24, { color: '#B0306E', fam: 'JBMono', wt: 800 }); g.restore(); }
function checklist(g, x, y, k, shred) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3);
  const items = ['OR exists in config', 'Spelled right', 'Same client'], h = 70 + items.length * 70;
  const drawSheet = gg => { lift(gg, 16, 0.4); gg.fillStyle = PAPER; rr(gg, x, y, 560, h, 16); gg.fill(); flat(gg); txt(gg, "JUNIOR'S CHECKS", x + 30, y + 40, 26, { color: MUTE, wt: 900, ls: 3 });
    items.forEach((s, i) => { const p = clamp(k * 4 - i - 0.5); if (p <= 0) return; txt(gg, '✓', x + 40, y + 100 + i * 70, 40, { color: GRN, wt: 900 }); txt(gg, s, x + 90, y + 100 + i * 70, 36, { color: INK, wt: 800 }); }); };
  if (shred <= 0) drawSheet(g);
  else { const slotY = y + h + 40, dy = shred * (h + 60); g.fillStyle = '#0B0C0F'; rr(g, x - 30, slotY - 14, 620, 28, 14); g.fill();
    g.save(); g.beginPath(); g.rect(0, 0, W, slotY); g.clip(); g.translate(0, dy); drawSheet(g); g.restore();
    for (let i = 0; i < 10; i++) { g.save(); g.beginPath(); g.rect(x + i * 56, slotY + 14, 50, Math.min(dy, 260)); g.clip(); g.translate(Math.sin(i * 2.1) * 6, dy); drawSheet(g); g.restore(); }
    if (shred > 0.2) { g.save(); g.translate(x + 280, y - 30); g.rotate(-0.12); g.strokeStyle = RED; g.lineWidth = 7; rr(g, -150, -46, 300, 92, 12); g.stroke(); txt(g, 'NOT THE CAUSE', 0, 2, 36, { color: RED, align: 'center', wt: 900, ls: 2 }); g.restore(); } }
  g.restore(); }
function board(g, y, k, rows) {   // departure board: screen value -> stored value
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); lift(g, 20, 0.5); g.fillStyle = '#0B0C10'; rr(g, 60, y, 960, 110 + rows.length * 112, 22); g.fill(); flat(g);
  txt(g, 'ON SCREEN', 110, y + 58, 28, { color: SKY, wt: 900, ls: 3 }); txt(g, 'IN THE DATABASE', 560, y + 58, 28, { color: PINK, wt: 900, ls: 3 });
  rows.forEach(([a, b, d], i) => { const p = clamp(k * (rows.length + 1) - i - 0.6); if (p <= 0) return; const yy = y + 150 + i * 112;
    g.fillStyle = 'rgba(255,255,255,0.05)'; rr(g, 90, yy - 46, 900, 92, 12); g.fill();
    txt(g, a, 110, yy, 52, { color: PAPER, wt: 900, fam: 'JBMono' }); txt(g, '→', 470, yy, 46, { color: SIGN, wt: 900, align: 'center' });
    const n = Math.min(b.length, Math.floor(p * 8)); txt(g, b.slice(0, n) + (n < b.length ? '_' : ''), 560, yy, 52, { color: PINK, wt: 900, fam: 'JBMono' }); txt(g, d, 720, yy, 28, { color: MUTE, wt: 700 }); });
  g.restore(); }
function code(g, x, y, w, title, lines, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const h = 90 + lines.length * 52;
  lift(g, 22, 0.5); g.fillStyle = 'rgba(12,13,17,0.97)'; rr(g, x, y, w, h, 22); g.fill(); flat(g); g.fillStyle = PINK; rr(g, x, y, w, 62, { upperLeft: 22, upperRight: 22 }); g.fill(); txt(g, title, x + 28, y + 32, 28, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const p = clamp(k * lines.length * 1.2 - i); if (p <= 0) return; const s = l.slice(0, Math.ceil(l.length * p)); const cm = s.indexOf('"'); const a = cm >= 0 ? s.slice(0, cm) : s, b = cm >= 0 ? s.slice(cm) : '';
    g.font = '700 29px JBMono'; txt(g, a, x + 28, y + 116 + i * 52, 29, { color: PAPER, fam: 'JBMono', wt: 700 }); if (b) txt(g, b, x + 28 + g.measureText(a).width, y + 116 + i * 52, 29, { color: SIGN, fam: 'JBMono', wt: 700 }); });
  g.restore(); return h; }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: GATE, y: 60, dolly: 0.3 }], [C.s2 - 0.1, { x: GATE, y: 50, dolly: 0.36 }, 'lin'], [C.s2 + 1.4, { x: 0, y: -120, dolly: -0.95 }, 'o'], [C.s3 - 0.3, { x: -40, y: -120, dolly: -0.9 }],
    [C.s3 + 1.0, { x: GATE - 260, y: -40, dolly: 0.1 }, 'io'], [C.s4 - 0.3, { x: GATE - 120, y: -40, dolly: 0.2 }, 'lin'],
    [C.s4 + 1.0, { x: BOOTH, y: 190, dolly: 0.28, rot: -0.01 }, 'io'], [C.s5 - 0.3, { x: BOOTH, y: 180, dolly: 0.32, rot: 0.01 }],
    [C.s5 + 0.8, { x: -560, y: -20, dolly: -0.35 }, 'io'], [C.s6 - 0.3, { x: 560, y: -20, dolly: -0.35 }, 'io'],
    [C.s6 + 1.0, { x: 0, y: -360, dolly: -0.2 }, 'io'], [C.s7 - 0.3, { x: 60, y: -380, dolly: -0.15 }, 'lin'],
    [C.s7 + 0.8, { x: -200, y: -300, dolly: 0.1, rot: 0.02 }, 'io'], [C.s8 - 0.3, { x: 200, y: -300, dolly: 0.14, rot: -0.02 }, 'lin'],
    [C.s8 + 1.4, { x: 0, y: -260, dolly: -1.0, rot: 0 }, 'o'], [C.end, { x: 0, y: -280, dolly: -1.06 }]];
  const cam = camAt(keys, t);
  hall(g, cam); keyLight(g, { x: 860, y: 160, r: 1500, warm: 'rgba(150,210,255,0.10)' });
  const gateState = t < C.passW ? -1 : 1, msg = t < C.passW ? ['Sales document type', 'OR not defined'] : ['TA accepted', 'Order created'];
  layer(g, cam, 1, g2 => { floor(g2, t); counter(g2, t); booth(g2, t, seg(t, C.exitW, C.exitW + 0.8)); egate(g2, t, gateState, msg);
    // the document card travels: hook at the gate (bounced), cause through the booth, bapi: from desk via booth = passes; code path skips booth
    if (t < C.s2) card(g2, GATE, FL - 330 - Math.abs(Math.sin(t * 5)) * 18 * (1 - seg(t, 1.2, 2)), 0, 1);
    if (t >= C.s4 && t < C.s5) { const k = eio(seg(t, C.exitW - 0.6, C.exitW + 0.6)); card(g2, lerp(BOOTH - 420, BOOTH + 420, k), FL - 520 * 0 - 100, clamp((k - 0.4) * 5) * 1.0, 0.9); }
    if (t >= C.s5 && t < C.s6 + 0.3) { const k = eio(seg(t, C.s5 + 0.5, C.passW)); card(g2, lerp(BOOTH + 200, GATE, k), FL - 100, 1, 0.9); }
    spot(g2, GATE, FL + 20, seg(t, C.passW, C.passW + 0.6) * (1 - seg(t, C.s6, C.s6 + 0.5)), 260);
    spot(g2, BOOTH, FL + 20, seg(t, C.exitW, C.exitW + 0.6) * (1 - seg(t, C.s5, C.s5 + 0.4)), 260);
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(14,15,18,0.9)'; g2.fillRect(-4000, FL + 420, 8000, 900); g2.fillStyle = 'rgba(255,95,162,0.25)'; g2.fillRect(-4000, FL + 414, 8000, 6); }, { dof: 0.7 });   // near floor edge
  // ───────── overlays ─────────
  if (t < C.s2) { scanHead(g, ['Client says: "The BAPI', 'rejects order type OR"'], 190, 58, 1, ['or"', 'bapi']);
      const v = seg(t, C.va01W - 0.1, C.va01W + 0.5); if (v > 0) { g.save(); g.globalAlpha = v; g.fillStyle = SKY; rr(g, CX - 300, 1310, 600, 78, 39); g.fill(); txt(g, 'But OR works in VA01', CX, 1350, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  else if (t < C.s3) { scanHead(g, ['Every code has', 'two forms'], 190, 66, seg(t, C.s2 + 0.1, C.s2 + 0.9), ['two']);
      const f = seg(t, C.dbW - 0.3, C.dbW + 0.4), e = seg(t, C.s2 + 0.3, C.s2 + 0.9); if (e > 0) { g.save(); g.globalAlpha = e; card(g, CX, 640, f, 1.5); g.restore(); }
      stub(g, CX, 850, 'The nickname on screen', 'EXTERNAL VALUE', seg(t, C.seeW, C.seeW + 0.7), SKY); stub(g, CX, 1000, 'The passport in the DB', 'INTERNAL VALUE', seg(t, C.dbW + 0.2, C.dbW + 0.9));
      const a = seg(t, C.airW - 0.1, C.airW + 0.5); if (a > 0) { g.save(); g.globalAlpha = a; g.fillStyle = SIGN; rr(g, CX - 330, 1170, 660, 76, 38); g.fill(); txt(g, '✈  The gate checks the passport', CX, 1209, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  else if (t < C.s4) { scanHead(g, ['What a junior', 'checks first'], 190, 66, seg(t, C.s3 + 0.1, C.s3 + 0.9), ['junior']);
      checklist(g, 260, 760, seg(t, C.s3 + 0.4, C.s3 + 2.2), seg(t, C.stillW, C.stillW + 1.4)); }
  else if (t < C.s5) { scanHead(g, ['DB stores TA.', 'Screen shows OR.'], 190, 66, seg(t, C.s4 + 0.1, C.s4 + 1.0), ['ta.', 'or.']);
      const d = seg(t, C.gerW - 0.1, C.gerW + 0.5); if (d > 0) { g.save(); g.globalAlpha = d; g.fillStyle = 'rgba(10,11,14,0.85)'; rr(g, CX - 320, 420, 640, 70, 35); g.fill(); txt(g, 'TA = Terminauftrag (German)', CX, 456, 34, { color: PAPER, align: 'center', wt: 800 }); g.restore(); }
      stub(g, CX, 560, 'Translator in between', 'CONVERSION EXIT AUART', seg(t, C.exitW, C.exitW + 0.7)); }
  else if (t < C.s6) { scanHead(g, ['VA01 translates.', 'Your BAPI call doesn\'t.'], 190, 60, seg(t, C.s5 + 0.1, C.s5 + 1.0), ['translates.', "doesn't."]);
      stub(g, CX, 1180, 'BAPI wants the passport', "DOC_TYPE = 'TA'", seg(t, C.wantW, C.wantW + 0.7)); }
  else if (t < C.s7) { scanHead(g, ['Same trap,', 'more codes'], 190, 66, seg(t, C.s6 + 0.1, C.s6 + 0.9), ['trap,']);
      board(g, 470, seg(t, C.s6 + 0.6, C.s6 + 0.6 + (C.s7 - C.s6) * 0.75), [['OR', 'TA', 'order type'], ['SP', 'AG', 'sold-to'], ['SH', 'WE', 'ship-to'], ['PC', 'ST', 'unit: piece']]); }
  else if (t < C.s8) { g.save(); g.fillStyle = `rgba(8,8,10,${0.65 * seg(t, C.s7, C.s7 + 0.5)})`; g.fillRect(0, 0, W, H); g.restore();
      scanHead(g, ['The fix'], 190, 70, seg(t, C.s7 + 0.05, C.s7 + 0.6));
      code(g, 50, 380, 980, 'BEFORE EVERY BAPI CALL', ["CALL FUNCTION 'CONVERSION_EXIT_AUART_INPUT'", "  EXPORTING input  = 'OR'", '  IMPORTING output = lv_auart.  " TA', 'ls_header-doc_type = lv_auart.', "ls_partner-partn_role = 'AG'.  \" sold-to"], seg(t, C.s7 + 0.4, C.s7 + 0.4 + (C.s8 - C.s7) * 0.6)); }
  else { scanHead(g, ['Screen value ≠', 'database value'], 190, 66, seg(t, C.s8 + 0.05, C.s8 + 0.9), ['≠']);
      const R = [['Screen', 'OR · SP · SH · PC', SKY], ['Translator', 'conversion exit', SIGN], ['Database', 'TA · AG · WE · ST', PINK]];
      R.forEach(([a, b, c], i) => stub(g, CX, 470 + i * 160, a + ':  ' + b, i === 1 ? 'CONVERSION_EXIT_..._INPUT' : i === 0 ? 'WHAT USERS SEE' : 'WHAT BAPIs NEED', seg(t, C.rc[i] - 0.1, C.rc[i] + 0.6), c));
      const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = PINK; g.font = '800 34px InterTight'; const s = 'Ship-to inside the DB? Comment it'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1000, w, 72, 36); g.fill(); txt(g, s, CX, 1037, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.va01W = K(s, 'va01', 0.7); return [['error', s.t0 + 0.2], ['pop', C.va01W]]; }),
  idea: S(2, s => { C.seeW = K(s, 'see', 0.3); C.dbW = Math.max(C.seeW + 0.8, K(s, 'stored', 0.5, C.seeW)); C.airW = Math.max(C.dbW + 1, K(s, 'airport', 0.7, C.dbW)); return [['tick', C.seeW], ['snap', C.dbW], ['pop', C.airW]]; }),
  junior: S(3, s => { C.stillW = Math.max(s.t0 + 2.6, K(s, 'error', 0.7)); return [['tick', s.t0 + 0.9], ['tick', s.t0 + 1.3], ['tick', s.t0 + 1.7], ['error', C.stillW]]; }),
  cause: S(4, s => { C.gerW = K(s, 'german', 0.35); C.exitW = Math.max(C.gerW + 1.2, K(s, 'translator', 0.75, C.gerW)); return [['pop', s.t0 + 0.3], ['tick', C.gerW], ['ping', C.exitW]]; }),
  bapi: S(5, s => { C.wantW = K(s, 'expects', 0.55); C.passW = Math.max(C.wantW + 0.6, K(s, 'ta', 0.85, C.wantW)); return [['pop', C.wantW], ['ping', C.passW]]; }),
  senior: S(6, s => { const r = seqCues(s, ['partners', 'sold', 'ship', 'pieces'], 0.1, 0.8); return r.map(c => ['tick', c]); }),
  fix: S(7, s => [['type', s.t0 + 0.5], ['type', s.t0 + 1.2], ['pop', s.t0 + 2]]),
  recap: S(8, s => { C.rc = seqCues(s, ['screen', 'conversion', 'database'], 0.05, 0.4); C.ask = K(s, 'internal', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
