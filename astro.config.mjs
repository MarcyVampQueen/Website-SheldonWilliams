// @ts-check
import {defineConfig} from 'astro/config'
import {loadEnv} from 'vite'
import sanity from '@sanity/astro'
import cloudflare from '@astrojs/cloudflare'
import {fileURLToPath} from 'node:url'

const {
  PUBLIC_SANITY_PROJECT_ID,
  PUBLIC_SANITY_DATASET,
  PUBLIC_SANITY_STUDIO_URL,
} = loadEnv(
  process.env.NODE_ENV ?? 'development',
  process.cwd(),
  '',
)
const preview = process.env.SANITY_PREVIEW_BUILD === 'true'

/** @type {import('astro').AstroIntegration} */
const previewRoutes = {
  name: 'sanity-preview-routes',
  hooks: {
    'astro:config:setup': ({injectRoute}) => {
      injectRoute({pattern: '/api/draft-mode/enable', entrypoint: './src/preview/enable.ts'})
      injectRoute({pattern: '/api/draft-mode/disable', entrypoint: './src/preview/disable.ts'})
    },
  },
}

export default defineConfig({
  output: preview ? 'server' : 'static',
  adapter: preview ? cloudflare({imageService: 'passthrough'}) : undefined,
  session: false,
  build: {format: 'file'},
  integrations: [
    sanity({
      projectId: PUBLIC_SANITY_PROJECT_ID || 'missing-sanity-project-id',
      dataset: PUBLIC_SANITY_DATASET || 'production',
      useCdn: false,
      injectTypes: true,
      stega: {studioUrl: PUBLIC_SANITY_STUDIO_URL || 'http://localhost:3333'},
    }),
    ...(preview ? [previewRoutes] : []),
  ],
  vite: {
    define: {__SANITY_PREVIEW_BUILD__: JSON.stringify(preview)},
    resolve: {
      alias: preview ? {} : {
        'cloudflare:workers': fileURLToPath(
          new URL('./src/lib/cloudflare-env.static.ts', import.meta.url),
        ),
      },
    },
  },
})
