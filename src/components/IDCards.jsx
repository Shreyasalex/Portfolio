// Work experience as ID cards on lanyards (rope physics with Rapier).
// Cards drop in one by one as `count` rises; each can be grabbed and thrown.
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import { PROFILE } from '../data/content.js';

extend({ MeshLineGeometry, MeshLineMaterial });

const TONES = {
  accent: { bg: '#3a3aff', fg: '#ffffff', sub: '#d9dbff', badge: '#15171c', badgeFg: '#ffffff' },
  ink: { bg: '#14161d', fg: '#f1f2ee', sub: '#9a9eab', badge: '#3a3aff', badgeFg: '#ffffff' },
  paper: { bg: '#eeefe9', fg: '#0b0c10', sub: '#5d6170', badge: '#3a3aff', badgeFg: '#ffffff' },
  hot: { bg: '#ff5a1f', fg: '#ffffff', sub: '#ffe1d4', badge: '#0b0c10', badgeFg: '#ffffff' },
};

/* ---------- card artwork, drawn on a canvas ---------- */
const CW = 800, CH = 1125;

function wrap(ctx, text, x, y, maxW, lh, maxLines) {
  const words = text.split(' ');
  let line = '', n = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i] + ' ';
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line.trim(), x, y + n * lh); n++; line = words[i] + ' ';
      if (n === maxLines - 1) { line = words.slice(i).join(' '); break; }
    } else line = test;
  }
  let last = line.trim();
  while (ctx.measureText(last).width > maxW && last.length > 3) last = last.slice(0, -4) + '...';
  ctx.fillText(last, x, y + n * lh);
}

function drawFront(ctx, job, photo) {
  const t = TONES[job.tone];
  ctx.clearRect(0, 0, CW, CH);
  ctx.fillStyle = t.bg; ctx.fillRect(0, 0, CW, CH);
  // photo, black and white, top half
  const PH = 560;
  if (photo && photo.naturalWidth) {
    const s = Math.max(CW / photo.naturalWidth, PH / photo.naturalHeight);
    const w = photo.naturalWidth * s, h = photo.naturalHeight * s;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, CW, PH); ctx.clip();
    ctx.filter = 'grayscale(1) contrast(1.08)';
    ctx.drawImage(photo, (CW - w) / 2, (PH - h) / 2.4, w, h);
    ctx.restore(); ctx.filter = 'none';
  } else { ctx.fillStyle = '#c9cdd4'; ctx.fillRect(0, 0, CW, PH); }
  // lanyard slot
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  ctx.beginPath(); ctx.roundRect(CW / 2 - 70, 28, 140, 26, 13); ctx.fill();
  // badge
  ctx.beginPath(); ctx.arc(130, PH, 92, 0, Math.PI * 2); ctx.fillStyle = t.bg; ctx.fill();
  ctx.beginPath(); ctx.arc(130, PH, 78, 0, Math.PI * 2); ctx.fillStyle = t.badge; ctx.fill();
  ctx.fillStyle = t.badgeFg; ctx.font = "800 46px Panchang, 'Arial Black', sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(job.mono, 130, PH + 4);
  // org tag, top right of the info block
  ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
  ctx.font = "600 30px 'General Sans', system-ui, sans-serif"; ctx.fillStyle = t.sub;
  ctx.fillText(job.org.toUpperCase(), CW - 56, PH + 70);
  // name + role
  ctx.textAlign = 'left';
  ctx.fillStyle = t.fg; ctx.font = "800 76px Panchang, 'Arial Black', sans-serif";
  ctx.fillText('SHREYAS M', 56, PH + 196);
  ctx.font = "600 38px 'General Sans', system-ui, sans-serif";
  ctx.fillText(job.role, 56, PH + 256);
  ctx.fillStyle = t.sub; ctx.font = "400 30px 'General Sans', system-ui, sans-serif";
  wrap(ctx, job.text, 56, PH + 312, CW - 112, 42, 3);
  // footer
  ctx.strokeStyle = t.sub; ctx.globalAlpha = 0.4; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(56, CH - 100); ctx.lineTo(CW - 56, CH - 100); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.font = "500 28px 'General Sans', system-ui, sans-serif"; ctx.fillStyle = t.sub;
  ctx.fillText(PROFILE.email, 56, CH - 52);
  ctx.textAlign = 'right'; ctx.fillStyle = t.fg; ctx.font = "600 28px 'General Sans', system-ui, sans-serif";
  ctx.fillText(job.years, CW - 56, CH - 52);
}

