# Sanity Studio

The Studio manages public website content only. Create a separate Sanity project for The Movement Project; do not reuse the Summit ATA project.

## Local setup

1. Copy `.env.example` to `.env.local` and set the new Sanity project ID and dataset.
2. Install dependencies with `npm install` in this directory.
3. Run `npm run dev` to open the Studio.
4. Deploy the schema with `npm run schemas:deploy`.
5. To populate an empty dataset with the existing site copy, set `SANITY_API_TOKEN` to a temporary token with dataset write access and run `npm run seed` once. The seed command patches the page singletons and upserts collection entries by slug.

The token is only used by the local import script. Never put it in the Astro app, Cloudflare Pages build variables, or source control. The Astro site uses build-time read access to published Sanity content.

## Deploying the Studio

Run `npm run deploy` when ready to publish the Studio. This is separate from deploying the public site to Cloudflare Pages.
