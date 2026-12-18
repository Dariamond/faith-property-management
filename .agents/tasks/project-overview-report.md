# Faith Property Management International — Project Overview Report

## Summary (read this first)

This repo is a marketing + operations website for **Faith Property Management International LLC**, a Chicago-based real estate brokerage and property-management business. It is a **Next.js 15 (App Router) + TypeScript + Tailwind CSS** application with **Prisma 6 on Supabase Postgres**, **Auth.js (next-auth v5 beta) credentials login with four roles (ADMIN / OWNER / TENANT / APPLICANT)**, **Supabase Storage for property images**, and an **admin back office** for listings, applications, maintenance, payments, inquiries and users. The public site (home, property listings, services, about, application/maintenance/payment forms) is fully built; tenant and owner portals are working but thin; online payment processing (Paystack) is stubbed for a future "Phase 5".

A distinctive design decision runs through the whole codebase: every database-touching path checks `isDbConfigured` (presence of `DATABASE_URL`) and **degrades gracefully to static seed data or "accepted but not saved" form submissions**, so the site builds and runs even with no database connected. The project is clearly built in phases (comments reference Phase 1–5), and Phase 3 (role-based accounts) has landed while Phase 5 (live payments) has not.

---

## Overview

- Product name (package.json): `faith-property-management`, private, version 0.1.0.
- Business identity lives in `src/config/site.ts`: "Faith Property Management International LLC", Chicago, Illinois, WhatsApp +1 (773) 397-2504, support email richard.edwards@faithpropertymanagement.online. Social links are `#` placeholders and the business address is a TODO.
- Three application areas:
  1. **Public marketing site** (`/`, `/about`, `/properties`, `/properties/[slug]`, `/services/[slug]`, `/services/social-services`, `/rental-application`, `/maintenance-request`, `/payments`).
  2. **Authenticated portals** (`/login`, `/register`, `/post-login`, `/tenant-portal`, `/owner-portal`).
  3. **Admin back office** (`/admin/**`) plus two API routes (`/api/auth/[...nextauth]`, `/api/admin/upload`).

## Tech stack

