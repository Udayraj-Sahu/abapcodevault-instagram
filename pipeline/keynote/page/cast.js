// cast.js — build a NEW cast for every reel (user rule 5 Dec 2026: every reel has its own characters, story and scenes).
// character(g, x, y, s, t, look, o) draws one person from a look object; castLook(role, seed) makes a random look for a
// role. Original flat-cartoon designs. o: { mood, pose, alpha, label, labelColor, look: eye direction -1..1, talk }
//   look = { skin, hair, hairStyle, outfit, color, color2, prop, glasses, beard, helmet, tall, wide, earrings }
//   hairStyle: short | side | long | bun | curly | ponytail | bald | spiky | cap
//   outfit:    hoodie | blazer | shirt | tee | kurta | vest | apron | uniform | saree-top | sweater
//   prop:      laptop | clipboard | phone | box | cup | calculator | invoice | tablet | keys | none
//   pose:      stand | wave | point | panic (hands on head) | cross (arms crossed) | cheer (both up) | type | shrug | facepalm
//   mood:      neutral | happy | shock | dead | cry | sad | smug | angry | sweat | wink | think
import * as E from './engine.js';
const { TAU, rr } = E;
const ACC = (globalThis.STYLE || {}).accent || '#B7F34A';
const SKIN = ['#E6BE98', '#D9A77F', '#C68E64', '#AD7650', '#8E5B3B', '#6E4329'];   // char step 4 (29 Dec 2026): realistic Indian skin tones, wheatish to deep brown
const HAIR = ['#1A1A1E', '#2E211B', '#4A3326', '#6B4A2B', '#8C8C8C', '#C9A15A', '#3B2A4A'];
const CLOTH = ['#1F2D52', '#2E3646', '#7A2E3B', '#2F5D50', '#5B4B8A', '#8A5A2B', '#33415C', '#6E2C5E', '#25484F', '#4E5D2F', '#B54A3C', '#D9D3C7'];
const PANTS = ['#1F2A44', '#B49E74', '#1C1D22', '#3D5A80', '#4A4E58'];   // navy, khaki, black, denim, charcoal (char step 3)
const OUT = 'rgba(8,10,16,.55)';   // thin dark outline
const H = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const pickS = (arr, seed, k) => arr[(H(seed + ':' + k)) % arr.length];

