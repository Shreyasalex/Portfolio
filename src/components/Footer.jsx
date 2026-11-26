import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Signature, { writeSignature, showSignature } from './Signature.jsx';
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
    const sigs = ref.current.querySelectorAll('.footer__sig .sig, .fs__sig .sig');
    if (reduced) { sigs.forEach(showSignature); return; }
    gsap.from('.footer__name span', { yPercent: 100, stagger: 0.04, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer__name', start: 'top 95%' } });
    // once you reach the footer the signature keeps writing itself: write, hold, fade, again
    const loops = [...sigs].map((svg) => gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.4 })
      .add(writeSignature(svg))
      .to(svg, { autoAlpha: 0, duration: 0.6, ease: 'power2.in' }, '+=2.4')
      .set(svg.querySelectorAll('.sig__s'), { strokeDashoffset: 1 })
      .set(svg, { autoAlpha: 1 }));
    const visible = () => loops.filter((t, k) => sigs[k].getBoundingClientRect().width > 0);
    ScrollTrigger.create({
      trigger: ref.current, start: 'top 75%', end: 'bottom top',
      onToggle: (st) => loops.forEach((t) => t.pause()) || (st.isActive && visible().forEach((t) => t.play())),
    });
  }, { scope: ref });

  const toTop = () => (getLenis() ? getLenis().scrollTo(0, { duration: 2.4 }) : window.scrollTo(0, 0));

  return (
    <footer ref={ref} className="footer">
      {/* desktop + laptop */}
      <div className="footer-lg">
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
        <nav className="footer__legal" aria-label="Legal"><a href="/privacy.html">Privacy</a><a href="/cookies.html">Cookies</a></nav>
        <button type="button" className="totop" aria-label="Back to top" onClick={toTop}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs><path id="totop-c" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
            <text><textPath href="#totop-c">BACK TO TOP · BACK TO TOP · BACK TO TOP · </textPath></text>
          </svg>
          <span className="totop__arrow" aria-hidden="true">↑</span>
        </button>
      </div>
      </div>

      {/* tablet + phone: a compact footer built for thumbs */}
      <div className="footer-sm">
        <p className="fs__kicker">Have a project or a role in mind?</p>
        <a className="fs__mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <div className="fs__actions">
          <a className="btn btn--accent" href={PROFILE.resume} download>Download Résumé</a>
          <a className="btn btn--ghost" href={PROFILE.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
        </div>
        <ul className="fs__socials">
          {SOCIALS.filter((s) => s.label !== 'WhatsApp').map((s) => (
            <li key={s.label}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>
          ))}
        </ul>
        <div className="fs__name" aria-label="Shreyas M">
          <p aria-hidden="true">SHREYAS M<i /></p>
          <div className="fs__sig" aria-hidden="true"><Signature color="#0b0c10" /></div>
        </div>
        <div className="fs__bottom">
          <div>
            <nav className="footer__legal" aria-label="Legal"><a href="/privacy.html">Privacy</a><a href="/cookies.html">Cookies</a></nav>
            <span>© 2026 Shreyas M.</span>
          </div>
          <button type="button" className="fs__top" onClick={toTop}><span aria-hidden="true">↑</span> Top</button>
        </div>
      </div>
    </footer>
  );
}
