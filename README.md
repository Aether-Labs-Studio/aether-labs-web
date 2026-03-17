<p align="center">
  <img src="assets/img/favicon.svg" width="88" alt="Aether Labs Studio mark">
</p>

<h1 align="center">Aether Labs Studio Web</h1>

<p align="center">
  Static website for <strong>aetherlabsstudio.com</strong><br>
  Built with HTML, CSS, and Vanilla JavaScript only.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5 Semantic">
  <img src="https://img.shields.io/badge/CSS3-Responsive-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3 Responsive">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JavaScript">
  <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <a href="https://aetherlabsstudio.com/">Live Site</a>
</p>

---

## Overview

This repository contains the public Aether Labs Studio website and product pages for:

- **The Hive**
- **MCP Sentinel**
- **Engram Nexus**

The site is intentionally built as a **zero-build static website** so it can:

- open directly from `index.html`
- work with relative paths under `file://`
- deploy cleanly to GitHub Pages
- remain easy to audit and maintain over time

## Stack

- **HTML5** for semantic structure
- **CSS3** for tokens, layout, and reusable components
- **Vanilla JavaScript** for navigation and canvas animations
- **GitHub Actions + GitHub Pages** for deployment

## Project Structure

```text
.
├── index.html
├── es/
│   ├── index.html
│   └── projects/
├── projects/
├── css/
│   ├── variables.css
│   ├── layout.css
│   └── components.css
├── js/
│   ├── nav.js
│   ├── app.js
│   └── animations.js
├── assets/
└── .github/workflows/deploy-pages.yml
```

## Architecture Principles

- **No frameworks**
- **No build step**
- **No external runtime dependencies**
- **Relative links everywhere**
- **Direct browser compatibility**

CSS is organized by responsibility:

- `/css/variables.css` — theme tokens
- `/css/layout.css` — layout systems
- `/css/components.css` — reusable UI pieces

JavaScript stays small and auditable:

- `/js/nav.js` — reusable global/local navigation
- `/js/app.js` — app bootstrap
- `/js/animations.js` — canvas-based motion systems

## Local Usage

No installation is required.

Open directly in your browser:

```text
.../aether-labs-web/index.html
```

## Deployment

The site is prepared for **GitHub Pages**.

Deployment is handled automatically on every push to `main` by:

- `/.github/workflows/deploy-pages.yml`

The workflow publishes only the public site files and adds `.nojekyll` to avoid Jekyll processing.

