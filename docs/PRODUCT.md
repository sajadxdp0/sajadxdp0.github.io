# Portfolio

Static portfolio at <https://sajadxdp0.github.io/>.

Built with Astro, HTML, and CSS. Astro renders each page at build time. The site has no client-side JavaScript.

## Pages

- `src/pages/index.astro`: single-page home in the nexxel.dev style with hero, featured projects, blog, and elsewhere links.
- `src/pages/projects.astro`: complete project list with technology tags.
- `src/pages/blog.astro`: blog index.
- `src/pages/blog/neurosymbolic-ai-in-military-systems.astro`: seminar blog post on neurosymbolic AI in military systems.
- `src/pages/contact.astro`: email, GitHub, and X as elsewhere rows.
- `src/pages/404.astro`: no-index not-found page.

Project data lives in `src/data/projects.ts` (name, link, meta line, description, tags, extra links, and a `featured` flag for the home page), blog metadata in `src/data/posts.ts`, and contact/social links in `src/data/socials.ts`. Components in `src/components/` render the repeated blocks: `ProjectRows` (hover cards, with a `titleLevel` prop so project names are h3 on the home page and h2 on the projects page), `PostRows` (same idea for posts), `SectionHead`, `ElsewhereLinks`, and `ArrowUpRight`. `src/layouts/BaseLayout.astro` defines shared metadata, the `[h]`/`[b]`/`[p]`/`[c]` bracket navigation, the Cloud Drift backdrop, and the footer. The design uses a 56rem mono column, `*` section headers, an orange `#ff6b35` accent, and CSS-only fade animations. Still no client-side JavaScript.

## Wallpaper

The fixed Cloud Drift scene in `public/wallpapers/` comes from [Handsher/ascii-wallpapers](https://github.com/Handsher/ascii-wallpapers) under the MIT license. Responsive static AVIF/WebP frames avoid the CPU cost of animating a full-viewport SVG. There is no client-side picker or persisted selection.

## Run locally

Requires Node.js 22.23.4 or newer.

```bash
npm ci
npm run dev
```

## Update content

Edit project data in `src/data/projects.ts`, blog metadata in `src/data/posts.ts`, and contact links in `src/data/socials.ts`. Update page metadata in `src/pages/`. Update `public/sitemap.xml` when a published URL changes.

Keep project summaries short and specific. List only technologies that distinguish each project.

## Build and deploy

```bash
npm run build
npm run check
npm run preview
```

Astro writes the static site to `dist/`. `npm run check` validates metadata, internal links, sitemap coverage, CSS assets, and copied public files. GitHub Actions runs the check before deploying that directory to GitHub Pages when changes reach `main`.
