import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { JOURNEY } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

// Year digits roll like a counter: each digit is a 0-9 column.
function RollingYear({ year }) {
  return (
    <span className="year" aria-label={String(year)}>
      {String(year).split('').map((d, i) => (
        <span key={i} className="year__col" aria-hidden="true">
          <span className="year__strip" style={{ transform: `translateY(${-Number(d) * 10}%)` }}>
            {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const [idx, setIdx] = useState(reduced ? JOURNEY.length - 1 : 0);

  useGSAP(() => {
    if (reduced) return;
    gsap.timeline({
      scrollTrigger: {
        trigger: ref.current, start: 'top top', end: `+=${JOURNEY.length * 70}%`, pin: true, scrub: true,
        onUpdate: (s) => setIdx(Math.min(JOURNEY.length - 1, Math.floor(s.progress * JOURNEY.length))),
      },
    }).fromTo('.journey__fill', { scaleY: 0 }, { scaleY: 1, ease: 'none' });
  }, { scope: ref });

  return (
    <section ref={ref} id="journey" className="journey">
      <div className="journey__inner">
        <div className="journey__left">
          <h2 className="journey__label">Journey</h2>
          <RollingYear year={JOURNEY[idx].year} />
        </div>
        <ol className="journey__list">
          <span className="journey__rail" aria-hidden="true"><span className="journey__fill" /></span>
          {JOURNEY.map((m, i) => (
            <li key={m.year} className={i === idx ? 'is-on' : i < idx ? 'is-past' : ''}>
              <span className="journey__yr">{m.year}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
