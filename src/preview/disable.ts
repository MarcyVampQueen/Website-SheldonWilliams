import type {APIRoute} from 'astro'
import {cookieName} from '../lib/sanity-preview'

export const GET: APIRoute = () => {
  const cookie = `${cookieName}=; Path=/; Secure; HttpOnly; SameSite=None; Max-Age=0`
  const headers = new Headers({'Location': '/', 'Cache-Control': 'no-store'})
  headers.append('Set-Cookie', cookie)
  headers.append('Set-Cookie', `${cookie}; Partitioned`)
  return new Response(null, {status: 307, headers})
}
