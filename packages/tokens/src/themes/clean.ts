import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, palettes, status, divider, scrim, darkPage, lightPage, mix } from '../shared.js';

const light = lightPage('#faf9f6');
const dark = darkPage('#1e1e1e');

/** The default: crisp, quiet SaaS. Hairline borders, tiny shadows. */
export default defineTheme({
  name: 'clean',
  label: 'Clean SaaS',
  description: 'Crisp and quiet: hairline borders, soft shadows, lots of white space.',
  feel: {
    radius: { sm: '6px', md: '8px', lg: '12px', full: '9999px', control: '8px' },
    borderWidth: '1px',
    fontFamily: fonts.sans,
    fontFamilyDisplay: fonts.sans,
    fontFamilyMono: fonts.mono,
    tintStrength: '14%',
    fontWeightStrong: '500',
    pressTransform: 'translateY(1px)',
    hoverTransform: 'none',
    duration: '150ms',
    easing: 'cubic-bezier(0.2, 0, 0, 1)',
  },
  modes: {
    light: {
      color: {
        bg: light,
        bgImage: 'none',
        bgSize: 'auto',
        text: '#0a0a0b',
        onTint: '#0a0a0b',
        textMuted: '#62626d',
        divider,
        scrim,
        accent: accent('#1e1e1e'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#1e1e1e'),
        ...status.light,
        palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: mix(light, 40, '#ffffff'),
          bgSolid: mix(light, 40, '#ffffff'),
          border: mix(light, 90, '#1e1e1e'),
          shadow: '0 1px 2px rgba(10, 10, 11, 0.05)',
          backdrop: 'none',
          highlight: 'none',
        },
        inset: {
          bg: mix(light, 70, '#ffffff'),
          bgSolid: mix(light, 70, '#ffffff'),
          border: mix(light, 84, '#1e1e1e'),
          shadow: 'inset 0 1px 1px rgba(10, 10, 11, 0.04)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(light, 40, '#ffffff'),
          bgSolid: mix(light, 40, '#ffffff'),
          border: mix(light, 90, '#1e1e1e'),
          shadow: '0 12px 32px -12px rgba(10, 10, 11, 0.22), 0 2px 6px rgba(10, 10, 11, 0.06)',
          backdrop: 'none',
          highlight: 'none',
        },
      },
    },
    dark: {
      color: {
        bg: dark,
        bgImage: 'none',
        bgSize: 'auto',
        text: '#fafafa',
        onTint: '#fafafa',
        textMuted: '#a1a1aa',
        divider,
        scrim,
        accent: accent('#fafafa'),
        accentContrast: accentContrast('#0a0a0b'),
        accentBorder: 'transparent',
        focusRing: accent('#fafafa'),
        ...status.dark,
        palette: [...palettes.dark],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: mix(dark, 94, '#ffffff'),
          bgSolid: mix(dark, 94, '#ffffff'),
          border: mix(dark, 88, '#ffffff'),
          shadow: '0 1px 2px rgba(0, 0, 0, 0.5)',
          backdrop: 'none',
          highlight: 'none',
        },
        inset: {
          bg: mix(dark, 88, '#000000'),
          bgSolid: mix(dark, 88, '#000000'),
          border: mix(dark, 80, '#ffffff'),
          shadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.4)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(dark, 92, '#ffffff'),
          bgSolid: mix(dark, 92, '#ffffff'),
          border: mix(dark, 80, '#ffffff'),
          shadow: '0 24px 48px -16px rgba(0, 0, 0, 0.75)',
          backdrop: 'none',
          highlight: 'none',
        },
      },
    },
  },
});
