import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MEDIA, ARCHIVES } from '../data/content.js';
import { reduced, registerTarget } from '../lib/smooth.js';
import { MediaCard, Lightbox } from './Media.jsx';

// Best work, straight from the "Best Works" folder: any number of pieces,
// each card in the exact shape of the piece (square, 4:5, 9:16, 16:9 ...).
const BEST = MEDIA.best;
const TABS = [
  { id: 'all', title: 'All', test: () => true },
  { id: 'creatives', title: 'Creatives', test: (i) => i.type === 'image' },
  { id: 'video', title: 'Reels', test: (i) => i.type === 'video' },
];

export default function Work() {
  const ref = useRef(null);
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const shown = BEST.filter(TABS.find((t) => t.id === filter).test);

  // the "What do you need?" cards jump here with a filter applied
  useEffect(() => {
    const offs = [
      registerTarget('work-creatives', () => { setFilter('creatives'); return ref.current.getBoundingClientRect().top + window.scrollY - 40; }),
      registerTarget('work-video', () => { setFilter('video'); return ref.current.getBoundingClientRect().top + window.scrollY - 40; }),
      registerTarget('work-websites', () => { window.location.href = '/work.html#websites'; return null; }),
    ];
    return () => offs.forEach((o) => o());
  }, []);

  // after a filter change the page height changes: let pinned sections re-measure
  useEffect(() => {
    if (!reduced) gsap.fromTo(ref.current.querySelectorAll('.mcard'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.03 });
    const t = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(t);
  }, [filter]);

  useGSAP(() => {
    if (reduced) return;
    gsap.from('.work__heading .wch', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: '.work__heading', start: 'top 85%' } });
    ScrollTrigger.batch('.mwall .mcard', {
      start: 'top 95%', once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.06, overwrite: true }),
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="work" className="work section">
      <header className="work__head">
        <h2 className="work__heading" aria-label="Best work">
          {['BEST', 'WORK'].map((w) => (
            <span key={w} className="wword">{w.split('').map((c, j) => <span key={j} className="wcm"><span className="wch">{c}</span></span>)}</span>
          ))}
        </h2>
        <div className="work__filters" role="tablist" aria-label="Filter work">
          {TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={filter === t.id} className={filter === t.id ? 'is-on' : ''} onClick={() => setFilter(t.id)}>
              {t.title}<sup>{BEST.filter(t.test).length}</sup>
            </button>
          ))}
        </div>
        <span id="work-creatives" className="sr-anchor" /><span id="work-video" className="sr-anchor" />
      </header>
      <p className="work__blurb">Every piece is shown in the shape it shipped. Reels play as you scroll; tap any piece to see it full size, with sound.</p>
      <ul className="mwall">
        {shown.map((it) => <MediaCard key={it.src} item={it} onOpen={(item, index) => setOpen({ item, index })} />)}
      </ul>
      <a className="seeall" href="/work.html" data-cursor="Open">
        <span className="seeall__kicker">Want to see everything?</span>
        <span className="seeall__title">All work</span>
        <span className="seeall__sub">Carousels, statics, video edits, AI films and websites, all on one page</span>
      </a>
      <div className="archives">
        <p>Raw archives:</p>
        {ARCHIVES.map((a) => <a key={a.label} className="btn btn--line" href={a.href} target="_blank" rel="noopener">{a.label}</a>)}
      </div>
      <Lightbox open={open} onClose={() => setOpen(null)} />
    </section>
  );
}
