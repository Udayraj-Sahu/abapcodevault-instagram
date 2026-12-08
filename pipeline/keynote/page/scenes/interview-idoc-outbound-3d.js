// 3D test reel (8 Dec 2026, user asked for 3D that does not look cheap): "Interviewer asks: how does an IDoc leave SAP?"
// One continuous 3D world: the PO document rides a conveyor through four stations (NAST scanner, WE20 partner gate,
// ME10 process press, PORT gate) and becomes a sealed IDoc parcel that shoots out through a light tunnel to the vendor.
// The camera follows it station to station; the 2D layer only carries the title, one step card and the WE02 panel.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { tag, chrome } from './_o2c.js';
import { THREE, RoundedBoxGeometry, makeWorld, label, paper, camPath, grain, V, clamp, seg, eio, eo, back, lerp } from './_world3d.js';
const { E, T, fitPx, rich, cue, seqCues, X0, CW, ACC } = H_;
const { PAL, rr, rgba, TAU } = E;
const AMB = '#FFB020', GRN = '#2BE38A', RED = '#FF4D4D', CYAN = '#4FD8FF';
const C = {};   // cue times, filled by the scene plans (they all run in init, before the first frame)

// ─────────────── the world ───────────────
const Wd = await makeWorld({ bg: '#090b12', fog: [18, 70], exposure: 0.9, bloom: [0.42, 0.35, 0.92] });
const { scene, camera, composer } = Wd;
const STD = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.1, ...o });
const GLOW = (color, k = 3) => new THREE.MeshStandardMaterial({ color: '#000', emissive: color, emissiveIntensity: k });
const add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); scene.add(m); return m; };
const shadow = m => { m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return m; };

// lights: soft key, cool fill, warm rim
scene.add(new THREE.HemisphereLight('#c9d6ff', '#1a1208', 0.35));
const key = new THREE.DirectionalLight('#fff4e6', 2.0); key.position.set(7, 14, 6); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); key.shadow.radius = 6; key.shadow.bias = -0.0004;
key.target.position.set(0, 0, -10); scene.add(key, key.target);
const rim = new THREE.DirectionalLight('#8fb4ff', 1.1); rim.position.set(-8, 6, -20); scene.add(rim);

// floor with a faint grid
{ const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#0d1018'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(120,140,190,0.10)'; g.lineWidth = 2; for (let i = 0; i <= 512; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
  const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(20, 30); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const f = add(new THREE.Mesh(new THREE.PlaneGeometry(80, 120), STD('#ffffff', { map: tx, roughness: 0.55, metalness: 0.15 })), 0, 0, -14); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; }

// conveyor: belt with moving tread, rails with amber light strips, legs
const BELT_Y = 0.9, Z0 = 8, Z1 = -36;
const tread = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#1b1e26'; g.fillRect(0, 0, 64, 256);
  g.fillStyle = '#262a34'; for (let y = 0; y < 256; y += 32) g.fillRect(0, y, 64, 12); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 60); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const belt = add(new THREE.Mesh(new RoundedBoxGeometry(2.0, 0.22, Z0 - Z1, 4, 0.08), STD('#ffffff', { map: tread, roughness: 0.8 })), 0, BELT_Y - 0.11, (Z0 + Z1) / 2); belt.receiveShadow = true;
for (const x of [-1.15, 1.15]) {
  shadow(add(new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.34, Z0 - Z1, 3, 0.06), STD('#2a2f3b', { metalness: 0.7, roughness: 0.3 })), x, BELT_Y - 0.05, (Z0 + Z1) / 2));
  add(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, Z0 - Z1), GLOW(AMB, 1.3)), x * 1.13, BELT_Y + 0.1, (Z0 + Z1) / 2);
}
for (let z = Z0 - 1; z > Z1; z -= 3.5) for (const x of [-1.0, 1.0]) shadow(add(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, BELT_Y - 0.2, 12), STD('#3a404e', { metalness: 0.8, roughness: 0.35 })), x, (BELT_Y - 0.2) / 2, z));

