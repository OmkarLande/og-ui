import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, palettes, status, divider, scrim } from '../shared.js';

/**
 * Glassmorphism 2.0: warm sunset frosted satin acrylic.
 * Performance rule: only overlays blur. Raised and inset surfaces fake frosted acrylic
 * with milky translucency, hairline inner edge, and an even top frost gradient.
 */
export default defineTheme({
  name: 'glass',
  label: 'Glassmorphism 2.0',
  description: 'Warm frosted satin acrylic panels over sunset hues with architectural crisp edges.',
  feel: {
    radius: { sm: '8px', md: '12px', lg: '18px', full: '9999px', control: '10px' },
    borderWidth: '1px',
    fontFamily: fonts.sans,
    fontFamilyDisplay: fonts.sans,
    fontFamilyMono: fonts.mono,
    tintStrength: '14%',
    fontWeightStrong: '500',
    pressTransform: 'scale(0.98)',
    hoverTransform: 'none',
    duration: '200ms',
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  },
  modes: {
    light: {
      color: {
        bg: '#f5ebe4',
        bgImage:
          'radial-gradient(58% 52% at 14% 14%, #fdba74 0, transparent 52%), radial-gradient(55% 48% at 86% 18%, #f9a8d4 0, transparent 48%), radial-gradient(60% 52% at 50% 94%, #fcd34d 0, transparent 52%), linear-gradient(160deg, #fff1e6 0%, #f5e6e8 100%)',
        bgSize: 'auto',
        text: '#0f172a',
        onTint: '#0f172a',
        textMuted: '#475569',
        divider,
        scrim,
        accent: accent('#4f46e5'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#4f46e5'),
        ...status.light,
        palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: 'rgba(255, 252, 250, 0.62)',
          bgSolid: '#fbf7f4',
          border: 'rgba(255, 255, 255, 0.86)',
          shadow: '0 10px 28px -10px rgba(68, 36, 24, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          backdrop: 'none',
          highlight:
            'linear-gradient(180deg, rgba(255, 255, 255, 0.58) 0%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 237, 213, 0.08) 100%)',
        },
        inset: {
          bg: 'rgba(255, 250, 245, 0.48)',
          bgSolid: '#f4ece6',
          border: 'rgba(255, 255, 255, 0.7)',
          shadow: 'inset 0 1px 3px rgba(68, 36, 24, 0.12)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(255, 252, 250, 0.76)',
          bgSolid: '#ffffff',
          border: 'rgba(255, 255, 255, 0.92)',
          shadow: '0 24px 48px -16px rgba(68, 36, 24, 0.28)',
          backdrop: 'blur(20px) saturate(150%)',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.62), rgba(255, 255, 255, 0) 42%)',
        },
      },
    },
    dark: {
      color: {
        bg: '#0b1020',
        bgImage:
          'radial-gradient(55% 48% at 18% 12%, rgba(217, 70, 239, 0.30) 0, transparent 52%), radial-gradient(52% 46% at 86% 18%, rgba(249, 115, 22, 0.24) 0, transparent 48%), radial-gradient(58% 50% at 55% 95%, rgba(99, 102, 241, 0.32) 0, transparent 52%)',
        bgSize: 'auto',
        text: '#e2e8f0',
        onTint: '#e2e8f0',
        textMuted: '#94a3b8',
        divider,
        scrim,
        accent: accent('#818cf8'),
        accentContrast: accentContrast('#0b1020'),
        accentBorder: 'transparent',
        focusRing: accent('#a5b4fc'),
        ...status.dark,
        palette: [...palettes.dark],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: 'rgba(255, 248, 255, 0.10)',
          bgSolid: '#1d2236',
          border: 'rgba(255, 245, 250, 0.20)',
          shadow: '0 10px 28px -10px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
          backdrop: 'none',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 48%, transparent 100%)',
        },
        inset: {
          bg: 'rgba(0, 0, 0, 0.22)',
          bgSolid: '#141a2b',
          border: 'rgba(255, 255, 255, 0.12)',
          shadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.35)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(24, 28, 48, 0.72)',
          bgSolid: '#1a2036',
          border: 'rgba(255, 245, 250, 0.22)',
          shadow: '0 24px 48px -16px rgba(0, 0, 0, 0.6)',
          backdrop: 'blur(20px) saturate(160%)',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0) 40%)',
        },
      },
    },
  },
});
