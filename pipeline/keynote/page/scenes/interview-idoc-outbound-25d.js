// 2.5D test reel v2 (8 Dec 2026, engines 1-4: beginner-first script): "Interviewer asks: how does an IDoc leave SAP?"
// CREATIVE DIRECTION: "SAP's post office". An outbound IDoc is a letter: the PO is written at the desk, NAST postmarks
// it, WE20 is the address card, the process code fills the envelope with pages (segments), and the PORT is the post box.
// Status 30 = the letter waits in the box until the collection (background job RSEOUT00) picks it up.
// Art: editorial cut-paper on deep navy, cream paper, postal red + brass accents, one warm key light from the upper left,
// soft layered shadows, paper grain. Camera: push-in (hook), tilt (wrong), horizontal track (steps 1-2), vertical track
// (steps 3-5), static then push (hire), pull-back reveal (developer). Transitions: match cut, whip pan, iris through the
// post-box slot, pull-back. Every shot is drawn here; the slide scenes only provide cue times.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette, TR, cached } from './_depth.js';
const { cue, seqCues } = H_;
const NAVY = '#0E1A2B', NAVY2 = '#16263D', CREAM = '#F2E8D5', CREAM2 = '#E4D6BB', RED = '#D9483B', BRASS = '#C9A25B', TEAL = '#2F9E8F', INK = '#1B2433', GRN = '#3DBE7A', AMB = '#E8A33A';
const C = {};
const TAU = Math.PI * 2;

