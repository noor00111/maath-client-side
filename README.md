# Maath - client

The website for **Maath** (মাঠ, "playground" in Bangla), a turf and court booking app for Dhaka.

In Dhaka, booking a football turf or a badminton court still happens over phone calls and Facebook messages. Players don't know which hours are free, owners lose track of who paid, and two teams sometimes show up for the same hour. Maath shows the real free hours, takes payment online through SSLCommerz, and lets the owner approve each booking. The server makes double booking impossible.

## Live links

| | |
|---|---|
| Website | https://maath-client-side.vercel.app |
| API | https://maath-server-side.onrender.com/api/health |
| Client repo | https://github.com/noor00111/maath-client-side |
| Server repo | https://github.com/noor00111/maath-server-side |

The API runs on Render's free plan, which sleeps after 15 minutes without requests. The first page load after that can take up to a minute.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | `maathadmin@gmail.com` | `123456` |
| Owner | `owner@maath.com` | `123456` |
| Player | Register a new account, or log in with Google | |

Sandbox test card: `4111 1111 1111 1111`, any future expiry, CVV `111`, OTP `111111`. No real money moves.

## Roles

| Role | What they can do |
|---|---|
| Player | Find a turf, book an hour, pay, see bookings with payment status, download a receipt, review a played game |
| Owner | Add, edit, hide and delete their own turfs. Approve, decline and complete bookings on them |
| Admin | See all users, make a player an owner, block or unblock accounts, see every booking and payment |

Every new account starts as a player. The register form has no role field, and the server ignores any role sent to it. An admin makes someone an owner from **Admin > Users**.

## Features

- Book a turf in one sentence: the home page search reads "I want to play football in Dhanmondi on Fri at 8 PM"
- Search, filter, sort and pages on the turf list, done by the server. The filters live in the URL, so the back button and shared links keep them
- Pick a day and a free hour, hold it for 30 minutes, then pay through SSLCommerz
- Email and password login, and Google login
- A dashboard for each role, with its own menu, real stats and charts
- Reviews after a played game, and a PDF receipt for every payment
- Loading skeletons, empty states, error states with Try again, and a 404 page
- Works on phones, and respects the reduced motion setting

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Motion for animations |
| Data | TanStack Query, axios |
| Forms | react-hook-form, zod |
| Login | Firebase (Google popup only), jose (checks the JWT in `proxy.ts`) |
| Other | Recharts, sonner |

## Where the token is stored

- The server puts the JWT in an `httpOnly` cookie named `token`. JavaScript can't read it, so an XSS bug can't steal it. It's never stored in `localStorage`
- axios calls `/api/...` on this same site, and `next.config.ts` forwards those requests to the Render server. The browser only talks to one site, so the cookie is first-party, stays `SameSite=Lax` and works in every browser
- `src/proxy.ts` reads the cookie on the server before a dashboard page loads. With no valid login, it sends you to `/login?redirect=...` and brings you back after login. With the wrong role, it sends you to your own dashboard
- Because of that, reloading a private page works and never shows a 404
- Firebase only proves that you own the Google account. The server checks that with `firebase-admin` and gives you the same JWT cookie as email login

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The API (`maath-server`) needs to be running too.

## Environment variables

| Key | What it is |
|---|---|
| `API_URL` | where the API runs, like `http://localhost:5000`. No `/api` and no `/` at the end |
| `JWT_SECRET` | the same value as the server, so `proxy.ts` can check the login cookie |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase web app config, for Google login |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase web app config |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase web app config |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase web app config |

Without the Firebase keys the Google button is hidden. `.env.local` is ignored by git.

## Pages

| Page | What it shows |
|---|---|
| `/` | sentence search, sports, hours still open tonight, how it works, featured turfs, reviews and FAQ |
| `/turfs` | search and filter turfs |
| `/turfs/[slug]` | one turf: photos, facts, reviews, and the day and hour picker |
| `/login`, `/register` | email or Google login |
| `/payment/success`, `/failed`, `/cancelled` | where SSLCommerz sends the player back. It loads the booking from the API, so it shows what really happened |
| `/dashboard/player` | next game, hours played, money spent, bookings waiting for payment |
| `/dashboard/player/bookings` | bookings with status. Pay, edit or cancel unpaid ones, get receipts, rate played games |
| `/dashboard/player/reviews` | the player's reviews, to edit or delete |
| `/dashboard/owner` | this month's revenue, requests to answer, games today, busiest hour, bookings per day chart |
| `/dashboard/owner/turfs` | add, edit, hide and delete turfs |
| `/dashboard/owner/bookings` | approve or decline paid bookings, mark played ones completed |
| `/dashboard/admin` | totals, a 6-month revenue chart, and a warning when a refund is due |
| `/dashboard/admin/users` | search users, make a player an owner, block or unblock |
| `/dashboard/admin/bookings` | every booking, filtered by status |
| `/dashboard/admin/payments` | every payment, and a Refund due tab |

## Structure

```
src/
  app/            pages: (public), (auth) and dashboard
  features/       code grouped by feature: auth, turfs, bookings, payments, reviews, stats, users, home, dashboard
  components/     shared layout (navbar, footer) and UI parts (button, input, skeleton, ...)
  lib/            axios setup, Firebase, date and money helpers
  proxy.ts        protects /dashboard and sends each role to its own dashboard
```

A feature folder like `bookings` keeps its own API calls (`*.api.ts`), TanStack Query hooks (`use*.ts`), types, zod schemas and components.

## Deploy (Vercel)

Import the repo in Vercel and add the environment variables above before the first deploy. `API_URL` is the Render address, `https://maath-server-side.onrender.com`. The build stops with a clear message if `API_URL` or `JWT_SECRET` is missing.

Add the Vercel domain to Firebase **Authentication > Settings > Authorized domains**, or Google login is refused.
