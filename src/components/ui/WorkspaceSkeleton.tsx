'use client';

import { MonochromeTheme } from '@/types/job';
import { getThemeTokens } from '@/lib/theme';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export type SkeletonWorkspaceTab =
  | 'home'
  | 'jobs'
  | 'resume'
  | 'applications'
  | 'analytics'
  | 'profile'
  | 'admin';

export function TopNavbarSkeleton() {
  return (
    <header
      aria-hidden="true"
      className="sticky top-0 z-30 border-b border-border bg-card"
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <Skeleton className="h-4 w-24" />
          </div>
          <div className="hidden items-center gap-5 md:flex">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
    </header>
  );
}

export function SearchBannerSkeleton({
  theme = 'light',
  wideContainer = false,
}: {
  theme?: MonochromeTheme;
  wideContainer?: boolean;
}) {
  const { isDark, searchBanner } = getThemeTokens(theme);
  const pillShimmer = isDark
    ? 'bg-zinc-800/90'
    : 'bg-white/15 [--skeleton-base:rgba(255,255,255,0.16)] [--skeleton-highlight:rgba(255,255,255,0.3)]';
  const inputShimmer = isDark
    ? 'bg-[#121214] border border-zinc-800'
    : 'bg-white/95 [--skeleton-base:rgba(255,255,255,0.92)] [--skeleton-highlight:rgba(148,163,184,0.22)]';

  return (
    <section
      aria-hidden="true"
      className={cn('no-print w-full', searchBanner)}
    >
      <div
        className={cn(
          'mx-auto space-y-3 px-4 py-4 sm:px-6 sm:py-5',
          wideContainer ? 'max-w-[1440px]' : 'max-w-[1440px]'
        )}
      >
        <div className="grid gap-2.5 sm:grid-cols-12">
          <Skeleton className={cn('h-10 rounded-lg sm:col-span-5', inputShimmer)} />
          <Skeleton className={cn('h-10 rounded-lg sm:col-span-5', inputShimmer)} />
          <Skeleton className={cn('h-10 rounded-lg sm:col-span-2', pillShimmer)} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className={cn('h-8 w-24 rounded-full', pillShimmer)} />
          <Skeleton className={cn('h-8 w-16 rounded-full', pillShimmer)} />
          <Skeleton className={cn('h-8 w-16 rounded-full', pillShimmer)} />
          <Skeleton className={cn('h-8 w-20 rounded-full', pillShimmer)} />
          <Skeleton className={cn('h-8 w-28 rounded-full', pillShimmer)} />
          <Skeleton className={cn('h-8 w-24 rounded-full', pillShimmer)} />
          <Skeleton className={cn('h-8 w-28 rounded-full', pillShimmer)} />
        </div>
      </div>
    </section>
  );
}

export function DiscoveryCardSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface, borderSubtle } = getThemeTokens(theme);

  return (
    <div
      aria-hidden="true"
      className={cn('space-y-3.5 rounded-lg border p-4 sm:p-5', cardSurface)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <Skeleton className="h-9 w-9 shrink-0 rounded-lg" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4 max-w-[280px]" />
            <Skeleton className="h-3.5 w-1/2 max-w-[190px]" />
          </div>
        </div>
        <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-5 w-24 rounded-md" />
        <Skeleton className="h-5 w-20 rounded-md" />
        <Skeleton className="h-5 w-28 rounded-md" />
        <Skeleton className="h-5 w-16 rounded-md" />
      </div>

      <div className="space-y-1.5">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
      </div>

      <div
        className={cn(
          'flex items-center justify-between gap-2 border-t pt-3',
          borderSubtle
        )}
      >
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
        <Skeleton className="h-8 w-8 rounded-lg" />
      </div>
    </div>
  );
}

export function JobCardSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface } = getThemeTokens(theme);

  return (
    <div
      aria-hidden="true"
      className={cn('space-y-2.5 rounded-lg border p-4', cardSurface)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <Skeleton className="h-7 w-7 shrink-0 rounded-md" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        <Skeleton className="h-5 w-12 shrink-0 rounded-full" />
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Skeleton className="h-5 w-20 rounded-md" />
        <Skeleton className="h-5 w-24 rounded-md" />
        <Skeleton className="h-5 w-16 rounded-md" />
      </div>
    </div>
  );
}

