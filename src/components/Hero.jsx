import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Signature from './Signature.jsx';
import { world } from '../lib/world.js';
import { PROFILE } from '../data/content.js';
import { reduced, scrollToId } from '../lib/smooth.js';

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

const ROLES = ['Graphic designer.', 'Video editor.', 'Web developer.'];
const FACTS = [
  ['Studying', 'Final-year B.E. Computer Science, MIT Mysore'],
  ['Now', 'Graphic Designer at OPSLAVVY'],
  ['Leading', 'Lead Editor in Chief and Technical Head, Stack Forge'],
  ['What I do', 'I design the brand, cut the video and build the site, so the idea stays the same everywhere.'],
];

// One pinned scroll story on white:
//  1 the name over the wall of work  2 the signature is written
//  3 who I am  4 my photo  5 the details, one line at a time
export default function Hero({ ready }) {
  const root = useRef(null);

  useGSAP(() => {
    if (!ready || reduced) return;
    gsap.fromTo('.hw__char', { yPercent: 115 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.05 });
    gsap.fromTo('.hw__foot > *, .hw__status', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.5 });
    gsap.fromTo(world, { camZ: 26 }, { camZ: 12, duration: 2.4, ease: 'expo.out' });
  }, { scope: root, dependencies: [ready] });

  useGSAP(() => {
    world.morph = 0; world.opacity = 1;
    if (reduced) return;
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: root.current, start: 'top top', end: '+=520%', pin: '.hw', scrub: 0.8,
        onUpdate: (s) => { world.morph = 0; world.camZ = 12 - 4 * s.progress; world.opacity = 1 - smooth(0.22, 0.32, s.progress); },
      },
    });
    // 1 -> 2: the signature is written over the name
    tl.to('.hw__foot, .hw__status', { autoAlpha: 0, y: -20, duration: 0.05 }, 0.01)
      .fromTo('.hw__sig .sig__pen', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.15, ease: 'none' }, 0.04)
      .to('.hw__char', { color: 'rgba(11,12,16,0)', duration: 0.1, ease: 'none' }, 0.06)
      .fromTo('.hw__sig .sig__swoosh', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.04, ease: 'none' }, 0.18)
      .to('.hw__name, .hw__sig', { autoAlpha: 0, yPercent: -30, duration: 0.06, ease: 'power2.in' }, 0.24)
    // 3: who I am
      .fromTo('.hw__hi', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.05 }, 0.3)
      .fromTo('.hw__role', { autoAlpha: 0, yPercent: 100 }, { autoAlpha: 1, yPercent: 0, duration: 0.04, stagger: 0.035 }, 0.35)
      .to('.hw__who', { autoAlpha: 0, y: -50, duration: 0.05, ease: 'power2.in' }, 0.5)
    // 4: the photo rises out of its panel
      .fromTo('.hw__panel', { scaleY: 0 }, { scaleY: 1, duration: 0.06, ease: 'expo.out' }, 0.55)
      .fromTo('.hw__photo', { yPercent: 30, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.08, ease: 'expo.out' }, 0.58)
      .fromTo('.hw__tag', { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.04 }, 0.63)
      .fromTo('.hw__psig .sig__pen', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.1, ease: 'none' }, 0.6)
      .fromTo('.hw__psig .sig__swoosh', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.03, ease: 'none' }, 0.7)
      .fromTo('.hw__plabel', { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.03, stagger: 0.025 }, 0.62)
    // 5: the details, one line at a time
      .fromTo('.hw__fact', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.04, stagger: 0.055 }, 0.66)
      .fromTo('.hw__ctas', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.04 }, 0.9)
      .to({}, { duration: 0.06 }, 0.94);
  }, { scope: root });

  return (
    <section ref={root} id="top" className="hero" aria-label="Introduction">
      <div className="hw">
        {/* 1 + 2: name and signature */}
        <h1 className="hw__name" aria-label="Shreyas M, graphic designer, video editor and web developer">
          {'SHREYAS'.split('').map((c, i) => <span key={i} className="hw__mask"><span className="hw__char">{c}</span></span>)}
        </h1>
        <div className="hw__sig" aria-hidden="true"><Signature /></div>
        <div className="hw__foot">
          <p className="hw__intro">Graphic designer, video editor and web developer. Final-year CSE at MIT Mysore, designing for brands at OPSLAVVY.</p>
          <div className="hw__ctas0">
            <a href="#work" className="btn btn--solid" onClick={(e) => { e.preventDefault(); scrollToId('work'); }}>See the work</a>
            <a href="#contact" className="btn btn--ghost" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }}>Get in touch</a>
          </div>
        </div>
        <p className="hw__status"><span className="hw__dot" aria-hidden="true" />Open to full-time roles and freelance work</p>

        {/* 3: who I am */}
        <div className="hw__who" aria-hidden="true">
          <p className="hw__hi">Hi, I'm Shreyas.</p>
          <p className="hw__roles">{ROLES.map((r) => <span key={r} className="hw__rmask"><span className="hw__role">{r}</span></span>)}</p>
        </div>

        {/* 4 + 5: photo with the details beside it */}
        <div className="hw__me">
          <figure className="hw__portrait">
            <span className="hw__panel" aria-hidden="true" />
            <img className="hw__photo" src={PROFILE.cutout} alt="Shreyas M" />
            <span className="hw__plabel hw__plabel--a" aria-hidden="true"><i />Graphic designer</span>
            <span className="hw__plabel hw__plabel--b" aria-hidden="true"><i />Video editor</span>
            <span className="hw__plabel hw__plabel--c" aria-hidden="true"><i />Web developer</span>
            <span className="hw__psig" aria-hidden="true"><Signature color="#0b0c10" /></span>
            <figcaption className="hw__tag">Shreyas M <span>{PROFILE.location}</span></figcaption>
          </figure>
          <div className="hw__facts">
            {FACTS.map(([k, v]) => (
              <div key={k} className="hw__fact"><span>{k}</span><p>{v}</p></div>
            ))}
            <div className="hw__ctas">
              <a href="#work" className="btn btn--solid" onClick={(e) => { e.preventDefault(); scrollToId('work'); }}>See the work</a>
              <a href={PROFILE.resume} className="btn btn--ghost" download>Download Résumé (PDF)</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
