// Debugging & performance: debugger scripting (cinematic engine, 18 Dec 2026)
// CREATIVE DIRECTION: "The sniffer dog on the baggage belt". An airport baggage hall at 2 AM. Every loop pass is a
// suitcase on the conveyor belt (item number + price tag); 10,000 of them roll past. Asker: the on-call teammate at a
// desk next to the belt, hammering a giant F8 keycap ("pressed F8 300 times"). Break first: one price is 0 somewhere in
// 10,000 items. Then the term: a small program sits in the debugger and checks every pass = debugger scripting, the
// sniffer dog that lets every bag pass and barks only at the bad one. Setup: Script tab of the new ABAP debugger, trigger
// "Breakpoint Reached" with a breakpoint inside the loop; script method reads the variable with
// cl_tpda_script_data_descr=>get_simple_value and calls me->break( ) only for price <= 0. Experienced layer: for one
// simple condition a conditional breakpoint is enough; a script wins when you need logic or a log of every pass, and it
// can be saved and loaded again.
// Art: night baggage hall, charcoal plum walls, steel belt with black rubber slats, amber dot-matrix signs, colourful
// suitcases, airport-yellow floor lines, lime accent.
// Motion: headline = AMBER DOT-MATRIX TICKER, the words scroll in from the right and lock; wrong = the F8 keycap rides the
// belt out through the RUBBER FLAP CURTAIN; entrance = suitcases come in through the flap curtain onto the belt;
// emphasis = the dog barks: a ROTATING RED BEACON sweeps light + a WOOF burst; labels = LUGGAGE TAGS swinging on a string;
// numbers = a dot-matrix PASS counter.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const WALL = '#221A2B', WALL2 = '#2B2136', STEEL = '#8E96A3', RUB = '#1A1A1F', AMB = '#FFB23E', LIME = '#B7F34A', RED = '#FF4747', INK = '#15151A', PAPER = '#F7F3EA', YEL = '#F2C230';
const C = {}, TAU = Math.PI * 2;
const BELT = 260, FL = 520, IN = -1500, OUT = 1500, DOG = 380, DESK = -760;
const BAGC = ['#E4572E', '#2E86AB', '#F3A712', '#8E6C8A', '#29BF12', '#D7263D', '#3F88C5'];
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'd6s';

// ───────── world ─────────
function hall(g) { g.fillStyle = WALL; g.fillRect(-3000, -2000, 6000, FL + 2000);
  for (let x = -2600; x < 2600; x += 700) { g.fillStyle = '#120E18'; rr(g, x, -900, 520, 560, 12); g.fill(); g.fillStyle = 'rgba(120,110,160,0.18)'; g.fillRect(x + 20, -880, 480, 4);
    g.fillStyle = '#2E2740'; g.beginPath(); g.moveTo(x + 80, -560); g.lineTo(x + 420, -600); g.lineTo(x + 440, -585); g.lineTo(x + 100, -548); g.fill(); }
  g.fillStyle = WALL2; g.fillRect(-3000, -260, 6000, 30); }
function floor(g) { g.fillStyle = '#17121D'; g.fillRect(-3000, FL, 6000, 1500); g.fillStyle = YEL; for (let x = -3000; x < 3000; x += 160) g.fillRect(x, FL + 70, 90, 12); }
function curtain(g, x, t, flap) { g.fillStyle = '#3A3F49'; rr(g, x - 150, BELT - 330, 300, 360, 12); g.fill(); g.fillStyle = '#0C0C10'; g.fillRect(x - 110, BELT - 290, 220, 290);
  for (let i = 0; i < 7; i++) { const sw = Math.sin(t * 3 + i) * 4 + flap * Math.sin(t * 14 + i) * 12; g.fillStyle = i % 2 ? '#24242B' : '#2C2C34'; g.beginPath(); g.moveTo(x - 110 + i * 31.4, BELT - 290); g.lineTo(x - 110 + i * 31.4 + 31, BELT - 290); g.lineTo(x - 110 + i * 31.4 + 31 + sw, BELT); g.lineTo(x - 110 + i * 31.4 + sw, BELT); g.fill(); } }
