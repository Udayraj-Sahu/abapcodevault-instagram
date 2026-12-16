// Interview: explain the RFC types (cinematic engine, 16 Dec 2026)
// CREATIVE DIRECTION: "The railway between two systems". Station A = your system, station B = the other system, a track
// between them (the SM59 destination). sRFC: you send the train and wait on the platform for it to come back. aRFC: you
// send it and walk away. tRFC: a registered parcel that leaves at COMMIT WORK and arrives exactly once, even after the
// line was down, but parcels can arrive out of order. Break: price parcels 1 (Rs 100) and 2 (Rs 120) arrive 2-then-1 and the
// order ends at Rs 100. qRFC: numbered queue, exactly once AND in order. Experienced layer: bgRFC is the recommended
// successor of tRFC/qRFC; stuck tRFCs are in SM58 (queues: SMQ1 / SMQ2).
// Art: Indian railway platform at dusk, maroon and cream coaches, signal green, warm sodium lamps, slate track.
// Motion: headlines ROLL IN AS COACHES and couple with a clunk; the fresher's "sync and async" coach UNCOUPLES and rolls
// away; trains SLIDE in; emphasis = a SIGNAL LAMP turns red to green; labels = COACH DESTINATION BOARDS; numbers = numbered
// parcels 1 and 2 arriving out of order, then in order.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const SKY1 = '#2A1F3D', SKY2 = '#C0634A', MAROON = '#7A1F2B', CREAM = '#F3E6C8', SIGG = '#2FD07A', SIGR = '#FF4B3E', SLATE = '#3A3F47', INK = '#1A1C20', LAMP = '#FFC56B';
const C = {}, TAU = Math.PI * 2;
const RY = 330, PA = -900, PB = 900;   // rail y, station A x, station B x
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'rf1';

function dusk(g, cam) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, SKY1); gr.addColorStop(0.55, SKY2); gr.addColorStop(1, '#3A2A2A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.6, g2 => { g2.fillStyle = 'rgba(30,20,35,0.75)'; for (let i = -12; i < 12; i++) { const h = 140 + (i * 83 % 260); g2.fillRect(i * 260, RY - 160 - h, 180, h + 40); }
    g2.fillStyle = 'rgba(255,214,140,0.8)'; g2.beginPath(); g2.arc(400, -700, 90, 0, TAU); g2.fill(); }, { dof: 0.35 }); }
function track(g) { g.fillStyle = '#2B2A2E'; g.fillRect(-3400, RY + 30, 6800, 1400); g.fillStyle = '#4A3B33'; for (let x = -3400; x < 3400; x += 70) g.fillRect(x, RY + 34, 40, 40);
  g.fillStyle = '#B9BDC4'; g.fillRect(-3400, RY + 30, 6800, 8); g.fillRect(-3400, RY + 66, 6800, 8); }
function station(g, x, name, sub) { lift(g, 18); g.fillStyle = '#5A4636'; g.fillRect(x - 330, RY - 340, 660, 30); g.fillStyle = CREAM; g.fillRect(x - 300, RY - 310, 600, 240); flat(g);
  g.fillStyle = MAROON; for (let i = 0; i < 4; i++) { rr(g, x - 260 + i * 140, RY - 270, 90, 130, { upperLeft: 45, upperRight: 45 }); g.fill(); }
  g.fillStyle = '#C9B48A'; g.fillRect(x - 340, RY - 70, 680, 100); g.fillStyle = '#E7D3A6'; g.fillRect(x - 340, RY - 70, 680, 10);
  g.fillStyle = '#F7E04A'; rr(g, x - 190, RY - 440, 380, 90, 10); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; rr(g, x - 180, RY - 430, 360, 70, 8); g.stroke();
  txt(g, name, x, RY - 405, 34, { color: INK, align: 'center', wt: 900 }); txt(g, sub, x, RY - 373, 18, { color: INK, align: 'center', wt: 800, ls: 2 });
  g.strokeStyle = '#6B5A48'; g.lineWidth = 8; [x - 280, x + 280].forEach(px => { g.beginPath(); g.moveTo(px, RY - 350); g.lineTo(px, RY - 440); g.stroke(); }); }
function lampPost(g, x) { g.fillStyle = '#2A2A2E'; g.fillRect(x - 6, RY - 400, 12, 400); g.fillStyle = LAMP; g.beginPath(); g.arc(x, RY - 410, 16, 0, TAU); g.fill();
  const gr = g.createRadialGradient(x, RY - 410, 0, x, RY - 410, 200); gr.addColorStop(0, 'rgba(255,197,107,0.35)'); gr.addColorStop(1, 'rgba(255,197,107,0)'); g.fillStyle = gr; g.fillRect(x - 200, RY - 610, 400, 400); }
