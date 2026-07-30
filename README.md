# GG Lifespace — static website

Plain HTML, CSS, and vanilla JavaScript. No build step required.

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
cd gg-lifespace
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Before launch checklist

1. **Images** — Replace SVG placeholders in `assets/img/` (see [assets/img/README.md](assets/img/README.md)).
2. **Copy** — Search for `TODO` in HTML files and fill founder name, cities, bios, and credits.
3. **Contact** — Update WhatsApp number, email, Instagram URL, and studio address in `contact.html` and the footer on every page.
4. **Formspree** — Create a form at [formspree.io](https://formspree.io) and replace `YOUR_FORM_ID` in `contact.html` (`action="https://formspree.io/f/YOUR_FORM_ID"`).
5. **Domain** — Update `https://www.gglifespace.com` in `sitemap.xml`, `robots.txt`, and JSON-LD on `index.html` if your domain differs.

## Add a new project

1. Duplicate a case study under `projects/` or add a card on `projects.html`.
2. Set `data-category` to `residential`, `apartment`, or `restoration` for filtering.
3. For Selected Works only, use `project-card--name-only` when you have no photo yet.
4. Add the URL to `sitemap.xml`.

## Deploy

- **Netlify / Vercel** — Drag the project folder or connect a Git repo; publish directory is the repo root.
- **GitHub Pages** — Push to a repo and enable Pages from the default branch root.

Configure a custom `404.html` on Netlify for the designed not-found page.

## Structure

| Page | File |
|------|------|
| Home | `index.html` |
| About GG Lifespace | `about.html` |
| Founder | `founder.html` |
| Services | `services.html` |
| Projects | `projects.html` |
| Contact | `contact.html` |
| Case studies | `projects/*.html` |

Styles: `assets/css/base.css` (tokens), `assets/css/site.css` (components). Scripts: `assets/js/site.js`.
