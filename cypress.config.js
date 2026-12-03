const { defineConfig } = require('cypress');
const { registerOcmRelay } = require('./cypress/support/ocm-relay');
const { registerApiEvidence } = require('./scripts/api-evidence');

module.exports = defineConfig({
  retries: 0,
  screenshotOnRunFailure: false,
  video: false,
  requestTimeout: 10000,
  responseTimeout: 30000,
  env: {
    OCM_API_BASE_URL: 'https://api.openchargemap.io/v3/',
    OCM_RESPONSE_TIME_THRESHOLD_MS: 1000,
  },
  e2e: {
    setupNodeEvents(on, config) {
      delete config.env.OCM_API_KEY;
      registerOcmRelay(on);
      registerApiEvidence(on);
      return config;
    },
    specPattern: ['cypress/e2e/api/**/*.cy.js', 'cypress/e2e/framework/**/*.cy.js'],
    supportFile: 'cypress/support/e2e.js',
    testIsolation: true,
  },
});
