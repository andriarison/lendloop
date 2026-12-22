# Step 04 — Validate

<objective>
Run a cheap, mandatory self-check confirming the implementation compiles, builds, and matches the plan — this is the minimum bar for "implemented," not a quality judgment.
</objective>

1. This step always runs, regardless of flags. It is not optional and not gated behind `-x` — that flag controls the more expensive adversarial review in step 05, which is a different concern from this one.
2. Run, in this order: linter, typecheck (`tsc --noEmit` or the project's equivalent), build. Paste the actual command output, not a paraphrase of it — "build passed" without the output is not verification.
3. Diff the implementation against the plan from step 02: is anything the plan called for missing? Is anything present that the plan didn't call for?
4. If any check fails, fix it and re-run before moving on. A failing check is never reported as "minor" and left as-is.
5. This step does NOT include hunting for subtle bugs, missing edge cases, or missing permission checks — that is step 05 (Examine), and only happens with `-x`. Validate answers "does it compile and match the plan," not "is it good code."
6. Output: pass/fail for each check listed above. If `-s` was set, save to `04-validate.md`.
7. If `-x` was not set, skip directly to step 07 (if `-t` was set) or report final completion. If `-x` was set, continue to `05-examine.md`.
