# Route Reassignment Manual Test Suite

All 50 cases are **Not Executed**. Use the [Excel workbook](Oppizi_Manual_Test_Suite.xlsx) for execution tracking. The [test data catalogue](test-data-catalogue.md) provides exact UTC dates and time windows. The [setup index](test-data-requirements.md) links each case to its fixture and variants.

## Before testing

- Use an isolated fixture and an authorized account. A, B and C are the original, receiving and alternate agents in the fixture. R is the candidate route. Use the fixture’s manager unless the case specifies another actor.
- Confirm the current owner, campaign start, receiver schedule, compared location types and lock state. For time-bound cases, record the authoritative time and offset. Use approved controlled time or prepared state.
- Verify the result through a fresh authorized read. Use the [audit and email guides](audit-email-evidence-matrix.md) for correlated evidence. Record unavailable evidence separately. Restore the fixture and clear approved test sinks after capture.
- Use the [decision table](reassignment-decision-table.md), [lock state model](route-lock-state-model.md) and [assumptions](assumptions-and-risks.md) for policy-dependent cases. Treat unconfirmed outcomes as diagnostic.

### MAN-TC-001

**Reassign an eligible route within one campaign**

- **Description / Preconditions:** Route R is unlocked in Campaign Alpha. Agent A owns it. Agent B is available and both location types are indoor.
- **Test Data:** [MAN-DATA-001](test-data-requirements.md#man-data-001)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-BR-004, MAN-BR-005, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Submit one A-to-B reassignment.
2. Read the saved owner. Check the audit entry, both email triggers and the route lock.

**Expected Result**

B owns R. The move has a matching audit entry and a confirmation trigger for each agent. R is locked for 24 hours.
Evidence: AUD-01, AUD-02, EML-01, EML-02, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-002

**Reassign an eligible route across campaigns**

- **Description / Preconditions:** Alpha and Beta start at T+72h. The manager has access to both campaigns.
- **Test Data:** [MAN-DATA-002](test-data-requirements.md#man-data-002)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-BR-004, MAN-BR-005, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Submit A-to-B reassignment from Alpha to Beta and read the saved owner.
2. Check the audit entry, both email triggers and the lock.
3. On separate copies, make Alpha started and Beta future, then reverse the states. Submit once per copy and record the controlling cutoff if available.

**Expected Result**

The both-future move saves B as owner and produces an audit entry, both confirmation triggers and a lock. For the staggered variants, apply the confirmed campaign cutoff policy. A rejected move leaves A assigned.
Evidence: AUD-01, AUD-02, EML-01, EML-02, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-003

**Reassign a route with matching outdoor types**

- **Description / Preconditions:** R and the receiver’s comparison type are both outdoor.
- **Test Data:** [MAN-DATA-003](test-data-requirements.md#man-data-003)
- **Priority:** Medium
- **Requirement:** MAN-BR-003, MAN-DEL-001

**Steps to Reproduce**

1. Confirm both types.
2. Submit the reassignment and read the saved owner.

**Expected Result**

Matching outdoor types allow the otherwise eligible move. B owns R.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-004

**Reassign to an agent with a non-overlapping route**

- **Description / Preconditions:** B has an active route 12:00–13:00 UTC on R's route date.
- **Test Data:** [MAN-DATA-004](test-data-requirements.md#man-data-004)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Compare R with B’s existing 12:00–13:00 UTC route.
2. Submit the reassignment and check B’s saved schedule.

**Expected Result**

R is assigned to B, and B's pre-existing non-overlapping route remains assigned at its original time.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-005

**Verify both agent schedules after reassignment**

- **Description / Preconditions:** Use two separate agent views where supported. Confirm R starts assigned only to A.
- **Test Data:** [MAN-DATA-005](test-data-requirements.md#man-data-005)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-DEL-001

**Steps to Reproduce**

1. Submit the eligible move from A to B.
2. Refresh both agent views and compare the route ID with the manager’s saved assignment.

**Expected Result**

The effective assignment is B. Proposed downstream check: A's active schedule no longer offers R and B's schedule shows R, without duplicate active assignment.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-006

**Reject reassignment after campaign start**

- **Description / Preconditions:** Authoritative campaign start C=T−24h; other gates pass.
- **Test Data:** [MAN-DATA-006](test-data-requirements.md#man-data-006)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the campaign has started.
2. Submit the reassignment and read the saved owner.

**Expected Result**

A remains assigned to R. The operation does not report success.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-007

**Reject same-campaign overlap**

- **Description / Preconditions:** B has an active Alpha route 10:15–10:45 UTC on R's date.
- **Test Data:** [MAN-DATA-007](test-data-requirements.md#man-data-007)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Confirm both route windows in Alpha, attempt reassignment, and inspect both owners.

**Expected Result**

R remains with A and B retains the original conflicting route.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-008

**Reject an overlap in another campaign**

- **Description / Preconditions:** Both campaigns are future and the manager can act in both. B has an active Beta route from 10:15 to 10:45 UTC on R’s date.
- **Test Data:** [MAN-DATA-008](test-data-requirements.md#man-data-008)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Attempt to reassign R from A in Alpha to B in Beta.
2. Read R’s saved owner and B’s Beta schedule.

**Expected Result**

R stays with A. B keeps the existing Beta route and does not acquire R.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-009

**Reject indoor route against outdoor type**

- **Description / Preconditions:** R is indoor; the receiver’s agreed comparison type is outdoor.
- **Test Data:** [MAN-DATA-009](test-data-requirements.md#man-data-009)
- **Priority:** High
- **Requirement:** MAN-BR-003, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the compared entities and their types, submit, and read the saved owner.

**Expected Result**

R remains with A under the confirmed type comparison rule.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-010

**Reject outdoor route against indoor type**

- **Description / Preconditions:** R is outdoor; the receiver’s agreed comparison type is indoor.
- **Test Data:** [MAN-DATA-010](test-data-requirements.md#man-data-010)
- **Priority:** High
- **Requirement:** MAN-BR-003, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the inverse mismatch, submit, and read the saved owner.

**Expected Result**

R remains with A under the confirmed type comparison rule.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-011

**Reject when the campaign has started and schedules overlap**

- **Description / Preconditions:** C=T−24h; B has an active route 10:15–10:45 UTC on R's date.
- **Test Data:** [MAN-DATA-011](test-data-requirements.md#man-data-011)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Submit while the campaign-start and overlap checks both fail.
2. Read the saved owner and capture any validation feedback.

**Expected Result**

R remains with A. Record presented feedback without assuming validation order or exact wording.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-012

**Missing location type**

- **Description / Preconditions:** One of the two compared type values is unset in a supported test dataset.
- **Test Data:** [MAN-DATA-012](test-data-requirements.md#man-data-012)
- **Priority:** Medium
- **Requirement:** MAN-BR-003, MAN-DEL-001

**Steps to Reproduce**

1. Confirm which value is missing, submit, and record validation feedback and saved owner.

**Expected Result**

Diagnostic. Record whether incomplete type data blocks the operation. Proposed safe handling keeps A assigned until a valid match is established.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-013

**Stale receiving-agent reference**

- **Description / Preconditions:** B is selectable initially; controlled setup makes B ineligible or removes the reference before submission.
- **Test Data:** [MAN-DATA-013](test-data-requirements.md#man-data-013)
- **Priority:** Medium
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Select B, have the environment operator invalidate B, then submit the previously selected assignment.

**Expected Result**

Proposed: the saved route does not point to a stale or invalid agent. Record feedback and side effects.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-014

**Stale route reference**

- **Description / Preconditions:** Open R in two sessions. Use approved setup to remove or invalidate R in the second session.
- **Test Data:** [MAN-DATA-014](test-data-requirements.md#man-data-014)
- **Priority:** Medium
- **Requirement:** MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. In the first session submit the previously loaded reassignment and refresh the route view.

**Expected Result**

Proposed: the action does not recreate the removed route or write a successful reassignment for an invalid reference. Record the actual outcome.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-015

**Submit one second before campaign start**

- **Description / Preconditions:** Submit at C−1 second in a controlled isolated case; all other gates pass.
- **Test Data:** [MAN-DATA-015](test-data-requirements.md#man-data-015)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the authoritative evaluation time is C−1 second.
2. Submit and check the saved owner. Run the calendar-date variant on a separate copy if that policy applies.

**Expected Result**

Under the timestamp model R transfers to B. Under a date-based policy apply the agreed local-date cutoff. Do not adjudicate before confirming the model.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-016

**Submit exactly at campaign start**

- **Description / Preconditions:** Submit at C exactly using controlled time or prepared data.
- **Test Data:** [MAN-DATA-016](test-data-requirements.md#man-data-016)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the evaluated instant is C.
2. Submit once and check the saved owner.

**Expected Result**

Under the timestamp model R remains with A at C. Under a calendar-date policy apply its agreed cutoff.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-017

**Submit one second after campaign start**

- **Description / Preconditions:** Submit at C+1 second using an isolated dataset.
- **Test Data:** [MAN-DATA-017](test-data-requirements.md#man-data-017)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the evaluated instant is C+1 second.
2. Submit once and check the saved owner.

**Expected Result**

Under the timestamp model R remains with A just after C. Apply the confirmed policy for calendar-date mode.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-018

**Beginning of candidate overlaps**

- **Description / Preconditions:** B has active route 09:30–10:15 UTC on R's date.
- **Test Data:** [MAN-DATA-018](test-data-requirements.md#man-data-018)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Compare the crossing intervals, attempt reassignment, and inspect R plus B's existing route.

**Expected Result**

R remains with A because the beginning of R overlaps.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-019

**End of candidate overlaps**

- **Description / Preconditions:** B has active route 10:45–11:30 UTC on R's date.
- **Test Data:** [MAN-DATA-019](test-data-requirements.md#man-data-019)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Compare the crossing intervals, attempt reassignment, and inspect R plus B's existing route.

**Expected Result**

R remains with A because the end of R overlaps.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-020

**Candidate lies inside existing route**

- **Description / Preconditions:** B has active route 09:00–12:00 UTC on R's date.
- **Test Data:** [MAN-DATA-020](test-data-requirements.md#man-data-020)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Compare containment, submit, and inspect R's saved owner.

**Expected Result**

R remains with A because B's route contains all of R.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-021

**Existing route lies inside candidate**

- **Description / Preconditions:** Use B's active route 10:20–10:40 UTC on R's date. Isolate interval containment from campaign scope.
- **Test Data:** [MAN-DATA-021](test-data-requirements.md#man-data-021)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Check containment from both endpoints, submit, and inspect R.

**Expected Result**

R remains with A. An overlap check that compares only R's endpoints would miss this conflict.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-022

**Identical schedule**

- **Description / Preconditions:** B has active route 10:00–11:00 UTC on R's date.
- **Test Data:** [MAN-DATA-022](test-data-requirements.md#man-data-022)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Compare both start and end times, submit, and inspect the owner and B's unchanged route.

**Expected Result**

R remains with A. Identical windows conflict.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-023

**One-minute overlap**

- **Description / Preconditions:** B has active route 10:59–12:00 UTC on R's date.
- **Test Data:** [MAN-DATA-023](test-data-requirements.md#man-data-023)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Verify one minute of overlap and attempt reassignment.

**Expected Result**

R remains with A despite the short overlap.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-024

**Check adjacency at both route boundaries**

- **Description / Preconditions:** B has an active route 09:00–10:00 UTC. Prepare an independent mirror variant at 11:00–12:00 UTC.
- **Test Data:** [MAN-DATA-024](test-data-requirements.md#man-data-024)
- **Priority:** Medium
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the shared endpoint for each mirror variant.
2. Submit once per isolated variant and read the saved owner.

**Expected Result**

Under the proposed half-open model both variants are eligible. Final verdict depends on the agreed interval semantics.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-025

**Reject an overlap across midnight**

- **Description / Preconditions:** R is 23:30–00:30 UTC next day; B's active route is 00:15–01:00 UTC on that next day.
- **Test Data:** [MAN-DATA-025](test-data-requirements.md#man-data-025)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the date and UTC time at both ends of each route.
2. Attempt the reassignment and inspect both saved schedules.

**Expected Result**

R remains with A because the intervals intersect across midnight.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-026

**Immediately after successful reassignment**

- **Description / Preconditions:** Prepare a successful A-to-B change at L=T and an otherwise eligible agent C.
- **Test Data:** [MAN-DATA-026](test-data-requirements.md#man-data-026)
- **Priority:** High
- **Requirement:** MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the first success and immediately attempt B-to-C before expiry. Inspect the current owner.

**Expected Result**

The second move is rejected and B remains assigned. The successful A-to-B change stays intact.
Evidence: AUD-01, AUD-05, EML-01, EML-04.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-027

**One second before lock expiry**

- **Description / Preconditions:** R is assigned to B after success at L. Attempt B-to-C at E−1 second, where E=L+24 elapsed hours is the proposed expiry.
- **Test Data:** [MAN-DATA-027](test-data-requirements.md#man-data-027)
- **Priority:** High
- **Requirement:** MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the prepared timestamps and submit at the controlled instant.

**Expected Result**

Under the elapsed-hours model B remains assigned and the lock still blocks the change.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-028

**Submit exactly at 24-hour lock expiry**

- **Description / Preconditions:** Prepare R assigned to B with L recorded. Evaluate at proposed E=L+24 elapsed hours. C is available and all other gates pass.
- **Test Data:** [MAN-DATA-028](test-data-requirements.md#man-data-028)
- **Priority:** High
- **Requirement:** MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the saved lock started at L and evaluate at L+24 elapsed hours.
2. Submit B-to-C and verify the saved owner and any new lock.

**Expected Result**

Under the proposed expiry convention R becomes eligible at E. A successful B-to-C change starts a new lock.
Evidence: AUD-01, AUD-02, EML-01, EML-02.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-029

**One second after lock expiry**

- **Description / Preconditions:** Use a fresh copy of the locked route with R assigned to B. Attempt B-to-C at E+1 second, and isolate all other gates.
- **Test Data:** [MAN-DATA-029](test-data-requirements.md#man-data-029)
- **Priority:** High
- **Requirement:** MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Confirm the timestamp and submit. Refresh the stored assignment and capture side effects.

**Expected Result**

Under the proposed expiry convention R moves to C and a new lock applies after success.
Evidence: AUD-01, AUD-02, EML-01, EML-02.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-030

**Recheck the other gates after lock expiry**

- **Description / Preconditions:** Use four independent expired copies assigned to B. In turn set campaign started, C conflicting, type mismatch, or manager unauthorized.
- **Test Data:** [MAN-DATA-030](test-data-requirements.md#man-data-030)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Verify expiry and the single failed gate in each fresh copy.
2. Attempt B-to-C in each copy and read the saved owner.

**Expected Result**

Expiry removes only the lock restriction. A failed applicable gate still blocks the change and B remains assigned.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-031

**Time authority at offset transition**

- **Description / Preconditions:** Use a test zone with a daylight-saving transition during the interval beginning at L. Prepare equivalent UTC instants with two different client offsets.
- **Test Data:** [MAN-DATA-031](test-data-requirements.md#man-data-031)
- **Priority:** Medium
- **Requirement:** MAN-BR-001, MAN-BR-002, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Evaluate equivalent schedule and lock instants under both offsets. Capture authoritative timestamps and the two resulting decisions.

**Expected Result**

Diagnostic until time policy is confirmed. Proposed elapsed-hours handling and normalized schedules yield the same decisions for the same instant.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-032

**Cancelled or inactive conflicting route**

- **Description / Preconditions:** Prepare B with the same overlapping route in active, cancelled and inactive states in three independent copies.
- **Test Data:** [MAN-DATA-032](test-data-requirements.md#man-data-032)
- **Priority:** Medium
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Attempt each case once. Capture the configured state and final owner for each attempt.

**Expected Result**

Active overlap blocks. Cancelled and inactive outcomes remain open pending the conflict policy.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-033

**Check reassignment with limited campaign permissions**

- **Description / Preconditions:** Use source-only, destination-only and neither-scope managers on separate copies.
- **Test Data:** [MAN-DATA-033](test-data-requirements.md#man-data-033)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-DEL-001

**Steps to Reproduce**

1. Attempt the move with each manager scope on a separate copy.
2. Where approved, check the supported submission action independently of the client. Verify the saved owner with an authorized account.

**Expected Result**

Proposed security expectation: scopes that the agreed policy deems insufficient must leave R assigned to A. If policy is unconfirmed, record the outcome as diagnostic.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-034

**Read-only user**

- **Description / Preconditions:** Use an account configured to read route data without assignment authority.
- **Test Data:** [MAN-DATA-034](test-data-requirements.md#man-data-034)
- **Priority:** High
- **Requirement:** MAN-DEL-001

**Steps to Reproduce**

1. Try the action in the supported client. If approved and available, verify the service-side result. Confirm owner with M.

**Expected Result**

Proposed authorization expectation: read permissions alone do not change the assignment.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-035

**Field agent role**

- **Description / Preconditions:** Use a field-agent test account without manager privileges.
- **Test Data:** [MAN-DATA-035](test-data-requirements.md#man-data-035)
- **Priority:** High
- **Requirement:** MAN-DEL-001

**Steps to Reproduce**

1. Open its route context and attempt reassignment using approved test access. Confirm owner with M.

**Expected Result**

Proposed authorization expectation: a field-agent account without the required permission cannot reassign R.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-036

**Unauthenticated or expired session**

- **Description / Preconditions:** Prepare an unauthenticated copy and an expired-session copy after selecting B.
- **Test Data:** [MAN-DATA-036](test-data-requirements.md#man-data-036)
- **Priority:** High
- **Requirement:** MAN-DEL-001

**Steps to Reproduce**

1. Try the operation in each copy without restoring authentication. Reopen as M to verify persisted state.

**Expected Result**

Proposed authorization expectation: neither session changes the assignment or reports a successful move.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-037

**Administrator lock override**

- **Description / Preconditions:** Prepare locked R owned by B and a proposed administrator test account.
- **Test Data:** [MAN-DATA-037](test-data-requirements.md#man-data-037)
- **Priority:** Medium
- **Requirement:** MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Attempt B-to-C during the lock via supported admin access if that operation exists. Record whether override, reason, and audit evidence are supported.

**Expected Result**

Diagnostic until override policy is confirmed. Ordinary lock behavior remains enforced; evaluate an override only against the approved contract.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-038

**Match a successful move to its audit entry**

- **Description / Preconditions:** Use approved access to audit evidence. Record R, A and B before submission.
- **Test Data:** [MAN-DATA-038](test-data-requirements.md#man-data-038)
- **Priority:** High
- **Requirement:** MAN-BR-004, MAN-DEL-001, MAN-DEL-003

**Steps to Reproduce**

1. Submit one reassignment as the manager and confirm it saved.
2. Find the matching audit entry. Compare the route and both agent IDs if available.

**Expected Result**

Successful reassignment has a corresponding audit entry. If the evidence exposes route and agent fields, they identify the same R, A and B.
Evidence: AUD-01, AUD-02.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-039

**Audit actor and operation time**

- **Description / Preconditions:** Use approved audit access and known M identity and authoritative test clock.
- **Test Data:** [MAN-DATA-039](test-data-requirements.md#man-data-039)
- **Priority:** Medium
- **Requirement:** MAN-BR-004, MAN-DEL-001, MAN-DEL-003

**Steps to Reproduce**

1. Capture a timestamp window around one successful move. Inspect actor and event time fields if the audit contract includes them.

**Expected Result**

The audit entry exists. When exposed, actor identifies M and event time aligns with the recorded operation window under the agreed time authority.
Evidence: AUD-01, AUD-02.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-040

**Verify separate confirmations for both agents**

- **Description / Preconditions:** Provide separate sinks for A and B with access to email sent evidence or test inboxes.
- **Test Data:** [MAN-DATA-040](test-data-requirements.md#man-data-040)
- **Priority:** High
- **Requirement:** MAN-BR-005, MAN-DEL-001, MAN-DEL-004

**Steps to Reproduce**

1. Submit one successful move.
2. Check the correlated trigger for each recipient. If test inboxes are available, check receipt separately.

**Expected Result**

Both recipients have a confirmation trigger. Check route and reassignment information against the submission where the template exposes those details; report trigger and inbox receipt separately.
Evidence: EML-01, EML-02, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-041

**Single success notification cardinality**

- **Description / Preconditions:** Provide cleared A and B test sinks with an agreed observation window.
- **Test Data:** [MAN-DATA-041](test-data-requirements.md#man-data-041)
- **Priority:** Medium
- **Requirement:** MAN-BR-005, MAN-DEL-001, MAN-DEL-004

**Steps to Reproduce**

1. Submit exactly once, then count correlated triggers and delivered copies per recipient across the observation window.

**Expected Result**

Confirmed: each agent has a trigger. Proposed if the contract requires one confirmation per recipient: no duplicate confirmation for the same operation.
Evidence: EML-01, EML-03, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-042

**No misleading success confirmation after rejection**

- **Description / Preconditions:** Campaign is started; provide isolated audit and email evidence sinks.
- **Test Data:** [MAN-DATA-042](test-data-requirements.md#man-data-042)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-BR-005, MAN-DEL-001, MAN-DEL-004

**Steps to Reproduce**

1. Attempt reassignment once and verify no change. Search for success-labelled audit and email evidence for that attempt.

**Expected Result**

R remains with A. Proposed: no misleading success confirmation. A separate failure or security event may be legitimate and should be recorded independently.
Evidence: AUD-05, EML-04, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-043

**Submit competing changes to the same route**

- **Description / Preconditions:** Use separate sessions with two authorized managers. Each sees A as owner of R. One selects eligible agent B and the other selects eligible agent C.
- **Test Data:** [MAN-DATA-043](test-data-requirements.md#man-data-043)
- **Priority:** High
- **Requirement:** MAN-BR-004, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Coordinate both submissions while both sessions still show A.
2. Record both responses, the saved owner, lock and matching audit and email events.
3. Close both sessions after capture and reset the fixtures.

**Expected Result**

The proposed consistency check expects one effective owner and consistent success evidence. Winner selection and error handling remain open.
Evidence: AUD-02, AUD-04, AUD-05, EML-01, EML-04, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-044

**Submit two overlapping routes to one agent**

- **Description / Preconditions:** R and a second route overlap. Use separate managers to select the same initially available B.
- **Test Data:** [MAN-DATA-044](test-data-requirements.md#man-data-044)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Coordinate both submissions while B appears available.
2. Read both saved owners and B’s schedule.
3. Close both sessions after capture and reset the fixtures.

**Expected Result**

Proposed concurrency invariant derived from BR-02: final state does not assign both overlapping routes to B. The order and winning request are open.
Evidence: AUD-02, AUD-04, EML-01, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-045

**Add a conflict after the receiver is selected**

- **Description / Preconditions:** B has no conflict when selected. A second approved action then assigns B an overlapping active route.
- **Test Data:** [MAN-DATA-045](test-data-requirements.md#man-data-045)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-DEL-001

**Steps to Reproduce**

1. Select B for R.
2. Create B’s overlapping active assignment before confirming.
3. Submit the stale selection and check both saved routes.
4. Close both sessions after capture and reset the fixtures.

**Expected Result**

Proposed final validation against current availability prevents overlapping assignments. Record whether the stale view is corrected or a separate conflict appears.
Evidence: AUD-01, AUD-05, EML-01, EML-04.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-046

**Submit as the campaign crosses its start time**

- **Description / Preconditions:** Open selection at C−1 second. Use controlled scheduling to make the operation complete after C.
- **Test Data:** [MAN-DATA-046](test-data-requirements.md#man-data-046)
- **Priority:** High
- **Requirement:** MAN-BR-001, MAN-DEL-001

**Steps to Reproduce**

1. Open the selection one second before campaign start.
2. Submit while the client still shows eligibility. Record submission, evaluation and completion times where available.
3. Close both sessions after capture and reset the fixtures.

**Expected Result**

Diagnostic. Whether the request is eligible depends on the agreed authoritative evaluation point. Any success must comply with that rule.
Evidence: AUD-02, AUD-05, EML-01, EML-04, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-047

**Submit the same reassignment twice**

- **Description / Preconditions:** Prepare a fresh eligible change and approved means to resubmit the same intent quickly.
- **Test Data:** [MAN-DATA-047](test-data-requirements.md#man-data-047)
- **Priority:** High
- **Requirement:** MAN-BR-004, MAN-BR-005, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Submit the same intent twice in a controlled window.
2. Compare the saved owner and lock with the audit entries and email triggers.
3. Close both sessions after capture and reset the fixtures.

**Expected Result**

Proposed consistency: one effective owner and coherent success side effects. Record duplicate handling and whether idempotency is supported.
Evidence: AUD-01, AUD-03, EML-01, EML-03, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-048

**Check reassignment when audit recording is unavailable**

- **Description / Preconditions:** Approved fault setup makes audit recording unavailable without altering other gates.
- **Test Data:** [MAN-DATA-048](test-data-requirements.md#man-data-048)
- **Priority:** High
- **Requirement:** MAN-BR-004, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Attempt reassignment once. Compare outcome with owner, lock, notification events and audit evidence before and after recovery.
2. Restore the dependency, capture recovery state and reset the fixture.

**Expected Result**

Diagnostic. A successful reassignment requires an audit entry. Record any success without audit evidence and any partial state without assuming rollback or retries.
Evidence: AUD-01, AUD-06, EML-01, EML-05.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-049

**Check reassignment when one email path fails**

- **Description / Preconditions:** Use an approved notification fault for one recipient with the other sink observable.
- **Test Data:** [MAN-DATA-049](test-data-requirements.md#man-data-049)
- **Priority:** High
- **Requirement:** MAN-BR-005, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Attempt reassignment once. Inspect owner, lock, audit, trigger events and delivery outcomes for both recipients before and after recovery.
2. Restore the dependency, capture recovery state and reset the fixture.

**Expected Result**

Diagnostic. Verify whether triggers for both agents were recorded and distinguish delivery failure. Exact retries, rollback and recovery are pending policy.
Evidence: AUD-01, AUD-02, EML-01, EML-02, EML-05, EML-06.

**Actual Result:**

**Status:** Not Executed

### MAN-TC-050

**Compare the manager and mobile views after reassignment**

- **Description / Preconditions:** Provide authorized manager and two test mobile sessions on the same route.
- **Test Data:** [MAN-DATA-050](test-data-requirements.md#man-data-050)
- **Priority:** High
- **Requirement:** MAN-BR-002, MAN-BR-003, MAN-BR-006, MAN-DEL-001

**Steps to Reproduce**

1. Submit the eligible A-to-B reassignment.
2. Refresh using the supported client behavior. Compare the route, owner and schedule in all three views.

**Expected Result**

Proposed downstream consistency: the manager and agent views converge on one effective assignment after the agreed refresh window. Record delays without assuming immediate synchronization.
Evidence: AUD-01, EML-01, EML-02.

**Actual Result:**

**Status:** Not Executed
