// The "every format" world: artboards in the exact ratios Shreyas ships.
// Three layouts the scroll morphs between (see lib/world.js):
//   0 = cloud   (hero, frames drift around the name)
//   1 = tunnel  (camera flies through the work)
//   2 = ring    (contact, frames orbit the boarding pass)
import * as THREE from 'three';
import { world } from '../lib/world.js';

const RATIOS = [
  { r: 1, seed: 'square' },        // Instagram post
  { r: 4 / 5, seed: 'portrait' },  // carousel
  { r: 9 / 16, seed: 'reel' },     // reel / story
  { r: 16 / 9, seed: 'film' },     // video
  { r: 728 / 90, seed: 'leader' }, // leaderboard banner
  { r: 300 / 250, seed: 'mpu' },   // MPU banner
  { r: 16 / 10, seed: 'site' },    // website
];

const PAPER = new THREE.Color('#0b0c10');
const INK = new THREE.Color('#0b0c10');
const ACCENT = new THREE.Color('#3a3aff');

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function mulberry32(a) {
  return () => {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createFormatWorld(canvas, { reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 900 ? 1.25 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(INK.clone(), 10, 34);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);

  const PHOTOS = 25;
  const small = window.innerWidth < 768;
  const COUNT = small ? 26 : 46;
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin('anonymous');
  const group = new THREE.Group();
  scene.add(group);
  const rand = mulberry32(11);
  const items = [];

  for (let i = 0; i < COUNT; i++) {
    const fmt = RATIOS[i % RATIOS.length];
    const area = 1.6 + rand() * 1.8;
    const w = Math.sqrt(area * fmt.r), h = Math.sqrt(area / fmt.r);
    const geo = new THREE.PlaneGeometry(w, h);
    const empty = i % 6 === 5; // blank artboards: the canvas before the idea
    const obj = new THREE.Group();
    if (!empty) {
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#e8eaee'), side: THREE.DoubleSide });
      // Shreyas's own photographs (public/photos), cropped to fill each frame like CSS cover
      loader.load(`/photos/p${String((i % PHOTOS) + 1).padStart(2, '0')}.webp`, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        const ia = tex.image.width / tex.image.height, fa = w / h;
        if (ia > fa) { tex.repeat.set(fa / ia, 1); tex.offset.set((1 - fa / ia) / 2, 0); }
        else { tex.repeat.set(1, ia / fa); tex.offset.set(0, (1 - ia / fa) / 2); }
        mat.map = tex; mat.color.set('#ffffff'); mat.needsUpdate = true;
      });
      obj.add(new THREE.Mesh(geo, mat));
    }
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: empty ? 1 : 0 }));
    obj.add(edges);
    group.add(obj);

    // cloud = the neat wall behind the name, filled in by layoutWall()
    const cloud = { p: new THREE.Vector3(), q: new THREE.Quaternion(), s: 1 };

    // tunnel: golden-angle spiral receding into the distance
    const a = i * 2.39996, rad = 4.6 + rand() * 2;
    const tunnel = { s: 1, p: new THREE.Vector3(Math.cos(a) * rad * 1.7, Math.sin(a) * rad, -i * (60 / COUNT)), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(a) * 0.35, -Math.cos(a) * 0.5, 0)) };

    // ring: filled in by layoutRing(), a tidy carousel behind the contact title
    const ring = { s: 1, p: new THREE.Vector3(), q: new THREE.Quaternion() };

    items.push({ obj, edges, empty, r: fmt.r, h, states: [cloud, tunnel, ring], seed: rand() * 100 });
  }

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => { mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2; mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2; };
  window.addEventListener('pointermove', onMove, { passive: true });

  // Justified wall: equal gaps, every full row exactly the same width,
  // frames flat and still, sitting well behind the name.
  const WALL_Z = -8;
  function layoutWall(aspect) {
    const d = 12 - WALL_Z;
    const visH = 2 * d * Math.tan((42 / 2) * Math.PI / 180);
    const visW = visH * aspect;
    const rowsTarget = aspect < 0.9 ? 7 : 5;
    const H = visH / (rowsTarget + 0.4);
    const gap = H * 0.16;
    const maxW = visW * 0.94;
    const cell = (it) => Math.min(it.r, 2.6); // banners are capped so rows stay balanced
    const rows = [];
    let row = [], sum = 0;
    for (const it of items) {
      const w = cell(it) * H;
      if (row.length && sum + w + gap * row.length > maxW) { rows.push(row); row = []; sum = 0; }
      row.push(it); sum += w;
    }
    if (row.length) rows.push(row);
    const heights = rows.map((r, i) => {
      if (i === rows.length - 1 && rows.length > 1) return H; // last row keeps natural height
      const units = r.reduce((a, it) => a + cell(it), 0);
      return (maxW - gap * (r.length - 1)) / units;
    });
    const total = heights.reduce((a, h) => a + h, 0) + gap * (rows.length - 1);
    let y = total / 2;
    rows.forEach((r, i) => {
      const rh = heights[i];
      const rw = r.reduce((a, it) => a + cell(it) * rh, 0) + gap * (r.length - 1);
      let x = -rw / 2;
      for (const it of r) {
        const cw = cell(it) * rh;
        const fit = Math.min(cw / (it.h * it.r), rh / it.h); // scale the plane into its cell
        it.states[0].p.set(x + cw / 2, y - rh / 2, WALL_Z);
        it.states[0].q.identity();
        it.states[0].s = fit;
        // contact bookend: the same neat wall, pushed further back
        it.states[2].p.set(x + cw / 2, y - rh / 2 + 0.4, WALL_Z - 6);
        it.states[2].q.identity();
        it.states[2].s = fit;
        x += cw + gap;
      }
      y -= rh + gap;
    });
  }

  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    layoutWall(camera.aspect);
  };
  resize();
  window.addEventListener('resize', resize);

  const P = new THREE.Vector3(), Q = new THREE.Quaternion();
  const t0 = performance.now();
  let spin = 0, raf = 0, frameN = 0;

  function tick() {
    raf = requestAnimationFrame(tick);
    canvas.style.opacity = world.opacity.toFixed(3);
    if (world.opacity < 0.002) return;
    const t = (performance.now() - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    const m = Math.min(Math.max(world.morph, 0), 2);
    const from = Math.min(Math.floor(m), 1);
    const k = easeInOut(m - from);
    for (const it of items) {
      const A = it.states[from], B = it.states[from + 1];
      P.lerpVectors(A.p, B.p, k);
      Q.slerpQuaternions(A.q, B.q, k);
      // the wall is still; frames only drift once they are in flight
      const drift = reduced ? 0 : Math.min(1, m);
      P.y += Math.sin(t * 0.6 + it.seed) * 0.12 * drift; P.x += Math.cos(t * 0.4 + it.seed) * 0.08 * drift;
      it.obj.position.copy(P);
      it.obj.quaternion.copy(Q);
      it.obj.scale.setScalar(A.s + (B.s - A.s) * k);
      if (!it.empty) it.edges.material.opacity = 0;
    }
    group.rotation.y = 0;

    const par = reduced ? 0 : 1;
    camera.position.set(mouse.x * 0.8 * par, -mouse.y * 0.5 * par, world.camZ);
    camera.lookAt(mouse.x * 0.3 * par, 0, world.camZ - 12);
    // fog follows the current scene grade so the frames melt into the page colour
    if ((++frameN & 15) === 0) { const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); if (bg) scene.fog.color.set(bg); }
    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('resize', resize);
    renderer.dispose();
  };
}
