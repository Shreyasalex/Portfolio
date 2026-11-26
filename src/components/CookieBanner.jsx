import { useEffect, useState } from 'react';

const KEY = 'sm-cookie-choice';

// A small, honest notice: the site sets no tracking or advertising cookies.
// The visitor's choice is remembered on their device (localStorage).
export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let stored = null;
    try { stored = localStorage.getItem(KEY); } catch { /* storage blocked: just show the notice */ }
    if (!stored) { const t = setTimeout(() => setOpen(true), 1600); return () => clearTimeout(t); }
  }, []);
  const choose = (v) => { try { localStorage.setItem(KEY, v); } catch { /* ignore */ } setOpen(false); };
  if (!open) return null;
  return (
    <div className="cookie" role="dialog" aria-live="polite" aria-label="Cookie notice">
      <p className="cookie__title">Cookies, kept simple</p>
      <p className="cookie__text">This site doesn't use tracking or advertising cookies. It only remembers this choice on your device. <a href="/cookies.html">Read the cookie policy</a></p>
      <div className="cookie__actions">
        <button type="button" className="btn btn--accent btn--sm" onClick={() => choose('accepted')}>Accept</button>
        <button type="button" className="btn btn--line btn--sm" onClick={() => choose('essential')}>Essential only</button>
      </div>
    </div>
  );
}
