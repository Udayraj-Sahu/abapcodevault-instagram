// SAP Debugging Tricks #13: debug an update function module (cinematic engine, 2 Jan 2027)
// CREATIVE DIRECTION: "The office outbox at 2 AM". CALL FUNCTION ... IN UPDATE TASK = dropping a letter in the outbox
// tray: nothing happens yet. COMMIT WORK = the courier collects it and opens it later IN HIS VAN (a separate update
// work process), not at your desk, so the breakpoint at your desk is never hit. Update debugging = riding along in
// the van: a second debugger opens for the update task.
// One night office + street in plum, the camera DRIFTS sideways and rises: DESK (monitor: breakpoint set, 'saved')
// -> ON-CALL corner (teammate on the phone) -> OUTBOX tray (the registered call) -> VAN at the kerb (update work
// process, second debugger) -> rise to the SM13 'returned letters' shelf -> pull back.
// Motion: headline = a DATE-STAMP ROLLER rolls left to right inking the letters; wrong = the 'just set a breakpoint'
// note gets a pink RETURN TO SENDER stamp and slides back out; entrance = cards are POSTED through a letterbox slit
// and flop flat; emphasis = a pink HIGHLIGHTER pass behind the key word; labels = POSTAGE STAMPS with perforated
// edges; numbers = a franking-machine counter rolls the work process number.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip, bioLine } from './_series.js';
const { cue } = H_;
const PLUM = '#1E0F24', PLUM2 = '#34183D', PINK = '#FF5FA2', PAPER = '#FBF3EA', INK = '#1C1220', GRN = '#3FC47A', RED = '#E5484D', SKY = '#7FB8FF', KRAFT = '#C89A62';
const C = {}, TAU = Math.PI * 2;
const FLOOR = 390, DESK = 0, CALL = -1500, BOX = 1500, VAN = 3000;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'outbox';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

