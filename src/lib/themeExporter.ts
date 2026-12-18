import { THEME_PRESETS } from '../data/themePresets';
import type { ThemeConfig } from '../types/theme';

function triggerDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function renderAmoledWallpaperDataUrl(config: ThemeConfig): Promise<string | null> {
  const backdropPreset =
    THEME_PRESETS.find((p) => p.id === config.backdropPresetId) ||
    THEME_PRESETS.find((p) => p.id === config.presetId) ||
    THEME_PRESETS[0];

  const width = 1080;
  const height = 2436;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, width, height);

  const sourceUrl = config.customBackdropDataUrl || backdropPreset.backdropUrl;

  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = sourceUrl;
    });

    const scale = Math.max(width / img.width, height / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const dx = (width - drawW) / 2;
    const dy = (height - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  } catch {
    const grad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.72,
      60,
      width * 0.5,
      height * 0.72,
      820
    );
    grad.addColorStop(0, `${config.accentColor}55`);
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    40,
    width * 0.5,
    height * 0.45,
    680
  );
  glow.addColorStop(0, `${config.accentColor}26`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  return canvas.toDataURL('image/png');
}

export async function exportAmoledWallpaperPng(config: ThemeConfig): Promise<boolean> {
  const dataUrl = await renderAmoledWallpaperDataUrl(config);
  if (!dataUrl) return false;
  triggerDownload(dataUrl, `spark3d-${config.presetId}-amoled-1080x2436.png`);
  return true;
}

export function exportCharacterCutoutPng(
  captureFn: (() => string | null) | undefined,
  presetId: string
): boolean {
  if (!captureFn) return false;
  const dataUrl = captureFn();
  if (!dataUrl) return false;
  triggerDownload(dataUrl, `spark3d-${presetId}-3d-overlay-transparent.png`);
  return true;
}
