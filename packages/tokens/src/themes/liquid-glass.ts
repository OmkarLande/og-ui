import { defineTheme } from '../contract.js';
import { accent, accentContrast, fonts, noGlow, palettes, status, divider, scrim, darkPage, lightPage, mix } from '../shared.js';

const light = lightPage('#d4e4f7');
const dark = darkPage('#151e2e');

/**
 * Liquid glass: ultra-clear crystal water lens over cool sapphire/aqua waves,
 * with a bright meniscus rim, diagonal specular reflection, pill controls and springy motion.
 */
export default defineTheme({
  name: 'liquid-glass',
  label: 'Liquid glass',
  description: 'Ultra-clear optical crystal glass with bright specular sheen, pill controls and springy motion.',
  feel: {
    radius: { sm: '12px', md: '18px', lg: '28px', full: '9999px', control: '9999px' },
    borderWidth: '1.5px',
    fontFamily: fonts.apple,
    fontFamilyDisplay: fonts.apple,
    fontFamilyMono: fonts.mono,
    tintStrength: '14%',
    fontWeightStrong: '600',
    pressTransform: 'scale(0.95)',
    hoverTransform: 'scale(1.02)',
    duration: '280ms',
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  modes: {
    light: {
      color: {
        bg: light,
        bgImage:
          'radial-gradient(58% 48% at 86% 16%, #60a5fa 0, transparent 54%), radial-gradient(62% 52% at 70% 90%, #22d3ee 0, transparent 54%), linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(96, 165, 250, 0.11) 48%, rgba(255, 255, 255, 0.2) 100%)',
        bgSize: 'auto',
        text: '#070d19',
        onTint: '#070d19',
        textMuted: '#33445e',
        divider,
        scrim,
        accent: accent('#0071e3'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#0071e3'),
        ...status.light,
        palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: 'rgba(255, 255, 255, 0.26)',
          bgSolid: mix(light, 40, '#ffffff'),
          border: 'rgba(255, 255, 255, 0.88)',
          shadow: 'inset 0 2px 3px rgba(255, 255, 255, 0.98), 0 10px 22px -8px rgba(10, 32, 68, 0.24)',
          backdrop: 'none',
          highlight:
            'linear-gradient(132deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.36) 22%, rgba(255, 255, 255, 0) 48%, rgba(255, 255, 255, 0) 68%, rgba(224, 242, 254, 0.56) 100%)',
        },
        inset: {
          bg: 'rgba(255, 255, 255, 0.24)',
          bgSolid: mix(light, 60, '#ffffff'),
          border: 'rgba(255, 255, 255, 0.65)',
          shadow: 'inset 0 2px 6px rgba(10, 32, 68, 0.14), inset 0 -1px 0 rgba(255, 255, 255, 0.85)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(242, 249, 255, 0.68)',
          bgSolid: mix(light, 20, '#ffffff'),
          border: 'rgba(255, 255, 255, 0.94)',
          shadow: 'inset 0 2px 3px rgba(255, 255, 255, 0.98), 0 30px 60px -18px rgba(10, 32, 68, 0.34)',
          backdrop: 'blur(28px) saturate(210%)',
          highlight:
            'linear-gradient(132deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.22) 24%, rgba(255, 255, 255, 0) 52%, rgba(224, 242, 254, 0.45) 100%)',
        },
      },
    },
    dark: {
      color: {
        bg: dark,
        bgImage:
          'radial-gradient(55% 45% at 18% 16%, rgba(37, 99, 235, 0.46) 0, transparent 50%), radial-gradient(52% 45% at 86% 24%, rgba(6, 182, 212, 0.38) 0, transparent 48%), radial-gradient(60% 48% at 50% 95%, rgba(59, 130, 246, 0.32) 0, transparent 52%)',
        bgSize: 'auto',
        text: '#f1f7ff',
        onTint: '#f1f7ff',
        textMuted: '#9db4d0',
        divider,
        scrim,
        accent: accent('#38bdf8'),
        accentContrast: accentContrast('#031525'),
        accentBorder: 'transparent',
        focusRing: accent('#7dd3fc'),
        ...status.dark,
        palette: [...palettes.dark],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: 'rgba(190, 224, 255, 0.08)',
          bgSolid: mix(dark, 92, '#bfe0ff'),
          border: 'rgba(196, 228, 255, 0.34)',
          shadow: 'inset 0 1.5px 2px rgba(224, 244, 255, 0.45), 0 10px 22px -8px rgba(0, 0, 0, 0.72)',
          backdrop: 'none',
          highlight:
            'linear-gradient(132deg, rgba(224, 242, 254, 0.28) 0%, rgba(186, 230, 253, 0.08) 24%, rgba(255, 255, 255, 0) 50%, rgba(56, 189, 248, 0.14) 100%)',
        },
        inset: {
          bg: 'rgba(2, 8, 22, 0.38)',
          bgSolid: mix(dark, 85, '#000000'),
          border: 'rgba(186, 230, 253, 0.20)',
          shadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.5), inset 0 -1px 0 rgba(186, 230, 253, 0.16)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: mix(mix(dark, 94, '#bfe0ff'), 64, 'transparent'),
          bgSolid: mix(dark, 91, '#bfe0ff'),
          border: 'rgba(196, 228, 255, 0.36)',
          shadow: 'inset 0 1.5px 2px rgba(224, 244, 255, 0.4), 0 30px 60px -18px rgba(0, 0, 0, 0.8)',
          backdrop: 'blur(28px) saturate(210%)',
          highlight:
            'linear-gradient(132deg, rgba(224, 242, 254, 0.22) 0%, rgba(255, 255, 255, 0) 48%, rgba(56, 189, 248, 0.14) 100%)',
        },
      },
    },
  },
});
