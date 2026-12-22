---
name: apex
description: Orchestrates a complete feature-delivery workflow (Init -> Analyze -> Plan -> Execute -> Validate -> [Examine] -> [Resolve] -> [Tests] -> [Run Tests] -> [Finish]) for any task in this codebase, from a vague goal to a tested, working implementation, optionally ending in a pull request. Use this skill whenever the user asks to build, add, or implement a feature, fix a bug end-to-end, says "/apex", "build this properly", "do it the right way", or describes a task that touches multiple files/layers (frontend + backend + auth, etc.). Do NOT use for trivial one-line changes, typo fixes, or pure Q&A.
---

# APEX

A 10-step workflow that keeps an AI coding agent honest on multi-file features: real analysis before planning, real planning before code, real verification before calling anything "done."

## Why this exists

Long single-shot prompts decay over a long context window: a model gives outsized weight to the start and end of its context, and loses grip on instructions buried in the middle. A single giant prompt that tries to specify analysis, planning, implementation, review, and testing all at once gets followed loosely past the first few hundred lines — the instructions near the end (like "don't forget tests," "don't skip permission checks") are exactly the ones that get dropped.

APEX fixes this with **progressive discovery**: each step lives in its own reference file under `references/`, loaded only when that step actually starts. While doing Analyze, the instructions for Tests aren't sitting in context competing for attention — there's nothing to lose track of yet. Each reference file opens with an `<objective>` tag stating its one job, followed by concrete, numbered instructions — never generic filler.

## Flags

Flags are Unix-style and combinable: `/apex -axv <goal>` parses identically to `/apex -a -x -v <goal>`.

| Flag | Name | Effect | Default |
|------|------|--------|---------|
| `-s` | Save | Write every completed step's output to `.claude/output/apex/<task-slug>/0X-<step>.md` | off |
| `-a` | Auto | Skip the mandatory pause after Plan (step 02) — proceed straight to Execute without waiting for the user | off (pause happens) |
| `-x` | eXamine | Enable step 05 (adversarial code review) and, conditionally, step 06 (Resolve), if 05 finds something | off |
| `-t` | Test | Enable steps 07 (write tests) and 08 (run tests until green) | off |
| `-p` | Pull request | Enable step 09 (push branch + open PR) | off |
| `-v` | Verbose | Paste each step's full output into the chat instead of a short summary | off |

`-a` is the **only** flag that changes the Plan confirmation behavior. Every other rule of every other step applies in full regardless of which flags are set — flags only ever turn whole steps on or off, they never weaken what a step requires once it runs.

## How to run this skill

1. Read `references/00-init.md`. Do exactly what it says, then stop reading further reference files.
2. Once step 00 is complete, read `references/01-analyze.md`. Do exactly what it says.
3. Continue this pattern through step 09 — **read each reference file only when you reach it.** Never load more than one step file into context at a time; that defeats the entire point of progressive discovery.
4. After step 02 (Plan): stop and wait for explicit user confirmation before continuing to step 03 — unless `-a` was passed during step 00, in which case proceed immediately.
5. After step 04 (Validate): skip directly to step 07 (if `-t`) or finish, unless `-x` was passed — then continue to step 05.
6. After step 05 (Examine): skip step 06 unless it actually found findings to resolve.
7. Skip steps 07 and 08 entirely unless `-t` was passed.
8. Skip step 09 entirely unless `-p` was passed.
9. If `-s` was passed, save each step's output as described in that step's reference file.
10. If `-v` was passed, paste full step output into the chat at every step; otherwise, give a short summary (a few lines) and keep full detail only in the saved file (if `-s`) or your own working context.

## Task slug

Derive a short kebab-case slug from the user's goal in step 00 (e.g. "add org-level Stripe billing" -> `org-stripe-billing`). Reuse it for the git branch name and, if `-s`, the output folder name.

## Steps at a glance

| # | Step | Purpose | Runs by default? | Stops for confirmation? |
|---|------|---------|-------------------|--------------------------|
| 00 | Init | Parse flags, create output folder, initialize state | yes | no |
| 01 | Analyze | Pure context gathering — what exists, not what to do | yes | no |
| 02 | Plan | File-by-file implementation strategy | yes | **yes, unless `-a`** |
| 03 | Execute | Todo-driven implementation | yes | no |
| 04 | Validate | Self-check: lint, typecheck, build, plan-conformance | yes | no |
| 05 | Examine | Adversarial code review | only `-x` | no |
| 06 | Resolve | Fix findings from Examine | only if 05 found something | no |
| 07 | Tests | Test analysis and creation | only `-t` | no |
| 08 | Run Tests | Test runner loop until green | only `-t` | no |
| 09 | Finish | Push branch, open pull request | only `-p` | no |

Full instructions for each step live in `references/0X-stepname.md`. Don't duplicate or paraphrase them here — read them just-in-time as described above.
