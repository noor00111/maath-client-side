# maath-client

Frontend for Maath, a turf and court booking app for Dhaka.

Next.js 16, TypeScript, Tailwind CSS v4.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The API (`maath-server`) needs to be running as well. Requests to `/api/*` are proxied to it (see `next.config.ts`).

## Structure

```
src/
  app/            routes and pages
  features/       code grouped by feature
  components/ui/  shared UI components
  lib/            shared setup
```
