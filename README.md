# Pulse — Campus Events Admin Portal

> Where campus events come alive.

**Pulse** is a campus events admin portal where admins manage events (create, edit, delete) through a protected dashboard, and visitors browse a public page with search, filters, and one-click registration. Built with Next.js, MongoDB/Mongoose, and Tailwind CSS, deployed on Vercel.

Built as an assignment for the MSc Society Web Development Team.

**Live demo:** https://pulse-events-khaki.vercel.app
**Repo:** https://github.com/tannie903/Pulse-Events-

**Admin demo credentials:**
- Email: `admin@pulse.college`
- Password: `PulseAdmin@123`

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

## Features implemented

**Authentication**
- Admin login with hardcoded credentials, validated server-side against a bcrypt hash (never a plaintext password in code or env).
- Sessions are signed JWTs stored in an `httpOnly`, `sameSite=lax` cookie — inaccessible to client-side JS, reducing XSS risk.
- `proxy.ts` (Next.js's route-protection convention) guards every `/admin/*` route at the edge: no valid session, no access, before the page even renders.
- Logout clears the session cookie.

**Public site**
- A dedicated landing page (`/`) introducing the app, with a link through to the events page.
- A public events page (`/events`) that fetches only upcoming events (`time >= now`) directly from MongoDB on the server, sorted soonest-first.
- A dynamic "Next Up" hero card for the single soonest event, with a live, second-by-second countdown.
- Clicking any event (the hero or a grid card) opens an overlay dialog with the full event details — description, date, venue, and a Register button — rather than navigating away.
- Live search and category filter chips, client-side, no extra network round-trip.
- A branded default banner image (generated in code, not hosted externally) automatically fills in for any event without a custom image, or if a custom image URL fails to load.

**Admin dashboard**
- View all events (past and upcoming) with quick-stat cards (total, upcoming, past, top category).
- Create, edit, and delete events through a modal form with full client-side validation (required fields, character limits, URL format checks) mirrored by server-side Mongoose validation.
- Banner image and registration link are optional at creation time and can be added or edited anytime afterward — an event can go live with just the essentials.
- Search bar to filter the admin's own event list.
- Toast notifications on every create/update/delete action, success and failure.
- Delete requires an explicit confirmation step, styled distinctly (solid red) from other actions to prevent accidental clicks.

**Database & API**
- Mongoose schema with field-level validation (required fields, max lengths, URL pattern validation on the registration link when one is provided).
- Full REST CRUD via Next.js API routes: `GET/POST /api/events`, `GET/PUT/DELETE /api/events/[id]`.
- Cached MongoDB connection (`lib/db.ts`) to avoid exhausting connection limits across serverless invocations.
- Mutating routes (`POST`, `PUT`, `DELETE`) independently verify the admin session server-side — the UI being hidden isn't treated as security.

**Responsive design**
- Mobile-first layout throughout: single-column stacking on small screens, 2–3 column grids on tablet/desktop.
- Tested breakpoints at mobile (< 640px), tablet (640–1024px), and desktop (> 1024px).

**Visual design**
- A custom "Violet Dusk" visual identity (deep plum background, mauve-to-peach gradient accents, cream text) built entirely on CSS custom properties, so the whole theme can be recolored from one file.
- A signature animated "pulse line" motif (an EKG-style waveform) used as a section divider, reinforcing the "Pulse" name rather than being generic decoration.

**Bonus features implemented**
- Event search (public + admin)
- Category filters (public page)
- Form validation (client + server)
- Loading indicators (button states while submitting/deleting)
- Toast notifications
- Creative, cohesive UI (custom visual identity, not a default template)
- Pagination — not implemented (see assumptions below)
- Dark mode toggle — dark theme is the permanent default rather than a togglable mode (see assumptions below)

---

## Getting started locally

### 1. Clone and install

```bash
git clone <your-repo-url>
cd pulse-events
npm install
```

### 2. Set up MongoDB

Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) (or use a local MongoDB instance). Grab your connection string, and make sure **Network Access** allows `0.0.0.0/0` (required for Vercel's servers to reach it, since they don't have a fixed IP).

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

