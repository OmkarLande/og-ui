/**
 * The OG UI theme contract.
 *
 * Components never read raw colours or shadows. They read semantic roles from this
 * contract ("a raised surface", "the accent", "the press effect"), and every theme
 * fills the contract in. Swapping themes therefore never touches component code.
 *
 * Adding a field here is a breaking change for theme authors (TypeScript will flag every
 * theme that misses it), which is exactly the point: the contract is the API.
 */

/** Any valid CSS value for the property it is used in. */
export type Css = string;

/** Colour roles. Values can use `var(--og-accent)` so users can re-tint any theme. */
export interface ColorTokens {
  /** Page background colour. */
  bg: Css;
  /** Optional page background image (gradients for glass / aurora, graph paper for brutal). 'none' if flat. */
  bgImage: Css;
  /** background-size for bgImage. 'auto' for gradients, e.g. '24px 24px' for a repeating grid. */
  bgSize: Css;
  /** Main text. */
  text: Css;
  /** Text on palette-tinted cards. Usually the same as `text`; ink for full-colour tints. */
  onTint: Css;
  /** Secondary text, hints, placeholders. */
  textMuted: Css;
  /** Hairline borders and dividers. */
  border: Css;
  /** Brand / primary action colour. */
  accent: Css;
  /** Text and icons placed on the accent colour. */
  accentContrast: Css;
  /** Border around accent-filled controls. 'transparent' for most themes, ink for brutalism. */
  accentBorder: Css;
  /** Keyboard focus ring. Must have 3:1 contrast against bg. */
  focusRing: Css;
  success: Css;
  warning: Css;
  danger: Css;
  /**
   * Six categorical colours for tags, avatars, chart series and tinted cards
   * (brutalism gives every card its own colour). Must read on `bg`.
   */
  palette: [Css, Css, Css, Css, Css, Css];
}

/** Extra effects a theme may use. */
export interface EffectTokens {
  /**
   * Glow around accent controls (aurora and neon looks). A box-shadow value;
   * use '0 0 0 transparent' for none so it can be layered with other shadows.
   */
  glow: Css;
}

/**
 * A surface recipe: how one "material" looks in this theme.
 * Neumorphism, glass, clay and brutalism differ mostly here.
 */
export interface SurfaceTokens {
  /** Fill. May be translucent for glass themes. */
  bg: Css;
  /**
   * Opaque fallback used when the user asks for reduced transparency.
   * Must look acceptable on `color.bg`.
   */
  bgSolid: Css;
  /** Border colour (width comes from `feel.borderWidth`). Use 'transparent' for none. */
  border: Css;
  /** box-shadow. Keep to two layers at most: shadows are the main paint cost. */
  shadow: Css;
  /**
   * backdrop-filter. Expensive: only `overlay` should normally blur.
   * Small repeated elements (buttons, inputs) should use 'none' and fake it with a translucent bg.
   */
  backdrop: Css;
  /**
   * Effect slot: painted on a ::before layer above the fill and below the content.
   * Used for glass highlights, clay sheen, liquid-glass specular edges, textures. 'none' if unused.
   */
  highlight: Css;
}

export interface SurfaceSet {
  /** Cards, buttons, anything sitting above the page. */
  raised: SurfaceTokens;
  /** Inputs, wells, pressed states, tracks. */
  inset: SurfaceTokens;
  /** Dialogs, popovers, menus, toasts: things floating over content. */
  overlay: SurfaceTokens;
}

/** Everything that changes between light and dark. */
export interface ModeTokens {
  color: ColorTokens;
  surface: SurfaceSet;
  effect: EffectTokens;
}

/** Shape and motion: shared by both modes of a theme. */
export interface FeelTokens {
  /** `control` is used by buttons and inputs: 'md' look for most themes, pill for liquid glass. */
  radius: { sm: Css; md: Css; lg: Css; full: Css; control: Css };
  borderWidth: Css;
  fontFamily: Css;
  /** Heading / display font. */
  fontFamilyDisplay: Css;
  /** Code, labels, numbers. */
  fontFamilyMono: Css;
  /**
   * How strongly palette tints fill a card (`og-card--tint-1..6`), e.g. '14%'.
   * '100%' paints the whole card in the palette colour, as brutalism does.
   */
  tintStrength: Css;
  /** Font weight for buttons, labels, badges. */
  fontWeightStrong: Css;
  /** transform applied while a control is pressed, e.g. 'translateY(1px)' or 'scale(0.97)'. */
  pressTransform: Css;
  /** transform applied on hover for raised controls. 'none' to disable. */
  hoverTransform: Css;
  /** Base transition duration. */
  duration: Css;
  /** Easing curve (springy themes can overshoot). */
  easing: Css;
}

export type ModeName = 'light' | 'dark';

export interface Theme {
  /** Machine name, used in `data-og-theme="<name>"`. kebab-case. */
  name: string;
  /** Human name for pickers and docs. */
  label: string;
  /** One line describing the look. */
  description: string;
  feel: FeelTokens;
  modes: Record<ModeName, ModeTokens>;
}

/** Helper that gives theme files full type checking and autocomplete. */
export function defineTheme(theme: Theme): Theme {
  return theme;
}

/** The surface names, in a stable order (used by generators). */
export const SURFACES = ['raised', 'inset', 'overlay'] as const;
