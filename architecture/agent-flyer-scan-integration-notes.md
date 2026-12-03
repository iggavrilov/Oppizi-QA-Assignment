# Agent Flyer Scan Integration Notes

## Purpose and scope

Use the [successful flow source](agent-flyer-scan.drawio) and [PNG](agent-flyer-scan.png) to plan integration checks from assignment opening through delivery logging. The [alternative flows source](agent-flyer-scan-alternatives.drawio) and [PNG](agent-flyer-scan-alternatives.png) illustrate proposed failure handling. These artifacts provide design evidence for document review. System integration execution remains pending.

## Confirmed requirements

| Requirement | Confirmed journey step |
| --- | --- |
| ARCH-J2-001 | The field agent opens the assigned campaign and route in the Field Agent Mobile App. |
| ARCH-J2-002 | The agent scans a flyer's QR code. |
| ARCH-J2-003 | The app submits the QR code, location and timestamp through the Agent API. |
| ARCH-J2-004 | The backend verifies geofencing compliance. |
| ARCH-J2-005 | The backend validates the flyer against the assigned campaign. |
| ARCH-J2-006 | The backend logs a delivery entry containing the scan details. |

## Participants and successful flow

The Field Agent opens the assigned campaign and route in the Field Agent Mobile App and scans the flyer QR code. The diagram illustrates one possible lookup via the Agent API / Orchestrator and Campaign and Route Assignment Service. The app submits the QR code, location and timestamp through the Agent API. The conceptual Geofencing Validation Service checks the location, and the QR / Campaign Validation Service checks the flyer against the assigned campaign. Delivery Entry Persistence logs the scan details. The model then shows an acknowledgement to the Agent API, a delivery confirmation to the app and a success indication to the agent.

## Proposed alternative flows

| Scenario | Proposed integration check |
| --- | --- |
| Agent outside the permitted geofence | Submit valid coordinates outside the permitted area. Check that the scan produces no successful delivery record. |
| QR code associated with a different campaign | Submit a recognized QR code from another campaign. Check that it produces no successful delivery record. |
| Invalid or unknown QR code | Exercise malformed and otherwise well-formed but unknown values independently. Check that neither produces a successful delivery record. |
| Missing or invalid geolocation data | Exercise missing and invalid coordinates independently if the app submits them. Check that neither produces a successful delivery record. The tier that detects invalid input is open. |
| Validation service timeout or unavailability | Exercise both conditions at each validation dependency. Check that validation is left unconfirmed and the scan produces no successful delivery record. |
| Delivery entry persistence failure | Exercise a storage failure and check that the app receives no success confirmation. Inspect final stored state independently because partial persistence and recovery are open. |

## Integration testing points

| Integration Point ID | Source Component | Target Component | Data or Operation | Positive Scenario | Negative / Failure Scenario | Expected Behavior or Proposed Assumption | Related Requirement ID |
| --- | --- | --- | --- | --- | --- | --- | --- |
| INT-J2-001 | Field Agent | Field Agent Mobile App | Open campaign and route | Agent opens assigned campaign and route | Agent attempts to open an unassigned route | Opening the assigned route is confirmed. Authorization behavior remains open. | ARCH-J2-001 |
| INT-J2-002 | Field Agent Mobile App via Agent API / Orchestrator | Campaign and Route Assignment Service | Illustrative assignment lookup | App obtains current assignment context | Assignment changes after opening | Lookup is conceptual. Confirm when the system checks or refreshes assignment. | ARCH-J2-001, ARCH-J2-005 |
| INT-J2-003 | Field Agent | Field Agent Mobile App | Scan flyer QR code | App captures a readable code | QR code is unreadable | Scanning is confirmed. App behavior on capture failure remains open. | ARCH-J2-002 |
| INT-J2-004 | Field Agent Mobile App | Agent API / Orchestrator | Submit QR code, location and timestamp and receive outcome | API receives all three data items and reports recorded delivery in the proposed model | Location is missing, network interrupts the request, or the response times out | Submission data is confirmed. Response contract, retry and outcome reconciliation are open. | ARCH-J2-003, ARCH-J2-006 |
| INT-J2-005 | Agent API / Orchestrator | Geofencing Validation Service | Verify location against geofence | Location complies | Outside geofence, missing or invalid location, or dependency failure | Verification is confirmed. Proposed failure produces no successful delivery record. Boundary and accuracy rules are open. | ARCH-J2-004 |
| INT-J2-006 | Agent API / Orchestrator | QR / Campaign Validation Service | Validate flyer against assigned campaign | Code matches assigned campaign | Different campaign, invalid or unknown code, or dependency failure | Validation is confirmed. Proposed failure produces no successful delivery record. | ARCH-J2-005 |
| INT-J2-007 | Agent API / Orchestrator | Delivery Entry Persistence | Log delivery entry with scan details | Stored entry corresponds to the validated scan | Write fails or stores incomplete details | Logging is confirmed on success. The model withholds success confirmation on storage failure. Partial state and recovery remain open. | ARCH-J2-006 |

