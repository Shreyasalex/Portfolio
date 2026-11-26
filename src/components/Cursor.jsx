import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { reduced } from '../lib/smooth.js';

// A small dot plus a ring that trails it. Over anything interactive the ring
// grows and shows what clicking does ("View", "Drag", "Open").
// Buttons lean toward the cursor. Off on touch screens and reduced motion.
export default function Cursor() {
  const dot = useRef(null), ring = useRef(null), label = useRef(null);

  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.documentElement.classList.add('has-cursor');
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });
    let magnet = null;

    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      const t = e.target.closest?.('[data-cursor], a, button, .plinth__stage, .experience__stage, .brands__stage, .hello__canvas');
      const text = t ? (t.dataset.cursor || (t.matches('.experience__stage, .brands__stage') ? 'Drag' : t.matches('.hello__canvas') ? '' : t.matches('.plinth__stage') ? 'View' : '')) : '';
      ring.current.classList.toggle('is-big', !!t && !!text);
      ring.current.classList.toggle('is-hover', !!t && !text);
      label.current.textContent = text;
      // magnetic buttons
      const b = e.target.closest?.('.btn');
      if (b !== magnet) { if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, .4)' }); magnet = b; }
      if (b) {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - (r.left + r.width / 2)) * 0.25, y: (e.clientY - (r.top + r.height / 2)) * 0.35, duration: 0.4, ease: 'power3' });
      }
    };
    const down = () => ring.current.classList.add('is-down');
    const up = () => ring.current.classList.remove('is-down');
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <span ref={dot} className="cursor__dot" />
      <span ref={ring} className="cursor__ring"><span ref={label} className="cursor__label" /></span>
    </div>
  );
}
