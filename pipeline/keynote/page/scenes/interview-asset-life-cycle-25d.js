// "Interviewer asks: explain the asset life cycle in SAP." (cinematic engine, 10 Dec 2026)
// CREATIVE DIRECTION: "The van's road trip". Analogy used from start to end: a company delivery van. Its life is one road
// at dusk; the camera trucks along it from the garage (record card = asset master) to the showroom (price tag lands on the
// card = acquisition / capitalisation), down the years (fuel-gauge style value meter falls = depreciation), to the buyer's
// lot (SOLD sign vs book value = retirement, gain). Tip: the monthly plan is already written on the card; AFAB only
// carries it to the general-ledger book.
// Art: flat illustrated dusk highway - indigo-to-peach sky, three hill layers at different depths, warm sun, cream
// cards, teal highway signs, headlight beams.
// Motion: headlines FLIP DOWN like hinged highway sign panels; the wrong answer is a roadside board that TIPS OVER
// backwards and falls flat; objects RISE out of the ground like signposts; emphasis is a HEADLIGHT SWEEP; numbers ROLL
// like an odometer while a gauge needle drops.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const SKY0 = '#1D1B3A', SKY1 = '#5B3A6B', PEACH = '#FF9E6D', SUN = '#FFD166', TEALS = '#1F7A6E', TEAL = '#4ECDC4', CREAM = '#F7F3EA', INK = '#1E1A2E', ASPH = '#2B2838', MUTE = '#8C86A0', RED = '#F25F5C';
const C = {}, TAU = Math.PI * 2;
const X = [0, 1150, 2300, 3450];   // stations on the road: garage, showroom, the years, buyer's lot
const ROADY = 260;                 // road centre line (world y)

