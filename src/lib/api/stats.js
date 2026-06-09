import { supabase } from "../supabase";

/**
 * Fetch all dashboard stat cards.
 */
export async function fetchDashboardStats() {
  const { data, error } = await supabase
    .from("dashboard_stats")
    .select("*")
    .order("id");

  if (error) throw error;
  return data;
}

/**
 * Fetch weekly/monthly performance data for the chart.
 */
export async function fetchPerformanceData() {
  const { data, error } = await supabase
    .from("performance_data")
    .select("*")
    .order("id");

  if (error) throw error;
  return data;
}

/**
 * Fetch membership tier distribution (aggregated from members table).
 */
export async function fetchMembershipBreakdown() {
  const { data, error } = await supabase
    .from("titan_members")
    .select("membership_tier");

  if (error) throw error;

  // Aggregate counts by tier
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
