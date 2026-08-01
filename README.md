# Foodya Karachi — Website

Animated single-page site built with React + Vite for Foodya Karachi
(event catering — Pakistani, BBQ, Chinese, continental).

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to any static host
(Netlify, Vercel, GitHub Pages, etc.).

## Where to edit

- `src/FoodyaKarachi.jsx` — the entire site (nav, hero, cuisines,
  gallery, menu/pricing, packages, reviews, footer). All copy, phone
  numbers, and section content live in the constants at the top of
  this file (`CUISINES`, `PACKAGES`, `MENU`, `PRICING_TIERS`,
  `GALLERY`, `REVIEWS`).

## Still placeholder — swap before launch

- **Phone / WhatsApp number**: currently `+92 334 3053031` (Foodya's
  public number) — confirm this is the right one to use for bookings.
- **Gallery tiles**: currently colored gradient placeholders. Replace
  each tile's `background` with a real event photo (`background:
  url(...) center/cover`).
- **Menu items and pricing**: sample data — replace with Foodya's
  actual dishes and confirmed per-head rates.
- **Reviews**: paraphrased from public Facebook/Shadiyana reviews —
  swap in reviews Foodya is happy to publish, ideally with permission.
