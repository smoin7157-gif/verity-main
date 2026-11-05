# Phase 1 API — enrollments & commits

Local Postgres (see repo `docker-compose.yml`):

```bash
cp .env.local.example .env.local
docker compose up -d
npm run db:migrate
npm run dev
```

## Join cohort (first time — token returned once)

```bash
curl -s -X POST http://localhost:3000/api/enrollments/join \
  -H "Content-Type: application/json" \
  -H "X-Student-Id: user-student-1" \
  -d "{\"cohortId\":\"cohort-demo\"}"
```

Save the `token` from the JSON response (format `verity_...`). It is **not** stored in plaintext in the database and is **not** returned again on repeat join.

## Join cohort (already enrolled)

```bash
curl -s -X POST http://localhost:3000/api/enrollments/join \
  -H "Content-Type: application/json" \
  -H "X-Student-Id: user-student-1" \
  -d "{\"cohortId\":\"cohort-demo\"}"
```

Returns `200` with enrollment metadata only (no token).

## Check enrollment (optional)

```bash
curl -s "http://localhost:3000/api/enrollments/me?cohortId=cohort-demo" \
  -H "X-Student-Id: user-student-1"
```

## Post a commit (201)

```bash
curl -s -X POST http://localhost:3000/api/commits \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"sha\":\"abc1234567890\",\"message\":\"feat: demo commit\",\"files\":[\"src/app/page.tsx\"],\"diff\":\"diff --git a/src/app/page.tsx b/src/app/page.tsx\\n--- a/src/app/page.tsx\\n+++ b/src/app/page.tsx\\n@@ -1 +1 @@\\n-old\\n+new\"}"
```

## Duplicate sha (409)

Run the same commit POST again with the same `sha` (any token / student):

```bash
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3000/api/commits \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"sha\":\"abc1234567890\",\"message\":\"feat: demo commit\",\"files\":[\"src/app/page.tsx\"],\"diff\":\"+noop\"}"
```

Expect HTTP `409`.