// ───────── drawing kit (cut-paper objects, drawn around their own centre) ─────────
function wallpaper(g, cam, t, tint = NAVY) {   // far background: gradient wall + faint postal pattern (d = 4), pattern drawn once and reused
  g.fillStyle = tint; g.fillRect(0, 0, W, H);
  const tile = cached('chev', 440, 440, c => { c.globalAlpha = 0.07; c.strokeStyle = CREAM; c.lineWidth = 3;
    for (let y = 0; y < 440; y += 220) for (let x = -220; x < 660; x += 220) { const o = (y / 220 % 2) * 110; c.beginPath(); c.moveTo(x + o - 40, y + 90); c.lineTo(x + o, y + 116); c.lineTo(x + o + 40, y + 90); c.stroke(); } });
  layer(g, cam, 4, g2 => { g2.fillStyle = g2.createPattern(tile, 'repeat'); g2.fillRect(-3000, -3000, 6000, 6000); }, { dof: 0 });
}
function bigNum(g, cam, n, x, y, a = 1) {   // huge outline step number far behind (d = 2.6) for depth
  if (a <= 0) return; layer(g, cam, 2.6, g2 => { g2.globalAlpha = 0.14 * a; g2.lineWidth = 6; g2.strokeStyle = CREAM; g2.font = '900 900px InterTight'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.strokeText(n, x, y); }, { dof: 0 });
}
function envelope(g, w = 560, h = 360, { label = 'IDoc', sealed = true, flap = 0, color = CREAM, stamp = true } = {}) {
  lift(g, 26); g.fillStyle = color; rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); flat(g);
  const gr = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gr.addColorStop(0, 'rgba(255,255,255,0.18)'); gr.addColorStop(1, 'rgba(0,0,0,0.10)'); g.fillStyle = gr; rr(g, -w / 2, -h / 2, w, h, 14); g.fill();
  g.strokeStyle = 'rgba(27,36,51,0.18)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2 + 8, h / 2 - 8); g.lineTo(0, 10); g.lineTo(w / 2 - 8, h / 2 - 8); g.stroke();
  g.save(); g.translate(0, -h / 2); g.scale(1, sealed ? 1 : Math.cos(flap * Math.PI)); g.fillStyle = CREAM2; g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(0, h * 0.52); g.lineTo(w / 2, 0); g.closePath(); g.fill(); g.restore();
  if (sealed) { g.fillStyle = RED; g.beginPath(); g.arc(0, h * 0.02, 34, 0, TAU); g.fill(); txt(g, 'S', 0, h * 0.02 + 2, 36, { color: CREAM, align: 'center', wt: 900 }); }
  // airmail stripes + stamp + address lines
  for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? RED : '#2F5DA8'; g.save(); g.beginPath(); g.rect(-w / 2, h / 2 - 22, w, 22); g.clip(); g.translate(-w / 2 + i * 44, h / 2 - 22); g.transform(1, 0, -0.8, 1, 0, 0); g.fillRect(0, 0, 22, 22); g.restore(); }
  if (stamp) { g.fillStyle = '#fff'; rr(g, w / 2 - 118, -h / 2 + 22, 92, 112, 6); g.fill(); g.fillStyle = TEAL; g.fillRect(w / 2 - 110, -h / 2 + 30, 76, 96); txt(g, 'SAP', w / 2 - 72, -h / 2 + 78, 26, { color: CREAM, align: 'center', wt: 900 }); }
  if (label) txt(g, label, -w / 2 + 40, h / 2 - 70, 44, { color: INK, fam: 'JBMono', wt: 800 });
}
function poSheet(g, k, t) {   // purchase order on the desk; fields type in with k (0..1)
  lift(g, 16); g.fillStyle = '#FBF7EE'; rr(g, -300, -390, 600, 780, 10); g.fill(); flat(g);
  g.fillStyle = RED; g.fillRect(-300, -390, 600, 16);
  txt(g, 'PURCHASE ORDER', -250, -320, 46, { color: INK, wt: 900 }); txt(g, '4500017321', -250, -265, 34, { color: '#5A6274', fam: 'JBMono', wt: 700 });
  const F = [['Vendor', 'Kumar Bearings'], ['Material', 'BEARING-6204'], ['Qty', '2,000 PC'], ['Output', 'NEU · EDI']];
  F.forEach(([l, v], i) => { const y = -170 + i * 95, kk = clamp(k * 4 - i); txt(g, l, -250, y, 28, { color: '#7A8394', wt: 700 });
    if (kk > 0) txt(g, v.slice(0, Math.ceil(kk * v.length)), -60, y, 34, { color: i === 3 ? RED : INK, fam: 'JBMono', wt: 800 });
    g.strokeStyle = 'rgba(27,36,51,0.12)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-250, y + 34); g.lineTo(250, y + 34); g.stroke(); });
  if (k > 0.9) { g.save(); g.globalAlpha = seg(k, 0.9, 1); g.strokeStyle = RED; g.lineWidth = 5; rr(g, -78, 92, 340, 66, 10); g.stroke(); g.restore(); }
}
function rubberStamp(g, press) {   // brass handle + red rubber, pressed down by press (0..1..0)
  g.save(); g.translate(0, -220 * (1 - press)); lift(g, 40 * (1 - press) + 8);
  g.fillStyle = '#6B4A2B'; rr(g, -40, -260, 80, 170, 30); g.fill(); g.fillStyle = BRASS; rr(g, -110, -100, 220, 70, 14); g.fill(); g.fillStyle = '#8E2F27'; rr(g, -120, -32, 240, 34, 6); g.fill(); flat(g); g.restore();
}
function postmark(g, a, txtTop = 'NAST', txtBot = 'OUTPUT RECORD') {
  if (a <= 0) return; g.save(); g.globalAlpha = a * 0.9; g.rotate(-0.18); g.strokeStyle = RED; g.lineWidth = 7;
  g.beginPath(); g.arc(0, 0, 112, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, 84, 0, TAU); g.stroke();
  txt(g, txtTop, 0, -20, 44, { color: RED, align: 'center', fam: 'JBMono', wt: 900 }); txt(g, txtBot, 0, 28, 20, { color: RED, align: 'center', wt: 800 });
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(130, -45 + i * 30); for (let x = 130; x < 420; x += 20) g.lineTo(x, -45 + i * 30 + Math.sin(x / 20) * 8); g.stroke(); } g.restore();
}
function addressCard(g, open) {   // WE20 partner profile as a postal address card that flips open
  const sc = Math.max(0.02, Math.abs(Math.cos((1 - open) * Math.PI / 2)));
  g.save(); g.scale(1, sc); lift(g, 22); g.fillStyle = '#FBF7EE'; rr(g, -330, -210, 660, 420, 18); g.fill(); flat(g);
  g.fillStyle = '#7C5CD6'; rr(g, -330, -210, 660, 74, { upperLeft: 18, upperRight: 18 }); g.fill(); txt(g, 'ADDRESS BOOK · partner profile', -300, -172, 30, { color: '#fff', fam: 'JBMono', wt: 800 });
  [['Partner', 'KUMAR-BRG'], ['Message', 'ORDERS'], ['Basic type', 'ORDERS05'], ['Port', 'SAPPI1']].forEach(([l, v], i) => { const y = -90 + i * 74, a = clamp(open * 5 - 1 - i);
    txt(g, l, -300, y, 28, { color: '#7A8394', wt: 700 }); g.globalAlpha = a; txt(g, v, -60, y, 36, { color: INK, fam: 'JBMono', wt: 800 }); g.globalAlpha = 1; });
  g.restore();
}
function page(g, name, col) { lift(g, 10); g.fillStyle = '#FBF7EE'; rr(g, -170, -110, 340, 220, 8); g.fill(); flat(g); g.fillStyle = col; g.fillRect(-170, -110, 14, 220);
  txt(g, name, -136, -60, 34, { color: INK, fam: 'JBMono', wt: 800 }); g.fillStyle = 'rgba(27,36,51,0.14)'; for (let i = 0; i < 4; i++) g.fillRect(-136, -10 + i * 28, 260 - (i % 2) * 60, 10); }
function statusTag(g, code, col, a = 1) {   // luggage tag on a string
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = BRASS; g.lineWidth = 4; g.beginPath(); g.moveTo(-40, -70); g.quadraticCurveTo(-10, -30, 0, 0); g.stroke();
  lift(g, 10); g.fillStyle = col; g.beginPath(); g.moveTo(-14, -20); g.lineTo(120, -20); g.lineTo(150, 30); g.lineTo(120, 80); g.lineTo(-14, 80); g.closePath(); g.fill(); flat(g);
  g.fillStyle = NAVY; g.beginPath(); g.arc(8, 30, 9, 0, TAU); g.fill(); txt(g, code, 72, 32, 50, { color: '#fff', align: 'center', fam: 'JBMono', wt: 900 }); g.restore();
}
function postBox(g, { open = 0, glow = 0 } = {}) {   // red pillar box = the PORT
  lift(g, 30); g.fillStyle = RED; rr(g, -230, -420, 460, 860, { upperLeft: 230, upperRight: 230, lowerLeft: 20, lowerRight: 20 }); g.fill(); flat(g);
  const gr = g.createLinearGradient(-230, 0, 230, 0); gr.addColorStop(0, 'rgba(255,255,255,0.18)'); gr.addColorStop(0.45, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.28)'); g.fillStyle = gr; rr(g, -230, -420, 460, 860, { upperLeft: 230, upperRight: 230, lowerLeft: 20, lowerRight: 20 }); g.fill();
  g.fillStyle = '#7E1E17'; rr(g, -260, -250, 520, 46, 10); g.fill(); g.fillStyle = '#1A0E0C'; rr(g, -150, -170, 300, 40, 20); g.fill();
  if (glow > 0) { g.save(); g.globalAlpha = glow; g.shadowColor = GRN; g.shadowBlur = 40; g.fillStyle = GRN; rr(g, -150, -170, 300, 40, 20); g.fill(); g.restore(); }
  txt(g, 'PORT', 0, -330, 52, { color: CREAM, align: 'center', fam: 'JBMono', wt: 900 });
  g.fillStyle = CREAM; rr(g, -170, -60, 340, 170, 12); g.fill(); txt(g, 'NEXT COLLECTION', 0, -20, 26, { color: INK, align: 'center', wt: 900 }); txt(g, 'Job RSEOUT00', 0, 30, 34, { color: RED, align: 'center', fam: 'JBMono', wt: 900 }); txt(g, 'background job', 0, 76, 24, { color: '#5A6274', align: 'center', wt: 700 });
  g.fillStyle = '#7E1E17'; rr(g, -250, 400, 500, 50, 10); g.fill();
  if (open > 0) { g.fillStyle = '#120806'; rr(g, -170, 170, 340, 200 * open, 12); g.fill(); }
}
function clock(g, ang) { lift(g, 18); g.fillStyle = CREAM; g.beginPath(); g.arc(0, 0, 120, 0, TAU); g.fill(); flat(g); g.strokeStyle = BRASS; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.fillStyle = INK; g.fillRect(Math.sin(a) * 92 - 4, -Math.cos(a) * 92 - 4, 8, 8); }
  g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -55); g.stroke(); g.lineWidth = 6; g.strokeStyle = RED; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ang) * 88, -Math.cos(ang) * 88); g.stroke(); }
