# Route Reassignment Manual Test Suite

**Execution status for every case: Not Executed.** Use the [completed test data catalogue](test-data-catalogue.md), [case-specific setup index](test-data-requirements.md), [decision table](reassignment-decision-table.md), [state model](route-lock-state-model.md), and [assumptions register](../docs/ASSUMPTIONS_AND_QUESTIONS.md). Screen and service actions below are conceptual.

## Execution conventions

- Each case starts from its own dataset copy. Confirm the route identifier, owner, campaign cutoff, receiver schedule, type and lock state before changing anything. Use M unless a case names a different actor. Sign in only through approved test access.
- Capture the outcome from a fresh authorized read and compare it with the precondition. Capture approved audit and notification evidence only when required by the case and available. A rejected change leaves the original effective assignment intact. Separate failure or security events remain an open policy question.
- Record the authoritative test time and offsets on time-sensitive cases. Use prepared state or controlled test time when supported. Set assumption-dependent variants to blocked during execution if the policy or setup cannot be established. Record diagnostic outcomes without treating provisional expectations as confirmed rules.
- After gathering evidence, restore the fixture through approved reset or provisioning controls and clear test notification sinks where relevant. Preserve evidence in approved storage. A case's cleanup instructions apply in addition to this convention.

### MAN-TC-001

**Successful same-campaign indoor reassignment**

