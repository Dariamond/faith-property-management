# Faith Property Management International — Site Handover Guide

Welcome! This guide explains how your website works and how to manage it day-to-day. No technical knowledge is needed. Read through it once so you know what's here, then come back to specific sections when you need them.

---

## 1. Website Overview

Your website is a full marketing and operations platform for **Faith Property Management International LLC**. It serves three groups of people at once:

- **The public** — anyone who visits can browse properties, read about your services, submit a rental application, report a maintenance issue, and send you a contact message.
- **Tenants and owners** — clients who have accounts can log in to view their lease, payment history, and submit maintenance requests.
- **You (the admin)** — you manage everything from a private admin dashboard: properties, applications, maintenance, payments, inquiries, and user accounts.

**Live site:** https://faithpropertymanagement.online

**Admin dashboard:** https://faithpropertymanagement.online/admin

---

## 2. Accounts & Login

### The three account types

| Account type | What they can do |
|---|---|
| **Admin** | Full access — manage all properties, applications, maintenance, payments, inquiries, and user accounts. This is your account. |
| **Owner** | Log in to their own portal to see their properties, tenants, maintenance requests, and payment income. |
| **Tenant** | Log in to their own portal to see their active lease, payment history, and submit a maintenance request. |

There is also an **Applicant** role, which is what someone becomes if they register through the public website without selecting Owner or Tenant. Applicants do not get a portal.

---

### How to log in as Admin

1. Go to: https://faithpropertymanagement.online/admin/login
2. Enter your **email** and **admin password**.
3. You will be taken straight to the admin dashboard.

> **Note:** Your admin password is set through Vercel (explained in Section 8). If you ever change it there, your old password stops working immediately.

---

### How tenants and owners log in

1. Go to: https://faithpropertymanagement.online/login
2. Enter their **email address** and **password**.
3. The site automatically sends them to the right place — tenants go to the Tenant Portal, owners go to the Owner Portal.

---

### How to register a new tenant or owner account

Anyone can self-register at: https://faithpropertymanagement.online/register

They choose their role (Tenant or Owner) during registration. After registering they can log in immediately.

You can also create accounts yourself directly from the **Admin Dashboard → Users** section (see Section 3).

> **Important:** No one can self-register as an Admin. Admin accounts can only be created from inside the admin dashboard.

---

### Demo accounts (for testing)

Three demo accounts were created when the site was first set up:

- `admin@faithpmi.com` — Admin role
- `owner@faithpmi.com` — Owner role
- `tenant@faithpmi.com` — Tenant role

The admin account's password is whatever you have set in the `ADMIN_PASSWORD` environment variable on Vercel.

The owner and tenant demo account passwords are fixed values set in the database setup file (`prisma/seed.ts`). Your developer can tell you what they are, or you can reset them from **Admin → Users**.

> **Do not use demo accounts for real clients.** Create fresh accounts for real tenants and owners.

---

### How to change the admin password

Your admin password is controlled by an environment variable called `ADMIN_PASSWORD` on Vercel:

1. Log in at vercel.com
2. Open your project (dariamond1)
3. Go to **Settings → Environment Variables**
4. Find `ADMIN_PASSWORD` and update the value
5. Redeploy the site (see Section 8 for how to do that)

After redeploying, the new password takes effect.

---

## 3. Admin Dashboard — Full Walkthrough

Log in at https://faithpropertymanagement.online/admin/login to reach the dashboard. The left sidebar lists every section.

---

### Dashboard (home screen)

The first thing you see after logging in. It shows six summary numbers:

- **Total Properties** — how many properties exist in the system
- **Active Listings** — properties currently visible and available
- **Pending Applications** — rental applications waiting for your review (highlighted if any are waiting)
- **Open Maintenance** — maintenance requests not yet resolved (highlighted if any are open)
- **Payments** — total payment records in the system
- **New Inquiries** — contact form messages you haven't responded to yet (highlighted if any are new)

Click any number to go straight to that section. Quick-action buttons along the bottom let you add a property or review applications without navigating the sidebar.

---

### Properties

Manage every property listing on your site.

**What you see:** A table of all your properties with their title, location, price, listing type, status, and whether they're featured on the home page.

