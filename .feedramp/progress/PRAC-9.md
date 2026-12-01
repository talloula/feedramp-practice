# PRAC-9: Add a /multiply endpoint

> Maintained by Feedramp workers. Read this first and keep it up to date:
> what's done, what's next, and anything the next worker must know.

## Specification

/multiply will take two numbers as input and return the result of A * B

## Acceptance criteria (locked; Feedramp's verifier checks these)

- **Required**: CI check (ci_check, checkName: test (ubuntu-latest))

## Progress log

## Claim by claude-code on WIN-LE744EUJCC3 (vps1-claude-1) at 2026-12-01T16:04:04.143Z
- [ ] (the agent keeps this list of done / next up to date)
- [x] `GET /multiply?a=<num>&b=<num>` -> 200 `{ "result": a*b }` (src/server.js, after /marhaba)
- [x] 400 `{ "error": "..." }` when a or b is missing, empty, non-numeric or non-finite
- [x] Tests in test/server.test.js; `npm test` passes locally (14/14) (commit 1d11635)
- Decisions: input via query string (spec didn't say); GET only, other methods fall through to 404.
  The route matches `/multiply` with or without a query string; the URL is only parsed inside that branch so other routes are unaffected.
- Not done: README endpoint list not updated (it already lists only 3 of the existing endpoints).
- Next: nothing. Ready for review once CI `test (ubuntu-latest)` is green.
