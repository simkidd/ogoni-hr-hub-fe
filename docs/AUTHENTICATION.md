# Authentication
- Passwords: argon2id, 10–128 characters.
- Access token: JWT, 15 minutes, held in browser memory.
- Refresh token: random, 14 days, httpOnly SameSite=Strict cookie, SHA-256 hash stored, rotated on each use. Reuse revokes all of that user's refresh tokens.
- Roles are read from the database on every request. Self-registration allows only ARTISAN, PROFESSIONAL, ENTREPRENEUR, EMPLOYER, DIASPORA.

## Not built
Email/phone verification, password reset, automatic refresh and session restore in the frontend (a page reload logs you out), frontend route protection, admin assignment UI, permission checks.

SameSite=Strict requires frontend and API on the same site (for example app.example.org and api.example.org).
To make the first admin, add a UserRole row linking the user to the ADMIN role.
