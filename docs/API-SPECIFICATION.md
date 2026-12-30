# API (base `/api/v1`, Swagger at `/api/docs` outside production)
Success: `{ "success": true, "statusCode", "message", "data", "meta?", "timestamp" }`. `meta` is only on paginated lists: `{ "page", "limit", "total", "totalPages" }`.
Error: `{ "success": false, "statusCode", "message", "error": { "code", "details?" }, "timestamp" }`
Codes: VALIDATION_ERROR 400, UNAUTHENTICATED 401, FORBIDDEN 403, NOT_FOUND 404, CONFLICT 409, PAYLOAD_TOO_LARGE 413, RATE_LIMITED 429, INTERNAL_ERROR 500.

| Method | Path | Access | Body |
|---|---|---|---|
| GET | /health | public | |
| POST | /auth/register | public | fullName, phone, email, password, accountType |
| POST | /auth/login | public | email, password |
| POST | /auth/refresh | refresh cookie | |
| POST | /auth/logout | refresh cookie | |
| GET | /auth/me | signed in | |
| GET | /users?page=1 | ADMIN | |
| GET | /roles | ADMIN | |
| GET | /database/status | ADMIN | |
| GET | /storage/status | ADMIN | |

`phone` accepts `0XXXXXXXXXX` or `+234XXXXXXXXXX` and is always stored and returned as `+234XXXXXXXXXX`.
