# Open Charge Map API Contract Analysis

## Official sources

Reviewed December 3, 2026 (Europe/Chisinau).

- [Open Charge Map API documentation](https://www.openchargemap.org/develop/api)
- [Open Charge Map developer resources](https://www.openchargemap.org/develop)
- [Official OpenAPI specification](https://github.com/openchargemap/ocm-docs/blob/master/Model/schema/ocm-openapi-spec.yaml)

## Documented contract

The OpenAPI specification lists the HTTPS v3 API and its POI and core reference data endpoints. The assignment uses `GET /poi/` and `GET /referencedata/`. The specification documents an HTTP 200 success response for both operations. The assignment separately requires a response duration strictly below 1000 ms for each endpoint.

The API documents two API key mechanisms, the `key` query parameter and the `X-API-Key` request header. The [exploration utility](../scripts/explore-ocm-api.js) uses the query parameter once for the assignment's authentication check and uses the header for subsequent authenticated calls to keep the key out of request URLs. It uses the process environment and refuses redirects. Negative authentication response codes and body shapes remain unverified.

| Endpoint | Documented JSON structure and query behavior |
| --- | --- |
| POI | The JSON response represents a list of charging locations. `countrycode` filters by two-letter ISO code, `maxresults` caps the count, and `latitude`, `longitude` and `distance` select a geographic area. `distanceunit` selects miles or kilometers. `output` selects the response format. `compact` can suppress expanded lookup objects and `verbose=false` can omit null-valued properties. |
| Reference data | Returns a core lookup object covering items such as countries, operators and connection types. An optional `countryid` filter is documented. The exploration requests the unfiltered lookup object. |

## Proposed schema and business assertions

- Use the OpenAPI response definitions to identify explicitly required properties. Confirm response shapes with live evidence before building the endpoint schemas. Allow omission and null separately where supported. Documented examples contain null fields, including some address fields, and compact or non-verbose output can differ in field presence. An example alone does not establish a required property or guarantee nullability.
- Validate the selected response mode with Ajv. Check JSON container and item types, then assert field-level types where the contract and observed response agree. Treat model examples, abbreviated responses and live variations as separate evidence.
- For POI, check result limits, country membership when country evidence is available, and coordinate distance against the selected radius and unit. Independently computed spherical distances are diagnostic until rounding and distance semantics are understood. A remote sample can produce zero or more results.
- For reference data, inspect collection names, sizes, identifier and display-name fields before selecting stable assertions. Check for duplicate identifiers per collection. Preserve the distinction between an absent field, an explicit null and an unknown ID.

| Documented POI path or model relationship | Candidate lookup collection |
| --- | --- |
| `AddressInfo.CountryID` | `Countries` |
| `OperatorID` | `Operators` |
| `Connections[].ConnectionTypeID` | `ConnectionTypes` |
| `StatusTypeID`, `Connections[].StatusTypeID` | `StatusTypes` |
| `UsageTypeID` | `UsageTypes` |
| `DataProviderID` | `DataProviders` |

These paths are candidates for verification against the live JSON and lookup IDs. The utility counts matches, unknown IDs, missing and null values, unexpected types and lookups unavailable for comparison. An unmatched ID is an observation until the contract and live reference snapshot support a defect claim.

## Live observations and uncertainties

The December 3 exploration confirmed JSON arrays for successful POI requests and a JSON object with 13 lookup collections for reference data. The verified [exploration report](../reports/api-exploration-report.md) records request timings, counts, authenticated query and header usage, and the two HTTP 403 text/plain outcomes. Authentication tests use these observed statuses and media types without matching exact error text.

The [POI schema](../cypress/schemas/poi.schema.js) checks documented property types where fields are present and applies the documented required keys within AddressInfo and expanded Country objects. It allows nullable lookup IDs and objects, ancillary POI fields such as metadata, usage cost and comments, optional address and distance values, and connector fields such as power, current and quantity. Dates covered by the schema are strings when present and non-null. Additional properties remain allowed. Positive business checks separately require usable POI IDs and coordinates, and expanded country data for country-filtered cases.

The reference snapshot yielded 217 matched identifiers and six nulls, without unknown IDs or duplicate ID occurrences in collections. The relationships are exploratory and may vary as reference data changes.

### Reference Data schema scope

Reviewed the official OpenAPI contract again for Task 2.4 and verified the original EXP-REF-001 result. It returned HTTP 200, application/json, a top-level object, 13 arrays, 1,476 records and zero duplicate ID occurrences in 294.29 ms. Those counts describe the observed snapshot. The specification lists collection models without an object-level required list. The [Reference Data schema](../cypress/schemas/reference-data.schema.js) requires six core arrays as a suite assumption for lookup coverage and allows the other seven observed arrays to be absent or empty. The observed array shape for MetadataGroups and DataTypes is used because the corresponding specification entries differ or are underspecified.

All supported collection records use integer IDs, including possible zero or negative values. Names are optional and nullable. Where applicable, the schema checks Title, FormalName and Description. Observed nulls include country continent codes, operator details, connection type flags, provider license and import metadata, status flags and usage flags. The country-format and GB/MD checks are suite expectations for the POI datasets. Cross-endpoint execution remains out of scope for Task 2.4.

### Schema review and consistency scope

Task 2.5 compared both schemas against the published models and exploration field summaries. The POI array, nested address and connection types, coordinate ranges, optional and nullable fields, and integer identifier types remain appropriate for the selected mode. The Reference Data object and its core collection and nullable-property policies remain appropriate for the lookup suite. Neither schema required an edit.

The [consistency suite](../cypress/e2e/api/data-consistency.cy.js) checks the seven paths in the lookup table above against their non-empty reference arrays. It treats the cross-endpoint match as an enhancement expectation for two live snapshots. Charger level, current type and submission status are deferred because the verified exploration did not match those additional paths. OBS-API-001 remains open.

### Consolidated evidence

The three separate user-provided live results total 15 passing Cypress cases. Those screenshots do not provide the underlying HTTP durations. The consolidated workflow records the actual Cypress response duration for each request where available, together with the test outcome. The measurement includes relay overhead and upstream response consumption. See the [final report status](../reports/api-test-report.md).

OBS-API-001 used latitude 91, longitude -0.1278, distance 10, distanceunit KM, maxresults 1 and output json. The exploratory result was HTTP 200, one POI and 210.43 ms measured by Node.js fetch. Consider rejecting out-of-range coordinates or documenting normalization explicitly so callers can avoid misleading campaign planning results. The published contract does not establish a rejection behavior or status. Confirm the intended behavior before adding a negative assertion.

**OBS-API-001** records HTTP 200 and one POI for latitude 91. The official OpenAPI query description gives no explicit latitude range or expected rejection status. The input may be ignored or interpreted differently, potentially misleading geolocation filtering and campaign planning. The expected behavior remains open, and the automated suite carries no assertion that legitimizes the observed response.
