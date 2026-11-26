import { useEffect } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis, reduced } from '../lib/smooth.js';

// Site-wide motion polish:
//  - media leans with the scroll velocity (a --skew custom property);
//  - images wipe open from the bottom as they enter, settling from a zoom.
const REVEAL = '.offer__art, .monitor, .paper';

export default function Polish({ ready }) {
  useEffect(() => {
    if (!ready || reduced) return;
    const lenis = getLenis();
    // a fully clipped element never counts as visible, so watch its parent
    const owner = new Map();
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      (owner.get(e.target) || []).forEach((el) => el.classList.add('is-in'));
      io.unobserve(e.target);
    }), { threshold: 0.12 });
    const seen = new WeakSet();
    const watch = () => document.querySelectorAll(REVEAL).forEach((el) => {
      if (seen.has(el) || el.classList.contains('is-in')) return;
      seen.add(el); el.classList.add('rv');
      const p = el.parentElement;
      owner.set(p, [...(owner.get(p) || []), el]);
      io.observe(p);
    });
    watch();
    // the work wall re-renders when filtered; pick up new tiles too
    const mo = new MutationObserver(watch);
    mo.observe(document.getElementById('main'), { childList: true, subtree: true });
    // liquid hover: a shared SVG displacement filter ripples the image under the cursor
    const disp = document.querySelector('#liquid feDisplacementMap');
    const turb = document.querySelector('#liquid feTurbulence');
    const LIQ = '.offer__art img, .plinth__imgs img, .monitor__img';
    let active = null;
    const ripple = { s: 0, f: 0.012 };
    const apply = () => { disp.setAttribute('scale', ripple.s.toFixed(1)); turb.setAttribute('baseFrequency', `${ripple.f.toFixed(4)} ${(ripple.f * 1.6).toFixed(4)}`); };
    const over = (e) => {
      const host = e.target.closest?.('.offer__art, .plinth__stage, .monitor');
      if (!host || host === active) return;
      active = host;
      host.querySelectorAll('img').forEach((im) => { im.style.filter = 'url(#liquid)'; });
      gsap.killTweensOf(ripple);
      gsap.timeline({ onUpdate: apply, onComplete: () => host.querySelectorAll('img').forEach((im) => { im.style.filter = ''; }) })
        .fromTo(ripple, { s: 0, f: 0.018 }, { s: 38, f: 0.008, duration: 0.45, ease: 'power2.out' })
        .to(ripple, { s: 0, duration: 1.1, ease: 'power3.out' });
    };
    const out = (e) => { if (active && !active.contains(e.relatedTarget)) active = null; };
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);

    // scroll progress line along the top of the screen
    const bar = document.querySelector('.progress span');
    const onProg = ({ progress }) => { if (bar) bar.style.transform = `scaleX(${progress})`; };
    lenis?.on('scroll', onProg);

    // every section holds at the top once it is fully in view, so all of its
    // animations finish before the page moves on; it eases back as it leaves
    const HOLD = ['services', 'awards', 'resume', 'personal'];
    const holds = [];
    HOLD.forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      // only sections that fit the screen are held; tall ones scroll freely
      if (sec.offsetHeight > window.innerHeight * 1.05) return;
      holds.push(ScrollTrigger.create({
        trigger: sec, start: 'top top', end: () => `+=${Math.round(window.innerHeight * 0.4)}`,
        pin: true, pinSpacing: true, invalidateOnRefresh: true,
      }));
    });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    // giant outlined words drift sideways behind each section
    const WORDS = [['services', 'SERVICES'], ['work', 'SELECTED WORK'], ['skills', 'SKILLS'], ['awards', 'AWARDS'], ['resume', 'RÉSUMÉ'], ['personal', 'ABOUT ME']];
    const words = [];
    WORDS.forEach(([id, text], i) => {
      const sec = document.getElementById(id);
      if (!sec || sec.querySelector(':scope > .bgword')) return;
      const w = document.createElement('div');
      w.className = 'bgword'; w.setAttribute('aria-hidden', 'true'); w.textContent = `${text} ${text}`;
      sec.classList.add('has-bgword'); sec.prepend(w); words.push(w);
      gsap.fromTo(w, { xPercent: i % 2 ? -30 : 0 }, { xPercent: i % 2 ? 0 : -30, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 1 } });
    });

    // supporting paragraphs rise in line by line from behind a mask
    const splits = [];
    document.fonts.ready.then(() => {
      document.querySelectorAll('.skills__head p, .resume__copy > p, .personal__hint, .offer__note, .footer__cta p, .award p, .wcard__info p').forEach((el) => {
        const sp = new SplitText(el, { type: 'lines', linesClass: 'ln', mask: 'lines' });
        splits.push(sp);
        gsap.from(sp.lines, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 90%' } });
      });
    });

    return () => {
      lenis?.off('scroll', onProg); io.disconnect(); mo.disconnect();
      holds.forEach((h) => h.kill());
      document.removeEventListener('pointerover', over); document.removeEventListener('pointerout', out);
      splits.forEach((sp) => sp.revert());
      words.forEach((w) => w.remove());
    };
  }, [ready]);
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="liquid" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
