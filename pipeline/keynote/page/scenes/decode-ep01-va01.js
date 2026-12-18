// SAP Name Decoder EP 1: VA01 is German (cinematic engine, 18 Dec 2026)
// CREATIVE DIRECTION: "The German ticket office". A vintage station ticket office: dark green panelling, brass trim, a
// ticket window, warm lamps. The T-code is a big railway ticket whose letter tiles are dark until decoded. A fresher at the
// window asks "Why VA01 and not SO01?". Wrong way first: a long scroll of memorised T-codes crumples into a ball and is
// tossed into a brass bin. Then each letter is stamped with its German word: V Vertrieb (sales), A Auftrag (order), a brass
// number wheel for the document (0 order ... 4 contract), three tickets stamped CREATE / CHANGE / DISPLAY. Payoff: VA22
// decodes itself. Experienced layer: VL01N = Vertrieb Lieferung + N (newer Enjoy transaction). Ends with a quiz (VA42) and
// "Comment DECODE" for the cheat sheet.
// Motion: headlines revealed by a TICKET-WINDOW ROLLER SHUTTER rolling up; the rote list CRUMPLES and is tossed in a bin;
// tickets SLIDE OUT of the window slot; emphasis = a VALIDATION STAMP thumps down with an amber ink ring; labels = STAMP
// CARDS (German word bold, English below); numbers = a BRASS NUMBER WHEEL turning 0 to 4.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const GREEN = '#173A2E', GREEN2 = '#21503F', BRASS = '#C9A24A', BRASS2 = '#8F6F2A', CREAM = '#F4ECD8', INK = '#1A1D1A', AMBER = '#F5A524', RED = '#C8402E', MUTE = '#7D8A80';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'de1';

function office(g, cam, t) { g.fillStyle = GREEN; g.fillRect(0, 0, W, H);
  layer(g, cam, 1.6, g2 => { g2.fillStyle = GREEN2; for (let x = -2400; x < 2400; x += 300) { rr(g2, x + 20, -900, 260, 700, 10); g2.fill(); } g2.fillStyle = BRASS2; g2.fillRect(-3000, -160, 6000, 14);
    g2.fillStyle = '#0F241C'; rr(g2, -520, -820, 1040, 150, 14); g2.fill(); txt(g2, 'FAHRKARTEN · TICKETS', 0, -742, 54, { color: BRASS, align: 'center', wt: 900, ls: 6 }); }, { dof: 0.3 });
  layer(g, cam, 1, g2 => { g2.fillStyle = '#122E24'; g2.fillRect(-3000, 300, 6000, 1600); g2.fillStyle = BRASS; g2.fillRect(-3000, 296, 6000, 10);
    lift(g2, 20); g2.fillStyle = '#5A3A22'; g2.fillRect(-700, 150, 1400, 150); flat(g2); g2.fillStyle = BRASS; g2.fillRect(-700, 146, 1400, 8);
    g2.fillStyle = '#0B1A14'; rr(g2, -380, -140, 760, 290, { upperLeft: 160, upperRight: 160 }); g2.fill(); g2.strokeStyle = BRASS; g2.lineWidth = 10; rr(g2, -380, -140, 760, 290, { upperLeft: 160, upperRight: 160 }); g2.stroke();
    g2.fillStyle = 'rgba(255,214,140,0.10)'; rr(g2, -360, -120, 720, 260, { upperLeft: 150, upperRight: 150 }); g2.fill();
    [-1100, 1100].forEach(x => { g2.fillStyle = '#2A2A22'; g2.fillRect(x - 5, -700, 10, 300); g2.fillStyle = '#FFD58A'; g2.beginPath(); g2.arc(x, -390, 22, 0, TAU); g2.fill();
      const gr = g2.createRadialGradient(x, -390, 0, x, -390, 320); gr.addColorStop(0, 'rgba(255,213,138,0.35)'); gr.addColorStop(1, 'rgba(255,213,138,0)'); g2.fillStyle = gr; g2.fillRect(x - 320, -710, 640, 640); });
    actor(g2, -900, 300, 1.15, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t > C.s8 ? 'cheer' : 'stand', mood: t < C.s4 ? 'think' : 'happy' });
  }); }