**To add a new property:**
1. Click **+ Add Property** (top right of the Properties page, or from the Dashboard).
2. Fill in the title, location, price, description, and choose the type and listing.
3. Upload photos using the image uploader (supports JPG, PNG, WebP — up to 12 photos, 5MB each).
4. Click **Save** to publish.

**To edit a property:**
1. Find it in the table and click **Edit**.
2. Change whatever you need and click **Save**.

**To delete a property:**
1. Find it in the table and click **Delete**.
2. Confirm the deletion. This cannot be undone.

**Property settings explained:**

- **Listing type** — *For Sale*, *For Rent*, or *Rent to Own*. Controls which filter the property appears under.
- **Property type** — *House*, *Apartment*, *Land*, or *Commercial*.
- **Status:**
  - *Draft* — saved but not visible to the public yet.
  - *Available* — live and showing on the public site.
  - *Under Offer* — still visible but marked as under offer.
  - *Sold* / *Rented* — no longer shown as available.
- **Featured** — tick this to show the property in the "Featured Properties" section on the home page.

> **Tip:** Set status to *Draft* while you're still filling in details, then switch to *Available* when it's ready to go live.

---

### Applications

Rental applications submitted through the public **Rental Application** form at https://faithpropertymanagement.online/rental-application.

**What you see:** A list of all applications with the applicant's name, contact details, the property they're interested in, and the current status.

**Application workflow:**

1. A new application arrives with status **PENDING**.
2. When you start reviewing it, change the status to **REVIEWING**.
3. Once you've made a decision, change the status to **APPROVED** or **REJECTED**.

**To change the status:**
1. Find the application in the list.
2. Use the status dropdown next to it.
3. The change saves automatically.

---

### Maintenance

Maintenance requests submitted through the public **Maintenance Request** form or by tenants from their portal.

**What you see:** A list of all requests with the reporter's name, the issue category, priority level, and current status.

**Maintenance workflow:**

1. A new request arrives with status **OPEN**.
2. When work begins, change it to **IN_PROGRESS**.
3. When the work is done, change it to **RESOLVED**.
4. Once everything is confirmed and closed out, change it to **CLOSED**.

**To change the status:**
1. Find the request in the list.
2. Use the status dropdown next to it.
3. The change saves automatically.

> **Priority levels** are set by the person submitting the request: Low, Normal, High, or Emergency. Keep an eye on Emergency requests.

---

### Payments

Payment records in the system.

**What you see:** A list of all payment records with the payer's name, payment type, amount, and status.

**Payment statuses:** *Pending*, *Paid*, *Failed*, *Refunded*.

You can update the status using the dropdown next to each record.

> **Note:** Until Paystack is switched on (see Section 7), payment records are not created automatically. You would need to add or update them manually. Once Paystack is live, records are created automatically when a payment is made online.

---

### Inquiries

Messages submitted through the **Contact** page at https://faithpropertymanagement.online/contact.

**What you see:** A list of contact form submissions with the sender's name, email, subject, and message.

**Inquiry statuses:**
- **NEW** — just received, not yet actioned.
- **CONTACTED** — you've replied or reached out to this person.
- **CLOSED** — fully resolved.

**To update the status:**
1. Find the inquiry in the list.
2. Use the status dropdown next to it.
3. The change saves automatically.

---

### Users

Manage all accounts — admins, owners, and tenants.

**What you see:** A table of all registered users with their name, email, role, and account status (active or deactivated).

**To create a new user:** Use the **+ Create User** button (or the form at the top of the page). Fill in email, name, phone number, choose a role, and set a password.

**To change a user's role:**
1. Find the user in the table.
2. Use the **Role** dropdown to select the new role (Tenant, Owner, Admin, or Applicant).
3. Click **Save** next to the dropdown.

**To reset a user's password:**
1. Find the user in the table.
2. Type a new password in the **New pwd** field on that row.
3. Click **Reset**.

**To deactivate a user** (blocks them from logging in without deleting their data):
1. Find the user in the table.
2. Click the **Deactivate** button on their row.
3. To re-enable them later, click **Activate**.

**To delete a user:**
1. Find the user in the table.
2. Click **Delete** on their row.
3. This permanently removes the account and cannot be undone.

