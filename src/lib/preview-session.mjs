export const sessionDuration = 8 * 60 * 60

/** @param {string} token */
async function signingKey(token) {
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(token),
    {name: 'HMAC', hash: 'SHA-256'},
    false,
    ['sign', 'verify'],
  )
}

/** @param {string} token */
export async function createSession(token) {
  const expires = String(Math.floor(Date.now() / 1000) + sessionDuration)
  const signature = await crypto.subtle.sign(
    'HMAC',
    await signingKey(token),
    new TextEncoder().encode(`sanity-preview:${expires}`),
  )
  const hex = Array.from(
    new Uint8Array(signature),
    (byte) => byte.toString(16).padStart(2, '0'),
  ).join('')
  return `${expires}.${hex}`
}

/** @param {string} value @param {string} token */
export async function verifySession(value, token) {
  const [expires, signature, extra] = value.split('.')
  if (
    extra !== undefined
    || !/^\d+$/.test(expires ?? '')
    || !/^[0-9a-f]{64}$/.test(signature ?? '')
  ) return false
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return false
  const pairs = signature?.match(/../g)
  if (!pairs) return false
  const bytes = new Uint8Array(pairs.map((pair) => parseInt(pair, 16)))
  return crypto.subtle.verify(
    'HMAC',
    await signingKey(token),
    bytes,
    new TextEncoder().encode(`sanity-preview:${expires}`),
  )
}
