// Interview: SmartForm vs Adobe Form (cinematic engine, 17 Dec 2026)
// CREATIVE DIRECTION: "Two print shops on one street". A form = the template that turns data into a printed invoice / PDF.
// World, left to right: the INTERVIEW DESK, then the SAP building with its IN-HOUSE PRESS (SmartForm: built in SMARTFORMS,
// windows on a page, SAP generates a function module that prints), then the OUTSIDE STUDIO (Adobe Form in SFP: interface
// brings the data, the layout is drawn in Adobe's designer) wired to a separate RENDER MACHINE (ADS, Adobe Document
// Services) that outputs a real, even fillable, PDF. Asker: the interviewer ("That's not a difference. What changes?").
// Break first: the fresher's "Adobe is just newer" answer goes into a shredder. Hire line: never hard-code the generated
// function module name, get it with SSF_FUNCTION_MODULE_NAME / FP_FUNCTION_MODULE_NAME (it differs per system).
// Art: wine-dark street at night, paper cream, mint accent, ink black, letterpress textures, cable glow.
// Motion: headline = LETTERPRESS: a metal type block presses down and lifts, leaving the inked line; wrong = the answer card
// is fed into a SHREDDER and falls out as strips; entrance = invoice pages FEED OUT OF PRESS ROLLERS; emphasis = an INK
// STAMP ring thumps around the key item; labels = PROOF SHEETS with crop marks; numbers = a press PAGE COUNTER wheel 1..4.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const WINE = '#2B1220', WINE2 = '#40192D', MINT = '#2EE6A6', CREAM = '#F6EEDC', INK = '#1A1216', RED = '#E5484D', STEEL = '#8D8F9E', AMBER = '#F2B84B';
const C = {}, TAU = Math.PI * 2;
const FL = 400, DESK = -1500, PRESS = -560, STUDIO = 420, ADS = 1260;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'f8';

// ───────── world ─────────
function bg(g) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1A0A13'); gr.addColorStop(1, WINE); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function far(g) { g.fillStyle = '#331524'; for (let i = 0; i < 16; i++) { const x = -2600 + i * 340, h = 380 + (i * 151) % 420; g.fillRect(x, FL - h - 300, 280, h + 300); g.fillStyle = 'rgba(242,184,75,0.25)'; for (let k = 0; k < 5; k++) g.fillRect(x + 40 + (k % 2) * 120, FL - h - 240 + k * 90, 60, 30); g.fillStyle = '#331524'; } }
function street(g) { g.fillStyle = '#22101A'; g.fillRect(-3200, FL, 6400, 1500); g.fillStyle = '#4A2236'; g.fillRect(-3200, FL, 6400, 22); }
function room(g, t) { lift(g, 14); g.fillStyle = WINE2; g.fillRect(DESK - 380, -260, 640, FL + 260); flat(g); g.fillStyle = '#6E3A50'; rr(g, DESK - 300, 200, 480, 28, 6); g.fill(); g.fillRect(DESK - 270, 228, 18, FL - 228); g.fillRect(DESK + 150, 228, 18, FL - 228);
  txt(g, 'INTERVIEW', DESK - 60, -200, 34, { color: CREAM, align: 'center', wt: 900, ls: 6 }); }
