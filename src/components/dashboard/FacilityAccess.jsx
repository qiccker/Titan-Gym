import { Fingerprint, ScanLine, ShieldCheck, DoorOpen, AlertTriangle } from "lucide-react";

const gates = [
  { id: "GATE-01", zone: "Main Entrance", status: "online", load: 78 },
  { id: "GATE-02", zone: "Pool & Spa", status: "online", load: 42 },
  { id: "GATE-03", zone: "Powerlifting Hall", status: "online", load: 91 },
  { id: "GATE-04", zone: "Members Lounge", status: "maintenance", load: 0 },
];

const recent = [
  { name: "Marcus Vale", id: "TM-2148", time: "19:42", zone: "Powerlifting", ok: true },
  { name: "Iris Tanaka", id: "TM-1097", time: "19:39", zone: "Main", ok: true },
  { name: "Unknown badge", id: "—", time: "19:37", zone: "Pool", ok: false },
  { name: "Damon Ortiz", id: "TM-3382", time: "19:31", zone: "Main", ok: true },
];

export default function FacilityAccess() {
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
        {gates.map((g) => {
          const online = g.status === "online";
          return (
            <div
              key={g.id}
              className="group relative overflow-hidden rounded-xl border border-border bg-white/[0.025] p-4 transition hover:border-primary/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DoorOpen className={`h-4 w-4 ${online ? "text-accent" : "text-muted-foreground"}`} />
                  <span className="text-xs font-mono text-muted-foreground">{g.id}</span>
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
                    {online ? `${g.load}%` : "Offline"}
                  </span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={`h-full rounded-full ${online ? "bg-primary" : "bg-destructive/60"}`}
                    style={{ width: `${online ? g.load : 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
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
        <ul className="divide-y divide-border rounded-xl border border-border bg-white/[0.02]">
          {recent.map((r, i) => (
            <li key={i} className="flex items-center gap-3 px-3.5 py-2.5">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                  r.ok ? "bg-primary/15 text-accent" : "bg-destructive/15 text-destructive"
                }`}
              >
                {r.ok ? <ScanLine className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{r.name}</div>
                <div className="text-[11px] text-muted-foreground">
                  {r.id} · {r.zone}
                </div>
              </div>
              <div className="font-mono text-xs text-muted-foreground">{r.time}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