// pedestal at the front (where the PO is born)
const ped = shadow(add(new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.2, 0.5, 48), STD('#1c2130', { metalness: 0.6, roughness: 0.3 })), 0, 0.25, 5.6));
const pedRing = add(new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.025, 12, 96), GLOW('#FFD23F', 1.6)), 0, 0.51, 5.6); pedRing.rotation.x = Math.PI / 2;

// stations: arches with a sign on top
function arch(z, name, color, { w = 3.0, h = 3.0 } = {}) {
  const g = new THREE.Group(); const m = STD('#202533', { metalness: 0.75, roughness: 0.28 });
  for (const x of [-w / 2, w / 2]) { const p = new THREE.Mesh(new RoundedBoxGeometry(0.28, h, 0.5, 3, 0.08), m); p.position.set(x, h / 2, 0); g.add(p); }
  const beam = new THREE.Mesh(new RoundedBoxGeometry(w + 0.28, 0.36, 0.5, 3, 0.1), m); beam.position.set(0, h, 0); g.add(beam);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(w - 0.2, 0.04, 0.52), GLOW(color, 1.6)); strip.position.set(0, h - 0.2, 0); g.add(strip);
  const sign = label(name, { w: 1.7, h: 0.42, px: 150, color: '#ffffff', glow: 0.6, mono: true }); sign.mesh.position.set(0, h + 0.5, 0); g.add(sign.mesh);
  g.position.z = z; scene.add(shadow(g)); return { g, strip, sign };
}
const S1 = arch(-4, 'NAST', CYAN), S2 = arch(-12, 'WE20', '#A78BFA'), S3 = arch(-20, 'ME10', AMB);
const scanBeam = add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.06), GLOW(CYAN, 3)), 0, 1.5, -4); scanBeam.rotation.x = -Math.PI / 2;
const scr2 = label('', { w: 2.6, h: 1.2, px: 86, bg: 'rgba(20,16,40,0.92)', lines: [{ t: 'Partner profile', px: 70, color: '#A78BFA' }, { t: 'ORDERS · ORDERS05', mono: true }, { t: 'Port → middleware', px: 70, color: '#cfd6e6' }] });
// (screen removed: the floating tag carries the WE20 info)
const hopper = shadow(add(new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.35, 0.9, 32, 1, true), STD('#2a3040', { metalness: 0.8, roughness: 0.3, side: THREE.DoubleSide })), 0, 2.55, -20));

// the port gate: big glowing ring + barrier + status orb, then a light tunnel to the vendor
const ring = add(new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.16, 24, 120), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#FFD23F', emissiveIntensity: 1.4, metalness: 0.4 })), 0, 1.7, -28);
const ringBase = shadow(add(new THREE.Mesh(new RoundedBoxGeometry(4.6, 0.3, 0.8, 3, 0.1), STD('#202533', { metalness: 0.7, roughness: 0.3 })), 0, 0.15, -28));
const portSign = label('PORT', { w: 1.6, h: 0.42, px: 150, color: '#fff', glow: 0.6, mono: true }); portSign.mesh.position.set(0, 4.15, -28); scene.add(portSign.mesh);
const barrier = add(new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.16, 0.16, 3, 0.06), GLOW(RED, 1.6)), 0, 1.45, -27.6);
const tunnel = []; for (let i = 0; i < 9; i++) { const r = add(new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.03, 8, 90), GLOW(i % 2 ? CYAN : '#FFD23F', 1.2)), 0, 1.7, -31 - i * 1.6); tunnel.push(r); }

// dust in the air
{ const n = 500, pos = new Float32Array(n * 3); let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) { pos[i * 3] = (r() - 0.5) * 18; pos[i * 3 + 1] = r() * 7; pos[i * 3 + 2] = 8 - r() * 46; }
  const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  var dust = add(new THREE.Points(gm, new THREE.PointsMaterial({ color: '#ffe7b8', size: 0.035, transparent: true, opacity: 0.55, depthWrite: false }))); }

