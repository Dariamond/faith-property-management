# Faith Property Management International LLC

Marketing and operations site for Faith Property Management International LLC, a Chicago-based real estate brokerage and property management company. The site covers three audiences in one Next.js app:

- **Public marketing** — home page, property listings and detail pages, service pages (brokerage, foreclosure, rent-to-own, property management, social services), about and contact pages, plus rental application, maintenance request, online payment and newsletter forms.
- **Portals** — a tenant portal and an owner portal for signed-in users.
- **Admin back office** — property, application, maintenance, payment, inquiry and user management for admin users.

## Tech stack

- **Next.js 15 (App Router) + React 19 + TypeScript** — server components by default, client components for forms and interactive UI.
- **Tailwind CSS 3** for styling, with shared brand classes (`container-brand`, `btn btn-gold`, `rounded-brand`, `text-muted`, `text-navy`).
- **Prisma 6 on Supabase Postgres** — schema in `prisma/schema.prisma`, migrations under `prisma/migrations`, seed script `prisma/seed.ts`.
- **Auth.js (NextAuth v5) credentials login** — users carry an `id` and a `role` (`ADMIN`, `OWNER`, `TENANT`, `APPLICANT`); admin pages are guarded by `requireAdmin()`.
- **Supabase Storage** for property image uploads.
- **Paystack** for online rent and fee payments.

## Prerequisites

- Node.js 18 or newer and npm.
- A Supabase project, when you want database persistence and image uploads. Without one, the site still builds and runs in no-DB mode (see below).

## Environment variables

Copy `.env.example` to `.env` and fill in real values. Never commit real secrets — keep `.env` and `.env.local` out of version control.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Supabase Postgres **transaction pooler** connection string (port 6543, `?pgbouncer=true`). Used by the app at runtime. |
| `DIRECT_URL` | Supabase **direct session** connection string (port 5432). Used by Prisma for migrations. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL, used by the Storage client for image uploads. |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key. Server-only: never prefix it with `NEXT_PUBLIC_` and never expose it to the browser. |
| `SUPABASE_STORAGE_BUCKET` | Supabase Storage bucket for property photos. Defaults to `property-images`. |
| `AUTH_SECRET` | Auth.js session secret. Generate one with `openssl rand -base64 32`. |
| `NEXTAUTH_URL` | Canonical app URL used by Auth.js, e.g. `http://localhost:3000` in development. |
| `ADMIN_PASSWORD` | **Legacy.** No longer gates anything at runtime, but `npm run db:seed` still uses it to set the seeded admin account's password. |
| `ADMIN_SESSION_SECRET` | **Legacy and unused.** It belonged to the old admin cookie gate that has been removed. It can be deleted from your `.env`. |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack public key. Online payments stay disabled until this is set — the payment form shows an "online payments coming soon" state without it. |
| `PAYSTACK_SECRET_KEY` | Paystack secret key (server-only). Required together with the public key to initialize and verify online payments. |

## Local setup

Scripts below are the ones defined in `package.json`.

```bash
npm install        # installs dependencies and runs `prisma generate` via postinstall
npm run dev        # starts the dev server (turbopack) on http://localhost:3000
npm run db:migrate # prisma migrate dev — creates/applies migrations in development
npm run db:deploy  # prisma migrate deploy — applies committed migrations
npm run db:seed    # loads the demo users and sample properties
npm run db:studio  # opens Prisma Studio
npm run lint       # eslint
npm start          # serves the production build
npm run build      # prisma generate && next build — the build command
```

Typical first run with a database: copy `.env.example` to `.env`, fill in the Supabase and Auth.js values, then `npm install`, `npm run db:deploy`, `npm run db:seed`, `npm run dev`.

## Seeded demo accounts

`npm run db:seed` creates three demo users. Only their emails are listed here; set and retrieve passwords from the sources described, never from this file.

- `admin@faithpmi.com` — role `ADMIN`. Its password is taken from the `ADMIN_PASSWORD` environment variable at seed time (the seed script applies a placeholder fallback if the variable is unset).
- `owner@faithpmi.com` — role `OWNER`. Its password is a fixed demo value defined in `prisma/seed.ts`; the seed run prints it to the console.
- `tenant@faithpmi.com` — role `TENANT`. Its password is a fixed demo value defined in `prisma/seed.ts`; the seed run prints it to the console.

Sign in at [`/login`](src/app/login/page.tsx); admins can also use [`/admin/login`](src/app/admin/login/page.tsx). Both forms post to the same Auth.js credentials login. The seed also replaces the sample property listings (slugs such as `bronzeville-duplex`, `hyde-park-apartment`, `south-shore-land`, `loop-office-space`) and removes the older placeholder listings.

## Running without a database

If `DATABASE_URL` is not set, `src/lib/prisma.ts` reports `isDbConfigured === false` and the app degrades gracefully:

- The site still builds and runs, and property and service pages render the static seed data from `src/data`.
- Form submissions (rental application, maintenance request, contact/inquiry, newsletter) are accepted with a message telling you the submission was received but not stored.
- Admin pages render with a notice that no database is configured.

## Routes

**Public pages**

- `/` — home
- `/about`
- `/contact` — contact form and details
- `/properties`, `/properties/[slug]`
- `/services/[slug]`, `/services/social-services`
- `/rental-application`
- `/maintenance-request`
- `/payments` — online payment page

**Auth**

- `/login`, `/register`, `/post-login`

**Portals**

- `/tenant-portal`
- `/owner-portal`

**Admin back office** (admin role required; unauthenticated visits redirect to `/login`)

- `/admin` plus `/admin/properties` (including `new`, `[id]`, `[id]/edit`), `/admin/applications`, `/admin/maintenance`, `/admin/payments`, `/admin/inquiries`, `/admin/users`, and `/admin/login`

**API routes**

- `/api/auth/[...nextauth]` — Auth.js handlers
- `/api/admin/upload` — property image upload to Supabase Storage; returns `{ url, path }`
- `/api/payments/paystack/initialize` — starts a Paystack transaction
- `/api/payments/paystack/callback` — Paystack redirect/verification endpoint

## Verification

There is no test framework in this project. Changes are verified with:

```bash
npx prisma validate
npm run lint
npm run build
```

The build must succeed even with no database configured.