function signal(g, x, green) { g.fillStyle = '#222'; g.fillRect(x - 6, RY - 260, 12, 260); rr(g, x - 30, RY - 360, 60, 110, 12); g.fill();
  g.fillStyle = green ? '#173B27' : SIGR; g.beginPath(); g.arc(x, RY - 330, 16, 0, TAU); g.fill(); g.fillStyle = green ? SIGG : '#3A1B19'; g.beginPath(); g.arc(x, RY - 282, 16, 0, TAU); g.fill(); }
function train(g, x, dir, coaches, col = MAROON) {   // engine + coaches; coaches = [{label, num, col}]
  g.save(); g.translate(x, RY + 30); g.scale(dir, 1); lift(g, 14, 0.4); g.fillStyle = '#2E4A3A'; rr(g, -160, -150, 220, 130, 18); g.fill(); g.fillStyle = '#1E3329'; g.fillRect(-160, -40, 220, 20); flat(g);
  g.fillStyle = LAMP; g.beginPath(); g.arc(50, -110, 12, 0, TAU); g.fill();
  coaches.forEach((c, i) => { const cx = -180 - (i + 1) * 230; lift(g, 12, 0.35); g.fillStyle = c.col || col; rr(g, cx, -140, 210, 120, 12); g.fill(); flat(g); g.fillStyle = CREAM; g.fillRect(cx, -88, 210, 10);
    for (let w = 0; w < 3; w++) { g.fillStyle = 'rgba(255,230,180,0.55)'; g.fillRect(cx + 20 + w * 62, -126, 42, 30); }
    g.save(); g.translate(cx + 105, -50); g.scale(dir, 1); if (c.num) { g.fillStyle = CREAM; rr(g, -34, -26, 68, 52, 10); g.fill(); txt(g, c.num, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); } if (c.label) txt(g, c.label, 0, 46, 20, { color: CREAM, align: 'center', wt: 900 }); g.restore(); });
  g.fillStyle = '#111'; [-140, 20].forEach(wx => { g.beginPath(); g.arc(wx, -16, 18, 0, TAU); g.fill(); }); g.restore(); }
// ───────── screen kit ─────────
function coachHead(g, lines, y0, px, k, hot = []) {   // each line rolls in from the right as a coach and couples with a clunk
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; lines.forEach((l, i) => { const p = clamp(k * lines.length * 1.15 - i); if (p <= 0) return; const w = g.measureText(l).width + 80, h = px * 1.45, y = y0 + i * (h + 16);
    const e = eo(p), bump = p > 0.85 ? Math.sin((p - 0.85) / 0.15 * Math.PI) * 10 : 0, x = lerp(W + w / 2, CX, e) - bump;
    g.save(); g.translate(x, y + h / 2); lift(g, 18, 0.5); g.fillStyle = CREAM; rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); flat(g); g.fillStyle = MAROON; g.fillRect(-w / 2, h / 2 - 16, w, 10); g.fillRect(-w / 2, -h / 2 + 6, w, 6);
    g.fillStyle = '#111'; [-w / 2 + 40, w / 2 - 40].forEach(wx => { g.beginPath(); g.arc(wx, h / 2 + 4, 12, 0, TAU); g.fill(); }); g.fillStyle = '#8A8F98'; g.fillRect(w / 2, -6, 26, 12);
    let xx = -g.measureText(l).width / 2; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, -2, px, { color: on ? '#C2402C' : INK, wt: 900 }); xx += g.measureText(wd + ' ').width; }); g.restore(); });
  g.restore(); }
