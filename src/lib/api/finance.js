import { supabase } from "../supabase";

// Fallback fake billing data with Indian member names and ₹ amounts
const FALLBACK_BILLING = [
  { id: '1', member_id: 'TM-1001', member_name: 'Arjun Sharma', amount: 4999, due_date: '2026-06-01', status: 'paid', created_at: '2026-05-28T10:00:00Z' },
  { id: '2', member_id: 'TM-1002', member_name: 'Priya Patel', amount: 4999, due_date: '2026-06-01', status: 'paid', created_at: '2026-05-28T10:00:00Z' },
  { id: '3', member_id: 'TM-1003', member_name: 'Rahul Verma', amount: 2999, due_date: '2026-06-05', status: 'paid', created_at: '2026-06-01T10:00:00Z' },
  { id: '4', member_id: 'TM-1004', member_name: 'Sneha Gupta', amount: 2999, due_date: '2026-06-15', status: 'pending', created_at: '2026-06-10T10:00:00Z' },
  { id: '5', member_id: 'TM-1005', member_name: 'Vikram Singh', amount: 4999, due_date: '2026-06-01', status: 'paid', created_at: '2026-05-25T10:00:00Z' },
  { id: '6', member_id: 'TM-1006', member_name: 'Anjali Reddy', amount: 1499, due_date: '2026-05-28', status: 'overdue', created_at: '2026-05-20T10:00:00Z' },
  { id: '7', member_id: 'TM-1007', member_name: 'Deepak Kumar', amount: 1499, due_date: '2026-06-10', status: 'pending', created_at: '2026-06-05T10:00:00Z' },
  { id: '8', member_id: 'TM-1008', member_name: 'Kavita Nair', amount: 499, due_date: '2026-06-30', status: 'paid', created_at: '2026-06-01T10:00:00Z' },
  { id: '9', member_id: 'TM-1009', member_name: 'Ravi Joshi', amount: 2999, due_date: '2026-06-01', status: 'paid', created_at: '2026-05-28T10:00:00Z' },
  { id: '10', member_id: 'TM-1010', member_name: 'Meera Iyer', amount: 4999, due_date: '2026-06-15', status: 'pending', created_at: '2026-06-10T10:00:00Z' },
];

export async function fetchBilling() {
  try {
    const { data, error } = await supabase
      .from("billing")
      .select("*")
      .order("due_date", { ascending: false });

    if (error) throw error;
    if (data && data.length > 0) return data;
  } catch (e) {
    console.warn("Using fallback billing data:", e.message);
  }
  return FALLBACK_BILLING;
}

export async function addBilling(billingData) {
  const { data, error } = await supabase
    .from("billing")
    .insert(billingData)
    .select()
    .single();

  if (error) throw error;
  return data;
}
