const assert = require('node:assert/strict');
const { test } = require('node:test');
const { buildReferenceIndexes, inspectRelationships, relationshipGroups } = require('../cypress/support/data-consistency-assertions');
const { sanitizeRelationshipCounts } = require('../scripts/api-evidence');

const reference = Object.fromEntries(relationshipGroups.flatMap(group =>
  group.relationships.map(({ collection }) => [collection, [{ ID: 1 }]])));
const poi = {
  AddressInfo: { CountryID: 1 }, OperatorID: 1, DataProviderID: 1, UsageTypeID: 1, StatusTypeID: 1,
  Connections: [{ ConnectionTypeID: 1, StatusTypeID: 1 }],
};
const inspect = (pois, group = 1, data = reference) =>
  inspectRelationships(pois, buildReferenceIndexes(data), relationshipGroups[group]);

test('all seven relationships independently establish coverage', () => {
  const groups = relationshipGroups.map((_, i) => inspect([poi], i));
  assert.equal(groups.flatMap(group => group.counts).length, 7);
  for (const result of groups) {
    assert.deepEqual(result.issues, []);
    assert.deepEqual(result.coverageIssues, []);
    assert.ok(result.counts.every(row => row.checked === 1 && row.matched === 1));
  }
});

for (const [value, counter] of [[undefined, 'missing'], [null, 'null']]) {
  test('REV-001: entirely ' + counter + ' optional relationship fails coverage only', () => {
    const result = inspect([{ ...poi, OperatorID: value }]);
    assert.deepEqual(result.issues, []);
    assert.match(result.coverageIssues[0], /Insufficient.*OperatorID/);
    assert.equal(result.counts[0][counter], 1);
    assert.equal(result.counts[1].coverage, 'Established');
  });
}

test('optional null and missing values coexist with eligible occurrences', () => {
  const result = inspect([{ ...poi, OperatorID: null }, { ...poi, OperatorID: undefined }, poi]);
  assert.deepEqual(result.issues, []);
  assert.deepEqual(result.coverageIssues, []);
  assert.deepEqual([result.counts[0].null, result.counts[0].missing, result.counts[0].matched], [1, 1, 1]);
});

test('unknown identifiers are counted without disclosing their value', () => {
  const result = inspect([{ ...poi, OperatorID: 987654 }]);
  assert.equal(result.counts[0].unknown, 1);
  assert.match(result.issues[0], /does not resolve/);
  assert.doesNotMatch(JSON.stringify(result), /987654/);
});

test('invalid identifier types are contract issues', () => {
  const result = inspect([{ ...poi, OperatorID: '1' }]);
  assert.equal(result.counts[0].unexpectedType, 1);
  assert.match(result.issues[0], /integer/);
});

test('empty reference index leaves an identifier unchecked', () => {
  const result = inspect([poi], 1, { ...reference, Operators: [] });
  assert.equal(result.counts[0].unchecked, 1);
  assert.match(result.issues.join(), /non-empty reference array/);
  assert.equal(result.coverageIssues.length, 1);
});

test('duplicate reference ID fails lookup integrity', () => {
  const result = inspect([poi], 1, { ...reference, Operators: [{ ID: 1 }, { ID: 1 }] });
  assert.match(result.issues.join(), /repeats a reference ID/);
  assert.equal(result.counts[0].matched, 1);
});

test('empty POI array establishes no coverage', () => {
  const result = inspect([]);
  assert.deepEqual(result.issues, []);
  assert.equal(result.coverageIssues.length, 2);
});

test('malformed connection arrays and entries fail contract checks', () => {
  const result = inspect([{ ...poi, Connections: {} }, { ...poi, Connections: [null, 3, []] }], 3);
  assert.match(result.issues.join(), /must be an array/);
  assert.equal(result.issues.filter(issue => issue.endsWith('must be an object')).length, 3);
  assert.equal(result.coverageIssues.length, 2);
});

test('relationship recorder projects only allowlisted fields', () => {
  const counts = inspect([poi]).counts;
  counts[0].rawIdentifier = 'synthetic-value';
  assert.doesNotMatch(JSON.stringify(sanitizeRelationshipCounts('CONS-002', counts)), /synthetic-value/);
  assert.throws(() => sanitizeRelationshipCounts('CONS-002', [{ ...counts[0], matched: 8 }, counts[1]]));
});
