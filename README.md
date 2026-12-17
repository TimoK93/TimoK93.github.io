# Dr.-Ing. Timo Kaiser — Personal Academic & Research Website

Static GitHub Pages website ready for `https://timok93.github.io/`.

## Structure

- `index.html` — Page layout, bio, research agenda, open-source projects, experience timeline, and contact section.
- `styles.css` — Responsive styling with light/dark theme support.
- `thumbs.js` — Unified scientific SVG thumbnails for all 11 publications (adapts automatically to light/dark theme).
- `script.js` — Publications list (`PUBLICATIONS` array), interactive category filters, BibTeX drawer/copy, and the mitosis/uncertainty canvas schematic.
- `assets/portrait.jpg` — Portrait photo.
- `assets/cv.pdf` & `assets/cv_de.pdf` — English and German CV PDFs.
- `.nojekyll` — Tells GitHub Pages to serve files directly without running Jekyll.

## Preview Locally

```bash
cd website
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy to GitHub Pages (`https://timok93.github.io/`)

1. **Create a public repository on GitHub** named exactly **`TimoK93.github.io`** (under your GitHub account `TimoK93`). Do **not** initialize it with a README or license.
2. **Initialize and push from this `website/` directory**:
   ```bash
   cd /home/kaiser/nobackup/bewerbung/website
   git init -b main
   git add .
   git commit -m "Initial personal research webpage"
   git remote add origin git@github.com:TimoK93/TimoK93.github.io.git
   # (or HTTPS: https://github.com/TimoK93/TimoK93.github.io.git)
   git push -u origin main
   ```
3. **Verify GitHub Pages settings** (usually automatic for `<username>.github.io`):
   - Go to **Settings → Pages** in the `TimoK93.github.io` repository.
   - Under **Build and deployment**, ensure **Source** is set to **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**.
   - Within 1–2 minutes, the site will be live at **`https://timok93.github.io/`**.

## Updating Later

- **Update CVs**: Always compile and copy the **online (privacy-sanitized)** CV variants (`../tex/cv_us_online.pdf` → `website/assets/cv.pdf` and `../tex/cv_de_online.pdf` → `website/assets/cv_de.pdf`) — never copy the official CVs containing street address, phone number, or date of birth. Then commit & push.
- **Add a new paper**: Add an entry at the top of the `PUBLICATIONS` array in `script.js`, update the counts in `index.html`, and push.
