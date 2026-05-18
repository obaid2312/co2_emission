# Rajasthan State Pollution Control Board — CarbonWise

A production-ready, full-stack MERN platform for the **Rajasthan State Pollution Control Board** to publicly track CO₂ savings from electricity conservation and cleaner transportation.

> Modern · Eco-themed · Fully animated · Mobile-responsive · No login required

## Highlights
- **Two anonymous calculators** — Electricity and Vehicle CO₂ savings (with the 2-wheeler ⇒ petrol auto rule).
- **Public analytics dashboard** — total CO₂ saved, source breakdown, 30-day trend, monthly stacked bars, top-contributors.
- **Public leaderboard** — rank, search, paginate, top 3 highlighted.
- **Branded PDF reports + certificates** — generated server-side with PDFKit.
- **Rule-based AI recommendations** — deterministic tips tailored to each submission.
- **Glassmorphism + Framer Motion** UI on a white + soft-green palette.

## Architecture

```
co2_emission/
├── backend/    Express + Mongoose REST API  → Render
└── frontend/   React + Vite + Tailwind SPA  → Vercel
```

- **Frontend:** Vercel-hosted React SPA, talks to backend via `VITE_API_BASE_URL`.
- **Backend:** Render-hosted Express API, connects to MongoDB Atlas.
- **Database:** MongoDB Atlas (free M0 cluster).

Both apps are independently deployable. See [backend/README.md](backend/README.md) and [frontend/README.md](frontend/README.md) for the full per-app docs.

## Quick start (local)

### 1. MongoDB Atlas
Create a free M0 cluster at https://cloud.mongodb.com, add a DB user, allow access from `0.0.0.0/0`, copy the connection string and append `co2_rspcb` as the database name.

### 2. Backend
```bash
cd backend
cp .env.example .env        # paste MONGODB_URI into the new file
npm install
npm run seed                # optional — loads ~36 realistic sample records
npm run dev                 # http://localhost:5000
```
Check `http://localhost:5000/api/health` → `{ok:true}`.

### 3. Frontend
```bash
cd frontend
cp .env.example .env        # VITE_API_BASE_URL=http://localhost:5000/api
npm install
npm run dev                 # http://localhost:5173
```

## Tech stack

| Layer | Choices |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, Recharts, Axios, React Router DOM, React CountUp, React Icons, react-hot-toast |
| Backend  | Node.js, Express 4, Mongoose 8, PDFKit, express-validator, Helmet, CORS, express-rate-limit, express-mongo-sanitize, xss-clean, morgan |
| Database | MongoDB Atlas |
| Hosting  | Vercel (frontend), Render (backend) |

## API summary

| Method | Path | Description |
|---|---|---|
| GET  | `/api/health` | Liveness |
| POST | `/api/electricity/calculate` | Compute & persist electricity CO₂ |
| GET  | `/api/electricity/all` | Paginated list |
| POST | `/api/vehicle/calculate` | Compute & persist vehicle CO₂ |
| GET  | `/api/vehicle/all` | Paginated list |
| GET  | `/api/analytics` | Aggregated globals + chart series |
| GET  | `/api/leaderboard` | Merged user ranking |
| GET  | `/api/reports/pdf/:id?type=electricity\|vehicle` | Streamed PDF report |
| GET  | `/api/certificates/:id?type=electricity\|vehicle` | Streamed PDF certificate |

## Formulas

| Type | Formula |
|---|---|
| Electricity | `unitsConsumed × hoursWithoutElectricity × 0.001134` kg |
| 2-wheeler   | `(km / 35) × 2.31` |
| 4-wheeler petrol | `(km / 13) × 2.31` |
| 4-wheeler diesel | `(km / 15) × 2.68` |

## Branding
- **Organisation:** Rajasthan State Pollution Control Board
- **Product:** CarbonWise
- **Primary green:** `#6FCF97`
- **Theme:** White + soft greens, glassmorphism, leaf motifs

## Deployment runbook (production)

1. **Push** the monorepo to GitHub.
2. **MongoDB Atlas** → create cluster, allow `0.0.0.0/0`, copy URI.
3. **Render** → New Blueprint → repo. `backend/render.yaml` provisions the web service. Set:
   - `MONGODB_URI` = Atlas connection string
   - `FRONTEND_URL` = your Vercel URL (set after step 4)
4. **Vercel** → Add Project → repo. **Root Directory:** `frontend`. Env var:
   - `VITE_API_BASE_URL` = Render URL + `/api`
5. **Wire CORS** → back in Render, set `FRONTEND_URL` to the Vercel domain, redeploy.
6. **Smoke test** → open the Vercel URL, submit a calculator, download a PDF, check the leaderboard updates.

## Security
- Helmet baseline headers
- CORS allowlist (env-driven)
- 300 req / 15 min global rate limit; 40 req / 15 min on POST `/calculate`
- Mongo-injection sanitisation, XSS cleaning, 10kb JSON body limit
- Input validation via express-validator

## License
Internal / Government use — Rajasthan State Pollution Control Board.
