# maath-client

Frontend for Maath, a turf and court booking app for Dhaka.

Next.js 16, TypeScript, Tailwind CSS v4.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The API (`maath-server`) needs to be running as well. Requests to `/api/*` are proxied to it (see `next.config.ts`), so the login cookie belongs to this site.

`.env.local`:

- `API_URL` - where the API runs
- `JWT_SECRET` - the same value as the server, so `src/proxy.ts` can check the login cookie before a dashboard page loads
- `NEXT_PUBLIC_FIREBASE_*` - the Firebase web app config for Google login. Without them the Google button is hidden

## Pages

- `/turfs` - search and filter turfs. The filters live in the URL, so the back button and shared links keep them
- `/turfs/[slug]` - one turf. Pick a day and a free hour, then hold it. The picked day and hour live in the URL, so they survive logging in
- `/dashboard/player/bookings` - a player's bookings with their status. Unpaid ones can be edited or cancelled
- `/dashboard/owner/turfs` - an owner adds, edits, hides and deletes their turfs
- `/dashboard/owner/bookings` - bookings on the owner's turfs. Approve or decline paid ones, mark played ones completed

## Structure

```
src/
  app/            routes and pages
  features/       code grouped by feature
  components/ui/  shared UI components
  lib/            shared setup
  proxy.ts        protects /dashboard and sends each role to its own dashboard
```
