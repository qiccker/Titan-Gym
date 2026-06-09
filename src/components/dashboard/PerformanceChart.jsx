import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
import { fetchPerformanceData } from "@/lib/api/stats";
import { Skeleton } from "@/components/ui/skeleton";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover/90 px-3 py-2 text-xs backdrop-blur-xl">
      <div className="mb-1 text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: p.color }}
          />
          <span className="capitalize text-muted-foreground">{p.dataKey}</span>
          <span className="ml-auto font-semibold">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function PerformanceChart() {
  const { data, loading, error } = useSupabaseQuery(fetchPerformanceData);

  return (
    <div className="glass-card animate-fade-up p-6 xl:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Facility Throughput
          </div>
          <h3 className="mt-1 text-xl font-semibold">Weekly performance</h3>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-primary accent-glow" />
            <span className="text-muted-foreground">Check-ins</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="text-muted-foreground">Classes</span>
          </div>
          <div className="ml-2 inline-flex rounded-lg border border-border p-0.5">
            {["1W", "1M", "3M"].map((r, i) => (
              <button
                key={r}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                  i === 0
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 h-72 w-full">
        {loading ? (
          <Skeleton className="w-full h-full rounded-xl bg-white/5" />
        ) : error || !data ? (
          <div className="flex h-full items-center justify-center text-sm text-destructive">
            Failed to load performance data
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="gLime" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ccff00" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#ccff00" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gWhite" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis
                dataKey="day_label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                width={40}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#ccff00", strokeOpacity: 0.2 }} />
              <Area
                type="monotone"
                dataKey="classes"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth={1.5}
                fill="url(#gWhite)"
              />
              <Area
                type="monotone"
                dataKey="checkins"
                stroke="#ccff00"
                strokeWidth={2.25}
                fill="url(#gLime)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
