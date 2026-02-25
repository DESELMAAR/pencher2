# Seed data

This project includes demo seed data in `V2__seed_demo_data.sql`.

## Credentials

- Super Admin
  - Email: `super.admin@pencher.local`
  - Password: `superadmin123`
- Admin
  - Email: `admin@pencher.local`
  - Password: `admin123`
- Employee 1
  - Email: `employee@pencher.local`
  - Password: `employee123`
- Employee 2
  - Email: `employee2@pencher.local`
  - Password: `employee123`

## Seed IDs

- Departments
  - `1` Engineering
  - `2` Operations
- Teams
  - `1` Backend Team
  - `2` Frontend Team
  - `3` Field Ops Team
- Employees (`employee_profile.id`)
  - `1` Super Admin (also has employee profile for self punch)
  - `2` Team Admin (also has employee profile for self punch)
  - `3` Alice Employee
  - `4` Bob Employee

## Admin Team Access

- Admin user (`admin@pencher.local`) can view:
  - Team `1`
  - Team `2`
- Super admin can view all teams by role logic.
