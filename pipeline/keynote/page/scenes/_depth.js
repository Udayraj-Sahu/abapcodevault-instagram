// 2.5D depth toolkit (8 Dec 2026, user brief "cinematic 2.5D reels"): flat 2D layers placed at a depth, a camera that
// pans / tilts / dollies through them, so near layers move and grow faster than far ones (real parallax), depth-of-field
// blur away from the focus plane, one key light that sets every shadow, paper grain. Pure functions of t (parallel workers).
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
export const eio = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const eo = x => 1 - Math.pow(1 - clamp(x), 3);
export const ei = x => clamp(x) * clamp(x) * clamp(x);
export const back = (x, k = 1.7) => { x = clamp(x); return 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2); };
export const W = 1080, H = 1920, CX = 540, CY = 960;

// camera keys: [t, {x, y, dolly, rot}] eased (ease per key: 'io' | 'o' | 'i' | 'lin')
export function camAt(keys, t) {
  let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const e = { io: eio, o: eo, i: ei, lin: x => x }[b[2] || 'io'];
  const k = a === b ? 0 : e(seg(t, a[0], b[0])), A = a[1], B = b[1];
  return { x: lerp(A.x || 0, B.x || 0, k), y: lerp(A.y || 0, B.y || 0, k), dolly: lerp(A.dolly || 0, B.dolly || 0, k), rot: lerp(A.rot || 0, B.rot || 0, k), focus: lerp(A.focus ?? 1, B.focus ?? 1, k) };
}
// draw a layer at depth d (1 = subject plane, >1 farther, <1 nearer). World units = screen px at d = 1, dolly 0.
export function layer(g, cam, d, fn, { dof = 1, blurMax = 18 } = {}) {
  const s = 1 / Math.max(0.08, d - cam.dolly);
  const blur = Math.min(blurMax, Math.abs(d - cam.focus) * 9 * dof);
  g.save(); g.translate(CX, CY); g.rotate(cam.rot * (d < 1 ? 1.4 : d > 2 ? 0.4 : 1)); g.scale(s, s); g.translate(-cam.x, -cam.y);
  if (blur > 0.6) {   // cheap depth blur: render this layer at low resolution, then scale it up (smooth) = soft focus
    g.restore(); const k = Math.max(0.12, Math.min(0.6, 1.6 / blur)), lw = Math.ceil(W * k), lh = Math.ceil(H * k);
    const off = cached('blur' + lw + 'x' + lh, lw, lh, () => {}); const o = off.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, lw, lh);
    o.save(); o.scale(k, k); o.translate(CX, CY); o.rotate(cam.rot * (d < 1 ? 1.4 : d > 2 ? 0.4 : 1)); o.scale(s, s); o.translate(-cam.x, -cam.y); fn(o, s); o.restore();
    g.save(); g.imageSmoothingQuality = 'high'; g.drawImage(off, 0, 0, W, H); g.restore(); return;
  }
  fn(g, s); g.restore();
}
// key light from the upper left: soft drop shadow for a cut-out at height h (px above the surface)
export function lift(g, h = 20, a = 0.42) { g.shadowColor = `rgba(4,8,18,${a})`; g.shadowBlur = h * 1.6; g.shadowOffsetX = h * 0.55; g.shadowOffsetY = h * 0.9; }
export function flat(g) { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetX = 0; g.shadowOffsetY = 0; }
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
export function txt(g, s, x, y, px, { wt = 800, fam = 'InterTight', color = '#fff', align = 'left', base = 'middle', ls = 0 } = {}) {
  g.font = `${wt} ${px}px ${fam}`; g.fillStyle = color; g.textAlign = align; g.textBaseline = base; if (ls) g.letterSpacing = ls + 'px'; g.fillText(s, x, y); if (ls) g.letterSpacing = '0px';
}
let GRAIN = null;
export function grain(g, t, a = 0.06) {   // pre-rendered grain tile, plain alpha blend (cheap), changes 8x a second (also keeps the video small)
  if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 256; const c = GRAIN.getContext('2d'); const im = c.createImageData(256, 256); let s = 99;
    for (let i = 0; i < im.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = s % 2 ? 255 : 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = (s >> 3) % 90; } c.putImageData(im, 0, 0); }
  g.save(); g.globalAlpha = a * 0.6; const f = Math.floor(t * 8);
  g.translate(-(f * 37) % 256, -(f * 61) % 256); g.fillStyle = g.createPattern(GRAIN, 'repeat'); g.fillRect(0, 0, W + 256, H + 256); g.restore();
}
// draw-once cache: static artwork (with its shadows / blur baked in) is drawn into an offscreen canvas the first time
const CACHE = new Map();
export function cached(key, w, h, draw) {
  let c = CACHE.get(key); if (!c) { c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); CACHE.set(key, c); } return c;
}
export function keyLight(g, { x = 220, y = 260, r = 1500, warm = 'rgba(255,226,180,0.16)' } = {}) {   // warm key from the upper left + cool falloff
  const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, warm); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
}
export function vignette(g, a = 0.55) { const gr = g.createRadialGradient(CX, CY * 0.9, 300, CX, CY, 1250); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
// transitions between shots (screen space): call with the outgoing frame already drawn
export const TR = {
  whip(g, k, dir = 1) { const a = Math.sin(k * Math.PI); if (a <= 0) return; g.save(); g.globalAlpha = a * 0.9; g.filter = `blur(${(a * 40).toFixed(0)}px)`; g.drawImage(g.canvas, dir * a * 160, 0); g.restore(); },
  iris(g, k, x = CX, y = CY, draw) { /* reveal next shot through a growing circle: draw(g) paints the next shot */ g.save(); g.beginPath(); g.arc(x, y, eio(k) * 1500, 0, Math.PI * 2); g.clip(); draw(g); g.restore(); },
  flash(g, k) { const a = Math.max(0, 1 - k * 3); if (a > 0) { g.save(); g.fillStyle = `rgba(255,248,235,${a * 0.5})`; g.fillRect(0, 0, W, H); g.restore(); } },
};

// morph (8 Dec 2026): blend between two shapes' point lists (same length), so one object can become the next idea
export const morph = (A, B, k) => A.map((p, i) => [p[0] + (B[i][0] - p[0]) * k, p[1] + (B[i][1] - p[1]) * k]);

// ── Isometric map kit (user decision 22 Dec 2026): one big isometric board, the camera glides between dioramas. NO glow/bloom.
// World coords: x to the right-down, y to the left-down, z up (world units). isoPt maps them to the 2D world layer.
export const ISO = { a: Math.PI / 6, s: 1 };
export const isoPt = (x, y, z = 0) => [(x - y) * Math.cos(ISO.a) * ISO.s, ((x + y) * Math.sin(ISO.a) - z) * ISO.s];
const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f)))); return `rgb(${c[0]},${c[1]},${c[2]})`; };
// Solid extruded block: top face = col, left face darker, right face darker still, thin crisp edge line (no glow).
export function isoBox(g, x, y, z, w, d, h, col, { edge = 'rgba(255,255,255,0.18)', lw = 2 } = {}) {
  const P = (a, b, c) => isoPt(a, b, c), poly = (pts, fill) => { g.beginPath(); pts.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.fillStyle = fill; g.fill(); if (edge) { g.strokeStyle = edge; g.lineWidth = lw; g.stroke(); } };
  poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], shade(col, 0.72));   // left (front-left) face
  poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], shade(col, 0.55));   // right (front-right) face
  poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], col);                // top
}
// Flat tile / platform on the board (a diorama base).
export function isoTile(g, x, y, w, d, col, { z = 0, edge = 'rgba(255,255,255,0.12)', lw = 2 } = {}) { isoBox(g, x, y, z - 14, w, d, 14, col, { edge, lw }); }
// Grid on the floor of the board.
export function isoGrid(g, x0, y0, x1, y1, step, col = 'rgba(255,255,255,0.05)') { g.strokeStyle = col; g.lineWidth = 2;
  for (let x = x0; x <= x1; x += step) { const [a, b] = isoPt(x, y0), [c, d] = isoPt(x, y1); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  for (let y = y0; y <= y1; y += step) { const [a, b] = isoPt(x0, y), [c, d] = isoPt(x1, y); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } }
// Camera target for a diorama centred at board point (x, y, z): returns {x, y} for camAt keys.
export const isoCam = (x, y, z = 0) => { const [px, py] = isoPt(x, y, z); return { x: px, y: py }; };
