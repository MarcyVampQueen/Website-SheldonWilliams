import {defineMiddleware} from 'astro:middleware'
import {hasDraftSession} from './lib/sanity-preview'

export const onRequest = defineMiddleware(async (context, next) => {
  context.locals.draftMode = (
    __SANITY_PREVIEW_BUILD__
    && await hasDraftSession(context.cookies)
  )
  const response = await next()
  if (__SANITY_PREVIEW_BUILD__) {
    response.headers.set('Cache-Control', 'private, no-store')
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  return response
})
