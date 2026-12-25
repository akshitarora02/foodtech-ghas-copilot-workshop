<#
.SYNOPSIS
  Resets the repo to the starting state (tag `workshop-start`) after a delivery.
  Closes PRs created during the session (keeps the demo/coupons PR) and deletes their branches.
  Run from a local clone. Disable any ruleset on main first (you created it live in the demo).
.EXAMPLE
  ./scripts/reset-demo.ps1 -Repo akshitarora02/foodtech-ghas-copilot-workshop
#>
param([Parameter(Mandatory)] [string] $Repo)
$ErrorActionPreference = 'Stop'

$prs = gh pr list --repo $Repo --state open --json number,headRefName | ConvertFrom-Json
foreach ($p in $prs) {
  if ($p.headRefName -ne 'demo/coupons') {
    Write-Host "Closing PR #$($p.number) ($($p.headRefName))"
    gh pr close $p.number --repo $Repo --delete-branch | Out-Null
  }
}

git fetch origin --tags
git checkout main
git reset --hard workshop-start
git push origin main --force

Write-Host "Main reset to workshop-start. Re-open closed workshop issues if the coding agent closed them:"
gh issue list --repo $Repo --label workshop --state closed
Write-Host "Reminder: revoke the PAT used for the push-protection demo."
