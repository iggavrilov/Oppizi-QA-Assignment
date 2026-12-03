# Open Charge Map API Test Report

## Executive summary

Run `20261203T135016224Z-e397495f` is **live**. Result: **Passed**. Cypress recorded 15 passed, 0 failed, 0 pending, and 0 skipped out of 15 expected cases. Cypress exit code: 0.

## Scope and execution environment

The suite covers GET /poi/ and GET /referencedata/ with header authentication, missing and invalid-key POI checks, and seven cross-endpoint relationships. The production relay forwards fresh requests to the fixed official HTTPS host. Framework smoke and exploratory requests are outside this run.

Started UTC: 2026-12-03T13:50:16.227Z. Ended UTC: 2026-12-03T13:51:10.790Z. Platform: win32. Headless Electron with Node.js v22.21.1, Cypress 16.5.0, Ajv 8.20.0 and ajv-formats 3.0.1.

## Cypress results

| Spec | Passed | Failed | Pending | Skipped | Unavailable |
| --- | ---: | ---: | ---: | ---: | ---: |
| poi.cy.js | 7 | 0 | 0 | 0 | 0 |
| reference-data.cy.js | 4 | 0 | 0 | 0 | 0 |
| data-consistency.cy.js | 4 | 0 | 0 | 0 | 0 |

| Spec | Case | State | Cypress test duration (ms) |
| --- | --- | --- | ---: |
| poi.cy.js | POI-001 | passed | 749 |
| poi.cy.js | POI-002 | passed | 404 |
| poi.cy.js | POI-003 | passed | 393 |
| poi.cy.js | POI-004 | passed | 433 |
| poi.cy.js | POI-005 | passed | 321 |
| poi.cy.js | POI-006 | passed | 121 |
| poi.cy.js | POI-007 | passed | 139 |
| reference-data.cy.js | REF-001 | passed | 798 |
| reference-data.cy.js | REF-002 | passed | 55 |
| reference-data.cy.js | REF-003 | passed | 39 |
| reference-data.cy.js | REF-004 | passed | 35 |
| data-consistency.cy.js | CONS-001 | passed | 1062 |
| data-consistency.cy.js | CONS-002 | passed | 47 |
| data-consistency.cy.js | CONS-003 | passed | 44 |
| data-consistency.cy.js | CONS-004 | passed | 54 |

## HTTP observations

Cypress response duration includes local relay overhead and upstream response consumption. The performance verdict reflects the measured duration against the strict threshold on applicable requests. The Cypress test results above record assertion execution.

| Spec | Scenario | Operation | Auth | HTTP | Media type | Response duration (ms) | Threshold (ms) | Performance | POIs or collections | Transport | Error class |
| --- | --- | --- | --- | --- | --- | ---: | ---: | --- | ---: | --- | --- |
| poi.cy.js | POI-001 | GET /poi/ | header | 200 | application/json | 458 | 1000 | Passed | 10 | Response received | — |
| poi.cy.js | POI-002 | GET /poi/ | header | 200 | application/json | 233 | 1000 | Passed | 10 | Response received | — |
| poi.cy.js | POI-003 | GET /poi/ | header | 200 | application/json | 222 | 1000 | Passed | 1 | Response received | — |
| poi.cy.js | POI-004 | GET /poi/ | header | 200 | application/json | 225 | 1000 | Passed | 5 | Response received | — |
| poi.cy.js | POI-005 | GET /poi/ | header | 200 | application/json | 218 | 1000 | Passed | 0 | Response received | — |
| poi.cy.js | POI-006 | GET /poi/ | none | 403 | text/plain | 28 | Not Applicable | Not Applicable | Not Available | Response received | — |
| poi.cy.js | POI-007 | GET /poi/ | invalid | 403 | text/plain | 47 | Not Applicable | Not Applicable | Not Available | Response received | — |
| reference-data.cy.js | REF-001 | GET /referencedata/ | header | 200 | application/json | 378 | 1000 | Passed | 13 | Response received | — |
| data-consistency.cy.js | CONS-001 | GET /poi/ | header | 200 | application/json | 263 | Not Applicable | Not Applicable | 10 | Response received | — |
| data-consistency.cy.js | CONS-001 | GET /referencedata/ | header | 200 | application/json | 313 | Not Applicable | Not Applicable | 13 | Response received | — |

