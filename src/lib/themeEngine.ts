export type StudioThemeId =
  | 'noor-azure'
  | 'zaytoon-emerald'
  | 'shahi-indigo'
  | 'gul-crimson'
  | 'sunehri-amber'
  | 'darya-teal';

export type BarIconStyle = 'crest' | 'line' | 'filled';
export type FontMood = 'modern' | 'editorial' | 'clean';
export type CornerStyle = 'crisp' | 'soft' | 'pillow';
export type TextScale = 'compact' | 'standard' | 'large';
export type HeaderAccentBar = 'clean' | 'lattice';

export interface StudioCustomization {
  themeId: StudioThemeId;
  iconStyle: BarIconStyle;
  fontMood: FontMood;
  cornerStyle: CornerStyle;
  textScale: TextScale;
  headerAccent: HeaderAccentBar;
}

export interface StudioThemePreset {
  id: StudioThemeId;
  name: string;
  urduTitle: string;
  tagline: string;
  accentLight: string;
  accentHoverLight: string;
  accentDark: string;
  accentHoverDark: string;
  accentSoftLight: string;
  accentSoftDark: string;
  canvasLight: string;
  surfaceLight: string;
  mutedLight: string;
  borderLight: string;
  canvasDark: string;
  surfaceDark: string;
  mutedDark: string;
  borderDark: string;
  latticeStops: [string, string, string];
}

