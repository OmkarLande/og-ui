import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, status, divider, scrim, darkPage, lightPage, mix } from '../shared.js';

const light = lightPage('#fffbea');
const dark = darkPage('#1e1e1e');

/**
 * Neubrutalism: thick outlines, hard offset shadows, loud colour. Pressing a control
 * slides it into its shadow (press transform + shadowless inset surface).
 */
export default defineTheme({
  name: 'brutal',
  label: 'Neubrutalism',
  description: 'Thick outlines, hard offset shadows, loud flat colour and zero apologies.',
  feel: {
    radius: { sm: '0px', md: '4px', lg: '6px', full: '9999px', control: '4px' },
    borderWidth: '2px',
    fontFamily: fonts.grotesk,
    fontFamilyDisplay: fonts.grotesk,
    fontFamilyMono: fonts.mono,
    tintStrength: '100%',
    fontWeightStrong: '700',
    pressTransform: 'translate(4px, 4px)',
    hoverTransform: 'translate(-1px, -1px)',
    duration: '100ms',
    easing: 'ease-out',
  },
  modes: {
    light: {
      color: {
        bg: light,
        bgImage:
          'linear-gradient(rgba(10, 10, 10, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(10, 10, 10, 0.07) 1px, transparent 1px)',
        bgSize: '24px 24px',
        text: '#000000',
        onTint: '#0a0a0a',
        textMuted: '#3f3f46',
        divider,
        scrim,
        accent: accent('#ffd23f'),
        accentContrast: accentContrast('#0a0a0a'),
        accentBorder: '#0a0a0a',
        focusRing: '#2563eb',
        ...status.light,
        palette: ['#ff90e8', '#ffd23f', '#90f1ac', '#7ee0ff', '#c4a7ff', '#ff9f43'],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: mix(light, 30, '#ffffff'),
          bgSolid: mix(light, 30, '#ffffff'),
          border: '#0a0a0a',
          shadow: '4px 4px 0 #0a0a0a',
          backdrop: 'none',
          highlight: 'none',
        },
        inset: {
          bg: mix(light, 30, '#ffffff'),
          bgSolid: mix(light, 30, '#ffffff'),
          border: '#0a0a0a',
          shadow: '0 0 0 transparent',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(light, 30, '#ffffff'),
          bgSolid: mix(light, 30, '#ffffff'),
          border: '#0a0a0a',
          shadow: '8px 8px 0 #0a0a0a',
          backdrop: 'none',
          highlight: 'none',
        },
      },
    },
    dark: {
      color: {
        bg: dark,
        bgImage:
          'linear-gradient(rgba(250, 250, 250, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(250, 250, 250, 0.06) 1px, transparent 1px)',
        bgSize: '24px 24px',
        text: '#fafafa',
        onTint: '#0a0a0a',
        textMuted: '#d4d4d8',
        divider,
        scrim,
        accent: accent('#ffd23f'),
        accentContrast: accentContrast('#0a0a0a'),
        accentBorder: '#fafafa',
        focusRing: '#60a5fa',
        ...status.dark,
        palette: ['#ff90e8', '#ffd23f', '#90f1ac', '#7ee0ff', '#c4a7ff', '#ff9f43'],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: mix(dark, 94, '#ffffff'),
          bgSolid: mix(dark, 94, '#ffffff'),
          border: '#fafafa',
          shadow: '4px 4px 0 #fafafa',
          backdrop: 'none',
          highlight: 'none',
        },
        inset: {
          bg: dark,
          bgSolid: dark,
          border: '#fafafa',
          shadow: '0 0 0 transparent',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(dark, 94, '#ffffff'),
          bgSolid: mix(dark, 94, '#ffffff'),
          border: '#fafafa',
          shadow: '8px 8px 0 #fafafa',
          backdrop: 'none',
          highlight: 'none',
        },
      },
    },
  },
});
