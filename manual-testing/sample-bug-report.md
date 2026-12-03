# SAMPLE BUG REPORT — HYPOTHETICAL SCENARIO

This defect has not been observed in an actual Oppizi environment. It is an illustrative example prepared for the QA assignment.

## Defect summary

| Field | Details |
| --- | --- |
| Defect ID | SAMPLE-BUG-001 |
| Title | Reassignment allows double-booking when the receiving agent has an overlapping route in another campaign |
| Classification | Hypothetical sample defect |
| Component | Route reassignment and schedule conflict validation |
| Proposed severity | High |
| Proposed priority | High |
| Related requirements | MAN-BR-002, MAN-DEL-005 |
| Business rule | BR-02 — The receiving agent must not have an overlapping route at the same time. |
| Verification IDs | V-MAN-BR-002, V-MAN-DEL-005 |
| Test case and decision rule | [MAN-TC-008](test-suite.md#man-tc-008), DT-04 |
| Dataset | [MAN-DATA-008](test-data-requirements.md#man-data-008) |
| Environment | Intended for an isolated Oppizi test environment using synthetic fixtures. Environment, build and client version are unavailable. |
| Reproducibility | Not measured; scenario has not been executed. |
| Reproduction status | Not Executed |
| Defect status | Illustrative sample only. No actual defect was filed. |
| Attachments | Not Available — Hypothetical Example. |

## Preconditions and synthetic data

Use an isolated copy of MAN-DATA-008 from the [test data catalogue](test-data-catalogue.md). The fixed evaluation instant is **2026-10-24 12:00:00 UTC**. Authorize **USR-M (Morgan Test)** for both **CAM-A (Campaign Alpha)** and **CAM-B (Campaign Beta)** in the test fixture. Both campaigns start **2026-10-27 12:00:00 UTC**, after the evaluation instant. The candidate is unlocked and the location comparison is **Indoor / Indoor / Match**. Verify that both route and agent references are valid and both existing assignments are active.

| Route | Campaign | Initial agent | Start UTC | End UTC | Type |
| --- | --- | --- | --- | --- | --- |
| R-A (candidate) | CAM-A | AG-A (Agent Alder) | 2026-10-28 10:00:00 | 2026-10-28 11:00:00 | Indoor |
| R-BETA (existing) | CAM-B | AG-B (Agent Birch) | 2026-10-28 10:15:00 | 2026-10-28 10:45:00 | Indoor |

The intersection is **2026-10-28 10:15:00–10:45:00 UTC**, a **30-minute overlap**. Its start is the later of the two starts and its end is the earlier of the two ends. The intervals overlap under either endpoint convention, so adjacency policy does not determine this scenario.

## Steps to reproduce

1. In the approved test environment, initialize MAN-DATA-008 at the evaluation instant or use an approved equivalent fixture that preserves the offsets. Use USR-M and confirm access to both campaigns, future campaign starts, matching types, and no lock on R-A.
2. Open the assignment for R-A in CAM-A using the authorized manager workflow. Record that AG-A is its current owner and verify that AG-B already owns R-BETA in CAM-B for the full overlapping interval.
3. Attempt to reassign R-A to AG-B through the supported cross-campaign workflow. Submit once if submission is available. Record the response or, if the workflow prevents submission, the observed restriction.
4. Refresh the assignment and the receiver’s schedule through an authorized read. Verify the owner of R-A and whether AG-B shows one or both routes.

## Expected result

BR-02 requires the reassignment to be rejected because AG-B has an overlapping active route in another campaign. R-A remains assigned to AG-A. AG-B retains R-BETA and does not acquire R-A. Exact feedback text and how the restriction is shown are outside this check.

## Hypothetical actual result

In this illustrative failure, the operation reports success and the persisted assignment for R-A changes to AG-B. AG-B then holds R-A and R-BETA concurrently for 30 minutes. This outcome is hypothetical and was not observed.

## Business impact and triage

**High severity** is proposed because double-booking one agent can create incompatible work schedules, missed flyer deliveries and disruption across two campaigns. **High priority** is proposed because the reassignment workflow could save the conflict and require managers to reconcile two schedules before delivery begins. No production incident or customer impact was observed. The available evidence does not support a Critical or Blocker classification.

Potential downstream effects include inconsistent manager and agent schedules or a misleading confirmation about the invalid move. Audit entries, email triggers and route locking need separate checks. The hypothetical scenario establishes no failure in those subsystems.

## Evidence to collect if observed

| Evidence | Capture scope |
| --- | --- |
| Fixture and build | Environment, build or version, client, USR-M permission scope and dataset ID. |
| Before submission | R-A assigned to AG-A, AG-B’s active R-BETA schedule, both campaign starts, compared location types and R-A lock state. |
| Operation | Submission and completion timestamps with offsets, displayed outcome, and operation or correlation ID if exposed. |
| Persisted result | R-A owner after a fresh read and AG-B’s resulting schedule with both route IDs and complete UTC intervals. |
| Related side effects | Approved audit information and, where relevant, approved notification evidence and lock status. Correlate them to the same operation. |

Use the [blank evidence templates](evidence-templates.md) and approved private evidence storage. Do not attach credentials, personal data or unrestricted raw captures.

## Investigation suggestions

- Check whether the receiver’s active schedule lookup includes applicable assignments in other campaigns.
- Compare canonical interval values and time zones. Examine the authoritative conflict check before assignment persistence.
- Check for stale availability between selection and submission and for conflicting writes from concurrent reassignment attempts.

These are investigation areas. The failure mechanism and root cause are unknown.

## Retest and focused regression

1. Repeat MAN-TC-008 with a clean MAN-DATA-008 clone. Confirm a rejection, R-A still owned by AG-A, and AG-B still assigned to R-BETA only.
2. Compare with [MAN-TC-007](test-suite.md#man-tc-007) for same-campaign collision detection and [MAN-TC-004](test-suite.md#man-tc-004) for a valid non-overlapping reassignment. These controls check scope and guard against indiscriminate rejection.
3. Apply the evidence approach in [MAN-TC-042](test-suite.md#man-tc-042) to check for misleading success evidence after rejection. Use [AUD-05](audit-verification-guide.md#aud-05-review-rejected-operations) and [EML-04](email-verification-guide.md#eml-04-check-rejected-operations) where evidence access exists. Separate legitimate failure or security events from success evidence.
4. Verify applicable scope and lock controls with [MAN-TC-033](test-suite.md#man-tc-033) and [MAN-TC-026](test-suite.md#man-tc-026). Use the confirmed permission policy and prepared lock state. Reset each fixture independently after capturing evidence.

## Assumptions and limitations

[Q-007](../docs/ASSUMPTIONS_AND_QUESTIONS.md) leaves the actual manager permission matrix open. MAN-DATA-008 explicitly provisions an authorized manager for both campaigns. Both starts are safely in the future, both types match, and both assignments are active. This isolates BR-02 without relying on a boundary interpretation or an optional override. Open questions about rejected-attempt records and evidence timing apply only to the downstream checks. The sample provides a reproducible design for future execution, with no measured reproduction rate or actual Oppizi finding.
