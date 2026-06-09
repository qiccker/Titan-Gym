import { Flame, Users2, Clock } from "lucide-react";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
import { fetchTodayClasses } from "@/lib/api/classes";
import { Skeleton } from "@/components/ui/skeleton";

export default function ClassSchedule() {
  const { data: classes, loading, error } = useSupabaseQuery(fetchTodayClasses);

  return (
    <div className="glass-card animate-fade-up p-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Tonight's grid
          </div>
          <h3 className="mt-1 text-xl font-semibold">Class schedule</h3>
        </div>
        <button className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground transition hover:border-primary/30 hover:text-foreground">
          Manage
        </button>
      </div>

      <ul className="mt-5 space-y-2.5">
        {loading ? (
          <>
            <Skeleton className="h-20 w-full rounded-xl bg-white/5" />
            <Skeleton className="h-20 w-full rounded-xl bg-white/5" />
            <Skeleton className="h-20 w-full rounded-xl bg-white/5" />
          </>
        ) : error || !classes ? (
          <div className="text-sm text-destructive">Failed to load classes</div>
        ) : (
          classes.map((c) => {
            const pct = Math.round((c.booked / c.capacity) * 100);
            const full = c.booked >= c.capacity;
            return (
              <li
                key={c.id || c.name}
                className="group flex items-center gap-4 rounded-xl border border-border bg-white/[0.02] p-3.5 transition hover:border-primary/30"
              >
                <div className="flex w-14 flex-col items-center justify-center rounded-lg bg-white/[0.04] py-2">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <div className="mt-1 font-mono text-sm font-semibold">{c.time}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-semibold">{c.name}</span>
                    {c.is_hot && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold text-accent">
                        <Flame className="h-2.5 w-2.5" />
                        HOT
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">
                    Coach {c.coach_name}
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full ${full ? "bg-destructive" : "bg-primary"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1 text-xs">
                    <Users2 className="h-3 w-3 text-muted-foreground" />
                    <span className="font-mono font-semibold">
                      {c.booked}
                      <span className="text-muted-foreground">/{c.capacity}</span>
                    </span>
                  </div>
                  <div
                    className={`mt-1 text-[10px] uppercase tracking-wider ${
                      full ? "text-destructive" : "text-accent"
                    }`}
                  >
                    {full ? "Full" : "Open"}
                  </div>
                </div>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
