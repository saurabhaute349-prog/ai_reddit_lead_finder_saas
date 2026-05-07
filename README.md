# RedditLeads (Foundation)

Phase 1 sets up the project foundation per `PRD`:

- Next.js 14 (App Router) + TypeScript strict
- Tailwind CSS + design tokens in `src/app/globals.css`
- shadcn/ui configuration (`components.json`) and Tailwind CSS variables
- Supabase client/server/middleware scaffolding
- Middleware route protection skeleton
- Theme + toast providers (dark-first)

## Local development

1. Copy env template:

```bash
cp .env.example .env.local
```

2. Fill in Supabase variables in `.env.local`.

3. Run:

```bash
npm run dev
```

