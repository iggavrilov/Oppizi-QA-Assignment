# Email Verification Guide

BR-05 requires a successful reassignment to trigger confirmation email to both the original and receiving agents. Verify each recipient independently using approved test instrumentation. Provider acceptance, downstream delivery and inbox receipt are separate claims. The notification contract and infrastructure are unconfirmed.

| Stage | Evidence to seek | What it establishes |
| --- | --- | --- |
| Trigger | Correlated notification intent or an equivalent approved mock event for the recipient | The application requested a confirmation |
| Provider acceptance | Provider or mock acknowledgement linked to the submission and recipient | The next service accepted the submission |
| Delivery | Provider or approved test transport reports delivery for that recipient | The transport reports completion |
| Receipt | The message is located in the approved test inbox, including filtered folders where permitted | The message was observable in that mailbox |

Use the [evidence templates](evidence-templates.md) and [procedure matrix](audit-email-evidence-matrix.md). Record each stage as observed or unavailable and identify the source. An inbox copy can support the overall chain when uniquely correlated, while its timestamp cannot establish the exact trigger time or prove provider acceptance evidence was inspected.

## EML-01 Prepare mock or inbox capture and verify both triggers

1. Confirm whether an approved mock captures intent, transport acceptance or both. Alternatively, verify access to separate approved test inboxes and a permitted trigger evidence source. Use the catalogue's synthetic destinations only in a configured test sink. Confirm addressing before the case so real recipients are excluded.
2. Snapshot or isolate both recipients' evidence before a single successful reassignment. Record route, original and receiving agents, masked recipient aliases, actor, committed assignment, operation ID where available and the bounded observation window.
3. Search in the approved evidence source for each recipient. Use shared operation or notification correlation IDs where available, otherwise cross-check route, reassignment context, recipient and time window. Record the two trigger results independently. A trigger for only one recipient cannot satisfy BR-05.

## EML-02 Verify content and downstream stages

1. For each recipient, follow available message identifiers from trigger to acceptance, delivery and, when possible, inbox receipt. Record time and status per stage with offsets or UTC. Keep unavailable stages blank in the evidence record or label them unavailable during review.
2. Inspect approved rendered content in the mock or test inbox. Compare available route, assignment change, campaign and schedule details with the successful operation and approved template. Check that both roles receive the appropriate context. Exact subject, wording and optional fields depend on the supplied contract.
3. Record a sanitized content verdict and evidence reference. Material wrong-recipient or wrong-route information is a discrepancy. Keep raw body text and personal contact data out of the report.

## EML-03 Check single success and duplicate submissions

1. Use clean or isolated capture scopes. Establish the count before executing a single-success or duplicate-submission case. For duplicate requests, preserve each attempt ID and distinguish actual committed operations.
2. Count unique triggers and observed messages per recipient and per committed operation. Separately count provider transport attempts or retry events. Match by message and operation identity rather than summing log lines across stages.
3. Evaluate both recipients and record extra triggers, deliveries or copies separately. Only apply a cardinality or idempotency verdict when the policy is agreed. Q-013 leaves duplicate request handling open.

## EML-04 Check rejected operations

1. Confirm rejection and verify no assignment change. Record the operation identity and the two intended recipients.
2. Search both evidence scopes for a success confirmation tied to that attempt. Exclude unrelated messages, retry traces from prior operations and separate failure or security notifications.
3. Record a correlated success confirmation as potentially misleading. This is a proposed negative check. BR-05 applies to successful reassignments.

## EML-05 Observe delayed processing

1. Confirm the allowed observation window, polling cadence and timing authority with the environment owner. Record the start time, expected cutoff and evidence sources per recipient.
2. Recheck both recipient chains at the agreed intervals using the same operation identity. Record stage timestamps or, if a timestamp is unavailable, first observed time. Distinguish temporary absence from a missed trigger after the agreed cutoff.
3. Record pending chain segments, unavailable evidence and latency separately. Without an agreed timing target, record the elapsed observation as diagnostic. Avoid resubmitting the reassignment merely to obtain a notification.

## EML-06 Observe an approved notification failure

1. Configure the approved isolated fault at a known stage for one test recipient. Keep the other observable as a control. Record fault type, stage, time and scope.
2. Perform the case operation once. Confirm whether the reassignment committed. Inspect both recipients before and after recovery and determine whether each trigger existed and where processing stopped. Reconcile acceptance, delivery and receipt independently.
3. Record recovery or duplicate evidence against the original operation. A trigger can satisfy the BR-05 trigger check even if a subsequent delivery step fails. A missing verified trigger for a confirmed success is a potential BR-05 gap, subject to the evidence window and source coverage. Q-011 and Q-014 leave retry, compensation and rollback open.
