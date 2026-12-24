import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, palettes, status, divider, scrim, darkPage, lightPage, mix } from '../shared.js';

const light = lightPage('#f5ebe4');
const dark = darkPage('#191d2e');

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
        bg: light,
        bgImage:
          'radial-gradient(58% 52% at 14% 14%, #fdba74 0, transparent 52%), radial-gradient(55% 48% at 86% 18%, #f9a8d4 0, transparent 48%), radial-gradient(60% 52% at 50% 94%, #fcd34d 0, transparent 52%), linear-gradient(160deg, rgba(255, 247, 232, 0.6) 0%, rgba(245, 225, 236, 0.5) 100%)',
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
          bgSolid: mix(light, 45, '#ffffff'),
          border: 'rgba(255, 255, 255, 0.86)',
          shadow: '0 10px 28px -10px rgba(68, 36, 24, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          backdrop: 'none',
          highlight:
            'linear-gradient(180deg, rgba(255, 255, 255, 0.58) 0%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 237, 213, 0.08) 100%)',
        },
        inset: {
          bg: 'rgba(255, 250, 245, 0.48)',
          bgSolid: mix(light, 90, '#ffffff'),
          border: 'rgba(255, 255, 255, 0.7)',
          shadow: 'inset 0 1px 3px rgba(68, 36, 24, 0.12)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(255, 252, 250, 0.76)',
          bgSolid: mix(light, 20, '#ffffff'),
          border: 'rgba(255, 255, 255, 0.92)',
          shadow: '0 24px 48px -16px rgba(68, 36, 24, 0.28)',
          backdrop: 'blur(20px) saturate(150%)',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.62), rgba(255, 255, 255, 0) 42%)',
        },
      },
    },
    dark: {
      color: {
        bg: dark,
        bgImage:
          'radial-gradient(55% 48% at 18% 12%, rgba(251, 146, 60, 0.24) 0, transparent 52%), radial-gradient(52% 46% at 86% 18%, rgba(56, 189, 248, 0.20) 0, transparent 48%), radial-gradient(58% 50% at 55% 95%, rgba(245, 158, 11, 0.16) 0, transparent 52%)',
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
          bgSolid: mix(dark, 92, '#ffffff'),
          border: 'rgba(255, 245, 250, 0.20)',
          shadow: '0 10px 28px -10px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
          backdrop: 'none',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 48%, transparent 100%)',
        },
        inset: {
          bg: 'rgba(0, 0, 0, 0.22)',
          bgSolid: mix(dark, 85, '#000000'),
          border: 'rgba(255, 255, 255, 0.12)',
          shadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.35)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(mix(dark, 94, '#ffffff'), 74, 'transparent'),
          bgSolid: mix(dark, 92, '#ffffff'),
          border: 'rgba(255, 245, 250, 0.22)',
          shadow: '0 24px 48px -16px rgba(0, 0, 0, 0.6)',
          backdrop: 'blur(20px) saturate(160%)',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0) 40%)',
        },
      },
    },
  },
});
