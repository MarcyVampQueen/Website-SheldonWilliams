// @ts-check
import {defineConfig} from 'astro/config'
import {loadEnv} from 'vite'
import sanity from '@sanity/astro'

const {PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET} = loadEnv(
  process.env.NODE_ENV ?? 'development',
  process.cwd(),
  '',
)

export default defineConfig({
  build: {format: 'file'},
  integrations: [
    sanity({
      projectId: PUBLIC_SANITY_PROJECT_ID || 'missing-sanity-project-id',
      dataset: PUBLIC_SANITY_DATASET || 'production',
      useCdn: false,
    }),
  ],
})
