import React from 'react';
import type { BarIconStyle } from '../../lib/themeEngine';
import type { StudioTab } from '../../types/learning';

interface IconProps {
  className?: string;
  active?: boolean;
  iconStyle?: BarIconStyle;
}

/**
 * Unique BolEnglish Studio Brand Crest:
 * Interlocking pointed archway + stitched open book pages + rising dual acoustic waves + calligraphy nib dot.
 */
export const BolBrandEmblem: React.FC<{ className?: string }> = ({
  className = 'w-9 h-9',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="bol-crest-grad" x1="4" y1="3" x2="36" y2="37" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="var(--lattice-1, #0284C7)" />
        <stop offset="55%" stopColor="var(--lattice-2, #0EA5E9)" />
        <stop offset="100%" stopColor="var(--lattice-3, #38BDF8)" />
      </linearGradient>
    </defs>
    {/* Bespoke architectural squircle */}
    <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#bol-crest-grad)" />
    {/* Fine inner hairline arch */}
    <path
      d="M7.5 29.5V16.2C7.5 11.4 13.1 7.8 20 6.2C26.9 7.8 32.5 11.4 32.5 16.2V29.5"
      stroke="white"
      strokeOpacity="0.32"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    {/* Open Book Silhouette */}
    <path
      d="M9.5 17.5C9.5 16.2 10.6 15.2 11.9 15.4C14.8 15.9 17.7 17.1 20 19C22.3 17.1 25.2 15.9 28.1 15.4C29.4 15.2 30.5 16.2 30.5 17.5V28.4C30.5 29.4 29.6 30.2 28.6 30C25.5 29.5 22.5 30.2 20 31.8C17.5 30.2 14.5 29.5 11.4 30C10.4 30.2 9.5 29.4 9.5 28.4V17.5Z"
      fill="white"
      fillOpacity="0.16"
      stroke="white"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Center Spine */}
    <path d="M20 19V31.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
    {/* Rising Soundwave Crest above the Book */}
    <path
      d="M15 12.6C16.5 11 18.2 10.2 20 10.2C21.8 10.2 23.5 11 25 12.6"
      stroke="white"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M17.4 15.2C18.2 14.3 19.1 13.9 20 13.9C20.9 13.9 21.8 14.3 22.6 15.2"
      stroke="white"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    {/* Calligraphy Diamond Nib */}
    <path d="M20 6.8L21.7 8.5L20 10.2L18.3 8.5L20 6.8Z" fill="white" />
  </svg>
);

export const BarHomeIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  active = false,
  iconStyle = 'crest',
}) => {
  const showFill = iconStyle === 'filled' || (iconStyle === 'crest' && active);
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Pointed study pavilion */}
      <path
        d="M3.5 10.5L12 3.5L20.5 10.5V19C20.5 19.83 19.83 20.5 19 20.5H5C4.17 20.5 3.5 19.83 3.5 19V10.5Z"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.16))' : 'none'}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Arch doorway */}
      <path
        d="M9.2 20.5V14.5C9.2 12.8 10.45 11.4 12 11.4C13.55 11.4 14.8 12.8 14.8 14.5V20.5"
        fill={iconStyle === 'filled' ? 'currentColor' : 'none'}
        fillOpacity={iconStyle === 'filled' ? 0.22 : 0}
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {iconStyle !== 'line' && (
        <circle cx="12" cy="8.2" r="1.25" fill="var(--accent-primary, currentColor)" />
      )}
    </svg>
  );
};

export const BarBookIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  active = false,
  iconStyle = 'crest',
}) => {
  const showFill = iconStyle === 'filled' || (iconStyle === 'crest' && active);
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 6.2C3 5.2 3.9 4.5 4.9 4.7C7.5 5.2 10 6.3 12 7.8C14 6.3 16.5 5.2 19.1 4.7C20.1 4.5 21 5.2 21 6.2V17.4C21 18.3 20.2 19 19.3 18.8C16.6 18.3 14.1 19.1 12 20.5C9.9 19.1 7.4 18.3 4.7 18.8C3.8 19 3 18.3 3 17.4V6.2Z"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.16))' : 'none'}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M12 7.8V20.2" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
      <path d="M6.2 9.5L9.4 10.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6.2 13L9.4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {iconStyle !== 'line' && (
        <path
          d="M15.8 5.4V11.2L17.4 10L19 11.2V4.8"
          fill="var(--accent-primary, currentColor)"
          fillOpacity={active || iconStyle === 'filled' ? 0.9 : 0.65}
        />
      )}
    </svg>
  );
};

export const BarMicWaveIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  active = false,
  iconStyle = 'crest',
}) => {
  const showFill = iconStyle === 'filled' || (iconStyle === 'crest' && active);
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="8.75"
        y="3.5"
        width="6.5"
        height="10.5"
        rx="3.25"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.18))' : 'none'}
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M5.5 11.5C5.5 15.09 8.41 18 12 18C15.59 18 18.5 15.09 18.5 11.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M12 18V21M9 21H15" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      {iconStyle !== 'line' && (
        <>
          <path d="M3.2 8.5V11.5" stroke="var(--accent-primary, currentColor)" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M20.8 8.5V11.5" stroke="var(--accent-primary, currentColor)" strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

