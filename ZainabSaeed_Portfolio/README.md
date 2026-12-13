# Zainab Saeed — Portfolio

Personal portfolio website built with **plain HTML, CSS and JavaScript** (no frameworks).
Created for Web Engineering Lab — Assignment 1.

**Student:** Zainab Saeed  
**Department:** Software Engineering  
**University:** UET Taxila

## Sections

Home · About Me · Education · Skills · Projects · Experience · Contact Me

## Features

- Dark, code-editor inspired design with a sticky tab-style navigation bar
- Smooth scrolling and automatic highlighting of the current section in the nav
- Responsive layout (mobile menu, stacked grids on small screens)
- Typing effect in the hero section
- Project filter buttons (All / Java / Python / C++)
- Contact form with validation — opens the visitor's email app with the message filled in
- Back-to-top button, keyboard-friendly focus styles, reduced-motion support

## Project structure

```
ZainabSaeed_Portfolio/
├── index.html    page structure and content
├── style.css     all styling
├── script.js     all interactivity
├── images/
│   ├── profile.jpg
│   ├── avatar.svg
│   └── *.png          (project previews)
├── README.md
└── .gitignore
```

## Run locally

No build step is needed.

1. Download or clone this repository.
2. Double-click `index.html` to open it in your browser.

Optional: in VS Code, install the **Live Server** extension, right-click `index.html`
and choose **Open with Live Server** — the page then reloads every time you save.

## Things to customise

| What | Where |
| --- | --- |
| GitHub link (placeholder `your-username`) | `index.html` — search for `your-username` (2 places) |
| Project preview images | Replace the PNGs in `images/` (same file names) |
| Profile picture | Replace `images/profile.jpg` (keep the same file name) |
| Colours | The `:root { ... }` block at the top of `style.css` |

## Publish with GitHub Pages (optional)

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/ (root)**, then click **Save**.
4. After a minute, the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Built with

HTML5 · CSS3 · JavaScript (ES6) · Google Fonts (Space Grotesk, Inter, JetBrains Mono)
