const { requestReferenceData } = require('../../support/ocm-api');
const { schemaIssues, businessIssues } = require('../../support/reference-data-assertions');

describe('GET /referencedata/', () => {
  let response;

  before(() => requestReferenceData().then(result => {
    response = result;
  }));

  it('REF-001 returns HTTP 200 with JSON [V-API-REF-001]', () => {
    expect(response.status, 'HTTP status').to.equal(200);
    expect(/^application\/json(?:\s*;|$)/i.test(response.headers['content-type'] ?? ''), 'JSON media type').to.equal(true);
  });

  it('REF-002 responds in strictly less than 1000 ms [V-API-REF-002]', () =>
    cy.env(['OCM_RESPONSE_TIME_THRESHOLD_MS'], { log: false }).then(({ OCM_RESPONSE_TIME_THRESHOLD_MS: threshold }) => {
      expect(response.status, 'successful response for timing').to.equal(200);
      expect(threshold, 'assignment threshold in ms').to.equal(1000);
      expect(response.duration, 'Cypress duration in ms').to.be.below(threshold);
    }));

  it('REF-003 conforms to the reference data schema [V-API-REF-003]', () => {
    expect(response.status, 'successful response for schema validation').to.equal(200);
    const issues = schemaIssues(response.body);
    expect(issues, issues.join('\n')).to.be.empty;
  });

  it('REF-004–REF-008 validate lookup integrity [V-API-REF-004, V-API-REF-005]', () => {
    expect(response.status, 'successful response for business validation').to.equal(200);
    const issues = businessIssues(response.body);
    expect(issues, issues.join('\n')).to.be.empty;
  });
});