- Related requirements: MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-BR-004, MAN-BR-005, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-01, BR-02, BR-03, BR-04, BR-05, BR-06.
- Category: Functional. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-001](test-data-requirements.md#man-data-001).
- Preconditions: Default eligible setup.
- Assumptions: None specific to this case.

- Verification procedures: AUD-01, AUD-02, EML-01, EML-02, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit the reassignment of route R from agent A to agent B within Campaign Alpha. Read the saved assignment and inspect available audit, email, and lock evidence.

**Expected results**

R is assigned to B. Verify the corresponding audit event, confirmation trigger for both A and B, and active 24-hour lock.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-002

**Successful cross-campaign reassignment**

- Related requirements: MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-BR-004, MAN-BR-005, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-01, BR-02, BR-03, BR-04, BR-05, BR-06.
- Category: Functional. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-002](test-data-requirements.md#man-data-002).
- Preconditions: Alpha and Beta both start at T+72h. Manager M can act in both. Prepare diagnostic copies with one campaign started and the other future.
- Assumptions: Q-002, Q-007. See the central register.

- Verification procedures: AUD-01, AUD-02, EML-01, EML-02, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Open R in Alpha, select B from Beta using the supported workflow, and submit.
3. Verify the saved assignment, audit event, confirmation triggers and lock.
4. On separate diagnostic copies, make Alpha started and Beta future, then reverse the two states. Submit once per copy and record the controlling cutoff if the environment exposes it.

**Expected results**

In the both-future control, R is assigned to B across campaigns. The corresponding audit event, both confirmation triggers, and lock are present. For the staggered copies, the expected verdict depends on the controlling campaign policy in Q-002. A move blocked under that policy leaves A assigned.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-003

**Matching outdoor route**

- Related requirements: MAN-BR-003, MAN-DEL-001.
- Business rules: BR-03.
- Category: Functional. Priority: Medium. Decision rule: DT-01.
- Test data: [MAN-DATA-003](test-data-requirements.md#man-data-003).
- Preconditions: R and the corresponding receiving location context are both outdoor.
- Assumptions: Q-005. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm both configured types, submit, and read the saved assignment.

**Expected results**

Matching outdoor types do not prevent an otherwise eligible reassignment. R is assigned to B.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-004

**Available agent with a disjoint route**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Functional. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-004](test-data-requirements.md#man-data-004).
- Preconditions: B has an active route 12:00–13:00 UTC on R's route date.
- Assumptions: None specific to this case.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Compare B's existing route to R, then submit and inspect B's schedule.

**Expected results**

R is assigned to B, and B's pre-existing non-overlapping route remains assigned at its original time.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-005

**Verify assignment handover**

- Related requirements: MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-DEL-001.
- Business rules: BR-01, BR-02, BR-03.
- Category: Functional. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-005](test-data-requirements.md#man-data-005).
- Preconditions: Use two separate agent views where supported. Confirm R starts assigned only to A.
- Assumptions: Q-014. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit eligible reassignment. Refresh each agent view and compare the same route identifier with the saved manager view.

**Expected results**

The effective assignment is B. Proposed downstream check: A's active schedule no longer offers R and B's schedule shows R, without duplicate active assignment.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-006

**Reject after campaign has started**

- Related requirements: MAN-BR-001, MAN-DEL-001.
- Business rules: BR-01.
- Category: Negative. Priority: High. Decision rule: DT-03.
- Test data: [MAN-DATA-006](test-data-requirements.md#man-data-006).
- Preconditions: Authoritative campaign start C=T−24h; other gates pass.
- Assumptions: Q-001. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Verify campaign has started, submit reassignment, then inspect persisted owner.

**Expected results**

Assignment remains A. No success is reported.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-007

**Reject same-campaign overlap**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Negative. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-007](test-data-requirements.md#man-data-007).
- Preconditions: B has an active Alpha route 10:15–10:45 UTC on R's date.
- Assumptions: None specific to this case.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm both route windows in Alpha, attempt reassignment, and inspect both owners.

**Expected results**

R remains with A and B retains the original conflicting route.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-008

**Reject cross-campaign overlap**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Negative. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-008](test-data-requirements.md#man-data-008).
- Preconditions: B has an active Beta route 10:15–10:45 UTC on R's date; both campaigns are future and manager is authorized for both.
- Assumptions: Q-007. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Open R in Alpha, attempt to assign to B in Beta, and compare both schedules.

**Expected results**

R stays with A. The conflicting Beta route remains with B.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-009

**Reject indoor route against outdoor type**

- Related requirements: MAN-BR-003, MAN-DEL-001.
- Business rules: BR-03.
- Category: Negative. Priority: High. Decision rule: DT-05.
- Test data: [MAN-DATA-009](test-data-requirements.md#man-data-009).
- Preconditions: R is indoor; the agreed receiving comparison type is outdoor.
- Assumptions: Q-005. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm the compared entities and their types, submit, and read the saved owner.

**Expected results**

R remains with A under the confirmed type comparison rule.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-010

**Reject outdoor route against indoor type**

- Related requirements: MAN-BR-003, MAN-DEL-001.
- Business rules: BR-03.
- Category: Negative. Priority: High. Decision rule: DT-05.
- Test data: [MAN-DATA-010](test-data-requirements.md#man-data-010).
- Preconditions: R is outdoor; the agreed receiving comparison type is indoor.
- Assumptions: Q-005. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm the inverse mismatch, submit, and read the saved owner.

**Expected results**

R remains with A under the confirmed type comparison rule.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-011

**Reject when start and conflict both fail**

- Related requirements: MAN-BR-001, MAN-BR-002, MAN-DEL-001.
- Business rules: BR-01, BR-02.
- Category: Negative. Priority: High. Decision rule: DT-07.
- Test data: [MAN-DATA-011](test-data-requirements.md#man-data-011).
- Preconditions: C=T−24h; B has an active route 10:15–10:45 UTC on R's date.
- Assumptions: Q-001. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit while both failures exist and inspect persisted assignment and any user feedback.

**Expected results**

R remains with A. Record presented feedback without assuming validation order or exact wording.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-012

**Missing location type**

- Related requirements: MAN-BR-003, MAN-DEL-001.
- Business rules: BR-03.
- Category: Negative. Priority: Medium. Decision rule: DT-10.
- Test data: [MAN-DATA-012](test-data-requirements.md#man-data-012).
- Preconditions: One of the two compared type values is unset in a supported test dataset.
- Assumptions: Q-005. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm which value is missing, submit, and record validation feedback and persisted owner.

**Expected results**

Diagnostic. Record whether incomplete type data blocks the operation. Proposed safe handling keeps A assigned until a valid match is established.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-013

**Stale receiving-agent reference**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Negative. Priority: Medium. Decision rule: DT-10.
- Test data: [MAN-DATA-013](test-data-requirements.md#man-data-013).
- Preconditions: B is selectable initially; controlled setup makes B ineligible or removes the reference before submission.
- Assumptions: Q-014. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Select B, have the environment operator invalidate B, then submit the previously selected assignment.

**Expected results**

Proposed integrity check: the saved route does not point to a stale or invalid agent. Record feedback and side effects.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-014

**Stale route reference**

- Related requirements: MAN-BR-006, MAN-DEL-001.
- Business rules: BR-06.
- Category: Negative. Priority: Medium. Decision rule: DT-10.
- Test data: [MAN-DATA-014](test-data-requirements.md#man-data-014).
- Preconditions: Open R in two sessions. Use approved setup to remove or invalidate R in the second session.
- Assumptions: Q-014. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. In the first session submit the previously loaded reassignment and refresh the route view.

**Expected results**

Proposed integrity check: the action does not recreate the removed route or write a successful reassignment for an invalid reference. Record the actual outcome.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-015

**One second before campaign start**

- Related requirements: MAN-BR-001, MAN-DEL-001.
- Business rules: BR-01.
- Category: Boundary. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-015](test-data-requirements.md#man-data-015).
- Preconditions: Submit at C−1 second in a controlled isolated case; all other gates pass.
- Assumptions: Q-001, Q-004. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm authoritative evaluation time, submit, and read assignment. Repeat only as a separate planned calendar-date variant if that is the agreed policy.

**Expected results**

Under the timestamp model R transfers to B. Under a date-based policy apply the agreed local-date cutoff. Do not adjudicate before confirming the model.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-016

**Exactly at campaign start**

- Related requirements: MAN-BR-001, MAN-DEL-001.
- Business rules: BR-01.
- Category: Boundary. Priority: High. Decision rule: DT-03.
- Test data: [MAN-DATA-016](test-data-requirements.md#man-data-016).
- Preconditions: Submit at C exactly using controlled time or prepared data.
- Assumptions: Q-001, Q-004. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm the evaluated boundary instant and submit. Inspect persisted owner.

**Expected results**

Under the timestamp model R remains with A at C. Under a calendar-date policy apply its agreed cutoff.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-017

**One second after campaign start**

- Related requirements: MAN-BR-001, MAN-DEL-001.
- Business rules: BR-01.
- Category: Boundary. Priority: High. Decision rule: DT-03.
- Test data: [MAN-DATA-017](test-data-requirements.md#man-data-017).
- Preconditions: Submit at C+1 second using an isolated dataset.
- Assumptions: Q-001, Q-004. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm evaluation time, submit, and inspect persisted owner.

**Expected results**

Under the timestamp model R remains with A just after C. Apply the confirmed policy for calendar-date mode.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-018

**Beginning of candidate overlaps**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-018](test-data-requirements.md#man-data-018).
- Preconditions: B has active route 09:30–10:15 UTC on R's date.
- Assumptions: None specific to this case.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Compare the crossing intervals, attempt reassignment, and inspect R plus B's existing route.

**Expected results**

R remains with A because the beginning of R overlaps.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-019

**End of candidate overlaps**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-019](test-data-requirements.md#man-data-019).
- Preconditions: B has active route 10:45–11:30 UTC on R's date.
- Assumptions: None specific to this case.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Compare the crossing intervals, attempt reassignment, and inspect R plus B's existing route.

**Expected results**

R remains with A because the end of R overlaps.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-020

**Candidate lies inside existing route**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-020](test-data-requirements.md#man-data-020).
- Preconditions: B has active route 09:00–12:00 UTC on R's date.
- Assumptions: None specific to this case.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Compare containment, submit, and inspect R's saved owner.

**Expected results**

R remains with A because B's route contains all of R.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-021

**Existing route lies inside candidate**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-021](test-data-requirements.md#man-data-021).
- Preconditions: Use B's active route 10:20–10:40 UTC on R's date. Isolate interval containment from campaign scope.
- Assumptions: None specific to this case.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Check containment from both endpoints, submit, and inspect R.

**Expected results**

R remains with A. An overlap check that compares only R's endpoints would miss this conflict.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-022

**Identical schedule**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-022](test-data-requirements.md#man-data-022).
- Preconditions: B has active route 10:00–11:00 UTC on R's date.
- Assumptions: None specific to this case.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Compare both start and end times, submit, and inspect the owner and B's unchanged route.

**Expected results**

R remains with A. Identical windows conflict.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-023

**One-minute overlap**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-023](test-data-requirements.md#man-data-023).
- Preconditions: B has active route 10:59–12:00 UTC on R's date.
- Assumptions: None specific to this case.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Verify one minute of overlap and attempt reassignment.

**Expected results**

R remains with A despite the short overlap.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-024

**Adjacent schedule**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: Medium. Decision rule: DT-01.
- Test data: [MAN-DATA-024](test-data-requirements.md#man-data-024).
- Preconditions: B has an active route 09:00–10:00 UTC. Prepare an independent mirror variant at 11:00–12:00 UTC.
- Assumptions: Q-003. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. For each variant independently, verify the shared boundary, submit, and record the saved outcome.

**Expected results**

Under the proposed half-open model both variants are eligible. Final verdict depends on the agreed interval semantics.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-025

**Overlap across midnight**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: High. Decision rule: DT-04.
- Test data: [MAN-DATA-025](test-data-requirements.md#man-data-025).
- Preconditions: R is 23:30–00:30 UTC next day; B's active route is 00:15–01:00 UTC on that next day.
- Assumptions: Q-004. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Check the date on both ends, submit, and inspect the saved schedules.

**Expected results**

R remains with A because the intervals intersect across midnight.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-026

**Immediately after successful reassignment**

- Related requirements: MAN-BR-006, MAN-DEL-001.
- Business rules: BR-06.
- Category: Boundary. Priority: High. Decision rule: DT-06.
- Test data: [MAN-DATA-026](test-data-requirements.md#man-data-026).
- Preconditions: Prepare a successful A-to-B change at L=T and an otherwise eligible agent C.
- Assumptions: Q-009. See the central register.

- Verification procedures: AUD-01, AUD-05, EML-01, EML-04. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm the first success and immediately attempt B-to-C before expiry. Inspect the current owner.

**Expected results**

The second move is rejected and B remains assigned. The successful A-to-B change stays intact.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-027

**One second before lock expiry**

- Related requirements: MAN-BR-006, MAN-DEL-001.
- Business rules: BR-06.
- Category: Boundary. Priority: High. Decision rule: DT-06.
- Test data: [MAN-DATA-027](test-data-requirements.md#man-data-027).
- Preconditions: R is assigned to B after success at L. Attempt B-to-C at E−1 second, where E=L+24 elapsed hours is the proposed expiry.
- Assumptions: Q-009. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm the prepared timestamps and submit at the controlled instant.

**Expected results**

Under the elapsed-hours model B remains assigned and the lock still blocks the change.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-028

**Exactly at lock expiry**

- Related requirements: MAN-BR-006, MAN-DEL-001.
- Business rules: BR-06.
- Category: Boundary. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-028](test-data-requirements.md#man-data-028).
- Preconditions: Prepare R assigned to B with L recorded. Evaluate at proposed E=L+24 elapsed hours. C is available and all other gates pass.
- Assumptions: Q-009. See the central register.

- Verification procedures: AUD-01, AUD-02, EML-01, EML-02. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit B-to-C at controlled E and verify owner and resulting lock.

**Expected results**

Under the proposed expiry convention R becomes eligible at E. A successful B-to-C change starts a new lock.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-029

**One second after lock expiry**

- Related requirements: MAN-BR-006, MAN-DEL-001.
- Business rules: BR-06.
- Category: Boundary. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-029](test-data-requirements.md#man-data-029).
- Preconditions: Use a fresh copy of the locked route with R assigned to B. Attempt B-to-C at E+1 second, and isolate all other gates.
- Assumptions: Q-009. See the central register.

- Verification procedures: AUD-01, AUD-02, EML-01, EML-02. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Confirm the timestamp and submit. Refresh the stored assignment and capture side effects.

**Expected results**

Under the proposed expiry convention R moves to C and a new lock applies after success.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-030

**Expiry does not bypass another gate**

- Related requirements: MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-01, BR-02, BR-03, BR-06.
- Category: Boundary. Priority: High. Decision rule: DT-09.
- Test data: [MAN-DATA-030](test-data-requirements.md#man-data-030).
- Preconditions: Use four independent expired copies assigned to B. In turn set campaign started, C conflicting, type mismatch, or manager unauthorized.
- Assumptions: Q-001, Q-005, Q-007, Q-009. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. For each fresh copy verify expiry and the failing gate, then attempt B-to-C and inspect owner.

**Expected results**

Expiry removes only the lock restriction. A failed applicable gate still blocks the change and B remains assigned.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-031

**Time authority at offset transition**

- Related requirements: MAN-BR-001, MAN-BR-002, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-01, BR-02, BR-06.
- Category: Boundary. Priority: Medium. Decision rule: DT-10.
- Test data: [MAN-DATA-031](test-data-requirements.md#man-data-031).
- Preconditions: Use a test zone with a daylight-saving transition during the interval beginning at L. Prepare equivalent UTC instants with two different client offsets.
- Assumptions: Q-001, Q-004, Q-009. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Evaluate equivalent schedule and lock instants under both offsets. Capture authoritative timestamps and the two resulting decisions.

**Expected results**

Diagnostic until time policy is confirmed. Proposed elapsed-hours handling and normalized schedules yield the same decisions for the same instant.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-032

**Cancelled or inactive conflicting route**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Boundary. Priority: Medium. Decision rule: DT-10.
- Test data: [MAN-DATA-032](test-data-requirements.md#man-data-032).
- Preconditions: Prepare B with the same overlapping route in active, cancelled and inactive states in three independent copies.
- Assumptions: Q-006. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Attempt each case once. Capture the configured state and final owner for each attempt.

**Expected results**

Active overlap blocks. Cancelled and inactive outcomes remain open pending the conflict policy.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-033

**Manager outside campaign scope**

- Related requirements: MAN-BR-001, MAN-BR-002, MAN-BR-003, MAN-DEL-001.
- Business rules: BR-01, BR-02, BR-03.
- Category: Permission. Priority: High. Decision rule: DT-02.
- Test data: [MAN-DATA-033](test-data-requirements.md#man-data-033).
- Preconditions: Use source-only, destination-only and neither-scope managers on separate copies.
- Assumptions: Q-007. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Attempt each move. Where authorized for testing, exercise the supported submission action independently of UI availability. Inspect owner from an authorized account.

**Expected results**

Proposed security expectation: scopes that the agreed policy deems insufficient must leave R assigned to A. Record current handling if the policy is unconfirmed.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-034

**Read-only user**

- Related requirements: MAN-DEL-001.
- Business rules: None directly. Proposed authorization coverage under MAN-DEL-001.
- Category: Permission. Priority: High. Decision rule: DT-02.
- Test data: [MAN-DATA-034](test-data-requirements.md#man-data-034).
- Preconditions: Use an account configured to read route data without assignment authority.
- Assumptions: Q-007. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Try the action in the supported client. If approved and available, verify the service-side result. Confirm owner with M.

**Expected results**

Proposed authorization expectation: read permissions alone do not change the assignment.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-035

**Field agent role**

- Related requirements: MAN-DEL-001.
- Business rules: None directly. Proposed authorization coverage under MAN-DEL-001.
- Category: Permission. Priority: High. Decision rule: DT-02.
- Test data: [MAN-DATA-035](test-data-requirements.md#man-data-035).
- Preconditions: Use a field-agent test account without manager privileges.
- Assumptions: Q-007. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Open its route context and attempt reassignment through authorized test access. Confirm owner with M.

**Expected results**

Proposed authorization expectation: a field-agent account without the required permission cannot reassign R.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-036

**Unauthenticated or expired session**

- Related requirements: MAN-DEL-001.
- Business rules: None directly. Proposed authorization coverage under MAN-DEL-001.
- Category: Permission. Priority: High. Decision rule: DT-02.
- Test data: [MAN-DATA-036](test-data-requirements.md#man-data-036).
- Preconditions: Prepare an unauthenticated copy and an expired-session copy after selecting B.
- Assumptions: Q-007. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Try the operation in each copy without restoring authentication. Reopen as M to verify persisted state.

**Expected results**

Proposed authorization expectation: neither session changes the assignment or reports a successful move.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-037

**Administrator lock override**

- Related requirements: MAN-BR-006, MAN-DEL-001.
- Business rules: BR-06.
- Category: Permission. Priority: Medium. Decision rule: DT-08.
- Test data: [MAN-DATA-037](test-data-requirements.md#man-data-037).
- Preconditions: Prepare locked R owned by B and a proposed administrator test account.
- Assumptions: Q-008. See the central register.

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Attempt B-to-C during the lock via supported admin access if that operation exists. Record whether override, reason, and audit evidence are supported.

**Expected results**

Diagnostic until override policy is confirmed. Ordinary lock behavior remains enforced; evaluate an override only against the approved contract.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-038

**Audit entry links route and agents**

- Related requirements: MAN-BR-004, MAN-DEL-001, MAN-DEL-003.
- Business rules: BR-04.
- Category: Audit. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-038](test-data-requirements.md#man-data-038).
- Preconditions: Provide sanctioned access to audit evidence. Record R, A and B before submission.
- Assumptions: Q-016. See the central register.

- Verification procedures: AUD-01, AUD-02. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. As M submit once and locate the matching successful operation in the available audit evidence. Compare route and agent identifiers.

**Expected results**

Successful reassignment has a corresponding audit entry. If the evidence exposes route and agent fields, they identify the same R, A and B.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-039

**Audit actor and operation time**

- Related requirements: MAN-BR-004, MAN-DEL-001, MAN-DEL-003.
- Business rules: BR-04.
- Category: Audit. Priority: Medium. Decision rule: DT-01.
- Test data: [MAN-DATA-039](test-data-requirements.md#man-data-039).
- Preconditions: Provide sanctioned audit access and known M identity and authoritative test clock.
- Assumptions: Q-004, Q-016. See the central register.

- Verification procedures: AUD-01, AUD-02. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Capture a timestamp window around one successful move. Inspect actor and event time fields if the audit contract includes them.

**Expected results**

The audit entry exists. When exposed, actor identifies M and event time aligns with the recorded operation window under the agreed time authority.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-040

**Both agents receive correct confirmations**

- Related requirements: MAN-BR-005, MAN-DEL-001, MAN-DEL-004.
- Business rules: BR-05.
- Category: Email. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-040](test-data-requirements.md#man-data-040).
- Preconditions: Provide separate sinks for A and B with access to email sent evidence or test inboxes.
- Assumptions: Q-011, Q-016. See the central register.

- Verification procedures: EML-01, EML-02, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit one successful change. Inspect the correlated trigger for each recipient, then inspect the respective delivered test messages if available.

**Expected results**

Both recipients have a confirmation trigger. Check route and reassignment information against the submission where the template exposes those details; report trigger and inbox receipt separately.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-041

**Single success notification cardinality**

- Related requirements: MAN-BR-005, MAN-DEL-001, MAN-DEL-004.
- Business rules: BR-05.
- Category: Email. Priority: Medium. Decision rule: DT-01.
- Test data: [MAN-DATA-041](test-data-requirements.md#man-data-041).
- Preconditions: Provide cleared A and B test sinks with an agreed observation window.
- Assumptions: Q-011, Q-013, Q-016. See the central register.

- Verification procedures: EML-01, EML-03, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit exactly once, then count correlated triggers and delivered copies per recipient across the observation window.

**Expected results**

Confirmed: each agent has a trigger. Proposed if the contract requires one confirmation per recipient: no duplicate confirmation for the same operation.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-042

**No misleading success confirmation after rejection**

- Related requirements: MAN-BR-001, MAN-BR-005, MAN-DEL-001, MAN-DEL-004.
- Business rules: BR-01, BR-05.
- Category: Email. Priority: High. Decision rule: DT-03.
- Test data: [MAN-DATA-042](test-data-requirements.md#man-data-042).
- Preconditions: Campaign is started; provide isolated audit and email evidence sinks.
- Assumptions: Q-011, Q-016. See the central register.

- Verification procedures: AUD-05, EML-04, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Attempt reassignment once and verify no change. Search for success-labelled audit and email evidence for that attempt.

**Expected results**

R remains with A. Proposed: no misleading success confirmation. A separate failure or security event may be legitimate and should be recorded independently.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed

### MAN-TC-043

**Two managers race on one route**

- Related requirements: MAN-BR-004, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-04, BR-06.
- Category: Concurrency. Priority: High. Decision rule: DT-10.
- Test data: [MAN-DATA-043](test-data-requirements.md#man-data-043).
- Preconditions: M and another authorized manager independently select B and C for R. Both receiving agents are eligible.
- Assumptions: Q-012, Q-014. See the central register.

- Verification procedures: AUD-02, AUD-04, AUD-05, EML-01, EML-04, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. From separate sessions coordinate both submissions while each still sees A as owner. Capture both outcomes, final owner, lock and correlated side effects.

**Expected results**

Proposed consistency: no contradictory active owner or success evidence. Winner selection and error handling require confirmation.

**Postconditions and cleanup**

Close both sessions after capturing final state and correlated evidence. Restore the independent fixtures.

**Execution status:** Not Executed

### MAN-TC-044

**Simultaneous overlapping routes to one agent**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Concurrency. Priority: High. Decision rule: DT-10.
- Test data: [MAN-DATA-044](test-data-requirements.md#man-data-044).
- Preconditions: R and a second route overlap. Separate managers select the same initially available B.
- Assumptions: Q-012. See the central register.

- Verification procedures: AUD-02, AUD-04, EML-01, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Coordinate both submissions. Inspect both persisted owners and B's schedule.

**Expected results**

Proposed concurrency invariant derived from BR-02: final state does not assign both overlapping routes to B. The order and winning request are open.

**Postconditions and cleanup**

Close both sessions after capturing final state and correlated evidence. Restore the independent fixtures.

**Execution status:** Not Executed

### MAN-TC-045

**Availability changes after selection**

- Related requirements: MAN-BR-002, MAN-DEL-001.
- Business rules: BR-02.
- Category: Concurrency. Priority: High. Decision rule: DT-10.
- Test data: [MAN-DATA-045](test-data-requirements.md#man-data-045).
- Preconditions: B has no conflict when selected. A second approved action then assigns B an overlapping active route.
- Assumptions: Q-012, Q-014. See the central register.

- Verification procedures: AUD-01, AUD-05, EML-01, EML-04. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Select B for R, introduce the overlap before confirming, submit the stale selection, and inspect both routes.

**Expected results**

Proposed final validation against current availability prevents overlapping assignments. Record whether the stale view is corrected or a separate conflict appears.

**Postconditions and cleanup**

Close both sessions after capturing final state and correlated evidence. Restore the independent fixtures.

**Execution status:** Not Executed

### MAN-TC-046

**Campaign starts during submission**

- Related requirements: MAN-BR-001, MAN-DEL-001.
- Business rules: BR-01.
- Category: Concurrency. Priority: High. Decision rule: DT-10.
- Test data: [MAN-DATA-046](test-data-requirements.md#man-data-046).
- Preconditions: Open selection at C−1 second. Use controlled scheduling to make the operation complete after C.
- Assumptions: Q-001, Q-004, Q-014. See the central register.

- Verification procedures: AUD-02, AUD-05, EML-01, EML-04, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit while eligible in the client view and capture submission, evaluation and completion times where available.

**Expected results**

Diagnostic. Whether the request is eligible depends on the agreed authoritative evaluation point. Any success must comply with that rule.

**Postconditions and cleanup**

Close both sessions after capturing final state and correlated evidence. Restore the independent fixtures.

**Execution status:** Not Executed

### MAN-TC-047

**Duplicate submission of one intent**

- Related requirements: MAN-BR-004, MAN-BR-005, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-04, BR-05, BR-06.
- Category: Concurrency. Priority: High. Decision rule: DT-10.
- Test data: [MAN-DATA-047](test-data-requirements.md#man-data-047).
- Preconditions: Prepare a fresh eligible change and approved means to resubmit the same intent quickly.
- Assumptions: Q-012, Q-013, Q-014. See the central register.

- Verification procedures: AUD-01, AUD-03, EML-01, EML-03, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit the same intent twice in a controlled window. Inspect saved owner, lock, audit entries and mail triggers.

**Expected results**

Proposed consistency: one effective owner and coherent success side effects. Record duplicate handling and whether idempotency is supported.

**Postconditions and cleanup**

Close both sessions after capturing final state and correlated evidence. Restore the independent fixtures.

**Execution status:** Not Executed

### MAN-TC-048

**Audit integration failure**

- Related requirements: MAN-BR-004, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-04, BR-06.
- Category: Integration. Priority: High. Decision rule: DT-10.
- Test data: [MAN-DATA-048](test-data-requirements.md#man-data-048).
- Preconditions: Approved fault setup makes audit recording unavailable without altering other gates.
- Assumptions: Q-010, Q-014, Q-016. See the central register.

- Verification procedures: AUD-01, AUD-06, EML-01, EML-05. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Attempt reassignment once. Compare outcome with owner, lock, notification events and audit evidence before and after recovery.

**Expected results**

Diagnostic. A successful reassignment requires an audit entry. Record any success without audit evidence and any partial state without assuming rollback or retries.

**Postconditions and cleanup**

Restore the dependency through approved controls, capture recovery state, then reset the fixture.

**Execution status:** Not Executed

### MAN-TC-049

**Email integration failure**

- Related requirements: MAN-BR-005, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-05, BR-06.
- Category: Integration. Priority: High. Decision rule: DT-10.
- Test data: [MAN-DATA-049](test-data-requirements.md#man-data-049).
- Preconditions: Use an approved notification fault for one recipient with the other sink observable.
- Assumptions: Q-011, Q-014, Q-016. See the central register.

- Verification procedures: AUD-01, AUD-02, EML-01, EML-02, EML-05, EML-06. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Attempt reassignment once. Inspect owner, lock, audit, trigger events and delivery outcomes for both recipients before and after recovery.

**Expected results**

Diagnostic. Verify whether triggers for both agents were recorded and distinguish delivery failure. Exact retries, rollback and recovery are pending policy.

**Postconditions and cleanup**

Restore the dependency through approved controls, capture recovery state, then reset the fixture.

**Execution status:** Not Executed

### MAN-TC-050

**Manager and mobile assignment views agree**

- Related requirements: MAN-BR-002, MAN-BR-003, MAN-BR-006, MAN-DEL-001.
- Business rules: BR-02, BR-03, BR-06.
- Category: Integration. Priority: High. Decision rule: DT-01.
- Test data: [MAN-DATA-050](test-data-requirements.md#man-data-050).
- Preconditions: Provide authorized manager and two test mobile sessions on the same route.
- Assumptions: Q-014, Q-016. See the central register.

- Verification procedures: AUD-01, EML-01, EML-02. See the [evidence matrix](audit-email-evidence-matrix.md).

**Steps**

1. Verify the preconditions and capture the initial assignment.
2. Submit eligible A-to-B change, refresh according to supported client behavior, and compare R, effective owner and schedule in each view.

**Expected results**

Proposed downstream consistency: the manager and agent views converge on one effective assignment after the agreed refresh window. Record delays without assuming immediate synchronization.

**Postconditions and cleanup**

Preserve the outcome evidence and reset the fixture following the execution conventions.

**Execution status:** Not Executed
