# Copilot instructions for QuickBite API

QuickBite is a Node.js 20 + Express 4 REST API for a food-delivery platform (restaurants, orders, users).

## Tech and conventions
- CommonJS modules (`require`), no TypeScript.
- Data access uses `sqlite3`. **Always use parameterised queries (`?` placeholders). Never build SQL with string concatenation or template literals.**
- Routes live in `src/routes/<resource>.js` and export an `express.Router()`.
- Pure business logic lives in `src/utils/` and must not import Express.
- Return JSON errors as `{ "error": "<message>" }` with a correct HTTP status code.
- Money is in INR, rounded to 2 decimals.

## Security rules
- Validate and allow-list all user input (query, params, body).
- Never pass user input to `child_process`, `fs` paths, outbound HTTP URLs, or HTML responses without validation/encoding.
- Read secrets from environment variables, never hard-code them.
- Use `jwt.verify` (never `jwt.decode`) to authenticate requests.

## Testing
- Use Jest + Supertest. Tests go in `test/<name>.test.js`.
- Cover happy path, validation errors and at least one edge case.
- Run with `npm test`.

## Response style
- Be concise. Show only the changed code unless asked for the full file.
