import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarRange,
  Dumbbell,
  CreditCard,
  BarChart3,
  ShieldCheck,
  Settings,
  LifeBuoy,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const primaryNav = [
  { icon: LayoutDashboard, label: "Overview", to: "/" },
  { icon: Users, label: "Members", to: "/members" },
  { icon: CalendarRange, label: "Classes", to: "/classes" },
  { icon: Dumbbell, label: "Equipment", to: "/equipment" },
  { icon: CreditCard, label: "Finance", to: "/finance" },
];

const secondaryNav = [
  { icon: ShieldCheck, label: "Access", to: "/access" },
  { icon: BarChart3, label: "Analytics", to: "/analytics" },
  { icon: Settings, label: "Settings", to: "/settings" },
];

function NavItem({ icon: Icon, label, to }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group relative flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-200 ${
          isActive
            ? "bg-primary/15 text-accent accent-glow"
            : "text-muted-foreground hover:text-foreground hover:bg-white/5"
        }`
      }
      title={label}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 h-6 w-[2px] -translate-x-3 rounded-full bg-primary accent-glow" />
          )}
          <Icon className="h-5 w-5" strokeWidth={1.75} />
          <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-xs font-medium opacity-0 shadow-xl backdrop-blur transition-opacity group-hover:opacity-100 z-50">
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-4 left-4 z-40 flex w-20 flex-col items-center justify-between rounded-2xl border border-border bg-[oklch(0.2_0.012_130/0.6)] py-6 backdrop-blur-xl">
      <div className="flex flex-col items-center gap-8">
        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground accent-glow">
          <span className="font-extrabold tracking-tighter">T</span>
          <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-primary animate-pulse-dot" />
        </div>
        <nav className="flex flex-col gap-2">
          {primaryNav.map((item) => (
            <NavItem key={item.label} {...item} />
          ))}
        </nav>
      </div>
      <div className="flex flex-col gap-2">
        {secondaryNav.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
        <div className="my-1 h-px w-8 bg-border" />
        <NavItem icon={LogOut} label="Sign out" />
      </div>
    </aside>
  );
}
