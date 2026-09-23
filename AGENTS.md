# Project Guidelines

## Architecture

- `frontend/` is a React + Vite client. The active runtime entry point is `frontend/src/App.jsx`; it uses hash-based auth and tabs and calls the API at `VITE_API_URL` or `http://localhost:5000`.
- `backend/src/server.js` is the Express API. It owns JWT authentication, MySQL access, rounds, knowledge, uploads, chat, and the intentionally unimplemented provably-fair verifier.
- `database/schema.sql` defines the MySQL database required by the backend.
- `extension/` is a Chrome Manifest V3 collector. It reads visible public page text only and is loaded unpacked from that folder.
- `frontend/src/pages/` contains an older React Router/Tailwind-style implementation. Check imports and the current entry point before changing those files; do not assume they are part of the active UI.

## Build and Run

- Install dependencies separately: `cd backend; npm install` and `cd frontend; npm install`.
- Prepare MySQL by running [`database/schema.sql`](database/schema.sql), then copy `backend/.env.example` to `backend/.env` and set the database values plus a strong `JWT_SECRET`.
- Start the API with `cd backend; npm start` or use `npm run dev` for Node watch mode.
- Start the client with `cd frontend; npm run dev`; the usual URL is `http://localhost:5173`.
- Validate the client with `cd frontend; npm run build`. There is currently no automated test script in either package.
- Ollama is optional for the rest of the app but required for local AI answers. The API defaults to `http://127.0.0.1:11434/api/chat` and model `gemma3`; see [`README.md`](README.md) for setup.

## Conventions and Constraints

- Preserve the local-first design. Do not add betting automation or present crash-game history as a reliable prediction; communicate uncertainty and statistical limitations.
- Keep authentication and user data scoped through the existing JWT middleware and MySQL queries. Do not put secrets in source or commit `.env` files.
- Treat collected page data, screenshots, uploads, and OCR text as public/non-sensitive input only. Never collect passwords, payment data, private account data, or restricted content.
- Keep API paths and response shapes compatible with [`backend/src/server.js`](backend/src/server.js) and the client helper in [`frontend/src/App.jsx`](frontend/src/App.jsx) unless the change updates both sides.
- Prefer small, focused edits and run the narrowest relevant build or health check after changes. For backend checks, use `http://localhost:5000/api/health` when the service and MySQL are available.

## Documentation

- Use [`README.md`](README.md) for setup details and user-facing limitations.
- Use [`AI_TRAINING_GUIDE.md`](AI_TRAINING_GUIDE.md) for the screenshot/data-labeling workflow; do not copy that material into code comments or agent instructions.