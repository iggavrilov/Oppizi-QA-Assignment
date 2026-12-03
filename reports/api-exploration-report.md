# Open Charge Map API Exploration Report

## Execution

Task 2.2 is complete. The dedicated-key exploration ran on Windows with Node.js 22.21.1 and started December 3, 2026 at 09:25:54 Europe/Chisinau (07:25:54 UTC). Nine requests were recorded in the ignored local summary. The UTF-16 LE evidence was read without modification.

| Scenario | HTTP status | Content-Type | Duration (ms) | POI count | Observation |
| --- | ---: | --- | ---: | ---: | --- |
| EXP-POI-001 | 200 | application/json | 812.48 | 10 | GB filter, ten available country codes, zero mismatches. |
| EXP-POI-002 | 200 | application/json | 229.60 | 10 | Ten valid coordinate pairs and ten within the 10 km radius. Zero GB mismatches. |
| EXP-POI-003 | 200 | application/json | 227.24 | 1 | Within the maximum of one. |
| EXP-POI-004 | 200 | application/json | 239.06 | 5 | Five available MD country codes, zero mismatches. |
| EXP-POI-005 | 200 | application/json | 237.69 | 0 | Empty JSON array in this sample. |
| EXP-REF-001 | 200 | application/json | 294.29 | — | 13 lookup collections, 1,476 records, and zero duplicate ID occurrences per collection. |
| EXP-POI-006 | 200 | application/json | 210.43 | 1 | Latitude 91 returned one record. See OBS-API-001. |
| EXP-AUTH-001 | 403 | text/plain | 21.48 | — | No key supplied. Response media type was text/plain. |
| EXP-AUTH-002 | 403 | text/plain | 24.73 | — | Synthetic invalid key. Response media type was text/plain. |

EXP-POI-001 confirmed query-string authentication. Later authenticated requests used the header. Both negative authentication requests returned HTTP 403. Error message text was excluded from the evidence.

## Response shape and reference data

All POI JSON responses were arrays. Reference data was an object containing these collections with their observed sizes:

- `ChargerTypes` (3)
- `ConnectionTypes` (43)
- `CurrentTypes` (3)
- `Countries` (250)
- `DataProviders` (94)
- `Operators` (1023)
- `StatusTypes` (10)
- `SubmissionStatusTypes` (11)
- `UsageTypes` (8)
- `UserCommentTypes` (5)
- `CheckinStatusTypes` (18)
- `DataTypes` (6)
- `MetadataGroups` (2)

Across the reported POI paths, the relationship checks counted **217 matched identifiers**, **6 null values**, and zero unknown, missing, unexpected-type or unchecked values. The counts describe this snapshot and are exploratory evidence.

## OBS-API-001 — Out-of-range latitude accepted

The authenticated request used `latitude=91`, `longitude=-0.1278`, `distance=10`, `distanceunit=KM`, `maxresults=1` and `output=json`. The API returned **HTTP 200 in 210.43 ms** with a JSON array containing one record. If the input is ignored or interpreted differently from the requested latitude, geolocation filtering can produce a misleading search result and affect campaign planning. The official parameter description gives no explicit bounds or rejection status. This is a diagnostic observation, with the expected behavior still open.

## Limitations and next coverage

The durations measure Node.js fetch through body consumption. All nine observed durations were below 1000 ms. The values do not establish future Cypress timing and do not count as automated assignment execution. Network latency, geography, payload size, server load and caching can affect timings. Exact POI and lookup counts can also change.

Use the [contract analysis](../docs/API_CONTRACT_ANALYSIS.md) to scope POI schema and business assertions, then validate reference data and cross-endpoint behavior in their planned tasks. Build the final report from actual Cypress executions.