Evidence: `package.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `prisma/schema.prisma`.

- **Framework:** Next.js `^15.5.28` (App Router, `src/app`), React 19, TypeScript 5.7.3. Dev script uses `next dev --turbopack`.
- **Styling:** Tailwind CSS 3.4.17 with PostCSS/autoprefixer; custom brand palette in `tailwind.config.ts` (`navy`, `gold`, `ink`, `muted`, `mist`, brand radius/shadows, Inter font via `next/font`).
- **ORM/DB:** Prisma 6.19.3 (`@prisma/client`) against **PostgreSQL hosted on Supabase** (`datasource db` uses `DATABASE_URL` + `DIRECT_URL`; migration pooler vs direct connection documented in `.env.example`). Supabase JS SDK 2.120.0 is used **only for Storage** (image uploads), not for data.
- **Auth:** `next-auth` 5.0.0-beta.25 (Auth.js v5) with a single Credentials provider (`auth.ts`), JWT sessions, bcryptjs password hashing.
- **Scripts:** `build` = `prisma generate && next build`; `db:migrate`, `db:deploy`, `db:seed` (tsx prisma/seed.ts), `db:studio`; `postinstall` runs `prisma generate`.
- **next.config.ts:** allows remote images from `images.unsplash.com` plus the Supabase hostname derived from `NEXT_PUBLIC_SUPABASE_URL`.
- **No test framework present** — no test script, no test directories.

## Data model (prisma/schema.prisma)

Enums: `Role` (ADMIN, OWNER, TENANT, APPLICANT), `Listing` (FOR_SALE, FOR_RENT, RENT_TO_OWN), `PropertyType` (HOUSE, APARTMENT, LAND, COMMERCIAL), `PropertyStatus` (DRAFT, AVAILABLE, UNDER_OFFER, SOLD, RENTED), `ApplicationStatus` (PENDING, REVIEWING, APPROVED, REJECTED), `MaintenanceCategory` (PLUMBING, ELECTRICAL, APPLIANCES, HVAC, STRUCTURAL, PEST_CONTROL, OTHER), `MaintenancePriority` (LOW, NORMAL, HIGH, EMERGENCY), `MaintenanceStatus` (OPEN, IN_PROGRESS, RESOLVED, CLOSED), `PaymentType` (RENT, DEPOSIT, SERVICE_CHARGE, APPLICATION_FEE, OTHER), `PaymentStatus` (PENDING, PAID, FAILED, REFUNDED), `InquiryStatus` (NEW, CONTACTED, CLOSED).

Models, in plain terms:

- **User** — an account with unique email, optional name/phone, bcrypt `passwordHash`, a `Role` (defaults to APPLICANT), and an `active` flag used to block sign-in. Owns properties (`OwnerProperties`), holds leases (`TenantLeases`), and has payments.
- **Property** — a listing: unique `slug`, title, description, `priceAmount` Decimal(14,2) with optional `pricePeriod` ("month"/"year") and `currency` (default `"NGN"`), listing/type/status flags, `featured`, beds/baths/area, location + optional address, `images String[]` of URLs, optional per-property `ownerWhatsapp` override, and an optional `owner` User (`onDelete: SetNull`). Related to leases, rental applications, maintenance requests and payments. Indexed on listing/type/status/featured.
- **Lease** — ties one Property to one tenant User (both cascade on delete): start/end dates, `rentAmount`, `rentPeriod` (default "month"), `active` flag. This is the link that powers both portals.
- **RentalApplication** — a public form submission (name, contact, DOB, occupants, employer/job/income, employment type, current address, rent-or-own, move-in date, property of interest, notes) with an `ApplicationStatus` workflow and an optional link to a Property.
- **MaintenanceRequest** — a reported issue (name/email/phone/unit, category, priority, description, optional `photoUrl`, `entryPermission` checkbox) with a `MaintenanceStatus` workflow and optional Property link.
- **Payment** — a payment record: payer name/email, type, Decimal amount + currency (default NGN), unique optional `reference`, `PaymentStatus`, optional `provider` (e.g. "paystack"), and optional links to a User and a Property.
- **Inquiry** — a contact-form message (name, email, optional phone/subject, message) with an `InquiryStatus` workflow.
- **NewsletterSubscriber** — unique email + createdAt.

`prisma/migrations/0_init/migration.sql` is a single baseline migration that creates exactly these 8 tables, the 11 enums above, the unique indexes (User.email, Property.slug, Payment.reference, NewsletterSubscriber.email) and the status/priority/listing/type indexes — i.e. the schema is fully migrated, no drift.

`prisma/seed.ts` upserts: an ADMIN user `admin@faithpmi.com` (password from `ADMIN_PASSWORD` env), an OWNER `owner@faithpmi.com`, a TENANT `tenant@faithpmi.com` (both with the demo passwords defined in the seed file), and 4 sample properties (duplex, apartment, land, office space) with `currency: "USD"`, Chicago-area locations and Unsplash images.

## Public site (src/app)

All public pages render inside `SiteShell` (Header + Footer + WhatsApp float). Shared server actions live in `src/app/actions.ts`: `submitRentalApplication`, `submitMaintenanceRequest`, `subscribeNewsletter`, `submitInquiry` — each validates required fields, returns an `ActionResult { ok, message, saved }`, and returns a graceful "received but not stored" result when `isDbConfigured` is false.

- `/` (`page.tsx` + `components/home/*`): hero, featured properties (server component calling `getFeaturedProperties`), about teaser, services grid, credentials strip, CTA.
- `/about`: static marketing page driven by `src/data/credentials.ts` (credentials timeline and focus areas) and `siteConfig`.
- `/properties`: server-rendered listing page using `getProperties()` (`src/lib/properties.ts`), filtered client-side by `?type=` and `?listing=` search params, rendered as `PropertyCard` grid, plus a WhatsApp contact CTA.
- `/properties/[slug]`: detail page with `generateMetadata`, `PropertyGallery`, price/facts/description panel, WhatsApp deep link (`whatsappPropertyLink`) and mailto CTA. `getPropertyBySlug` only returns AVAILABLE/UNDER_OFFER properties and falls back to seed data when the DB is off.
- `/services/[slug]`: statically generated (`generateStaticParams` over `serviceSlugs`) from `src/data/services.ts`, which defines `foreclosure` and `rent-to-own` service content (tagline, intro image, steps, benefits, CTA).
- `/services/social-services`: a bespoke static page for the client's charitable outreach (school supplies and non-perishable goods to Africa, India, Caribbean Islands), with a code comment listing content still to be supplied by the client (photos, impact figures, donation logistics).
- `/rental-application` and `/maintenance-request`: form pages wrapping `components/forms/RentalApplicationForm.tsx` and `MaintenanceRequestForm.tsx`, which call the matching server actions with `useTransition` and show success states.
- `/payments`: public "Online Payment" page whose `PaymentForm` is a **disabled placeholder** — the Pay button is `disabled` and the panel says live Paystack processing arrives in Phase 5. No payment row is ever created from this page.
- `/login`, `/register`, `/post-login`: see Auth & roles below.
- Contact CTA blocks (`components/ContactCTA.tsx`) use WhatsApp/mailto links only — notably, `submitInquiry` exists in `actions.ts` and an `Inquiry` admin page exists, but **no public contact form calls `submitInquiry`**, so nothing currently populates the Inquiry table.

## Tenant/Owner portals

- `/tenant-portal` (`src/app/tenant-portal/page.tsx`): server component calling `auth()`; redirects to `/login` unless role is TENANT or ADMIN (defense in depth beyond middleware). Shows the user's active lease (property, rent, dates), their payment history (`Payment` rows where `userId` matches), and an inline maintenance-request form posting to `submitTenantMaintenance` (`tenant-portal/actions.ts`), a thin wrapper that reuses `submitMaintenanceRequest`. Links to `/payments`.
- `/owner-portal` (`src/app/owner-portal/page.tsx`): same auth pattern for OWNER or ADMIN. Shows stats (properties, active leases, open maintenance, total PAID income), the owner's properties (`ownerId` match), leases with tenant names (via `property.ownerId`), recent maintenance and recent payments for their properties.
- `/payments`: the shared "make a payment" entry point used by both roles — currently informational only (see above).
- Both portals render inside the public site shell and use `/api/auth/signout` links to sign out.

## Admin area (src/app/admin)

- **Layout** (`admin/layout.tsx`): reads the `x-pathname` header (set by middleware) to detect `/admin/login`, which renders standalone; all other admin routes get the `AdminSidebar` shell. The sidebar (`components/admin/AdminSidebar.tsx`) links Dashboard, Properties, Applications, Maintenance, Payments, Inquiries, Users, plus "view website" and a NextAuth `signOut` button.
- **Dashboard** (`admin/page.tsx`): stat cards from `getAdminStats()` (`src/lib/admin-data.ts`): total properties, active listings, pending applications, open maintenance, payment count, new inquiries; quick-action links; shows a `DbNotice` when the DB is not connected.
- **Properties** (`admin/properties/page.tsx` + `actions.ts`, `new/page.tsx`, `[id]/edit/page.tsx`): full CRUD. `createProperty`/`updateProperty` parse the shared `PropertyForm` payload, slugify the title (with a timestamp suffix on collision), validate title/location/price, revalidate `/admin/properties`, `/properties` and `/`, then redirect. `deleteProperty` removes the row and revalidates. `PropertyForm` (`components/admin/PropertyForm.tsx`) includes the `ImageUploader` client component, which compresses images client-side (max 1600px, WebP q0.82, ≤5MB, ≤12 images, 3 concurrent) and uploads each file to `POST /api/admin/upload`.
- **Users** (`admin/users/page.tsx` + `actions.ts`): create users (email/name/phone/role/password), change role, reset password, toggle active, delete. Every action calls a local `requireAdmin()` helper that runs `auth()` and redirects unless `session.user.role === "ADMIN"` — the only admin action module with an explicit server-side role check.
- **Applications / Maintenance / Payments / Inquiries** pages: server components listing each table newest-first with `StatusControls` selects (`components/admin/StatusControls.tsx` + `StatusSelect.tsx`) that call the matching action in `admin/submissions-actions.ts` (`setApplicationStatus`, `setMaintenanceStatus`, `setPaymentStatus`, `setInquiryStatus`) and revalidate the admin path.
- **Admin login** (`admin/login/`): `page.tsx` renders the shared `components/forms/LoginForm.tsx` (email + password, NextAuth credentials) rather than the local `AdminLoginForm.tsx`. That `AdminLoginForm.tsx` is a password-only form wired to `adminLogin` in `admin/login/actions.ts`, which sets the legacy HMAC-signed `fpm_admin` cookie from `src/lib/admin-auth.ts` — a Phase 2 gate that is now largely superseded by NextAuth. `adminLogout` deletes that cookie.
- **Authorization summary:** `src/middleware.ts` runs Auth.js over `/admin/:path*`, `/owner-portal/:path*`, `/tenant-portal/:path*`; `auth.config.ts`'s `authorized` callback allows `/login` and `/admin/login` publicly, requires ADMIN for `/admin`, OWNER-or-ADMIN for `/owner-portal`, TENANT-or-ADMIN for `/tenant-portal`. The portals re-check roles in-page. Admin property/submission actions and admin pages other than users rely on middleware alone (no in-action `auth()` check), and the upload route checks the legacy admin cookie, not the NextAuth session (details in Conclusions).

## API routes

- `src/app/api/auth/[...nextauth]/route.ts`: exports Auth.js `GET`/`POST` handlers from `auth.ts` — the credentials login endpoint and signout endpoint used by the login/register flows and portal sign-out links.
- `src/app/api/admin/upload/route.ts`: Node-runtime POST endpoint for property image upload. Requires the legacy `fpm_admin` cookie (`verifyAdminToken`); returns 503 when Supabase storage env is missing; validates MIME (jpeg/png/webp) and 5MB size; uploads to `properties/<year>/<uuid>.<ext>` in the configured bucket (auto-created public bucket via `ensureBucket`), returning the public URL.

## Components and lib

`src/components/`:

- Site chrome: `SiteShell.tsx`, `Header.tsx` (client component with desktop/mobile nav from `src/config/nav.ts`, including Services and Portals dropdowns), `Footer.tsx`, `Logo.tsx`, `Icon.tsx` (inline SVG icon set), `WhatsAppFloat.tsx` (floating WhatsApp button), `PageBanner.tsx`, `ContactCTA.tsx`, `NewsletterForm.tsx` (client component calling `subscribeNewsletter`), `PropertyGallery.tsx`, `PortalLanding.tsx` (reusable portal feature/quick-link layout).
- `home/`: `Hero.tsx`, `SearchBox.tsx`, `FeaturedProperties.tsx` (async server component over `getFeaturedProperties`), `PropertyCard.tsx`, `About.tsx`, `Services.tsx`, `CredentialsStrip.tsx`, `CallToAction.tsx`.
- `forms/`: `Field.tsx` (Label/TextInput/TextArea/Select/FormSection primitives), `LoginForm.tsx` (`useActionState` over `loginAction`), `RegisterForm.tsx` (`registerAction`), `RentalApplicationForm.tsx` and `MaintenanceRequestForm.tsx` (`useTransition` over `submitRentalApplication`/`submitMaintenanceRequest`), `PaymentForm.tsx` (disabled Paystack placeholder).
- `admin/`: `AdminSidebar.tsx`, `PropertyForm.tsx`, `ImageUploader.tsx`, `StatusSelect.tsx`, `StatusControls.tsx`, `DeletePropertyButton.tsx` (confirm + `deleteProperty`), `ui.tsx` (AdminPageHeader, StatCard, Card, EmptyState, DbNotice, Badge).

`src/lib/`:

- `prisma.ts`: Prisma singleton plus the `isDbConfigured` flag that powers every graceful-degradation path in the app.
- `properties.ts`: maps DB rows or seed data to a normalized `PropertyView` (labels for listing/type, price formatting, fallback image) and exposes `getProperties`, `getFeaturedProperties`, `getPropertyBySlug` — each with seed/empty fallbacks and error logging.
- `admin-data.ts`: `getAdminStats()` aggregate counts for the dashboard.
- `admin-auth.ts`: edge-compatible HMAC token helpers for the legacy `fpm_admin` cookie (create/verify with 7-day TTL) and a constant-time-ish `checkAdminPassword` against `ADMIN_PASSWORD` (insecure dev default documented in code).
- `admin-session.ts`: server-only `isAdminAuthed()` reading the cookie via `next/headers`.
- `supabase-server.ts`: server-only Supabase service-role client for Storage, bucket name from `SUPABASE_STORAGE_BUCKET` (default `property-images`), `ensureBucket()` idempotent bucket creation.

`src/data/`: static fallback content — `properties.ts` (Phase 1 seed listings), `services.ts` (foreclosure / rent-to-own service content + `serviceSlugs`), `credentials.ts` (about-page credentials and focus areas). `src/config/`: `site.ts` (identity, WhatsApp link builders) and `nav.ts` (main nav, service links, portal links). `src/types/next-auth.d.ts`: augments Session/User/JWT with `id` and `role`.

## Auth & roles

- `auth.ts` builds Auth.js with the Credentials provider: normalizes email, looks up the `User`, rejects inactive users or missing hashes, compares bcrypt, and returns `{ id, name, email, role }`. JWT callback persists `id` and `role`; session callback copies them onto `session.user`; type augmentation is in `src/types/next-auth.d.ts`.
- `auth.config.ts` sets the sign-in page to `/login`, JWT session strategy, and the `authorized` route rules described above.
- `/login` posts to `loginAction` (`src/app/login/actions.ts`) which calls `signIn("credentials", …, { redirect: false })` then redirects to `/post-login`.
- `/register` posts to `registerAction` (`src/app/register/actions.ts`): validates email/password (min 6 chars), rejects duplicate emails, hashes with bcrypt, creates the user with role TENANT or OWNER (the form offers the choice; ADMIN cannot be self-registered), signs in, redirects to `/post-login`.
- `/post-login` (`src/app/post-login/page.tsx`) is a pure router: ADMIN → `/admin`, OWNER → `/owner-portal`, TENANT → `/tenant-portal`, otherwise `/`.
- Role checks exist at three layers: middleware (`authorized`), in-page checks on both portals and on admin user actions (`requireAdmin()`), and the legacy cookie check on the upload route.

## Environment & config

`.env.example` documents (names only; actual `.env` / `.env.local` values were not read or printed):

- Database: `DATABASE_URL` (Supabase transaction pooler, port 6543) and `DIRECT_URL` (direct session URL, port 5432) — present in `.env`.
- Supabase storage: `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (server-only), `SUPABASE_STORAGE_BUCKET` — present in `.env`.
- Legacy admin gate: `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` — present in `.env.local`.
- Auth.js: `AUTH_SECRET`, `NEXTAUTH_URL` — present in `.env.local`.
- Paystack (Phase 5, unused so far): `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY`, `PAYSTACK_SECRET_KEY`.
- `.gitignore` excludes `.env` and `.env*.local`, so secrets stay out of git. `next.config.ts` whitelists Unsplash and the Supabase host for `next/image`. No README, AGENTS.md or CONTRIBUTING.md exists in the repo root.

---

## Conclusions and recommendations

The application is coherent and production-shaped: a real marketing site, real persistence with graceful fallbacks, real role-based auth, and a genuinely useful admin CRUD back office. The main gaps are leftovers from the phased build:

1. **Inquiry dead end.** `submitInquiry` and the admin `/admin/inquiries` page exist, but no public form calls the action (contact CTAs are WhatsApp/mailto only). Recommendation: add a contact form (e.g. on `/about` or a `/contact` route) using the existing `Field.tsx` + `useTransition` pattern, or remove the unused action and admin page.
2. **Legacy admin auth still partially live.** `/admin/login` renders the NextAuth `LoginForm`, so the local `AdminLoginForm.tsx`/`adminLogin`/`adminLogout`/`admin-auth.ts`/`admin-session.ts` cookie machinery is redundant for pages — yet `/api/admin/upload` still authorizes with the old `fpm_admin` cookie, which a NextAuth-logged-in admin will not have, so image uploads will 401 for real admins. Recommendation: switch the upload route to `auth()` with an ADMIN role check, and delete the legacy admin login pieces.
3. **Uneven server-side guards.** Admin user actions call `requireAdmin()`, but property CRUD and the four submission-status actions only rely on middleware. Since these are `"use server"` functions reachable by POST from any page, adding the same `requireAdmin()` check (or a shared helper) to `admin/properties/actions.ts` and `admin/submissions-actions.ts` would close a defense-in-depth gap.
4. **Payments are not implemented.** The public `/payments` form is disabled and no `Payment` rows are ever created by the app; the admin payments page and both portals read a table nothing writes (besides seed/manual SQL). This matches the documented Phase 5 plan (Paystack keys already reserved in env); either wire Paystack or make the placeholder clearer to users.
5. **Currency/locale inconsistencies.** The schema defaults to `NGN` and several admin/public labels render "₦" or `en-NG` formatting, while seed data uses USD amounts, portals render "$", and the business is Chicago-based with a US phone number. Recommendation: standardize on USD formatting (or drive it from the `currency` column everywhere) and fix the hardcoded "₦"/"$" labels in `PaymentForm`, `PropertyForm`, admin tables and portals.
6. **Seed/naming residue.** Seed slugs reference Lagos/Abuja neighborhoods (`lekwi`, `vi`, `ibeju`, `abuja-office-space`) while locations are Chicago — cosmetic, but confusing; renaming slugs is optional since they are only identifiers.
7. **No tests and no README.** There is no test framework, no test script, and no contributing/setup documentation; adding at least a README documenting env setup, seeding (`npm run db:seed`) and the seeded demo accounts would materially help future maintenance.
8. **Social content TODOs.** `services/social-services/page.tsx` lists client content still needed (photos, impact figures, donation logistics), and `siteConfig` still has placeholder social links and an unconfirmed business address.

Nothing was modified during this investigation; this report is the only output.
