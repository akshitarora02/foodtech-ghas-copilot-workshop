---
mode: agent
description: Generate Jest tests for the selected function and run them
---
Write Jest tests for `${selection}` in ${file}.

- Put them in `test/` following the repo test rules.
- Cover: happy path, invalid input, and boundary values.
- Run `npm test` and fix only the tests (not the source) until they pass.
- Report: number of tests added and any bug you suspect in the source.
