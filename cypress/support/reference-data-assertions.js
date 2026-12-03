const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const { schema, coreCollections } = require('../schemas/reference-data.schema');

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

function businessIssues(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return ['REF-004 expected a reference object'];
  const issues = [];
  for (const collection of coreCollections) {
    if (!Array.isArray(body[collection]) || body[collection].length === 0) {
      issues.push('REF-004 expected a non-empty ' + collection + ' array');
    }
  }

  const countryCodes = new Set();
  for (const collection of Object.keys(schema.properties)) {
    if (!Array.isArray(body[collection])) continue;
    const ids = new Set();
    body[collection].forEach((row, index) => {
      const label = collection + '[' + index + ']';
      if (!Number.isInteger(row?.ID)) issues.push('REF-006 ' + label + ' must have an integer ID');
      else if (ids.has(row.ID)) issues.push('REF-005 ' + label + ' repeats an ID within the collection');
      else ids.add(row.ID);
      if (collection === 'Countries') {
        const code = row?.ISOCode;
        if (typeof code !== 'string' || !/^[A-Z]{2}$/.test(code)) {
          issues.push('REF-007 ' + label + ' must have a two-letter uppercase ISOCode');
        } else if (countryCodes.has(code)) {
          issues.push('REF-007 ' + label + ' repeats an ISOCode');
        } else countryCodes.add(code);
      }
      for (const field of ['Title', 'FormalName', 'Description']) {
        if (!Object.hasOwn(schema.properties[collection].items.properties, field)) continue;
        const value = row?.[field];
        if (value != null && typeof value !== 'string') issues.push('REF-008 ' + label + '.' + field + ' must be a string when supplied');
      }
    });
  }
  for (const code of ['GB', 'MD']) {
    if (!countryCodes.has(code)) issues.push('REF-007 missing test dataset country ' + code);
  }
  return issues;
}

module.exports = { schemaIssues, businessIssues };
