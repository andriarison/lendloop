# Step 06 — Resolve

<objective>
Fix every blocking and worth-fixing finding from Examine, and prove each fix actually resolves what it claims to — this step only runs when Examine produced findings.
</objective>

Only read this file if step 05 produced at least one blocking or worth-fixing finding.

1. Work through the findings from step 05 in order of severity, blocking first.
2. For each fix, re-run the specific check that would catch a regression of that particular issue — not necessarily the entire Validate suite, just the relevant one — before moving to the next finding.
3. Do not mark a finding resolved because the fix "looks right." Show the evidence: the previously-failing case now passing, the previously-missing check now present in the diff.
4. If closer inspection reveals a finding was a false positive, say so explicitly and explain why, rather than making an unnecessary change just to appear responsive.
5. Output: each finding paired with either its resolution or its dismissal (with reasoning). If `-s` was set, save to `06-resolve.md`.

Once every blocking and worth-fixing finding is closed, continue to step 07 (if `-t`) or report final completion.
