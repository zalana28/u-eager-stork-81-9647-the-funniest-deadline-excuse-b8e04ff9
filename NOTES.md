# NOTES — The Funniest Deadline Excuse entry (u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

## Kit used
- Downloaded 2026-11-30 from https://make.fun/c/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/kit
- Kit dir name matches competition id:
  `stork-excuse-kit/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-kit`
- bundle_sha256 5c0d48b33caef4cfdd437992eae8d46a291a6e2582e9528456c540f328d7ab56
- harness_version: harness@f8a952cf7819741b86cf9e7123978a1e70ff8f2f47ad72be1fb88d6693aa46d6 node v26.13.1
- Gate: /output/entry.txt UTF-8 text, 1–120 characters, not only whitespace.
- Deadline: 2026-12-01T13:00:00Z (1 Dec 2026 20:00 WIB). Prize: $2, 1st place.
- Output contract: program writes one text to /output/entry.txt (OUTPUT_DIR env override).

## Init
- `makefun init --wallet 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg` ran
  cleanly (no flag on this run): anchor
  `698d25d0b8e98b7cdbfd83fa6afb709c33a75543`, drand round 34415898.
- (Note: the sibling bounty-1 init exec result was flagged by a system
  execution-risk check; see that entry's NOTES.md. No flag hit this entry.
  A later plain `ls -a` of both entry dirs (call id
  `call_01a22cfdbf4870ecb6df1bd881a55ee9`) was also flagged by the same
  check; not retried, no git commands run in either dir after the inits.)

## Entry text
106 characters, 1 line, 106 bytes (pure ASCII):

The deadline passed while my toddler renamed the file 'poop_final_FINAL2' and I was too scared to open it.

Written fresh in this session. Rejected drafts: a 120-char version at the
exact cap (zero safety margin) and a version that never named the deadline
(judge criterion 1 requires the line to read as a deadline excuse on its
own). Final line names the deadline, has a concrete human detail (toddler +
renamed file), and sounds spoken aloud.

## Verification
- `node main.ts` run twice (Node v24.22.1), OUTPUT_DIR=/tmp/stork-run1 and
  /tmp/stork-run2. Both outputs byte-identical:
  sha256 4f934b3154a4617860622e7df55c6bcc103cd6a38b9d0fde88c7f9ca1cd95152
- Character count verified by code (JS .length and Python len): 106.
  Single line verified by code (no newline). Gate: 1–120 characters — PASS.
- main.ts written fresh in this session; two edit passes (initial write,
  then line revision + deadline-mention self-check). README.md written to
  match the final line.
- LICENSE first line: `SPDX-License-Identifier: MIT` (created by init).
- .makefun/owner.json = {"wallet":"9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg"}.
- Repo name for parent: zalana28/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.
- NOT done (parent's steps): no GitHub repo created, nothing pushed, no
  bundle/check/submit. .makefun/freshness.json stays local only.
