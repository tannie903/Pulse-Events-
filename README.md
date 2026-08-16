# Pulse — Campus Events Admin Portal

> Where campus events come alive.

An admin portal + public events page built for the MSc Society Web Development Team assignment. Admins manage events from a protected dashboard; everyone else discovers and registers for them on a public, fully responsive Events page.

**Live demo:** _add your Vercel URL here_
**Repo:** _add your GitHub URL here_

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Backend | Node.js via Next.js API Routes |
| Database | MongoDB + Mongoose |
| Auth | Hardcoded admin credentials + JWT session cookie (`jose`, `bcryptjs`) |
| Styling | Tailwind CSS v4 |
| Deployment | Vercel |

---

## Getting started locally

### 1. Clone and install

```bash
git clone <your-repo-url>
cd pulse-events
npm install
```

### 2. Set up MongoDB

Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) (or use a local MongoDB instance). Grab your connection string.

### 3. Configure environment variables

Copy the example file and fill it in:

```bash
cp .env.example .env.local
```

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/pulse-events
JWT_SECRET=<a long random string — generate with `openssl rand -base64 32`>
ADMIN_EMAIL=admin@pulse.college
ADMIN_PASSWORD_HASH=<generated hash, see below>
```

To generate the admin password hash for your own password:

```bash
node scripts/generate-password-hash.mjs "yourChosenPassword"
```

Paste the printed hash into `ADMIN_PASSWORD_HASH`. The `.env.example` file ships with a working demo hash for the password `PulseAdmin@123`, so you can log in immediately without generating your own if you just want to try it out.

### 4. Run the dev server

```bash
npm run dev
```

- Public events page: `http://localhost:3000`
- Admin login: `http://localhost:3000/login`

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import the repo on [vercel.com/new](https://vercel.com/new).
3. Add the four environment variables from `.env.local` in the Vercel project's **Settings → Environment Variables**.
4. Deploy. Vercel builds and hosts both the frontend and the API routes (as serverless functions) automatically.

---

## Features implemented

**Authentication**
- Admin login with hardcoded credentials, validated server-side against a bcrypt hash (never a plaintext password in code or env).
- Sessions are signed JWTs stored in an `httpOnly`, `sameSite=lax` cookie — inaccessible to client-side JS, reducing XSS risk.
- `middleware.ts` protects every `/admin/*` route at the edge: no valid session, no access, full stop, before the page even renders.
- Logout clears the session cookie.

**Admin dashboard**
- View all events (past and upcoming) with quick-stat cards (total, upcoming, past, top category).
- Create, edit, and delete events through a modal form with full client-side validation (required fields, character limits, URL format checks) mirrored by server-side Mongoose validation.
- Search bar to filter the admin's own event list.
- Toast notifications on every create/update/delete action, success and failure.
- Delete requires an explicit confirmation step.

**Public events page**
- Fetches only upcoming events (`time >= now`) directly from MongoDB on the server, sorted soonest-first.
- A dynamic "Next Up" hero card for the single soonest event, with a live, second-by-second countdown.
- Responsive card grid for the rest, each with a "Register Now" button that opens the registration link in a new tab.
- Live search and category filter chips, client-side, no extra network round-trip.
- A designed empty state for when there are no upcoming events.

**Database & API**
- Mongoose schema with field-level validation (required fields, max lengths, URL pattern validation on the registration link).
- Full REST CRUD via Next.js API routes: `GET/POST /api/events`, `GET/PUT/DELETE /api/events/[id]`.
- Cached MongoDB connection (`lib/db.ts`) to avoid exhausting connection limits across serverless invocations.
- Mutating routes (`POST`, `PUT`, `DELETE`) independently verify the admin session server-side — the UI being hidden isn't treated as security.

**Responsive design**
- Mobile-first layout throughout: single-column stacking on small screens, 2–3 column grids on tablet/desktop.
- Tested breakpoints at mobile (< 640px), tablet (640–1024px), and desktop (> 1024px).

**Bonus features implemented**
- Event search (public + admin)
- Category filters (public page)
- Form validation (client + server)
- Loading indicators (button states while submitting/deleting)
- Toast notifications
- Creative, cohesive UI (custom "Pulse" visual identity, not a default template)
- Pagination — not implemented (see assumptions)
- Dark mode toggle — dark theme is the permanent default rather than a togglable mode (see assumptions)

---

## Design decisions & assumptions

The brief explicitly invites documented assumptions where requirements are unspecified. Here's what I decided and why:

1. **Image handling: URL input instead of binary file upload.** Vercel's serverless functions are stateless and don't persist an uploaded file to disk between requests, so a genuine "upload a file from your computer" flow needs a third-party storage service (e.g. Cloudinary, S3) with its own API keys. To keep the project fully functional on a free tier with zero external dependencies to configure, admins paste an image URL instead (with a live preview in the form). This is documented here as a deliberate trade-off, not an oversight.

2. **Auth: hardcoded credentials + custom JWT, not a full user-accounts system.** The brief explicitly permits dummy credentials, so I implemented a single admin identity via environment variables rather than a multi-user system with a `Users` collection, signup flow, or password reset — that would be solving a problem the brief didn't ask for.

3. **Dark mode is the only mode.** Rather than implement a light/dark toggle (a bonus feature), I designed one considered, high-quality dark theme as the product's identity, in the spirit of the brief's emphasis on "creativity in UI." A toggle can be added later without restructuring anything, since all colors are already CSS custom properties.

4. **No pagination.** For a college society's event calendar, the realistic number of concurrent upcoming events is small (rarely more than a few dozen). Client-side search/filtering was prioritized as the more useful bonus feature for this scale; pagination was deprioritized rather than implemented superficially.

5. **Categories are a fixed enum** (`Tech`, `Cultural`, `Sports`, `Workshop`, `Other`) rather than free text, so the category filter and color-coding stay meaningful and consistent rather than fragmenting into many one-off values.

6. **"Upcoming" is computed server-side at request time** (`time >= now`), not cached at build time, so an event automatically disappears from "upcoming" the moment it starts, without needing a cron job or manual admin action.

---

## Project structure

```
app/
  page.tsx                    Public events page
  login/page.tsx               Admin login
  admin/
    layout.tsx                 Protected shell (topbar, logout)
    dashboard/page.tsx          Admin dashboard
  api/
    auth/login/route.ts
    auth/logout/route.ts
    events/route.ts             GET (list), POST (create)
    events/[id]/route.ts        GET, PUT, DELETE
lib/
  db.ts                        Cached MongoDB connection
  auth.ts                      JWT session helpers
  types.ts                     Shared types (client-safe, no mongoose import)
models/
  Event.ts                     Mongoose schema
components/                    Reusable UI (cards, forms, modal, dashboard client, etc.)
middleware.ts                  Route protection for /admin/*
scripts/
  generate-password-hash.mjs   CLI helper to hash an admin password
```

## AI usage disclosure

Built with AI assistance (Claude), as permitted by the brief. I can walk through and explain any part of the implementation — architecture, auth flow, schema design, or specific components — during the interview.
