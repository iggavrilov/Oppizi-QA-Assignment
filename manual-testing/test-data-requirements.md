# Manual Test Data Setup Index

The [completed catalogue](test-data-catalogue.md) and [execution workbook](Oppizi_Manual_Test_Suite.xlsx) define the entities, concrete UTC timestamps and variants for the dataset IDs below. Use this index to find the case-specific setup and clone each dataset for independent execution. `T` is the authoritative evaluation instant. `C` is the campaign cutoff. `L` is the successful reassignment instant used as a proposed lock origin. `E` is the provisional expiry at L+24 elapsed hours. Use a controlled clock or prepared timestamps where supported.

## Shared baseline

| Dimension | Synthetic baseline |
| --- | --- |
| Campaign state and start | Campaign Alpha and Campaign Beta are future and start at T+72 hours. For started variants use the stated offset and record the applicable campaign. |
| Source agent | Agent A owns Route R in Alpha. In lock follow-ups Agent B already owns R after a prepared success. |
| Receiving agents | Agent B, or Agent C for lock follow-ups and races, is eligible, available and scheduled with no overlapping active route. |
| Route schedule | Route R runs 10:00–11:00 UTC on a test service date after both campaign starts. Other times refer to the same date unless the variation says otherwise. |
| Location type | Indoor on both entities used for the agreed type comparison. |
| Lock | Route R is unlocked and eligible unless the variation specifies a lock or historical success. |
| Permission | Manager M is authenticated and authorized in all campaigns needed for that fixture. Other role names describe proposed capabilities. |
| Special access | Use approved audit views, test email sinks, client sessions, concurrency coordination, clock control or historical setup only when a case requires it and access is available. |

## Dataset variations

### MAN-DATA-001

