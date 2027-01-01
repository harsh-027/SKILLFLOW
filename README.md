# Hungrlrn

<p align="center">
  <img src="frontend/public/hungrlrn-github-banner.svg" alt="Hungrlrn — Learn Together. Grow Together." width="1200" />
</p>

<p align="center"><strong>Learn Together. Grow Together.</strong></p>

<p align="center">
  A full-stack skill exchange platform where people discover learning partners, share knowledge, and build focused learning plans together.
</p>

<p align="center">
  <a href="https://hungrlrn.vercel.app">Live website</a> ·
  <a href="https://github.com/harsh-027/HUNGRLRN">GitHub repository</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111827" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18 or newer" />
  <img src="https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white" alt="Express 4" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
</p>

## Introduction

Hungrlrn is a MERN-based learning and collaboration workspace for learners, builders, and knowledge sharers. Users can create profiles, list skills they offer or want to learn, discover people, exchange messages, publish posts, manage swap requests, and organize study plans.

The repository contains a React/Vite frontend and an Express API backed by MongoDB through Mongoose. The current AI study-planner integration uses the Groq SDK; Gemini is not configured in the current source tree.

## Key features

- Account registration, login, logout, password recovery, and JWT-protected sessions
- Profiles with offered skills, wanted skills, bio, location, and Cloudinary-hosted images
- User discovery, skill listings, follows, reviews, and skill-exchange requests
- Posts, likes, comments, direct messages, and reporting tools
- Study-planner entries with AI-assisted generation
- Admin dashboards for users, listings, exchanges, reports, reviews, and analytics
- Light/dark themes and responsive layouts
- Terms and Privacy pages with prerendered public metadata

> The repository currently marks the Community page as temporarily disabled in the application UI. The related API routes remain present in the backend.

## How Hungrlrn works

```mermaid
flowchart LR
    U[User] --> F[Hungrlrn frontend<br/>React + Vite]
    F --> A[Express API]
    A --> P[Profiles and skill discovery]
    A --> C[Posts and direct messaging]
    A --> X[Skill listings and exchange requests]
    A --> S[Study planner]
    P --> G[Personalized growth]
    C --> G
    X --> G
    S --> AI[AI-assisted planning<br/>Groq integration]
    AI --> G
    A --> DB[(MongoDB Atlas)]
    F --> CL[Cloudinary uploads]
```

## Technology stack

### Frontend

- React 18 with JavaScript and TypeScript
- Vite 6
- React Router
- Tailwind CSS 4
- Axios
- Framer Motion and Motion
- Recharts
- Cloudinary unsigned uploads

### Backend

- Node.js 18 or newer
- Express 4
- Mongoose with MongoDB Atlas
- JWT authentication
- bcryptjs
- Helmet, CORS, rate limiting, validation, and Mongo sanitization
- Groq SDK for AI study-planner generation
- Resend for password-reset email delivery

## Application architecture

```text
Hungrlrn repository
├── frontend/                React/Vite client
│   ├── src/pages/           Public, user, and admin screens
│   ├── src/components/      Shared UI and feature components
│   ├── src/context/         Session, app, and theme state
│   ├── src/api/             Axios API client
│   ├── public/              Icons, manifest, social assets, and SEO files
│   └── scripts/             Public-page prerendering
├── backend/                 Express API
│   ├── routes/              API route definitions
│   ├── controllers/         Request handlers
│   ├── models/              Mongoose models
│   ├── middleware/          Auth, admin, security, and rate limits
│   ├── services/ai/         Groq-backed study-planner helpers
│   └── utils/               Email, JWT, validation, audit, and roadmap helpers
└── package.json             Root convenience scripts
```

## Screenshots and previews

The repository currently contains a social preview asset and a GitHub banner, but no committed application screenshots. The live application is available at [hungrlrn.vercel.app](https://hungrlrn.vercel.app).

## Installation and setup

### Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB instance or MongoDB Atlas database
- Optional Cloudinary, Resend, and Groq credentials for related features

### Clone and install

```bash
git clone https://github.com/harsh-027/HUNGRLRN.git
cd HUNGRLRN

cd frontend
npm install

cd ../backend
npm install
```

## Environment variables

Create `frontend/.env` from [`frontend/.env.example`](frontend/.env.example):

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

Create `backend/.env` from [`backend/.env.example`](backend/.env.example). The example documents the available backend settings, including:

- `PORT`
- `MONGO_URI`
- `CLIENT_ORIGIN` or `CLIENT_URL`
- `NODE_ENV`
- Request-body and rate-limit settings
- `JWT_ACCESS_SECRET`
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `PASSWORD_RESET_URL`
- `GROQ_API_KEY` and `GROQ_MODEL`

Never commit real credentials or connection strings. Keep production environment values in the hosting provider’s secret configuration.

## Running locally

From the repository root:

```bash
npm run dev
```

This starts the Vite frontend. Start the backend in a second terminal:

```bash
npm run dev:backend
```

Equivalent package-level commands are available from `frontend/` and `backend/`:

```bash
# frontend
npm run dev
npm run build
npm run preview

# backend
npm run dev
npm start
```

The frontend usually runs at `http://localhost:5173`; the backend defaults to `http://localhost:5000`.

## Deployment overview

- **Frontend:** Vercel, production URL [hungrlrn.vercel.app](https://hungrlrn.vercel.app)
- **Backend:** Render, existing API host `https://skillflow-6wqe.onrender.com`
- **Database:** MongoDB Atlas through the backend `MONGO_URI`
- **API fallback:** `https://skillflow-6wqe.onrender.com/api`

The repository contains `frontend/vercel.json` for frontend route rewrites. No `render.yaml` or GitHub Actions deployment workflow is currently committed, so provider dashboard settings remain the source of truth for those deployment details.

## Project structure

```text
hungrlrn/
├── frontend/
│   ├── public/
│   ├── scripts/
│   ├── src/
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── package.json
│   └── server.js
├── package.json
└── README.md
```

## Compatibility notes

- The local-storage key `skillflow-theme` is intentionally preserved for backward compatibility. Do not rename it without a migration that reads the existing key.
- The `skillflow-current-user` local-storage key, `skillflow:auth-session-expired` event name, SEO marker, CSS class names, and `SkillFlowMark` component are internal compatibility identifiers and remain unchanged.
- The existing Render hostname, API routes, MongoDB identifiers, authentication architecture, and session behavior are unchanged.
- The old Vercel origin remains accepted by backend CORS for backward compatibility.

## Contributing

1. Create a focused branch.
2. Keep API contracts, authentication behavior, database identifiers, and compatibility keys stable.
3. Run the frontend build and backend tests before opening a pull request.
4. Describe user-facing changes and any required environment updates.

## License

No `LICENSE` file is currently included in the repository. Add one before distributing Hungrlrn under a specific open-source license.
