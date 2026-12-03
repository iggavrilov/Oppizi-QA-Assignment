const { requestPoi, requireOcmKey } = require('../../support/ocm-api');
const { schemaIssues, businessIssues } = require('../../support/poi-assertions');

const london = { latitude: 51.5074, longitude: -0.1278, km: 10 };
const pacific = { latitude: 0, longitude: -140, km: 10 };
const json = { output: 'json' };
const expanded = { ...json, compact: false, verbose: true };
const geography = ({ latitude, longitude, km }) => ({ latitude, longitude, distance: km, distanceunit: 'KM' });

function checkPositive(query, business) {
  return requestPoi(query).then(response => {
    const issues = [];
    if (response.status !== 200) issues.push('API-POI-001 expected HTTP 200, got ' + response.status);
    if (!/^application\/json(?:\s*;|$)/i.test(response.headers['content-type'] ?? '')) {
      issues.push('API-POI-003 expected a JSON response');
    }
    if (response.status === 200) {
      issues.push(...schemaIssues(response.body).map(issue => 'API-POI-003 ' + issue));
      issues.push(...businessIssues(response.body, business).map(issue => 'API-POI-004 ' + issue));
    }
    return cy.env(['OCM_RESPONSE_TIME_THRESHOLD_MS'], { log: false }).then(({ OCM_RESPONSE_TIME_THRESHOLD_MS: threshold }) => {
      if (threshold !== 1000) throw new Error('The POI response-time threshold must be 1000 ms.');
      if (!Number.isFinite(response.duration) || response.duration >= threshold) {
        issues.push('API-POI-002 expected duration < 1000 ms, got ' + response.duration + ' ms');
      }
      expect(issues, issues.join('\n')).to.be.empty;
    });
  });
}

function checkAuthentication(mode) {
  return requestPoi({ ...json, countrycode: 'GB', maxresults: 1 }, mode).then(response => {
    expect(response.status, 'observed authentication rejection status').to.equal(403);
    expect(/^text\/plain(?:\s*;|$)/i.test(response.headers['content-type'] ?? ''), 'observed rejection media type').to.equal(true);
  });
}

describe('GET /poi/', () => {
  before(requireOcmKey);

  // Positive cases cover API-POI-001 through API-POI-005. Filter enhancements are titled below.
  it('POI-001 returns valid, unique GB locations [API-POI-006]', () =>
    checkPositive({ ...expanded, countrycode: 'GB', maxresults: 10 }, { nonEmpty: true, country: 'GB', maxResults: 10 }));

  it('POI-002 returns GB locations within 10 km of London [API-POI-006, API-POI-007]', () =>
    checkPositive(
      { ...expanded, ...geography(london), countrycode: 'GB', maxresults: 10 },
      { nonEmpty: true, country: 'GB', maxResults: 10, radius: london },
    ));

  it('POI-003 returns a non-empty result limited to one record [API-POI-008]', () =>
    checkPositive({ ...json, countrycode: 'GB', maxresults: 1 }, { nonEmpty: true, maxResults: 1 }));

  it('POI-004 returns MD locations within the requested count [API-POI-006]', () =>
    checkPositive({ ...json, countrycode: 'MD', maxresults: 5 }, { nonEmpty: true, country: 'MD', maxResults: 5 }));

  it('POI-005 accepts an empty remote result and validates any returned locations [API-POI-007]', () =>
    checkPositive({ ...json, ...geography(pacific), maxresults: 5 }, { maxResults: 5, radius: pacific }));

  it('POI-006 rejects a missing key [API-DEL-005]', () => checkAuthentication('none'));
  it('POI-007 rejects an invalid synthetic key [API-DEL-005]', () => checkAuthentication('invalid'));
});
