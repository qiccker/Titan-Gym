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
  ShoppingBag,
  TicketPercent,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

function NavItem({ icon: Icon, label, to, onClick }) {
  // If no 'to' is provided (like Sign Out), render a button instead of NavLink
  if (!to) {
    return (
      <button
        onClick={onClick}
        className="group relative flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground transition-all duration-300 hover:bg-white/10 hover:text-destructive"
        title={label}
      >
        <Icon className="h-5 w-5 transition-transform group-hover:scale-110" strokeWidth={1.75} />
        <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-xs font-medium opacity-0 shadow-xl backdrop-blur transition-opacity group-hover:opacity-100 z-50">
          {label}
        </span>
      </button>
    );
  }

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group relative flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 ${
          isActive
            ? "bg-primary/20 text-primary shadow-[0_0_15px_rgba(255,255,255,0.1)] ring-1 ring-primary/30"
            : "text-muted-foreground hover:bg-white/10 hover:text-foreground"
        }`
      }
      title={label}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 h-5 w-[3px] -translate-x-4 rounded-r-md bg-primary shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
          )}
          <Icon className={`h-5 w-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} strokeWidth={isActive ? 2 : 1.75} />
          <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-xs font-medium opacity-0 shadow-xl backdrop-blur transition-opacity group-hover:opacity-100 z-50">
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  const { user, signOut } = useAuth();
  // We assume admin by default, unless explicitly set to customer
  const isCustomer = user?.user_metadata?.role === 'customer';

  const primaryNav = [
    { icon: LayoutDashboard, label: "Overview", to: "/" },
    ...(!isCustomer ? [{ icon: Users, label: "Members", to: "/members" }] : []),
    { icon: CalendarRange, label: "Classes", to: "/classes" },
    ...(!isCustomer ? [
      { icon: Dumbbell, label: "Equipment", to: "/equipment" },
      { icon: CreditCard, label: "Finance", to: "/finance" },
    ] : [
      { icon: TicketPercent, label: "Membership", to: "/membership" },
    ]),
    { icon: ShoppingBag, label: "Store", to: "/store" },
  ];

  const secondaryNav = [
    { icon: Settings, label: "Settings", to: "/settings" },
  ];

  return (
    <aside className="fixed inset-y-4 left-4 z-40 flex w-[72px] flex-col items-center rounded-2xl border border-white/10 bg-black/40 py-6 backdrop-blur-2xl shadow-2xl">
      {/* Logo */}
      <div className="relative mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground shadow-lg shadow-primary/20 ring-1 ring-white/20">
        <span className="font-extrabold tracking-tighter text-xl">T</span>
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-background bg-emerald-500 animate-pulse" />
      </div>

      {/* Navigation (Equally Spaced) */}
      <nav className="flex w-full flex-col items-center gap-4">
        {primaryNav.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
        <div className="my-1 h-px w-8 bg-white/10" />
        {secondaryNav.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto flex w-full flex-col items-center pt-4 border-t border-white/10">
        <NavItem icon={LogOut} label="Sign out" onClick={signOut} />
      </div>
    </aside>
  );
}
