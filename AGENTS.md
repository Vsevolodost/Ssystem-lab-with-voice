# System Lab

- Start with `PRODUCT.md` and the user-facing entry point. The homepage is the Russian interview guide; progress lives at `index.html?view=progress`. Keep old `course.html?skill=…` links and browser-stored progress compatible.
- For a product change use `$ship-feature`. The current task and its acceptance criteria take priority over historical design notes. Do not silently change course scope, content ranking claims, or publishing permissions.
- One feature branch/worktree and one writer per file. Use the built-in `explorer` for read-only discovery and `worker` for implementation when separate agents help. Request `qa_review` for user-facing changes, data/progress changes, or releases.
- Run `npm run check` (or `node scripts/check.mjs`). With Playwright installed, use `npm run check:browser` for UI/navigation changes. Verify the actual user path on desktop and a phone-size viewport. Say which checks did not run.
- Before work, establish the base commit and leave unrelated diffs alone. No force pushes, production deployment, or merge to `main` without explicit authorization. A green check or a commit does not prove a live deployment.
