# Objective
Add two new pages — About the Author and Long Form Writing (stories/essays) — plus a page-turning animation for long form content. Keep the existing minimal, literary aesthetic intact.

# Tasks

### T001: Schema & Backend for Writings
- **Blocked By**: []
- **Details**:
  - Add a `writings` table to `shared/schema.ts` with fields: id, title, content, type ("story" | "essay"), epigraph, dateWritten, sortOrder
  - Add insert schema, insert type, and select type
  - Add storage methods in `server/storage.ts`: `getWritings()`, `getWriting(id)`
  - Add API routes in `server/routes.ts`: `GET /api/writings`, `GET /api/writings/:id`
  - Push database schema with `npm run db:push`
  - Files: `shared/schema.ts`, `server/storage.ts`, `server/routes.ts`
  - Acceptance: API endpoints return data, schema is in the database

### T002: Seed Sample Writings
- **Blocked By**: [T001]
- **Details**:
  - Add 2-3 sample long-form pieces (a short story and an essay) to `server/seed.ts`
  - These are placeholders the user can replace, same as poems
  - Files: `server/seed.ts`
  - Acceptance: Writings are seeded into the database on startup

### T003: About Page
- **Blocked By**: []
- **Details**:
  - Create `client/src/pages/about.tsx`
  - Same paper-textured layout as poem pages (reuse PaperPage, FloralCorner, Flourish)
  - Corner title linking home, theme toggle in top-right
  - Author name in handwriting font, bio text in serif
  - Content lives directly in the component (no database needed)
  - Placeholder bio text the user can easily edit
  - Add route `/about` in `App.tsx`
  - Files: `client/src/pages/about.tsx`, `client/src/App.tsx`
  - Acceptance: `/about` renders a beautiful about page matching the existing aesthetic

### T004: Writing List Page
- **Blocked By**: [T001]
- **Details**:
  - Create `client/src/pages/writing-list.tsx`
  - Table-of-contents layout mirroring the home page style, but for stories/essays
  - Group entries by type (stories vs essays)
  - Corner title, theme toggle
  - Add route `/writing` in `App.tsx`
  - Files: `client/src/pages/writing-list.tsx`, `client/src/App.tsx`
  - Acceptance: `/writing` lists all writings in the same aesthetic as the home page

### T005: Page-Turn Book Reader Component
- **Blocked By**: []
- **Details**:
  - Create `client/src/components/book-reader.tsx`
  - Split long-form content into pages that fit the viewport
  - CSS page-curl effect on bottom-left and bottom-right corners on hover (using CSS transforms, gradients, and shadows to simulate a curling page corner)
  - Page-turning animation using Framer Motion: clicking or hovering the corner triggers a 3D flip/turn transition to the next or previous page
  - Page number display at the bottom center
  - Paper texture on each page (reuse existing paper-texture CSS)
  - Files: `client/src/components/book-reader.tsx`, `client/src/index.css` (for page-curl CSS)
  - Acceptance: Content is paginated and turning pages feels like flipping through a physical book

### T006: Individual Writing Page with Book Reader
- **Blocked By**: [T001, T005]
- **Details**:
  - Create `client/src/pages/writing.tsx`
  - Fetches writing by ID from API
  - Uses the book reader component to display the content with page turning
  - Corner title, theme toggle, prev/next navigation
  - Add route `/writing/:id` in `App.tsx`
  - Files: `client/src/pages/writing.tsx`, `client/src/App.tsx`
  - Acceptance: Individual writings render in the page-turning book reader

### T007: Navigation Links on Home Page
- **Blocked By**: [T003, T004]
- **Details**:
  - Add subtle navigation links on the home page below the footer flourish or near the title
  - Links to "about" and "writing" pages
  - Small, understated serif text — keeping the minimal feel
  - Files: `client/src/pages/home.tsx`
  - Acceptance: Home page has links to both new sections without feeling cluttered
