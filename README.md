# Vibe Architect AI Generator ![Built with Vibe Architect](https://img.shields.io/badge/Built%20with-Vibe%20Architect-0f172a?style=flat&logo=google)

Modern React + Vite implementation of the original Vibe Architect monolith. This project organizes the AI-assisted product builder into a maintainable structure with Tailwind CSS, Firebase integration, reusable components, and linting so it can be versioned and deployed confidently.

## Tech Stack
- React 18 + Vite 6
- Tailwind CSS with Typography plugin
- Firebase Auth & Firestore (optional cloud persistence)
- Gemini 2.5 API (user-provided key)
- ESLint (Flat config) for code quality

## Quick Start
```bash
npm install
npm run dev
```

## Environment Variables
Create a `.env` file in the project root:
```
VITE_FIREBASE_API_KEY=""
VITE_FIREBASE_AUTH_DOMAIN=""
VITE_FIREBASE_PROJECT_ID=""
VITE_FIREBASE_STORAGE_BUCKET=""
VITE_FIREBASE_MESSAGING_SENDER_ID=""
VITE_FIREBASE_APP_ID=""
VITE_FIREBASE_MEASUREMENT_ID=""
VITE_FIREBASE_CUSTOM_TOKEN=""          # optional (falls back to anonymous auth)
VITE_APP_NAMESPACE="default-app-id"    # used for Firestore doc paths
```

Firebase is optional—if you skip it, API keys simply remain local. Gemini API keys are entered inside the app UI and stored in Firestore only when Firebase is configured.

## Available Scripts
- `npm run dev` – start Vite dev server (default http://localhost:5173)
- `npm run build` – production bundle
- `npm run preview` – serve the build locally
- `npm run lint` – run ESLint across the repo

## Project Structure
```
├── src
│   ├── components
│   │   ├── StepCard.jsx
│   │   ├── MarkdownViewer.jsx
│   │   └── phases/                 # Each workflow phase is its own component
│   ├── constants/                  # Models & system prompts
│   ├── services/                   # Gemini client + helpers
│   ├── utils/                      # Browser download helper
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Deployment Tips
1. **Vercel/Netlify**
   - Add the `.env` values as project environment variables (prefixed with `VITE_` exactly).
   - Set the build command to `npm run build` and the output directory to `dist`.
2. **Firebase Auth** – production domains must be whitelisted in the Firebase console (`Authentication > Settings > Authorized domains`).
3. **GitHub** – commit the initialized project, keep `.env` out of version control, and connect your hosting provider directly to the GitHub repo for CI/CD.

## Contributing
1. Fork & clone.
2. Create a feature branch.
3. Run `npm run lint` before opening a PR.
4. Describe the feature/fix plus any configuration updates in the PR.

