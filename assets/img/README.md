# Image assets — GG Lifespace

Replace SVG placeholders with optimized JPEG or WebP. Keep filenames the same and update `src` extensions in HTML if needed.

| File | Recommended size | Used on |
|------|------------------|---------|
| `hero-home.svg` | 1920×1080 | Home hero |
| `about-wide.svg` | 1680×720 | About full-bleed |
| `founder-portrait.svg` | 900×1200 | Founder page |
| `founder-teaser.svg` | 800×1067 | Home founder teaser |
| `service-*.svg` | 1200×900 | Services page (5 files) |
| `project-*-featured.svg` | 960×1200 | Home + Projects featured cards |
| `selected-01.svg` … `selected-03.svg` | 600×750 | Optional Selected Works thumbnails |
| `case-*` | see filenames | Project case study pages |

## Adding project 13+

1. Copy an `<article class="project-card">` block from [projects.html](../projects.html).
2. Set `data-category` to `residential`, `apartment`, or `restoration`.
3. For a full case study, duplicate a file under [projects/](../projects/) and link from the featured section.