// ───────── kit ─────────
function sky(g) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, SKY0); gr.addColorStop(0.45, SKY1); gr.addColorStop(0.72, PEACH); gr.addColorStop(1, '#FFB98A'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function hills(g, cam) {
  layer(g, cam, 6, g2 => { g2.fillStyle = SUN; g2.globalAlpha = 0.9; g2.beginPath(); g2.arc(1700, -40, 150, 0, TAU); g2.fill(); g2.globalAlpha = 1; }, { dof: 0 });
  [[3.4, '#6E4A78', 90, 0.0016], [2.3, '#4A3561', 140, 0.0023], [1.6, '#33284D', 120, 0.0031]].forEach(([d, col, amp, f], i) => layer(g, cam, d, g2 => {
    g2.fillStyle = col; g2.beginPath(); g2.moveTo(-3000, 2000); for (let x = -3000; x <= 7000; x += 60) g2.lineTo(x, 60 + i * 50 - amp * (0.6 * Math.sin(x * f + i) + 0.4 * Math.sin(x * f * 2.7 + i * 2))); g2.lineTo(7000, 2000); g2.closePath(); g2.fill(); }, { dof: 0.3 }));
}
function road(g, t) {
  g.fillStyle = ASPH; g.fillRect(-2000, ROADY - 110, 8000, 220); g.fillStyle = '#3A3550'; g.fillRect(-2000, ROADY - 118, 8000, 10);
  g.fillStyle = '#1A1726'; g.fillRect(-2000, ROADY + 110, 8000, 3000);
  g.fillStyle = 'rgba(255,230,180,0.8)'; for (let x = -2000; x < 6000; x += 160) g.fillRect(x, ROADY - 5, 80, 10);
}
function van(g, x, y, s, t, { age = 0, moving = 0, lights = 0 } = {}) {   // side view, faces right; age 0..1 fades the paint
  g.save(); g.translate(x, y); g.scale(s, s);
  if (lights > 0) { const gr = g.createLinearGradient(150, -40, 700, -40); gr.addColorStop(0, `rgba(255,236,170,${0.55 * lights})`); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(150, -60); g.lineTo(700, -170); g.lineTo(700, 90); g.lineTo(150, -20); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(0, 72, 190, 16, 0, 0, TAU); g.fill();
  const body = `hsl(${lerp(176, 186, age)}, ${lerp(62, 18, age)}%, ${lerp(52, 44, age)}%)`;
  lift(g, 10, 0.3); g.fillStyle = body; g.beginPath(); g.moveTo(-180, 40); g.lineTo(-180, -110); g.quadraticCurveTo(-180, -125, -165, -125); g.lineTo(70, -125); g.quadraticCurveTo(110, -125, 130, -80); g.lineTo(170, -30); g.quadraticCurveTo(180, -20, 180, 0); g.lineTo(180, 40); g.closePath(); g.fill(); flat(g);
  g.fillStyle = '#BFE9F2'; g.beginPath(); g.moveTo(80, -110); g.lineTo(118, -110); g.lineTo(150, -45); g.lineTo(80, -45); g.closePath(); g.fill();
  g.fillStyle = CREAM; rr(g, -160, -95, 210, 70, 8); g.fill(); txt(g, 'COOLCART', -55, -60, 30, { color: INK, wt: 900, align: 'center', ls: 2 });
  if (age > 0.05) { g.fillStyle = `rgba(60,40,30,${0.35 * age})`; [[-120, 10], [20, -5], [120, 20], [-60, 25]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 10 + 6 * age, 0, TAU); g.fill(); }); }
  g.fillStyle = '#FFE39A'; g.fillRect(168, -20, 12, 18); g.fillStyle = RED; g.fillRect(-184, -10, 8, 22);
  [-105, 105].forEach(wx => { g.save(); g.translate(wx, 45); g.fillStyle = '#15131F'; g.beginPath(); g.arc(0, 0, 36, 0, TAU); g.fill(); g.rotate(moving * t * 9); g.fillStyle = '#9A94AE'; g.beginPath(); g.arc(0, 0, 15, 0, TAU); g.fill(); g.fillStyle = '#15131F'; g.fillRect(-3, -15, 6, 30); g.restore(); });
  g.restore();
}
function signFlip(g, lines, x, y, k, { px = 62, hl = [], col = TEALS } = {}) {   // headline = hinged highway sign panels flipping down
  lines.forEach((ln, i) => { const a = clamp(k * lines.length * 1.15 - i); if (a <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const w = g.measureText(ln).width + 64, hh = px * 1.35, yy = y + i * (hh + 14);
    const fl = Math.sin(eo(a) * Math.PI / 2); g.translate(x, yy - hh / 2); g.scale(1, Math.max(0.03, fl)); lift(g, 14, 0.4); g.fillStyle = col; rr(g, -w / 2, 0, w, hh, 14); g.fill(); flat(g);
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 4; rr(g, -w / 2 + 8, 8, w - 16, hh - 16, 10); g.stroke();
    if (fl < 0.95) { g.fillStyle = `rgba(0,0,0,${0.5 * (1 - fl)})`; rr(g, -w / 2, 0, w, hh, 14); g.fill(); }
    txt(g, ln, 0, hh / 2 + 2, px, { color: hl.includes(i) ? SUN : '#fff', wt: 900, align: 'center' }); g.restore(); }); }
function chip(g, s, x, y, col = SUN, tc = INK, px = 30) { g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width + 56; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 1, px, { color: tc, align: 'center', wt: 800, ls: 2 }); }
function rise(g, a, fn) { if (a <= 0) return; const p = back(a, 1.4); g.save(); g.translate(0, (1 - p) * 120); g.scale(1, clamp(p, 0.02, 1.1)); g.globalAlpha = clamp(a * 3); fn(g); g.restore(); }   // grows up out of the ground
function post(g, h) { g.fillStyle = '#5E5873'; g.fillRect(-8, -h, 16, h); }
function roll(g, s, x, y, px, k, col = INK, align = 'center') {   // odometer: each digit rolls up into place
  g.save(); g.font = `900 ${px}px JBMono`; const cw = g.measureText('0').width; const tot = cw * s.length; let x0 = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
  [...s].forEach((ch, i) => { const a = clamp(k * (s.length + 2) - i); g.save(); g.beginPath(); g.rect(x0 + i * cw - 2, y - px * 0.62, cw + 4, px * 1.24); g.clip();
    const off = (1 - eo(a)) * px * 1.2; txt(g, ch, x0 + i * cw + cw / 2, y + off, px, { color: col, fam: 'JBMono', wt: 900, align: 'center' }); g.restore(); }); g.restore(); }
