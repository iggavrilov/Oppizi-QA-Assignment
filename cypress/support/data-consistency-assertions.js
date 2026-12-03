const relationshipGroups = [
  { id: 'CONS-001', title: 'resolves country references', relationships: [
    { path: 'AddressInfo.CountryID', collection: 'Countries', required: true },
  ] },
  { id: 'CONS-002', title: 'resolves operator and provider references', relationships: [
    { path: 'OperatorID', collection: 'Operators', nullable: true },
    { path: 'DataProviderID', collection: 'DataProviders' },
  ] },
  { id: 'CONS-003', title: 'resolves usage and POI status references', relationships: [
    { path: 'UsageTypeID', collection: 'UsageTypes', nullable: true },
    { path: 'StatusTypeID', collection: 'StatusTypes', nullable: true },
  ] },
  { id: 'CONS-004', title: 'resolves connection type and connection status references', relationships: [
    { path: 'Connections[].ConnectionTypeID', collection: 'ConnectionTypes', nullable: true },
    { path: 'Connections[].StatusTypeID', collection: 'StatusTypes', nullable: true },
  ] },
];

function buildReferenceIndexes(reference) {
  const indexes = new Map();
  const collections = new Set(relationshipGroups.flatMap(group =>
    group.relationships.map(({ collection }) => collection)));
  for (const collection of collections) {
    const rows = reference?.[collection];
    const ids = new Set();
    const issues = [];
    if (!Array.isArray(rows) || rows.length === 0) {
      issues.push(collection + ' must be a non-empty reference array');
    } else {
      rows.forEach((row, index) => {
        if (!Number.isInteger(row?.ID)) issues.push(collection + '[' + index + '] lacks an integer ID');
        else if (ids.has(row.ID)) issues.push(collection + '[' + index + '] repeats a reference ID');
        else ids.add(row.ID);
      });
    }
    indexes.set(collection, { ids, issues });
  }
  return indexes;
}

function inspectRelationships(pois, indexes, group) {
  const issues = new Set();
  if (!Array.isArray(pois)) issues.add('Expected a POI array');
  const records = Array.isArray(pois) ? pois : [];
  const counts = group.relationships.map(({ path, collection, required, nullable }) => {
    const index = indexes.get(collection);
    for (const issue of index?.issues ?? []) issues.add(issue);
    const result = { path, collection, checked: 0, matched: 0, unknown: 0, null: 0, missing: 0, unexpectedType: 0, unchecked: 0 };
    function inspect(value, location) {
      const label = location + ' ' + path;
      if (value === undefined) {
        result.missing++;
        if (required) issues.add(label + ' is required');
      } else if (value === null) {
        result.null++;
        if (!nullable) issues.add(label + ' cannot be null');
      } else if (!Number.isInteger(value)) {
        result.unexpectedType++;
        issues.add(label + ' must be an integer');
      } else if (!index?.ids.size) {
        result.unchecked++;
        issues.add(collection + ' has no usable reference index');
      } else {
        result.checked++;
        if (index.ids.has(value)) result.matched++;
        else {
          result.unknown++;
          issues.add(label + ' does not resolve in ' + collection);
        }
      }
    }

    records.forEach((poi, poiIndex) => {
      const location = 'POI[' + poiIndex + ']';
      if (path.startsWith('Connections[].')) {
        const field = path.slice('Connections[].'.length);
        if (poi?.Connections === undefined) return;
        if (!Array.isArray(poi.Connections)) {
          issues.add(location + ' Connections must be an array when present');
          return;
        }
        poi.Connections.forEach((row, rowIndex) => {
          const connection = location + ' connection[' + rowIndex + ']';
          if (!row || typeof row !== 'object' || Array.isArray(row)) {
            issues.add(connection + ' must be an object');
            return;
          }
          inspect(row[field], connection);
        });
      } else {
        const value = path === 'AddressInfo.CountryID' ? poi?.AddressInfo?.CountryID : poi?.[path];
        inspect(value, location);
      }
    });
    const coverage = result.checked === 0 ? 'Insufficient' : 'Established';
    return { ...result, coverage };
  });
  const coverageIssues = counts.filter(result => result.coverage === 'Insufficient')
    .map(result => 'Insufficient verification coverage for ' + result.path + ': no eligible identifiers checked');
  return { issues: [...issues], coverageIssues, counts };
}

module.exports = { buildReferenceIndexes, inspectRelationships, relationshipGroups };