export function JobDetailSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface, borderSubtle } = getThemeTokens(theme);

  return (
    <div
      aria-hidden="true"
      className={cn('overflow-hidden rounded-lg border', cardSurface)}
    >
      <div className={cn('space-y-4 border-b p-5', borderSubtle)}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-6 w-20 rounded-md" />
              <Skeleton className="h-5 w-24 rounded-md" />
            </div>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-14 w-14 shrink-0 rounded-full" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-9 w-36 rounded-lg" />
          <Skeleton className="h-9 w-28 rounded-lg" />
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>
      </div>

      <div className={cn('space-y-3 border-b p-5', borderSubtle)}>
        <Skeleton className="h-4 w-36" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-24 rounded-md" />
          <Skeleton className="h-6 w-16 rounded-md" />
          <Skeleton className="h-6 w-28 rounded-md" />
          <Skeleton className="h-6 w-20 rounded-md" />
        </div>
      </div>

      <div className="space-y-2.5 p-5">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-11/12" />
        <Skeleton className="h-3.5 w-5/6" />
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-4/5" />
      </div>
    </div>
  );
}

export function HomeSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface, borderSubtle } = getThemeTokens(theme);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-8">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-3.5 w-64" />
          </div>
          <Skeleton className="h-8 w-28 rounded-lg" />
        </div>
        {[1, 2, 3, 4].map((idx) => (
          <DiscoveryCardSkeleton key={idx} theme={theme} />
        ))}
      </div>

      <aside className="space-y-3 lg:col-span-4">
        <div className={cn('overflow-hidden rounded-lg border', cardSurface)}>
          <div
            className={cn(
              'flex items-center justify-between border-b px-4 py-3.5',
              borderSubtle
            )}
          >
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-5 w-12 rounded-md" />
          </div>
          <div className={cn('divide-y', borderSubtle)}>
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="space-y-2 p-4">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-3 w-1/2" />
                <div className="flex items-center gap-2 pt-1">
                  <Skeleton className="h-5 w-16 rounded-md" />
                  <Skeleton className="h-5 w-14 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

export function JobsExplorerSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
        <Skeleton className="h-8 w-36 rounded-lg" />
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-5">
          {[1, 2, 3, 4, 5].map((idx) => (
            <JobCardSkeleton key={idx} theme={theme} />
          ))}
        </div>
        <div className="hidden lg:col-span-7 lg:block">
          <JobDetailSkeleton theme={theme} />
        </div>
      </div>
    </div>
  );
}

