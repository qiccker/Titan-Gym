-- ============================================================
-- TITAN GMS — Seed Data
-- Run this AFTER schema.sql in your Supabase SQL Editor
-- ============================================================

-- Dashboard Stats
INSERT INTO dashboard_stats (metric_key, label, value, delta, delta_up, sub_label, icon_name, accent) VALUES
  ('active_members',  'Active Members',   '2,847',  '+12.4%', true,  'vs last month', 'Users',      true),
  ('checkins_today',  'Check-ins Today',  '486',    '+8.1%',  true,  'Peak at 18:30', 'Activity',   false),
  ('monthly_revenue', 'Monthly Revenue',  '$84.2K', '+3.6%',  true,  'MRR growth',    'DollarSign', false),
  ('retention_rate',  'Retention Rate',   '92.8%',  '-0.4%',  false, '90-day window', 'TrendingUp', false);

-- Performance Data (weekly)
INSERT INTO performance_data (day_label, checkins, classes) VALUES
  ('Mon', 320, 180),
  ('Tue', 410, 220),
  ('Wed', 380, 260),
  ('Thu', 520, 310),
  ('Fri', 610, 360),
  ('Sat', 720, 420),
  ('Sun', 486, 300);

-- Members (sample data matching current dashboard)
INSERT INTO titan_members (name, email, member_id, membership_tier, status) VALUES
  ('Marcus Vale',    'marcus.vale@example.com',    'TM-2148', 'elite',       'active'),
  ('Iris Tanaka',    'iris.tanaka@example.com',    'TM-1097', 'elite',       'active'),
  ('Damon Ortiz',    'damon.ortiz@example.com',    'TM-3382', 'performance', 'active'),
  ('Sarah Park',     'sarah.park@example.com',     'TM-1455', 'elite',       'active'),
  ('Alex Stone',     'alex.stone@example.com',     'TM-0001', 'elite',       'active'),
  ('Jordan Lee',     'jordan.lee@example.com',     'TM-2290', 'performance', 'active'),
  ('Mia Chen',       'mia.chen@example.com',       'TM-3001', 'essential',   'active'),
  ('Ryan Torres',    'ryan.torres@example.com',    'TM-4120', 'trial',       'active'),
  ('Luna Martinez',  'luna.martinez@example.com',  'TM-1788', 'elite',       'active'),
  ('Kai Williams',   'kai.williams@example.com',   'TM-2567', 'performance', 'active'),
  ('Ava Johnson',    'ava.johnson@example.com',    'TM-3199', 'essential',   'active'),
  ('Noah Brown',     'noah.brown@example.com',     'TM-4501', 'trial',       'active');

-- Classes (tonight's schedule)
INSERT INTO classes (name, coach_name, time, capacity, booked, is_hot) VALUES
  ('HYROX Conditioning',  'M. Vale',   '18:00', 18, 17, true),
  ('Olympic Lifting',     'S. Park',   '19:00', 12, 9,  false),
  ('Mobility & Recovery', 'I. Tanaka', '20:00', 20, 14, false),
  ('Combat Cardio',       'D. Ortiz',  '20:30', 16, 16, true);

-- Facility Gates
INSERT INTO facility_gates (gate_id, zone, status, load_percent) VALUES
  ('GATE-01', 'Main Entrance',     'online',      78),
  ('GATE-02', 'Pool & Spa',        'online',      42),
  ('GATE-03', 'Powerlifting Hall', 'online',      91),
  ('GATE-04', 'Members Lounge',    'maintenance', 0);

-- Recent Access Scans
INSERT INTO access_scans (member_name, member_code, scan_time, zone, is_valid) VALUES
  ('Marcus Vale',   'TM-2148', '19:42', 'Powerlifting', true),
  ('Iris Tanaka',   'TM-1097', '19:39', 'Main',         true),
  ('Unknown badge', '—',       '19:37', 'Pool',         false),
  ('Damon Ortiz',   'TM-3382', '19:31', 'Main',         true);
