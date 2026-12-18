import type { PhoneAppItem } from '../data/themePresets';

interface SparkNativeBridgeApi {
  isNativeAndroid?: () => boolean;
  saveThemeAssets?: (
    wallpaperDataUrl: string,
    characterDataUrl: string,
    accentHex: string,
    scale: number,
    offsetX: number,
    offsetY: number,
    depth: number,
    overlayOpacity: number,
    particleEffect: string,
    includeCharacterInWallpaper: boolean
  ) => boolean;
  applyLiveWallpaper?: () => boolean;
  hasOverlayPermission?: () => boolean;
  requestOverlayPermission?: () => boolean;
  startOverAppsOverlay?: () => boolean;
  stopOverAppsOverlay?: () => boolean;
  isOverAppsOverlayRunning?: () => boolean;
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

export interface NativeThemeAssetPayload {
  wallpaperDataUrl: string;
  characterDataUrl: string;
  accentHex: string;
  scale: number;
  offsetX: number;
  offsetY: number;
  depth: number;
  overlayOpacity: number;
  particleEffect: string;
  includeCharacterInWallpaper: boolean;
}

export function saveNativeThemeAssets(payload: NativeThemeAssetPayload): boolean {
  if (!window.SparkNative?.saveThemeAssets) return false;
  try {
    return window.SparkNative.saveThemeAssets(
      payload.wallpaperDataUrl,
      payload.characterDataUrl,
      payload.accentHex,
      payload.scale,
      payload.offsetX,
      payload.offsetY,
      payload.depth,
      payload.overlayOpacity,
      payload.particleEffect,
      payload.includeCharacterInWallpaper
    );
  } catch {
    return false;
  }
}

export function launchNativeLiveWallpaper(): boolean {
  if (!window.SparkNative?.applyLiveWallpaper) return false;
  try {
    return window.SparkNative.applyLiveWallpaper();
  } catch {
    return false;
  }
}

export function hasAndroidOverlayPermission(): boolean {
  if (!window.SparkNative?.hasOverlayPermission) return false;
  try {
    return window.SparkNative.hasOverlayPermission();
  } catch {
    return false;
  }
}

export function requestAndroidOverlayPermission(): boolean {
  if (!window.SparkNative?.requestOverlayPermission) return false;
  try {
    return window.SparkNative.requestOverlayPermission();
  } catch {
    return false;
  }
}

export function startAndroidOverAppsOverlay(): boolean {
  if (!window.SparkNative?.startOverAppsOverlay) return false;
  try {
    return window.SparkNative.startOverAppsOverlay();
  } catch {
    return false;
  }
}

export function stopAndroidOverAppsOverlay(): boolean {
  if (!window.SparkNative?.stopOverAppsOverlay) return false;
  try {
    return window.SparkNative.stopOverAppsOverlay();
  } catch {
    return false;
  }
}

export function isAndroidOverAppsOverlayRunning(): boolean {
  if (!window.SparkNative?.isOverAppsOverlayRunning) return false;
  try {
    return window.SparkNative.isOverAppsOverlayRunning();
  } catch {
    return false;
  }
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
