# Dorra Guesmi — Portfolio (React)

A React + Vite portfolio. A small 3D robot developer is the mascot: it types at its desk
in the hero (by day in light mode, at night in dark mode) and presents every project. Skills
and jobs have still lifes without it; cards animate on hover. `src/assets/renders/` holds the 3D renders made for this site:
`name.webp` is the still and `name.mp4` the loop that starts from it. Light/dark mode
and searchable projects; animation stops for visitors whose system asks for reduced motion.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Project structure

```
src/
  components/   Header, Footer, HeroScene, CodeLine, CodeWindow, SceneLoop, ProjectArt, ProgressBar, BackToTop, Layout
  hooks/        useTheme, useMotion, useScrollTracking
  data/         content.js — every skill, job, project, degree and
                certification lives here as plain data, not JSX
  pages/        Home.jsx, Projects.jsx, ProjectDetail.jsx
  index.css     the full stylesheet
```

To edit any content (add a project, fix a date, change a tag), edit
`src/data/content.js` — nothing else needs to change.

## Deploying to GitHub Pages

This repo already includes `.github/workflows/deploy.yml`, which builds and deploys
automatically on every push to `main`.

1. Push this project to a GitHub repo.
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Push to `main` (or run the workflow manually from the Actions tab).
4. Your site goes live at:
   - `https://yourusername.github.io/` — if the repo is named exactly
     `yourusername.github.io` (a user/org site), **or**
   - `https://yourusername.github.io/repo-name/` — for any other repo name
     (a project site).

**If you're using a project site** (the second case above), open `vite.config.js`
and change `base: '/'` to `base: '/repo-name/'` (matching your actual repo name)
before pushing — otherwise the built CSS/JS won't load.

### Why there's a `public/404.html`

GitHub Pages only serves static files. A direct link or page refresh on `/projects`
has no matching file, so Pages would normally show a 404. `public/404.html` redirects
that request back to `index.html` (preserving the intended path), and a small script
in `index.html` hands that path back to React Router. This is the standard
[spa-github-pages](https://github.com/rafgraph/spa-github-pages) trick — you don't
need to touch either file.

## Adding the real CV / project links

- The "Download CV" buttons point to `/assets/Dorra_Guesmi_CV.pdf` — drop the real
  PDF into `public/assets/` with that filename.

## Project pages (screenshots + demo)

Clicking a project card opens `/projects/<id>`. To fill a page:

- **Screenshots**: drop images into `src/assets/projects/<id>/`. They are sorted by
  filename, and the name becomes the caption (`01-home-page.png` -> "Home page").
- **Demo**: drop a `demo.mp4` (or `.webm`) into the same folder, or set
  `demoVideo: 'https://youtu.be/...'` on the project in `src/data/content.js`.
- **Text and links**: `details`, `features`, `liveUrl` and `codeUrl` in
  `src/data/content.js`.

Sections without media show a reminder in `npm run dev` and are hidden in the
deployed build.
