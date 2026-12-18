import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

import { isStandaloneApkOrigin } from './lib/apiBase';

if ('serviceWorker' in navigator) {
  if (import.meta.env.DEV) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const registration of registrations) {
          void registration.unregister();
        }
      })
      .catch(() => {
        // Ignore service worker cleanup errors
      });
  } else if (!isStandaloneApkOrigin()) {
    registerSW({
      immediate: true,
      onNeedReload() {
        // Let new service worker take effect cleanly on next launch
      },
      onRegisterError() {
        // Ignore registration restrictions in embedded previews or unsupported WebViews
      },
    });
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
