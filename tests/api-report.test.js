const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');
const { inventory, requests, metricBase, finishMetric, writeJson } = require('../scripts/api-evidence');
const { generateReport } = require('../scripts/generate-api-report');
const { relationshipGroups } = require('../cypress/support/data-consistency-assertions');

const runId = '20261204T000000000Z-abcdef12';
const poiSpec = 'poi.cy.js';

function fixture(t, { source = 'synthetic', firstState = 'passed', exitCode = 0, completed = true, timing = 999 } = {}) {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), 'oppizi-report-unit-'));
  t.after(() => fs.rmSync(project, { recursive: true, force: true }));
  const evidenceRoot = path.join(project, 'reports', 'raw', 'api-runs');
  const directory = path.join(evidenceRoot, runId);
  const locate = name => path.join(directory, name);
  for (const name of ['junit', 'http', 'relationships']) fs.mkdirSync(locate(name), { recursive: true });
  writeJson(directory, 'run.json', { runId, source, evidenceVersion: 2 });
  const specs = Object.entries(inventory).map(([name, ids]) => ({
    name, tests: ids.map(id => ({ id, state: id === 'POI-001' ? firstState : 'passed' })),
  }));
  writeJson(directory, 'summary.json', { runId, completed, exitCode, specs });
  function writeJUnit(spec, outcome = '', ids = inventory[spec], association = spec) {
    const counters = `tests="${ids.length}" failures="${Number(outcome === 'failure')}" errors="${Number(outcome === 'error')}" skipped="${Number(outcome === 'skipped')}"`;
    const cases = ids.map((id, i) => `<testcase classname="${id} case" name="suite ${id} case">${i === 0 && outcome ? '<' + outcome + '/>' : ''}</testcase>`).join('');
    fs.writeFileSync(locate('junit/api-' + spec.replace('.cy.js', '') + '.xml'),
      `<testsuites ${counters}><testsuite file="cypress/e2e/api/${association}" ${counters}><testsuite ${counters}>${cases}</testsuite></testsuite></testsuites>`);
  }
  for (const name of Object.keys(inventory)) writeJUnit(name);
  for (const [spec, scenario, endpoint, auth] of requests) {
    const metric = finishMetric(metricBase({ spec, scenario, endpoint }, runId), {
      status: auth === 'header' ? 200 : 403, duration: timing, threshold: 1000,
    });
    writeJson(directory, 'http/' + [spec, scenario, endpoint.replaceAll('/', '')].join('-') + '.json', metric);
  }
  for (const { id, relationships } of relationshipGroups) writeJson(directory, 'relationships/' + id + '.json', {
    runId, id, counts: relationships.map(({ path, collection }) => ({
      path, collection, checked: 1, matched: 1, unknown: 0, null: 0, missing: 0, unexpectedType: 0, unchecked: 0, coverage: 'Established',
    })),
  });
  const curatedOutput = path.join(project, 'reports', 'api-test-report.md');
  fs.writeFileSync(curatedOutput, 'Preserve historical report');
  return {
    project, locate, writeJUnit, curatedOutput,
    generate: () => generateReport(runId, { evidenceRoot, curatedOutput }),
  };
}

function assertRejected(f) {
  const result = f.generate();
  assert.equal(result.passed, false);
  assert.doesNotMatch(fs.readFileSync(result.output, 'utf8'), /Result: \*\*Passed\*\*/);
  assert.equal(fs.readFileSync(f.curatedOutput, 'utf8'), 'Preserve historical report');
}

test('complete nested JUnit passes and all seven relationship rows are reported', t => {
  const result = fixture(t).generate();
  assert.equal(result.passed, true);
  const report = fs.readFileSync(result.output, 'utf8');
  for (const { id, relationships } of relationshipGroups) {
    for (const { path, collection } of relationships) assert.ok(report.includes(`| ${id} | ${path} | ${collection} |`));
  }
});

test('REV-002: a JUnit failure with matching counters contradicts a passing summary and the CLI exits nonzero', t => {
  const f = fixture(t, { source: 'live' });
  f.writeJUnit(poiSpec, 'failure');
  assertRejected(f);
  for (const file of ['scripts/generate-api-report.js', 'scripts/junit-evidence.js', 'scripts/api-evidence.js', 'cypress/support/data-consistency-assertions.js']) {
    fs.mkdirSync(path.dirname(path.join(f.project, file)), { recursive: true });
    fs.copyFileSync(path.resolve(__dirname, '..', file), path.join(f.project, file));
  }
  const cli = spawnSync(process.execPath, ['scripts/generate-api-report.js', runId], {
    cwd: f.project, encoding: 'utf8', env: { ...process.env, NODE_PATH: path.resolve(__dirname, '../node_modules') },
  });
  assert.equal(cli.status, 1, cli.stderr);
  assert.match(cli.stdout, /API report:/);
  assert.equal(fs.readFileSync(f.curatedOutput, 'utf8'), 'Preserve historical report');
});

for (const [element, state, code] of [['failure', 'failed', 1], ['error', 'failed', 1], ['skipped', 'pending', 0]]) {
  test('consistent JUnit ' + element + ' cannot produce a passing report', t => {
    const f = fixture(t, { firstState: state, exitCode: code });
    f.writeJUnit(poiSpec, element);
    assertRejected(f);
    assert.doesNotMatch(fs.readFileSync(f.locate('report.md'), 'utf8'), /JUnit evidence is missing/);
  });
}

const junitFile = 'junit/api-poi.xml';
for (const [label, mutate] of [
  ['malformed XML', f => fs.appendFileSync(f.locate(junitFile), '<broken')],
  ['DTD', f => {
    const file = f.locate(junitFile);
    fs.writeFileSync(file, '<!DOCTYPE testsuites SYSTEM "file:///unread">' + fs.readFileSync(file));
  }],
  ['false aggregate counter', f => {
    const file = f.locate(junitFile);
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('tests="7"', 'tests="14"'));
  }],
  ['unexpected ID', f => f.writeJUnit(poiSpec, '', ['POI-999', ...inventory[poiSpec].slice(1)])],
  ['duplicate ID', f => f.writeJUnit(poiSpec, '', ['POI-002', ...inventory[poiSpec].slice(1)])],
  ['missing ID', f => f.writeJUnit(poiSpec, '', inventory[poiSpec].slice(1))],
  ['wrong spec', f => f.writeJUnit(poiSpec, '', inventory[poiSpec], 'reference-data.cy.js')],
  ['missing JUnit file', f => fs.unlinkSync(f.locate(junitFile))],
  ['missing summary', f => fs.unlinkSync(f.locate('summary.json'))],
  ['missing relationship evidence', f => fs.unlinkSync(f.locate('relationships/CONS-002.json'))],
]) {
  test(label + ' cannot produce a passing report', t => {
    const f = fixture(t);
    mutate(f);
    assertRejected(f);
  });
}

test('incomplete Cypress execution cannot pass', t => assertRejected(fixture(t, { completed: false })));
test('exactly 1000 ms fails metric recording and report validation', t => {
  const f = fixture(t, { timing: 1000 });
  const metric = JSON.parse(fs.readFileSync(f.locate('http/poi.cy.js-POI-001-poi.json')));
  assert.equal(metric.performanceOutcome, 'Failed');
  assertRejected(f);
});