function board(g, x, y, plain, term, a, stripe = MAROON) {   // coach destination board
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const e = eo(clamp(a * 1.3)); g.translate(x + (1 - e) * 120, y); g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 80;
  lift(g, 14, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 12); g.fill(); flat(g); g.fillStyle = stripe; g.fillRect(-w / 2, -60, 18, 120); g.fillRect(w / 2 - 18, -60, 18, 120);
  txt(g, plain, 0, -14, 36, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 32, 26, { color: stripe, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function sigLamp(g, x, y, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#16181C'; rr(g, x - 34, y - 70, 68, 140, 16); g.fill(); const gr = a > 0.5;
  g.fillStyle = gr ? '#3A1B19' : SIGR; g.beginPath(); g.arc(x, y - 32, 20, 0, TAU); g.fill(); g.fillStyle = gr ? SIGG : '#173B27'; g.beginPath(); g.arc(x, y + 32, 20, 0, TAU); g.fill();
  if (gr) { const r = g.createRadialGradient(x, y + 32, 0, x, y + 32, 90); r.addColorStop(0, 'rgba(47,208,122,0.45)'); r.addColorStop(1, 'rgba(47,208,122,0)'); g.fillStyle = r; g.fillRect(x - 90, y - 58, 180, 180); } g.restore(); }
function bubble(g, x, y, s, a, w = 640, tailRight = false) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -60, w, 120, 26); g.fill(); g.beginPath(); const tx = tailRight ? w / 2 - 70 : -w / 2 + 70; g.moveTo(tx - 30, 56); g.lineTo(tx, 112); g.lineTo(tx + 40, 56); g.fill(); flat(g);
  txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function priceCard(g, x, y, text, ok, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 14, 0.4); g.fillStyle = ok ? '#1E3B2C' : '#3B1E1E'; rr(g, x - 300, y - 60, 600, 120, 18); g.fill(); flat(g);
  txt(g, text, x, y + 4, 40, { color: ok ? SIGG : SIGR, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: PA + 200, y: 120, dolly: 0.05 }], [C.s2 - 0.2, { x: PA + 220, y: 120, dolly: 0.09 }, 'lin'],
    [C.s2 + 0.8, { x: PA + 160, y: 140, dolly: 0.16 }, 'io'], [C.s3 - 0.2, { x: PA + 180, y: 140, dolly: 0.18 }, 'lin'],
    [C.s3 + 1.2, { x: 0, y: -90, dolly: -0.45 }, 'io'], [C.s4 - 0.2, { x: 0, y: -90, dolly: -0.43 }, 'lin'],
    [C.s4 + 0.8, { x: -260, y: -40, dolly: -0.28, rot: 0.008 }, 'io'], [C.s5 - 0.2, { x: 260, y: -40, dolly: -0.28, rot: -0.006 }, 'lin'],
    [C.s5 + 1.0, { x: 100, y: -60, dolly: -0.32 }, 'io'], [C.s6 - 0.2, { x: 160, y: -60, dolly: -0.32 }, 'lin'],
    [C.s6 + 1.0, { x: PB - 260, y: -20, dolly: -0.14, rot: 0.01 }, 'io'], [C.s7 - 0.2, { x: PB - 280, y: -20, dolly: -0.12 }, 'lin'],
    [C.s7 + 1.0, { x: 0, y: -120, dolly: -0.3 }, 'io'], [C.s8 - 0.2, { x: 0, y: -120, dolly: -0.3 }, 'lin'],
    [C.s8 + 1.6, { x: 0, y: -60, dolly: -0.5 }, 'o'], [C.end, { x: 0, y: -60, dolly: -0.52 }]];
  const cam = camAt(keys, t), sd = SEED();
  dusk(g, cam); keyLight(g, { x: 600, y: 300, r: 1500, warm: 'rgba(255,197,107,0.14)' });
  layer(g, cam, 1, g2 => { track(g2); station(g2, PA, 'SYSTEM A', 'YOUR PROGRAM'); station(g2, PB, 'SYSTEM B', 'REMOTE FUNCTION'); lampPost(g2, -300); lampPost(g2, 300);
    signal(g2, 0, t > C.s7 || (t > C.tW && t < C.s6) ? true : t > C.downW && t < C.tW ? false : true);
    // sRFC: train out and back while the person waits; aRFC: train out, person walks away
    if (t > C.s4 && t < C.s5) { const ks = seg(t, C.syncW - 0.2, C.syncW + 2.0), ka = seg(t, C.asyncW, C.asyncW + 1.8);
      if (ka <= 0) { const out = ks < 0.5, u = eio(out ? ks * 2 : (ks - 0.5) * 2); train(g2, out ? lerp(PA + 200, PB - 100, u) : lerp(PB - 100, PA + 300, u), out ? 1 : -1, [{ label: 'CALL', col: MAROON }]); }
      else train(g2, lerp(PA + 200, PB - 100, eio(ka)), 1, [{ label: 'CALL', col: MAROON }]);
      actor(g2, PA + 20 + (ka > 0 ? eio(ka) * -500 : 0), RY - 70, 1.0, t, 'staff', sd + 'u', { pose: ka > 0 ? 'wave' : 'stand', mood: ka > 0 ? 'happy' : 'think' }); }
    // tRFC: parcel train held at the red signal, then delivered once
    if (t > C.s5 && t < C.s6) { const k = seg(t, C.tW, C.tW + 1.8); train(g2, t < C.tW ? -120 : lerp(-120, PB - 100, eio(k)), 1, [{ num: '₹', label: 'PARCEL', col: '#6A4A2B' }]); }
    // break + qRFC: parcels 2 then 1 (wrong), then the queue 1, 2 (right)
    if (t > C.s6 && t < C.s7) { const wrong = t < C.qW, k = wrong ? seg(t, C.s6 + 0.2, C.s6 + 2.2) : seg(t, C.qW, C.qW + 2.0);
      train(g2, lerp(PA + 200, PB - 60, eio(k)), 1, wrong ? [{ num: '1', label: '₹100', col: '#6A4A2B' }, { num: '2', label: '₹120', col: '#6A4A2B' }].reverse() : [{ num: '2', label: '₹120', col: '#2E5C46' }, { num: '1', label: '₹100', col: '#2E5C46' }]); }
    // interview on the platform
    if (t < C.s3 + 0.3) { actor(g2, PA - 120, RY - 70, 1.15, t, 'boss', sd + 'i', { pose: 'cross', mood: t > C.twoW ? 'smug' : 'neutral' }); actor(g2, PA + 230, RY - 70, 1.1, t, 'intern', sd + 'f', { pose: t > C.twoW ? 'facepalm' : 'shrug', mood: t > C.twoW ? 'sweat' : 'think' }); }
    // the fresher's 'sync and async' coach uncouples and rolls away
    if (t > C.fresW - 0.3 && t < C.s3 + 1.5) { const r = eio(seg(t, C.twoW, C.twoW + 1.6)); g2.save(); g2.globalAlpha = 1 - seg(r, 0.8, 1); train(g2, PA + 520 + r * 1400, 1, [], '#4A4F58'); g2.restore();
      g2.save(); g2.translate(PA + 360 + r * 1500, RY - 140); g2.rotate(r * 0.05); lift(g2, 12, 0.4); g2.fillStyle = '#4A4F58'; rr(g2, -170, -70, 340, 130, 14); g2.fill(); flat(g2); txt(g2, 'sync + async', 0, 0, 34, { color: CREAM, align: 'center', wt: 900 }); g2.restore(); }
  });
  // screen layer
  if (t < C.s2) { coachHead(g, ['Interviewer asks:', 'explain the RFC types'], 300, 56, Math.max(0.75, seg(t, 0, 0.5)), ['rfc']);
    bubble(g, CX + 120, 1000, 'Sync... and async?', seg(t, C.fresW - 0.1, C.fresW + 0.3), 520); }
  else if (t < C.s3) { coachHead(g, ["That's two", 'of five'], 300, 64, seg(t, C.s2, C.s2 + 0.9), ['five']);
    bubble(g, CX - 80, 1000, "That's two of five.", seg(t, C.twoW - 0.1, C.twoW + 0.3), 520, true); }
  else if (t < C.s4) { coachHead(g, ['RFC = Remote', 'Function Call'], 300, 64, seg(t, C.s3, C.s3 + 0.9), ['remote', 'function', 'call']);
    board(g, CX, 640, 'Call a function in another system', 'RFC', seg(t, C.anoW - 0.1, C.anoW + 0.5));
    board(g, CX, 1250, 'Through a destination', 'SM59', seg(t, C.destW - 0.1, C.destW + 0.5), '#2E5C46'); }
  else if (t < C.s5) { coachHead(g, ['1 sRFC: you wait', '2 aRFC: you move on'], 300, 54, seg(t, C.s4, C.s4 + 1.4), ['wait', 'move']);
    board(g, CX, 640, 'Waits for the answer', "sRFC · CALL ... DESTINATION", seg(t, C.syncW - 0.1, C.syncW + 0.5));
    board(g, CX, 1240, 'Sends and moves on', 'aRFC · STARTING NEW TASK', seg(t, C.asyncW - 0.1, C.asyncW + 0.5), '#2E5C46'); }
  else if (t < C.s6) { coachHead(g, ['3 tRFC:', 'exactly once'], 300, 64, seg(t, C.s5, C.s5 + 0.9), ['once']);
    board(g, CX, 640, 'Leaves at COMMIT WORK', 'IN BACKGROUND TASK', seg(t, C.commitW - 0.1, C.commitW + 0.5));
    sigLamp(g, 900, 1180, seg(t, C.downW - 0.1, C.tW + 0.6) > 0 ? (t < C.tW ? 0.3 : 1) : 0);
    board(g, CX - 60, 1250, 'Arrives once, even after a breakdown', 'but not in order', seg(t, C.tW, C.tW + 0.5), '#6A4A2B'); }
  else if (t < C.s7) { coachHead(g, t < C.qW ? ['Out of order:', 'wrong price'] : ['4 qRFC: once', 'AND in order'], 300, 60, t < C.qW ? seg(t, C.s6, C.s6 + 0.9) : seg(t, C.qW - 0.2, C.qW + 0.7), ['wrong', 'order']);
    priceCard(g, CX, 700, t < C.qW ? 'Order price: ₹100 ✗' : 'Order price: ₹120 ✓', t < C.qW ? seg(t, C.endW - 0.1, C.endW + 0.3) : seg(t, C.qW + 1.6, C.qW + 2.0), t >= C.qW);
    board(g, CX, 1250, 'Queued: once and in order', 'qRFC · SMQ1 / SMQ2', seg(t, C.qW + 0.4, C.qW + 0.9), '#2E5C46'); }
  else if (t < C.s8) { coachHead(g, ['5 bgRFC:', 'the modern way'], 300, 64, seg(t, C.s7, C.s7 + 0.9), ['bgrfc']);
    board(g, CX, 660, 'Recommended successor of tRFC / qRFC', 'bgRFC · background RFC', seg(t, C.bgW - 0.1, C.bgW + 0.5));
    sigLamp(g, CX, 960, seg(t, C.bgW + 0.2, C.bgW + 0.8));
    board(g, CX, 1250, 'Stuck tRFC calls', 'SM58', seg(t, C.stuckW - 0.1, C.stuckW + 0.5), SIGR); }
  else { coachHead(g, ['Five RFC types'], 300, 64, seg(t, C.s8, C.s8 + 0.8), ['five']);
    [['sRFC waits', '#7A1F2B'], ["aRFC doesn't", '#2E5C46'], ['tRFC: exactly once', '#6A4A2B'], ['qRFC: once, in order', '#2E5C46'], ['bgRFC: the new way', '#7A1F2B']].forEach(([s, c], i) => {
      const k = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.4); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const y = 520 + i * 108; g.fillStyle = c; rr(g, 160, y, 760, 88, 14); g.fill(); txt(g, s, CX, y + 46, 38, { color: CREAM, align: 'center', wt: 900 }); g.restore(); });
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = LAMP; g.font = '800 32px InterTight'; const s = 'Which T-code shows stuck tRFC calls?'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1100, w, 72, 36); g.fill(); txt(g, s, CX, 1137, 32, { color: INK, align: 'center', wt: 800 }); g.restore(); }
    const sp = seg(t, C.sendW - 0.1, C.sendW + 0.4); if (sp > 0) { g.save(); g.globalAlpha = sp; g.fillStyle = MAROON; rr(g, 120, 1200, 840, 64, 32); g.fill(); txt(g, 'Send this to a friend with an interview this week', CX, 1233, 28, { color: CREAM, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.45); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.fresW = K(s, 'sync', 0.6); return [['land', s.t0 + 0.05], ['pop', C.fresW]]; }),
  ask: S(2, s => { C.twoW = K(s, 'two', 0.3); return [['error', C.twoW]]; }),
  name: S(3, s => { C.anoW = K(s, 'another', 0.3); C.destW = Math.max(C.anoW + 1.0, K(s, 'destination', 0.6, C.anoW)); return [['snap', C.anoW], ['snap', C.destW]]; }),
  sa: S(4, s => { C.syncW = K(s, 'synchronous', 0.1); C.asyncW = Math.max(C.syncW + 2.4, K(s, 'asynchronous', 0.55, C.syncW)); return [['tick', C.syncW], ['tick', C.syncW + 1.0], ['tick', C.asyncW]]; }),
  t: S(5, s => { C.commitW = K(s, 'commit', 0.35); C.downW = Math.max(C.commitW + 0.6, K(s, 'down', 0.6, C.commitW)); C.tW = Math.max(C.downW + 0.8, K(s, 'once', 0.55, C.commitW)); return [['tick', C.commitW], ['error', C.downW], ['snap', C.tW]]; }),
  q: S(6, s => { C.endW = K(s, 'wrong', 0.35); C.qW = Math.max(C.endW + 1.0, K(s, 'queued', 0.55, C.endW)); return [['error', C.endW], ['snap', C.qW], ['pop', C.qW + 1.8]]; }),
  bg: S(7, s => { C.bgW = K(s, 'background', 0.3); C.stuckW = Math.max(C.bgW + 1.2, K(s, 'stuck', 0.75, C.bgW)); return [['snap', C.bgW], ['tick', C.stuckW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['waits', 'async', 'arrives', 'order', 'new'], 0.03, 0.5); C.ask = K(s, 'which', 0.6, C.rc[4]); C.sendW = K(s, 'send', 0.85, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.sendW]]; }),
};
