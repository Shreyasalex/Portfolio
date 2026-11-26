import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PROFILE, EXPERIENCE, WORK, SKILLS } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

const INCLUDES = ['Experience', 'Selected client work', 'Builds and hackathons', 'Design, video, AI and web skills', 'Education', 'Certifications'];

export default function Resume() {
  const ref = useRef(null);
  useGSAP(() => {
    if (reduced) return;
    gsap.fromTo('.paper', { rotate: -5, y: 140 }, { rotate: 1.5, y: -30, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
  }, { scope: ref });

  const sites = WORK.find((c) => c.id === 'websites').items.slice(0, 2);

  return (
    <section ref={ref} id="resume" className="resume section">
      {/* Live preview of the résumé. Keep it in sync with your PDF. */}
      <article className="paper" aria-label="Résumé preview">
        <header>
          <h3>Shreyas M</h3>
          <p className="paper__role">Graphic Designer, Video Editor, Web Developer</p>
          <p className="paper__contact">{PROFILE.email} | {PROFILE.phone} | {PROFILE.location}</p>
        </header>
        <h4>Experience</h4>
        <ul>{EXPERIENCE.map((j) => <li key={j.org}><span><strong>{j.role}</strong>, {j.org}</span><span>{j.years}</span></li>)}</ul>
        <h4>Selected work</h4>
        <ul>{sites.map((s) => <li key={s.slug}><span><strong>{s.title}</strong></span><span>{s.role.split(':')[0]}</span></li>)}</ul>
        <h4>Skills</h4>
        {SKILLS.map((g) => <p key={g.group} className="paper__skills"><strong>{g.group}:</strong> {g.items.join(', ')}</p>)}
        <h4>Education</h4>
        <ul><li><span><strong>B.E. Computer Science and Engineering</strong>, {PROFILE.college}, CGPA {PROFILE.cgpa}</span><span>2023 to 2027</span></li></ul>
      </article>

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
