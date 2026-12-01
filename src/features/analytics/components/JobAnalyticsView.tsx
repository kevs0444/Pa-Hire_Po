'use client';

import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Plus,
  RefreshCw,
  Target,
} from 'lucide-react';
import {
  AutoApplyConfig,
  JobListing,
  JobSource,
  MonochromeTheme,
  ScanSourceMeta,
  UserProfile,
} from '@/types/job';
import { BoardLogo } from '@/components/ui/BrandLogos';
import { AutoApplyBlueprintPanel } from '@/features/auto-apply/components/AutoApplyBlueprintPanel';
import {
  ApplicationFunnelChart,
  BoardComparisonChart,
  RoleDemandChart,
  WorkSetupDonutChart,
} from '@/features/analytics/components/AnalyticsCharts';
import { AnalyticsSkeleton } from '@/components/ui/WorkspaceSkeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface JobAnalyticsViewProps {
  jobs: JobListing[];
  boardMeta: ScanSourceMeta[];
  activeProfile: UserProfile;
  theme: MonochromeTheme;
  queuedJobIds: string[];
  autoApplyConfig: AutoApplyConfig;
  isDesktopApp: boolean;
  scanning: boolean;
  onTriggerScan: () => void;
  onUpdateAutoApplyConfig: (next: AutoApplyConfig) => void;
  onToggleQueueJob: (jobId: string) => void;
  onQueueTopChoices: () => void;
  onSelectBoardFilter: (board: JobSource) => void;
  onOpenJobInExplorer: (jobId: string) => void;
  onOpenApplyModal: (job: JobListing) => void;
  onAddSkillToProfile: (skill: string) => void;
}

type AnalyticsTab = 'overview' | 'skills' | 'queue';
type SkillFilter = 'all' | 'missing' | 'matched';

const BOARD_LABELS: Record<JobSource, string> = {
  jobstreet: 'JobStreet',
  linkedin: 'LinkedIn',
  indeed: 'Indeed',
};

const BOARDS_ORDER: JobSource[] = ['jobstreet', 'linkedin', 'indeed'];
const ROLE_PREVIEW_LIMIT = 6;

const WORK_SETUP_FILL: Record<string, string> = {
  Remote: 'var(--chart-2)',
  Hybrid: 'var(--chart-1)',
  Onsite: 'var(--chart-4)',
  'Not Specified': 'var(--chart-5)',
};

