# Oppizi QA Engineering Assignment

## Overview

This assignment covers system journeys and integration test design, executable API tests for Open Charge Map, and a manual test design package for Route Conflict Detection and Reassignment Auditing.

## Assignment Results

| Part | Result |
| --- | --- |
| 1 — Architecture and Integration Testing | Design completed. Two journeys, four diagrams and 14 integration testing points. |
| 2 — API Automation | 15/15 live Open Charge Map tests passed. Separately, 30/30 local unit tests and 2/2 framework smoke tests passed. |
| 3 — Manual Testing | Design completed. All 50 manual cases and 32 regression checks are Not Executed. |

## Start Here

- **Architecture:** [Campaign Creation diagram](architecture/campaign-creation.png) and [Agent Flyer Scan diagram](architecture/agent-flyer-scan.png).
- **API automation:** [Quick Start](#quick-start), [API test results](#api-test-results), and [final API report](reports/api-test-report.md).
- **Manual testing:** [Excel workbook](manual-testing/Oppizi_Manual_Test_Suite.xlsx), [canonical manual suite](manual-testing/test-suite.md), and [final manual review](reports/manual-testing-final-review.md).

## Part 1 — System Journeys and Integration Testing

| Journey | Successful flow | Proposed failure flows | Supporting notes |
| --- | --- | --- | --- |
| Campaign Creation | [PNG](architecture/campaign-creation.png), [editable draw.io](architecture/campaign-creation.drawio) | [PNG](architecture/campaign-creation-alternatives.png), [editable draw.io](architecture/campaign-creation-alternatives.drawio) | [Integration notes](architecture/campaign-creation-integration-notes.md) |
| Agent Flyer Scan | [PNG](architecture/agent-flyer-scan.png), [editable draw.io](architecture/agent-flyer-scan.drawio) | [PNG](architecture/agent-flyer-scan-alternatives.png), [editable draw.io](architecture/agent-flyer-scan-alternatives.drawio) | [Integration notes](architecture/agent-flyer-scan-integration-notes.md) |

The [integration testing overview](architecture/integration-testing-overview.md) consolidates 14 testing points. The [component assessment](architecture/system-component-coverage.md) identifies confirmed roles and unverified dependencies. The diagrams model assignment requirements with conceptual service boundaries, call order, response contracts and persistence behavior. Functional integration tests against Oppizi were not executed.

## Part 2 — API Automation

The [POI](cypress/e2e/api/poi.cy.js), [Reference Data](cypress/e2e/api/reference-data.cy.js), and [cross-endpoint consistency](cypress/e2e/api/data-consistency.cy.js) specs exercise Open Charge Map `GET /v3/poi/` and `GET /v3/referencedata/` using Cypress and JavaScript. The suite covers filters, result limits, missing and invalid credentials, reference data integrity, and cross-endpoint identifiers.

Each endpoint has four mandatory validation categories: HTTP 200, response duration **strictly below 1000 ms**, JSON Schema validation with Ajv ([POI schema](cypress/schemas/poi.schema.js), [Reference Data schema](cypress/schemas/reference-data.schema.js)), and business logic. Six applicable requests passed the timing check. The mean was **289 ms** and the maximum was **458 ms**, including local credential-protection relay overhead. These measurements describe the recorded run. The minimum was **218 ms**. Public API data and latency may vary.

## Quick Start

Verified on Windows with Node.js **v22.21.1**, npm **10.9.4**, Cypress **16.5.0**, Ajv **8.20.0**, and ajv-formats **3.0.1**. Run from the project directory in Windows PowerShell 5.1 or later. npm package and Cypress binary downloads require network access if uncached. Other platforms are unverified.

```powershell
npm.cmd ci
npm.cmd run cy:verify
npm.cmd run test:setup
npm.cmd run test:unit
```

The smoke spec and local unit suite use synthetic data and require no key. For a live run, [register an application with Open Charge Map](https://openchargemap.org/profile) to obtain a dedicated key. See the [provider authentication documentation](https://github.com/openchargemap/ocm-docs/blob/master/Model/schema/ocm-openapi-spec.yaml).

```powershell
$ocmSecret = Read-Host 'Open Charge Map API key' -AsSecureString
try {
    $env:CYPRESS_OCM_API_KEY = [System.Net.NetworkCredential]::new('', $ocmSecret).Password
    npm.cmd run test:api:report
    $cypressExit = $LASTEXITCODE
} finally {
    Remove-Item Env:CYPRESS_OCM_API_KEY -ErrorAction SilentlyContinue
    $ocmSecret.Dispose()
}
Write-Host "Cypress exit code: $cypressExit"
```

For a live run without the consolidated evidence bundle, replace `npm.cmd run test:api:report` with `npm.cmd run test:api`. Run only the command needed. Keep the key in the process environment and out of files, command arguments and shared output.

The reporting command prints a unique run ID and stores sanitized HTTP metrics, run metadata, the Cypress summary, per-spec JUnit XML and sanitized relationship counts under `reports/raw/api-runs/<run-id>/`. Pass the ID from the run you want to review:

```powershell
$runId = Read-Host 'API evidence run ID'
npm.cmd run api:report -- $runId
```

The generator reconciles JUnit outcomes and counts with the Cypress summary and requires per-relationship coverage. It returns nonzero for failed, incomplete or contradictory evidence and updates the curated report only for a validated passing live run. See the [API automation guide](docs/API_AUTOMATION_GUIDE.md) for evidence handling.

## API Test Results

The corrected consolidated run was executed on Windows. Its 20 evidence files were independently checked. Local unit and smoke tests are reported separately.

| Consolidated run | Result |
| --- | --- |
| Run ID and date | `20261203T135016224Z-e397495f`, 2026-12-03 |
| POI | 7 passed |
| Reference Data | 4 passed |
| Cross-endpoint consistency | 4 passed |
| Total | 15 passed, 0 failed, 0 pending, 0 skipped |
| Cypress exit code | 0 |
| Local verification | 30/30 unit tests and 2/2 keyless framework smoke tests passed. |
| Relationships | 7/7 established and 70/70 identifier occurrences matched. |
| Mandatory categories and performance | 8/8 categories passed. 6/6 applicable requests passed the strict timing threshold. |

HTTP 403 responses in the missing-key and invalid-key scenarios are expected negative-test outcomes. **OBS-API-001** remains open as an exploratory observation about out-of-range latitude. See the [final API report](reports/api-test-report.md) and [exploration report](reports/api-exploration-report.md).

## Part 3 — Manual Testing

Start with the [six-sheet Excel workbook](manual-testing/Oppizi_Manual_Test_Suite.xlsx). Use **Test Cases** for execution and **Test Data** for fixture setup. Keep the detailed variants, decision table and traceability in the linked Markdown documents. The [manual suite](manual-testing/test-suite.md) covers functional, negative, boundary, permission, audit, email, concurrency and integration scenarios. Its [catalogue](manual-testing/test-data-catalogue.md) maps all 50 cases to 50 synthetic datasets.

- [Decision table](manual-testing/reassignment-decision-table.md) and [lock state transitions](manual-testing/route-lock-state-model.md) cover the six confirmed business rules.
- [Audit guide](manual-testing/audit-verification-guide.md), [email guide](manual-testing/email-verification-guide.md), and [evidence matrix](manual-testing/audit-email-evidence-matrix.md) map 12 verification procedures to cases.
- [Hypothetical sample defect](manual-testing/sample-bug-report.md), [assumptions and risks](manual-testing/assumptions-and-risks.md), and [32 regression checks](manual-testing/regression-impact-checklist.md) support review and execution planning.

All manual and regression tests remain **Not Executed** because an approved Oppizi test environment was unavailable. The sample bug report is hypothetical and does not represent an observed defect.

## Assumptions and Limitations

Oppizi internal architecture and functional behavior were not independently verified. Native diagrams.net rendering remains unverified. The corrected source passed local checks and the corrected live evidence passed independent review. The source itself had no second independent review. Product-specific timing, permission, and integration policies remain open in the [assumptions register](docs/ASSUMPTIONS_AND_QUESTIONS.md). The live execution evidence applies to Open Charge Map only. Timings include relay overhead, and OBS-API-001 is not classified as a confirmed defect. See the [requirement traceability](docs/TRACEABILITY_MATRIX.md) for the distinction between design and execution evidence.

## Project Structure

```text
architecture/    Draw.io sources, PNGs and integration notes
cypress/         API specs, framework smoke check, schemas and support
docs/            Requirements, traceability and API execution guidance
manual-testing/  Excel workbook, test suite, test data and verification guides
reports/         Architecture, API and manual testing evidence
scripts/         Local execution, metrics and reporting utilities
```
