# FACTORY.md

This change was built by **Proofline**, an automated software factory, with no human-written code. Verdict **FAIL**: 0/8 tasks done, 0 new stories applied, 0 human interventions, wall time 23m 40s.

## How the factory works

A deterministic state machine owns the control flow; language models only fill checked slots.

1. **Baseline**: install dependencies and run the existing test suite, twice if needed to spot flaky tests. Those results are the bar nothing may fall below.
2. **Spec**: the problem statement becomes numbered requirements with acceptance criteria (schema-checked JSON).
3. **Plan**: requirements become small tasks, each tied to files and to one requirement.
4. **Build**, per task, test first: the model writes an acceptance test, which must FAIL on the old code; then the model edits the code until that test passes. Every edit goes through gates (below). A task gets up to three attempts with the failing output fed back.
5. **New stories**: the factory watches the repository's GitHub issues during the run. A new issue is diffed against the current requirements (added / modified / removed), affected tasks are marked stale, and new tasks are planned.
6. **Checkpoints**: after verified tasks the full suite runs; green means tag + push, red means roll back to the last green commit.
7. **Final gate**: full suite against the baseline, one repair round, otherwise roll back to the last green checkpoint. A separate watchdog process enforces the deadline and restarts a hung run.

## How it tested its own work

- The agent that writes the code is not the one that judges it: every change is accepted only by gates the model cannot talk its way past:
  syntax check, an anti-cheat guard (no deleted/skipped tests, no edits to the acceptance test while implementing), the task's acceptance test, and the full suite compared with the baseline (no new failures).
- A test that passes on the old code is rejected as not testing anything. A test the model rewrites must still fail on the old code.
- Baseline: 12 passed, 0 failed (`npm test --silent`).
- Final: 12 passed, 0 failed; new failures vs baseline: 0.

## Decisions it made, and why

- It asked a person to confirm its assumptions: no answer came, so it kept them on purpose.
- Assumption (the brief did not say): The 51st article is rejected with a 403 Forbidden status to prevent silent failures and clearly communicate the limit.
- Assumption (the brief did not say): The 'date saved' is stored as a timestamp (e.g., createdAt) on the reading list entry.
- Assumption (the brief did not say): The reading list is per-user and isolated; users cannot see others' saved articles.
- Assumption (the brief did not say): The 'Save for later' button is only visible to authenticated users (i.e., after successful sign-in).
- Assumption (the brief did not say): Existing functionality (e.g., favorites, comments, profiles) remains unchanged and unaffected by reading list features.
- Assumption (the brief did not say): The article slug uniquely identifies the article for save/delete operations.
- Assumption (the brief did not say): The reading list does not affect article availability or visibility elsewhere (e.g., feed, search).

## Where it got stuck, and what the human did

- T01 Create reading list model and migration: blocked. failed after 3 attempts; last error: PREVIOUS ATTEMPT FAILED: the test still fails:

[1m[46m RUN [49m[22m [36mv4.0.18 [39m[90m/Users/aj/workspace/rehearsal-conduit[39m

 [31m❯[39m backend/models/index.test.js [2m([22m[2m0 test[22m[2m)[22m

[31m⎯⎯⎯⎯⎯⎯[39m[1m[41m Failed Suites 1 [
- T02 Add reading list API endpoints: blocked. run deadline reached
- Automatic restarts by the supervisor: 0.
- Human interventions: 0 (each one is logged as an event in `factory-logs/events.jsonl`).

## Cost

11 model calls, 22755 input + 9165 output tokens:
- `event/qwen3-coder-next`: 11 ok, 0 failed, 31920 tokens

## Trail

`factory-logs/` holds everything: `RUN_REPORT.md`/`.html`, the hash-chained `events.jsonl`, `llm_calls.jsonl`, every prompt and reply under `transcripts/`, and the spec/requirement history under `spec/`. `sh factory-logs/verify.sh` re-checks the event chain and re-runs the tests.
