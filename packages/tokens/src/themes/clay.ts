import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, palettes, status, divider, scrim, darkPage, lightPage, mix } from '../shared.js';

const light = lightPage('#e7e0f7');
const dark = darkPage('#1e1a30');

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
          'radial-gradient(60% 50% at 15% 12%, rgba(255, 255, 255, 0.7) 0, transparent 55%), radial-gradient(55% 45% at 88% 88%, rgba(167, 139, 250, 0.35) 0, transparent 55%)',
        bgSize: 'auto',
        text: '#231942',
        onTint: '#231942',
        textMuted: '#514476',
        divider,
        scrim,
        accent: accent('#7c3aed'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#6d28d9'),
        ...status.light,
        palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: mix(accent('#7c3aed'), 14, mix(light, 15, '#ffffff')),
          bgSolid: mix(accent('#7c3aed'), 14, mix(light, 15, '#ffffff')),
          border: 'transparent',
          shadow: '0 12px 22px -6px rgba(72, 35, 150, 0.30), inset -6px -8px 14px rgba(82, 42, 168, 0.26)',
          backdrop: 'none',
          highlight:
            'radial-gradient(95% 65% at 22% 8%, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.34) 38%, rgba(82, 42, 168, 0.06) 100%)',
        },
        inset: {
          bg: mix(light, 95, '#7c3aed'),
          bgSolid: mix(light, 95, '#7c3aed'),
          border: 'transparent',
          shadow: 'inset 5px 5px 10px rgba(72, 35, 150, 0.24), inset -4px -4px 8px rgba(255, 255, 255, 0.78)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(accent('#7c3aed'), 13, mix(light, 15, '#ffffff')),
          bgSolid: mix(accent('#7c3aed'), 13, mix(light, 15, '#ffffff')),
          border: 'transparent',
          shadow: '0 24px 48px -10px rgba(62, 28, 138, 0.38), inset -8px -10px 18px rgba(82, 42, 168, 0.28)',
          backdrop: 'none',
          highlight:
            'radial-gradient(95% 65% at 22% 8%, rgba(255, 255, 255, 0.94) 0%, rgba(255, 255, 255, 0.34) 38%, rgba(82, 42, 168, 0.06) 100%)',
        },
      },
    },
    dark: {
      color: {
        bg: dark,
        bgImage:
          'radial-gradient(55% 45% at 18% 14%, rgba(139, 92, 246, 0.2) 0, transparent 55%), radial-gradient(50% 45% at 86% 86%, rgba(99, 102, 241, 0.14) 0, transparent 55%)',
        bgSize: 'auto',
        text: '#f3efff',
        onTint: '#f3efff',
        textMuted: '#b5add6',
        divider,
        scrim,
        accent: accent('#a78bfa'),
        accentContrast: accentContrast('#1b1033'),
        accentBorder: 'transparent',
        focusRing: accent('#c4b5fd'),
        ...status.dark,
        palette: [...palettes.dark],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: mix(accent('#a78bfa'), 18, mix(dark, 95, '#c4b5fd')),
          bgSolid: mix(accent('#a78bfa'), 18, mix(dark, 95, '#c4b5fd')),
          border: 'transparent',
          shadow: '0 12px 24px -6px rgba(4, 2, 14, 0.68), inset -6px -8px 14px rgba(6, 3, 18, 0.56)',
          backdrop: 'none',
          highlight:
            'radial-gradient(95% 65% at 22% 8%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.06) 38%, rgba(0, 0, 0, 0.16) 100%)',
        },
        inset: {
          bg: mix(dark, 88, '#000000'),
          bgSolid: mix(dark, 88, '#000000'),
          border: 'transparent',
          shadow: 'inset 5px 5px 12px rgba(5, 2, 16, 0.62), inset -4px -4px 10px rgba(196, 181, 253, 0.15)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(accent('#a78bfa'), 18, mix(dark, 95, '#c4b5fd')),
          bgSolid: mix(accent('#a78bfa'), 18, mix(dark, 95, '#c4b5fd')),
          border: 'transparent',
          shadow: '0 26px 52px -10px rgba(3, 1, 12, 0.8), inset -8px -10px 18px rgba(6, 3, 18, 0.6)',
          backdrop: 'none',
          highlight:
            'radial-gradient(95% 65% at 22% 8%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.06) 38%, rgba(0, 0, 0, 0.16) 100%)',
        },
      },
    },
  },
});
