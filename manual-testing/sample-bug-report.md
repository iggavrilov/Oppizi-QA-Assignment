# SAMPLE-BUG-001 — Hypothetical defect

**Status:** Not Executed. Hypothetical example. No defect has been filed.

## Summary

A cross-campaign reassignment could double-book a receiving agent with an active overlapping route.

## Description

This illustrates a conflict check failure under BR-02. See [MAN-TC-008](test-suite.md#man-tc-008) and [MAN-DATA-008](test-data-requirements.md#man-data-008). The proposed severity and priority are **High** because a 30-minute collision can disrupt delivery across both campaigns.

## Environment

Approved isolated Oppizi test environment with synthetic fixtures. Build, client version and reproduction rate are unknown.

## Preconditions

Evaluate at **2026-10-24 12:00:00 UTC** using manager USR-M with access to both campaigns. CAM-A and CAM-B start **2026-10-27 12:00:00 UTC**. R-A is unlocked. Both routes are active and indoor.

| Route | Campaign | Initial owner | Start UTC | End UTC |
| --- | --- | --- | --- | --- |
| R-A | CAM-A | AG-A | 2026-10-28 10:00:00 | 2026-10-28 11:00:00 |
| R-BETA | CAM-B | AG-B | 2026-10-28 10:15:00 | 2026-10-28 10:45:00 |

## Steps to Reproduce

1. Confirm AG-A owns R-A and AG-B owns the overlapping R-BETA.
2. Attempt to reassign R-A from AG-A to AG-B using the supported cross-campaign workflow. Submit once if available.
3. Refresh R-A and AG-B’s schedule through an authorized read.

## Expected Result

The reassignment is rejected. AG-A keeps R-A and AG-B keeps only R-BETA.

## Hypothetical Actual Result

The operation reports success and saves AG-B as the owner of R-A. AG-B holds both routes from 10:15 to 10:45 UTC. This outcome was not observed.

## Severity

High, proposed.

## Priority

High, proposed.

## Attachments

None. If observed, capture before and after ownership, both UTC intervals, manager scope, displayed result and a correlation ID where available. Use the [evidence templates](evidence-templates.md) and keep any approved evidence private.

## Status

Not Executed. Retest with [same-campaign overlap](test-suite.md#man-tc-007) and [non-overlapping control](test-suite.md#man-tc-004). Check [rejected-move evidence](test-suite.md#man-tc-042) separately.
