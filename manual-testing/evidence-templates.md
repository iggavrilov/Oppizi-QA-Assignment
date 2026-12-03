# Audit and Email Evidence Templates

Copy a blank template for each future test execution. Use synthetic identifiers and approved evidence locators. If a field is unavailable during execution, record the reason at that time. Leave the templates blank until an actual execution. Store raw evidence only in approved private storage.

## Operation correlation

| Field | Entry |
| --- | --- |
| Run ID / Test case ID / Dataset ID | |
| Procedure IDs / Business rule / Assumptions | |
| Environment / Approved source / Access limits | |
| Actor / Route ID / Campaign context | |
| Original agent ID / Receiving agent ID | |
| Attempt label / Operation ID / Correlation method | |
| Submission UTC / Completion UTC / Original offsets | |
| Pre-operation owner / Persisted owner / Outcome | |
| Agreed observation cutoff / Fault window | |
| Evidence reference / Redaction review | |

## Audit evidence

| Field | Entry |
| --- | --- |
| Run / Attempt / Operation ID | |
| Audit source / Read-only search filters / Pagination scope | |
| Event identifier / Recorded action and outcome | |
| Route / Previous agent / Receiving agent | |
| Actor / Campaign context | |
| Event UTC / Ingestion UTC / Precision or skew | |
| Matching success-event count / Duplicate or retry counts | |
| Rejection or fault observations / Recovery recheck | |
| Evidence reference / Rule verdict / Evidence gap | |

## Email evidence

Use one copy per recipient. Record only masked aliases or synthetic addresses.

| Field | Entry |
| --- | --- |
| Run / Attempt / Operation ID | |
| Recipient role / Masked alias / Agent ID | |
| Notification / Message correlation ID | |
| Trigger result / UTC / Evidence reference | |
| Provider acceptance result / UTC / Evidence reference | |
| Delivery result / UTC / Evidence reference | |
| Inbox receipt result / UTC / Evidence reference | |
| Route and reassignment content check | |
| Unique trigger count / Message count / Retry observations | |
| Observation cutoff / Delay or failure / Recovery recheck | |
| BR-05 trigger verdict / Evidence gap | |
