const fs = require('node:fs');
const path = require('node:path');
const { root, inventory, requests, runIdPattern, readJson, sanitizeRelationshipCounts, relationshipFields } = require('./api-evidence');
const { validateJUnit } = require('./junit-evidence');

const states = ['passed', 'failed', 'pending', 'skipped', 'unknown'];
const duration = value => Number.isFinite(value) && value >= 0 ? value : 'Not Available';
const showStatus = value => Number.isInteger(value) && value >= 100 && value <= 599 ? value : 'Not Available';
const showDate = value => typeof value === 'string' && /^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(value) ? value : 'Not Available';
const showVersion = value => typeof value === 'string' && /^v?\d+\.\d+\.\d+$/.test(value) ? value : 'Not Available';
const rows = values => values.map(row => '| ' + row.join(' | ') + ' |').join('\n');

const historicalRunId = '20261203T082147962Z-626b085c';

function generateReport(runId, {
  evidenceRoot = root,
  curatedOutput = path.resolve(__dirname, '../reports/api-test-report.md'),
} = {}) {
  if (!runIdPattern.test(runId ?? '')) throw new Error('Supply a valid API evidence run ID.');
  const directory = path.join(evidenceRoot, runId);
  const metadata = readJson(directory, 'run.json');
  if (metadata.runId !== runId || !['live', 'synthetic'].includes(metadata.source)) throw new Error('Invalid run metadata.');
  const warnings = [];
  const historical = runId === historicalRunId && metadata.evidenceVersion === undefined;
  if (!historical && metadata.evidenceVersion !== 2) warnings.push('Expected corrected evidence format version 2.');
  const readOptional = (name, label) => {
    try { return readJson(directory, name); } catch {
      warnings.push(label + ' is missing or unreadable.');
      return null;
    }
  };
  const summary = readOptional('summary.json', 'Cypress summary');
  if (summary && (summary.runId !== runId || !Array.isArray(summary.specs)
    || typeof summary.completed !== 'boolean' || !Number.isInteger(summary.exitCode) || summary.exitCode < 0)) {
    throw new Error('Invalid or mismatched Cypress summary.');
  }
  if (summary && summary.specs.length !== Object.keys(inventory).length) warnings.push('Unexpected Cypress specification inventory.');
  const suites = Object.entries(inventory).map(([name, ids]) => {
    const results = (summary?.specs ?? []).filter(spec => spec?.name === name);
    const tests = results[0]?.tests ?? [];
    if (results.length !== 1 || !Array.isArray(tests) || tests.length !== ids.length) warnings.push(name + ' inventory is incomplete.');
    return [name, ids.map(id => {
      const matches = Array.isArray(tests) ? tests.filter(test => test?.id === id) : [];
      const match = matches[0];
      if (matches.length !== 1 || !states.includes(match.state)) return { id, state: 'Not Available', durationMs: null };
      return { id, state: match.state, durationMs: match.durationMs };
    })];
  });
  const tests = suites.flatMap(([, cases]) => cases);
  const count = state => tests.filter(test => test.state === state).length;

  try {
    validateJUnit(path.join(directory, 'junit'), suites);
  } catch {
    warnings.push('JUnit evidence is missing, invalid, or contradicts the Cypress summary.');
  }
  if (summary?.completed && summary.exitCode !== count('failed')) {
    warnings.push('Cypress exit code contradicts the recorded case outcomes.');
  }

  const relationshipRows = historical ? [] : inventory['data-consistency.cy.js'].flatMap(id => {
    const record = readOptional('relationships/' + id + '.json', id + ' relationship coverage');
    if (!record) return [];
    try {
      if (record.runId !== runId || record.id !== id) throw new Error('Mismatched relationship evidence');
      const counts = sanitizeRelationshipCounts(id, record.counts);
      if (counts.some(row => row.coverage !== 'Established' || row.unknown || row.unexpectedType || row.unchecked)) {
        warnings.push(id + ' contains insufficient or unsuccessful relationship evidence.');
      }
      return counts.map(row => [id, row.path, row.collection, ...relationshipFields.map(field => row[field]), row.coverage]);
    } catch {
      warnings.push(id + ' relationship evidence is invalid.');
      return [];
    }
  });

  const metrics = requests.map(([spec, scenario, endpoint, auth, applies]) => {
    const name = 'http/' + [spec, scenario, endpoint.replaceAll('/', '')].join('-') + '.json';
    const metric = readOptional(name, spec + ' ' + scenario + ' ' + endpoint + ' metric');
    const valid = metric?.runId === runId && metric.spec === spec && metric.scenario === scenario
      && metric.endpoint === endpoint && metric.authentication === auth && metric.performanceApplies === applies
      && metric.method === 'GET' && metric.thresholdMs === (applies ? 1000 : null)
      && ['Failed', 'Incomplete', 'Response received'].includes(metric.transportOutcome);
    if (metric && !valid) warnings.push(spec + ' ' + scenario + ' ' + endpoint + ' metric identity is invalid.');
    const value = valid ? metric : {};
    const status = showStatus(value.httpStatus);
    const actualDuration = duration(value.durationMs);
    const expectedStatus = ['none', 'invalid'].includes(auth) ? 403 : 200;
    const failure = value.transportOutcome !== 'Response received' || status !== expectedStatus || actualDuration === 'Not Available';
    const performance = applies && (endpoint === '/poi/' || status === 200) && actualDuration !== 'Not Available'
      && value.transportOutcome === 'Response received' ? (actualDuration < 1000 ? 'Passed' : 'Failed') : null;
    if (failure || (applies && (performance !== 'Passed' || value.performanceOutcome !== performance))) {
      warnings.push(spec + ' ' + scenario + ' ' + endpoint + ' has missing evidence or an unsuccessful request or timing result.');
    }
    return [spec, scenario, 'GET ' + endpoint, auth, status,
      ['application/json', 'text/plain', 'application/octet-stream'].includes(value.contentType) ? value.contentType : 'Not Available',
      actualDuration, applies ? 1000 : 'Not Applicable', applies ? performance ?? 'Not Available' : 'Not Applicable',
      duration(endpoint === '/poi/' ? value.poiCount : value.referenceCollectionCount),
      ['Failed', 'Incomplete', 'Response received'].includes(value.transportOutcome) ? value.transportOutcome : 'Not Available',
      ['missing-key', 'upstream-failure', 'no-response-recorded'].includes(value.errorClassification) ? value.errorClassification : '—'];
  });
  const complete = summary?.completed === true;
  const passed = complete && summary.exitCode === 0 && count('passed') === 15 && warnings.length === 0;
  const isLive = metadata.source === 'live';
  if (historical) return { passed, isLive, output: null };
  const curated = isLive && passed;
  const output = curated ? curatedOutput : path.join(directory, 'report.md');
  const link = (label, file) => '[' + label + '](' + path.relative(path.dirname(output), path.resolve(__dirname, '..', file)).replaceAll('\\', '/') + ')';
  const requirementRows = ['POI', 'REF'].flatMap(prefix => ['Status', 'Strict response time', 'JSON Schema', 'Business logic'].map((label, i) => {
    const id = 'API-' + prefix + '-00' + (i + 1);
    const name = prefix === 'POI' ? 'poi.cy.js' : 'reference-data.cy.js';
    const evidence = prefix === 'POI' ? inventory[name].slice(0, 5) : [inventory[name][i]];
    const outcomes = evidence.map(caseId => tests.find(test => test.id === caseId)?.state);
    const result = outcomes.every(state => state === 'passed') ? (warnings.length ? 'Passed in Cypress, evidence review required' : 'Passed') : outcomes.join(', ');
    return [id, 'V-' + id, label, name, evidence.join(', '), result];
  }));
  const report = `# Open Charge Map API Test Report

## Executive summary

Run \`${runId}\` is **${isLive ? 'live' : 'synthetic'}**. Result: **${passed ? 'Passed' : complete ? 'Failed or evidence incomplete' : 'Execution incomplete'}**. Cypress recorded ${count('passed')} passed, ${count('failed')} failed, ${count('pending')} pending, and ${count('skipped')} skipped out of 15 expected cases. Cypress exit code: ${summary?.exitCode ?? 'Not Available'}.

## Scope and execution environment

The suite covers GET /poi/ and GET /referencedata/ with header authentication, missing and invalid-key POI checks, and seven cross-endpoint relationships. The production relay forwards fresh requests to the fixed official HTTPS host. Framework smoke and exploratory requests are outside this run.

Started UTC: ${showDate(metadata.startedAt)}. Ended UTC: ${showDate(summary?.endedAt)}. Platform: ${['win32', 'linux', 'darwin'].includes(metadata.platform) ? metadata.platform : 'Not Available'}. Headless Electron with Node.js ${showVersion(metadata.node)}, Cypress ${showVersion(metadata.dependencies?.cypress)}, Ajv ${showVersion(metadata.dependencies?.ajv)} and ajv-formats ${showVersion(metadata.dependencies?.['ajv-formats'])}.

## Cypress results

| Spec | Passed | Failed | Pending | Skipped | Unavailable |
| --- | ---: | ---: | ---: | ---: | ---: |
${rows(suites.map(([name, cases]) => [name, ...['passed', 'failed', 'pending', 'skipped'].map(state => cases.filter(test => test.state === state).length), cases.filter(test => !['passed', 'failed', 'pending', 'skipped'].includes(test.state)).length]))}

| Spec | Case | State | Cypress test duration (ms) |
| --- | --- | --- | ---: |
${rows(suites.flatMap(([name, cases]) => cases.map(test => [name, test.id, test.state, duration(test.durationMs)])))}

## HTTP observations

Cypress response duration includes local relay overhead and upstream response consumption. The performance verdict reflects the measured duration against the strict threshold on applicable requests. The Cypress test results above record assertion execution.

| Spec | Scenario | Operation | Auth | HTTP | Media type | Response duration (ms) | Threshold (ms) | Performance | POIs or collections | Transport | Error class |
| --- | --- | --- | --- | --- | --- | ---: | ---: | --- | ---: | --- | --- |
${rows(metrics)}

## Mandatory requirement coverage

| Requirement | Verification ID | Check | Spec | Cases | Execution |
| --- | --- | --- | --- | --- | --- |
${rows(requirementRows)}

## Enhancements and observations

### Cross-endpoint relationship evidence

Coverage is established when at least one eligible integer identifier is checked against its lookup. The Cypress cases separately enforce contract validity and identifier resolution.

| Case | Relationship path | Reference collection | Checked | Matched | Unknown | Null | Missing | Unexpected type | Unchecked | Coverage |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
${rows(relationshipRows)}


POI-006 and POI-007 cover missing and invalid API keys. CONS-001 through CONS-004 cover lookup consistency. The case table records their outcomes. OBS-API-001 remains open. Its exploratory latitude 91 request returned HTTP 200 with one POI in 210.43 ms using Node.js fetch. This run does not recheck that request. The published contract does not specify a rejection status. Clarify whether out-of-range coordinates must be rejected before turning this observation into an assertion, as an unexpected match can affect geolocation filtering and campaign planning.

## Limitations and readiness

${warnings.length ? warnings.map(warning => '- ' + warning).join('\n') : 'The expected result inventory, HTTP metrics and JUnit evidence were present.'}

${passed && isLive ? 'The selected consolidated live run is ready for evidence review.' : 'The selected run does not establish final live readiness.'} The historical consolidated run 20261203T082147962Z-626b085c preceded these corrections and did not record per-relationship counts. Synthetic executions and exploratory measurements are separate evidence.

## Reproduce and review

Use npm ci, the credential setup and the run-ID commands in the ${link('API automation guide', 'docs/API_AUTOMATION_GUIDE.md')}. See the ${link('traceability matrix', 'docs/TRACEABILITY_MATRIX.md')}, ${link('POI spec', 'cypress/e2e/api/poi.cy.js')}, ${link('Reference Data spec', 'cypress/e2e/api/reference-data.cy.js')}, ${link('consistency spec', 'cypress/e2e/api/data-consistency.cy.js')}, and ${link('exploration report', 'reports/api-exploration-report.md')}.
`;
  fs.writeFileSync(path.join(directory, 'report.md'), curated
    ? report.replace(/\]\(([^)]+)\)/g, (_, target) => '](' + path.relative(directory, path.resolve(path.dirname(output), target)).replaceAll('\\', '/') + ')')
    : report);
  if (curated) fs.writeFileSync(output, report);
  return { passed, isLive, output };
}

if (require.main === module) {
  try {
    const result = generateReport(process.argv[2]);
    if (result.output) console.log('API report: ' + result.output);
    else if (result.passed) console.log('Historical evidence checked in place. Relationship counts were not recorded.');
    else console.error('Historical evidence did not pass validation. Existing evidence was preserved.');
    if (!result.passed) process.exitCode = 1;
  } catch {
    console.error('Could not generate an API report. Check the selected run ID and evidence files.');
    process.exitCode = 1;
  }
}

module.exports = { generateReport };
