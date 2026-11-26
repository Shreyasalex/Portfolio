import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { initSmooth, getLenis, reduced } from './lib/smooth.js';
import World from './components/World.jsx';
import Cursor from './components/Cursor.jsx';
import DotField from './components/DotField.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import Band from './components/Band.jsx';
import Polish from './components/Polish.jsx';
import Intro from './components/Intro.jsx';
import Hero from './components/Hero.jsx';
import Offers from './components/Offers.jsx';
import Experience from './components/Experience.jsx';
import Work from './components/Work.jsx';
import Reel from './components/Reel.jsx';
import Brands from './components/Brands.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Awards from './components/Awards.jsx';
import Resume from './components/Resume.jsx';
import Personal from './components/Personal.jsx';
import Ticket from './components/Ticket.jsx';
import Footer from './components/Footer.jsx';

initSmooth();

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!reduced) { getLenis()?.stop(); window.scrollTo(0, 0); }
    document.body.classList.add('is-loading');
  }, []);

  // every section title rises letter by letter as it enters: one consistent move
  useEffect(() => {
    if (!ready || reduced) return;
    gsap.registerPlugin(SplitText);
    const splits = [];
    document.fonts.ready.then(() => {
      document.querySelectorAll('.section-title, .resume__title, .contact__title').forEach((el) => {
        const sp = new SplitText(el, { type: 'lines,words,chars', linesClass: 'st-line', wordsClass: 'st-word', charsClass: 'st-char' });
        splits.push(sp);
        gsap.from(sp.chars, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.018, scrollTrigger: { trigger: el, start: 'top 88%' } });
      });
      ScrollTrigger.refresh();
    });
    return () => splits.forEach((sp) => sp.revert());
  }, [ready]);

  const onIntroDone = useCallback(() => {
    document.body.classList.remove('is-loading');
    setReady(true);
    getLenis()?.start();
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <World />
      <DotField />
      <div className="progress" aria-hidden="true"><span /></div>
      <Polish ready={ready} />
      <Intro onDone={onIntroDone} />
      <main id="main">
        <Hero ready={ready} />
        <Offers />
        <Experience />
        <Work />
        <Band />
        <Reel />
        <Brands />
        <Skills />
        <Journey />
        <Awards />
        <Resume />
        <Personal />
        <Ticket />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <CookieBanner />
    </>
  );
}
