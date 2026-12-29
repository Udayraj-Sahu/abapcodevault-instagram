// SAP Name Decoder EP6: purchasing tables EKKO / EKPO / EKET / EKBE / EBAN (cinematic engine, 30 Dec 2026)
// CREATIVE DIRECTION: "The letter to the supplier". A purchase order is a letter: the envelope says who and when (Kopf,
// header), the page inside lists what you want (Positionen, items), a slip carries the delivery dates (Einteilung), a
// folder keeps what happened later (Bestellentwicklung, PO history), and a request note came before it all (Banf).
// One night post-office desk, graphite + violet: COUNTER (fresher + postmaster) -> NOTE (EBAN) -> ENV (EKKO) -> PAGE
// (EKPO) -> SLIP (EKET) -> FOLDER (EKBE).
// Motion: headline = each line SLIDES UP out of an envelope pocket; wrong = the memorised list scroll is POSTED into a
// letterbox slot and swallowed; entrance = envelopes and sheets slide down a SORTING CHUTE; emphasis = a violet WAX SEAL
// presses onto the key letters; labels = perforated POSTAL LABELS; numbers = a row of POSTAGE STAMPS stuck on (decoded n/6).
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const GPH = '#16171C', GPH2 = '#22242B', VIO = '#A78BFA', VIO2 = '#6D4FD1', PAPER = '#F3EEE3', KRAFT = '#C9A878', INK = '#15161A', RED = '#FF5A5F', GRN = '#3FD68A', BRASS = '#D8B25A';
const C = {}, TAU = Math.PI * 2;
const GR = 330, COUNTER = -1500, NOTE = -500, ENV = 400, PAGE = 1250, SLIP = 2100, FOLD = 2950;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'post';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
// decode items: name, letter groups [letters, German, English], meaning, place, cue key
const ITEMS = [
  ['EKKO', [['EK', 'Einkauf', 'buying'], ['KO', 'Kopf', 'head']], 'purchasing header', ENV, 'koW'],
  ['EKPO', [['EK', 'Einkauf', 'buying'], ['PO', 'Position', 'item line']], 'purchasing item', PAGE, 'poW'],
  ['EKET', [['EK', 'Einkauf', 'buying'], ['ET', 'Einteilung', 'schedule']], 'delivery dates', SLIP, 'etW'],
  ['EKBE', [['EK', 'Einkauf', 'buying'], ['BE', 'Bestellentwicklung', 'PO history']], 'GR + invoice history', FOLD, 'beW'],
  ['EBAN', [['E', 'Einkauf', 'buying'], ['BAN', 'Banf', 'purchase request']], 'purchase requisition', NOTE, 'banW'],
  ['EKKN', [['EK', 'Einkauf', 'buying'], ['KN', 'Kontierung', 'account assignment']], 'who pays (cost centre)', ENV, 'knW']];
const cur = t => { let k = -1; ITEMS.forEach((it, i) => { if (t >= (C[it[4]] ?? 99)) k = i; }); return k; };