export const STUDIO_THEMES: StudioThemePreset[] = [
  {
    id: 'noor-azure',
    name: 'Noor-e-Sahar',
    urduTitle: 'نورِ سحر · Dawn Azure',
    tagline: 'Crisp morning study sky with calm blue focus',
    accentLight: '#0284C7',
    accentHoverLight: '#0369A1',
    accentDark: '#38BDF8',
    accentHoverDark: '#0EA5E9',
    accentSoftLight: 'rgba(2, 132, 199, 0.10)',
    accentSoftDark: 'rgba(56, 189, 248, 0.15)',
    canvasLight: '#F6FAFD',
    surfaceLight: '#FFFFFF',
    mutedLight: '#EDF4FA',
    borderLight: '#DDE8F2',
    canvasDark: '#08101D',
    surfaceDark: '#0F192B',
    mutedDark: '#16233A',
    borderDark: '#1F304D',
    latticeStops: ['#0284C7', '#0EA5E9', '#38BDF8'],
  },
  {
    id: 'zaytoon-emerald',
    name: 'Sadaf & Zaytoon',
    urduTitle: 'صدف و زیتون · Botanical Emerald',
    tagline: 'Serene garden slate with rich emerald ink',
    accentLight: '#059669',
    accentHoverLight: '#047857',
    accentDark: '#34D399',
    accentHoverDark: '#10B981',
    accentSoftLight: 'rgba(5, 150, 105, 0.10)',
    accentSoftDark: 'rgba(52, 211, 153, 0.14)',
    canvasLight: '#F5F9F7',
    surfaceLight: '#FFFFFF',
    mutedLight: '#EBF3EE',
    borderLight: '#D8E8DF',
    canvasDark: '#071410',
    surfaceDark: '#0E1F19',
    mutedDark: '#152B23',
    borderDark: '#1F3D32',
    latticeStops: ['#059669', '#10B981', '#6EE7B7'],
  },
  {
    id: 'shahi-indigo',
    name: 'Shahi Qalam',
    urduTitle: 'شاہی قلم · Royal Indigo',
    tagline: 'Archival vellum paired with deep calligraphy indigo',
    accentLight: '#4F46E5',
    accentHoverLight: '#4338CA',
    accentDark: '#818CF8',
    accentHoverDark: '#6366F1',
    accentSoftLight: 'rgba(79, 70, 229, 0.10)',
    accentSoftDark: 'rgba(129, 140, 248, 0.15)',
    canvasLight: '#F7F7FC',
    surfaceLight: '#FFFFFF',
    mutedLight: '#EFEFFA',
    borderLight: '#E0DFF3',
    canvasDark: '#0C0B1B',
    surfaceDark: '#14132B',
    mutedDark: '#1C1B3B',
    borderDark: '#2B2A52',
    latticeStops: ['#4338CA', '#6366F1', '#A5B4FC'],
  },
  {
    id: 'gul-crimson',
    name: 'Gul-e-Marjan',
    urduTitle: 'گلِ مرجان · Rose Crimson',
    tagline: 'Warm pearl paper with regal ruby-coral accents',
    accentLight: '#BE123C',
    accentHoverLight: '#9F1239',
    accentDark: '#FB7185',
    accentHoverDark: '#F43F5E',
    accentSoftLight: 'rgba(190, 18, 60, 0.09)',
    accentSoftDark: 'rgba(251, 113, 133, 0.15)',
    canvasLight: '#FBF7F8',
    surfaceLight: '#FFFFFF',
    mutedLight: '#F6ECEF',
    borderLight: '#EBD9DF',
    canvasDark: '#160B10',
    surfaceDark: '#221118',
    mutedDark: '#2E1822',
    borderDark: '#442433',
    latticeStops: ['#BE123C', '#E11D48', '#FDA4AF'],
  },
  {
    id: 'sunehri-amber',
    name: 'Sunehri Kitab',
    urduTitle: 'سنہری کتاب · Burnished Gold',
    tagline: 'Classic sunlit linen with warm manuscript gold',
    accentLight: '#B45309',
    accentHoverLight: '#92400E',
    accentDark: '#FBBF24',
    accentHoverDark: '#F59E0B',
    accentSoftLight: 'rgba(180, 83, 9, 0.10)',
    accentSoftDark: 'rgba(251, 191, 36, 0.15)',
    canvasLight: '#FAF8F2',
    surfaceLight: '#FFFFFF',
    mutedLight: '#F3EFE4',
    borderLight: '#E7DFCD',
    canvasDark: '#131008',
    surfaceDark: '#1D180D',
    mutedDark: '#292213',
    borderDark: '#3E331D',
    latticeStops: ['#B45309', '#D97706', '#FCD34D'],
  },
  {
    id: 'darya-teal',
    name: 'Darya-e-Neel',
    urduTitle: 'دریائے نیل · Deep Teal',
    tagline: 'Cool riverside mist with rich lagoon teal',
    accentLight: '#0F766E',
    accentHoverLight: '#115E59',
    accentDark: '#2DD4BF',
    accentHoverDark: '#14B8A6',
    accentSoftLight: 'rgba(15, 118, 110, 0.10)',
    accentSoftDark: 'rgba(45, 212, 191, 0.14)',
    canvasLight: '#F3F9F9',
    surfaceLight: '#FFFFFF',
    mutedLight: '#E8F3F2',
    borderLight: '#D2E6E4',
    canvasDark: '#061416',
    surfaceDark: '#0D2023',
    mutedDark: '#132C30',
    borderDark: '#1E4147',
    latticeStops: ['#0F766E', '#14B8A6', '#5EEAD4'],
  },
];

const CUSTOMIZE_STORAGE_KEY = 'bolenglish_studio_customize_v1';

export function getDefaultCustomization(): StudioCustomization {
  return {
    themeId: 'noor-azure',
    iconStyle: 'crest',
    fontMood: 'modern',
    cornerStyle: 'soft',
    textScale: 'standard',
    headerAccent: 'lattice',
  };
}

