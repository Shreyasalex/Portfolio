import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/mrs-saint-delafield/400.css';
import 'lenis/dist/lenis.css';
import './styles.css';
import { initSmooth } from './lib/smooth.js';
import Work from './components/Work.jsx';
import Cursor from './components/Cursor.jsx';
import { PROFILE } from './data/content.js';

initSmooth();

// The separate "All work" page: the full wall, nothing else in the way.
function AllWork() {
  return (
    <>
      <header className="allwork__bar">
        <a href="/" className="allwork__back">Back to the portfolio</a>
        <a href={PROFILE.resume} className="btn btn--accent" download>Download Résumé (PDF)</a>
      </header>
      <main className="allwork"><Work full /></main>
      <div className="grain" aria-hidden="true" />
      <Cursor />
    </>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><AllWork /></StrictMode>);
