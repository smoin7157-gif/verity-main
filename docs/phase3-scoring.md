# Phase 3 — AI commit scoring (v1)

## Overview

When a commit is ingested via `POST /api/commits`, Verity responds **201** immediately, then scores the commit **asynchronously** using Next.js `after()`.

Scoring uses the cohort **brief** and **skills** from `getSeed()` (by `cohort_id` on the commit). The model sees commit message + sanitized diff. Results are stored in Postgres; a **daily average** row is upserted per student, cohort, and **UTC calendar day** (based on commit `received_at`).

v1 does **not** include URL snapshots or daily check-in questions.

## Environment

Copy from `.env.local.example`:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Postgres (required for API) |
| `OPENAI_API_KEY` or `AI_API_KEY` | LLM provider key |
| `OPENAI_MODEL` / `AI_MODEL` | Default `gpt-4o-mini` |
| `OPENAI_BASE_URL` / `AI_BASE_URL` | Default `https://api.openai.com/v1` (OpenAI-compatible) |

If no API key is set, scoring is **skipped** (logged); commit ingestion still succeeds.

Run migrations after Phase 1:

```bash
npm run db:migrate
```

## Data model

- **`scores`** — one row per commit (`commit_id` unique): overall `score` 0–100, `payload` JSON (substance, relevance, quality, summary, skills_demonstrated, flags).
- **`daily_scores`** — one row per `(student_id, cohort_id, score_date UTC)`: rounded average of commit scores that day, `commit_count`.

Recomputed when a new commit score is inserted for that UTC day.

## Read APIs (demo auth)

Same as Phase 1 join: header **`X-Student-Id`** (seed student id).

### List my commits + scores

```bash
curl -s "http://localhost:3000/api/commits/mine?cohortId=cohort-demo" \
  -H "X-Student-Id: user-student-1"
```

Newest first. `score` is `null` until async scoring finishes (or if skipped).

### Daily averages

```bash
curl -s "http://localhost:3000/api/scores/daily?cohortId=cohort-demo&last=14" \
  -H "X-Student-Id: user-student-1"
```

`last` defaults to 14 days (max 90).

## Manual test flow

1. Platform: Postgres + `npm run dev`, set `OPENAI_API_KEY` in `.env.local`.
2. Join + post a commit (see `docs/phase1-api.md` or cohort starter hooks).
3. Wait a few seconds for `after()` scoring.
4. `GET /api/commits/mine` — expect `score` object with payload.
5. `GET /api/scores/daily` — expect a row for today’s UTC date if scoring succeeded.

Check server logs for `verity scoring: skipped` (no key) or LLM errors.

## Idempotency

If a score row already exists for `commit_id`, scoring is not run again.
