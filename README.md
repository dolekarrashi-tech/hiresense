# HireSense — Resume & Job Match Analyzer

![Desktop preview](screenshots/desktop.png)

[View mobile preview](screenshots/mobile.png)

HireSense is a full-stack career-preparation tool that compares resume text with a target job description, identifies overlapping and missing skills, and suggests practical improvements.

## Features
- Paste resume and job description text, or upload a PDF, DOCX or TXT resume.
- Keyword-based role alignment estimate with matched and missing skills.
- Actionable resume improvement suggestions.
- Optional Gemini-powered coaching when a server-side API key is configured.
- Built-in demo analysis works without an API key.
- Responsive UI, accessible labels, keyboard focus states and reduced-motion support.
- Resume content is processed in memory; this app does not save it to a database.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`). The API runs on `http://localhost:4000`.

For Windows PowerShell, create the environment file with `Copy-Item .env.example .env`.

## Optional AI feedback

Add a Gemini API key to `.env`:

```env
GEMINI_API_KEY=your_key_here
PORT=4000
```

Restart the server. Keep the key on the server and never commit `.env`. Without a key, HireSense uses the built-in local keyword analysis.

## Production build

```bash
npm run build
npm start
```

The Express server currently provides the API; serve the generated `dist` folder from a static host or configure a production web server to serve it alongside the API.

## Project structure

```text
hiresense/
├── src/main.jsx
├── src/style.css
├── server/index.js
├── index.html
├── vite.config.js
├── package.json
└── .env.example
```

## Important limitations
- The score is an indicative keyword/structure estimate, not an ATS score, hiring prediction or guarantee.
- The built-in analyzer uses a curated skill vocabulary and may miss synonyms or context.
- Uploaded files are parsed in server memory and are not persisted by this project. Do not upload sensitive personal information to a public demo.
- Optional AI feedback requires your own API key and may incur provider charges. The demo mode is free of external AI API calls.
- This is a portfolio project, not a production recruitment product.

## Testing checklist
See [TESTING.md](./TESTING.md).
