# Step 07 — Tests

<objective>
Write or update tests that would actually catch a regression in the code just implemented — not tests that exist only to pad a coverage number.
</objective>

Only read this file if `-t` was set during Init.

1. Identify what is actually risky in the changes from Execute: permission checks, billing math, data mutations, anything with a real side effect. Prioritize tests there over trivial getters or UI snapshots that would never realistically fail.
2. Never delete or weaken an existing test to make the suite pass. If an existing test is now wrong because behavior intentionally changed, say so explicitly to the user and update it deliberately — silently dropping or loosening a test is treated as a failure of this step, not a shortcut to a green build.
3. Match the project's existing test conventions — file location, naming pattern, test runner, assertion style — rather than introducing a new pattern just for this feature.
4. Output: the list of test files created or modified, each with a one-line description of what it actually verifies. If `-s` was set, save to `07-tests.md`.

Continue to `08-run-tests.md` once this is done.
