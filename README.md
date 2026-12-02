# Kalal Sindhuja — Portfolio

A redesigned, responsive React portfolio using JSX and plain CSS. The visual direction takes cues from the supplied reference portfolio: fixed navigation, photographic hero, alternating section backgrounds and distinct project cards. It uses a stronger cobalt accent, clearer hierarchy and a skills explorer so visitors can inspect each technical area separately.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build for production
```bash
npm run build
npm run preview
```

## Project structure
- `src/components/` — one JSX component per page section, plus shared header, icon and section heading components.
- `src/data/profile.js` — profile, skills, work history, projects, education and awards.
- `src/styles.css` — all responsive styling and visual tokens.

## Content accuracy
Content is based on the supplied resume. Backend experience is represented as REST API integration. No claim is made that the user independently developed backend services or completed an end-to-end React-to-Angular migration.

## Notes
- The repository intentionally does not include a résumé file. Add a résumé link only if you later choose to host one separately.
- React 18 + Vite 5, with a deliberately small dependency list.
- No TypeScript, Tailwind, SCSS, icon package or UI framework.
- Google Fonts and the hero photo are loaded remotely; local system-font fallbacks are included.
