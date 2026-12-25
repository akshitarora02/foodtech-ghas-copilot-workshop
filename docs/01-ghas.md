# Module A — GitHub Advanced Security (70 min)

## Key messages
1. **Prevent, not just detect.** Push protection stops secrets before they land, and PR checks stop vulnerable code and dependencies before merge.
2. **Fix, not just find.** Copilot Autofix and Dependabot security updates turn alerts into PRs.
3. **Scale with configuration, not effort.** Org-level security configurations, rulesets and security overview.

## Product map
| Need | Feature | SKU |
|---|---|---|
| Secrets in code / pushes | Secret scanning, push protection, validity checks, custom patterns, Copilot secret scanning (generic passwords) | GitHub Secret Protection |
| Vulnerable code | CodeQL code scanning, Copilot Autofix, third-party SARIF | GitHub Code Security |
| Vulnerable dependencies | Dependency graph, Dependabot alerts/updates, dependency review | Free on public repos; dependency review needs Code Security on private repos |
| Fleet view | Security overview, security campaigns | Org/Enterprise |

## Demo 1 — Push protection (15 min)
```powershell
# in VS Code terminal, on main
New-Item -ItemType Directory -Force config | Out-Null
"GITHUB_TOKEN=<paste scratch PAT>" | Out-File config/payment.env
git add config/payment.env; git commit -m "add payment config"; git push
```
🗣 While it fails: *"The secret never reached the server. No rotation fire-drill, no history rewrite."*
- Show the **bypass** options (false positive / used in tests / fix later); each one creates an auditable alert.
- Mention **delegated bypass**: security team approves bypass requests.
- Clean up: `git reset --hard HEAD~1`. If you bypassed, also `git push --force`. **Revoke the PAT.**
- Mention **validity checks** (is the secret still active?) and **custom patterns**, e.g. an internal `QB_LIVE_[A-Za-z0-9]{32}` key format.

## Demo 2 — CodeQL + Autofix (20 min)
Expected alerts on `main`:
| File | Alert |
|---|---|
| `routes/restaurants.js` | SQL injection, reflected XSS |
| `routes/orders.js` | Path traversal, command injection |
| `routes/media.js` | Server-side request forgery |
| `routes/users.js` | Insufficient password hash (MD5) |
| `utils/merge.js` | Prototype pollution, remote property injection |
| all routes | Missing rate limiting ×6 (security-extended) |

💡 **Teaching moment:** the hard-coded `JWT_SECRET` and `jwt.decode()` without verify in `users.js` are **not** flagged by CodeQL. Run `/security-review` on `users.js` in Copilot Chat to catch them. 🗣 "SAST plus AI review gives better coverage than either alone."

Walkthrough:
1. Filter alerts by severity → open **SQL injection** → *Show paths* (source `req.query.city` → sink `db.all`).
2. **Generate fix** → review → *Create PR with fix* → merge → alert auto-closes.
3. 🗣 Triage options: dismiss with reason (false positive / used in tests / won't fix), which is audit logged.
4. Show `codeql.yml`: `security-extended` query suite, `actions` language (scans workflows too), weekly schedule.
5. Leads: **Security overview** → risk and coverage; **security campaigns** to burn down backlog with Autofix at scale.

## Demo 3 — Supply chain (15 min)
1. *Insights → Dependency graph* → SBOM export (**Export SBOM** button).
2. *Security → Dependabot* → `node-serialize` (critical, RCE) → note "no patched version" → the fix is to remove the package.
3. `lodash` alert → open the linked **Dependabot security update PR** (they're already open in *Pull requests*): show the release notes, compatibility score, and CI run on the bump.
4. 🗣 Point at the ~15 open Dependabot PRs: *"This is the noise problem."* Then show `dependabot.yml`: version updates plus **grouping** to cut PR noise. Mention **Dependabot auto-triage rules** and **auto-merge** for patch updates once tests pass.

## Demo 4 — PR as the security gate (10 min)
Demo PR `demo/coupons` adds `src/routes/coupons.js` (new SQLi) and `moment@2.29.1` (high CVE).
- CodeQL check fails → inline annotation + Autofix suggestion on the PR.
- Dependency review comment lists the vulnerable package and fails on `high`.
- Settings → Rules → new ruleset on `main`: *Require code scanning results* (CodeQL, high or higher) and required status checks → the PR is blocked.

## Likely questions
- **False positives?** Triage with dismiss reasons; tune with query suites or custom CodeQL packs; alerts on PRs only show **new** issues.
- **Monorepos / build time?** Default setup for interpreted languages needs no build; for compiled languages use `build-mode: none` where supported.
- **Existing tools (SonarQube, Snyk)?** Upload SARIF; everything appears in one alert view.
- **Data residency?** GHE.com with data residency (e.g. regional options) — confirm current regions with the account team.
