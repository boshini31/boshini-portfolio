# Boshini TP Portfolio

## Run locally
Open `index.html` in a browser, or serve this folder with a local static server.

## Add a portrait
Place your portrait at `assets/photo.jpg`. The current cosmic hero uses an original CSS orbit illustration, so the portrait is optional.

## Add projects
Edit the `projects` array near the top of `script.js`. Each project accepts:
- `id`: unique slug
- `title`
- `category`: `ai`, `backend`, or `web`
- `categoryLabel`
- `icon`, `glow`, `description`
- `details`: array of contribution / feature strings
- `technologies`: array of tags
- `role`
- `github` and `demo`: URLs (leave empty until available)

The category filters and search update automatically. Project detail dialogs are generated from this data.

## Before publishing
Replace the placeholder GitHub and LinkedIn links in `index.html` with your real profile URLs. Add repository and demo URLs to project objects when ready. Confirm all career dates and metrics are accurate.