// ───── world ─────
function office(g) {
  g.fillStyle = '#4A2E52'; g.fillRect(-3600, FLOOR, 9200, 24); g.fillStyle = '#241329'; g.fillRect(-3600, FLOOR + 24, 9200, 1500);
  g.fillStyle = 'rgba(255,255,255,0.03)'; for (let x = -3600; x < 5600; x += 360) g.fillRect(x, FLOOR + 24, 180, 1500);
}
function backWall(g, t) {   // night windows with a city
  for (let x = -5400; x < 7600; x += 700) { g.fillStyle = '#160A1A'; g.fillRect(x, -1500, 620, 1300); g.fillStyle = '#0B1630'; g.fillRect(x + 30, -1470, 560, 1240);
    for (let i = 0; i < 9; i++) { const bx = x + 50 + i * 60, bh = 200 + ((i * 131 + x) % 500); g.fillStyle = '#121E3C'; g.fillRect(bx, -230 - bh, 50, bh);
      for (let w = 0; w < bh / 50 - 1; w++) if (((i * 7 + w * 3 + x) % 5) === 0) { g.fillStyle = 'rgba(255,214,120,0.5)'; g.fillRect(bx + 14, -210 - bh + w * 50 + 20, 10, 14); } } }
}
function monitor(g, x, y, t, title, lines, bp, hit, stand = true) {
  g.save(); lift(g, 14, 0.45); g.fillStyle = '#111016'; rr(g, x - 330, y - 230, 660, 440, 16); g.fill(); flat(g); g.fillStyle = '#0F1A2A'; rr(g, x - 305, y - 205, 610, 390, 8); g.fill();
  g.fillStyle = '#2A2F40'; g.fillRect(x - 305, y - 205, 610, 50); txt(g, title, x - 285, y - 180, 24, { color: SKY, wt: 800, fam: 'JBMono' });
  lines.forEach((l, i) => { const yy = y - 110 + i * 52; if (i === bp) { g.fillStyle = hit ? 'rgba(255,214,80,0.3)' : 'rgba(0,0,0,0)'; g.fillRect(x - 305, yy - 24, 610, 48); g.fillStyle = RED; g.beginPath(); g.arc(x - 280, yy, 13, 0, TAU); g.fill(); }
    txt(g, l, x - 255, yy, 26, { color: PAPER, wt: 600, fam: 'JBMono' }); });
  if (stand) { g.fillStyle = '#111016'; g.fillRect(x - 30, y + 210, 60, FLOOR - y - 250); rr(g, x - 140, FLOOR - 50, 280, 30, 8); g.fill(); } g.restore();
}
function desk(g, x) { g.fillStyle = '#6A4A3A'; g.fillRect(x - 480, FLOOR - 60, 960, 40); g.fillStyle = '#4A3228'; g.fillRect(x - 450, FLOOR - 20, 40, 20); g.fillRect(x + 410, FLOOR - 20, 40, 20); }
function toast(g, x, y, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.fillStyle = GRN; rr(g, x - 250, y - 34, 500, 68, 34); g.fill(); txt(g, '✓ Order 4711 saved', x, y + 1, 30, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function outbox(g, x, t) {
  g.save(); lift(g, 14, 0.45); g.fillStyle = '#7A5A9A'; rr(g, x - 300, FLOOR - 340, 600, 280, 14); g.fill(); flat(g); desk(g, x);
  g.fillStyle = '#5E4378'; g.fillRect(x - 280, FLOOR - 200, 560, 140); txt(g, 'OUTBOX', x, FLOOR - 300, 40, { color: PAPER, align: 'center', wt: 900, ls: 6 });
  const k = at(C.dropW, 0.7)(t), gone = at(C.commitW, 0.8)(t);   // letter dropped, later collected
  if (k > 0 && gone < 1) { g.save(); g.translate(x + gone * 700, lerp(-700, FLOOR - 240, eo(k)) - gone * 200); g.rotate(-0.1 + eo(k) * 0.1 + gone * 0.3); lift(g, 8, 0.4); g.fillStyle = PAPER; rr(g, -220, -70, 440, 140, 6); g.fill(); flat(g);
    g.strokeStyle = PINK; g.lineWidth = 3; g.beginPath(); g.moveTo(-220, -70); g.lineTo(0, 10); g.lineTo(220, -70); g.stroke(); txt(g, 'Z_UPDATE_ORDER', 0, 40, 26, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
  g.restore();
}
function van(g, x, t) {
  g.save(); g.fillStyle = '#2A1B30'; g.fillRect(x - 900, FLOOR - 10, 1800, 30);   // kerb
  lift(g, 20, 0.5); g.fillStyle = '#E9E2EE'; rr(g, x - 520, FLOOR - 470, 820, 400, 30); g.fill(); g.fillStyle = '#D8CFE0'; rr(g, x + 280, FLOOR - 330, 260, 260, 30); g.fill(); flat(g);
  g.fillStyle = '#7FB8FF'; rr(g, x + 340, FLOOR - 300, 160, 110, 14); g.fill(); g.fillStyle = PINK; g.fillRect(x - 520, FLOOR - 250, 820, 30);
  txt(g, 'UPDATE TASK', x - 110, FLOOR - 380, 50, { color: INK, align: 'center', wt: 900, ls: 3 }); txt(g, 'its own work process · UPD', x - 110, FLOOR - 310, 28, { color: '#6A3A70', align: 'center', wt: 800, fam: 'JBMono' });
  [x - 350, x + 360].forEach(wx => { g.fillStyle = '#121016'; g.beginPath(); g.arc(wx, FLOOR - 60, 70, 0, TAU); g.fill(); g.fillStyle = '#6A6470'; g.beginPath(); g.arc(wx, FLOOR - 60, 28, 0, TAU); g.fill(); });
  g.restore();
}
function sm13Shelf(g, x, t) {
  g.fillStyle = '#4A3228'; g.fillRect(x - 520, -880, 1040, 28);
  for (let i = 0; i < 3; i++) { const k = at(C.errW + i * 0.35, 0.5)(t), bx = x - 330 + i * 330; g.save(); g.translate(bx, -880); g.scale(1, Math.max(0.01, eo(k)));
    lift(g, 10, 0.4); g.fillStyle = KRAFT; rr(g, -140, -240, 280, 240, 10); g.fill(); flat(g); g.fillStyle = PAPER; rr(g, -110, -200, 220, 80, 6); g.fill();
    txt(g, 'SM13', 0, -160, 32, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.save(); g.translate(0, -70); g.rotate(-0.12); g.strokeStyle = RED; g.lineWidth = 5; rr(g, -80, -30, 160, 60, 6); g.stroke();
    txt(g, 'ERR', 0, 2, 40, { color: RED, align: 'center', wt: 900 }); g.restore(); g.restore(); }
}

// ───── screen space ─────
function roller(g, lines, y0, size, t, t0, hot = []) {   // date-stamp roller inks the letters left to right
  const lh = size * 1.26;
  lines.forEach((l, i) => { const y = y0 + i * lh; g.save(); g.font = `900 ${size}px InterTight`; const w = g.measureText(l).width, x0 = CX - w / 2;
    const k = eio(clamp((t - t0 - i * 0.3) / 0.6)); if (k <= 0) { g.restore(); return; }
    g.fillStyle = 'rgba(30,15,36,0.85)'; rr(g, x0 - 22, y - lh / 2 + 6, w + 44, lh - 12, 10); g.fill();
    g.save(); g.beginPath(); g.rect(x0 - 10, y - lh, (w + 20) * k, lh * 2); g.clip(); let x = x0;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()), ww = g.measureText(wd).width;
      if (on) { g.fillStyle = 'rgba(255,95,162,0.55)'; g.fillRect(x - 6, y - size * 0.18, ww + 12, size * 0.5); }   // highlighter pass
      txt(g, wd, x, y, size, { color: PAPER, wt: 900 }); x += g.measureText(wd + ' ').width; });
    g.restore();
    if (k < 1) { const rx = x0 - 10 + (w + 20) * k; g.fillStyle = '#2B2230'; rr(g, rx - 16, y - lh / 2, 32, lh, 12); g.fill(); g.fillStyle = PINK; g.fillRect(rx - 4, y - lh / 2 + 6, 8, lh - 12);
      g.fillStyle = '#5A4A60'; g.fillRect(rx - 4, y - lh / 2 - 60, 8, 60); }
    g.restore(); });
}
function stampLabel(g, x, y, plain, term, a) {   // postage stamp with perforated edges
  if (a <= 0) return; g.save(); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 100, h = 150; const k = eo(clamp(a * 1.5));
  g.globalAlpha = clamp(a * 3); g.translate(x, y + (1 - k) * -40); g.rotate((1 - k) * 0.2 - 0.015);
  lift(g, 10, 0.4); g.fillStyle = PAPER; g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.fill(); flat(g);
  g.fillStyle = PLUM2; for (let px = -w / 2; px <= w / 2; px += 22) { g.beginPath(); g.arc(px, -h / 2, 6, 0, TAU); g.fill(); g.beginPath(); g.arc(px, h / 2, 6, 0, TAU); g.fill(); }
  for (let py = -h / 2; py <= h / 2; py += 22) { g.beginPath(); g.arc(-w / 2, py, 6, 0, TAU); g.fill(); g.beginPath(); g.arc(w / 2, py, 6, 0, TAU); g.fill(); }
  g.strokeStyle = PINK; g.lineWidth = 3; g.strokeRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32);
  txt(g, plain, 0, -14, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 36, 24, { color: '#A0205A', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function bigLine(g, s, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(30,15,36,0.94)'; rr(g, 50, 770, 980, 350, 22); g.fill(); g.strokeStyle = PINK; g.lineWidth = 5; g.stroke();
  s.split(' | ').forEach((l, i) => txt(g, l, CX, 880 + i * 135, i ? 100 : 108, { color: i ? PINK : PAPER, align: 'center', wt: 900 }));
  const k = seg(t, 0.3, 1.0); if (k > 0) { g.fillStyle = 'rgba(255,95,162,0.35)'; g.fillRect(170, 1040, 740 * eo(k), 18); } g.restore();
}
function returnNote(g, t) {   // wrong answer: RETURN TO SENDER stamp, note slides back out
  const a = at(C.s4 + 0.2, 0.4)(t); if (a <= 0) return; const st = at(C.retW, 0.25)(t), out = eio(seg(t, C.retW + 0.9, C.retW + 1.6)); if (out >= 1) return;
  g.save(); g.globalAlpha = clamp(a * 2); g.translate(CX - out * 1200, 1170); g.rotate(-0.03);
  lift(g, 10, 0.4); g.fillStyle = '#FFF0C2'; rr(g, -380, -90, 760, 180, 8); g.fill(); flat(g);
  txt(g, 'MOST PEOPLE', 0, -40, 24, { color: '#7A5A10', align: 'center', wt: 900, ls: 3 }); txt(g, 'just set a breakpoint', 0, 24, 46, { color: INK, align: 'center', wt: 900 });
  if (st > 0) { g.save(); g.globalAlpha = clamp(st * 2); const s = lerp(1.8, 1, eo(st)); g.rotate(-0.16); g.scale(s, s); g.strokeStyle = PINK; g.lineWidth = 7; rr(g, -300, -55, 600, 110, 12); g.stroke();
    txt(g, 'RETURN TO SENDER', 0, 2, 52, { color: PINK, align: 'center', wt: 900, ls: 2 }); g.restore(); }
  g.restore();
}
function posted(g, x, y, w, h, k, col, fn) {   // posted through a letterbox slit, flops flat
  if (k <= 0) return; g.save(); const kk = eo(k); g.translate(x + w / 2, y + h / 2 - (1 - kk) * 120); g.rotate((1 - kk) * 0.35); g.scale(1, lerp(0.15, 1, kk)); g.translate(-w / 2, -h / 2);
  g.globalAlpha = clamp(k * 2); lift(g, 14, 0.45); g.fillStyle = 'rgba(30,15,36,0.95)'; rr(g, 0, 0, w, h, 14); g.fill(); flat(g); g.strokeStyle = col; g.lineWidth = 5; rr(g, 0, 0, w, h, 14); g.stroke(); fn(); g.restore();
}
function franking(g, x, y, s, label, a) {
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#140A18'; rr(g, x - 280, y - 60, 560, 120, 12); g.fill(); g.strokeStyle = PINK; g.lineWidth = 4; g.stroke();
  txt(g, s, x - 250, y + 2, 44, { color: PINK, wt: 900, fam: 'JBMono' }); txt(g, label, x + 250, y + 2, 28, { color: PAPER, align: 'right', wt: 800 }); g.restore();
}
function steps(g, t) {
  const items = [['1', 'Breakpoint in the function module', C.st1W], ['2', 'Before save: tick Update Debugging', C.st2W], ['3', 'Step past COMMIT WORK', C.st3W]];
  items.forEach(([n, l, w], i) => { const k = at(w, 0.5)(t); const y = 560 + i * 170;
    posted(g, 60, y, 960, 140, k, PINK, () => { g.fillStyle = PINK; g.beginPath(); g.arc(70, 70, 42, 0, TAU); g.fill(); txt(g, n, 70, 72, 48, { color: INK, align: 'center', wt: 900 }); txt(g, l, 135, 70, 38, { color: PAPER, wt: 900 }); }); });
  const k = at(C.trapW, 0.5)(t); posted(g, 60, 1090, 960, 150, k, RED, () => { txt(g, 'TRAP', 40, 50, 26, { color: RED, wt: 900, ls: 3 }); txt(g, 'no COMMIT WORK = it never runs at all', 40, 104, 36, { color: PAPER, wt: 900 }); });
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = PINK; rr(g, 50, 540, 980, 780, 22); g.fill(); flat(g); g.fillStyle = PLUM; rr(g, 64, 554, 952, 752, 16); g.fill();
  txt(g, 'SENIOR BONUS', CX, 605, 30, { color: PINK, align: 'center', wt: 900, ls: 4 }); txt(g, 'Where failed updates wait', CX, 670, 50, { color: PAPER, align: 'center', wt: 900 });
  [['SM13', 'status ERR · the dump in ST22', C.smW], ['Express message', '"Update was terminated"', C.exW], ['After the fix', 'repeat the update from SM13', C.rpW]].forEach(([a, b, w], i) => {
    const kk = at(w, 0.45)(t); if (kk <= 0) return; const y = 780 + i * 160; g.save(); g.globalAlpha = clamp(kk * 2); g.translate(0, (1 - eo(kk)) * 60);
    g.fillStyle = 'rgba(255,95,162,0.12)'; rr(g, 110, y - 60, 860, 130, 12); g.fill(); txt(g, a, 140, y - 18, 40, { color: PINK, wt: 900, fam: i ? 'InterTight' : 'JBMono' }); txt(g, b, 140, y + 34, 32, { color: PAPER, wt: 800 }); g.restore(); });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: DESK + 160, y: -200, dolly: -0.16, rot: -0.008 }], [C.s2, { x: DESK, y: -240, dolly: -0.3, rot: 0 }, 'o'], [C.s3 - 0.1, { x: DESK + 20, y: -250, dolly: -0.31 }, 'lin'],
    [C.s3 + 1.3, { x: CALL, y: -150, dolly: -0.15, rot: 0.008 }, 'io'], [C.s4 - 0.1, { x: CALL - 30, y: -160, dolly: -0.14 }, 'lin'],
    [C.s4 + 1.5, { x: BOX, y: -300, dolly: -0.24, rot: 0 }, 'io'], [C.s5 - 0.1, { x: BOX + 60, y: -300, dolly: -0.27 }, 'lin'],
    [C.s5 + 1.4, { x: VAN, y: -280, dolly: -0.2, rot: -0.006 }, 'io'], [C.s6 - 0.1, { x: VAN - 40, y: -290, dolly: -0.22 }, 'lin'], [C.s7 - 0.1, { x: VAN, y: -320, dolly: -0.18 }, 'lin'],
    [C.s7 + 1.3, { x: VAN, y: -1100, dolly: -0.35 }, 'io'], [C.s8 - 0.1, { x: VAN + 20, y: -1110, dolly: -0.37 }, 'lin'], [C.end, { x: 900, y: -300, dolly: -1.25 }, 'io']];
  const cam = camAt(keys, t); cam.y += 100;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0E0612'); bg.addColorStop(1, PLUM2); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,190,220,0.1)' });
  layer(g, cam, 2.4, g2 => backWall(g2, t), { dof: 0.4 });
  layer(g, cam, 1, g2 => { office(g2); desk(g2, DESK);
    monitor(g2, DESK, -180, t, 'ZSAVE_ORDER  ·  debugger', ['CALL FUNCTION', "  'Z_UPDATE_ORDER'", '  IN UPDATE TASK ...', 'COMMIT WORK.'], 1, false); toast(g2, DESK, -470, 1);
    actor(g2, CALL - 200, FLOOR - 160, 1.28, t, 'dev', SEED() + 'oc', { pose: t > C.s3 && t < C.s3 + 2.6 ? 'shrug' : 'stand', mood: t < C.s4 ? 'think' : 'shock', look: 1, talk: t > C.s3 && t < C.s3 + 2.2 });
    actor(g2, CALL + 220, FLOOR - 160, 1.3, t, 'boss', SEED() + 'sr', { pose: t > C.s3 + 2.2 && t < C.s4 + 1 ? 'point' : 'cross', mood: 'smug', look: -1, talk: t > C.s3 + 2.2 && t < C.s4 });
    txt(g2, '2:14 AM', CALL, -330, 90, { color: 'rgba(255,95,162,0.75)', align: 'center', wt: 900, fam: 'JBMono' });
    outbox(g2, BOX, t); van(g2, VAN, t);
    if (t > C.udW) monitor(g2, VAN + 20, -560, t, 'Debugger 2 · update task', ["FUNCTION 'Z_UPDATE_ORDER'.", '  UPDATE zorders ...', 'ENDFUNCTION.'], 1, true, false);
    sm13Shelf(g2, VAN, t);
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(0,0,0,0.28)'; for (let x = -3000; x < 6000; x += 1500) { rr(g2, x, -1900, 90, 2700, 24); g2.fill(); } }, { dof: 1 });
  // ───── screen layer ─────
  bigLine(g, 'Breakpoint set. | Never stops.', t);
  if (t < 2.0) {}
  else if (t < C.s3) roller(g, ['Bonus: where failed', 'updates go to wait'], 360, 62, t, Math.max(2.0, C.s2), ['failed']);
  else if (t < C.s4) { roller(g, ["Why doesn't it", 'stop?'], 360, 80, t, C.s3, ['stop']);
    stampLabel(g, CX, 800, 'The courier opens it later', 'not at your desk', at(C.outW)(t)); }
  else if (t < C.s5) { roller(g, ['It runs somewhere', 'else, later'], 360, 72, t, C.s4, ['else']); returnNote(g, t);
    franking(g, CX, 700, 'WP: UPD', 'a separate work process', at(C.updW)(t)); }
  else if (t < C.s6) { roller(g, ['Ride along', 'in the van'], 360, 80, t, C.s5, ['ride']);
    stampLabel(g, CX, 1180, 'Debug the update task too', 'Settings → Update Debugging', at(C.udW)(t)); }
  else if (t < C.s7) { roller(g, ['Three steps'], 380, 84, t, C.s6, ['three']); steps(g, t); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.78 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = PLUM; g.fillRect(0, 560, W, 760); g.restore(); roller(g, ['Breakpoint, update', 'debugging, commit'], 360, 64, t, C.s8, ['update']);
    stampLabel(g, CX, 990, 'Comment PDF', 'all my free SAP PDFs, by DM', at(C.cmW - 0.1)(t));
    bioLine(g, 1105, at(C.cmW + 0.3)(t), { color: 'rgba(255,170,205,0.75)' });
    followChip(g, 1230, 'Trick 13 · follow for trick 14', at(C.flW - 0.1)(t), { bg: PAPER, fg: INK, icon: PINK, px: 32 }); }
  seriesTag(g, 'SAP DEBUGGING TRICKS · #13', { bg: 'rgba(30,15,36,0.88)', fg: PAPER, dot: PINK, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: PINK, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.outW = Math.max(s.t0 + 2.4, K(s, 'courier', 0.6)); return [['pop', s.t0 + 0.1], ['tick', C.outW]]; }),
  break: S(4, s => { C.dropW = s.t0 + 0.5; C.commitW = Math.max(s.t0 + 2.4, K(s, 'commit', 0.45)); C.updW = Math.max(C.commitW + 0.8, K(s, 'separate', 0.6, C.commitW)); C.retW = Math.max(C.updW + 1.0, K(s, 'breakpoint', 0.85, C.updW));
    return [['tick', C.dropW], ['land', C.updW], ['error', C.retW]]; }),
  term: S(5, s => { C.udW = Math.max(s.t0 + 1.6, K(s, 'tick', 0.4)); return [['land', C.udW]]; }),
  fix: S(6, s => { C.st1W = Math.max(s.t0 + 0.8, K(s, 'one', 0.15)); C.st2W = Math.max(C.st1W + 1.5, K(s, 'two', 0.4, C.st1W)); C.st3W = Math.max(C.st2W + 1.5, K(s, 'three', 0.65, C.st2W)); C.trapW = Math.max(C.st3W + 1.5, K(s, 'trap', 0.85, C.st3W));
    return [['tick', C.st1W], ['tick', C.st2W], ['tick', C.st3W], ['error', C.trapW]]; }),
  bonus: S(7, s => { C.smW = Math.max(s.t0 + 1.0, K(s, 'failed', 0.2)); C.errW = C.smW; C.exW = Math.max(C.smW + 1.2, K(s, 'express', 0.5, C.smW)); C.rpW = Math.max(C.exW + 1.2, K(s, 'repeat', 0.8, C.exW)); return [['land', s.t0 + 0.1], ['tick', C.smW], ['tick', C.exW], ['tick', C.rpW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'trick', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
