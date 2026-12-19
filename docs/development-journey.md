# Development journey: Library Mayhem API

Student: Angelo A. Lapizar · Section: 3-2

One entry per milestone, newest at the bottom. Milestones I did not reach say "Not done", so this file shows exactly where the work stands.

## Before the kit (Oct 16 to Dec 14, 2026)
- Built the Week 10 and Week 11 base: migrations for games, seats, results and users, a demo seeder with one finished game, and the routes for /health, /game-info and /results.
- Did the question-set CRUD on the branch feature/question-sets (commit 62fc96d, Dec 14). It is not merged into main yet.

## M1 · Accounts, passwords and tokens
- Not done. The kit's password and token helpers are installed, but register, login and roles are not built.

## M2 · The question bank
- Not done.

## M3 · Gameplay
- Not done.

## M4 · Automated tests and server preparation
- Partly done. The CORS allowlist and helmet are in src/app.js (commit e9f67d8).
- Seven tests pass, and all seven are the kit's example tests. I have not written my own yet, so the goal of 15 tests is not met.

## M5 · API documentation and deployment
- Not done. The API is not deployed to Render.

## M6 · The SE1 portfolio and the release
- Not done.

## M7 · The Test Report
- The Test Report was submitted earlier. It documents commit 2dbf0e1 and does not cover the fixes made after it.

## Setup and fixes (branch feature/auth)
- Dates worked: Dec 17 to Dec 19, 2026
- Goal: get the check and all seven tests running from my phone, and make /results answer in the contract format.
- What I built: rankPlayers and listFinishedGames in src/services/results.service.js, a fixed join in src/repositories/results.repository.js, the CORS allowlist and helmet in src/app.js, and the official check workflow.
- Evidence: pull request 1 at https://github.com/MDNTTS2006/Library-Mayhem-/pull/1 · commits 8f81580, 4e84bcd, 845ea1e, e9f67d8, 09c550b
- Problem: Jest 30 failed on Termux. Fix: I installed Jest 29 and set the test script (commit d6a54df).
- Problem: Android killed a PostgreSQL process (signal 9), so the API tests timed out. Fix: I killed the stuck server, started it again and ran Jest with --runInBand.
- Problem: /results failed with "operator does not exist: character varying = integer". The query joined users.user_id, which is text, to seats.user_id, which is a number. Fix: I joined on users.id instead (commit 845ea1e).
- Problem: my check.yml was still the old Week 10 file, not the kit's version. An earlier text in this file said the kit files were copied in unchanged, which was not true for check.yml. Fix: I replaced it with the official copy and checked that its fingerprint matched the kit (commit 09c550b).
- Decision: equal scores share a rank and the next rank skips (1, 2, 2, 4), and a player who did not complete the game has no rank. The results table has only game_id and score, so every player in a game gets the same score. I accepted that limit for now.
- Changes to my design set: none made yet. Known gap: the results table has no player column.
- What I would explain to a classmate: rankPlayers is a pure function, so it can be tested with no database.
- AI tools: I used Claude to guide the Termux commands and to draft the code listed above. I ran every command and read every result.
