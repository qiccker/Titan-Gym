import Topbar from "./Topbar";
import StatCards from "./StatCards";
import PerformanceChart from "./PerformanceChart";
import MembershipBreakdown from "./MembershipBreakdown";
import FacilityAccess from "./FacilityAccess";
import ClassSchedule from "./ClassSchedule";
import { useAuth } from "@/contexts/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const isCustomer = user?.user_metadata?.role === 'customer';

  if (isCustomer) {
    return (
      <>
        <Topbar title="Welcome back!" subtitle="Here is your upcoming schedule and gym status" />
        <div className="grid grid-cols-1 gap-5">
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-2">My Upcoming Classes</h3>
            <p className="text-sm text-muted-foreground mb-4">You have 0 classes booked this week.</p>
          </div>
          <ClassSchedule />
        </div>
      </>
    );
  }

  return (
    <>
      <Topbar subtitle="Facility running at 94% efficiency · 12 active sessions in progress" />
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
