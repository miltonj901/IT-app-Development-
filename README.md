# Futurevision Technologies

**One company. Every technology solution.**

Futurevision Technologies is a Memphis, Tennessee-based full-service technology company focused on practical software, websites, business automation, IT support, and digital solutions.

## Launch focus
The first release establishes a professional public website and clear service offering. The internal operations dashboard now has a Supabase authentication and database foundation; live CRM module workflows are still under development.

### Initial services
- Website design and development
- Business workflow automation
- IT support and technology consulting
- Small-business application development
- Website care and maintenance

## Repository structure
- `apps/website` — public company website and staff operations workspace built with Next.js, React, TypeScript, and Tailwind CSS
- `supabase/migrations` — database schema, triggers, and Row Level Security policies
- `docs/` — business, service, pricing, brand, operations, roadmap, and secure setup documentation
- `.github/workflows` — automated build checks

## Run locally
Requirements: Node.js 20.9+ and npm.

```bash
cd apps/website
npm install
cp ../../.env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Secure operations setup
Follow [docs/SECURE_SETUP.md](docs/SECURE_SETUP.md) to create a Supabase project, configure environment variables, apply the SQL migration, create the first staff account, and promote the founder account to admin.

The staff login is at `/login`; the protected operations workspace is at `/admin`. Public self-registration is not provided. The app uses the Supabase publishable key only; never place a secret/service-role key in browser code, a `NEXT_PUBLIC_*` variable, or this public repository.

## Delivery status
- [x] Repository foundation and company documentation
- [x] Responsive public website starter
- [x] Home, Services, About, and Contact pages
- [x] CI build workflow
- [x] Supabase SSR client and session-refresh middleware foundation
- [x] Staff login and server-side role check for the operations dashboard
- [x] Initial PostgreSQL schema and Row Level Security policies
- [ ] Create and connect the live Supabase project
- [ ] Apply and test the database migration
- [ ] Connect live lead, project, invoice, and support workflows
- [ ] Add MFA, audit logging, backup/restore testing, and production security review
- [ ] Configure production hosting and custom domain
- [ ] Verify legal business details and public contact channels

Planning prices and service descriptions are internal working material, not binding quotes or guarantees. Review scope, contracts, insurance, tax, privacy, and regulatory obligations before accepting customer work.
