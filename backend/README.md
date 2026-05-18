# RSPCB CarbonWise — Backend

Production-ready Node.js + Express + MongoDB API powering the **Rajasthan State Pollution Control Board** CO₂ Savings platform.

## Stack
- Node.js (≥ 18)
- Express 4
- Mongoose 8
- PDFKit (PDF + certificate generation)
- Helmet, CORS, express-rate-limit, express-mongo-sanitize, xss-clean
- express-validator

## Folder Structure
```
backend/
├── src/
│   ├── config/         Mongo connection
│   ├── models/         Mongoose schemas
│   ├── controllers/    Request handlers
│   ├── routes/         Express routers
│   ├── middleware/     validate, errorHandler, rateLimiter, notFound
│   ├── validators/     express-validator rule sets
│   ├── services/       co2 formulas, recommendations, PDF, certificate
│   ├── utils/          asyncHandler, ApiError
│   ├── seed/seed.js    Sample data loader
│   ├── app.js          Express wiring
│   └── server.js       Entry point
├── .env.example
├── render.yaml         Render Blueprint
└── package.json
```

## Local Setup
```bash
cd backend
cp .env.example .env       # then fill MONGODB_URI
npm install
npm run seed               # optional — loads ~36 sample records
npm run dev                # nodemon on http://localhost:5000
```

Health check: `GET http://localhost:5000/api/health`

## Environment Variables
| Key | Required | Description |
|---|---|---|
| `PORT` | no | Defaults to 5000 |
| `NODE_ENV` | no | `development` / `production` |
| `MONGODB_URI` | **yes** | MongoDB Atlas connection string |
| `FRONTEND_URL` | yes (prod) | Vercel origin allowed by CORS |

## API Endpoints
| Method | Path | Description |
|---|---|---|
| GET  | `/api/health` | Liveness probe |
| POST | `/api/electricity/calculate` | Compute & persist electricity CO₂ |
| GET  | `/api/electricity/all` | Paginated list `?page&limit&search` |
| GET  | `/api/electricity/:id` | Fetch one |
| POST | `/api/vehicle/calculate` | Compute & persist vehicle CO₂ |
| GET  | `/api/vehicle/all` | Paginated list |
| GET  | `/api/vehicle/:id` | Fetch one |
| GET  | `/api/analytics` | Aggregated globals + chart series |
| GET  | `/api/leaderboard` | Merged ranking `?page&limit&search` |
| GET  | `/api/reports/pdf/:id?type=electricity\|vehicle` | Streamed PDF report |
| GET  | `/api/certificates/:id?type=electricity\|vehicle` | Streamed PDF certificate |

### Sample requests
```bash
# Electricity
curl -X POST http://localhost:5000/api/electricity/calculate \
  -H "Content-Type: application/json" \
  -d '{"username":"test","unitsConsumed":100,"hoursWithoutElectricity":5}'

# Vehicle
curl -X POST http://localhost:5000/api/vehicle/calculate \
  -H "Content-Type: application/json" \
  -d '{"username":"test","kilometersTravelled":100,"vehicleType":"4-wheeler","fuelType":"petrol"}'
```

## Formulas
| Type | Formula |
|---|---|
| Electricity | `units × hours × 0.001134` (kg) |
| 2-wheeler   | `(km / 35) × 2.31` |
| 4-wheeler petrol | `(km / 13) × 2.31` |
| 4-wheeler diesel | `(km / 15) × 2.68` |

## Security
- Helmet baseline headers
- CORS allowlist (`FRONTEND_URL` + localhost dev origins)
- Global rate limit: 300 req / 15 min/IP
- POST `/calculate` rate limit: 40 req / 15 min/IP
- `express-mongo-sanitize` (NoSQL injection) & `xss-clean` (stored XSS)
- `express.json({ limit:'10kb' })`

## Deploy to Render
1. Push the repo to GitHub.
2. In Render → **New +** → **Blueprint** → point at this repo. `render.yaml` auto-creates the web service.
3. Set the two secret env vars in the Render dashboard:
   - `MONGODB_URI` — your MongoDB Atlas connection string
   - `FRONTEND_URL` — your deployed Vercel URL (e.g. `https://rspcb-co2.vercel.app`)
4. First deploy will run `npm install` then `node src/server.js`. Health check probes `/api/health`.

### Manual setup fallback
- Service type: **Web Service**
- Build command: `npm install`
- Start command: `node src/server.js`
- Root directory: `backend`
- Add env vars `MONGODB_URI`, `FRONTEND_URL`, `NODE_ENV=production`

## MongoDB Atlas Setup
1. Create a free **M0** cluster at https://cloud.mongodb.com
2. **Database Access** → add a user with read/write password
3. **Network Access** → add IP allowlist entry `0.0.0.0/0` (required for Render egress)
4. **Connect** → "Drivers" → copy the connection string
5. Append the DB name: `…mongodb.net/co2_rspcb?retryWrites=true&w=majority`
6. Paste into the `MONGODB_URI` env var
