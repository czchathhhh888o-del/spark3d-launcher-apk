export const DEFAULT_LIVE_BACKEND_URL =
  'https://ais-pre-b72ybk6np22imhvmupgq6b-769945232374.asia-northeast1.run.app';

const STORAGE_CUSTOM_API_BASE = 'speakup_custom_api_base_v1';
const STORAGE_REMEMBERED_ORIGIN = 'bolenglish_remembered_live_origin_v1';
const STORAGE_CONNECTION_MODE = 'bolenglish_connection_mode_v1';

export type AppConnectionMode = 'auto' | 'offline';

export function getConnectionMode(): AppConnectionMode {
  try {
    const raw = window.localStorage.getItem(STORAGE_CONNECTION_MODE);
    if (raw === 'offline' || raw === 'auto') return raw;
  } catch {
    // ignore
  }
  return 'auto';
}

export function setConnectionMode(mode: AppConnectionMode): void {
  try {
    window.localStorage.setItem(STORAGE_CONNECTION_MODE, mode);
    window.dispatchEvent(new CustomEvent('bolenglish-connection-change'));
  } catch {
    // ignore
  }
}

export function isOfflineOnlyMode(): boolean {
  return getConnectionMode() === 'offline';
}

export function isStandaloneApkOrigin(): boolean {
  if (typeof window === 'undefined') return false;

  const cap = (
    window as unknown as {
      Capacitor?: { isNativePlatform?: () => boolean };
    }
  ).Capacitor;

  if (cap?.isNativePlatform?.()) return true;

  const proto = window.location.protocol;
  const host = window.location.hostname;
  if (proto === 'capacitor:' || proto === 'file:') return true;

  // Capacitor Android WebView serves bundled dist/ from https://localhost (no port)
  if ((host === 'localhost' || host === '127.0.0.1') && !window.location.port) {
    return true;
  }

  return false;
}

export function rememberLiveOriginIfAvailable(): void {
  if (typeof window === 'undefined') return;
  try {
    const origin = window.location.origin;
    if (
      origin &&
      origin.startsWith('http') &&
      !origin.includes('localhost') &&
      !origin.includes('127.0.0.1')
    ) {
      window.localStorage.setItem(
        STORAGE_REMEMBERED_ORIGIN,
        origin.trim().replace(/\/+$/, '')
      );
    }
  } catch {
    // ignore
  }
}

export function getRememberedLiveOrigin(): string {
  try {
    return (window.localStorage.getItem(STORAGE_REMEMBERED_ORIGIN) || '').trim();
  } catch {
    return '';
  }
}

export function getCustomApiBaseUrl(): string {
  try {
    const raw = window.localStorage.getItem(STORAGE_CUSTOM_API_BASE) || '';
    return raw.trim().replace(/\/+$/, '');
  } catch {
    return '';
  }
}

export function setCustomApiBaseUrl(url: string): void {
  try {
    const clean = url.trim().replace(/\/+$/, '');
    if (clean) {
      window.localStorage.setItem(STORAGE_CUSTOM_API_BASE, clean);
    } else {
      window.localStorage.removeItem(STORAGE_CUSTOM_API_BASE);
    }
    window.dispatchEvent(new CustomEvent('bolenglish-connection-change'));
  } catch {
    // ignore
  }
}

export function getResolvedLiveServerUrl(): string {
  const custom = getCustomApiBaseUrl();
  if (custom) return custom;

  const envBase = (
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_API_BASE_URL || ''
  )
    .trim()
    .replace(/\/+$/, '');

  if (envBase) return envBase;

  if (
    typeof window !== 'undefined' &&
    window.location.origin &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.includes('127.0.0.1') &&
    window.location.origin.startsWith('http')
  ) {
    return window.location.origin.trim().replace(/\/+$/, '');
  }

  const remembered = getRememberedLiveOrigin();
  if (remembered) return remembered;

  return DEFAULT_LIVE_BACKEND_URL;
}