// the carrier: the PO document that becomes the IDoc parcel
const carrier = new THREE.Group(); scene.add(carrier);
const doc = paper([{ t: 'PURCHASE ORDER' }, { t: '4500017321', mono: true, px: 44 }, 'Vendor: Kumar Bearings', 'BEARING-6204 · 2,000 PC'], { w: 1.25, d: 1.7 }); carrier.add(doc);
const stamp = label('NEU · EDI', { w: 0.9, h: 0.3, px: 150, color: RED, wt: 900, mono: true }); stamp.mesh.rotation.x = -Math.PI / 2; stamp.mesh.rotation.z = 0.25; stamp.mesh.position.set(0.12, 0.02, 0.38); doc.add(stamp.mesh);
const box = new THREE.Mesh(new RoundedBoxGeometry(1.45, 0.95, 1.9, 4, 0.06), STD('#C8955A', { roughness: 0.85 })); box.position.y = 0.475; box.castShadow = true; carrier.add(box);
const tape = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 1.92), STD('#FFD23F', { roughness: 0.5 })); tape.position.y = 0.955; carrier.add(tape);
const boxTag = label('', { w: 1.3, h: 0.5, px: 66, bg: '#F4F1E8', color: '#1A1E28', lines: [{ t: 'IDoc · ORDERS05', mono: true, px: 64, wt: 800 }, { t: 'to Kumar Bearings', px: 54, color: '#5A6274' }] });
boxTag.mesh.position.set(0.73, 0.5, 0); boxTag.mesh.rotation.y = Math.PI / 2; carrier.add(boxTag.mesh);
const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), GLOW(AMB, 2.5)); orb.position.y = 1.5; carrier.add(orb);
const orbTxt = label('30', { w: 0.8, h: 0.4, px: 200, color: '#fff', glow: 0.5, mono: true }); orbTxt.mesh.position.y = 1.95; carrier.add(orbTxt.mesh);
const tagFloat = label('', { w: 1.6, h: 0.48, px: 70, bg: 'rgba(30,22,60,0.92)', color: '#fff', lines: [{ t: 'ORDERS · ORDERS05', mono: true, px: 70 }, { t: 'port SAPPI1', px: 58, color: '#cfd6e6', mono: true }] }); scene.add(tagFloat.mesh);
// IDoc segments dropping from the hopper
const SEGS = ['E1EDK01', 'E1EDKA1', 'E1EDP01', 'E1EDP19'];
const segs = SEGS.map((n, i) => { const g = new THREE.Group(); const b = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.22, 0.62, 3, 0.05), STD(['#4FD8FF', '#A78BFA', '#FFD23F', '#2BE38A'][i], { roughness: 0.35, metalness: 0.1, emissive: ['#0a3040', '#1e1440', '#3a2a00', '#06301c'][i] })); b.castShadow = true; g.add(b);
  const l = label(n, { w: 0.6, h: 0.2, px: 150, color: '#0A0B0F', mono: true, wt: 800 }); l.mesh.rotation.x = -Math.PI / 2; l.mesh.position.y = 0.115; g.add(l.mesh); scene.add(g); return g; });
// the barrier (wrong-answer shot)
const wall = add(new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, side: THREE.DoubleSide, toneMapped: false, depthWrite: false })), 0, 1.9, 2.6);
const wallX = label('✕', { w: 1.2, h: 1.2, px: 700, color: '#ffffff', glow: 0.3, wt: 900 }); wallX.mesh.position.set(0, 1.9, 2.58); scene.add(wallX.mesh);
// queue of parcels waiting at the gate (hire shot) + the job clock
const queue = [0, 1, 2].map(i => { const g = new THREE.Group(); const b = new THREE.Mesh(box.geometry, box.material); b.position.y = 0.475; b.castShadow = true; g.add(b);
  const tp = new THREE.Mesh(tape.geometry, tape.material); tp.position.y = 0.955; g.add(tp);
  const o = new THREE.Mesh(orb.geometry, GLOW(AMB, 2.5)); o.position.y = 1.45; g.add(o); const l = label('30', { w: 0.8, h: 0.4, px: 200, color: '#fff', glow: 0.5, mono: true }); l.mesh.position.y = 1.9; g.add(l.mesh);
  g.userData = { o, l }; scene.add(g); return g; });
