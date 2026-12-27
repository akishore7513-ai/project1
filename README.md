# AK Design Studio

A responsive creative portfolio for A. Kishore, built with React, TypeScript, Vite, Tailwind CSS, React Three Fiber, GSAP, and Framer Motion.

## Run locally

```sh
npm install
npm run dev
```

Create a `.env` file from `.env.example` to add verified contact details, social profile URLs, and the Supabase project URL and publishable anon key. The contact form opens the visitor's email application; it does not submit data to a server.

## Customer reviews

The review module uses Supabase Postgres, Supabase Auth, and an Edge Function. No project credentials, customer reviews, admin users, or testimonials are included in this repository.

1. Create a Supabase project and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the frontend environment. The anon key is public; never put the service-role key in frontend variables.
2. Apply `supabase/migrations/20261225120000_customer_reviews.sql` with the Supabase CLI (`supabase db push`) or the SQL editor.
3. Set the Edge Function secrets `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `ALLOWED_ORIGINS` (a comma-separated list of exact site origins, including the local development origin if needed). Deploy `supabase/functions/submit-review` with JWT verification enabled.
4. Create an administrator in Supabase Auth, then set that user's **app metadata** to `{"role":"admin"}` from a trusted Supabase admin interface. Do not use editable user metadata for this role. Administrators sign in at `/admin`; public registration is not provided.

The migration denies direct browser access to the review table. Public reads go through a view that includes approved reviews only and omits email addresses. Admin reads use a role-filtered view; edits, status changes, and deletion use authorization-checked database functions. New reviews are inserted by the Edge Function as pending, with server-side validation, a database-enforced duplicate guard, and a hashed rate limit using trusted client-IP headers when available (email-based fallback otherwise). The database, admin login, and submissions are unavailable until the Supabase project and Edge Function are configured.

For a static host, configure `/admin` to fall back to `index.html` so the Vite app can render the private route. Set Supabase Auth's site URL and redirect allowlist for the deployed site. No reviews are seeded; only real customer submissions approved by an administrator can appear publicly.

## Review verification checklist

After configuring a Supabase project, verify the live integration before launch:

- Submit a valid review; confirm it is stored as pending and absent from the public view.
- Check invalid email, missing stars, short/long text, a repeated email/service pair, and repeated submissions; confirm server errors are shown and no invalid review is stored.
- Sign in as an admin; verify pending, approved, and rejected filters, search, editing, approval/rejection, and deletion.
- Confirm only an approved review appears publicly, the public response omits customer email, and rejected/pending reviews do not appear.
- Sign in as a non-admin account and confirm it cannot read the admin view or execute admin actions.
- Check the review form and dashboard at mobile and desktop widths.

These live database/auth checks require the site's Supabase project and are not represented as completed by the local validation unit tests.

## Production build

```sh
npm run build
npm run preview
```
