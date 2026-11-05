# Verity cohort starter

Minimal repo layout for a cohort project. Git hooks validate commit messages and send each commit to Verity.

## Environment

```bash
export VERITY_URL=http://localhost:3000
```

Use your deployed Verity base URL in production.

## One-time setup

1. **Start Verity** (platform repo root): Postgres + `npm run dev` — see [`../../docs/phase1-api.md`](../../docs/phase1-api.md).

2. **Join the cohort** and save the API token (shown once):

   ```bash
   curl -s -X POST "$VERITY_URL/api/enrollments/join" \
     -H "Content-Type: application/json" \
     -H "X-Student-Id: user-student-1" \
     -d "{\"cohortId\":\"cohort-demo\"}"
   ```

   Copy the `token` value (`verity_...`).

3. **Initialize this project** (from this folder):

   ```bash
   git init
   git config core.hooksPath .githooks
   git config verity.token "PASTE_YOUR_TOKEN_HERE"
   ```

   On Unix, mark hooks executable if needed:

   ```bash
   chmod +x .githooks/commit-msg .githooks/post-commit
   ```

4. **First commit** (message must match hook rules):

   ```bash
   git add .
   git commit -m "feat(starter): initialize cohort project" -m "" -m "Why: Set up the Verity starter layout and hooks for daily progress tracking." -m "Skills: Git, TypeScript"
   ```

   If the post-commit hook succeeds, Verity returns `201` and stores the commit (check platform logs or DB).

## Commit message format

```
type(scope): short summary

Why: Why you made this change.
Skills: Comma-separated skills
```

- **type**: `feat` | `fix` | `docs` | `style` | `refactor` | `test` | `chore`
- Line 2 must be blank (`Why:` starts on line 3).

See `AGENTS.md` and `.cursor/rules/verity-commits.mdc` for agents.

## Full local test path

| Step | Action |
|------|--------|
| 1 | Platform: `cp .env.local.example .env.local`, `docker compose up -d`, `npm run db:migrate`, `npm run dev` |
| 2 | Join: curl `POST /api/enrollments/join` with `X-Student-Id` → save `token` |
| 3 | Starter: `cd templates/cohort-starter`, `git init`, `git config core.hooksPath .githooks`, `git config verity.token <token>` |
| 4 | `export VERITY_URL=http://localhost:3000` |
| 5 | `git add .` and commit with valid `type(scope):` + `Why:` + `Skills:` |
| 6 | Expect hook to POST `/api/commits` → **201**; repeat same `sha` only if you reset repo (otherwise new commits get new shas) |
| 7 | Optional: duplicate ingest test from [`../../docs/phase1-api.md`](../../docs/phase1-api.md) (409 on same sha) |

## Troubleshooting

- **commit-msg rejected** — fix format; see examples above.
- **post-commit: token not set** — run `git config verity.token ...` in this repo.
- **post-commit HTTP 401** — token wrong or revoked; join with a new student id or ask admin (Phase 1 has no rotate yet).
- **post-commit HTTP 409** — sha already ingested globally (expected if re-posting the same commit).
- **curl not found** — install curl or use Git Bash on Windows.
