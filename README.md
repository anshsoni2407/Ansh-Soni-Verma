# Ansh Soni Verma — Portfolio

React + Vite + Tailwind portfolio, styled as a code editor (file tabs, line numbers,
syntax-highlighted content). Content lives in one place: `src/data/resume.js`.

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Build for production

```bash
npm run build
npm run preview   # sanity-check the build locally
```

Output goes to `dist/`.

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist` (Vercel
   detects this automatically).
4. Deploy.

## Editing content

All resume content (name, stats, skills, experience, projects, education, contact)
lives in `src/data/resume.js` — edit that file only, no need to touch components.

Colors live in `src/theme.js`.

## Folder structure

```
src/
  main.jsx              # React entry point
  App.jsx                # assembles all sections
  theme.js                # color tokens
  index.css               # tailwind base
  data/
    resume.js             # all resume content — edit this
  components/
    TabBar.jsx             # top nav styled as editor tabs
    Hero.jsx
    Skills.jsx
    Experience.jsx
    Projects.jsx
    Education.jsx
    Contact.jsx
    ui/
      Section.jsx          # section wrapper w/ scroll anchor
      LineWrap.jsx          # line-numbered code row
      FileHeader.jsx         # file icon + name header
      TechPill.jsx            # tech stack badge
```
