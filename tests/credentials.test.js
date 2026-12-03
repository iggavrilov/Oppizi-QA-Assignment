const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createOcmRelay } = require('../cypress/support/ocm-relay');
const config = require('../cypress.config');

const fakeKey = 'synthetic-local-marker';

test('Cypress configuration removes the key and availability returns only a boolean', () => {
  const previous = process.env.CYPRESS_OCM_API_KEY;
  const tasks = {};
  const on = (event, handlers) => { if (event === 'task') Object.assign(tasks, handlers); };
  try {
    process.env.CYPRESS_OCM_API_KEY = fakeKey;
    const result = config.e2e.setupNodeEvents(on, { env: { OCM_API_KEY: fakeKey, retained: true } });
    assert.deepEqual(result.env, { retained: true });
    assert.equal(tasks['ocm:hasKey'](), true);
    delete process.env.CYPRESS_OCM_API_KEY;
    assert.equal(tasks['ocm:hasKey'](), false);
  } finally {
    if (previous === undefined) delete process.env.CYPRESS_OCM_API_KEY;
    else process.env.CYPRESS_OCM_API_KEY = previous;
  }
});

test('relay suppresses upstream failures and redacts echoed credentials with a stubbed upstream', async t => {
  let attempts = 0;
  const relay = createOcmRelay({
    key: fakeKey,
    async fetchUpstream(_url, options) {
      assert.equal(options.headers['X-API-Key'], fakeKey);
      if (++attempts === 1) throw new Error(fakeKey);
      return Response.json({ echoed: fakeKey });
    },
  });
  t.after(() => relay.close());
  const url = (await relay.start()) + 'poi/';
  const options = { headers: { 'X-OCM-Auth-Mode': 'header' } };
  const failure = await fetch(url, options);
  assert.equal(failure.status, 502);
  assert.equal(failure.headers.get('x-ocm-relay-error'), 'upstream-failure');
  assert.equal(await failure.text(), '');
  const success = await fetch(url, options);
  assert.deepEqual(await success.json(), { echoed: '[redacted]' });
});
