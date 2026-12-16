// Real project scenario: "Works for everyone except Priya" (cinematic engine, 16 Dec 2026)
// CREATIVE DIRECTION: "Two identical desks". An accounts office: Rahul's desk and Priya's desk, same program, same data.
// Rahul's payment file goes through the bank window, Priya's comes back REJECTED. The junior's guesses (SU53, code
// changed, debug with my own user) fall through a trapdoor in the desk. The cause hides on the users' lanyard badges:
// their own decimal notation (SU01 > Defaults). WRITE TO formats with the user's settings, so 1,234.50 becomes 1.234,50.
// Fix: string template NUMBER = RAW (DATE = ISO for dates). Experienced layer: a background job uses the job STEP USER's
// settings, not yours.
// Art: bright accounts office, cool grey-mint walls, navy ink, coral for wrong, sunflower yellow highlight.
// Motion: headlines FLIP IN on a split-flap board; wrong guesses FALL THROUGH A TRAPDOOR in the desk; files SLIDE OUT
// of the printer; emphasis = a DESK LAMP clicks on over the key item; labels = LANYARD ID BADGES; numbers = CALCULATOR LCD.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const WALL = '#E3ECEC', WALL2 = '#D2DEDF', NAVY = '#1B2A41', CORAL = '#FF6B5B', SUN = '#FFD23F', MINT = '#2BB673', PAPER = '#FFFFFF', DESKC = '#C9B79C';
const C = {}, TAU = Math.PI * 2;
const FL = 420, RD = -440, PD = 440, TOP = 230;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 's3';

function room(g, cam) { g.fillStyle = WALL; g.fillRect(0, 0, W, H);
  layer(g, cam, 1.8, g2 => { g2.fillStyle = WALL2; for (let x = -3000; x < 3000; x += 260) g2.fillRect(x, -1400, 130, 2000);
    g2.fillStyle = '#B8CBCD'; rr(g2, -260, -520, 520, 360, 20); g2.fill(); g2.fillStyle = '#F7FBFB'; rr(g2, -230, -490, 460, 300, 14); g2.fill();
    txt(g2, 'BANK', 0, -340, 70, { color: NAVY, align: 'center', wt: 900, ls: 10 }); }, { dof: 0.3 }); }
function floor(g) { g.fillStyle = '#C7D3D4'; g.fillRect(-3200, FL, 6400, 1600); g.fillStyle = 'rgba(27,42,65,0.06)'; for (let x = -3200; x < 3200; x += 180) g.fillRect(x, FL, 3, 1600); }
function desk(g, x, ok, t, door = 0) { lift(g, 16); g.fillStyle = DESKC; rr(g, x - 230, TOP, 460, 30, 8); g.fill(); g.fillStyle = '#A8967B'; g.fillRect(x - 220, TOP + 30, 440, FL - TOP - 30); flat(g);
  // trapdoor panel on the desk top front (opens downward)
  g.save(); g.translate(x - 120, TOP + 30); g.scale(1, 1 - door * 0.9); g.fillStyle = '#8E7E66'; g.fillRect(0, 0, 240, 60); g.restore();
  if (door > 0) { g.fillStyle = '#2A2F36'; g.fillRect(x - 120, TOP + 30 + 60 * (1 - door * 0.9), 240, 60 * door * 0.9); }
  g.fillStyle = '#2A3442'; rr(g, x - 110, TOP - 170, 220, 150, 10); g.fill(); g.fillStyle = ok ? '#0F2A1F' : '#2A1414'; rr(g, x - 98, TOP - 158, 196, 126, 6); g.fill();
  txt(g, ok ? '✓ SENT' : '✗ REJECTED', x, TOP - 96, 28, { color: ok ? MINT : CORAL, align: 'center', wt: 900 });
  g.fillStyle = '#4A5260'; g.fillRect(x - 10, TOP - 20, 20, 20);
  g.fillStyle = '#E9EEF2'; rr(g, x + 130, TOP - 70, 90, 70, 8); g.fill(); g.fillStyle = '#9AA6B2'; g.fillRect(x + 140, TOP - 76, 70, 10); }
