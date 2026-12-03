# Audit Verification Guide

BR-04 requires an audit entry for each successful route reassignment. This guide proposes verification methods using approved audit views, logs or read-only API operations. The audit event contract, field availability, propagation time, rejected-attempt logging and recovery behavior require confirmation. No Oppizi audit source has been provided.

## Before a test run

Obtain an authorized test account, an isolated dataset, an approved read-only evidence source, and the team's policy for searching, exporting and retaining evidence. Confirm which source is authoritative, which operation types denote success, what timestamps mean, and how long ingestion can take. If permission or a required instrumentation point is unavailable, document the evidence gap. Use the [evidence templates](evidence-templates.md) and [procedure matrix](audit-email-evidence-matrix.md).

## AUD-01 Verify a committed reassignment

1. Record the test case and dataset, route ID, original and receiving agent IDs, actor, relevant campaigns and initial owner. Capture a baseline search for the route within the agreed window.
2. Submit once. Record the displayed result, submission and completion times with offsets, and the operation or correlation ID if exposed. Read the saved assignment through approved access to establish whether it committed.
3. Search the approved audit view or logs for the operation. If an approved API is available, use only its supplied read-only documentation and test authorization. Filter by operation ID, or route and a bounded time window, and follow pagination as documented to check the full window. Record which logical filters and source were used. Keep credentials, headers and raw traces out of evidence.
4. Compare the successful record against the route and both agent IDs where those fields are exposed. Match actor and campaigns if required by the contract. Verify at least one matching successful operation for each confirmed committed change. Record mismatches or missing evidence separately. Evidence for a different route, a rejected attempt or a prior fixture run cannot establish BR-04.

## AUD-02 Correlate identity and time

1. Prefer a shared operation ID. If it is unavailable, corroborate using the route ID, original and receiving agents, actor, campaign context and a bounded time window. Document unavailable fields and whether this combination uniquely identified the operation.
2. Normalize timestamps to UTC while preserving their original offsets. Compare the authoritative operation time against the observed submission and completion window, accounting for documented clock skew or timestamp precision. Record any ingestion timestamp separately from the time of the action.
3. If multiple events remain plausible, record the result as inconclusive. If no event appears, record the source, search window, pagination scope and agreed observation cutoff. An unknown ingestion window or incomplete access leaves the observation inconclusive. When coverage and timing are agreed and complete, a committed move with no correlated audit entry is a BR-04 finding.

## AUD-03 Distinguish attempts and duplicate submissions

1. Before submitting, record the operation fingerprint and baseline entries. For a duplicate-submission case, label attempts A and B and preserve distinct request or operation IDs where exposed.
2. Reconcile each response with the final persisted owner and available operation history. Group records by committed operation ID, then distinguish separate committed operations from replays, processing attempts and duplicate log copies.
3. Verify that each committed success has corresponding evidence. Record success-event counts before and after the agreed observation window and compare with the confirmed cardinality or idempotency policy. Q-013 leaves that policy open. A second record alone does not establish a duplicate committed operation.

## AUD-04 Reconcile concurrent attempts

1. Identify both actors, initial versions or owners if exposed, target agents, route IDs and intended submission window. Keep the operation and evidence references separate per session.
2. After both attempts settle, read the persisted owners and available assignment history. For the same-route race, associate each successful event with its actual committed change. For competing routes, use both route IDs to distinguish independent attempts.
3. Compare each confirmed success with its own audit entry. Record ambiguous winners or contradictory state as observed, with any partial evidence. Q-012 and Q-014 leave winner selection, atomicity and recovery policy open.

## AUD-05 Review rejected operations

1. Capture the initial assignment, the targeted request and rejection evidence. Verify the effective owner stays unchanged through an authorized read.
2. Search the scoped window for success-labelled records that claim the rejected change committed. Record any matching failure, validation or security events separately. The assignment leaves the logging of rejected attempts open.
3. Flag a success-labelled entry about the rejected change as potentially misleading and correlate it before assigning a verdict. The absence of a rejected-attempt record does not establish a BR-04 failure.

## AUD-06 Observe an approved audit service fault and recovery

1. Use a sanctioned isolated fault fixture. Document what was unavailable, its start and end, the baseline and the recovery observation window. If fault control is unavailable, leave the case unexecuted.
2. Attempt reassignment once as specified in the case. Record user response, committed owner, lock state, notification evidence and the state of the audit source during the fault and after recovery. Query for the original operation without resubmitting it.
3. If the move committed, verify audit coverage for that operation once evidence is observable. Record missing, delayed, duplicated or ambiguous evidence against the agreed policy. If the move did not commit, capture the outcome and any partial state. Q-010 and Q-014 leave rejection, rollback, backfill and retries unresolved.
