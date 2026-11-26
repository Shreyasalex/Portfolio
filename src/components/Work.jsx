import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { WORK, ARCHIVES } from '../data/content.js';
import { reduced, registerTarget } from '../lib/smooth.js';
import CaseModal from './CaseModal.jsx';

gsap.registerPlugin(Flip);

const FMT = { square: '1:1', portrait: '4:5', story: '9:16', leaderboard: '728×90', mpu: '300×250', wide: '16:9', browser: 'Website' };
const ALL = WORK.flatMap((c) => c.items.map((it) => ({ ...it, cat: c.id })));

// A wall of work in the spirit of a "hall of fame": every piece on its own
// plinth, shown at the size it shipped. Filters reshuffle the wall with Flip.
function Tile({ item, onOpen }) {
  const art = useRef(null);
  const move = (e) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    art.current.style.transform = `perspective(900px) translateY(-10px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.04)`;
  };
  const leave = () => { art.current.style.transform = ''; };
  return (
    <li className="plinth" data-flip-id={item.slug}>
      <div className="plinth__inner">
        <button type="button" className="plinth__stage" onPointerMove={move} onPointerLeave={leave} onClick={() => onOpen(item)} aria-label={`Open case study: ${item.title}`}>
          <span ref={art} className={`plinth__art fmt-${item.format}`}>
            {item.format === 'browser' && <span className="browser-bar" aria-hidden="true"><i /><i /><i /></span>}
            <span className="plinth__imgs">
              <img src={item.img} alt="" loading="lazy" />
              <img className="plinth__alt" src={item.alt} alt="" loading="lazy" />
            </span>
          </span>
          <span className="plinth__fmt">{FMT[item.format]}</span>
        </button>
        <div className="plinth__cap">
          <h4>{item.title}</h4>
          <span className="plinth__year">{item.year}</span>
        </div>
      </div>
    </li>
  );
}

export default function Work({ full = false }) {
  const ref = useRef(null);
  const flipState = useRef(null);
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const shown = filter === 'all' ? ALL : ALL.filter((i) => i.cat === filter);

  const choose = (id) => {
    if (id === filter) return;
    if (!reduced) flipState.current = Flip.getState(ref.current.querySelectorAll('.plinth'));
    setFilter(id);
  };

  // the hero's option cards jump here with a filter applied
  useEffect(() => {
    const offs = WORK.map((c) => registerTarget(`work-${c.id}`, () => {
      choose(c.id);
      return ref.current.getBoundingClientRect().top + window.scrollY - 40;
    }));
    return () => offs.forEach((o) => o());
  });

  useLayoutEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, {
      duration: 0.8, ease: 'expo.inOut', absolute: true, scale: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'expo.out', delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.9, duration: 0.4 }),
      onComplete: () => window.dispatchEvent(new Event('resize')),
    });
    flipState.current = null;
  }, [filter]);

  useGSAP(() => {
    if (reduced) return;
    gsap.from('.work__heading .wch', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: '.work__heading', start: 'top 85%' } });
    // tiles are never hidden in advance: they animate in when they enter,
    // so a missed trigger can never leave the wall invisible
    ScrollTrigger.batch('.plinth', {
      start: 'top 95%', once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.07, overwrite: true }),
    });
  }, { scope: ref });

  const tabs = [{ id: 'all', title: 'All work', n: ALL.length }, ...WORK.map((c) => ({ id: c.id, title: c.title, n: c.items.length }))];

  return (
    <section ref={ref} id="work" className="work section">
      <header className="work__head">
        <h2 className="work__heading" aria-label="Best work">
          {['BEST', 'WORK'].map((w) => (
            <span key={w} className="wword">{w.split('').map((c, j) => <span key={j} className="wcm"><span className="wch">{c}</span></span>)}</span>
          ))}
        </h2>
        <div className="work__filters" role="tablist" aria-label="Filter work">
          {tabs.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={filter === t.id} className={filter === t.id ? 'is-on' : ''} onClick={() => choose(t.id)}>
              {t.title}<sup>{t.n}</sup>
            </button>
          ))}
        </div>
        {WORK.map((c) => <span key={c.id} id={`work-${c.id}`} className="sr-anchor" />)}
      </header>
      <p className="work__blurb">{filter === 'all' ? 'Every piece is shown at the size it shipped. Click one for the story behind it.' : WORK.find((c) => c.id === filter).blurb}</p>
      <ul className="wall">
        {shown.map((it) => <Tile key={it.slug} item={it} onOpen={setOpen} />)}
      </ul>
      {!full && (
        <a className="seeall" href="/work.html" data-cursor="Open">
          <span className="seeall__kicker">Want to see everything?</span>
          <span className="seeall__title">All work</span>
          <span className="seeall__sub">Every website, creative, reel and AI film on one page</span>
        </a>
      )}
      <div className="archives">
        <p>Raw archives:</p>
        {ARCHIVES.map((a) => <a key={a.label} className="btn btn--line" href={a.href} target="_blank" rel="noopener">{a.label}</a>)}
      </div>
      <CaseModal item={open} onClose={() => setOpen(null)} />
    </section>
  );
}
