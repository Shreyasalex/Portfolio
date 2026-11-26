import { useMemo, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { REEL } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

const FPS = 25;
const tc = (sec) => {
  const f = Math.floor((sec % 1) * FPS);
  const s = Math.floor(sec) % 60, m = Math.floor(sec / 60);
  return `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
};

function Track({ label, clips, kind }) {
  return (
    <div className={`track track--${kind}`}>
      <span className="track__label">{label}</span>
      <div className="track__lane">
        {clips.map((c) => (
          <span key={c.name} className="clip" data-start={c.start} data-len={c.len} style={{ left: `${c.start}%`, width: `${Math.min(c.len, 100 - c.start)}%` }}>
            {kind === 'video' && <img src={c.img} alt="" loading="lazy" />}
            <em>{c.name}</em>
          </span>
        ))}
      </div>
    </div>
  );
}

// An editing timeline: scroll moves the playhead, the monitor shows the
// clip under it with a running timecode.
export default function Reel() {
  const ref = useRef(null);
  const wave = useMemo(() => Array.from({ length: 140 }, (_, i) => 0.25 + Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11)) * 0.75), []);
  const video = REEL.video;

  useGSAP(() => {
    const el = ref.current;
    const head = el.querySelector('.playhead');
    const time = el.querySelector('.monitor__tc');
    const name = el.querySelector('.monitor__clip');
    const img = el.querySelector('.monitor__img');
    const clips = [...el.querySelectorAll('.track--video .clip')];
    let current = -1;
    const set = (p) => {
      const pct = p * 100;
      head.style.left = `${pct}%`;
      time.textContent = tc(p * REEL.duration);
      const i = clips.findIndex((c) => pct >= +c.dataset.start && pct < +c.dataset.start + +c.dataset.len);
      if (i !== current && i > -1) {
        current = i;
        clips.forEach((c, k) => c.classList.toggle('is-live', k === i));
        img.src = video[i].img;
        name.textContent = video[i].name;
      }
    };
    set(0);
    if (reduced) return;
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: '+=260%', pin: true, scrub: 0.8, onUpdate: (s) => set(Math.min(0.999, s.progress)) } });
  }, { scope: ref });

  return (
    <section ref={ref} id="reel" className="reel">
      <div className="reel__inner">
        <div className="reel__top">
          <h2 className="display display--md">I cut video that keeps people watching.</h2>
          <figure className="monitor">
            <img className="monitor__img" src={video[0].img} alt="Current clip in the showreel" />
            <figcaption><span className="monitor__clip">{video[0].name}</span><span className="monitor__tc">00:00:00:00</span></figcaption>
          </figure>
        </div>
        <div className="timeline-ui" aria-label="Showreel edit timeline">
          <div className="ruler" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => <span key={i} style={{ left: `${(i / 6) * 100}%` }}>{`00:${String(i * 10).padStart(2, '0')}`}</span>)}
          </div>
          <div className="tracks">
            <Track label="V2" clips={REEL.titles} kind="titles" />
            <Track label="V1" clips={video} kind="video" />
            <div className="track track--music">
              <span className="track__label">A1</span>
              <div className="track__lane">
                <span className="clip clip--audio" style={{ left: 0, width: '100%' }}>
                  <span className="wave" aria-hidden="true">{wave.map((h, i) => <i key={i} style={{ height: `${h * 100}%` }} />)}</span>
                  <em>{REEL.music[0].name}</em>
                </span>
              </div>
            </div>
            <Track label="A2" clips={REEL.voice} kind="voice" />
            <span className="playhead-rail" aria-hidden="true"><span className="playhead" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
