import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHmac} from 'node:crypto'
import {createSession, verifySession} from '../src/lib/preview-session.mjs'

test('only accepts an unexpired session signed with the configured token', async () => {
  const session = await createSession('test-token')
  assert.equal(await verifySession(session, 'test-token'), true)
  assert.equal(await verifySession(session, 'other-token'), false)

  const [expires, signature] = session.split('.')
  assert.equal(
    await verifySession(`${Number(expires) + 1}.${signature}`, 'test-token'),
    false,
  )
  assert.equal(await verifySession(`${session}.extra`, 'test-token'), false)
  assert.equal(await verifySession('invalid', 'test-token'), false)

  const expired = String(Math.floor(Date.now() / 1000) - 1)
  const expiredSignature = createHmac('sha256', 'test-token')
    .update(`sanity-preview:${expired}`)
    .digest('hex')
  assert.equal(
    await verifySession(`${expired}.${expiredSignature}`, 'test-token'),
    false,
  )
})
