import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SKILLS } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

// Skills straight from the résumé: one row per group, the tools as chips.
export default function Skills() {
  const ref = useRef(null);
  useGSAP(() => {
    if (reduced) return;
    gsap.utils.toArray('.skill', ref.current).forEach((row) => {
      gsap.from(row.querySelectorAll('.skill__name, .chip'), { y: 40, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.04, scrollTrigger: { trigger: row, start: 'top 88%' } });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="skills" className="skills section">
      <div className="skills__head">
        <h2 className="section-title">Skills</h2>
        <p>Design, video and full-stack web, with AI tools across all three.</p>
      </div>
      <ul className="skills__list">
        {SKILLS.map((s) => (
          <li key={s.group} className="skill">
            <h3 className="skill__name">{s.group}</h3>
            <ul className="skill__chips">{s.items.map((it) => <li key={it} className="chip">{it}</li>)}</ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
