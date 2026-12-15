import {bindings, defineConfig} from 'cf/config'

export default defineConfig({
  worker: {
    name: 'website-themovementproject',
    compatibilityDate: '2026-12-12',
    env: {SANITY_API_READ_TOKEN: bindings.secret()},
  },
})
