import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, palettes, status, divider, scrim, darkPage, lightPage, mix } from '../shared.js';

const light = lightPage('#fbdccf');
const dark = darkPage('#2a1d19');

/** Claymorphism: puffy, rounded, toy-like polymer clay shapes with an inner bevel, soft outer lift, and glossy sheen. */
export default defineTheme({
  name: 'clay',
  label: 'Claymorphism',
  description: 'Puffy, rounded, toy-like shapes with a soft inner sheen and playful bounce.',
  feel: {
    radius: { sm: '12px', md: '18px', lg: '26px', full: '9999px', control: '18px' },
    borderWidth: '0px',
    fontFamily: fonts.rounded,
    fontFamilyDisplay: fonts.rounded,
    fontFamilyMono: fonts.mono,
    tintStrength: '28%',
    fontWeightStrong: '700',
    pressTransform: 'scale(0.95)',
    hoverTransform: 'translateY(-2px)',
    duration: '220ms',
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  modes: {
    light: {
      color: {
        bg: light,
        bgImage:
          'radial-gradient(60% 50% at 15% 12%, rgba(255, 255, 255, 0.7) 0, transparent 55%), radial-gradient(55% 45% at 88% 88%, rgba(255, 183, 94, 0.42) 0, transparent 55%)',
        bgSize: 'auto',
        text: '#3b1810',
        onTint: '#3b1810',
        textMuted: '#7a4334',
        divider,
        scrim,
        accent: accent('#c2410c'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#9a3412'),
        ...status.light,
        // Yellower than the shared one, which looks like the coral accent.
        warning: '#a66f00',
        palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: mix(accent('#c2410c'), 14, mix(light, 15, '#ffffff')),
          bgSolid: mix(accent('#c2410c'), 14, mix(light, 15, '#ffffff')),
          border: 'transparent',
          shadow: '0 12px 22px -6px rgba(146, 58, 24, 0.30), inset -6px -8px 14px rgba(166, 70, 30, 0.26)',
          backdrop: 'none',
          highlight:
            'radial-gradient(95% 65% at 22% 8%, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.34) 38%, rgba(166, 70, 30, 0.06) 100%)',
        },
        inset: {
          bg: mix(light, 95, '#c2410c'),
          bgSolid: mix(light, 95, '#c2410c'),
          border: 'transparent',
          shadow: 'inset 5px 5px 10px rgba(146, 58, 24, 0.24), inset -4px -4px 8px rgba(255, 255, 255, 0.78)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(accent('#c2410c'), 13, mix(light, 15, '#ffffff')),
          bgSolid: mix(accent('#c2410c'), 13, mix(light, 15, '#ffffff')),
          border: 'transparent',
          shadow: '0 24px 48px -10px rgba(120, 46, 18, 0.38), inset -8px -10px 18px rgba(166, 70, 30, 0.28)',
          backdrop: 'none',
          highlight:
            'radial-gradient(95% 65% at 22% 8%, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.34) 38%, rgba(166, 70, 30, 0.06) 100%)',
        },
      },
    },
    dark: {
      color: {
        bg: dark,
        bgImage:
          'radial-gradient(55% 45% at 18% 14%, rgba(251, 146, 96, 0.2) 0, transparent 55%), radial-gradient(50% 45% at 86% 86%, rgba(250, 190, 88, 0.12) 0, transparent 55%)',
        bgSize: 'auto',
        text: '#fff1ea',
        onTint: '#fff1ea',
        textMuted: '#dab4a6',
        divider,
        scrim,
        accent: accent('#ff9e73'),
        accentContrast: accentContrast('#2f1206'),
        accentBorder: 'transparent',
        focusRing: accent('#ffc9b0'),
        ...status.dark,
        warning: '#facc15',
        palette: [...palettes.dark],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: mix(accent('#ff9e73'), 18, mix(dark, 95, '#ffc9b0')),
          bgSolid: mix(accent('#ff9e73'), 18, mix(dark, 95, '#ffc9b0')),
          border: 'transparent',
          shadow: '0 12px 24px -6px rgba(14, 5, 2, 0.68), inset -6px -8px 14px rgba(18, 7, 3, 0.56)',
          backdrop: 'none',
          highlight:
            'radial-gradient(95% 65% at 22% 8%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.06) 38%, rgba(0, 0, 0, 0.16) 100%)',
        },
        inset: {
          bg: mix(dark, 88, '#000000'),
          bgSolid: mix(dark, 88, '#000000'),
          border: 'transparent',
          shadow: 'inset 5px 5px 12px rgba(16, 6, 2, 0.62), inset -4px -4px 10px rgba(255, 201, 176, 0.15)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(accent('#ff9e73'), 13, mix(dark, 95, '#ffc9b0')),
          bgSolid: mix(accent('#ff9e73'), 13, mix(dark, 95, '#ffc9b0')),
          border: 'transparent',
          shadow: '0 26px 52px -10px rgba(12, 4, 1, 0.8), inset -8px -10px 18px rgba(18, 7, 3, 0.6)',
          backdrop: 'none',
          highlight:
            'radial-gradient(95% 65% at 22% 8%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.06) 38%, rgba(0, 0, 0, 0.16) 100%)',
        },
      },
    },
  },
});
