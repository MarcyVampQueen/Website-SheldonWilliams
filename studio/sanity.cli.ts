import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  studioHost: 'themovementproject',
  deployment: {
    appId: 'whruhbtz6pb33xlh5wqk80jb',
  },
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'missing-sanity-project-id',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
})
