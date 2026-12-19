# Krish Jain portfolio

React + Vite site styled as a set of engineering drawing sheets.

- `npm install`, then `npm run dev` to work locally, `npm run build` to build.
- All copy, numbers, project links and certificate labels live in `src/content.js`.
  Add a project link by filling its `url` field.
- Photos and certificates are served from `public/media` as WebP. The resume
  download is `public/assets/Krish_Jain_Resume.pdf`.
- The hero animation is drawn live on a canvas from scroll position
  (`src/components/heroScene.js`) and switches colours with the theme.
- Motion respects `prefers-reduced-motion`.
