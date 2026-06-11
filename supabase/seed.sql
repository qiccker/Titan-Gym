-- ============================================================
-- TITAN GMS — Seed Data
-- Run this AFTER schema.sql in your Supabase SQL Editor
-- ============================================================

-- Dashboard Stats
INSERT INTO dashboard_stats (metric_key, label, value, delta, delta_up, sub_label, icon_name, accent) VALUES
  ('active_members',  'Active Members',   '2,847',  '+12.4%', true,  'vs last month', 'Users',      true),
  ('checkins_today',  'Check-ins Today',  '486',    '+8.1%',  true,  'Peak at 18:30', 'Activity',   false),
  ('monthly_revenue', 'Monthly Revenue',  '₹6.84L', '+3.6%',  true,  'MRR growth',    'DollarSign', false),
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

-- Members (sample data with Indian names)
INSERT INTO titan_members (name, email, member_id, membership_tier, status) VALUES
  ('Arjun Sharma',    'arjun.sharma@gmail.com',    'TM-1001', 'elite',       'active'),
  ('Priya Patel',     'priya.patel@gmail.com',     'TM-1002', 'elite',       'active'),
  ('Rahul Verma',     'rahul.verma@gmail.com',     'TM-1003', 'performance', 'active'),
  ('Sneha Gupta',     'sneha.gupta@gmail.com',     'TM-1004', 'performance', 'active'),
  ('Vikram Singh',    'vikram.singh@gmail.com',     'TM-1005', 'elite',       'active'),
  ('Anjali Reddy',    'anjali.reddy@gmail.com',    'TM-1006', 'essential',   'active'),
  ('Deepak Kumar',    'deepak.kumar@gmail.com',    'TM-1007', 'essential',   'active'),
  ('Kavita Nair',     'kavita.nair@gmail.com',     'TM-1008', 'trial',       'active'),
  ('Ravi Joshi',      'ravi.joshi@gmail.com',      'TM-1009', 'performance', 'active'),
  ('Meera Iyer',      'meera.iyer@gmail.com',      'TM-1010', 'elite',       'active'),
  ('Suresh Menon',    'suresh.menon@gmail.com',    'TM-1011', 'essential',   'inactive'),
  ('Pooja Deshmukh',  'pooja.deshmukh@gmail.com',  'TM-1012', 'trial',       'active');

-- Classes (today's schedule)
INSERT INTO classes (name, coach_name, time, capacity, booked, is_hot) VALUES
  ('HYROX Conditioning',  'R. Sharma',  '06:00', 20, 18, true),
  ('Power Yoga',          'A. Nair',    '07:00', 25, 22, true),
  ('Olympic Lifting',     'V. Singh',   '08:30', 12, 9,  false),
  ('CrossFit WOD',        'D. Kumar',   '10:00', 18, 15, false),
  ('Zumba Fitness',       'P. Patel',   '17:00', 30, 28, true),
  ('Combat Cardio',       'R. Verma',   '18:30', 16, 16, true),
  ('Mobility & Recovery', 'S. Gupta',   '19:30', 20, 12, false),
  ('Strength Training',   'M. Iyer',    '20:30', 15, 10, false);

-- Facility Gates
INSERT INTO facility_gates (gate_id, zone, status, load_percent) VALUES
  ('GATE-01', 'Main Entrance',     'online',      78),
  ('GATE-02', 'Pool & Spa',        'online',      42),
  ('GATE-03', 'Powerlifting Hall', 'online',      91),
  ('GATE-04', 'Members Lounge',    'maintenance', 0);

-- Recent Access Scans
INSERT INTO access_scans (member_name, member_code, scan_time, zone, is_valid) VALUES
  ('Arjun Sharma',   'TM-1001', '19:42', 'Powerlifting', true),
  ('Priya Patel',    'TM-1002', '19:39', 'Main',         true),
  ('Unknown badge',  '—',       '19:37', 'Pool',         false),
  ('Rahul Verma',    'TM-1003', '19:31', 'Main',         true);

-- Billing / Finance (requires update_schema.sql to be run first)
INSERT INTO billing (member_id, member_name, amount, due_date, status) VALUES
  ('TM-1001', 'Arjun Sharma',   4999.00, '2026-06-01', 'paid'),
  ('TM-1002', 'Priya Patel',    4999.00, '2026-06-01', 'paid'),
  ('TM-1003', 'Rahul Verma',    2999.00, '2026-06-05', 'paid'),
  ('TM-1004', 'Sneha Gupta',    2999.00, '2026-06-15', 'pending'),
  ('TM-1005', 'Vikram Singh',   4999.00, '2026-06-01', 'paid'),
  ('TM-1006', 'Anjali Reddy',   1499.00, '2026-05-28', 'overdue'),
  ('TM-1007', 'Deepak Kumar',   1499.00, '2026-06-10', 'pending'),
  ('TM-1008', 'Kavita Nair',     499.00, '2026-06-30', 'paid'),
  ('TM-1009', 'Ravi Joshi',     2999.00, '2026-06-01', 'paid'),
  ('TM-1010', 'Meera Iyer',     4999.00, '2026-06-15', 'pending'),
  ('TM-1011', 'Suresh Menon',   1499.00, '2026-05-20', 'overdue'),
  ('TM-1012', 'Pooja Deshmukh',  499.00, '2026-06-25', 'pending');
