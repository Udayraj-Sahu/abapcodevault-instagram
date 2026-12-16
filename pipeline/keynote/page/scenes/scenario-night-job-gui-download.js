// Real project scenario: "the report works, the night job fails" (GUI_DOWNLOAD in background), cinematic engine 17 Dec 2026
// CREATIVE DIRECTION: "The courier at the empty house". One street at dusk: on the left YOUR HOUSE (your PC with SAP GUI =
// the front end), on the right the SAP SERVER building with a big letterbox (the application server). The file is an
// envelope carried by a courier on a scooter. By day you are home: GUI_DOWNLOAD rings the bell and hands the file to
// your PC. At 2 AM the background job sends the courier again: the house is dark, no SAP GUI, no PC, nobody opens -
// GUI_DOWNLOAD raises NO_BATCH. Fix: drop it in the server's letterbox (OPEN DATASET / TRANSFER / CLOSE DATASET, AL11).
// Asker: the client (delivery manager) on a video call ("Same program. Why only at night?").
// Experienced layer: SY-BATCH = 'X' in background to branch; logical file names (transaction FILE, FILE_GET_NAME).
// Art: Indian residential street, plum dusk turning to deep night, orange accent, warm window light, sodium lamp.
// Motion: headline = NEON SIGN letters buzz on one by one with a flicker; wrong = the junior's guess sticky notes are
// BLOWN off the monitor by a gust and tumble away; entrance = envelopes slide out of a mail slot; emphasis = a PORCH
// LIGHT clicks on over the key item; labels = enamel HOUSE NUMBER PLATES; numbers = a flip CLOCK 14:00 -> 02:00.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const ORG = '#FF8A3D', PLUM = '#3A2346', NIGHT = '#120E1E', DAYSKY = '#F3C9A0', WALLC = '#E7D2B8', RED = '#E5484D', GRN = '#3DBE8B', INK = '#17131F', PAPER = '#FFF8EE', BLUE = '#2E5AAC';
const C = {}, TAU = Math.PI * 2;
const FL = 400, HOUSE = -760, SRV = 760;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'n4';
const mix = (a, b, k) => { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };

// ───────── world ─────────
function sky(g, night) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, mix(DAYSKY, NIGHT, night)); gr.addColorStop(1, mix('#F7E3C6', PLUM, night)); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function stars(g, night, t) { if (night < 0.3) return; g.fillStyle = '#FFF'; for (let i = 0; i < 60; i++) { const x = ((i * 397) % 3000) - 1500, y = -1000 + ((i * 211) % 700); g.globalAlpha = (night - 0.3) * (0.5 + 0.5 * Math.sin(t * 2 + i)); g.fillRect(x, y, 4, 4); } g.globalAlpha = 1;
  g.fillStyle = mix('#FFFFFF', '#F4E6C8', 0.5); g.globalAlpha = night; g.beginPath(); g.arc(300, -820, 60, 0, TAU); g.fill(); g.fillStyle = mix(DAYSKY, NIGHT, night); g.beginPath(); g.arc(328, -836, 54, 0, TAU); g.fill(); g.globalAlpha = 1; }
