# UIB AI Deployment Guide

This project is split into 3 live pieces:

1. Frontend React app in `frontend/`
2. Backend Express API in `backend/`
3. MySQL database from `database/schema.sql`
4. Optional local Ollama AI for `/api/chat` and vision features

## Recommended production setup

- Frontend: Vercel or Netlify
- Backend: Render or Railway
- Database: Railway MySQL, Aiven, or a managed MySQL provider
- AI: Ollama on the same server or a hosted AI provider

## Frontend deployment

### Local production build

```bash
cd frontend
cp .env.example .env
npm install
npm run build
```

Set:

```env
VITE_API_URL=https://your-api-domain.com
```

### Vercel upload

- Import repo into Vercel
- Set framework to Vite
- Build command: `cd frontend && npm install && npm run build`
- Output directory: `frontend/dist`
- Add env variable: `VITE_API_URL=https://your-api-domain.com`

### Netlify upload

- Drag the `frontend/dist` folder
- Or link Git repo
- Add env variable: `VITE_API_URL=https://your-api-domain.com`

## Backend deployment

### Required environment variables

```env
PORT=10000
MYSQL_HOST=your-db-host
MYSQL_PORT=3306
MYSQL_USER=your-db-user
MYSQL_PASSWORD=your-db-password
MYSQL_DATABASE=uib_ai
JWT_SECRET=long-random-secret
OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_MODEL=gemma3:4b
```

### Render setup

- Create a new Web Service
- Connect the repo
- Set root directory to the repo root
- Use `buildCommand: cd backend && npm install`
- Use `startCommand: cd backend && npm start`
- Add the env variables above
- Health check path: `/api/health`

## Database setup

Import the schema:

```bash
mysql -u user -p < database/schema.sql
```

or use phpMyAdmin and run the SQL file.

## Ollama note

For public hosting, do not use `http://127.0.0.1` as the AI endpoint, because that points to the local machine of the host. The AI service must be reachable from the backend server.

Options:

- Run Ollama on the same server
- Use a hosted AI provider
- Replace the `OLLAMA_URL` with a public remote endpoint

## Health check

After deployment, verify:

```bash
https://your-api-domain.com/api/health
```

Expected response:

```json
{ "ok": true, "service": "UIB AI", "database": "connected" }
```

## Important notes

- Do not commit `.env` files
- Keep all secrets in hosting provider secret variables
- Never expose a public server to local-only `localhost` resources
- The app is intentionally local-first and does not claim reliable next-round prediction results
