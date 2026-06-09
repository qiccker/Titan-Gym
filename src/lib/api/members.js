import { supabase } from "../supabase";

/**
 * Fetch all members with optional pagination.
 */
export async function fetchMembers({ page = 1, pageSize = 50 } = {}) {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from("titan_members")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;
  return { members: data, total: count };
}

/**
 * Fetch aggregate member stats (total active count).
 */
export async function fetchMemberStats() {
  const { count, error } = await supabase
    .from("titan_members")
    .select("*", { count: "exact", head: true })
    .eq("status", "active");

  if (error) throw error;
  return { activeCount: count };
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