/** Random-but-stable look for a role. Same (role, seed) → same person; change seed per reel → a new person. */
export function castLook(role = 'staff', seed = 'x') {
  const P = (k, a) => pickS(a, role + seed, k), r = H(role + seed);
  const base = { skin: P('sk', SKIN), hair: P('hc', HAIR), color: P('c1', CLOTH), color2: P('c2', CLOTH), glasses: r % 3 === 0, beard: r % 5 === 1, tall: 0.92 + (r % 17) / 100, wide: 0.9 + (r % 13) / 60, earrings: false };
  const fem = r % 2 === 0;
  base.hairStyle = fem ? P('hf', ['long', 'bun', 'ponytail', 'curly', 'long']) : P('hm', ['short', 'side', 'spiky', 'curly', 'bald', 'short']);
  base.moustache = !fem && (r % 7 === 2 || r % 7 === 4 || base.beard);   // char step 2: moustache option (common for Indian men)
  base.lashes = fem;
  if (r % 9 !== 0) base.hair = P('hi', ['#141417', '#1A1A1E', '#22191A', '#2E211B', '#3A2A20']);   // char step 4: mostly black / dark-brown hair
  base.lanyard = ['dev', 'intern', 'staff', 'boss', 'sales', 'accountant', 'buyer', 'auditor'].includes(role) && r % 3 !== 2;
  if (fem) { base.beard = false; base.earrings = r % 4 === 0; }
  if (['boss', 'ceo', 'auditor'].includes(role) && r % 3 !== 1) base.greyHair = true;   // salt-and-pepper for senior roles
  const R = {
    dev:        { outfit: P('o', ['hoodie', 'tee', 'sweater']), prop: 'laptop' },
    intern:     { outfit: P('o', ['tee', 'shirt', 'sweater']), prop: P('p', ['phone', 'tablet', 'clipboard']) },
    boss:       { outfit: 'blazer', prop: P('p', ['phone', 'cup', 'none']) },
    ceo:        { outfit: 'blazer', prop: 'none', glasses: true },
    customer:   { outfit: P('o', ['shirt', 'kurta', 'sweater', 'tee']), prop: P('p', ['phone', 'invoice']) },
    sales:      { outfit: P('o', ['blazer', 'shirt']), prop: P('p', ['phone', 'clipboard']) },
    warehouse:  { outfit: 'vest', prop: P('p', ['box', 'clipboard', 'tablet']), helmet: true },
    driver:     { outfit: 'uniform', prop: 'keys', hairStyle: fem ? base.hairStyle : 'cap' },
    accountant: { outfit: P('o', ['shirt', 'sweater', 'saree-top']), prop: 'calculator', glasses: true },
    buyer:      { outfit: P('o', ['shirt', 'blazer']), prop: 'clipboard' },
    auditor:    { outfit: 'blazer', prop: 'clipboard', glasses: true },
    vendor:     { outfit: P('o', ['kurta', 'shirt']), prop: 'invoice' },
    shopkeeper: { outfit: 'apron', prop: 'box' },
    staff:      { outfit: P('o', ['shirt', 'tee', 'sweater']), prop: 'none' },
  }[role] || {};
  const o = { ...base, ...R }; if (['vest', 'apron', 'uniform', 'kurta'].includes(o.outfit)) o.lanyard = false; return o;
}

const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
// char step 2 (face): eyebrows always (shaped by mood), a small nose, lashes and moustache options
function features(g, t, mood, ex, L) {
  const brow = L.greyHair ? '#5E6068' : (L.hair === '#C9A15A' ? '#7A5A2A' : '#1E1A1A');
  g.strokeStyle = brow; g.lineWidth = 4.5; g.lineCap = 'round';
  if (mood !== 'shock' && mood !== 'angry') {
    const lift = { sad: [5, -4], cry: [5, -4], dead: [0, 0], think: [-6, 2], smug: [-3, 1], happy: [-2, -2], sweat: [3, -3] }[mood] || [0, 0];
    [-1, 1].forEach(sd => { const ix = sd * 8 + ex, ox = sd * 26 + ex, lf = sd > 0 && mood === 'think' ? -6 : lift[0];
      g.beginPath(); g.moveTo(ix, -13 + lf * 0.2 + lift[1]); g.quadraticCurveTo(sd * 17 + ex, -19 + lf * 0.5, ox, -14 + lf); g.stroke(); });
  }
  if (L.lashes && !['dead', 'shock'].includes(mood)) { g.strokeStyle = '#14161C'; g.lineWidth = 2.5;
    [-1, 1].forEach(sd => { const cx = sd * 16 + ex; g.beginPath(); g.moveTo(cx + sd * 4, -1); g.lineTo(cx + sd * 9, -5); g.moveTo(cx + sd * 6, 1); g.lineTo(cx + sd * 11, -1); g.stroke(); }); }
  g.strokeStyle = shade(L.skin, 0.72); g.lineWidth = 3; g.beginPath(); g.moveTo(ex * 0.7 + 1, 2); g.quadraticCurveTo(ex * 0.7 + 6, 12, ex * 0.7 - 2, 13); g.stroke();
  if (L.moustache && mood !== 'shock') { g.fillStyle = L.greyHair ? '#6B6D74' : L.hair; g.beginPath();
    g.moveTo(ex * 0.5, 16); g.quadraticCurveTo(-10 + ex * 0.5, 13, -17 + ex * 0.5, 21); g.quadraticCurveTo(-8 + ex * 0.5, 19, ex * 0.5, 20);
    g.quadraticCurveTo(8 + ex * 0.5, 19, 17 + ex * 0.5, 21); g.quadraticCurveTo(10 + ex * 0.5, 13, ex * 0.5, 16); g.fill(); }
}

