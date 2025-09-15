# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/9838101c-0937-4f4e-8b5c-0fc48358c004

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/9838101c-0937-4f4e-8b5c-0fc48358c004) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/9838101c-0937-4f4e-8b5c-0fc48358c004) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

## Production (build & run)

 - **Build**: `npm run build` — this outputs the static site into `dist` and copies a small `server.js` and `start.bat`/`stop.bat` into `dist`.
 - **Run locally (Node)**: `node dist/server.js` — serves the built site on `http://localhost:3000` by default.
 - **Windows shortcut**: from `dist` run `start.bat` to start the server in background (writes `server.pid`), and `stop.bat` to stop it.

Notes:
 - The packaged `server.js` is a minimal Node static server intended for simple deployments or quick demos. For production hosting, prefer a dedicated static host (Netlify, Vercel, CDN, or a proper Node process manager + reverse proxy).
 - `dist` is gitignored by default.

### Secure deployment (recommended)

- Use environment variables for secrets. Copy `.env.example` to `.env` and set real values in your host/CI secrets.
- Use the included GitHub Actions workflow (`.github/workflows/ci-build.yml`) to build on push and upload `dist` as an artifact.
- For a managed production process on a server, use PM2 with the provided `ecosystem.config.js`:

	- Install PM2 globally: `npm install -g pm2`
	- Start: `pm2 start ecosystem.config.js`
	- Monitor logs: `pm2 logs lovable-app`
	- Save startup: `pm2 save` and `pm2 startup` (follow printed instructions to enable on boot)

- For secure hosting, put a reverse proxy (nginx/IIS) in front of Node to handle TLS, caching and gzip. Prefer static hosts (Vercel/Netlify/Cloudflare Pages) where possible.

### Deploy to Vercel (quick)

- Install the Vercel CLI or use the web dashboard. Set `dist` as the output directory or include `vercel.json` (already added).
- From project root:

```powershell
# Log in once
npx vercel login

# Deploy (first deploy will guide project settings)
npx vercel --prod
```

Set environment variables in Vercel dashboard: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

