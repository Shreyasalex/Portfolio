import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SKILLS } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

// Small line glyphs for skills that are practices, not products.
const GLYPHS = {
  ui: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 8.5h18M7 13h5M7 16h8" /></>,
  ux: <><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20c.8-3.6 3.4-5.6 6.5-5.6s5.7 2 6.5 5.6" /></>,
  wire: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 9v12M13 13h5M13 17h3" /></>,
  responsive: <><rect x="2.5" y="5" width="13" height="10" rx="1.5" /><rect x="15.5" y="9" width="6" height="11" rx="1.5" /><path d="M6 19h6" /></>,
  agent: <><rect x="4.5" y="7" width="15" height="11" rx="3" /><path d="M12 3.5V7M9 12h.01M15 12h.01M9.5 15h5" /></>,
  prompt: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5l2 1.5-2 1.5M12 12.5h4" /></>,
  gen: <><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z" /><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" /></>,
};

function Icon({ icon, tone }) {
  if (icon.startsWith(':')) {
    return (
      <svg className="sk__glyph" viewBox="0 0 24 24" fill="none" stroke={tone} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {GLYPHS[icon.slice(1)]}
      </svg>
    );
  }
  return <img className="sk__logo" src={`/skills/${icon}.svg`} alt="" loading="lazy" width="28" height="28" />;
}

// Skills as a bento of tool cards: every group has its own colour,
// every tool its official logo.
export default function Skills() {
  const ref = useRef(null);
  useGSAP(() => {
    if (reduced) return;
    gsap.utils.toArray('.skcard', ref.current).forEach((card) => {
      gsap.from(card, { y: 50, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 90%' } });
      gsap.from(card.querySelectorAll('.sk'), { y: 16, autoAlpha: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05, delay: 0.15, scrollTrigger: { trigger: card, start: 'top 90%' } });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="skills" className="skills section">
      <div className="skills__head">
        <h2 className="section-title">Skills</h2>
        <p>Design, video and full-stack web, with AI tools across all three.</p>
      </div>
      <ul className="skgrid">
        {SKILLS.map((g, k) => (
          <li key={g.group} className={`skcard skcard--${k}`} style={{ '--tone': g.tone }}>
            <header className="skcard__head">
              <span className="skcard__no">{String(k + 1).padStart(2, '0')}</span>
              <h3>{g.group}</h3>
              <span className="skcard__count">{g.items.length}</span>
            </header>
            <ul className="skcard__items">
              {g.items.map((it) => (
                <li key={it.name} className="sk">
                  <span className="sk__icon"><Icon icon={it.icon} tone={g.tone} /></span>
                  <span className="sk__name">{it.name}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
