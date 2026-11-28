# Personal Portfolio

Responsive personal portfolio built for **CIT 240: Open Source Programming** (Final Capstone, Option 1: Vanilla Web Stack). It uses only HTML5, CSS3 and vanilla JavaScript, with no frameworks or build step, and is hosted on GitHub Pages.

**Live site:** `https://<username>.github.io/` (replace with your URL)

## Features

- Semantic HTML5 structure: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`
- Mobile-first responsive layout using CSS Flexbox and Grid with media queries at 640px and 900px
- Mobile navigation menu with keyboard support (Escape closes, focus returns to the button)
- Smooth scrolling with active section highlighting
- Light and dark theme toggle, saved in `localStorage` and aware of the system preference
- Project filter by technology (PHP, Python, JavaScript)
- Scroll reveal animations using `IntersectionObserver`, disabled for `prefers-reduced-motion`
- Accessibility basics: skip link, visible focus states, ARIA labels, alt text, sufficient contrast

## Project structure

```
portfolio/
├── index.html      # Page markup and section anchors
├── style.css       # Design tokens, layout, components, media queries
├── script.js       # Menu, smooth scroll, theme toggle, filter, reveal
├── README.md
└── assets/         # Profile photo and project screenshots
    ├── profile.svg
    ├── project1.svg
    ├── project2.svg
    ├── project3.svg
    └── project4.svg
```

## Run locally

No install is needed. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customize before submitting

1. In `index.html`, replace the name, bio, email, and every `your-username` link with your own GitHub and LinkedIn URLs.
2. Replace the placeholder projects with your real work. Keep at least three cards, each with a title, screenshot, description, tech tags, a source link and a live demo link.
3. Replace the files in `assets/` with a real photo and screenshots. If you use `.jpg` or `.png`, update the `src` attributes in `index.html`.
4. Update the page `<title>` and meta description.

## Deploy to GitHub Pages

1. Initialize the repository and make the first commit:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio build"
   ```
2. Create a **public** repository on GitHub named `<username>.github.io` (user site) or `portfolio` (project site).
3. Connect and push:
   ```bash
   git remote add origin <repo-url>
   git branch -M main
   git push -u origin main
   ```
4. In the repository go to **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, choose branch `main` and folder `/ (root)`, then click **Save**.
5. Wait one to two minutes, then open the published URL and check that images, styles and scripts all load.

For a project site (`portfolio` repository) the URL is `https://<username>.github.io/portfolio/`. All asset paths in this project are relative, so they work in both cases.

## Suggested commit history

Commit in small steps, for example:

```
feat: add semantic HTML structure
style: add design tokens and base layout
style: add responsive breakpoints
feat: add mobile menu and smooth scrolling
feat: add theme toggle and project filter
docs: write README and deployment steps
fix: correct broken project links
```

## Browser support

Current versions of Chrome, Firefox, Safari and Edge.

## License

MIT. Add a `LICENSE` file if you want to publish it under this license.