import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import StatCards from "./StatCards";
import PerformanceChart from "./PerformanceChart";
import MembershipBreakdown from "./MembershipBreakdown";
import FacilityAccess from "./FacilityAccess";
import ClassSchedule from "./ClassSchedule";

export default function Dashboard() {
  return (
    <div className="min-h-screen text-foreground">
      <Sidebar />
      <main className="ml-28 mr-4 py-6 pl-2 pr-2 md:pr-6">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6">
          <Topbar />
          <StatCards />
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <PerformanceChart />
            <MembershipBreakdown />
          </div>
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <FacilityAccess />
            <ClassSchedule />
          </div>
          <footer className="pt-2 pb-6 text-center text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            TITAN GMS · v3.1 · All systems nominal
          </footer>
        </div>
      </main>
    </div>
  );
}
