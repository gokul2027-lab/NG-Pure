# NG Pure working instructions

Read README.md before editing. It is the project handoff and progress log.

- After every batch of file or Git changes, update README.md with the date, changed files, decisions, checks, sync status and remaining work. Include the update in the same commit as the change. A log update does not require another log entry.
- Prefer Git CLI. The owner approved the GitHub connector for the initial asset sync. Avoid GitHub browser uploads. Preserve unrelated edits and remote history. Check origin/main before pushing. Report the verified remote commit or the specific blocker. Never assume a local commit reached GitHub.
- In the original workspace compare work/ng-pure-github and work/ng-pure before editing. Sync changed theme files and README.md, test the localhost preview, and refresh the installable ZIP. Keep .git, AGENTS.md and workspace tools out of the ZIP.
- In an independent clone use the repository root and a WordPress staging site. Do not assume the original preview tools are available.
- Preserve the approved artwork and interactions. Distinguish demo behaviour from tested WooCommerce functionality. Do not deploy to production without a request.