function pin(g, k) { g.save(); g.scale(k, k); lift(g, 14); g.fillStyle = AMB; g.beginPath(); g.arc(0, -70, 34, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-20, -48); g.lineTo(0, 0); g.lineTo(20, -48); g.fill(); flat(g); g.fillStyle = NAVY; g.beginPath(); g.arc(0, -70, 12, 0, TAU); g.fill(); g.restore(); }
function headline(g, lines, x, y, px, a, { align = 'center', color = CREAM } = {}) {   // word-by-word kinetic headline; *word* = red
  g.save(); let wi = 0; lines.forEach((ln, li) => { const words = ln.split(' '); g.font = `900 ${px}px InterTight`;
    const total = words.reduce((s, w) => s + g.measureText(w.replace(/\*/g, '') + ' ').width, 0); let xx = align === 'center' ? x - total / 2 : x;
    words.forEach(w => { const hl = w.includes('*'), s = w.replace(/\*/g, ''), k = clamp(a * 6 - wi * 0.55); wi++;
      if (k > 0) { g.save(); g.globalAlpha = clamp(k * 1.5); g.translate(0, (1 - eo(k)) * 40); txt(g, s, xx, y + li * px * 1.08, px, { color: hl ? RED : color, wt: 900 }); g.restore(); }
      xx += g.measureText(s + ' ').width; }); }); g.restore();
}
function chip(g, s, x, y, col = RED, px = 30) { g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width + 56; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 1, px, { color: '#fff', align: 'center', wt: 800, ls: 2 }); }
function stepLabel(g, n, tc, name, x, y, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(0, (1 - eo(a)) * 30);
  txt(g, n, x, y, 120, { color: BRASS, fam: 'InterTight', wt: 900 }); txt(g, name, x + 175, y - 14, 52, { color: CREAM, wt: 900 });
  txt(g, tc, x + 175, y + 40, 28, { color: '#E88A80', fam: 'JBMono', wt: 800 }); g.restore(); }

// ───────── extra props for the beginner version ─────────
function computer(g, name, col, { screen = '' } = {}) {   // a cut-paper desktop computer with a name plate
  lift(g, 22); g.fillStyle = '#22324B'; rr(g, -190, -150, 380, 250, 18); g.fill(); flat(g);
  g.fillStyle = col; rr(g, -168, -130, 336, 200, 10); g.fill(); g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(-168, -130); g.lineTo(40, -130); g.lineTo(-168, 40); g.closePath(); g.fill();
  if (screen) txt(g, screen, 0, -30, 44, { color: '#fff', align: 'center', wt: 900 });
  g.fillStyle = '#22324B'; g.fillRect(-26, 100, 52, 60); rr(g, -110, 156, 220, 22, 8); g.fill();
  g.fillStyle = CREAM; rr(g, -150, 200, 300, 60, 30); g.fill(); txt(g, name, 0, 231, 30, { color: INK, align: 'center', wt: 800 });
}
function personTyping(g, t) {   // a tired clerk typing a PDF into a computer (cut paper)
  lift(g, 14); g.fillStyle = '#3B5578'; rr(g, -70, -30, 140, 150, 40); g.fill(); g.fillStyle = '#E9C2A0'; g.beginPath(); g.arc(0, -80, 46, 0, TAU); g.fill(); flat(g);
  g.fillStyle = '#2A1C14'; g.beginPath(); g.arc(0, -96, 44, Math.PI, 0); g.fill();
  const b = Math.sin(t * 18) * 6; g.fillStyle = '#E9C2A0'; g.beginPath(); g.arc(-50, 110 + b, 16, 0, TAU); g.arc(50, 110 - b, 16, 0, TAU); g.fill();
  g.fillStyle = '#22324B'; rr(g, -110, 120, 220, 34, 8); g.fill();
}
function check(g, ok, r = 44) { g.fillStyle = ok ? GRN : RED; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = r * 0.22; g.lineCap = 'round'; g.beginPath();
  if (ok) { g.moveTo(-r * 0.4, 0); g.lineTo(-r * 0.1, r * 0.3); g.lineTo(r * 0.45, -r * 0.3); } else { g.moveTo(-r * 0.35, -r * 0.35); g.lineTo(r * 0.35, r * 0.35); g.moveTo(r * 0.35, -r * 0.35); g.lineTo(-r * 0.35, r * 0.35); } g.stroke(); }
