-- Assign the two application roles after the Auth users exist.
-- This resolves the configured internal emails. It does not set passwords.
-- Run in the SQL editor as a database administrator.

insert into public.profiles (id, role)
select id, 'admin'
from auth.users
where email = 'admin@emi-tracker.example'
on conflict (id) do update
set role = excluded.role;

insert into public.profiles (id, role)
select id, 'viewer'
from auth.users
where email = 'viewer@emi-tracker.example'
on conflict (id) do update
set role = excluded.role;

-- Confirm exactly two authorized rows exist. Do not print emails or passwords.
select role, count(*) as assigned
from public.profiles
group by role
order by role;