export function JobAnalyticsView({
  jobs,
  boardMeta,
  activeProfile,
  theme,
  queuedJobIds,
  autoApplyConfig,
  isDesktopApp,
  scanning,
  onTriggerScan,
  onUpdateAutoApplyConfig,
  onToggleQueueJob,
  onQueueTopChoices,
  onSelectBoardFilter,
  onOpenJobInExplorer,
  onOpenApplyModal,
  onAddSkillToProfile,
}: JobAnalyticsViewProps) {
  const [activePanel, setActivePanel] = useState<AnalyticsTab>('overview');
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [showAllRoles, setShowAllRoles] = useState(false);

  const stats = useMemo(() => {
    const activeJobs = jobs.filter((j) => j.status !== 'hidden');
    const totalActive = activeJobs.length;
    const totalAll = jobs.length;

    const avgMatch =
      totalActive > 0
        ? Math.round(
            activeJobs.reduce((sum, j) => sum + j.matchScore, 0) / totalActive
          )
        : 0;

    const fitCount = activeJobs.filter((j) => j.experienceFit === 'fit').length;
    const stretchCount = activeJobs.filter(
      (j) => j.experienceFit === 'stretch'
    ).length;
    const seniorCount = activeJobs.filter(
      (j) => j.experienceFit === 'senior-warning'
    ).length;

    const savedCount = jobs.filter((j) => j.status === 'saved').length;
    const appliedCount = jobs.filter((j) => j.status === 'applied').length;
    const hiddenCount = jobs.filter((j) => j.status === 'hidden').length;

    const byBoard = BOARDS_ORDER.map((source) => {
      const boardJobs = activeJobs.filter((j) => j.source === source);
      const liveJobs = boardJobs.filter((j) => !j.isFallback);
      const metaEntries = boardMeta.filter((m) => m.source === source);
      const latestMeta = metaEntries[0];

      const boardAvg =
        boardJobs.length > 0
          ? Math.round(
              boardJobs.reduce((sum, j) => sum + j.matchScore, 0) /
                boardJobs.length
            )
          : 0;
      const topJob =
        [...boardJobs].sort((a, b) => b.matchScore - a.matchScore)[0] || null;
      const sharePct =
        totalActive > 0 ? Math.round((boardJobs.length / totalActive) * 100) : 0;

      return {
        source,
        label: BOARD_LABELS[source],
        count: boardJobs.length,
        liveCount: liveJobs.length,
        sharePct,
        avgMatch: boardAvg,
        topJob,
        status:
          latestMeta?.status || (liveJobs.length > 0 ? 'live' : 'ready'),
      };
    });

    const workTypeMap = new Map<string, number>();
    for (const j of activeJobs) {
      const wt = (j.workType || 'Unspecified').toLowerCase();
      const label = wt.includes('remote')
        ? 'Remote'
        : wt.includes('hybrid')
          ? 'Hybrid'
          : wt.includes('onsite') || wt.includes('on-site')
            ? 'Onsite'
            : 'Not Specified';
      workTypeMap.set(label, (workTypeMap.get(label) || 0) + 1);
    }

    const workTypes = ['Remote', 'Hybrid', 'Onsite', 'Not Specified'].map(
      (label) => {
        const count = workTypeMap.get(label) || 0;
        const pct =
          totalActive > 0 ? Math.round((count / totalActive) * 100) : 0;
        return { label, count, pct, fill: WORK_SETUP_FILL[label] };
      }
    );

    const roleGroups = new Map<
      string,
      { count: number; totalMatch: number; fitCount: number }
    >();
    for (const j of activeJobs) {
      const role = j.searchedRole || 'General';
      const entry = roleGroups.get(role) || {
        count: 0,
        totalMatch: 0,
        fitCount: 0,
      };
      entry.count += 1;
      entry.totalMatch += j.matchScore;
      if (j.experienceFit === 'fit') entry.fitCount += 1;
      roleGroups.set(role, entry);
    }
    const roleDemand = Array.from(roleGroups.entries())
      .map(([role, data]) => ({
        role,
        count: data.count,
        avgMatch: Math.round(data.totalMatch / data.count),
        fitCount: data.fitCount,
        pct: totalActive > 0 ? Math.round((data.count / totalActive) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    const profileSkillsLower = new Set(
      activeProfile.skills.map((s) => s.toLowerCase().trim())
    );
    const skillCounts = new Map<string, number>();
    for (const j of activeJobs) {
      const uniqueForJob = new Set([...j.matchedSkills, ...j.missingSkills]);
      for (const skill of uniqueForJob) {
        skillCounts.set(skill, (skillCounts.get(skill) || 0) + 1);
      }
    }
    const topSkills = Array.from(skillCounts.entries())
      .map(([skill, count]) => ({
        skill,
        count,
        pct: totalActive > 0 ? Math.round((count / totalActive) * 100) : 0,
        inProfile: profileSkillsLower.has(skill.toLowerCase().trim()),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 12);

    const queuedJobs = queuedJobIds
      .map((id) => jobs.find((j) => j.id === id))
      .filter((j): j is JobListing => Boolean(j));

    return {
      totalAll,
      totalActive,
      avgMatch,
      fitCount,
      stretchCount,
      seniorCount,
      savedCount,
      appliedCount,
      hiddenCount,
      byBoard,
      workTypes,
      roleDemand,
      topSkills,
      queuedJobs,
    };
  }, [activeProfile.skills, boardMeta, jobs, queuedJobIds]);

  const missingSkills = useMemo(
    () => stats.topSkills.filter((item) => !item.inProfile),
    [stats.topSkills]
  );
  const matchedSkills = useMemo(
    () => stats.topSkills.filter((item) => item.inProfile),
    [stats.topSkills]
  );

  if (scanning && stats.totalActive === 0) {
    return <AnalyticsSkeleton theme={theme} />;
  }

  const visibleRoles = showAllRoles
    ? stats.roleDemand
    : stats.roleDemand.slice(0, ROLE_PREVIEW_LIMIT);

  const expRows = [
    {
      label: 'Fits Your Level (Entry / 0–2 yrs)',
      count: stats.fitCount,
      pct:
        stats.totalActive > 0
          ? Math.round((stats.fitCount / stats.totalActive) * 100)
          : 0,
      indicatorClass: 'bg-[var(--chart-2)]',
    },
    {
      label: 'Slight Stretch (3–4 yrs)',
      count: stats.stretchCount,
      pct:
        stats.totalActive > 0
          ? Math.round((stats.stretchCount / stats.totalActive) * 100)
          : 0,
      indicatorClass: 'bg-[var(--chart-1)]',
    },
    {
      label: 'Senior Warning (5+ yrs)',
      count: stats.seniorCount,
      pct:
        stats.totalActive > 0
          ? Math.round((stats.seniorCount / stats.totalActive) * 100)
          : 0,
      indicatorClass: 'bg-[var(--chart-4)]',
    },
  ];

  const funnelScaleMax = Math.max(stats.totalAll, stats.totalActive, 1);
  const funnelRows = [
    { label: 'Total Found', count: stats.totalActive },
    { label: 'Applicable Exp', count: stats.fitCount },
    { label: 'Queued', count: stats.queuedJobs.length },
    { label: 'Saved', count: stats.savedCount },
    { label: 'Applied', count: stats.appliedCount },
    { label: 'Hidden', count: stats.hiddenCount },
  ].map((row) => ({
    ...row,
    pct: Math.round((row.count / funnelScaleMax) * 100),
  }));

  return (
    <div className="analytics-bento-container no-print space-y-5 pb-6">
      {/* COMPACT HEADER + UNIFIED 4-KPI RIBBON */}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2">
              <BarChart3
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <h2 className="font-display text-lg font-bold tracking-tight text-foreground">
                Job Market Analytics
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              <strong className="font-semibold text-foreground">
                {activeProfile.name}
              </strong>{' '}
              • {activeProfile.primaryRole} • LinkedIn, JobStreet &amp; Indeed
            </p>
          </div>

          <Button
            type="button"
            disabled={scanning}
            onClick={onTriggerScan}
            size="default"
          >
            <RefreshCw
              className={cn('h-3.5 w-3.5', scanning && 'animate-spin')}
              aria-hidden="true"
            />
            <span>{scanning ? 'Refreshing...' : 'Refresh'}</span>
          </Button>
        </div>

        <div className="grid divide-y divide-border border-t border-border sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="space-y-1 p-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Total Active Jobs</span>
            </div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              {stats.totalActive}
            </div>
            <p className="text-xs text-muted-foreground">
              Live listings across 3 boards
            </p>
          </div>

          <div className="space-y-1 p-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Applicable Exp Fit</span>
            </div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              {stats.fitCount}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.totalActive > 0
                ? `${Math.round((stats.fitCount / stats.totalActive) * 100)}% fit ${activeProfile.experienceLevel} level`
                : 'Run a scan to analyze fit'}
            </p>
          </div>

          <div className="space-y-1 p-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Average Match Score</span>
            </div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              {stats.avgMatch}%
            </div>
            <p className="text-xs text-muted-foreground">
              Weighted by role, skills &amp; exp
            </p>
          </div>

          <div className="space-y-1 p-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pipeline Actions</span>
            </div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
              {stats.appliedCount + stats.savedCount + stats.queuedJobs.length}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.appliedCount} applied • {stats.savedCount} saved •{' '}
              {stats.queuedJobs.length} queued
            </p>
          </div>
        </div>
      </Card>

      {/* SHADCN ACCESSIBLE TABS */}
      <Tabs
        value={activePanel}
        onValueChange={(val) => setActivePanel(val as AnalyticsTab)}
      >
        <TabsList aria-label="Job market analytics views">
          <TabsTrigger value="overview">
            <span>Overview</span>
            <Badge
              variant="secondary"
              className="font-mono text-[11px] tabular-nums"
            >
              {stats.totalActive}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="skills">
            <span>Skill Gaps</span>
            <Badge
              variant={missingSkills.length > 0 ? 'accent' : 'secondary'}
              className="font-mono text-[11px] tabular-nums"
            >
              {missingSkills.length > 0
                ? `${missingSkills.length} missing`
                : stats.topSkills.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="queue">
            <span>Apply Queue</span>
            <Badge
              variant="secondary"
              className="font-mono text-[11px] tabular-nums"
            >
              {stats.queuedJobs.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        {/* PANEL 1: OVERVIEW */}
        <TabsContent value="overview">
          <div className="grid gap-5 lg:grid-cols-12">
            {/* LEFT 8 COLS: BOARDS + ROLE DEMAND */}
            <div className="space-y-5 lg:col-span-8">
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-border">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <CardTitle className="text-sm">Jobs by Board</CardTitle>
                    <CardDescription>
                      Active jobs vs. average match % · Click a board to filter
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="pb-3">
                  <BoardComparisonChart
                    data={stats.byBoard}
                    onSelectBoard={onSelectBoardFilter}
                  />
                </CardContent>

                <div className="analytics-board-grid grid divide-y divide-border border-t border-border md:divide-x md:divide-y-0">
                  {stats.byBoard.map((board) => (
                    <div
                      key={board.source}
                      className="analytics-board-card gap-3 p-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <BoardLogo
                          source={board.source}
                          theme={theme}
                          size="md"
                        />
                        <Badge
                          variant="outline"
                          className="font-mono text-[11px] tabular-nums"
                        >
                          {board.liveCount > 0
                            ? `${board.liveCount} live`
                            : board.status}
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <div>
                            <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                              {board.count}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {board.sharePct}% share
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-mono text-base font-semibold tabular-nums text-foreground">
                              {board.avgMatch}%
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              avg match
                            </div>
                          </div>
                        </div>
                        <Progress
                          value={board.sharePct}
                          aria-label={`${board.label} share ${board.sharePct}%`}
                        />
                      </div>

                      <div className="min-w-0 border-t border-border pt-3">
                        {board.topJob ? (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenJobInExplorer(board.topJob!.id)
                            }
                            className="w-full text-left transition-opacity hover:opacity-80"
                          >
                            <div className="font-mono text-[11px] font-medium tabular-nums text-muted-foreground">
                              Top match ({board.topJob.matchScore}%)
                            </div>
                            <div className="mt-0.5 line-clamp-1 text-xs font-semibold text-foreground">
                              {board.topJob.title}
                            </div>
                            <div className="line-clamp-1 text-[11px] text-muted-foreground">
                              {board.topJob.company} • Exp:{' '}
                              {board.topJob.experienceRequired}
                            </div>
                          </button>
                        ) : (
                          <p className="text-xs text-muted-foreground">
                            No jobs loaded yet for {board.label}.
                          </p>
                        )}
                      </div>

                      <div>
                        <Button
                          type="button"
                          variant="secondary"
                          className="w-full"
                          onClick={() => onSelectBoardFilter(board.source)}
                        >
                          <span>View {board.label} Jobs</span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* ROLE DEMAND */}
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-border">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Briefcase
                        className="h-4 w-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <CardTitle className="text-sm">Role Demand</CardTitle>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {stats.roleDemand.length} tracked roles
                    </span>
                  </div>
                </CardHeader>

                <CardContent>
                  <RoleDemandChart data={visibleRoles} />
                </CardContent>

                {stats.roleDemand.length > ROLE_PREVIEW_LIMIT && (
                  <CardFooter>
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => setShowAllRoles((prev) => !prev)}
                    >
                      {showAllRoles ? (
                        <>
                          <ChevronUp
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Show top {ROLE_PREVIEW_LIMIT} roles</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Show all {stats.roleDemand.length} roles</span>
                        </>
                      )}
                    </Button>
                  </CardFooter>
                )}
              </Card>
            </div>

            {/* RIGHT 4 COLS: PIPELINE FUNNEL + EXPERIENCE & WORK SETUP */}
            <div className="space-y-5 lg:col-span-4">
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-border">
                  <CardTitle className="text-sm">Application Funnel</CardTitle>
                  <CardDescription>
                    Conversion from discovered listings to active applications
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ApplicationFunnelChart data={funnelRows} />
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <CardHeader className="border-b border-border">
                  <div className="flex items-center gap-2">
                    <Award
                      className="h-4 w-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <CardTitle className="text-sm">
                      Experience &amp; Work Setup
                    </CardTitle>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {expRows.map((row) => (
                      <div key={row.label} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-muted-foreground">
                            {row.label}
                          </span>
                          <span className="shrink-0 font-mono font-semibold tabular-nums text-foreground">
                            {row.count} ({row.pct}%)
                          </span>
                        </div>
                        <Progress
                          value={row.pct}
                          indicatorClassName={row.indicatorClass}
                          aria-label={`${row.label}: ${row.pct}%`}
                        />
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground">
                        Work Setup Split
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                        {stats.totalActive} total
                      </span>
                    </div>
                    <WorkSetupDonutChart
                      data={stats.workTypes}
                      totalActive={stats.totalActive}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* PANEL 2: SKILL GAPS */}
        <TabsContent value="skills">
          <Card className="overflow-hidden">
            <CardHeader className="border-b border-border">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <CardTitle className="text-sm">
                    Top Requested Skills vs {activeProfile.name}&apos;s Profile
                  </CardTitle>
                  <CardDescription>
                    Add missing skills you already possess to rescore active
                    listings immediately.
                  </CardDescription>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { key: 'all', label: `All (${stats.topSkills.length})` },
                      {
                        key: 'missing',
                        label: `Missing (${missingSkills.length})`,
                      },
                      {
                        key: 'matched',
                        label: `Matched (${matchedSkills.length})`,
                      },
                    ] as const
                  ).map((item) => {
                    const active = skillFilter === item.key;
                    return (
                      <Button
                        key={item.key}
                        type="button"
                        size="sm"
                        variant={active ? 'default' : 'secondary'}
                        onClick={() => setSkillFilter(item.key)}
                      >
                        {item.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </CardHeader>

            {stats.topSkills.length === 0 ? (
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  Scan jobs first to analyze requested skills across JobStreet,
                  LinkedIn, and Indeed.
                </p>
              </CardContent>
            ) : (
              <div>
                {(skillFilter === 'all' || skillFilter === 'missing') && (
                  <div>
                    <div className="border-b border-border px-4 py-2.5 text-xs font-semibold text-foreground sm:px-5">
                      Missing From Profile ({missingSkills.length})
                    </div>
                    {missingSkills.length === 0 ? (
                      <p className="px-4 py-4 text-xs text-muted-foreground sm:px-5">
                        ✓ You already match all top {stats.topSkills.length}{' '}
                        requested skills.
                      </p>
                    ) : (
                      <div className="divide-y divide-border">
                        {missingSkills.map((item) => (
                          <div
                            key={item.skill}
                            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5"
                          >
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-foreground">
                                  {item.skill}
                                </span>
                                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                                  {item.count} jobs ({item.pct}%)
                                </span>
                              </div>
                              <Progress
                                value={item.pct}
                                aria-label={`${item.skill} demand ${item.pct}%`}
                              />
                            </div>

                            <Button
                              type="button"
                              size="sm"
                              onClick={() => onAddSkillToProfile(item.skill)}
                            >
                              <Plus
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Add</span>
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {(skillFilter === 'all' || skillFilter === 'matched') && (
                  <div
                    className={cn(
                      skillFilter === 'all' && 'border-t border-border'
                    )}
                  >
                    <div className="border-b border-border px-4 py-2.5 text-xs font-semibold text-foreground sm:px-5">
                      Matched Skills ({matchedSkills.length})
                    </div>
                    {matchedSkills.length === 0 ? (
                      <p className="px-4 py-4 text-xs text-muted-foreground sm:px-5">
                        None of the top requested skills match your profile yet.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2 p-4 sm:p-5">
                        {matchedSkills.map((item) => (
                          <Badge
                            key={item.skill}
                            variant="success"
                            className="gap-1.5 px-2.5 py-1.5 text-xs"
                          >
                            <Check
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item.skill}</span>
                            <span className="font-mono text-[11px] tabular-nums opacity-80">
                              {item.count} ({item.pct}%)
                            </span>
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </Card>
        </TabsContent>

        {/* PANEL 3: APPLY QUEUE */}
        <TabsContent value="queue">
          <AutoApplyBlueprintPanel
            queuedJobs={stats.queuedJobs}
            activeProfile={activeProfile}
            config={autoApplyConfig}
            theme={theme}
            isDesktopApp={isDesktopApp}
            onUpdateConfig={onUpdateAutoApplyConfig}
            onQueueTopChoices={onQueueTopChoices}
            onRemoveQueuedJob={onToggleQueueJob}
            onOpenApplyModal={onOpenApplyModal}
            onOpenJobInExplorer={onOpenJobInExplorer}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