function desk(g) {
  g.fillStyle = GPH2; g.fillRect(-3400, -2400, 9200, GR + 2400);
  for (let x = -3400; x < 5800; x += 240) for (let y = -2200; y < GR - 200; y += 200) { g.fillStyle = 'rgba(167,139,250,0.035)'; rr(g, x + 10, y + 10, 220, 180, 6); g.fill(); }   // pigeonhole wall
  g.fillStyle = '#4B3A2C'; g.fillRect(-3400, GR, 9200, 40); g.fillStyle = '#2E241B'; g.fillRect(-3400, GR + 40, 9200, 1500);
}
function chute(a) { return eo(clamp(a * 1.4)); }   // entrance: slide down a sorting chute
function envelope(g, x, y, a, hot) { if (a <= 0) return; const k = chute(a); g.save(); g.translate(x - (1 - k) * 260, y - (1 - k) * 520); g.rotate((1 - k) * -0.5 - 0.03); g.globalAlpha = clamp(a * 3);
  lift(g, 14, 0.45); g.fillStyle = KRAFT; rr(g, -280, -180, 560, 360, 10); g.fill(); flat(g); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-280, -180); g.lineTo(0, 30); g.lineTo(280, -180); g.stroke();
  txt(g, 'TO: Shree Ganesh Steel, Pune', -240, 70, 26, { color: INK, wt: 800 }); txt(g, 'FROM: plant MU01 · 30.12.2026', -240, 112, 24, { color: '#4A3B28', wt: 700, fam: 'JBMono' });
  g.fillStyle = hot ? VIO : '#B9A9E8'; rr(g, 150, -150, 100, 120, 6); g.fill(); txt(g, 'PO', 200, -90, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function sheet(g, x, y, a, rows, title, hot, tilt = 0.02) { if (a <= 0) return; const k = chute(a); g.save(); g.translate(x - (1 - k) * 260, y - (1 - k) * 520); g.rotate((1 - k) * -0.5 + tilt); g.globalAlpha = clamp(a * 3);
  lift(g, 12, 0.42); g.fillStyle = PAPER; rr(g, -250, -230, 500, 460, 6); g.fill(); flat(g); txt(g, title, -220, -185, 28, { color: hot ? VIO2 : INK, wt: 900 });
  g.fillStyle = INK; g.fillRect(-220, -160, 440, 3);
  rows.forEach((r, i) => { const yy = -115 + i * 66; g.fillStyle = i % 2 ? 'rgba(0,0,0,0.04)' : 'rgba(0,0,0,0)'; g.fillRect(-230, yy - 30, 460, 60); r.forEach((c, j) => txt(g, c, -220 + j * 160, yy, 24, { color: INK, wt: 700, fam: 'JBMono' })); });
  g.restore(); }
function seal(g, x, y, k) { if (k <= 0) return; const s = k < 0.3 ? 1.6 - k * 2 : 1; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = clamp(k * 3) * 0.85;
  g.fillStyle = VIO2; g.beginPath(); for (let i = 0; i < 14; i++) { const a = i * TAU / 14, r = i % 2 ? 54 : 46; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.strokeStyle = VIO; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 32, 0, TAU); g.stroke(); g.restore(); }
function decodePanel(g, t) {   // the name, dark letters; each group lights up and a drawer slides down with its German word
  const i = cur(t); if (i < 0) return; const [name, groups, meaning, , key] = ITEMS[i], t0 = C[key], y = 520; g.save();
  g.fillStyle = 'rgba(22,23,28,0.9)'; rr(g, 40, y - 110, 1000, 520, 22); g.fill(); g.strokeStyle = 'rgba(167,139,250,0.4)'; g.lineWidth = 3; g.stroke();
  const cw = 168; let x = CX - name.length * cw / 2, gx = [];
  groups.forEach(([L], gi) => { const on = t > t0 + gi * 0.9; gx.push([x, L.length * cw]); for (const ch of L) { txt(g, ch, x + cw / 2, y, 170, { color: on ? VIO : '#3A3C46', align: 'center', wt: 900, fam: 'JBMono' }); x += cw; } });
  groups.forEach(([L, de, en], gi) => { const k = eo(seg(t, t0 + gi * 0.9 + 0.15, t0 + gi * 0.9 + 0.6)); if (k <= 0) return; const [gx0, gw] = gx[gi], cx = gx0 + gw / 2;
    seal(g, cx, y - 92, seg(t, t0 + gi * 0.9, t0 + gi * 0.9 + 0.5));
    g.save(); g.beginPath(); g.rect(gx0 - 60, y + 100, gw + 120, 210); g.clip(); g.translate(0, -(1 - k) * 200);
    const dw = Math.max(gw - 16, 300); lift(g, 8, 0.4); g.fillStyle = PAPER; rr(g, cx - dw / 2, y + 110, dw, 170, 12); g.fill(); flat(g); g.fillStyle = BRASS; rr(g, cx - 40, y + 116, 80, 12, 6); g.fill();
    const fz = de.length > 12 ? 30 : 40; txt(g, de, cx, y + 175, fz, { color: VIO2, align: 'center', wt: 900 }); txt(g, en, cx, y + 232, 30, { color: INK, align: 'center', wt: 800 }); g.restore(); });
  const mk = seg(t, t0 + groups.length * 0.9 + 0.2, t0 + groups.length * 0.9 + 0.6); if (mk > 0) { g.globalAlpha = mk; txt(g, '= ' + meaning, CX, y + 340, 40, { color: '#E8E3FF', align: 'center', wt: 900 }); }
  g.restore();
}
function stamps(g, n, a) {   // progress: postage stamps stuck on, decoded n/6
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const x0 = 300, y = 1250; txt(g, 'decoded ' + n + '/6', 120, y, 30, { color: '#E8E3FF', wt: 900 });
  for (let i = 0; i < 6; i++) { const on = i < n, x = x0 + i * 106; g.save(); g.translate(x + 40, y); g.rotate(on ? (i % 2 ? 0.06 : -0.05) : 0);
    g.fillStyle = on ? PAPER : 'rgba(243,238,227,0.12)'; for (let k = 0; k < 12; k++) { g.beginPath(); g.arc(-40 + (k % 6) * 16, k < 6 ? -46 : 46, 5, 0, TAU); } rr(g, -40, -46, 80, 92, 2); g.fill();
    if (on) { g.fillStyle = VIO2; rr(g, -30, -36, 60, 72, 2); g.fill(); txt(g, ITEMS[i][0], 0, 0, 18, { color: PAPER, align: 'center', wt: 900, fam: 'JBMono' }); } g.restore(); }
  g.restore();
}
function pocket(g, lines, y0, size, t, t0, hot = []) {   // headline: each line slides up out of an envelope pocket
  g.save(); const lh = size * 1.25;
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + i * 0.3, t0 + i * 0.3 + 0.55)); if (k <= 0) return; const y = y0 + i * (lh + 14); g.font = `900 ${size}px InterTight`; const w = g.measureText(l).width + 80;
    g.save(); g.beginPath(); g.rect(0, y - lh, W, lh + 6); g.clip(); g.translate(0, (1 - k) * lh);
    lift(g, 6, 0.3); g.fillStyle = PAPER; rr(g, CX - w / 2, y - lh + 6, w, lh - 6, 6); g.fill(); flat(g);
    let x = CX - w / 2 + 40; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, y - lh / 2 + 4, size, { color: on ? VIO2 : INK, wt: 900 }); x += g.measureText(wd + ' ').width; }); g.restore();
    g.fillStyle = KRAFT; g.beginPath(); g.moveTo(CX - w / 2 - 20, y); g.lineTo(CX + w / 2 + 20, y); g.lineTo(CX + w / 2, y + 26); g.lineTo(CX - w / 2, y + 26); g.closePath(); g.fill(); });
  g.restore();
}
function label(g, x, y, plain, term, a) {   // perforated postal label
  if (a <= 0) return; g.save(); const k = back(clamp(a * 1.5), 1.6); g.translate(x, y); g.scale(k, k); g.globalAlpha = clamp(a * 3); g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 90;
  lift(g, 8, 0.35); g.fillStyle = '#FFE7A3'; rr(g, -w / 2, -60, w, 120, 6); g.fill(); flat(g); g.fillStyle = GPH; for (let i = -w / 2 + 12; i < w / 2; i += 24) { g.beginPath(); g.arc(i, -60, 5, 0, TAU); g.arc(i, 60, 5, 0, TAU); g.fill(); }
  txt(g, plain, 0, -14, 36, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 30, 22, { color: VIO2, align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function letterbox(g, t) {   // wrong way: the memorised list scroll is posted into a letterbox and swallowed
  const a = at(C.listW, 0.4)(t); if (a <= 0) return; const sw = seg(t, C.postW, C.postW + 1.0); g.save(); g.globalAlpha = clamp(a * 3);
  lift(g, 16, 0.5); g.fillStyle = '#C8323A'; rr(g, 340, 760, 400, 520, 40); g.fill(); flat(g); g.fillStyle = INK; rr(g, 400, 860, 280, 30, 10); g.fill(); txt(g, 'POST', CX, 960, 40, { color: PAPER, align: 'center', wt: 900, ls: 6 });
  g.save(); g.beginPath(); g.rect(0, 0, W, 870); g.clip(); g.translate(CX, 600 + sw * 520);
  g.fillStyle = PAPER; rr(g, -170, -200, 340, 380, 6); g.fill(); ['EKKO EKPO EKET', 'EKBE EBAN EKKN', 'EKKO EKPO EKET', 'memorise x 100'].forEach((s, i) => txt(g, s, 0, -140 + i * 80, 28, { color: i === 3 ? RED : INK, align: 'center', wt: 900, fam: 'JBMono' }));
  g.restore(); g.restore();
}
function bigLine(g, t) { const k = 1 - seg(t, 1.85, 2.15); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(22,23,28,0.92)'; rr(g, 50, 770, 980, 330, 24); g.fill();
  txt(g, 'EKKO isn\u2019t random.', CX, 870, 100, { color: PAPER, align: 'center', wt: 900 }); txt(g, 'It\u2019s German.', CX, 1000, 100, { color: VIO, align: 'center', wt: 900 }); g.restore(); }
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 880); g.scale(s, s); g.translate(-CX, -880);
  lift(g, 20, 0.5); g.fillStyle = VIO; rr(g, 50, 520, 980, 760, 22); g.fill(); flat(g); g.fillStyle = PAPER; rr(g, 64, 534, 952, 732, 16); g.fill();
  txt(g, 'SENIOR BONUS', CX, 590, 32, { color: VIO2, align: 'center', wt: 900, ls: 4 }); txt(g, 'EKKO-BSTYP: which letter?', CX, 660, 50, { color: INK, align: 'center', wt: 900 });
  if (t < (C.fW ?? 99)) { g.save(); g.globalAlpha = 1 - seg(t, C.fW - 0.3, C.fW); txt(g, 'One header table,', CX, 860, 56, { color: INK, align: 'center', wt: 900 }); txt(g, 'four kinds of document', CX, 940, 56, { color: VIO2, align: 'center', wt: 900 }); g.restore(); }
  [['F', 'Bestellung', 'purchase order', 'fW'], ['K', 'Kontrakt', 'contract', 'kW'], ['L', 'Lieferplan', 'scheduling agreement', 'lW'], ['A', 'Anfrage', 'request for quotation', 'aW']].forEach(([c, de, en, w], i) => {
    const a = at(C[w], 0.4)(t); if (a <= 0) return; const yy = 760 + i * 120; g.save(); g.globalAlpha = clamp(a * 3); g.translate((1 - eo(a)) * 300, 0);
    g.fillStyle = VIO2; rr(g, 110, yy - 46, 100, 92, 12); g.fill(); txt(g, c, 160, yy, 56, { color: PAPER, align: 'center', wt: 900, fam: 'JBMono' });
    txt(g, de, 240, yy - 18, 38, { color: VIO2, wt: 900 }); txt(g, en, 240, yy + 26, 30, { color: INK, wt: 800 }); g.restore(); });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const place = i => (i < 0 ? ENV : ITEMS[i][3]);
  const keys = [[0, { x: ENV + 80, y: -40, dolly: -0.05, rot: 0.01 }], [C.s2, { x: ENV, y: -60, dolly: -0.2 }, 'o'], [C.s3 - 0.2, { x: ENV - 30, y: -60, dolly: -0.24 }, 'lin'],
    [C.s3 + 1.1, { x: COUNTER, y: -20, dolly: -0.18, rot: -0.01 }, 'io'], [C.s4 - 0.2, { x: COUNTER + 50, y: -20, dolly: -0.14 }, 'lin'], [C.s5 - 0.2, { x: COUNTER + 120, y: -20, dolly: -0.28 }, 'lin']];
  ['koW', 'poW', 'etW', 'beW', 'banW'].forEach((w, i) => { const tw = C[w] ?? 99; keys.push([tw + 0.9, { x: ITEMS[i][3], y: -60, dolly: i % 2 ? -0.22 : -0.3, rot: (i % 2 ? 1 : -1) * 0.008 }, i === 4 ? 'io' : 'o']); keys.push([tw + 2.2, { x: ITEMS[i][3] + 60, y: -60, dolly: i % 2 ? -0.18 : -0.26 }, 'lin']); });
  keys.push([C.s7 + 0.9, { x: ENV, y: -60, dolly: -0.5, rot: 0 }, 'io']); keys.push([C.knW ?? (C.s8 + 1), { x: ENV + 40, y: -60, dolly: -0.4 }, 'lin']); keys.push([C.end, { x: 800, y: -100, dolly: -1.05 }, 'io']);
  keys.sort((a, b) => a[0] - b[0]);
  const cam = camAt(keys, t);
  g.fillStyle = GPH; g.fillRect(0, 0, W, H); keyLight(g, { x: 260, y: 220, r: 1500, warm: 'rgba(220,205,255,0.12)' });
  layer(g, cam, 2.0, g2 => { g2.fillStyle = '#101116'; g2.fillRect(-5000, -3000, 13000, 4000); for (let x = -5000; x < 8000; x += 700) { g2.fillStyle = 'rgba(216,178,90,0.08)'; g2.beginPath(); g2.arc(x, -1300, 90, 0, TAU); g2.fill(); g2.fillRect(x - 3, -2400, 6, 1100); } }, { dof: 0.4 });   // hanging lamps far away
  layer(g, cam, 1, g2 => { desk(g2);
    g2.fillStyle = '#3B2E24'; rr(g2, COUNTER - 520, GR - 170, 1040, 50, 8); g2.fill();
    if (t < C.s5 + 0.3) { actor(g2, COUNTER - 250, GR - 210, 1.2, t, 'intern', SEED(), { pose: t < C.s4 ? 'shrug' : 'facepalm', mood: t < C.s4 ? 'think' : 'sweat', look: 1, talk: t > C.s3 && t < C.s3 + 2.2 });
      actor(g2, COUNTER + 250, GR - 210, 1.2, t, 'staff', SEED() + 'pm', { pose: t > C.s3 + 2.4 ? 'point' : 'stand', mood: 'smug', look: -1, alpha: seg(t, C.s3 + 0.2, C.s3 + 0.8) }); }
    const i = cur(t);
    sheet(g2, NOTE, 40, at(C.banW - 0.4, 0.8)(t), [['MAT', 'QTY', 'NEED'], ['STEEL-12', '500', '15.01'], ['BOLT-M8', '2000', '15.01']], 'Purchase request (Banf)', i === 4, -0.03);
    envelope(g2, ENV, 40, t < 2 ? 1 : Math.max(seg(t, 0, 0.6), 1), i === 0 || i === 5);
    sheet(g2, PAGE, 40, at(C.poW - 0.4, 0.8)(t), [['ITEM', 'MAT', 'QTY'], ['10', 'STEEL-12', '500'], ['20', 'BOLT-M8', '2000']], 'Items (Positionen)', i === 1);
    sheet(g2, SLIP, 40, at(C.etW - 0.4, 0.8)(t), [['ITEM', 'DATE', 'QTY'], ['10', '10.01', '300'], ['10', '20.01', '200']], 'Delivery dates', i === 2, -0.02);
    sheet(g2, FOLD, 40, at(C.beW - 0.4, 0.8)(t), [['EVENT', 'DOC', 'QTY'], ['GR 101', '5000012', '300'], ['Invoice', '5105600', '300']], 'PO history', i === 3, 0.03);
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(60,46,36,0.9)'; for (let x = -3400; x < 5800; x += 1100) { rr(g2, x, 980, 420, 140, 16); g2.fill(); } }, { dof: 0.8 });   // parcel stacks, blurred
  // ───── screen layer ─────
  bigLine(g, t);
  if (t < 2.0) {}
  else if (t < C.s2) pocket(g, ['EKKO = 2 German', 'words. Watch.'], 470, 70, t, 2.0, ['german']);
  else if (t < C.s3) pocket(g, ['Bonus at the end:', 'PO or contract?', 'one field says'], 470, 62, t, Math.max(2.0, C.s2), ['contract']);
  else if (t < C.s4) { pocket(g, ['Why EKKO', 'for a purchase order?'], 470, 70, t, C.s3, ['ekko']); label(g, CX, 1190, 'A letter to your supplier', 'envelope = who + when · page = what', at(C.letW - 0.1)(t)); }
  else if (t < C.s5) { pocket(g, ['Don\u2019t memorise.', 'Decode.'], 470, 80, t, C.s4, ['decode']); letterbox(g, t); }
  else if (t < C.s7) { decodePanel(g, t); stamps(g, Math.max(0, cur(t) + (t > (C[ITEMS[Math.max(0, cur(t))][4]] ?? 99) + 1.8 ? 1 : 0)), 1);
    if (t > C.vbW && t < C.etW) label(g, CX, 1120, 'Same as sales', 'VBAK / VBAP = header / item', at(C.vbW)(t)); }
  else if (t < C.s8) bonusCard(g, t);
  else { if (t < C.cmW) { decodePanel(g, t); stamps(g, t > C.knW + 1.8 ? 6 : 5, 1); }
    else { pocket(g, ['Decode it,', 'don\u2019t learn it'], 470, 74, t, C.cmW, ['decode']);
      label(g, CX, 960, 'Comment DECODE', 'free T-code decoder in your DMs', at(C.cmW)(t));
      followChip(g, 1210, 'Episode 6 · follow for episode 7', at(C.flW - 0.1)(t), { bg: PAPER, fg: INK, icon: VIO2, px: 30 }); } }
  seriesTag(g, 'SAP NAME DECODER · EP 6', { bg: 'rgba(22,23,28,0.88)', fg: PAPER, dot: VIO, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: VIO, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.letW = Math.max(s.t0 + 1.4, K(s, 'letter', 0.45)); return [['pop', s.t0 + 0.2], ['tick', C.letW]]; }),
  break: S(4, s => { C.listW = s.t0 + 0.2; C.postW = Math.max(s.t0 + 1.2, K(s, 'gone', 0.55)); return [['pop', C.listW], ['snap', C.postW]]; }),
  ekko: S(5, s => { C.koW = Math.max(s.t0 + 0.1, K(s, 'einkauf', 0.05) - 0.2); C.poW = Math.max(C.koW + 3.4, K(s, 'position', 0.55, C.koW) - 1.0); C.vbW = Math.max(C.poW + 2.4, K(s, 'same', 0.85, C.poW)); return [['tick', C.koW], ['tick', C.koW + 0.9], ['tick', C.poW + 0.9], ['pop', C.vbW]]; }),
  list: S(6, s => { C.etW = s.t0 + 0.1; C.beW = Math.max(C.etW + 3.4, K(s, 'bestellentwicklung', 0.4) - 1.0); C.banW = Math.max(C.beW + 3.4, K(s, 'banf', 0.72, C.beW) - 1.0); return [['tick', C.etW + 0.9], ['tick', C.beW + 0.9], ['tick', C.banW + 0.9]]; }),
  bonus: S(7, s => { C.fW = Math.max(s.t0 + 1.0, K(s, 'f', 0.35)); C.kW = Math.max(C.fW + 0.8, K(s, 'k', 0.55, C.fW)); C.lW = Math.max(C.kW + 0.8, K(s, 'l', 0.7, C.kW)); C.aW = Math.max(C.lW + 0.8, K(s, 'a', 0.85, C.lW)); return [['land', s.t0 + 0.1], ['tick', C.fW], ['tick', C.kW], ['tick', C.lW], ['tick', C.aW]]; }),
  recap: S(8, s => { C.knW = s.t0 + 0.2; C.cmW = Math.max(C.knW + 3.6, K(s, 'comment', 0.5)); C.flW = Math.max(C.cmW + 1.2, K(s, 'episode', 0.8, C.cmW)); return [['tick', C.knW + 0.9], ['pop', C.cmW], ['pop', C.flW]]; }),
};