// ───────── screen kit ─────────
function shutter(g, lines, y0, px, k, hot = []) {   // roller shutter rolls up to reveal the headline
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), w = Math.min(1000, Math.max(...ws) + 100), h = lines.length * px * 1.3 + 50, x0 = CX - w / 2;
  g.globalAlpha = clamp(k * 6); lift(g, 18, 0.5); g.fillStyle = CREAM; rr(g, x0, y0, w, h, 14); g.fill(); flat(g); g.strokeStyle = BRASS; g.lineWidth = 6; rr(g, x0, y0, w, h, 14); g.stroke(); g.globalAlpha = 1;
  lines.forEach((l, i) => { let xx = CX - ws[i] / 2; const y = y0 + 25 + i * px * 1.3 + px * 0.66; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, y, px, { color: on ? RED : INK, wt: 900 }); xx += g.measureText(wd + ' ').width; }); });
  const up = eio(clamp(k * 1.25)); const sh = h * (1 - up); if (sh > 1) { g.save(); g.beginPath(); g.rect(x0, y0, w, sh); g.clip(); g.fillStyle = '#6E7A72'; g.fillRect(x0, y0, w, sh); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = y0; y < y0 + sh; y += 18) g.fillRect(x0, y, w, 5); g.restore(); g.fillStyle = BRASS2; g.fillRect(x0, y0 + sh - 8, w, 10); }
  g.restore(); }
function ticket(g, code, y, lit, a = 1, opt = {}) {   // big railway ticket with letter tiles; lit = array of 0..1 per tile
  if (a <= 0) return; const n = code.length, tw = opt.tw || 170, gap = 16, w = n * tw + (n - 1) * gap + 120, h = 260, x0 = CX - w / 2;
  g.save(); g.globalAlpha = clamp(a * 3); g.translate(0, (1 - eo(clamp(a * 1.4))) * 120); lift(g, 22, 0.5); g.fillStyle = CREAM; rr(g, x0, y, w, h, 18); g.fill(); flat(g);
  g.fillStyle = GREEN; g.beginPath(); g.arc(x0, y + h / 2, 26, -Math.PI / 2, Math.PI / 2); g.fill(); g.beginPath(); g.arc(x0 + w, y + h / 2, 26, Math.PI / 2, -Math.PI / 2); g.fill();
  g.setLineDash([10, 10]); g.strokeStyle = 'rgba(26,29,26,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0 + 40, y + 34); g.lineTo(x0 + w - 40, y + 34); g.stroke(); g.setLineDash([]);
  txt(g, opt.top || 'T-CODE', x0 + 60, y + 22, 22, { color: MUTE, wt: 900, ls: 4 });
  [...code].forEach((c, i) => { const x = x0 + 60 + i * (tw + gap), L = lit[i] || 0, hl = (opt.hl || []).includes(i);
    g.fillStyle = L > 0 ? (hl ? RED : GREEN) : '#2B312D'; rr(g, x, y + 56, tw, 170, 14); g.fill();
    if (L > 0 && L < 1) { g.strokeStyle = `rgba(245,165,36,${1 - L})`; g.lineWidth = 8; rr(g, x - 8 * L, y + 56 - 8 * L, tw + 16 * L, 170 + 16 * L, 18); g.stroke(); }
    txt(g, c, x + tw / 2, y + 146, 120, { color: L > 0 ? CREAM : '#4E5651', align: 'center', wt: 900, fam: 'JBMono' }); });
  g.restore(); }
function stamp(g, x, y, de, en, a, col = GREEN) {   // stamp card thumped down with an amber ink ring
  if (a <= 0) return; g.save(); const s = a < 0.25 ? lerp(1.6, 1, eo(a / 0.25)) : 1; g.globalAlpha = clamp(a * 4); g.translate(x, y); g.scale(s, s); g.rotate(-0.03);
  g.font = '900 64px Georgia'; const w = Math.max(g.measureText(de).width + 80, en.length * 22 + 80, 420);
  lift(g, 16, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, -95, w, 190, 16); g.fill(); flat(g); g.strokeStyle = col; g.lineWidth = 6; rr(g, -w / 2 + 12, -83, w - 24, 166, 10); g.stroke();
  txt(g, de, 0, -22, 64, { color: col, align: 'center', wt: 900, fam: 'Georgia' }); txt(g, '= ' + en, 0, 46, 38, { color: INK, align: 'center', wt: 800 });
  if (a < 0.6) { g.strokeStyle = `rgba(245,165,36,${0.9 * (1 - a / 0.6)})`; g.lineWidth = 10; g.beginPath(); g.ellipse(0, 0, w / 2 + 30 + a * 80, 120 + a * 50, 0, 0, TAU); g.stroke(); }
  g.restore(); }
