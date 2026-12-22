# Step 09 — Finish

<objective>
Push the branch and open a pull request that accurately summarizes what changed and why — this step only runs when explicitly requested.
</objective>

Only read this file if `-p` was set during Init.

1. Push the branch created during Init.
2. Write the PR description from what actually happened in steps 01 through 08 — what changed, why, which files — not a generic template. If `-x` ran, mention what was reviewed; if `-t` ran, mention what was tested. Use the project's conventional-commit style for the PR title.
3. Open the pull request against the project's default branch using the available git/PR tooling.
4. Output: the PR URL and a short summary. If `-s` was set, save to `09-finish.md`.
5. This is the last step. Report final completion to the user with a recap of what was built, what Validate confirmed, what Examine found (if `-x` ran), what was tested (if `-t` ran), and the PR link (if `-p` ran).