const clock = new THREE.Group(); { const face = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 64), STD('#F4F1E8', { roughness: 0.6 })); face.rotation.x = Math.PI / 2; clock.add(face);
  const rimC = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.06, 12, 64), GLOW('#FFD23F', 1.4)); clock.add(rimC);
  for (let i = 0; i < 12; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.13, 0.02), STD('#1A1E28')); const a = i / 12 * Math.PI * 2; d.position.set(Math.sin(a) * 0.6, Math.cos(a) * 0.6, 0.07); d.rotation.z = -a; clock.add(d); }
  const hm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.02), STD('#1A1E28')); hm.geometry.translate(0, 0.21, 0); hm.position.z = 0.09; clock.add(hm); clock.userData.hand = hm;
  const jl = label('Job RSEOUT00', { w: 2.0, h: 0.4, px: 110, color: '#fff', glow: 0.4, mono: true }); jl.mesh.position.y = -1.05; clock.add(jl.mesh); }
clock.position.set(-2.4, 1.9, -23.6); clock.rotation.y = 0.9; scene.add(clock);
// developer pins (dev shot)
const PINS = [[5.6, 'Output routine'], [-20, 'User exit'], [-28, 'Fix 02s']].map(([z, n]) => { const g = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.0, 32), STD('#FFD23F', { emissive: '#5a4000', metalness: 0.3, roughness: 0.3 })); cone.rotation.x = Math.PI; cone.position.y = 0.5; g.add(cone);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 20), STD('#FFD23F', { emissive: '#5a4000', metalness: 0.3, roughness: 0.25 })); ball.position.y = 1.15; g.add(ball);
  const l = label(n, { w: 4.6, h: 1.05, px: 130, bg: '#F4F1E8', color: '#1A1E28', wt: 800 }); l.mesh.position.y = 2.6; g.add(l.mesh); g.userData.l = l.mesh;
  g.position.set(0, 3.2, z); scene.add(shadow(g)); return g; });

// ─────────────── state at time t ───────────────
const Z = { ped: 5.6, land: 4.0, s1: -4, s2: -12, s3: -20, s4: -28, out: -44 };
function carrierAt(t) {
  let z = Z.ped, y = 1.55, rot = 0;
  const hover = Math.sin(t * 1.6) * 0.06;
  if (t < C.saves) { rot = t * 0.35; y = 1.55 + hover;
    if (C.wrong && t > C.wrong - 0.3 && t < C.wrongEnd) { const a = seg(t, C.wrong - 0.3, C.wrong), b = seg(t, C.wrong + 0.25, C.wrong + 0.9); z = Z.ped - 2.3 * eo(a) * (1 - eio(b)); } }
  else { const k = eio(seg(t, C.saves, C.saves + 0.8)); z = lerp(Z.ped, Z.land, k); y = lerp(1.55 + hover, BELT_Y + 0.02, k); rot = lerp(C.saves * 0.35 % (Math.PI * 2), 0, k);
    const legs = [[C.output, Z.s1], [C.partner, Z.s2], [C.process, Z.s3], [C.three, Z.s4]];
    let prev = Z.land; legs.forEach(([c, zz]) => { if (t > c - 1.0) { z = lerp(prev, zz, eio(seg(t, c - 1.0, c))); } prev = zz; });
    if (t > C.three + 0.4) z = lerp(Z.s4, Z.out, Math.pow(seg(t, C.three + 0.4, C.three + 1.6), 2)); }
  return { z, y, rot };
}
const ck = () => { const P = (t, p, l, f) => [t, p, l, f], hold = (a, b) => [b[0], a[1], a[2], a[3]];   // hold a pose until the next move starts
  const k = [
    P(0, V(2.4, 2.5, 9.0), V(0, 1.5, 5.6), 34), P(C.wrong - 0.6, V(3.4, 2.2, 8.6), V(0, 1.55, 5.4), 34),
    P(C.wrong, V(6.4, 3.0, 7.6), V(0, 1.5, 3.6), 38), P(C.saves - 0.4, V(6.4, 3.2, 8.0), V(0, 1.3, 3.8), 38),
    P(C.saves + 0.7, V(5.4, 3.6, 9.0), V(0, 1.1, 3.0), 38)];
  const st = [[C.output, V(5.6, 3.5, 1.6), V(0, 1.3, -4.2)], [C.partner, V(5.8, 3.7, -6.4), V(0, 1.6, -12.2)], [C.process, V(5.6, 4.2, -14.2), V(0, 1.5, -20.2)], [C.three, V(4.6, 3.0, -21.8), V(0, 1.5, -28)]];
  st.forEach(([c, p, l]) => { k.push(hold(k[k.length - 1], [c - 1.1])); k.push(P(c - 0.1, p, l, 38)); });
  k.push(P(C.three + 0.5, V(1.0, 2.2, -22.4), V(0, 1.7, -36), 42));
  k.push(P(C.hireStart + 0.05, V(7.4, 3.8, -16.8), V(0, 1.4, -25.0), 42), P(C.job + 1.5, V(6.6, 3.4, -18.4), V(0, 1.4, -26.6), 42));
  k.push(P(C.devStart + 0.1, V(6.5, 7.0, 13.0), V(0, 1.0, -10), 46), P(C.devEnd, V(5.6, 6.6, 11.6), V(0, 1.0, -11), 46));
  return camPath(k); };