function sub(g, s, y, a = 1, col = '#AAB6C8') { if (a <= 0) return; g.save(); g.globalAlpha = a; txt(g, s, CX, y, 44, { color: col, align: 'center', wt: 700 }); g.restore(); }

// ───────── shots ─────────
function shotHook(g, t) {   // push-in on the sealed letter; "SAP just sends it" → tossed → RETURN TO SENDER
  const up = seg(t, C.sends - 0.1, C.sends + 0.5), down = seg(t, C.sends + 0.5, C.sends + 0.95);
  const ey = 300 - 560 * Math.sin(up * Math.PI / 2) * (1 - eo(down));
  const cam = camAt([[0, { x: 0, y: 40, dolly: -0.25 }], [C.sends, { x: 20, y: 20, dolly: 0.06 }, 'o'], [C.sends + 0.5, { x: 0, y: -140, dolly: 0.02 }, 'o'], [C.sends + 1.1, { x: 0, y: 30, dolly: 0.1 }, 'o'], [C.s2, { x: 0, y: 30, dolly: 0.14 }]], t);
  wallpaper(g, cam, t); keyLight(g);
  layer(g, cam, 1.6, g2 => { g2.globalAlpha = 0.5; g2.fillStyle = NAVY2; rr(g2, -520, 300, 1040, 700, 40); g2.fill(); });
  layer(g, cam, 1, g2 => { g2.translate(0, ey); g2.rotate(-0.06 + up * 0.5 * (1 - down) + Math.sin(t * 0.8) * 0.01); envelope(g2, 680, 440, { label: 'IDoc · ORDERS05' });
    const st = seg(t, C.wrongW - 0.05, C.wrongW + 0.2); if (st > 0) { g2.save(); g2.rotate(-0.2); const k = 1 + 0.8 * (1 - eo(st)); g2.scale(k, k); g2.globalAlpha = clamp(st * 2); g2.strokeStyle = RED; g2.lineWidth = 9; rr(g2, -290, -70, 580, 140, 12); g2.stroke(); txt(g2, 'RETURN TO SENDER', 0, 3, 50, { color: RED, align: 'center', fam: 'JBMono', wt: 900 }); g2.restore(); } });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = CREAM2; g2.globalAlpha = 0.9; g2.save(); g2.translate(-620 + t * 14, 820); g2.rotate(0.5); rr(g2, -200, -140, 400, 280, 10); g2.fill(); g2.restore();
    g2.save(); g2.translate(640 - t * 10, -800); g2.rotate(-0.3); g2.fillStyle = BRASS; rr(g2, -160, -100, 320, 200, 10); g2.fill(); g2.restore(); }, { dof: 0.6 });
  if (t < C.most - 0.2) { chip(g, 'INTERVIEW QUESTION', CX, 330); headline(g, ['Explain', '*outbound* *IDoc*'], CX, 470, 96, seg(t, 0.05, 1.2)); }
  else { const a = seg(t, C.most - 0.2, C.most + 0.2); g.save(); g.globalAlpha = a; txt(g, 'Most freshers say', CX, 330, 44, { color: '#AAB6C8', align: 'center', wt: 700 }); g.restore(); headline(g, ['“SAP just *sends* it.”'], CX, 430, 80, seg(t, C.most, C.sends + 0.2));
    const k = eo(seg(t, C.wrongW - 0.1, C.wrongW + 0.25)); if (k > 0) { g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(140, 435); g.lineTo(140 + 800 * k, 435); g.stroke(); } }
}
function shotWhat(g, t) {   // match cut from the letter, pull back: our SAP ↔ vendor; OUTBOUND arrow (out of SAP) vs INBOUND (in)
  const fly = seg(t, C.outW, C.outW + 1.6);
  const cam = camAt([[C.s2, { x: 0, y: 260, dolly: 0.3 }], [C.s2 + 1.2, { x: 0, y: 180, dolly: -0.05 }, 'o'], [C.s3, { x: 0, y: 160, dolly: 0.02 }]], t);
  wallpaper(g, cam, t, '#10203A'); keyLight(g);
  layer(g, cam, 1, g2 => { const ca = eo(seg(t, C.s2 + 0.3, C.s2 + 1.0));
    g2.save(); g2.globalAlpha = ca; g2.translate(-290, 620); g2.scale(0.78, 0.78); computer(g2, 'Our SAP', TEAL, { screen: 'SAP' }); g2.restore();
    g2.save(); g2.globalAlpha = ca; g2.translate(290, 620); g2.scale(0.78, 0.78); computer(g2, "Vendor's system", '#7C5CD6', { screen: t > C.outW + 1.6 ? '✓' : '' }); g2.restore();
    const arrow = (y, dir, col, label, a) => { if (a <= 0) return; g2.save(); g2.globalAlpha = a; g2.strokeStyle = col; g2.fillStyle = col; g2.lineWidth = 12; g2.lineCap = 'round';
      const x0 = dir > 0 ? -120 : 120, x1 = lerp(x0, -x0, eo(a)); g2.beginPath(); g2.moveTo(x0, y); g2.lineTo(x1, y); g2.stroke();
      g2.beginPath(); g2.moveTo(x1 + dir * 26, y); g2.lineTo(x1 - dir * 10, y - 22); g2.lineTo(x1 - dir * 10, y + 22); g2.closePath(); g2.fill();
      txt(g2, label, 0, y - 46, 40, { color: col, align: 'center', fam: 'JBMono', wt: 900 }); g2.restore(); };
    arrow(420, 1, GRN, 'OUTBOUND →', seg(t, C.outW - 0.1, C.outW + 0.5));
    arrow(560, -1, '#8FA3BF', '← INBOUND', seg(t, C.inW - 0.1, C.inW + 0.5));
    const x = lerp(-60, 290, eio(fly)), y = lerp(250, 520, eio(fly)) - Math.sin(fly * Math.PI) * 200, sc = lerp(0.85, 0.36, eio(seg(t, C.s2, C.s2 + 1.2))) * lerp(1, 0.6, fly);
    g2.save(); g2.translate(fly > 0 ? x : -60 * eio(seg(t, C.s2, C.s2 + 1.2)), fly > 0 ? y : 250); g2.rotate(-0.06 + fly * 0.3); g2.scale(sc, sc); envelope(g2, 680, 440, { label: 'IDoc · ORDERS05' }); g2.restore(); });
  chip(g, 'FIRST, TWO SIMPLE WORDS', CX, 330, TEAL);
  if (t < C.outW - 0.3) headline(g, ['*IDoc* = a letter SAP', "sends to another", "company's computer"], CX, 450, 70, seg(t, C.s2 + 0.3, C.letter + 0.8));
  else headline(g, ['*Outbound* = going out', 'Inbound = coming in'], CX, 450, 70, seg(t, C.outW - 0.3, C.inW + 0.4));
}
function shotWhy(g, t) {   // comparison: PDF by email + someone types it  vs  IDoc → booked automatically
  const cam = camAt([[C.s3, { x: 0, y: 100, dolly: -0.05 }], [C.auto - 0.6, { x: 0, y: 100, dolly: 0.0 }], [C.s4, { x: 120, y: 80, dolly: 0.12 }, 'o']], t);
  wallpaper(g, cam, t, '#0F1B2C'); keyLight(g);
  layer(g, cam, 1, g2 => { const L = eo(seg(t, C.s3 + 0.2, C.s3 + 0.8)), R = eo(seg(t, C.idocW - 0.1, C.idocW + 0.4));
    g2.save(); g2.globalAlpha = L; g2.translate(-260, 400); lift(g2, 18); g2.fillStyle = NAVY2; rr(g2, -230, -330, 460, 760, 30); g2.fill(); flat(g2);
    txt(g2, 'PDF by email', 0, -270, 44, { color: CREAM, align: 'center', wt: 900 }); g2.save(); g2.translate(0, -120); g2.scale(0.42, 0.42); envelope(g2, 640, 410, { label: 'order.pdf', stamp: false, sealed: false, flap: 1 }); g2.restore();
    g2.save(); g2.translate(0, 110); personTyping(g2, t); g2.restore(); txt(g2, 'someone types it in', 0, 310, 30, { color: '#AAB6C8', align: 'center', wt: 700 }); g2.save(); g2.translate(150, -260); if (t > C.idocW) check(g2, false, 34); g2.restore(); g2.restore();
    g2.save(); g2.globalAlpha = R; g2.translate(260, 400); lift(g2, 18); g2.fillStyle = '#16314A'; rr(g2, -230, -330, 460, 760, 30); g2.fill(); flat(g2); g2.strokeStyle = GRN; g2.lineWidth = 5; rr(g2, -230, -330, 460, 760, 30); g2.stroke();
    txt(g2, 'IDoc', 0, -270, 48, { color: CREAM, align: 'center', fam: 'JBMono', wt: 900 }); g2.save(); g2.translate(0, -120); g2.scale(0.42, 0.42); envelope(g2, 640, 410, { label: 'IDoc' }); g2.restore();
    g2.save(); g2.translate(0, 110); g2.rotate(t * 1.5); g2.fillStyle = BRASS; for (let i = 0; i < 8; i++) { g2.rotate(TAU / 8); g2.fillRect(-14, -96, 28, 40); } g2.beginPath(); g2.arc(0, 0, 70, 0, TAU); g2.fill(); g2.fillStyle = '#16314A'; g2.beginPath(); g2.arc(0, 0, 26, 0, TAU); g2.fill(); g2.restore();
    const au = seg(t, C.auto - 0.1, C.auto + 0.3); txt(g2, 'booked automatically', 0, 310, 30, { color: au > 0 ? GRN : '#AAB6C8', align: 'center', wt: 800 }); if (au > 0) { g2.save(); g2.translate(150, -260); g2.scale(back(au, 1.6), back(au, 1.6)); check(g2, true, 34); g2.restore(); } g2.restore(); });
  chip(g, 'WHY A LETTER, NOT AN EMAIL?', CX, 330, TEAL); headline(g, t < C.formatW - 0.2 ? ['A PDF needs typing.'] : ['*Same* *format* every time.'], CX, 440, 70, t < C.formatW - 0.2 ? seg(t, C.s3 + 0.3, C.s3 + 1.6) : seg(t, C.formatW - 0.2, C.formatW + 0.6));
}
function shotDesk(g, t) {   // horizontal track along the desk: step 1 PO typed → step 2 the stamp (output record)
  const cam = camAt([[C.s4, { x: -120, y: 80, dolly: 0.05 }], [C.s4 + 1.2, { x: 0, y: 60, dolly: 0.12 }], [C.s5 - 0.7, { x: 0, y: 60, dolly: 0.12 }], [C.s5 + 0.3, { x: 900, y: 40, dolly: 0.1 }], [C.s6, { x: 980, y: 40, dolly: 0.18 }]], t);
  wallpaper(g, cam, t, '#12202F'); keyLight(g);
  layer(g, cam, 1.8, g2 => { g2.fillStyle = '#5A3B24'; rr(g2, -1200, 380, 3800, 900, 30); g2.fill(); g2.fillStyle = 'rgba(0,0,0,0.25)'; for (let x = -1200; x < 2600; x += 140) g2.fillRect(x, 380, 4, 900); }, { dof: 0 });
  bigNum(g, cam, '01', -150, -80, 1); bigNum(g, cam, '02', 1150, -80, 1);
  layer(g, cam, 1, g2 => { g2.save(); g2.translate(-60, 300); g2.rotate(-0.05); poSheet(g2, seg(t, C.saves, C.saves + 2.2), t); g2.restore();
    g2.save(); g2.translate(900, 360); g2.rotate(0.04); envelope(g2, 600, 390, { label: 'to: Kumar Bearings', sealed: false, flap: 0.5 }); g2.translate(-120, -20); postmark(g2, seg(t, C.stampT + 0.45, C.stampT + 0.5), 'MUST', 'GO OUT'); g2.restore();
    const p = seg(t, C.stampT, C.stampT + 0.45) - seg(t, C.stampT + 0.6, C.stampT + 1.1); g2.save(); g2.translate(780, 330); rubberStamp(g2, eio(clamp(p))); g2.restore(); });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = BRASS; g2.save(); g2.translate(-700, 1000); g2.rotate(0.3); rr(g2, -40, -400, 80, 800, 40); g2.fill(); g2.restore(); }, { dof: 0.5 });
  stepLabel(g, '01', 'PURCHASE ORDER · ME21N', 'Buyer saves the order', 90, 330, seg(t, C.s4 + 0.1, C.s4 + 0.5) * (1 - seg(t, C.s5 - 0.5, C.s5 - 0.2)));
  stepLabel(g, '02', 'OUTPUT RECORD · NAST', 'The "must go out" stamp', 90, 330, seg(t, C.s5, C.s5 + 0.4));
  const ed = seg(t, C.edi - 0.1, C.edi + 0.3) * (1 - seg(t, C.s5 - 0.5, C.s5 - 0.2)); if (ed > 0) { g.save(); g.globalAlpha = ed; chip(g, 'Computer to computer = EDI', CX, 1420, TEAL, 34); g.restore(); }
  const shake = Math.max(0, 1 - Math.abs(t - C.stampT - 0.45) / 0.15); if (shake > 0) { g.fillStyle = `rgba(255,240,220,${0.12 * shake})`; g.fillRect(0, 0, W, H); }
}
function shotSorter(g, t) {   // vertical track down: address book (3) → pages fill the envelope (4) → into the PORT box, status 03 (5)
  const cam = camAt([[C.s6, { x: 0, y: -60, dolly: 0.1 }], [C.s6 + 1, { x: 0, y: 0, dolly: 0.14 }], [C.s7 - 0.7, { x: 0, y: 0, dolly: 0.14 }], [C.s7 + 0.2, { x: 0, y: 1050, dolly: 0.12 }], [C.s8 - 0.7, { x: 0, y: 1080, dolly: 0.16 }], [C.s8 + 0.2, { x: 0, y: 2150, dolly: 0.1 }], [C.s9, { x: 0, y: 2200, dolly: 0.2 }]], t);
  wallpaper(g, cam, t, '#101D2E'); keyLight(g, { warm: 'rgba(255,226,180,0.12)' });
  bigNum(g, cam, '03', 260, -40); bigNum(g, cam, '04', 260, 1000); bigNum(g, cam, '05', 260, 2080);
  layer(g, cam, 1.5, g2 => { g2.strokeStyle = 'rgba(201,162,91,0.35)'; g2.lineWidth = 6; g2.setLineDash([22, 18]); g2.beginPath(); g2.moveTo(-380, -300); g2.lineTo(-380, 2600); g2.stroke(); g2.setLineDash([]); });
  layer(g, cam, 1, g2 => {
    g2.save(); g2.translate(0, 80); addressCard(g2, eo(seg(t, C.s6 + 0.6, C.who + 0.4)));
    const pa = seg(t, C.portW - 0.1, C.portW + 0.3); if (pa > 0) { g2.save(); g2.globalAlpha = pa; g2.strokeStyle = RED; g2.lineWidth = 6; rr(g2, -80, 112, 260, 60, 10); g2.stroke(); g2.restore(); } g2.restore();
    const SEGS = [['Header', 'E1EDK01', TEAL, C.headerW], ['Vendor', 'E1EDKA1', '#7C5CD6', C.vendorW], ['Item', 'E1EDP01', BRASS, C.itemW]];
    g2.save(); g2.translate(0, 1180); const sealed = t > C.itemW + 1.0; envelope(g2, 640, 410, { label: 'IDoc · ORDERS05', sealed, flap: sealed ? 0 : 1 }); g2.restore();
    SEGS.forEach(([n, code, c, cw], i) => { const a = seg(t, cw - 0.2, cw + 0.6); if (a <= 0 || a >= 1) return; g2.save(); g2.translate(lerp(i % 2 ? 380 : -380, 0, eio(a)), lerp(820, 1130, eio(a))); g2.rotate((1 - a) * (i % 2 ? 0.4 : -0.4)); g2.globalAlpha = 1 - seg(a, 0.85, 1);
      lift(g2, 10); g2.fillStyle = '#FBF7EE'; rr(g2, -190, -110, 380, 220, 8); g2.fill(); flat(g2); g2.fillStyle = c; g2.fillRect(-190, -110, 14, 220); txt(g2, n, -154, -50, 44, { color: INK, wt: 900 }); txt(g2, code, -154, 10, 32, { color: '#5A6274', fam: 'JBMono', wt: 800 }); g2.restore(); });
    g2.save(); g2.translate(0, 2400); postBox(g2, { glow: seg(t, C.handW + 0.5, C.handW + 0.7) }); g2.restore();
    const d = seg(t, C.handW - 0.3, C.handW + 0.5); if (d > 0 && d < 1) { g2.save(); g2.translate(0, lerp(1700, 2240, eio(d))); g2.scale(lerp(1, 0.45, d), lerp(1, 0.45, d)); envelope(g2, 640, 410, { label: 'IDoc · ORDERS05' }); g2.restore(); }
    g2.save(); g2.translate(210, 2180); statusTag(g2, '03', GRN, seg(t, C.statusW - 0.1, C.statusW + 0.2)); g2.restore(); });
  stepLabel(g, '03', 'PARTNER PROFILE · WE20', 'The address book', 90, 330, seg(t, C.s6 + 0.1, C.s6 + 0.5) * (1 - seg(t, C.s7 - 0.5, C.s7 - 0.2)));
  stepLabel(g, '04', 'SEGMENTS', 'Order data in small blocks', 90, 330, seg(t, C.s7, C.s7 + 0.4) * (1 - seg(t, C.s8 - 0.5, C.s8 - 0.2)));
  stepLabel(g, '05', 'PORT · STATUS 03', 'Out the door = sent', 90, 330, seg(t, C.s8, C.s8 + 0.4));
}
function shotBox(g, t) {   // static wide on the post box, letters wait (30); the collection fires, they fly out (03)
  const cam = camAt([[C.s9, { x: 0, y: 120, dolly: -0.15 }], [C.job, { x: 0, y: 120, dolly: -0.12 }], [C.s10, { x: 0, y: 60, dolly: 0.08 }, 'o']], t);
  wallpaper(g, cam, t, '#0F1A28'); keyLight(g, { x: 900, y: 200 });
  layer(g, cam, 1.7, g2 => { g2.fillStyle = '#1B2B42'; rr(g2, -1400, 640, 2800, 700, 0); g2.fill(); });
  layer(g, cam, 1, g2 => { g2.save(); g2.translate(-60, 380); postBox(g2, { open: 1 }); g2.restore();
    [0, 1, 2].forEach(i => { const go = seg(t, C.job + 0.3 + i * 0.25, C.job + 1.1 + i * 0.25); g2.save(); g2.translate(-60 + (i - 1) * 90 + go * (i - 1) * 320, 680 - eio(go) * 1250); g2.rotate((i - 1) * 0.15 + go * (i - 1) * 0.4); g2.scale(0.42, 0.42); envelope(g2, 640, 410, { label: '', stamp: false }); g2.restore();
      g2.save(); g2.translate(-60 + (i - 1) * 90 + 90 + go * (i - 1) * 320, 640 - eio(go) * 1250); g2.scale(0.55, 0.55); statusTag(g2, go > 0.15 ? '03' : '30', go > 0.15 ? GRN : AMB); g2.restore(); });
    g2.save(); g2.translate(330, -120); clock(g2, (t - C.s9) * 1.2 + (t > C.job ? (t - C.job) * 6 : 0)); g2.restore(); });
  layer(g, cam, 0.62, g2 => { g2.fillStyle = 'rgba(14,26,43,0.85)'; rr(g2, -900, 980, 700, 260, 30); g2.fill(); }, { dof: 0.5 });
  chip(g, 'THE LINE THAT GETS YOU HIRED', CX, 300, RED);
  if (t < C.job - 0.3) headline(g, ['Status *30* = ready.', 'Not sent.'], CX, 410, 76, seg(t, C.thirty - 0.2, C.thirty + 0.6));
  else headline(g, ['A *background* *job*', 'collects it.'], CX, 410, 76, seg(t, C.job - 0.3, C.job + 0.6));
}
function shotRecap(g, t) {   // pull back over the whole route; each stop lights as it is named
  const cam = camAt([[C.s10, { x: 0, y: 120, dolly: 0.4 }], [C.s10 + 1.6, { x: 0, y: 80, dolly: 0.02 }, 'o'], [C.end, { x: 0, y: 60, dolly: -0.04 }]], t);
  wallpaper(g, cam, t); keyLight(g);
  const P = [[-300, -200, 'Order', 'ME21N'], [230, -50, 'Output', 'NAST'], [-250, 110, 'Partner', 'WE20'], [250, 270, 'Segments', 'IDoc'], [-60, 430, 'Send', '03']];
  layer(g, cam, 1, g2 => { g2.strokeStyle = 'rgba(201,162,91,0.6)'; g2.lineWidth = 8; g2.setLineDash([24, 18]); g2.beginPath(); P.forEach(([x, y], i) => i ? g2.lineTo(x, y) : g2.moveTo(x, y)); g2.stroke(); g2.setLineDash([]);
    P.forEach(([x, y, n, code], i) => { const on = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.25); g2.save(); g2.translate(x, y); g2.scale(1 + 0.15 * Math.sin(on * Math.PI), 1 + 0.15 * Math.sin(on * Math.PI)); lift(g2, 14);
      g2.fillStyle = on > 0 ? (i === 4 ? GRN : BRASS) : CREAM; g2.beginPath(); g2.arc(0, 0, 78, 0, TAU); g2.fill(); flat(g2); txt(g2, n, 0, -8, 30, { color: INK, align: 'center', wt: 900 }); txt(g2, code, 0, 26, 24, { color: '#3B4456', align: 'center', fam: 'JBMono', wt: 800 }); g2.restore(); }); });
  headline(g, ['An *outbound* *IDoc*', 'in 5 stops'], CX, 330, 80, seg(t, C.s10 + 0.2, C.s10 + 1.4));
  const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; chip(g, 'Which status means sent? Comment it', CX, 1440, RED, 38); g.restore(); }
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const shots = [[0, shotHook], [C.s2, shotWhat], [C.s3, shotWhy], [C.s4, shotDesk], [C.s6, shotSorter], [C.s9, shotBox], [C.s10, shotRecap]];
  let i = 0; while (i < shots.length - 1 && t >= shots[i + 1][0]) i++;
  shots[i][1](g, t);
  const tt = t - shots[i][0];   // transitions: hook→what match cut (same letter) · what→why flash · why→desk whip · desk→sorter whip down · sorter→box iris through the slot · box→recap pull-back
  if (i === 2 && tt < 0.25) TR.flash(g, tt / 0.25);
  if ((i === 3 || i === 4) && tt < 0.3) TR.whip(g, tt / 0.3, i === 3 ? 1 : -1);
  if (i === 4 && shots[5][0] - t < 0.45) { const k = 1 - (shots[5][0] - t) / 0.45; TR.iris(g, k, CX, 600, g2 => shotBox(g2, shots[5][0])); }
  vignette(g, 0.5); grain(g, t, 0.07); g.restore();
}
globalThis.FILM = { draw };

