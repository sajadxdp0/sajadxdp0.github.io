# Sajad · Portfolio

Personal portfolio at <https://sajadxdp0.github.io/>. Built with Astro and deployed to GitHub Pages.

## Site

- `src/pages/index.astro`: introduction, areas of work, latest writing, and GitHub activity
- `src/pages/projects.astro`: full project list at `/projects.html`
- `src/pages/blog.astro`: blog index at `/blog.html`
- `src/pages/blog/neurosymbolic-ai-in-military-systems.astro`: seminar blog post on neurosymbolic AI in military systems
- `src/pages/contact.astro`: icon-only links for email, GitHub, and X
- `src/pages/404.astro`: not-found page

Project data lives in `src/data/projects.ts`, blog post metadata in `src/data/posts.ts`, and contact/social links in `src/data/socials.ts`. Shared building blocks live in `src/components/`. The portfolio uses a narrow, portrait-led layout with a light paper background and an optional dark theme. JavaScript remembers the selected theme.

The activity calendar uses public GitHub contribution data at build time. The daily Pages workflow refreshes it. If GitHub is unavailable, the site builds without the calendar.

## Contact

- Email: <mailto:abdullasajad01@gmail.com>
- GitHub: <https://github.com/sajadxdp0>
- X: <https://x.com/sajadxdp>

## Claude Code backdrop plugin

`claude-mods/night-sky/` is a Claude Code mod that sets a named `night-sky` backdrop at session start and draws it at the `Backdrop` render site.

The mod requires Claude Code 2.1.323 or later and renders in Claude Code Desktop or mobile. The terminal does not render backdrops. This mod does not control the public website.

To install it for this repository:

```bash
claude plugin marketplace add ./
claude plugin install night-sky@sajad-portfolio --scope local
```

Validate the plugin with:

```bash
claude plugin validate ./claude-mods/night-sky
```

## Fonts

The site self-hosts Geist through Fontsource. Its OFL license is deployed at `/assets/fonts/Geist-OFL.txt`.

## Run and build the site

Requires Node.js 22.23.4 or newer.

```bash
npm ci
npm run dev
npm run build
npm run check
npm run preview
```

`npm run typecheck` checks Astro templates, TypeScript, and JavaScript. `npm run check` runs those checks and validates built metadata, internal links, sitemap coverage, CSS assets, and copied public files. GitHub Actions runs it before deploying `dist/` to GitHub Pages when changes reach `main`.
