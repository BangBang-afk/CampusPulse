# CampusPulse — University Event & Club Portal

**Course:** CS1309 Web Technology (B.Tech I Semester, 2026–27)
**Institution:** School of Computer Science and Engineering, RV University, Bengaluru
**Team:** Shubang Srivatsa (RVUN26CSE152), Namya Tiwari (RVUN26CSE164), Aryan Tambole (RVUN26CSE120), Aarush Gupta (RVUN26CSE166)
**Faculty Guide:** Dr. Raghu R

A single-page React + Vite portal for discovering campus events, following student guilds, reserving seats with an instant digital pass, and publishing departmental programs.

## Features

**Discovery**
- Numbered campus dashboard: total events, active guilds, available seats, and booked passes.
- Flagship spotlight card with a live seat-availability panel.
- Event directory with search, category filters, sorting, and an open-seats-only toggle.
- Home-page timetable and venue preview with per-venue session counts.

**Reservations**
- Live seat accounting — every RSVP decrements inventory and sold-out sessions disable themselves.
- Digital passbook with ticket-style passes and confirmed-entry status.
- Cancel an RSVP at any time, which returns the seat to inventory.

**Student profile**
- Local demo sign-in (name, SRN, campus email) — no backend, no password transmitted.
- Dashboard with active passes, followed guilds, campus notices, and personalised recommendations.

**Notifications**
- Campus wire tray with unread counts, per-notice read state, and "mark all read".
- Dismissible announcement bar on the home page.

**Organizer tools**
- Host Event Studio with breadcrumb, a "Fill Sample" shortcut, field validation, and a live ticket-card preview.
- Publishing appends the event to the catalogue immediately.

**Community & contact**
- Club directory with domain filters, follow/unfollow, and per-club event search.
- About page with course credits, team table, and a validated contact form.

**Persistence**
- Events, registrations, followed clubs, profile, and read notices are stored in `localStorage`, so state survives a refresh.

## Tech Stack

| Layer | Choice |
|---|---|
| UI | React 18 |
| Build tool | Vite 5 |
| Styling | Bootstrap 5 + custom CSS design tokens |
| Routing | Hash-based client routing (`#/events`) |
| State | React hooks + `localStorage` |

## Quick Start

```bash
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`).

**Demo sign-in:** open `Student Sign In`, click **Fill Demo Student Details**, then **Sign In**. Any name / SRN / email combination is accepted — it is a local profile, not real authentication.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local dev server with hot reload |
| `npm run build` | Produce an optimized production bundle in `dist/` |
| `npm run preview` | Serve the built bundle locally to verify the production output |

## Pages

| Route | Page |
|---|---|
| `#/home` | Dashboard, spotlight, highlights, clubs, venues and timetable |
| `#/events` | Full event directory with filters |
| `#/clubs` | Clubs and academic societies |
| `#/venues` | Venues and the master schedule |
| `#/registrations` | Digital passbook |
| `#/host` | Host Event Studio |
| `#/about` | About, team credits, contact form |
| `#/login` | Student sign-in |
| `#/dashboard` | Personal student dashboard |

## Project Structure

```
campuspulse/
├── index.html                  # HTML shell + Google Fonts
├── vite.config.js              # Vite + React plugin
├── postcss.config.js           # Keeps the build isolated from parent configs
├── package.json
└── src/
    ├── main.jsx                # React entry point, Bootstrap imports
    ├── App.jsx                 # Routing, state, persistence, event modal
    ├── index.css               # Design tokens and component styles
    ├── lib/
    │   └── format.js           # Date, seat and count formatting helpers
    ├── components/
    │   ├── Navbar.jsx          # Brand, responsive nav, auth actions
    │   ├── NotificationBell.jsx
    │   ├── Footer.jsx          # Four-column portal footer
    │   ├── EventCard.jsx
    │   ├── SpotlightCard.jsx
    │   ├── ClubCard.jsx
    │   ├── CreateEventForm.jsx
    │   └── icons.jsx           # Inline SVG icon set + crest
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── EventsPage.jsx
    │   ├── ClubsPage.jsx
    │   ├── VenuesPage.jsx
    │   ├── PassbookPage.jsx
    │   ├── HostPage.jsx
    │   ├── AboutPage.jsx
    │   ├── LoginPage.jsx
    │   └── DashboardPage.jsx
    └── data/
        └── initialEvents.js    # Seed events, clubs, venues, notices, team
```

## Deployment on Vercel

No environment variables and no server-side code are required.

**Option A — Dashboard (recommended)**
1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repo.
3. Confirm the Vite preset:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Click **Deploy**.

**Option B — CLI**

```bash
npm i -g vercel
vercel login
vercel          # preview deployment
vercel --prod   # production deployment
```

Hash-based routing means deep links and refreshes work on static hosting without rewrite rules.

## Notes

- Seed data lives in `src/data/initialEvents.js`. The **Reset Demo Data** button restores it and clears all `localStorage` keys.
- Storage keys are namespaced `campuspulse_*_v3`.
- All data is client-side; there is no backend, database, or real authentication.
