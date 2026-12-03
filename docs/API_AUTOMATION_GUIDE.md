# API Automation Guide

## Tools and layout

The setup uses Node.js 22.21.1, npm 10.9.4, and Cypress 16.5.0 with CommonJS JavaScript. Cypress supplies HTTP requests, the Electron runner, Mocha and Chai. Ajv compiles JSON Schemas and ajv-formats adds standard format checks. Pinned saxes 6.0.0 parses JUnit XML for evidence reconciliation. The lockfile records exact dependency versions.

| Path | Purpose |
| --- | --- |
| `cypress/e2e/framework/` | Local synthetic setup smoke spec |
| `cypress/e2e/api/` | Future Open Charge Map endpoint specs |
| `cypress/support/` | Shared Cypress setup |
| `cypress/fixtures/` | Future sanitized fixture data |
| `cypress/schemas/` | Future endpoint JSON Schema source files |
| `reports/raw/` | Ignored raw JUnit XML |
| `reports/` | Curated, sanitized reports |

## Install and verify

From the project root in PowerShell:

```powershell
npm ci
npm ls --depth=0
npx cypress version
npm run cy:verify
npm run test:setup
npm run test:unit
```

Use `npm.cmd` and `npx.cmd` if PowerShell blocks the script shims. The smoke spec runs headlessly in Electron and exercises JavaScript, Chai, Ajv and the `date-time` format with synthetic objects. It requires no API key and makes no HTTP requests. Use `npm run cy:open` for interactive Cypress.

Cypress 16.5.0 reports that Electron is deprecated as a test browser. The scripts use it with the pinned release. Review the browser selection before upgrading Cypress.

## Future API runs

`npm run test:api` runs the POI, Reference Data and consistency specs in headless Electron. Use the consolidated reporting workflow below to retain submission evidence.

### Configure the API key in PowerShell

`.env.example` documents the variable name and contains an empty placeholder. Cypress does not automatically load arbitrary `.env` files. When a key is available, run the following in the same PowerShell session as Cypress. The prompt masks input and keeps the value out of the command text.

```powershell
$ocmSecret = Read-Host 'Open Charge Map API key' -AsSecureString
try {
    $env:CYPRESS_OCM_API_KEY = [System.Net.NetworkCredential]::new('', $ocmSecret).Password
    npx.cmd cypress run --headless --browser electron --spec cypress/e2e/api/poi.cy.js
} finally {
    Remove-Item Env:CYPRESS_OCM_API_KEY -ErrorAction SilentlyContinue
    $ocmSecret.Dispose()
}
```

To run only Reference Data, use the same credential setup and replace the Cypress command with:

```powershell
npx.cmd cypress run --headless --browser electron --spec cypress/e2e/api/reference-data.cy.js
```

To run only the consistency enhancement, use the same credential setup and this command:

```powershell
npx.cmd cypress run --headless --browser electron --spec cypress/e2e/api/data-consistency.cy.js
```

The Cypress client receives only a boolean from the Node-side key availability task. The Cypress setup removes the key from browser-facing configuration. Cypress can print request options on transport failures, so `cy.request()` uses a loopback relay that injects the key in Node. The relay forwards only GET requests to the official HTTPS POI and Reference Data paths. It allows the suite's POI query fields and sends Reference Data unfiltered. Cypress receives upstream statuses and filtered responses, and the relay suppresses exceptions and non-success body content. Store the key only in an approved secret store or the local process environment.

## Validation policy

The target URL is configured as a non-secret environment value. Cypress has no remote `baseUrl`, so starting the framework does not require an external server. The request and response timeouts are 10 and 30 seconds. Timeouts limit how long Cypress waits for network operations. For each successful endpoint response, future tests must separately assert that its measured duration is strictly below 1000 ms. Cypress test retries are disabled. Future requests used for performance assertions should also disable request-level retries.

The POI spec compiles its schema with Ajv and ajv-formats. It checks each successful-query scenario against the strict 1000 ms limit using Cypress `response.duration`. The measured duration includes loopback relay overhead and upstream response consumption. Clock time is checked per request. The geographic test independently calculates Haversine distance and permits a documented 0.05 km tolerance around the requested radius. The [verified API report](../reports/api-test-report.md) records the execution status.

