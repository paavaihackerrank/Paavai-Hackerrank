import React from 'react';

export type SkeletonVariant =
  | 'route'
  | 'dashboard'
  | 'widget'
  | 'table'
  | 'card'
  | 'qr'
  | 'embed';

export interface SkeletonBlockProps {
  className?: string;
}

/**
 * Atomic animated shimmer/pulse bar aligned with the HRCC Paavai light/dark surface system.
 */
export const SkeletonBlock: React.FC<SkeletonBlockProps> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`rounded-md bg-slate-200/85 dark:bg-slate-800/85 animate-pulse ${className}`}
  />
);

export interface SkeletonLoaderProps {
  variant?: SkeletonVariant;
  label?: string;
  rows?: number;
  compact?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Unified SkeletonLoader component anchored to the centralized spacing scale
 * (`page-shell`, `card-pad`, `card-pad-lg`, `grid-gutter`, `grid-gutter-sm`, `stack-y`, `stack-y-sm`).
 * Replaces raw loading spinners across route transitions and dashboard surfaces.
 */
export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  variant = 'route',
  label = 'Loading content...',
  rows = 4,
  compact = false,
  className = '',
  children,
}) => {
  if (variant === 'qr') {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={label}
        className={`relative rounded-lg border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between animate-pulse ${className || 'w-44 h-44'}`}
      >
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded border-4 border-slate-300 bg-slate-200/70" />
          <div className="w-10 h-10 rounded border-4 border-slate-300 bg-slate-200/70" />
        </div>
        <div className="grid grid-cols-5 gap-1.5 px-2">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div
              key={idx}
              className={`h-2.5 rounded-sm ${idx % 3 === 0 ? 'bg-slate-300' : 'bg-slate-200'}`}
            />
          ))}
        </div>
        <div className="flex items-end justify-between">
          <div className="w-10 h-10 rounded border-4 border-slate-300 bg-slate-200/70" />
          <div className="grid grid-cols-3 gap-1 w-10">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-2.5 rounded-sm bg-slate-300/80" />
            ))}
          </div>
        </div>
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  if (variant === 'embed') {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={label}
        className={`w-full h-full flex flex-col items-center justify-center card-pad-lg bg-slate-50/95 dark:bg-[#0B0F14]/95 ${className}`}
      >
        <div className="w-full max-w-xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] card-pad stack-y-sm">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
            <SkeletonBlock className="h-4 w-44" />
            <SkeletonBlock className="h-4 w-16" />
          </div>
          <div className="space-y-2.5">
            <SkeletonBlock className="h-3 w-full" />
            <SkeletonBlock className="h-3 w-11/12" />
            <SkeletonBlock className="h-3 w-4/5" />
          </div>
          <SkeletonBlock className="h-36 w-full rounded-lg" />
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{label}</span>
            <SkeletonBlock className="h-3 w-20" />
          </div>
          {children}
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={label}
        className={`${compact ? 'card-pad' : 'card-pad-lg'} rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] stack-y-sm ${className}`}
      >
        <div className="flex items-center gap-3">
          <SkeletonBlock className="w-10 h-10 rounded-lg shrink-0" />
          <div className="flex-1 min-w-0 space-y-2">
            <SkeletonBlock className="h-3.5 w-36 max-w-full" />
            <SkeletonBlock className="h-4 w-64 max-w-full" />
          </div>
        </div>
        <div className="space-y-2">
          <SkeletonBlock className="h-3 w-full" />
          <SkeletonBlock className="h-3 w-5/6" />
          {!compact && <SkeletonBlock className="h-3 w-2/3" />}
        </div>
        <p className="font-mono text-xs text-slate-500 dark:text-slate-400 pt-1">{label}</p>
      </div>
    );
  }

  if (variant === 'widget') {
    return (
      <section
        role="status"
        aria-live="polite"
        aria-label={label}
        className={`w-full h-full min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] card-pad flex flex-col justify-between grid-gutter ${className}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1 min-w-0">
            <SkeletonBlock className="h-4 w-44 max-w-full" />
            <SkeletonBlock className="h-3 w-64 max-w-full" />
          </div>
          <SkeletonBlock className="h-7 w-24 rounded-lg shrink-0" />
        </div>

        <div className="grid grid-cols-6 items-end grid-gutter-sm h-40 pt-2">
          <SkeletonBlock className="h-16 w-full rounded-t-md" />
          <SkeletonBlock className="h-24 w-full rounded-t-md" />
          <SkeletonBlock className="h-20 w-full rounded-t-md" />
          <SkeletonBlock className="h-32 w-full rounded-t-md" />
          <SkeletonBlock className="h-28 w-full rounded-t-md" />
          <SkeletonBlock className="h-36 w-full rounded-t-md" />
        </div>

        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <SkeletonBlock className="h-3 w-36" />
          <SkeletonBlock className="h-3 w-24" />
        </div>
        <span className="sr-only">{label}</span>
      </section>
    );
  }

  if (variant === 'table') {
    const safeRows = Math.max(2, Math.min(10, rows));
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={label}
        className={`divide-y divide-slate-200 dark:divide-slate-800 ${className}`}
      >
        <div className="card-px py-3 bg-slate-50/70 dark:bg-[#0B0F14]/70 grid grid-cols-12 grid-gutter-sm items-center">
          <SkeletonBlock className="col-span-3 h-3" />
          <SkeletonBlock className="col-span-2 h-3" />
          <SkeletonBlock className="col-span-3 h-3" />
          <SkeletonBlock className="col-span-2 h-3" />
          <SkeletonBlock className="col-span-2 h-3" />
        </div>
        {Array.from({ length: safeRows }).map((_, idx) => (
          <div
            key={idx}
            className="card-px py-3.5 grid grid-cols-12 grid-gutter-sm items-center"
          >
            <div className="col-span-3 space-y-1.5">
              <SkeletonBlock className="h-3.5 w-4/5" />
              <SkeletonBlock className="h-2.5 w-3/5" />
            </div>
            <SkeletonBlock className="col-span-2 h-5 w-20 rounded" />
            <SkeletonBlock className="col-span-3 h-3.5 w-11/12" />
            <SkeletonBlock className="col-span-2 h-3.5 w-16" />
            <div className="col-span-2 flex justify-end">
              <SkeletonBlock className="h-7 w-7 rounded-md" />
            </div>
          </div>
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  if (variant === 'dashboard') {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={label}
        className={`page-shell ${className}`}
      >
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-stack-sm">
          <div className="space-y-2.5 flex-1 min-w-0">
            <SkeletonBlock className="h-3.5 w-44" />
            <SkeletonBlock className="h-8 w-64 max-w-full" />
            <SkeletonBlock className="h-3.5 w-96 max-w-full" />
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <SkeletonBlock className="h-9 w-36 rounded-lg" />
            <SkeletonBlock className="h-9 w-32 rounded-lg" />
          </div>
        </div>

        {/* 4-Column Flat KPI Strip */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="card-pad space-y-2">
              <SkeletonBlock className="h-3 w-24" />
              <SkeletonBlock className="h-7 w-16" />
            </div>
          ))}
        </div>

        {/* 12-Column Analytics Widgets Row */}
        <div className="grid grid-cols-1 xl:grid-cols-12 grid-gutter items-stretch">
          <div className="xl:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] card-pad flex flex-col justify-between grid-gutter">
            <div className="space-y-2">
              <SkeletonBlock className="h-4 w-44" />
              <SkeletonBlock className="h-3 w-56 max-w-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 grid-gutter">
              <div className="space-y-2">
                <SkeletonBlock className="h-3 w-24" />
                <SkeletonBlock className="h-9 w-20" />
              </div>
              <div className="space-y-2">
                <SkeletonBlock className="h-3 w-28" />
                <SkeletonBlock className="h-9 w-20" />
              </div>
            </div>
            <SkeletonBlock className="h-2.5 w-full rounded-full" />
          </div>

          <div className="xl:col-span-7">
            <SkeletonLoader variant="widget" label={label} />
          </div>
        </div>

        {/* Workspace Sidebar + Main Panel */}
        <div className="flex flex-col lg:flex-row items-start grid-gutter">
          <div className="w-full lg:w-[var(--spacing-sidebar-w)] shrink-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] card-pad space-y-3">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="h-9 w-full rounded-lg" />
            <SkeletonBlock className="h-9 w-full rounded-lg" />
            <SkeletonBlock className="h-9 w-full rounded-lg" />
            <SkeletonBlock className="h-9 w-5/6 rounded-lg" />
          </div>
          <div className="flex-1 min-w-0 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] card-pad stack-y-sm">
            <div className="flex items-center justify-between gap-4">
              <SkeletonBlock className="h-5 w-48" />
              <SkeletonBlock className="h-8 w-28 rounded-lg" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 grid-gutter">
              <SkeletonBlock className="h-28 w-full rounded-lg" />
              <SkeletonBlock className="h-28 w-full rounded-lg" />
            </div>
          </div>
        </div>
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  // Default: variant === 'route'
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={`page-shell ${className}`}
    >
      {/* Page Header Skeleton */}
      <div className="flex flex-col md:flex-row md:items-end justify-between grid-gutter border-b border-slate-200 dark:border-slate-800 pb-stack-sm">
        <div className="space-y-3 flex-1 min-w-0 max-w-2xl">
          <SkeletonBlock className="h-3.5 w-44" />
          <SkeletonBlock className="h-9 w-72 max-w-full" />
          <SkeletonBlock className="h-4 w-full max-w-xl" />
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <SkeletonBlock className="h-9 w-28 rounded-lg" />
          <SkeletonBlock className="h-9 w-36 rounded-lg" />
        </div>
      </div>

      {/* Primary Card Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-gutter">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] overflow-hidden flex flex-col"
          >
            <SkeletonBlock className="aspect-[16/9] w-full rounded-none" />
            <div className="card-pad space-y-3">
              <SkeletonBlock className="h-3 w-28" />
              <SkeletonBlock className="h-5 w-4/5" />
              <div className="space-y-2 pt-1">
                <SkeletonBlock className="h-3 w-full" />
                <SkeletonBlock className="h-3 w-5/6" />
              </div>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <SkeletonBlock className="h-3.5 w-24" />
                <SkeletonBlock className="h-8 w-24 rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
};

export default SkeletonLoader;
