// Interview: elementary vs collective search help (cinematic engine + isometric map camera, 27 Dec 2026)
// CREATIVE DIRECTION: "The mall help desks". One glossy pale-grey mall floor isometric board with teal tile inlays on deep
// petrol (REEL_ENGINE_RULES 7.13). Stations: interview booth, the entry field where the user guesses a customer number
// (wrong invoice), a single information kiosk with one register (elementary: one selection method KNA1, import/export),
// the main help desk with several screens (collective: tabs, DEBI), the wiring wall with three plugs (data element, table
// field, screen field / MATCHCODE OBJECT), the hire stage. Camera glides between them, earlier ones softly blurred.
// Analogy start to end: one kiosk answers from one register; the main help desk bundles several kiosks as windows.
// One diagram grows on screen: an F4 popup that starts with one list and gains tabs.
// Motion: headline = each line rides up a diagonal escalator into place; wrong = the fresher's card shrinks into a
// lost-and-found box and the lid slams; entrance = kiosks rise out of the floor like a lift; emphasis = an underline is
// drawn; labels = hanging mall direction signs; numbers = a queue token display. NO glow.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#0F2A2E', BG2 = '#16393E', FLOOR = '#D7DCDD', FLOOR2 = '#C4CBCC', TEAL = '#1F9AA5', CORAL = '#F26B4F', YEL = '#F6C445', INK = '#14181C', WHITE = '#FBFBF8', GRN = '#3FA56B';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'mall';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { booth: [0, 0], entry: [800, 0], kiosk: [1600, 0], desk: [1600, 800], wall: [800, 800], hire: [0, 800] };
const ORDER = ['booth', 'entry', 'kiosk', 'hire', 'wall', 'desk'];
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dx = 0, dy = 300) => { const [x, y] = ST[k], c = isoCam(x + 250, y + 250); return { x: c.x + dx, y: c.y + dy, dolly, rot }; };
const rise = (t, w) => (w == null ? 1 : t < w ? 0 : eo(seg(t, w, w + 0.8)));   // rises out of the floor like a lift

