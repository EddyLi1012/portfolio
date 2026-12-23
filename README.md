# Eddy Li — Portfolio

A static, responsive portfolio for GitHub Pages. No build step, API key, or backend required. The updated homepage uses a separate blue and white gallery-style design. Project links use explicit index.html paths for both local file browsing and GitHub Pages.

## Preview locally

Open a terminal in this folder (the folder that contains `index.html`).

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ in Chrome, Safari or Firefox. HTTP on localhost is needed for the planner service worker; double-clicking the HTML file is not equivalent to a hosted site.

## Deploy to GitHub Pages

1. Create a GitHub repository, e.g. `portfolio`. Review all files before making the repository public.
2. Upload or commit the **contents of this folder** to the root of the repository. Keep `.nojekyll` and all subdirectories.
3. In the repository, choose **Settings → Pages**, select deploy from a branch, then choose `main` and `/ (root)`. Save.
4. Once GitHub confirms deployment, open the Pages URL shown in Settings. For a project repository the URL typically has the form `https://YOUR-USERNAME.github.io/portfolio/`. Copy the verified URL into your CV.
5. Test the four projects, return links and CV downloads from that URL.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Project paths

- `projects/write-harder/` — original Write Harder interactive documentation and simulation.
- `projects/barcelona/` — original FC Barcelona Archive.
- `projects/fabrication/` — original Intro to Fabrication portfolio.
- `projects/new-me/` — original daily planner / 10 PRINT application.
- `cv/` — editable Chinese Word CV plus matching PDF copy.

## Media and browser behavior

- Original embedded JPEG, PNG and WebP media were decoded byte-for-byte and moved into each project's `media/` directory. Identical media are deduplicated within each project. Inline SVG drawings remain in the source. This makes HTML substantially smaller without changing the actual project imagery.
- All project code and source design are retained apart from asset URL rewrites, the return-to-portfolio link, and the New Me integration described below.
- The fabrication page requests Google Fonts online. If blocked, system font fallbacks apply.
- The supplied original short film, This Weekend, The New Me (4:15), is included as a browser-compatible H.264/AAC MP4 at `projects/new-me/media/film.mp4`. The web copy is encoded at 720p to reduce download size; the original 1080p file is unchanged. It loads directly in the project page and can also be reached through the homepage film links. The local file picker remains available for alternate footage.
- Added missing original dependencies for The New Me: manifest, new matching app icons and a scoped service worker for notification delivery and clicks. Notifications depend on HTTPS or localhost, user permission, browser/OS support and the planner page remaining open. The service worker does not schedule reminders after the page closes. Tasks remain stored in the browser's local storage, not on a server.
- Project photos and archive images are supplied by the original project files. The New Me planner cover is an editorial preview graphic, not a screenshot; the film still is taken from the supplied original film. Review the right to publish any third-party photos, graphics, marks, fonts, or footage before going live.
- IMPORTANT: The supplied CV contains your personal phone and email. The site includes the original CV unchanged in both formats, and a contact email link. Remove or replace those details before publishing publicly if you do not want them exposed; GitHub Pages is intended for public web access in typical configurations.

## Validation

The package was checked for relative HTML/CSS/JavaScript asset references, syntax of inline scripts, missing files, image integrity, and local HTTP responses. Full interactive rendering could not be completed in this execution environment because the installed Chromium runner was missing its binary. Please use the local preview steps above to verify original interactions, notifications and layout visually before publishing.
