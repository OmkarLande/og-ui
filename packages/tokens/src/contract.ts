/**
 * The OG UI theme contract.
 *
 * Components never read raw colours or shadows. They read semantic roles from this
 * contract ("a raised surface", "the accent", "the press effect"), and every theme
 * fills the contract in. Swapping themes therefore never touches component code.
 *
 * The contract is the public API between themes and components, and it is frozen at
 * v1.0 (see docs/theme-contract.md). Within 1.x, tokens are only ever added, each with a
 * default theme authors can reuse; nothing is removed or renamed. Removing or renaming
 * a token needs a 2.0 release after a deprecation period.
 */

/** Version of the theme contract. Minor: tokens or user inputs added. Major: tokens removed or renamed. */
export const CONTRACT_VERSION = '1.2.0';

/** Any valid CSS value for the property it is used in. */
export type Css = string;

/**
 * Colour roles. Values can use `var(--og-accent)` so users can re-tint any theme, and
 * `var(--og-light)` / `var(--og-dark)` so they can choose the page colour of each mode.
 */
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
  /**
   * Hairline dividers inside components: table rows, accordion items, menu separators.
   * Must stay visible on every surface, even in borderless themes. Default: `divider` in shared.ts.
   */
  divider: Css;
  /** Dimmed layer behind modal dialogs (`dialog::backdrop`). Default: `scrim` in shared.ts. */
  scrim: Css;
  /** Brand / primary action colour. */
  accent: Css;
  /** Text and icons placed on the accent colour. */
  accentContrast: Css;
  /** Border around accent-filled controls. 'transparent' for most themes, ink for brutalism. */
  accentBorder: Css;
  /** Keyboard focus ring. Must have 3:1 contrast against bg. */
  focusRing: Css;
  /** Positive status: success alerts, toasts and badges. Text-safe on `bg` (4.5:1). */
  success: Css;
  /** Caution status: warning alerts, toasts and badges. Text-safe on `bg` (4.5:1). */
  warning: Css;
  /** Destructive actions and errors: danger buttons, invalid inputs, error alerts. Text-safe on `bg`. */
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

/** The three materials every component is built from. */
export interface SurfaceSet {
  /** Cards, buttons, anything sitting above the page. */
  raised: SurfaceTokens;
  /** Inputs, wells, pressed states, tracks. */
  inset: SurfaceTokens;
  /** Dialogs, popovers, menus, toasts: things floating over content. */
  overlay: SurfaceTokens;
}

/** Everything that changes between light and dark. Each theme has one per `ModeName`. */
export interface ModeTokens {
  color: ColorTokens;
  surface: SurfaceSet;
  effect: EffectTokens;
}

/** Shape and motion: shared by both modes of a theme. */
export interface FeelTokens {
  /** Corner radii. */
  radius: {
    /** Small parts: checkboxes, tab indicators, code chips. */
    sm: Css;
    /** Medium parts: menu items, tooltips. */
    md: Css;
    /** Large containers: cards, dialogs, tables, accordions. */
    lg: Css;
    /** Fully round: avatars, switches, badges. Usually '9999px'. */
    full: Css;
    /** Buttons and inputs: the 'md' look for most themes, a pill for liquid glass. */
    control: Css;
  };
  /** Width of every surface and control border, e.g. '1px'; brutalism uses '2px'. */
  borderWidth: Css;
  /** Body font stack. */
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
