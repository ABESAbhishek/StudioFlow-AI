# STUDIOFLOW AI

An editorial-grade AI release marketing studio for independent musicians, producers, filmmakers, and creative production teams.

Turn a raw creative concept into a complete, publish-ready release marketing kit:
1. **Five YouTube title suggestions** tailored to your format and platform
2. **Professional release description** with hook, story context, and grounded CTA
3. **Twelve niche discovery hashtags** with one-click individual and bulk copy
4. **Three thumbnail text concepts** framed inside distinct 16:9 art-direction mockups
5. **Creative marketing direction** covering framing, pacing, and rollout cues

Built from scratch with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, **Express**, and server-side AI providers.

---

## Features

- **Clean Editorial Interface** — `#F7F8FA` canvas, `#18202D` ink, `#3867E8` cobalt accent, `Manrope` display headings, and `DM Sans` body typography.
- **Interactive 3D Vinyl Hero** — Layered architectural vinyl sleeve with spinning micro-grooved disc, stationary specular sheen, floating metadata cards, and mouse-tracking parallax.
- **AI Provider Fallbacks** — Gemini is tried first, then OpenRouter's free-model router if Gemini errors or times out. If both cloud providers are unavailable, an explicitly labeled offline template kit keeps the workflow usable. The OpenRouter fallback is pinned to free routing and never configured with paid models.
- **Results Experience** — Animated tabs (`TITLES`, `DESCRIPTION`, `HASHTAGS`, `THUMBNAIL`), individual/bulk clipboard copy, `Regenerate`, `Save idea`, `Export TXT`, and `Recently Generated` session history.
- **Persistent Saved Library** — Save, browse, reopen, export, and delete kits via `localStorage`.
- **Responsive Across Devices** — Desktop, tablet, and mobile layouts with compact navigation and no horizontal overflow.
- **Vercel Ready** — Includes `api/generate.js` and `api/health.js` serverless wrappers sharing the exact same `server/lib/geminiService.js` module.

---

## Local Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure an AI provider
Copy `.env.example` to `.env`. Add a Gemini key, or add an OpenRouter key for the free fallback. If both are configured, Gemini is tried first and OpenRouter's free router is used when Gemini fails.
```bash
cp .env.example .env
```

```env
GEMINI_API_KEY=your_actual_gemini_api_key
# Optional free fallback key (no paid model fallback is configured)
OPENROUTER_API_KEY=your_openrouter_api_key
# Optional override (defaults to gemini-flash-latest with fallback):
# GEMINI_MODEL=gemini-flash-latest
PORT=3001
```

> **Security:** Never prefix keys with `VITE_`. Provider keys are read on the server and are never sent to the browser. OpenRouter free-model usage is subject to provider availability and rate limits.

### 3. Start local development
Starts Vite, which serves both the app and local `/api` routes:
```bash
npm run dev
```

### 4. Production build & preview
```bash
npm run build
npm start
```
The Express server serves the compiled `dist/` bundle alongside `/api/generate` and `/api/health`.

---

## API Reference

### `GET /api/health`
Returns service status and boolean configuration flags for each provider (never the keys themselves).

### `POST /api/generate`
Request body:
```json
{
  "concept": "A lo-fi indie single filmed on the last metro train at 2:14 AM...",
  "format": "Music video",
  "genre": "Indie",
  "mood": "Nostalgic",
  "platform": "YouTube"
}
```

Response (`200 OK`):
```json
{
  "titles": ["...", "...", "...", "...", "..."],
  "description": "...",
  "hashtags": ["#...", "..."],
  "thumbnail": ["...", "...", "..."],
  "creative_note": "..."
}
```

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel (framework preset: **Vite**).
3. Add `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, or both under **Project Settings → Environment Variables** (and optionally `GEMINI_MODEL`).
4. Deploy. `vercel.json` routes `/api/*` to the serverless functions in `api/` and serves the built frontend from `dist/`.

---

## Project Structure

```text
├── api/
│   ├── generate.js        # Vercel serverless handler (POST /api/generate)
│   └── health.js          # Vercel serverless handler (GET /api/health)
├── server/
│   ├── index.js           # Express server + static dist serving
│   ├── lib/
│   │   └── geminiService.js # Shared validation, prompt, schema & provider fallback chain
│   └── routes/
│       └── generate.js    # Express POST /api/generate router
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── CreativeWorkspace.jsx
│   │   ├── ConceptForm.jsx
│   │   ├── ResultsPanel.jsx
│   │   ├── ResultTabs.jsx
│   │   ├── SavedIdeas.jsx
│   │   ├── Toast.jsx
│   │   └── Footer.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useSavedIdeas.js
│   │   └── useToast.js
│   ├── lib/
│   │   ├── api.js
│   │   ├── constants.js
│   │   └── formatters.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```
