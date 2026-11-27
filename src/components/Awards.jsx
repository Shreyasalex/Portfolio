import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ACHIEVEMENTS, CERTIFICATIONS, HONOURS } from '../data/content.js';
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
    gsap.from('.honour', { y: 50, autoAlpha: 0, stagger: 0.12, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.honours', start: 'top 88%' } });
    // the certificates fan out on wide screens; on phones they sit as a tidy stack
    const mm = gsap.matchMedia();
    mm.add('(min-width: 700px)', () => {
      gsap.fromTo('.cert', { rotate: 0, x: 0, y: (i) => i * -8 }, {
        rotate: (i) => [-7, 0, 7][i] ?? 0, x: (i) => [-1, 0, 1][i] * 115, y: (i) => [18, -10, 18][i] ?? 0,
        ease: 'power2.out', scrollTrigger: { trigger: '.certs', start: 'top 80%', end: 'top 30%', scrub: true },
      });
    });
    mm.add('(max-width: 699px)', () => {
      gsap.from('.cert', { y: 40, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.certs', start: 'top 85%' } });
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
      <div className="honours">
        <h3 className="honours__title">Honours</h3>
        <ul className="honours__list">
          {HONOURS.map((h) => (
            <li key={h.title} className="honour">
              <span className="honour__medal" aria-hidden="true">
                <svg viewBox="0 0 48 56"><path d="M14 2h8l6 14h-8zM34 2h-8l-6 14h8z" fill="currentColor" opacity=".55" /><circle cx="24" cy="34" r="17" fill="currentColor" /><path d="M24 24.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" fill="#fff" /></svg>
              </span>
              <div className="honour__body">
                <span className="honour__year">{h.year}</span>
                <h4>{h.title}</h4>
                <p className="honour__role">{h.role}</p>
                <p className="honour__org">{h.org}</p>
              </div>
              {h.img ? <img className="honour__img" src={h.img} alt={`${h.title} certificate`} loading="lazy" /> : <span className="honour__soon">Certificate coming soon</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
