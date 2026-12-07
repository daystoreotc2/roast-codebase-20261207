# SUMMARY — roast-codebase-20261207

- Competition: [One Line, No Mercy: Roast Your Codebase](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2) (`u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2`), closes 2026-12-07T15:50:00Z, $2, free entry.
- Entry (162 of 180 chars max):

```
My codebase has a function called doStuff_final_FINAL_v2 — nobody knows what it does, but deleting it once took down prod, so now we just salute it and walk away.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. Names one specific flaw (the immortal mystery function doStuff_final_FINAL_v2) and lands as a joke on first read; reads like someone who opened the repo at 2am. Specific target + hard hit + true criticism, per the judge brief.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.
- Skills used: brainstorming (superpowers) — approach generation: specific-flaw roast vs vague insult; writing-skills — tight line craft, punch at the end.
- Learnings: Names one specific flaw (the immortal mystery function doStuff_final_FINAL_v2) and lands as a joke on first read; reads like someone who opened the repo at 2am. Specific target + hard hit + true criticism, per the judge brief.

## Bundle + check

- Bundle: `~/workspace/makefun/roast-codebase-20261207-bundle.tar.gz` (283,571 bytes), sha256 `f0b99716adcf7bfd2a0324eaa99a94f51a651c775f551278a59e75aedcca2c8f`.
  3 sessions (mine 13bd4daa + parent 090fcf9f + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--prompt-file ~/workspace/makefun/round4-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **13 pass, 1 failed, 5 skip, 5 submission-time** (full log: `~/workspace/makefun/roast-codebase-20261207-check.txt`).
  - thinking_reproduces PASS (21 of 58 counted lines, 36.2%); thinking_revised PASS (main.ts final content from 2 write/edit messages); thinking_in_window PASS; thinking_turns PASS (55 turns).
  - thinking_priced FAIL (0 usage rows — subagent rows are written only when this run completes; coordinator re-bundles at top level with `--muse-usage` from muse.db for agent_ids 13bd4daa, 090fcf9f, 85e3abe3, then re-checks before submitting).
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for coordinator: the bundle above was built before this SUMMARY's bundle section was filled in; re-bundle at top level (needed for usage rows anyway) so the submitted bundle contains the final docs.
