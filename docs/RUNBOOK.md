# Workshop runbook — GHAS + Copilot best practices + AI credit optimisation

**Format:** presenter-led demo · **Audience:** mixed (devs, AppSec, eng leads) · **Duration:** 200 min (compressed 150-min version at the bottom)

Legend: 🗣 = talk track · 🖱 = action on screen · ⏱ = time check · ⚠ = fallback if something breaks

---

## Before you start (T-15 min)
- [ ] Pre-flight checklist done: [00-preflight.md](00-preflight.md)
- [ ] Tabs open: repo home, **Security** tab, **Actions**, demo PR, the issue assigned to the Copilot coding agent, Settings → Code security
- [ ] VS Code open on the repo, Copilot Chat panel docked, font size ≥ 18, notifications muted
- [ ] A **fresh classic PAT with no scopes** ready in a notepad, for the push-protection demo (revoke it right after the session)

---

## 0 · Opening (0:00 – 0:10)
🗣 "Today: (1) shift security left with GHAS, (2) get real productivity from Copilot, (3) keep the AI spend predictable. All three are one workflow: **write → secure → review → ship**."

🖱 Show the agenda slide/README. Ask the room: *How many use Copilot daily? Who owns AppSec triage? Who looks at the AI bill?* Use the answers to decide where to spend extra time.

## 1 · App tour (0:10 – 0:20)
🖱 Walk through `src/` quickly: `restaurants.js`, `orders.js`, `users.js`, `media.js`, `utils/delivery.js`.
🗣 "This is a typical food-delivery API: search, orders, login, image proxy. It has realistic mistakes in it, the kind that slip in under deadline pressure."

---

## MODULE A — GitHub Advanced Security (0:20 – 1:30)
Detail and talk track: [01-ghas.md](01-ghas.md)

| Time | Segment | Action |
|---|---|---|
| 0:20–0:30 | **GHAS overview** | Settings → *Code security*: show what's on (dependency graph, Dependabot, code scanning, secret scanning, push protection). 🗣 Secret Protection vs Code Security SKUs, and enabling at org scale with security configurations. |
| 0:30–0:45 | **Secret Protection (live)** | In VS Code create `config/payment.env` with the scratch PAT → commit → `git push`. Push is **blocked**. Show the CLI message and the bypass URL. Choose "it's used in tests", bypass, push, then show the alert under *Security → Secret scanning*. Close the alert as revoked, **revoke the PAT**, and remove the commit with `git reset --hard HEAD~1 && git push -f`. |
| 0:45–1:05 | **Code Security: CodeQL** | *Security → Code scanning*: ~15 alerts (2 critical: command injection, SSRF; high: SQLi, XSS, path traversal, MD5 password hash, prototype pollution, missing rate limiting). Open the **SQL injection** alert and walk the data-flow path (source → sink). Click **Generate fix** (Copilot Autofix) → review the diff → **Create PR**. Merge it to show the alert auto-closing. Show the workflow file (`security-extended`) and mention the default vs advanced setup trade-off. |
| 1:05–1:20 | **Supply chain** | *Insights → Dependency graph* → *Security → Dependabot*: critical `node-serialize` and high `lodash`/`axios`/`jsonwebtoken`/`ejs` alerts. Open one and jump to its linked Dependabot PR (already open). Point at the ~15 Dependabot PRs as "the noise problem", then show `dependabot.yml` (grouping and version updates). Mention auto-triage rules (e.g. auto-dismiss dev-only low severity). |
| 1:20–1:30 | **The PR gate** | Open the demo PR **"feat: coupons API"** (branch `demo/coupons`). It shows: CodeQL comment on new SQLi + **Autofix suggestion inline**, **dependency review** failing on `moment@2.29.1`, CI passing. 🗣 "Developers see this before merge, not in a quarterly pentest." Show a **ruleset** requiring code scanning results to block merge. |

⚠ If CodeQL is still running on the PR, show the run from pre-flight (keep a screenshot in `docs/`).
⏱ At 1:30 you should be done with GHAS. If you're running late, skip the ruleset.

### ☕ Break (1:30 – 1:40)
🖱 **During the break:** assign issue **"Add input validation to restaurant search"** to **Copilot** so the coding-agent PR is ready by 2:20.

---

## MODULE B — Copilot best practices (1:40 – 2:40)
Detail and prompts: [02-copilot-best-practices.md](02-copilot-best-practices.md)

| Time | Segment | Action |
|---|---|---|
| 1:40–1:50 | **Mental model** | Surfaces: completions → chat (ask/edit/agent) → CLI → coding agent → code review. 🗣 "Pick the smallest tool that solves the task." |
| 1:50–2:05 | **Context engineering** | Open `.github/copilot-instructions.md` and the two `.github/instructions/*.instructions.md` files. Ask *"Add a GET /api/restaurants/:id route"* in **Ask**. Show the answer uses `?` placeholders and returns `{error}` because of the instructions. Toggle instructions off in settings and re-ask to show the difference. |
| 2:05–2:20 | **Prompt files + agent mode** | Select `calcPrice` in `delivery.js` → run `/refactor-legacy`. The agent writes characterisation tests, runs `npm test`, and refactors to async. Then run `/write-tests` on `calculateEta`. 🗣 "Tests first is your safety net for AI-written changes." |
| 2:20–2:30 | **Coding agent + code review** | Open the PR the coding agent produced (assigned at the break). Show the session log, the commits, and that CI and CodeQL ran on it. On the coupons PR, request **Copilot** as a reviewer and walk through its comments. |
| 2:30–2:40 | **Governance for leads** | Org settings → Copilot → policies (models, features, MCP), **content exclusion**, public-code matching filter, audit log, and the **Copilot metrics/usage dashboard**. |

⚠ If agent mode is slow, switch to Edit mode on the same prompt, or show the pre-recorded run.

---

## MODULE C — Token & AI credit optimisation (2:40 – 3:10)
Detail and cheat sheet: [03-token-credit-optimisation.md](03-token-credit-optimisation.md)

| Time | Segment | Action |
|---|---|---|
| 2:40–2:50 | **How billing works** | Included usage vs **premium requests**, model multipliers, Auto model selection, what counts (chat/agent turns, coding agent sessions, code review). Show the **current** multiplier table in the docs. |
| 2:50–3:05 | **Live A/B** | Same task twice: (A) vague prompt, whole workspace, premium model, one long chat. (B) scoped `#file`, prompt file, base or Auto model, new chat. Compare turns, rework and requests used (*Copilot status / usage* view). |
| 3:05–3:10 | **Admin levers** | Billing → premium request budgets and spending limits, model policies, the usage report CSV, and per-team cost centres. Hand out the **10-rule cheat sheet**. |

---

## Wrap-up & Q&A (3:10 – 3:20)
🗣 Recap the three takeaways, then propose next steps: pilot GHAS on 2–3 critical repos with security configurations, roll out the instructions/prompt-file template, and set premium request budgets with a 30-day usage review.

---

## Compressed 150-minute version
| Block | 200-min | 150-min | What to cut |
|---|---|---|---|
| Opening + app tour | 20 | 10 | Combine them |
| GHAS | 70 | 55 | Ruleset; open the Dependabot PR only verbally |
| Break | 10 | 5 | |
| Copilot | 60 | 45 | Skip `/write-tests`; keep governance to 5 min |
| Credits | 30 | 25 | A/B shown as one side-by-side |
| Q&A | 10 | 10 | |
