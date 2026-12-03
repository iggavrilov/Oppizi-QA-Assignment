const Ajv = require('ajv');
const addFormats = require('ajv-formats');

describe('Local framework setup', () => {
  it('runs a JavaScript spec with Chai assertions', () => {
    expect({ label: 'synthetic example' }).to.have.property('label', 'synthetic example');
  });

  it('validates synthetic data with Ajv and ajv-formats', () => {
    const ajv = new Ajv();
    addFormats(ajv);
    const validate = ajv.compile({
      type: 'object',
      properties: { recordedAt: { type: 'string', format: 'date-time' } },
      required: ['recordedAt'],
      additionalProperties: false,
    });

    expect(validate({ recordedAt: '2030-01-01T12:00:00Z' })).to.equal(true);
    expect(validate({ recordedAt: 'not-a-date' })).to.equal(false);
    expect(validate.errors.map(({ keyword }) => keyword)).to.deep.equal(['format']);
  });
});
