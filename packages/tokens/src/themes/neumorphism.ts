import { defineTheme } from '../contract.js';
import { accent, accentContrast, accentGlow, fonts, noGlow, palettes, status, divider, scrim } from '../shared.js';

/**
 * Neumorphism / Soft UI: everything is carved from one material. Shape comes from a light
 * and a dark shadow, so there are no borders. Contrast is naturally low, so text colours
 * and the focus ring are pushed darker than usual to stay accessible.
 */
const light = { bg: '#eceff4', dark: '#c9ced8', lightEdge: '#ffffff' };
const dark = { bg: '#2a2d34', dark: '#1d1f24', lightEdge: '#373b44' };

export default defineTheme({
  name: 'neumorphism',
  label: 'Neumorphism / Soft UI',
  description: 'Soft extruded shapes carved from one material, pressed in and pushed out.',
  feel: {
    radius: { sm: '10px', md: '16px', lg: '24px', full: '9999px', control: '16px' },
    borderWidth: '1px',
    fontFamily: fonts.sans,
    fontFamilyDisplay: fonts.sans,
    fontFamilyMono: fonts.mono,
    tintStrength: '10%',
    fontWeightStrong: '600',
    pressTransform: 'none',
    hoverTransform: 'none',
    duration: '180ms',
    easing: 'ease',
  },
  modes: {
    light: {
      color: {
        bg: light.bg,
        bgImage: 'none',
        bgSize: 'auto',
        text: '#1f2633',
        onTint: '#1f2633',
        textMuted: '#59647a',
        divider,
        scrim,
        accent: accent('#4f5dff'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#3b46d9'),
        ...status.light,
        palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: light.bg,
          bgSolid: light.bg,
          border: 'transparent',
          shadow: `6px 6px 12px ${light.dark}, -6px -6px 12px ${light.lightEdge}`,
          backdrop: 'none',
          highlight: 'none',
        },
        inset: {
          bg: light.bg,
          bgSolid: light.bg,
          border: 'transparent',
          shadow: `inset 4px 4px 8px ${light.dark}, inset -4px -4px 8px ${light.lightEdge}`,
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: light.bg,
          bgSolid: light.bg,
          border: 'transparent',
          shadow: `12px 12px 24px ${light.dark}, -12px -12px 24px ${light.lightEdge}`,
          backdrop: 'none',
          highlight: 'none',
        },
      },
    },
    dark: {
      color: {
        bg: dark.bg,
        bgImage: 'none',
        bgSize: 'auto',
        text: '#e8ecf3',
        onTint: '#e8ecf3',
        textMuted: '#a7b0c0',
        divider,
        scrim,
        accent: accent('#7c87ff'),
        accentContrast: accentContrast('#10122a'),
        accentBorder: 'transparent',
        focusRing: accent('#a5adff'),
        ...status.dark,
        palette: [...palettes.dark],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: dark.bg,
          bgSolid: dark.bg,
          border: 'transparent',
          shadow: `6px 6px 12px ${dark.dark}, -6px -6px 12px ${dark.lightEdge}`,
          backdrop: 'none',
          highlight: 'none',
        },
        inset: {
          bg: dark.bg,
          bgSolid: dark.bg,
          border: 'transparent',
          shadow: `inset 4px 4px 8px ${dark.dark}, inset -4px -4px 8px ${dark.lightEdge}`,
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: dark.bg,
          bgSolid: dark.bg,
          border: 'transparent',
          shadow: `12px 12px 24px ${dark.dark}, -12px -12px 24px ${dark.lightEdge}`,
          backdrop: 'none',
          highlight: 'none',
        },
      },
    },
  },
});
