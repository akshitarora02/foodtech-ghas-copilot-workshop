# Module C — Token & AI credit optimisation (30 min)

> ⚠ Pricing, included models and multipliers change often. Before every delivery, check the current
> "Requests in GitHub Copilot" and "Premium requests" pages on docs.github.com and update the numbers on your slide.

## How cost is generated
- **Code completions** and chat on the plan's **included/base models**: covered by the seat.
- **Premium requests**: chat/agent interactions on premium models, each multiplied by the model's **multiplier** (cheap models < 1x, frontier/reasoning models > 1x).
- **Agent mode**: each user prompt is billed; tool calls the agent makes on its own are not billed as extra prompts. Long sessions still grow the **context**, which is slower and less accurate.
- **Coding agent**: billed per session (premium requests) and also uses **GitHub Actions minutes**.
- **Copilot code review**: billed per review.
- Over the allowance: requests either stop (budget = 0) or are billed per request if you allow paid overage.

## Where tokens are wasted
| Waste | Fix |
|---|---|
| Frontier model for trivial tasks | Default to **Auto** or a base model; switch up only for hard reasoning |
| Huge context (`#codebase`, 30 open tabs, pasted logs) | Scope with `#file` / selection; paste only the failing part of a log |
| One endless chat thread | **New chat per task**; long history is re-sent every turn |
| Vague prompt → 4 rounds of rework | Goal + constraints + done-criteria in the **first** prompt; prompt files |
| Re-explaining conventions every time | `copilot-instructions.md`, but keep it short (it's sent each request) |
| Agent loops on failing tests | Give the exact test command; cap with "stop after 3 attempts and report" |
| Coding agent on vague issues | Well-scoped issues with acceptance criteria; one issue = one PR |
| Code review on every draft push | Request Copilot review when the PR is ready, not on each commit |

## Live A/B demo script
**A — wasteful** (premium model, existing long chat, `#codebase`):
> make the pricing code better

**B — efficient** (Auto/base model, new chat, `calcPrice` selected):
> /refactor-legacy

Compare: number of follow-up turns, whether tests were added, premium requests used (Copilot icon → usage, or Settings → Billing → premium request analytics).

## Admin levers
1. **Budgets / spending limits** for premium requests (org, cost centre or enterprise level); set alerts at 75/90/100%.
2. **Model policies**: allow-list models; disable the most expensive ones by default, enable per team via cost centre.
3. **Usage report** (CSV) and premium-request analytics: find top consumers and top models, then coach.
4. **Coding agent**: enable per repo; it uses Actions minutes, so put it on larger runners only if needed.
5. **Metrics loop**: monthly review of cost per active user vs acceptance/PR throughput.

## 10-rule cheat sheet (hand-out)
1. Start on **Auto / base model**; escalate deliberately.
2. **New chat per task.**
3. Scope context: selection > `#file` > `#codebase`.
4. Write the **done-criteria** in the first prompt.
5. Use **prompt files** for repeat workflows.
6. Keep `copilot-instructions.md` **short and specific**.
7. Ask for a **plan first** on big tasks, then execute.
8. Tell agents the **exact test command** and a retry cap.
9. Give the coding agent **small, well-specified issues**.
10. Check your **usage view** weekly.
