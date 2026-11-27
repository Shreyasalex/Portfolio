import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MEDIA, WORK } from '../data/content.js';
import { reduced, getLenis } from '../lib/smooth.js';
import { MediaCard, Lightbox } from './Media.jsx';

const WEBSITES = WORK.find((c) => c.id === 'websites').items;

// A carousel you can swipe right on the card; tap opens it full size.
function CarouselCard({ item, onOpen }) {
  const track = useRef(null);
  const [at, setAt] = useState(0);
  const first = item.slides[0];
  const onScroll = () => { const t = track.current; setAt(Math.round(t.scrollLeft / t.clientWidth)); };
  const go = (k) => { const t = track.current; t.scrollTo({ left: k * t.clientWidth, behavior: 'smooth' }); };
  return (
    <li className="ccard">
      <div className="ccard__frame" style={{ aspectRatio: `${first.w} / ${first.h}` }}>
        <div ref={track} className="ccard__track" onScroll={onScroll} data-lenis-prevent>
          {item.slides.map((s, k) => (
            <button key={s.src} type="button" className="ccard__slide" onClick={() => onOpen(item, k)} data-cursor="View" aria-label={`${item.title}, slide ${k + 1} of ${item.slides.length}`}>
              <img src={s.src} alt="" loading="lazy" decoding="async" width={s.w} height={s.h} />
            </button>
          ))}
        </div>
        <button type="button" className="ccard__arrow ccard__arrow--prev" onClick={() => go(Math.max(0, at - 1))} disabled={at === 0} aria-label="Previous slide">‹</button>
        <button type="button" className="ccard__arrow ccard__arrow--next" onClick={() => go(Math.min(item.slides.length - 1, at + 1))} disabled={at === item.slides.length - 1} aria-label="Next slide">›</button>
        <span className="ccard__count">{at + 1} / {item.slides.length}</span>
      </div>
      <div className="ccard__dots" aria-hidden="true">{item.slides.map((s, k) => <i key={s.src} className={k === at ? 'is-on' : ''} />)}</div>
      <div className="mcard__cap"><h4>{item.title}</h4><span>Carousel · {item.slides.length} slides</span></div>
    </li>
  );
}

function SiteCard({ site }) {
  return (
    <li className="scard">
      <a className="scard__frame" href={site.link} target="_blank" rel="noopener" data-cursor="Visit" aria-label={`Visit ${site.title}`}>
        <span className="browser-bar" aria-hidden="true"><i /><i /><i /><em>{site.link.replace('https://', '')}</em></span>
        <img src={site.img} alt={`${site.title}: landing page on desktop`} loading="lazy" />
        {site.mobile && <span className="scard__phone"><img src={site.mobile} alt={`${site.title}: landing page on a phone`} loading="lazy" /></span>}
      </a>
      <div className="scard__body">
        <h4>{site.title}</h4>
        <p>{site.brief}</p>
        <p className="scard__role">{site.role}</p>
        {site.link
          ? <a className="btn btn--accent btn--sm" href={site.link} target="_blank" rel="noopener">Visit the live site</a>
          : <span className="scard__soon">Live link coming soon</span>}
      </div>
    </li>
  );
}

const SECTIONS = [
  { id: 'creatives', title: 'Creatives', n: MEDIA.carousels.length + MEDIA.statics.length },
  { id: 'videos', title: 'Videos', n: MEDIA.edits.length + MEDIA.ai.length },
  { id: 'websites', title: 'Websites', n: WEBSITES.length },
];

function Group({ title, note, children }) {
  return (
    <div className="aw-group">
      <header className="aw-group__head"><h3>{title}</h3>{note && <p>{note}</p>}</header>
      {children}
    </div>
  );
}

export default function AllWork() {
  const ref = useRef(null);
  const [open, setOpen] = useState(null);
  const [active, setActive] = useState('creatives');
  const show = (item, index) => setOpen({ item, index });

  const jump = (id) => {
    const el = document.getElementById(id);
    const y = el.getBoundingClientRect().top + window.scrollY - 90;
    getLenis() ? getLenis().scrollTo(y, { duration: 1.4 }) : window.scrollTo({ top: y, behavior: 'smooth' });
  };

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (SECTIONS.some((s) => s.id === id)) setTimeout(() => jump(id), 400);
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    SECTIONS.forEach((s) => obs.observe(document.getElementById(s.id)));
    return () => obs.disconnect();
  }, []);

  useGSAP(() => {
    if (reduced) return;
    gsap.from('.aw-title .wch', { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.04 });
    ScrollTrigger.batch('.aw .mcard, .aw .ccard, .aw .scard', {
      start: 'top 95%', once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05, overwrite: true }),
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="aw section">
      <header className="aw-head">
        <h1 className="aw-title work__heading" aria-label="All work">
          {['ALL', 'WORK'].map((w) => <span key={w} className="wword">{w.split('').map((c, j) => <span key={j} className="wcm"><span className="wch">{c}</span></span>)}</span>)}
        </h1>
        <p className="aw-lede">Every creative, edit, AI film and website, grouped the way I work. Tap anything to see it full size.</p>
      </header>

      <nav className="aw-nav" aria-label="Sections">
        {SECTIONS.map((s) => (
          <button key={s.id} type="button" className={active === s.id ? 'is-on' : ''} onClick={() => jump(s.id)}>{s.title}<sup>{s.n}</sup></button>
        ))}
      </nav>

      <section id="creatives" className="aw-sec" aria-labelledby="h-creatives">
        <h2 id="h-creatives" className="aw-sec__title"><span>01</span>Creatives</h2>
        <Group title="Carousels" note="Swipe through each set, or tap a slide to open it.">
          <ul className="cwall">{MEDIA.carousels.map((c) => <CarouselCard key={c.title} item={c} onOpen={show} />)}</ul>
        </Group>
        <Group title="Statics" note="Single-frame posts and product creatives.">
          <ul className="mwall">{MEDIA.statics.map((it) => <MediaCard key={it.src} item={it} onOpen={show} />)}</ul>
        </Group>
      </section>

      <section id="videos" className="aw-sec" aria-labelledby="h-videos">
        <h2 id="h-videos" className="aw-sec__title"><span>02</span>Videos</h2>
        <Group title="Video edits" note="Reels and promos, cut for the platform they run on.">
          <ul className="mwall">{MEDIA.edits.map((it) => <MediaCard key={it.src} item={it} onOpen={show} />)}</ul>
        </Group>
        <Group title="AI films" note="Generated, directed and edited.">
          <ul className="mwall mwall--wide">{MEDIA.ai.map((it) => <MediaCard key={it.src} item={it} onOpen={show} />)}</ul>
        </Group>
      </section>

      <section id="websites" className="aw-sec" aria-labelledby="h-websites">
        <h2 id="h-websites" className="aw-sec__title"><span>03</span>Websites</h2>
        <ul className="swall">{WEBSITES.map((s) => <SiteCard key={s.slug} site={s} />)}</ul>
      </section>

      <Lightbox open={open} onClose={() => setOpen(null)} />
    </section>
  );
}
