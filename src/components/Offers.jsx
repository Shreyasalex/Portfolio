import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { OFFERS } from '../data/content.js';
import { world } from '../lib/world.js';
import { reduced, scrollToId } from '../lib/smooth.js';

// "What do you need?" Each option is drawn in its own format.
export default function Offers() {
  const ref = useRef(null);
  useGSAP(() => {
    if (reduced) { world.opacity = 0; return; }
    // leaving the tunnel: the 3D world fades as the options arrive
    gsap.timeline({ scrollTrigger: {
      trigger: ref.current, start: 'top bottom', end: 'top 15%', scrub: true,
      onUpdate: (s) => { world.opacity = 0; world.morph = 1; world.camZ = -44; world.dark = 1; },
    } });
    gsap.from('.offer', { y: 90, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.offers__row', start: 'top 85%' } });
  }, { scope: ref });

  return (
    <section ref={ref} id="services" className="offers section">
      <h2 className="display">What do you need?</h2>
      <div className="offers__row">
        {OFFERS.map((o) => (
          <button key={o.label} type="button" className={`offer offer--${o.format}`} onClick={() => scrollToId(`work-${o.id}`)}>
            <span className={`offer__art fmt-${o.format}`}>
              {o.format === 'browser' && <span className="browser-bar" aria-hidden="true"><i /><i /><i /></span>}
              <img src={o.img} alt="" loading="lazy" />
            </span>
            <span className="offer__label">{o.label}</span>
            <span className="offer__note">{o.note}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
