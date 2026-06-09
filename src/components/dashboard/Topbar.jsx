import { Search, Bell, Plus } from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse-dot" />
          Titan GMS · Control Deck
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          Good evening, <span className="text-accent">Commander</span>
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Facility running at 94% efficiency · 12 active sessions in progress
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-xl border border-border bg-white/[0.03] px-3 py-2 backdrop-blur md:flex">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search members, classes…"
            className="w-56 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
            ⌘K
          </kbd>
        </div>

        <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/[0.03] text-muted-foreground transition hover:text-foreground">
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
        </button>

        <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 accent-glow">
          <Plus className="h-4 w-4" />
          New Member
        </button>

        <div className="ml-1 flex items-center gap-3 rounded-xl border border-border bg-white/[0.03] py-1.5 pl-1.5 pr-3 backdrop-blur">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-xs font-bold text-accent">
            AX
          </div>
          <div className="hidden text-left leading-tight sm:block">
            <div className="text-xs font-semibold">Alex Stone</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Head Coach
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