export function loadStudioCustomization(): StudioCustomization {
  const defaults = getDefaultCustomization();
  try {
    const raw = window.localStorage.getItem(CUSTOMIZE_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<StudioCustomization>;
    const validTheme = STUDIO_THEMES.some((t) => t.id === parsed.themeId)
      ? (parsed.themeId as StudioThemeId)
      : defaults.themeId;
    return {
      themeId: validTheme,
      iconStyle:
        parsed.iconStyle === 'crest' ||
        parsed.iconStyle === 'line' ||
        parsed.iconStyle === 'filled'
          ? parsed.iconStyle
          : defaults.iconStyle,
      fontMood:
        parsed.fontMood === 'modern' ||
        parsed.fontMood === 'editorial' ||
        parsed.fontMood === 'clean'
          ? parsed.fontMood
          : defaults.fontMood,
      cornerStyle:
        parsed.cornerStyle === 'crisp' ||
        parsed.cornerStyle === 'soft' ||
        parsed.cornerStyle === 'pillow'
          ? parsed.cornerStyle
          : defaults.cornerStyle,
      textScale:
        parsed.textScale === 'compact' ||
        parsed.textScale === 'standard' ||
        parsed.textScale === 'large'
          ? parsed.textScale
          : defaults.textScale,
      headerAccent:
        parsed.headerAccent === 'clean' || parsed.headerAccent === 'lattice'
          ? parsed.headerAccent
          : defaults.headerAccent,
    };
  } catch {
    return defaults;
  }
}

export function saveStudioCustomization(custom: StudioCustomization): void {
  try {
    window.localStorage.setItem(CUSTOMIZE_STORAGE_KEY, JSON.stringify(custom));
  } catch {
    // ignore storage errors
  }
}

export function getThemePreset(themeId: StudioThemeId): StudioThemePreset {
  return STUDIO_THEMES.find((t) => t.id === themeId) || STUDIO_THEMES[0];
}

export function applyStudioCustomizationToDom(
  custom: StudioCustomization,
  isDark: boolean
): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const preset = getThemePreset(custom.themeId);

  root.dataset.studioTheme = preset.id;
  root.dataset.iconStyle = custom.iconStyle;
  root.dataset.fontMood = custom.fontMood;
  root.dataset.cornerStyle = custom.cornerStyle;

  root.style.setProperty('--canvas-bg', isDark ? preset.canvasDark : preset.canvasLight);
  root.style.setProperty('--surface-bg', isDark ? preset.surfaceDark : preset.surfaceLight);
  root.style.setProperty('--surface-muted', isDark ? preset.mutedDark : preset.mutedLight);
  root.style.setProperty('--border-hairline', isDark ? preset.borderDark : preset.borderLight);

  root.style.setProperty(
    '--accent-primary',
    isDark ? preset.accentDark : preset.accentLight
  );
  root.style.setProperty(
    '--accent-hover',
    isDark ? preset.accentHoverDark : preset.accentHoverLight
  );
  root.style.setProperty(
    '--accent-solid',
    preset.accentLight
  );
  root.style.setProperty(
    '--accent-solid-hover',
    preset.accentHoverLight
  );
  root.style.setProperty(
    '--accent-soft',
    isDark ? preset.accentSoftDark : preset.accentSoftLight
  );

  root.style.setProperty('--lattice-1', preset.latticeStops[0]);
  root.style.setProperty('--lattice-2', preset.latticeStops[1]);
  root.style.setProperty('--lattice-3', preset.latticeStops[2]);

  const radiusMap: Record<CornerStyle, string> = {
    crisp: '0.5rem',
    soft: '0.875rem',
    pillow: '1.25rem',
  };
  root.style.setProperty('--studio-radius', radiusMap[custom.cornerStyle]);

  const fontFamilies: Record<FontMood, { display: string; body: string }> = {
    modern: {
      display: '"Bricolage Grotesque", "Plus Jakarta Sans", sans-serif',
      body: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    editorial: {
      display: '"Playfair Display", Georgia, serif',
      body: '"Plus Jakarta Sans", Georgia, serif',
    },
    clean: {
      display: '"Outfit", "Plus Jakarta Sans", sans-serif',
      body: '"Outfit", "Plus Jakarta Sans", sans-serif',
    },
  };
  root.style.setProperty('--font-display-stack', fontFamilies[custom.fontMood].display);
  root.style.setProperty('--font-body-stack', fontFamilies[custom.fontMood].body);

  const scaleMap: Record<TextScale, string> = {
    compact: '15px',
    standard: '16px',
    large: '17.5px',
  };
  root.style.fontSize = scaleMap[custom.textScale];

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute(
      'content',
      isDark ? preset.surfaceDark : preset.accentLight
    );
  }
}