function face(g, t, mood, ex, skin, happy) {
  const bl = (Math.floor(t * 0.7) % 4 === 0 && (t * 0.7 % 1) < 0.08) ? 0.15 : 1;
  g.fillStyle = '#14161C'; g.strokeStyle = '#14161C';
  if (mood === 'dead') { g.lineWidth = 4; [-16, 16].forEach(dx => { g.beginPath(); g.moveTo(dx + ex - 7, -3); g.lineTo(dx + ex + 7, 11); g.moveTo(dx + ex + 7, -3); g.lineTo(dx + ex - 7, 11); g.stroke(); }); }
  else if (mood === 'shock') { g.beginPath(); g.arc(-16 + ex, 2, 8, 0, TAU); g.arc(16 + ex, 2, 8, 0, TAU); g.fill(); g.fillStyle = skin; g.beginPath(); g.arc(-14 + ex, 0, 2.5, 0, TAU); g.arc(18 + ex, 0, 2.5, 0, TAU); g.fill(); g.fillStyle = '#14161C'; }
  else if (mood === 'smug') { g.fillRect(-22 + ex, 3, 12, 4); g.fillRect(10 + ex, 3, 12, 4); }
  else if (mood === 'wink') { g.beginPath(); g.arc(-16 + ex, 4, 5.5, 0, TAU); g.fill(); g.fillRect(10 + ex, 3, 12, 4); }
  else if (mood === 'think') { g.beginPath(); g.arc(-14 + ex + 4, 0, 5, 0, TAU); g.arc(18 + ex + 4, 0, 5, 0, TAU); g.fill(); }
  else { g.save(); g.scale(1, bl); g.beginPath(); g.arc(-16 + ex, 4 / bl, 5.5, 0, TAU); g.arc(16 + ex, 4 / bl, 5.5, 0, TAU); g.fill(); g.restore(); }
  g.lineWidth = 3.5; g.beginPath();
  if (mood === 'shock') { g.ellipse(ex * 0.5, 24, 9, 12, 0, 0, TAU); g.fill(); }
  else if (mood === 'dead' || mood === 'cry' || mood === 'sad') { g.arc(ex * 0.5, 32, 12, 1.2 * Math.PI, 1.8 * Math.PI); g.stroke(); }
  else if (mood === 'smug' || mood === 'wink') { g.moveTo(-8 + ex, 22); g.quadraticCurveTo(6 + ex, 26, 16 + ex, 14); g.stroke(); }
  else if (mood === 'think' || mood === 'angry') { g.moveTo(-8 + ex, 22); g.lineTo(10 + ex, 22); g.stroke(); }
  else { g.arc(ex * 0.5, 16, 12 + happy * 4, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); }
  if (mood === 'cry') { g.fillStyle = '#7FB8FF'; [-16, 16].forEach(dx => { const k = (t * 1.5 + (dx > 0 ? 0.5 : 0)) % 1; g.beginPath(); g.ellipse(dx + ex, 14 + k * 30, 4, 7, 0, 0, TAU); g.fill(); }); }
  if (mood === 'shock' || mood === 'angry') { g.lineWidth = 4; g.beginPath(); const up = mood === 'shock' ? -8 : 4, dn = mood === 'angry' ? -6 : 0;
    g.moveTo(-26 + ex, -14 + up); g.lineTo(-8 + ex, -14 - dn); g.moveTo(26 + ex, -14 + up); g.lineTo(8 + ex, -14 - dn); g.stroke(); }
  if (mood === 'sweat') { g.fillStyle = '#7FB8FF'; g.beginPath(); g.ellipse(40, -24 + (t * 20 % 20), 6, 10, 0, 0, TAU); g.fill(); }
}

