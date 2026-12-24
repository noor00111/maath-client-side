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
- `/turfs/[slug]` - one turf. Pick a day and a free hour, hold it, then pay through SSLCommerz. The picked day and hour live in the URL, so they survive logging in
- `/payment/success`, `/payment/failed`, `/payment/cancelled` - where SSLCommerz sends the player back. The page loads the booking from the API and shows what really happened, not what the URL says
- `/dashboard/player` - the next game, hours played, money spent and bookings waiting for payment
- `/dashboard/player/bookings` - a player's bookings with their status. Unpaid ones can be paid, edited or cancelled. Paid ones have a PDF receipt, and played ones can be rated
- `/dashboard/player/reviews` - a player's reviews, which they can edit or delete
- `/dashboard/owner` - this month's revenue, requests to answer, games today, the busiest hour and a chart of bookings per day
- `/dashboard/owner/turfs` - an owner adds, edits, hides and deletes their turfs
- `/dashboard/owner/bookings` - bookings on the owner's turfs. Approve or decline paid ones, mark played ones completed
- `/dashboard/admin` - totals for users, turfs, bookings and revenue, a revenue chart for the last 6 months and a warning when a payment needs a refund
- `/dashboard/admin/users` - search users, make a player a turf owner, block or unblock an account
- `/dashboard/admin/bookings` - every booking, filtered by status
- `/dashboard/admin/payments` - every payment. The Refund due tab lists players who paid for a game that won't happen

Each dashboard menu only shows the pages for that role. If an admin blocks someone or changes their role, the next request that fails sends them to login or to their new dashboard. Charts use Recharts, and the numbers count up once with Motion (they appear straight away when reduced motion is on).

Every page that loads data has a loading skeleton, an empty state and an error state with a Try again button. Unknown URLs get a 404 page, and a page that crashes shows an error page with Try again (`error.tsx`) without losing the menu.

## Deploy (Vercel)

Import the repo in Vercel and set these before the first deploy:

- `API_URL` - the Render address, like `https://maath-server.onrender.com` (no `/api`, no slash at the end). The `/api` rewrite is built from it, so change it only with a redeploy
- `JWT_SECRET` - the same value as the server
- `NEXT_PUBLIC_FIREBASE_*` - the same values as `.env.local`

The build stops with a clear message if `API_URL` or `JWT_SECRET` is missing. Add the Vercel domain to Firebase Authentication > Settings > Authorized domains, or Google login is refused.

Because the browser only talks to the Vercel site, the login cookie belongs to the `vercel.app` domain and stays `SameSite=Lax`, and reloading a dashboard page works.

## Structure

```
src/
  app/            routes and pages
  features/       code grouped by feature
  components/ui/  shared UI components
  lib/            shared setup
  proxy.ts        protects /dashboard and sends each role to its own dashboard
```
