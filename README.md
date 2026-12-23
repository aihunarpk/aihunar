# AI Hunar

AI Hunar is a Next.js site for the AI Hunar Bootcamp.

## Local development

Install dependencies and configure the Supabase environment variables:

```bash
npm install
npm run dev
```

Create `.env.local` in the project root with:

```text
SUPABASE_URL=your-supabase-project-url
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
ADMIN_PASSWORD=at-least-12-characters
```

`ADMIN_PASSWORD` opens the private registrations list at `/admin`. Changing it
logs every device out.

Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor to
create the enrollment tables and private receipt bucket. The service role key
must remain server-side; never use a `NEXT_PUBLIC_` prefix for it.

## Deploy to Vercel

1. Import this GitHub repository into Vercel. Vercel detects the Next.js
   framework and uses `npm run build`.
2. Add the four Supabase variables above in **Project Settings → Environment
   Variables** for each deployment environment.
3. Ensure the Supabase schema and private `payment-receipts` bucket are created
   by running `supabase/schema.sql`.
4. Deploy the project.

Receipt images upload directly to Supabase Storage using short-lived signed
upload tokens, so image contents do not pass through the Vercel Function body
size limit.
