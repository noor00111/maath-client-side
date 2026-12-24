"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type ChartBar = {
  key: string;
  label: string;
  title: string;
  value: number;
  detail: string;
  current?: boolean;
};

const colors = {
  bar: "#9cb687",
  current: "#2f3b27",
  grid: "#e2e5de",
  tick: "#4e5e42",
  cursor: "#f3f4f1",
};

type TooltipArgs = {
  active?: boolean;
  payload?: readonly { payload?: unknown }[];
};

function ChartTooltip({ active, payload }: TooltipArgs) {
  const bar = payload?.[0]?.payload as ChartBar | undefined;
  if (!active || !bar) return null;

  return (
    <div className="rounded-2xl border-2 border-ink bg-white px-3 py-2 text-sm">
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
};

export function TotalsChart({ title, summary, bars, formatTick, emptyText, tall = false }: TotalsChartProps) {
  const filled = bars.filter((bar) => bar.value > 0);

  return (
    <figure className="flex min-w-0 flex-col gap-5 rounded-3xl bg-white p-6 sm:p-8">
      <figcaption className="flex flex-col gap-1">
        <span className="text-xl font-semibold">{title}</span>
        <span className="text-ink-soft">{filled.length > 0 ? summary : emptyText}</span>
      </figcaption>

      <div aria-hidden="true" className={tall ? "h-80" : "h-64"}>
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
              width={48}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
              tickFormatter={formatTick}
              tick={{ fill: colors.tick, fontSize: 12 }}
            />
            <Tooltip cursor={{ fill: colors.cursor }} content={ChartTooltip} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={40}>
              {bars.map((bar) => (
                <Cell key={bar.key} fill={bar.current ? colors.current : colors.bar} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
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
