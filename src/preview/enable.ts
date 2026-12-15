import type {APIRoute} from 'astro'
import {validatePreviewUrl} from '@sanity/preview-url-secret'
import {
  urlSearchParamPreviewPathname,
  urlSearchParamPreviewSecret,
} from '@sanity/preview-url-secret/constants'
import {sanityClient} from 'sanity:client'
import {
  cookieName,
  createSession,
  readToken,
  sessionDuration,
} from '../lib/sanity-preview'

export const GET: APIRoute = async ({request, cookies, redirect}) => {
  const url = new URL(request.url)
  const path = url.searchParams.get(urlSearchParamPreviewPathname)
  if (
    !url.searchParams.get(urlSearchParamPreviewSecret)
    || (path && !URL.canParse(path, 'http://localhost'))
  ) {
    return new Response('Invalid preview URL', {
      status: 401,
      headers: {'Cache-Control': 'no-store'},
    })
  }

  const token = readToken()
  const {isValid, redirectTo = '/'} = await validatePreviewUrl(
    sanityClient.withConfig({token}),
    request.url,
  )
  if (!isValid) {
    return new Response('Invalid preview URL', {
      status: 401,
      headers: {'Cache-Control': 'no-store'},
    })
  }

  cookies.set(cookieName, await createSession(token), {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    path: '/',
    maxAge: sessionDuration,
    partitioned: (
      request.headers.get('sec-fetch-dest') === 'iframe'
      && request.headers.get('sec-fetch-site') === 'cross-site'
    ),
  })
  return redirect(redirectTo, 307)
}
