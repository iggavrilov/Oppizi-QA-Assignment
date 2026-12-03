const fs = require('node:fs');
const path = require('node:path');
const { relationshipGroups } = require('../cypress/support/data-consistency-assertions');

const root = path.resolve(__dirname, '../reports/raw/api-runs');
const inventory = {
  'poi.cy.js': ['POI-001', 'POI-002', 'POI-003', 'POI-004', 'POI-005', 'POI-006', 'POI-007'],
  'reference-data.cy.js': ['REF-001', 'REF-002', 'REF-003', 'REF-004'],
  'data-consistency.cy.js': ['CONS-001', 'CONS-002', 'CONS-003', 'CONS-004'],
};
const requests = [
  ...inventory['poi.cy.js'].map((id, i) => ['poi.cy.js', id, '/poi/', i < 5 ? 'header' : i === 5 ? 'none' : 'invalid', i < 5]),
  ['reference-data.cy.js', 'REF-001', '/referencedata/', 'header', true],
  ['data-consistency.cy.js', 'CONS-001', '/poi/', 'header', false],
  ['data-consistency.cy.js', 'CONS-001', '/referencedata/', 'header', false],
];
const runIdPattern = /^\d{8}T\d{9}Z-[0-9a-f]{8}$/;
const writeJson = (directory, name, value) => fs.writeFileSync(path.join(directory, name), JSON.stringify(value, null, 2) + '\n');
const readJson = (directory, name) => JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8'));
const numberOrNull = value => Number.isFinite(value) && value >= 0 ? value : null;

const relationshipFields = ['checked', 'matched', 'unknown', 'null', 'missing', 'unexpectedType', 'unchecked'];

function sanitizeRelationshipCounts(id, counts) {
  const expected = relationshipGroups.find(group => group.id === id)?.relationships;
  if (!expected || !Array.isArray(counts) || counts.length !== expected.length) {
    throw new Error('Unexpected relationship evidence inventory');
  }
  return expected.map(({ path, collection }) => {
    const matches = counts.filter(row => row?.path === path && row.collection === collection);
    const row = matches[0];
    if (matches.length !== 1 || relationshipFields.some(field => !Number.isSafeInteger(row[field]) || row[field] < 0)
      || row.checked !== row.matched + row.unknown
      || row.coverage !== (row.checked ? 'Established' : 'Insufficient')) {
      throw new Error('Invalid relationship evidence counts');
    }
    return { path, collection, ...Object.fromEntries(relationshipFields.map(field => [field, row[field]])), coverage: row.coverage };
  });
}

function metricBase({ spec, scenario, endpoint, query = {} }, runId) {
  const expected = requests.find(([s, id, e]) => s === spec && id === scenario && e === endpoint);
  if (!expected) throw new Error('Unexpected API metric identity');
  const [, , , authentication, performanceApplies] = expected;
  const parameters = {};
  for (const name of ['latitude', 'longitude', 'distance', 'maxresults']) {
    if (Number.isFinite(query[name])) parameters[name] = query[name];
  }
  for (const name of ['compact', 'verbose']) {
    if (typeof query[name] === 'boolean') parameters[name] = query[name];
  }
  if (['GB', 'MD'].includes(query.countrycode)) parameters.countrycode = query.countrycode;
  if (query.distanceunit === 'KM') parameters.distanceunit = 'KM';
  if (query.output === 'json') parameters.output = 'json';
  return {
    runId, spec, scenario, endpoint, method: 'GET', authentication, parameters, performanceApplies,
    thresholdMs: performanceApplies ? 1000 : null,
  };
}

function finishMetric(base, result = {}) {
  const { status, contentType, duration, count, relayError, threshold } = result;
  const outcome = ['missing-key', 'upstream-failure'].includes(relayError) ? relayError : null;
  const httpStatus = !outcome && Number.isInteger(status) && status >= 100 && status <= 599 ? status : null;
  const durationMs = numberOrNull(duration);
  const performanceRan = base.performanceApplies && !outcome && threshold === 1000 && durationMs !== null
    && (base.endpoint === '/poi/' || httpStatus === 200);
  return {
    ...base,
    httpStatus,
    contentType: !outcome && ['application/json', 'text/plain', 'application/octet-stream'].includes(contentType)
      ? contentType : null,
    durationMs,
    performanceOutcome: performanceRan ? (durationMs < 1000 ? 'Passed' : 'Failed') : null,
    poiCount: base.endpoint === '/poi/' && httpStatus === 200 ? numberOrNull(count) : null,
    referenceCollectionCount: base.endpoint === '/referencedata/' && httpStatus === 200 ? numberOrNull(count) : null,
    transportOutcome: outcome ? 'Failed' : httpStatus === null ? 'Incomplete' : 'Response received',
    errorClassification: outcome ?? (httpStatus === null ? 'no-response-recorded' : null),
  };
}

function registerApiEvidence(on) {
  const runId = process.env.OCM_REPORT_RUN_ID;
  const active = new Map();
  const directory = runIdPattern.test(runId ?? '') ? path.join(root, runId) : null;
  if (runId && (!directory || readJson(directory, 'run.json').runId !== runId)) {
    throw new Error('Invalid API evidence run');
  }
  on('task', {
    'api:relationshipCoverage'({ id, counts }) {
      if (!directory) return null;
      const record = { runId, id, counts: sanitizeRelationshipCounts(id, counts) };
      const filename = path.join(directory, 'relationships', id + '.json');
      fs.writeFileSync(filename, JSON.stringify(record, null, 2) + '\n', { flag: 'wx' });
      return null;
    },
    'api:metricStart'(identity) {
      if (!directory) return null;
      const base = metricBase(identity, runId);
      const id = [base.spec, base.scenario, base.endpoint.replaceAll('/', '')].join('-');
      const filename = path.join(directory, 'http', id + '.json');
      fs.writeFileSync(filename, JSON.stringify(finishMetric(base), null, 2) + '\n', { flag: 'wx' });
      active.set(id, { base, filename });
      return id;
    },
    'api:metricFinish'({ id, result }) {
      if (id === null) return null;
      const metric = active.get(id);
      if (!metric) throw new Error('API evidence request was not initialized');
      const temporary = metric.filename + '.tmp';
      fs.writeFileSync(temporary, JSON.stringify(finishMetric(metric.base, result), null, 2) + '\n');
      fs.renameSync(temporary, metric.filename);
      active.delete(id);
      return null;
    },
  });
}

module.exports = { root, inventory, requests, runIdPattern, writeJson, readJson, metricBase, finishMetric, registerApiEvidence, sanitizeRelationshipCounts, relationshipFields };