function belt(g, off) { lift(g, 10, 0.35); g.fillStyle = STEEL; rr(g, -1650, BELT, 3300, 40, 10); g.fill(); flat(g); g.fillStyle = RUB; g.fillRect(-1640, BELT - 10, 3280, 14);
  g.fillStyle = '#2A2A31'; for (let x = -1640 + (off % 80); x < 1640; x += 80) g.fillRect(x, BELT - 10, 6, 14); g.fillStyle = '#5C6370'; g.fillRect(-1650, BELT + 40, 3300, FL - BELT - 40);
  g.fillStyle = 'rgba(0,0,0,0.25)'; for (let x = -1600; x < 1650; x += 250) g.fillRect(x, BELT + 60, 8, FL - BELT - 60); }
function bag(g, x, i, price, bad, glow) { const ci = Math.floor(i / 7) + i, c = BAGC[ci % BAGC.length], w = 150 + (ci % 3) * 20, h = 110 + (ci % 2) * 20; lift(g, 8, 0.4); g.fillStyle = c; rr(g, x - w / 2, BELT - 10 - h, w, h, 16); g.fill(); flat(g);
  g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 5; g.beginPath(); g.moveTo(x - w / 2 + 20, BELT - 10 - h / 2); g.lineTo(x + w / 2 - 20, BELT - 10 - h / 2); g.stroke(); g.fillStyle = '#222'; rr(g, x - 30, BELT - 26 - h, 60, 18, 8); g.fill();
  g.save(); g.translate(x + w / 2 - 10, BELT - 10 - h + 20); g.rotate(0.15 + Math.sin(x * 0.01) * 0.05); g.fillStyle = bad ? RED : PAPER; rr(g, 0, 0, 150, 62, 8); g.fill(); txt(g, '#' + String(i).padStart(4, '0'), 12, 18, 20, { color: bad ? '#fff' : '#555', wt: 800, fam: 'JBMono' }); txt(g, price, 12, 44, 24, { color: bad ? '#fff' : INK, wt: 900, fam: 'JBMono' }); g.restore();
  if (glow > 0) { g.save(); g.globalAlpha = glow * (0.5 + 0.5 * Math.sin(glow * 30)); g.strokeStyle = RED; g.lineWidth = 10; rr(g, x - w / 2 - 16, BELT - 26 - h, w + 32, h + 32, 22); g.stroke(); g.restore(); } }
function dog(g, x, t, sniff, bark) { g.save(); g.translate(x, BELT + 150); const bob = Math.sin(t * 6) * 3 * sniff; const body = '#C58B4E', dark = '#7A4F2A';
  lift(g, 8, 0.35); g.fillStyle = body; g.beginPath(); g.ellipse(0, 40, 120, 55, 0, 0, TAU); g.fill(); flat(g);
  g.fillStyle = dark; [-80, -40, 50, 90].forEach(lx => g.fillRect(lx - 12, 70, 24, 90)); g.strokeStyle = body; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(-115, 20); g.quadraticCurveTo(-170, -30 + Math.sin(t * 10) * 15, -150, -70); g.stroke();
  g.save(); g.translate(115, -20 + bob - bark * 10); g.rotate(-0.3 - bark * 0.2); g.fillStyle = body; g.beginPath(); g.ellipse(0, 0, 62, 48, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(58, 14, 42, 26, 0.1, 0, TAU); g.fill();
  g.fillStyle = '#111'; g.beginPath(); g.arc(96, 6, 10, 0, TAU); g.fill(); g.beginPath(); g.arc(14, -12, 7, 0, TAU); g.fill(); g.fillStyle = dark; g.beginPath(); g.ellipse(-30, -10, 22, 46, 0.5, 0, TAU); g.fill();
  if (bark > 0) { g.fillStyle = '#5A1E1E'; g.beginPath(); g.ellipse(70, 38, 26, 10 * bark, 0.1, 0, TAU); g.fill(); } g.restore();
  g.fillStyle = LIME; g.fillRect(70, -10, 70, 14); txt(g, 'SCRIPT', 105, -46, 26, { color: LIME, align: 'center', wt: 900, ls: 2 }); g.restore(); }
function beacon(g, x, y, t, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; const q = t * 6; g.fillStyle = 'rgba(255,70,70,0.22)'; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 900, q, q + 0.5); g.closePath(); g.fill(); g.beginPath(); g.moveTo(x, y); g.arc(x, y, 900, q + Math.PI, q + Math.PI + 0.5); g.closePath(); g.fill();
  g.fillStyle = RED; g.beginPath(); g.arc(x, y, 34, Math.PI, 0); g.fill(); g.fillStyle = '#444'; g.fillRect(x - 44, y, 88, 18); g.restore(); }
