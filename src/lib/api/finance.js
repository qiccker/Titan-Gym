import { supabase } from "../supabase";

export async function fetchBilling() {
  const { data, error } = await supabase
    .from("billing")
    .select("*")
    .order("due_date", { ascending: false });

  if (error) throw error;
  return data;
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
