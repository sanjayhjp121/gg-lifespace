# GG Lifespace — static website

Plain HTML, CSS, and vanilla JavaScript. No framework, no build step.

## Local preview

```bash
cd gg-lifespace
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Design system

Everything is driven by custom properties in [assets/css/base.css](assets/css/base.css), so the whole site
re-skins from one block.

- Palette: `--bone` page, `--paper` raised, `--ink` text, `--ink-soft` secondary, `--clay` accent, `--stone`,
  `--line` hairlines
- Type: Cormorant Garamond for display, Inter for body, IBM Plex Mono for placards, numerals, and labels
- Layout: a fixed vertical rail on the left above 1100px, a 12-column grid with deliberate offsets, and
  hairlines instead of cards or shadows

Layout helpers: `.grid12` with `.g-s{1..12}` for width and `.g-o{2..9}` for the starting column. The span
class sets only `grid-column-end`, so span and offset can be combined in any order.

## Interaction

All of it lives in [assets/js/site.js](assets/js/site.js) and degrades gracefully:

- Fixed rail navigation on desktop; top bar plus a full-screen panel with a focus trap below 1100px
- A cursor-following image preview on the project index rows, disabled for touch and reduced-motion, where
  mobile shows inline thumbnails instead
- Scroll reveals via `IntersectionObserver`. An inline script adds a `js` class to `<html>`, and the reveal
  styles are scoped to `.js`, so content stays visible if JavaScript never runs
- Category filtering on Selected Works, a keyboard-navigable lightbox, and the contact form

## Before launch

1. **Images** — Replace JPEGs in `assets/img/` (see [assets/img/README.md](assets/img/README.md)).
2. **Copy & contact** — Confirm phone (+91 98765 43210), studio address, and credentials; swap in real project names where you used placeholders.
3. **Formspree** — Create a form at [formspree.io](https://formspree.io) and replace `YOUR_FORM_ID` in
   [contact.html](contact.html).
4. **Domain** — Update `https://www.gglifespace.com` in [sitemap.xml](sitemap.xml), [robots.txt](robots.txt),
   and the JSON-LD block in [index.html](index.html).

## Structure

| Page | File |
|------|------|
| Home | `index.html` |
| About GG Lifespace | `about.html` |
| Founder | `founder.html` |
| Services | `services.html` |
| Projects | `projects.html` |
| Contact | `contact.html` |
| Case studies | `projects/villa-project.html`, `projects/apartment-project.html`, `projects/restoration-project.html` |
| Not found | `404.html` |

The rail and footer markup is repeated per page rather than injected by JavaScript, so every page works
standalone. The active navigation item comes from `<body data-page="…">`.

## Deploy

- **Netlify / Vercel** — Drag the folder in, or connect a repository with the publish directory set to the root.
- **GitHub Pages** — Push and enable Pages from the default branch root.