function skyline(g, night) { g.fillStyle = mix('#C9A98C', '#22192E', night); for (let i = 0; i < 14; i++) { const x = -2200 + i * 330, h = 300 + (i * 137) % 380; g.fillRect(x, FL - h - 200, 260, h + 200); } }
function road(g) { g.fillStyle = '#2C2733'; g.fillRect(-3000, FL, 6000, 1400); g.fillStyle = '#4A4352'; g.fillRect(-3000, FL, 6000, 26); g.fillStyle = 'rgba(255,220,150,0.5)'; for (let x = -3000; x < 3000; x += 220) g.fillRect(x, FL + 170, 110, 12); }
function house(g, night, lit, t) { const x = HOUSE; lift(g, 18, 0.45); g.fillStyle = mix(WALLC, '#4B3A52', night); g.fillRect(x - 330, -180, 660, FL + 180); flat(g);
  g.fillStyle = mix('#B5532F', '#5A2A2A', night); g.beginPath(); g.moveTo(x - 380, -170); g.lineTo(x, -430); g.lineTo(x + 380, -170); g.closePath(); g.fill();
  const win = lit ? '#FFD58A' : mix('#9DB7D0', '#1B1626', night); g.fillStyle = win; rr(g, x - 260, -60, 300, 220, 10); g.fill(); g.fillStyle = mix('#7A4E2E', '#2B1E1E', night); rr(g, x + 90, 120, 150, FL - 120, 8); g.fill();
  if (lit) { g.fillStyle = 'rgba(255,213,138,0.25)'; g.beginPath(); g.moveTo(x - 260, 160); g.lineTo(x + 40, 160); g.lineTo(x + 140, FL); g.lineTo(x - 300, FL); g.fill(); }
  // the PC inside the window
  g.fillStyle = '#1D1B25'; rr(g, x - 200, 10, 180, 120, 8); g.fill(); g.fillStyle = lit ? '#5AA9E6' : '#141218'; g.fillRect(x - 188, 22, 156, 90); if (lit) { g.fillStyle = '#fff'; g.fillRect(x - 178, 32, 70, 10); g.fillRect(x - 178, 52, 110, 8); }
  g.fillStyle = '#FFB648'; g.beginPath(); g.arc(x + 60, 150, 10, 0, TAU); g.fill(); txt(g, 'YOUR PC', x, -250, 34, { color: night > 0.5 ? '#D9CDE6' : INK, align: 'center', wt: 900, ls: 4 }); }
function server(g, night, t, slot) { const x = SRV; lift(g, 20, 0.45); g.fillStyle = mix('#5E6A7D', '#2A3040', night); g.fillRect(x - 300, -560, 600, FL + 560); flat(g);
  for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) { g.fillStyle = (r * 3 + c + Math.floor(t * 2)) % 5 === 0 ? '#7CFFB2' : 'rgba(180,220,255,0.55)'; g.fillRect(x - 240 + c * 125, -500 + r * 90, 90, 40); }
  txt(g, 'SAP SERVER', x, -620, 36, { color: night > 0.5 ? '#D9CDE6' : INK, align: 'center', wt: 900, ls: 4 });
  // letterbox
  g.fillStyle = ORG; rr(g, x - 130, 150, 260, 200, 18); g.fill(); g.fillStyle = '#3B1E0E'; rr(g, x - 90, 200, 180, 22, 6); g.fill(); txt(g, 'FILES', x, 290, 34, { color: INK, align: 'center', wt: 900, ls: 3 });
  if (slot > 0) { g.fillStyle = PAPER; g.fillRect(x - 60, 160 - 40 * (1 - slot), 120, 50 * (1 - slot) + 4); } }
