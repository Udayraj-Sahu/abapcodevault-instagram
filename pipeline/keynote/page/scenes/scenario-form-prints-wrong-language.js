// Real project scenario: one customer's invoice prints in German (cinematic engine + isometric map camera, 27 Dec 2026)
// CREATIVE DIRECTION: "The hotel where the welcome note speaks the guest's language". One mint diamond-pattern hotel
// carpet isometric board on deep burgundy (REEL_ENGINE_RULES 7.13). Stations: reception desk (the junior checks his own
// logon language SY-LANGU = EN), guest register (customer master KNA1-SPRAS = DE), room door with the welcome note (output
// record NAST-SPRAS = DE -> the form), manager's office (SE16N on NAST), the fix desk (correct master, new output).
// Analogy start to end: the welcome note is printed in the guest's language from the register, not the receptionist's.
// One diagram grows on screen: a chain CUSTOMER -> OUTPUT RECORD -> FORM, with the SY-LANGU branch crossed off.
// Motion: headline = each line slides in from the right through a key-card slot and a small light turns green;
// wrong = the junior's 'the form is broken' note is folded into a paper plane that flies out of frame; entrance = furniture
// pops up from the carpet like a pop-up book page; emphasis = a hand-drawn circle around the word; labels = brass
// room-number plaques; numbers = a lift floor indicator. NO glow.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#3A1424', BG2 = '#521E33', MINT = '#4E8C7A', MINT2 = '#3E7363', BRASS = '#C9A45C', CREAM = '#F7F0E3', RED = '#D64535', BLUE = '#2F5D9C', INK = '#22161C', GRN = '#3E9B5F', WOODC = '#8A5A3C';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'hotel';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { desk: [0, 0], register: [800, 0], room: [1600, 0], office: [1600, 800], fix: [800, 800] };
const ORDER = ['desk', 'register', 'room', 'fix', 'office'];
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dx = 0, dy = 210) => { const [x, y] = ST[k], c = isoCam(x + 250, y + 250); return { x: c.x + dx, y: c.y + dy, dolly, rot }; };
const pop = (t, w) => (w == null ? 1 : t < w ? 0 : back(seg(t, w, w + 0.6), 1.4));   // pop-up book

