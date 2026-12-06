import { defineTheme } from '../contract.js';
import { accent, accentContrast, accentGlow, fonts, noGlow, palettes, status, divider, scrim } from '../shared.js';

/** Claymorphism: puffy, rounded, toy-like shapes with an inner sheen and a soft drop shadow. */
export default defineTheme({
  name: 'clay',
  label: 'Claymorphism',
  description: 'Puffy, rounded, toy-like shapes with a soft inner sheen and playful bounce.',
  feel: {
    radius: { sm: '14px', md: '22px', lg: '32px', full: '9999px', control: '22px' },
    borderWidth: '0px',
    fontFamily: fonts.rounded,
    fontFamilyDisplay: fonts.rounded,
    fontFamilyMono: fonts.mono,
    tintStrength: '30%',
    fontWeightStrong: '700',
    pressTransform: 'scale(0.96)',
    hoverTransform: 'translateY(-2px)',
    duration: '220ms',
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  modes: {
    light: {
      color: {
        bg: '#f3eefc',
        bgImage: 'none',
        bgSize: 'auto',
        text: '#2e2450',
        onTint: '#2e2450',
        textMuted: '#6c6290',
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
          bg: 'color-mix(in oklab, var(--og-accent, #7c3aed) 9%, #ffffff)',
          bgSolid: 'color-mix(in oklab, var(--og-accent, #7c3aed) 9%, #ffffff)',
          border: 'transparent',
          shadow: 'inset -6px -6px 12px rgba(124, 58, 237, 0.12), 0 12px 24px -8px rgba(76, 45, 150, 0.28)',
          backdrop: 'none',
          highlight:
            'radial-gradient(80% 60% at 30% 12%, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0) 60%)',
        },
        inset: {
          bg: '#ece5fa',
          bgSolid: '#ece5fa',
          border: 'transparent',
          shadow: 'inset 4px 4px 10px rgba(76, 45, 150, 0.16)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'color-mix(in oklab, var(--og-accent, #7c3aed) 9%, #ffffff)',
          bgSolid: 'color-mix(in oklab, var(--og-accent, #7c3aed) 9%, #ffffff)',
          border: 'transparent',
          shadow: 'inset -8px -8px 16px rgba(124, 58, 237, 0.12), 0 24px 48px -12px rgba(76, 45, 150, 0.35)',
          backdrop: 'none',
          highlight:
            'radial-gradient(80% 50% at 30% 8%, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0) 60%)',
        },
      },
    },
    dark: {
      color: {
        bg: '#1e1a2e',
        bgImage: 'none',
        bgSize: 'auto',
        text: '#efeaff',
        onTint: '#efeaff',
        textMuted: '#aba3cb',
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
          bg: 'color-mix(in oklab, var(--og-accent, #a78bfa) 14%, #29233d)',
          bgSolid: 'color-mix(in oklab, var(--og-accent, #a78bfa) 14%, #29233d)',
          border: 'transparent',
          shadow: 'inset -6px -6px 12px rgba(0, 0, 0, 0.25), 0 12px 24px -8px rgba(0, 0, 0, 0.55)',
          backdrop: 'none',
          highlight:
            'radial-gradient(80% 60% at 30% 12%, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0) 60%)',
        },
        inset: {
          bg: '#241f37',
          bgSolid: '#241f37',
          border: 'transparent',
          shadow: 'inset 4px 4px 10px rgba(0, 0, 0, 0.35)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'color-mix(in oklab, var(--og-accent, #a78bfa) 14%, #29233d)',
          bgSolid: 'color-mix(in oklab, var(--og-accent, #a78bfa) 14%, #29233d)',
          border: 'transparent',
          shadow: 'inset -8px -8px 16px rgba(0, 0, 0, 0.25), 0 24px 48px -12px rgba(0, 0, 0, 0.6)',
          backdrop: 'none',
          highlight:
            'radial-gradient(80% 50% at 30% 8%, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0) 60%)',
        },
      },
    },
  },
});
