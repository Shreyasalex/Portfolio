import { PROFILE } from '../data/content.js';

const UPDATED = '26 November 2026';

export function Shell({ children, wide = false }) {
  return (
    <>
      <header className="lg-bar">
        <a href="/" className="lg-logo" aria-label="Shreyas M, home">SHREYAS M<i aria-hidden="true" /></a>
        <a href="/" className="lg-back">Back to the portfolio</a>
      </header>
      <main id="main" className={`lg-main ${wide ? 'lg-main--wide' : ''}`}>{children}</main>
      <footer className="lg-foot">
        <nav aria-label="Legal"><a href="/privacy.html">Privacy</a><a href="/cookies.html">Cookies</a><a href={`mailto:${PROFILE.email}`}>Contact</a></nav>
        <span>© 2026 Shreyas M.</span>
      </footer>
    </>
  );
}

export function Privacy() {
  return (
    <Shell>
      <p className="lg-kicker">Legal</p>
      <h1 className="lg-title">Privacy Policy</h1>
      <p className="lg-updated">Last updated {UPDATED}</p>
      <div className="lg-body">
        <p>This is the personal portfolio of Shreyas M. It is a static website: there are no accounts, no logins and no database. This page explains what little information is involved when you visit it.</p>
        <h2>Information you choose to send</h2>
        <p>The contact form on the boarding pass does not send anything to a server. When you press <strong>Send message</strong>, it opens your own email app with your message filled in, and nothing is sent until you send that email yourself. I only receive what you email me, and I use it only to reply to you.</p>
        <h2>Information collected automatically</h2>
        <p>The site is hosted on Vercel. Like any web host, Vercel processes basic technical data such as your IP address, browser type and the pages requested, so the site can be delivered and protected from abuse. This happens under <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener">Vercel's privacy policy</a>.</p>
        <h2>Third-party content</h2>
        <p>To display the site, your browser loads fonts from Fontshare and some images from external image services. Those providers receive standard request data (such as your IP address) when the files load. Links to LinkedIn, GitHub, Instagram, Behance, X, WhatsApp and Google Drive take you to those services, which have their own policies.</p>
        <h2>Cookies and storage</h2>
        <p>The site sets no tracking or advertising cookies. It stores one small value on your device to remember your cookie choice. See the <a href="/cookies.html">Cookie Policy</a> for details.</p>
        <h2>Your rights</h2>
        <p>You can ask me what information I hold about you (in practice, only emails you have sent me) and ask me to delete it. Write to <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.</p>
        <h2>Changes</h2>
        <p>If this policy changes, the date at the top of this page will change too.</p>
      </div>
    </Shell>
  );
}

export function Cookies() {
  return (
    <Shell>
      <p className="lg-kicker">Legal</p>
      <h1 className="lg-title">Cookie Policy</h1>
      <p className="lg-updated">Last updated {UPDATED}</p>
      <div className="lg-body">
        <p>Short version: this site does not use tracking, analytics or advertising cookies.</p>
        <h2>What is stored on your device</h2>
        <div className="lg-table" role="table" aria-label="Storage used by this site">
          <div role="row" className="lg-row lg-row--head"><span role="columnheader">Name</span><span role="columnheader">Type</span><span role="columnheader">Purpose</span><span role="columnheader">Kept for</span></div>
          <div role="row" className="lg-row"><span role="cell">sm-cookie-choice</span><span role="cell">Local storage</span><span role="cell">Remembers whether you chose “Accept” or “Essential only”, so the notice is not shown again.</span><span role="cell">Until you clear your browser data</span></div>
        </div>
        <h2>Third parties</h2>
        <p>Fonts (Fontshare) and some images are loaded from other services. Those services may log standard request data, as described in the <a href="/privacy.html">Privacy Policy</a>. The site does not add their cookies on purpose, and it embeds no social media trackers.</p>
        <h2>Changing your choice</h2>
        <p>You can reset your choice at any time. The notice will appear again on your next visit.</p>
        <button type="button" className="btn btn--line" onClick={() => { try { localStorage.removeItem('sm-cookie-choice'); } catch { /* ignore */ } window.location.reload(); }}>Reset my cookie choice</button>
        <h2>Questions</h2>
        <p>Email <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.</p>
      </div>
    </Shell>
  );
}

export function NotFound() {
  return (
    <Shell wide>
      <div className="nf">
        <p className="nf__code" aria-hidden="true"><span>4</span><span className="nf__zero">0</span><span>4</span></p>
        <h1 className="nf__title">This page took the day off.</h1>
        <p className="nf__text">The link may be broken or the page may have moved. Everything else is still here.</p>
        <div className="nf__actions">
          <a href="/" className="btn btn--solid">Back to the portfolio</a>
          <a href="/work.html" className="btn btn--ghost">See all work</a>
        </div>
      </div>
    </Shell>
  );
}
