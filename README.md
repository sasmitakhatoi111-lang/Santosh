# Fokoro.com

SEO-first full-stack Q&A platform built with Next.js App Router.

## Features
- Homepage with trending, popular topics, latest questions.
- Community feed with `For You`, `Following`, and `Explore` tabs.
- Question detail pages at `/q/{slug}` with structured data (`QAPage` + `BreadcrumbList`).
- Topic authority hubs at `/t/{topic-slug}`.
- Global search at `/search?q=`.
- User profile pages at `/u/{username}`.
- Ask question flow at `/ask`.
- Programmatic `sitemap.xml` and `robots.txt`.

## Stack
- Next.js 14 + TypeScript + App Router
- Prisma schema configured for AWS Aurora PostgreSQL
- Cache-ready data access with `unstable_cache`

## Database
The Prisma schema includes required tables:
- `users`
- `questions`
- `answers`
- `topics`
- `tags`
- `votes`
- `topic_follow`

Indexes are included for slug lookups, timestamps, and vote score ranking.

## Local Development
```bash
npm install
npm run dev
```

Set `DATABASE_URL` for Aurora PostgreSQL integration.
