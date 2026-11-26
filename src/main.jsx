import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/mrs-saint-delafield/400.css';
import 'lenis/dist/lenis.css';
import './styles.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
