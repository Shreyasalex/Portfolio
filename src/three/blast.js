// A glowing globe of particles that forms, charges up and explodes.
// set({ form, charge, blast }) drives it; colours follow the scene accents.
import * as THREE from 'three';

const VERT = /* glsl */ `
uniform float uForm; uniform float uCharge; uniform float uBlast; uniform float uTime; uniform float uPR; uniform float uSize;
attribute vec3 aDir; attribute vec3 aScatter; attribute float aRand;
varying float vMix; varying float vAlpha;
void main() {
  float shake = uCharge * 0.04 * sin(uTime * 40. + aRand * 50.);
  float r = (1.0 - 0.42 * uCharge) + shake;
  vec3 globe = aDir * r;
  vec3 pos = mix(aScatter, globe, uForm);
  pos += aDir * uBlast * (3.0 + aRand * 9.0);
  pos += aDir * sin(uTime * 0.6 + aRand * 30.) * 0.015;
  vec4 mv = modelViewMatrix * vec4(pos, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPR * (0.6 + aRand) * (1. + uCharge * 0.8) / -mv.z;
  vMix = aRand;
  vAlpha = (0.45 + 0.55 * uForm) * (1. - uBlast * 0.7) + uCharge * 0.2;
}`;
const FRAG = /* glsl */ `
uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
varying float vMix; varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  vec3 col = vMix < .5 ? mix(uA, uB, vMix * 2.) : mix(uB, uC, (vMix - .5) * 2.);
  gl_FragColor = vec4(col, smoothstep(.5, .25, d) * vAlpha);
}`;

export function createBlast(canvas, { reduced = false, count = 5200, colors = ['#0b0c10', '#2e36ff', '#8f95ff'], additive = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  const dpr = Math.min(window.devicePixelRatio, window.innerWidth < 900 ? 1.25 : 1.5);
  renderer.setPixelRatio(dpr);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.z = 4.2;

  const dir = new Float32Array(count * 3), scatter = new Float32Array(count * 3), rnd = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2, rr = Math.sqrt(1 - y * y), t = i * 2.39996323;
    dir[i * 3] = Math.cos(t) * rr; dir[i * 3 + 1] = y; dir[i * 3 + 2] = Math.sin(t) * rr;
    const a = Math.random() * Math.PI * 2, b = Math.acos(Math.random() * 2 - 1), d = 3 + Math.random() * 5;
    scatter[i * 3] = Math.sin(b) * Math.cos(a) * d; scatter[i * 3 + 1] = Math.cos(b) * d; scatter[i * 3 + 2] = Math.sin(b) * Math.sin(a) * d;
    rnd[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geo.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
  geo.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 1));
  const uniforms = {
    uForm: { value: reduced ? 1 : 0 }, uCharge: { value: 0 }, uBlast: { value: 0 }, uTime: { value: 0 },
    uPR: { value: dpr }, uSize: { value: 11 },
    uA: { value: new THREE.Color(colors[0]) }, uB: { value: new THREE.Color(colors[1]) }, uC: { value: new THREE.Color(colors[2]) },
  };
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }));
  pts.frustumCulled = false;
  const group = new THREE.Group(); group.add(pts); group.rotation.x = 0.35;
  scene.add(group);

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  let raf = 0, active = true, spin = 0;
  const t0 = performance.now();
  function tick() {
    raf = requestAnimationFrame(tick);
    if (!active) return;
    const t = (performance.now() - t0) / 1000;
    uniforms.uTime.value = t;
    spin += reduced ? 0 : 0.003 + uniforms.uCharge.value * 0.05;
    group.rotation.y = spin;
    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(tick);

  return {
    set({ form, charge, blast }) {
      if (form != null) uniforms.uForm.value = form;
      if (charge != null) uniforms.uCharge.value = charge;
      if (blast != null) uniforms.uBlast.value = blast;
    },
    setActive(v) { active = v; },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); },
  };
}
