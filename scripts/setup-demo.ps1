<#
.SYNOPSIS
  One-time setup for the workshop repo: enables security features, creates labels,
  issues for the Copilot coding agent, and the demo PR.
.EXAMPLE
  ./scripts/setup-demo.ps1 -Repo akshitarora02/foodtech-ghas-copilot-workshop
#>
param([Parameter(Mandatory)] [string] $Repo)
$ErrorActionPreference = 'Stop'

Write-Host "Enabling Dependabot alerts + security updates..."
gh api -X PUT "repos/$Repo/vulnerability-alerts" | Out-Null
gh api -X PUT "repos/$Repo/automated-security-fixes" | Out-Null

Write-Host "Enabling secret scanning + push protection..."
@'
{"security_and_analysis":{"secret_scanning":{"status":"enabled"},"secret_scanning_push_protection":{"status":"enabled"}}}
'@ | gh api -X PATCH "repos/$Repo" --input - | Out-Null

Write-Host "Creating labels..."
gh label create workshop --color 5319e7 --description "Workshop demo item" --repo $Repo --force | Out-Null
gh label create security --color b60205 --description "Security fix" --repo $Repo --force | Out-Null

Write-Host "Creating coding-agent issues..."
$existing = gh issue list --repo $Repo --label workshop --state open --json title --jq '.[].title'
$issues = @(
  @{ title = 'Add input validation to restaurant search'; body = @'
`GET /api/restaurants/search` builds SQL by string concatenation and accepts any `city` value.

**Acceptance criteria**
- Use a parameterised query (`?` placeholder).
- `city` is required, 2-50 chars, letters and spaces only; otherwise return `400 {"error": "..."}`.
- Add Jest + Supertest tests in `test/restaurants.test.js` for: valid city, missing city, invalid characters, SQLi payload `x' OR '1'='1`.
- `npm test` passes.
'@ },
  @{ title = 'Refactor calcPrice to async/await with tests'; body = @'
`calcPrice` in `src/utils/delivery.js` uses callbacks, `var`, magic numbers and nested ifs.

**Acceptance criteria**
- Characterisation tests first (cover FIRST50, FLAT100, distance > 5 km, gold members).
- Refactor to `async function calculatePrice(order)` returning a number; keep a `calcPrice` callback wrapper for backwards compatibility.
- Extract constants (delivery base fee, per-km fee, tax rate).
- Flag (do not fix) any suspicious business logic in the PR description.
'@ }
)
foreach ($i in $issues) {
  if ($existing -notcontains $i.title) {
    gh issue create --repo $Repo --title $i.title --body $i.body --label workshop | Out-Null
  }
}

Write-Host "Creating demo PR from demo/coupons (if not already open)..."
$pr = gh pr list --repo $Repo --head demo/coupons --state open --json number --jq '.[0].number'
if (-not $pr) {
  gh pr create --repo $Repo --base main --head demo/coupons --label workshop `
    --title 'feat: coupons API' `
    --body 'Adds `GET /api/coupons/validate` and date handling via `moment`. Used in the GHAS PR-gate demo.' | Out-Null
}

Write-Host "Done. Now check: Settings > Code security > Copilot Autofix is ON, and Actions runs are green."