function desk(g, t, press) { const x = DESK; g.fillStyle = '#3A3346'; rr(g, x - 260, 280, 520, 40, 8); g.fill(); g.fillRect(x - 240, 320, 26, FL - 320); g.fillRect(x + 214, 320, 26, FL - 320);
  g.fillStyle = '#101016'; rr(g, x - 150, 70, 300, 200, 10); g.fill(); g.fillStyle = 'rgba(183,243,74,0.6)'; g.fillRect(x - 134, 86, 268, 150); g.fillStyle = '#101016'; for (let i = 0; i < 6; i++) g.fillRect(x - 120, 100 + i * 22, 120 + (i * 37 % 110), 8); }
function keycap(g, x, y, s, press, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); const d = press * 18; g.fillStyle = '#0D0D12'; rr(g, -110, -70, 220, 170, 26); g.fill();
  g.fillStyle = '#E9E6F0'; rr(g, -96, -80 + d, 192, 150, 22); g.fill(); g.fillStyle = '#CFCBD9'; rr(g, -96, 40 + d, 192, 30, { lowerLeft: 22, lowerRight: 22 }); g.fill(); txt(g, 'F8', 0, -6 + d, 80, { color: INK, align: 'center', wt: 900 }); g.restore(); }

// ───────── screen kit ─────────
function ticker(g, lines, y0, px, k, hot = []) {   // amber dot-matrix sign: each line scrolls in from the right and locks
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const lh = px * 1.3, bw = 960, bh = lines.length * lh + 50;
  lift(g, 14, 0.5); g.fillStyle = '#0B0A0E'; rr(g, CX - bw / 2, y0, bw, bh, 14); g.fill(); flat(g); g.fillStyle = 'rgba(255,178,62,0.05)';
  for (let y = y0 + 10; y < y0 + bh - 6; y += 12) for (let x = CX - bw / 2 + 10; x < CX + bw / 2 - 6; x += 12) g.fillRect(x, y, 5, 5);
  g.beginPath(); g.rect(CX - bw / 2 + 10, y0, bw - 20, bh); g.clip();
  lines.forEach((l, i) => { const w = g.measureText(l).width, kk = eo(clamp(k * 1.5 - i * 0.3)), x0 = lerp(CX + bw / 2 + 20, CX - w / 2, kk), y = y0 + 25 + i * lh + lh / 2; let xx = x0;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); g.shadowColor = on ? LIME : AMB; g.shadowBlur = 16; txt(g, wd, xx, y, px, { color: on ? LIME : AMB, wt: 900 }); xx += g.measureText(wd + ' ').width; }); g.shadowBlur = 0; });
  g.restore(); }
