---
mode: agent
description: Refactor legacy code safely (tests first)
---
Refactor `${selection}` in ${file}.

1. First write characterisation tests that lock in current behaviour. Run them.
2. Then refactor to modern JS: `const/let`, `async` instead of callbacks, named constants, small pure functions.
3. Keep the public behaviour identical; tests must still pass.
4. Summarise the changes in 3 bullets.
