import React from 'react';

export interface SectionDividerProps {
  /** Optional subtle centered monospace micro-label rendered along the gradient rule */
  label?: string;
  /**
   * When true (default), aligns the divider inside `.layout-container` for full-bleed page layouts.
   * Set to false when rendered inside `.page-shell` (which already applies horizontal container constraints).
   */
  contained?: boolean;
  /**
   * Vertical rhythm preset backed by the `--space-section-y` CSS custom property:
   * - `default`: `calc(var(--space-section-y) * 0.5)`
   * - `compact`: `calc(var(--space-section-y) * 0.25)`
   * - `full`: `var(--space-section-y)`
   */
  spacing?: 'default' | 'compact' | 'full';
  /** Optional extra classes on the outer wrapper */
  className?: string;
}

const SPACING_CLASS: Record<NonNullable<SectionDividerProps['spacing']>, string> = {
  default: 'section-divider',
  compact: 'section-divider-compact',
  full: 'section-divider-full',
};

/**
 * Reusable visual separator anchored to `--space-section-y` with a subtle
 * horizontal gradient rule for consistent vertical rhythm across major sections.
 */
export const SectionDivider: React.FC<SectionDividerProps> = ({
  label,
  contained = true,
  spacing = 'default',
  className = '',
}) => {
  const outerClass = `${contained ? 'layout-container' : 'w-full'} ${SPACING_CLASS[spacing]} ${className}`.trim();

  if (label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        aria-label={label}
        className={outerClass}
      >
        <div className="flex items-center gap-4 min-w-0">
          <span
            aria-hidden="true"
            className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300/80 dark:via-slate-700/80 to-[#009942]/35 dark:to-[#00EA64]/35"
          />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="flex-1 h-px bg-gradient-to-l from-transparent via-slate-300/80 dark:via-slate-700/80 to-[#009942]/35 dark:to-[#00EA64]/35"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      aria-hidden="true"
      className={outerClass}
    >
      <div className="section-divider-line" />
    </div>
  );
};
