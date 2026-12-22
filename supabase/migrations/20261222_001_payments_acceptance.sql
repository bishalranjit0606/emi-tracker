-- EMI Tracker schema: roles, payments, proof, acceptance, and immutability.
-- Apply in the Supabase SQL editor or with the Supabase CLI.
-- Do not put real payment amounts, keywords, or screenshots in this file.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'friend')),
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  id integer primary key default 1 check (id = 1),
  total_payable numeric(12, 2),
  payable_locked boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id)
);

insert into public.settings (id)
values (1)
on conflict (id) do nothing;

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  amount numeric(12, 2) not null check (amount > 0),
  payment_date date not null,
  remarks text,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  created_by uuid not null references auth.users (id),
  updated_at timestamptz not null default now(),
  proof_path text,
  proof_mime_type text check (
    proof_mime_type is null
    or proof_mime_type in ('image/jpeg', 'image/png', 'image/webp')
  ),
  proof_size integer check (proof_size is null or (proof_size > 0 and proof_size <= 5242880)),
  proof_sha256 text,
  accepted_at timestamptz,
  accepted_by uuid references auth.users (id),
  revision integer not null default 1 check (revision >= 1),
  constraint payments_acceptance_consistency check (
    (
      status = 'pending'
      and accepted_at is null
      and accepted_by is null
    )
    or (
      status = 'accepted'
      and accepted_at is not null
      and accepted_by is not null
      and proof_path is not null
    )
  )
);

create index if not exists payments_status_idx on public.payments (status);
create index if not exists payments_payment_date_idx on public.payments (payment_date);
create index if not exists payments_created_at_idx on public.payments (created_at);

create or replace function public.app_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.app_role() = 'admin';
$$;

create or replace function public.is_friend()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.app_role() = 'friend';
$$;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists payments_touch_updated_at on public.payments;
create trigger payments_touch_updated_at
before update on public.payments
for each row
execute function public.touch_updated_at();

create or replace function public.prepare_new_payment()
returns trigger
language plpgsql
as $$
begin
  if auth.uid() is null or not public.is_admin() then
    raise exception 'Only the admin can create a payment';
  end if;

  new.status = 'pending';
  new.created_by = auth.uid();
  new.created_at = now();
  new.updated_at = now();
  new.accepted_at = null;
  new.accepted_by = null;
  new.revision = 1;
  return new;
end;
$$;

drop trigger if exists payments_prepare_insert on public.payments;
create trigger payments_prepare_insert
before insert on public.payments
for each row
execute function public.prepare_new_payment();

create or replace function public.protect_accepted_payments()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'DELETE' then
    if old.status = 'accepted' then
      raise exception 'Accepted payments cannot be deleted';
    end if;
    return old;
  end if;

  if old.status = 'accepted' then
    raise exception 'Accepted payments cannot be modified';
  end if;

  if new.status = 'accepted' and old.status <> 'pending' then
    raise exception 'Only pending payments can be accepted';
  end if;

  if new.status = 'pending' then
    new.accepted_at = null;
    new.accepted_by = null;
  end if;

  if new.status = 'accepted' then
    if auth.uid() is null or not public.is_friend() then
      raise exception 'Only the friend can accept a payment';
    end if;
    new.accepted_at = now();
    new.accepted_by = auth.uid();
    new.amount = old.amount;
    new.payment_date = old.payment_date;
    new.remarks = old.remarks;
    new.proof_path = old.proof_path;
    new.proof_mime_type = old.proof_mime_type;
    new.proof_size = old.proof_size;
    new.proof_sha256 = old.proof_sha256;
    new.created_at = old.created_at;
    new.created_by = old.created_by;
    new.revision = old.revision;
  end if;

  if old.status = 'pending' and new.status = 'pending' then
    new.revision = old.revision + 1;
    new.created_at = old.created_at;
    new.created_by = old.created_by;
    new.accepted_at = null;
    new.accepted_by = null;
  end if;

  return new;
end;
$$;

drop trigger if exists payments_protect_accepted on public.payments;
create trigger payments_protect_accepted
before update or delete on public.payments
for each row
execute function public.protect_accepted_payments();

create or replace function public.lock_payable_after_acceptance()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'accepted' and old.status = 'pending' then
    update public.settings
    set payable_locked = true,
        updated_at = now()
    where id = 1;
  end if;
  return new;
end;
$$;

drop trigger if exists payments_lock_payable on public.payments;
create trigger payments_lock_payable
after update on public.payments
for each row
execute function public.lock_payable_after_acceptance();

