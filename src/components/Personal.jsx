import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { useGSAP } from '@gsap/react';
import { BIRTHDAY, INTERESTS, LANGUAGES, PROFILE } from '../data/content.js';
import { reduced } from '../lib/smooth.js';

gsap.registerPlugin(Draggable, InertiaPlugin);

// A scrapbook desk: polaroids, sticky notes and a ticket stub you can pick
// up and toss around. They drop onto the desk when it scrolls into view.
export default function Personal() {
  const ref = useRef(null);
  const [l, setL] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setL((v) => (v + 1) % LANGUAGES.length), 1600);
    return () => clearInterval(id);
  }, []);

  useGSAP(() => {
    const items = gsap.utils.toArray('.desk__item', ref.current);
    if (reduced || !window.matchMedia('(min-width: 900px)').matches) return;
    let z = 10;
    items.forEach((el) => {
      Draggable.create(el, {
        bounds: ref.current.querySelector('.desk'), inertia: true, zIndexBoost: false,
        onPress() { el.style.zIndex = ++z; gsap.to(el, { scale: 1.05, rotate: '+=4', duration: 0.25 }); },
        onRelease() { gsap.to(el, { scale: 1, duration: 0.4, ease: 'back.out(2)' }); },
      });
    });
    gsap.from(items, {
      y: -260, rotate: () => gsap.utils.random(-40, 40), autoAlpha: 0, duration: 1.1, ease: 'bounce.out',
      stagger: 0.09, scrollTrigger: { trigger: '.desk', start: 'top 70%' },
    });
  }, { scope: ref });

  const lang = LANGUAGES[l];

  return (
    <section ref={ref} id="personal" className="personal section">
      <div className="personal__head">
        <h2 className="section-title">A little more about me</h2>
        <p className="personal__hint">Pick things up and move them around.</p>
      </div>
      <div className="desk">
        <div className="desk__item note note--hello" style={{ '--r': '-6deg', '--x': '3%', '--y': '6%' }} data-cursor="Drag">
          <span className="note__label">I speak five languages</span>
          <span className="note__hello" key={lang.name}>{lang.hello}</span>
          <span className="note__lang">{LANGUAGES.map((x) => x.name).join(' · ')}</span>
        </div>
        <div className="desk__item stub" style={{ '--r': '4deg', '--x': '36%', '--y': '4%' }} data-cursor="Drag">
          <span className="stub__label">Based in</span>
          <span className="stub__city">BLR</span>
          <span className="stub__name">{PROFILE.location}</span>
          <span className="stub__sub">Studying in Mysore</span>
        </div>
        <div className="desk__item note note--bday" style={{ '--r': '7deg', '--x': '70%', '--y': '8%' }} data-cursor="Drag">
          <span className="note__label">Birthday</span>
          <span className="note__big">{BIRTHDAY.replace(/\s\d{4}$/, '')}</span>
          <span className="note__year">{BIRTHDAY.match(/\d{4}$/)?.[0]}</span>
        </div>
        {INTERESTS.map((it, k) => (
          <figure key={it.name} className="desk__item polaroid" data-cursor="Drag"
            style={{ '--r': `${[-8, 5, -3, 9][k]}deg`, '--x': `${[4, 27, 51, 74][k]}%`, '--y': `${[48, 54, 46, 52][k]}%` }}>
            <img src={it.img} alt="" loading="lazy" draggable="false" />
            <figcaption>{it.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
