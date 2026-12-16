---
name: ship-feature
description: Implement and verify a feature or behavior change in System Lab through a reviewable diff and an actual user-path check. Use for feature work, UI changes, and nontrivial fixes; skip for read-only advice or release-only requests.
---

# Ship a System Lab change

Produce the smallest change that passes the agreed user path. Finish with evidence from the product entry point, not just a successful build. Keep production unchanged unless publication of this change is explicitly authorized.

## 1. Agree on the result

- Write a short brief: user goal, exact entry URL or starting state, expected visible result, one relevant edge or error case, and non-goals. Example: from the homepage, type `кафка`, find the Kafka question, and read its answer without switching pages; clearing the query restores the list.
- Infer reversible details from the request and repo. Ask only if a decision would materially change the experience, contract, affected data, or publishing scope. Do not start implementation when the user explicitly asked to see research or approve the design first.
- Read `AGENTS.md` and the relevant product decisions. Identify the actual HTML/script entry point, run a targeted baseline, and record HEAD, dirty files, and pre-existing failures. Preserve unrelated work. If the task is greenfield, specify the smallest end-to-end slice and its boundary before broader scaffolding.

## 2. Choose who writes

- Default to one writer on a task branch or worktree. The coordinating agent may be that writer; do not spawn an extra implementer for a straightforward fix.
- Parallelize only genuinely independent work. Prefer a read-only explorer or a separate acceptance-test author over two writers touching shared code. If two writers are worthwhile, give each an isolated worktree, the same base SHA, explicit nonoverlapping paths, and an agreed interface. The coordinator owns integration and shared files.
- Keep parallelism shallow: at most two helpers by default, no nested delegation. Respect the user's and client's delegation limits. Every handoff includes: intended behavior, base SHA, owned paths, acceptance cases, checks run, evidence, and unknowns.

## 3. Verify and review

- Run `node scripts/check.mjs` from the repository root; do not replace failing checks with easier ones just to get green. Exercise the requested path from the actual entry page. For UI work, check rendered output and the main action in a browser at desktop and mobile widths; check existing URLs, local progress, and keyboard access when affected. Report separately what was not testable.
- For a new flow, a cross-cutting change, or a regression-prone fix, use an independent read-only reviewer (`qa_review` if available). Pass the brief, base SHA, candidate diff and user-path commands. Ask for `PASS`, `BLOCKED`, or `INCOMPLETE`, with evidence for each finding. A writer must not claim independent review of their own change. If independent review is unavailable, state that explicitly.
- Fix acceptance failures or review blockers and rerun checks. Two repair rounds are the default budget. If the same meaningful blocker remains, stop expanding scope, show evidence, and ask for the smallest decision or permission that would unblock it. Do not treat a failed or skipped acceptance gate as a pass.

## 4. Hand off or release

- Hand off the local diff and a local preview if available. Draft a PR body with goal, affected behavior, test evidence, known limitations, and rollback point. Create a remote branch, PR, or shared preview only if the user authorized that exact destination/audience; a public repository makes a draft PR public too.
- Never treat a green check, draft PR, or approved brief as permission to merge to the production branch, publish, or change live data. The coordinator handles authorized release actions after checking branch, target, exact revision, current CI and rollback. Do not force-push, overwrite user edits, or widen privileges to bypass a blocker.
- Only if publication was authorized: verify the deployed entry point at the intended URL and confirm the new behavior or served revision. A push or successful build alone is not delivery. If deployment is still pending or verification fails, report that state; do not claim the live site is updated or retry an uncertain release blindly.

Return the outcome, evidence (commands and observed behavior), unverified risks, and the next required decision if blocked.
