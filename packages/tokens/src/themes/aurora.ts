import { defineTheme } from '../contract.js';
import { accent, accentContrast, accentGlow, fonts, noGlow, palettes, status } from '../shared.js';

/** Aurora / mesh gradient: luminous colour fields behind soft, tinted milky panels. */
export default defineTheme({
  name: 'aurora',
  label: 'Aurora / mesh gradient',
  description: 'Luminous mesh-gradient colour fields behind soft, tinted milky panels.',
  feel: {
    radius: { sm: '10px', md: '14px', lg: '22px', full: '9999px', control: '14px' },
    borderWidth: '1px',
    fontFamily: fonts.sans,
    fontFamilyDisplay: fonts.sans,
    fontFamilyMono: fonts.mono,
    tintStrength: '14%',
    fontWeightStrong: '600',
    pressTransform: 'scale(0.98)',
    // A 1px lift is barely visible but makes Chrome promote and re-raster each hovered
    // button with its glow and 30px shadow: ~16 ms per hover at 2x CPU, ~10 ms without.
    hoverTransform: 'none',
    duration: '200ms',
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  },
  modes: {
    light: {
      color: {
        bg: '#f7f5ff',
        bgImage:
          'radial-gradient(at 10% 10%, #c4b5fd 0, transparent 50%), radial-gradient(at 90% 20%, #93c5fd 0, transparent 45%), radial-gradient(at 50% 100%, #fbcfe8 0, transparent 55%)',
        bgSize: 'auto',
        text: '#1e1b4b',
        onTint: '#1e1b4b',
        textMuted: '#55527a',
        border: 'rgba(99, 102, 241, 0.18)',
        accent: accent('#7c3aed'),
        accentContrast: accentContrast('#ffffff'),
        accentBorder: 'transparent',
        focusRing: accent('#6d28d9'),
        ...status.light,
        palette: [...palettes.light],
      },
      effect: { glow: accentGlow('#7c3aed', 30) },
      surface: {
        raised: {
          bg: 'rgba(255, 255, 255, 0.7)',
          bgSolid: '#ffffff',
          border: 'rgba(255, 255, 255, 0.9)',
          shadow: '0 10px 30px -12px rgba(76, 29, 149, 0.25)',
          backdrop: 'none',
          highlight:
            'linear-gradient(135deg, rgba(196, 181, 253, 0.25), rgba(147, 197, 253, 0.15) 50%, rgba(251, 207, 232, 0.2))',
        },
        inset: {
          bg: 'rgba(255, 255, 255, 0.55)',
          bgSolid: '#faf9ff',
          border: 'rgba(124, 58, 237, 0.2)',
          shadow: 'inset 0 1px 2px rgba(76, 29, 149, 0.08)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(255, 255, 255, 0.75)',
          bgSolid: '#ffffff',
          border: 'rgba(255, 255, 255, 0.9)',
          shadow: '0 30px 60px -20px rgba(76, 29, 149, 0.35)',
          backdrop: 'blur(16px)',
          highlight:
            'linear-gradient(135deg, rgba(196, 181, 253, 0.25), rgba(147, 197, 253, 0.15) 50%, rgba(251, 207, 232, 0.2))',
        },
      },
    },
    dark: {
      color: {
        bg: '#0c0a1f',
        bgImage:
          'radial-gradient(at 10% 10%, #5b21b6 0, transparent 50%), radial-gradient(at 90% 20%, #1d4ed8 0, transparent 45%), radial-gradient(at 50% 100%, #9d174d 0, transparent 55%)',
        bgSize: 'auto',
        text: '#ede9fe',
        onTint: '#ede9fe',
        textMuted: '#a9a5cc',
        border: 'rgba(167, 139, 250, 0.2)',
        accent: accent('#a78bfa'),
        accentContrast: accentContrast('#1a1033'),
        accentBorder: 'transparent',
        focusRing: accent('#c4b5fd'),
        ...status.dark,
        palette: [...palettes.dark],
      },
      effect: { glow: accentGlow('#a78bfa') },
      surface: {
        raised: {
          bg: 'rgba(20, 16, 45, 0.6)',
          bgSolid: '#1b1738',
          border: 'rgba(167, 139, 250, 0.22)',
          shadow: '0 10px 30px -12px rgba(0, 0, 0, 0.6)',
          backdrop: 'none',
          highlight:
            'linear-gradient(135deg, rgba(139, 92, 246, 0.18), rgba(59, 130, 246, 0.1) 50%, rgba(236, 72, 153, 0.14))',
        },
        inset: {
          bg: 'rgba(0, 0, 0, 0.25)',
          bgSolid: '#130f2b',
          border: 'rgba(167, 139, 250, 0.18)',
          shadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.4)',
          backdrop: 'none',
          highlight: 'none',
        },
        overlay: {
          bg: 'rgba(24, 20, 52, 0.7)',
          bgSolid: '#1b1738',
          border: 'rgba(167, 139, 250, 0.24)',
          shadow: '0 30px 60px -20px rgba(0, 0, 0, 0.7)',
          backdrop: 'blur(16px)',
          highlight:
            'linear-gradient(135deg, rgba(139, 92, 246, 0.18), rgba(59, 130, 246, 0.1) 50%, rgba(236, 72, 153, 0.14))',
        },
      },
    },
  },
});
