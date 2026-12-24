import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, palettes, status, divider, scrim, darkPage, lightPage, mix } from '../shared.js';

/**
 * Neumorphism / Soft UI: everything is carved from one material. Shape comes from a light
 * and a dark shadow, so there are no borders. Contrast is naturally low, so text colours
 * and the focus ring are pushed darker than usual to stay accessible.
 */
const lightBg = lightPage('#eceff4');
const darkBg = darkPage('#2a2d34');
const light = { bg: lightBg, dark: mix(lightBg, 82, '#3b4a66'), lightEdge: '#ffffff' };
const dark = { bg: darkBg, dark: mix(darkBg, 80, '#000000'), lightEdge: mix(darkBg, 94, '#ffffff') };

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
        accent: accent('#2463c9'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#1d4fa3'),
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
        accent: accent('#7fb0ff'),
        accentContrast: accentContrast('#0b1a33'),
        accentBorder: 'transparent',
        focusRing: accent('#b3d0ff'),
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
