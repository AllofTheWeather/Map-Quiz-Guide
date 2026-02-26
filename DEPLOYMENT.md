# Deployment Instructions (Render)

## Prerequisites

- A [Render](https://render.com) account
- This project in a Git repository (GitHub, GitLab, or Bitbucket)

## Build Locally (Optional)

```bash
npm install
npm run build
```

The build outputs to the `dist/` directory.

## Deploy to Render

### Option 1: Connect Git Repository

1. Log in to [Render](https://render.com) and click **New +** → **Static Site**
2. Connect your Git provider and select this repository
3. Configure the static site:
   - **Name**: `tourism-map-quiz-guide` (or your preferred name)
   - **Branch**: `main` (or your default branch)
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
   - **Root Directory**: Leave blank (unless this is a monorepo)
4. Click **Create Static Site**
5. Render will build and deploy. Your site will be available at `https://<your-app-name>.onrender.com`

### Option 2: Manual Deploy (Upload dist/)

1. Run `npm run build` locally
2. Create a new **Static Site** on Render
3. Choose **Deploy from local machine** or upload the `dist/` folder contents
4. Follow Render's instructions for manual deployment

## Environment Variables

No environment variables are required for the basic setup. The app uses static data only.

## Post-Deploy

- The app works as a static site; no server is needed
- PWA support: Users can install the app as a shortcut from their browser
- Ensure your Render URL is used if you need to update the PWA manifest `start_url` for absolute paths
