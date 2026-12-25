# QuickBite — GHAS + GitHub Copilot workshop repo

> ⚠ **Deliberately vulnerable code. Do not deploy, and do not copy patterns from `src/` into real projects.**

A small Node.js/Express food-delivery API used to demo, in one 150–200 minute session:

| Module | What you'll see |
|---|---|
| **A. GitHub Advanced Security** | Push protection blocking a secret, CodeQL alerts + Copilot Autofix, Dependabot alerts/updates, dependency review and rulesets as a PR gate |
| **B. Copilot best practices** | Repo/path instructions, prompt files, agent mode, Copilot coding agent, Copilot code review, governance |
| **C. Token & AI credit optimisation** | How premium requests are counted, model choice, context hygiene, budgets and usage reporting |

## Presenter docs
- 📋 **[RUNBOOK.md](docs/RUNBOOK.md)**: minute-by-minute script with actions, talk track and fallbacks
- ✅ [00-preflight.md](docs/00-preflight.md): setup checklist
- 🔐 [01-ghas.md](docs/01-ghas.md) · 🤖 [02-copilot-best-practices.md](docs/02-copilot-best-practices.md) · 💸 [03-token-credit-optimisation.md](docs/03-token-credit-optimisation.md)

## Quick start
```bash
npm install
npm test
npm start        # http://localhost:3000/health
```

## One-time setup (presenter)
```powershell
./scripts/setup-demo.ps1 -Repo <owner>/<repo>   # enable features, create issues + demo PR
./scripts/reset-demo.ps1 -Repo <owner>/<repo>   # after a delivery
```

## What's planted
| Where | Issue |
|---|---|
| `src/routes/restaurants.js` | SQL injection, reflected XSS |
| `src/routes/orders.js` | Path traversal, OS command injection |
| `src/routes/users.js` | Hard-coded JWT secret, MD5 passwords, `jwt.decode` without verify (only MD5 is caught by CodeQL; use `/security-review` for the rest) |
| `src/utils/merge.js` | Prototype pollution |
| `src/routes/media.js` | SSRF |
| `src/utils/delivery.js` | Legacy `calcPrice` for refactoring demos |
| `package.json` | Vulnerable `node-serialize`, `lodash`, `axios`, `jsonwebtoken`, `ejs`, `minimist`, `sqlite3` |
| branch `demo/coupons` | New SQLi + vulnerable `moment` for the PR-gate demo |

## Copilot customisation
- `.github/copilot-instructions.md`: repo-wide instructions
- `.github/instructions/*.instructions.md`: path-specific (tests, routes)
- `.github/prompts/*.prompt.md`: `/security-review`, `/write-tests`, `/refactor-legacy`
