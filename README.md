# Chirag Reshi — Personal Portfolio

A production-ready, dark-minimalist developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Motion for React**, and **Lucide React**, configured for static deployment on **GitHub Pages**.

## Features
- **Hero & Automation Pipeline:** Refined entrance sequence (`≤ 1.5s`) with pointer-reactive `Code → Test → Validate → Release` diagram.
- **Custom Pointer Interactions:** Subtle `MotionValue`-driven cursor follower (disabled on touch and reduced-motion), magnetic CTA buttons, and radial spotlight cards.
- **Interactive Experience & Skills:** Expandable work timeline grouped by company (**Stryker**, **Quark Software Inc.**) and filterable skill categories with contextual descriptions.
- **Featured Projects:** Custom SVG previews, case-study dialogs with Escape-to-close and focus handling, and a configurable structure for future public projects.
- **GitHub Public API Integration:** Graceful loading, rate-limit handling, and offline fallback.
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-navigable quick jumps, links, and motion/music toggles.
- **Simulated Developer Console:** Predefined safe commands (`help`, `about`, `skills`, `projects`, `experience`, `contact`) inside the About section.
- **Optional Background Music Player:** Disabled cleanly until you supply a licensed instrumental track.
- **Accessibility & Reduced Motion:** Semantic HTML, skip-to-content link, keyboard navigation, and `MotionConfig reducedMotion="user"`.

## Local Setup

> Requires **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

### Useful Scripts
```bash
npm run lint      # Run ESLint
npm run test      # Run Vitest unit tests
npm run build     # Type-check and build production bundle to dist/
npm run preview   # Preview dist/ locally
```

## Updating Personal Content
All portfolio content lives in centralized data files:
- `src/data/profile.ts` — bio, links, education, achievements, certifications, feature flags
- `src/data/experience.ts` — companies, roles, dates, highlights, tags
- `src/data/skills.ts` — skill categories and descriptions
- `src/data/projects.ts` — featured projects (flip `published: true` when adding future work)

### Adding Your Résumé
1. Copy your PDF to `public/resume.pdf`.
2. In `src/data/profile.ts`, set `hasResume: true`.

### Adding Licensed Background Audio
1. Copy an original or licensed instrumental track to `public/audio/ambient.mp3`.
2. Document its license in `public/audio/README.md`.
3. In `src/data/profile.ts`, set `hasAudio: true`.

## Deploying to GitHub Pages
1. Create a GitHub repository named `chirag-reshi-portfolio` (or `ChiragReshi.github.io` for a root user site).
2. Push this project to the `main` branch.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Wait for the **Deploy Portfolio to GitHub Pages** workflow in the **Actions** tab to finish.
6. Visit:
   - Project site: `https://chiragreshi.github.io/chirag-reshi-portfolio/`
   - User site (`ChiragReshi.github.io`): set `VITE_BASE_PATH: /` in `.github/workflows/deploy.yml` and visit `https://chiragreshi.github.io/`.

## Verification Note
When Node.js is installed, run `npm install`, `npm run lint`, `npm run test`, and `npm run build` to generate `package-lock.json` and confirm the production bundle before pushing.
