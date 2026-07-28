# HireSense AI

AI-powered job & internship board built for the Agentic AI project requirement.

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, TanStack Query
- **Backend**: Node.js, Express, TypeScript, MongoDB (Mongoose), JWT auth
- **AI**: Groq (Llama 3.3 70B) via `server/src/services/aiService.ts` — swap providers by editing just that file

## AI features implemented (2, per requirement)
1. **AI Content Generator** — tailored cover letters (`/ai/cover-letter`), adjustable tone/length, regenerate.
2. **AI Smart Recommendation Engine** — job match scoring with reasoning (`/ai/recommendations`), refines as the user's profile (skills/resume summary) is updated.

(The chat-assistant service and route are also scaffolded in `aiService.ts` / `aiRoutes.ts` if you want a 3rd AI feature — just needs a chat UI component.)

## Setup

### 1. Backend
```bash
cd server
cp .env.example .env   # fill in MONGO_URI, JWT_SECRET, GROQ_API_KEY
npm install
npm run dev             # http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
# create .env.local:
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
echo "NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id" >> .env.local
npm run dev              # http://localhost:3000
```

### 3. Google login
Add this script tag in `client/src/app/layout.tsx` `<head>` (Next's `<Script>` component) pointing to
`https://accounts.google.com/gsi/client`, and create an OAuth Client ID in Google Cloud Console
(Authorized JavaScript origin: `http://localhost:3000`).

### 4. Demo login
Seed a demo user matching the credentials in `login/page.tsx` (`demo@hiresense.ai` / `demo1234`) directly
in MongoDB, or register it once through the UI.

## What's scaffolded vs. what to extend
Done: auth (register/login/Google/demo), job CRUD + search/filter/sort/pagination, job details with
related jobs, protected add/manage pages, skeleton loaders, both required AI features, landing page
with 7 sections, About/Contact.

Worth adding before submission: seed script with realistic job data (no placeholder content allowed),
image upload (currently URL-based), reviews/ratings on job details if you want that section, and the
optional AI chat widget using the already-built `/api/ai/chat` endpoint.
