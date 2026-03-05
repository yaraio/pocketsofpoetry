# My Poems - Poetry Showcase Website

## Overview
A beautiful, whimsical poetry showcase website with paper-like pages, handwriting font integration, and a literary aesthetic. Poems are stored in PostgreSQL and displayed on textured paper-style cards with decorative flourishes.

## Architecture
- **Frontend**: React + TypeScript with Wouter routing, TanStack Query, Tailwind CSS, Framer Motion
- **Backend**: Express.js REST API
- **Database**: PostgreSQL via Drizzle ORM
- **Styling**: Custom paper textures, handwriting font support, warm parchment color palette

## Key Files
- `shared/schema.ts` - Poem data model (title, content, epigraph, collection, dateWritten, sortOrder)
- `server/routes.ts` - GET /api/poems, GET /api/poems/:id
- `server/seed.ts` - Sample poem seeding
- `server/storage.ts` - Database storage layer using Drizzle
- `client/src/pages/home.tsx` - Table of contents page with collections
- `client/src/pages/poem.tsx` - Individual poem display on paper-like page
- `client/src/components/paper-page.tsx` - Paper texture, flourish, and corner decorations
- `client/src/components/theme-toggle.tsx` - Light/dark mode toggle

## Custom Font Setup
Place your handwriting font files in `client/public/fonts/`:
- `handwriting.woff2` (preferred)
- `handwriting.woff` (fallback)
- `handwriting.ttf` (fallback)

The `@font-face` rule in `index.css` will automatically pick them up. Until your font is added, it falls back to "Architects Daughter" from Google Fonts.

## Design Tokens
- Warm cream/parchment background palette (hue 30-40)
- Libre Baskerville as the base serif font
- Playfair Display for display/heading serif
- Paper texture effect via CSS gradients
- Subtle paper shadow and edge effects
- Decorative SVG corner flourishes
- Dark mode with deep warm tones

## Database
- PostgreSQL with `poems` table
- Auto-seeded with 7 sample poems in 3 collections on first run
