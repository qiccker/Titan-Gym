import { useState, useEffect } from "react";
import Topbar from "../components/dashboard/Topbar";
import { User, Building, Bell, Palette, Save, Loader2, ShieldCheck, Mail, Globe, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

export default function Settings() {
  const { user } = useAuth();
  const isCustomer = user?.user_metadata?.role === 'customer';
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);

  // Settings State
  const [settings, setSettings] = useState({
    // Profile
    fullName: isCustomer ? "Customer User" : "Admin User",
    email: user?.email || "user@titan.com",
    role: isCustomer ? "Gym Member" : "System Administrator",
    // Gym
    gymName: "Titan Gym & Fitness",
    currency: "USD ($)",
    timezone: "America/New_York",
    address: "123 Fitness Ave, NY",
    // Notifications
    emailAlerts: true,
    paymentReminders: true,
    newMemberAlerts: false,
    // Appearance
    theme: "dark",
    compactMode: false,
  });

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem(`titan_settings_${isCustomer ? 'customer' : 'admin'}`);
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, [isCustomer]);

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    setIsSaving(true);
    // Mock API call
    setTimeout(() => {
      localStorage.setItem(`titan_settings_${isCustomer ? 'customer' : 'admin'}`, JSON.stringify(settings));
      toast.success("Settings saved successfully!");
      setIsSaving(false);
    }, 600);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    ...(!isCustomer ? [{ id: "gym", label: "Gym Preferences", icon: Building }] : []),
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <>
      <Topbar title="System Settings" subtitle="Manage your account, preferences, and gym details" />
      
      <div className="mt-6 flex flex-col lg:flex-row gap-8 max-w-6xl">
        
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 flex-shrink-0 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 hide-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium whitespace-nowrap ${
                  isActive 
                    ? "bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(var(--primary),0.1)]" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground border border-transparent"
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 glass-card p-6 sm:p-8 min-h-[500px]">
          
          {/* PROFILE SETTINGS */}
          {activeTab === "profile" && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h3 className="text-xl font-semibold mb-1">Profile Settings</h3>
                <p className="text-sm text-muted-foreground">Manage your personal account details.</p>
              </div>
              
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-9 bg-white/[0.02] border-white/10" value={settings.fullName} onChange={e => handleChange("fullName", e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input type="email" className="pl-9 bg-white/[0.02] border-white/10" value={settings.email} onChange={e => handleChange("email", e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Role</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input disabled className="pl-9 bg-white/[0.01] border-white/5 opacity-70" value={settings.role} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Contact super-admin to change role.</p>
                </div>
              </div>
            </div>
          )}

          {/* GYM PREFERENCES */}
          {activeTab === "gym" && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h3 className="text-xl font-semibold mb-1">Gym Preferences</h3>
                <p className="text-sm text-muted-foreground">Configure your facility's global details.</p>
              </div>
              
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Gym Name</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-9 bg-white/[0.02] border-white/10" value={settings.gymName} onChange={e => handleChange("gymName", e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Base Currency</label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-white/10 bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={settings.currency}
                    onChange={e => handleChange("currency", e.target.value)}
                  >
                    <option value="USD ($)">USD ($)</option>
                    <option value="EUR (€)">EUR (€)</option>
                    <option value="GBP (£)">GBP (£)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Timezone</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-9 bg-white/[0.02] border-white/10" value={settings.timezone} onChange={e => handleChange("timezone", e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Facility Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-9 bg-white/[0.02] border-white/10" value={settings.address} onChange={e => handleChange("address", e.target.value)} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h3 className="text-xl font-semibold mb-1">Notifications</h3>
                <p className="text-sm text-muted-foreground">Choose what alerts you want to receive.</p>
              </div>
              
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors cursor-pointer">
                  <div className="space-y-0.5">
                    <h4 className="font-medium">System Alerts</h4>
                    <p className="text-sm text-muted-foreground">Receive emails for system updates and reports.</p>
                  </div>
                  <input type="checkbox" className="h-5 w-5 accent-primary" checked={settings.emailAlerts} onChange={e => handleChange("emailAlerts", e.target.checked)} />
                </label>
                
                <label className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors cursor-pointer">
                  <div className="space-y-0.5">
                    <h4 className="font-medium">Payment Reminders</h4>
                    <p className="text-sm text-muted-foreground">Notify me when member payments are overdue.</p>
                  </div>
                  <input type="checkbox" className="h-5 w-5 accent-primary" checked={settings.paymentReminders} onChange={e => handleChange("paymentReminders", e.target.checked)} />
                </label>
                
                <label className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors cursor-pointer">
                  <div className="space-y-0.5">
                    <h4 className="font-medium">New Member Signups</h4>
                    <p className="text-sm text-muted-foreground">Alert me immediately when a new member joins.</p>
                  </div>
                  <input type="checkbox" className="h-5 w-5 accent-primary" checked={settings.newMemberAlerts} onChange={e => handleChange("newMemberAlerts", e.target.checked)} />
                </label>
              </div>
            </div>
          )}

          {/* APPEARANCE */}
          {activeTab === "appearance" && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h3 className="text-xl font-semibold mb-1">Appearance</h3>
                <p className="text-sm text-muted-foreground">Customize how the dashboard looks and feels.</p>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="text-xs font-semibold uppercase text-muted-foreground">Theme Preference</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <button onClick={() => handleChange("theme", "dark")} className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${settings.theme === 'dark' ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30'}`}>
                      <div className="h-10 w-full bg-[#0a0a0a] rounded-md border border-white/10 mb-2"></div>
                      <span className="text-sm font-medium">Dark (Default)</span>
                    </button>
                    <button onClick={() => handleChange("theme", "light")} className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${settings.theme === 'light' ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30'}`}>
                      <div className="h-10 w-full bg-[#ffffff] rounded-md border border-gray-200 mb-2"></div>
                      <span className="text-sm font-medium">Light</span>
                    </button>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-white/10">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="space-y-0.5">
                      <h4 className="font-medium">Compact Mode</h4>
                      <p className="text-sm text-muted-foreground">Reduce spacing to fit more content on screen.</p>
                    </div>
                    <input type="checkbox" className="h-5 w-5 accent-primary" checked={settings.compactMode} onChange={e => handleChange("compactMode", e.target.checked)} />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="mt-10 pt-6 border-t border-white/10 flex justify-end">
            <Button onClick={handleSave} disabled={isSaving} className="bg-primary text-primary-foreground min-w-[140px] shadow-[0_0_20px_rgba(var(--primary),0.3)] hover:shadow-[0_0_30px_rgba(var(--primary),0.5)] transition-all">
              {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
              {isSaving ? "Saving..." : "Save Settings"}
            </Button>
          </div>

        </div>
      </div>
    </>
  );
}
