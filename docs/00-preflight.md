# Pre-flight checklist

## 2–3 days before
- [ ] Run `scripts/setup-demo.ps1` (enables security features, creates labels/issues and the demo PR)
- [ ] **Actions** tab: CI and CodeQL green on `main`; CodeQL finished on the `demo/coupons` PR
- [ ] **Security** tab shows code scanning alerts, Dependabot alerts (`node-serialize`, `lodash`, `axios`, `jsonwebtoken`, `ejs`, `sqlite3`, `minimist`)
- [ ] Copilot Autofix enabled: Settings → Code security → Code scanning → *Copilot Autofix* = on
- [ ] Copilot coding agent available on your account/plan, and the repo isn't excluded in Copilot settings
- [ ] Do a full dry run once and record a backup video of the agent-mode and coding-agent segments
- [ ] Screenshot the key screens (alerts, Autofix diff, push protection block, PR checks) into a slide deck as a fallback

## Morning of
- [ ] `git pull`, `npm install`, `npm test` pass locally
- [ ] VS Code + GitHub Copilot Chat extension up to date; signed in with the right account
- [ ] Prompt files show up when you type `/` in chat (`/security-review`, `/write-tests`, `/refactor-legacy`)
- [ ] Classic PAT (no scopes, 1-day expiry) created for the push-protection demo
- [ ] Check the current premium-request multipliers page so the numbers you quote are up to date
- [ ] Close Slack/Teams/email; Do Not Disturb on

## After the session
- [ ] **Revoke the demo PAT**
- [ ] `scripts/reset-demo.ps1` to bring the repo back to its starting state for the next delivery
