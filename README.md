# Abinaya S — Beyond a Resume. A Story of Building.

Interactive Digital Identity & Personal Showcase built for **Abinaya S** (AI & Data Science Student).

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Lucide React, React Router
- **Backend:** Node.js, Express (`server/index.mjs`) for Ask Abinaya AI Assistant (`/api/ask`) and Contact / Visitor Impressions (`/api/contact`)
- **Assets:** Original profile portrait (`public/assets/abinaya-profile.jpg`), unmodified official resume PDF (`public/assets/Abinaya_S_Resume.pdf`), and verified project diagrams from `Sign-Speak-AI-2.0`.

## Running Locally
```bash
npm install
npm run dev
```
- Frontend dev server: `http://localhost:5173`
- Backend API server: `http://localhost:5001`

## Production Build & Serve
```bash
npm run build
npm start
```

## Optional Environment Variables
Copy `.env.example` to `.env`:
- `GEMINI_API_KEY` or `OPENAI_API_KEY`: Enables live LLM responses in **Ask Abinaya** (when unset, runs in grounded Portfolio Knowledge Mode without exposing frontend keys).
- `CONTACT_WEBHOOK_URL`: Optional webhook URL for forwarding contact form submissions.
