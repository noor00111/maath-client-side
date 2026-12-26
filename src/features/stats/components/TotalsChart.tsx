"use client";

import type { ReactNode } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/cn";

export type ChartBar = {
  key: string;
  label: string;
  title: string;
  value: number;
  detail: string;
  current?: boolean;
};

const colors = {
  bar: "#7ba36b",
  current: "#0f3522",
  grid: "#dfe7da",
  tick: "#536257",
  cursor: "#f4f7f1",
};

type TooltipArgs = {
  active?: boolean;
  payload?: readonly { payload?: unknown }[];
};

function ChartTooltip({ active, payload }: TooltipArgs) {
  const bar = payload?.[0]?.payload as ChartBar | undefined;
  if (!active || !bar) return null;

  return (
    <div className="card px-3 py-2 text-sm">
      <p className="font-semibold">{bar.title}</p>
      <p className="text-ink-soft">{bar.detail}</p>
    </div>
  );
}

type TotalsChartProps = {
  title: string;
  summary: string;
  bars: ChartBar[];
  formatTick?: (value: number) => string;
  emptyText: string;
  tall?: boolean;
  figure?: ReactNode;
};

export function TotalsChart({ title, summary, bars, formatTick, emptyText, tall = false, figure }: TotalsChartProps) {
  const filled = bars.filter((bar) => bar.value > 0);

  return (
    <figure className="card flex min-w-0 flex-col gap-5 p-5 sm:p-6">
      <figcaption className="flex flex-col gap-1">
        <span className="title-sm block">{title}</span>
        {figure && <span className="figure-lg py-1">{figure}</span>}
        <span className="text-ink-soft">{filled.length > 0 ? summary : emptyText}</span>
      </figcaption>

      <div aria-hidden="true" className={cn("relative flex-1", tall ? "min-h-80" : "min-h-64")}>
        <div className="absolute inset-0">
          <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height: tall ? 320 : 256 }}>
            <BarChart data={bars} margin={{ top: 8, right: 4, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke={colors.grid} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
                minTickGap={10}
                tick={{ fill: colors.tick, fontSize: 12 }}
              />
              <YAxis
                width={formatTick ? 72 : 32}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                tickFormatter={formatTick}
                tick={{ fill: colors.tick, fontSize: 12 }}
              />
              <Tooltip cursor={{ fill: colors.cursor }} content={ChartTooltip} />
              <Bar dataKey="value" isAnimationActive={false} radius={[5, 5, 0, 0]} maxBarSize={36}>
                {bars.map((bar) => (
                  <Cell key={bar.key} fill={bar.current ? colors.current : colors.bar} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <ul className="sr-only">
        {filled.map((bar) => (
          <li key={bar.key}>
            {bar.title}: {bar.detail}
          </li>
        ))}
      </ul>
    </figure>
  );
}
