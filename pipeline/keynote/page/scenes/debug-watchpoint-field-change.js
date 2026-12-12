// Debugging & performance: find the line that changes a field with a WATCHPOINT (cinematic engine, 13 Dec 2026)
// CREATIVE DIRECTION: "The hotel corridor and the bell on the safe". The program is a long hotel corridor; every door is
// a line of code (5,000 doors). The price GS_ITEM-NETPR is a safe at the end of the corridor. Old way: a guard (breakpoint)
// at hundreds of doors, the program stops everywhere. New way: hang a bell on the safe (watchpoint): it rings the moment
// the value changes, and a red thread leads back to the door that did it (line 3412). A condition (= 0) makes the bell
// ring only for the change you care about. Trap: a variable in a standard program is written (SAPMV45A)VBAP-NETWR.
// Art: bottle-green carpet corridor, cream doors with brass numbers, a gold bell, crimson for the guilty line, lime accent.
// Motion: headlines FOCUS-PULL in (blurred and slightly small, then sharp); the breakpoint dots POP in a chain reaction;
// doors SWING open as the program runs; emphasis = gold SOUND RINGS pulse from the bell; labels = diamond hotel KEY
// FOBS; numbers = a lift-style FLOOR INDICATOR that rolls the price down.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const BG = '#0E1F17', WALL = '#163024', CREAM = '#F3EBDD', RED = '#D7263D', GOLD = '#F5B700', LIME = '#B7F34A', INK = '#0E1A14', MUTE = '#8DA597', DOOR = '#E8DCC4';
const C = {}, TAU = Math.PI * 2;
const FL = 300, SAFE = 1700, GUILTY = 3412, WING = 2700;
const DOORS = [120, 480, 910, 1350, 1800, 2260, 2700, 3412, 3900, 4380, 4810];
const DX = i => -1400 + i * 280;           // door x
const GX = DX(DOORS.indexOf(GUILTY));
const Y = d => FL + 60 * (1 - d);