function board(g) {
  isoTile(g, -400, -400, 2900, 2100, MINT, { edge: 'rgba(0,0,0,0.3)' });
  g.fillStyle = MINT2; for (let x = -400; x < 2500; x += 160) for (let y = -400; y < 1700; y += 160) { if (((x + y) / 160) % 2) continue; const a = P2(x + 80, y), b = P2(x + 160, y + 80), c = P2(x + 80, y + 160), d = P2(x, y + 80);
    g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.fill(); }
  g.strokeStyle = BRASS; g.lineWidth = 6; g.setLineDash([]); const run = [[250, 250], [1050, 250], [1850, 250], [1850, 1050], [1050, 1050]];   // brass corridor line
  g.beginPath(); run.forEach(([x, y], i) => { const [px, py] = P2(x, y); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke();
}
function plaque(g, x, y, z, s, a = 1, bg = BRASS, fg = INK) {   // brass room-number plaque
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2.5); g.translate(px, py); g.scale(lerp(0.6, 1, eo(a)), 1);
  g.font = '900 28px JBMono'; const w = g.measureText(s).width + 44; lift(g, 8, 0.35); g.fillStyle = bg; rr(g, -w / 2, -26, w, 52, 6); g.fill(); flat(g);
  g.strokeStyle = 'rgba(80,55,15,0.7)'; g.lineWidth = 2; rr(g, -w / 2 + 5, -21, w - 10, 42, 3); g.stroke(); g.fillStyle = 'rgba(80,55,15,0.8)'; [[-w / 2 + 12, 0], [w / 2 - 12, 0]].forEach(([a2, b]) => { g.beginPath(); g.arc(a2, b, 3, 0, TAU); g.fill(); });
  txt(g, s, 0, 1, 28, { color: fg, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function pad(g, k, a) { const [x, y] = ST[k]; isoTile(g, x + 20, y + 20, 460, 460, '#E7DCC8', { z: 10, edge: 'rgba(60,30,20,0.3)' }); }
const DRAW = {
  desk(g, t) { pad(g, 'desk'); const [x, y] = ST.desk; isoBox(g, x + 80, y + 160, 10, 320, 110, 110, WOODC, { edge: 'rgba(30,10,5,0.4)' }); isoBox(g, x + 70, y + 150, 120, 340, 130, 12, '#3B2A22');
    isoBox(g, x + 300, y + 170, 132, 60, 40, 10, BRASS); plaque(g, x + 240, y + 300, 210, 'SY-LANGU  EN', at(C.langW)(t), CREAM); },
  register(g, t) { pad(g, 'register'); const [x, y] = ST.register, p = pop(t, C.s4 - 0.5); if (p <= 0) return;
    isoBox(g, x + 120, y + 140, 10, 260, 200, 90 * p, '#6B4A3A'); isoBox(g, x + 130, y + 150, 10 + 90 * p, 240, 180, 10, CREAM, { edge: 'rgba(60,30,20,0.4)' });
    for (let i = 0; i < 4; i++) { const [a, b] = P2(x + 150, y + 170 + i * 40, 22 + 90 * p), [c, d] = P2(x + 350, y + 170 + i * 40, 22 + 90 * p); g.strokeStyle = i === 2 ? RED : 'rgba(60,40,30,0.5)'; g.lineWidth = i === 2 ? 5 : 3; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
    plaque(g, x + 250, y + 420, 160, 'KNA1-SPRAS  DE', at(C.sprasW)(t), BRASS); },
  room(g, t) { pad(g, 'room'); const [x, y] = ST.room, p = pop(t, C.s5 - 0.5); if (p <= 0) return;
    isoBox(g, x + 100, y + 100, 10, 40, 300, 260 * p, '#B98C6A', { edge: 'rgba(40,20,10,0.4)' }); isoBox(g, x + 140, y + 180, 10, 10, 140, 220 * p, BLUE);
    isoBox(g, x + 220, y + 200, 10, 200, 160, 50 * p, '#E9E2D4'); isoBox(g, x + 240, y + 220, 60 * p, 90, 80, 6, CREAM);
    plaque(g, x + 250, y + 440, 150, 'NAST-SPRAS  DE', at(C.nastW)(t), BRASS); },
  office(g, t) { pad(g, 'office'); const [x, y] = ST.office, p = pop(t, C.s6 - 0.5); if (p <= 0) return;
    isoBox(g, x + 140, y + 160, 10, 240, 140, 90 * p, '#4A3A44'); isoBox(g, x + 200, y + 190, 100, 120, 20, 80 * p, '#1E2430'); isoBox(g, x + 206, y + 186, 106, 108, 4, 68 * p, '#8FC3E8');
    plaque(g, x + 250, y + 430, 160, 'SE16N  >  NAST', at(C.se16W)(t), CREAM); },
  fix(g, t) { pad(g, 'fix'); const [x, y] = ST.fix, p = pop(t, C.s7 - 0.5); if (p <= 0) return;
    isoBox(g, x + 120, y + 160, 10, 280, 130, 80 * p, '#5D6B52'); isoBox(g, x + 150, y + 180, 90, 120, 90, 8, CREAM);
    const pr = at(C.newW, 1.2)(t); isoBox(g, x + 300, y + 170, 90, 90, 90, 60, '#2E2E34'); if (pr > 0) isoBox(g, x + 312, y + 220 - 60 * pr, 150, 66, 50, 4, CREAM);
    plaque(g, x + 250, y + 430, 150, 'NEW OUTPUT', at(C.newW)(t), GRN, CREAM); },
};

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // slides in from the right through a key-card slot; light turns green
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.2, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 120), bh = lines.length * lh + 46, x0 = CX - bw / 2;
  lift(g, 12, 0.4); g.fillStyle = '#26161D'; rr(g, x0, y0, bw, bh, 12); g.fill(); flat(g); g.strokeStyle = BRASS; g.lineWidth = 4; rr(g, x0 + 8, y0 + 8, bw - 16, bh - 16, 8); g.stroke();
  let allIn = 1;
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + i * 0.3, t0 + i * 0.3 + 0.55)); allIn = Math.min(allIn, k); if (k <= 0) return; const yy = y0 + 23 + lh * (i + 0.5), lw = g.measureText(l).width;
    g.save(); g.beginPath(); g.rect(x0 + 20, yy - lh / 2, bw - 50, lh); g.clip(); let x = CX - lw / 2 + (1 - k) * (bw + 40);
    l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w-]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? BRASS : CREAM, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore(); });
  g.fillStyle = '#111'; rr(g, x0 + bw - 26, y0 + 18, 12, bh - 36, 6); g.fill();   // the slot
  g.fillStyle = allIn >= 1 ? '#5BD38A' : RED; g.beginPath(); g.arc(x0 + bw - 20, y0 + bh - 14, 7, 0, TAU); g.fill();
  g.restore();
}
function circleMark(g, x, y, w, k) { if (k <= 0) return; const e = eo(clamp(k * 1.5)); g.save(); g.strokeStyle = RED; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath();
  g.ellipse(x + w / 2, y, w / 2 + 22, 36, -0.04, -1.2, -1.2 + TAU * 1.05 * e); g.stroke(); g.restore(); }
