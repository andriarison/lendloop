# Step 00 — Init

<objective>
Parse the flags passed to /apex, resolve the run configuration, create the output folder if save mode is on, and put the repo into a clean starting state — before any context-gathering begins.
</objective>

1. Parse the flag string character by character. Flags may arrive combined (`-axv`) or separate (`-a -x -v`) — treat both forms identically. Recognized letters: `s` (save), `a` (auto), `x` (examine), `t` (test), `p` (pull request), `v` (verbose). Ignore and flag back to the user any unrecognized letter rather than silently dropping it.
2. State the resolved configuration back to the user in one line before continuing — for example: "Running with: auto, examine, verbose — tests and PR off." This single line is the only output from this sub-task; don't expand on it.
3. Derive a kebab-case task slug from the user's stated goal (e.g. "add org-level Stripe billing" -> `org-stripe-billing`). This slug is reused for the git branch name and, if `-s` is set, the output folder name. Keep it short — three to five words.
4. Confirm the repository is a git working tree in a reasonably clean state. If there are unrelated uncommitted changes already present, warn the user before proceeding rather than letting them get mixed into this task's diff.
5. Create the branch: `feat/<slug>` for new functionality, `fix/<slug>` for bug fixes. Skip this if the user is already on a dedicated branch for this exact task.
6. If `-s` is set, create `.claude/output/apex/<slug>/` now, before moving on.
7. Output for this step: the resolved flag configuration, the branch name, and the task slug. Nothing about the feature itself yet — that begins in Analyze.

Do not read `01-analyze.md` until all of the above is done.
