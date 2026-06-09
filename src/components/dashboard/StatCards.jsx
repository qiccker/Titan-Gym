import { Users, TrendingUp, Activity, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
import { fetchDashboardStats } from "@/lib/api/stats";
import { Skeleton } from "@/components/ui/skeleton";

const iconMap = {
  Users,
  Activity,
  DollarSign,
  TrendingUp,
};

export default function StatCards() {
  const { data: stats, loading, error } = useSupabaseQuery(fetchDashboardStats);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card p-5">
            <Skeleton className="h-10 w-10 rounded-xl mb-5 bg-white/5" />
            <Skeleton className="h-4 w-24 mb-2 bg-white/5" />
            <Skeleton className="h-8 w-32 mb-2 bg-white/5" />
            <Skeleton className="h-3 w-20 bg-white/5" />
          </div>
        ))}
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="glass-card p-5 text-sm text-destructive">
        Error loading stats. Check Supabase connection.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s, i) => {
        const Icon = iconMap[s.icon_name] || Activity;
        const Trend = s.delta_up ? ArrowUpRight : ArrowDownRight;
        return (
          <div
            key={s.metric_key}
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
                  s.delta_up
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
              <div className="mt-1 text-xs text-muted-foreground">{s.sub_label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