let CAM = null;

function frame(t) {
  CAM ??= ck(); const P = CAM(t); camera.position.copy(P.pos);
  { const c0 = carrierAt(t), w = t > C.saves + 0.6 && t < C.three + 0.3 ? 0.55 : 0; P.look.lerp(V(0, c0.y + 0.4, c0.z), w); }   // keep the parcel in frame while it travels
  camera.lookAt(P.look); camera.fov = P.fov; camera.updateProjectionMatrix();
  tread.offset.y = -t * 0.9; pedRing.material.emissiveIntensity = 1.4 + Math.sin(t * 3) * 0.4; dust.rotation.y = t * 0.01; dust.position.y = Math.sin(t * 0.3) * 0.15;
  const hire = t >= C.hireStart && t < C.devStart, dev = t >= C.devStart;
  // carrier
  const c = carrierAt(t); carrier.position.set(0, c.y, c.z); carrier.rotation.y = c.rot; carrier.visible = !hire && !dev && c.z > -43;
  stamp.mesh.visible = t > C.saves + 0.5; stamp.mesh.scale.setScalar(Math.max(0.01, back(seg(t, C.saves + 0.5, C.saves + 0.8), 2.2)));
  const kb = eo(seg(t, C.process + 0.2, C.process + 0.9)); box.scale.set(Math.max(0.01, kb), Math.max(0.01, kb), Math.max(0.01, kb)); box.visible = kb > 0.01;
  const lid = seg(t, C.process + 2.0, C.process + 2.3); tape.visible = lid > 0; doc.visible = kb < 0.6; boxTag.mesh.visible = lid > 0;
  // tag floats in at WE20, sticks to the box at ME10
  const ta = seg(t, C.partner, C.partner + 0.4), tb = seg(t, C.process + 2.0, C.process + 2.4); tagFloat.mesh.visible = ta > 0 && tb < 1 && !hire && !dev;
  tagFloat.mesh.position.set(lerp(-1.0, 0.8, eio(tb)), lerp(c.y + 1.5, c.y + 0.5, eio(tb)), c.z - 0.3); tagFloat.mesh.lookAt(camera.position); tagFloat.mesh.scale.setScalar(Math.max(0.01, back(ta, 1.6) * (1 - tb)));
  // scanner sweep at NAST
  const sc = seg(t, C.output - 0.2, C.output + 1.0); scanBeam.position.y = 2.6 - 1.6 * Math.abs(Math.sin(sc * Math.PI * 2)); scanBeam.visible = sc > 0 && sc < 1;
  S1.strip.material.emissiveIntensity = 1.6 + 2.5 * (sc > 0 && sc < 1 ? 1 : 0);
  // segments fall from the hopper into the box
  segs.forEach((g, i) => { const a = seg(t, C.process + 0.5 + i * 0.32, C.process + 0.95 + i * 0.32); g.visible = a > 0 && a < 1 && !hire && !dev;
    g.position.set(0, lerp(2.4, c.y + 0.35 + i * 0.05, a * a), c.z); g.rotation.y = i * 0.7 + a * 2; });
  S3.strip.material.emissiveIntensity = 1.6 + 2.5 * (t > C.process && t < C.process + 2 ? 1 : 0);
  // status orb: 30 amber at the box, 03 green at the port
  const sent = t > C.three; orb.visible = orbTxt.mesh.visible = t > C.process + 2.2; orb.material.emissive.set(sent ? GRN : AMB); orbTxt.set(sent ? '03' : '30'); orbTxt.mesh.lookAt(camera.position);
  // port gate + tunnel flash when the parcel passes
  const pass = seg(t, C.three + 0.3, C.three + 1.6); ring.material.emissive.set(t > C.three ? GRN : '#FFD23F'); ring.material.emissiveIntensity = 1.4 + 3 * Math.sin(pass * Math.PI);
  tunnel.forEach((r, i) => { r.material.emissiveIntensity = 0.9 + 3.5 * Math.max(0, Math.sin((pass * 1.4 - i * 0.08) * Math.PI)); });
  // wrong answer: red wall flashes when the carrier hits it
  const wv = C.wrong ? Math.max(0, 1 - Math.abs(t - C.wrong) / 0.6) : 0; wall.material.opacity = 0.28 * Math.min(1, wv * 2.5) * (t < C.wrongEnd ? 1 : 0); wallX.mesh.visible = wv > 0.05 && t < C.wrongEnd; wallX.mesh.scale.setScalar(0.6 + 0.4 * eo(wv));
  // hire shot: queue waits at the closed gate, the job clock ticks, the barrier lifts, the parcels go out
  const open = seg(t, C.job, C.job + 0.6); barrier.visible = hire || (t < C.three - 0.2); barrier.position.y = 1.45 + 2.6 * (hire ? eio(open) : 0);
  if (t > C.three - 0.2 && !hire) barrier.visible = false;
  queue.forEach((g, i) => { g.visible = hire; const go = seg(t, C.job + 0.4 + i * 0.35, C.job + 1.6 + i * 0.35); g.position.set(0, BELT_Y + 0.02, lerp(-25.6 + i * 2.2, -46, go * go));
    g.userData.o.material.emissive.set(go > 0.1 ? GRN : AMB); g.userData.l.set(go > 0.1 ? '03' : '30'); g.userData.l.mesh.lookAt(camera.position); });
  clock.visible = hire; clock.scale.setScalar(Math.max(0.01, back(seg(t, C.hireStart + 0.6, C.hireStart + 1.0), 1.6))); clock.userData.hand.rotation.z = -(t - C.hireStart) * 2.2;
  [S1, S2, S3].forEach(S => { S.sign.mesh.visible = dev; }); portSign.mesh.visible = dev || hire;
  // dev shot: pins drop on the stations
  PINS.forEach((g, i) => { const a = seg(t, C.pins[i] - 0.15, C.pins[i] + 0.35); g.visible = false; g.position.y = lerp(8, 1.0, eo(a)); g.userData.l.lookAt(camera.position); });
  composer.render();
  const out = Wd.out || (Wd.out = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 }));
  const g2 = out.getContext('2d'); g2.drawImage(Wd.canvas, 0, 0); grain(g2, t, 0.035); return out;
}
const proj = (x, y, z) => { const v = V(x, y, z).project(camera); return { x: (v.x + 1) / 2 * 1080, y: (1 - v.y) / 2 * 1920, vis: v.z < 1 }; };
globalThis.WORLD3D = { frame, proj };