export const BarTimelineIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  active = false,
  iconStyle = 'crest',
}) => {
  const showFill = iconStyle === 'filled' || (iconStyle === 'crest' && active);
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 12C6.5 7 9.5 7 12 12C14.5 17 17.5 17 20 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle
        cx="5.5"
        cy="10"
        r="2.2"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.2))' : 'var(--surface-bg, #fff)'}
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <circle
        cx="12"
        cy="12"
        r="2.5"
        fill={iconStyle !== 'line' ? 'var(--accent-primary, currentColor)' : 'var(--surface-bg, #fff)'}
        stroke={iconStyle !== 'line' ? 'var(--accent-primary, currentColor)' : 'currentColor'}
        strokeWidth="1.65"
      />
      <circle
        cx="18.5"
        cy="14"
        r="2.2"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.2))' : 'var(--surface-bg, #fff)'}
        stroke="currentColor"
        strokeWidth="1.65"
      />
    </svg>
  );
};

export const BarLexiconIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  active = false,
  iconStyle = 'crest',
}) => {
  const showFill = iconStyle === 'filled' || (iconStyle === 'crest' && active);
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="3.5"
        y="6"
        width="13"
        height="14.5"
        rx="2.6"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.16))' : 'none'}
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8.5 4.2H17.8C19.2 4.2 20.3 5.3 20.3 6.7V16.8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Stylized 'A' glyph */}
      <path
        d="M7.6 15.8L10 9.8L12.4 15.8M8.4 14H11.6"
        stroke={iconStyle !== 'line' ? 'var(--accent-primary, currentColor)' : 'currentColor'}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const BarToolsCompassIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  active = false,
  iconStyle = 'crest',
}) => {
  const showFill = iconStyle === 'filled' || (iconStyle === 'crest' && active);
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* 8-point Khatam geometric star frame */}
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2.5"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.15))' : 'none'}
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2.5"
        transform="rotate(45 12 12)"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.15))' : 'none'}
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="2.4"
        fill={iconStyle !== 'line' ? 'var(--accent-primary, currentColor)' : 'none'}
        stroke={iconStyle !== 'line' ? 'var(--accent-primary, currentColor)' : 'currentColor'}
        strokeWidth="1.5"
      />
    </svg>
  );
};

export const BarSealCheckIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  active = false,
  iconStyle = 'crest',
}) => {
  const showFill = iconStyle === 'filled' || (iconStyle === 'crest' && active);
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3L14.6 4.7L17.6 4.6L18.8 7.4L21.2 9.2L20.4 12L21.2 14.8L18.8 16.6L17.6 19.4L14.6 19.3L12 21L9.4 19.3L6.4 19.4L5.2 16.6L2.8 14.8L3.6 12L2.8 9.2L5.2 7.4L6.4 4.6L9.4 4.7L12 3Z"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.16))' : 'none'}
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M8.7 12.2L10.9 14.4L15.6 9.6"
        stroke={iconStyle !== 'line' ? 'var(--accent-primary, currentColor)' : 'currentColor'}
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const BarPalettePrismIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  active = false,
  iconStyle = 'crest',
}) => {
  const showFill = iconStyle === 'filled' || (iconStyle === 'crest' && active);
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3.2C7.14 3.2 3.2 7.14 3.2 12C3.2 16.86 7.14 20.8 12 20.8C13.3 20.8 14.1 19.9 14.1 18.9C14.1 18.4 13.9 18 13.6 17.6C13.3 17.2 13.1 16.8 13.1 16.3C13.1 15.3 13.9 14.5 14.9 14.5H17C19.1 14.5 20.8 12.8 20.8 10.7C20.8 6.4 16.85 3.2 12 3.2Z"
        fill={showFill ? 'var(--accent-soft, rgba(2,132,199,0.16))' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="10.5" r="1.25" fill="var(--lattice-1, currentColor)" />
      <circle cx="11.5" cy="7.6" r="1.25" fill="var(--lattice-2, currentColor)" />
      <circle cx="15.8" cy="9.4" r="1.25" fill="var(--lattice-3, currentColor)" />
    </svg>
  );
};

export const NavTabIcon: React.FC<{
  tab: StudioTab;
  active?: boolean;
  iconStyle?: BarIconStyle;
  className?: string;
}> = ({ tab, active = false, iconStyle = 'crest', className = 'w-4 h-4' }) => {
  switch (tab) {
    case 'dashboard':
      return <BarHomeIcon className={className} active={active} iconStyle={iconStyle} />;
    case 'lessons':
      return <BarBookIcon className={className} active={active} iconStyle={iconStyle} />;
    case 'speak':
      return <BarMicWaveIcon className={className} active={active} iconStyle={iconStyle} />;
    case 'grammar':
      return <BarTimelineIcon className={className} active={active} iconStyle={iconStyle} />;
    case 'vocab':
      return <BarLexiconIcon className={className} active={active} iconStyle={iconStyle} />;
    case 'tools50':
      return <BarToolsCompassIcon className={className} active={active} iconStyle={iconStyle} />;
    case 'exam':
      return <BarSealCheckIcon className={className} active={active} iconStyle={iconStyle} />;
  }
};
