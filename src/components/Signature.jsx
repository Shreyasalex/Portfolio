import { useId } from 'react';
import gsap from 'gsap';
import SIG from '../data/signature.json';

// Shreyas's real signature (public/me/signature.png), revealed through the
// pen path traced from it (src/data/signature.json), so it writes itself on
// stroke by stroke, in the order a hand would write it.
// Each stroke is a mask path with pathLength=1: strokeDashoffset 1 -> 0 draws it.
export default function Signature({ className = '', label = 'Shreyas M signature', color = 'currentColor' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`sig ${className}`} viewBox={`0 0 ${SIG.w} ${SIG.h}`} role="img" aria-label={label}>
      <defs>
        {/* the ink itself */}
        <mask id={`i${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={SIG.w} height={SIG.h} style={{ maskType: 'alpha' }}>
          <image href="/me/signature.png" width={SIG.w} height={SIG.h} />
        </mask>
        {/* the pen: only what it has passed over is visible */}
        <mask id={`p${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={SIG.w} height={SIG.h}>
          {SIG.paths.map((p, k) => (
            <path key={k} className="sig__s" d={p.d} data-len={p.len} pathLength="1" fill="none" stroke="#fff"
              strokeWidth={SIG.pen} strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </mask>
      </defs>
      <g mask={`url(#p${id})`}>
        <rect width={SIG.w} height={SIG.h} fill={color} mask={`url(#i${id})`} />
      </g>
    </svg>
  );
}

// A timeline that writes one signature: each stroke takes time in proportion
// to its length, with a tiny pause where the pen lifts.
export function writeSignature(svg, { speed = 1500 } = {}) {
  // one continuous pen: constant speed, strokes back to back, S through M, then the underlines
  const strokes = gsap.utils.toArray(svg.querySelectorAll('.sig__s'));
  const tl = gsap.timeline();
  strokes.forEach((s) => {
    const len = +s.dataset.len;
    tl.fromTo(s, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: Math.max(0.025, len / speed), ease: 'none', immediateRender: true });
  });
  return tl;
}

// Show it fully written (reduced motion, or anywhere it should just be there).
export function showSignature(svg) {
  gsap.set(svg.querySelectorAll('.sig__s'), { strokeDashoffset: 0 });
}
