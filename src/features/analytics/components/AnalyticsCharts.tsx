'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Label,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts';
import { JobSource } from '@/types/job';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

export interface BoardChartDatum {
  source: JobSource;
  label: string;
  count: number;
  liveCount: number;
  sharePct: number;
  avgMatch: number;
}

export interface RoleChartDatum {
  role: string;
  count: number;
  avgMatch: number;
  fitCount: number;
  pct: number;
}

export interface FunnelChartDatum {
  label: string;
  count: number;
  pct: number;
}

export interface WorkSetupChartDatum {
  label: string;
  count: number;
  pct: number;
  fill: string;
}

const boardChartConfig: ChartConfig = {
  count: {
    label: 'Active Jobs',
    color: 'var(--chart-1)',
  },
  avgMatch: {
    label: 'Avg Match %',
    color: 'var(--chart-2)',
  },
};

export function BoardComparisonChart({
  data,
  onSelectBoard,
}: {
  data: BoardChartDatum[];
  onSelectBoard?: (source: JobSource) => void;
}) {
  const hasData = data.some((d) => d.count > 0);

  if (!hasData) {
    return (
      <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
        Run a scan to compare live listings across JobStreet, LinkedIn, and Indeed.
      </div>
    );
  }

  return (
    <ChartContainer config={boardChartConfig} className="h-[220px] w-full">
      <BarChart
        data={data}
        margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
        barGap={6}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <YAxis
          yAxisId="left"
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
          width={36}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          domain={[0, 100]}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v}%`}
          width={40}
        />
        <ChartTooltip
          cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
          content={
            <ChartTooltipContent
              formatter={(value, name) =>
                name === 'Avg Match %' ? `${value}%` : `${value} jobs`
              }
            />
          }
        />
        <Bar
          yAxisId="left"
          dataKey="count"
          fill="var(--color-count)"
          radius={[5, 5, 0, 0]}
          maxBarSize={42}
          className={onSelectBoard ? 'cursor-pointer' : undefined}
          onClick={(entry) => {
            const source = (entry as unknown as { source?: JobSource })?.source;
            if (source && onSelectBoard) onSelectBoard(source);
          }}
        />
        <Bar
          yAxisId="right"
          dataKey="avgMatch"
          fill="var(--color-avgMatch)"
          radius={[5, 5, 0, 0]}
          maxBarSize={42}
        />
      </BarChart>
    </ChartContainer>
  );
}

const roleChartConfig: ChartConfig = {
  count: {
    label: 'Jobs',
    color: 'var(--chart-1)',
  },
};

export function RoleDemandChart({ data }: { data: RoleChartDatum[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-[180px] items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
        Run a scan to visualize role demand across your target roles.
      </div>
    );
  }

  const chartHeight = Math.max(190, data.length * 38 + 20);

  return (
    <ChartContainer
      config={roleChartConfig}
      className="w-full"
      style={{ height: `${chartHeight}px` }}
    >
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 20, left: 4, bottom: 4 }}
      >
        <CartesianGrid horizontal={false} strokeDasharray="3 3" />
        <XAxis
          type="number"
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          type="category"
          dataKey="role"
          width={140}
          tickLine={false}
          axisLine={false}
          tickFormatter={(val: string) =>
            val.length > 20 ? `${val.slice(0, 19)}…` : val
          }
        />
        <ChartTooltip
          cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
          content={
            <ChartTooltipContent
              formatter={(value, _name, item) => {
                const payload = item.payload as
                  | { avgMatch?: number; fitCount?: number }
                  | undefined;
                return `${value} jobs · ${payload?.avgMatch ?? 0}% avg · ${payload?.fitCount ?? 0} fit`;
              }}
            />
          }
        />
        <Bar
          dataKey="count"
          fill="var(--color-count)"
          radius={[0, 5, 5, 0]}
          barSize={18}
        />
      </BarChart>
    </ChartContainer>
  );
}

const funnelChartConfig: ChartConfig = {
  count: {
    label: 'Listings',
    color: 'var(--chart-3)',
  },
};

export function ApplicationFunnelChart({
  data,
}: {
  data: FunnelChartDatum[];
}) {
  return (
    <ChartContainer config={funnelChartConfig} className="h-[220px] w-full">
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 18, left: 4, bottom: 4 }}
      >
        <CartesianGrid horizontal={false} strokeDasharray="3 3" />
        <XAxis
          type="number"
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          type="category"
          dataKey="label"
          width={98}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip
          cursor={{ fill: 'var(--muted)', opacity: 0.4 }}
          content={
            <ChartTooltipContent
              formatter={(value, _name, item) => {
                const pct = (item.payload as { pct?: number } | undefined)?.pct;
                return `${value} (${pct ?? 0}%)`;
              }}
            />
          }
        />
        <Bar dataKey="count" radius={[0, 5, 5, 0]} barSize={16}>
          {data.map((entry, idx) => (
            <Cell
              key={entry.label}
              fill={
                idx === 1
                  ? 'var(--chart-2)'
                  : idx === 4
                    ? 'var(--chart-1)'
                    : idx === 5
                      ? 'var(--chart-5)'
                      : 'var(--chart-3)'
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

const workSetupChartConfig: ChartConfig = {
  Remote: { label: 'Remote', color: 'var(--chart-2)' },
  Hybrid: { label: 'Hybrid', color: 'var(--chart-1)' },
  Onsite: { label: 'Onsite', color: 'var(--chart-4)' },
  'Not Specified': { label: 'Not Specified', color: 'var(--chart-5)' },
};

export function WorkSetupDonutChart({
  data,
  totalActive,
}: {
  data: WorkSetupChartDatum[];
  totalActive: number;
}) {
  const nonZero = data.filter((d) => d.count > 0);

  if (nonZero.length === 0) {
    return (
      <div className="flex h-[180px] items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
        No work setup data yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <ChartContainer
        config={workSetupChartConfig}
        className="mx-auto h-[180px] w-full max-w-[220px]"
      >
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={
              <ChartTooltipContent
                hideLabel
                formatter={(value, _name, item) => {
                  const pct = (item.payload as { pct?: number } | undefined)?.pct;
                  return `${value} (${pct ?? 0}%)`;
                }}
              />
            }
          />
          <Pie
            data={nonZero}
            dataKey="count"
            nameKey="label"
            innerRadius={52}
            outerRadius={76}
            strokeWidth={2}
            stroke="var(--card)"
          >
            {nonZero.map((entry) => (
              <Cell key={entry.label} fill={entry.fill} />
            ))}
            <Label
              content={({ viewBox }) => {
                if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) - 4}
                        className="fill-foreground font-mono text-xl font-semibold tabular-nums"
                      >
                        {totalActive}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 14}
                        className="fill-muted-foreground text-[11px]"
                      >
                        active
                      </tspan>
                    </text>
                  );
                }
                return null;
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
        {data.map((wt) => (
          <div key={wt.label} className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 truncate">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: wt.fill }}
                aria-hidden="true"
              />
              <span className="truncate text-muted-foreground">{wt.label}</span>
            </span>
            <span className="font-mono font-semibold tabular-nums text-foreground">
              {wt.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