// ─────────────── the 2D layer (titles, step cards, WE02 panel) ───────────────
function stepCard(g, s, t, n, tc, name, what, c, yy = 300) {
  const a = clamp((t - c + 0.15) / 0.35); if (a <= 0) return; const k = eo(a);
  g.save(); g.globalAlpha *= a; g.translate(0, (1 - k) * 40);
  E.panel(g, X0, sy(s, yy), CW, 150, { r: 30, fill: 'rgba(10,12,20,0.78)', stroke: rgba(ACC, 0.55) });
  g.fillStyle = ACC; g.beginPath(); g.arc(X0 + 80, sy(s, yy + 75), 44, 0, TAU); g.fill(); T(g, String(n), X0 + 80, sy(s, yy + 78), 52, { wt: 900, align: 'center', color: '#0A0B0F' });
  T(g, tc, X0 + 150, sy(s, yy + 50), 34, { fam: 'mono', wt: 800, color: ACC }); T(g, name, X0 + 150 + H_.measure(g, tc, 34, 800, 'mono') + 24, sy(s, yy + 50), fitPx(g, name, 40, 560, 800), { wt: 800, color: '#FFFFFF' });
  T(g, what, X0 + 150, sy(s, yy + 108), fitPx(g, what, 32, CW - 180, 600), { wt: 600, color: '#C9D1E0' }); g.restore();
}
const hook = { plan(s) { C.start = s.t0; return [['pop', s.t0 + 0.05]]; },
  draw(g, s, t) { const a = clamp((t - s.t0 + 0.3) / 0.4);
    g.save(); g.globalAlpha *= a; chipTop(g, s, 'INTERVIEW QUESTION'); rich(g, 'How does an IDoc *leave SAP?*', 540, sy(s, 340), 84, { wt: 900, align: 'center', maxw: CW }); g.restore(); } };