- Related case: [MAN-TC-001](test-suite.md#man-tc-001).
- Required setup: Use the shared baseline with this variation. Default eligible setup.

### MAN-DATA-002

- Related case: [MAN-TC-002](test-suite.md#man-tc-002).
- Required setup: Alpha and Beta both start at T+72h for the success control. On two separate diagnostic copies, set Alpha to T−24h with Beta future, then Beta to T−24h with Alpha future. Manager M can act in both. Agent B is in Beta.

### MAN-DATA-003

- Related case: [MAN-TC-003](test-suite.md#man-tc-003).
- Required setup: Use the shared baseline with this variation. R and the corresponding receiving location context are both outdoor.

### MAN-DATA-004

- Related case: [MAN-TC-004](test-suite.md#man-tc-004).
- Required setup: Use the shared baseline with this variation. B has an active route 12:00–13:00 UTC on R's route date.

### MAN-DATA-005

- Related case: [MAN-TC-005](test-suite.md#man-tc-005).
- Required setup: Use the shared baseline with this variation. Use two separate agent views where supported. Confirm R starts assigned only to A.

### MAN-DATA-006

- Related case: [MAN-TC-006](test-suite.md#man-tc-006).
- Required setup: Use the shared baseline with this variation. Authoritative campaign start C=T−24h; other gates pass.

### MAN-DATA-007

- Related case: [MAN-TC-007](test-suite.md#man-tc-007).
- Required setup: Use the shared baseline with this variation. B has an active Alpha route 10:15–10:45 UTC on R's date.

### MAN-DATA-008

- Related case: [MAN-TC-008](test-suite.md#man-tc-008).
- Required setup: Use the shared baseline with this variation. B has an active Beta route 10:15–10:45 UTC on R's date; both campaigns are future and manager is authorized for both.

### MAN-DATA-009

- Related case: [MAN-TC-009](test-suite.md#man-tc-009).
- Required setup: Use the shared baseline with this variation. R is indoor; the agreed receiving comparison type is outdoor.

### MAN-DATA-010

- Related case: [MAN-TC-010](test-suite.md#man-tc-010).
- Required setup: Use the shared baseline with this variation. R is outdoor; the agreed receiving comparison type is indoor.

### MAN-DATA-011

- Related case: [MAN-TC-011](test-suite.md#man-tc-011).
- Required setup: Use the shared baseline with this variation. C=T−24h; B has an active route 10:15–10:45 UTC on R's date.

### MAN-DATA-012

- Related case: [MAN-TC-012](test-suite.md#man-tc-012).
- Required setup: Use the shared baseline with this variation. One of the two compared type values is unset in a supported test dataset.

### MAN-DATA-013

- Related case: [MAN-TC-013](test-suite.md#man-tc-013).
- Required setup: Use the shared baseline with this variation. B is selectable initially; controlled setup makes B ineligible or removes the reference before submission.

### MAN-DATA-014

- Related case: [MAN-TC-014](test-suite.md#man-tc-014).
- Required setup: Use the shared baseline with this variation. Open R in two sessions. Use approved setup to remove or invalidate R in the second session.

### MAN-DATA-015

- Related case: [MAN-TC-015](test-suite.md#man-tc-015).
- Required setup: Use the shared baseline with this variation. Submit at C−1 second in a controlled isolated case; all other gates pass.

### MAN-DATA-016

- Related case: [MAN-TC-016](test-suite.md#man-tc-016).
- Required setup: Use the shared baseline with this variation. Submit at C exactly using controlled time or prepared data.

### MAN-DATA-017

- Related case: [MAN-TC-017](test-suite.md#man-tc-017).
- Required setup: Use the shared baseline with this variation. Submit at C+1 second using an isolated dataset.

### MAN-DATA-018

- Related case: [MAN-TC-018](test-suite.md#man-tc-018).
- Required setup: Use the shared baseline with this variation. B has active route 09:30–10:15 UTC on R's date.

### MAN-DATA-019

- Related case: [MAN-TC-019](test-suite.md#man-tc-019).
- Required setup: Use the shared baseline with this variation. B has active route 10:45–11:30 UTC on R's date.

### MAN-DATA-020

- Related case: [MAN-TC-020](test-suite.md#man-tc-020).
- Required setup: Use the shared baseline with this variation. B has active route 09:00–12:00 UTC on R's date.

### MAN-DATA-021

- Related case: [MAN-TC-021](test-suite.md#man-tc-021).
- Required setup: Use the shared baseline with this variation. Use B's active route 10:20–10:40 UTC on R's date. Isolate interval containment from campaign scope.

### MAN-DATA-022

- Related case: [MAN-TC-022](test-suite.md#man-tc-022).
- Required setup: Use the shared baseline with this variation. B has active route 10:00–11:00 UTC on R's date.

### MAN-DATA-023

- Related case: [MAN-TC-023](test-suite.md#man-tc-023).
- Required setup: Use the shared baseline with this variation. B has active route 10:59–12:00 UTC on R's date.

### MAN-DATA-024

- Related case: [MAN-TC-024](test-suite.md#man-tc-024).
- Required setup: Use the shared baseline with this variation. B has an active route 09:00–10:00 UTC. Prepare an independent mirror variant at 11:00–12:00 UTC.

### MAN-DATA-025

- Related case: [MAN-TC-025](test-suite.md#man-tc-025).
- Required setup: Use the shared baseline with this variation. R is 23:30–00:30 UTC next day; B's active route is 00:15–01:00 UTC on that next day.

### MAN-DATA-026

- Related case: [MAN-TC-026](test-suite.md#man-tc-026).
- Required setup: Use the shared baseline with this variation. Prepare a successful A-to-B change at L=T and an otherwise eligible agent C.

### MAN-DATA-027

- Related case: [MAN-TC-027](test-suite.md#man-tc-027).
- Required setup: Use the shared baseline with this variation. R is assigned to B after success at L. Attempt B-to-C at E−1 second, where E=L+24 elapsed hours is the proposed expiry.

### MAN-DATA-028

- Related case: [MAN-TC-028](test-suite.md#man-tc-028).
- Required setup: Use the shared baseline with this variation. Prepare R assigned to B with L recorded. Evaluate at proposed E=L+24 elapsed hours. C is available and all other gates pass.

### MAN-DATA-029

- Related case: [MAN-TC-029](test-suite.md#man-tc-029).
- Required setup: Use the shared baseline with this variation. Use a fresh copy of the locked route with R assigned to B. Attempt B-to-C at E+1 second, and isolate all other gates.

### MAN-DATA-030

- Related case: [MAN-TC-030](test-suite.md#man-tc-030).
- Required setup: Use the shared baseline with this variation. Use four independent expired copies assigned to B. In turn set campaign started, C conflicting, type mismatch, or manager unauthorized.

### MAN-DATA-031

- Related case: [MAN-TC-031](test-suite.md#man-tc-031).
- Required setup: Use the shared baseline with this variation. Use a test zone with a daylight-saving transition during the interval beginning at L. Prepare equivalent UTC instants with two different client offsets.

### MAN-DATA-032

- Related case: [MAN-TC-032](test-suite.md#man-tc-032).
- Required setup: Use the shared baseline with this variation. Prepare B with the same overlapping route in active, cancelled and inactive states in three independent copies.

### MAN-DATA-033

- Related case: [MAN-TC-033](test-suite.md#man-tc-033).
- Required setup: Use the shared baseline with this variation. Use source-only, destination-only and neither-scope managers on separate copies.

### MAN-DATA-034

- Related case: [MAN-TC-034](test-suite.md#man-tc-034).
- Required setup: Use the shared baseline with this variation. Use an account configured to read route data without assignment authority.

### MAN-DATA-035

- Related case: [MAN-TC-035](test-suite.md#man-tc-035).
- Required setup: Use the shared baseline with this variation. Use a field-agent test account without manager privileges.

### MAN-DATA-036

- Related case: [MAN-TC-036](test-suite.md#man-tc-036).
- Required setup: Use the shared baseline with this variation. Prepare an unauthenticated copy and an expired-session copy after selecting B.

### MAN-DATA-037

- Related case: [MAN-TC-037](test-suite.md#man-tc-037).
- Required setup: Use the shared baseline with this variation. Prepare locked R owned by B and a proposed administrator test account.

### MAN-DATA-038

- Related case: [MAN-TC-038](test-suite.md#man-tc-038).
- Required setup: Use the shared baseline with this variation. Provide sanctioned access to audit evidence. Record R, A and B before submission.

### MAN-DATA-039

- Related case: [MAN-TC-039](test-suite.md#man-tc-039).
- Required setup: Use the shared baseline with this variation. Provide sanctioned audit access and known M identity and authoritative test clock.

### MAN-DATA-040

- Related case: [MAN-TC-040](test-suite.md#man-tc-040).
- Required setup: Use the shared baseline with this variation. Provide separate sinks for A and B with access to email sent evidence or test inboxes.

### MAN-DATA-041

- Related case: [MAN-TC-041](test-suite.md#man-tc-041).
- Required setup: Use the shared baseline with this variation. Provide cleared A and B test sinks with an agreed observation window.

### MAN-DATA-042

- Related case: [MAN-TC-042](test-suite.md#man-tc-042).
- Required setup: Use the shared baseline with this variation. Campaign is started; provide isolated audit and email evidence sinks.

### MAN-DATA-043

- Related case: [MAN-TC-043](test-suite.md#man-tc-043).
- Required setup: Use the shared baseline with this variation. M and another authorized manager independently select B and C for R. Both receiving agents are eligible.

### MAN-DATA-044

- Related case: [MAN-TC-044](test-suite.md#man-tc-044).
- Required setup: Use the shared baseline with this variation. R and a second route overlap. Separate managers select the same initially available B.

### MAN-DATA-045

- Related case: [MAN-TC-045](test-suite.md#man-tc-045).
- Required setup: Use the shared baseline with this variation. B has no conflict when selected. A second approved action then assigns B an overlapping active route.

### MAN-DATA-046

- Related case: [MAN-TC-046](test-suite.md#man-tc-046).
- Required setup: Use the shared baseline with this variation. Open selection at C−1 second. Use controlled scheduling to make the operation complete after C.

### MAN-DATA-047

- Related case: [MAN-TC-047](test-suite.md#man-tc-047).
- Required setup: Use the shared baseline with this variation. Prepare a fresh eligible change and approved means to resubmit the same intent quickly.

### MAN-DATA-048

- Related case: [MAN-TC-048](test-suite.md#man-tc-048).
- Required setup: Use the shared baseline with this variation. Approved fault setup makes audit recording unavailable without altering other gates.

### MAN-DATA-049

- Related case: [MAN-TC-049](test-suite.md#man-tc-049).
- Required setup: Use the shared baseline with this variation. Use an approved notification fault for one recipient with the other sink observable.

### MAN-DATA-050

- Related case: [MAN-TC-050](test-suite.md#man-tc-050).
- Required setup: Use the shared baseline with this variation. Provide authorized manager and two test mobile sessions on the same route.
