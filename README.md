# FarmConnect AI

FarmConnect AI is a Vite + React agricultural commerce interface for farmers, buyers, pricing guidance, and logistics planning.

## Local development

**Prerequisites:** Node.js 20 or newer.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the example environment file and fill in optional keys if needed:
   ```bash
   cp .env.example .env.local
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Create a production build:
   ```bash
   npm run build
   ```

## Deploy on Vercel from a new account

This repository includes `vercel.json`, so Vercel can build the project as a static Vite application.

### Option 1: Vercel dashboard

1. Create or sign in to the new Vercel account at <https://vercel.com/signup>.
2. Push this branch to a GitHub repository that the new Vercel account can access.
3. In Vercel, choose **Add New Project** and import the repository.
4. Keep the default build settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add any required environment variables from `.env.example` in **Project Settings → Environment Variables**.
6. Click **Deploy**.

### Option 2: Vercel CLI

Use this option if you have access to the new account from the terminal.

```bash
npm install -g vercel
vercel login
vercel link
npm run vercel:deploy
```

If you deploy from CI for the new account, create a token in **Vercel → Account Settings → Tokens**, store it as `VERCEL_TOKEN`, and run:

```bash
vercel --prod --token "$VERCEL_TOKEN"
```

## Notes

- Do not commit `.env`, local database files, or debug logs.
- `.vercelignore` prevents local-only files from being uploaded during CLI deployments.
- If AI or Firebase features are expanded later, configure the corresponding `VITE_*` and server-side keys in Vercel before deploying.
