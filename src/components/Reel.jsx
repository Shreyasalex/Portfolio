import { useMemo, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MEDIA } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

// The edit room: a real timeline built from the actual edits. Clip widths are
// their real running times (long films trimmed to the opening cut), the
// thumbnails are their own frames, and the monitor plays whatever clip is
// under the playhead as you scroll.
const PICK = [
  ['Dussehra', 'T-BASE'], ['Jackpot', 'TOY TIME'], ['First Layer Diwali', 'FIRST LAYER'],
  ['Black Friday Funk', 'BLACK FRIDAY'], ['Iron Man', 'TOY TIME'], ['Gen Academia', 'AI FILM'], ['BTS', 'BTS PROMO'],
];
const TRIM = 22; // seconds: the longest a single clip runs on this timeline

function buildEdit() {
  const pool = [...MEDIA.edits, ...MEDIA.ai];
  let t = 0;
  const clips = PICK.map(([q, brand]) => pool.find((m) => m.title.includes(q)) && { m: pool.find((m) => m.title.includes(q)), brand })
    .filter(Boolean)
    .map(({ m, brand }) => { const len = Math.min(m.dur, TRIM); const c = { ...m, brand, start: t, len }; t += len; return c; });
  return { clips, total: t };
}

const FPS = 25;
const tc = (sec) => {
  const f = Math.floor((sec % 1) * FPS), s = Math.floor(sec) % 60, m = Math.floor(sec / 60);
  return `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
};
const pct = (v, total) => `${(v / total) * 100}%`;

export default function Reel() {
  const ref = useRef(null);
  const { clips, total } = useMemo(buildEdit, []);
  const wave = useMemo(() => Array.from({ length: 160 }, (_, i) => 0.22 + Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11)) * 0.78), []);
  const ticks = useMemo(() => { const step = total > 120 ? 20 : 15; return Array.from({ length: Math.floor(total / step) + 1 }, (_, k) => k * step); }, [total]);

  useGSAP(() => {
    const el = ref.current;
    const head = el.querySelector('.playhead');
    const time = el.querySelector('.monitor__tc');
    const name = el.querySelector('.monitor__clip');
    const brand = el.querySelector('.monitor__brand');
    const vid = el.querySelector('.monitor__video');
    const bg = el.querySelector('.monitor__bg');
    const lane = [...el.querySelectorAll('.track--video .clip')];
    let current = -1, live = false;
    const set = (p) => {
      const sec = p * total;
      head.style.left = `${p * 100}%`;
      time.textContent = tc(sec);
      const i = clips.findIndex((c) => sec >= c.start && sec < c.start + c.len);
      if (i > -1 && i !== current) {
        current = i;
        const c = clips[i];
        lane.forEach((n, k) => n.classList.toggle('is-live', k === i));
        vid.poster = c.poster; vid.src = c.src; bg.src = c.poster;
        vid.classList.toggle('is-tall', c.h > c.w);
        name.textContent = c.title; brand.textContent = c.brand;
        if (live) vid.play().catch(() => {});
      }
    };
    set(0);
    if (reduced) return;
    gsap.timeline({ scrollTrigger: {
      trigger: el, start: 'top top', end: '+=300%', pin: true, scrub: 0.8,
      onUpdate: (s) => set(Math.min(0.999, s.progress)),
      onToggle: (s) => { live = s.isActive; if (live) vid.play().catch(() => {}); else vid.pause(); },
    } });
  }, { scope: ref });

  return (
    <section ref={ref} id="reel" className="reel">
      <div className="reel__inner">
        <div className="reel__top">
          <div className="reel__copy">
            <p className="reel__kicker">Video edits</p>
            <h2 className="display display--md reel__title">The edit room</h2>
            <p className="reel__lede">Reels, promos and AI films I've cut for T-Base, Toy Time, First Layer and more. Scroll to move the playhead: the monitor plays whatever is under it.</p>
            <a className="btn btn--line reel__cta" href="/work.html#videos">Watch every edit</a>
          </div>
          <figure className="monitor">
            <img className="monitor__bg" src={clips[0].poster} alt="" aria-hidden="true" />
            <video className="monitor__video" src={clips[0].src} poster={clips[0].poster} muted loop playsInline preload="metadata" aria-label="Clip under the playhead" />
            <span className="monitor__rec" aria-hidden="true"><i />PROGRAM</span>
            <figcaption><span><b className="monitor__brand">{clips[0].brand}</b><span className="monitor__clip">{clips[0].title}</span></span><span className="monitor__tc">00:00:00:00</span></figcaption>
          </figure>
        </div>
        <div className="timeline-ui" aria-label="Edit timeline">
          <div className="timeline-ui__bar" aria-hidden="true"><span>Sequence 01 · {clips.length} clips</span><span>{tc(total)}</span></div>
          <div className="ruler" aria-hidden="true">
            {ticks.map((s) => <span key={s} style={{ left: pct(s, total) }}>{tc(s).slice(3, 8)}</span>)}
          </div>
          <div className="tracks">
            <div className="track track--titles">
              <span className="track__label">V2</span>
              <div className="track__lane">
                {clips.map((c) => <span key={c.src} className="clip" style={{ left: pct(c.start + c.len * 0.08, total), width: pct(c.len * 0.5, total) }}><em>{c.brand}</em></span>)}
              </div>
            </div>
            <div className="track track--video">
              <span className="track__label">V1</span>
              <div className="track__lane">
                {clips.map((c) => (
                  <span key={c.src} className="clip" style={{ left: pct(c.start, total), width: pct(c.len, total) }}>
                    <img src={c.poster} alt="" loading="lazy" />
                    <em>{c.title}</em>
                  </span>
                ))}
              </div>
            </div>
            <div className="track track--music">
              <span className="track__label">A1</span>
              <div className="track__lane">
                <span className="clip clip--audio" style={{ left: 0, width: '100%' }}>
                  <span className="wave" aria-hidden="true">{wave.map((h, i) => <i key={i} style={{ height: `${h * 100}%` }} />)}</span>
                  <em>Music</em>
                </span>
              </div>
            </div>
            <div className="track track--voice">
              <span className="track__label">A2</span>
              <div className="track__lane">
                {clips.slice(1).map((c) => <span key={c.src} className="clip clip--sfx" style={{ left: pct(Math.max(0, c.start - 0.8), total), width: pct(1.6, total) }}><em>SFX</em></span>)}
              </div>
            </div>
            <span className="playhead-rail" aria-hidden="true"><span className="playhead" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