function board(g) {
  isoTile(g, -400, -400, 2900, 2100, FLOOR, { edge: 'rgba(0,0,0,0.25)' });
  for (let x = -400; x < 2500; x += 200) for (let y = -400; y < 1700; y += 200) { const k = ((x + y) / 200) % 3; if (k) continue; const a = P2(x, y), b = P2(x + 200, y), c = P2(x + 200, y + 200), d = P2(x, y + 200);
    g.fillStyle = FLOOR2; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.fill(); }
  g.strokeStyle = TEAL; g.lineWidth = 8; [[250, 250, 1850, 250], [1850, 250, 1850, 1050], [1850, 1050, 250, 1050]].forEach(([a, b, c, d]) => { const [p, q] = P2(a, b), [r, s] = P2(c, d); g.beginPath(); g.moveTo(p, q); g.lineTo(r, s); g.stroke(); });
}
function sign(g, x, y, z, s, a = 1, bg = INK, fg = WHITE) {   // hanging mall direction sign
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2.5); g.translate(px, py); g.rotate(Math.sin(a * 10) * (1 - a) * 0.2);
  g.strokeStyle = '#8A9396'; g.lineWidth = 3; g.beginPath(); g.moveTo(-40, -80); g.lineTo(-40, -30); g.moveTo(40, -80); g.lineTo(40, -30); g.stroke();
  g.font = '900 26px InterTight'; const w = Math.max(120, g.measureText(s).width + 70); lift(g, 8, 0.3); g.fillStyle = bg; rr(g, -w / 2, -30, w, 56, 6); g.fill(); flat(g);
  g.fillStyle = YEL; g.beginPath(); g.moveTo(w / 2 - 34, -14); g.lineTo(w / 2 - 18, -2); g.lineTo(w / 2 - 34, 10); g.fill(); txt(g, s, -10, -1, 26, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function pad(g, k) { const [x, y] = ST[k]; isoTile(g, x + 20, y + 20, 460, 460, '#EEF1F1', { z: 8, edge: 'rgba(0,0,0,0.18)' }); }
function screenBox(g, x, y, z, w, h, col = '#1E2A30', lit = '#8FD3DA') { isoBox(g, x, y, z, w, 16, h, col); isoBox(g, x + 6, y - 2, z + 8, w - 12, 2, h - 16, lit); }
const DRAW = {
  booth(g, t) { pad(g, 'booth'); const [x, y] = ST.booth; isoBox(g, x + 140, y + 200, 8, 240, 120, 80, '#5B4636'); isoBox(g, x + 130, y + 190, 88, 260, 140, 10, '#7A5E48'); },
  entry(g, t) { pad(g, 'entry'); const [x, y] = ST.entry; isoBox(g, x + 140, y + 180, 8, 220, 120, 70, '#3A464C'); screenBox(g, x + 170, y + 190, 78, 160, 120, '#1E2A30', '#E7EEF0');
    sign(g, x + 250, y + 450, 170, 'GUESS = WRONG', at(C.guessW)(t), CORAL, WHITE); },
  kiosk(g, t) { pad(g, 'kiosk'); const [x, y] = ST.kiosk, r = rise(t, C.s4 - 0.6); if (r <= 0) return; isoBox(g, x + 180, y + 180, 8, 140, 140, 180 * r, TEAL); screenBox(g, x + 200, y + 176, 8 + 180 * r - 110, 100, 90);
    isoBox(g, x + 340, y + 220, 8, 90, 70, 50 * r, '#C9A27A'); sign(g, x + 250, y + 460, 260, 'ELEMENTARY', at(C.elemW)(t), TEAL, WHITE); },
  desk(g, t) { pad(g, 'desk'); const [x, y] = ST.desk, r = rise(t, C.s5 - 0.6); if (r <= 0) return; isoBox(g, x + 80, y + 220, 8, 340, 120, 100 * r, CORAL);
    [0, 1, 2].forEach(i => screenBox(g, x + 100 + i * 110, y + 230, 8 + 100 * r, 90, 90 * clamp(r * 1.5 - i * 0.2))); sign(g, x + 250, y + 460, 260, 'COLLECTIVE', at(C.collW)(t), CORAL, WHITE); },
  wall(g, t) { pad(g, 'wall'); const [x, y] = ST.wall, r = rise(t, C.s6 - 0.6); if (r <= 0) return; isoBox(g, x + 100, y + 140, 8, 300, 30, 200 * r, '#5E6A70');
    [0, 1, 2].forEach(i => { const k = at([C.deW, C.tfW, C.sfW][i])(t); isoBox(g, x + 130 + i * 90, y + 170, 90, 60, 40, 40, k > 0 ? YEL : '#2E3A40'); }); sign(g, x + 250, y + 460, 250, 'ATTACH', at(C.s6 + 0.4)(t), INK, WHITE); },
  hire(g, t) { pad(g, 'hire'); const [x, y] = ST.hire, r = rise(t, C.s7 - 0.6); if (r <= 0) return; isoBox(g, x + 120, y + 160, 8, 260, 200, 40 * r, YEL); isoBox(g, x + 160, y + 200, 48, 180, 120, 30 * r, WHITE); },
};

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // each line rides up a diagonal escalator into place
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.2;
  lines.forEach((l, i) => { const k = eio(seg(t, t0 + i * 0.3, t0 + i * 0.3 + 0.65)); if (k <= 0) return; const lw = g.measureText(l).width, yy = y0 + lh * (i + 0.5);
    const dx = (1 - k) * -340, dy = (1 - k) * 260; g.save(); g.globalAlpha = clamp(k * 2.5); g.translate(dx, dy);
    lift(g, 10, 0.35); g.fillStyle = i % 2 ? INK : WHITE; rr(g, CX - lw / 2 - 30, yy - lh / 2 + 6, lw + 60, lh - 12, 8); g.fill(); flat(g);
    g.fillStyle = TEAL; g.fillRect(CX - lw / 2 - 30, yy + lh / 2 - 12, lw + 60, 6);
    let x = CX - lw / 2; l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? (i % 2 ? YEL : CORAL) : i % 2 ? WHITE : INK, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore(); });
  g.restore();
}
function underline(g, x, y, w, k) { if (k <= 0) return; g.save(); g.strokeStyle = CORAL; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 24); g.lineTo(x + w * eo(clamp(k * 1.5)), y + 24); g.stroke(); g.restore(); }
function card(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 940, px = o.px || 30, lh = 50, h = 90 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(50, 0, eo(clamp(a))));
  lift(g, 14, 0.45); g.fillStyle = WHITE; rr(g, -w / 2, 0, w, h, 10); g.fill(); flat(g);
  g.fillStyle = o.head || TEAL; rr(g, -w / 2, 0, w, 54, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, title, -w / 2 + 26, 28, 24, { color: WHITE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 86 + i * lh, on = o.lit ? o.lit(i) : 1; let xx = -w / 2 + 30; g.globalAlpha = clamp(a * 2) * (0.2 + 0.8 * clamp(on * 2));
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
      txt(g, tk, xx, yy, px, { color: /^(PARAMETERS|TYPE|MATCHCODE|OBJECT)$/.test(tk) ? '#1B6F78' : /^(IMPORT|EXPORT|KNA1|DEBI|zh_customer\.?)$/i.test(tk) ? CORAL : INK, fam: 'JBMono', wt: 700 }); if (hot > 0) underline(g, xx, yy, tw, hot); xx += tw; }); });
  g.restore();
}
function lostBox(g, t, w0, y = 1000) {   // the wrong card shrinks into a lost-and-found box, the lid slams
  const k = at(w0, 1.2)(t); const bx = CX + 300, by = y + 220; if (k <= 0) return; const shrink = clamp(k * 1.6), lid = clamp((k - 0.6) / 0.4);
  g.save(); lift(g, 10, 0.35); g.fillStyle = '#B98A55'; rr(g, bx - 110, by - 40, 220, 140, 8); g.fill(); flat(g); txt(g, 'LOST & FOUND', bx, by + 30, 22, { color: INK, align: 'center', wt: 900 });
  if (shrink < 1) { g.save(); g.translate(lerp(CX, bx, eio(shrink)), lerp(y, by - 30, eio(shrink))); g.scale(lerp(1, 0.08, eio(shrink)), lerp(1, 0.08, eio(shrink))); g.fillStyle = '#FFF3A8'; rr(g, -330, -66, 660, 132, 8); g.fill(); txt(g, '"It\'s just the F4 dropdown"', 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
  g.save(); g.translate(bx - 115, by - 40); g.rotate(lerp(-1.2, 0, back(lid, 2))); g.fillStyle = '#9C7244'; rr(g, 0, -16, 230, 20, 4); g.fill(); g.restore(); g.restore();
}
// the growing F4 popup: one list (elementary), then tabs (collective)
function popup(g, t, y0 = 940) {
  const k = at(C.popW, 0.5)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.translate(0, (1 - eo(k)) * 40);
  const tabs = [['by name', C.collW], ['by city', C.collW + 0.4], ['by sales area', C.collW + 0.8], ['Z tab (append)', C.appendW]];
  lift(g, 14, 0.4); g.fillStyle = WHITE; rr(g, CX - 400, y0, 800, 360, 10); g.fill(); flat(g); g.fillStyle = '#2E3A40'; rr(g, CX - 400, y0, 800, 48, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, 'F4  ·  CUSTOMER', CX - 380, y0 + 25, 22, { color: WHITE, wt: 900, ls: 2 });
  let tx = CX - 390; tabs.forEach(([s, w], i) => { const a = at(w, 0.4)(t); if (a <= 0) return; g.font = '800 22px InterTight'; const tw = g.measureText(s).width + 30; g.globalAlpha = clamp(a * 2); g.fillStyle = i === 3 ? YEL : i === 0 ? TEAL : '#C9E8EB'; rr(g, tx, y0 + 56 - (1 - eo(a)) * 20, tw, 40, { upperLeft: 8, upperRight: 8 }); g.fill(); txt(g, s, tx + 15, y0 + 77, 22, { color: i === 0 ? WHITE : INK, wt: 800 }); tx += tw + 6; g.globalAlpha = 1; });
  const rows = [['100045', 'Sharma Traders', 'Pune'], ['100046', 'Sharma Steel', 'Nagpur'], ['100071', 'Shah Foods', 'Surat']];
  rows.forEach((r, i) => { const a = at(C.listW + i * 0.2, 0.4)(t); if (a <= 0) return; g.globalAlpha = clamp(a * 2); const yy = y0 + 140 + i * 66; g.fillStyle = i % 2 ? '#F1F4F4' : '#E6EEEF'; g.fillRect(CX - 380, yy - 28, 760, 58);
    txt(g, r[0], CX - 360, yy, 26, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, r[1], CX - 190, yy, 26, { color: INK, wt: 700 }); txt(g, r[2], CX + 360, yy, 26, { color: '#5C6A70', wt: 700, align: 'right' }); g.globalAlpha = 1; });
  g.restore();
}
function token(g, x, y, s, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); lift(g, 10, 0.35); g.fillStyle = '#1A1F22'; rr(g, x - 160, y - 50, 320, 100, 12); g.fill(); flat(g); txt(g, s, x, y + 2, 52, { color: '#FF5A3C', align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function bubble(g, x, y, s, a, w = 900, left = true) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = WHITE; rr(g, -w / 2, -56, w, 112, 12); g.fill();
  const bx = left ? -w / 2 + 130 : w / 2 - 160; g.beginPath(); g.moveTo(bx, 50); g.lineTo(bx - 20, 120); g.lineTo(bx + 70, 52); g.fill(); flat(g); txt(g, s, 0, 2, 33, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.translate(0, lerp(24, 0, eo(clamp(a)))); g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 10); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const all = isoCam(1050, 650);
  const keys = [[0, camOn('booth', -0.28, -0.009, 0, 250)], [C.s2 - 0.1, camOn('booth', -0.1, -0.002), 'o'], [C.s3 - 0.1, camOn('booth', -0.03, 0, 30), 'lin'],
    [C.s3 + 1.0, camOn('entry', -0.12, 0.01), 'io'], [C.s4 - 0.1, camOn('entry', -0.04, 0.004), 'lin'],
    [C.s4 + 1.1, camOn('kiosk', -0.14, -0.008), 'io'], [C.s5 - 0.1, camOn('kiosk', -0.06, -0.003), 'lin'],
    [C.s5 + 1.1, camOn('desk', -0.1, 0.01), 'io'], [C.s6 - 0.1, camOn('desk', -0.02, 0.004), 'lin'],
    [C.s6 + 1.1, camOn('wall', -0.12, 0), 'io'], [C.s7 - 0.1, camOn('wall', -0.05, 0), 'lin'],
    [C.s7 + 1.1, camOn('hire', -0.1, -0.006), 'io'], [C.s8 - 0.1, camOn('hire', 0.0, -0.002), 'lin'],
    [C.s8 + 2.2, { x: all.x, y: all.y + 300, dolly: -1.25 }, 'io'], [C.end, { x: all.x, y: all.y + 290, dolly: -1.32 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 250, y + 250); return Math.hypot((c.x - cam.x) * sc, (c.y - (cam.y - 300)) * sc) < 620 || cam.dolly < -0.6; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 0.6) { const [x, y] = ST.booth, [ix, iy] = P2(x + 260, y + 130, 8); actor(g2, ix, iy - 160 * 0.85, 0.85, t, 'boss', SEED(), { pose: t < C.s2 ? 'point' : 'cross', mood: t < C.wrongW ? 'neutral' : 'smug', look: 1, talk: t < C.s2 });
      const [fx, fy] = P2(x + 300, y + 400, 8); actor(g2, fx, fy - 160 * 0.85, 0.85, t, 'intern', SEED() + 'f', { pose: t < C.wrongW ? 'shrug' : 'facepalm', mood: t < C.wrongW ? 'think' : 'sweat', look: -1, talk: t > C.s2 && t < C.s2 + 1.6 }); }
    if (t > C.s3 - 0.3 && t < C.s4 + 0.6) { const [x, y] = ST.entry, [ux, uy] = P2(x + 380, y + 360, 8); actor(g2, ux, uy - 160 * 0.8, 0.8, t, 'accountant', SEED() + 'u', { pose: t > C.guessW ? 'panic' : 'type', mood: t > C.guessW ? 'shock' : 'think', look: -1, alpha: seg(t, C.s3 - 0.3, C.s3 + 0.3) }); }
  });
  // ───── screen layer (y 150-1440; captions below) ─────
  if (t < C.s2) { headline(g, ['Interviewer asks:', 'elementary vs', 'collective search help?'], 150, 70, t, -1.3, ['elementary', 'collective']);
    token(g, CX, 1100, 'F4', 1); }
  else if (t < C.s3) { headline(g, ['The helper', 'behind F4'], 150, 92, t, C.s2, ['f4']); if (t < C.wrongW) bubble(g, CX, 640, "It's just the F4 dropdown, sir.", seg(t, C.s2 + 0.1, C.s2 + 0.5), 820, false);
    lostBox(g, t, C.wrongW, 640); chip(g, 1040, 'Where the values come from + what you see', at(C.helperW)(t), WHITE, INK, 30); chip(g, 1150, 'Mall help desks: one kiosk, or the main desk', at(C.mallW)(t), TEAL, WHITE, 30); }
  else if (t < C.s4) { headline(g, ['No help:', 'she guesses'], 150, 92, t, C.s3, ['guesses']);
    card(g, CX, 640, 'Z_INVOICE_REPORT', ['Customer  [ 100064 ]   ?'], { w: 820, head: '#3A464C' }); chip(g, 1000, 'Wrong customer = wrong invoice', at(C.guessW)(t), CORAL, WHITE); }
  else if (t < C.s5) { headline(g, ['Elementary:', 'one register'], 150, 92, t, C.s4, ['one']); popup(g, t);
    card(g, CX, 520, 'SE11  ·  ZH_CUSTOMER  (ELEMENTARY)', ['Selection method   KNA1', 'KUNNR    IMPORT  EXPORT', 'NAME1    IMPORT'], { w: 900, px: 28, a: at(C.elemW - 0.3)(t), hot: (i, tk) => (i === 0 && tk === 'KNA1' ? at(C.methW)(t) : i > 0 && (tk === 'IMPORT' || tk === 'EXPORT') ? at(C.impW)(t) : 0) }); }
  else if (t < C.s6) { headline(g, ['Collective:', 'many windows'], 150, 92, t, C.s5, ['many']); popup(g, t);
    chip(g, 640, 'Several elementary helps, one per tab', at(C.collW)(t), CORAL, WHITE, 30); chip(g, 750, "SAP's own example: DEBI (customers)", at(C.debiW)(t), WHITE, INK, 30); }
  else if (t < C.s7) { headline(g, ['Then attach it'], 150, 92, t, C.s6, ['attach']);
    chip(g, 520, '1. Data element', at(C.deW)(t), YEL, INK); chip(g, 620, '2. Table field', at(C.tfW)(t), YEL, INK); chip(g, 720, '3. Screen field', at(C.sfW)(t), YEL, INK);
    card(g, CX, 840, 'IN A REPORT', ['PARAMETERS p_kunnr TYPE kunnr', '  MATCHCODE OBJECT zh_customer.'], { w: 940, px: 29, a: at(C.mcW - 0.3)(t), hot: (i, tk) => (i === 1 && tk === 'MATCHCODE' ? at(C.mcW + 0.3)(t) : 0) }); }
  else if (t < C.s8) { headline(g, ['The line that', 'gets you hired'], 150, 88, t, C.s7, ['hired']); popup(g, t, 900);
    chip(g, 560, 'Elementary = one selection method', at(C.h1W)(t), TEAL, WHITE, 30); chip(g, 660, 'Collective = several as tabs', at(C.h2W)(t), CORAL, WHITE, 30); chip(g, 760, 'Own tab on a standard one: append search help', at(C.appendW)(t), YEL, INK, 28); }
  else { headline(g, ['One kiosk,', 'or many windows'], 150, 88, t, C.s8, ['many']);
    chip(g, 700, 'Which T-code creates both? Comment it', at(C.cmW - 0.1)(t), YEL, INK, 30); chip(g, 810, 'Send this to someone with an SAP interview', at(C.sendW - 0.1)(t), WHITE, INK, 28); }
  vignette(g, 0.4); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.wrongW = Math.max(s.t0 + 2.0, K(s, 'true', 0.25)); C.helperW = Math.max(C.wrongW + 1.4, K(s, 'helper', 0.5, C.wrongW)); C.mallW = Math.max(C.helperW + 1.2, K(s, 'mall', 0.85, C.helperW));
    return [['pop', s.t0 + 0.2], ['error', C.wrongW], ['tick', C.helperW], ['tick', C.mallW]]; }),
  guess: S(3, s => { C.guessW = Math.max(s.t0 + 1.6, K(s, 'wrong', 0.75)); return [['tick', s.t0 + 0.5], ['error', C.guessW]]; }),
  elem: S(4, s => { C.elemW = Math.max(s.t0 + 0.6, K(s, 'elementary', 0.2)); C.popW = C.elemW + 0.2; C.methW = Math.max(C.elemW + 0.8, K(s, 'method', 0.4, C.elemW)); C.listW = C.methW + 0.3; C.impW = Math.max(C.methW + 0.8, K(s, 'import', 0.65, C.methW));
    return [['land', C.elemW], ['tick', C.methW], ['tick', C.impW]]; }),
  coll: S(5, s => { C.collW = Math.max(s.t0 + 1.4, K(s, 'collective', 0.35)); C.debiW = Math.max(C.collW + 1.4, K(s, 'own', 0.8, C.collW)); return [['land', C.collW], ['tick', C.debiW]]; }),
  attach: S(6, s => { C.deW = Math.max(s.t0 + 0.6, K(s, 'data', 0.2)); C.tfW = Math.max(C.deW + 0.5, K(s, 'table', 0.3, C.deW)); C.sfW = Math.max(C.tfW + 0.5, K(s, 'screen', 0.4, C.tfW)); C.mcW = Math.max(C.sfW + 0.8, K(s, 'matchcode', 0.7, C.sfW));
    return [['tick', C.deW], ['tick', C.tfW], ['tick', C.sfW], ['land', C.mcW]]; }),
  hire: S(7, s => { C.h1W = Math.max(s.t0 + 1.2, K(s, 'elementary', 0.3)); C.h2W = Math.max(C.h1W + 0.8, K(s, 'collective', 0.5, C.h1W)); C.appendW = Math.max(C.h2W + 0.8, K(s, 'append', 0.8, C.h2W));
    return [['land', C.h1W], ['land', C.h2W], ['tick', C.appendW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'which', 0.4); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
