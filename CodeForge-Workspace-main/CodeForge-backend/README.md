# CodeForge Platform — Backend API

Competitive programming & algorithm visualization platform backend built with Node.js, Express, MongoDB, and Gemini AI.

## Installation

```bash
cd CodeForge-backend
npm install
```

## Environment Setup

Configure `.env` with the following variables:

| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `NODE_ENV` | `development` or `production` |
| `MONGODB_URI` | MongoDB Atlas / local connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `JWT_EXPIRES_IN` | Token expiry (e.g. `7d`) |
| `FRONTEND_URL` | Frontend origin for CORS |
| `COOKIE_EXPIRES_IN` | Cookie expiry in days |
| `GEMINI_API_KEY` | Google Gemini API Key for AI code optimization |
| `EMAIL_USER` | SMTP email for password reset codes |
| `EMAIL_PASS` | SMTP email app password |

## Running Locally

```bash
# Development (with nodemon)
npm run dev

# Production
npm start

# Database Seed
npm run seed
```

## MongoDB Collections

CodeForge uses the following MongoDB collections:
- `problems`: Algorithmic problems with starter code, testcases, constraints, and hints.
- `contests`: Live & upcoming programming contests with leaderboards.
- `contestparticipants`: User registrations and scores for contests.
- `discussions`: Community discussion threads with categories and upvotes.
- `comments`: Comments and replies on discussion threads.
- `submissions`: User code submissions with test verdicts and runtimes.
- `studyplans`: Curated DSA roadmap tracks.
- `solvedproblems`: Problem completion tracking per user.
- `bookmarks`: Saved problems per user.
- `users`: User profiles, ratings, streaks, and authentication.

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| GET/POST | `/api/problems` | List, filter, and fetch DSA problems |
| GET/POST | `/api/submissions` | Submit code and retrieve user submission history |
| GET/POST | `/api/contests` | View active contests and register participants |
| GET/POST | `/api/discussions` | Community discussion threads & replies |
| GET/POST | `/api/study-plans` | DSA learning paths and track progress |
| POST | `/api/code/run` | Execute code against testcases |
| POST | `/api/ai/optimize` | Gemini-powered algorithmic code optimization |
| POST | `/api/auth/*` | User authentication (register, login, logout, me) |
| POST | `/api/password-reset/*` | 6-digit code email verification & password reset |
