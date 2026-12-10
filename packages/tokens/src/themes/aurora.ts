import { defineTheme } from '../contract.js';
import { accent, accentContrast, accentGlow, fonts, palettes, status, divider, scrim } from '../shared.js';

/** Aurora: northern-lights emerald, cyan and violet borealis fields with iridescent borders and radiant accent glow. */
export default defineTheme({
  name: 'aurora',
  label: 'Aurora',
  description: 'Northern-lights emerald, cyan and violet borealis fields with iridescent borders and radiant accent glow.',
  feel: {
    radius: { sm: '10px', md: '14px', lg: '22px', full: '9999px', control: '14px' },
    borderWidth: '1px',
    fontFamily: fonts.sans,
    fontFamilyDisplay: fonts.sans,
    fontFamilyMono: fonts.mono,
    tintStrength: '14%',
    fontWeightStrong: '600',
    pressTransform: 'scale(0.98)',
    // A 1px lift is barely visible but makes Chrome promote and re-raster each hovered
    // button with its glow and 30px shadow: ~16 ms per hover at 2x CPU, ~10 ms without.
    hoverTransform: 'none',
    duration: '200ms',
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  },
  modes: {
    light: {
      color: {
        bg: '#ecfbf6',
        bgImage:
          'radial-gradient(62% 48% at 15% 12%, rgba(52, 211, 153, 0.48) 0, transparent 56%), linear-gradient(125deg, #d1fae5 0%, #cffafe 46%, #ede9fe 100%)',
        bgSize: 'auto',
        text: '#062520',
        onTint: '#062520',
        textMuted: '#2b5851',
        divider,
        scrim,
        accent: accent('#047857'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#047857'),
        ...status.light,
        palette: [...palettes.light],
      },
      effect: { glow: accentGlow('#047857', 45) },
      surface: {
        raised: {
          bg: 'rgba(244, 255, 251, 0.84)',
          bgSolid: '#f6fffc',
          border: 'rgba(16, 185, 129, 0.36)',
          shadow: '0 10px 22px -8px rgba(4, 120, 87, 0.26), 0 0 0 1px rgba(139, 92, 246, 0.14)',
          backdrop: 'none',
          highlight:
            'linear-gradient(130deg, rgba(16, 185, 129, 0.18) 0%, rgba(6, 182, 212, 0.12) 48%, rgba(139, 92, 246, 0.18) 100%)',
        },
        inset: {
          bg: 'rgba(232, 252, 246, 0.72)',
          bgSolid: '#eafaf4',
          border: 'rgba(16, 185, 129, 0.32)',
          shadow: 'inset 0 1px 3px rgba(4, 120, 87, 0.12)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(246, 255, 252, 0.88)',
          bgSolid: '#f8fffd',
          border: 'rgba(16, 185, 129, 0.42)',
          shadow: '0 28px 56px -18px rgba(4, 120, 87, 0.34), 0 0 24px -6px rgba(139, 92, 246, 0.22)',
          backdrop: 'blur(18px) saturate(150%)',
          highlight:
            'linear-gradient(130deg, rgba(16, 185, 129, 0.18) 0%, rgba(6, 182, 212, 0.12) 48%, rgba(139, 92, 246, 0.18) 100%)',
        },
      },
    },
    dark: {
      color: {
        bg: '#050d14',
        bgImage:
          'radial-gradient(65% 48% at 14% 12%, rgba(16, 185, 129, 0.42) 0, transparent 54%), radial-gradient(58% 45% at 88% 18%, rgba(124, 58, 237, 0.40) 0, transparent 52%), radial-gradient(62% 48% at 52% 96%, rgba(6, 182, 212, 0.36) 0, transparent 55%)',
        bgSize: 'auto',
        text: '#e6fff7',
        onTint: '#e6fff7',
        textMuted: '#8ebfb4',
        divider,
        scrim,
        accent: accent('#34d399'),
        accentContrast: accentContrast('#032219'),
        accentBorder: 'transparent',
        focusRing: accent('#6ee7b7'),
        ...status.dark,
        palette: [...palettes.dark],
      },
      effect: { glow: accentGlow('#34d399', 65) },
      surface: {
        raised: {
          bg: 'rgba(8, 24, 34, 0.78)',
          bgSolid: '#0c1e2a',
          border: 'rgba(52, 211, 153, 0.34)',
          shadow: '0 10px 22px -8px rgba(0, 0, 0, 0.65), 0 0 18px -6px rgba(16, 185, 129, 0.34)',
          backdrop: 'none',
          highlight:
            'linear-gradient(130deg, rgba(16, 185, 129, 0.20) 0%, rgba(6, 182, 212, 0.12) 48%, rgba(139, 92, 246, 0.22) 100%)',
        },
        inset: {
          bg: 'rgba(4, 14, 22, 0.62)',
          bgSolid: '#081520',
          border: 'rgba(52, 211, 153, 0.24)',
          shadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.5)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(8, 24, 34, 0.84)',
          bgSolid: '#0d202d',
          border: 'rgba(52, 211, 153, 0.40)',
          shadow: '0 28px 56px -18px rgba(0, 0, 0, 0.75), 0 0 28px -8px rgba(16, 185, 129, 0.40)',
          backdrop: 'blur(18px) saturate(160%)',
          highlight:
            'linear-gradient(130deg, rgba(16, 185, 129, 0.20) 0%, rgba(6, 182, 212, 0.12) 48%, rgba(139, 92, 246, 0.22) 100%)',
        },
      },
    },
  },
});
