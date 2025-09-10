# InsightLoop Prototype (Next.js on Vercel)

A minimal prototype of InsightLoop with mock API routes and client flows:

- Upload (mocked) → Analyze (view insights) → Review (approve/delete low-confidence) → Board (move between themes) → Export (Markdown)

## Local dev

```bash
npm i
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo (e.g., `insightloop-prototype`).
2. In Vercel, click **New Project** → **Import** your repo.
3. Framework: **Next.js** (auto-detected). Build command/output: default.
4. No env vars required for the mock. Click **Deploy**.
5. Open the URL; use the navbar to navigate flows.

## Notes
- API route `/api/insights` serves `/app/public/sample_data.json`.
- Replace the mock with your real endpoints later.