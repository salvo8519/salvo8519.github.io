# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Copilot, Cursor and others) working on
this repository.

## What this project is

The portfolio site of Salvatore Miseo, published at `https://salvo8519.github.io/`. It shows
his public projects and how he works, in English (`/`) and Italian (`/it/`). It is built with
Astro as a static site and published on GitHub Pages.

The site maintains itself: at every build it reads from GitHub what each project says about
itself (description, latest release, showcase image), so a new release or a new screenshot in
a project reaches the site without a change here. Only `projects.yml` is curated by hand.

The look follows the design system "Salvatore Miseo — Identity Profile": navy ground, gold as
an accent only, Inter and JetBrains Mono, the gold diamond as the one ornament.

## Repository map

| Path | What lives there |
| --- | --- |
| `projects.yml` | The projects shown, their order, status, stack and one value statement per language. The only file curated by hand. |
| `scripts/fetch-projects.mjs` | Reads GitHub at build time; writes `src/data/projects.json` and `public/showcase/`. Both are generated, never committed. |
| `scripts/check-links.mjs` | Fails when a link or an image of the built site is broken. |
| `scripts/check-style.mjs` | Fails on emoji or decorative symbols. |
| `src/i18n/strings.ts` | Every visible string, in both languages. English is the source. |
| `src/styles/global.css` | Design tokens and shared classes. |
| `src/components/` | `Home.astro` (the page) and `ProjectCard.astro`. |
| `src/pages/` | `index.astro` (English) and `it/index.astro` (Italian); both render `Home`. |
| `.github/workflows/site.yml` | Build, checks and publication: on every push to `main`, weekly, and on demand. |

## Commands

| Goal | Command |
| --- | --- |
| Install | `npm ci` |
| Develop locally | `npm run dev` |
| Build (reads GitHub first) | `npm run build` |
| Check links and images of the build | `npm run check:links` |
| Check the house style | `npm run check:style` |

Behind a proxy that Node does not use by default, set `NODE_USE_ENV_PROXY=1`. Without access to
GitHub, a local build keeps the last generated data; in CI any failure stops the build.

## Hard rules

- **One source for every value.** Projects live in `projects.yml`, strings in
  `src/i18n/strings.ts`, colours and sizes in `src/styles/global.css`. Never repeat a value in a
  component.
- **Both languages change together.** A string added or changed in English is added or changed
  in Italian in the same commit.
- **Only true statements.** Taglines, statuses and claims come from the projects themselves.
  No invented numbers, no client or employer names.
- **No job-search statements on the public site.**
- **Images come only from the projects**, at `docs/assets/showcase.png` in each repository.
  Never add an image of a project here; a project without one shows a card without image.
- **No new dependencies** without a reason stated in the pull request: the site should need
  almost no maintenance.

## Showcase image

Every public project keeps ONE main screenshot at a fixed path, used by the
profile README, the portfolio site and the LinkedIn carousels.

- **Path**: `docs/assets/showcase.png`. This path never changes. Do not move
  or rename the file when the docs are reorganised: other sites link to it.
- **To update it**, overwrite the same file. Never create `showcase-v2.png`
  or similar.
- **What it shows**: the product in use, at the moment that explains what it
  does (live data, a result, a dashboard). Not a logo, a banner or a diagram.
- **Format**: PNG, 16:10, 1920 × 1200 pixels, under 1 MB. English interface.
  The important part sits in the top-left area, which stays visible when the
  image is cropped.
- **Content**: realistic demo data only. No personal data, real customer
  names, credentials, tokens or internal hostnames.
- **README**: the first screenshot of the README is this same file, with a
  relative path (`docs/assets/showcase.png`).
- **No product screen yet** (a library, a CLI at an early stage): leave the
  file out. The portfolio shows the project without an image. Never add a
  placeholder.
- **Optional animation**: `docs/assets/showcase.gif`, 8 to 15 seconds,
  under 5 MB, the same moment as the screenshot, no idle cursor or loading
  screens. Used only in the README.

## House style

- No icons, emoji, pictograms or decorative symbols in any file, commit message, issue or pull
  request. `npm run check:style` fails otherwise.
- Corporate, precise English: short sentences, no marketing superlatives, no exclamation marks.

## How work is done here

- Branch `<type>/<issue>-<slug>`, Conventional Commits with a scope, one issue per pull request
  (`Closes #<n>`), squash merge. `main` is published on every merge.
- Before a pull request: `npm run check:style`, `npm run build`, `npm run check:links`, and look
  at the page at desktop and phone width.
