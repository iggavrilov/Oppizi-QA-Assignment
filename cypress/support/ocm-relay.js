const { randomUUID } = require('node:crypto');
const { createServer } = require('node:http');

const base = 'https://api.openchargemap.io/v3/';
const queryFields = new Set([
  'latitude', 'longitude', 'distance', 'distanceunit', 'countrycode',
  'maxresults', 'compact', 'verbose', 'output',
]);
const authModes = new Set(['header', 'query', 'none', 'invalid']);

// cy.request can include request options in transport failures even with log disabled.
// Keep the upstream credential in Node and return only a filtered response to Cypress.
function createOcmRelay({ key, fetchUpstream = fetch }) {
  const route = '/' + randomUUID() + '/';
  const invalidKey = 'ocm-synthetic-invalid-' + randomUUID();

  const server = createServer(async (request, response) => {
    try {
      const local = new URL(request.url, 'http://127.0.0.1');
      const mode = request.headers['x-ocm-auth-mode'];
      const poi = local.pathname === route + 'poi/';
      const reference = local.pathname === route + 'referencedata/';
      if (request.method !== 'GET' || (!poi && !reference) || !authModes.has(mode)
        || (reference && local.search)
        || [...local.searchParams.keys()].some(name => !queryFields.has(name))) {
        response.writeHead(400).end('Invalid local Open Charge Map request');
        return;
      }
      if ((mode === 'header' || mode === 'query') && !key) {
        response.writeHead(400, { 'x-ocm-relay-error': 'missing-key' }).end();
        return;
      }

      const url = new URL(poi ? 'poi/' : 'referencedata/', base);
      url.search = local.search;
      const headers = { Accept: 'application/json', 'User-Agent': 'Oppizi-QA-Assignment/1.0' };
      if (mode === 'header') headers['X-API-Key'] = key;
      if (mode === 'query') url.searchParams.set('key', key);
      if (mode === 'invalid') headers['X-API-Key'] = invalidKey;
      const upstream = await fetchUpstream(url, {
        method: 'GET', headers, redirect: 'manual', signal: AbortSignal.timeout(15000),
      });
      const type = upstream.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
      const json = type === 'application/json' || /^application\/[a-z0-9.+-]+\+json$/.test(type);
      let body = '';
      if (upstream.status === 200 && json) {
        body = JSON.stringify(await upstream.json());
        for (const secret of [key, invalidKey].filter(Boolean)) {
          const encoded = new URLSearchParams({ key: secret }).toString().slice(4);
          for (const variant of new Set([secret, encodeURIComponent(secret), encoded, JSON.stringify(secret).slice(1, -1)])) {
            body = body.replaceAll(variant, '[redacted]');
          }
        }
      } else {
        await upstream.body?.cancel();
      }
      const contentType = json ? (type === 'application/json' ? type : 'application/json')
        : type === 'text/plain' ? type : 'application/octet-stream';
      response.writeHead(upstream.status, { 'content-type': contentType }).end(body);
    } catch {
      response.writeHead(502, { 'x-ocm-relay-error': 'upstream-failure' }).end();
    }
  });

  return {
    start() {
      return new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', () => {
          server.removeListener('error', reject);
          server.unref();
          resolve('http://127.0.0.1:' + server.address().port + route);
        });
      });
    },
    close() {
      if (server.listening) server.close();
    },
  };
}

function registerOcmRelay(on) {
  let relay;
  let url;
  on('task', {
    'ocm:hasKey'() {
      return Boolean(process.env.CYPRESS_OCM_API_KEY?.trim());
    },
    'ocm:relay'() {
      if (!url) {
        relay = createOcmRelay({ key: process.env.CYPRESS_OCM_API_KEY?.trim() });
        url = relay.start().catch(() => {
          url = undefined;
          throw new Error('Could not start the local Open Charge Map relay.');
        });
      }
      return url;
    },
  });
  on('after:run', () => {
    relay?.close();
    url = undefined;
  });
}

module.exports = { createOcmRelay, registerOcmRelay };
