function requireOcmKey() {
  return cy.task('ocm:hasKey', null, { log: false }).then(available => {
    if (!available) {
      throw new Error('Set CYPRESS_OCM_API_KEY in PowerShell before running the live API suite.');
    }
  });
}

function requestOcm(endpoint, query, authentication, scenario) {
  const identity = { spec: Cypress.spec.name.split(/[\\/]/).at(-1), scenario, endpoint: '/' + endpoint, query };
  const ready = ['header', 'query'].includes(authentication) ? requireOcmKey() : cy.wrap(null, { log: false });
  return ready.then(() => cy.task('api:metricStart', identity, { log: false })).then(id =>
    cy.task('ocm:relay', null, { log: false }).then(url => cy.request({
      method: 'GET',
      url: url + endpoint,
      qs: query,
      headers: { 'X-OCM-Auth-Mode': authentication },
      failOnStatusCode: false,
      followRedirect: false,
      retryOnNetworkFailure: false,
      retryOnStatusCodeFailure: false,
      log: false,
    })).then(response => {
      if (id === null) return response;
      return cy.env(['OCM_RESPONSE_TIME_THRESHOLD_MS'], { log: false }).then(env => {
        const body = response.body;
        const count = endpoint === 'poi/' && Array.isArray(body) ? body.length
          : endpoint === 'referencedata/' && body && typeof body === 'object' && !Array.isArray(body)
            ? Object.values(body).filter(Array.isArray).length : null;
        return cy.task('api:metricFinish', {
          id,
          result: {
            status: response.status,
            contentType: response.headers['content-type']?.split(';')[0],
            duration: response.duration,
            count,
            relayError: response.headers['x-ocm-relay-error'],
            threshold: env.OCM_RESPONSE_TIME_THRESHOLD_MS,
          },
        }, { log: false }).then(() => response);
      });
    }))
    .then(response => {
      if (response.headers['x-ocm-relay-error'] === 'missing-key') {
        throw new Error('Set CYPRESS_OCM_API_KEY in PowerShell before running the live API suite.');
      }
      if (response.headers['x-ocm-relay-error'] === 'upstream-failure') {
        throw new Error('Open Charge Map transport or JSON decoding failed. Upstream details were suppressed.');
      }
      return response;
    });
}

function requestPoi(query, authentication = 'header', scenario = Cypress.currentTest.title.split(' ')[0]) {
  return requestOcm('poi/', query, authentication, scenario);
}

function requestReferenceData(scenario = 'REF-001') {
  return requestOcm('referencedata/', {}, 'header', scenario);
}

module.exports = { requestPoi, requestReferenceData, requireOcmKey };
