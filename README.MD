# CivicSense — AI-powered civic issue intelligence

CivicSense is an AI-powered, social media-inspired platform where citizens can view, report, like, and comment on civic and environmental issues using photos and location data. It uses AI image analysis, maps, heatmaps, and analytics to visualize local problems, promote public awareness, and support transparent, data-driven civic management.

## Run locally

Requirements: Node.js 20 or newer and npm.

```sh
npm install
npm run dev
```

Open the Vite URL printed in the terminal (usually `http://localhost:5173`). The API runs on `http://localhost:4000`. To run the production build:

```sh
npm run build
npm start
```

## Included

- Responsive civic dashboard with community snapshot cards and issue feed.
- Trending and critical rankings use different scores; trending weights engagement while critical sorts by severity.
- Search by issue text, category, and area, category filter, location selector, map overview, and weekly summary.
- Photo report form with browser GPS capture, optional description, server-side category/severity suggestion, and locally persisted posts.
- Express API: `GET /api/health`, `GET /api/issues`, `POST /api/analyze`, `POST /api/issues`, and `POST /api/issues/:id/like`.

## Demo scope and production next steps

The supplied blueprint calls for a vision model, MongoDB, JWT accounts, cloud image storage, a real map/heatmap, comments, moderation, and weekly analytics. This starter keeps setup lightweight: it uses seeded demo reports, a JSON file for new reports, local uploads, and a **keyword-only server-side classifier**. It does not actually inspect image pixels, verify reports, measure AQI, authenticate users, or deliver reports to municipal systems. The demo UI labels this limitation. For production, replace the classifier in `server/index.js` with a backend-controlled vision provider; add MongoDB/GeoJSON indexes, authentication and moderation; move images to object storage; connect an approved map and air-quality data source; and compute analytics from verified data. Image analysis must not be presented as an AQI measurement.

## Project layout

```text
src/                 React dashboard and styles
server/index.js      Express API and demo analysis
server/issues.json   Created automatically after first report
uploads/             Created automatically for submitted photos
```
vite.config.js