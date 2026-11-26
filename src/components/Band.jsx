import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { getLenis, reduced } from '../lib/smooth.js';

const WORDS = ['Graphic design', 'Video editing', 'Web development', 'AI video', 'Branding', 'Motion'];

// Two tilted ribbons crossing in an X. Each runs its own direction and
// both speed up (and flip) with the scroll velocity.
export default function Band() {
  const ref = useRef(null);
  useEffect(() => {
    if (reduced) return;
    const rows = [...ref.current.querySelectorAll('.band__track')];
    const loops = rows.map((r, i) => gsap.to(r.children, { xPercent: i ? 100 : -100, duration: 26, ease: 'none', repeat: -1 }));
    loops[1].progress(0.5);
    const lenis = getLenis();
    let dir = 1;
    const on = ({ velocity }) => {
      if (Math.abs(velocity) > 0.4) dir = velocity > 0 ? 1 : -1;
      const ts = dir * (1 + Math.min(Math.abs(velocity) / 10, 5));
      loops.forEach((l) => gsap.to(l, { timeScale: ts, duration: 0.4, overwrite: true }));
    };
    lenis?.on('scroll', on);
    return () => { loops.forEach((l) => l.kill()); lenis?.off('scroll', on); };
  }, []);

  const row = (k) => (
    <div className="band__row" key={k}>
      {WORDS.map((w) => <span key={w} className="band__word">{w}<i aria-hidden="true">✦</i></span>)}
    </div>
  );
  return (
    <section ref={ref} className="band" aria-label="Graphic design, video editing, web development, AI video, branding, motion">
      <div className="band__strip band__strip--a" aria-hidden="true"><div className="band__track">{row(1)}{row(2)}</div></div>
      <div className="band__strip band__strip--b" aria-hidden="true"><div className="band__track">{row(1)}{row(2)}</div></div>
    </section>
  );
}
