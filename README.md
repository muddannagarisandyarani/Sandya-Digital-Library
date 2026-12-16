# Sandya's Digital Library

Personal Academic & Technical Hub built with **React + Vite + Tailwind CSS v4** on the frontend and **Node.js + Express + MongoDB Atlas (GridFS)** on the backend.

## Connected Independent Websites
- **Data Science Digital Library**: https://muddannagarisandyarani.github.io/Ds-lab/
- **Cloud Computing Digital Library**: https://muddannagarisandyarani.github.io/Cloud-Computing-Lab/profile

## Local Development

### 1. Backend (`backend/`)
```bash
cd backend
cp .env.example .env
# Add your MongoDB Atlas URI in .env (or leave placeholder to use persistent local disk store during local dev)
npm install
npm run dev
```
The API runs on `http://localhost:5000` with health check at `/api/health`.

### 2. Frontend (`frontend/`)
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

## Deployment
- **Backend**: Configured in `render.yaml` for Render (`MONGODB_URI` and `CLIENT_URL` set in Render environment variables).
- **Frontend**: Deploy `frontend/` to Vercel (`frontend/vercel.json`) or GitHub Pages with `VITE_API_URL` pointing to your Render backend URL.