function sapBuilding(g, t, run) { const x = PRESS; lift(g, 18, 0.45); g.fillStyle = '#3A2A3F'; g.fillRect(x - 380, -420, 760, FL + 420); flat(g); g.fillStyle = MINT; rr(g, x - 150, -480, 300, 70, 10); g.fill(); txt(g, 'INSIDE SAP', x, -445, 34, { color: INK, align: 'center', wt: 900, ls: 4 });
  // the press: two rollers, a frame, pages feeding out
  g.fillStyle = '#5B5160'; rr(g, x - 240, -60, 480, 300, 16); g.fill(); g.fillStyle = STEEL; [0, 1].forEach(i => { g.save(); g.translate(x - 120 + i * 240, 60); g.rotate(run * 6 * (i ? -1 : 1)); g.beginPath(); g.arc(0, 0, 70, 0, TAU); g.fill(); g.fillStyle = '#3B3542'; g.fillRect(-70, -6, 140, 12); g.restore(); g.fillStyle = STEEL; });
  txt(g, 'SMARTFORMS', x, 200, 34, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' }); }
function studio(g, t) { const x = STUDIO; lift(g, 18, 0.45); g.fillStyle = '#4A2A3A'; g.fillRect(x - 330, -340, 660, FL + 340); flat(g); g.fillStyle = AMBER; rr(g, x - 170, -400, 340, 70, 10); g.fill(); txt(g, 'OUTSIDE STUDIO', x, -365, 30, { color: INK, align: 'center', wt: 900, ls: 3 });
  // easel with a layout drawing
  g.strokeStyle = '#B08A5A'; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 120, FL); g.lineTo(x - 40, -160); g.moveTo(x + 120, FL); g.lineTo(x + 40, -160); g.stroke(); g.fillStyle = CREAM; rr(g, x - 170, -220, 340, 260, 8); g.fill();
  g.strokeStyle = 'rgba(26,18,22,0.6)'; g.lineWidth = 3; g.setLineDash([10, 8]); g.strokeRect(x - 150, -200, 300, 60); g.strokeRect(x - 150, -120, 140, 120); g.strokeRect(x + 10, -120, 140, 120); g.setLineDash([]);
  txt(g, 'SFP · Adobe designer', x, 120, 28, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' }); }
function adsMachine(g, t, glow) { const x = ADS; lift(g, 18, 0.45); g.fillStyle = '#2E3240'; rr(g, x - 220, -200, 440, FL + 200, 20); g.fill(); flat(g);
  for (let i = 0; i < 6; i++) { g.fillStyle = (i + Math.floor(t * 3)) % 3 === 0 ? MINT : 'rgba(46,230,166,0.25)'; g.fillRect(x - 170, -150 + i * 40, 120, 18); }
  g.fillStyle = '#151820'; rr(g, x - 160, 160, 320, 40, 8); g.fill(); txt(g, 'ADS', x + 90, -100, 64, { color: MINT, align: 'center', wt: 900 }); txt(g, 'render server', x + 90, -40, 24, { color: '#B9C0CF', align: 'center', wt: 800 });
  // cable from studio
  g.strokeStyle = `rgba(46,230,166,${0.4 + glow * 0.6})`; g.lineWidth = 8; g.beginPath(); g.moveTo(STUDIO + 330, 200); g.bezierCurveTo(STUDIO + 560, 360, ADS - 400, 360, ADS - 220, 160); g.stroke();
  if (glow > 0) { const k = (t * 0.8) % 1, px = lerp(STUDIO + 330, ADS - 220, k); g.fillStyle = MINT; g.beginPath(); g.arc(px, 200 + Math.sin(k * Math.PI) * 130, 12, 0, TAU); g.fill(); } }
function page(g, x, y, s, label, col = CREAM, pdf = false) { g.save(); g.translate(x, y); g.scale(s, s); lift(g, 8, 0.35); g.fillStyle = col; g.fillRect(-60, -80, 120, 160); flat(g); g.fillStyle = 'rgba(26,18,22,0.4)'; for (let i = 0; i < 5; i++) g.fillRect(-44, -56 + i * 22, 60 + (i % 2) * 28, 8);
  if (pdf) { g.fillStyle = RED; rr(g, -40, 34, 80, 34, 6); g.fill(); txt(g, 'PDF', 0, 52, 22, { color: '#fff', align: 'center', wt: 900 }); } else if (label) txt(g, label, 0, 52, 18, { color: INK, align: 'center', wt: 900 }); g.restore(); }
// ───────── screen kit ─────────
function press(g, lines, y0, px, k, hot = []) {   // letterpress: type block presses down, lifts, leaves the inked line
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), bw = Math.min(1000, Math.max(...ws) + 100), hh = px * 1.28, bh = lines.length * hh + 44, x0 = CX - bw / 2;
  g.globalAlpha = clamp(k * 5); lift(g, 14, 0.45); g.fillStyle = CREAM; rr(g, x0, y0, bw, bh, 6); g.fill(); flat(g); g.strokeStyle = 'rgba(26,18,22,0.35)'; g.lineWidth = 2; [[x0 - 14, y0 + 10, x0 - 2, y0 + 10], [x0 + bw + 2, y0 + 10, x0 + bw + 14, y0 + 10]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }); g.globalAlpha = 1;
  const ink = clamp(k * 2.2 - 0.5); lines.forEach((l, i) => { let xx = CX - ws[i] / 2; const y = y0 + 22 + i * hh + hh / 2; g.save(); g.globalAlpha = ink; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, y, px, { color: on ? '#0E9C6E' : INK, wt: 900 }); g.font = `900 ${px}px InterTight`; xx += g.measureText(wd + ' ').width; }); g.restore(); });
  const b = Math.sin(clamp(k * 1.6) * Math.PI); if (k < 0.62) { g.fillStyle = '#6A6C78'; g.globalAlpha = 0.95; rr(g, x0 + 10, y0 - 160 + b * 166, bw - 20, bh - 6, 6); g.fill(); g.fillStyle = '#4B4D58'; g.fillRect(CX - 30, y0 - 400 + b * 166, 60, 240); }
  g.restore(); }
