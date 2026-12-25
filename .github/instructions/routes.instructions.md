---
applyTo: "src/routes/**/*.js"
---
# Route rules
- Every new route must validate input and return 400 on invalid input.
- Any route reading or changing user-owned data must check the authenticated user owns it.
- Do not add new dependencies without saying why.
