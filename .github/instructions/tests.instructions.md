---
applyTo: "test/**/*.js"
---
# Test-writing rules
- Use `describe` per function/route and `test` (not `it`).
- Use `supertest` against `require('../src/server')` for routes; do not start a real server.
- Prefer `test.each` for tables of inputs.
- No snapshot tests. No network calls.
