import type { PhoneAppItem } from '../data/themePresets';

interface SparkNativeBridgeApi {
  isNativeAndroid?: () => boolean;
  setWallpaperBase64?: (dataUrl: string, target: 'both' | 'home' | 'lock') => boolean;
  getInstalledAppsJson?: () => string;
  launchApp?: (packageName: string) => boolean;
  openDefaultHomeSettings?: () => boolean;
  openSystemSettings?: () => boolean;
}

declare global {
  interface Window {
    SparkNative?: SparkNativeBridgeApi;
  }
}

export function isNativeAndroidApp(): boolean {
  return typeof window !== 'undefined' && Boolean(window.SparkNative?.isNativeAndroid?.());
}

export function applyWallpaperToAndroid(
  dataUrl: string,
  target: 'both' | 'home' | 'lock' = 'both'
): boolean {
  if (!window.SparkNative?.setWallpaperBase64) return false;
  try {
    return window.SparkNative.setWallpaperBase64(dataUrl, target);
  } catch {
    return false;
  }
}

export function fetchInstalledAndroidApps(): PhoneAppItem[] {
  if (!window.SparkNative?.getInstalledAppsJson) return [];
  try {
    const raw = window.SparkNative.getInstalledAppsJson();
    const parsed = JSON.parse(raw) as Array<{
      label: string;
      packageName: string;
      iconDataUrl?: string;
    }>;
    return parsed.map((item) => ({
      id: item.packageName,
      label: item.label,
      category: 'App',
      tint: '#F4F6F8',
      packageName: item.packageName,
      iconDataUrl: item.iconDataUrl,
    }));
  } catch {
    return [];
  }
}

export function launchAndroidApp(packageName?: string): boolean {
  if (!packageName || !window.SparkNative?.launchApp) return false;
  try {
    return window.SparkNative.launchApp(packageName);
  } catch {
    return false;
  }
}

export function openAndroidDefaultLauncherSettings(): boolean {
  if (!window.SparkNative?.openDefaultHomeSettings) return false;
  try {
    return window.SparkNative.openDefaultHomeSettings();
  } catch {
    return false;
  }
}