The Reference Data spec retrieves one response for four independent Cypress tests covering status and media type, the same strict duration threshold, schema and lookup integrity. See the [Reference Data spec](../cypress/e2e/api/reference-data.cy.js).

The consistency spec makes one bounded POI request and one unfiltered Reference Data request. Each of the seven lookup paths independently requires at least one eligible integer identifier checked against its reference collection. Optional null and absent values are counted and allowed. If the sample contains no eligible occurrence for a relationship, the case reports insufficient verification coverage separately from contract violations. See the [consistency spec](../cypress/e2e/api/data-consistency.cy.js).

## Run the controlled exploration

Register a dedicated application key through Open Charge Map. From the project root, run the following in local PowerShell:

```powershell
$ocmSecret = Read-Host 'Open Charge Map API key' -AsSecureString
try {
    $env:CYPRESS_OCM_API_KEY = [System.Net.NetworkCredential]::new('', $ocmSecret).Password
    New-Item -ItemType Directory -Path reports/raw -Force | Out-Null
    npm.cmd run --silent api:explore | Tee-Object -FilePath reports/raw/api-exploration-summary.json
    $explorationExit = $LASTEXITCODE
    Write-Host "Exploration exit code: $explorationExit"
} finally {
    Remove-Item Env:CYPRESS_OCM_API_KEY -ErrorAction SilentlyContinue
    $ocmSecret.Dispose()
}
```

Share only the sanitized summary from `reports/raw/api-exploration-summary.json`. A partial run may still produce useful evidence. Exit 1 indicates missing credentials or another setup error, and exit 2 indicates the run stopped early. Review its stop reason before rerunning.

The [utility](../scripts/explore-ocm-api.js) runs at most nine sequential, fixed HTTPS GET requests with a short pause between requests, a 15-second per-request timeout and no application retries. It saves no raw API response. See the [contract analysis](API_CONTRACT_ANALYSIS.md) and [exploration report](../reports/api-exploration-report.md).

## Consolidated live execution and reporting

Run from the project root in Windows PowerShell 5.1 or later. Use Node.js 22 and the pinned Cypress 16.5.0 for parity with the validated environment. Run `npm.cmd ci` when dependencies need installation.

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

Save the printed API evidence run ID and generate a report for that exact run:

```powershell
$runId = Read-Host 'API evidence run ID'
npm.cmd run api:report -- $runId
$reportExit = $LASTEXITCODE
Get-ChildItem -LiteralPath "reports/raw/api-runs/$runId" -Recurse
Write-Host "Cypress exit: $cypressExit. Report exit: $reportExit."
```

The consolidated command runs all 15 API cases once and prints a unique ID. Under `reports/raw/api-runs/<run-id>/`, use `http/` for sanitized HTTP metrics, `junit/` for per-spec XML, and `relationships/` for the seven lookup counts grouped into four JSON files. `run.json` and `summary.json` record execution metadata and results. Review JUnit diagnostic text before sharing a file.

Each relationship record contains its path and collection, checked, matched, unknown, null, missing, unexpected type and unchecked counts, and coverage status. It omits actual identifiers, credentials and response payloads. The generator validates JUnit syntax, test IDs, spec association, test outcomes and counters against the Cypress summary. It also verifies applicable HTTP durations are below 1000 ms. A failed or incomplete run produces a nonzero reporter exit and leaves the curated report intact. Generate the report for the same ID even if Cypress fails. Review the report and evidence before deciding on any further execution.

The [final API report](../reports/api-test-report.md) documents the corrected consolidated Windows run 20261203T135016224Z-e397495f. All 15 live tests, eight mandatory endpoint categories and six applicable timing checks passed. The mean was 289 ms and the range was 218 to 458 ms, including relay overhead. All seven relationships established coverage and all 70 occurrences matched. The 30 unit tests and two keyless smoke tests are separate local validation. The [report regression tests](../tests/api-report.test.js) cover invalid evidence and the strict timing boundary.
