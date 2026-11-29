# PRAC-3: create a second hello world endpoint in French

> Maintained by Feedramp workers. Read this first and keep it up to date:
> what's done, what's next, and anything the next worker must know.

## Specification

create a /bonjour endpoint that returns a similar message to helloworld but in French and also return a time stamp

## Acceptance criteria (locked; Feedramp's verifier checks these)

- **Required**: CI check (ci_check, checkName: test (ubuntu-latest))

## Progress log

## Claim by claude-code on WIN-LE744EUJCC3 (win-box-1) at 2026-11-16T21:05:04.159Z
- [x] Added GET /bonjour in src/server.js (French message + ISO timestamp) and a test; npm test passes (8/8).
- Note: no existing hello world endpoint existed; /bonjour is standalone.

## Claim by claude-code on WIN-LE744EUJCC3 (win-box-1) at 2026-11-22T04:44:32.318Z
- [ ] (the agent keeps this list of done / next up to date)

## PRAC-4 (README "built by feedramp.ai")
- [x] Appended "Built by feedramp.ai" to README.md. Note: progress.md header was left over from PRAC-3.

## Claim by claude-code on WIN-LE744EUJCC3 (vps1-claude-1) at 2026-11-29T15:59:37.198Z
- [ ] (the agent keeps this list of done / next up to date)

## PRAC-5 (Italian hello world at /bonjouno)
- [x] Added GET /bonjouno in src/server.js returning { message: "Ciao mondo!", timestamp: ISO-8601 }, mirroring /bonjour; added test. npm test passes (9/9).
- Decision: path kept exactly as specified ("/bonjouno"), even though it's not a real Italian word.
- Note: the spec/acceptance header at the top of this file is still from PRAC-3.

## Claim by claude-code on WIN-LE744EUJCC3 (vps1-claude-1) at 2026-11-29T16:16:41.024Z
- [x] Verified the existing /bonjouno implementation and test; npm test passes (9/9). No code changes needed; feature complete.

## Claim by claude-code on WIN-LE744EUJCC3 (vps1-claude-1) at 2026-11-29T15:58:34.388Z
- [ ] (the agent keeps this list of done / next up to date)

## PRAC-6 (Arabic hello world at /marhaba)
- [x] Added GET /marhaba in src/server.js returning { message: "مرحبا بالعالم!", timestamp: ISO-8601 }, mirroring /bonjour.
- [x] JSON responses now declare `charset=utf-8` so non-ASCII text decodes reliably in clients.
- [x] Added test in test/server.test.js; npm test passes (9/9).
- Note: this file's header/spec section is still the PRAC-3 one; PRAC-6 spec came from the task prompt.