function proof(g, x, y, plain, term, a, col = MINT) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = clamp(a * 1.4); g.translate(x, y); g.beginPath(); g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 90;
  g.rect(-w / 2 - 20, -80, (w + 40) * eo(k), 160); g.clip(); lift(g, 10, 0.4); g.fillStyle = CREAM; g.fillRect(-w / 2, -58, w, 116); flat(g); g.fillStyle = col; g.fillRect(-w / 2, -58, w, 10);
  g.strokeStyle = 'rgba(26,18,22,0.5)'; g.lineWidth = 2; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { const cx = sx * (w / 2 + 6), cy = sy * 64; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sx * 16, cy); g.moveTo(cx, cy); g.lineTo(cx, cy + sy * 16); g.stroke(); });
  txt(g, plain, 0, -8, 38, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 34, 26, { color: '#7A2E4A', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function stamp(g, x, y, r, a) { if (a <= 0) return; g.save(); const k = back(clamp(a * 2), 2.4); g.globalAlpha = clamp(a * 3) * 0.85; g.strokeStyle = MINT; g.lineWidth = 9; g.translate(x, y); g.scale(1.4 - 0.4 * k, 1.4 - 0.4 * k); g.rotate(-0.1); g.beginPath(); g.ellipse(0, 0, r, r * 0.42, 0, 0, TAU); g.stroke(); g.restore(); }
function counter(g, x, y, n, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 10, 0.4); g.fillStyle = '#151216'; rr(g, x - 70, y - 70, 140, 140, 70); g.fill(); flat(g); g.strokeStyle = STEEL; g.lineWidth = 6; g.stroke();
  txt(g, String(n), x, y + 4, 76, { color: MINT, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function shred(g, x, y, s, k) { if (k <= 0 || k >= 1) return; g.save(); g.font = '900 40px InterTight'; const w = g.measureText(s).width + 80; const into = eio(clamp(k * 2));
  g.fillStyle = '#4B4D58'; rr(g, x - w / 2 - 40, y + 60, w + 80, 70, 12); g.fill(); g.fillStyle = '#111'; g.fillRect(x - w / 2 - 10, y + 60, w + 20, 10);
  g.save(); g.beginPath(); g.rect(x - w, y - 300, w * 2, 360); g.clip(); g.translate(0, into * 120); lift(g, 10, 0.4); g.fillStyle = '#FFF'; rr(g, x - w / 2, y - 60, w, 120, 10); g.fill(); flat(g); txt(g, s, x, y, 40, { color: RED, align: 'center', wt: 900 }); g.restore();
  if (k > 0.4) { const f = seg(k, 0.4, 1.2); for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#FFF' : '#F1E9EB'; g.save(); g.globalAlpha = 1 - f; g.translate(x - w / 2 + i * w / 10 + w / 20, y + 130 + f * 110 + (i % 3) * 18); g.rotate((i % 2 ? 1 : -1) * f * 0.3); g.fillRect(-w / 22, 0, w / 11, 90); g.restore(); } }
  g.restore(); }
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -64, w, 128, 28); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 70, 56); g.lineTo(-w / 2 + 20, 118); g.lineTo(-w / 2 + 140, 60); g.fill(); flat(g); txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function code(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 70, w = 940, lh = 46, h = 84 + lines.length * lh;
  g.save(); g.globalAlpha = clamp(a * 3); lift(g, 18, 0.45); g.fillStyle = '#17121A'; rr(g, x, y, w, h, 14); g.fill(); flat(g); g.fillStyle = o.band || MINT; rr(g, x, y, w, 52, { upperLeft: 14, upperRight: 14 }); g.fill(); txt(g, title, x + 26, y + 27, 26, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const r = o.reveal ? o.reveal(i) : 1; if (r <= 0) return; const yy = y + 96 + i * lh; g.save(); g.globalAlpha *= r; if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(46,230,166,0.22)'; g.fillRect(x + 12, yy - 22, w - 24, 44); }
    let xx = x + 26; g.font = '700 29px JBMono'; l.split(/(\s+)/).forEach(tk => { const kw = /^(CALL|FUNCTION|EXPORTING|IMPORTING)$/.test(tk); txt(g, tk, xx, yy, 29, { color: /_NAME'$/.test(tk) ? MINT : kw ? '#F5A3C0' : '#F1EAF0', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); g.restore(); });
  g.restore(); }

const SSF = ["CALL FUNCTION 'SSF_FUNCTION_MODULE_NAME'", "  EXPORTING formname = 'ZINVOICE_SF'", '  IMPORTING fm_name  = lv_fm.', 'CALL FUNCTION lv_fm ...'];
const FP = ["CALL FUNCTION 'FP_FUNCTION_MODULE_NAME'", "  EXPORTING i_name     = 'ZINVOICE_AF'", '  IMPORTING e_funcname = lv_fm.'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: -200, y: 60, dolly: -0.95 }], [C.s2 - 0.2, { x: -160, y: 60, dolly: -0.9 }, 'lin'],
    [C.s2 + 0.9, { x: DESK + 40, y: 150, dolly: -0.1, rot: -0.01 }, 'io'], [C.s3 - 0.2, { x: DESK + 60, y: 150, dolly: -0.06 }, 'lin'],
    [C.s3 + 1.1, { x: (PRESS + STUDIO) / 2, y: 40, dolly: -0.75 }, 'o'], [C.s4 - 0.2, { x: (PRESS + STUDIO) / 2 - 40, y: 40, dolly: -0.72 }, 'lin'],
    [C.s4 + 1.0, { x: PRESS, y: 60, dolly: -0.3, rot: 0.01 }, 'io'], [C.s5 - 0.2, { x: PRESS + 40, y: 60, dolly: -0.28 }, 'lin'],
    [C.s5 + 1.1, { x: STUDIO, y: 40, dolly: -0.32 }, 'io'], [C.s5 + (C.s6 - C.s5) * 0.55, { x: (STUDIO + ADS) / 2, y: 40, dolly: -0.45 }, 'lin'], [C.s6 - 0.2, { x: ADS - 80, y: 60, dolly: -0.36 }, 'io'],
    [C.s6 + 1.0, { x: ADS - 120, y: 120, dolly: -0.18, rot: -0.012 }, 'i'], [C.s7 - 0.2, { x: ADS - 140, y: 120, dolly: -0.16 }, 'lin'],
    [C.s7 + 1.2, { x: DESK + 80, y: 120, dolly: -0.3 }, 'io'], [C.s8 - 0.2, { x: DESK + 120, y: 120, dolly: -0.28 }, 'lin'],
    [C.s8 + 1.6, { x: -100, y: 60, dolly: -1.05 }, 'o'], [C.end, { x: -100, y: 60, dolly: -1.1 }]];
  const cam = camAt(keys, t);
  bg(g); keyLight(g, { x: 900, y: 240, r: 1500, warm: 'rgba(255,200,150,0.12)' });
  layer(g, cam, 2.2, g2 => far(g2), { dof: 0.4 });
  const run = t > C.s4 ? (t - C.s4) : 0, feed = seg(t, C.genW, C.genW + 1.6), glow = t > C.adsW ? 1 : 0, pdfOut = seg(t, C.adsW + 0.5, C.adsW + 2.0);
  layer(g, cam, 1, g2 => { street(g2); room(g2, t); sapBuilding(g2, t, run); studio(g2, t); adsMachine(g2, t, glow);
    if (feed > 0) for (let i = 0; i < 3; i++) { const f = clamp(feed * 3 - i); if (f > 0) page(g2, PRESS + 260 + f * 120 + i * 20, 260 - i * 10, 0.9, 'OTF'); }
    if (pdfOut > 0) page(g2, ADS, 180 + 40 * (1 - eo(pdfOut)), 1.0, '', CREAM, true);
    if (t > C.fillW && t < C.s7) { page(g2, ADS + 260, 300, 1.2, '', CREAM, true); g2.strokeStyle = MINT; g2.lineWidth = 4; [[0, 0], [0, 40]].forEach(([dx, dy]) => g2.strokeRect(ADS + 200 + dx, 220 + dy, 120, 26)); }
    actor(g2, DESK - 220, FL, 1.15, t, 'boss', SEED() + 'i', { pose: t > C.s2 && t < C.s3 ? 'point' : 'cross', mood: t < C.s3 ? 'smug' : 'neutral' });
    actor(g2, DESK + 220, FL, 1.1, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t > C.s8 ? 'cheer' : 'stand', mood: t < C.s3 ? 'sweat' : t > C.s7 ? 'happy' : 'think' }); });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(60,24,42,0.9)'; g2.fillRect(-2600, -400, 110, 1600); g2.fillRect(2200, -400, 110, 1600); }, { dof: 0.6 });
  // screen layer
  if (t < C.s2) { press(g, ['SmartForm vs', 'Adobe Form?'], 300, 84, 1, ['smartform', 'adobe']); shred(g, CX, 1100, '"Adobe is just newer."', 0.01); }
  else if (t < C.s3) { press(g, ['"Not a difference.', 'What changes?"'], 300, 70, seg(t, C.s2, C.s2 + 0.8), ['changes']); shred(g, CX, 740, '"Adobe is just newer."', seg(t, C.s2 + 0.2, C.s2 + 2.4));
    bubble(g, CX, 610, 'What actually changes?', seg(t, C.chW - 0.2, C.chW + 0.3), 620); }
  else if (t < C.s4) { press(g, ['What is', 'a form?'], 300, 84, seg(t, C.s3, C.s3 + 0.8), ['form']);
    proof(g, CX, 680, 'Data in, printed invoice out', 'form = output template', seg(t, C.formW - 0.1, C.formW + 0.5));
    proof(g, CX, 1220, 'Two print shops', 'SmartForm · Adobe Form', seg(t, C.shopW - 0.1, C.shopW + 0.5), AMBER); }
  else if (t < C.s5) { press(g, ['1. SmartForm:', 'the in-house press'], 300, 72, seg(t, C.s4, C.s4 + 0.8), ['in', 'house']); counter(g, 940, 680, 1, seg(t, C.s4, C.s4 + 0.4));
    proof(g, CX, 1120, 'Windows on a page, inside SAP', 'T-code SMARTFORMS', seg(t, C.winW - 0.1, C.winW + 0.5));
    proof(g, CX, 1290, 'SAP generates a function module', '/1BCDWB/SF0000...', seg(t, C.genW - 0.1, C.genW + 0.5), AMBER); }
  else if (t < C.s6) { press(g, ['2. Adobe Form:', 'the outside studio'], 300, 72, seg(t, C.s5, C.s5 + 0.8), ['outside']); counter(g, 940, 680, 2, seg(t, C.s5, C.s5 + 0.4));
    [['Data comes in', 'interface (SFP)', C.ifW], ['Layout drawn in Adobe designer', 'layout', C.desW], ['A separate server renders it', 'ADS = Adobe Document Services', C.adsW]].forEach(([a, b, w], i) => proof(g, CX, 1000 + i * 150, a, b, seg(t, w - 0.1, w + 0.5), [MINT, AMBER, MINT][i])); }
  else if (t < C.s7) { press(g, ['Real PDF.', 'Even fillable.'], 300, 80, seg(t, C.s6, C.s6 + 0.8), ['pdf', 'fillable']); counter(g, 940, 680, 3, seg(t, C.s6, C.s6 + 0.4));
    proof(g, CX, 1060, 'SmartForm output must be converted', 'OTF -> PDF', seg(t, C.convW - 0.1, C.convW + 0.5), RED);
    proof(g, CX, 1230, 'New S/4HANA forms: Adobe', 'SAP recommendation', seg(t, C.recW - 0.1, C.recW + 0.5)); stamp(g, CX, 1230, 380, seg(t, C.recW + 0.3, C.recW + 0.7)); }
  else if (t < C.s8) { press(g, ['The line that', 'gets you hired'], 300, 76, seg(t, C.s7, C.s7 + 0.8), ['hired']); counter(g, 940, 680, 4, seg(t, C.s7, C.s7 + 0.4));
    code(g, 860, 'SMARTFORM', SSF, seg(t, C.ssfW - 0.2, C.ssfW + 0.2), { hl: i => i === 0 }); code(g, 1150, 'ADOBE FORM', FP, seg(t, C.ssfW + 0.6, C.ssfW + 1.0), { band: AMBER, hl: i => i === 0 });
    stamp(g, 540, 1380 + 0, 300, 0); }
  else { press(g, ['Inside SAP vs', 'outside studio'], 300, 76, seg(t, C.s8, C.s8 + 0.8), ['outside']);
    [['SmartForm prints inside SAP', 'SMARTFORMS'], ['Adobe needs ADS', 'SFP · real PDF'], ['Never hard-code the FM', 'SSF_ / FP_FUNCTION_MODULE_NAME']].forEach(([a, b], i) => proof(g, CX, 640 + i * 160, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [MINT, AMBER, MINT][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = MINT; g.font = '800 34px InterTight'; const s = 'Which T-code opens Adobe Forms?'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1140, w, 74, 37); g.fill(); txt(g, s, CX, 1178, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.4); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.chW = K(s, 'changes', 0.7); return [['error', s.t0 + 1.4], ['pop', C.chW]]; }),
  name: S(3, s => { C.formW = K(s, 'template', 0.3); C.shopW = Math.max(C.formW + 1.2, K(s, 'shops', 0.8, C.formW)); return [['snap', C.formW], ['snap', C.shopW]]; }),
  smart: S(4, s => { C.winW = K(s, 'windows', 0.5); C.genW = Math.max(C.winW + 1.0, K(s, 'generates', 0.75, C.winW)); return [['tick', s.t0 + 0.3], ['snap', C.winW], ['land', C.genW]]; }),
  adobe: S(5, s => { C.ifW = K(s, 'interface', 0.3); C.desW = Math.max(C.ifW + 1.0, K(s, 'designer', 0.55, C.ifW)); C.adsW = Math.max(C.desW + 1.0, K(s, 'server', 0.75, C.desW)); return [['tick', s.t0 + 0.3], ['snap', C.ifW], ['snap', C.desW], ['land', C.adsW]]; }),
  diff: S(6, s => { C.fillW = K(s, 'fillable', 0.25); C.convW = Math.max(C.fillW + 1.0, K(s, 'converted', 0.5, C.fillW)); C.recW = Math.max(C.convW + 1.0, K(s, 'recommends', 0.85, C.convW)); return [['tick', s.t0 + 0.3], ['pop', C.fillW], ['snap', C.convW], ['land', C.recW + 0.3]]; }),
  hire: S(7, s => { C.ssfW = K(s, 'ssf', 0.55); return [['tick', s.t0 + 0.3], ['snap', C.ssfW], ['snap', C.ssfW + 0.6]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['inside', 'needs', 'never'], 0.05, 0.35); C.ask = K(s, 'which', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
