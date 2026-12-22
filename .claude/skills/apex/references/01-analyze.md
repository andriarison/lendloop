# Step 01 — Analyze

<objective>
Build complete situational awareness of the codebase relevant to the stated goal, without making a single decision yet about what to build or how to build it.
</objective>

1. This step is pure observation. If you catch yourself writing "so we should..." or "the best approach is...", that sentence belongs in Plan, not here — delete it and keep gathering context instead.
2. Search the codebase for anything related to the goal: existing similar features, naming conventions already in use, relevant backend tables/functions (Convex schema, queries, mutations), relevant auth or permission checks, relevant UI patterns already established elsewhere in the project.
3. If this repository has a stack-conventions skill available (for example `nextjs-system`, `tanstack-start-system`, `convex-schema`, `convex-rbac`), read the relevant one now. Don't treat this task as a blank slate when conventions for exactly this kind of work already exist in the project.
4. Produce three explicit lists, as plain bullets:
   - Files that will most likely need to change
   - Files that are relevant context but will not change
   - Open questions or genuine ambiguities that block planning — not generic "things to keep in mind," only things that would actually change the plan depending on the answer
5. If a blocking ambiguity exists (for example: "should this be organization-scoped or user-scoped?"), ask the user now. Carrying an unresolved guess forward into Plan compounds the error through every step that follows.
6. Output: the three lists above. No narrative padding, no restating the goal back to the user, no premature solutioning.
7. If `-s` was set, save this output to `01-analyze.md` in the task's output folder. If `-v` was set, paste it in full in the chat; otherwise a short summary (file counts plus the headline open questions, if any) is enough.

Do not read `02-plan.md` until all of the above is done.
