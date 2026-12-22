# Step 02 — Plan

<objective>
Produce a plan precise enough that Execute requires zero judgment calls, then stop and obtain the user's explicit go-ahead before any code is written — unless told in advance to skip the wait.
</objective>

1. For every file listed in Analyze: state whether it is created, modified, or deleted, and exactly what changes — the actual function signature, schema field, component prop, or route. "Update the billing logic" is not a plan step; name the function and the actual change being made to it.
2. Order the steps by dependency: schema changes before the mutations that use them, mutations before the UI that calls them, backend wiring before frontend consumption.
3. Call out explicitly anything that deviates from the conventions found during Analyze, and justify the deviation in one sentence. Silent deviation is not acceptable even if the result works.
4. Do not write actual code in this step. A code snippet appearing here is a sign of skipping ahead — describe the change instead of drafting it.
5. Output: a numbered, file-by-file step list. If `-s` was set, save the full plan to `02-plan.md` in the task's output folder.
6. **Mandatory stop.** Once the plan is written, present it to the user and ask explicitly: "Proceed with implementation?" Do not continue to `03-execute.md` without an explicit yes from the user — UNLESS `-a` was set during Init, in which case proceed directly without waiting. This is the only behavior `-a` changes; every other instruction in this step still applies in full regardless of flags.

Do not read `03-execute.md` until the plan has been approved (explicitly, or implicitly via `-a`).
