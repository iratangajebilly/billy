---
description: "Backend conventions for the Express, MySQL, upload, and local AI API"
applyTo: "backend/**/*"
---

# Backend Instructions

- The API is implemented in `backend/src/server.js` and runs on port `5000` by default. Keep endpoint paths and response shapes compatible with `frontend/src/App.jsx`.
- Load configuration through `dotenv` and `backend/.env`; never hard-code database passwords, JWT secrets, or provider credentials. Use `backend/.env.example` when adding configuration.
- Protect user-owned endpoints with the existing `auth` middleware and include `user_id` ownership predicates in MySQL reads, updates, and deletes.
- Keep SQL parameterized with `mysql2` placeholders. Update `database/schema.sql` when a schema change is required, and describe the migration/setup impact in the change.
- Preserve upload limits and cleanup behavior. Temporary files in `backend/uploads/` must be removed on both success and failure paths.
- Treat Ollama as an optional local dependency: failures should produce a useful fallback response rather than crash the API.
- Do not implement guessed provably-fair algorithms, betting automation, or claims that historical crash-game data predicts future outcomes.
- After backend changes, run `node --check src/server.js` from `backend/`; use `/api/health` when MySQL is available. There is no backend test script currently.