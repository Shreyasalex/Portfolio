import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PROFILE, SOCIALS } from '../data/content.js';
import { reduced } from '../lib/smooth.js';
import { world } from '../lib/world.js';

// Contact, styled as a boarding pass: Mysore to your next project.
export default function Ticket() {
  const ref = useRef(null);
  const card = useRef(null);
  const [copied, setCopied] = useState('');
  const [formErr, setFormErr] = useState('');
  const [formOk, setFormOk] = useState('');

  // the form opens the visitor's email app with everything filled in
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = (d.get('name') || '').trim(), email = (d.get('email') || '').trim(), msg = (d.get('message') || '').trim();
    if (!name) return setFormErr('Add your name so I know who to reply to.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setFormErr('Enter an email like name@company.com.');
    if (msg.length < 10) return setFormErr('Tell me a little about it (at least 10 characters).');
    setFormErr('');
    const body = `${msg}\n\nNeed: ${d.get('need')}\n${name} (${email})`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Project enquiry from ' + name)}&body=${encodeURIComponent(body)}`;
    setFormOk('Opening your email app with the message filled in.');
  };

  useGSAP(() => {
    const root = document.documentElement;
    const setDark = (on) => {
      root.classList.toggle('is-dark', on);
      document.querySelector('meta[name="theme-color"]').content = on ? '#15171C' : '#EEF0F3';
    };
    // the one theme switch: contact and footer are the dark chapter
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 60%', end: 'max', onEnter: () => setDark(true), onLeaveBack: () => setDark(false) } });
    if (reduced) return;
    // the frames come back as a ring behind the ticket
    gsap.timeline({ scrollTrigger: {
      trigger: ref.current, start: 'top 90%', end: 'top 10%', scrub: true,
      onUpdate: (st) => { const p = st.progress; world.opacity = p * 0.55; world.morph = 1 + p; world.camZ = 10; world.dark = p; },
    } });
    gsap.fromTo('.ticket', { rotateX: 32, y: 140, autoAlpha: 0.2 }, {
      rotateX: 0, y: 0, autoAlpha: 1, ease: 'power2.out',
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 25%', scrub: true },
    });
  }, { scope: ref });

  const tilt = (e) => {
    if (reduced) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.setProperty('--ry', `${x * 6}deg`);
    card.current.style.setProperty('--rx', `${-y * 6}deg`);
  };
  const reset = () => { card.current.style.setProperty('--ry', '0deg'); card.current.style.setProperty('--rx', '0deg'); };

  const copy = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); setCopied('Email copied'); }
    catch { setCopied('Copy failed. Select the address instead.'); }
    setTimeout(() => setCopied(''), 2400);
  };

  return (
    <section ref={ref} id="contact" className="contact section">
      <h2 className="display contact__title">Got a brief?<br />Send it over.</h2>
      <div className="ticket-wrap" onPointerMove={tilt} onPointerLeave={reset}>
        <article ref={card} className="ticket" aria-label="Contact details">
          <div className="ticket__main">
            <header className="ticket__head">
              <span>Boarding pass</span>
              <span>Flight SM 2026</span>
            </header>
            <div className="ticket__route">
              <div><strong>BLR</strong><span>Bengaluru, India</span></div>
              <svg viewBox="0 0 120 24" aria-hidden="true" className="ticket__plane">
                <line x1="0" y1="12" x2="120" y2="12" strokeDasharray="4 6" />
                <path d="M58 4 L70 12 L58 20 L61 12 Z" />
              </svg>
              <div className="ticket__to"><strong>YOU</strong><span>Your next project</span></div>
            </div>
            <dl className="ticket__grid">
              <div><dt>Passenger</dt><dd>Shreyas M</dd></div>
              <div><dt>Services</dt><dd>Design, video, web</dd></div>
              <div><dt>Status</dt><dd className="ticket__status">Boarding now</dd></div>
              <div className="span-2"><dt>Email</dt>
                <dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> <button type="button" className="ticket__copy" onClick={copy}>Copy</button></dd>
              </div>
              <div><dt>Phone / WhatsApp</dt><dd><a href={PROFILE.whatsapp} target="_blank" rel="noopener">{PROFILE.phone}</a></dd></div>
            </dl>
            <ul className="ticket__socials">
              {SOCIALS.filter((s) => s.label !== 'WhatsApp').map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>
              ))}
            </ul>
            <p className="ticket__toast" role="status" aria-live="polite">{copied}</p>
          </div>
          <div className="ticket__stub">
            <form className="tform" noValidate onSubmit={send}>
              <p className="tform__title">Send a message</p>
              <div className="tform__field">
                <label htmlFor="tf-name">Your name</label>
                <input id="tf-name" name="name" autoComplete="name" required />
              </div>
              <div className="tform__field">
                <label htmlFor="tf-email">Email</label>
                <input id="tf-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="tform__field">
                <label htmlFor="tf-need">What do you need?</label>
                <select id="tf-need" name="need" defaultValue="A website">
                  <option>A website</option><option>Creatives</option><option>Video editing</option><option>AI video</option><option>A full-time hire</option><option>Something else</option>
                </select>
              </div>
              <div className="tform__field">
                <label htmlFor="tf-msg">Message</label>
                <textarea id="tf-msg" name="message" rows="3" required />
              </div>
              {formErr && <p className="tform__err" role="alert">{formErr}</p>}
              <button type="submit" className="btn btn--white btn--block">Send message</button>
              <p className="tform__ok" role="status" aria-live="polite">{formOk}</p>
            </form>
          </div>
        </article>
      </div>
    </section>
  );
}
