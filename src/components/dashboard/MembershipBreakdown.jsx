import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useSupabaseQuery } from "@/hooks/useSupabaseQuery";
import { fetchMembershipBreakdown } from "@/lib/api/stats";
import { Skeleton } from "@/components/ui/skeleton";

export default function MembershipBreakdown() {
  const { data, loading, error } = useSupabaseQuery(fetchMembershipBreakdown);

  // Find the elite percentage for the center display
  const eliteData = data?.find(d => d.name === 'Elite');
  const eliteValue = eliteData ? eliteData.value : 0;

  return (
    <div className="glass-card animate-fade-up p-6">
      <div>
        <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Membership tiers
        </div>
        <h3 className="mt-1 text-xl font-semibold">Plan distribution</h3>
      </div>

      {loading ? (
        <div className="mt-4 flex h-48 items-center justify-center">
          <Skeleton className="h-32 w-32 rounded-full bg-white/5" />
        </div>
      ) : error || !data ? (
        <div className="mt-4 flex h-48 items-center justify-center text-sm text-destructive">
          Error loading breakdown
        </div>
      ) : (
        <>
          <div className="relative mt-4 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Elite
              </div>
              <div className="font-mono text-2xl font-semibold text-accent">{eliteValue}%</div>
            </div>
          </div>

          <ul className="mt-4 space-y-2">
            {data.map((d) => (
              <li key={d.name} className="flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                <span className="text-muted-foreground">{d.name}</span>
                <span className="ml-auto font-mono font-semibold">{d.value}%</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
