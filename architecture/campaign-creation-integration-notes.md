# Campaign Creation Integration Notes

## Purpose and scope

Use these sequence diagrams to plan system integration tests for creating a Draft campaign. The [successful flow source](campaign-creation.drawio) and [PNG](campaign-creation.png) show the confirmed journey in a logical interaction model. The [alternative flows source](campaign-creation-alternatives.drawio) and [PNG](campaign-creation-alternatives.png) show proposed failure scenarios. This package supplies design evidence for document review. System integration execution remains pending.

## Confirmed requirements

| Requirement | Confirmed journey step |
| --- | --- |
| ARCH-J1-001 | An admin creates a campaign through the Campaign Dashboard. |
| ARCH-J1-002 | API requests validate serviceable geolocation areas. |
| ARCH-J1-003 | The system validates QR code pool availability. |
| ARCH-J1-004 | The system validates flyer stock levels. |
| ARCH-J1-005 | The campaign database stores campaign metadata. |
| ARCH-J1-006 | The campaign status transitions to Draft. |

## Participants and successful flow

The Admin User starts the journey in the Campaign Dashboard. In the proposed model, the dashboard submits campaign details to the Campaign API / Orchestrator, which calls the Geolocation Validation Service, QR Code Validation Service, and Flyer Stock Validation Service. Once validation succeeds, the model shows the Campaign Database storing metadata and the campaign reaching Draft as distinct logical outcomes. The API returns success to the dashboard, which displays the Draft campaign.

The seven lifelines represent logical participants. The assignment does not specify a role in this journey for the Field Agent Mobile App, Reporting Engine, route optimization or audit log services.

## Proposed alternative flows

| Scenario | Proposed integration check |
| --- | --- |
| Non-serviceable geolocation area | Submit a campaign outside a serviceable area. Check that creation does not succeed and the dashboard receives an appropriate error. |
| Unavailable QR code pool | Submit with an unavailable pool. Check that creation does not succeed and the dashboard receives an appropriate error. |
| Insufficient flyer stock | Submit with stock below the requested supply. Check that creation does not succeed and the dashboard receives an appropriate error. |
| Validation service timeout or unavailability | Exercise both conditions at each dependency. A timeout produces no timely reply. An unavailable dependency may return a failure or be unreachable. Propose preventing successful creation and returning an appropriate dashboard error in each case. |
| Database persistence failure | Exercise a failure before or during persistence. Propose returning an error without reporting successful creation. Inspect stored state separately because partial persistence is unresolved. |

## Integration testing points

| Integration Point ID | Source Component | Target Component | Data or Operation | Positive Scenario | Negative / Failure Scenario | Expected Behavior or Proposed Assumption | Related Requirement ID |
| --- | --- | --- | --- | --- | --- | --- | --- |
| INT-J1-001 | Admin User | Campaign Dashboard | Submit campaign through UI | Admin submits valid campaign details | Duplicate submission | Confirmed admin creates through the dashboard. Duplicate handling is open. | ARCH-J1-001 |
| INT-J1-002 | Campaign Dashboard | Campaign API / Orchestrator | Campaign creation request and final result | API reports a created Draft and UI displays it | Backend returns a validation or persistence error | Proposed dashboard shows the corresponding result and does not show successful creation after an error. | ARCH-J1-001, ARCH-J1-006 |
| INT-J1-003 | Campaign API / Orchestrator | Geolocation Validation Service | Validate serviceable area | Area is serviceable | Area is non-serviceable, response is incomplete, or dependency times out | Validation is confirmed. Proposed failure prevents successful creation and returns an appropriate error. | ARCH-J1-002 |
| INT-J1-004 | Campaign API / Orchestrator | QR Code Validation Service | Validate QR pool availability | Pool is available | Pool is unavailable or the dependency cannot be reached | Validation is confirmed. Proposed failure prevents successful creation and returns an appropriate error. | ARCH-J1-003 |
| INT-J1-005 | Campaign API / Orchestrator | Flyer Stock Validation Service | Validate flyer stock | Stock is sufficient | Stock is insufficient or changes during creation | Validation is confirmed. Proposed rejection prevents successful creation. Handling stock changes remains open. | ARCH-J1-004 |
| INT-J1-006 | Campaign API / Orchestrator | Campaign Database | Persist campaign metadata | Stored metadata corresponds to the submitted campaign | Persistence error or incomplete record | Metadata persistence is confirmed for success. Proposed persistence error returns a failure. Partial state is open. | ARCH-J1-005 |
| INT-J1-007 | Campaign API / Orchestrator | Campaign Database | Establish Draft status | Successful campaign is in Draft | Failure establishing Draft or status differs in storage and UI | Draft is confirmed for success. How status is written and how incomplete operations are handled remain open. | ARCH-J1-006 |

## Assumptions

- Service names, internal responsibilities, lifelines and interaction boundaries are conceptual. The validation calls are drawn in geolocation, QR, then stock order for readability. Actual sequencing or parallelism is open.
- Labels describe conceptual operations and outcomes. Request and response contracts, error details, and persistence implementation remain open.
- Metadata persistence and reaching Draft are distinct requirements. The diagram's two arrows do not specify separate writes or transactions.
- Showing the final Draft or error in the dashboard is a proposed representation of backend and dashboard synchronization.

## Open questions

- What determines area serviceability, QR pool availability and sufficient stock? What makes each dependency response valid?
- Are validations ordered, parallel, or repeated before persistence? Can QR codes or stock be reserved, and at which point?
- What are the error contract, timeout boundaries and retry policies for each dependency?
- Can failed creation leave partially persisted records, including metadata without Draft status? Which observations establish the final stored state?
- How should concurrent creation and duplicate submissions behave? How should the dashboard resolve conflicting or delayed results?

## Integration risks and recommended additional coverage

| Risk | Recommended check |
| --- | --- |
| Invalid or incomplete validation response | Exercise each dependency with an incomplete or unusable response and verify the agreed handling. |
| Dependency timeout or unavailability | Exercise slow, unreachable and explicit failure responses independently. |
| Concurrent campaign creation | Submit competing campaigns and check resource accounting and final states against the agreed policy. |
| QR pool or stock changes after validation | Change availability between validation and persistence and inspect the final outcomes and accounting. |
| Duplicate submission | Repeat the same submission and inspect resulting campaign records and dashboard outcomes. |
| Partial persistence | Exercise storage failure at different points and inspect retained metadata and status without assuming rollback. |
| Incorrect campaign status | Check that a successful submission creates a campaign in Draft. |
| Inconsistent dashboard and backend state | Compare the dashboard result with the backend and persisted state after success and failure. |

## Traceability

The [requirements baseline](../docs/REQUIREMENTS.md) defines ARCH-J1-001 through ARCH-J1-006. The integration table maps those IDs to design checks. This package provides Campaign Creation evidence toward ARCH-DEL-001 (flows and integration points), ARCH-DEL-002 (system component scope), and ARCH-DEL-003 (editable source and PNG). The [traceability matrix](../docs/TRACEABILITY_MATRIX.md) records the remaining cross-journey coverage.
