# Final Manual Testing Review

## Executive summary and readiness

Part 3 is complete for submission as a manual test design package. This review verified 50 canonical cases, 50 completed dataset mappings, all six business rules, 12 audit and email procedures, a hypothetical sample defect, 20 open questions, 16 risks and 32 regression checks.

**All 50 manual test cases remain Not Executed. The sample defect is hypothetical. All regression checks remain Not Executed. Actual execution requires an approved Oppizi test environment and authorized evidence access.**

## Scope and inventory

Reviewed the [strategy](../manual-testing/test-design-strategy.md), [canonical suite](../manual-testing/test-suite.md), [completed data catalogue](../manual-testing/test-data-catalogue.md), [decision table](../manual-testing/reassignment-decision-table.md), [lock state model](../manual-testing/route-lock-state-model.md), [audit and email evidence matrix](../manual-testing/audit-email-evidence-matrix.md), [sample bug report](../manual-testing/sample-bug-report.md), [assumptions and risks](../manual-testing/assumptions-and-risks.md), [regression checklist](../manual-testing/regression-impact-checklist.md), and workbook.

| Category | Cases |
| --- | ---: |
| Functional | 5 |
| Negative | 9 |
| Boundary | 18 |
| Permission | 5 |
| Audit | 2 |
| Email | 3 |
| Concurrency | 5 |
| Integration | 3 |

The canonical suite contains **40 High and 10 Medium** priorities. The fixtures contain 4 campaigns, 4 synthetic agents, 22 route templates, 10 actor and session fixtures, 1 prepared history record, and 12 isolated dataset variants. No new canonical cases or datasets were introduced in this task.

## Business rule coverage

The mapped cases and data establish design coverage. Each same-numbered dataset points to a completed fixture. The decision table retains all 10 rules, and the lock state model retains all 8 transitions and outcomes.

