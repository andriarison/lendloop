# Step 08 — Run Tests

<objective>
Run the full test suite and loop on failures until everything is green, or until a failure is confirmed to be a legitimate pre-existing issue unrelated to this change.
</objective>

Only read this file if `-t` was set during Init.

1. Run the complete test suite, not only the new tests from step 07 — a change can break something elsewhere that looked unrelated at the time.
2. Paste the actual test runner output, including failures verbatim. "Most tests pass" is not an acceptable substitute for the real output.
3. If a test fails, fix whichever is actually wrong — the implementation or the test — and re-run. Repeat until green.
4. If a failure looks pre-existing and unrelated to this task, confirm by checking whether it also fails on the base branch before this change. If confirmed, report it to the user explicitly rather than silently leaving it red or attempting an out-of-scope fix.
5. Output: the final test run result — green, or the specific unrelated failure called out with the confirmation that it predates this change. If `-s` was set, save to `08-run-tests.md`.

Continue to step 09 (if `-p`) or report final completion once this is done.
