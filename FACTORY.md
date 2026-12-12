# FACTORY.md

This change was built by **Proofline**, an automated software factory, with no human-written code. Verdict **PARTIAL**: 5/8 tasks done, 0 new stories applied, 6 human interventions, wall time 32m 28s.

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
- Baseline: 12 passed, 0 failed (`set -a; . backend/.env; set +a; CI=1 npx vitest run`).
- Final: 23 passed, 0 failed; new failures vs baseline: 0.
- Browser: started the app and clicked through 1 page(s) at http://localhost:3000/ in headless Chromium, with screenshots in `factory-logs/browser/`: no console errors, crashes or failed requests.

## Decisions it made, and why

- It asked a person to confirm its assumptions: the answer was "ok".
- Assumption (the brief did not say): Human answer to the open questions: ok
- Assumption (the brief did not say): The reading list is per-user and isolated; users cannot see each other's saved articles.
- Assumption (the brief did not say): The 'date saved' displayed on the reading list page is the timestamp when the article was saved (i.e., when the save operation succeeded).
- Assumption (the brief did not say): The 'Save for later' / 'Saved' button state is updated immediately after a successful save/delete operation (no optimistic UI fallback needed).
- Assumption (the brief did not say): The /reading-list page is only accessible to signed-in users; signed-out users are redirected to sign-in or shown 401.
- Assumption (the brief did not say): The navigation bar update for 'Reading list (N)' reflects the current count of saved articles at the time of rendering (e.g., after login or after a save/delete).
- Assumption (the brief did not say): The slug in /api/articles/:slug/save corresponds to the article's slug used in the existing codebase (e.g., Article.slug).
- Assumption (the brief did not say): The existing favorites functionality (e.g., /api/articles/:slug/favorite) remains unchanged and independent of the reading list feature.

## Where it got stuck, and what the human did

- T02 Add save/remove article routes: blocked. failed after 3 attempts; last error: PREVIOUS ATTEMPT FAILED: the test still fails:

[1m[46m RUN [49m[22m [36mv4.0.18 [39m[90m/Users/aj/workspace/rehearsal-conduit[39m

 [31m❯[39m backend/tests/articlesSaveRoutes.test.js [2m([22m[2m1 test[22m[2m | [22m[31m1 failed[39m[2m)[22m[32
- T04 Add reading‑list API endpoint: blocked. failed after 3 attempts; last error: PREVIOUS ATTEMPT FAILED: the test still fails:

[1m[46m RUN [49m[22m [36mv4.0.18 [39m[90m/Users/aj/workspace/rehearsal-conduit[39m

 [31m❯[39m backend/tests/readingListEndpoint.test.js [2m([22m[2m0 test[22m[2m)[22m

[31m⎯⎯⎯⎯⎯⎯[39m[1m[41m Faile
- T07 Create Reading List page and route: blocked. acceptance test corrected once: The test expects the date format to match the raw ISO string, but the component formats the date using `toLocaleDateString()` which outputs "1/1/2023" instead of "2023-01-01".; failed after 3 attempts; last error: PREVIOUS ATTEMPT FAILED: the test still fails:

[1m[
- Automatic restarts by the supervisor: 0.
- Human interventions: 6 (each one is logged as an event in `factory-logs/events.jsonl`).

## Cost

231 model calls, 373694 input + 108987 output tokens:
- `event/qwen3-coder-next`: 5 ok, 0 failed, 13326 tokens
- `openrouter/moonshotai/kimi-k2.7-code`: 5 ok, 38 failed, 16236 tokens
- `openrouter/qwen/qwen3-coder`: 111 ok, 3 failed, 330524 tokens
- `openrouter/openai/gpt-oss-120b`: 35 ok, 8 failed, 120569 tokens
- `openrouter-think/moonshotai/kimi-k2.7-code`: 11 ok, 15 failed, 2026 tokens

## Trail

`factory-logs/` holds everything: `RUN_REPORT.md`/`.html`, the hash-chained `events.jsonl`, `llm_calls.jsonl`, every prompt and reply under `transcripts/`, and the spec/requirement history under `spec/`. `sh factory-logs/verify.sh` re-checks the event chain and re-runs the tests.
