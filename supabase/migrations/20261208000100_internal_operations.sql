-- Futurevision Technologies internal operations foundation.
-- Apply this migration in the Supabase SQL Editor or with the Supabase CLI.
-- New auth users receive the low-privilege "staff" role. Promote the first
-- administrator manually using the SQL shown in docs/SECURE_SETUP.md.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'staff' check (role in ('admin', 'staff')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'staff'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_internal_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role in ('admin', 'staff')
  );
$$;

create or replace function public.is_internal_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_internal_user() from public;
revoke all on function public.is_internal_admin() from public;
grant execute on function public.is_internal_user() to authenticated;
grant execute on function public.is_internal_admin() to authenticated;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  contact_name text not null,
  company_name text,
  email text,
  phone text,
  requested_service text,
  stage text not null default 'new' check (stage in ('new', 'contacted', 'discovery', 'proposal', 'won', 'lost')),
  notes text,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  project_name text not null,
  client_name text not null,
  status text not null default 'planning' check (status in ('planning', 'in_progress', 'review', 'completed', 'on_hold')),
  due_date date,
  notes text,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_number text not null unique,
  client_name text not null,
  amount_cents bigint not null check (amount_cents >= 0),
  currency text not null default 'USD' check (currency = 'USD'),
  status text not null default 'draft' check (status in ('draft', 'sent', 'paid', 'overdue', 'void')),
  due_date date,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  subject text not null,
  client_name text not null,
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  status text not null default 'open' check (status in ('open', 'in_progress', 'waiting', 'resolved', 'closed')),
  description text,
  assigned_to uuid references auth.users(id) on delete set null,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.leads enable row level security;
alter table public.projects enable row level security;
alter table public.invoices enable row level security;
alter table public.support_tickets enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_internal_admin()));

drop policy if exists "Admins can update profiles" on public.profiles;
create policy "Admins can update profiles"
  on public.profiles for update to authenticated
  using ((select public.is_internal_admin()))
  with check ((select public.is_internal_admin()));

do $$
declare
  table_name text;
begin
  foreach table_name in array array['leads', 'projects', 'support_tickets'] loop
    execute format('drop policy if exists "Internal team can read %I" on public.%I', table_name, table_name);
    execute format('create policy "Internal team can read %I" on public.%I for select to authenticated using ((select public.is_internal_user()))', table_name, table_name);
    execute format('drop policy if exists "Internal team can insert %I" on public.%I', table_name, table_name);
    execute format('create policy "Internal team can insert %I" on public.%I for insert to authenticated with check ((select public.is_internal_user()))', table_name, table_name);
    execute format('drop policy if exists "Internal team can update %I" on public.%I', table_name, table_name);
    execute format('create policy "Internal team can update %I" on public.%I for update to authenticated using ((select public.is_internal_user())) with check ((select public.is_internal_user()))', table_name, table_name);
    execute format('drop policy if exists "Admins can delete %I" on public.%I', table_name, table_name);
    execute format('create policy "Admins can delete %I" on public.%I for delete to authenticated using ((select public.is_internal_admin()))', table_name, table_name);
  end loop;
end $$;

drop policy if exists "Internal team can read invoices" on public.invoices;
create policy "Internal team can read invoices" on public.invoices
  for select to authenticated using ((select public.is_internal_user()));
drop policy if exists "Admins can insert invoices" on public.invoices;
create policy "Admins can insert invoices" on public.invoices
  for insert to authenticated with check ((select public.is_internal_admin()));
drop policy if exists "Admins can update invoices" on public.invoices;
create policy "Admins can update invoices" on public.invoices
  for update to authenticated using ((select public.is_internal_admin()))
  with check ((select public.is_internal_admin()));
drop policy if exists "Admins can delete invoices" on public.invoices;
create policy "Admins can delete invoices" on public.invoices
  for delete to authenticated using ((select public.is_internal_admin()));

grant select on public.profiles to authenticated;
grant update (display_name, role, updated_at) on public.profiles to authenticated;
grant select, insert, update, delete on public.leads, public.projects, public.support_tickets to authenticated;
grant select, insert, update, delete on public.invoices to authenticated;

-- No anonymous policies are created. Never expose the service-role/secret key
-- in a browser, public repository, or NEXT_PUBLIC_ environment variable.