// ───────── slide scenes: cue times only (all plans run in init, before the first frame) ─────────
const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.most = K(s, 'most', 0.35); C.sends = K(s, 'sends', 0.6, C.most); C.wrongW = Math.max(C.sends + 0.6, K(s, 'wrong', 0.9, C.sends)); return [['pop', s.t0 + 0.05], ['whoosh', C.sends], ['land', C.wrongW]]; }),
  what: S(2, s => { C.letter = K(s, 'letter', 0.3); C.outW = K(s, 'outbound', 0.6, C.letter); C.inW = K(s, 'inbound', 0.85, C.outW); return [['pop', C.letter], ['whoosh', C.outW], ['tick', C.inW]]; }),
  why: S(3, s => { C.idocW = K(s, 'idoc', 0.45); C.formatW = K(s, 'format', 0.6, C.idocW); C.auto = K(s, 'automatically', 0.85, C.formatW); return [['pop', C.idocW], ['tick', C.formatW], ['ping', C.auto]]; }),
  s1: S(4, s => { C.saves = K(s, 'saves', 0.2); C.edi = K(s, 'computer', 0.7, C.saves); return [['key', C.saves + 0.3], ['key', C.saves + 0.9], ['pop', C.edi]]; }),
  s2: S(5, s => { C.stampT = Math.max(s.t0 + 0.6, K(s, 'stamp', 0.55) - 0.4); return [['whoosh', s.t0], ['land', C.stampT + 0.45]]; }),
  s3: S(6, s => { C.who = K(s, 'who', 0.35); C.portW = K(s, 'port', 0.95, C.who); return [['whoosh', s.t0], ['pop', C.who], ['ping', C.portW]]; }),
  s4: S(7, s => { C.headerW = K(s, 'header', 0.6); C.vendorW = K(s, 'vendor', 0.75, C.headerW); C.itemW = K(s, 'item', 0.9, C.vendorW); return [['whoosh', s.t0], ['tick', C.headerW], ['tick', C.vendorW], ['tick', C.itemW], ['land', C.itemW + 1.0]]; }),
  s5: S(8, s => { C.handW = K(s, 'drops', 0.3); C.statusW = K(s, 'status', 0.7, C.handW); return [['whoosh', s.t0], ['ping', C.handW + 0.5], ['pop', C.statusW]]; }),
  tip: S(9, s => { C.thirty = K(s, 'thirty', 0.3); C.job = K(s, 'background', 0.85, C.thirty); return [['crt', s.t0], ['tick', C.job - 0.4], ['whoosh', C.job + 0.3], ['ping', C.job + 0.6]]; }),
  recap: S(10, s => { C.rc = seqCues(s, ['order', 'output', 'partner', 'segments', 'send'], 0.05, 0.5); C.ask = K(s, 'which', 0.7, C.rc[4]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
