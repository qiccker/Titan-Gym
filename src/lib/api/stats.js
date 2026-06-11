import { supabase } from "../supabase";

// Fallback fake stats data
const FALLBACK_STATS = [
  { metric_key: 'active_members', label: 'Active Members', value: '2,847', delta: '+12.4%', delta_up: true, sub_label: 'vs last month', icon_name: 'Users', accent: true },
  { metric_key: 'checkins_today', label: 'Check-ins Today', value: '486', delta: '+8.1%', delta_up: true, sub_label: 'Peak at 18:30', icon_name: 'Activity', accent: false },
  { metric_key: 'monthly_revenue', label: 'Monthly Revenue', value: '₹6.84L', delta: '+3.6%', delta_up: true, sub_label: 'MRR growth', icon_name: 'DollarSign', accent: false },
  { metric_key: 'retention_rate', label: 'Retention Rate', value: '92.8%', delta: '-0.4%', delta_up: false, sub_label: '90-day window', icon_name: 'TrendingUp', accent: false },
];

// Fallback performance data
const FALLBACK_PERFORMANCE = [
  { day_label: 'Mon', checkins: 320, classes: 180 },
  { day_label: 'Tue', checkins: 410, classes: 220 },
  { day_label: 'Wed', checkins: 380, classes: 260 },
  { day_label: 'Thu', checkins: 520, classes: 310 },
  { day_label: 'Fri', checkins: 610, classes: 360 },
  { day_label: 'Sat', checkins: 720, classes: 420 },
  { day_label: 'Sun', checkins: 486, classes: 300 },
];

/**
 * Fetch all dashboard stat cards.
 */
export async function fetchDashboardStats() {
  try {
    const { data, error } = await supabase
      .from("dashboard_stats")
      .select("*")
      .order("id");

    if (error) throw error;
    if (data && data.length > 0) return data;
  } catch (e) {
    console.warn("Using fallback dashboard stats:", e.message);
  }
  return FALLBACK_STATS;
}

/**
 * Fetch weekly/monthly performance data for the chart.
 */
export async function fetchPerformanceData() {
  try {
    const { data, error } = await supabase
      .from("performance_data")
      .select("*")
      .order("id");

    if (error) throw error;
    if (data && data.length > 0) return data;
  } catch (e) {
    console.warn("Using fallback performance data:", e.message);
  }
  return FALLBACK_PERFORMANCE;
}

/**
 * Fetch membership tier distribution (aggregated from members table).
 */
export async function fetchMembershipBreakdown() {
  try {
    const { data, error } = await supabase
      .from("titan_members")
      .select("membership_tier");

    if (error) throw error;

    if (data && data.length > 0) {
      const tierCounts = {};
      let total = 0;
      data.forEach((m) => {
        tierCounts[m.membership_tier] = (tierCounts[m.membership_tier] || 0) + 1;
        total++;
      });

      const tierColors = {
        elite: "#ccff00",
        performance: "#7aa800",
        essential: "#3d5400",
        trial: "rgba(255,255,255,0.18)",
      };

      const tierLabels = {
        elite: "Elite",
        performance: "Performance",
        essential: "Essential",
        trial: "Trial",
      };

      return Object.entries(tierCounts).map(([tier, count]) => ({
        name: tierLabels[tier] || tier,
        value: total > 0 ? Math.round((count / total) * 100) : 0,
        color: tierColors[tier] || "#666",
      }));
    }
  } catch (e) {
    console.warn("Using fallback membership breakdown:", e.message);
  }

  // Fallback breakdown
  return [
    { name: "Elite", value: 35, color: "#ccff00" },
    { name: "Performance", value: 30, color: "#7aa800" },
    { name: "Essential", value: 25, color: "#3d5400" },
    { name: "Trial", value: 10, color: "rgba(255,255,255,0.18)" },
  ];
}
