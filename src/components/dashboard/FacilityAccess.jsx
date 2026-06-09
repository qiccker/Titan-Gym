import { Fingerprint, ScanLine, ShieldCheck, DoorOpen, AlertTriangle } from "lucide-react";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
import { fetchGates, fetchRecentScans } from "@/lib/api/facilities";
import { Skeleton } from "@/components/ui/skeleton";

export default function FacilityAccess() {
  const { data: gates, loading: loadingGates } = useSupabaseQuery(fetchGates);
  const { data: recent, loading: loadingScans } = useSupabaseQuery(fetchRecentScans);

  return (
    <div className="glass-card animate-fade-up p-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            Facility Access
          </div>
          <h3 className="mt-1 text-xl font-semibold">Live gate control</h3>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-dot" />
          Secure
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {loadingGates ? (
          <>
            <Skeleton className="h-28 w-full rounded-xl bg-white/5" />
            <Skeleton className="h-28 w-full rounded-xl bg-white/5" />
            <Skeleton className="h-28 w-full rounded-xl bg-white/5" />
            <Skeleton className="h-28 w-full rounded-xl bg-white/5" />
          </>
        ) : !gates ? (
          <div className="col-span-2 text-sm text-destructive">Failed to load gates</div>
        ) : (
          gates.map((g) => {
            const online = g.status === "online";
            return (
              <div
                key={g.id || g.gate_id}
                className="group relative overflow-hidden rounded-xl border border-border bg-white/[0.025] p-4 transition hover:border-primary/30"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DoorOpen className={`h-4 w-4 ${online ? "text-accent" : "text-muted-foreground"}`} />
                    <span className="text-xs font-mono text-muted-foreground">{g.gate_id}</span>
                  </div>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      online ? "bg-primary animate-pulse-dot" : "bg-destructive"
                    }`}
                  />
                </div>
                <div className="mt-3 text-sm font-semibold">{g.zone}</div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
                    <span>Load</span>
                    <span className={online ? "text-accent" : ""}>
                      {online ? `${g.load_percent}%` : "Offline"}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full ${online ? "bg-primary" : "bg-destructive/60"}`}
                      style={{ width: `${online ? g.load_percent : 100}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <Fingerprint className="h-3.5 w-3.5 text-accent" />
            Recent scans
          </div>
          <button className="text-[11px] font-semibold text-accent hover:underline">
            View log →
          </button>
        </div>
        
        {loadingScans ? (
          <Skeleton className="h-48 w-full rounded-xl bg-white/5" />
        ) : !recent ? (
          <div className="text-sm text-destructive">Failed to load recent scans</div>
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border bg-white/[0.02]">
            {recent.map((r) => (
              <li key={r.id} className="flex items-center gap-3 px-3.5 py-2.5">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                    r.is_valid ? "bg-primary/15 text-accent" : "bg-destructive/15 text-destructive"
                  }`}
                >
                  {r.is_valid ? <ScanLine className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{r.member_name}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {r.member_code} · {r.zone}
                  </div>
                </div>
                <div className="font-mono text-xs text-muted-foreground">{r.scan_time}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
