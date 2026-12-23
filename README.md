# Manjunath KB – React Portfolio

A personal portfolio built with **React 18 + Vite**.

## Features (cinematic design)
- Opening title sequence (3-2-1 countdown, letterbox bars) – plays once per visit, click to skip
- Camera-viewfinder hero: REC light, running timecode, focus box that follows the mouse, light leaks
- Film grain, vignette and a teal-and-orange colour grade across the whole site
- "Filmography" experience list that expands like credits
- Projects as movie posters on a film strip, each opening a 3-act case-study "trailer"
- "The kit" skills list, education score card, end-card contact form, end-credits footer
- Ctrl + K quick menu, scroll progress bar, focus-pull scroll animations, mobile menu
- Fully responsive and respects reduced-motion settings

## Run locally
```bash
npm install
npm run dev
```
Then open the link it prints (usually http://localhost:5173).

## Edit your content
Everything (profile, jobs, projects, skills, education) is in **`src/data.js`**.
Replace `public/Manjunath_KB_Resume.pdf` to update the resume download.
Replace `src/assets/manjunath.jpg` (same file name) to change your photo.

## Deploy for free
```bash
npm run build
```
This creates a `dist` folder. Then:
- **Netlify**: drag the `dist` folder onto https://app.netlify.com/drop
- **Vercel**: import the GitHub repo on https://vercel.com (it detects Vite automatically)
- **GitHub Pages**: upload the contents of `dist` to a repo named `<username>.github.io`

## Structure
```
src/data.js              all content
src/App.jsx              page layout, modals, toast
src/components/Cinema.jsx  all sections (intro, nav, hero, story, filmography, reel, kit, education, contact, credits)
src/components/Command.jsx   Ctrl+K quick menu
src/hooks.js             scroll reveal, active section, count-up, typing
src/icons.jsx            inline SVG icons
src/styles.css           all styles
```
