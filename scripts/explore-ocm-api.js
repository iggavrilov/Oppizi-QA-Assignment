const { performance } = require('node:perf_hooks');
const { randomUUID } = require('node:crypto');

const base = 'https://api.openchargemap.io/v3/';
const scenarios = [
  ['EXP-POI-001', 'poi/', 'query', { countrycode: 'GB', maxresults: 10, compact: false, verbose: true }],
  ['EXP-POI-002', 'poi/', 'header', { latitude: 51.5074, longitude: -0.1278, distance: 10, distanceunit: 'KM', countrycode: 'GB', maxresults: 10, compact: false, verbose: true }],
  ['EXP-POI-003', 'poi/', 'header', { countrycode: 'GB', maxresults: 1 }],
  ['EXP-POI-004', 'poi/', 'header', { countrycode: 'MD', maxresults: 5 }],
  ['EXP-POI-005', 'poi/', 'header', { latitude: 0, longitude: -140, distance: 10, distanceunit: 'KM', maxresults: 5 }],
  ['EXP-REF-001', 'referencedata/', 'header', {}],
  ['EXP-POI-006', 'poi/', 'header', { latitude: 91, longitude: -0.1278, distance: 10, distanceunit: 'KM', maxresults: 1 }],
  ['EXP-AUTH-001', 'poi/', 'none', { countrycode: 'GB', maxresults: 1 }],
  ['EXP-AUTH-002', 'poi/', 'synthetic-invalid', { countrycode: 'GB', maxresults: 1 }],
];
const relationships = [
  ['AddressInfo.CountryID', 'Countries', poi => [poi?.AddressInfo?.CountryID]],
  ['OperatorID', 'Operators', poi => [poi?.OperatorID]],
  ['Connections[].ConnectionTypeID', 'ConnectionTypes', poi => connections(poi).map(row => row?.ConnectionTypeID)],
  ['StatusTypeID', 'StatusTypes', poi => [poi?.StatusTypeID]],
  ['Connections[].StatusTypeID', 'StatusTypes', poi => connections(poi).map(row => row?.StatusTypeID)],
  ['UsageTypeID', 'UsageTypes', poi => [poi?.UsageTypeID]],
  ['DataProviderID', 'DataProviders', poi => [poi?.DataProviderID]],
];
const connections = poi => Array.isArray(poi?.Connections) ? poi.Connections : [];
const typeOf = value => value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
const isObject = value => value !== null && typeOf(value) === 'object';

function fieldSummary(rows, safeName) {
  const fields = new Map();
  for (const row of rows.filter(isObject)) {
    for (const [name, value] of Object.entries(row)) {
      if (!safeName(name) || (fields.size >= 100 && !fields.has(name))) continue;
      if (!fields.has(name)) fields.set(name, { field: name, present: 0, null: 0, types: new Set() });
      const field = fields.get(name);
      field.present++;
      field.null += Number(value === null);
      field.types.add(typeOf(value));
    }
  }
  return [...fields.values()].map(({ field, present, null: nullable, types }) => ({
    field, types: [...types].sort(), missing: rows.length - present, null: nullable,
  }));
}

function summarizeReference(body, safeName) {
  return Object.entries(body).filter(([name, value]) => safeName(name) && Array.isArray(value))
    .slice(0, 100).map(([collection, rows]) => {
      const ids = rows.map(row => row?.ID).filter(Number.isInteger);
      const fields = fieldSummary(rows, safeName);
      return {
        collection, size: rows.length, integerIds: ids.length,
        duplicateIdOccurrences: ids.length - new Set(ids).size,
        identifierFields: fields.filter(({ field }) => /^id$/i.test(field)).map(({ field }) => field),
        displayNameFields: fields.filter(({ field }) => /^(title|name|description|formalname)$/i.test(field)).map(({ field }) => field),
        fields,
      };
    });
}

function distanceKm(lat1, lon1, lat2, lon2) {
  const rad = degrees => degrees * Math.PI / 180;
  const a = Math.sin(rad(lat2 - lat1) / 2) ** 2
    + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 6371.0088 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
}

function summarizePoi(rows, params, safeName) {
  const addresses = rows.map(row => row?.AddressInfo);
  const coordinates = addresses.filter(address => Number.isFinite(address?.Latitude)
    && Math.abs(address.Latitude) <= 90 && Number.isFinite(address?.Longitude)
    && Math.abs(address.Longitude) <= 180);
  const business = { exceedsLimit: rows.length > params.maxresults, validCoordinatePairs: coordinates.length };
  if (params.countrycode) {
    const codes = addresses.map(address => address?.Country?.ISOCode).filter(code => typeof code === 'string');
    business.countryCodesAvailable = codes.length;
    business.countryCodeMismatches = codes.filter(code => code.toUpperCase() !== params.countrycode).length;
  }
  if (params.distance && Math.abs(params.latitude) <= 90) {
    const distances = coordinates.map(address =>
      distanceKm(params.latitude, params.longitude, address.Latitude, address.Longitude));
    business.distanceChecks = distances.length;
    business.outsideRequestedRadius = distances.filter(distance => distance > params.distance).length;
  }
  return {
    fields: fieldSummary(rows, safeName),
    addressFields: fieldSummary(addresses.filter(isObject), safeName),
    connectionFields: fieldSummary(rows.flatMap(connections), safeName),
    business,
  };
}

