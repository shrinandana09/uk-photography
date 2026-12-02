# UK Photography

Official website for **UK Photography** — a South Indian traditional photography and videography studio based in Mangalore, Karnataka.

## Overview

This web application showcases UK Photography's traditional wedding coverage, sacred Vedic ceremony photography, highlight films, and event enquiry workflow while adhering strictly to original studio photographs and videos.

## Technologies Used

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **React Router DOM** (`react-router-dom`)
- **Framer Motion** (`framer-motion`)
- **Lucide React** (`lucide-react`)
- **Oxlint** (`oxlint`)

## Pages & Features

- **Home (`/`)** — Editorial hero, studio introduction, 11 South Indian ceremony categories, 8 service offerings, selected portfolio mosaic, and enquiry CTA.
- **About (`/about`)** — Studio identity, photography philosophy, cultural focus across South Indian ceremonies, services overview, and studio approach.
- **Services (`/services`)** — Still photography, videography & cinematic highlights, specialised coverage (drone & coordinated event coverage), and working process.
- **Portfolio (`/portfolio`)** — Category filter navigation (with hash support such as `/portfolio#wedding` / `/portfolio#weddings`), aspect-ratio-preserving masonry gallery across 56 original photographs, and an accessible keyboard-navigable Lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Films (`/films`)** — Curated showcase of verified wedding, engagement, and Brahmopadesha highlight films with user-initiated playback.
- **Testimonials (`/testimonials`)** — Client experiences structure prepared for verified, client-approved testimonials (displaying clearly labelled placeholders until reviews are approved).
- **Contact (`/contact`)** — Mangalore studio contact information, Google Maps search link, client-side validated event enquiry form, and direct WhatsApp enquiry formatting.

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Hostinger Deployment Notes

1. Run `npm run build` to generate the production bundle in `dist/`.
2. `public/.htaccess` is automatically copied to `dist/.htaccess` to handle Apache URL rewriting for React Router SPA routes (`/about`, `/services`, `/portfolio`, `/films`, `/testimonials`, `/contact`) on direct visits and browser refreshes while serving static assets normally.
3. Upload the contents of `dist/` (including `.htaccess`) to your Hostinger `public_html/` directory (or configure Git/CI deployment to serve `dist/`).
4. Once your production domain is active, update `SITE_URL` in `src/data/seoData.js`, the URLs in `public/sitemap.xml`, and the `Sitemap:` line in `public/robots.txt`, then rebuild before uploading.
