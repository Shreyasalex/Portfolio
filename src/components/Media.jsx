import { useEffect, useRef, useState } from 'react';
import { getLenis } from '../lib/smooth.js';

const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

// One shared observer: a muted preview plays only while its card is on screen,
// so a page full of reels never decodes more than a few at a time.
let io = null;
const watched = new Map();
function observe(el, cb) {
  if (!io) {
    io = new IntersectionObserver((entries) => entries.forEach((e) => watched.get(e.target)?.(e.isIntersecting)), { rootMargin: '120px 0px', threshold: 0.25 });
  }
  watched.set(el, cb); io.observe(el);
  return () => { watched.delete(el); io.unobserve(el); };
}

export function InViewVideo({ item, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    return observe(v, (on) => {
      if (on) { if (v.preload !== 'auto') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    });
  }, []);
  return <video ref={ref} className={className} src={item.src} poster={item.poster} muted loop playsInline preload="none" aria-hidden="true" />;
}

const kindLabel = (it) => (it.slides ? `Carousel · ${it.slides.length} slides` : it.type === 'video' ? `${it.h > it.w ? 'Reel' : 'Film'} · ${fmtTime(it.dur)}` : 'Static');

// A card that takes the exact shape of the piece inside it.
export function MediaCard({ item, onOpen, tag }) {
  const cover = item.slides ? item.slides[0] : item;
  return (
    <li className={`mcard mcard--${item.slides ? 'carousel' : item.type}`}>
      <button type="button" className="mcard__frame" style={{ aspectRatio: `${cover.w} / ${cover.h}` }} onClick={() => onOpen(item, 0)} data-cursor={item.type === 'video' ? 'Play' : 'View'} aria-label={`Open ${item.title}`}>
        {item.type === 'video'
          ? <InViewVideo item={item} className="mcard__media" />
          : <img className="mcard__media" src={cover.src} alt={item.title} loading="lazy" decoding="async" width={cover.w} height={cover.h} />}
        {item.slides && <span className="mcard__stack" aria-hidden="true"><i /><i /></span>}
        {item.type === 'video' && <span className="mcard__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>}
      </button>
      <div className="mcard__cap">
        <h4>{item.title}</h4>
        <span>{tag || kindLabel(item)}</span>
      </div>
    </li>
  );
}

// Fullscreen viewer: images, carousel slides (arrows, keys, swipe) and video with sound.
export function Lightbox({ open, onClose }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const item = open?.item;
  const slides = item?.slides || (item ? [item] : []);
  const n = slides.length;

  useEffect(() => {
    const d = ref.current;
    if (item) { setI(open.index || 0); if (!d.open) { d.showModal(); getLenis()?.stop(); } }
    else if (d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!item || n < 2) return undefined;
    const key = (e) => { if (e.key === 'ArrowRight') setI((v) => (v + 1) % n); if (e.key === 'ArrowLeft') setI((v) => (v - 1 + n) % n); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [item, n]);

  const touch = useRef(null);
  const start = (e) => { touch.current = e.touches[0].clientX; };
  const end = (e) => {
    if (touch.current == null || n < 2) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 40) setI((v) => (dx < 0 ? (v + 1) % n : (v - 1 + n) % n));
    touch.current = null;
  };

  const s = slides[i];
  return (
    <dialog ref={ref} className="lbox" onClose={() => { getLenis()?.start(); onClose(); }} onClick={(e) => e.target === ref.current && ref.current.close()} aria-label={item ? item.title : 'Viewer'}>
      {item && s && (
        <div className="lbox__inner" onTouchStart={start} onTouchEnd={end} data-lenis-prevent>
          <header className="lbox__bar">
            <p><strong>{item.title}</strong>{n > 1 && <span>{i + 1} / {n}</span>}</p>
            <button type="button" className="lbox__close" onClick={() => ref.current.close()} aria-label="Close">Close</button>
          </header>
          <div className="lbox__stage">
            {s.type === 'video'
              ? <video key={s.src} className="lbox__media" src={s.src} poster={s.poster} controls autoPlay playsInline />
              : <img key={s.src} className="lbox__media" src={s.src} alt={`${item.title}${n > 1 ? `, slide ${i + 1}` : ''}`} />}
            {n > 1 && <>
              <button type="button" className="lbox__nav lbox__nav--prev" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous slide">‹</button>
              <button type="button" className="lbox__nav lbox__nav--next" onClick={() => setI((i + 1) % n)} aria-label="Next slide">›</button>
            </>}
          </div>
          {n > 1 && (
            <div className="lbox__thumbs">
              {slides.map((t, k) => (
                <button key={t.src} type="button" className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`}><img src={t.src} alt="" loading="lazy" /></button>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
