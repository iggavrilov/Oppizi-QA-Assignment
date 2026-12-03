# Integration Testing Overview

The 14 entries consolidate planned coverage from the [Campaign Creation notes](campaign-creation-integration-notes.md) and [Agent Flyer Scan notes](agent-flyer-scan-integration-notes.md). These are design checks. Functional execution is Not Executed.

**High** covers a boundary where failure could admit an invalid record, lose or duplicate a record, expose stale assignment context, or give users an incorrect outcome. **Medium** covers a user interaction where the subsequent integration still provides an independent check, subject to confirmation of authorization and duplicate handling.

| Integration Point ID | Journey | Source Component | Target Component | Operation | Key Data | Positive Coverage | Negative Coverage | Priority | Related Requirement ID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| INT-J1-001 | Campaign Creation | Admin User | Campaign Dashboard | Submit campaign through UI | Campaign details | Admin submits valid campaign details | Duplicate submission | Medium | ARCH-J1-001 |
| INT-J1-002 | Campaign Creation | Campaign Dashboard | Campaign API / Orchestrator | Campaign creation request and final result | Campaign details, creation outcome and Draft state | API reports a created Draft and UI displays it | Backend returns a validation or persistence error | High | ARCH-J1-001, ARCH-J1-006 |
| INT-J1-003 | Campaign Creation | Campaign API / Orchestrator | Geolocation Validation Service | Validate serviceable area | Serviceable area and validation result | Area is serviceable | Area is non-serviceable, response is incomplete, or dependency times out | High | ARCH-J1-002 |
| INT-J1-004 | Campaign Creation | Campaign API / Orchestrator | QR Code Validation Service | Validate QR pool availability | Requested QR pool and availability result | Pool is available | Pool is unavailable or the dependency cannot be reached | High | ARCH-J1-003 |
| INT-J1-005 | Campaign Creation | Campaign API / Orchestrator | Flyer Stock Validation Service | Validate flyer stock | Requested flyer quantity and stock availability | Stock is sufficient | Stock is insufficient or changes during creation | High | ARCH-J1-004 |
| INT-J1-006 | Campaign Creation | Campaign API / Orchestrator | Campaign Database | Persist campaign metadata | Campaign metadata and storage outcome | Stored metadata corresponds to the submitted campaign | Persistence error or incomplete record | High | ARCH-J1-005 |
| INT-J1-007 | Campaign Creation | Campaign API / Orchestrator | Campaign Database | Establish Draft status | Campaign status and persisted state | Successful campaign is in Draft | Failure establishing Draft or status differs in storage and UI | High | ARCH-J1-006 |
| INT-J2-001 | Agent Flyer Scan | Field Agent | Field Agent Mobile App | Open campaign and route | Assigned campaign and route | Agent opens assigned campaign and route | Agent attempts to open an unassigned route | Medium | ARCH-J2-001 |
| INT-J2-002 | Agent Flyer Scan | Field Agent Mobile App via Agent API / Orchestrator | Campaign and Route Assignment Service | Illustrative assignment lookup | Assignment context and current campaign/route | App obtains current assignment context | Assignment changes after opening | High | ARCH-J2-001, ARCH-J2-005 |
| INT-J2-003 | Agent Flyer Scan | Field Agent | Field Agent Mobile App | Scan flyer QR code | Flyer QR code | App captures a readable code | QR code is unreadable | Medium | ARCH-J2-002 |
| INT-J2-004 | Agent Flyer Scan | Field Agent Mobile App | Agent API / Orchestrator | Submit QR code, location and timestamp and receive outcome | QR code, location, timestamp and delivery outcome | API receives all three data items and reports recorded delivery in the proposed model | Location is missing, network interrupts the request, or the response times out | High | ARCH-J2-003, ARCH-J2-006 |
| INT-J2-005 | Agent Flyer Scan | Agent API / Orchestrator | Geofencing Validation Service | Verify location against geofence | Scan location and permitted geofence | Location complies | Outside geofence, missing or invalid location, or dependency failure | High | ARCH-J2-004 |
| INT-J2-006 | Agent Flyer Scan | Agent API / Orchestrator | QR / Campaign Validation Service | Validate flyer against assigned campaign | QR code and assigned campaign | Code matches assigned campaign | Different campaign, invalid or unknown code, or dependency failure | High | ARCH-J2-005 |
| INT-J2-007 | Agent Flyer Scan | Agent API / Orchestrator | Delivery Entry Persistence | Log delivery entry with scan details | Scan details and storage outcome | Stored entry corresponds to the validated scan | Write fails or stores incomplete details | High | ARCH-J2-006 |

## Shared integration risks

- Dependency timeouts, unavailability and incomplete responses can leave validation unresolved. Exercise each dependency independently.
- Concurrent or duplicate submissions can create competing writes or inconsistent outcomes. Confirm the applicable duplicate and retry policy before assigning expected results.
- Campaign QR or stock availability and agent assignment context can become stale between read, validation and persistence.
- A write failure can leave incomplete data. A lost response after a successful write can also leave the client uncertain. Compare persistent state and client state separately.
- Verify that the dashboard or mobile app reflects the backend outcome. Reporting is a separate potential downstream concern with a still-open timing and consistency contract.
