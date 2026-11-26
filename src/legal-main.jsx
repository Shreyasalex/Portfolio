import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { Privacy, Cookies, NotFound } from './pages/Legal.jsx';
import CookieBanner from './components/CookieBanner.jsx';

const PAGES = { privacy: Privacy, cookies: Cookies, '404': NotFound };
const Page = PAGES[document.body.dataset.page] || NotFound;
document.documentElement.classList.add('dots-css');

createRoot(document.getElementById('root')).render(
  <StrictMode><Page /><CookieBanner /></StrictMode>
);
