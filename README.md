# Rameshwar Naikwade

[Portfolio](https://shieild.github.io/rameshwar-portfolio/) · [Public résumé](https://shieild.github.io/rameshwar-portfolio/Rameshwar-Naikwade-Resume.pdf) · [Deployment history](https://github.com/shieild/rameshwar-portfolio/actions/workflows/pages.yml)

A static portfolio for my full-stack and AI projects, technical skills, education and activities. Built with React, Vite, Tailwind CSS and Lucide React. The site uses a locally hosted Inter font, WebP artwork and a theme preference stored in the browser. No backend or API key is needed.

## Develop locally

Use Node.js 24 and npm. Run the following commands from the repository root.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open the URL printed by Vite, including the `/rameshwar-portfolio/` path. If Chrome is installed, setting `BROWSER_CHANNEL=chrome` in your shell lets the asset generator and tests use it instead of Playwright's bundled browser.

## Update the portfolio

1. Edit [src/portfolio.js](src/portfolio.js) to change the profile, social links, availability, skills, projects or achievements. Include a project’s optional `source` or `demo` only when the link works publicly.
2. Put optimized images in `public/`. A project with `image: 'campus'` uses `public/campus.webp`. Update `index.html` if your title or search description changes.
3. Run the checks below and review the regenerated public PDF and social preview. Keep the original private résumé outside the repository. The contact button uses LinkedIn.
4. Commit the changes, including the refreshed assets, and push to `main`. GitHub Actions regenerates the assets, checks the site and publishes `dist/` to GitHub Pages.

```sh
npm run assets
npm run lint
npm run build
npm test
npm run preview
```

The Playwright suite covers five viewport widths, keyboard navigation, light and dark theme accessibility, sharing fallbacks, links and PDF downloads. Set `SITE_URL` to the deployed URL with a trailing slash to test the hosted site.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Page structure, skills, education and activities |
| `src/Header.jsx`, `src/Controls.jsx` | Navigation, theme and sharing |
| `src/Profile.jsx`, `src/Projects.jsx` | Profile, recruiter sidebar and project cards |
| `src/styles.css` | Theme tokens and responsive layouts |
| `scripts/assets.js` | Generates the one-page PDF and social card from public data |
| `.github/workflows/pages.yml` | Build checks and automatic deployment |

The hero illustration and project artwork are generated illustrations. The portrait is a personal photograph. If the repository moves, update the base path in `vite.config.js`, canonical and social URLs in `index.html`, the test URL in `playwright.config.js` and the links in this README.
