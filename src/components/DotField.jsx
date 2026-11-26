import { useEffect, useRef } from 'react';
import { getLenis, reduced } from '../lib/smooth.js';

// A living dot field behind the whole site. Dots near the cursor swell,
// push away and turn blue; scrolling sends a gentle wave across the field.
export default function DotField() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d');
    let w = 0, h = 0, dpr = 1, sp = 30, raf = 0, t = 0, vel = 0, scroll = window.scrollY;
    const m = { x: -999, y: -999, tx: -999, ty: -999 };
    const resize = () => {
      dpr = 1; // a soft dot field does not need retina resolution
      w = window.innerWidth; h = window.innerHeight;
      sp = w < 600 ? 24 : 30;
      c.width = w * dpr; c.height = h * dpr; c.style.width = `${w}px`; c.style.height = `${h}px`;
    };
    resize();
    window.addEventListener('resize', resize);
    const onMove = (e) => { m.tx = e.clientX; m.ty = e.clientY; };
    window.addEventListener('pointermove', onMove, { passive: true });
    const lenis = getLenis();
    const onScroll = ({ scroll: s, velocity }) => { scroll = s; vel = velocity; };
    lenis?.on('scroll', onScroll);

    // batched drawing: all resting dots in one path, only dots near the
    // cursor are drawn individually; frames are skipped when nothing changes
    let lastKey = '', frame = 0;
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const amp = Math.min(Math.abs(vel) * 0.5, 9);
      const off = (scroll * 0.35) % sp;
      const R = 150, R2 = R * R;
      const hot = [];
      ctx.fillStyle = 'rgba(11,12,16,0.16)';
      ctx.beginPath();
      for (let y = -sp; y < h + sp; y += sp) {
        for (let x = sp / 2; x < w; x += sp) {
          const px = x, py = y - off + (amp > 0.05 ? Math.sin(x * 0.012 + t * 2.2) * amp : 0);
          const dx = px - m.x, dy = py - m.y;
          if (dx * dx + dy * dy < R2) { hot.push(px, py, dx, dy); continue; }
          ctx.moveTo(px + 1.1, py); ctx.arc(px, py, 1.1, 0, 6.283);
        }
      }
      ctx.fill();
      for (let i = 0; i < hot.length; i += 4) {
        const dx = hot[i + 2], dy = hot[i + 3], d = Math.hypot(dx, dy) || 1, k = (1 - d / R) ** 2;
        const px = hot[i] + (dx / d) * k * 16, py = hot[i + 1] + (dy / d) * k * 16;
        ctx.fillStyle = `rgba(${Math.round(11 + 35 * k)},${Math.round(12 + 42 * k)},${Math.round(16 + 239 * k)},${0.16 + k * 0.55})`;
        ctx.beginPath(); ctx.arc(px, py, 1.1 + k * 2.6, 0, 6.283); ctx.fill();
      }
    }
    function loop() {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      m.x += (m.tx - m.x) * 0.15; m.y += (m.ty - m.y) * 0.15;
      vel *= 0.9; t += 0.016;
      const key = `${Math.round(m.x)}|${Math.round(m.y)}|${Math.round(scroll)}|${Math.abs(vel) > 0.05 ? Math.round(t * 30) : 0}|${w}`;
      if (key === lastKey) return;
      if (Math.abs(vel) > 0.3 && (frame++ & 1)) return;
      lastKey = key;
      draw();
    }
    // only on devices with a real pointer: phones/tablets get a static, cheap CSS dot grid instead
    const fine = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 900;
    if (!fine) { c.style.display = 'none'; document.documentElement.classList.add('dots-css'); return () => {}; }
    if (reduced) draw(); else raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove); lenis?.off('scroll', onScroll); };
  }, []);
  return <canvas ref={ref} className="dotfield" aria-hidden="true" />;
}