export function getApiBaseUrl(): string {
  const custom = getCustomApiBaseUrl();
  if (custom) return custom;

  const envBase = (
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_API_BASE_URL || ''
  )
    .trim()
    .replace(/\/+$/, '');

  if (envBase) return envBase;

  if (isStandaloneApkOrigin()) {
    return getRememberedLiveOrigin() || DEFAULT_LIVE_BACKEND_URL;
  }

  return '';
}

export function apiUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBaseUrl();
  return base ? `${base}${normalized}` : normalized;
}

export async function checkOnlineServerHealth(overrideBaseUrl?: string): Promise<{
  reachable: boolean;
  latencyMs: number;
  testedUrl: string;
  error?: string;
}> {
  const cleanOverride = (overrideBaseUrl || '').trim().replace(/\/+$/, '');
  const target = cleanOverride
    ? `${cleanOverride}/api/health`
    : apiUrl('/api/health');

  const started = performance.now();
  try {
    const res = await fetch(target, {
      method: 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(6500),
    });
    const latencyMs = Math.max(1, Math.round(performance.now() - started));
    if (!res.ok) {
      return {
        reachable: false,
        latencyMs,
        testedUrl: target,
        error: `HTTP ${res.status}`,
      };
    }
    const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!json || json.ok !== true) {
      return {
        reachable: false,
        latencyMs,
        testedUrl: target,
        error: 'Server health response invalid',
      };
    }
    return { reachable: true, latencyMs, testedUrl: target };
  } catch (err) {
    const latencyMs = Math.max(1, Math.round(performance.now() - started));
    return {
      reachable: false,
      latencyMs,
      testedUrl: target,
      error: err instanceof Error ? err.message : 'Network unreachable',
    };
  }
}

export interface SafeJsonResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string;
  isHtmlOrUnpublished: boolean;
}

export async function safeFetchJson<T extends { error?: string }>(
  path: string,
  init?: RequestInit
): Promise<SafeJsonResult<T>> {
  if (isOfflineOnlyMode()) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: 'Aapne Offline Mode chalu kiya hua hai — Online server use karne ke liye "Online (Auto)" chunein.',
      isHtmlOrUnpublished: false,
    };
  }

  try {
    const res = await fetch(apiUrl(path), init);
    const rawText = await res.text();
    const trimmed = rawText.trim();

    if (!trimmed) {
      return {
        ok: false,
        status: res.status,
        data: null,
        error: `Server ne khaali jawab diya (${res.status}). Internet check karein.`,
        isHtmlOrUnpublished: res.status === 404,
      };
    }

    const looksLikeHtml =
      trimmed.startsWith('<!') ||
      trimmed.startsWith('<html') ||
      trimmed.startsWith('<HTML') ||
      (res.headers.get('content-type') || '').includes('text/html');

    if (looksLikeHtml) {
      return {
        ok: false,
        status: res.status,
        data: null,
        error:
          'Online server URL abhi published nahi hai. App Center mein apna Live URL paste/test karein — tab tak offline study chalu rahegi!',
        isHtmlOrUnpublished: true,
      };
    }

    const parsed = JSON.parse(trimmed) as T;
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        data: parsed,
        error:
          typeof parsed?.error === 'string' && parsed.error.trim()
            ? parsed.error
            : `Server error (${res.status}). Dobara try karein.`,
        isHtmlOrUnpublished: res.status === 404,
      };
    }

    return {
      ok: true,
      status: res.status,
      data: parsed,
      error: '',
      isHtmlOrUnpublished: false,
    };
  } catch (err) {
    const msg =
      err instanceof Error && err.name === 'TimeoutError'
        ? 'Internet slow hai — server ne waqt par jawab nahi diya.'
        : 'Online server se rabta nahi ho saka — internet ya Live Server URL check karein.';
    return {
      ok: false,
      status: 0,
      data: null,
      error: msg,
      isHtmlOrUnpublished: true,
    };
  }
}
