CREATE TABLE app_user (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(30) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE department (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE
);

CREATE TABLE team (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  department_id BIGINT NOT NULL REFERENCES department(id),
  UNIQUE(name, department_id)
);

CREATE TABLE employee_profile (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES app_user(id),
  first_name VARCHAR(80) NOT NULL,
  last_name VARCHAR(80) NOT NULL,
  team_id BIGINT NOT NULL REFERENCES team(id)
);

CREATE TABLE admin_team_access (
  id BIGSERIAL PRIMARY KEY,
  admin_user_id BIGINT NOT NULL REFERENCES app_user(id),
  team_id BIGINT NOT NULL REFERENCES team(id),
  UNIQUE(admin_user_id, team_id)
);

CREATE TABLE punch_log (
  id BIGSERIAL PRIMARY KEY,
  employee_id BIGINT NOT NULL REFERENCES employee_profile(id),
  event_type VARCHAR(30) NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  source VARCHAR(30),
  note VARCHAR(250)
);

CREATE INDEX idx_punch_log_employee_timestamp ON punch_log(employee_id, timestamp);
CREATE INDEX idx_punch_log_timestamp ON punch_log(timestamp);
