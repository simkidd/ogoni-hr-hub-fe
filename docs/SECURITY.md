# Security
In place: helmet, CORS allow-list, strict DTO whitelist, rate limits (120/min, auth 10/min, in memory), safe error messages, hashed passwords and refresh tokens, service-role key on the server only, upload type/size/signature checks in the storage service, row-level security on every table with no policies (so Supabase's own API can read nothing; each new table must enable it in its migration).

To do before production: verification flows, account lockout, shared rate-limit store, proxy trust setting, malware scanning, data protection review under the Nigeria Data Protection Act, dependency audit.

The admin and dashboard pages are public static previews with sample data. Protect them before adding real data.