function hair(g, L, behind) {
  const c = L.hair, st = L.hairStyle; g.fillStyle = c;
  if (behind) {   // hair that falls behind the head
    if (st === 'long') { rr(g, -50, -20, 100, 92, 30); g.fill(); }
    if (st === 'ponytail') { g.beginPath(); g.ellipse(46, 10, 14, 34, -0.4, 0, TAU); g.fill(); }
    return;
  }
  g.beginPath();
  if (st === 'bald') { g.globalAlpha *= 0.25; g.arc(0, -8, 46, Math.PI * 1.15, Math.PI * 1.85); g.fill(); return; }
  if (st === 'spiky') { for (let k = -4; k <= 4; k++) { g.moveTo(k * 11 - 9, -30); g.lineTo(k * 11, -62 - (k % 2) * 8); g.lineTo(k * 11 + 9, -30); } g.fill(); g.beginPath(); g.arc(0, -12, 47, Math.PI * 1.05, Math.PI * 1.95); g.fill(); return; }
  if (st === 'curly') { for (let k = 0; k < 9; k++) { const a = Math.PI * (1.0 + k / 8); g.moveTo(Math.cos(a) * 42, -6 + Math.sin(a) * 42); g.arc(Math.cos(a) * 42, -6 + Math.sin(a) * 42, 16, 0, TAU); } g.fill(); return; }
  if (st === 'side') { g.arc(0, -12, 48, Math.PI * 1.0, Math.PI * 1.95); g.fill(); g.beginPath(); g.ellipse(-22, -30, 30, 14, -0.4, 0, TAU); g.fill(); return; }
  if (st === 'bun') { g.arc(0, -14, 47, Math.PI, Math.PI * 2); g.fill(); g.beginPath(); g.arc(0, -62, 20, 0, TAU); g.fill(); return; }
  if (st === 'cap') { g.fillStyle = L.color2; g.arc(0, -14, 49, Math.PI, Math.PI * 2); g.fill(); rr(g, -6, -22, 70, 12, 6); g.fill(); return; }
  g.arc(0, -14, 47, Math.PI, Math.PI * 2); g.fill();   // short / long / ponytail top
  if (L.greyHair) { g.strokeStyle = 'rgba(235,235,240,.55)'; g.lineWidth = 2.5; for (let k = 0; k < 7; k++) { const a = Math.PI * (1.12 + k * 0.11);
    g.beginPath(); g.moveTo(Math.cos(a) * 26, -14 + Math.sin(a) * 26); g.lineTo(Math.cos(a) * 44, -14 + Math.sin(a) * 44); g.stroke(); } }
}

