import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Signature from './Signature.jsx';
import { PROFILE, SOCIALS } from '../data/content.js';
import { reduced, getLenis } from '../lib/smooth.js';
import { world } from '../lib/world.js';

export default function Footer() {
  const ref = useRef(null);
  // the giant name reacts to the cursor: nearby letters lift and turn blue
  useGSAP(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    const name = ref.current.querySelector('.footer__name');
    const chars = [...name.querySelectorAll('p span')];
    const ys = chars.map((c) => gsap.quickTo(c, 'yPercent', { duration: 0.5, ease: 'power3' }));
    const move = (e) => chars.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const k = Math.max(0, 1 - d * 6);
      ys[i](-14 * k);
      c.style.color = k > 0.55 ? 'var(--accent)' : '';
    });
    const leave = () => chars.forEach((c, i) => { ys[i](0); c.style.color = ''; });
    name.addEventListener('pointermove', move);
    name.addEventListener('pointerleave', leave);
    return () => { name.removeEventListener('pointermove', move); name.removeEventListener('pointerleave', leave); };
  }, { scope: ref });

  // the giant name fills with blue, left to right, as you reach the end
  useGSAP(() => {
    if (reduced) return;
    gsap.fromTo('.footer__fill', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none',
      scrollTrigger: { trigger: '.footer__name', start: 'top 95%', end: 'bottom bottom', scrub: 0.6 } });
  }, { scope: ref });

  useGSAP(() => {
    // the frame ring fades away before the footer so nothing sits behind the text
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 95%', end: 'top 45%', scrub: true,
      onUpdate: (st) => { world.opacity = 0.55 * (1 - st.progress); world.morph = 2; world.camZ = 10; world.dark = 1; } } });
    if (reduced) { gsap.set('.footer .sig__pen, .footer .sig__swoosh', { strokeDashoffset: 0 }); return; }
    gsap.from('.footer__name span', { yPercent: 100, stagger: 0.04, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer__name', start: 'top 95%' } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.footer__name', start: 'top 75%' } });
    tl.fromTo('.footer .sig__pen', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power1.inOut' }, 0.6)
      .fromTo('.footer .sig__swoosh', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.out' });
  }, { scope: ref });

  return (
    <footer ref={ref} className="footer">
      <div className="footer__top">
        <div className="footer__cta">
          <p>Have a project or a role in mind?</p>
          <a className="footer__mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
        <div className="footer__links">
          <ul>
            {SOCIALS.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener"><span>{s.label}</span><em>{s.handle}</em></a></li>
            ))}
          </ul>
          <a className="btn btn--accent" href={PROFILE.resume} download>Download Résumé (PDF)</a>
        </div>
      </div>

      <div className="footer__name" aria-label="Shreyas M">
        <p aria-hidden="true">{'SHREYAS M'.split('').map((c, i) => <span key={i}>{c === ' ' ? ' ' : c}</span>)}</p>
        <p className="footer__fill" aria-hidden="true">{'SHREYAS M'.split('').map((c, i) => <span key={i}>{c === ' ' ? '\u00a0' : c}</span>)}</p>
        <div className="footer__sig"><Signature color="#0b0c10" /></div>
      </div>

      <div className="footer__bottom">
        <span>© 2026 Shreyas M. Designed and built by me.</span>
        <button type="button" className="totop" aria-label="Back to top" onClick={() => (getLenis() ? getLenis().scrollTo(0, { duration: 2.4 }) : window.scrollTo(0, 0))}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs><path id="totop-c" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
            <text><textPath href="#totop-c">BACK TO TOP · BACK TO TOP · BACK TO TOP · </textPath></text>
          </svg>
          <span className="totop__arrow" aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
}
