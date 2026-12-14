# React Frontend (`client/`)

React + Vite single-page application featuring an 1860s San Francisco broadsheet interface, live Imperial Favour and Norton Dollar progression, Royal Treasury unlocks, Web Speech API narration, and WCAG 2.2 AA accessibility controls.

## Setup & Running

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Vite development server (connects to the backend on `http://localhost:5000`):
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Automated Tests

Run the Vitest & React Testing Library component/integration suite:
```bash
npm test
```

## Folder Structure (`src/`)

- `pages/` — Multi-view routes (`Home` in `App.jsx`, `How_to_play.jsx`, `About.jsx`, `Settings.jsx`)
- `components/` — Modular UI (`ChatHeader`, `StatsBar`, `TreasuryShop`, `NameBar`, `MessageList`, `ChatInput`, `OnboardingScroll`, `Navbar`, `Profile_pic`, `YouTubeEmbed`)
- `hooks/` — State and browser API hooks (`useCourtChat.js`, `useSettings.js`, `useSpeech.js`)
- `assets/` — Archival portraits and custom SVG seals
- `test/` — Vitest setup (`setup.js`)
