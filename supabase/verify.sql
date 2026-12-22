-- Safe checks after setup. These queries do not change data.

select table_name
from information_schema.tables
where table_schema = 'public'
  and table_name in ('profiles', 'settings', 'payments')
order by table_name;

select conname
from pg_constraint
where conname in (
  'profiles_role_check',
  'settings_total_payable_positive',
  'payments_acceptance_consistency',
  'payments_arrangement_id_fkey'
)
order by conname;

select proname
from pg_proc
join pg_namespace on pg_namespace.oid = pg_proc.pronamespace
where pg_namespace.nspname = 'public'
  and proname in (
    'app_role',
    'is_admin',
    'is_viewer',
    'is_member',
    'accept_payment'
  )
order by proname;

select polname, tablename
from pg_policies
where schemaname in ('public', 'storage')
order by schemaname, tablename, polname;

select id, public, file_size_limit, allowed_mime_types
from storage.buckets
where id = 'payment-proofs';

select role, count(*) as assigned
from public.profiles
group by role
order by role;
