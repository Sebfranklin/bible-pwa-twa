# Bible PWA / TWA

A fully offline-capable Bible Progressive Web App with downloadable public-domain versions, highlights, notes, bookmarks, chapter comparison, Text-to-Speech, and an auto-built Android TWA APK via GitHub Actions.

## Features

- **Offline-first PWA** — Works without internet after initial download
- **Multiple translations** — KJV, WEB, ASV (public domain)
- **Downloadable versions** — Choose which translations to store locally
- **Action panel** — Highlight, notes, bookmarks, share verse, compare translations, TTS
- **Text-to-Speech** — Listen to any chapter or verse
- **Mobile-first design** — Orange/yellow theme, responsive layout
- **Android TWA APK** — Auto-built via GitHub Actions, downloadable from here.now

## Tech Stack

- Vite + React + TypeScript
- PWA (Service Worker + Web App Manifest)
- IndexedDB (Dexie.js) for highlights, notes, bookmarks, and cached Bible data
- GitHub Actions for TWA APK CI/CD
- here.now for deployment

## Development

```bash
pnpm install
pnpm dev        # Start dev server
pnpm build      # Production build
pnpm preview    # Preview production build
pnpm lint       # Run ESLint
```

## Project Structure

```
src/
  components/    # React components
  data/          # Bible JSON data imports
  db/            # IndexedDB schema (Dexie)
  hooks/         # Custom React hooks
  store/         # Global state (Zustand)
  styles/        # Global CSS / theme
  utils/         # Helpers
  App.tsx        # Root component
  main.tsx       # Entry point
public/
  manifest.json  # PWA manifest
  sw.ts          # Service worker
```

## License

MIT