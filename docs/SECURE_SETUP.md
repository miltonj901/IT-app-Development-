# Secure operations dashboard setup

This repository contains the application-side foundation. Authentication and database access become operational only after a real Supabase project is connected and the migration is applied.

## 1. Create the Supabase project

1. Create a project at https://database.new.
2. Choose a strong, unique database password and store it in a password manager.
3. In Project Settings / API, copy the Project URL and the publishable key.
4. In Authentication settings, turn off public sign-ups. Create staff accounts only from the Supabase dashboard after verifying each person's authorization.
5. Configure the site's production URL and allowed redirect URLs in Supabase Authentication settings when a domain is selected.

## 2. Configure the website

In the website app directory, create a local file named .env.local (never commit it):

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_WITH_YOUR_KEY
```

For deployment, add the same two values as hosting-provider environment variables. The publishable key is designed for client use; database permissions are enforced by Row Level Security. Never add a Supabase secret/service-role key to this app, a NEXT_PUBLIC variable, or Git.

## 3. Create the database tables and policies

Open Supabase SQL Editor and run the complete migration:

`supabase/migrations/20261208000100_internal_operations.sql`

The migration creates profiles, leads, projects, invoices, and support tickets. Row Level Security is enabled on every table. Authenticated staff can work with leads, projects, and support tickets; only admins can change invoices, delete operational records, or manage staff roles. No anonymous database policies are created.

## 4. Create the first administrator

1. In Supabase Authentication / Users, create the founder's user account with a verified email and a strong unique password.
2. The migration's trigger automatically creates that user's profile with the low-privilege staff role.
3. Copy the user's UUID from Authentication / Users.
4. Run this statement in SQL Editor, replacing the UUID with the actual value:

```sql
update public.profiles
set role = 'admin', updated_at = now()
where id = 'REPLACE-WITH-AUTH-USER-UUID';
```

5. Confirm exactly one intended founder account has the admin role. Do not promote accounts based only on an email address supplied by a user.

## 5. Sign in and verify

Run the Next.js app, open /login, and sign in with the account created above. The /admin route checks the verified Supabase identity and the profile role on the server. Database policies independently enforce permissions.

## Important limitations and production checklist

- This is the secure authentication and schema foundation, not a completed CRM. The dashboard currently does not yet read or write these tables.
- The existing sample dashboard was replaced so fictional sample customers and invoice amounts are no longer presented as operational records.
- Add MFA for administrator accounts, review Supabase Auth rate limits and email delivery, configure backups and point-in-time recovery appropriate to the business, and test restore procedures.
- Add audit logging, data retention rules, privacy notices, contractual controls, and a security review before storing real customer, employee, or financial data.
- The initial schema is for Futurevision's internal staff. Do not give customers access to these internal tables. A separate client portal requires tenant-scoped data design and additional policies.
- Do not treat a successful sign-in as proof that the application has been independently security audited.
