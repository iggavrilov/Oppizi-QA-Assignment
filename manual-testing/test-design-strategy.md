# Route Reassignment Manual Test Design Strategy

## Feature and objectives

Managers can reassign routes across campaigns subject to eligibility rules. The suite checks that successful changes produce the intended owner, audit record, dual notification trigger and lock, and that rejection preserves the effective assignment. Test evidence should make scheduling, authorization and side-effect failures distinguishable even when the UI supplies limited detail.

## Scope and confirmed rules

| Rule | Confirmed behavior |
| --- | --- |
| BR-01 | Reassign only before the campaign start date. |
| BR-02 | The receiving agent must have no overlapping route at the same time. |
| BR-03 | The required location types must match. |
| BR-04 | Each successful move is logged in the audit system. |
| BR-05 | Each successful move triggers confirmation email to both agents. |
| BR-06 | Each successful move locks the route against further changes for 24 hours. |

In scope are same- and cross-campaign moves, each validation gate, timestamp and overlap edges, test roles, audit and email evidence, lock transitions, concurrency and selected integration risks. Out of scope are other campaign journeys, production or load testing, a final test data workbook, detailed audit/email verification procedures, a sample defect and the final regression checklist. Exact role capabilities, UI paths, and failure policies require confirmation.

## Test design and risk priorities

- **Equivalence partitioning** separates future and started campaigns, matching and mismatched location types, and available, overlapping and adjacently scheduled receivers. Missing and stale entities are diagnostic partitions.
- **Boundary value analysis** uses one second on either side of the start and lock expiry boundaries. It uses one-minute, coincident and midnight-crossing schedules to challenge overlap logic. Calendar-date, interval and elapsed-time interpretations remain explicit assumptions.
- **Decision table testing** varies one gate at a time, then pairs selected failed gates. It avoids assuming a validation order. The [decision table](reassignment-decision-table.md) maps conditions to cases.
- **State transition testing** exercises initial eligibility, submission, rejected operations, success, lock, expiry and reevaluation. The [state model](route-lock-state-model.md) captures transitions and effects on ownership.
- **Use case testing** traces the manager's move from existing assignment to persisted new owner and checks the agent-facing view and side effects. Audit and email cases compare the resulting evidence with the same operation.
- **Risk-based testing** assigns High to invalid ownership, schedule conflicts, unauthorized operations, missed success obligations and core boundary/concurrency checks. Medium covers lower-impact partitions and diagnostics with unresolved product policy. Priorities describe business risk and support execution order.

## Environment, roles and evidence

Use an isolated, resettable Oppizi test environment with two synthetic campaigns, managers with agreed scopes, an alternate manager for races, read-only and field-agent accounts, and an administrator if supported. Provision separate synthetic source and receiving agents, route schedules, eligible and locked states and approved service-side verification access. Use approved audit views or query access, test mail sinks or mocks, clock control or historical fixtures, and controlled failure injection only if available. The [provisional datasets](test-data-requirements.md) capture setup needs.

## Entry and exit criteria

Entry requires an available test environment, reset access, populated datasets, an agreed permission matrix and time policy, and approved evidence access. Before executing assumption-dependent cases, resolve their question IDs or document a diagnostic-only run. Exit requires a recorded disposition for every case, traceability to the six rules, reviewed evidence for successful side effects and rejected changes, and explicit sign-off on defects or cases blocked by environment or contract gaps.

## Execution limitations

No actual Oppizi environment or access to audit logs, mailboxes, service endpoints or clock controls was supplied. The suite is design-only. The [central assumptions register](../docs/ASSUMPTIONS_AND_QUESTIONS.md) tracks uncertainties and diagnostic test paths. Avoid treating proposed concurrency, notification, locking and integration policies as confirmed business rules.
