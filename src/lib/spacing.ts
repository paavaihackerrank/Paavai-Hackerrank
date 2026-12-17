/**
 * Systematic Responsive Spacing Utility Map
 *
 * Central source of truth mapping hardcoded Tailwind spacing utilities
 * (e.g. `py-10`, `mt-5`, `p-6`, `space-y-8`, `gap-6`) to CSS-variable-backed
 * utility classes defined in `src/index.css`:
 *   - `--space-section-y`: Section vertical padding (40px -> 56px -> 64px)
 *   - `--space-stack`:     Vertical block rhythm   (32px -> 40px)
 *   - `--space-card-p`:    Card/surface padding    (20px -> 24px)
 *   - `--space-grid-gap`:  Grid gutter spacing     (24px -> 28px)
 */

export const SPACING_CSS_VARS = {
  containerX: '--space-container-x',
  sectionY: '--space-section-y',
  pageY: '--space-page-y',
  heroY: '--space-hero-y',
  stack: '--space-stack',
  gridGap: '--space-grid-gap',
  cardP: '--space-card-p',
} as const;

export type SpacingCssVar = (typeof SPACING_CSS_VARS)[keyof typeof SPACING_CSS_VARS];

export interface SpacingMappingEntry {
  readonly utility: string;
  readonly cssVar: SpacingCssVar;
  readonly role: 'section-y' | 'stack' | 'card-p' | 'grid-gap';
}

/**
 * Semantic spacing utility classes wired directly to responsive CSS custom properties.
 */
export const SPACE = {
  /** `padding-block: var(--space-hero-y)` */
  heroY: 'space-hero-y',
  /** `padding-block: var(--space-section-y)` */
  sectionY: 'space-section-y',
  /** `padding-block: calc(var(--space-section-y) * 0.65)` (empty states / table rows) */
  sectionYSm: 'space-section-y-sm',
  /** `padding-block: calc(var(--space-section-y) * 0.5)` (standard SectionDivider rhythm) */
  sectionDivider: 'section-divider',
  /** `padding-block: calc(var(--space-section-y) * 0.25)` (compact SectionDivider inside page-shell) */
  sectionDividerCompact: 'section-divider-compact',
  /** `padding-block: var(--space-section-y)` (full SectionDivider vertical rhythm) */
  sectionDividerFull: 'section-divider-full',
  /** `margin-top: var(--space-stack)` between direct children */
  stackY: 'stack-y',
  /** `margin-top: calc(var(--space-stack) * 0.625)` between direct children */
  stackYSm: 'stack-y-sm',
  /** `gap: var(--space-stack)` */
  stackGap: 'stack-gap',
  /** `gap: calc(var(--space-stack) * 0.625)` */
  stackGapSm: 'stack-gap-sm',
  /** `margin-top: var(--space-stack)` */
  mtStack: 'mt-stack',
  /** `margin-top: calc(var(--space-stack) * 0.625)` */
  mtStackSm: 'mt-stack-sm',
  /** `margin-bottom: var(--space-stack)` */
  mbStack: 'mb-stack',
  /** `margin-bottom: calc(var(--space-stack) * 0.625)` */
  mbStackSm: 'mb-stack-sm',
  /** `padding-top: var(--space-stack)` */
  ptStack: 'pt-stack',
  /** `padding-bottom: var(--space-stack)` */
  pbStack: 'pb-stack',
  /** `padding-bottom: calc(var(--space-stack) * 0.625)` */
  pbStackSm: 'pb-stack-sm',
  /** `padding: var(--space-card-p)` */
  cardPad: 'card-pad',
  /** `padding: calc(var(--space-card-p) * 1.25)` */
  cardPadLg: 'card-pad-lg',
  /** `padding-inline: var(--space-card-p)` */
  cardPx: 'card-px',
  /** `padding-block: var(--space-card-p)` */
  cardPy: 'card-py',
  /** `gap: var(--space-grid-gap)` */
  gridGutter: 'grid-gutter',
  /** `gap: calc(var(--space-grid-gap) * 0.65)` (compact form & stat grids) */
  gridGutterSm: 'grid-gutter-sm',
  /** `column-gap: var(--space-grid-gap)` */
  gridGutterX: 'grid-gutter-x',
} as const;

