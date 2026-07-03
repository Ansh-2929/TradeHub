# TradeHub

A fictional trading/investing web app built as a learning project (landing page, dashboard, and backend). Not affiliated with any real brokerage.

## Stack

- **Landing page** (`frontend/`) — React, React Router, Framer Motion for scroll/entry animation, custom design system (Fraunces + Inter + IBM Plex Mono, CSS variables for a shared color/spacing scale), Lucide icons.
- **Dashboard** (`dashboard/`) — React, Material-UI, Chart.js, Context API for global state.
- **API** (`backend/`) — Express, MongoDB/Mongoose.

## Running locally

Each app has its own `package.json` and `.env.example` — copy each `.env.example` to `.env` and fill in real values before running.

```bash
cd backend && npm install && npm start      # API
cd dashboard && npm install && npm start    # trading dashboard
cd frontend && npm install && npm start     # marketing site
```

## Notes

- The landing page ships with a scrolling market ticker and a self-drawing chart in the hero — both are coded SVG/CSS, not external assets.
- `frontend`'s CI-mode build (`CI=true npm run build`, what most static hosts run) is verified to compile clean.
