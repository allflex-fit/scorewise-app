# ScoreWise — Your Financial Ally

A React credit-score monitoring app inspired by a fintech UI design, built as a mobile-first web app rendered inside a phone frame.

## Screens
- **Onboarding** — animated landing page with credit score illustration
- **Login** — phone, name, email form with biometric toggle and validation
- **Home** — animated credit score gauge (SVG), quick-action grid, Recharts area graph
- **Messages** — grouped message threads with status indicators
- **Profile** — user info, security toggles (Face ID / Fingerprint), credit summary stats

## Tech Stack
- **Vite + React 19** — fast dev server
- **React Router v7** — client-side navigation
- **Recharts** — credit score history area chart
- **Pure CSS** — custom mobile phone frame, no external UI library

## Run Locally

```bash
npm install
npm run dev
```

Open **http://localhost:5173** — the app renders inside a phone frame on desktop.

## Flow
```
Onboarding → Login (fill all fields) → Home → Messages / Profile
```

## Build
```bash
npm run build
npm run preview
```
