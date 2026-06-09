import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, Plus, LogOut, X, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { addMember } from "@/lib/api/members";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

const MOCK_NOTIFICATIONS = [
  { id: 1, text: "New member Jordan Lee joined", time: "2 min ago", unread: true },
  { id: 2, text: "Equipment 'Rogue GHD' needs maintenance", time: "1 hr ago", unread: true },
  { id: 3, text: "Invoice overdue for TM-2290", time: "3 hrs ago", unread: true },
  { id: 4, text: "Class 'HIIT Power' is fully booked", time: "Yesterday", unread: false },
  { id: 5, text: "Monthly report ready for download", time: "2 days ago", unread: false },
];

export default function Topbar({ title, subtitle, badge }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const isCustomer = user?.user_metadata?.role === 'customer';
  const isAdmin = !isCustomer;

  // --- Search ---
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/members?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setSearchOpen(false);
      toast.info(`Searching for "${searchQuery.trim()}"…`);
    }
  };

  // Keyboard shortcut (Ctrl+K)
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // --- Notifications ---
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const notifRef = useRef(null);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const dismissNotif = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // --- New Member Dialog ---
  const [memberDialogOpen, setMemberDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    member_id: "",
    membership_tier: "essential",
  });

  const handleAddMember = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addMember({ ...formData, status: "active" });
      toast.success(`${formData.name} has been registered!`);
      setMemberDialogOpen(false);
      setFormData({ name: "", email: "", member_id: "", membership_tier: "essential" });
    } catch (err) {
      toast.error(err.message || "Failed to add member");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Greeting ---
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const displayName = isCustomer ? "Member" : "Admin";

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse-dot" />
          {badge || (isCustomer ? "Titan GMS · Member Portal" : "Titan GMS · Control Deck")}
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          {title && !title.includes("Commander") ? (
            title
          ) : (
            <>{getGreeting()}, <span className="text-accent">{displayName}</span></>
          )}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {subtitle || "All systems nominal"}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="hidden items-center gap-2 rounded-xl border border-border bg-white/[0.03] px-3 py-2 backdrop-blur md:flex">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            ref={searchRef}
            placeholder="Search members, classes…"
            className="w-56 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
          />
          <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
            ⌘K
          </kbd>
        </div>

        {/* Notifications Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/[0.03] text-muted-foreground transition hover:text-foreground"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-12 z-50 w-80 rounded-xl border border-border bg-background/95 p-0 shadow-2xl backdrop-blur-xl animate-fade-up">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="text-sm font-semibold">Notifications</span>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-primary hover:underline">
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="py-8 text-center text-sm text-muted-foreground">All caught up! 🎉</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`flex items-start gap-3 px-4 py-3 border-b border-border last:border-0 transition ${n.unread ? "bg-primary/5" : ""}`}
                    >
                      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.unread ? "bg-primary" : "bg-transparent"}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm leading-snug">{n.text}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{n.time}</p>
                      </div>
                      <button onClick={() => dismissNotif(n.id)} className="shrink-0 text-muted-foreground hover:text-foreground">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* New Member Button (Admin only) */}
        {isAdmin && (
          <button
            onClick={() => setMemberDialogOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 accent-glow"
          >
            <Plus className="h-4 w-4" />
            New Member
          </button>
        )}

        {/* User Pill */}
        <div className="ml-1 flex items-center gap-3 rounded-xl border border-border bg-white/[0.03] py-1.5 pl-1.5 pr-3 backdrop-blur">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-xs font-bold text-accent uppercase">
            {user?.email?.substring(0, 2) || "OP"}
          </div>
          <div className="hidden text-left leading-tight sm:block">
            <div className="text-xs font-semibold truncate max-w-[120px]">
              {user?.email || "Operator"}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
              {isCustomer ? "Member" : "Administrator"}
            </div>
          </div>
          <button
            onClick={signOut}
            className="ml-2 rounded-lg p-1.5 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
            title="Sign Out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* New Member Dialog */}
      <Dialog open={memberDialogOpen} onOpenChange={setMemberDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Register New Member</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddMember} className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label htmlFor="topbar-name" className="text-sm font-medium">Full Name</label>
              <Input id="topbar-name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <label htmlFor="topbar-email" className="text-sm font-medium">Email Address</label>
              <Input id="topbar-email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <label htmlFor="topbar-member-id" className="text-sm font-medium">Member ID</label>
              <Input id="topbar-member-id" required placeholder="e.g. TM-8888" value={formData.member_id} onChange={(e) => setFormData({ ...formData, member_id: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <label htmlFor="topbar-tier" className="text-sm font-medium">Membership Tier</label>
              <select
                id="topbar-tier"
                className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                value={formData.membership_tier}
                onChange={(e) => setFormData({ ...formData, membership_tier: e.target.value })}
              >
                <option value="essential">Essential</option>
                <option value="performance">Performance</option>
                <option value="elite">Elite</option>
                <option value="trial">Trial</option>
              </select>
            </div>
            <DialogFooter className="mt-4">
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Save Member"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </header>
  );
}
