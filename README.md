# OneC_Ultimate_Next (Scoped Init)

Initial monorepo scaffolding per SCOPED_PAYLOAD:

- Workspaces: `apps/api`, `apps/web`, `packages/domain`, `packages/ui`, `packages/shared`
- Stack: NestJS + Prisma + PostgreSQL + Redis + MinIO; React + Vite + i18n
- Docker Compose services: `postgres`, `redis`, `minio`, `api`, `web`

Acceptance:
- `docker compose up` builds services
- API `/api/health` responds `{ status: 'ok' }`
- Web builds via `npm run -w apps/web build`

Environment variables (example):
- `API_URL`, `DB_URL`, `JWT_SECRET`, `S3_ENDPOINT`, `S3_BUCKET`, `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`

Commands:
- Install: `npm install`
- Generate Prisma: `npm run prisma:generate`
- Dev API: `npm run dev:api`
- Dev Web: `npm run dev:web`
- Build all: `npm run build`
- Docker Compose: `npm run docker:compose`

Migrations & Seed:
- Create DB and run: `npm run prisma:migrate` (dev)
- Deploy migrations in container: auto via API entrypoint
- Seed admin: `npm run -w apps/api seed` (admin@local / admin123)

OpenAPI:
- Swagger at `http://localhost:3000/api/docs`

Notes:
- RBAC/i18n stubs prepared; full feature scope to be implemented in subsequent steps.