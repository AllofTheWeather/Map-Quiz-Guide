---
name: Tourism Map Quiz Guide App
overview: Build a mobile-first React TypeScript tourism web app with three sections (Map, Quiz, Guide), styled-components theming (light/dark), and deployment to Render. All content is static—no backend, auth, or database.
todos: []
isProject: false
---

# Tourism Map Quiz Guide Web App

## Tech Stack


| Layer      | Choice                  | Rationale                                  |
| ---------- | ----------------------- | ------------------------------------------ |
| Framework  | React 18 + TypeScript   | Per job spec                               |
| Styling    | styled-components       | Per job spec; enables light/dark theme     |
| Map        | Leaflet + react-leaflet | Free, no API key; lighter than Google Maps |
| Build      | Vite                    | Fast dev/build, ideal for static apps      |
| Deployment | Render (Static Site)    | Per job spec                               |


---

## Project Structure

```
src/
├── components/
│   ├── Layout/           # Header, nav, footer
│   ├── Map/              # MapSection, LocationMarker, MarkerPopup
│   ├── Quiz/             # QuizSection, QuestionCard, ScorePage
│   └── Guide/            # GuideSection, GuideContent
├── data/
│   ├── locations.ts      # 10 predefined locations
│   ├── quizQuestions.ts  # ~10 MCQ questions
│   └── guideContent.ts   # Guide text + image refs
├── theme/
│   └── theme.ts          # Light/dark theme tokens
├── App.tsx
└── main.tsx
```

---

## Section 1: Map

- **Library**: `react-leaflet` + `leaflet` (with `@types/leaflet`)
- **Data**: `locations.ts` exports array of 10 objects: `{ id, lat, lng, title, image, description, funFact }`
- **Behavior**:
  - Single map view with 10 markers
  - Click marker → popup with title, image, description, fun fact
  - No geolocation; map centered on region of interest
- **Mobile**: Full-width map; popup scrollable on small screens

---

## Section 2: Quiz

- **Data**: `quizQuestions.ts` exports array of ~10 objects: `{ id, question, options: string[], correctIndex: number }`
- **Flow**: One question at a time → Next → … → Final score page (e.g., "7/10")
- **State**: Local React state only; no persistence
- **UI**: Clean card layout; highlight correct/incorrect on submit; score page with optional "Retry" button

---

## Section 3: Guide

- **Data**: `guideContent.ts` exports structured content (sections with headings, paragraphs, image paths)
- **Rendering**: Semantic HTML (`h2`, `h3`, `p`, `img`) with styled-components
- **Images**: Stored in `public/guide/` and referenced by path

---

## Theming (Light/Dark)

- **Theme provider**: `styled-components` `ThemeProvider` with `theme` object
- **Tokens**: `colors.background`, `colors.text`, `colors.primary`, etc.
- **Toggle**: Header button to switch theme; persist in `localStorage` for return visits

---

## Navigation

- Simple tab/nav bar: **Map** | **Quiz** | **Guide**
- Mobile: Bottom nav or collapsible top nav
- No routing library needed if single-page with section visibility toggling; or use `react-router-dom` for clean URLs (`/map`, `/quiz`, `/guide`)

---

## PWA (Optional)

- `vite-plugin-pwa` with Workbox
- `manifest.json` for installable shortcut
- Minimal service worker for offline caching of static assets

---

## Deployment (Render)

1. Build: `npm run build` → `dist/`
2. Render: New **Static Site**; connect repo or upload `dist/`
3. Build command: `npm run build`
4. Publish directory: `dist`
5. No env vars required for basic setup

---

## Key Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "styled-components": "^6.x",
  "react-leaflet": "^4.x",
  "leaflet": "^1.9.x",
  "react-router-dom": "^6.x"
}
```

---

## Data Placeholders

Since this is a generic tourism app, locations, quiz questions, and guide content will use placeholder data (e.g., "Location 1", "Question 1", sample guide text). You can replace these with real tourism content for your target destination.

---

## Mermaid: App Architecture

```mermaid
flowchart TB
    subgraph App [App]
        Nav[Navigation]
        MapSec[Map Section]
        QuizSec[Quiz Section]
        GuideSec[Guide Section]
    end
    
    subgraph Data [Static Data]
        Locations[locations.ts]
        Quiz[quizQuestions.ts]
        Guide[guideContent.ts]
    end
    
    subgraph Theme [Theme]
        ThemeProvider[ThemeProvider]
        Light[Light Theme]
        Dark[Dark Theme]
    end
    
    Nav --> MapSec
    Nav --> QuizSec
    Nav --> GuideSec
    ThemeProvider --> App
    MapSec --> Locations
    QuizSec --> Quiz
    GuideSec --> Guide
```



