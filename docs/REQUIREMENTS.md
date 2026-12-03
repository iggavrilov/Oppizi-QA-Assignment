# Requirements Baseline

Source: Task 0.2 assignment brief. Mandatory entries state assignment obligations. Enhancement entries describe planned coverage or the selected diagram format. Verification methods and deliverables are plans. See the [traceability matrix](TRACEABILITY_MATRIX.md) and [traceability matrix](TRACEABILITY_MATRIX.md).

| Requirement ID | Assignment section | Requirement description | Classification | Verification method | Planned deliverable |
| --- | --- | --- | --- | --- | --- |
| ARCH-J1-001 | Architecture | Admin creates a campaign through the Campaign Dashboard UI. | Mandatory | Review the planned artifact against the requirement. | D-A1 |
| ARCH-J1-002 | Architecture | API requests validate serviceable geolocation areas. | Mandatory | Review the planned artifact against the requirement. | D-A1 |
| ARCH-J1-003 | Architecture | API requests validate QR code pool availability. | Mandatory | Review the planned artifact against the requirement. | D-A1 |
| ARCH-J1-004 | Architecture | API requests validate flyer stock levels. | Mandatory | Review the planned artifact against the requirement. | D-A1 |
| ARCH-J1-005 | Architecture | Campaign metadata is stored in the campaign database. | Mandatory | Review the planned artifact against the requirement. | D-A1 |
| ARCH-J1-006 | Architecture | Campaign status transitions to Draft. | Mandatory | Review the planned artifact against the requirement. | D-A1 |
| ARCH-J2-001 | Architecture | Agent opens the assigned campaign and route in the Field Agent Mobile App. | Mandatory | Review the planned artifact against the requirement. | D-A2 |
| ARCH-J2-002 | Architecture | Agent scans a flyer QR code. | Mandatory | Review the planned artifact against the requirement. | D-A2 |
| ARCH-J2-003 | Architecture | Mobile app submits the QR code, location and timestamp through the agent API. | Mandatory | Review the planned artifact against the requirement. | D-A2 |
| ARCH-J2-004 | Architecture | Backend verifies geofencing compliance. | Mandatory | Review the planned artifact against the requirement. | D-A2 |
| ARCH-J2-005 | Architecture | Backend validates the flyer against the assigned campaign. | Mandatory | Review the planned artifact against the requirement. | D-A2 |
| ARCH-J2-006 | Architecture | Backend logs a delivery entry with scan details. | Mandatory | Review the planned artifact against the requirement. | D-A2 |
| ARCH-DEL-001 | Architecture | Show both integration flows and label system integration testing points in one or more diagrams. | Mandatory | Review both diagrams for interactions and named integration checks. | D-A1, D-A2 |
| ARCH-DEL-002 | Architecture | Account for the Campaign Dashboard, Field Agent Mobile App, Reporting Engine, APIs and Microservices, and Data Services for geolocation, QR validation, route optimization and audit logs. | Mandatory | Review system component coverage and identify components whose involvement in these journeys is unspecified. | D-A1, D-A2 |
| ARCH-DEL-003 | Architecture | Provide two sequence diagrams as editable draw.io files with matching PNG exports. | Enhancement | Open both source files and compare their exports. | D-A1, D-A2 |
| API-POI-001 | API testing | GET /poi/ returns HTTP 200 for a valid authenticated request. | Mandatory | Execute a Cypress status assertion. | D-P1 |
| API-POI-002 | API testing | GET /poi/ responds in strictly less than 1000 ms. | Mandatory | Assert response duration is below 1000 ms. | D-P1 |
| API-POI-003 | API testing | GET /poi/ response conforms to its schema. | Mandatory | Validate the response against the schema established for this endpoint. | D-P1 |
| API-POI-004 | API testing | GET /poi/ satisfies business rules for POI records. | Mandatory | Execute endpoint-specific assertions against documented rules. | D-P1 |
| API-POI-005 | API testing | Account for latitude, longitude, distance, countrycode and maxresults in POI request design. | Mandatory | Review test requests against documented parameter usage. | D-P1 |
| API-POI-006 | API testing | Check country filtering. | Enhancement | Execute documented country filter scenarios. | D-P4 |
| API-POI-007 | API testing | Check geographic distance filtering. | Enhancement | Execute distance filter scenarios using documented units and boundaries. | D-P4 |
| API-POI-008 | API testing | Check maximum results behavior. | Enhancement | Execute a documented result limit scenario. | D-P4 |
| API-POI-009 | API testing | Check invalid parameters. | Enhancement | Establish expected behavior through documentation and controlled exploration before asserting. | D-P4 |
| API-REF-001 | API testing | GET /referencedata/ returns HTTP 200 for a valid authenticated request. | Mandatory | Execute a Cypress status assertion. | D-P1 |
| API-REF-002 | API testing | GET /referencedata/ responds in strictly less than 1000 ms. | Mandatory | Assert response duration is below 1000 ms. | D-P1 |
| API-REF-003 | API testing | GET /referencedata/ response conforms to its schema. | Mandatory | Validate the response against the schema established for this endpoint. | D-P1 |
| API-REF-004 | API testing | GET /referencedata/ satisfies business rules for reference data. | Mandatory | Execute endpoint-specific assertions against documented rules. | D-P1 |
| API-REF-005 | API testing | Check reference data consistency. | Enhancement | Execute assertions on documented reference data invariants. | D-P4 |
| API-REF-006 | API testing | Check cross-endpoint data consistency. | Enhancement | Compare documented POI reference fields with reference data. | D-P4 |
| API-DEL-001 | API testing | Provide executable API tests targeting https://api.openchargemap.io/v3/ using a tool allowed by the assignment (Postman or Cypress). The selected implementation is Cypress with JavaScript. | Mandatory | Review test configuration and confirm execution through the documented command. | D-P1 |
| API-DEL-002 | API testing | Authenticate API requests with an API key. | Mandatory | Confirm authenticated requests use an externally supplied test key. | D-P1 |
| API-DEL-003 | API testing | Provide a README with setup and execution instructions. | Mandatory | Review the planned artifact against the requirement. | D-P2 |
| API-DEL-004 | API testing | Provide a brief test report and observations. | Mandatory | Review the planned artifact against the requirement. | D-P3 |
| API-DEL-005 | API testing | Check authentication behavior beyond the authenticated happy path. | Enhancement | Establish documented or observed negative behavior before asserting. | D-P4 |
| MAN-BR-001 | Manual testing | BR-01. Allow reassignment only before the campaign start date. | Mandatory | Exercise before, at and after the agreed start boundary. | D-M1 |
| MAN-BR-002 | Manual testing | BR-02. The receiving agent must have no overlapping route at the same time. | Mandatory | Exercise overlapping, disjoint and adjacent schedules. | D-M1 |
| MAN-BR-003 | Manual testing | BR-03. Location types must match, for example indoor versus outdoor. | Mandatory | Exercise matching and mismatching types. | D-M1 |
| MAN-BR-004 | Manual testing | BR-04. Log each successful reassignment in the audit system. | Mandatory | Verify the matching audit entry through logs or API. | D-M1, D-M3 |
| MAN-BR-005 | Manual testing | BR-05. Trigger a confirmation email to both agents for each successful reassignment. | Mandatory | Verify the email sent event and both recipients. | D-M1, D-M3 |
| MAN-BR-006 | Manual testing | BR-06. Lock the reassigned route against further changes for 24 hours. | Mandatory | Attempt further changes inside and at the agreed expiry boundary. | D-M1 |
| MAN-DEL-001 | Manual testing | Provide use-case-based test cases for manager reassignment across campaigns, including functional, negative, edge and permission scenarios. | Mandatory | Review the planned artifact against the requirement. | D-M1 |
| MAN-DEL-002 | Manual testing | Provide campaign names, agent names, route IDs and assignment schedules with an explicit test case to dataset mapping. | Mandatory | Review the planned artifact against the requirement. | D-M2 |
| MAN-DEL-003 | Manual testing | Document audit log verification through logs or API calls. | Mandatory | Review the planned artifact against the requirement. | D-M3 |
| MAN-DEL-004 | Manual testing | Document email sent event verification using mocks or real test inboxes. | Mandatory | Review the planned artifact against the requirement. | D-M3 |
| MAN-DEL-005 | Manual testing | Provide a complete and reproducible sample bug report clearly labeled hypothetical. | Mandatory | Review the planned artifact against the requirement. | D-M4 |
| MAN-DEL-006 | Manual testing | Document unclear requirements, explicit assumptions, and business and technical risks. | Mandatory | Review the planned artifact against the requirement. | D-M5 |
| MAN-DEL-007 | Manual testing | List modules and user journeys potentially affected by reassignment in a regression impact checklist. | Mandatory | Review the planned artifact against the requirement. | D-M6 |
| SUB-001 | Submission | Prepare the preferred GitHub repository format or the alternative ZIP archive with diagrams, API test files, manual documentation and README. | Mandatory | Inspect the chosen submission format against the artifact checklist. | D-S1 |
| SEC-001 | Confidentiality | Keep any submission repository private. | Mandatory | Verify repository visibility before any authorized handoff. | D-S1 |
| SEC-002 | Confidentiality | Exclude the original assignment PDF from publication. | Mandatory | Inspect the submission manifest. | D-S1 |
| SEC-003 | Confidentiality | Keep API credentials out of tracked files. | Mandatory | Inspect staged or packaged contents for secrets. | D-P1, D-S1 |
| SEC-004 | Confidentiality | Require explicit authorization before any external upload or push. | Mandatory | Review authorization before external transfer. | D-S1 |
