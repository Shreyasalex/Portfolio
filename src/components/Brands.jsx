import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BRANDS } from '../data/content.js';
import { reduced } from '../lib/smooth.js';
import { createBlast } from '../three/blast.js';

const initials = (n) => n.replace(/^The /, '').replace(/[^A-Za-z ]/g, ' ').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// Positions along two arcs (percent of the stage), like the reference:
// the outer pills bow in toward the orb at the top and bottom.
const LEFT = 6;
function slot(i) {
  const left = i < LEFT;
  const k = left ? i : i - LEFT;
  const n = left ? LEFT : BRANDS.length - LEFT;
  const t = n > 1 ? k / (n - 1) : 0.5;
  const bow = (2 * t - 1) ** 2;
  return {
    x: left ? 13 + 9 * bow : 87 - 8 * bow,
    y: (left ? 13 : 16) + t * (left ? 74 : 66),
  };
}

function Pill({ brand }) {
  return (
    <span className="pill__in">
      {brand.logo
        ? <img className="pill__logo" src={brand.logo} alt={brand.name} loading="lazy" />
        : <><span className="pill__mark" aria-hidden="true">{initials(brand.name)}</span><span className="pill__name">{brand.name}</span></>}
    </span>
  );
}

// 1. A globe of light forms and charges.  2. It blasts.  3. The blast settles
// into a ring-lit orb holding the title, and the brands fly out of it one by
// one into two arcs of glass pills.
export default function Brands() {
  const ref = useRef(null);
  const canvasRef = useRef(null);
  const blast = useRef(null);

  useEffect(() => {
    try { blast.current = createBlast(canvasRef.current, { reduced, colors: ['#fff3e0', '#ffc98a', '#ff9f4a'], additive: true }); } catch (e) { console.warn(e); }
    const io = new IntersectionObserver(([e]) => blast.current?.setActive(e.isIntersecting));
    io.observe(ref.current);
    return () => { io.disconnect(); blast.current?.dispose(); };
  }, []);

  useGSAP(() => {
    if (reduced) { blast.current?.set({ form: 1, blast: 1 }); return; }
    // the dark scene opens like a lens as it scrolls in
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 95%', end: 'top top', scrub: 0.6 } })
      .fromTo(ref.current, { clipPath: 'circle(3% at 50% 55%)' }, { clipPath: 'circle(78% at 50% 50%)', ease: 'power1.in' }, 0)
      .fromTo('.lens-ring', { scale: 0.25, autoAlpha: 1 }, { scale: 12, autoAlpha: 0, ease: 'power1.in' }, 0);
    const n = BRANDS.length;
    const s = { form: 0, charge: 0, blast: 0 };
    const push = () => blast.current?.set(s);
    const stage = ref.current.querySelector('.bstage');
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: ref.current, start: 'top top', end: `+=${140 + n * 28}%`, pin: true, scrub: 0.6 },
    });
    tl.to(s, { form: 1, duration: 0.18, ease: 'power2.out', onUpdate: push }, 0)
      .to(s, { charge: 1, duration: 0.1, ease: 'power2.in', onUpdate: push }, 0.18)
      .to(s, { blast: 1, charge: 0, duration: 0.12, ease: 'expo.out', onUpdate: push }, 0.28)
      .fromTo('.bflash', { autoAlpha: 0, scale: 0.1 }, { autoAlpha: 1, scale: 1.2, duration: 0.03, ease: 'power2.out' }, 0.28)
      .to('.bflash', { autoAlpha: 0, scale: 2.2, duration: 0.06 }, 0.31)
      // the blast settles into the orb
      .fromTo('.borb', { autoAlpha: 0, scale: 0.15, rotate: -60 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.1, ease: 'expo.out' }, 0.3)
      .fromTo('.btitle__kicker', { autoAlpha: 0, letterSpacing: '1.2em' }, { autoAlpha: 1, letterSpacing: '.45em', duration: 0.06 }, 0.36)
      .fromTo('.btitle__main', { autoAlpha: 0, yPercent: 60, filter: 'blur(10px)' }, { autoAlpha: 1, yPercent: 0, filter: 'blur(0px)', duration: 0.06 }, 0.38)
      .fromTo('.btitle__rule', { scaleX: 0 }, { scaleX: 1, duration: 0.04 }, 0.42)
      .fromTo('.btitle__text', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.05 }, 0.43);

    // pills fly out of the orb one by one, alternating sides
    const pills = gsap.utils.toArray('.pill', ref.current);
    const order = [];
    for (let k = 0; k < Math.max(LEFT, n - LEFT); k++) { if (k < LEFT) order.push(k); if (LEFT + k < n) order.push(LEFT + k); }
    order.forEach((idx, j) => {
      const el = pills[idx];
      const at = 0.47 + (j / n) * 0.46;
      tl.fromTo(el, {
        autoAlpha: 0, scale: 0.3, filter: 'blur(14px)',
        // pills are centred on their slot with CSS `translate`, so offsetLeft/Top is the centre
        x: () => stage.offsetWidth / 2 - el.offsetLeft,
        y: () => stage.offsetHeight / 2 - el.offsetTop,
      }, { autoAlpha: 1, scale: 1, filter: 'blur(0px)', x: 0, y: 0, duration: 0.07, ease: 'expo.out' }, at);
    });
    tl.to({}, { duration: 0.05 }, 0.95);
  }, { scope: ref });

  return (
    <section ref={ref} id="brands" className="brands">
      <div className="bstage">
        <canvas ref={canvasRef} className="brands__canvas" aria-hidden="true" />
        <span className="bflash" aria-hidden="true" />
        <span className="lens-ring" aria-hidden="true" />
        <div className="borb" aria-hidden="true"><span className="borb__rim" /></div>
        <div className="btitle">
          <p className="btitle__kicker">Brands I've</p>
          <h2 className="btitle__main">Worked with</h2>
          <span className="btitle__rule" aria-hidden="true" />
          <p className="btitle__text">A mix of fashion, lifestyle, tech and creative brands I've designed, built and grown with.</p>
        </div>
        <ul className="pills">
          {BRANDS.map((b, i) => {
            const p = slot(i);
            return (
              <li key={b.name} className={`pill ${i < LEFT ? 'pill--l' : 'pill--r'}`} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                <Pill brand={b} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
