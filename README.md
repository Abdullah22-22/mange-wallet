# Manage Wallet

A personal finance app that connects to bank accounts through the TrueLayer Open Banking API (sandbox), shows where the money goes, and gives AI-based advice.

**Team project** built by a team of five students. The full commit history and every team member's contributions are in this repository.

**Live demo:** https://mange-wallet-0-1.vercel.app

> **Note:** The demo runs on free hosting (Vercel and Render's free tier). The backend goes to sleep when nobody uses it, so the first request can take a minute or more to respond, and it may sometimes fail. If that happens, wait a moment and refresh the page, or run the project locally (see below).

## Features

- Register and log in with JWT authentication
- Connect a bank account through TrueLayer (sandbox)
- Spending dashboard built from real transaction data
- Bank access tokens stored encrypted in the database
- AI advice on spending and investing

## Tech

| Part | Stack |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express, MongoDB, JWT |
| Bank data | TrueLayer Open Banking API (sandbox) |
| AI | Python models for investing advice, Google Gemini |
| Tests | Jest (auth and spending) |
| Deployment | Vercel (frontend), Render (backend) |

## Project structure

```
frontend/   React client
backend/    Express API, TrueLayer integration, tests
ai/         Python models and training data
```

## Run locally

Requirements: Node.js, MongoDB running on `localhost:27017`, a TrueLayer sandbox account.

1. Copy `backend/.env.example` to `backend/.env` and fill in your own values.
2. Start the backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

## Tests

```bash
cd backend
npm test
```