function drawBack(ctx, job) {
  const t = TONES[job.tone];
  ctx.fillStyle = t.bg; ctx.fillRect(0, 0, CW, CH);
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  ctx.beginPath(); ctx.roundRect(CW / 2 - 70, 28, 140, 26, 13); ctx.fill();
  ctx.fillStyle = t.fg; ctx.textAlign = 'left';
  ctx.font = "800 84px Panchang, 'Arial Black', sans-serif";
  wrap(ctx, job.org.toUpperCase(), 56, 260, CW - 112, 96, 4);
  ctx.font = "500 32px 'General Sans', system-ui, sans-serif"; ctx.fillStyle = t.sub;
  ctx.fillText(`Shreyas M, ${job.role}`, 56, CH - 300);
  // barcode
  ctx.fillStyle = t.fg;
  let x = 56;
  for (let i = 0; x < CW - 56; i++) { const w = (i * 7) % 5 + 2; ctx.fillRect(x, CH - 230, w, 130); x += w + ((i * 3) % 4) + 3; }
}

function useCardTextures(job) {
  const [tex] = useState(() => {
    const make = () => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    return { front: make(), back: make() };
  });
  useEffect(() => {
    let alive = true;
    const photo = new Image();
    const paint = () => {
      if (!alive) return;
      drawFront(tex.front.image.getContext('2d'), job, photo); tex.front.needsUpdate = true;
      drawBack(tex.back.image.getContext('2d'), job); tex.back.needsUpdate = true;
    };
    photo.onload = paint;
    photo.src = PROFILE.photo;
    paint();
    Promise.all([document.fonts.load('800 80px Panchang'), document.fonts.load('600 30px "General Sans"')]).then(paint).catch(paint);
    return () => { alive = false; };
  }, [job, tex]);
  return tex;
}

function useStrapTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 96;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3a3aff'; ctx.fillRect(0, 0, 1024, 96);
    ctx.fillStyle = '#ffffff'; ctx.font = "800 40px Panchang, 'Arial Black', sans-serif"; ctx.textBaseline = 'middle';
    ctx.fillText('SHREYAS M', 40, 52);
    ctx.fillStyle = '#ff5a1f'; ctx.fillRect(350, 38, 20, 20);
    ctx.fillStyle = '#ffffff'; ctx.fillText('SHREYAS M', 552, 52);
    ctx.fillStyle = '#ff5a1f'; ctx.fillRect(862, 38, 20, 20);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }, []);
}

