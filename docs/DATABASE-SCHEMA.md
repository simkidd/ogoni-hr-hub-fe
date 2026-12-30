# Database
Source of truth: backend `prisma/schema.prisma`. UUID keys, createdAt/updatedAt where records change.

User ─< UserRole >─ Role ─< RolePermission >─ Permission
LGA ─< Community ─< User
User ─< RefreshToken, AuditLog

## Migrations
The initial migration SQL was written by hand to match the schema (the Prisma schema engine could not be downloaded at build time). It was applied to a local PostgreSQL 16 database and the API ran against it. Before your first new migration, run `npx prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --script` against a database that has the initial migration applied; an empty result confirms no drift.
Then: `npm run db:migrate` in development, `npm run db:deploy` in production.

## Adding future entities
WorkerProfile and ProfessionalProfile (1:1 User); Business (N:1 User as owner, N:1 Community); Employer (organisation with member users); Job (N:1 Employer); JobApplication (User × Job, unique pair); FundingProgramme; GrantApplication (Business × Programme, status enum with history table); TrainingOpportunity; Document (storage path + owner); SummitRecord (staging table for imports, linked to User on activation).
