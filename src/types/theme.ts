export type ThemePresetId =
  | 'spider-scarlet'
  | 'spider-symbiote'
  | 'spider-iron'
  | 'spider-neon'
  | 'spider-stealth'
  | 'spider-cosmos'
  | 'cyber-ronin'
  | 'mecha-sentinel'
  | 'obsidian-chronos'
  | 'astral-voyager';

export type ScreenViewMode = 'home' | 'lock' | 'exploded';

export type IconPackStyle =
  | 'frosted-glass'
  | 'obsidian-matte'
  | 'minimal-line'
  | 'rim-glow';

export type IconShape = 'squircle' | 'circle' | 'sharp' | 'hex';

export type ClockTypography = 'editorial' | 'architectural' | 'kinetic';

export type ParticleEffect = 'websilk' | 'embers' | 'sparks' | 'dust';

export type CustomOverlayMode = 'cutout' | 'depth-card';

export interface ThemePresetMeta {
  id: ThemePresetId;
  category: 'spider' | 'scifi';
  name: string;
  tagline: string;
  backdropUrl: string;
  characterImageUrl: string;
  defaultAccent: string;
  defaultScale: number;
  defaultOffsetX: number;
  defaultOffsetY: number;
  defaultPopOutDepth: number;
  defaultParticleEffect: ParticleEffect;
}

export interface ThemeConfig {
  presetId: ThemePresetId;
  backdropPresetId: ThemePresetId;
  screenMode: ScreenViewMode;
  characterOverApps: boolean;
  popOutDepth: number;
  characterScale: number;
  characterOffsetX: number;
  characterOffsetY: number;
  accentColor: string;
  iconStyle: IconPackStyle;
  iconShape: IconShape;
  clockStyle: ClockTypography;
  showWidgets: boolean;
  dockBlur: number;
  particleDensity: number;
  particleEffect: ParticleEffect;
  autoFloat: boolean;
  iconLabelsVisible: boolean;
  statusTag: string;
  customBackdropDataUrl: string | null;
  customOverlayDataUrl: string | null;
  customOverlayMode: CustomOverlayMode;
  customOverlayBlendDark: boolean;
  overlayOpacity: number;
}
