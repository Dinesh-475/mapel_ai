# Maple AI Studio

## Start the app

Run these commands from the project root:

```bash
npm install
npm start
```

Open [http://localhost:3005](http://localhost:3005). The root `server.js` serves the main dashboard and the feature pages.

## Project map

| Folder or file | Purpose |
| --- | --- |
| `index.html` | Main Maple dashboard and entry point to the learning modes |
| `src/features/dyslexia-aide/` | DyslexiaAide pages, page-specific logic, art, and shared sidebar |
| `src/features/sign-bridge/` | SignBridge learning pages, ASL camera recognition engine, and reference materials |
| `src/features/scribe/` | Standalone AI Scribe exam writing page, using the shared SignBridge camera engine |
| `adhd/` | FocusBuddy and ADHD learning pages; see its project specifications |
| `games/` | Game worlds and shared game systems used by Learning Games |
| `progress-dashboard/` | Exported progress and analytics app |
| `css/` and `js/` | Shared Maple styles and scripts |
| `shared/` | Reusable application services, including the API client |
| `assets/` | General Maple assets; DyslexiaAide art is under its own feature folder |
| `scripts/` | Build and local-reference checks |
| `data/` | Runtime data, including local chat history |
| `maple-ai-clean/` | Standalone curated copy of the app, kept separate from the root server |
| `buildaton/` | Separate ADAPT buildathon copy with its own project specifications |

## Main learning areas

The DyslexiAide experience lives in `src/features/dyslexia-aide/`. SignBridge lives in `src/features/sign-bridge/` and opens directly to its live camera page. AI Scribe has a separate page at `src/features/scribe/` and route `/features/scribe/`; its interface is separate while its camera recognition engine remains shared with SignBridge. SignBridge no longer has a launch button on the Maple dashboard; AI Scribe keeps its own launch link.

## DyslexiaAide routes

New code belongs in `features/dyslexia-aide/<feature>/index.html`. Existing bookmarks and incoming links still work through the root `.html` redirect pages.

| Feature | Canonical route | Page folder |
| --- | --- | --- |
| Home | `/features/dyslexia-aide/home/` | `features/dyslexia-aide/home/` |
| Reading Assistant | `/features/dyslexia-aide/reading-assistant/` | `features/dyslexia-aide/reading-assistant/` |
| Visual Story Mode | `/features/dyslexia-aide/visual-story/` | `features/dyslexia-aide/visual-story/` |
| Mind Mapping | `/features/dyslexia-aide/mind-mapping/` | `features/dyslexia-aide/mind-mapping/` |
| Phonics Learning | `/features/dyslexia-aide/phonics-learning/` | `features/dyslexia-aide/phonics-learning/` |
| Learning Games | `/features/dyslexia-aide/games/` | `features/dyslexia-aide/games/` |
| Audio Learning | `/features/dyslexia-aide/audio-learning/` | `features/dyslexia-aide/audio-learning/` |
| Text to Speech | `/features/dyslexia-aide/text-to-speech/` | `features/dyslexia-aide/text-to-speech/` |
| Writing Helper | `/features/dyslexia-aide/writing-helper/` | `features/dyslexia-aide/writing-helper/` |
| Settings | `/features/dyslexia-aide/settings/` | `features/dyslexia-aide/settings/` |

The shared sidebar lives in `features/dyslexia-aide/shared/`; page art lives in `features/dyslexia-aide/assets/`. Progress remains in `/progress-dashboard/`, and FocusBuddy remains in `/adhd/` because each has its own app bundle.

## Checks

`npm run build` checks JavaScript syntax and local links in the app pages. Feature-local readmes point to each page's script and entry file.