/**
 * Exhaustive lookup table mapping legacy hardcoded Tailwind spacing classes
 * to their standardized responsive CSS variable utility equivalents.
 */
export const SPACING_UTILITY_MAP: Record<string, SpacingMappingEntry> = {
  // Section vertical padding -> --space-section-y
  'py-8': { utility: SPACE.sectionYSm, cssVar: SPACING_CSS_VARS.sectionY, role: 'section-y' },
  'py-10': { utility: SPACE.sectionYSm, cssVar: SPACING_CSS_VARS.sectionY, role: 'section-y' },
  'py-12': { utility: SPACE.sectionYSm, cssVar: SPACING_CSS_VARS.sectionY, role: 'section-y' },
  'py-10 sm:py-16': { utility: SPACE.sectionY, cssVar: SPACING_CSS_VARS.sectionY, role: 'section-y' },
  'py-14': { utility: SPACE.sectionY, cssVar: SPACING_CSS_VARS.sectionY, role: 'section-y' },
  'py-16': { utility: SPACE.sectionY, cssVar: SPACING_CSS_VARS.sectionY, role: 'section-y' },
  'py-20': { utility: SPACE.sectionY, cssVar: SPACING_CSS_VARS.sectionY, role: 'section-y' },

  // Vertical stack spacing & margins -> --space-stack
  'mt-5': { utility: SPACE.mtStackSm, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'mt-6': { utility: SPACE.mtStackSm, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'mt-8': { utility: SPACE.mtStack, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'mt-10': { utility: SPACE.mtStack, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'mb-5': { utility: SPACE.mbStackSm, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'mb-6': { utility: SPACE.mbStackSm, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'mb-8': { utility: SPACE.mbStack, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'pt-8': { utility: SPACE.ptStack, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'pb-5': { utility: SPACE.pbStackSm, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'pb-6': { utility: SPACE.pbStackSm, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'pb-8': { utility: SPACE.pbStack, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'pb-10': { utility: SPACE.pbStack, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'space-y-5': { utility: SPACE.stackYSm, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'space-y-6': { utility: SPACE.stackYSm, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'space-y-8': { utility: SPACE.stackY, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'gap-8': { utility: SPACE.stackGap, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'gap-8 lg:gap-10': { utility: SPACE.stackGap, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },
  'gap-8 lg:gap-12': { utility: SPACE.stackGap, cssVar: SPACING_CSS_VARS.stack, role: 'stack' },

  // Card / panel padding -> --space-card-p
  'p-5': { utility: SPACE.cardPad, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-6': { utility: SPACE.cardPad, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-4 sm:p-5': { utility: SPACE.cardPad, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-4 sm:p-6': { utility: SPACE.cardPad, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-5 sm:p-6': { utility: SPACE.cardPad, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-5 sm:p-7': { utility: SPACE.cardPad, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-5 sm:p-8': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-6 sm:p-8': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-6 sm:p-9': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-7 sm:p-9': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-8': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-8 sm:p-10': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-10': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-6 sm:p-10 lg:p-12': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },
  'p-4 sm:p-6 lg:p-8': { utility: SPACE.cardPadLg, cssVar: SPACING_CSS_VARS.cardP, role: 'card-p' },

  // Responsive grid gutters -> --space-grid-gap
  'gap-2.5': { utility: SPACE.gridGutterSm, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-3': { utility: SPACE.gridGutterSm, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-4': { utility: SPACE.gridGutter, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-5': { utility: SPACE.gridGutter, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-6': { utility: SPACE.gridGutter, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-6 sm:gap-8': { utility: SPACE.gridGutter, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-6 lg:gap-8': { utility: SPACE.gridGutter, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-6 xl:gap-8': { utility: SPACE.gridGutter, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-x-4': { utility: SPACE.gridGutterX, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
  'gap-x-6': { utility: SPACE.gridGutterX, cssVar: SPACING_CSS_VARS.gridGap, role: 'grid-gap' },
};

/**
 * Resolves any legacy hardcoded spacing token sequence to its standardized
 * CSS-variable-backed spacing utility class.
 */
export function resolveSpacingUtility(legacyToken: string): string {
  return SPACING_UTILITY_MAP[legacyToken]?.utility ?? legacyToken;
}