function card(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 940, px = o.px || 30, lh = 52, h = 92 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(50, 0, eo(clamp(a))));
  lift(g, 14, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, 0, w, h, 10); g.fill(); flat(g);
  g.fillStyle = o.head || BLUE; rr(g, -w / 2, 0, w, 54, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, title, -w / 2 + 26, 28, 24, { color: CREAM, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 88 + i * lh, on = o.lit ? o.lit(i) : 1; let xx = -w / 2 + 32; g.globalAlpha = clamp(a * 2) * (0.2 + 0.8 * clamp(on * 2));
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
      txt(g, tk, xx, yy, px, { color: /^(DE|'DE'|German)/.test(tk) ? RED : /^(EN|'EN')/.test(tk) ? GRN : /^(=|ls_control-langu|nast-spras|sy-langu)/i.test(tk) ? BLUE : INK, fam: 'JBMono', wt: 700 });
      if (hot > 0) circleMark(g, xx, yy, tw, hot); xx += tw; }); });
  g.restore();
}
function plane(g, t, w0) {   // the wrong note folds into a paper plane and flies away
  const k = at(w0, 1.3)(t); if (k >= 1) return; const fold = clamp(k * 3), fly = clamp((k - 0.3) / 0.7);
  g.save(); g.translate(lerp(CX, W + 260, eio(fly)), lerp(1060, 520, eio(fly)) - Math.sin(fly * Math.PI) * 160); g.rotate(-0.35 * fly);
  if (fold < 1) { g.scale(1 - fold * 0.6, 1 - fold * 0.75); lift(g, 10, 0.4); g.fillStyle = '#FFF3A8'; rr(g, -300, -70, 600, 140, 6); g.fill(); flat(g); txt(g, '"The form is broken"', 0, 2, 40, { color: INK, align: 'center', wt: 900 }); }
  else { lift(g, 10, 0.35); g.fillStyle = '#FFF3A8'; g.beginPath(); g.moveTo(110, 0); g.lineTo(-90, -60); g.lineTo(-50, 0); g.lineTo(-90, 50); g.closePath(); g.fill(); flat(g); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(110, 0); g.lineTo(-50, 0); g.stroke(); }
  g.restore();
}
function bubble(g, x, y, s, a, w = 900) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 18); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 160, 50); g.lineTo(w / 2 - 120, 124); g.lineTo(w / 2 - 220, 52); g.fill(); flat(g); txt(g, s, 0, 2, 33, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.translate(lerp(60, 0, eo(clamp(a))), 0); g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 8); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
// the chain diagram: CUSTOMER -> OUTPUT -> FORM, SY-LANGU crossed off (grows one card at a time)
function chain(g, t, y = 1290) {
  const nodes = [['CUSTOMER', 'KNA1-SPRAS DE', C.sprasW, BRASS], ['OUTPUT', 'NAST-SPRAS DE', C.nastW, BRASS], ['FORM', 'prints German', C.formW, RED]];
  g.save(); nodes.forEach(([a, b, w, col], i) => { const k = at(w, 0.5)(t); if (k <= 0) return; const x = CX - 330 + i * 330; g.globalAlpha = clamp(k * 2);
    if (i > 0) { g.strokeStyle = CREAM; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 330 + 140, y); g.lineTo(lerp(x - 330 + 140, x - 140, eo(k)), y); g.stroke(); g.fillStyle = CREAM; g.beginPath(); g.moveTo(x - 140, y); g.lineTo(x - 158, y - 12); g.lineTo(x - 158, y + 12); g.fill(); }
    g.translate(0, (1 - back(k)) * 30); lift(g, 8, 0.35); g.fillStyle = col; rr(g, x - 140, y - 60, 280, 120, 12); g.fill(); flat(g);
    txt(g, a, x, y - 22, 28, { color: INK, align: 'center', wt: 900 }); txt(g, b, x, y + 22, 24, { color: INK, align: 'center', wt: 800, fam: 'JBMono' }); g.translate(0, -(1 - back(k)) * 30); g.globalAlpha = 1; });
  const s = at(C.langW, 0.5)(t); if (s > 0) { g.globalAlpha = clamp(s * 2); g.fillStyle = 'rgba(247,240,227,0.18)'; rr(g, CX - 470, y - 200, 280, 80, 10); g.fill(); txt(g, 'SY-LANGU EN', CX - 330, y - 160, 26, { color: CREAM, align: 'center', wt: 800, fam: 'JBMono' });
    const x2 = at(C.notW, 0.4)(t); if (x2 > 0) { g.strokeStyle = RED; g.lineWidth = 7; g.beginPath(); g.moveTo(CX - 460, y - 160); g.lineTo(lerp(CX - 460, CX - 200, eo(x2)), y - 160); g.stroke(); } }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const all = isoCam(1050, 650);
  const keys = [[0, camOn('desk', -0.3, -0.01, 0, 260)], [C.s2 - 0.1, camOn('desk', -0.12, -0.003), 'o'], [C.s3 - 0.1, camOn('desk', -0.06, 0, -30), 'lin'], [C.s4 - 0.1, camOn('desk', 0.04, 0.004, -30), 'i'],
    [C.s4 + 1.1, camOn('register', -0.1, 0.01), 'io'], [C.s5 - 0.1, camOn('register', -0.03, 0.004), 'lin'],
    [C.s5 + 1.1, camOn('room', -0.14, -0.01), 'io'], [C.s6 - 0.1, camOn('room', -0.05, -0.004), 'lin'],
    [C.s6 + 1.1, camOn('office', -0.08, 0.008), 'io'], [C.s7 - 0.1, camOn('office', 0.02, 0.003), 'lin'],
    [C.s7 + 1.1, camOn('fix', -0.12, -0.006), 'io'], [C.s8 - 0.1, camOn('fix', -0.05, 0), 'lin'],
    [C.s8 + 2.2, { x: all.x, y: all.y + 300, dolly: -1.25 }, 'io'], [C.end, { x: all.x, y: all.y + 290, dolly: -1.32 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 250, y + 250); return Math.hypot((c.x - cam.x) * sc, (c.y - (cam.y - 210)) * sc) < 620 || cam.dolly < -0.6; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s4 + 0.6) { const [x, y] = ST.desk, [fx, fy] = P2(x + 200, y + 60, 10), s = 0.85;
      actor(g2, fx, fy - 160 * s, s, t, 'dev', SEED(), { pose: t < C.s3 ? 'stand' : t < C.planeW ? 'type' : 'shrug', mood: t < C.s3 ? 'neutral' : 'think', look: 1 });
      const [sx, sy] = P2(x + 420, y + 420, 10); actor(g2, sx, sy - 160 * 0.85, 0.85, t, 'sales', SEED() + 'c', { pose: 'point', mood: t < C.s3 ? 'angry' : 'think', look: -1, talk: t < C.s2 + 2.0 }); }
    if (t > C.s6 - 0.2 && t < C.s7 + 0.6) { const [x, y] = ST.office, [sx, sy] = P2(x + 420, y + 260, 10); actor(g2, sx, sy - 160 * 0.85, 0.85, t, 'boss', SEED() + 's', { pose: t > C.se16W ? 'point' : 'cross', mood: 'smug', look: -1, alpha: seg(t, C.s6 - 0.2, C.s6 + 0.4) }); }
  });
  // ───── screen layer (y 150-1440; captions below) ─────
  if (t < C.s2) { headline(g, ['Your form prints', 'German. Wrong.'], 150, 86, t, -0.55, ['german', 'wrong']);
    card(g, CX, 840, 'INVOICE 90004711  ·  BERGER MOTORS', ['Rechnung', 'Menge   Preis   Betrag'], { w: 900, head: RED }); }
  else if (t < C.s3) { headline(g, ['The note speaks', 'the guest\'s language'], 150, 78, t, C.s2, ['guest\'s']); bubble(g, CX, 720, 'Only Berger gets German. Login is English!', seg(t, C.s2 + 0.1, C.s2 + 0.5));
    chip(g, 1080, 'Hotel: welcome note from the guest register', at(C.hotelW)(t), CREAM, INK, 30); chip(g, 1180, 'not the receptionist\'s language', at(C.recW)(t), BRASS, INK, 30); }
  else if (t < C.s4) { headline(g, ['Junior checks', 'his own login'], 150, 84, t, C.s3, ['own']); chain(g, t);
    card(g, CX, 760, 'DEBUGGER', ['sy-langu = EN', 'form texts: EN present'], { w: 820, head: '#5A4A52' }); plane(g, t, C.planeW); }
  else if (t < C.s5) { headline(g, ['The language is', 'the customer\'s'], 150, 84, t, C.s4, ['customer\'s']); chain(g, t);
    card(g, CX, 760, 'CUSTOMER MASTER  ·  KNA1', ['kunnr  BERGER', 'spras  DE'], { w: 820, head: '#7A5A2A', hot: (i, tk) => (i === 1 && tk === 'DE' ? at(C.sprasW + 0.3)(t) : 0) }); }
  else if (t < C.s6) { headline(g, ['Copied into the', 'output record'], 150, 84, t, C.s5, ['output']); chain(g, t);
    card(g, CX, 760, 'PRINT PROGRAM', ['ls_control-langu', '  = nast-spras.  " DE'], { w: 820, a: at(C.passW - 0.3)(t), hot: (i, tk) => (tk === 'nast-spras.' ? at(C.passW + 0.2)(t) : 0) }); }
  else if (t < C.s7) { headline(g, ['Senior opens', 'NAST in SE16N'], 150, 86, t, C.s6, ['nast']); chain(g, t);
    card(g, CX, 760, 'SE16N  ·  NAST', ['KAPPL  OBJKY     SPRAS', 'V3     90004711  DE'], { w: 860, head: '#4A3A44', hot: (i, tk) => (i === 1 && tk === 'DE' ? at(C.se16W + 0.4)(t) : 0) }); }
  else if (t < C.s8) { headline(g, ['Fix the master,', 'then a new output'], 150, 84, t, C.s7, ['new']); chain(g, t);
    chip(g, 800, 'Old output record keeps DE', at(C.oldW)(t), RED, CREAM, 32); chip(g, 910, 'Your code: pass NAST-SPRAS, not SY-LANGU', at(C.codeW)(t), CREAM, INK, 28); }
  else { headline(g, ['The language travels', 'with the guest'], 150, 80, t, C.s8, ['guest']); chain(g, t);
    chip(g, 820, 'Which table did the senior check?', at(C.cmW - 0.1)(t), BRASS, INK, 32); chip(g, 920, 'Send this to the one who blamed the form', at(C.sendW - 0.1)(t), CREAM, INK, 28); }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.hotelW = Math.max(s.t0 + 2.2, K(s, 'hotel', 0.45)); C.recW = Math.max(C.hotelW + 1.0, K(s, 'receptionist', 0.85, C.hotelW)); return [['pop', s.t0 + 0.2], ['tick', C.hotelW], ['tick', C.recW]]; }),
  junior: S(3, s => { C.langW = Math.max(s.t0 + 0.8, K(s, 'logon', 0.3)); C.planeW = Math.min(s.t1 - 1.4, Math.max(C.langW + 1.6, K(s, 'broken', 0.8, C.langW))); return [['tick', C.langW], ['snap', C.planeW]]; }),
  master: S(4, s => { C.notW = s.t0 + 0.3; C.sprasW = Math.max(s.t0 + 1.2, K(s, 'communication', 0.5)); return [['error', C.notW], ['land', C.sprasW]]; }),
  output: S(5, s => { C.nastW = Math.max(s.t0 + 0.8, K(s, 'record', 0.35)); C.passW = Math.max(C.nastW + 0.8, K(s, 'passes', 0.65, C.nastW)); C.formW = Math.max(C.passW + 0.6, K(s, 'prints', 0.85, C.passW)); return [['land', C.nastW], ['tick', C.passW], ['error', C.formW]]; }),
  senior: S(6, s => { C.se16W = Math.max(s.t0 + 0.8, K(s, 'sixteen', 0.4)); return [['tick', C.se16W], ['land', C.se16W + 1.2]]; }),
  fix: S(7, s => { C.newW = Math.max(s.t0 + 1.0, K(s, 'new', 0.35)); C.oldW = Math.max(C.newW + 0.6, K(s, 'old', 0.5, C.newW)); C.codeW = Math.max(C.oldW + 0.8, K(s, 'code', 0.75, C.oldW)); return [['land', C.newW], ['error', C.oldW], ['tick', C.codeW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'which', 0.4); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