## Mandatory requirement coverage

| Requirement | Verification ID | Check | Spec | Cases | Execution |
| --- | --- | --- | --- | --- | --- |
| API-POI-001 | V-API-POI-001 | Status | poi.cy.js | POI-001, POI-002, POI-003, POI-004, POI-005 | Passed |
| API-POI-002 | V-API-POI-002 | Strict response time | poi.cy.js | POI-001, POI-002, POI-003, POI-004, POI-005 | Passed |
| API-POI-003 | V-API-POI-003 | JSON Schema | poi.cy.js | POI-001, POI-002, POI-003, POI-004, POI-005 | Passed |
| API-POI-004 | V-API-POI-004 | Business logic | poi.cy.js | POI-001, POI-002, POI-003, POI-004, POI-005 | Passed |
| API-REF-001 | V-API-REF-001 | Status | reference-data.cy.js | REF-001 | Passed |
| API-REF-002 | V-API-REF-002 | Strict response time | reference-data.cy.js | REF-002 | Passed |
| API-REF-003 | V-API-REF-003 | JSON Schema | reference-data.cy.js | REF-003 | Passed |
| API-REF-004 | V-API-REF-004 | Business logic | reference-data.cy.js | REF-004 | Passed |

## Enhancements and observations

### Cross-endpoint relationship evidence

Coverage is established when at least one eligible integer identifier is checked against its lookup. The Cypress cases separately enforce contract validity and identifier resolution.

| Case | Relationship path | Reference collection | Checked | Matched | Unknown | Null | Missing | Unexpected type | Unchecked | Coverage |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| CONS-001 | AddressInfo.CountryID | Countries | 10 | 10 | 0 | 0 | 0 | 0 | 0 | Established |
| CONS-002 | OperatorID | Operators | 10 | 10 | 0 | 0 | 0 | 0 | 0 | Established |
| CONS-002 | DataProviderID | DataProviders | 10 | 10 | 0 | 0 | 0 | 0 | 0 | Established |
| CONS-003 | UsageTypeID | UsageTypes | 10 | 10 | 0 | 0 | 0 | 0 | 0 | Established |
| CONS-003 | StatusTypeID | StatusTypes | 10 | 10 | 0 | 0 | 0 | 0 | 0 | Established |
| CONS-004 | Connections[].ConnectionTypeID | ConnectionTypes | 10 | 10 | 0 | 0 | 0 | 0 | 0 | Established |
| CONS-004 | Connections[].StatusTypeID | StatusTypes | 10 | 10 | 0 | 0 | 0 | 0 | 0 | Established |


POI-006 and POI-007 cover missing and invalid API keys. CONS-001 through CONS-004 cover lookup consistency. The case table records their outcomes. OBS-API-001 remains open. Its exploratory latitude 91 request returned HTTP 200 with one POI in 210.43 ms using Node.js fetch. This run does not recheck that request. The published contract does not specify a rejection status. Clarify whether out-of-range coordinates must be rejected before turning this observation into an assertion, as an unexpected match can affect geolocation filtering and campaign planning.

## Limitations and readiness

The expected result inventory, HTTP metrics and JUnit evidence were present.

The selected consolidated live run is ready for evidence review. The historical consolidated run 20261203T082147962Z-626b085c preceded these corrections and did not record per-relationship counts. Synthetic executions and exploratory measurements are separate evidence.

## Reproduce and review

Use npm ci, the credential setup and the run-ID commands in the [API automation guide](../../../../docs/API_AUTOMATION_GUIDE.md). See the [traceability matrix](../../../../docs/TRACEABILITY_MATRIX.md), [POI spec](../../../../cypress/e2e/api/poi.cy.js), [Reference Data spec](../../../../cypress/e2e/api/reference-data.cy.js), [consistency spec](../../../../cypress/e2e/api/data-consistency.cy.js), and [exploration report](../../../api-exploration-report.md).
