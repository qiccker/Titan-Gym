import { supabase } from "../supabase";

/**
 * Fetch today's class schedule with coach info and booking counts.
 */
export async function fetchTodayClasses() {
  const { data, error } = await supabase
    .from("classes")
    .select("*")
    .order("time");

  if (error) throw error;
  return data;
}

/**
 * Update the booking count for a class.
 */
export async function updateClassBooking(classId, newBooked) {
  const { data, error } = await supabase
    .from("classes")
    .update({ booked: newBooked })
    .eq("id", classId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Schedule a new class.
 */
export async function addClass(classData) {
  const { data, error } = await supabase
    .from("classes")
    .insert(classData)
    .select()
    .single();

  if (error) throw error;
  return data;
}
