import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Gracefully intercept and silence sandbox/container websocket promise rejections
if (typeof window !== 'undefined') {
  window.addEventListener(
    'unhandledrejection',
    (event) => {
      const r = event?.reason || '';
      const str = (r?.message || r?.stack || String(r)).toLowerCase();
      if (
        str.includes('websocket') ||
        str.includes('ws://') ||
        str.includes('wss://') ||
        str.includes('closed without opened')
      ) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true,
  );

  const originalConsoleError = console.error;
  console.error = (...args: any[]) => {
    const text = String(args[0] || '');
    if (
      text.includes('failed to connect to websocket') ||
      text.includes('[vite] failed to connect to websocket') ||
      text.includes('closed without opened')
    ) {
      return;
    }
    originalConsoleError.apply(console, args);
  };
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