/* ---------- one lanyard ---------- */
function Lanyard({ job, x, side, strap, tex }) {
  const band = useRef(), fixed = useRef(), j1 = useRef(), j2 = useRef(), j3 = useRef(), card = useRef();
  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const { size } = useThree();
  const [curve] = useState(() => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]));
  const [dragged, drag] = useState(false);
  const [hovered, hover] = useState(false);
  const seg = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 3, linearDamping: 2 };

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.42, 0]]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? 'grabbing' : 'grab';
    return () => { document.body.style.cursor = 'auto'; };
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (!fixed.current || !j3.current) return;
    [j1, j2].forEach((r) => {
      if (!r.current.lerped) r.current.lerped = new THREE.Vector3().copy(r.current.translation());
      const d = Math.max(0.1, Math.min(1, r.current.lerped.distanceTo(r.current.translation())));
      r.current.lerped.lerp(r.current.translation(), delta * (10 + d * 40));
    });
    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(j2.current.lerped);
    curve.points[2].copy(j1.current.lerped);
    curve.points[3].copy(fixed.current.translation());
    band.current.geometry.setPoints(curve.getPoints(32));
    ang.copy(card.current.angvel());
    rot.copy(card.current.rotation());
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
  });
  curve.curveType = 'chordal';

  // spawn level with the anchor, off to one side: the card swings down
  // into view from the top edge and settles, never flipping over the strap
  const s = side;
  return (
    <>
      <group position={[x, 3.7, 0]}>
        <RigidBody ref={fixed} {...seg} type="fixed" />
        <RigidBody position={[0.5 * s, 0, 0]} ref={j1} {...seg}><BallCollider args={[0.1]} /></RigidBody>
        <RigidBody position={[1 * s, 0, 0]} ref={j2} {...seg}><BallCollider args={[0.1]} /></RigidBody>
        <RigidBody position={[1.5 * s, 0, 0]} ref={j3} {...seg}><BallCollider args={[0.1]} /></RigidBody>
        <RigidBody position={[2 * s, 0, 0]} ref={card} {...seg} type={dragged ? 'kinematicPosition' : 'dynamic'}>
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => { e.target.releasePointerCapture(e.pointerId); drag(false); }}
            onPointerDown={(e) => { e.stopPropagation(); e.target.setPointerCapture(e.pointerId); drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation()))); }}
          >
            <mesh>
              <boxGeometry args={[1.6, 2.25, 0.018]} />
              <meshStandardMaterial attach="material-0" color="#d9dce2" />
              <meshStandardMaterial attach="material-1" color="#d9dce2" />
              <meshStandardMaterial attach="material-2" color="#d9dce2" />
              <meshStandardMaterial attach="material-3" color="#d9dce2" />
              <meshPhysicalMaterial attach="material-4" map={tex.front} clearcoat={1} clearcoatRoughness={0.25} roughness={0.55} metalness={0} />
              <meshPhysicalMaterial attach="material-5" map={tex.back} clearcoat={1} clearcoatRoughness={0.25} roughness={0.55} metalness={0} />
            </mesh>
            {/* metal clip */}
            <mesh position={[0, 1.24, 0]}>
              <boxGeometry args={[0.22, 0.2, 0.05]} />
              <meshStandardMaterial color="#b9bec8" metalness={1} roughness={0.25} />
            </mesh>
            <mesh position={[0, 1.38, 0]}>
              <torusGeometry args={[0.07, 0.018, 12, 32]} />
              <meshStandardMaterial color="#b9bec8" metalness={1} roughness={0.25} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial color="white" depthTest={false} resolution={[size.width, size.height]} useMap map={strap} repeat={[-3, 1]} lineWidth={1} />
      </mesh>
    </>
  );
}

function CardTex({ job, onReady }) {
  const tex = useCardTextures(job);
  useEffect(() => { onReady(job.org, tex); }, [job, tex, onReady]);
  return null;
}

function Rig({ jobs, count }) {
  const { viewport, gl } = useThree();
  const strap = useStrapTexture();
  const [texs, setTexs] = useState({});
  const onReady = useMemo(() => (org, t) => {
    gl.initTexture(t.front); gl.initTexture(t.back); // upload to the GPU now, not on drop
    setTexs((m) => (m[org] ? m : { ...m, [org]: t }));
  }, [gl]);
  const n = jobs.length;
  // cards hang in the right two-thirds, clear of the heading
  const left = -viewport.width / 2 + viewport.width * 0.36;
  const right = viewport.width / 2 - 1.1;
  const gap = Math.min(2.3, (right - left) / Math.max(1, n - 1));
  return (
    <>
      {jobs.map((job) => <CardTex key={job.org} job={job} onReady={onReady} />)}
      {jobs.slice(0, count).map((job, i) => texs[job.org] && (
        <Lanyard key={job.org} job={job} tex={texs[job.org]} strap={strap} x={left + i * gap} side={i % 2 ? 1 : -1} />
      ))}
    </>
  );
}

export default function IDCards({ jobs, count, active }) {
  return (
    <Canvas flat frameloop={active ? "always" : "never"} camera={{ position: [0, 0, 13.5], fov: 25 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={Math.PI * 0.55} />
      <Physics gravity={[0, -40, 0]} timeStep={1 / 60} paused={!active} interpolate>
        <Rig jobs={jobs} count={count} />
      </Physics>
      <Environment blur={0.75} environmentIntensity={0.55}>
        <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={8} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
      </Environment>
    </Canvas>
  );
}
