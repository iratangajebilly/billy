# UIB AI Final Audit Report

## Checks completed
- ZIP extracted successfully.
- All JSON files parsed successfully.
- Backend `src/server.js` passes `node --check`.
- The `/api/chat` endpoint exists exactly once (duplicate route removed).
- `backend/.env` was removed from the distributable package so local secrets are not committed.
- `.env.example` is present.
- Chrome extension manifest parses and references files that exist in the extension folder.
- Frontend source and prebuilt `frontend/dist` are present.
- Chat image input is connected to the same `/api/chat` engine and sends base64 image data to Ollama's multimodal chat request.
- Ollama failure paths distinguish unreachable Ollama, missing model, HTTP errors, and empty AI responses.

## Checks that require the user's machine/services
These cannot honestly be marked as passed inside this isolated build environment:
- MySQL connection and schema execution against a live MySQL server.
- Ollama running with `gemma3:4b` and actual screenshot inference.
- Browser extension behavior inside the user's installed Chrome.
- A complete `npm ci` + Vite rebuild; package installation timed out in this environment.
- Public deployment with the user's chosen hosting provider.

## Important product boundary
UIB AI analyzes visible screenshots and historical data. It does not guarantee the next crash-game outcome and does not automate betting. Generic provably-fair verification is intentionally left unimplemented because it must match the exact operator's published algorithm.
