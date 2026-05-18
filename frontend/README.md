# RSPCB CarbonWise — Frontend

A modern, eco-themed, fully animated React SPA for the **Rajasthan State Pollution Control Board** CO₂ Savings platform.

## Stack
- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion
- Recharts
- Axios
- React Router DOM (single-page anchor navigation)
- React CountUp, React Icons, react-hot-toast

## Folder Structure
```
frontend/
├── public/
│   └── leaf-favicon.svg
├── src/
│   ├── api/          axios client + per-resource helpers
│   ├── components/
│   │   ├── layout/   Navbar, Footer, FloatingLeaves
│   │   ├── ui/       GlassCard, Button, Input, Select, Skeleton, SectionHeading
│   │   └── sections/ Hero, Evaluation/, Motive, Analytics/, Leaderboard/
│   ├── hooks/        useScrollSpy, useSmoothScroll, useApi
│   ├── utils/        constants, format, downloads
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── vercel.json
└── package.json
```

## Local Setup
```bash
cd frontend
cp .env.example .env       # then point VITE_API_BASE_URL at your backend
npm install
npm run dev                # http://localhost:5173
```

## Environment Variables
| Key | Required | Description |
|---|---|---|
| `VITE_API_BASE_URL` | yes | Full backend API base (e.g. `http://localhost:5000/api` or your Render URL + `/api`) |

## Sections
1. **Hero** — animated landing with CTA scrolls to Evaluation/Analytics.
2. **Evaluation** — Electricity + Vehicle calculators (with the 2-wheeler ⇒ petrol auto rule). Result card shows animated CountUp, AI recommendations, and PDF/Certificate download buttons.
3. **Motive** — 4-pillar awareness grid, scroll-spy CountUp statistics, rotating climate quote.
4. **Analytics** — 4 animated stat tiles + 4 Recharts charts (30-day trend area, source-pie, monthly stacked bar, top-contributors horizontal bar).
5. **Leaderboard** — searchable, paginated, gold/silver/bronze top 3 with hover lift.

## Deploy to Vercel

### Option A — Dashboard
1. Push the repo to GitHub.
2. Vercel → **Add New… → Project** → import the repo.
3. **Root Directory:** `frontend`
4. Framework preset auto-detects Vite. (Build: `npm run build`, output: `dist`.)
5. Environment Variable: `VITE_API_BASE_URL` = your Render backend URL + `/api`
6. Deploy.

### Option B — CLI
```bash
npm i -g vercel
cd frontend
vercel        # follow prompts; root: frontend
vercel --prod
```

### After deploying
Update the **backend** env var `FRONTEND_URL` on Render to the Vercel domain so CORS allows it, then redeploy the backend.

## Notes
- Routing: the site is single-page with anchor sections. React Router DOM is included for future expansion.
- All form submissions are anonymous — only the `username` and optional `factoryName` are stored.
- Charts are fully responsive and animate on enter.
