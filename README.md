# Compilexa — React + Supabase

Student reservations and instructor applications are submitted to Supabase. The original homepage design/content are retained.

## 1. Install
Requires Node.js 18.18+ (Node.js 20+ recommended).
```bash
npm install
```

## 2. Configure Supabase
1. Create a project at https://supabase.com/dashboard.
2. Open **Project Settings → API** and copy the **Project URL** and **publishable key** (or legacy `anon` key).
3. Open **SQL Editor → New query**, paste `supabase/schema.sql`, and run it. It creates `public.requests`, enables Row Level Security, and allows public inserts only. Public visitors cannot read or modify saved requests.

## 3. Environment variables
Copy `.env.example` to `.env.local` in the project root and replace the placeholders:
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
VITE_WHATSAPP_LINK=
```
`VITE_WHATSAPP_LINK` is optional (example `https://wa.me/201234567890`). Never put a `service_role` or secret key in frontend code. Do not commit `.env.local`. Restart Vite after changing environment variables.

## 4. Run and test
```bash
npm run dev
```
Submit a student request from **Join us** and an instructor application from **Teach with us**. Check **Table Editor → requests** in Supabase. The `type` column identifies the form and submitted fields are stored in `data`.

## 5. Deploy
Add the same environment variables to the hosting provider and rebuild/redeploy.

If the form reports it is not configured, check `.env.local`. For RLS/permission errors, run `supabase/schema.sql` in the correct Supabase project. This archive does not contain credentials; create your own Supabase project and add its URL and public key.
