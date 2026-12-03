# Part 1 Architecture Review Report

## Executive summary

Part 1 is ready for inclusion in the assignment submission. Both journeys meet the mandatory document requirements. The review covers 12 journey requirements, three shared deliverable entries (two mandatory and one enhancement), 14 planned integration points, and 11 proposed failure scenarios. Functional integration testing is **Not Executed**.

## Review scope and artifacts

Reviewed the project guidance, requirements baseline, traceability matrix, deliverables checklist and assumptions register, along with these journey artifacts:

| Journey | Successful flow | Proposed failure flows | Detailed notes |
| --- | --- | --- | --- |
| Campaign Creation | [Source](../architecture/campaign-creation.drawio), [PNG](../architecture/campaign-creation.png) | [Source](../architecture/campaign-creation-alternatives.drawio), [PNG](../architecture/campaign-creation-alternatives.png) | [Integration notes](../architecture/campaign-creation-integration-notes.md) |
| Agent Flyer Scan | [Source](../architecture/agent-flyer-scan.drawio), [PNG](../architecture/agent-flyer-scan.png) | [Source](../architecture/agent-flyer-scan-alternatives.drawio), [PNG](../architecture/agent-flyer-scan-alternatives.png) | [Integration notes](../architecture/agent-flyer-scan-integration-notes.md) |

## Requirements coverage

| Requirement | Evidence checked in successful flow and notes |
| --- | --- |
| ARCH-J1-001 | Admin initiates creation in the Campaign Dashboard. |
| ARCH-J1-002 | API requests validation of a serviceable geolocation area. |
| ARCH-J1-003 | QR code pool availability is validated. |
| ARCH-J1-004 | Flyer stock availability is validated. |
| ARCH-J1-005 | Campaign metadata is persisted in the Campaign Database. |
| ARCH-J1-006 | Campaign reaches Draft. The diagram depicts this separately from metadata persistence without specifying transaction boundaries. |
| ARCH-J2-001 | Agent opens the assigned campaign and route. The lookup is conceptual. |
| ARCH-J2-002 | Agent scans a flyer QR code. |
| ARCH-J2-003 | The app submits QR code, location and timestamp through the Agent API. |
| ARCH-J2-004 | Backend verifies geofencing compliance. |
| ARCH-J2-005 | Backend validates the flyer against the assigned campaign. |
| ARCH-J2-006 | Backend logs a delivery entry with scan details. |
| ARCH-DEL-001 | Both integration flows and their test points are visible in the diagrams. |
| ARCH-DEL-002 | The component assessment identifies confirmed, conceptual, potential and unspecified involvement. |
| ARCH-DEL-003 | Both main diagrams have editable sources and matching PNGs. Additional failure diagrams are supporting coverage. |

## Integration points coverage

All seven points for each journey map to the diagrams, detailed notes, and baseline IDs. The [consolidated overview](../architecture/integration-testing-overview.md) records key data and risk-based priorities. Duplicate and simultaneous submissions, stale QR or stock and route assignments, partial writes, lost responses and inconsistent client/backend views remain planned checks.

## Alternative scenarios coverage

All 11 panels are identified as proposed scenarios. Downstream impacts below are possibilities to assess. Expected results need agreement before execution.

| Scenario | Failed point | Affected component | Proposed behavior | Potential downstream impact | Related requirement |
| --- | --- | --- | --- | --- | --- |
| Non-serviceable area | INT-J1-003 | Geolocation Validation Service | Return error without creation success. | Dashboard could incorrectly show Draft if an error is misread. | ARCH-J1-002 |
| Unavailable QR pool | INT-J1-004 | QR Code Validation Service | Return error without creation success. | Invalid resource allocation could be shown or recorded. | ARCH-J1-003 |
| Insufficient flyer stock | INT-J1-005 | Flyer Stock Validation Service | Return error without creation success. | Oversubscription or a misleading dashboard result could follow. | ARCH-J1-004 |
| Validation timeout or unavailability | INT-J1-003, INT-J1-004, INT-J1-005 | Geolocation, QR or Flyer Stock Validation Service | Withhold success and return a proposed error when validation cannot be confirmed. | Creation may be interrupted or its outcome misread. | ARCH-J1-002, ARCH-J1-003, ARCH-J1-004 |
| Database persistence failure | INT-J1-006, INT-J1-007 | Campaign Database | Return an error without confirming creation. | Partial metadata or a status mismatch may remain. | ARCH-J1-005, ARCH-J1-006 |
| Outside geofence | INT-J2-005 | Geofencing Validation Service | Withhold successful delivery recording and app confirmation. | An incorrect acceptance could overstate completed deliveries. | ARCH-J2-004 |
| QR code from another campaign | INT-J2-006 | QR / Campaign Validation Service | Withhold successful delivery recording and app confirmation. | A delivery could be attributed to the wrong campaign. | ARCH-J2-005 |
| Invalid or unknown QR code | INT-J2-006 | QR / Campaign Validation Service | Withhold successful delivery recording and app confirmation. | An invalid delivery could be counted. | ARCH-J2-005 |
| Missing or invalid location | INT-J2-005 | Geofencing Validation Service in the model | Withhold successful delivery recording and app confirmation. | Incorrect acceptance could admit an unverifiable delivery location. | ARCH-J2-003, ARCH-J2-004 |
| Validation timeout or unavailability | INT-J2-005, INT-J2-006 | Geofencing or QR / Campaign Validation Service | Withhold success when validation cannot be confirmed. | App state may become uncertain if the response is lost. | ARCH-J2-004, ARCH-J2-005 |
| Delivery persistence failure | INT-J2-007 | Delivery Entry Persistence | Withhold success confirmation and inspect stored state. | An incomplete entry or inconsistent delivery status may remain. | ARCH-J2-006 |

