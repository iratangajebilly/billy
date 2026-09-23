---
description: "Frontend conventions for the active React and Vite client"
applyTo: "frontend/**/*"
---

# Frontend Instructions

- The active client is `frontend/src/App.jsx`, rendered by `frontend/src/main.jsx`; it uses hash-based login/register state and local tab state rather than React Router.
- Reuse the `api()` helper in `App.jsx` for backend calls so JSON headers and the `uib_token` Authorization header remain consistent.
- Keep UI styling in `frontend/src/index.css` and follow its existing compact dark theme, orange action color, `.card` layout, and responsive grid/flex patterns.
- Keep loading, empty, error, and disabled states explicit for network, OCR, and Ollama operations. Do not hide API errors behind successful-looking UI.
- Preserve the client/server contract: the default API is `http://localhost:5000`, and authenticated requests require the JWT stored as `uib_token`.
- `frontend/src/pages/` is an older React Router/Tailwind-style implementation and is not imported by the active entry point. Confirm a route is active before changing those files.
- After client changes, run `npm run build` from `frontend/`. There is no frontend test script currently.