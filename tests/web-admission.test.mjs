import assert from 'node:assert/strict'
import test from 'node:test'
import {fileURLToPath} from 'node:url'
import {apply} from '../lib/index.js'

// Keep the test independent of any real ledger, settings or browser profile.
const oldHome = process.env.DSH_HOME
process.env.DSH_HOME = fileURLToPath(new URL('./empty-home/', import.meta.url))
test.after(() => {
  if (oldHome === undefined) delete process.env.DSH_HOME
  else process.env.DSH_HOME = oldHome
})

function mount(connection) {
  let route
  const context = {
    connection,
    effect: callback => callback(),
    webServer: {register(value) { route = value; return () => {} }}
  }
  apply({inject: (_names, callback) => callback(context)})
  assert.equal(route.auth, 'required')
  assert.equal(route.path, '/__dim-womb')
  return async (peer, path = 'home.html') => {
    const res = {
      writeHead(code, headers) {
        assert.ok(!this.headersSent)
        this.headersSent = true
        this.code = code
        this.headers = headers
      },
      end() { this.writableEnded = true }
    }
    await route.handler({method: 'HEAD', url: route.path + '/' + path, headers: {}}, res, peer)
    return res.code
  }
}

test('0.3 Web serves the home and module to a live owner without authorizeIndex', async () => {
  const request = mount({})
  const owner = {principal: {kind: 'owner'}, signal: new AbortController().signal}
  assert.equal(await request(owner), 200)
  assert.equal(await request(owner, 'dashboard.js'), 200)
  assert.equal(await request(), 403)
})

test('an expired or non-owner peer cannot fall through to legacy authorization', async () => {
  let calls = 0
  const request = mount({authorizeIndex() { calls++; return true }})
  for (const peer of [null, {}, {principal:{kind:'owner'}},
    {principal:{kind:'owner'}, signal:AbortSignal.abort()},
    {principal:{kind:'guest'}, signal:new AbortController().signal}]) {
    for (const path of ['home.html','api/activity','api/billing-reward','api/settings']) {
      assert.equal(await request(peer, path), 403)
    }
  }
  assert.equal(calls, 0)
})

test('legacy DSH honors authorization, including async refusal and existing responses', async () => {
  assert.equal(await mount({authorizeIndex: () => true})(), 200)
  assert.equal(await mount({authorizeIndex: async () => false})(), 403)
  assert.equal(await mount({authorizeIndex: () => { throw Error('unavailable') }})(), 403)
  assert.equal(await mount({authorizeIndex(_req, res) {
    res.writeHead(401); res.end(); return false
  }})(), 401)
})
