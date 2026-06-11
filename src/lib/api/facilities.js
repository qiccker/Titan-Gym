import { supabase } from "../supabase";

// Fallback facility gates
const FALLBACK_GATES = [
  { id: '1', gate_id: 'GATE-01', zone: 'Main Entrance', status: 'online', load_percent: 78 },
  { id: '2', gate_id: 'GATE-02', zone: 'Pool & Spa', status: 'online', load_percent: 42 },
  { id: '3', gate_id: 'GATE-03', zone: 'Powerlifting Hall', status: 'online', load_percent: 91 },
  { id: '4', gate_id: 'GATE-04', zone: 'Members Lounge', status: 'maintenance', load_percent: 0 },
];

// Fallback access scans
const FALLBACK_SCANS = [
  { id: '1', member_name: 'Arjun Sharma', member_code: 'TM-1001', scan_time: '19:42', zone: 'Powerlifting', is_valid: true },
  { id: '2', member_name: 'Priya Patel', member_code: 'TM-1002', scan_time: '19:39', zone: 'Main', is_valid: true },
  { id: '3', member_name: 'Unknown badge', member_code: '—', scan_time: '19:37', zone: 'Pool', is_valid: false },
  { id: '4', member_name: 'Rahul Verma', member_code: 'TM-1003', scan_time: '19:31', zone: 'Main', is_valid: true },
];

/**
 * Fetch all facility gate statuses.
 */
export async function fetchGates() {
  try {
    const { data, error } = await supabase
      .from("facility_gates")
      .select("*")
      .order("gate_id");

    if (error) throw error;
    if (data && data.length > 0) return data;
  } catch (e) {
    console.warn("Using fallback gates data:", e.message);
  }
  return FALLBACK_GATES;
}

/**
 * Fetch recent access scans (latest 10).
 */
export async function fetchRecentScans() {
  try {
    const { data, error } = await supabase
      .from("access_scans")
      .select("*")
      .order("scanned_at", { ascending: false })
      .limit(10);

    if (error) throw error;
    if (data && data.length > 0) return data;
  } catch (e) {
    console.warn("Using fallback scans data:", e.message);
  }
  return FALLBACK_SCANS;
}
