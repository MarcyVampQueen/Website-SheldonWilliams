# The Movement Project

The public website is being migrated to **Astro + Sanity**, with **Cloudflare Pages** for static hosting and publishing. The migration keeps the existing visual identity: `public/assets/site.css`, existing images, the site’s current page structure, and its `.html` URLs are reused. It is not a redesign.

## Architecture

- Astro renders the existing pages to static HTML during Cloudflare Pages builds.
- Sanity Studio stores page copy, pricing, class offerings, testimonials, contact details, and the free-reset resource.
- Publishing Sanity content triggers a Cloudflare Pages rebuild through a Sanity webhook. The hook URL is a secret and belongs only in Sanity’s webhook settings.
- The site has no request-time application server. Do not store subscriber emails, client details, or credentials in Sanity.
- Legacy AWS resources, if any remain, are outside this repository and are not managed by the Cloudflare deployment. Removing the old Terraform configuration does not remove those resources; do not alter them until the Cloudflare site and DNS cutover are verified.

## Local development

Use Node.js 26 or newer.

1. Copy `.env.local.example` to `.env.local` and set `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, and `PUBLIC_SITE_URL`.
2. Install dependencies and start Astro:

   ```sh
   npm install
   npm run dev
   ```

3. Before building, create a **new Sanity project** for The Movement Project, deploy the Studio schemas, and seed or publish the required documents. Do not reuse the Summit ATA Sanity project.

See [DEVELOPMENT.md](./DEVELOPMENT.md) for Studio and content setup, and [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for Cloudflare Pages configuration.

## Content model

Singleton page documents: Site Settings, Home, About Sheldon, Pricing, Class Offerings, Intro Session, Custom Routine, Desk Decompress, and Free Reset Resource. Repeatable documents: Class Offering, Pricing Option, and Testimonial. Page SEO metadata is stored on the page documents.

The fixed site layout and navigation stay in code. Sanity controls the content and URLs displayed inside the existing design. Existing authored content is included in `studio/initial-content.json` for import into a new dataset.

## Existing email form

The no-index `/collect-email.html` page remains connected to the existing Google Apps Script endpoint. The Sanity content model does not store form submissions. Verify the endpoint, its privacy notice, consent language, and delivery workflow before relying on it for the free reset.