// ───────── world ─────────
function hall(g, cam) { g.fillStyle = BG; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.4, g2 => { g2.fillStyle = WALL; g2.fillRect(-4000, -1600, 9000, 1900); g2.fillStyle = 'rgba(245,183,0,0.06)'; for (let i = -12; i < 18; i++) g2.fillRect(i * 280, -1600, 8, 1900);
    g2.fillStyle = 'rgba(243,235,221,0.05)'; g2.fillRect(-4000, -700, 9000, 14); }, { dof: 0.5 });
  layer(g, cam, 1.5, g2 => { for (let i = -6; i < 10; i++) { const x = i * 420; g2.fillStyle = 'rgba(245,183,0,0.55)'; rr(g2, x - 50, -820, 100, 30, 12); g2.fill();
      const gr = g2.createRadialGradient(x, -790, 0, x, -790, 380); gr.addColorStop(0, 'rgba(255,214,120,0.11)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g2.fillStyle = gr; g2.fillRect(x - 380, -790, 760, 760); } }, { dof: 0.6 }); }
function carpet(g) { g.fillStyle = '#0A1711'; g.fillRect(-4000, FL, 9000, 1800); g.fillStyle = 'rgba(215,38,61,0.20)'; g.fillRect(-4000, FL + 30, 9000, 40); g.fillStyle = 'rgba(245,183,0,0.25)'; g.fillRect(-4000, FL + 26, 9000, 4); g.fillRect(-4000, FL + 70, 9000, 4); }
function runAt(t) { return C.runA && t > C.runA ? clamp((t - C.runA) / (C.hitW - C.runA)) : 0; }   // program pointer progress to the guilty door
function doors(g, t) { const run = runAt(t), px = lerp(DX(0) - 200, GX, run);
  DOORS.forEach((n, i) => { const x = DX(i), guilty = n === GUILTY && t > C.hitW, open = Math.abs(px - x) < 140 && run > 0 && run < 1 ? 1 - Math.abs(px - x) / 140 : guilty ? 0.6 : 0;
    lift(g, 12); g.fillStyle = '#2B4A3A'; rr(g, x - 110, FL - 440, 220, 440, 8); g.fill(); flat(g);
    g.fillStyle = '#081009'; g.fillRect(x - 92, FL - 420, 184, 420);
    if (guilty || open > 0) { g.fillStyle = guilty ? 'rgba(215,38,61,0.55)' : 'rgba(255,220,140,0.45)'; g.fillRect(x - 92, FL - 420, 184, 420); }
    const ow = 184 * (1 - open * 0.75); g.fillStyle = guilty ? '#F1C6CC' : DOOR; g.fillRect(x - 92, FL - 420, ow, 420); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x - 92 + ow - 10, FL - 420, 10, 420);
    if (ow > 60) { g.fillStyle = GOLD; g.beginPath(); g.arc(x - 92 + ow - 28, FL - 200, 9, 0, TAU); g.fill(); }
    g.fillStyle = guilty ? RED : GOLD; rr(g, x - 70, FL - 500, 140, 52, 10); g.fill(); txt(g, String(n), x, FL - 473, 32, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
    // breakpoint guard dot at the door
    const bp = guardAt(i, t); if (bp > 0) { g.save(); const s = bp < 1 ? bp : 1; g.globalAlpha = s; g.fillStyle = RED; g.beginPath(); g.arc(x, FL - 560, 26 * s, 0, TAU); g.fill(); g.restore(); }
    if (C.popA && t > C.popA + i * 0.09 && t < C.popA + i * 0.09 + 0.35) { const k = seg(t, C.popA + i * 0.09, C.popA + i * 0.09 + 0.35); g.save(); g.strokeStyle = RED; g.lineWidth = 6 * (1 - k); g.globalAlpha = 1 - k; g.beginPath(); g.arc(x, FL - 560, 26 + k * 60, 0, TAU); g.stroke();
      for (let j = 0; j < 6; j++) { const a = j * TAU / 6; g.fillStyle = RED; g.beginPath(); g.arc(x + Math.cos(a) * (30 + k * 70), FL - 560 + Math.sin(a) * (30 + k * 70), 7 * (1 - k), 0, TAU); g.fill(); } g.restore(); } });
  if (run > 0 && run < 1.0001) { g.save(); g.shadowColor = GOLD; g.shadowBlur = 30; g.fillStyle = '#FFE9A8'; g.beginPath(); g.arc(px, FL + 50, 22, 0, TAU); g.fill(); g.restore(); } }
function guardAt(i, t) { if (!C.bpA || t < C.bpA) return 0; if (C.popA && t > C.popA + i * 0.09) return 0; return clamp(seg(t, C.bpA + i * 0.12, C.bpA + i * 0.12 + 0.3)); }
function priceAt(t) { if (!C.hitW || t < C.hitW) return 1250; return 0; }
function safe(g, t) { const x = SAFE; lift(g, 22); g.fillStyle = '#3A3F44'; rr(g, x - 190, FL - 380, 380, 380, 18); g.fill(); flat(g);
  g.fillStyle = '#2A2E32'; rr(g, x - 160, FL - 350, 320, 320, 12); g.fill(); g.strokeStyle = '#6A7078'; g.lineWidth = 10; g.beginPath(); g.arc(x, FL - 190, 70, 0, TAU); g.stroke();
  for (let j = 0; j < 8; j++) { const a = j * TAU / 8 + t * 0.2; g.fillStyle = '#9AA0A8'; g.fillRect(x + Math.cos(a) * 70 - 5, FL - 190 + Math.sin(a) * 70 - 5, 10, 10); }
  g.fillStyle = GOLD; rr(g, x - 160, FL - 460, 320, 60, 10); g.fill(); txt(g, 'GS_ITEM-NETPR', x, FL - 429, 30, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  // lift-style floor indicator: the price
  const v = priceAt(t), roll = C.hitW ? seg(t, C.hitW, C.hitW + 0.6) : 0, hot = t > (C.hitW || 1e9);
  g.fillStyle = '#060A08'; rr(g, x - 180, FL - 600, 360, 120, 14); g.fill(); g.strokeStyle = hot ? RED : GOLD; g.lineWidth = 4; rr(g, x - 180, FL - 600, 360, 120, 14); g.stroke();
  g.save(); g.beginPath(); g.rect(x - 170, FL - 594, 340, 108); g.clip(); const sh = eio(roll) * 110;
  txt(g, '1,250.00', x, FL - 540 - sh, 58, { color: GOLD, align: 'center', fam: 'JBMono', wt: 800 }); txt(g, '0.00', x, FL - 540 + 110 - sh, 64, { color: '#FF4F64', align: 'center', fam: 'JBMono', wt: 800 }); g.restore();
  // the bell (watchpoint)
  const b = C.bellA ? eo(seg(t, C.bellA, C.bellA + 0.6)) : 0; if (b > 0) { const by = lerp(-900, FL - 700, b), sw = ringing(t) * Math.sin(t * 40) * 0.3;
    g.strokeStyle = '#B9A26A'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 240, -1200); g.lineTo(x + 240, by - 70); g.stroke();
    g.save(); g.translate(x + 240, by - 70); g.rotate(sw); lift(g, 12); g.fillStyle = GOLD; g.beginPath(); g.moveTo(-60, 110); g.quadraticCurveTo(-56, 10, 0, 0); g.quadraticCurveTo(56, 10, 60, 110); g.closePath(); g.fill(); flat(g);
    g.fillStyle = '#B88A00'; g.fillRect(-66, 104, 132, 14); g.fillStyle = '#7A5A00'; g.beginPath(); g.arc(0, 128, 14, 0, TAU); g.fill(); g.restore();
    const rg = ringing(t); if (rg > 0) for (let j = 0; j < 3; j++) { const k = ((t * 1.6) + j / 3) % 1; g.save(); g.globalAlpha = rg * (1 - k); g.strokeStyle = GOLD; g.lineWidth = 6; g.beginPath(); g.arc(x + 240, by, 70 + k * 220, 0, TAU); g.stroke(); g.restore(); } } }
function ringing(t) { let r = 0; [C.hitW, C.condHit].forEach(h => { if (h && t > h && t < h + 2.2) r = Math.max(r, 1 - (t - h) / 2.2); }); return r; }
function thread(g, t) { if (!C.hitW || t < C.hitW + 0.3) return; const k = eo(seg(t, C.hitW + 0.3, C.hitW + 1.4)); g.save(); g.strokeStyle = RED; g.lineWidth = 6; g.setLineDash([18, 12]); g.lineDashOffset = -t * 60;
  g.beginPath(); g.moveTo(SAFE, FL - 620); const ex = lerp(SAFE, GX, k); g.quadraticCurveTo((SAFE + ex) / 2, FL - 900, ex, FL - 520); g.stroke(); g.restore(); }
function wing(g, t) { if (!C.s7) return; const x = WING + 900; lift(g, 20); g.fillStyle = '#24323A'; rr(g, x - 420, FL - 760, 840, 760, 20); g.fill(); flat(g);
  g.fillStyle = '#5A7A8C'; rr(g, x - 380, FL - 860, 760, 80, 14); g.fill(); txt(g, 'STANDARD · SAPMV45A', x, FL - 820, 38, { color: INK, align: 'center', wt: 900 });
  for (let i = 0; i < 3; i++) { g.fillStyle = '#0B1216'; rr(g, x - 330 + i * 230, FL - 640, 180, 300, 8); g.fill(); }
  g.fillStyle = 'rgba(243,235,221,0.8)'; rr(g, x - 300, FL - 300, 600, 120, 12); g.fill(); txt(g, 'VBAP-NETWR', x, FL - 240, 48, { color: INK, align: 'center', fam: 'JBMono', wt: 900 }); }

// ───────── overlays ─────────
function focusHead(g, lines, y0, px, t0, t, hot = []) {   // each line pulls into focus: blurred and small, then sharp
  lines.forEach((l, i) => { const a = t0 + i * 0.18, k = seg(t, a, a + 0.45); if (k <= 0) return; const y = y0 + i * px * 1.16, on = hot.some(h => l.toLowerCase().includes(h));
    g.save(); g.globalAlpha = clamp(k * 2.5); const b = (1 - eo(k)) * 14; if (b > 0.4) g.filter = `blur(${b.toFixed(1)}px)`; g.translate(CX, y); g.scale(0.9 + 0.1 * eo(k), 0.9 + 0.1 * eo(k));
    g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 18; txt(g, l, 0, 0, px, { color: on ? LIME : CREAM, align: 'center', wt: 900 }); g.restore(); }); }
function card(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 80, w = 920, lh = 50, h = 92 + lines.length * lh;
  g.save(); g.globalAlpha = clamp(a * 3); const k = eo(clamp(a * 1.6)); g.translate(CX, y); g.scale(1, k); g.translate(-CX, -y);   // unfolds downward
  lift(g, 16, 0.5); g.fillStyle = 'rgba(6,14,10,0.95)'; rr(g, x, y, w, h, 18); g.fill(); flat(g);
  g.strokeStyle = o.ring || 'rgba(243,235,221,0.15)'; g.lineWidth = 3; rr(g, x, y, w, h, 18); g.stroke(); txt(g, title, x + 32, y + 44, 27, { color: o.ring || MUTE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const p = o.reveal ? clamp(o.reveal(i)) : 1; if (p <= 0) return; g.save(); g.globalAlpha *= p; const hl = o.hl && o.hl(i);
    if (hl) { g.fillStyle = 'rgba(183,243,74,0.14)'; g.fillRect(x + 18, y + 74 + i * lh, w - 36, lh - 4); }
    txt(g, l, x + 32, y + 100 + i * lh, 32, { color: hl ? LIME : (o.col && o.col(i)) || CREAM, fam: 'JBMono', wt: 700 }); g.restore(); });
  g.restore(); }
function fob(g, x, y, plain, term, a, col = GOLD) {   // diamond hotel key fob on a ring
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 120;
  const sw = Math.sin((1 - eo(a)) * 8) * 0.08; g.translate(x, y); g.rotate(sw);
  g.strokeStyle = '#C9CDD2'; g.lineWidth = 5; g.beginPath(); g.arc(-w / 2 - 6, 18, 18, 0, TAU); g.stroke();
  lift(g, 12, 0.45); g.fillStyle = col; g.beginPath(); g.moveTo(-w / 2 + 10, 60); g.lineTo(-w / 2 + 40, 0); g.lineTo(w / 2 - 40, 0); g.lineTo(w / 2, 60); g.lineTo(w / 2 - 40, 120); g.lineTo(-w / 2 + 40, 120); g.closePath(); g.fill(); flat(g);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.arc(-w / 2 + 36, 60, 9, 0, TAU); g.fill();
  txt(g, plain, 10, 46, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 10, 92, 24, { color: '#3A2A00', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function bubble(g, x, y, s, a, w = 700) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -64, w, 128, 26); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 70, 60); g.lineTo(-w / 2 + 24, 118); g.lineTo(-w / 2 + 140, 62); g.fill(); flat(g);
  txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function counter(g, x, y, n, a, s) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = 'rgba(6,14,10,0.92)'; rr(g, x - 250, y - 60, 500, 120, 60); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; rr(g, x - 250, y - 60, 500, 120, 60); g.stroke();
  txt(g, Math.round(n) + ' ' + s, x, y + 2, 50, { color: '#FF6B7A', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'w3';

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: SAFE + 60, y: 60, dolly: 0.12 }], [C.s2 - 0.1, { x: SAFE + 30, y: 55, dolly: 0.16, rot: 0.006 }, 'lin'],
    [C.s2 + 1.6, { x: 0, y: Y(-0.85) - 60, dolly: -0.85 }, 'o'], [C.s3 - 0.1, { x: -60, y: Y(-0.88) - 60, dolly: -0.88 }, 'lin'],
    [C.s3 + 1.4, { x: SAFE - 200, y: Y(-0.25) - 100, dolly: -0.25, rot: -0.01 }, 'io'], [C.s4 - 0.1, { x: SAFE - 160, y: Y(-0.22) - 100, dolly: -0.22 }, 'lin'],
    [C.s4 + 1.0, { x: SAFE + 120, y: -20, dolly: 0.0 }, 'io'], [C.s5 - 0.1, { x: SAFE + 140, y: -10, dolly: 0.04 }, 'lin'],
    [C.s5 + 0.8, { x: SAFE - 500, y: Y(-0.55) - 80, dolly: -0.55 }, 'io'], [C.hitW + 0.6, { x: (SAFE + GX) / 2, y: Y(-0.6) - 80, dolly: -0.6 }, 'lin'],
    [C.hitW + 1.6, { x: GX + 80, y: Y(-0.1) - 100, dolly: -0.1, rot: 0.012 }, 'io'], [C.s6 - 0.1, { x: GX + 100, y: Y(-0.08) - 100, dolly: -0.08 }, 'lin'],
    [C.s6 + 1.0, { x: SAFE + 200, y: -150, dolly: 0.2 }, 'io'], [C.s7 - 0.1, { x: SAFE + 220, y: -140, dolly: 0.24 }, 'lin'],
    [C.s7 + 1.4, { x: WING + 900, y: 30, dolly: -0.3, rot: -0.012 }, 'io'], [C.s8 - 0.1, { x: WING + 880, y: 35, dolly: -0.28 }, 'lin'],
    [C.s8 + 1.6, { x: 700, y: Y(-1.4) - 100, dolly: -1.4 }, 'o'], [C.end, { x: 680, y: Y(-1.45) - 100, dolly: -1.45 }]];
  const cam = camAt(keys, t);
  hall(g, cam); keyLight(g, { x: 200, y: 220, r: 1500, warm: 'rgba(255,214,120,0.12)' });
  layer(g, cam, 1, g2 => { carpet(g2); doors(g2, t); safe(g2, t); thread(g2, t); wing(g2, t); });
  const sd = SEED();
  if (t < C.s2) { focusHead(g, ['The price turns 0.', 'Which line did it?'], 330, 74, -1, t, ['which']);
    card(g, 1040, 'SALES ORDER ITEM 10', ['net price   1,250.00', 'after save      0.00', 'code to search  5,000 lines'], 1, { ring: RED, col: i => (i === 1 ? '#FF6B7A' : CREAM) }); }
  else if (t < C.s3) { focusHead(g, ['A breakpoint', 'on every line?'], 330, 78, C.s2 + 0.05, t, ['every']);
    const fa = seg(t, C.s2, C.s2 + 0.4); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 200, 1190, 1.15, t, 'staff', sd, { pose: 'panic', mood: 'sweat' }); g.restore(); }
    bubble(g, 640, 1010, 'Breakpoints on 5,000 lines?', seg(t, C.askW, C.askW + 0.4), 680);
    counter(g, 640, 1230, lerp(0, 500, eo(seg(t, C.bpA, C.bpA + 1.6))), seg(t, C.bpA, C.bpA + 0.3), 'breakpoints'); }
  else if (t < C.s4) { focusHead(g, ['Stop at a change,', 'not at a line'], 330, 74, C.s3 + 0.05, t, ['change']);
    fob(g, CX, 1010, 'Stops at a line you pick', 'BREAKPOINT', seg(t, C.bpW, C.bpW + 0.6), '#C7CCD1');
    fob(g, CX, 1170, 'Stops when a value changes', 'WATCHPOINT', seg(t, C.wpW, C.wpW + 0.6), GOLD); }
  else if (t < C.s5) { focusHead(g, ['Hang the bell', 'on the field'], 330, 78, C.s4 + 0.05, t, ['bell']);
    card(g, 1000, 'IN THE DEBUGGER', ['1  stop once, early (breakpoint)', '2  Watchpoint > Create', '3  variable: GS_ITEM-NETPR', '4  F8: run on'], seg(t, C.s4 + 0.3, C.s4 + 0.7), { ring: GOLD, reveal: i => seg(t, C.st[i] - 0.1, C.st[i] + 0.3), hl: i => i === 2 && t > C.st[2] }); }
  else if (t < C.s6) { focusHead(g, ['It stops on', 'the guilty line'], 330, 78, C.s5 + 0.05, t, ['guilty']);
    card(g, 1040, 'WATCHPOINT REACHED', ['line 3412  ZCL_PRICING', 'old value  1,250.00', 'new value      0.00'], seg(t, C.hitW + 0.4, C.hitW + 0.8), { ring: RED, reveal: i => seg(t, C.hitW + 0.6 + i * 0.5, C.hitW + 0.9 + i * 0.5), col: i => (i === 2 ? '#FF6B7A' : i === 0 ? GOLD : CREAM) }); }
  else if (t < C.s7) { focusHead(g, ['Ring only', 'when it hits 0'], 330, 78, C.s6 + 0.05, t, ['only']);
    card(g, 1040, 'WATCHPOINT CONDITION', ['GS_ITEM-NETPR = 0'], seg(t, C.condW - 0.2, C.condW + 0.2), { ring: LIME, hl: () => true });
    fob(g, CX, 1250, 'Ignores 1,250 to 1,100', 'no ring', seg(t, C.condW + 0.8, C.condW + 1.4), '#C7CCD1'); }
  else if (t < C.s8) { focusHead(g, ['Field in a', 'standard program?'], 330, 76, C.s7 + 0.05, t, ['standard']);
    card(g, 1040, 'WRITE THE PROGRAM FIRST', ['(SAPMV45A)VBAP-NETWR'], seg(t, C.brW - 0.2, C.brW + 0.2), { ring: GOLD, hl: () => t > C.brW + 0.4 });
    fob(g, CX, 1250, 'Program name in brackets', '(PROGRAM)VARIABLE', seg(t, C.brW + 0.6, C.brW + 1.2)); }
  else { focusHead(g, ['Breakpoints: lines.', 'Watchpoints: changes.'], 330, 70, C.s8 + 0.05, t, ['watch']);
    [['Stops at a change', 'WATCHPOINT'], ['Only the change you want', 'CONDITION'], ['Watch the real variable', '(SAPMV45A)VBAP-NETWR']].forEach(([a, b], i) => fob(g, CX + 40, 610 + i * 165, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [GOLD, LIME, '#C7CCD1'][i]));
    const fa = seg(t, C.ask - 0.3, C.ask + 0.2); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 180, 1200, 1.0, t, 'staff', sd, { pose: 'cheer', mood: 'happy' }); g.restore(); }
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = LIME; g.font = '800 36px InterTight'; const s = 'Which key runs on? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX + 70 - w / 2, 1150, w, 76, 38); g.fill(); txt(g, s, CX + 70, 1189, 36, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05], ['land', s.t0 + 0.25]]),
  ask: S(2, s => { C.askW = K(s, 'breakpoint', 0.25); C.bpA = C.askW + 0.2; return [['pop', C.askW], ['error', C.bpA + 0.8]]; }),
  idea: S(3, s => { C.popA = s.t0 + 0.2; C.bpW = K(s, 'breakpoint', 0.25); C.wpW = Math.max(C.bpW + 1.2, K(s, 'watchpoint', 0.55, C.bpW)); return [['pop', C.popA], ['snap', C.bpW], ['snap', C.wpW]]; }),
  how: S(4, s => { C.st = seqCues(s, ['stop', 'watchpoint', 'enter', 'press'], 0.1, 0.85); C.bellA = C.st[1]; return [...C.st.map(c => ['tick', c]), ['land', C.bellA + 0.5]]; }),
  stop: S(5, s => { C.runA = s.t0 + 0.3; C.hitW = Math.max(s.t0 + 2.4, K(s, 'changed', 0.35)); return [['error', C.hitW], ['tick', C.hitW + 1.0]]; }),
  cond: S(6, s => { C.condW = K(s, 'condition', 0.3); C.condHit = Math.max(C.condW + 2.0, K(s, 'becomes', 0.8, C.condW)); return [['snap', C.condW], ['error', C.condHit]]; }),
  trap: S(7, s => { C.brW = Math.max(s.t0 + 2, K(s, 'brackets', 0.6)); return [['pop', s.t0 + 0.4], ['snap', C.brW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['watchpoints', 'condition', 'watch'], 0.05, 0.35); C.ask = K(s, 'which', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
