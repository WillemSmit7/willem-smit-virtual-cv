# Willem Smit — Virtual CV

A responsive virtual CV and developer portfolio for Willem Smit, a full-stack developer and BSc Information Technology student with professional fintech experience. The site presents professional experience, selected work, technical skills, education and contact details in an accessible single-page interface.

## Features

- Responsive single-page portfolio with a sticky, scroll-aware navigation
- Dark and light themes with locally persisted preference
- Typed portfolio content rendered with Angular's modern control flow
- Mobile navigation, keyboard focus styles and skip navigation
- Reduced-motion support and restrained viewport reveal transitions
- Project, experience, skill, education and contact sections
- Copy-email feedback, downloadable CV link and back-to-top control
- SEO, Open Graph and author metadata
- Automated tests and GitHub Pages deployment workflow

## Technology

- Angular 21 standalone components
- TypeScript with strict checking
- SCSS and custom responsive design tokens
- Angular signals for local UI state
- Vitest through Angular's unit-test builder
- GitHub Actions and GitHub Pages

No backend, database, hosted font, stock photograph or UI framework is required.

## Screenshots

### Desktop

![Willem Smit portfolio desktop view](public/screenshots/portfolio-desktop.png)

### Mobile

![Willem Smit portfolio mobile view](public/screenshots/portfolio-mobile.png)

## Local development

Requirements: Node.js 22 and npm 10 or newer.

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. The development server reloads when source files change.

## Tests

```bash
npm test -- --watch=false
```

The tests cover the application shell, typed navigation and project rendering, contact values and persisted theme behavior.

## Production build

For a standard root-hosted build:

```bash
npm run build
```

For this repository's GitHub Pages path:

```bash
npm run build:pages
```

Build output is written to `dist/willem-smit-virtual-cv/browser`.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy-pages.yml` runs tests, creates the Pages build, uploads the browser output and deploys it whenever `main` is pushed (or when manually dispatched). In the GitHub repository settings, set **Pages → Source** to **GitHub Actions**.

The deployment base path is defined once in the `build:pages` script in `package.json`:

```text
/willem-smit-virtual-cv/
```

Change that script if the repository name changes. The workflow calls the script rather than duplicating the path.

## Downloadable CV

Add the real CV PDF at:

```text
public/assets/Willem_Smit_CV.pdf
```

The site's download links already target `assets/Willem_Smit_CV.pdf`. No placeholder PDF is committed.

## Project structure

```text
src/app/
├── components/       # Standalone page sections and shared heading
├── data/             # Auditable portfolio content
├── models/           # Strongly typed content contracts
├── services/         # Persisted theme preference
├── app.html          # Accessible page composition
├── app.scss          # Root interaction styles
└── app.ts            # Reveal and back-to-top behavior
public/               # Static hosting assets
.github/workflows/    # GitHub Pages automation
```

## Accessibility

The site uses semantic landmarks and heading levels, descriptive links, a skip-to-content link, visible keyboard focus, accessible navigation state, status announcements for copied content and contrast-aware themes. Motion is non-blocking and disabled when `prefers-reduced-motion` is enabled.

## Author

**Willem Johannes Stefanus Smit**  
Full-Stack Developer · Tzaneen, Limpopo, South Africa

- [GitHub](https://github.com/DieWillemSmit)
- [LinkedIn](https://www.linkedin.com/in/willem-smit-475980361/)
