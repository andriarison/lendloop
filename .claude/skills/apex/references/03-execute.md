# Step 03 — Execute

<objective>
Implement the approved plan exactly, working through it as an explicit todo list, with zero scope creep beyond what was planned.
</objective>

1. Convert the plan from step 02 into an explicit todo list before writing any code. This gives both you and the user a way to track partial progress if the task is interrupted partway through.
2. Work through the todo list in order. Mark each item done as it is completed — don't batch everything silently and report completion only at the end.
3. Do not add functionality, refactors, or "while I'm here" fixes that weren't in the plan. If something else worth fixing is noticed along the way, record it in a separate "noticed but out of scope" note at the end of this step's output — do not act on it now.
4. If reality diverges from the plan in a way that matters — a file doesn't exist as expected, a dependency conflicts, an assumption from Analyze turns out wrong — stop and flag it to the user rather than silently improvising a different approach. Minor naming adjustments don't warrant a stop; structural divergences do.
5. Run the project's formatter and linter on changed files as you go, not only once at the very end.
6. Output: the completed todo list with every item checked off, plus the final list of files actually touched. If `-s` was set, save this output to `03-execute.md`.

Do not read `04-validate.md` until all planned items are implemented (or explicitly flagged as blocked).
