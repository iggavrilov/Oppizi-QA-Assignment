const fs = require('node:fs');
const path = require('node:path');
const { SaxesParser } = require('saxes');

const counts = { tests: 'testcase', failures: 'failure', errors: 'error', skipped: 'skipped' };

function parseJUnit(xml) {
  const parser = new SaxesParser();
  const stack = [];
  const specs = new Set();
  const tests = new Map();
  function invalid() { throw new Error('Invalid JUnit evidence'); }
  parser.on('doctype', invalid);
  parser.on('error', invalid);
  const checkText = text => {
    if (text.trim() && !['failure', 'error', 'skipped'].includes(stack.at(-1)?.name)) invalid();
  };
  parser.on('text', checkText);
  parser.on('cdata', checkText);
  parser.on('opentag', ({ name, attributes }) => {
    const parent = stack.at(-1);
    const allowed = {
      testsuites: ['testsuite'],
      testsuite: ['testsuite', 'testcase'],
      testcase: ['failure', 'error', 'skipped'],
    };
    if (parent ? !allowed[parent.name]?.includes(name) : name !== 'testsuites') invalid();
    const node = { name, attributes, totals: { tests: 0, failures: 0, errors: 0, skipped: 0 } };
    if (name === 'testsuite' && Object.hasOwn(attributes, 'file')) {
      const file = attributes.file.replaceAll('\\', '/');
      if (!/^cypress\/e2e\/api\/[a-z-]+\.cy\.js$/.test(file)) invalid();
      specs.add(path.posix.basename(file));
    }
    if (name === 'testcase') {
      const id = /^(POI|REF|CONS)-\d{3}\b/.exec(attributes.classname ?? '')?.[0];
      if (!id || tests.has(id) || !new RegExp('(?:^|\\s)' + id + '\\b').test(attributes.name ?? '')) invalid();
      node.id = id;
      node.totals.tests = 1;
    }
    stack.push(node);
  });
  parser.on('closetag', () => {
    const node = stack.pop();
    const parent = stack.at(-1);
    if (node.name === 'testsuite' || node.name === 'testsuites') {
      for (const key of Object.keys(counts)) {
        const value = node.attributes[key];
        if (value === undefined && (key === 'errors' || key === 'skipped') && node.totals[key] === 0) continue;
        if (!/^\d+$/.test(value ?? '') || Number(value) !== node.totals[key]) invalid();
      }
    } else if (node.name === 'testcase') {
      const { failures, errors, skipped } = node.totals;
      if (failures + errors + skipped > 1 || tests.has(node.id)) invalid();
      tests.set(node.id, failures || errors ? 'failed' : skipped ? 'skipped' : 'passed');
    } else {
      parent.totals[Object.keys(counts).find(key => counts[key] === node.name)]++;
      return;
    }
    if (parent) for (const key of Object.keys(counts)) parent.totals[key] += node.totals[key];
  });
  parser.write(xml).close();
  if (specs.size !== 1) invalid();
  return { spec: [...specs][0], tests };
}

function validateJUnit(directory, suites) {
  const files = fs.readdirSync(directory).filter(name => name.endsWith('.xml'));
  const seen = new Set();
  if (files.length !== suites.length) throw new Error('Unexpected JUnit inventory');
  for (const name of files) {
    if (!/^api-[\w-]+\.xml$/.test(name)) throw new Error('Unexpected JUnit filename');
    const file = path.join(directory, name);
    if (fs.statSync(file).size > 1024 * 1024) throw new Error('Oversized JUnit document');
    const { spec, tests } = parseJUnit(fs.readFileSync(file, 'utf8'));
    const expected = suites.find(([fileName]) => fileName === spec)?.[1];
    if (!expected || seen.has(spec) || tests.size !== expected.length
      || expected.some(test => {
        const state = test.state === 'pending' ? 'skipped' : test.state;
        return tests.get(test.id) !== state;
      })) throw new Error('JUnit and Cypress summaries disagree');
    seen.add(spec);
  }
}

module.exports = { validateJUnit };