function wheel(g, x, y, v, a) {   // brass number wheel: shows the digit v (float), with labels
  if (a <= 0) return; const labels = ['order', 'inquiry', 'quotation', 'scheduling agreement', 'contract']; g.save(); g.globalAlpha = clamp(a * 3);
  lift(g, 16, 0.45); g.fillStyle = BRASS; rr(g, x - 140, y - 150, 280, 300, 30); g.fill(); flat(g); g.fillStyle = '#1A1A14'; rr(g, x - 110, y - 120, 220, 240, 20); g.fill();
  g.save(); g.beginPath(); g.rect(x - 110, y - 120, 220, 240); g.clip(); for (let d = -1; d <= 5; d++) { const yy = y + (d - v) * 150; txt(g, String(d < 0 || d > 4 ? '' : d), x, yy + 6, 150, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' }); } g.restore();
  const cur = Math.round(clamp(v, 0, 4)); txt(g, labels[cur], x, y + 210, 44, { color: CREAM, align: 'center', wt: 900 }); g.restore(); }
function miniTicket(g, x, y, code, word, a, col) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y + (1 - eo(clamp(a * 1.4))) * 80);
  lift(g, 14, 0.4); g.fillStyle = CREAM; rr(g, -150, -110, 300, 220, 14); g.fill(); flat(g); txt(g, code, 0, -40, 64, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  if (a > 0.5) { g.save(); g.rotate(-0.12); g.strokeStyle = col; g.lineWidth = 6; rr(g, -120, 14, 240, 70, 10); g.stroke(); txt(g, word, 0, 50, 36, { color: col, align: 'center', wt: 900, ls: 2 }); g.restore(); } g.restore(); }
function scroll(g, k, crumple, toss) { if (k <= 0 || toss >= 1) return; const list = ['VA01', 'VA02', 'VA03', 'VA05', 'VA11', 'VA12', 'VA13', 'VA21', 'VA22', 'VA23', 'VA31', 'VA41', 'VL01N', 'VL02N', 'VF01', 'VF02', 'VK11', 'VD01'];
  g.save(); const bx = lerp(CX, 900, eio(toss)), by = lerp(1000, 1500, eio(toss) * eio(toss)) - Math.sin(toss * Math.PI) * 300; g.translate(bx, by); g.rotate(toss * 4);
  if (crumple < 1) { const s = 1 - crumple * 0.85; g.scale(s, s * (1 - crumple * 0.3)); const hh = 760 * eo(clamp(k * 1.2)); lift(g, 16, 0.4); g.fillStyle = CREAM; rr(g, -240, -380, 480, hh, 10); g.fill(); flat(g);
    g.save(); g.beginPath(); g.rect(-240, -380, 480, hh); g.clip(); list.forEach((c, i) => txt(g, c, (i % 2 ? 60 : -170), -330 + Math.floor(i / 2) * 80, 44, { color: INK, wt: 800, fam: 'JBMono' })); g.restore(); }
  else { g.fillStyle = CREAM; g.beginPath(); for (let i = 0; i < 14; i++) { const r = 110 + (i % 3) * 22; const a2 = i / 14 * TAU; i ? g.lineTo(Math.cos(a2) * r, Math.sin(a2) * r) : g.moveTo(Math.cos(a2) * r, Math.sin(a2) * r); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.2)'; g.lineWidth = 3; g.stroke(); }
  g.restore(); }
function bin(g, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = BRASS2; g.beginPath(); g.moveTo(800, 1360); g.lineTo(1000, 1360); g.lineTo(975, 1470); g.lineTo(825, 1470); g.closePath(); g.fill(); g.fillStyle = BRASS; g.fillRect(790, 1350, 220, 16); g.restore(); }
function bubble(g, x, y, s, a, w = 700) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -64, w, 128, 26); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 60, 58); g.lineTo(-w / 2 + 10, 116); g.lineTo(-w / 2 + 130, 60); g.fill(); flat(g);
  txt(g, s, 0, 2, 42, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = '900 40px InterTight'; const w = g.measureText(s).width + 80; const k = back(clamp(a * 1.5), 1.6); g.translate(CX, y); g.scale(k, k);
  g.fillStyle = bg; rr(g, -w / 2, -42, w, 84, 42); g.fill(); txt(g, s, 0, 2, 40, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -200, dolly: -0.1 }], [C.s2 - 0.2, { x: 0, y: -200, dolly: -0.06 }, 'lin'], [C.s2 + 0.8, { x: -500, y: -40, dolly: 0.1 }, 'io'], [C.s3 - 0.2, { x: -480, y: -40, dolly: 0.12 }, 'lin'],
    [C.s3 + 0.9, { x: 0, y: -300, dolly: -0.2, rot: 0.01 }, 'io'], [C.s6, { x: 120, y: -300, dolly: -0.16, rot: -0.008 }, 'lin'], [C.s8, { x: -120, y: -300, dolly: -0.12 }, 'io'],
    [C.s9 + 0.8, { x: 0, y: -260, dolly: -0.3 }, 'io'], [C.end, { x: 0, y: -240, dolly: -0.36 }, 'lin']];
  const cam = camAt(keys, t); office(g, cam, t); keyLight(g, { x: 540, y: 300, r: 1300, warm: 'rgba(255,213,138,0.16)' });
  g.save(); g.fillStyle = 'rgba(8,20,15,0.35)'; g.fillRect(0, 0, W, H); g.restore();
  const T = 640;   // ticket y
  if (t < C.s2) { shutter(g, ['VA01 is not random.', "It's German."], 300, 66, 1, ['german']); ticket(g, 'VA01', T, [0, 0, 0, 0], 1); stamp(g, CX, 1140, 'Deutsch?', 'German', seg(t, C.gerW - 0.1, C.gerW + 0.5), RED); }
  else if (t < C.s3) { shutter(g, ['Why VA01', 'and not SO01?'], 300, 66, seg(t, C.s2, C.s2 + 0.8), ['so01']); ticket(g, 'VA01', T, [0, 0, 0, 0], 1); bubble(g, 620, 1140, 'Why VA01 and not SO01?', seg(t, C.whyW - 0.2, C.whyW + 0.3)); }
  else if (t < C.s4) { if (t < C.decW - 0.2) shutter(g, ['Memorising 50 T-codes?'], 300, 60, seg(t, C.s3, C.s3 + 0.8), ['50']);
    else shutter(g, ["Don't memorise.", 'Decode.'], 300, 66, seg(t, C.decW - 0.2, C.decW + 0.6), ['decode']);
    bin(g, seg(t, C.forW - 0.4, C.forW)); scroll(g, seg(t, C.s3 + 0.2, C.s3 + 1.6), seg(t, C.forW, C.forW + 0.5), seg(t, C.forW + 0.5, C.forW + 1.3)); }
  else if (t < C.s5) { shutter(g, ['V = Vertrieb'], 320, 72, seg(t, C.s4, C.s4 + 0.7), ['vertrieb']); ticket(g, 'VA01', T, [seg(t, C.vW, C.vW + 0.5), 0, 0, 0], 1); stamp(g, CX, 1150, 'Vertrieb', 'Sales', seg(t, C.salesW - 0.1, C.salesW + 0.9)); }
  else if (t < C.s6) { shutter(g, ['A = Auftrag'], 320, 72, seg(t, C.s5, C.s5 + 0.7), ['auftrag']); ticket(g, 'VA01', T, [1, seg(t, C.aW, C.aW + 0.5), 0, 0], 1); stamp(g, CX, 1150, 'Auftrag', 'Order (sales document)', seg(t, C.docW - 0.1, C.docW + 0.9)); }
  else if (t < C.s7) { shutter(g, ['1st number:', 'which document'], 300, 62, seg(t, C.s6, C.s6 + 0.8), ['document']); ticket(g, 'VA01', T, [1, 1, seg(t, C.s6 + 0.5, C.s6 + 1.0), 0], 1);
    const v = C.n.reduce((acc, c, i) => (t > c ? i : acc), 0) + 0 * 0; const prev = Math.max(0, v - 1); const kk = seg(t, C.n[v] - 0.05, C.n[v] + 0.35); wheel(g, CX, 1150, v === 0 ? 0 : lerp(prev, v, eio(kk)), seg(t, C.s6 + 0.4, C.s6 + 0.8)); }
  else if (t < C.s8) { shutter(g, ['Last number:', 'the action'], 300, 62, seg(t, C.s7, C.s7 + 0.8), ['action']); ticket(g, 'VA01', T, [1, 1, 1, seg(t, C.s7 + 0.4, C.s7 + 0.9)], 1);
    [['VA01', 'CREATE', GREEN], ['VA02', 'CHANGE', AMBER], ['VA03', 'DISPLAY', '#2E6FB0']].forEach(([c, w2, col], i) => miniTicket(g, 210 + i * 330, 1160, c, w2, seg(t, C.act[i] - 0.15, C.act[i] + 0.5), col)); }
  else if (t < C.s9) { shutter(g, ['Now read one', 'you never learned'], 300, 62, seg(t, C.s8, C.s8 + 0.8), ['never']);
    const L = i => seg(t, C.payW + i * 0.35, C.payW + 0.35 + i * 0.35); ticket(g, 'VA22', T, [L(0), L(1), L(2), L(3)], 1);
    ['Sales', 'document', 'quotation', 'change'].forEach((w2, i) => { const k = L(i); if (k <= 0) return; g.save(); g.globalAlpha = k; txt(g, w2, 210 + i * 220, 960, 40, { color: CREAM, align: 'center', wt: 900 }); g.restore(); });
    stamp(g, CX, 1180, 'VA22', 'change a quotation', seg(t, C.chW - 0.1, C.chW + 0.8), RED); }
  else if (t < C.s10) { shutter(g, ['Same logic', 'everywhere'], 300, 62, seg(t, C.s9, C.s9 + 0.8), ['everywhere']);
    ticket(g, 'VL01N', T, [1, seg(t, C.liW - 0.2, C.liW + 0.3), 1, 1, seg(t, C.enjW - 0.2, C.enjW + 0.3)], seg(t, C.s9 + 0.2, C.s9 + 0.7), { tw: 140, hl: [1, 4] });
    stamp(g, CX - 0, 1060, 'Lieferung', 'Delivery', seg(t, C.liW - 0.1, C.liW + 0.8), GREEN); stamp(g, CX, 1300, 'N', 'the newer Enjoy transaction', seg(t, C.enjW - 0.1, C.enjW + 0.8), RED); }
  else { shutter(g, ['VA + document', '+ action'], 300, 62, seg(t, C.s10, C.s10 + 0.8), ['document', 'action']); ticket(g, 'VA42', T, [1, 1, 0, 0], 1, { top: 'QUIZ' });
    chip(g, 1060, 'What is VA42? Comment it.', seg(t, C.quizW - 0.1, C.quizW + 0.4), AMBER, INK); chip(g, 1200, 'Comment DECODE for the cheat sheet', seg(t, C.ctaW - 0.1, C.ctaW + 0.4), RED, CREAM); }
  vignette(g, 0.45); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.gerW = K(s, 'german', 0.7); return [['land', s.t0 + 0.05], ['pop', C.gerW]]; }),
  ask: S(2, s => { C.whyW = K(s, 'why', 0.2); return [['pop', C.whyW]]; }),
  rote: S(3, s => { C.forW = K(s, 'forget', 0.5); C.decW = Math.max(C.forW + 1.4, K(s, 'decode', 0.85, C.forW)); return [['tick', s.t0 + 0.4], ['error', C.forW + 0.2], ['land', C.forW + 1.2], ['pop', C.decW]]; }),
  v: S(4, s => { C.vW = s.t0 + 0.2; C.salesW = s.t0 + 0.8; return [['snap', C.vW], ['land', C.salesW]]; }),
  a: S(5, s => { C.aW = s.t0 + 0.2; C.docW = s.t0 + 0.8; return [['snap', C.aW], ['land', C.docW]]; }),
  doc: S(6, s => { C.n = seqCues(s, ['zero', 'one', 'two', 'three', 'four'], 0.2, 0.3); return C.n.map(c => ['tick', c]); }),
  act: S(7, s => { C.act = seqCues(s, ['one', 'two', 'three'], 0.25, 0.4); return C.act.map(c => ['land', c]); }),
  pay: S(8, s => { C.payW = K(s, 'twenty', 0.4); C.chW = Math.max(C.payW + 1.6, K(s, 'change', 0.8, C.payW)); return [['tick', C.payW], ['tick', C.payW + 0.7], ['pop', C.chW]]; }),
  ins: S(9, s => { C.liW = K(s, 'lee', 0.35); C.enjW = Math.max(C.liW + 1.2, K(s, 'end', 0.65, C.liW)); return [['land', C.liW], ['land', C.enjW]]; }),
  cta: S(10, s => { C.quizW = K(s, 'forty', 0.2); C.ctaW = Math.max(C.quizW + 1.2, K(s, 'decode', 0.75, C.quizW)); return [['pop', C.quizW], ['pop', C.ctaW]]; }),
};
