# PRAC-7: add a readonly version endpoint /ver that returns the current version of the API

> Maintained by Feedramp workers. Read this first and keep it up to date:
> what's done, what's next, and anything the next worker must know.

## Specification

Add a readonly version endpoint /ver that returns the current version of the API. do exactly what this task specifies and nothing else. do not change any other code.

## Acceptance criteria (locked; Feedramp's verifier checks these)

- **Required**: CI check (ci_check, checkName: test (ubuntu-latest))

## Progress log

## Claim by claude-code on WIN-LE744EUJCC3 (vps1-claude-1) at 2026-11-29T19:46:45.580Z
- [ ] (the agent keeps this list of done / next up to date)
- [x] Added GET /ver in src/server.js returning { "version": <package.json version> } (currently "0.1.0"), placed right after /health.
- [x] Added tests in test/server.test.js (200 + version match; POST /ver -> 404, i.e. read-only). npm test passes (12/12).
- Decisions: version is read once at startup from package.json via readFileSync (single source of truth, works on Node >=20 without JSON import attributes). This needed one new import line (`node:fs`) in src/server.js and test/server.test.js.
- Non-GET methods on /ver fall through to the existing 404 handler (no 405 introduced, to avoid changing other code).
- Next: nothing; feature complete.
