-- Seed departments
INSERT INTO department (id, name)
VALUES
  (1, 'Engineering'),
  (2, 'Operations');

-- Seed teams
INSERT INTO team (id, name, department_id)
VALUES
  (1, 'Backend Team', 1),
  (2, 'Frontend Team', 1),
  (3, 'Field Ops Team', 2);

-- Seed users
-- Passwords:
-- super.admin@pencher.local -> superadmin123
-- admin@pencher.local       -> admin123
-- employee@pencher.local    -> employee123
-- employee2@pencher.local   -> employee123
INSERT INTO app_user (id, email, password_hash, role, active)
VALUES
  (1, 'super.admin@pencher.local', '$2b$10$rgM5bhNb9FVIVONjatgGuOlccTEqkBSzVNevcaiI4Z5eT1VkhRTjC', 'SUPER_ADMIN', TRUE),
  (2, 'admin@pencher.local', '$2b$10$mLn5dgUwZyGh7LvwscyuX.1x5iU0PoYnj69GiuSrdJ98q.sMyVNXW', 'ADMIN', TRUE),
  (3, 'employee@pencher.local', '$2b$10$PereHHvTHWcF41yjfG9gLeAEyGmywwud7.XRASWf2k6p2E89r5zVa', 'EMPLOYEE', TRUE),
  (4, 'employee2@pencher.local', '$2b$10$PereHHvTHWcF41yjfG9gLeAEyGmywwud7.XRASWf2k6p2E89r5zVa', 'EMPLOYEE', TRUE);

-- Seed employee profiles
INSERT INTO employee_profile (id, user_id, first_name, last_name, team_id)
VALUES
  (1, 1, 'Super', 'Admin', 1),
  (2, 2, 'Team', 'Admin', 1),
  (3, 3, 'Alice', 'Employee', 1),
  (4, 4, 'Bob', 'Employee', 2);

-- Seed admin team access (SUPER_ADMIN is unrestricted by application logic)
INSERT INTO admin_team_access (id, admin_user_id, team_id)
VALUES
  (1, 2, 1),
  (2, 2, 2);

-- Seed some punch logs for demo
INSERT INTO punch_log (id, employee_id, event_type, timestamp, source, note)
VALUES
  (1, 3, 'WORK_START', NOW() - INTERVAL '6 hours', 'web', 'Morning start'),
  (2, 3, 'LUNCH_START', NOW() - INTERVAL '3 hours', 'web', NULL),
  (3, 3, 'LUNCH_END', NOW() - INTERVAL '2 hours 30 minutes', 'web', NULL),
  (4, 3, 'WORK_END', NOW() - INTERVAL '1 hour', 'web', 'Done for today'),
  (5, 4, 'WORK_START', NOW() - INTERVAL '5 hours', 'mobile', 'On-site start'),
  (6, 4, 'BREAK_START', NOW() - INTERVAL '2 hours', 'mobile', NULL),
  (7, 4, 'BREAK_END', NOW() - INTERVAL '1 hour 45 minutes', 'mobile', NULL);

-- Keep sequences in sync with explicit IDs
SELECT setval('department_id_seq', (SELECT MAX(id) FROM department));
SELECT setval('team_id_seq', (SELECT MAX(id) FROM team));
SELECT setval('app_user_id_seq', (SELECT MAX(id) FROM app_user));
SELECT setval('employee_profile_id_seq', (SELECT MAX(id) FROM employee_profile));
SELECT setval('admin_team_access_id_seq', (SELECT MAX(id) FROM admin_team_access));
SELECT setval('punch_log_id_seq', (SELECT MAX(id) FROM punch_log));
