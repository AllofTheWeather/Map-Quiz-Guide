# Tourism Map Quiz Guide

A lightweight, mobile-first tourism web app with an interactive map, quiz, and guide sections. Designed to be accessed via QR code on mobile devices.

## Features

- **Map Section**: Interactive Leaflet map with 10 predefined location markers. Each marker shows title, image, description, and a fun fact.
- **Quiz Section**: 10 multiple-choice questions with a final score page and retry option.
- **Guide Section**: Text-based mini guide with headings and images.
- **Light/Dark Theme**: Toggle between themes; preference saved in localStorage.
- **PWA Support**: Installable as a shortcut on mobile devices.

## Tech Stack

- React 18+ with TypeScript
- Vite
- styled-components (light/dark theming)
- react-leaflet (map)
- react-router-dom (routing)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

Output is in the `dist/` directory.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for Render deployment instructions.

## Project Structure

```
src/
├── components/
│   ├── Layout/     # Header, Navigation, Footer
│   ├── Map/        # MapSection, LocationMarker, MarkerPopup
│   ├── Quiz/       # QuizSection, QuestionCard, ScorePage
│   └── Guide/      # GuideSection, GuideContent
├── data/           # Static content (locations, quiz, guide)
├── theme/          # Light/dark theme tokens
├── App.tsx
└── main.tsx
```

## Customization

- **Locations**: Edit `src/data/locations.ts` and add images to `public/locations/`
- **Quiz**: Edit `src/data/quizQuestions.ts`
- **Guide**: Edit `src/data/guideContent.ts` and add images to `public/guide/`
