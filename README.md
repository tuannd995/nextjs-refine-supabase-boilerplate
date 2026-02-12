# Next.js + Refine + Supabase Boilerplate

A reusable starter template with a **public website**, **admin CMS** (Refine), and **Supabase** (database + auth with Google OAuth).

## Stack

- **Next.js 16** (App Router)
- **Refine** – admin CMS (Ant Design UI)
- **Supabase** – PostgreSQL database + Auth (Google OAuth)
- **TypeScript**
- **Tailwind CSS** (public site)

## Project structure

```
src/
├── app/
│   ├── (public)/              # Public site
│   │   ├── layout.tsx
│   │   ├── page.tsx           # Home
│   │   ├── about/
│   │   ├── post/[slug]/
│   │   └── category/[slug]/
│   └── (admin)/
│       └── admin/             # Refine CMS
│           ├── layout.tsx
│           ├── login/
│           ├── [[...refine]]/ # Dashboard + resource views
│           ├── posts/         # Post CRUD components
│           └── categories/    # Category CRUD components
├── components/
│   ├── layout/   (Header, Footer)
│   ├── ui/       (Card)
│   ├── post/     (PostCard, PostContent)
│   └── category/ (CategoryBadge)
├── lib/
│   ├── supabase.ts           # Browser client
│   ├── supabase-server.ts    # Server client
│   ├── supabase-middleware.ts
│   ├── auth-provider.ts      # Refine + Supabase auth
│   ├── data.ts               # Public data (mock or Supabase)
│   └── mock-data.ts
├── types/
└── middleware.ts             # Protects /admin
```

## Getting started

### 1. Environment variables

Copy `.env.example` to `.env.local` and set your Supabase credentials:

```bash
cp .env.example .env.local
```

Add:

- `NEXT_PUBLIC_SUPABASE_URL` – project URL from [Supabase Dashboard](https://supabase.com/dashboard) → Settings → API
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` – anon/public key

### 2. Database

Run the migration in the Supabase SQL Editor (or via CLI):

- File: `supabase/migrations/20250212000000_create_categories_and_posts.sql`

This creates `categories` and `posts` and enables RLS with policies for public read and authenticated write.

### 3. Google OAuth

1. In Supabase Dashboard: **Authentication** → **URL Configuration**:
   - **Site URL**: your app origin (e.g. `http://localhost:3000` for dev).
   - **Redirect URLs**: add `http://localhost:3000/auth/callback` (and your production URL, e.g. `https://yourdomain.com/auth/callback`). This is where Supabase sends users after Google sign-in so the app can exchange the `code` for a session.
2. **Authentication** → **Providers** → enable **Google**.
3. Create OAuth credentials in [Google Cloud Console](https://console.cloud.google.com/apis/credentials) (Web application).
4. Add the Supabase redirect URL (e.g. `https://<project-ref>.supabase.co/auth/v1/callback`) to the Google client.
5. Paste Client ID and Client Secret into Supabase Google provider settings.

### 4. Run the app

```bash
pnpm install
pnpm dev
```

- **Public site:** [http://localhost:3000](http://localhost:3000)
- **Admin:** [http://localhost:3000/admin](http://localhost:3000/admin) (redirects to login if not authenticated)

## Public site

- **Home** – hero + latest posts grid (3/2/1 columns).
- **Post** – `/post/[slug]` – title, featured image, content, category.
- **Category** – `/category/[slug]` – category name + posts grid.
- **About** – `/about` – simple editorial page.

Data: uses **mock data** when `NEXT_PUBLIC_SUPABASE_URL` is not set; otherwise uses Supabase via `src/lib/data.ts`.

## Admin CMS (Refine)

- **Login:** Google OAuth only (Supabase Auth).
- **Dashboard:** `/admin` – placeholder dashboard.
- **Posts:** list, create, edit (title, slug, excerpt, content, featured image, category, is_published).
- **Categories:** list, create, edit (name, slug).

Protected by middleware: unauthenticated users are redirected to `/admin/login`.

## Auth

- Supabase Auth with Google OAuth.
- Middleware refreshes session and redirects unauthenticated users from `/admin/*` to `/admin/login`.
- Refine auth provider uses the same Supabase client for login/logout/check/identity.

## Design (public)

- Minimal, light UI.
- Soft shadows, `rounded-xl`, light hover.
- Neutral palette and clear spacing.
- Responsive layout.

## License

MIT
