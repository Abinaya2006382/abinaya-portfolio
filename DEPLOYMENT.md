# Deploying Abinaya S — Portfolio Showcase

Your portfolio has **zero hardcoded `localhost` URLs** in the frontend and supports full-stack deployment on **Vercel** (recommended) or **Render**.

---

## Option 1: Deploy to Vercel (Recommended — Free HTTPS + Custom Domain)

### A. One-Command CLI Deploy
1. Open a terminal inside the portfolio folder:
   ```powershell
   cd "c:\Users\ABINAYA\Desktop\Sign Speak AI 2.0\portfolio"
   ```
2. Log in to Vercel (opens browser once):
   ```powershell
   npx vercel login
   ```
3. Deploy to production:
   ```powershell
   npx vercel --prod
   ```
   Vercel automatically detects `vercel.json`, builds `dist/`, and deploys `/api/ask`, `/api/contact`, and `/api/health` as serverless functions.

### B. Configure Environment Variables in Vercel
In your Vercel Project Dashboard -> **Settings -> Environment Variables**, add:
- `GEMINI_API_KEY` *(or `OPENAI_API_KEY`)* — Enables live LLM synthesis in **Ask Abinaya AI** grounded by `server/data/knowledgeBase.json` (keys stay strictly server-side).
- `CONTACT_WEBHOOK_URL` *(optional)* — Formspree / Discord / Slack / custom webhook URL so contact form & impression submissions deliver directly to you in serverless production.

Redeploy once after adding environment variables (`npx vercel --prod`).

---

## Option 2: Deploy to Render (Node + Express Full-Stack)
1. Push the `portfolio` folder to a GitHub repository under `https://github.com/Abinaya2006382`.
2. In Render Dashboard -> **New -> Blueprint** (or **Web Service**), connect the repository—Render reads `render.yaml` automatically (`npm install && npm run build`, start `npm start`).
3. Add `GEMINI_API_KEY` (or `OPENAI_API_KEY`) and optional `CONTACT_WEBHOOK_URL` in Render's **Environment** tab.

---

## Configuring Your Custom Domain (`abinaya.dev` / `www.abinaya.dev`)
1. Purchase `abinaya.dev` from a domain registrar (e.g., Cloudflare Registrar, Namecheap, Porkbun).
2. In Vercel -> **Project Settings -> Domains**, add both:
   - `abinaya.dev`
   - `www.abinaya.dev`
3. Add the DNS records shown by Vercel at your registrar:
   - **A record** for `@` (`abinaya.dev`) -> `76.76.21.21` (or the current Vercel IP shown in your dashboard)
   - **CNAME record** for `www` (`www.abinaya.dev`) -> `cname.vercel-dns.com`
4. Vercel provisions automatic HTTPS/SSL certificates within minutes.

---

## How to Update Your Portfolio in the Future
1. Edit content in `src/data/portfolioData.ts` and `server/data/knowledgeBase.json` + `src/data/knowledgeBase.json` (or replace files in `public/assets/`).
2. Run `npm run build` locally to verify zero errors.
3. Run `npx vercel --prod` (or `git push origin main` if connected to GitHub auto-deploy) to publish updates live.
