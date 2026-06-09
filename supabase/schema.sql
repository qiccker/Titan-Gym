-- ============================================================
-- TITAN GMS — Supabase Database Schema
-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- Members table
CREATE TABLE IF NOT EXISTS titan_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  member_id TEXT UNIQUE NOT NULL,
  membership_tier TEXT NOT NULL DEFAULT 'essential'
    CHECK (membership_tier IN ('elite', 'performance', 'essential', 'trial')),
  status TEXT NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'inactive', 'suspended')),
  joined_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Dashboard stats (key-value metrics updated periodically)
CREATE TABLE IF NOT EXISTS dashboard_stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  metric_key TEXT UNIQUE NOT NULL,
  label TEXT NOT NULL,
  value TEXT NOT NULL,
  delta TEXT,
  delta_up BOOLEAN DEFAULT true,
  sub_label TEXT,
  icon_name TEXT NOT NULL DEFAULT 'Activity',
  accent BOOLEAN DEFAULT false,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Performance data (daily throughput for charts)
CREATE TABLE IF NOT EXISTS performance_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  day_label TEXT NOT NULL,
  checkins INTEGER NOT NULL DEFAULT 0,
  classes INTEGER NOT NULL DEFAULT 0,
  recorded_at DATE DEFAULT CURRENT_DATE
);

-- Classes (schedule)
CREATE TABLE IF NOT EXISTS classes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  coach_name TEXT NOT NULL,
  time TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  booked INTEGER NOT NULL DEFAULT 0,
  is_hot BOOLEAN DEFAULT false,
  scheduled_date DATE DEFAULT CURRENT_DATE
);

-- Facility gates
CREATE TABLE IF NOT EXISTS facility_gates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  gate_id TEXT UNIQUE NOT NULL,
  zone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'online'
    CHECK (status IN ('online', 'maintenance', 'offline')),
  load_percent INTEGER DEFAULT 0
    CHECK (load_percent >= 0 AND load_percent <= 100)
);

-- Access scans log
CREATE TABLE IF NOT EXISTS access_scans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  member_name TEXT NOT NULL,
  member_code TEXT,
  scan_time TEXT NOT NULL,
  zone TEXT NOT NULL,
  is_valid BOOLEAN DEFAULT true,
  scanned_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- Row Level Security (RLS) — enable and set permissive policies
-- for the anon key to read data (you can tighten later)
-- ============================================================

ALTER TABLE titan_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE dashboard_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE facility_gates ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_scans ENABLE ROW LEVEL SECURITY;

-- Allow public read access (anon key)
DROP POLICY IF EXISTS "Allow public read" ON titan_members;
CREATE POLICY "Allow public read" ON titan_members FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read" ON dashboard_stats;
CREATE POLICY "Allow public read" ON dashboard_stats FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read" ON performance_data;
CREATE POLICY "Allow public read" ON performance_data FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read" ON classes;
CREATE POLICY "Allow public read" ON classes FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read" ON facility_gates;
CREATE POLICY "Allow public read" ON facility_gates FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow public read" ON access_scans;
CREATE POLICY "Allow public read" ON access_scans FOR SELECT USING (true);

-- Allow public insert on members (for "New Member" button)
DROP POLICY IF EXISTS "Allow public insert" ON titan_members;
CREATE POLICY "Allow public insert" ON titan_members FOR INSERT WITH CHECK (true);

-- Allow public update on classes (for booking updates)
DROP POLICY IF EXISTS "Allow public update" ON classes;
CREATE POLICY "Allow public update" ON classes FOR UPDATE USING (true);
