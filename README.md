# ResumeForge Live CV Builder

A split-screen, ATS-friendly CV builder built for interns and early-career job seekers using Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- **Synchronized Split-Screen Workspace:** Structured accordion form editor on the left and live-scaled A4 resume preview (`210mm × 297mm`) on the right. Both views use the same React resume state.
- **ATS-Friendly Semantic Output:** Clean single-column DOM structure (`<h1>`, `<h2>`, `<ul>`, `<li>`) with selectable text and zero canvas/image rendering.
- **Zero-Dependency PDF Export:** Uses `window.print()` with a dedicated `@media print` stylesheet (`Ctrl/Cmd + P`).
- **Client-Side Persistence & Portability:** Debounced `localStorage` autosave (`resumeforge:v1`) plus JSON export (`Ctrl/Cmd + S`) and validated JSON import.
- **Theme Accent Swatches:** 6 accessible accent palettes driven by CSS custom properties (`--accent`).
- **Live Completeness Scoring:** Weighted 0–100% readiness badge and per-section status dots.
- **Responsive Mobile Workspace:** Switches cleanly to Edit / Preview tabs under `768px`.


## Module 2 — Core Logic & Data

- Dynamic Education, Skills and Projects builders with add, edit, duplicate, delete and reorder controls.
- Skills are managed as editable groups and individual skill chips.
- The form editor and A4 preview are synchronized through one shared `ResumeContext` + `useReducer` state.
- Preview text can also be edited directly: click/tap editable text in the A4 preview, make a change, then leave the field to sync it back to the editor and autosave it.
- One-click **Load Sample** action fills the resume with sample data.
- Browser `localStorage` automatically saves changes after a short debounce and restores them on the next visit.
- The sample data is fictional and can be replaced with your own details.

## Run Instructions

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Architecture Notes

- **State Management:** Single normalized `ResumeState` (`version: 1`) managed via React Context + `useReducer` in `src/context/ResumeContext.tsx`.
- **Schema Validation:** `src/lib/schema.ts` validates and normalizes imported/persisted JSON before hydration so malformed files never corrupt active state.
- **Print Isolation:** `#resume-print-root` is isolated via `@media print` rules in `src/app/globals.css`, resetting scale transforms and hiding all editor chrome.
