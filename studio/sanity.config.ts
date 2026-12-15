import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {presentationTool} from 'sanity/presentation'
import {schemaTypes} from './schemaTypes'
import {structure} from './src/structure'
import {resolve} from './src/presentation/resolve'

export default defineConfig({
  name: 'default',
  title: 'The Movement Project',
  projectId: import.meta.env.SANITY_STUDIO_PROJECT_ID || 'missing-sanity-project-id',
  dataset: import.meta.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    structureTool({structure}),
    presentationTool({
      resolve,
      allowOrigins: [
        'http://localhost:4321',
        'https://sanity-content-website-themovementproject.savannahcordry.workers.dev',
      ],
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:4321',
        previewMode: {enable: '/api/draft-mode/enable'},
      },
    }),
    visionTool(),
  ],
  schema: {types: schemaTypes},
})