## Mobile-specific integration considerations

Observe the app's state and the backend outcome separately. Exercise denied GPS permission and missing, invalid or low-accuracy coordinates. Check scan time under device clock skew and compare observations when the connection drops before submission, during transmission, or after the backend records the entry. Use separate cases for duplicate scans, simultaneous requests and resubmission after a timeout. Expected results for offline support and recovery need confirmation.

## Assumptions and open questions

- Service boundaries, internal responsibilities, validation order, response contracts and persistence mechanisms are conceptual. Opening the route can use assignment context already available to the app. The depicted request is an example.
- The model places backend validation before delivery logging and app confirmation after persistence acknowledgement. The message wording represents conceptual outcomes. Timeout thresholds, error details and retry behavior remain open.
- The Reporting Engine is a potential downstream consumer. Its involvement, consistency rules and update timing are open, as are the roles of route optimization and audit logs in this journey.
- Questions Q-017 through Q-025 in the [open questions register](../docs/ASSUMPTIONS_AND_QUESTIONS.md) cover duplicate scans, timestamp authority, geofence boundaries, GPS accuracy, offline behavior, retries and idempotency, authorization and assignment changes, persistence failure, and reporting.

## Integration risks and recommended additional coverage

| Risk | Recommended check |
| --- | --- |
| Access to an unassigned route | Compare assigned and unassigned route attempts against the agreed authorization policy. |
| Assignment changes after opening | Change the assignment between opening and scan submission and observe which assignment is used. |
| GPS permission denied | Observe app behavior and whether any request is attempted after permission denial. |
| Missing or invalid GPS coordinates | Exercise absent and invalid values and inspect the result and stored state. |
| Insufficient GPS accuracy | Vary reported accuracy around the agreed threshold before asserting an outcome. |
| Scan exactly on the geofence boundary | Compare just-inside, boundary and just-outside points. |
| Device timestamp differs from backend time | Vary device clock offset and inspect submitted and persisted times. |
| Duplicate QR scan submission | Compare resulting delivery entries for a repeated scan under the agreed policy. |
| Simultaneous scan requests | Exercise concurrent requests and inspect their outcomes and final record count. |
| Mobile network interruption | Interrupt connectivity at different stages and compare app and backend observations. |
| Request timeout after successful persistence | Delay the response after a recorded delivery and check whether the app can establish the outcome. |
| Retry of a previously submitted scan | Resubmit after an ambiguous outcome and check whether records follow the agreed retry and idempotency policy. |
| Partial delivery persistence | Inspect stored scan details after a storage failure and compare them with the known submission. |
| Inconsistent app and backend state | Compare visible delivery status with backend and storage observations. |
| Incorrect downstream reporting metrics | If reporting consumes delivery entries, compare metrics with the agreed source of truth and update window. |

## Traceability

ARCH-J2-001 through ARCH-J2-006 map to the design checks above. Both journey packages provide evidence for ARCH-DEL-001 and ARCH-DEL-003. This package also contributes to ARCH-DEL-002. See the [requirements baseline](../docs/REQUIREMENTS.md) and [traceability matrix](../docs/TRACEABILITY_MATRIX.md).