function paper(g, x, y, s, text, ok, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); lift(g, 10, 0.3); g.fillStyle = PAPER; rr(g, -80, -110, 160, 110, 6); g.fill(); flat(g);
  g.fillStyle = 'rgba(27,42,65,0.2)'; for (let i = 0; i < 3; i++) g.fillRect(-60, -94 + i * 14, 120 - i * 20, 6);
  txt(g, text, 0, -36, 30, { color: ok ? NAVY : CORAL, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
// ───────── screen kit ─────────
const GLY = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function flap(g, lines, y0, px, k, t, hot = []) {   // split-flap board: every character flips through letters, then settles
  if (k <= 0) return; g.save(); const cw = px * 0.66, ch = px * 1.25; const maxL = Math.max(...lines.map(l => l.length)), bw = Math.min(1020, maxL * cw + 60), bh = lines.length * (ch + 10) + 40;
  g.globalAlpha = clamp(k * 5); lift(g, 18, 0.45); g.fillStyle = '#12161C'; rr(g, CX - bw / 2, y0, bw, bh, 14); g.fill(); flat(g); g.globalAlpha = 1;
  lines.forEach((l, i) => { const x0 = CX - l.length * cw / 2, y = y0 + 20 + i * (ch + 10); const hl = hot.some(h => l.toLowerCase().includes(h));
    [...l].forEach((c, j) => { const p = clamp(k * 1.6 * (l.length + 6) - j - i * 4); const x = x0 + j * cw;
      g.fillStyle = '#20262E'; rr(g, x + 2, y, cw - 4, ch, 4); g.fill(); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(x + 2, y + ch / 2 - 1, cw - 4, 2);
      if (c === ' ') return; const done = p >= 1, sq = done ? 1 : Math.abs(Math.cos(p * Math.PI * 3)); const shown = done ? c : GLY[(Math.floor(t * 24) + j * 7 + i * 3) % GLY.length];
      if (p <= 0) return; g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(1, Math.max(0.15, sq)); txt(g, shown, 0, 2, px, { color: done && hl && /[A-Za-z0-9]/.test(c) ? SUN : '#F2F4F7', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }); });
  g.restore(); }
function badge(g, x, y, name, plain, term, a, col = SUN) {   // lanyard ID badge swinging on its strap
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const sw = 0.1 * (1 - eo(a)) * Math.sin(a * 14); g.translate(x, y - 140); g.rotate(sw);
  g.strokeStyle = col; g.lineWidth = 12; g.beginPath(); g.moveTo(-90, -120 * eo(a)); g.lineTo(0, 0); g.lineTo(90, -120 * eo(a)); g.stroke();
  g.font = '900 36px InterTight'; const w = Math.max(360, g.measureText(plain).width + 60, term.length * 17 + 60);
  lift(g, 14, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, 10, w, 200, 16); g.fill(); flat(g); g.fillStyle = col; rr(g, -w / 2, 10, w, 46, { upperLeft: 16, upperRight: 16 }); g.fill();
  txt(g, name, 0, 34, 26, { color: NAVY, align: 'center', wt: 900, ls: 3 }); g.fillStyle = '#9FB0B3'; g.fillRect(-14, 0, 28, 20);
  txt(g, plain, 0, 110, 36, { color: NAVY, align: 'center', wt: 900 }); txt(g, term, 0, 164, 26, { color: '#5B6B7A', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function calc(g, x, y, text, a, ok) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 14, 0.4); g.fillStyle = '#2B3340'; rr(g, x - 190, y - 70, 380, 140, 22); g.fill(); flat(g);
  g.fillStyle = ok ? '#C9E8B9' : '#F4C6BF'; rr(g, x - 166, y - 48, 332, 96, 10); g.fill(); txt(g, text, x + 150, y + 6, 58, { color: '#1B2A1B', align: 'right', wt: 800, fam: 'JBMono' }); g.restore(); }
function lamp(g, x, y, a, r = 300) { if (a <= 0) return; g.save(); const on = a > 0.25 ? 1 : 0; g.fillStyle = `rgba(10,14,20,${0.5 * clamp(a * 2)})`; g.beginPath(); g.rect(0, 0, W, H); if (on) g.ellipse(x, y, r, r * 0.75, 0, 0, TAU, true); g.fill('evenodd');
  if (on) { const gr = g.createRadialGradient(x, y - r, 10, x, y, r); gr.addColorStop(0, 'rgba(255,230,140,0.35)'); gr.addColorStop(1, 'rgba(255,230,140,0)'); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(x - r, y - r * 1.6, 2 * r, 2.4 * r); } g.restore();
  g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#3B4452'; g.beginPath(); g.moveTo(x - 60, y - r - 40); g.lineTo(x + 60, y - r - 40); g.lineTo(x + 30, y - r - 90); g.lineTo(x - 30, y - r - 90); g.closePath(); g.fill(); g.restore(); }
function guess(g, x, y, s, k) { if (k <= 0) return; const fall = seg(k, 0.55, 1); g.save(); g.globalAlpha = clamp(k * 5) * (1 - seg(fall, 0.7, 1)); g.translate(x, y + eio(fall) * 700); g.rotate(fall * 0.8);
  lift(g, 10, 0.35); g.fillStyle = '#FFF4D6'; rr(g, -230, -46, 460, 92, 12); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: NAVY, align: 'center', wt: 900 });
  if (k > 0.4) { g.strokeStyle = CORAL; g.lineWidth = 8; g.beginPath(); g.moveTo(-200, 0); g.lineTo(200, 0); g.stroke(); } g.restore(); }
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -66, w, 132, 26); g.fill(); g.beginPath(); g.moveTo(w / 2 - 70, 60); g.lineTo(w / 2 - 20, 120); g.lineTo(w / 2 - 140, 62); g.fill(); flat(g);
  txt(g, s, 0, 2, 38, { color: NAVY, align: 'center', wt: 900 }); g.restore(); }
function codeCard(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 70, w = 940, lh = 48, h = 88 + lines.length * lh;
  g.save(); g.globalAlpha = clamp(a * 3); lift(g, 18, 0.4); g.fillStyle = '#141B26'; rr(g, x, y, w, h, 20); g.fill(); flat(g);
  g.fillStyle = o.band || NAVY; rr(g, x, y, w, 56, { upperLeft: 20, upperRight: 20 }); g.fill(); txt(g, title, x + 28, y + 29, 26, { color: '#FFFFFF', wt: 900, ls: 2 });
  lines.forEach((l, i) => { const r = o.reveal ? o.reveal(i) : 1; if (r <= 0) return; g.save(); g.globalAlpha *= r; const yy = y + 102 + i * lh;
    if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(255,210,63,0.2)'; g.fillRect(x + 14, yy - 23, w - 28, 46); }
    let xx = x + 30; g.font = '700 31px JBMono'; l.split(/(\s+)/).forEach(tk => { const kw = /^(WRITE|TO|CURRENCY|NUMBER|RAW|DATE|ISO|DATA)$/.test(tk.replace(/[|{}(),.@=]/g, ''));
      txt(g, tk, xx, yy, 31, { color: tk.startsWith('"') ? '#8C9BAB' : kw ? SUN : '#E8EDF2', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); g.restore(); });
  g.restore(); return h; }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: 40, dolly: -0.42 }], [C.s2 - 0.2, { x: 20, y: 40, dolly: -0.38 }, 'lin'],
    [C.s2 + 0.9, { x: 0, y: 120, dolly: -0.1 }, 'io'], [C.s3 - 0.2, { x: 0, y: 120, dolly: -0.06 }, 'lin'],
    [C.s3 + 0.9, { x: PD - 60, y: 160, dolly: 0.12, rot: 0.01 }, 'io'], [C.s4 - 0.2, { x: PD - 40, y: 160, dolly: 0.16 }, 'lin'],
    [C.s4 + 1.0, { x: 0, y: 60, dolly: -0.36, rot: -0.008 }, 'io'], [C.s5 - 0.2, { x: 0, y: 60, dolly: -0.34 }, 'lin'],
    [C.s5 + 0.9, { x: PD, y: 100, dolly: 0.2 }, 'io'], [C.s6 - 0.2, { x: PD, y: 100, dolly: 0.24 }, 'lin'],
    [C.s6 + 1.0, { x: RD, y: 100, dolly: 0.2 }, 'io'], [C.s7 - 0.2, { x: RD + 20, y: 100, dolly: 0.22 }, 'lin'],
    [C.s7 + 1.0, { x: 0, y: -40, dolly: -0.3, rot: 0.01 }, 'io'], [C.s8 - 0.2, { x: 0, y: -40, dolly: -0.3 }, 'lin'],
    [C.s8 + 1.6, { x: 0, y: 40, dolly: -0.6 }, 'o'], [C.end, { x: 0, y: 30, dolly: -0.64 }]];
  const cam = camAt(keys, t), sd = SEED();
  room(g, cam); keyLight(g, { x: 200, y: 120, r: 1500, warm: 'rgba(255,244,210,0.2)' });
  const fixed = t > C.rawW;
  const door = t > C.s3 && t < C.s4 + 0.4 ? seg(t, C.g1 - 0.2, C.g1 + 0.3) : 0;
  layer(g, cam, 1, g2 => { floor(g2); desk(g2, RD, true, t); desk(g2, PD, fixed, t, door);
    actor(g2, RD - 300, FL, 1.1, t, 'sales', sd + 'ra', { pose: 'stand', mood: 'happy' });
    actor(g2, PD + 300, FL, 1.1, t, 'accountant', sd + 'p', { pose: fixed ? 'cheer' : 'shrug', mood: fixed ? 'happy' : 'sad' });
    if (t > C.s2 && t < C.s4 + 0.5) actor(g2, -40, FL, 1.15, t, 'boss', sd + 'l', { pose: 'point', mood: 'angry' });
    if (t > C.s3 - 0.2 && t < C.s4 + 0.5) actor(g2, PD - 330, FL, 1.05, t, 'intern', sd + 'j', { pose: t > C.deadW ? 'facepalm' : 'type', mood: t > C.deadW ? 'sweat' : 'think' });
    // files slide out of each printer
    const pr = eo(seg(t, 0, 0.8)); paper(g2, RD + 175, TOP - 70 + pr * 60, 0.8, '1234.50', true); paper(g2, PD + 175, TOP - 70 + pr * 60, 0.8, fixed ? '1234.50' : '1.234,50', fixed);
  });
  if (t < C.s2) { flap(g, ['WORKS FOR EVERYONE', 'EXCEPT PRIYA'], 290, 56, 1, t, ['priya']); }
  else if (t < C.s3) { flap(g, ['SAME PROGRAM', 'SAME DATA'], 290, 60, seg(t, C.s2, C.s2 + 0.9), t, []);
    bubble(g, CX, 1060, 'So why only her?', seg(t, C.whyW - 0.2, C.whyW + 0.3), 560); }
  else if (t < C.s4) { flap(g, ['THE JUNIOR', 'CHECKS'], 290, 60, seg(t, C.s3, C.s3 + 0.8), t, []);
    guess(g, CX, 720, 'Authorization? SU53', seg(t, C.g1 - 0.3, C.g1 + 1.4)); guess(g, CX, 720, 'Code changed?', seg(t, C.g2 - 0.3, C.g2 + 1.4)); guess(g, CX, 720, 'Debug with my user: works', seg(t, C.g3 - 0.3, C.deadW + 1.2)); }
  else if (t < C.s5) { flap(g, ['NOT THE CODE:', 'HER SETTINGS'], 290, 60, seg(t, C.s4, C.s4 + 0.9), t, ['settings']);
    badge(g, 300, 900, 'RAHUL', '1,234.50', 'decimal: 1,234.56', seg(t, C.decW - 0.4, C.decW + 0.4), MINT);
    badge(g, 780, 900, 'PRIYA', '1.234,50', 'decimal: 1.234,56', seg(t, C.decW, C.decW + 0.8), CORAL);
    badge(g, CX, 1310, 'THAT IS CALLED', 'User defaults', 'SU01 > Defaults tab', seg(t, C.defW - 0.1, C.defW + 0.7), SUN); }
  else if (t < C.s6) { flap(g, ['WRITE TO USES', 'HER FORMAT'], 290, 60, seg(t, C.s5, C.s5 + 0.9), t, ['format']);
    codeCard(g, 640, 'BUILDS THE PAYMENT FILE', ['WRITE lv_amount TO lv_text', '      CURRENCY lv_waers.', '" Rahul: 1,234.50', '" Priya: 1.234,50'], 1, { band: CORAL, reveal: i => (i < 2 ? seg(t, C.s5 + 0.3, C.s5 + 0.8) : i === 2 ? seg(t, C.likeW, C.likeW + 0.4) : seg(t, C.priW, C.priW + 0.4)) });
    calc(g, CX, 1220, t < C.priW ? '1,234.50' : '1.234,50', seg(t, C.likeW, C.likeW + 0.3), t < C.priW);
    lamp(g, CX, 1220, seg(t, C.rejW - 0.2, C.rejW + 0.6) * (1 - seg(t, C.s6 - 0.4, C.s6)), 260); }
  else if (t < C.s7) { flap(g, ['FIX: NUMBER = RAW'], 300, 58, seg(t, C.s6, C.s6 + 0.9), t, ['raw']);
    codeCard(g, 560, 'SAME FOR EVERY USER', ['lv_text = |{ lv_amount NUMBER = RAW }|.', '" always 1234.50', 'lv_date = |{ sy-datum DATE = ISO }|.', '" always 2026-12-16'], 1, { band: MINT, reveal: i => (i < 2 ? seg(t, C.s6 + 0.3 + i * 0.4, C.s6 + 0.7 + i * 0.4) : seg(t, C.isoW - 0.2 + (i - 2) * 0.4, C.isoW + 0.2 + (i - 2) * 0.4)), hl: i => (i === 0 && t < C.isoW) || (i === 2 && t > C.isoW) });
    calc(g, CX, 1220, '1234.50', seg(t, C.rawW, C.rawW + 0.4), true); }
  else if (t < C.s8) { flap(g, ['THE TRAP', 'SENIORS KNOW'], 290, 60, seg(t, C.s7, C.s7 + 0.9), t, ['trap']);
    badge(g, CX, 860, 'BACKGROUND JOB', "Step user's settings", 'SM36 step user, not yours', seg(t, C.jobW - 0.2, C.jobW + 0.6), CORAL);
    badge(g, CX, 1250, 'CHECK', 'That user in SU01', 'Defaults tab', seg(t, C.chkW - 0.2, C.chkW + 0.6), SUN); }
  else { flap(g, ['SAME CODE', 'DIFFERENT USER'], 290, 60, seg(t, C.s8, C.s8 + 0.9), t, ['user']);
    [['Settings live per user', 'SU01 > Defaults'], ['WRITE TO follows them', 'user format'], ['Files: NUMBER = RAW', 'DATE = ISO']].forEach(([a, b], i) => {
      const k = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const y = 640 + i * 150; lift(g, 12, 0.35); g.fillStyle = PAPER; rr(g, 140, y, 800, 120, 18); g.fill(); flat(g);
      g.fillStyle = [MINT, CORAL, SUN][i]; rr(g, 140, y, 20, 120, { upperLeft: 18, lowerLeft: 18 }); g.fill(); txt(g, a, 190, y + 46, 38, { color: NAVY, wt: 900 }); txt(g, b, 190, y + 92, 26, { color: '#5B6B7A', wt: 800, fam: 'JBMono' }); g.restore(); });
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = CORAL; g.font = '800 34px InterTight'; const s = 'Which SU01 tab holds decimal notation?'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1120, w, 74, 37); g.fill(); txt(g, s, CX, 1158, 34, { color: '#FFFFFF', align: 'center', wt: 800 }); g.restore(); }
    const sp = seg(t, C.sendW - 0.1, C.sendW + 0.4); if (sp > 0) { g.save(); g.globalAlpha = sp; g.fillStyle = NAVY; rr(g, 120, 1230, 840, 64, 32); g.fill(); txt(g, 'Send this to whoever debugs with their own user', CX, 1263, 28, { color: '#FFFFFF', align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.3); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.whyW = K(s, 'why', 0.5); return [['pop', C.whyW]]; }),
  break: S(3, s => { C.g1 = K(s, 'authorization', 0.15); C.g2 = Math.max(C.g1 + 1.8, K(s, 'code', 0.4, C.g1)); C.g3 = Math.max(C.g2 + 1.8, K(s, 'debugs', 0.6, C.g2)); C.deadW = Math.max(C.g3 + 1.2, K(s, 'dead', 0.85, C.g3)); return [['error', C.g1 + 0.9], ['error', C.g2 + 0.9], ['error', C.deadW]]; }),
  cause: S(4, s => { C.decW = K(s, 'decimal', 0.4); C.defW = Math.max(C.decW + 1.4, K(s, 'defaults', 0.75, C.decW)); return [['pop', C.decW], ['snap', C.defW]]; }),
  code: S(5, s => { C.likeW = K(s, 'likes', 0.35); C.priW = Math.max(C.likeW + 1.0, K(s, 'priya', 0.6, C.likeW)); C.rejW = Math.max(C.priW + 1.0, K(s, 'rejects', 0.85, C.priW)); return [['tick', C.likeW], ['error', C.priW], ['error', C.rejW]]; }),
  fix: S(6, s => { C.rawW = K(s, 'always', 0.45); C.isoW = Math.max(C.rawW + 1.0, K(s, 'dates', 0.8, C.rawW)); return [['snap', C.rawW], ['tick', C.isoW]]; }),
  trap: S(7, s => { C.jobW = K(s, 'background', 0.2); C.chkW = Math.max(C.jobW + 1.4, K(s, 'check', 0.7, C.jobW)); return [['pop', C.jobW], ['tick', C.chkW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['settings', 'never', 'which'], 0.05, 0.4); C.ask = C.rc[2]; C.sendW = K(s, 'send', 0.85, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.sendW]]; }),
};
