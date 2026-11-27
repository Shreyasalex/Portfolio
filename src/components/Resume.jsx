import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PROFILE } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

const INCLUDES = ['Experience', 'Selected client work', 'Builds and hackathons', 'Design, video, AI and web skills', 'Education', 'Certifications'];

export default function Resume() {
  const ref = useRef(null);
  useGSAP(() => {
    if (reduced) return;
    gsap.fromTo('.paper', { rotate: -5, y: 140 }, { rotate: 1.5, y: -30, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
  }, { scope: ref });


  return (
    <section ref={ref} id="resume" className="resume section">
      {/* The actual résumé, page 1 of the PDF, rendered as an image */}
      <a className="paper paper--img" href={PROFILE.resume} target="_blank" rel="noopener" data-cursor="Open" aria-label="Open the résumé PDF">
        <img src="/resume/resume-page.webp" alt="Résumé of Shreyas M, page 1" width="1836" height="2376" loading="lazy" />
      </a>

      <div className="resume__copy">
        <h2 className="resume__title">Take it<br />with you</h2>
        <p>Experience, client work, builds, skills and education on one A4 page, ready to forward to your team.</p>
        <ul className="resume__list">{INCLUDES.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="resume__actions">
          <a className="btn btn--accent" href={PROFILE.resume} download>Download Résumé (PDF)</a>
          <a className="btn btn--line" href={PROFILE.resume} target="_blank" rel="noopener">Open in a new tab</a>
        </div>
      </div>
    </section>
  );
}