function lamp(g, x, night) { g.fillStyle = '#3A3442'; g.fillRect(x - 8, -300, 16, FL + 300); g.fillRect(x - 8, -300, 120, 14); if (night > 0.4) { g.fillStyle = `rgba(255,190,110,${0.22 * night})`; g.beginPath(); g.moveTo(x + 80, -280); g.lineTo(x + 280, FL); g.lineTo(x - 120, FL); g.fill(); } g.fillStyle = night > 0.4 ? '#FFC877' : '#8E8696'; g.beginPath(); g.arc(x + 100, -278, 18, 0, TAU); g.fill(); }
function envelope(g, x, y, s, label, col = PAPER) { g.save(); g.translate(x, y); g.scale(s, s); lift(g, 8, 0.35); g.fillStyle = col; rr(g, -70, -46, 140, 92, 6); g.fill(); flat(g); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-70, -46); g.lineTo(0, 6); g.lineTo(70, -46); g.stroke(); if (label) txt(g, label, 0, 26, 18, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function scooter(g, x, t, carry, dir = 1) { g.save(); g.translate(x, FL); g.scale(dir, 1); g.fillStyle = ORG; rr(g, -90, -90, 170, 50, 22); g.fill(); g.fillStyle = '#26212C'; [-70, 70].forEach(wx => { g.beginPath(); g.arc(wx, -22, 24, 0, TAU); g.fill(); });
  g.fillStyle = '#26212C'; g.fillRect(60, -170, 12, 90); g.fillRect(40, -172, 60, 10); g.restore(); actor(g, x - dir * 10, FL - 50, 0.9, t, 'driver', SEED() + 'c', { pose: 'stand', mood: 'neutral' });
  if (carry) envelope(g, x - dir * 90, FL - 150, 0.8, 'FILE'); }
// ───────── screen kit ─────────
function neon(g, lines, y0, px, k, hot = [], t = 0) { if (k <= 0) return; g.save(); const n = lines.join(' ').length; let idx = 0; g.font = `900 ${px}px InterTight`;
  const bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 90), hh = px * 1.3, bh = lines.length * hh + 40;
  g.globalAlpha = clamp(k * 4); g.fillStyle = 'rgba(18,14,30,0.82)'; rr(g, CX - bw / 2, y0, bw, bh, 18); g.fill(); g.strokeStyle = 'rgba(255,138,61,0.5)'; g.lineWidth = 3; g.stroke(); g.globalAlpha = 1;
  lines.forEach((l, i) => { const y = y0 + 20 + i * hh + hh / 2, ws = g.measureText(l).width; let xx = CX - ws / 2;
    for (const ch of l) { const on = clamp(k * (n + 4) / 1.0 - idx * 0.9) ; const fl = on > 0 && on < 1 ? (Math.sin((t + idx) * 60) > 0 ? 1 : 0.25) : on >= 1 ? 1 : 0; idx++;
      g.save(); g.globalAlpha = fl;
      g.shadowColor = ORG; g.shadowBlur = 18; txt(g, ch, xx, y, px, { color: '#FFE9D6', wt: 900 }); g.restore(); g.font = `900 ${px}px InterTight`; xx += g.measureText(ch).width; } });
  // hot words: orange underline glow
  lines.forEach((l, i) => hot.forEach(h => { const j = l.toLowerCase().indexOf(h); if (j < 0 || k < 0.9) return; g.font = `900 ${px}px InterTight`; const ws = g.measureText(l).width, x0 = CX - ws / 2 + g.measureText(l.slice(0, j)).width, w = g.measureText(l.slice(j, j + h.length)).width;
    g.fillStyle = ORG; g.fillRect(x0, y0 + 20 + i * hh + hh - 8, w, 7); }));
  g.restore(); }
