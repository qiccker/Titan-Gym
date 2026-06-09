import { supabase } from "../supabase";

/**
 * Fetch all facility gate statuses.
 */
export async function fetchGates() {
  const { data, error } = await supabase
    .from("facility_gates")
    .select("*")
    .order("gate_id");

  if (error) throw error;
  return data;
}

/**
 * Fetch recent access scans (latest 10).
 */
export async function fetchRecentScans() {
  const { data, error } = await supabase
    .from("access_scans")
    .select("*")
    .order("scanned_at", { ascending: false })
    .limit(10);

  if (error) throw error;
  return data;
}
