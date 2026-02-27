# MTBH Operations Hub

Enterprise operations documentation portal built with **Next.js App Router**, **TypeScript**, **Tailwind v4**, and **shadcn/ui**.

## Features

- Dashboard with core documentation metrics
- Modular route sections:
  - `/dashboard`
  - `/policies`
  - `/sops`
  - `/templates`
  - `/governance`
  - `/controls`
  - `/downloads`
  - `/admin` (placeholder, intentionally hidden from sidebar nav)
- Reusable data table UI with search, filter, and sort
- Document detail pages with markdown rendering
- Create-document form with validation (zod + react-hook-form)
- Optional file upload to Supabase Storage bucket: `mtbh-operations-hub-files`
- Loading and error states for app routes
- Strict TypeScript-safe code (no `any` usage)

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui components
- Supabase JS client
- Zod
- Lucide icons

## Setup

### 1) Install dependencies

```bash
npm install
```

### 2) Configure env vars

```bash
cp .env.local.example .env.local
```

Populate:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

If not provided, the app falls back to local mock data for browsing and UI testing.

### 3) Run dev server

```bash
npm run dev
```

Open `http://localhost:3000`.

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor and run:
   - `supabase/schema.sql`
3. Confirm the storage bucket exists:
   - `mtbh-operations-hub-files`
4. If you need to reset storage policies, drop existing bucket policies and rerun schema policy statements.

## Project Structure

```text
src/
  app/
  components/
    documents/
    layout/
    ui/
  lib/
    services/
    supabaseClient.ts
    mockData.ts
  types/
  utils/
supabase/
  schema.sql
```

## Scripts

- `npm run dev` — start local server
- `npm run lint` — lint checks
- `npm run build` — production build
- `npm run start` — run production build

## Deploy

### Vercel (recommended)

1. Push repository to Git provider.
2. Import into Vercel.
3. Set environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy.

## Notes

- This implementation intentionally has **no auth layer** per project requirement.
- For production hardening, tighten RLS and storage policies before public exposure.
