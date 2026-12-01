# Deployment Guide

The migrated site deploys as a static Astro build on Cloudflare Pages. The legacy AWS Terraform configuration has been removed from this repository; removing it does not remove any existing AWS resources.

## 1. Prepare Sanity

1. Create a new Sanity project and production dataset for The Movement Project. Do not reuse the Summit ATA project.
2. Configure `studio/.env.local` with the project ID and dataset.
3. Install Studio dependencies, run `npm run schemas:deploy`, and import the contents from `studio/initial-content.json` using the local seed script.
4. Publish the required singleton documents and collection content.
5. Deploy the Studio with `npm run deploy` when ready.

The published dataset should contain only content intended to appear on the website and must allow published-content reads for the static build. The public website has no Sanity token; never put a write token or private read token in a `PUBLIC_` variable.

## 2. Configure Cloudflare Pages

Connect the repository to a Cloudflare Pages project with:

- **Root directory:** `/`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** `26.13.1` (also pinned in `.nvmrc`)

Set these build environment variables for production and preview builds:

| Variable | Value |
|---|---|
| `PUBLIC_SANITY_PROJECT_ID` | The new Sanity project ID |
| `PUBLIC_SANITY_DATASET` | `production` (or the selected published dataset) |
| `PUBLIC_SITE_URL` | `https://themovementprojectpdx.com` |

No Sanity token is needed for the public published-content build. Do not add Sanity tokens or the Cloudflare deploy-hook URL to the repository or expose them through `PUBLIC_` variables.

Cloudflare Pages builds and deploys code changes from the connected Git repository. This repository no longer has a GitHub Actions workflow; before pushing, run `npm run check && npm run build` and `npm --prefix studio run check && npm --prefix studio run build`.

## 3. Rebuild on content publishing

1. Create a Cloudflare Pages Deploy Hook for the production branch.
2. Configure a Sanity webhook to call that hook when published documents in the production dataset change.
3. Keep the unique Deploy Hook URL only in Sanity's webhook configuration.
4. Publish a small content edit and verify Cloudflare completes a new Astro build.

## 4. Domain cutover

Verify control of the existing domain and Cloudflare account before changing DNS. Any legacy AWS S3/CloudFront or Route 53 resources and their state are outside this repository; leave them untouched until the Cloudflare site is verified and the domain cutover is approved. DNS changes can interrupt the current production site.

Preserve the existing `.html` URLs and canonical metadata. Check the home page, navigation, contact and booking links, sitemap, robots rules, and the legacy no-index email form on the Cloudflare preview before changing production DNS.

## 5. Launch checks

- Confirm the content import is published and the Cloudflare production build succeeds.
- Test desktop and mobile layouts against the current site; the CSS, images, and overall visual treatment should remain unchanged.
- Verify canonical URLs, page metadata, robots directives, and `sitemap.xml`.
- Confirm the Sanity webhook rebuilds production after content publishing.
- Review the legacy Google Apps Script form endpoint and privacy disclosures before relying on it.
- Keep Cloudflare and Sanity tokens out of Git and browser code.
