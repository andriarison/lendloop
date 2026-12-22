# Step 05 — Examine

<objective>
Subject the implementation to adversarial review, actively hunting for what could be wrong — this step exists to find problems, not to confirm the code is fine.
</objective>

Only read this file if `-x` was set during Init.

1. Review the changed files specifically looking for: leftover TODOs or debug code, missing error handling, missing permission/RBAC checks on new backend mutations, race conditions on concurrent writes, and edge cases (empty states, null/undefined paths, boundary values) that the plan did not explicitly cover.
2. Treat this as reviewing a stranger's pull request, not your own work — the goal is to find problems, not to justify the implementation after the fact. If a genuinely adversarial pass turns up nothing, say so plainly rather than manufacturing a list of trivial nitpicks to look thorough.
3. Cross-check the implementation against the plan from step 02 a second time, independently of the conformance check already done in Validate — does this actually deliver what the plan promised, beyond merely running without errors?
4. Output: a list of findings, each tagged with severity — blocking, worth fixing, or nitpick — and the specific file and location. If `-s` was set, save to `05-examine.md`.
5. If there are no blocking or worth-fixing findings, skip `06-resolve.md` and continue to step 07 (if `-t`) or report final completion. If findings exist at either of those severities, continue to `06-resolve.md`.