create or replace function public.protect_locked_payable()
returns trigger
language plpgsql
as $$
begin
  if old.payable_locked and new.total_payable is distinct from old.total_payable then
    raise exception 'Total payable is locked after the first accepted payment';
  end if;
  if old.payable_locked then
    new.payable_locked = true;
  end if;
  new.updated_at = now();
  new.updated_by = auth.uid();
  return new;
end;
$$;

drop trigger if exists settings_protect_locked_payable on public.settings;
create trigger settings_protect_locked_payable
before update on public.settings
for each row
execute function public.protect_locked_payable();

create or replace function public.accept_payment(p_payment_id uuid, p_revision integer)
returns public.payments
language plpgsql
security definer
set search_path = public
as $$
declare
  payment_row public.payments;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if not public.is_friend() then
    raise exception 'Only the friend can accept a payment';
  end if;

  select *
  into payment_row
  from public.payments
  where id = p_payment_id
  for update;

  if not found then
    raise exception 'Payment not found';
  end if;

  if payment_row.status = 'accepted' then
    return payment_row;
  end if;

  if payment_row.status <> 'pending' then
    raise exception 'Payment is not pending';
  end if;

  if payment_row.revision <> p_revision then
    raise exception 'Payment changed. Review the updated record before accepting';
  end if;

  if payment_row.proof_path is null then
    raise exception 'Payment proof is required before acceptance';
  end if;

  update public.payments
  set status = 'accepted'
  where id = p_payment_id
  returning * into payment_row;

  return payment_row;
end;
$$;

revoke all on function public.accept_payment(uuid, integer) from public, anon;
grant execute on function public.accept_payment(uuid, integer) to authenticated;

revoke all on function public.app_role() from public, anon;
revoke all on function public.is_admin() from public, anon;
revoke all on function public.is_friend() from public, anon;
grant execute on function public.app_role() to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_friend() to authenticated;

alter table public.profiles enable row level security;
alter table public.settings enable row level security;
alter table public.payments enable row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
on public.profiles
for select
to authenticated
using (id = auth.uid() or public.is_admin() or public.is_friend());

drop policy if exists settings_select_members on public.settings;
create policy settings_select_members
on public.settings
for select
to authenticated
using (public.is_admin() or public.is_friend());

drop policy if exists settings_update_admin on public.settings;
create policy settings_update_admin
on public.settings
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists payments_select_members on public.payments;
create policy payments_select_members
on public.payments
for select
to authenticated
using (public.is_admin() or public.is_friend());

drop policy if exists payments_insert_admin on public.payments;
create policy payments_insert_admin
on public.payments
for insert
to authenticated
with check (
  public.is_admin()
  and created_by = auth.uid()
  and status = 'pending'
  and accepted_at is null
  and accepted_by is null
);

drop policy if exists payments_update_pending_admin on public.payments;
create policy payments_update_pending_admin
on public.payments
for update
to authenticated
using (public.is_admin() and status = 'pending')
with check (public.is_admin() and status = 'pending');

drop policy if exists payments_delete_pending_admin on public.payments;
create policy payments_delete_pending_admin
on public.payments
for delete
to authenticated
using (public.is_admin() and status = 'pending');

revoke all on table public.profiles from anon, authenticated;
revoke all on table public.settings from anon, authenticated;
revoke all on table public.payments from anon, authenticated;

grant select on table public.profiles to authenticated;
grant select on table public.settings to authenticated;
grant update on table public.settings to authenticated;
grant select, insert, update, delete on table public.payments to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'payment-proofs',
  'payment-proofs',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = false,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists payment_proofs_select_members on storage.objects;
create policy payment_proofs_select_members
on storage.objects
for select
to authenticated
using (
  bucket_id = 'payment-proofs'
  and (public.is_admin() or public.is_friend())
  and exists (
    select 1
    from public.payments
    where payments.proof_path = storage.objects.name
  )
);

drop policy if exists payment_proofs_insert_admin on storage.objects;
create policy payment_proofs_insert_admin
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'payment-proofs'
  and public.is_admin()
);

drop policy if exists payment_proofs_update_admin_pending on storage.objects;
create policy payment_proofs_update_admin_pending
on storage.objects
for update
to authenticated
using (
  bucket_id = 'payment-proofs'
  and public.is_admin()
  and exists (
    select 1
    from public.payments
    where payments.proof_path = storage.objects.name
      and payments.status = 'pending'
  )
)
with check (
  bucket_id = 'payment-proofs'
  and public.is_admin()
);

drop policy if exists payment_proofs_delete_admin_pending on storage.objects;
create policy payment_proofs_delete_admin_pending
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'payment-proofs'
  and public.is_admin()
  and not exists (
    select 1
    from public.payments
    where payments.proof_path = storage.objects.name
  )
);
