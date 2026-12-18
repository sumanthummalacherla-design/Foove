# Foove

Foove is a food discovery and ordering prototype built with Next.js, React, TypeScript, and MongoDB. It uses swipe based dish discovery, saved dishes, restaurant comparisons, and an optional OpenAI food assistant.

## Run locally

1. Install Node.js 20 or newer.
2. From `apps/web`, install dependencies with `npm ci`.
3. Copy `.env.example` to `.env.local` and set `MONGODB_URI` to a MongoDB Atlas connection string (or run MongoDB locally).
4. Set `BETTER_AUTH_SECRET` to a random secret of at least 32 characters. Keep `.env.local` private.
5. Run `npm run dev` from `apps/web` and open `http://localhost:3000`.

Accounts use email and password. Food preferences, saved dish IDs, and rejected dish IDs are stored per account in MongoDB. Current-session swipe selections stay in the browser session. The food assistant uses local matching unless `OPENAI_API_KEY` is configured.

## Deploy on Render

The root `render.yaml` defines the Next.js web service. Connect this GitHub repository in Render, create a MongoDB Atlas cluster, and provide the Atlas URI through Render's private environment settings. Configure Atlas network access using the Render service's outbound IP addresses. Set `BETTER_AUTH_URL` to the deployed service URL and provide an OpenAI key only if enabling the hosted assistant.

## Project layout

- `apps/web/app` — Next.js pages and API routes
- `apps/web/features` — discovery, account data, ordering, and recommendation logic
- `apps/web/public` — app assets and dish images
