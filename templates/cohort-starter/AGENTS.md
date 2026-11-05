# Verity cohort starter — agent rules

## Commits

Use this message shape (enforced by `.githooks/commit-msg`):

```
type(scope): short summary

Why: Explain intent and tradeoffs in plain language.
Skills: Skill one, Skill two
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

Do not bypass hooks. Ensure `git config verity.token` is set and `VERITY_URL` points at the running Verity app before committing.

## Ingest

Successful commits are sent to `POST /api/commits` automatically. Non-2xx responses fail the post-commit hook — read stderr, fix payload or server, then amend or create a follow-up commit as appropriate.
