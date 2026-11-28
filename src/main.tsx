import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

// Follow the GoblinLife theme cookie (shared across the site); with none, follow the device.
try {
  const m = document.cookie.match(/(?:^|; )gl_color_scheme=(light|dark)/);
  if (m) document.documentElement.dataset.theme = m[1];
} catch {
  /* cookies blocked: follow the device */
}

// Motion follows the GoblinLife site setting (gl_reduced_motion), never the browser/OS reduced-motion setting
// (owner, 2026-11-28).
try {
  if (/(?:^|; )gl_reduced_motion=true(?:;|$)/.test(document.cookie)) document.documentElement.classList.add('reduce-motion');
} catch {
  /* cookies blocked: full motion */
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
