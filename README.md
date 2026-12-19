# Krish Jain portfolio

React + Vite portfolio with a cinematic, scroll-driven portrait hero.

- `npm install`, then `npm run dev` to work locally, `npm run build` to build.
- All copy, numbers, project links and certificate labels live in `src/content.js`.
  Add a project link by filling its `url` field.
- Photos and certificates are served from `public/media` as WebP. The resume
  download is `public/assets/Krish_Jain_Resume.pdf`.
- The hero is a GSAP timeline scrubbed by scroll (`src/components/Hero.jsx`);
  the cut-out portrait is `public/media/krish-cut.webp`.
- Motion respects `prefers-reduced-motion`.
