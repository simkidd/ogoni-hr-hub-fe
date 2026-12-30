# Architecture
Two repositories. Browser → Next.js (App Router) → HTTPS/JSON → NestJS (`/api/v1`) → Prisma → Supabase PostgreSQL. Files go through the API to Supabase Storage.

- Frontend: TanStack Query owns server data; Zustand holds sidebar state and the in-memory access token; Axios client in `src/lib`, one file per resource in `src/lib/api`.
- Backend: one folder per module in `src/modules`, each with module, controller, service and `dto/`. Global guards (rate limit, auth/roles), validation pipe, response interceptor, error filter.
- Screens were converted from the design canvas and use inline styles. When wiring a screen, move it to the components in `src/components/ui`.

## Naming
Files kebab-case; classes and components PascalCase; variables and JSON camelCase; roles UPPER_SNAKE_CASE; routes plural kebab-case.