export function AnalyticsSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface, borderSubtle } = getThemeTokens(theme);

  return (
    <div className="space-y-5 pb-6">
      <section className={cn('overflow-hidden rounded-lg border', cardSurface)}>
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
          <div className="space-y-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-3.5 w-72 max-w-full" />
          </div>
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
        <div
          className={cn(
            'grid divide-y border-t sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0',
            borderSubtle
          )}
        >
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="space-y-2 p-4">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-7 w-16" />
              <Skeleton className="h-3 w-36" />
            </div>
          ))}
        </div>
      </section>

      <div className={cn('flex items-center gap-6 border-b pb-3', borderSubtle)}>
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-24" />
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <section className={cn('overflow-hidden rounded-lg border', cardSurface)}>
            <div
              className={cn(
                'flex items-center justify-between border-b px-4 py-3.5 sm:px-5',
                borderSubtle
              )}
            >
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3.5 w-44" />
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex h-48 items-end justify-around gap-6 pt-4">
                <Skeleton className="h-36 w-14 rounded-t-md" />
                <Skeleton className="h-28 w-14 rounded-t-md" />
                <Skeleton className="h-20 w-14 rounded-t-md" />
              </div>
            </div>
            <div
              className={cn(
                'grid divide-y border-t md:grid-cols-3 md:divide-x md:divide-y-0',
                borderSubtle
              )}
            >
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="space-y-2.5 p-4">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-5 w-14" />
                  </div>
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-8 w-full rounded-lg" />
                </div>
              ))}
            </div>
          </section>

          <section className={cn('overflow-hidden rounded-lg border', cardSurface)}>
            <div
              className={cn(
                'flex items-center justify-between border-b px-4 py-3.5 sm:px-5',
                borderSubtle
              )}
            >
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3.5 w-24" />
            </div>
            <div className="space-y-3 p-4 sm:p-5">
              {[88, 72, 60, 48, 36].map((pct) => (
                <div key={pct} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-3.5 w-44" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                  <Skeleton
                    className="h-2.5 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-5 lg:col-span-4">
          <section className={cn('overflow-hidden rounded-lg border', cardSurface)}>
            <div className={cn('border-b px-4 py-3.5 sm:px-5', borderSubtle)}>
              <Skeleton className="h-4 w-36" />
            </div>
            <div className="space-y-3 p-4 sm:p-5">
              {[100, 74, 46, 38, 26].map((pct) => (
                <div key={pct} className="space-y-1.5">
                  <div className="flex justify-between">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-3 w-8" />
                  </div>
                  <Skeleton
                    className="h-2.5 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className={cn('overflow-hidden rounded-lg border', cardSurface)}>
            <div className={cn('border-b px-4 py-3.5 sm:px-5', borderSubtle)}>
              <Skeleton className="h-4 w-44" />
            </div>
            <div className="flex flex-col items-center gap-4 p-5">
              <Skeleton className="h-36 w-36 rounded-full" />
              <div className="grid w-full grid-cols-2 gap-2.5">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export function ApplicationsSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface, borderSubtle } = getThemeTokens(theme);

  return (
    <div className="space-y-4">
      <section className={cn('rounded-lg border p-4 sm:p-5', cardSurface)}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3.5 w-64" />
          </div>
          <Skeleton className="h-9 w-36 rounded-lg" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-8 w-28 rounded-lg" />
          <Skeleton className="h-8 w-32 rounded-lg" />
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
      </section>

      <div className="space-y-3">
        {[1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className={cn('space-y-3 rounded-lg border p-4 sm:p-5', cardSurface)}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <Skeleton className="h-4 w-56" />
                <Skeleton className="h-3.5 w-40" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="h-6 w-20 rounded-md" />
                <Skeleton className="h-8 w-20 rounded-lg" />
              </div>
            </div>
            <div className={cn('space-y-1.5 border-t pt-3', borderSubtle)}>
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResumeStudioSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface, borderSubtle } = getThemeTokens(theme);

  return (
    <div className="space-y-4">
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3.5',
          cardSurface
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-8 w-32 rounded-lg" />
          <Skeleton className="h-8 w-28 rounded-lg" />
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-28 rounded-lg" />
          <Skeleton className="h-8 w-28 rounded-lg" />
        </div>
      </div>

      <div className="mx-auto max-w-[794px]">
        <div
          className={cn(
            'space-y-6 rounded-lg border p-6 sm:p-10',
            cardSurface
          )}
        >
          <div className="space-y-2.5 text-center">
            <Skeleton className="mx-auto h-7 w-64" />
            <Skeleton className="mx-auto h-4 w-80 max-w-full" />
            <Skeleton className="mx-auto h-3.5 w-72 max-w-full" />
          </div>
          <div className={cn('space-y-2 border-t pt-5', borderSubtle)}>
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-4/5" />
          </div>
          <div className={cn('space-y-3 border-t pt-5', borderSubtle)}>
            <Skeleton className="h-4 w-36" />
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between">
                  <Skeleton className="h-3.5 w-48" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-5/6" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProfileSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface } = getThemeTokens(theme);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className={cn('overflow-hidden rounded-lg border', cardSurface)}>
        <Skeleton className="aspect-[10/3] w-full rounded-none" />
        <div className="relative px-5 pb-5">
          <Skeleton className="-mt-12 h-24 w-24 rounded-full border-4 border-card" />
          <div className="mt-3 space-y-2">
            <Skeleton className="h-6 w-56" />
            <Skeleton className="h-4 w-72 max-w-full" />
            <Skeleton className="h-3.5 w-48" />
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {[1, 2].map((idx) => (
          <div
            key={idx}
            className={cn('space-y-3 rounded-lg border p-5', cardSurface)}
          >
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-5/6" />
            <Skeleton className="h-3.5 w-2/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminSkeleton({
  theme = 'light',
}: {
  theme?: MonochromeTheme;
}) {
  const { cardSurface, borderSubtle } = getThemeTokens(theme);

  return (
    <div className="space-y-5">
      <div className={cn('rounded-lg border p-5', cardSurface)}>
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-3.5 w-64" />
          </div>
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
      </div>
      <div className={cn('flex gap-6 border-b pb-3', borderSubtle)}>
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-32" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className={cn('space-y-3 rounded-lg border p-5', cardSurface)}
          >
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorkspaceSkeleton({
  tab = 'home',
  theme = 'light',
  includeNavbar = false,
  showBanner = includeNavbar,
}: {
  tab?: SkeletonWorkspaceTab;
  theme?: MonochromeTheme;
  includeNavbar?: boolean;
  showBanner?: boolean;
}) {
  const shouldRenderBanner = showBanner && (tab === 'home' || tab === 'jobs');

  return (
    <div role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading workspace content...</span>
      {includeNavbar && <TopNavbarSkeleton />}
      {shouldRenderBanner && (
        <SearchBannerSkeleton
          theme={theme}
          wideContainer={tab === 'jobs'}
        />
      )}
      <div
        className={cn(
          includeNavbar &&
            'mx-auto max-w-[1440px] px-4 py-5 pb-24 sm:px-6 md:pb-8'
        )}
      >
        {tab === 'home' && <HomeSkeleton theme={theme} />}
        {tab === 'jobs' && <JobsExplorerSkeleton theme={theme} />}
        {tab === 'analytics' && <AnalyticsSkeleton theme={theme} />}
        {tab === 'applications' && <ApplicationsSkeleton theme={theme} />}
        {tab === 'resume' && <ResumeStudioSkeleton theme={theme} />}
        {tab === 'profile' && <ProfileSkeleton theme={theme} />}
        {tab === 'admin' && <AdminSkeleton theme={theme} />}
      </div>
    </div>
  );
}
