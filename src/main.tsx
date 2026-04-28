import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { registerSW } from 'virtual:pwa-register';

// Register PWA service worker
registerSW({ immediate: true });
import { seedDatabase } from './seed.ts';

// Expose to window for manual use
(window as any).seedDatabase = seedDatabase;

// Auto-seed if ?seed=1 is in URL
if (window.location.search.includes('seed=1')) {
  seedDatabase();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
