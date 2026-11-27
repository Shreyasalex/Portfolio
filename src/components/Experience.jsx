import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { EXPERIENCE, PROFILE } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

// Where I've worked: ID cards hanging on lanyards. Plain DOM + GSAP (no 3D,
// no physics engine), so it is light on every device and never lags.
//  - scrolling in drops the cards one by one; each swings and settles
//  - grab a card and swing it; let go and it springs back like a pendulum
function Hanger({ job, i }) {
  const ref = useRef(null);

  // pointer swing: the whole lanyard pivots from its top clip
  const down = (e) => {
    const el = ref.current;
    if (reduced || e.button > 0) return;
    el.setPointerCapture(e.pointerId);
    const r = el.getBoundingClientRect();
    const px = r.left + r.width / 2, py = r.top;          // pivot at the clip
    const quickRot = gsap.quickTo(el, 'rotation', { duration: 0.25, ease: 'power3.out' });
    let last = 0, vel = 0, t = performance.now();
    gsap.killTweensOf(el, 'rotation');
    el.classList.add('is-held');
    const move = (ev) => {
      const ang = Math.atan2(ev.clientX - px, Math.max(60, ev.clientY - py)) * (-180 / Math.PI);
      const a = gsap.utils.clamp(-55, 55, ang);
      const now = performance.now(); vel = (a - last) / Math.max(1, now - t) * 16; last = a; t = now;
      quickRot(a);
    };
    const up = () => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      el.classList.remove('is-held');
      // a fling keeps a little momentum, then it swings back to rest
      gsap.timeline()
        .to(el, { rotation: gsap.utils.clamp(-60, 60, last + vel * 6), duration: 0.25, ease: 'power2.out' })
        .to(el, { rotation: 0, duration: 2.4, ease: 'elastic.out(1, 0.22)' });
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  };

  return (
    <li ref={ref} className={`hanger hanger--${job.tone}`} style={{ '--i': i }} onPointerDown={down} data-cursor="Swing">
      <span className="hanger__strap" aria-hidden="true"><span>SHREYAS M · SHREYAS M · SHREYAS M · SHREYAS M ·</span></span>
      <span className="hanger__clip" aria-hidden="true" />
      <article className="idcard">
        <span className="idcard__slot" aria-hidden="true" />
        <span className="idcard__photo"><img src={PROFILE.photo} alt="" loading="lazy" draggable="false" /></span>
        <span className={`idcard__badge ${job.logo ? 'idcard__badge--logo' : ''}`}>{job.logo ? <img src={job.logo} alt={`${job.org} logo`} draggable="false" /> : job.mono}</span>
        <span className="idcard__org">{job.org}</span>
        <strong className="idcard__name">Shreyas M</strong>
        <span className="idcard__role">{job.role}</span>
        <p>{job.text}</p>
        <span className="idcard__foot"><span>{PROFILE.email}</span><span>{job.years}</span></span>
      </article>
    </li>
  );
}

export default function Experience() {
  const ref = useRef(null);

  useGSAP(() => {
    if (reduced) return;
    const cards = gsap.utils.toArray('.hanger', ref.current);
    const wide = window.matchMedia('(min-width: 900px)').matches;
    if (wide) {
      // pinned and scrubbed: the cards drop in as you scroll, so you always see them arrive
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: `+=${60 + cards.length * 30}%`, pin: true, scrub: 0.6 } });
      cards.forEach((c, k) => {
        tl.fromTo(c, { yPercent: -135, rotation: k % 2 ? 9 : -9 }, { yPercent: 0, rotation: 0, duration: 1, ease: 'back.out(1.6)' }, k * 0.55);
      });
      tl.to({}, { duration: 0.6 });
    } else {
      // phones/tablets: each card drops and swings as it enters the row
      gsap.set(cards, { yPercent: -40, rotation: -8, opacity: 0 });
      gsap.to(cards, { yPercent: 0, rotation: 0, opacity: 1, duration: 1.6, ease: 'elastic.out(1, 0.35)', stagger: 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 70%' } });
    }
    // a gentle idle sway, each card slightly out of step
    cards.forEach((c, k) => gsap.to(c.querySelector('.idcard'), { rotation: k % 2 ? 1.6 : -1.6, duration: 2.6 + k * 0.3, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% -40%' }));
  }, { scope: ref });

  return (
    <section ref={ref} id="experience" className="experience experience--dom">
      <div className="experience__head">
        <h2 className="section-title">Where I've worked</h2>
        <p className="experience__hint">Grab a card and swing it.</p>
      </div>
      <ul className="hangers">
        {EXPERIENCE.map((j, i) => <Hanger key={j.org} job={j} i={i} />)}
      </ul>
      <ul className="sr-only">
        {EXPERIENCE.map((j) => <li key={j.org}>{j.role}, {j.org}, {j.years}. {j.text}</li>)}
      </ul>
    </section>
  );
}
