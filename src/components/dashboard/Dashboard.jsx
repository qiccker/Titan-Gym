import Topbar from "./Topbar";
import StatCards from "./StatCards";
import PerformanceChart from "./PerformanceChart";
import MembershipBreakdown from "./MembershipBreakdown";
import FacilityAccess from "./FacilityAccess";
import ClassSchedule from "./ClassSchedule";

export default function Dashboard() {
  return (
    <>
      <Topbar title="Good evening, Commander" subtitle="Facility running at 94% efficiency · 12 active sessions in progress" />
      <StatCards />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <PerformanceChart />
        <MembershipBreakdown />
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <FacilityAccess />
        <ClassSchedule />
      </div>
    </>
  );
}
