const integer = { type: 'integer' };
const nullable = type => ({ type: [type, 'null'] });

const coreCollections = ['Countries', 'ConnectionTypes', 'Operators', 'StatusTypes', 'UsageTypes', 'DataProviders'];

function collection(properties = {}, required = []) {
  return {
    type: 'array',
    items: {
      type: 'object',
      required: ['ID', ...required],
      properties: { ID: integer, Title: nullable('string'), ...properties },
    },
  };
}

const schema = {
  type: 'object',
  required: coreCollections,
  properties: {
    Countries: collection({
      ISOCode: { type: 'string', pattern: '^[A-Z]{2}$' },
      ContinentCode: nullable('string'),
    }, ['ISOCode', 'ContinentCode']),
    ConnectionTypes: collection({
      FormalName: nullable('string'), IsDiscontinued: nullable('boolean'), IsObsolete: nullable('boolean'),
    }),
    Operators: collection({
      WebsiteURL: nullable('string'), Comments: nullable('string'), AddressInfo: nullable('object'),
      PhonePrimaryContact: nullable('string'), PhoneSecondaryContact: nullable('string'),
      BookingURL: nullable('string'), ContactEmail: nullable('string'), FaultReportEmail: nullable('string'),
      IsPrivateIndividual: nullable('boolean'), IsRestrictedEdit: nullable('boolean'),
    }),
    StatusTypes: collection({
      IsOperational: nullable('boolean'), IsUserSelectable: { type: 'boolean' },
    }, ['IsOperational', 'IsUserSelectable']),
    UsageTypes: collection({
      IsPayAtLocation: nullable('boolean'), IsMembershipRequired: nullable('boolean'),
      IsAccessKeyRequired: nullable('boolean'),
    }, ['IsPayAtLocation', 'IsMembershipRequired', 'IsAccessKeyRequired']),
    DataProviders: collection({
      DataProviderStatusType: nullable('object'), IsRestrictedEdit: { type: 'boolean' },
      IsOpenDataLicensed: { type: 'boolean' }, IsApprovedImport: nullable('boolean'),
      WebsiteURL: nullable('string'), Comments: nullable('string'),
      License: nullable('string'), DateLastImported: nullable('string'),
    }, ['IsRestrictedEdit']),
    ChargerTypes: collection({
      Comments: { type: 'string' }, IsFastChargeCapable: { type: 'boolean' },
    }, ['Comments', 'IsFastChargeCapable']),
    CurrentTypes: collection({ Description: nullable('string') }),
    SubmissionStatusTypes: collection({ IsLive: { type: 'boolean' } }, ['IsLive']),
    UserCommentTypes: collection(),
    CheckinStatusTypes: collection({
      IsAutomatedCheckin: { type: 'boolean' }, IsPositive: nullable('boolean'),
    }, ['IsAutomatedCheckin']),
    DataTypes: collection(),
    MetadataGroups: collection({
      DataProviderID: integer, IsRestrictedEdit: { type: 'boolean' },
      IsPublicInterest: { type: 'boolean' }, MetadataFields: { type: 'array' },
    }),
  },
};

module.exports = { schema, coreCollections };
