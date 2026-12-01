# CampusPulse — University Event & Club Portal

**Course:** CS1309 Web Technology (B.Tech I Semester, 2026–27)
**Institution:** School of Computer Science and Engineering, RV University, Bengaluru
**Team:** Shubang Srivatsa (RVUN26CSE152), Namya Tiwari (RVUN26CSE164), Aryan Tambole (RVUN26CSE120), Aarush Gupta (RVUN26CSE166)
**Faculty Guide:** Dr. Raghu R

A single-page React + Vite application for discovering campus events, following student clubs, reserving seats with an instant digital pass, and publishing new departmental events.

## Features

- **Event catalog** — search by title, club, or venue; filter by category; sort by date, seats, or title.
- **Live seat reservations** — reserve or cancel an RSVP, with seat counts and availability bars updating in real time.
- **Digital passbook** — every confirmed registration generates a ticket-style admission pass.
- **Clubs & societies** — browse chapters, follow clubs, and jump straight to their events.
- **Venues & schedule** — campus venue details alongside a chronological master timetable.
- **Organizer studio** — validated event creation form with a live ticket-card preview.
- **Persistence** — events, registrations, and followed clubs are stored in `localStorage`, so state survives refresh.

## Tech Stack

| Layer | Choice |
|---|---|
| UI | React 18 |
| Build tool | Vite 5 |
| Styling | Bootstrap 5 + custom CSS design tokens |
| Routing | Hash-based client routing (no server rewrites required) |
| State | React hooks + `localStorage` |

## Quick Start

```bash
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local dev server with hot reload |
| `npm run build` | Produce an optimized production bundle in `dist/` |
| `npm run preview` | Serve the built bundle locally to verify the production output |

## Project Structure

```
campuspulse/
├── index.html                 # HTML shell + Google Fonts
├── vite.config.js             # Vite + React plugin
├── postcss.config.js          # Keeps the build isolated from parent configs
├── package.json
└── src/
    ├── main.jsx               # React entry point, Bootstrap imports
    ├── App.jsx                # Page routing, state, and all page views
    ├── index.css              # Design tokens and component styles
    ├── components/
    │   ├── Navbar.jsx
    │   ├── EventCard.jsx
    │   └── CreateEventForm.jsx
    └── data/
        └── initialEvents.js   # Seed events, clubs, and venues
```

## Deployment on Vercel

This project needs no environment variables and no server-side code.

**Option A — Dashboard (recommended)**
1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repo.
3. Vercel auto-detects the **Vite** preset. Confirm these settings:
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

Because the app uses hash-based routing (`#/events`, `#/host`), deep links and page refreshes work on static hosting without any rewrite rules.

## Notes

- `localStorage` keys are namespaced under `campuspulse_*_v2`. The **Reset Demo Data** button restores the seeded RV University dataset.
- All data is client-side; there is no backend or database.