function chipTop(g, s, txt) { const w = H_.measure(g, txt, 30, 700) + 70; H_.chip(g, txt, 540 - w / 2, sy(s, 205), { px: 30, color: ACC, dot: true }); }
const wrong = { plan(s) { C.wrong = Math.max(s.t0 + 0.8, cue(s, 'sends', 0.3, s.t0)); C.wrongEnd = s.t1 + 0.3; return [['error', C.wrong]]; },
  draw(g, s, t) { rich(g, 'Most freshers say', 540, sy(s, 230), 50, { wt: 700, align: 'center', color: '#C9D1E0' }); rich(g, '“SAP just *sends* it”', 540, sy(s, 330), 76, { wt: 900, align: 'center', maxw: CW });
    const k = eo(seg(t, C.wrong, C.wrong + 0.35)); if (k > 0) { g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(150, sy(s, 330)); g.lineTo(150 + 780 * k, sy(s, 330)); g.stroke(); }
    const r = clamp((t - cue(s, 'five', 0.6, C.wrong) + 0.1) / 0.3); if (r > 0) { g.save(); g.globalAlpha *= r; rich(g, 'Real answer: *5 stops*', 540, sy(s, 450), 56, { wt: 800, align: 'center' }); g.restore(); } } };
const stepsA = { plan(s) { [C.saves, C.output] = seqCues(s, ['saves', 'two'], 0.08, 0.6); return [['land', C.saves + 0.7], ['whoosh', C.output - 0.9], ['ping', C.output]]; },
  draw(g, s, t) { const two = t >= C.output - 0.5;
    if (!two) stepCard(g, s, t, 1, 'ME21N', 'PO saved', 'Output type NEU · medium EDI', C.saves);
    else stepCard(g, s, t, 2, 'NAST', 'Output record', 'Message control finds the vendor', C.output - 0.5); } };
const stepsB = { plan(s) { [C.partner, C.process, C.three] = seqCues(s, ['partner', 'process', 'three'], 0.05, 0.8); C.stepsBEnd = s.t1;
    return [['whoosh', C.partner - 0.9], ['ping', C.partner], ['whoosh', C.process - 0.9], ...SEGS.map((_, i) => ['tick', C.process + 0.95 + i * 0.32]), ['land', C.process + 2.1], ['whoosh', C.three + 0.4], ['ping', C.three]]; },
  draw(g, s, t) { const n = t >= C.three - 0.5 ? 3 : t >= C.process - 0.5 ? 2 : 1;
    if (n === 1) stepCard(g, s, t, 3, 'WE20', 'Partner profile', 'Message type ORDERS · basic type · port', C.partner - 0.5);
    else if (n === 2) stepCard(g, s, t, 4, 'ME10', 'Process code', 'Function module fills the segments → status 30', C.process - 0.5);
    else stepCard(g, s, t, 5, 'Status 03', 'Sent', 'Passed to the port → middleware → vendor', C.three - 0.5); } };
