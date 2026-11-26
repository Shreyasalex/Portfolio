import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// mobile address bars resizing the viewport must not re-measure every trigger mid-scroll
ScrollTrigger.config({ ignoreMobileResize: true });

export const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;

export function initSmooth() {
  if (reduced || lenis) return lenis;
  // light smoothing: smooth but never trailing behind the wheel; touch uses native scrolling
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 0.9, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

// Elements inside the horizontal work pan can't be scrolled to directly:
// Work.jsx registers a function that returns the right vertical position.
const targets = new Map();
export const registerTarget = (id, fn) => { targets.set(id, fn); return () => targets.delete(id); };

export function scrollToId(id) {
  const fn = targets.get(id);
  if (fn) {
    const y = fn();
    if (y == null) return; // the target navigated away (e.g. to another page)
    if (lenis) lenis.scrollTo(y, { duration: 1.8 }); else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.8 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}
