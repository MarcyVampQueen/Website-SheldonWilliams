/// <reference types="astro/client" />
/// <reference types="@sanity/astro/module" />

declare const __SANITY_PREVIEW_BUILD__: boolean

declare module 'cloudflare:workers' {
  export const env: {SANITY_API_READ_TOKEN?: string}
}

declare namespace App {
  interface Locals {
    draftMode: boolean
  }
}
