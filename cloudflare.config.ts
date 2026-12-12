import {bindings, defineConfig} from 'cf/config'

export default defineConfig({
  worker: {
    name: 'website-the-movement-project',
    compatibilityDate: '2026-12-12',
    env: {SANITY_API_READ_TOKEN: bindings.secret()},
  },
})
