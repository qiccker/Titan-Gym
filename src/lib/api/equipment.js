import { supabase } from "../supabase";

export async function fetchEquipment() {
  const { data, error } = await supabase
    .from("equipment")
    .select("*")
    .order("name");

  if (error) throw error;
  return data;
}

export async function addEquipment(equipmentData) {
  const { data, error } = await supabase
    .from("equipment")
    .insert(equipmentData)
    .select()
    .single();

  if (error) throw error;
  return data;
}
