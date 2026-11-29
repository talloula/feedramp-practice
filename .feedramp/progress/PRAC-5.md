# PRAC-5: Add a new hello world endpoint in italian that replies to /bonjouno

> Maintained by Feedramp workers. Read this first and keep it up to date:
> what's done, what's next, and anything the next worker must know.

## Specification

_No description._

## Acceptance criteria (locked; Feedramp's verifier checks these)

- **Required**: CI check (ci_check, checkName: test (ubuntu-latest))

## Progress log

## Claim by claude-code on WIN-LE744EUJCC3 (vps1-claude-1) at 2026-11-29T18:32:51.605Z
- [x] GET /bonjouno (src/server.js) returns { message: "Ciao mondo!", timestamp: ISO-8601 }, with a test in test/server.test.js (done by earlier worker).
- [x] Merged origin/main (PRAC-6 /marhaba + charset=utf-8 header). Conflicts in .feedramp/progress.md, src/server.js and test/server.test.js resolved by keeping both sides; /bonjouno sits before /marhaba.
- [x] npm test: 10/10 pass.
- Next: nothing. Feature complete.
