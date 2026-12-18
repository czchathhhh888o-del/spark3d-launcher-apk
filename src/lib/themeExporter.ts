import { THEME_PRESETS } from '../data/themePresets';
import { createTransparentCutoutCanvas } from './alphaCutout';
import type { ThemeConfig } from '../types/theme';

function triggerDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = src;
  });
}

export async function renderCharacterCutoutDataUrl(config: ThemeConfig): Promise<string | null> {
  try {
    if (config.customOverlayDataUrl) {
      if (config.customOverlayBlendDark && config.customOverlayMode === 'cutout') {
        const canvas = await createTransparentCutoutCanvas(config.customOverlayDataUrl, 28);
        return canvas.toDataURL('image/png');
      }
      return config.customOverlayDataUrl;
    }

    const preset = THEME_PRESETS.find((p) => p.id === config.presetId) || THEME_PRESETS[0];
    const cutoutCanvas = await createTransparentCutoutCanvas(preset.characterImageUrl, 26);
    return cutoutCanvas.toDataURL('image/png');
  } catch {
    return null;
  }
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
    const img = await loadImage(sourceUrl);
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

export async function renderCompositeWallpaperDataUrl(
  config: ThemeConfig,
  characterDataUrl?: string | null
): Promise<string | null> {
  const baseUrl = await renderAmoledWallpaperDataUrl(config);
  if (!baseUrl) return null;

  const charUrl = characterDataUrl ?? (await renderCharacterCutoutDataUrl(config));
  if (!charUrl) return baseUrl;

  const width = 1080;
  const height = 2436;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return baseUrl;

  try {
    const bgImg = await loadImage(baseUrl);
    ctx.drawImage(bgImg, 0, 0, width, height);

    const charImg = await loadImage(charUrl);
    const baseScale =
      Math.min((width * 0.92) / charImg.width, (height * 0.7) / charImg.height) *
      Math.max(0.7, Math.min(1.4, config.characterScale));

    const drawW = charImg.width * baseScale;
    const drawH = charImg.height * baseScale;
    const dx = (width - drawW) * 0.5 + config.characterOffsetX * (width / 360);
    const dy = (height - drawH) * 0.52 + config.characterOffsetY * (height / 780);

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 24;
    ctx.drawImage(charImg, dx, dy, drawW, drawH);
    ctx.restore();

    return canvas.toDataURL('image/png');
  } catch {
    return baseUrl;
  }
}

export async function exportAmoledWallpaperPng(config: ThemeConfig): Promise<boolean> {
  const dataUrl = await renderCompositeWallpaperDataUrl(config);
  if (!dataUrl) return false;
  triggerDownload(dataUrl, `spark3d-${config.presetId}-amoled-1080x2436.png`);
  return true;
}

export async function exportCharacterCutoutPng(
  config: ThemeConfig,
  captureFn?: (() => string | null) | undefined
): Promise<boolean> {
  const fromRef = captureFn ? captureFn() : null;
  const dataUrl = fromRef || (await renderCharacterCutoutDataUrl(config));
  if (!dataUrl) return false;
  triggerDownload(dataUrl, `spark3d-${config.presetId}-3d-overlay-transparent.png`);
  return true;
}
