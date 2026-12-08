// three.js toolkit for 3D reels (8 Dec 2026). One persistent 3D world per reel, drawn by reel.js under the 2D slides
// (globalThis.WORLD3D.frame(t) -> canvas). Everything is a pure function of t, so parallel render workers agree.
// Look: ACES tone mapping, studio environment reflections, soft shadows, fog, bloom on emissive accents, film grain.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
export { THREE, RoundedBoxGeometry };

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
export const eio = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const eo = x => 1 - Math.pow(1 - clamp(x), 3);
export const back = (x, k = 1.7) => { x = clamp(x); return 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

export async function makeWorld({ w = 1080, h = 1920, bg = '#0b0d14', fog = [14, 46], exposure = 1.0, bloom = [0.55, 0.5, 0.82] } = {}) {
  await document.fonts.ready;
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(w, h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg); scene.fog = new THREE.Fog(bg, fog[0], fog[1]);
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.35;
  const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 200);
  const composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), bloom[0], bloom[1], bloom[2]); composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  return { THREE, renderer, scene, camera, composer, bloomPass, canvas };
}

// crisp text on a plane (CanvasTexture); returns { mesh, set(lines) }
export function label(text, { w = 2, h = 0.5, px = 120, color = '#F4F6FA', bg = null, font = 'InterTight', wt = 800, align = 'center', glow = 0, mono = false, lines = null } = {}) {
  const cw = 1024, ch = Math.round(cw * h / w), c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide, fog: false });
  mat.color = new THREE.Color(0.86 + glow * 0.1, 0.86 + glow * 0.1, 0.86 + glow * 0.1);   // stay under the bloom threshold
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  const set = (t2) => { const g = c.getContext('2d'); g.clearRect(0, 0, cw, ch);
    if (bg) { g.fillStyle = bg; const r = ch * 0.22; g.beginPath(); g.roundRect(4, 4, cw - 8, ch - 8, r); g.fill(); }
    const L = (Array.isArray(t2) ? t2 : [t2]); g.textBaseline = 'middle'; g.textAlign = align;
    L.forEach((ln, i) => { const it = typeof ln === 'string' ? { t: ln } : ln; const p = it.px || px;
      g.font = `${it.wt || wt} ${p}px ${it.mono || mono ? 'JBMono' : (it.font || font)}`; g.fillStyle = it.color || color;
      const y = ch / 2 + (i - (L.length - 1) / 2) * (it.gap || p * 1.15) + (it.dy || 0);
      g.fillText(it.t, align === 'center' ? cw / 2 : align === 'left' ? cw * 0.06 : cw * 0.94, y, cw * 0.9); });
    tex.needsUpdate = true; };
  set(lines || text); return { mesh, set, mat };
}

// a sheet of paper with a printed document on it (top face texture)
export function paper(lines, { w = 1.25, d = 1.7, accent = '#FFD23F' } = {}) {
  const cw = 760, ch = Math.round(cw * d / w), c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d');
  g.fillStyle = '#F7F5EF'; g.fillRect(0, 0, cw, ch); g.fillStyle = accent; g.fillRect(0, 0, cw, 26);
  g.fillStyle = '#1A1E28'; g.textBaseline = 'top'; let y = 70;
  lines.forEach((ln, i) => { const it = typeof ln === 'string' ? { t: ln } : ln; g.font = `${it.wt || (i ? 600 : 800)} ${it.px || (i ? 40 : 58)}px ${it.mono ? 'JBMono' : 'InterTight'}`; g.fillStyle = it.color || (i ? '#3B4456' : '#1A1E28'); g.fillText(it.t, 50, y, cw - 100); y += (it.px || (i ? 40 : 58)) * 1.55; });
  g.strokeStyle = '#D5DAE3'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(50, y + 30 + k * 52); g.lineTo(cw - 50 - (k % 3) * 90, y + 30 + k * 52); g.stroke(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const side = new THREE.MeshStandardMaterial({ color: '#EDEAE2', roughness: 0.9 });
  const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, color: '#cfcdc6' });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.025, d), [side, side, top, side, side, side]); m.castShadow = true; return m;
}

export function grain(g, t, a = 0.05) {   // light animated film grain over the 3D frame (cheap: random dots)
  const W = g.canvas.width, H = g.canvas.height; let s = Math.floor(t * 30) * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  g.save(); g.globalAlpha = a; for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() > 0.5 ? '#fff' : '#000'; g.fillRect(rnd() * W, rnd() * H, 2, 2); } g.restore();
}

// camera keyframes: [[t, pos:Vector3, look:Vector3, fov?]] -> eased pose at time t
export function camPath(keys) {
  return t => { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
    const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]; const k = b === a ? 0 : eio(seg(t, a[0], b[0]));
    return { pos: a[1].clone().lerp(b[1], k), look: a[2].clone().lerp(b[2], k), fov: lerp(a[3] || 38, b[3] || 38, k) }; };
}
