# Bacero Solutions website

Source of [bacerosolutions.com](https://bacerosolutions.com), the website of Bacero Solutions SRL and of
[MEP Opening Marker](https://bacerosolutions.com/mepopeningmarker/), our add-in for Autodesk® Revit® that
places openings where pipes, ducts and cable trays cross walls, floors and structural framing.

The site is built with [Astro](https://astro.build), and the product documentation with
[Starlight](https://starlight.astro.build).

## What's in it

| Page | Source |
| --- | --- |
| Company home page (English and Romanian) | `src/pages/index.astro`, `src/pages/ro/`, copy in `src/i18n/company.ts` |
| MEP Opening Marker landing page | `src/pages/mepopeningmarker/`, `src/components/Landing.astro`, copy in `src/i18n/landing.ts` |
| EULA and privacy policy | `src/pages/mepopeningmarker/eula.astro`, `privacy_policy.astro` |
| Documentation and changelog (English) | `src/content/docs/docs/mepopeningmarker/` |
| Social links (site footer and docs header) | `src/social.ts` |
| Logos and favicon | `public/`, taken from the Bacero brand pack |

The site copy is in English and Romanian; the documentation is in English only.

## Run it locally

You need Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

The dev server runs at <http://localhost:4321>.

### With the dev container

The repository includes a dev container (`.devcontainer/devcontainer.json`) with Node 22. Open the folder in
VS Code and choose **Reopen in Container**. It installs the dependencies with `npm ci` and forwards port 4321.
`node_modules` lives in a Docker volume, so it doesn't clash with a copy installed on the host.

## Commands

| Command | Action |
| --- | --- |
| `npm ci` | Install the exact dependencies from `package-lock.json` |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Serve the built site locally |

## Deployment

The site is fully static. Every push to `master` builds it and deploys it with the
[Deploy Astro site to Pages](.github/workflows/deploy.yml) workflow. `wrangler.jsonc` configures the same
`dist/` output for Cloudflare. The custom domain is set in `CNAME`.

## Contact

For help with MEP Opening Marker, see the [documentation](https://bacerosolutions.com/docs/mepopeningmarker/).
For anything else, write to [contact@bacerosolutions.com](mailto:contact@bacerosolutions.com).

Autodesk and Revit are registered trademarks of Autodesk, Inc.