| Rule | Existing test cases | Completed datasets | Decision rules and state coverage | Procedures | Related risks | Regression checks | Open assumptions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BR-01 | [MAN-TC-001](../manual-testing/test-suite.md#man-tc-001), [MAN-TC-002](../manual-testing/test-suite.md#man-tc-002), [MAN-TC-005](../manual-testing/test-suite.md#man-tc-005), [MAN-TC-006](../manual-testing/test-suite.md#man-tc-006), [MAN-TC-011](../manual-testing/test-suite.md#man-tc-011), [MAN-TC-015](../manual-testing/test-suite.md#man-tc-015), [MAN-TC-016](../manual-testing/test-suite.md#man-tc-016), [MAN-TC-017](../manual-testing/test-suite.md#man-tc-017), [MAN-TC-030](../manual-testing/test-suite.md#man-tc-030), [MAN-TC-031](../manual-testing/test-suite.md#man-tc-031), [MAN-TC-033](../manual-testing/test-suite.md#man-tc-033), [MAN-TC-042](../manual-testing/test-suite.md#man-tc-042), [MAN-TC-046](../manual-testing/test-suite.md#man-tc-046) | MAN-DATA-001, MAN-DATA-002, MAN-DATA-005, MAN-DATA-006, MAN-DATA-011, MAN-DATA-015, MAN-DATA-016, MAN-DATA-017, MAN-DATA-030, MAN-DATA-031, MAN-DATA-033, MAN-DATA-042, MAN-DATA-046 | DT-01, DT-03, DT-07, DT-09. cutoff recheck after expiry | — | RISK-MAN-003, RISK-MAN-016 | REG-001, REG-007, REG-009, REG-010, REG-014, REG-032 | Q-001, Q-002, Q-004 |
| BR-02 | [MAN-TC-001](../manual-testing/test-suite.md#man-tc-001), [MAN-TC-002](../manual-testing/test-suite.md#man-tc-002), [MAN-TC-004](../manual-testing/test-suite.md#man-tc-004), [MAN-TC-005](../manual-testing/test-suite.md#man-tc-005), [MAN-TC-007](../manual-testing/test-suite.md#man-tc-007), [MAN-TC-008](../manual-testing/test-suite.md#man-tc-008), [MAN-TC-011](../manual-testing/test-suite.md#man-tc-011), [MAN-TC-013](../manual-testing/test-suite.md#man-tc-013), [MAN-TC-018](../manual-testing/test-suite.md#man-tc-018), [MAN-TC-019](../manual-testing/test-suite.md#man-tc-019), [MAN-TC-020](../manual-testing/test-suite.md#man-tc-020), [MAN-TC-021](../manual-testing/test-suite.md#man-tc-021), [MAN-TC-022](../manual-testing/test-suite.md#man-tc-022), [MAN-TC-023](../manual-testing/test-suite.md#man-tc-023), [MAN-TC-024](../manual-testing/test-suite.md#man-tc-024), [MAN-TC-025](../manual-testing/test-suite.md#man-tc-025), [MAN-TC-030](../manual-testing/test-suite.md#man-tc-030), [MAN-TC-031](../manual-testing/test-suite.md#man-tc-031), [MAN-TC-032](../manual-testing/test-suite.md#man-tc-032), [MAN-TC-033](../manual-testing/test-suite.md#man-tc-033), [MAN-TC-044](../manual-testing/test-suite.md#man-tc-044), [MAN-TC-045](../manual-testing/test-suite.md#man-tc-045), [MAN-TC-050](../manual-testing/test-suite.md#man-tc-050) | MAN-DATA-001, MAN-DATA-002, MAN-DATA-004, MAN-DATA-005, MAN-DATA-007, MAN-DATA-008, MAN-DATA-011, MAN-DATA-013, MAN-DATA-018, MAN-DATA-019, MAN-DATA-020, MAN-DATA-021, MAN-DATA-022, MAN-DATA-023, MAN-DATA-024, MAN-DATA-025, MAN-DATA-030, MAN-DATA-031, MAN-DATA-032, MAN-DATA-033, MAN-DATA-044, MAN-DATA-045, MAN-DATA-050 | DT-01, DT-04, DT-07, DT-09. conflict can still block after expiry | — | RISK-MAN-001, RISK-MAN-006, RISK-MAN-007, RISK-MAN-016 | REG-002, REG-003, REG-011, REG-012, REG-014, REG-016, REG-022, REG-025, REG-032 | Q-003, Q-004, Q-006, Q-012 |
| BR-03 | [MAN-TC-001](../manual-testing/test-suite.md#man-tc-001), [MAN-TC-002](../manual-testing/test-suite.md#man-tc-002), [MAN-TC-003](../manual-testing/test-suite.md#man-tc-003), [MAN-TC-005](../manual-testing/test-suite.md#man-tc-005), [MAN-TC-009](../manual-testing/test-suite.md#man-tc-009), [MAN-TC-010](../manual-testing/test-suite.md#man-tc-010), [MAN-TC-012](../manual-testing/test-suite.md#man-tc-012), [MAN-TC-030](../manual-testing/test-suite.md#man-tc-030), [MAN-TC-033](../manual-testing/test-suite.md#man-tc-033), [MAN-TC-050](../manual-testing/test-suite.md#man-tc-050) | MAN-DATA-001, MAN-DATA-002, MAN-DATA-003, MAN-DATA-005, MAN-DATA-009, MAN-DATA-010, MAN-DATA-012, MAN-DATA-030, MAN-DATA-033, MAN-DATA-050 | DT-01, DT-05, DT-09. incompatibility can still block after expiry | — | RISK-MAN-004 | REG-002, REG-014, REG-015 | Q-005 |
| BR-04 | [MAN-TC-001](../manual-testing/test-suite.md#man-tc-001), [MAN-TC-002](../manual-testing/test-suite.md#man-tc-002), [MAN-TC-038](../manual-testing/test-suite.md#man-tc-038), [MAN-TC-039](../manual-testing/test-suite.md#man-tc-039), [MAN-TC-043](../manual-testing/test-suite.md#man-tc-043), [MAN-TC-047](../manual-testing/test-suite.md#man-tc-047), [MAN-TC-048](../manual-testing/test-suite.md#man-tc-048) | MAN-DATA-001, MAN-DATA-002, MAN-DATA-038, MAN-DATA-039, MAN-DATA-043, MAN-DATA-047, MAN-DATA-048 | DT-01 success and DT-10 fault/race. submitted → successful | AUD-01–AUD-06 | RISK-MAN-008, RISK-MAN-009, RISK-MAN-010 | REG-002, REG-006, REG-018, REG-028, REG-030 | Q-010, Q-012, Q-013, Q-014, Q-027, Q-028, Q-030 |
| BR-05 | [MAN-TC-001](../manual-testing/test-suite.md#man-tc-001), [MAN-TC-002](../manual-testing/test-suite.md#man-tc-002), [MAN-TC-040](../manual-testing/test-suite.md#man-tc-040), [MAN-TC-041](../manual-testing/test-suite.md#man-tc-041), [MAN-TC-042](../manual-testing/test-suite.md#man-tc-042), [MAN-TC-047](../manual-testing/test-suite.md#man-tc-047), [MAN-TC-049](../manual-testing/test-suite.md#man-tc-049) | MAN-DATA-001, MAN-DATA-002, MAN-DATA-040, MAN-DATA-041, MAN-DATA-042, MAN-DATA-047, MAN-DATA-049 | DT-01 success, DT-03 rejection and DT-10 diagnostics. submitted → successful | EML-01–EML-06 | RISK-MAN-008, RISK-MAN-011, RISK-MAN-012, RISK-MAN-013 | REG-002, REG-007, REG-019, REG-020, REG-030 | Q-011, Q-013, Q-014, Q-027, Q-028 |
| BR-06 | [MAN-TC-001](../manual-testing/test-suite.md#man-tc-001), [MAN-TC-002](../manual-testing/test-suite.md#man-tc-002), [MAN-TC-014](../manual-testing/test-suite.md#man-tc-014), [MAN-TC-026](../manual-testing/test-suite.md#man-tc-026), [MAN-TC-027](../manual-testing/test-suite.md#man-tc-027), [MAN-TC-028](../manual-testing/test-suite.md#man-tc-028), [MAN-TC-029](../manual-testing/test-suite.md#man-tc-029), [MAN-TC-030](../manual-testing/test-suite.md#man-tc-030), [MAN-TC-031](../manual-testing/test-suite.md#man-tc-031), [MAN-TC-037](../manual-testing/test-suite.md#man-tc-037), [MAN-TC-043](../manual-testing/test-suite.md#man-tc-043), [MAN-TC-047](../manual-testing/test-suite.md#man-tc-047), [MAN-TC-048](../manual-testing/test-suite.md#man-tc-048), [MAN-TC-049](../manual-testing/test-suite.md#man-tc-049), [MAN-TC-050](../manual-testing/test-suite.md#man-tc-050) | MAN-DATA-001, MAN-DATA-002, MAN-DATA-014, MAN-DATA-026, MAN-DATA-027, MAN-DATA-028, MAN-DATA-029, MAN-DATA-030, MAN-DATA-031, MAN-DATA-037, MAN-DATA-043, MAN-DATA-047, MAN-DATA-048, MAN-DATA-049, MAN-DATA-050 | DT-01, DT-06, DT-08, DT-09. success → locked → expiry → re-evaluation | — | RISK-MAN-005, RISK-MAN-006, RISK-MAN-008, RISK-MAN-016 | REG-002, REG-004, REG-013, REG-014, REG-022, REG-024, REG-029, REG-030, REG-032 | Q-004, Q-008, Q-009, Q-012, Q-014, Q-029 |

## Audit, email and hypothetical defect

Six audit and six email procedures map to 18 existing case and dataset pairs. The procedures cover traceable successful records, both confirmation triggers, notification stage distinctions, rejected operations and dependency failures. Evidence templates remain blank. The hypothetical report addresses the 30-minute cross-campaign overlap using MAN-TC-008 and MAN-DATA-008. Both proposed triage ratings are High. Workbook report content and the Markdown example remain aligned. The sample is not a defect observation.

## Assumptions and risk assessment

Twenty unresolved manual-testing questions have proposed interpretations and recommended clarifications. They cover cutoff authority, overlap semantics, location type, permissions, lock behavior, audit and email evidence, races, duplicate requests, partial outcomes and downstream visibility. Three distinct questions were added to the central register for lock identity scope, confirmed audit fields and assignment consumers.

| Risk priority | Count |
| --- | --- |
| High | 12 |
| Medium | 3 |
| Low | 1 |

The top risks are unsafe ownership, double-booking, authorization bypass, post-start changes, lock bypass, missing audit or email triggers, and inconsistent committed state. Likelihood and impact are qualitative QA judgments.

## Regression impact

| Stage group | Checks |
| --- | --- |
| P0 | 8 |
| P1 | 14 |
| P2 | 10 |

| Impact classification | Checks |
| --- | --- |
| Direct impact | 21 |
| Potential downstream impact | 3 |
| Conditional impact requiring confirmation | 8 |

| Affected component | Checks |
| --- | --- |
| Campaign Management | 4 |
| Route Management | 8 |
| Campaign Dashboard | 2 |
| Audit Logging | 3 |
| Email Notifications | 3 |
| Permissions and Security | 3 |
| Agent Management | 3 |
| Integration and Reporting | 4 |
| Field Agent Mobile App | 2 |

27 checks reuse existing manual cases and reference 44 distinct canonical case IDs. 5 are additional conditional checks for existing journeys or shared dependencies. The new checklist does not change case priorities or expand the canonical suite.

## Workbook, traceability and integrity

The [workbook](../manual-testing/Oppizi_Manual_Test_Suite.xlsx) now uses six sheets for everyday QA work. Test Cases and Test Data contain the canonical cases and fixture mappings. Audit & Email, Bug Report, Regression, and Assumptions & Risks bring the execution essentials into the workbook. The detailed decision rules, state model, evidence templates and traceability remain in Markdown. The validated v1.0.0 workbook remains available as the historical baseline.

MAN-DEL-001 through MAN-DEL-007 are satisfied for design. The [traceability matrix](../docs/TRACEABILITY_MATRIX.md) preserves the six business rule verification IDs and their Not Executed status. New references resolve to the canonical cases, datasets, requirement IDs, procedures and central assumptions. The operational checklist also links to known architectural requirements where an existing journey motivates a conditional check.

The original review verified the architecture, API source and evidence. The simplified manual suite and hypothetical sample report retain their case and requirement IDs. Internal links, Git ignore rules, document structure and whitespace checks passed.

## Findings, corrections and execution limits

The review resolved the outstanding design deliverables by adding the central assumption views, qualitative risk register and conditional regression selection. No mandatory case gap required altering the existing suite. The audit/email case references, evidence sheets and hypothetical defect were retained. The report preserves unconfirmed policies as diagnostics, including lock overrides, duplicate handling and any reporting dependency.

Part 3 is ready for submission. A real environment, confirmed product policies, controlled fixtures and authorized evidence access are required before any manual or regression execution. No live API requests or email sends were made.
