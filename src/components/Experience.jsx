import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EXPERIENCE, PROFILE } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

const IDCards = lazy(() => import('./IDCards.jsx'));

const canWebGL = () => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } };

// Static ID cards for phones, reduced motion and no-WebGL.
function FlatCards() {
  return (
    <ul className="flatcards">
      {EXPERIENCE.map((j) => (
        <li key={j.org} className={`flatcard flatcard--${j.tone}`}>
          <span className="flatcard__photo"><img src={PROFILE.photo} alt="" loading="lazy" /></span>
          <span className="flatcard__badge">{j.mono}</span>
          <span className="flatcard__org">{j.org}</span>
          <strong className="flatcard__name">Shreyas M</strong>
          <span className="flatcard__role">{j.role}</span>
          <p>{j.text}</p>
          <span className="flatcard__foot"><span>{PROFILE.email}</span><span>{j.years}</span></span>
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const [mode, setMode] = useState('flat');
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const ok = !reduced && window.matchMedia('(min-width: 900px)').matches && canWebGL();
    setMode(ok ? '3d' : 'flat');
  }, []);

  useGSAP(() => {
    if (mode !== '3d') return;
    const n = EXPERIENCE.length;
    // Once the section is reached the cards drop in one after another on a
    // short timer (not tied to exact scroll steps, so none ever lag behind).
    let timer = 0;
    const drop = () => {
      if (timer) return;
      timer = window.setInterval(() => {
        setCount((c) => { if (c + 1 >= n) { clearInterval(timer); } return Math.min(n, c + 1); });
      }, 520);
    };
    gsap.timeline({ scrollTrigger: {
      trigger: ref.current, start: 'top top', end: '+=110%', pin: true,
      onEnter: drop, onEnterBack: drop,
    } });
    ScrollTrigger.create({ trigger: ref.current, start: 'top 60%', onEnter: drop });
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', onToggle: (s) => setActive(s.isActive) } });
    // this pin is created after the rest of the page: re-measure everything
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => clearInterval(timer);
  }, { scope: ref, dependencies: [mode] });

  return (
    <section ref={ref} id="experience" className={`experience experience--${mode}`}>
      <div className="experience__head">
        <h2 className="section-title">Where I've worked</h2>
        {mode === '3d' && <p className="experience__hint">Grab a card and throw it.</p>}
      </div>
      {mode === '3d' ? (
        <div className="experience__stage">
          <Suspense fallback={null}><IDCards jobs={EXPERIENCE} count={count} active={active} /></Suspense>
        </div>
      ) : <FlatCards />}
      <ul className="sr-only">
        {EXPERIENCE.map((j) => <li key={j.org}>{j.role}, {j.org}, {j.years}. {j.text}</li>)}
      </ul>
    </section>
  );
}
