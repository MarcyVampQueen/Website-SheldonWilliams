# The Movement Project

The public website is built with **Astro + Sanity** and served as static assets by a **Cloudflare Worker**. It keeps the existing visual identity: `public/assets/site.css`, existing images, the site’s current page structure, and its `.html` URLs are reused.

## Architecture

- Astro renders the existing pages to static HTML during Cloudflare builds.
- Sanity Studio stores page copy, pricing, testimonials, contact details, and the free-reset resource.
- Publishing Sanity content triggers a Cloudflare rebuild through a Sanity webhook. The hook URL is a secret and belongs only in Sanity’s webhook settings.
- The site has no request-time application server. Do not store subscriber emails, client details, or credentials in Sanity.
- Legacy AWS resources, if any remain, are outside this repository and are not managed by the Cloudflare deployment. Removing the old Terraform configuration does not remove those resources; do not alter them until the Cloudflare site and DNS cutover are verified.

## Local development

Use Node.js 26 or newer.

1. Copy `.env.local.example` to `.env.local` and set `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, and `PUBLIC_SITE_URL`.
2. Install dependencies, then start the website and Studio together:

   ```sh
   npm install
   npm --prefix studio install
   npm run dev:all
   ```

   This starts the draft-capable website at `http://localhost:4321` and Sanity Studio at `http://localhost:3333`. Use `npm run dev` alone if you only need the published-content website.

3. Before building, create a **new Sanity project** for The Movement Project, deploy the Studio schemas, and seed or publish the required documents. Do not reuse the Summit ATA Sanity project.

See [DEVELOPMENT.md](./DEVELOPMENT.md) for Studio and content setup, and [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for Cloudflare configuration.

## Deploying

First review and stage only the files that should be deployed:

```sh
git add path/to/file
npm run deploy -- "Describe the change"
```

The deploy command must run on a synchronized `master` branch. It validates both projects, deploys the Sanity schema and Studio, commits the staged files, and pushes `master` to trigger the Cloudflare production deployment. If validation or the Studio deployment fails, it stops before committing or pushing.

Use `npm run deploy -- --dry-run` to print the deployment steps without making changes.

## Content model

Singleton page documents: Site Settings, Home, About Sheldon, Pricing, Class Offerings, Intro Session, Custom Routine, and Desk Decompress. Repeatable documents: Pricing Option and Testimonial. Page SEO metadata is stored on the page documents.

The fixed site layout and navigation stay in code. Sanity controls the content and URLs displayed inside the existing design. Existing authored content is included in `studio/initial-content.json` for import into a new dataset.

## Draft preview

The Studio's Presentation tool can show unpublished Sanity content in a named, server-rendered Cloudflare Preview while the public site remains static and published-only. The preview uses an eight-hour signed, HTTP-only session cookie and a server-only Sanity Viewer token. Preview responses are private, uncached, and marked `noindex, nofollow`.

To configure it:

1. Create a Sanity API token with Viewer permissions. Do not commit it or put it in a `PUBLIC_` variable. Copy `.dev.vars.example` to `.dev.vars` for local use and set `SANITY_API_READ_TOKEN`.
2. Set `PUBLIC_SANITY_STUDIO_URL` to the deployed or local Studio origin. Set `SANITY_STUDIO_PREVIEW_URL` in `studio/.env.local` to the preview frontend origin.
3. Add the local and deployed preview origins to the Sanity project's CORS settings with credentials enabled.
4. Run `npm run dev:all`, then open the Studio Presentation tool. The command starts the preview frontend and Studio together.
5. Deploy the named Preview with:

   ```sh
   PUBLIC_SANITY_STUDIO_URL=https://your-studio-url \
   SANITY_PREVIEW_BUILD=true \
   npx cf previews deploy --preview-name sanity-content --secrets-file .dev.vars
   ```

   Set `SANITY_STUDIO_PREVIEW_URL` to the resulting Worker Preview URL when building or deploying Studio. The named Preview is separate from the public Cloudflare deployment and must be redeployed when preview-related code changes.

## Existing email form

The no-index `/collect-email.html` page remains connected to the existing Google Apps Script endpoint. The Sanity content model does not store form submissions. Verify the endpoint, its privacy notice, consent language, and delivery workflow before relying on it for the free reset.
