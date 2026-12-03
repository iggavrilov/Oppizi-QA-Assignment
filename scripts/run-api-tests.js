const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { root, inventory, writeJson } = require('./api-evidence');

async function runApiTests({ source = 'live', run = options => require('cypress').run(options) } = {}) {
  const runId = new Date().toISOString().replace(/[-:.]/g, '') + '-' + randomUUID().slice(0, 8);
  const directory = path.join(root, runId);
  fs.mkdirSync(root, { recursive: true });
  fs.mkdirSync(directory);
  fs.mkdirSync(path.join(directory, 'http'));
  fs.mkdirSync(path.join(directory, 'junit'));
  fs.mkdirSync(path.join(directory, 'relationships'));
  writeJson(directory, 'run.json', {
    runId, source, evidenceVersion: 2, startedAt: new Date().toISOString(), platform: process.platform, node: process.version,
    dependencies: require('../package.json').devDependencies,
  });
  console.log('API evidence run ID: ' + runId);
  const previous = process.env.OCM_REPORT_RUN_ID;
  process.env.OCM_REPORT_RUN_ID = runId;
  let summary = { runId, completed: false, exitCode: 1, specs: [], failure: 'Cypress did not complete' };
  try {
    const result = await run({
      project: path.resolve(__dirname, '..'), browser: 'electron', headed: false, record: false,
      spec: Object.keys(inventory).map(name => 'cypress/e2e/api/' + name),
      reporter: 'junit',
      reporterOptions: { mochaFile: path.join(directory, 'junit', 'api-[hash].xml') },
    });
    if (Array.isArray(result.runs)) {
      summary = {
        runId,
        completed: result.runs.every(entry => !entry.error) && result.runs.length === Object.keys(inventory).length,
        exitCode: Number.isInteger(result.totalFailed) ? result.totalFailed : 1,
        endedAt: new Date().toISOString(),
        specs: result.runs.map(entry => ({
          name: path.basename(entry.spec.name),
          tests: (entry.tests ?? []).map(test => ({
            id: test.title.at(-1)?.match(/^(?:POI|REF|CONS)-\d{3}/)?.[0] ?? null,
            state: ['passed', 'failed', 'pending', 'skipped'].includes(test.state) ? test.state : 'unknown',
            durationMs: Number.isFinite(test.duration) ? test.duration : null,
          })),
        })).filter(entry => Object.hasOwn(inventory, entry.name)),
      };
      if (!summary.completed && summary.exitCode === 0) summary.exitCode = 1;
    } else if (Number.isInteger(result.failures) && result.failures > 0) {
      summary.exitCode = result.failures;
    }
  } catch {
    console.error('Cypress execution failed. Any partial evidence was retained.');
  } finally {
    if (previous === undefined) delete process.env.OCM_REPORT_RUN_ID;
    else process.env.OCM_REPORT_RUN_ID = previous;
    writeJson(directory, 'summary.json', summary);
  }
  return summary.exitCode;
}

if (require.main === module) {
  runApiTests().then(code => { process.exitCode = code; }).catch(() => {
    console.error('Could not initialize or save API execution evidence.');
    process.exitCode = 1;
  });
}

module.exports = { runApiTests };