/** Draw one character. */
export function character(g, x, y, s, t, L, o = {}) {
  const { mood = 'neutral', pose = 'stand', alpha = 1, label = '', labelColor = ACC } = o; const happy = mood === 'happy' ? 1 : 0;
  const ex = (o.look || 0) * 6, bob = Math.sin(t * 3.2 + (H(L.color + L.skin) % 7)) * 4 * s;
  // ground shadow (char step 3): stays on the floor while the body bobs, shrinks a little as it rises
  g.save(); g.globalAlpha *= alpha * 0.32; g.fillStyle = '#000'; g.beginPath();
  g.ellipse(x, y + 160 * s * (L.tall || 1), 62 * s * (L.wide || 1) * (1 - bob / (s * 60)), 11 * s, 0, 0, TAU); g.fill(); g.restore();
  g.save(); g.globalAlpha *= alpha; g.translate(x, y + bob); g.scale(s * (L.wide || 1), s * (L.tall || 1));
  // legs + shoes (char step 3): trousers in their own colour, thin dark outline, shoes with a toe and a sole
  const pants = L.pants || (L.outfit === 'kurta' ? '#D9D3C7' : PANTS[H(L.color + L.skin + L.hair) % PANTS.length]);
  g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 20; g.beginPath(); g.moveTo(-20, 70); g.lineTo(-22, 148); g.moveTo(20, 70); g.lineTo(22, 148); g.stroke();
  g.strokeStyle = pants; g.lineWidth = 16; g.beginPath(); g.moveTo(-20, 70); g.lineTo(-22, 148); g.moveTo(20, 70); g.lineTo(22, 148); g.stroke();
  g.strokeStyle = shade(pants, 0.78); g.lineWidth = 2; g.beginPath(); g.moveTo(-17, 90); g.lineTo(-18, 140); g.moveTo(23, 90); g.lineTo(24, 140); g.stroke();   // crease on the shaded side
  const shoe = L.shoes || (H(L.hair + L.color2) % 3 === 0 ? '#5A3A24' : '#15171C');
  [-1, 1].forEach(sd => { g.save(); g.scale(sd, 1); const sh = new Path2D();   // heel at the inside, rounded toe pointing out
    sh.moveTo(8, 160); sh.lineTo(8, 146); sh.quadraticCurveTo(12, 139, 26, 139); sh.quadraticCurveTo(44, 140, 47, 152); sh.quadraticCurveTo(48, 160, 42, 160); sh.closePath();
    g.fillStyle = shoe; g.fill(sh); g.strokeStyle = OUT; g.lineWidth = 2; g.stroke(sh);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.ellipse(32, 145, 7, 3, -0.2, 0, TAU); g.fill();   // toe shine (light from top-left)
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(8, 157, 38, 3); g.restore(); });
  // neck (char step 1, 5 Dec 2026: real proportions)
  g.fillStyle = L.skin; rr(g, -13, -60, 26, 28, 8); g.fill(); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(-13, -42, 26, 6);
  // tapered torso: wide rounded shoulders, narrower waist (kurta: longer, flared hem)
  const body = L.color, kurta = L.outfit === 'kurta', hem = kurta ? 112 : 80, hw = kurta ? 52 : 44;
  const torso = new Path2D(); torso.moveTo(-40, -42); torso.quadraticCurveTo(-60, -42, -60, -22); torso.lineTo(-hw, hem - 10);
  torso.quadraticCurveTo(-hw, hem, -hw + 10, hem); torso.lineTo(hw - 10, hem); torso.quadraticCurveTo(hw, hem, hw, hem - 10);
  torso.lineTo(60, -22); torso.quadraticCurveTo(60, -42, 40, -42); torso.closePath();
  g.fillStyle = body; g.fill(torso); g.strokeStyle = OUT; g.lineWidth = 2.5; g.stroke(torso);
  if (kurta) { g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -40); g.lineTo(0, 20); g.stroke(); }
  g.save(); g.clip(torso);   // outfit details stay inside the tapered torso
  if (L.outfit === 'blazer') { g.fillStyle = '#E8ECF4'; g.beginPath(); g.moveTo(-20, -40); g.lineTo(0, 10); g.lineTo(20, -40); g.closePath(); g.fill();
    g.fillStyle = L.color2; g.beginPath(); g.moveTo(-5, -30); g.lineTo(5, -30); g.lineTo(3, 6); g.lineTo(-3, 6); g.fill(); }
  if (L.outfit === 'hoodie') { g.strokeStyle = ACC; g.lineWidth = 4; g.beginPath(); g.moveTo(-14, -30); g.lineTo(-14, 10); g.moveTo(14, -30); g.lineTo(14, 10); g.stroke(); g.fillStyle = 'rgba(255,255,255,.06)'; rr(g, -34, 30, 68, 30, 10); g.fill(); }
  if (L.outfit === 'shirt') { g.fillStyle = 'rgba(255,255,255,.18)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(0, -24 + k * 22, 3, 0, TAU); g.fill(); } g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-18, -40); g.lineTo(0, -26); g.lineTo(18, -40); g.stroke(); }
  if (L.outfit === 'tee') { g.fillStyle = L.color2; g.beginPath(); g.arc(0, 10, 18, 0, TAU); g.fill(); }
  if (L.outfit === 'vest') { g.fillStyle = '#F2C230'; rr(g, -58, -40, 40, 120, 18); g.fill(); rr(g, 18, -40, 40, 120, 18); g.fill(); g.fillStyle = '#E8ECF4'; g.fillRect(-58, 18, 40, 8); g.fillRect(18, 18, 40, 8); }
  if (L.outfit === 'apron') { g.fillStyle = '#E8DCC8'; rr(g, -40, -10, 80, 96, 12); g.fill(); g.fillStyle = L.color2; rr(g, -16, 20, 32, 22, 6); g.fill(); }
  if (L.outfit === 'uniform') { g.fillStyle = L.color2; g.fillRect(-58, -6, 116, 10); g.fillStyle = '#F2C230'; rr(g, 22, -24, 22, 14, 3); g.fill(); }
  if (['tee', 'hoodie', 'sweater'].includes(L.outfit)) { g.strokeStyle = shade(body, 0.7); g.lineWidth = 7; g.beginPath(); g.arc(0, -44, 18, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }   // ribbed neckline
  if (L.outfit === 'sweater') { g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-50, -8 + k * 26); g.lineTo(50, -8 + k * 26); g.stroke(); } }
  if (L.outfit === 'saree-top') { g.fillStyle = L.color2; g.beginPath(); g.moveTo(-58, -30); g.lineTo(40, -40); g.lineTo(58, 70); g.lineTo(30, 80); g.closePath(); g.fill(); }
  if (L.lanyard) { g.strokeStyle = L.color2 === body ? '#C8372D' : L.color2; g.lineWidth = 5; g.beginPath(); g.moveTo(-14, -42); g.lineTo(-4, 14); g.moveTo(14, -42); g.lineTo(4, 14); g.stroke();   // char step 4: office ID lanyard
    g.fillStyle = '#F4F6F8'; g.beginPath(); g.roundRect(-15, 12, 30, 40, 5); g.fill(); g.strokeStyle = OUT; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#2F6FB2'; g.fillRect(-15, 12, 30, 9); g.fillStyle = '#B9C2CC'; g.fillRect(-9, 25, 10, 12); g.fillRect(3, 27, 8, 3); g.fillRect(3, 33, 8, 3); }
  const lit = g.createLinearGradient(-60, -42, 50, hem); lit.addColorStop(0, 'rgba(255,255,255,.13)'); lit.addColorStop(0.45, 'rgba(255,255,255,0)'); lit.addColorStop(1, 'rgba(0,0,0,.22)');
  g.fillStyle = lit; g.fillRect(-70, -50, 140, hem + 60);   // soft shading, light from top-left (char step 3)
  g.restore();
  // arms by pose: two-part arms (upper arm + forearm bending at the elbow) and hands with a thumb (char step 1)
  const sleeve = L.outfit === 'vest' ? '#E8ECF4' : body, w = Math.sin(t * 12) * 0.45;
  const arm = (side, a1, a2, l1 = 40, l2 = 38) => { g.save(); g.translate(side * 52, -26); g.rotate(a1); g.lineCap = 'round';
    g.strokeStyle = OUT; g.lineWidth = 25; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, l1); g.stroke();
    g.strokeStyle = sleeve; g.lineWidth = 21; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, l1); g.stroke();
    g.translate(0, l1); g.rotate(a2 - a1);
    g.strokeStyle = OUT; g.lineWidth = 21; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, l2); g.stroke();
    g.strokeStyle = L.outfit === 'tee' ? L.skin : sleeve; g.lineWidth = 17; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, l2); g.stroke();
    if (['blazer', 'shirt'].includes(L.outfit)) { g.strokeStyle = '#E8ECF4'; g.lineWidth = 17; g.lineCap = 'butt'; g.beginPath(); g.moveTo(0, l2 - 7); g.lineTo(0, l2 - 1); g.stroke(); g.lineCap = 'round'; }   // shirt cuff
    g.fillStyle = L.skin; g.beginPath(); g.ellipse(0, l2 + 7, 9.5, 11.5, 0, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(-side * 8, l2 + 1, 4, 7.5, side * 0.6, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-6, l2 + 12); g.lineTo(6, l2 + 12); g.stroke(); g.restore(); };
  if (pose === 'wave') { arm(-1, 0.22, 0.08); arm(1, -1.9, -2.9 + w); }
  else if (pose === 'point') { arm(-1, 0.22, 0.08); arm(1, -1.45, -1.58, 42, 44); }
  else if (pose === 'panic') { arm(-1, 2.2, 3.65); arm(1, -2.2, -3.65); }
  else if (pose === 'cheer') { arm(-1, 2.55, 2.95 - w * 0.3); arm(1, -2.55, -2.95 + w * 0.3); }
  else if (pose === 'shrug') { arm(-1, 0.95, 2.3, 38, 34); arm(1, -0.95, -2.3, 38, 34); }
  else if (pose === 'facepalm') { arm(-1, 0.22, 0.08); arm(1, -2.2, 1.95, 44, 62); }
  else if (pose === 'cross') { arm(-1, 0.25, -1.45, 36, 50); arm(1, -0.25, 1.45, 36, 50); }
  else if (pose === 'type') { arm(-1, 0.15, -0.9); arm(1, -0.15, 0.9); }
  else { arm(-1, 0.2, 0.06); arm(1, -0.2, -0.06); }
  // prop
  const pr = L.prop;
  if (pr === 'laptop') { g.fillStyle = '#C9CEDA'; rr(g, -44, 36, 88, 52, 6); g.fill(); g.fillStyle = ACC; g.beginPath(); g.arc(0, 62, 7, 0, TAU); g.fill(); }
  if (pr === 'clipboard') { g.fillStyle = '#C9A86A'; rr(g, -92, 26, 40, 54, 5); g.fill(); g.fillStyle = '#F4F1E8'; rr(g, -88, 34, 32, 40, 3); g.fill(); }
  if (pr === 'phone' && pose !== 'panic') { g.fillStyle = '#14161C'; rr(g, -96, 18, 28, 50, 6); g.fill(); g.fillStyle = ACC; rr(g, -92, 24, 20, 36, 3); g.fill(); }
  if (pr === 'box') { g.fillStyle = '#B88A55'; rr(g, -50, 20, 100, 70, 6); g.fill(); g.strokeStyle = '#8A6338'; g.lineWidth = 4; g.beginPath(); g.moveTo(-50, 40); g.lineTo(50, 40); g.stroke(); }
  if (pr === 'cup') { g.fillStyle = '#F4F1E8'; rr(g, -96, 28, 30, 38, 6); g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-84, 22); g.quadraticCurveTo(-78, 10, -84, 0); g.stroke(); }
  if (pr === 'calculator') { g.fillStyle = '#3B4456'; rr(g, -94, 20, 40, 56, 6); g.fill(); g.fillStyle = '#B8E0C8'; rr(g, -90, 26, 32, 14, 2); g.fill(); g.fillStyle = '#C9CEDA'; for (let k = 0; k < 6; k++) g.fillRect(-90 + (k % 3) * 11, 46 + Math.floor(k / 3) * 12, 8, 8); }
  if (pr === 'invoice') { g.fillStyle = '#FBFAF6'; rr(g, -96, 10, 40, 62, 3); g.fill(); g.fillStyle = '#9AA3B5'; for (let k = 0; k < 4; k++) g.fillRect(-90, 22 + k * 11, 26, 3); }
  if (pr === 'tablet') { g.fillStyle = '#14161C'; rr(g, -98, 14, 44, 62, 6); g.fill(); g.fillStyle = '#2E6BFF'; rr(g, -94, 18, 36, 52, 3); g.fill(); }
  if (pr === 'keys') { g.strokeStyle = '#C9CEDA'; g.lineWidth = 4; g.beginPath(); g.arc(-80, 40, 10, 0, TAU); g.moveTo(-80, 50); g.lineTo(-80, 70); g.stroke(); }
  // head
  g.translate(0, -96);
  if (L.greyHair && L.hair !== '#8C8C8C') L = { ...L, hair: '#4A4B52' };   // salt-and-pepper base
  hair(g, L, true);
  g.fillStyle = L.skin; [-1, 1].forEach(sd => { g.beginPath(); g.ellipse(sd * 45, 6, 9, 13, 0, 0, TAU); g.fill(); });   // ears (char step 2)
  g.fillStyle = shade(L.skin, 0.8); [-1, 1].forEach(sd => { g.beginPath(); g.ellipse(sd * 46, 6, 4, 7, 0, 0, TAU); g.fill(); });
  g.fillStyle = L.skin; g.beginPath(); g.ellipse(0, 1, 44, 49, 0, 0, TAU); g.fill(); g.strokeStyle = OUT; g.lineWidth = 2.5; g.stroke();   // slightly oval head + outline
  { const hl = g.createRadialGradient(-16, -18, 6, 0, 1, 52); hl.addColorStop(0, 'rgba(255,255,255,.10)'); hl.addColorStop(0.6, 'rgba(255,255,255,0)'); hl.addColorStop(1, 'rgba(0,0,0,.10)');
    g.fillStyle = hl; g.beginPath(); g.ellipse(0, 1, 44, 49, 0, 0, TAU); g.fill(); }   // soft face shading (char step 3)
  if (L.beard) { g.fillStyle = L.hair; g.beginPath(); g.arc(0, 8, 44, 0.15 * Math.PI, 0.85 * Math.PI); g.quadraticCurveTo(0, 30, 38, 20); g.fill(); }
  hair(g, L, false);
  if (L.helmet) { g.fillStyle = '#F2C230'; g.beginPath(); g.arc(0, -12, 50, Math.PI, Math.PI * 2); g.fill(); rr(g, -58, -16, 116, 12, 6); g.fill(); }
  if (L.earrings) { g.fillStyle = ACC; g.beginPath(); g.arc(-46, 20, 5, 0, TAU); g.arc(46, 20, 5, 0, TAU); g.fill(); }
  face(g, t, mood, ex, L.skin, happy); features(g, t, mood, ex, L);
  if (L.glasses) { g.strokeStyle = '#14161C'; g.lineWidth = 3; g.beginPath(); g.arc(-16 + ex, 4, 12, 0, TAU); g.moveTo(28 + ex, 4); g.arc(16 + ex, 4, 12, 0, TAU); g.moveTo(-4 + ex, 4); g.lineTo(4 + ex, 4); g.stroke(); }
  if (o.talk) { const k = (Math.sin(t * 18) + 1) / 2; g.fillStyle = '#14161C'; g.beginPath(); g.ellipse(ex * 0.5, 22, 7, 3 + k * 6, 0, 0, TAU); g.fill(); }
  g.restore();
  if (label) { g.save(); g.globalAlpha *= alpha; g.font = E.font(30 * Math.max(0.8, s), 700); g.fillStyle = labelColor; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, x, y + 190 * s * (L.tall || 1) + bob); g.restore(); }
}

/** Shortcut: draw a role with a per-reel random look. seed = the reel slug (new cast every reel). */
export function actor(g, x, y, s, t, role, seed, o = {}) { return character(g, x, y, s, t, castLook(role, seed), o); }
