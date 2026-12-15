import type {AstroCookies} from 'astro'
import type {QueryParams} from '@sanity/client'
import {env} from 'cloudflare:workers'
import {sanityClient} from 'sanity:client'
import {verifySession} from './preview-session.mjs'
export {createSession, sessionDuration} from './preview-session.mjs'

export const cookieName = 'movement-preview'

export function readToken(): string {
  const token = env.SANITY_API_READ_TOKEN
  if (!token) throw new Error('Missing SANITY_API_READ_TOKEN for draft preview')
  return token
}

export async function hasDraftSession(cookies: AstroCookies): Promise<boolean> {
  const value = cookies.get(cookieName)?.value
  if (!value) return false
  return verifySession(value, readToken())
}

export function fetchContent<T>(
  query: string,
  draftMode: boolean,
  params: QueryParams = {},
): Promise<T> {
  return sanityClient.fetch<T>(
    query,
    params,
    draftMode
      ? {
          perspective: 'drafts',
          useCdn: false,
          token: readToken(),
          stega: true,
          resultSourceMap: 'withKeyArraySelector',
        }
      : {perspective: 'published', stega: false},
  )
}
