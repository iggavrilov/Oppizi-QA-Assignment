const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const schema = require('../schemas/poi.schema');

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const validate = ajv.compile(schema);

function schemaIssues(body) {
  if (validate(body)) return [];
  return validate.errors.map(({ instancePath, keyword, params }) => {
    const field = keyword === 'required' ? instancePath + '/' + params.missingProperty : instancePath;
    return (field || '/') + ' failed ' + keyword;
  });
}

function validCoordinate(value, limit) {
  return Number.isFinite(value) && Math.abs(value) <= limit;
}

function haversineKm(origin, latitude, longitude) {
  const radians = degrees => degrees * Math.PI / 180;
  const a = Math.sin(radians(latitude - origin.latitude) / 2) ** 2
    + Math.cos(radians(origin.latitude)) * Math.cos(radians(latitude))
    * Math.sin(radians(longitude - origin.longitude) / 2) ** 2;
  return 6371.0088 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
}

function businessIssues(records, { maxResults, nonEmpty = false, country, radius }) {
  if (!Array.isArray(records)) return ['Business checks require a POI array'];
  const issues = [];
  if (nonEmpty && records.length === 0) issues.push('Expected a non-empty POI result');
  if (records.length > maxResults) issues.push('Result limit exceeded');
  const ids = new Set();
  records.forEach((record, index) => {
    const label = 'POI at index ' + index;
    const id = record?.ID;
    if (!Number.isInteger(id)) issues.push(label + ' lacks an integer ID');
    else if (ids.has(id)) issues.push(label + ' has a duplicate ID');
    else ids.add(id);

    const address = record?.AddressInfo;
    const { Latitude, Longitude } = address ?? {};
    const latitudeValid = validCoordinate(Latitude, 90);
    const longitudeValid = validCoordinate(Longitude, 180);
    if (!latitudeValid) issues.push(label + ' has invalid latitude');
    if (!longitudeValid) issues.push(label + ' has invalid longitude');
    if (country && address?.Country?.ISOCode !== country) issues.push(label + ' does not match the country filter');
    // 50 m accommodates coordinate precision and small spherical model differences.
    if (radius && latitudeValid && longitudeValid && haversineKm(radius, Latitude, Longitude) > radius.km + 0.05) {
      issues.push(label + ' is outside the requested radius plus 0.05 km tolerance');
    }
  });
  return issues;
}

module.exports = { schemaIssues, businessIssues };