function plate(g, x, y, plain, term, a, col = BLUE) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.4), 1.5); g.translate(x, y); g.scale(k, k); g.font = '900 38px InterTight';
  const w = Math.max(g.measureText(plain).width, term.length * 17) + 90; lift(g, 12, 0.45); g.fillStyle = col; rr(g, -w / 2, -60, w, 120, 18); g.fill(); flat(g); g.strokeStyle = '#FFFFFF'; g.lineWidth = 5; rr(g, -w / 2 + 10, -50, w - 20, 100, 12); g.stroke();
  g.fillStyle = '#E8E2D8'; [[-w / 2 + 24, 0], [w / 2 - 24, 0]].forEach(([sx]) => { g.beginPath(); g.arc(sx, -36, 5, 0, TAU); g.fill(); });
  txt(g, plain, 0, -12, 38, { color: '#FFFFFF', align: 'center', wt: 900 }); txt(g, term, 0, 30, 26, { color: '#FFE2C8', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function porch(g, x, y, w, a) { if (a <= 0) return; g.save(); g.globalAlpha = a * 0.5; const gr = g.createRadialGradient(x, y - 40, 10, x, y, w); gr.addColorStop(0, 'rgba(255,210,140,0.9)'); gr.addColorStop(1, 'rgba(255,210,140,0)'); g.fillStyle = gr; g.fillRect(x - w, y - w, w * 2, w * 2); g.restore(); }
function clock(g, x, y, hh, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); [0, 1].forEach(i => { lift(g, 10, 0.4); g.fillStyle = '#1F1A28'; rr(g, x + i * 120 - 110, y - 60, 110, 120, 12); g.fill(); flat(g); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(x + i * 120 - 110, y - 2, 110, 4);
  txt(g, hh.split(':')[i], x + i * 120 - 55, y + 4, 64, { color: '#FFE9D6', align: 'center', wt: 900, fam: 'JBMono' }); }); txt(g, ':', x + 5, y, 50, { color: ORG, align: 'center', wt: 900 }); g.restore(); }
function code(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 70, w = 940, lh = 46, h = 84 + lines.length * lh;
  g.save(); g.globalAlpha = clamp(a * 3); const dy = (1 - eo(clamp(a * 1.5))) * 60; g.translate(0, dy); lift(g, 18, 0.45); g.fillStyle = '#1A1622'; rr(g, x, y, w, h, 16); g.fill(); flat(g);
  g.fillStyle = o.band || ORG; rr(g, x, y, w, 52, { upperLeft: 16, upperRight: 16 }); g.fill(); txt(g, title, x + 28, y + 27, 26, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const r = o.reveal ? o.reveal(i) : 1; if (r <= 0) return; const yy = y + 96 + i * lh; g.save(); g.globalAlpha *= r; if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(255,138,61,0.25)'; g.fillRect(x + 12, yy - 22, w - 24, 44); }
    let xx = x + 28; g.font = '700 30px JBMono'; l.split(/(\s+)/).forEach(tk => { const kw = /^(CALL|FUNCTION|EXPORTING|TABLES|EXCEPTIONS|OPEN|DATASET|FOR|OUTPUT|IN|TEXT|MODE|ENCODING|DEFAULT|TRANSFER|TO|CLOSE|LOOP|AT|INTO|DATA|ENDLOOP|IF|ELSE|ENDIF)$/.test(tk.replace(/[(),.@:]/g, ''));
      txt(g, tk, xx, yy, 30, { color: /no_batch/.test(tk) ? '#FF8A80' : kw ? '#FFB27A' : '#EFE8F5', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); g.restore(); });
  g.restore(); }
function sticky(g, x, y, s, gust, i) { const k = eio(gust); g.save(); g.translate(x + k * (900 + i * 120), y - k * (300 + i * 140) + k * k * 200); g.rotate((i % 2 ? 1 : -1) * 0.05 + k * (3 + i)); g.globalAlpha = 1 - seg(gust, 0.7, 1);
  lift(g, 8, 0.35); g.fillStyle = ['#FFE27A', '#FFB3C1', '#B5E8FF'][i % 3]; g.fillRect(-150, -70, 300, 140); flat(g); txt(g, s, 0, 0, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -64, w, 128, 28); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 70, 56); g.lineTo(w / 2 - 20, 118); g.lineTo(w / 2 - 140, 60); g.fill(); flat(g); txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function jobRow(g, y, status, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 14, 0.4); g.fillStyle = '#F4F1F8'; rr(g, 90, y, 900, 140, 14); g.fill(); flat(g); g.fillStyle = '#3A3F55'; rr(g, 90, y, 900, 44, { upperLeft: 14, upperRight: 14 }); g.fill();
  txt(g, 'SM37  ·  JOB OVERVIEW', 116, y + 23, 22, { color: '#fff', wt: 900, ls: 2 }); txt(g, 'ZPAY_FILE_NIGHT', 116, y + 94, 34, { color: INK, wt: 800, fam: 'JBMono' });
  g.fillStyle = status === 'Cancelled' ? RED : GRN; rr(g, 720, y + 66, 240, 56, 28); g.fill(); txt(g, status, 840, y + 95, 30, { color: '#fff', align: 'center', wt: 900 }); g.restore(); }

const GUI = ["CALL FUNCTION 'GUI_DOWNLOAD'", "  EXPORTING filename = lv_pc_file", "  TABLES data_tab = lt_lines", "  EXCEPTIONS no_batch = 1 ..."];
const DS = ['OPEN DATASET lv_file FOR OUTPUT', '  IN TEXT MODE ENCODING DEFAULT.', 'LOOP AT lt_lines INTO DATA(lv_line).', '  TRANSFER lv_line TO lv_file.', 'ENDLOOP.', 'CLOSE DATASET lv_file.'];
const BATCH = ['IF sy-batch = abap_true.', '  " night job: OPEN DATASET ...', 'ELSE.', "  " + '" user online: GUI_DOWNLOAD', 'ENDIF.'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: 40, dolly: -0.7 }], [C.s2 - 0.2, { x: 40, y: 40, dolly: -0.66 }, 'lin'],
    [C.s2 + 0.9, { x: HOUSE + 120, y: 120, dolly: -0.1, rot: 0.01 }, 'io'], [C.s3 - 0.2, { x: HOUSE + 140, y: 120, dolly: -0.08 }, 'lin'],
    [C.s3 + 1.0, { x: HOUSE + 300, y: 60, dolly: -0.45 }, 'o'], [C.s4 - 0.2, { x: -100, y: 60, dolly: -0.5 }, 'lin'],
    [C.s4 + 1.0, { x: HOUSE + 60, y: 140, dolly: -0.2, rot: -0.012 }, 'io'], [C.s5 - 0.2, { x: HOUSE + 40, y: 140, dolly: -0.18 }, 'lin'],
    [C.s5 + 1.2, { x: SRV - 40, y: 160, dolly: -0.3 }, 'io'], [C.s6 - 0.2, { x: SRV - 60, y: 160, dolly: -0.26 }, 'lin'],
    [C.s6 + 1.0, { x: 0, y: -80, dolly: -0.6, rot: 0.008 }, 'i'], [C.s7 - 0.2, { x: 0, y: -60, dolly: -0.62 }, 'lin'],
    [C.s7 + 1.6, { x: 0, y: 40, dolly: -0.92 }, 'o'], [C.end, { x: 0, y: 40, dolly: -0.95 }]];
  const cam = camAt(keys, t);
  const night = t < C.s3 ? 1 : t < C.s4 ? (t < C.nightW ? 1 - seg(t, C.s3, C.s3 + 0.8) : seg(t, C.nightW - 0.3, C.nightW + 0.9)) : 1;
  const lit = night < 0.5;
  sky(g, night); keyLight(g, { x: 880, y: 180, r: 1400, warm: night > 0.5 ? 'rgba(255,170,90,0.12)' : 'rgba(255,240,210,0.2)' });
  layer(g, cam, 2.4, g2 => { stars(g2, night, t); skyline(g2, night); }, { dof: 0.4 });
  // story state: courier rides
  let cx = null, carry = false, dir = 1, slot = 0;
  if (t > C.s3 && t < C.s4) { const k = t < C.nightW ? seg(t, C.s3 + 0.6, C.s3 + 2.4) : seg(t, C.nightW + 0.6, C.nightW + 2.6); cx = lerp(SRV - 380, HOUSE + 420, eio(k)); carry = true; dir = -1; }
  if (t > C.s4 && t < C.s5) { const k = seg(t, C.s4 + 0.2, C.s4 + 1.4), back2 = seg(t, C.batchW, C.batchW + 2); cx = lerp(lerp(SRV - 380, HOUSE + 420, eio(k)), SRV - 380, eio(back2)); carry = true; dir = back2 > 0 ? 1 : -1; }
  if (t > C.s5 && t < C.s6) { const k = seg(t, C.s5 + 0.2, C.s5 + 2.0); cx = lerp(HOUSE + 420, SRV - 260, eio(k)); carry = k < 0.95; dir = 1; slot = seg(t, C.s5 + 1.8, C.s5 + 2.4); }
  layer(g, cam, 1, g2 => { road(g2); house(g2, night, lit, t); server(g2, night, t, slot); lamp(g2, -60, night); lamp(g2, 1300, night);
    if (cx !== null) scooter(g2, cx, t, carry, dir);
    if (t > C.s4 && t < C.s5 && t > C.bellW) { const r = seg(t, C.bellW, C.bellW + 1.2); g2.strokeStyle = `rgba(255,138,61,${1 - r})`; g2.lineWidth = 6; [0, 1].forEach(j => { g2.beginPath(); g2.arc(HOUSE + 165, 200, 40 + r * 90 + j * 30, -1.2, 1.2); g2.stroke(); }); }
    if (t > C.s5 + 2 && t < C.s7) envelope(g2, SRV, 240, 0.7, 'FILE');
    if (lit && t > C.s3 && t > C.s3 + 2.3) envelope(g2, HOUSE - 110, 70, 0.6, 'FILE');
    actor(g2, HOUSE - 560, FL, 1.2, t, 'dev', SEED(), { pose: t < C.s3 + 2.5 && t > C.s3 ? 'type' : t > C.s7 ? 'cheer' : t > C.s4 && t < C.s5 ? 'facepalm' : 'stand', mood: night > 0.5 && t < C.s5 ? 'sweat' : 'happy', alpha: 1 });
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(30,22,40,0.9)'; g2.beginPath(); g2.ellipse(-1500, 900, 400, 250, 0, 0, TAU); g2.fill(); g2.beginPath(); g2.ellipse(1600, 950, 420, 240, 0, 0, TAU); g2.fill(); }, { dof: 0.6 });
  // screen layer
  if (t < C.s2) { neon(g, ['Works by day.', 'Fails at night.'], 300, 80, 1, ['night'], t); clock(g, CX, 640, '02:00', 1); jobRow(g, 1080, 'Cancelled', 1); }
  else if (t < C.s3) { neon(g, ['"Same program.', 'Why only at night?"'], 300, 66, seg(t, C.s2, C.s2 + 1.0), ['night'], t); bubble(g, CX, 1040, 'Why only at night?', seg(t, C.askW - 0.2, C.askW + 0.3), 640); }
  else if (t < C.s4) { neon(g, ['The junior', 'checks...'], 300, 76, seg(t, C.s3, C.s3 + 0.8), [], t); clock(g, CX, 620, t < C.nightW ? '14:00' : '02:00', 1);
    const gust = seg(t, C.nightW + 0.6, C.nightW + 1.6); [['SE38: works!', C.s3 + 0.3], ['Variant? fine', C.varW], ['Auth? fine', C.varW + 0.6]].forEach(([s, w], i) => { if (t > w) sticky(g, 330 + i * 200, 1000 + i * 70, s, gust, i); });
    if (t > C.nightW) jobRow(g, 1150, 'Cancelled', seg(t, C.nightW + 0.4, C.nightW + 0.8)); }
  else if (t < C.s5) { neon(g, ['No GUI at night.', 'Nobody home.'], 300, 72, seg(t, C.s4, C.s4 + 0.8), ['nobody'], t);
    plate(g, 300, 650, 'Your PC', 'front end', seg(t, C.feW - 0.1, C.feW + 0.4), BLUE); plate(g, 780, 650, 'SAP server', 'app server', seg(t, C.feW + 0.3, C.feW + 0.8), '#6B4E8F');
    code(g, 1060, 'DELIVERS TO YOUR PC', GUI, seg(t, C.gdW - 0.2, C.gdW + 0.2), { band: RED, hl: i => i === 3 && t > C.batchW }); porch(g, 300, 1340, 260, seg(t, C.batchW, C.batchW + 0.3)); }
  else if (t < C.s6) { neon(g, ['Drop it in the', "server's letterbox"], 300, 66, seg(t, C.s5, C.s5 + 0.8), ['letterbox'], t);
    code(g, 980, 'WRITE ON THE SERVER', DS, seg(t, C.odW - 0.2, C.odW + 0.2), { band: GRN, hl: i => (i < 2 && t < C.trW) || (i === 3 && t > C.trW && t < C.clW) || (i === 5 && t > C.clW) });
    plate(g, CX, 700, 'See the files', 'T-code AL11', seg(t, C.alW - 0.1, C.alW + 0.4), '#6B4E8F'); }
  else if (t < C.s7) { neon(g, ['The trap', 'seniors know'], 300, 76, seg(t, C.s6, C.s6 + 0.8), ['trap'], t);
    code(g, 900, 'ONE PROGRAM, BOTH WAYS', BATCH, seg(t, C.sbW - 0.2, C.sbW + 0.2), { band: ORG, hl: i => i === 0 });
    plate(g, CX, 640, "'X' in background", 'SY-BATCH', seg(t, C.sbW, C.sbW + 0.5), BLUE);
    plate(g, CX, 1340, 'No hard-coded path', 'logical file: T-code FILE', seg(t, C.fileW - 0.1, C.fileW + 0.4), '#6B4E8F'); }
  else { neon(g, ['No GUI at night?', 'Use the server.'], 300, 70, seg(t, C.s7, C.s7 + 0.8), ['server'], t);
    [['Night job = no SAP GUI', 'GUI_DOWNLOAD: NO_BATCH'], ['Write on the server', 'OPEN DATASET · AL11'], ['Branch on SY-BATCH', 'logical file names']].forEach(([a, b], i) => plate(g, CX, 640 + i * 150, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.4), [RED, GRN, BLUE][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = ORG; g.font = '800 34px InterTight'; const s = 'Which T-code shows server files?'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1130, w, 74, 37); g.fill(); txt(g, s, CX, 1168, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.38); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.askW = K(s, 'night', 0.4); return [['pop', C.askW]]; }),
  break: S(3, s => { C.varW = K(s, 'variant', 0.35); C.nightW = Math.max(C.varW + 1.4, K(s, 'night', 0.6, C.varW)); return [['tick', C.varW], ['error', C.nightW + 1.0]]; }),
  cause: S(4, s => { C.gdW = K(s, 'download', 0.15); C.feW = Math.max(C.gdW + 0.8, K(s, 'front', 0.35, C.gdW)); C.bellW = Math.max(C.feW + 1.2, K(s, 'bell', 0.6, C.feW)); C.batchW = Math.max(C.bellW + 1.0, K(s, 'raises', 0.85, C.bellW)); return [['tick', C.gdW], ['snap', C.feW], ['pop', C.bellW], ['error', C.batchW]]; }),
  fix: S(5, s => { C.odW = K(s, 'open', 0.2); C.trW = Math.max(C.odW + 0.8, K(s, 'transfer', 0.4, C.odW)); C.clW = Math.max(C.trW + 0.6, K(s, 'close', 0.55, C.trW)); C.alW = Math.max(C.clW + 0.8, K(s, 'see', 0.85, C.clW)); return [['tick', C.odW], ['tick', C.trW], ['tick', C.clW], ['land', C.s5 + 2.0], ['pop', C.alW]]; }),
  trap: S(6, s => { C.sbW = K(s, 'batch', 0.2); C.fileW = Math.max(C.sbW + 2.0, K(s, 'path', 0.75, C.sbW)); return [['snap', C.sbW], ['pop', C.fileW]]; }),
  recap: S(7, s => { C.rc = seqCues(s, ['night', 'server', 'batch'], 0.05, 0.35); C.ask = K(s, 'which', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
