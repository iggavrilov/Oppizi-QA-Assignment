const { requestPoi, requestReferenceData } = require('../../support/ocm-api');
const { buildReferenceIndexes, inspectRelationships, relationshipGroups } = require('../../support/data-consistency-assertions');

describe('Open Charge Map cross-endpoint consistency [V-API-REF-006]', () => {
  let pois;
  let indexes;

  before(() => requestPoi({
    countrycode: 'GB', maxresults: 10, output: 'json', compact: false, verbose: true,
  }, 'header', 'CONS-001').then(response => {
    expect(response.status, 'successful POI response').to.equal(200);
    pois = response.body;
    return requestReferenceData('CONS-001');
  }).then(response => {
    expect(response.status, 'successful Reference Data response').to.equal(200);
    indexes = buildReferenceIndexes(response.body);
  }));

  for (const group of relationshipGroups) {
    it(group.id + ' ' + group.title, () => {
      const { issues, coverageIssues, counts } = inspectRelationships(pois, indexes, group);
      Cypress.log({ name: group.id, message: 'reference occurrence counts', consoleProps: () => ({ counts }) });
      const failures = [...issues, ...coverageIssues];
      return cy.task('api:relationshipCoverage', { id: group.id, counts }, { log: false }).then(() => {
        expect(failures, failures.join('\n')).to.be.empty;
      });
    });
  }
});
