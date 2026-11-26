import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { reduced } from '../lib/smooth.js';

// Loader: one artboard reshapes through every format Shreyas designs for,
// while the counter runs to 100. Then the panel lifts away.
const FORMATS = [
  { label: 'Instagram post', ratio: '1:1', w: 1, h: 1 },
  { label: 'Carousel', ratio: '4:5', w: 4, h: 5 },
  { label: 'Reel', ratio: '9:16', w: 9, h: 16 },
  { label: 'Web banner', ratio: '728×90', w: 728, h: 90 },
  { label: 'Website', ratio: '16:10', w: 16, h: 10 },
  { label: 'Film', ratio: '16:9', w: 16, h: 9 },
];

export default function Intro({ onDone }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (reduced) { el.remove(); onDone(); return; }
    const frame = el.querySelector('.loader__frame');
    const ratio = el.querySelector('.loader__ratio');
    const label = el.querySelector('.loader__format');
    const count = el.querySelector('.loader__count');
    const base = Math.min(window.innerWidth, window.innerHeight) * 0.32;
    const size = (f) => {
      const r = f.w / f.h;
      const w = r >= 1 ? Math.min(base * Math.sqrt(r) * 1.1, window.innerWidth * 0.82, base * 2.3) : base * Math.sqrt(r);
      return { width: w, height: w / r };
    };
    gsap.set(frame, size(FORMATS[0]));
    const c = { v: 0 };
    const tl = gsap.timeline();
    tl.to(c, { v: 100, duration: 2.9, ease: 'power2.inOut', onUpdate: () => (count.textContent = Math.round(c.v)) }, 0);
    FORMATS.slice(1).forEach((f, i) => {
      tl.to(frame, { ...size(f), duration: 0.42, ease: 'expo.inOut', onStart: () => { ratio.textContent = f.ratio; label.textContent = f.label; } }, 0.46 * (i + 1));
    });
    // hand-off: the format frame flies over and becomes the arch around the photo
    tl.add(() => {
      const arch = document.querySelector('.hw');
      const meta = el.querySelector('.loader__meta');
      if (!arch) return;
      const r = frame.getBoundingClientRect();
      const t = arch.getBoundingClientRect();
      gsap.set(frame, { position: 'fixed', left: r.left, top: r.top, width: r.width, height: r.height, margin: 0, zIndex: 2 });
      ratio.textContent = '';
      const hand = gsap.timeline({ onComplete: () => { gsap.set(el, { display: 'none' }); } });
      hand.to(meta, { autoAlpha: 0, duration: 0.3 }, 0)
        .to(frame, { left: t.left, top: t.top, width: t.width, height: t.height, borderRadius: 0, borderColor: 'rgba(46,54,255,0)', duration: 1.1, ease: 'expo.inOut' }, 0.05)
        .to(el, { backgroundColor: 'rgba(255,255,255,0)', duration: 0.7, ease: 'power2.inOut' }, 0.6)
        .add(onDone, 0.75)
        .to(frame, { autoAlpha: 0, duration: 0.3 }, 1.05);
    }, '+=0.15');
    return () => tl.kill();
  }, [onDone]);

  return (
    <div ref={ref} className="loader" aria-hidden="true">
      <div className="loader__frame"><span className="loader__ratio">1:1</span></div>
      <div className="loader__meta">
        <span className="loader__format">Instagram post</span>
        <span className="loader__count">0</span>
      </div>
    </div>
  );
}
