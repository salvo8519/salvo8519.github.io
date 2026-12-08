# salvo8519.github.io

The portfolio site of Salvatore Miseo: public projects and how he works, in English and
Italian, at **https://salvo8519.github.io/**.

The site maintains itself. `projects.yml` lists the projects; at every build the site reads
from GitHub what each project says about itself (description, latest release and the
screenshot at `docs/assets/showcase.png`), then checks every link and image before publishing.
A weekly run picks up changes in the projects without any commit here.

## Run it

```bash
npm ci
npm run dev
```

## Build and check

```bash
npm run check:style
npm run build
npm run check:links
```

Built with [Astro](https://astro.build), published with GitHub Pages. Instructions for coding
agents are in `AGENTS.md`.

## Licence

Code under the MIT licence. Texts, the SM monogram and the project screenshots are by Salvatore
Miseo, all rights reserved.