function crossReference(rows, reference) {
  return relationships.map(([field, collection, values]) => {
    const available = Array.isArray(reference?.[collection]);
    const ids = new Set(available ? reference[collection].map(row => row?.ID).filter(Number.isInteger) : []);
    const counts = { matched: 0, unknown: 0, missing: 0, null: 0, unexpectedType: 0, unchecked: 0 };
    for (const value of rows.flatMap(values)) {
      if (value === undefined) counts.missing++;
      else if (value === null) counts.null++;
      else if (!Number.isInteger(value)) counts.unexpectedType++;
      else if (!available) counts.unchecked++;
      else if (ids.has(value)) counts.matched++;
      else counts.unknown++;
    }
    return { field, collection, referenceCollectionAvailable: available, ...counts };
  });
}

async function explore([scenarioId, endpoint, authentication, query], key, invalidKey, safeName) {
  const parameters = endpoint === 'poi/' ? { ...query, output: 'json' } : query;
  const result = { scenarioId, endpoint, authentication, parameters };
  const url = new URL(endpoint, base);
  for (const [name, value] of Object.entries(parameters)) url.searchParams.set(name, String(value));
  const headers = { Accept: 'application/json', 'User-Agent': 'Oppizi-QA-Assignment/1.0' };
  if (authentication === 'query') url.searchParams.set('key', key);
  if (authentication === 'header') headers['X-API-Key'] = key;
  if (authentication === 'synthetic-invalid') headers['X-API-Key'] = invalidKey;

  const started = performance.now();
  const signal = AbortSignal.timeout(15000);
  let content;
  try {
    const response = await fetch(url, { method: 'GET', headers, redirect: 'manual', signal });
    result.httpStatus = response.status;
    const mime = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    result.contentType = mime && /^[a-z0-9.+_-]+\/[a-z0-9.+_-]+$/.test(mime) && safeName(mime, true)
      ? mime : null;
    content = await response.text();
  } catch {
    result.error = signal.aborted ? 'Request timed out' : 'Network or response read error';
  }
  result.durationMs = Number((performance.now() - started).toFixed(2));
  if (result.error) return { result, stop: result.error };

  let body;
  try {
    body = JSON.parse(content);
    result.bodySummary = 'JSON parsed';
  } catch {
    result.bodySummary = content.length ? 'Non-JSON or malformed JSON body' : 'Empty body';
  }
  result.jsonType = body === undefined ? null : typeOf(body);
  result.resultCount = Array.isArray(body) ? body.length : null;
  const status = result.httpStatus;
  const validAuth = authentication === 'header' || authentication === 'query';
  let stop;
  if (status === 429 || status >= 500 || (status >= 300 && status < 400)) {
    stop = 'Service unavailable, rate limited, or redirect refused';
  } else if ((validAuth && [401, 403].includes(status)) || (scenarioId === 'EXP-POI-001' && (status !== 200 || !Array.isArray(body)))) {
    stop = 'Authenticated access could not be established';
  }
  if (status === 200 && validAuth) {
    if (endpoint === 'poi/' && Array.isArray(body)) Object.assign(result, summarizePoi(body, parameters, safeName));
    if (endpoint === 'referencedata/' && isObject(body)) {
      result.fields = fieldSummary([body], safeName);
      result.collections = summarizeReference(body, safeName);
    }
  }
  return { result, stop, body: status === 200 && validAuth ? body : undefined };
}

async function main() {
  const key = process.env.CYPRESS_OCM_API_KEY?.trim();
  if (!key) {
    console.error('CYPRESS_OCM_API_KEY is unavailable. Load a dedicated key in PowerShell before running exploration.');
    process.exitCode = 1;
    return;
  }
  const invalidKey = 'ocm-synthetic-invalid-' + randomUUID();
  const secrets = [key, invalidKey].flatMap(value => [value.toLowerCase(), encodeURIComponent(value).toLowerCase()]);
  const safeName = (name, mime = false) => (mime || /^[A-Za-z][A-Za-z0-9_]{0,79}$/.test(name))
    && !secrets.some(secret => name.toLowerCase().includes(secret));
  const summary = { startedAt: new Date().toISOString(), node: process.version, platform: process.platform, scenarios: [] };
  const poiByScenario = new Map();
  let reference;
  let stop;
  for (const scenario of scenarios) {
    if (stop) {
      summary.scenarios.push({ scenarioId: scenario[0], status: 'Not Executed' });
      continue;
    }
    const observation = await explore(scenario, key, invalidKey, safeName);
    summary.scenarios.push(observation.result);
    stop = observation.stop;
    if (scenario[1] === 'poi/' && Array.isArray(observation.body)) poiByScenario.set(scenario[0], observation.body);
    if (scenario[1] === 'referencedata/' && isObject(observation.body)) reference = observation.body;
    if (!stop && scenario !== scenarios.at(-1)) await new Promise(resolve => setTimeout(resolve, 500));
  }
  summary.crossEndpoint = [...poiByScenario].map(([scenarioId, rows]) => ({
    scenarioId, relationships: crossReference(rows, reference),
  }));
  if (stop) {
    summary.stopReason = stop;
    process.exitCode = 2;
  }
  console.log(JSON.stringify(summary, null, 2));
}

main().catch(() => {
  console.error('Exploration could not finish. No raw error details were logged.');
  process.exitCode = 1;
});