---

## 4. Public Website — What Visitors See

These pages are open to anyone, no login needed.

### Home page — /
The main landing page. Shows a hero banner, featured properties (properties you've marked as "Featured" in the admin), a brief about section, and links to your services.

### Properties — /properties
A grid of all your **Available** and **Under Offer** listings. Visitors can filter by property type (house, apartment, land, commercial) and listing type (for sale, for rent, rent to own). Clicking a property opens its detail page.

### Property detail — /properties/[name]
Shows full details for a single property: photos, price, number of bedrooms/bathrooms, description, and buttons to contact you by WhatsApp or email about that specific property.

### Services pages
- **/services/foreclosure** — explains your foreclosure assistance service.
- **/services/rent-to-own** — explains the rent-to-own path with steps and benefits.
- **/services/social-services** — describes your charitable outreach work (school supplies and goods to Africa, India, and Caribbean Islands).

### About — /about
Tells your company's story, credentials, and areas of focus.

### Contact — /contact
A contact form visitors can fill in to send you a message directly. Submissions go into the **Inquiries** section of your admin dashboard.

### Rental Application — /rental-application
A full rental application form collecting the applicant's personal details, employment, current address, and the property they're interested in. Submissions appear in the **Applications** section of your admin dashboard.

### Maintenance Request — /maintenance-request
A form for anyone (not just tenants) to report a maintenance issue. Submissions appear in the **Maintenance** section of your admin dashboard.

### Payments — /payments
An online payment page. Currently shows a **"coming soon"** message until Paystack is configured (see Section 7).

---

## 5. Tenant Portal

**How tenants access it:**
1. Tenant logs in at https://faithpropertymanagement.online/login
2. They are automatically redirected to https://faithpropertymanagement.online/tenant-portal

**What tenants can see:**

- **My lease** — the property they're renting, the rent amount, start and end dates.
- **Payment history** — a list of all payments recorded against their account.
- **Maintenance request form** — they can report an issue directly from their portal. Their name and email are pre-filled. The request goes to the **Maintenance** section of your admin dashboard.
- A link to the **Payments** page where they can make a payment online (once Paystack is enabled).

> Tenants can only see their own information. They cannot see other tenants or other properties.

---

## 6. Owner Portal

**How owners access it:**
1. Owner logs in at https://faithpropertymanagement.online/login
2. They are automatically redirected to https://faithpropertymanagement.online/owner-portal

**What owners can see:**

- **Summary stats** — number of their properties, active leases, open maintenance requests, and total confirmed income.
- **My properties** — all properties assigned to their account (you assign a property to an owner by setting the owner field when editing the property in admin).
- **Tenants & leases** — a list of all active and past leases for their properties, showing which tenant is in which property and what the rent is.
- **Recent maintenance** — the latest maintenance requests for their properties, with status and priority.
- **Recent payments** — the latest payment records for their properties, showing payer name, type, amount, and status.

> Owners can only see data related to their own properties. They cannot access the admin dashboard.

---

## 7. Online Payments (Paystack)

Online payments are **not yet active**. The payment page shows a "coming soon" message.

### How to turn payments on

You need two keys from your Paystack account (available at dashboard.paystack.com):

1. Log in to Vercel and go to your project settings (see Section 8).
2. Under **Environment Variables**, add these two new variables:
   - `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` — your Paystack **public** key
   - `PAYSTACK_SECRET_KEY` — your Paystack **secret** key
3. Redeploy the site (see Section 8).

The payment form will activate automatically once both keys are present.

### What happens when a payment is made

1. A visitor goes to the Payments page and fills in the payment form.
2. They are redirected to Paystack's secure payment page to complete the transaction.
3. Once paid, Paystack sends a confirmation back to your site.
4. A new payment record is created in your admin dashboard under **Payments**, marked as **Paid**.

---

## 8. Managing the Site on Vercel

Your site is hosted on **Vercel**. You can find it at: https://vercel.com/dariamond1

### How deployments work

Your website's code lives on GitHub. Every time code is pushed to the `main` branch on GitHub, Vercel automatically picks it up and publishes a new version of the site within a few minutes. You don't need to do anything — it happens automatically.

### Where environment variables live

Environment variables are settings and passwords that your site needs to run. To view or change them:

1. Log in at vercel.com
2. Click on your project
3. Click **Settings** (top menu)
4. Click **Environment Variables** (left sidebar)

### Key environment variables

| Variable name | What it controls |
|---|---|
| `ADMIN_PASSWORD` | Your admin login password. Change this to change your admin password. |
| `AUTH_SECRET` | A security key that keeps login sessions safe. Do not change this unless instructed by your developer. |
| `NEXTAUTH_URL` | The live URL of your site (`https://faithpropertymanagement.online`). Do not change this. |
| `DATABASE_URL` | Connects the site to your database (Supabase). Do not change this unless your database moves. |
| `DIRECT_URL` | A second database connection used for maintenance tasks. Do not change this. |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project address (needed for image uploads). |
| `SUPABASE_SERVICE_ROLE_KEY` | A secret key for your Supabase storage. Keep this private — never share it. |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack public key — add this to enable payments. |
| `PAYSTACK_SECRET_KEY` | Paystack secret key — add this to enable payments. Keep it private. |

### How to redeploy after changing environment variables

Changing an environment variable on Vercel does not take effect until the site is redeployed. To trigger a redeploy:

1. On Vercel, go to your project.
2. Click the **Deployments** tab.
3. Find the most recent deployment at the top of the list.
4. Click the three-dot menu (⋯) next to it.
5. Click **Redeploy**.

The site will update within a couple of minutes.

---

## 9. Domain

Your domain name is **faithpropertymanagement.online**. It is registered with **WhoGoHost**.

- To manage the domain (renew it, update DNS settings): log in at https://panel.whogohost.com
- The domain's DNS is pointed to Vercel using an **A record** and a **CNAME record**. This is what makes `faithpropertymanagement.online` load your Vercel-hosted site.

> **Do not change DNS settings** unless you are moving the site or know exactly what you're doing. An incorrect DNS change can take your site offline for up to 24 hours.

---

## 10. Database (Supabase)

Your site stores all its data — properties, users, applications, maintenance requests, payments, and inquiries — in a database hosted on **Supabase**.

**To view the database directly:** Log in at https://supabase.com and open your project. You can see all tables there, though day-to-day you won't need to.

**Property images** are stored in Supabase Storage (a file storage system, separate from the database tables). When you upload a photo in the admin Properties section, it goes there automatically.

### If the database is temporarily unreachable

The site is designed to keep working even if the database has a brief outage:

- The public pages (home, properties, services, about) will continue to show, using the built-in sample data.
- The admin dashboard will show a notice that the database is not connected.
- Form submissions (contact, rental application, maintenance request) will show a message saying the form was received but not saved yet.

This is a safety net for short outages. If the database is unreachable for more than a few hours, contact your developer.

---

## 11. What to Do If Something Breaks

Don't panic — most issues are straightforward to diagnose and fix.

### Check the deployment logs

If something looks wrong or the site shows an error:

1. Go to vercel.com and open your project.
2. Click the **Deployments** tab.
3. Click the most recent deployment.
4. Click the **Functions** tab (or look at the build output) to see any error messages.

### Roll back to the previous version

If the site breaks after a code change, you can go back to the last working version:

1. Go to the **Deployments** tab on Vercel.
2. Find the deployment just before the broken one.
3. Click the three-dot menu (⋯) next to it.
4. Click **Promote to Production**.

The site will switch back to the previous version immediately.

### Admin login stops working

1. Check that `ADMIN_PASSWORD` in Vercel environment variables is correct.
2. Make sure you've redeployed after changing it.
3. Try logging in again.

### Images stop uploading

1. Check that `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set correctly in Vercel environment variables.
2. Log in to Supabase and confirm the project is running and storage is accessible.
3. Try redeploying the site.

### Contact your developer

If none of the above resolves the issue, contact the developer who built the site. The site email is richard.edwards@faithpropertymanagement.online. When you contact them, describe:
- What you were doing when the problem occurred
- What URL was showing the error
- Any error message you saw
- When it started happening

---

*This document covers the site as built. Some features, including online payments and the social services content, are ready to activate once you supply the final details. Your developer can help you complete those steps.*
