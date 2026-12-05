import { defineTheme } from '../contract.js';
import { accent, accentContrast, accentGlow, fonts, noGlow, palettes, status } from '../shared.js';

/**
 * Liquid glass: thicker, wetter glass with a specular edge and springy motion.
 * The specular highlight lives in the effect slot; only overlays pay for real blur.
 */
export default defineTheme({
  name: 'liquid-glass',
  label: 'Liquid glass',
  description: 'Thick, glossy glass with specular edges and springy, fluid motion.',
  feel: {
    radius: { sm: '12px', md: '18px', lg: '28px', full: '9999px', control: '9999px' },
    borderWidth: '1px',
    fontFamily: fonts.apple,
    fontFamilyDisplay: fonts.apple,
    fontFamilyMono: fonts.mono,
    tintStrength: '14%',
    fontWeightStrong: '600',
    pressTransform: 'scale(0.96)',
    hoverTransform: 'scale(1.02)',
    duration: '280ms',
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  modes: {
    light: {
      color: {
        bg: '#dfe6ee',
        bgImage:
          'radial-gradient(at 12% 18%, #fde68a 0, transparent 40%), radial-gradient(at 88% 22%, #fca5a5 0, transparent 40%), radial-gradient(at 30% 90%, #a5b4fc 0, transparent 45%), radial-gradient(at 85% 85%, #67e8f9 0, transparent 40%)',
        bgSize: 'auto',
        text: '#0b0f17',
        onTint: '#0b0f17',
        textMuted: '#4a5466',
        border: 'rgba(255, 255, 255, 0.6)',
        accent: accent('#0a84ff'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#0a84ff'),
        ...status.light,
        palette: [...palettes.light],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: 'rgba(255, 255, 255, 0.2)',
          bgSolid: '#f5f7fa',
          border: 'rgba(255, 255, 255, 0.65)',
          shadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 20px -6px rgba(0, 0, 0, 0.25)',
          backdrop: 'none',
          highlight:
            'radial-gradient(120% 80% at 30% 0%, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0) 50%)',
        },
        inset: {
          bg: 'rgba(255, 255, 255, 0.2)',
          bgSolid: '#eef2f6',
          border: 'rgba(255, 255, 255, 0.45)',
          shadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.12)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(255, 255, 255, 0.32)',
          bgSolid: '#ffffff',
          border: 'rgba(255, 255, 255, 0.75)',
          shadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 30px 60px -20px rgba(0, 0, 0, 0.35)',
          backdrop: 'blur(24px) saturate(180%)',
          highlight:
            'radial-gradient(120% 70% at 30% 0%, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0) 50%)',
        },
      },
    },
    dark: {
      color: {
        bg: '#05070d',
        bgImage:
          'radial-gradient(at 15% 20%, #7c3aed 0, transparent 40%), radial-gradient(at 85% 30%, #db2777 0, transparent 40%), radial-gradient(at 50% 95%, #0891b2 0, transparent 45%)',
        bgSize: 'auto',
        text: '#f8fafc',
        onTint: '#f8fafc',
        textMuted: '#a5b0c2',
        border: 'rgba(255, 255, 255, 0.18)',
        accent: accent('#0a84ff'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#64d2ff'),
        ...status.dark,
        palette: [...palettes.dark],
      },
      effect: { glow: noGlow },
      surface: {
        raised: {
          bg: 'rgba(255, 255, 255, 0.07)',
          bgSolid: '#1c2230',
          border: 'rgba(255, 255, 255, 0.22)',
          shadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 8px 24px -8px rgba(0, 0, 0, 0.6)',
          backdrop: 'none',
          highlight:
            'radial-gradient(120% 80% at 30% 0%, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0) 50%)',
        },
        inset: {
          bg: 'rgba(0, 0, 0, 0.25)',
          bgSolid: '#121722',
          border: 'rgba(255, 255, 255, 0.12)',
          shadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.4)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(30, 36, 52, 0.42)',
          bgSolid: '#1a1f2c',
          border: 'rgba(255, 255, 255, 0.22)',
          shadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 30px 60px -20px rgba(0, 0, 0, 0.7)',
          backdrop: 'blur(24px) saturate(180%)',
          highlight:
            'radial-gradient(120% 70% at 30% 0%, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0) 50%)',
        },
      },
    },
  },
});
