import { defineTheme } from '../contract.js';
import { accent, accentContrast, accentGlow, fonts, noGlow, palettes, status } from '../shared.js';

/**
 * Glassmorphism 2.0. Performance rule: only overlays blur. Raised and inset surfaces
 * fake frosted glass with translucency plus a highlight, so a page with hundreds of
 * cards and buttons stays smooth.
 */
export default defineTheme({
  name: 'glass',
  label: 'Glassmorphism 2.0',
  description: 'Frosted translucent panels over colour, with light edges and layered depth.',
  feel: {
    radius: { sm: '10px', md: '14px', lg: '24px', full: '9999px', control: '14px' },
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
        bg: '#f3eee9',
        bgImage:
          'radial-gradient(at 15% 10%, #fdba74 0, transparent 45%), radial-gradient(at 85% 12%, #f9a8d4 0, transparent 40%), radial-gradient(at 65% 92%, #6ee7b7 0, transparent 45%), radial-gradient(at 8% 88%, #a5b4fc 0, transparent 40%)',
        bgSize: 'auto',
        text: '#0f172a',
        onTint: '#0f172a',
        textMuted: '#475569',
        border: 'rgba(255, 255, 255, 0.55)',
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
          bg: 'rgba(255, 255, 255, 0.45)',
          bgSolid: '#f8fafc',
          border: 'rgba(255, 255, 255, 0.75)',
          shadow: '0 8px 24px -8px rgba(15, 23, 42, 0.18)',
          backdrop: 'none',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0) 55%)',
        },
        inset: {
          bg: 'rgba(255, 255, 255, 0.35)',
          bgSolid: '#f1f5f9',
          border: 'rgba(255, 255, 255, 0.6)',
          shadow: 'inset 0 1px 2px rgba(15, 23, 42, 0.1)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(255, 255, 255, 0.55)',
          bgSolid: '#ffffff',
          border: 'rgba(255, 255, 255, 0.85)',
          shadow: '0 24px 48px -16px rgba(15, 23, 42, 0.3)',
          backdrop: 'blur(20px) saturate(160%)',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0) 40%)',
        },
      },
    },
    dark: {
      color: {
        bg: '#0b1020',
        bgImage:
          'radial-gradient(at 18% 12%, #4338ca 0, transparent 45%), radial-gradient(at 85% 8%, #be185d 0, transparent 40%), radial-gradient(at 70% 92%, #0e7490 0, transparent 45%)',
        bgSize: 'auto',
        text: '#e2e8f0',
        onTint: '#e2e8f0',
        textMuted: '#94a3b8',
        border: 'rgba(255, 255, 255, 0.14)',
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
          bg: 'rgba(255, 255, 255, 0.08)',
          bgSolid: '#1e2538',
          border: 'rgba(255, 255, 255, 0.16)',
          shadow: '0 8px 24px -8px rgba(0, 0, 0, 0.5)',
          backdrop: 'none',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0) 55%)',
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
          bg: 'rgba(20, 26, 45, 0.55)',
          bgSolid: '#1a2136',
          border: 'rgba(255, 255, 255, 0.18)',
          shadow: '0 24px 48px -16px rgba(0, 0, 0, 0.6)',
          backdrop: 'blur(20px) saturate(160%)',
          highlight: 'linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0) 40%)',
        },
      },
    },
  },
});
