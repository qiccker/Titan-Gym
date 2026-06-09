import { Users, TrendingUp, Activity, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";

const stats = [
  {
    label: "Active Members",
    value: "2,847",
    delta: "+12.4%",
    up: true,
    icon: Users,
    sub: "vs last month",
    accent: true,
  },
  {
    label: "Check-ins Today",
    value: "486",
    delta: "+8.1%",
    up: true,
    icon: Activity,
    sub: "Peak at 18:30",
  },
  {
    label: "Monthly Revenue",
    value: "$84.2K",
    delta: "+3.6%",
    up: true,
    icon: DollarSign,
    sub: "MRR growth",
  },
  {
    label: "Retention Rate",
    value: "92.8%",
    delta: "-0.4%",
    up: false,
    icon: TrendingUp,
    sub: "90-day window",
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s, i) => {
        const Icon = s.icon;
        const Trend = s.up ? ArrowUpRight : ArrowDownRight;
        return (
          <div
            key={s.label}
            className="glass-card glass-card-hover animate-fade-up p-5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  s.accent
                    ? "bg-primary text-primary-foreground accent-glow"
                    : "bg-white/[0.04] text-accent"
                }`}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={2} />
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-semibold ${
                  s.up
                    ? "border-primary/30 bg-primary/10 text-accent"
                    : "border-destructive/30 bg-destructive/10 text-destructive"
                }`}
              >
                <Trend className="h-3 w-3" />
                {s.delta}
              </span>
            </div>

            <div className="mt-5">
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {s.label}
              </div>
              <div className="mt-1.5 font-display text-3xl font-semibold tracking-tight">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{s.sub}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