function card(g, k, t) {   // the asset's record card (asset master), drawn around its centre
  lift(g, 24); g.fillStyle = CREAM; rr(g, -300, -200, 600, 400, 18); g.fill(); flat(g);
  g.fillStyle = TEAL; rr(g, -300, -200, 600, 80, { upperLeft: 18, upperRight: 18 }); g.fill(); txt(g, 'ASSET 100045', -270, -160, 38, { color: INK, wt: 900, ls: 2 });
  const rows = [['Class', 'Vehicles'], ['Life', '5 years'], ['Cost', C._cost ? '₹12,00,000' : '—']];
  rows.forEach(([a, b], i) => { const r = clamp(k * 4 - i); if (r <= 0) return; g.save(); g.globalAlpha = r; txt(g, a, -260, -70 + i * 80, 34, { color: MUTE, wt: 800 }); txt(g, b, 260, -70 + i * 80, 38, { color: INK, wt: 900, align: 'right', fam: i === 2 ? 'JBMono' : 'InterTight' }); g.restore();
    g.strokeStyle = 'rgba(30,26,46,0.12)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-260, -30 + i * 80); g.lineTo(260, -30 + i * 80); g.stroke(); });
}
function label2(g, n, plain, term, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; lift(g, 12, 0.35); g.fillStyle = TEALS; rr(g, 40, 230, 1000, 170, 20); g.fill(); flat(g);
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 4; rr(g, 50, 240, 980, 150, 14); g.stroke(); g.restore();
  g.save(); g.globalAlpha = a; g.translate(90, 318); const s = 1 + 0.4 * (1 - eo(a)); g.scale(s, s); g.fillStyle = SUN; g.beginPath(); g.arc(40, 0, 52, 0, TAU); g.fill(); txt(g, n, 40, 3, 56, { color: INK, wt: 900, align: 'center' }); g.restore();
  g.save(); g.globalAlpha = seg(a, 0.3, 1); txt(g, plain, 230, 300, 50, { color: '#fff', wt: 900 }); txt(g, term, 230, 358, 28, { color: SUN, fam: 'JBMono', wt: 800 }); g.restore(); }
function beam(g, x, y, ang, a) { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'screen'; g.translate(x, y); g.rotate(ang); const gr = g.createLinearGradient(0, 0, 900, 0); gr.addColorStop(0, `rgba(255,236,170,${0.5 * a})`); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, -20); g.lineTo(900, -200); g.lineTo(900, 200); g.lineTo(0, 20); g.fill(); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  C._cost = t > C.capW;
  // van position along the road: parked at the garage, drives to the showroom, through the years, to the buyer
  const vx = t < C.s2 ? lerp(-260, -60, eio(seg(t, 0, C.s2))) : t < C.s3 ? lerp(-60, 160, eio(seg(t, C.s2, C.s3))) : t < C.s4 ? lerp(160, X[1] - 220, eio(seg(t, C.s4 - 1.6, C.s4)))
    : t < C.s5 ? lerp(X[1] - 220, X[2] + 520, eio(seg(t, C.s4 + 0.2, C.s5 - 0.2))) : t < C.s6 ? lerp(X[2] + 520, X[3] - 140, eio(seg(t, C.s5, C.s5 + 1.6))) : X[3] - 140;
  const age = t < C.s4 ? 0 : t < C.s5 ? 0.6 * seg(t, C.s4 + 0.4, C.s5 - 0.2) : 0.6;
  const keys = [[0, { x: -120, y: 120, dolly: 0.12, rot: 0.01 }], [C.s2 - 0.2, { x: -60, y: 120, dolly: 0.2 }, 'lin'], [C.s2 + 1.6, { x: 0, y: 60, dolly: -0.32 }, 'o'], [C.s3 - 0.3, { x: 40, y: 60, dolly: -0.28 }],
    [C.s3 + 0.9, { x: X[0], y: -60, dolly: 0.12, rot: -0.012 }, 'io'], [C.s4 - 0.3, { x: X[0] + 40, y: -60, dolly: 0.16 }], [C.s4 + 1.2, { x: X[1], y: -40, dolly: 0.1, rot: 0.012 }, 'io'], [C.s5 - 0.3, { x: X[1] + 40, y: -40, dolly: 0.14 }],
    [C.s5 + 1.0, { x: X[2], y: -20, dolly: -0.05, rot: 0 }, 'io'], [C.s6 - 0.4, { x: X[2] + 200, y: -20, dolly: 0.02 }, 'lin'], [C.s6 + 1.2, { x: X[3] + 5, y: -40, dolly: 0.12, rot: -0.01 }, 'io'], [C.s7 - 0.3, { x: X[3] + 15, y: -40, dolly: 0.14 }],
    [C.s7 + 1.2, { x: X[2] + 100, y: -40, dolly: -0.15, rot: 0 }, 'io'], [C.s8 - 0.3, { x: X[2] + 100, y: -60, dolly: 0.0 }], [C.s8 + 2.0, { x: 1720, y: 120, dolly: -1.0 }, 'o'], [C.end, { x: 1720, y: 120, dolly: -1.06 }]];
  const cam = camAt(keys, t);
  sky(g); hills(g, cam);
  layer(g, cam, 1, g2 => {
    road(g2, t);
    // station 0 - garage + the record card (asset master) rising
    g2.save(); g2.translate(X[0] - 420, ROADY - 120); g2.fillStyle = '#41365C'; g2.fillRect(-160, -300, 320, 300); g2.fillStyle = '#2A2340'; g2.fillRect(-120, -220, 240, 220); g2.fillStyle = PEACH; g2.beginPath(); g2.moveTo(-190, -300); g2.lineTo(0, -400); g2.lineTo(190, -300); g2.fill(); txt(g2, 'GARAGE', 0, -330, 26, { color: INK, wt: 900, align: 'center', ls: 3 }); g2.restore();
    const cardK = seg(t, C.s3 + 0.3, C.s3 + 1.0);
    if (t > C.s3 - 0.1) { const mv = eio(seg(t, C.s4, C.s4 + 1.2)); g2.save(); g2.translate(lerp(X[0] + 60, X[1] - 200, mv), lerp(-230, -260, mv)); g2.scale(lerp(1, 0.65, mv), lerp(1, 0.65, mv)); rise(g2, cardK, g3 => card(g3, seg(t, C.s3 + 0.6, C.s3 + 2.4), t)); g2.restore(); }
    // station 1 - showroom: the price tag flies onto the card's cost line
    g2.save(); g2.translate(X[1] + 300, ROADY - 120); g2.fillStyle = '#3D3358'; g2.fillRect(-220, -340, 440, 340); g2.fillStyle = 'rgba(191,233,242,0.25)'; g2.fillRect(-190, -250, 380, 250); g2.fillStyle = TEAL; g2.fillRect(-220, -380, 440, 60); txt(g2, 'SHOWROOM', 0, -350, 30, { color: INK, wt: 900, align: 'center', ls: 3 }); g2.restore();
    if (t > C.s4 - 0.2) { const tagA = seg(t, C.s4 + 0.3, C.s4 + 0.9), fly = seg(t, C.capW - 0.6, C.capW); g2.save();
      const tx = lerp(X[1] + 230, X[1] - 60, eio(fly)), ty = lerp(-330, -200, eio(fly)) - Math.sin(fly * Math.PI) * 160; g2.translate(tx, ty); g2.rotate(lerp(-0.12, 0, fly)); g2.scale(lerp(0.85, 0.3, fly), lerp(0.85, 0.3, fly)); g2.globalAlpha = 1 - seg(fly, 0.92, 1);
      rise(g2, tagA, g3 => { lift(g3, 18); g3.fillStyle = SUN; g3.beginPath(); g3.moveTo(-230, -70); g3.lineTo(190, -70); g3.lineTo(250, 0); g3.lineTo(190, 70); g3.lineTo(-230, 70); g3.closePath(); g3.fill(); flat(g3); g3.fillStyle = SKY0; g3.beginPath(); g3.arc(200, 0, 12, 0, TAU); g3.fill(); roll(g3, '₹12,00,000', -30, 2, 54, seg(t, C.s4 + 0.5, C.s4 + 1.3)); }); g2.restore(); }
    // expense vs card (where the cost goes)
    if (t > C.s4 && t < C.s5) { const a = seg(t, C.notW - 0.1, C.notW + 0.5); if (a > 0) { g2.save(); g2.translate(X[1] + 230, -60); g2.globalAlpha = clamp(a * 2);
      lift(g2, 12); g2.fillStyle = CREAM; rr(g2, -190, -70, 380, 140, 14); g2.fill(); flat(g2); txt(g2, "This month's", 0, -24, 30, { color: MUTE, wt: 800, align: 'center' }); txt(g2, 'expenses', 0, 22, 40, { color: INK, wt: 900, align: 'center' });
      g2.strokeStyle = RED; g2.lineWidth = 12; g2.lineCap = 'round'; const x1 = seg(a, 0.3, 1); g2.beginPath(); g2.moveTo(-170, -60); g2.lineTo(-170 + 340 * x1, -60 + 120 * x1); g2.stroke(); g2.restore(); } }
    // station 2 - the years: milestones + value gauge
    ['YEAR 1', 'YEAR 2', 'YEAR 3'].forEach((y, i) => { const mx = X[2] - 380 + i * 380, a = seg(t, C.s5 + 0.2 + i * 0.25, C.s5 + 0.8 + i * 0.25); g2.save(); g2.translate(mx, ROADY - 115); rise(g2, a, g3 => { post(g3, 150); lift(g3, 8); g3.fillStyle = CREAM; rr(g3, -80, -210, 160, 70, 10); g3.fill(); flat(g3); txt(g3, y, 0, -174, 28, { color: INK, wt: 900, align: 'center' }); }); g2.restore(); });
    if (t > C.s5 - 0.2 && t < C.s7) { const a = seg(t, C.s5 + 0.4, C.s5 + 1.0); g2.save(); g2.translate(X[2] + 40, -330); rise(g2, a, g3 => {
      lift(g3, 22); g3.fillStyle = CREAM; rr(g3, -300, -170, 600, 340, 24); g3.fill(); flat(g3); txt(g3, 'VALUE ON THE BOOKS', 0, -128, 28, { color: MUTE, wt: 900, align: 'center', ls: 3 });
      g3.lineWidth = 26; g3.lineCap = 'round'; g3.strokeStyle = '#E7E0D2'; g3.beginPath(); g3.arc(0, 60, 170, Math.PI * 1.05, Math.PI * 1.95); g3.stroke();
      const dv = seg(t, C.yrW, C.s6 - 0.3), frac = 1 - 0.6 * dv; g3.strokeStyle = TEAL; g3.beginPath(); g3.arc(0, 60, 170, Math.PI * 1.05, Math.PI * (1.05 + 0.9 * frac)); g3.stroke();
      const na = Math.PI * (1.05 + 0.9 * frac); g3.strokeStyle = INK; g3.lineWidth = 8; g3.beginPath(); g3.moveTo(0, 60); g3.lineTo(Math.cos(na) * 140, 60 + Math.sin(na) * 140); g3.stroke(); g3.fillStyle = INK; g3.beginPath(); g3.arc(0, 60, 16, 0, TAU); g3.fill();
      const v = Math.round((1200000 - 720000 * dv) / 1000) * 1000; txt(g3, '₹' + v.toLocaleString('en-IN'), 0, 128, 44, { color: INK, fam: 'JBMono', wt: 900, align: 'center' }); }); g2.restore();
      const m = seg(t, C.monthW - 0.1, C.monthW + 0.6); if (m > 0) { g2.save(); g2.translate(X[2] + 40, -100); g2.globalAlpha = clamp(m * 2); lift(g2, 10); g2.fillStyle = RED; rr(g2, -230, -46, 460, 92, 46); g2.fill(); flat(g2); txt(g2, '−', -180, 2, 50, { color: '#fff', wt: 900, align: 'center' }); roll(g2, '₹20,000/month', 25, 2, 40, m, '#fff'); g2.restore(); } }
    // station 3 - buyer's lot: SOLD sign vs book value -> gain
    g2.save(); g2.translate(X[3] + 230, ROADY - 120); post(g2, 260); g2.restore();
    if (t > C.s6 - 0.2) { const a = seg(t, C.s6 + 0.5, C.s6 + 1.1); g2.save(); g2.translate(X[3] + 230, -300); rise(g2, a, g3 => { lift(g3, 16); g3.fillStyle = RED; rr(g3, -200, -80, 400, 160, 18); g3.fill(); flat(g3); txt(g3, 'SOLD', 0, -28, 38, { color: '#fff', wt: 900, align: 'center', ls: 6 }); roll(g3, '₹5,00,000', 0, 34, 46, seg(t, C.s6 + 0.7, C.s6 + 1.4), '#fff'); }); g2.restore();
      const b = seg(t, C.bookW - 0.1, C.bookW + 0.5); if (b > 0) { g2.save(); g2.translate(X[3] - 200, -300); g2.globalAlpha = clamp(b * 2); lift(g2, 12); g2.fillStyle = CREAM; rr(g2, -190, -80, 380, 160, 18); g2.fill(); flat(g2); txt(g2, 'Book value', 0, -30, 32, { color: MUTE, wt: 800, align: 'center' }); roll(g2, '₹4,80,000', 0, 30, 46, b); g2.restore(); }
      const gn = seg(t, C.gainW - 0.1, C.gainW + 0.5); if (gn > 0) { g2.save(); g2.translate(X[3] + 50, -90); const s = back(gn, 2); g2.scale(s, s); lift(g2, 14); g2.fillStyle = SUN; rr(g2, -210, -50, 420, 100, 50); g2.fill(); flat(g2); txt(g2, 'GAIN ₹20,000', 0, 3, 44, { color: INK, wt: 900, align: 'center' }); g2.restore(); } }
    // tip - the plan is already on the card; AFAB carries it to the ledger book
    if (t > C.s7 - 0.2 && t < C.s8 + 0.3) { const a = seg(t, C.s7 + 0.6, C.s7 + 1.3); g2.save(); g2.translate(X[2] - 180, -330); g2.globalAlpha = clamp(a * 2);
      lift(g2, 18); g2.fillStyle = CREAM; rr(g2, -230, -190, 460, 380, 18); g2.fill(); flat(g2); txt(g2, 'PLAN ON THE ASSET', 0, -150, 26, { color: MUTE, wt: 900, align: 'center', ls: 2 });
      ['Jan', 'Feb', 'Mar', 'Apr', 'May'].forEach((mn, i) => { const r = seg(t, C.s7 + 0.9 + i * 0.12, C.s7 + 1.2 + i * 0.12); g2.globalAlpha = clamp(a * 2) * r; txt(g2, mn, -190, -90 + i * 56, 32, { color: INK, wt: 800 }); txt(g2, '20,000', 190, -90 + i * 56, 32, { color: INK, wt: 900, fam: 'JBMono', align: 'right' }); });
      g2.restore(); const p = seg(t, C.postW - 0.1, C.postW + 1.2); if (p > 0) { g2.save(); g2.translate(X[2] + 380, -330); g2.globalAlpha = clamp(seg(t, C.postW - 0.3, C.postW + 0.2) * 2);
        lift(g2, 18); g2.fillStyle = '#2F2A45'; rr(g2, -170, -150, 340, 300, 14); g2.fill(); flat(g2); g2.fillStyle = SUN; g2.fillRect(-170, -150, 26, 300); txt(g2, 'GENERAL', 12, -60, 34, { color: '#fff', wt: 900, align: 'center' }); txt(g2, 'LEDGER', 12, -16, 34, { color: '#fff', wt: 900, align: 'center' });
        const n = Math.floor(p * 5); for (let i = 0; i < n; i++) { g2.fillStyle = TEAL; g2.fillRect(-110, 30 + i * 18, 240, 10); } g2.restore();
        // a small AFAB truck carries the rows across
        const tk = seg(t, C.postW, C.postW + 1.2); g2.save(); g2.translate(lerp(X[2] + 60, X[2] + 230, eio(tk)), -150); g2.globalAlpha = 1 - seg(tk, 0.85, 1); lift(g2, 8); g2.fillStyle = SUN; rr(g2, -60, -28, 120, 56, 10); g2.fill(); flat(g2); txt(g2, 'AFAB', 0, 2, 28, { color: INK, wt: 900, align: 'center', fam: 'JBMono' }); g2.restore(); } }
    van(g2, vx, ROADY + 10, 1, t, { age, moving: (t > C.s2 && t < C.s6 + 1.6) ? 1 : 0, lights: seg(t, C.s7, C.s7 + 0.6) * (1 - seg(t, C.s8 - 0.4, C.s8)) + 0.25 });
  });
  // headlight sweep on the tip (emphasis), screen space
  if (t > C.s7 && t < C.s8) beam(g, -60, 1240, lerp(-0.55, -0.35, eio(seg(t, C.s7, C.s7 + 1.6))), seg(t, C.s7 + 0.1, C.s7 + 0.6) * (1 - seg(t, C.s8 - 0.4, C.s8)));
  keyLight(g, { x: 900, y: 700, r: 1500, warm: 'rgba(255,200,150,0.12)' });
  // 2D text (top band, clear of the captions)
  if (t < C.s2) { chip(g, 'INTERVIEW QUESTION', CX, 230);
    if (t < C.most - 0.2) signFlip(g, ['Explain the', 'asset life cycle'], CX, 340, seg(t, -0.9, 0.5), { px: 66, hl: [1] });
    else { txt(g, 'Most freshers say', CX, 320, 44, { color: CREAM, align: 'center', wt: 800 });
      const tip = seg(t, C.missW - 0.1, C.missW + 0.6); g.save(); g.translate(CX, 470); const ang = eio(tip) * Math.PI / 2; g.scale(1, Math.max(0.02, Math.cos(ang))); g.translate(0, tip * 60); g.globalAlpha = 1 - seg(tip, 0.85, 1);
      lift(g, 14, 0.45); g.fillStyle = CREAM; rr(g, -440, -70, 880, 140, 14); g.fill(); flat(g); txt(g, '“You buy it, then use it.”', 0, 2, 52, { color: INK, align: 'center', wt: 900 });
      if (tip > 0) { g.fillStyle = `rgba(0,0,0,${0.5 * tip})`; rr(g, -440, -70, 880, 140, 14); g.fill(); } g.restore();
      if (tip > 0.6) signFlip(g, ['That misses the money.'], CX, 470, seg(t, C.missW + 0.3, C.missW + 1.0), { px: 58, col: RED }); } }
  else if (t < C.s3) { chip(g, 'FIRST, THE SIMPLE IDEA', CX, 230, TEAL, INK);
    if (t < C.storyW - 0.2) signFlip(g, ['Asset = something big', 'you use for years'], CX, 340, seg(t, C.s2 + 0.2, C.s2 + 1.2), { px: 54, hl: [0] });
    else signFlip(g, ['Its whole story', 'in the books'], CX, 340, seg(t, C.storyW - 0.2, C.storyW + 0.6), { px: 58, hl: [1] }); }
  else if (t < C.s7) { const L = [['1', 'Its own record card', 'ASSET MASTER · AS01'], ['2', 'Cost goes on the card', 'ACQUISITION · F-90 or a PO'], ['3', 'Loses value every month', 'DEPRECIATION · AFAB'], ['4', 'Sell it, book the gain', 'RETIREMENT · F-92']];
    const st = [C.s3, C.s4, C.s5, C.s6]; let i = 0; while (i < 3 && t >= st[i + 1]) i++; label2(g, L[i][0], L[i][1], L[i][2], seg(t, st[i], st[i] + 0.5)); }
  else if (t < C.s8) { chip(g, 'THE LINE THAT GETS YOU HIRED', CX, 230);
    signFlip(g, ["AFAB doesn't calculate."], CX, 340, seg(t, C.s7 + 0.2, C.s7 + 1.0), { px: 54, col: RED });
    signFlip(g, ['It only posts the plan.'], CX, 450, seg(t, C.onlyW - 0.2, C.onlyW + 0.6), { px: 54, hl: [0] }); }
  else { signFlip(g, ['Asset life cycle'], CX, 300, seg(t, C.s8 + 0.1, C.s8 + 0.8), { px: 70, hl: [0] });
    ['MASTER', 'BUY', 'DEPRECIATE', 'RETIRE'].forEach((w, i) => { const a = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5); g.save(); g.translate(CX + (i % 2 ? 40 : -40), 520 + i * 165); rise(g, a, g3 => { lift(g3, 20); g3.fillStyle = TEALS; rr(g3, -340, -70, 680, 140, 22); g3.fill(); flat(g3); g3.strokeStyle = '#fff'; g3.lineWidth = 6; rr(g3, -326, -56, 652, 112, 14); g3.stroke();
      g3.fillStyle = SUN; g3.beginPath(); g3.arc(-250, 0, 44, 0, TAU); g3.fill(); txt(g3, String(i + 1), -250, 3, 54, { color: INK, wt: 900, align: 'center' }); txt(g3, w, 40, 3, 64, { color: '#fff', wt: 900, align: 'center' }); }); g.restore(); });
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; chip(g, 'T-code to scrap an asset?', CX, 1400, RED, '#fff', 36); g.restore(); } }
  vignette(g, 0.45); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.most = K(s, 'most', 0.45); C.missW = Math.max(C.most + 1.4, K(s, 'misses', 0.85, C.most)); return [['pop', s.t0 + 0.2], ['pop', s.t0 + 0.6], ['error', C.missW + 0.1]]; }),
  idea: S(2, s => { C.storyW = K(s, 'whole', 0.6); return [['tick', s.t0 + 0.8], ['pop', C.storyW]]; }),
  s1: S(3, s => [['land', s.t0 + 0.6], ['tick', s.t0 + 1.2], ['tick', s.t0 + 1.6]]),
  s2: S(4, s => { C.capW = Math.max(s.t0 + 1.8, K(s, 'card', 0.5)); C.notW = Math.max(C.capW + 0.3, K(s, 'expenses', 0.6, C.capW - 0.5)); return [['land', s.t0 + 0.6], ['pop', C.capW], ['error', C.notW + 0.3]]; }),
  s3: S(5, s => { C.yrW = s.t0 + 0.6; C.monthW = K(s, 'month', 0.45); return [['land', s.t0 + 0.6], ['tick', C.monthW + 0.2]]; }),
  s4: S(6, s => { C.bookW = K(s, 'book', 0.45); C.gainW = Math.max(C.bookW + 0.8, K(s, 'gain', 0.7, C.bookW)); return [['land', s.t0 + 0.9], ['tick', C.bookW + 0.2], ['pop', C.gainW]]; }),
  tip: S(7, s => { C.onlyW = K(s, 'only', 0.55); C.postW = Math.max(C.onlyW + 0.2, K(s, 'posts', 0.65, C.onlyW - 0.5)); return [['pop', s.t0 + 0.4], ['tick', C.postW + 0.3]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['master', 'buy', 'depreciate', 'retire'], 0.05, 0.45); C.ask = K(s, 'scraps', 0.65, C.rc[3]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
