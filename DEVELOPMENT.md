# Local Development

## Prerequisites

- Node.js 26 or newer
- A new Sanity project and production dataset for The Movement Project

## Astro site

```sh
cp .env.local.example .env.local
```

Set the project ID, dataset, and public site URL in `.env.local`. Install both projects and start the website and Studio together:

```sh
npm install
npm --prefix studio install
npm run dev:all
```

The combined command serves the draft-capable website at `http://localhost:4321` and Studio at `http://localhost:3333`. To run only the published-content website, use `npm run dev`.

Astro serves the existing paths, including `/bio.html` and `/class-offerings.html`. `npm run check` runs Astro's TypeScript and template checks. `npm run build` fetches published content from Sanity and fails explicitly if the project ID or required documents are missing.

## Sanity Studio and initial content

```sh
cd studio
cp .env.example .env.local
npm install
npm run dev
```

Set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` in `studio/.env.local`. Deploy the schema before importing content:

```sh
npm run schemas:deploy
```

To load the original site's public content into a new or intentionally selected dataset, set `SANITY_API_TOKEN` to a temporary dataset-write token in the shell and run:

```sh
SANITY_API_TOKEN=your-temporary-token npm run seed
```

The seed script creates singleton documents with their fixed singleton IDs and creates or updates collection documents by slug. It is safe to rerun, but review the content first if the dataset already contains edited documents. The token is only used for the import; never expose it in the Astro app or Cloudflare deployment.

The Astro build reads published Sanity content. Publish the imported documents before building the public site. Image files from the current site remain in `public/assets`; the initial import does not upload those assets into Sanity.

## Sanity Presentation preview

The normal `npm run build` remains a static published-content build. To run a local request-time preview:

```sh
cp .dev.vars.example .dev.vars
# Add a Sanity Viewer token to SANITY_API_READ_TOKEN in .dev.vars.
SANITY_PREVIEW_BUILD=true npm run dev
```

Set `PUBLIC_SANITY_STUDIO_URL` in `.env.local` to the Studio origin and `SANITY_STUDIO_PREVIEW_URL` in `studio/.env.local` to the frontend origin. Add both preview origins to Sanity CORS with credentials.

The Viewer token stays server-only. The `.dev.vars` file and Cloudflare local state are ignored by Git.

## Deploying from master

Stage the intended changes, then run the guarded deployment command:

```sh
git add path/to/file
npm run deploy -- "Describe the change"
```

The command requires a synchronized `master` branch and no unstaged tracked files. It checks both projects, builds the public site, deploys the Sanity schema and Studio, commits the staged changes, and pushes `master`. The push triggers the production Cloudflare deployment. Use `npm run deploy -- --dry-run` to review the steps.

## Validation

```sh
npm run check
npm run build
node --test tests/preview-session.test.mjs
npm run build:content-preview
```

`npm run build` requires the Sanity project configuration and all referenced published content. Never substitute the Summit ATA project credentials or dataset.
