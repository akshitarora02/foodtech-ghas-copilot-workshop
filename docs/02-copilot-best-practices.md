# Module B — Copilot best practices (60 min)

## Pick the right surface
| Task | Best surface | Why |
|---|---|---|
| Boilerplate, next line | Inline completions | Cheapest, no context switch |
| "Explain / how do I…" | Chat **Ask** | Read-only, fast |
| Targeted multi-file change you can describe | Chat **Edit** / agent with narrow scope | You stay in control |
| Multi-step task needing run/test/iterate | **Agent mode** (IDE) or **Copilot CLI** | It can run commands and self-correct |
| Well-scoped issue, async | **Copilot coding agent** (assign issue) | Works in Actions, opens a PR |
| PR feedback | **Copilot code review** | Consistent first pass before humans |

## Context engineering (the biggest lever)
1. **Repo instructions** — `.github/copilot-instructions.md`: stack, conventions, security rules. Keep it short (< ~1 page); it is sent with every request.
2. **Path instructions** — `.github/instructions/*.instructions.md` with `applyTo` globs (tests vs routes).
3. **Prompt files** — `.github/prompts/*.prompt.md`: reusable team workflows invoked with `/name`.
4. **Explicit context** — `#file`, `#selection`, `#codebase` only when needed; close irrelevant tabs.
5. **MCP servers / tools** — give agents real data (issues, docs, DB schema) instead of pasting it in.
6. **AGENTS.md / custom agents** — role-specific personas (e.g. "security reviewer") for repeat workflows.

## Live prompts used in the demo
**Ask (instructions on/off):**
> Add a GET /api/restaurants/:id route that returns a single restaurant.

Expected with instructions: parameterised `?` query, 400 on non-numeric id, 404 JSON error.

**Prompt file:** select `calcPrice` → `/refactor-legacy`

**Prompt file:** select `calculateEta` → `/write-tests`

**Security review:** open `orders.js` → `/security-review`

**Coding agent issue** (created by setup script): *Add input validation to restaurant search*. Assign to Copilot.

## Prompting habits that work
- State **goal, constraints, done-criteria**: *"…, use parameterised queries, add tests, `npm test` must pass."*
- One task per chat; start a **new chat** when the topic changes.
- Ask for a **plan first** on big changes, then execute step by step.
- Make it **verify**: run tests and linters, read errors back.
- Review AI code like a junior's PR: security, edge cases, licences (public code filter).

## Governance checklist for leads
- Policies: allowed models, preview features, MCP, coding agent, web search
- **Content exclusion** for sensitive paths (e.g. `**/secrets/**`, payment keys)
- Code referencing / public-code matching filter
- Audit log and **Copilot usage metrics** (acceptance, active users, chat/agent usage) → adoption dashboard
- Enablement: champions per team, a shared prompt-file library, instructions template in repo templates
