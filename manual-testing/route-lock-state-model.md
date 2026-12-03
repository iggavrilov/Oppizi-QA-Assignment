# Route Lock State Model

State names describe the test model. Actual application statuses are unconfirmed. See the [manual test suite](test-suite.md) and [decision table](reassignment-decision-table.md).

| From | Event or guard | To | Verification |
| --- | --- | --- | --- |
| Eligible for reassignment | A manager submits an eligible move | Reassignment submitted | [MAN-TC-001](test-suite.md#man-tc-001), [MAN-TC-002](test-suite.md#man-tc-002) |
| Reassignment submitted | All applicable gates pass and the move succeeds | Reassignment successful | [MAN-TC-001](test-suite.md#man-tc-001), [MAN-TC-002](test-suite.md#man-tc-002) |
| Reassignment submitted | A business gate rejects the move | Unsuccessful, prior assignment preserved | [MAN-TC-006](test-suite.md#man-tc-006), [MAN-TC-007](test-suite.md#man-tc-007), [MAN-TC-009](test-suite.md#man-tc-009) |
| Reassignment successful | Success starts the lock | Locked for 24 hours | [MAN-TC-026](test-suite.md#man-tc-026) |
| Locked for 24 hours | A second move is attempted before expiry | Locked, current assignment preserved | [MAN-TC-026](test-suite.md#man-tc-026), [MAN-TC-027](test-suite.md#man-tc-027) |
| Locked for 24 hours | The authoritative expiry boundary is reached | Lock expired | [MAN-TC-028](test-suite.md#man-tc-028), [MAN-TC-029](test-suite.md#man-tc-029) |
| Lock expired | All remaining gates pass, including authorization | Eligible for reassignment, then a new lock after the next success | [MAN-TC-028](test-suite.md#man-tc-028), [MAN-TC-029](test-suite.md#man-tc-029) |
| Lock expired | Campaign started, conflict exists, type differs, or permission fails | Unsuccessful, current assignment preserved | [MAN-TC-030](test-suite.md#man-tc-030) |

Q-009 leaves elapsed-versus-calendar time, the starting event and exact expiry semantics open. Q-004 covers timestamp authority, time zones and daylight saving. Confirm whether a lock is scoped to the route, assignment or another entity. Q-008 covers administrator overrides. Q-012 and Q-014 cover simultaneous requests and failures during assignment, locking or downstream processing. Model timing with prepared historical timestamps or approved clock control. Wait-based execution is unnecessary when suitable fixtures exist.
