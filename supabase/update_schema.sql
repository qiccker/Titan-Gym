-- ============================================================
-- TITAN GMS — Update Schema
-- Run this in your Supabase SQL Editor to add Equipment & Billing
-- ============================================================

-- Equipment table
CREATE TABLE IF NOT EXISTS equipment (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'operational'
    CHECK (status IN ('operational', 'maintenance', 'out_of_service')),
  last_service_date DATE,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Billing / Invoices table
CREATE TABLE IF NOT EXISTS billing (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  member_id TEXT NOT NULL,
  member_name TEXT NOT NULL,
  amount NUMERIC NOT NULL,
  due_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('paid', 'pending', 'overdue')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

ALTER TABLE equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE billing ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read" ON equipment;
CREATE POLICY "Allow public read" ON equipment FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read" ON billing;
CREATE POLICY "Allow public read" ON billing FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public insert" ON equipment;
CREATE POLICY "Allow public insert" ON equipment FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public insert" ON billing;
CREATE POLICY "Allow public insert" ON billing FOR INSERT WITH CHECK (true);

-- ============================================================
-- Seed Data
-- ============================================================

INSERT INTO equipment (name, category, status, last_service_date) VALUES
  ('Assault Bike Pro', 'Cardio', 'operational', '2026-05-15'),
  ('Concept2 Rower', 'Cardio', 'operational', '2026-05-10'),
  ('Eleiko Power Rack', 'Strength', 'operational', '2026-04-01'),
  ('Rogue GHD', 'Strength', 'maintenance', '2026-06-01'),
  ('Treadmill Alpha', 'Cardio', 'out_of_service', '2026-06-05'),
  ('Dumbbell Set (5-100 lbs)', 'Free Weights', 'operational', '2026-03-12'),
  ('Kettlebell Set', 'Free Weights', 'operational', '2026-03-12'),
  ('Cable Crossover', 'Machines', 'maintenance', '2026-06-08');

INSERT INTO billing (member_id, member_name, amount, due_date, status) VALUES
  ('TM-2148', 'Marcus Vale', 199.00, '2026-06-01', 'paid'),
  ('TM-1097', 'Iris Tanaka', 199.00, '2026-06-01', 'paid'),
  ('TM-3382', 'Damon Ortiz', 149.00, '2026-06-05', 'paid'),
  ('TM-1455', 'Sarah Park', 199.00, '2026-06-15', 'pending'),
  ('TM-0001', 'Alex Stone', 199.00, '2026-06-01', 'paid'),
  ('TM-2290', 'Jordan Lee', 149.00, '2026-05-28', 'overdue'),
  ('TM-3001', 'Mia Chen', 99.00, '2026-06-10', 'pending'),
  ('TM-4120', 'Ryan Torres', 0.00, '2026-06-30', 'paid');