function tag(g, x, y, plain, term, a, band = LIME) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const sw = Math.sin(a * 9) * 0.06 * (1 - clamp(a)); g.translate(x, y - 40); g.rotate(sw); g.strokeStyle = '#B9B2C9'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -40); g.lineTo(0, 0); g.stroke();
  g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 90; lift(g, 10, 0.4); g.fillStyle = PAPER; g.beginPath(); g.moveTo(-w / 2 + 30, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2, 116); g.lineTo(-w / 2 + 30, 116); g.lineTo(-w / 2, 58); g.closePath(); g.fill(); flat(g);
  g.fillStyle = '#555'; g.beginPath(); g.arc(-w / 2 + 34, 58, 8, 0, TAU); g.fill(); g.fillStyle = band; g.fillRect(w / 2 - 14, 0, 14, 116);
  txt(g, plain, -w / 2 + 60, 42, 38, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 60, 86, 26, { color: '#5E7F12', wt: 800, fam: 'JBMono' }); g.restore(); }
function counter(g, x, y, n, a, color = AMB) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#0B0A0E'; rr(g, x - 210, y, 420, 100, 12); g.fill(); txt(g, 'PASS', x - 180, y + 50, 26, { color: '#8A7A5A', wt: 900, ls: 3 });
  g.shadowColor = color; g.shadowBlur = 14; txt(g, n.toLocaleString('en-US').padStart(6, ' ') + ' / 10,000', x + 190, y + 52, 38, { color, align: 'right', wt: 800, fam: 'JBMono' }); g.restore(); }
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -64, w, 128, 26); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 70, 56); g.lineTo(-w / 2 + 20, 116); g.lineTo(-w / 2 + 140, 60); g.fill(); flat(g); txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function woof(g, x, y, a) { if (a <= 0 || a >= 1) return; g.save(); g.globalAlpha = 1 - seg(a, 0.6, 1); g.translate(x, y); const k = back(clamp(a * 2.5), 2); g.scale(k, k); g.fillStyle = LIME; g.beginPath();
  for (let i = 0; i < 20; i++) { const r = i % 2 ? 70 : 100, q = i / 20 * TAU; g.lineTo(Math.cos(q) * r * 1.4, Math.sin(q) * r); } g.fill(); txt(g, 'WOOF!', 0, 2, 44, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function debugger_(g, y, a, trig) { if (a <= 0) return; const x = 70, w = 940, h = 330; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 18, 0.45); g.fillStyle = '#E8E6EE'; rr(g, x, y, w, h, 14); g.fill(); flat(g);
  g.fillStyle = '#3C3450'; rr(g, x, y, w, 50, { upperLeft: 14, upperRight: 14 }); g.fill(); txt(g, 'ABAP DEBUGGER (NEW)', x + 24, y + 26, 24, { color: '#fff', wt: 900, ls: 2 });
  ['Desktop 1', 'Standard', 'Break./Watchp.', 'Script'].forEach((s, i) => { const tx = x + 24 + i * 225, on = i === 3; g.fillStyle = on ? LIME : '#CFCBDA'; rr(g, tx, y + 64, 210, 52, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, s, tx + 105, y + 90, 26, { color: INK, align: 'center', wt: on ? 900 : 700 }); });
  txt(g, 'Script Trigger', x + 30, y + 160, 28, { color: '#555', wt: 800 });
  ['Single Run', 'Breakpoint Reached', 'Watchpoint Reached'].forEach((s, i) => { const yy = y + 210 + i * 40, on = i === 1 && trig > 0; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(x + 50, yy, 13, 0, TAU); g.stroke(); if (on) { g.fillStyle = '#5E7F12'; g.beginPath(); g.arc(x + 50, yy, 8 * eo(trig), 0, TAU); g.fill(); g.fillStyle = 'rgba(183,243,74,0.35)'; g.fillRect(x + 74, yy - 18, 330, 36); }
    txt(g, s, x + 82, yy, 28, { color: INK, wt: on ? 900 : 600 }); }); g.restore(); }
const KW = /^(METHOD|DATA|IF|ENDIF|ENDMETHOD)$/;
function code(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 70, w = 940, lh = 48, h = 80 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 18, 0.45); g.fillStyle = '#121016'; rr(g, x, y, w, h, 16); g.fill(); flat(g);
  g.fillStyle = LIME; rr(g, x, y, w, 50, { upperLeft: 16, upperRight: 16 }); g.fill(); txt(g, title, x + 26, y + 26, 25, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const r = o.reveal ? o.reveal(i) : 1; if (r <= 0) return; const yy = y + 94 + i * lh; g.save(); g.globalAlpha *= r; if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(183,243,74,0.22)'; g.fillRect(x + 10, yy - 23, w - 20, 46); }
    let xx = x + 26; g.font = '700 26px JBMono'; l.split(/(\s+)/).forEach(tk => { const k = KW.test(tk.replace(/[(),.]/g, '')); txt(g, tk, xx, yy, 26, { color: tk.startsWith("'") ? '#FFD08A' : k ? LIME : '#ECE9F2', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); g.restore(); });
  g.restore(); }

const SCRIPT = ['METHOD script.', '  DATA(lv_netpr) = cl_tpda_script_data_descr=>', "    get_simple_value( p_var_name = 'LS_ITEM-NETPR' ).", '  IF lv_netpr <= 0.', '    me->break( ).', '  ENDIF.', 'ENDMETHOD.'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: -360, y: -20, dolly: -0.04, rot: 0.01 }], [C.s2 - 0.2, { x: -400, y: -20, dolly: 0.0, rot: 0.01 }, 'lin'],
    [C.s2 + 0.9, { x: DESK + 60, y: 160, dolly: 0.12 }, 'o'], [C.s3 - 0.2, { x: DESK + 100, y: 160, dolly: 0.16 }, 'lin'],
    [C.s3 + 1.2, { x: 0, y: 60, dolly: -0.55, rot: -0.01 }, 'io'], [C.s4 - 0.2, { x: 120, y: 60, dolly: -0.55, rot: -0.004 }, 'lin'],
    [C.s4 + 1.0, { x: 500, y: -260, dolly: -0.3 }, 'i'], [C.s5 - 0.2, { x: 540, y: -260, dolly: -0.3 }, 'lin'],
    [C.s5 + 1.0, { x: DOG + 120, y: 80, dolly: 0.05, rot: 0.012 }, 'io'], [C.s6 - 0.2, { x: DOG + 120, y: 80, dolly: 0.1, rot: 0.012 }, 'lin'],
    [C.s6 + 1.0, { x: -200, y: -200, dolly: -0.45 }, 'o'], [C.s7 - 0.2, { x: -160, y: -200, dolly: -0.48 }, 'lin'],
    [C.s7 + 1.4, { x: 0, y: -60, dolly: -0.7 }, 'io'], [C.end, { x: 20, y: -60, dolly: -0.72 }]];
  const cam = camAt(keys, t);
  g.fillStyle = WALL; g.fillRect(0, 0, W, H); keyLight(g, { x: 800, y: 200, r: 1500, warm: 'rgba(255,190,120,0.12)' });
  const stop = C.stopW || 1e9, tb = Math.min(t, stop), off = tb * 260, bark = t > stop ? seg(t, stop, stop + 0.3) * (1 - seg(t, stop + 1.6, stop + 2.2)) : 0;
  layer(g, cam, 1.8, g2 => hall(g2), { dof: 0.4 });
  layer(g, cam, 1, g2 => { floor(g2); curtain(g2, IN, t, 0.4); curtain(g2, OUT, t, 0.4); belt(g2, off);
    // suitcases: loop passes
    const showBad = t > C.s5, badX = lerp(IN, DOG + 150, eio(seg(t, C.s5 + 0.2, stop)));
    for (let i = 0; i < 12; i++) { const x = IN + 60 + ((off + i * 260) % 2900); if (x > OUT - 60) continue; if (showBad && Math.abs(x - badX) < 200) continue; const n = 3400 + i * 7;
      bag(g2, x, n, '₹' + (800 + (n * 37) % 4000).toLocaleString('en-IN') + '.00', false, 0); }
    if (showBad) bag(g2, badX, 7342, '₹0.00', true, t > stop ? seg(t, stop, stop + 0.4) : 0);
    // the F8 keycap rides out through the curtain (wrong answer)
    const out = seg(t, C.s3 + 0.2, C.s3 + 3.2); if (t > C.s3 && out < 1) keycap(g2, lerp(DESK + 300, OUT, ei3(out)), BELT - 100, 0.8, 0, 1);
    desk(g2, t, 0); if (t < C.s3) keycap(g2, DESK + 330, 200, 0.9, Math.max(0, Math.sin(t * 11)), 1);
    actor(g2, DESK - 120, FL - 175, 1.15, t, 'dev', SEED(), { pose: t < C.s3 ? 'type' : t > C.s7 ? 'cheer' : t > stop ? 'point' : 'stand', mood: t < C.s3 ? 'sweat' : t > stop ? 'happy' : 'think', look: 1 });
    dog(g2, DOG, t, t > C.s3 ? 1 : 0, bark);
    beacon(g2, DOG + 40, BELT - 420, t, t > stop ? seg(t, stop, stop + 0.3) * (1 - seg(t, C.s6 + 0.5, C.s6 + 1)) : 0);
    if (t > C.s3 - 0.4) { g2.fillStyle = '#3A3F49'; g2.fillRect(DOG + 30, BELT - 400, 20, 120); }
  });
  layer(g, cam, 0.5, g2 => { g2.fillStyle = 'rgba(30,24,40,0.92)'; g2.fillRect(-2100, -1200, 150, 2600); g2.fillRect(1950, -1200, 150, 2600); }, { dof: 0.6 });
  // ───── screen layer ─────
  const pass = t < C.s3 ? Math.floor(lerp(212, 300, seg(t, 0, C.s3))) : t < stop ? Math.floor(lerp(300, 7342, seg(t, C.s5, stop))) : 7342;
  if (t < C.s2) { ticker(g, ['One bad row in', '10,000 loop passes'], 330, 74, 1, ['10000', 'bad']); counter(g, CX, 1180, pass, 1); }
  else if (t < C.s3) { ticker(g, ['F8 x 300.', 'Still not found.'], 330, 76, seg(t, C.s2, C.s2 + 0.6), ['f8']); bubble(g, 600, 1010, "I've pressed F8 300 times", seg(t, C.askW - 0.2, C.askW + 0.3)); counter(g, CX, 1180, pass, 1);
    tag(g, CX, 1340, 'One price is 0. Which item?', 'LS_ITEM-NETPR = 0.00', seg(t, C.zeroW - 0.1, C.zeroW + 0.5), RED); }
  else if (t < C.s4) { ticker(g, ['Let the debugger', 'check for you'], 330, 76, seg(t, C.s3, C.s3 + 0.6), ['check']);
    tag(g, CX, 1120, 'A small program checks every pass', 'debugger scripting', seg(t, C.nameW - 0.1, C.nameW + 0.5));
    tag(g, CX, 1290, 'Every bag passes. It barks at one.', 'like a sniffer dog', seg(t, C.dogW - 0.1, C.dogW + 0.5), AMB); }
  else if (t < C.s5) { ticker(g, ['Script tab +', 'Breakpoint Reached'], 330, 72, seg(t, C.s4, C.s4 + 0.6), ['script']);
    debugger_(g, 640, seg(t, C.tabW - 0.2, C.tabW + 0.3), seg(t, C.trigW, C.trigW + 0.4));
    tag(g, CX, 1080, 'Breakpoint inside the LOOP', 'the script runs at every stop', seg(t, C.bpW - 0.1, C.bpW + 0.5)); }
  else if (t < C.s6) { ticker(g, ['Break only', 'on the bad one'], 330, 76, seg(t, C.s5, C.s5 + 0.6), ['bad']);
    code(g, 640, 'SCRIPT METHOD', SCRIPT, seg(t, C.s5 + 0.1, C.s5 + 0.5), { reveal: i => seg(t, C.s5 + 0.2 + i * 0.3, C.s5 + 0.5 + i * 0.3), hl: i => (i === 2 && t > C.getW && t < C.brW) || (i === 4 && t > C.brW) });
    counter(g, CX, 1150, pass, seg(t, C.s5 + 0.4, C.s5 + 0.8), t > stop ? RED : AMB); woof(g, 820, 1100, seg(t, stop, stop + 1.0)); }
  else if (t < C.s7) { ticker(g, ['Simple condition?', 'Breakpoint is enough'], 330, 70, seg(t, C.s6, C.s6 + 0.6), ['enough']);
    tag(g, CX, 640, 'One check: conditional breakpoint', 'breakpoint + condition', seg(t, C.condW - 0.1, C.condW + 0.5), AMB);
    tag(g, CX, 800, 'Logic or a log of every pass: script', 'Script tab', seg(t, C.logW - 0.1, C.logW + 0.5));
    tag(g, CX, 960, 'Save it. Load it next time.', 'Save / Load script', seg(t, C.saveW - 0.1, C.saveW + 0.5), '#9A86C9'); }
  else { ticker(g, ['Stop pressing F8.', 'Script it.'], 330, 78, seg(t, C.s7, C.s7 + 0.6), ['script']);
    [['Script tab, trigger on a breakpoint', 'Breakpoint Reached'], ['Read the value', 'get_simple_value'], ['Stop only on the bad one', 'me->break( )']].forEach(([a, b], i) => tag(g, CX, 640 + i * 160, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [LIME, AMB, RED][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = LIME; g.font = '800 34px InterTight'; const s = 'Which key did you press 10,000 times? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1130, w, 74, 37); g.fill(); txt(g, s, CX, 1168, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); }
    const sd = seg(t, C.sendW - 0.1, C.sendW + 0.5); if (sd > 0) { g.save(); g.globalAlpha = sd; g.fillStyle = AMB; rr(g, 160, 1240, 760, 64, 32); g.fill(); txt(g, 'SEND THIS TO YOUR ON-CALL BUDDY', CX, 1273, 28, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  vignette(g, 0.45); grain(g, t, 0.045); g.restore();
}
const ei3 = x => x * x * x;
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05], ['digit', s.t0 + 0.4]]),
  ask: S(2, s => { C.askW = K(s, 'pressed', 0.35); C.zeroW = Math.max(C.askW + 1.0, K(s, 'zero', 0.8, C.askW)); return [['press', C.askW], ['press', C.askW + 0.4], ['error', C.zeroW]]; }),
  name: S(3, s => { C.nameW = K(s, 'called', 0.45); C.dogW = Math.max(C.nameW + 1.0, K(s, 'sniffer', 0.7, C.nameW)); return [['snap', s.t0 + 0.5], ['land', C.nameW], ['pop', C.dogW]]; }),
  setup: S(4, s => { C.tabW = K(s, 'script', 0.2); C.trigW = Math.max(C.tabW + 0.8, K(s, 'breakpoint', 0.45, C.tabW)); C.bpW = Math.max(C.trigW + 1.0, K(s, 'inside', 0.65, C.trigW)); return [['click', C.tabW], ['click', C.trigW], ['tick', C.bpW]]; }),
  code: S(5, s => { C.getW = K(s, 'simple', 0.35); C.brW = Math.max(C.getW + 1.0, K(s, 'break', 0.65, C.getW)); C.stopW = Math.max(C.brW + 0.6, K(s, 'stops', 0.85, C.brW)); return [['tick', C.getW], ['tick', C.brW], ['error', C.stopW], ['pop', C.stopW + 0.2]]; }),
  pro: S(6, s => { C.condW = K(s, 'conditional', 0.2); C.logW = Math.max(C.condW + 1.0, K(s, 'logic', 0.5, C.condW)); C.saveW = Math.max(C.logW + 1.0, K(s, 'save', 0.8, C.logW)); return [['tick', C.condW], ['tick', C.logW], ['tick', C.saveW]]; }),
  recap: S(7, s => { C.rc = seqCues(s, ['script', 'check', 'break'], 0.05, 0.4); C.ask = K(s, 'which', 0.6, C.rc[2]); C.sendW = K(s, 'send', 0.85, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.sendW]]; }),
};
