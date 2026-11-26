import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

// Podium numbers count up; certificates sit in a stack that fans out.
export default function Awards() {
  const ref = useRef(null);
  useGSAP(() => {
    const nums = gsap.utils.toArray('.podium__num', ref.current);
    if (reduced) return;
    nums.forEach((el) => {
      const to = +el.dataset.to; const o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.4, ease: 'expo.out', snap: { v: 1 }, onUpdate: () => (el.textContent = o.v), scrollTrigger: { trigger: el, start: 'top 85%' } });
    });
    gsap.from('.podium', { y: 60, autoAlpha: 0, stagger: 0.12, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.podiums', start: 'top 85%' } });
    gsap.fromTo('.cert', { rotate: 0, x: 0, y: (i) => i * -8 }, {
      rotate: (i) => [-7, 0, 7][i] ?? 0, x: (i) => [-1, 0, 1][i] * 115, y: (i) => [18, -10, 18][i] ?? 0,
      ease: 'power2.out', scrollTrigger: { trigger: '.certs', start: 'top 80%', end: 'top 30%', scrub: true },
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="awards" className="awards section">
      <h2 className="section-title">Awards and certifications</h2>
      <div className="awards__grid">
        <div className="podiums">
          {ACHIEVEMENTS.map((a) => (
            <article key={a.event} className="podium">
              <p className="podium__rank"><span className="podium__num" data-to={a.place}>{a.place}</span><sup>{a.suffix}</sup></p>
              <div className="podium__info"><span>Place</span><h3>{a.event}</h3></div>
            </article>
          ))}
        </div>
        <div className="certs" aria-label="Certifications">
          {CERTIFICATIONS.map((c) => (
            <article key={c.title} className="cert">
              <span className="cert__label">Certificate of completion</span>
              <h3>{c.title}</h3>
              <p>Awarded to <strong>Shreyas M</strong></p>
              <div className="cert__foot">
                <span>{c.by}</span>
                <span className="cert__seal" aria-hidden="true">{c.mono}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
