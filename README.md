# UIB AI v2

A local-first analysis workspace for collecting public game-page observations, storing round history, OCR-ing screenshots, and querying a local Ollama model. It deliberately does not automate bets or claim guaranteed predictions.

## Stack
- React + Vite frontend
- Node.js + Express API
- MySQL
- Ollama local AI (`/api/chat`)
- Tesseract.js OCR
- Chrome Manifest V3 collector

## 1. Database
Run `database/schema.sql` in MySQL/phpMyAdmin.

## 2. Backend
```powershell
cd backend
copy .env.example .env
npm install
npm start
```
Edit `.env` with your MySQL password and a strong JWT_SECRET.

## 3. Frontend
```powershell
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal.

## 4. Local AI
Install Ollama, then:
```powershell
ollama pull gemma3
ollama run gemma3
```
The API uses `http://127.0.0.1:11434/api/chat` by default.

## 5. Chrome extension
Open `chrome://extensions`, enable Developer mode, choose Load unpacked, and select the `extension` folder.

The extension only reads visible public page text. Do not use it to collect passwords, private account data, payment data, or restricted content.

## Important limitation
Crash-game outcomes cannot be reliably predicted from history alone. UIB AI should report probabilities/frequencies and uncertainty, not guaranteed next-round results. The provably-fair verifier is intentionally not implemented with a guessed algorithm; it must match the exact published algorithm for the target operator/game.

## UIB AI Vision Chat

The Chat and Screenshot Intelligence features share the same Ollama vision engine. The recommended local model is `gemma3:4b`, which supports text + image input.

```bash
ollama pull gemma3:4b
ollama serve
```

Set in `backend/.env`:

```env
OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_MODEL=gemma3:4b
```

You can attach a PNG/JPEG/WebP screenshot directly in Chat or use Screenshot Intelligence. UIB AI will describe only what is visibly supported by the image: game identity, current visible multiplier, active/finished state when there is visible evidence, round history, controls, status indicators, and other readable UI. A static screenshot is not treated as proof of a future outcome.

## Production notes
- Never commit `backend/.env`; use `.env.example` as the template and create your own `.env` locally or in the deployment provider's secret manager.
- Local Ollama is intended for local/private use. A normal cloud deployment cannot reach `127.0.0.1` on your personal PC. For a public deployment, provide a reachable AI provider or run Ollama on the same server and set `OLLAMA_URL` accordingly.
- The crash-game analyzer describes visible/current information and historical statistics. It does not claim guaranteed next-round prediction or automate betting.
- Provably-fair verification is intentionally not implemented generically because each operator can use a different published algorithm; do not guess an algorithm.
