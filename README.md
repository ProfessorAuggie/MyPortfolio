# MyPortfolio

A static-first personal portfolio site with a modular structure.

## Architecture

The project is intentionally simple: plain HTML, CSS, and JavaScript organized by responsibility.

- `index.html`: main page shell and semantic sections.
- `css/style.css`: visual system (layout, typography, components, responsive rules).
- `data/data.js`: content model (`window.PORTFOLIO_DATA`) for stats, projects, and experience.
- `js/main.js`: rendering and behavior (data binding, reveal animation, dynamic year).
- `assets/images/`: static media assets.

### Runtime Data Flow

1. `index.html` loads styles from `css/style.css`.
2. `index.html` loads `data/data.js` first, which defines `window.PORTFOLIO_DATA`.
3. `js/main.js` reads `window.PORTFOLIO_DATA` and renders dynamic sections into target nodes.
4. CSS classes control final presentation and reveal transitions.

## Edit Workflow

Use this order to make updates safely.

1. Edit content in `data/data.js` for text, stats, projects, and timeline entries.
2. Edit layout/sections in `index.html` when structure changes are needed.
3. Edit visuals in `css/style.css` for spacing, colors, and responsive behavior.
4. Edit `js/main.js` only for behavior or rendering logic changes.
5. Run lint checks and build output before committing.

## Scripts

- `npm run lint`: runs JS lint, HTML lint, and formatting checks.
- `npm run format`: formats supported source files with Prettier.
- `npm run build`: copies static site files into `dist/`.
- `npm run clean`: removes `dist/`.

## Local Commands

```bash
npm install
npm run lint
npm run build
```

Then open `index.html` directly or serve the project with any static server.

## Static-First Principle

No bundler is required for normal editing or deployment.

- Source files are browser-ready.
- Build step is just a clean file copy to `dist/` for deploy convenience.
- Suitable for GitHub Pages, Netlify static deploys, and similar hosts.
