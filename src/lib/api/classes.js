import { supabase } from "../supabase";

// Fallback fake classes data
const FALLBACK_CLASSES = [
  { id: '1', name: 'HYROX Conditioning', coach_name: 'R. Sharma', time: '06:00', capacity: 20, booked: 18, is_hot: true },
  { id: '2', name: 'Power Yoga', coach_name: 'A. Nair', time: '07:00', capacity: 25, booked: 22, is_hot: true },
  { id: '3', name: 'Olympic Lifting', coach_name: 'V. Singh', time: '08:30', capacity: 12, booked: 9, is_hot: false },
  { id: '4', name: 'CrossFit WOD', coach_name: 'D. Kumar', time: '10:00', capacity: 18, booked: 15, is_hot: false },
  { id: '5', name: 'Zumba Fitness', coach_name: 'P. Patel', time: '17:00', capacity: 30, booked: 28, is_hot: true },
  { id: '6', name: 'Combat Cardio', coach_name: 'R. Verma', time: '18:30', capacity: 16, booked: 16, is_hot: true },
  { id: '7', name: 'Mobility & Recovery', coach_name: 'S. Gupta', time: '19:30', capacity: 20, booked: 12, is_hot: false },
  { id: '8', name: 'Strength Training', coach_name: 'M. Iyer', time: '20:30', capacity: 15, booked: 10, is_hot: false },
];

/**
 * Fetch today's class schedule with coach info and booking counts.
 */
export async function fetchTodayClasses() {
  try {
    const { data, error } = await supabase
      .from("classes")
      .select("*")
      .order("time");

    if (error) throw error;
    if (data && data.length > 0) return data;
  } catch (e) {
    console.warn("Using fallback classes data:", e.message);
  }
  return FALLBACK_CLASSES;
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
