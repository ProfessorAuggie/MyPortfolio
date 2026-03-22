# Portfolio OS - Web-Based Operating System

An interactive developer portfolio that simulates a real operating system inside the browser.

## Live Demo

https://professorauggie.github.io/MyPortfolio/

## Concept

This project is not a traditional portfolio.

It is a web-based operating system where users can:

- Open apps
- Use a terminal
- Explore files
- Interact like a real OS

## Features

### Boot System

- Realistic OS startup animation

### Window Manager

- Draggable, closable windows
- Multi-app support

### Terminal

- Custom commands:
  - help, about, ls, cat, theme
  - ai status, ai provider, ai model, ai key
  - edit, write, openapp
- Simulates real CLI experience

### File System

- Virtual file structure
- Read and edit files using terminal + editor app

### File Explorer

- Visual file and section browsing

### Theme Engine

- Switch themes dynamically
- Includes matrix, cyberpunk, dark, and light modes

### Taskbar

- Open apps anytime
- OS-like navigation and system clock

### Session Persistence

- Remembers theme, open windows, window positions, editor file, and virtual files

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)
- Monaco Editor (CDN-loaded in Editor app)

## Installation

```bash
git clone https://github.com/ProfessorAuggie/MyPortfolio
cd MyPortfolio
npm install
npm run lint
```

Run locally:

- Open index.html directly in browser, or
- Use any static server

Optional production build:

```bash
npm run build
```

## Vercel Deployment

This repo is configured for Vercel with [vercel.json](vercel.json):

- buildCommand: npm run build
- outputDirectory: dist

If Vercel shows No Output Directory named public:

1. Open Project Settings -> Build & Output Settings.
2. Set Framework Preset to Other.
3. Set Build Command to npm run build.
4. Set Output Directory to dist.
5. Ensure Root Directory is the repository root (where vercel.json exists).
6. Save and Redeploy.

Verification command:

```bash
npm run build && ls dist
```

## Purpose

This project demonstrates:

- Advanced frontend implementation with browser APIs
- System design thinking in UI architecture
- Creative and interactive portfolio UX

## Contact

- Email: professorauggie@gmail.com
- LinkedIn: https://www.linkedin.com/in/professorauggie/
- GitHub: https://github.com/ProfessorAuggie

## If You Like This Project

Give it a star on GitHub.
