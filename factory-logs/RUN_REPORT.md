# Proofline run report

**Verdict: PARTIAL** · tasks 5/8 · change requests 0/0 applied · human interventions: 6 · wall time 32m 28s

## Tests
- Baseline: 12 passed, 0 failed, 0 errors (`set -a; . backend/.env; set +a; CI=1 npx vitest run`)
- Final: 23 passed, 0 failed, 0 errors
- New failures vs baseline: 0

## Requirements → tasks → commits
| Req | Task | Status | Commit | Tests |
|---|---|---|---|---|
| R7,R8,R9,R10 | T01 Create ReadingList model and migration | passed | 738018d9 | backend/tests/readingListModel.test.js |
| R7,R8 | T02 Add save/remove article routes | blocked |  | backend/tests/articlesSaveRoutes.test.js |
| R7,R8,R10 | T03 Implement save/remove controller logic | passed | d6b332bd | backend/tests/articlesSaveController.test.js |
| R4,R5,R9 | T04 Add reading‑list API endpoint | blocked |  | backend/tests/readingListEndpoint.test.js |
| R7,R8 | T05 Create toggleSave service for frontend | passed | d69d3b28 | frontend/src/services/toggleSave.test.js |
| R1,R2,R3 | T06 Add Save for later button to article page | passed | 5e4244b8 | frontend/src/components/ArticleAuthorButtons/ArticleAuthorButtons.test.jsx |
| R4,R5,R6 | T07 Create Reading List page and route | blocked |  | frontend/src/routes/ReadingList.test.jsx |
| R6 | T08 Show reading‑list count in Navbar | passed | f2f601bd | frontend/src/components/Navbar/Navbar.test.jsx |

## Models and usage
231 calls (167 ok, 64 failed, 28 cached), 373694 prompt + 108987 completion tokens
- `event/qwen3-coder-next`: 5 ok, 0 failed, 13326 tokens, avg 25.0s
- `openrouter/moonshotai/kimi-k2.7-code`: 5 ok, 38 failed, 16236 tokens, avg 85.3s
- `openrouter/qwen/qwen3-coder`: 111 ok, 3 failed, 330524 tokens, avg 4.0s
- `openrouter/openai/gpt-oss-120b`: 35 ok, 8 failed, 120569 tokens, avg 1.5s
- `openrouter-think/moonshotai/kimi-k2.7-code`: 11 ok, 15 failed, 2026 tokens, avg 6.0s

## Self-corrections
- 3:03:52 PM T01 attempt 1: acceptance test red
- 3:03:54 PM T01 attempt 2: no edit blocks
- 3:03:56 PM T01 attempt 3: edits did not apply
- 3:04:02 PM T02 attempt 1: gate: syntax/guard
- 3:04:05 PM T02 attempt 2: acceptance test red
- 3:04:42 PM T02 attempt 3: acceptance test red
- 3:05:23 PM T03 attempt 1: acceptance test red
- 3:06:25 PM T03 attempt 2: acceptance test red
- 3:06:54 PM T03 attempt 3: acceptance test red
- 3:09:00 PM T04 attempt 1: gate: syntax/guard
- 3:09:15 PM T04 attempt 2: acceptance test red
- 3:09:26 PM T04 attempt 3: acceptance test red
- 3:10:42 PM T06 attempt 1: gate: syntax/guard
- 3:11:11 PM T06 attempt 2: acceptance test red
- 3:13:01 PM T07 attempt 1: gate: syntax/guard
- 3:13:11 PM T07 attempt 2: acceptance test red
- 3:13:25 PM T07 attempt 3: acceptance test red
- 3:13:43 PM T01 attempt 1: gate: syntax/guard
- 3:13:45 PM T01 attempt 2: acceptance test red
- 3:13:49 PM T01 attempt 3: acceptance test red
- 3:13:52 PM T02 attempt 1: acceptance test red
- 3:13:55 PM T02 attempt 2: acceptance test red
- 3:14:35 PM T02 attempt 3: acceptance test red
- 3:16:44 PM T01 attempt 1: acceptance test red
- 3:16:51 PM T01 attempt 2: acceptance test red
- 3:16:57 PM T01 attempt 3: acceptance test red
- 3:17:18 PM T02 attempt 1: acceptance test red
- 3:17:33 PM T02 attempt 2: acceptance test red
- 3:17:45 PM T02 attempt 3: acceptance test red
- 3:18:13 PM T03 attempt 1: acceptance test red

## Blocked tasks and assumptions
- T02 Add save/remove article routes: failed after 3 attempts; last error: PREVIOUS ATTEMPT FAILED: the test still fails:

[1m[46m RUN [49m[22m [36mv4.0.18 [39m[90m/Users/aj/workspace/rehearsal-conduit[39m

 [31m❯[39m backend/tests/articlesSaveRoutes.test.js [2m([22m[2m1 test[22m[2m | [22m[31m1 failed[39m[2m)[22m[32
- T04 Add reading‑list API endpoint: failed after 3 attempts; last error: PREVIOUS ATTEMPT FAILED: the test still fails:

[1m[46m RUN [49m[22m [36mv4.0.18 [39m[90m/Users/aj/workspace/rehearsal-conduit[39m

 [31m❯[39m backend/tests/readingListEndpoint.test.js [2m([22m[2m0 test[22m[2m)[22m

[31m⎯⎯⎯⎯⎯⎯[39m[1m[41m Faile
- T07 Create Reading List page and route: acceptance test corrected once: The test expects the date format to match the raw ISO string, but the component formats the date using `toLocaleDateString()` which outputs "1/1/2023" instead of "2023-01-01".; failed after 3 attempts; last error: PREVIOUS ATTEMPT FAILED: the test still fails:

[1m[
- Assumption: Human answer to the open questions: ok
- Assumption: The reading list is per-user and isolated; users cannot see each other's saved articles.
- Assumption: The 'date saved' displayed on the reading list page is the timestamp when the article was saved (i.e., when the save operation succeeded).
- Assumption: The 'Save for later' / 'Saved' button state is updated immediately after a successful save/delete operation (no optimistic UI fallback needed).
- Assumption: The /reading-list page is only accessible to signed-in users; signed-out users are redirected to sign-in or shown 401.
- Assumption: The navigation bar update for 'Reading list (N)' reflects the current count of saved articles at the time of rendering (e.g., after login or after a save/delete).
- Assumption: The slug in /api/articles/:slug/save corresponds to the article's slug used in the existing codebase (e.g., Article.slug).
- Assumption: The existing favorites functionality (e.g., /api/articles/:slug/favorite) remains unchanged and independent of the reading list feature.

## Integrity
- Event chain: OK (277 events), head `5877acb6101ba0f67c052c7df3ab29c4521f56515c9105e77f74f27437855140`
- Start SHA `30a07dd317744a0f0ed403384edbd2d60deae89b` → final `d6b332bda9bd06ea5989518f0cd5692d19aaad4b` (tag `proofline/final`)
- Config hash `44f4dbab78665902c82e14a9bf17dd5e66457143f56e874946919d5bcc1292bc`; endpoint allowlist: 127.0.0.1, tokens.therixai.com
- Verify: `sh factory-logs/verify.sh`
