import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);
  const [chromeIntentUrl, setChromeIntentUrl] = useState<string | null>(null);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    const iosDetected = /iphone|ipad|ipod/.test(ua);
    const androidDetected = /android/.test(ua);
    const inAppDetected = /fbav|fban|instagram|line|whatsapp|micromessenger|wv\)/.test(ua);
    let inIframeDetected = false;
    try {
      inIframeDetected = window.self !== window.top;
    } catch {
      inIframeDetected = true;
    }

    setIsIOS(iosDetected);
    setIsAndroid(androidDetected);
    setIsInAppBrowser(inAppDetected);
    setIsInIframe(inIframeDetected);

    if (androidDetected) {
      try {
        const currentUrl = new URL(window.location.href);
        const scheme = currentUrl.protocol.replace(':', '') || 'https';
        setChromeIntentUrl(
          `intent://${currentUrl.host}${currentUrl.pathname}${currentUrl.search}#Intent;scheme=${scheme};package=com.android.chrome;end`
        );
      } catch {
        setChromeIntentUrl(null);
      }
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    isAndroid,
    isInAppBrowser,
    isInIframe,
    chromeIntentUrl,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    let cancelled = false;

    const verifyConnectivity = async () => {
      if (typeof navigator !== 'undefined' && navigator.onLine) {
        if (!cancelled) setIsOnline(true);
        return;
      }
      // Android WebView (especially in APKs) can misreport navigator.onLine as false while mobile data is ON.
      // Verify real reachability before showing any offline warning.
      try {
        await fetch('https://www.gstatic.com/generate_204', {
          method: 'HEAD',
          mode: 'no-cors',
          cache: 'no-store',
          signal: AbortSignal.timeout(3500),
        });
        if (!cancelled) setIsOnline(true);
      } catch {
        if (!cancelled) setIsOnline(false);
      }
    };

    const handleOnline = () => {
      if (!cancelled) setIsOnline(true);
    };
    const handleOffline = () => {
      void verifyConnectivity();
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void verifyConnectivity();
      }
    };

    void verifyConnectivity();
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('focus', handleVisibility);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('focus', handleVisibility);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return isOnline;
}
