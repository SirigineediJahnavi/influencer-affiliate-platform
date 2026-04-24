# Influencer Affiliate Sales & Payment Tracking Platform

Full stack assignment solution using React.js, Node.js, MongoDB, and Python AI service.

## What this project includes

- Role-based authentication (Admin, Influencer, Finance)
- Affiliate tracking (clicks + conversions)
- Commission logic and payment status lifecycle
- Analytics dashboard with line, bar, pie charts
- CSV and PDF exports
- AI features:
  - Sales prediction (next 7/30 days)
  - Influencer performance insights
  - Fraud detection for abnormal click spikes

## Tech stack

- Frontend: React + Vite + Recharts
- Backend: Node.js + Express + MongoDB (Mongoose)
- AI: FastAPI + scikit-learn

## Folder structure

- client: React dashboard
- server: Express API and business logic
- ai-service: Python AI microservice

## Setup

### 1) MongoDB

Run a local MongoDB instance (default URL used in .env.example files).

### 2) Backend

1. Open server/.env.example and copy it to server/.env
2. Install packages and start:

- cd server
- npm install
- npm run dev

Backend runs on http://localhost:5000

### 3) Frontend

1. Open client/.env.example and copy it to client/.env
2. Install packages and start:

- cd client
- npm install
- npm run dev

Frontend runs on http://localhost:5173

### 4) AI Service (Python)

- cd ai-service
- python -m venv .venv
- .venv\\Scripts\\activate
- pip install -r requirements.txt
- uvicorn main:app --reload --port 8000

AI service runs on http://localhost:8000

## Key APIs

### Auth

- POST /api/auth/signup
- POST /api/auth/login

### Tracking

- POST /api/tracking/click
- POST /api/tracking/convert

### Influencer

- GET /api/influencers/me
- GET /api/influencers/top
- POST /api/influencers

### Payments

- GET /api/payments
- PATCH /api/payments/:id/status

### Analytics

- GET /api/analytics/overview
- GET /api/analytics/export/csv
- GET /api/analytics/export/pdf

### AI

- GET /api/ai/predict?days=7
- GET /api/ai/insights
- GET /api/ai/fraud

## Sample test flow

1. Sign up one Admin and one Influencer.
2. Login as Influencer and copy referral code from dashboard.
3. Simulate click:

- POST /api/tracking/click with referralCode

4. Simulate conversion:

- POST /api/tracking/convert with referralCode, orderId, amount

5. Login as Admin to see analytics and payment status updates.

## Deployment notes

- Deploy client on Vercel/Netlify
- Deploy server on Render/Railway
- Deploy ai-service on Render/Fly.io
- Use MongoDB Atlas in production

## Recommended deployment setup

### Option 1: Vercel + Render

Use this if you want the fastest submission-ready hosting setup.

#### Frontend on Vercel

1. Import the `client` folder into Vercel.
2. Set framework preset to `Vite` if Vercel does not auto-detect it.
3. Add environment variable:

- `VITE_API_BASE_URL=https://YOUR_RENDER_BACKEND_URL/api`

4. Deploy.

The SPA rewrite rule is already included in [client/vercel.json](client/vercel.json).

#### Backend + AI service on Render

1. Push the repository to GitHub.
2. In Render, create a Blueprint deploy from the repo.
3. Render will detect [render.yaml](render.yaml).
4. Fill in these required env vars for the backend service:

- `MONGODB_URI`
- `JWT_SECRET`
- `CLIENT_URL`

5. Deploy both services.

The AI service URL is wired from the Render blueprint automatically.

#### MongoDB Atlas

1. Create a free MongoDB Atlas cluster.
2. Add a database user.
3. Allow network access from your hosting provider.
4. Copy the connection string into `MONGODB_URI`.

### Option 2: Netlify + Render

1. Deploy the `client` folder to Netlify with build command `npm run build` and publish directory `dist`.
2. Set `VITE_API_BASE_URL` to your backend URL.
3. Deploy backend and AI service using the same Render setup above.

## Production environment values

### Backend

- `PORT=5000`
- `MONGODB_URI=<mongo-atlas-uri>`
- `JWT_SECRET=<strong-secret>`
- `AI_SERVICE_URL=<deployed-ai-service-url>`
- `CLIENT_URL=<deployed-frontend-url>`
- `COMMISSION_PERCENT=10`

### Frontend

- `VITE_API_BASE_URL=<deployed-backend-url>/api`

## Pre-deploy checklist

1. Confirm frontend build passes with `npm run build` inside `client`.
2. Confirm backend `/health` is reachable.
3. Confirm AI `/health` is reachable.
4. Replace all localhost URLs with deployed URLs in environment variables.
5. Use MongoDB Atlas instead of local MongoDB.

## Deliverable checklist

- GitHub repo: this codebase
- Live link: deploy client + server + ai-service
- Demo video: 5-10 min walkthrough
- Architecture + setup: this README
