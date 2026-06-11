import { supabase } from "../supabase";

// Fallback fake members data
const FALLBACK_MEMBERS = [
  { id: '1', name: 'Arjun Sharma', email: 'arjun.sharma@gmail.com', member_id: 'TM-1001', membership_tier: 'elite', status: 'active', joined_at: '2025-01-15T10:00:00Z' },
  { id: '2', name: 'Priya Patel', email: 'priya.patel@gmail.com', member_id: 'TM-1002', membership_tier: 'elite', status: 'active', joined_at: '2025-02-20T10:00:00Z' },
  { id: '3', name: 'Rahul Verma', email: 'rahul.verma@gmail.com', member_id: 'TM-1003', membership_tier: 'performance', status: 'active', joined_at: '2025-03-10T10:00:00Z' },
  { id: '4', name: 'Sneha Gupta', email: 'sneha.gupta@gmail.com', member_id: 'TM-1004', membership_tier: 'performance', status: 'active', joined_at: '2025-04-05T10:00:00Z' },
  { id: '5', name: 'Vikram Singh', email: 'vikram.singh@gmail.com', member_id: 'TM-1005', membership_tier: 'elite', status: 'active', joined_at: '2025-05-18T10:00:00Z' },
  { id: '6', name: 'Anjali Reddy', email: 'anjali.reddy@gmail.com', member_id: 'TM-1006', membership_tier: 'essential', status: 'active', joined_at: '2025-06-22T10:00:00Z' },
  { id: '7', name: 'Deepak Kumar', email: 'deepak.kumar@gmail.com', member_id: 'TM-1007', membership_tier: 'essential', status: 'active', joined_at: '2025-07-01T10:00:00Z' },
  { id: '8', name: 'Kavita Nair', email: 'kavita.nair@gmail.com', member_id: 'TM-1008', membership_tier: 'trial', status: 'active', joined_at: '2026-01-10T10:00:00Z' },
  { id: '9', name: 'Ravi Joshi', email: 'ravi.joshi@gmail.com', member_id: 'TM-1009', membership_tier: 'performance', status: 'active', joined_at: '2025-08-15T10:00:00Z' },
  { id: '10', name: 'Meera Iyer', email: 'meera.iyer@gmail.com', member_id: 'TM-1010', membership_tier: 'elite', status: 'active', joined_at: '2025-09-03T10:00:00Z' },
  { id: '11', name: 'Suresh Menon', email: 'suresh.menon@gmail.com', member_id: 'TM-1011', membership_tier: 'essential', status: 'inactive', joined_at: '2025-10-20T10:00:00Z' },
  { id: '12', name: 'Pooja Deshmukh', email: 'pooja.deshmukh@gmail.com', member_id: 'TM-1012', membership_tier: 'trial', status: 'active', joined_at: '2026-02-14T10:00:00Z' },
];

/**
 * Fetch all members with optional pagination.
 */
export async function fetchMembers({ page = 1, pageSize = 50 } = {}) {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  try {
    const { data, error, count } = await supabase
      .from("titan_members")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) throw error;
    if (data && data.length > 0) return { members: data, total: count };
  } catch (e) {
    console.warn("Using fallback members data:", e.message);
  }
  return { members: FALLBACK_MEMBERS, total: FALLBACK_MEMBERS.length };
}

/**
 * Fetch aggregate member stats (total active count).
 */
export async function fetchMemberStats() {
  try {
    const { count, error } = await supabase
      .from("titan_members")
      .select("*", { count: "exact", head: true })
      .eq("status", "active");

    if (error) throw error;
    return { activeCount: count };
  } catch (e) {
    console.warn("Using fallback member stats:", e.message);
  }
  return { activeCount: FALLBACK_MEMBERS.filter(m => m.status === 'active').length };
}

/**
 * Insert a new member.
 */
export async function addMember(memberData) {
  const { data, error } = await supabase
    .from("titan_members")
    .insert(memberData)
    .select()
    .single();

  if (error) throw error;
  return data;
}