## System component scope assessment

The [component assessment](../architecture/system-component-coverage.md) accounts for all baseline components. Reporting is a possible downstream consumer with open timing and mechanism. Route optimization and audit logging are unspecified for both journeys. Delivery entry logging records a business event and does not establish a separate audit event. ARCH-DEL-002 closes for document review under its existing ID and wording.

## Diagram quality and cross-journey consistency

- **Structural validation.** Four sources parsed as XML and use the diagrams.net `mxfile` and `mxGraphModel` structure. Checked unique cell IDs per graph, participant alignment, 72 message directions, 11 failure panels, and PNG dimensions against page geometry.
- **Visual review.** Inspected all four PNGs against their editable source geometry, labels, participants, arrow semantics, and panel placement. Labels and legends were readable, with no clipping or obstructing overlaps after correction. The System.Drawing export retains the relevant layout and interaction semantics. Minor rendering differences such as square instead of rounded boxes are cosmetic.
- **Cross-journey document review.** Both packages use consistent Arial styling, participant headers, dashed lifelines, solid requests, dashed returns, confirmed and conceptual markers, and proposed failure panels. Campaign creation and delivery logging have distinct persistence outcomes. Different validation roles remain distinct. Error wording is illustrative in both journeys.
- **Native diagrams.net import: Not Tested.** No installation was found on PATH or in the standard local install locations checked.

## Traceability validation

The [requirements baseline](../docs/REQUIREMENTS.md), [matrix](../docs/TRACEABILITY_MATRIX.md), and [requirements register](../docs/REQUIREMENTS.md) agree on all 12 journey requirements and both completed diagram packages. All three shared entries have review evidence. The baseline wording and IDs are preserved. Local validation checked unique IDs, Markdown links, open-question references, artifact hashes and text whitespace, including untracked files.

## Findings and corrections

| Finding ID | Artifact | Description | Severity or impact | Resolution | Status |
| --- | --- | --- | --- | --- | --- |
| AR-001 | ARCH-DEL-002 traceability | Shared component scope was partial pending assessment of reporting, route optimization and audit logging. | Incomplete document evidence | Added the component assessment and closed the traceability row against its existing verification method. | Resolved |
| AR-002 | Campaign Creation sources and PNGs | Faint lifelines crossed some text in message labels and failure titles. | Minor legibility | Added label backgrounds and placed failure titles over lifelines. Regenerated and visually rechecked both exports. | Resolved |
| AR-003 | Proposed failure coverage | Individual notes described failure checks, but potential downstream impact was not recorded per scenario. | Review traceability | Mapped all 11 scenarios to failed integration points, components, related requirements, proposed outcomes and potential impacts in this report. | Resolved |

## Outstanding assumptions

Physical boundaries, call order, contracts, validation thresholds, persistence and rollback, duplicate and retry policy, timestamp authority, GPS and geofence behavior, offline handling and reporting behavior remain conceptual or open. See the [open questions register](../docs/ASSUMPTIONS_AND_QUESTIONS.md) and journey notes.

## Known limitations

Native application compatibility and independent human review remain outstanding. No real Oppizi environment was provided. Functional integration testing remains **Not Executed**.

## Final architecture readiness assessment

The mandatory Part 1 architecture deliverables are complete for submission packaging. An independent human review and a native diagrams.net import check can supplement the recorded local evidence when available.

## Final architecture artifact hashes

SHA-256 values record the reviewed contents. The review report is excluded from its own hash list.

| Artifact in architecture/ | SHA-256 |
| --- | --- |
| `agent-flyer-scan-alternatives.drawio` | `2E44143E06A253D518D62871DBAE3F626B5181DFD808B44D18066BDA246213E2` |
| `agent-flyer-scan-alternatives.png` | `7237633BD4AF8F2BFD81D0DD9971FE3FD0ABC10C5F9771292E4F20E10C2A32A8` |
| `agent-flyer-scan-integration-notes.md` | `E4AF75DA0A344F25A4134D79A10DC21760A41725DFE8F4AC2F0832FE62A1C4EC` |
| `agent-flyer-scan.drawio` | `D7C6B5BCCE99E4BCE5EDAF3A7FE9E12F5CDC885A4A862949D96B288CFA2B47C4` |
| `agent-flyer-scan.png` | `346E41CD44A280F1FEF3E3505234E4EA5183ACDEB8D07A4A0D4685BA4BED2002` |
| `campaign-creation-alternatives.drawio` | `14E38DE8F5E6A3DC72378A1D459FE48E01CB405A3C06377939A35FAD22661FE8` |
| `campaign-creation-alternatives.png` | `EC378744A6A8F134927BC9A34360D6DFF759D527F46D2BB3AB26027B9AFDC6F5` |
| `campaign-creation-integration-notes.md` | `100A9AE2458BF7D416BB6DBF71A10E606C290C9E05109983F04AAA3875B913BD` |
| `campaign-creation.drawio` | `D305260697677441A0E0E727266855A5DAC276EE7C7CBD69E74A5549D7CB3110` |
| `campaign-creation.png` | `7A93517CCEA971897D9D99D30E1D81CEC079BA871C2D5D302849469E2C7F3184` |
| `integration-testing-overview.md` | `13EA654722E74AF557BFB00E1749BEA2D42D4F65FEC0DDF21AD21D8EDDA7725D` |
| `system-component-coverage.md` | `645B1B031A9700DC7EBD6583DAACEF35A787712D3A341DD18EE22639D1E0B283` |