> **Note:** In `.env.local`, every `$` in the bcrypt hash must be escaped as `\$` (Next.js expands `$VAR` syntax in local env files, which otherwise mangles the hash). This escaping is **not** needed when setting the same variable directly in Vercel's dashboard — see the deployment section below.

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
3. Add the four environment variables under the project's **Environment Variables** settings — enter `ADMIN_PASSWORD_HASH` **without** the backslash-escaping used locally (Vercel injects variables directly, so escaped backslashes would become part of the literal value and break login).
4. Deploy. Vercel builds and hosts both the frontend and the API routes (as serverless functions) automatically.
5. Confirm MongoDB Atlas's Network Access allows `0.0.0.0/0`, since Vercel's servers don't have a fixed IP to whitelist individually.

---

## Design decisions & assumptions

The brief explicitly invites documented assumptions where requirements are unspecified. Here's what I decided and why:

1. **Image handling: URL input instead of binary file upload.** Vercel's serverless functions are stateless and don't persist an uploaded file to disk between requests, so a genuine "upload a file from your computer" flow needs a third-party storage service (e.g. Cloudinary, S3) with its own API keys. To keep the project fully functional on a free tier with zero external dependencies to configure, admins paste an image URL instead (with a live preview in the form), and any event without one automatically gets a branded default banner rather than a broken image.

2. **Auth: hardcoded credentials + custom JWT, not a full user-accounts system.** The brief explicitly permits dummy credentials, so I implemented a single admin identity via environment variables rather than a multi-user system with a `Users` collection, signup flow, or password reset.

3. **Dark mode is the only mode.** Rather than implement a light/dark toggle (a bonus feature), I designed one considered, high-quality dark theme ("Violet Dusk") as the product's identity, in the spirit of the brief's emphasis on "creativity in UI." A toggle can be added later without restructuring anything, since all colors are already CSS custom properties.

4. **No pagination.** For a college society's event calendar, the realistic number of concurrent upcoming events is small (rarely more than a few dozen). Client-side search/filtering was prioritized as the more useful bonus feature for this scale.

5. **Categories are a fixed enum** (`Tech`, `Cultural`, `Sports`, `Workshop`, `Other`) rather than free text, so the category filter and color-coding stay meaningful and consistent.

6. **"Upcoming" is computed server-side at request time** (`time >= now`), not cached at build time, so an event automatically disappears from "upcoming" the moment it starts, without needing a cron job or manual admin action.

7. **Landing page separate from the events listing.** Rather than putting the event grid on the root URL, `/` is a dedicated introduction to the app (name, description, call to action), and `/events` holds the actual listing — closer to how a real product separates marketing/entry pages from functional ones.

---

## Project structure

```
app/
  page.tsx                    Landing page
  events/page.tsx              Public events page
  login/page.tsx                Admin login
  admin/
    layout.tsx                  Protected shell (topbar, logout)
    dashboard/page.tsx           Admin dashboard
  api/
    auth/login/route.ts
    auth/logout/route.ts
    events/route.ts              GET (list), POST (create)
    events/[id]/route.ts         GET, PUT, DELETE
lib/
  db.ts                         Cached MongoDB connection
  auth.ts                       JWT session helpers
  types.ts                      Shared types (client-safe, no mongoose import)
  constants.ts                  Default event banner image
models/
  Event.ts                      Mongoose schema
components/                     Reusable UI (cards, forms, modals, dashboard client, etc.)
proxy.ts                        Route protection for /admin/* (Next.js 16's middleware convention)
scripts/
  generate-password-hash.mjs    CLI helper to hash an admin password
```

## AI usage disclosure

Built with AI assistance , as permitted by the brief. I can walk through and explain any part of the implementation — architecture, auth flow, schema design, or specific components — during the interview.