const hire = { plan(s) { C.hireStart = s.t0; C.thirty = Math.max(s.t0 + 0.6, cue(s, 'thirty', 0.3, s.t0)); C.job = Math.max(C.thirty + 1.2, cue(s, 'job', 0.75, C.thirty)); return [['pop', C.thirty], ['tick', C.job - 0.5], ['ping', C.job + 0.3]]; },
  draw(g, s, t) { rich(g, 'The line that gets you *hired*', 540, sy(s, 230), 54, { wt: 800, align: 'center', maxw: CW });
    const a = clamp((t - s.t0 - 0.2) / 0.35); if (a <= 0) return; g.save(); g.globalAlpha *= a;
    const Wn = [X0 + 40, sy(s, 300), CW - 80, 320]; chrome(g, ...Wn, 'WE02 · Outbound IDocs · ORDERS05');
    const rows = [['IDoc 8801', '03 Sent', 'ok'], ['IDoc 8802', t > C.job + 0.6 ? '03 Sent' : '30 Ready', t > C.job + 0.6 ? 'ok' : 'wait'], ['IDoc 8803', '02 Port error', 'bad']];
    rows.forEach(([n, st, k], i) => { const y = Wn[1] + 120 + i * 70, lit = i === 1 && t > C.thirty && t < C.job + 0.6;
      if (lit) { g.fillStyle = 'rgba(255,176,32,0.18)'; g.fillRect(Wn[0] + 6, y - 30, Wn[2] - 12, 60); }
      T(g, n, Wn[0] + 36, y, 32, { wt: 700, fam: 'mono', color: '#1A1E28' }); g.fillStyle = k === 'ok' ? '#1A7F37' : k === 'bad' ? '#C0392B' : '#B7791F'; rr(g, Wn[0] + Wn[2] - 250, y - 24, 220, 48, 24); g.fill();
      T(g, st, Wn[0] + Wn[2] - 140, y + 1, 26, { wt: 800, align: 'center', color: '#FFFFFF' }); });
    g.restore(); tag(g, '30 = ready, not sent', 540, sy(s, 690), clamp((t - C.thirty) / 0.3) * (1 - clamp((t - C.job) / 0.3)), 38);
    tag(g, 'Collect → background job sends', 540, sy(s, 690), clamp((t - C.job) / 0.3), 36); } };
const dev = { plan(s) { C.devStart = s.t0; C.devEnd = s.t1; C.pins = seqCues(s, ['routines', 'exit', 'fixing'], 0.15, 0.5); return C.pins.map(c => ['land', c + 0.3]); },
  draw(g, s, t) { rich(g, 'Where the *developer* fits', 540, sy(s, 250), 70, { wt: 900, align: 'center', maxw: CW });
    const PT = [[0, 1.2, -4, 'Output routine', 'message control · NAST'], [0, 1.0, -20, 'User exit', 'custom segments'], [0, 1.6, -28, 'Fix 02 / 29s', 'failed IDocs']];
    PT.forEach(([x, y, z, name, sub], i) => { const a = clamp((t - C.pins[i] + 0.1) / 0.35); if (a <= 0) return; const p0 = WORLD3D.proj(x, y, z), p = { x: p0.x, y: sy(s, p0.y) }, k = back(a, 1.6);
      const bx = i === 0 ? 560 : 120, by = sy(s, [1180, 700, 520][i]), bw = 420, bh = 120;
      g.save(); g.globalAlpha *= clamp(a * 2); g.strokeStyle = ACC; g.lineWidth = 4; g.beginPath(); g.moveTo(bx + (i === 0 ? 0 : bw), by + bh / 2); g.lineTo(p.x, p.y); g.stroke();
      g.fillStyle = ACC; g.beginPath(); g.arc(p.x, p.y, 16 * k, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,210,63,0.35)'; g.lineWidth = 10; g.beginPath(); g.arc(p.x, p.y, 30 * k, 0, TAU); g.stroke();
      g.translate(bx + bw / 2, by + bh / 2); g.scale(k, k); E.panel(g, -bw / 2, -bh / 2, bw, bh, { r: 24, fill: '#F4F1E8', shadow: 1 });
      T(g, name, -bw / 2 + 28, -14, 40, { wt: 800, color: '#1A1E28' }); T(g, sub, -bw / 2 + 28, 32, 28, { wt: 600, color: '#5A6274' }); g.restore(); });
    tag(g, 'Developers own this', 540, sy(s, 360), clamp((t - C.pins[2] - 0.6) / 0.3), 40); } };
export default { hook, wrong, stepsA, stepsB, hire, dev };
