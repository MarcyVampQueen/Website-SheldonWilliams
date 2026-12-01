# Hosting and Architecture Decision

The selected target for the site migration is Astro + Sanity + Cloudflare Pages:

- **Astro** generates static HTML during builds.
- **Sanity** is the CMS for public website content, not client or subscriber records.
- **Cloudflare Pages** hosts the generated `dist/` output and rebuilds on Git pushes or a Sanity Deploy Hook.

The former site used AWS S3/CloudFront and Terraform. The legacy Terraform configuration has been removed from this repository; any existing AWS resources and state remain outside the Cloudflare deployment and are not affected by this cleanup. Do not destroy or reconfigure AWS resources until the Cloudflare site and DNS cutover have been verified and approved.

Cloudflare Pages was selected for static hosting and a straightforward Git/build-hook workflow. Check Cloudflare's current limits and pricing before launch. The site has no request-time server compute.

The migration intentionally does not alter the site's visual design, add analytics, or introduce a new application backend. See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for setup and DNS cutover guidance.
