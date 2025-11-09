# Deployment Guide for NeuroVault Website

## Quick Deploy to Vercel

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI globally** (if not already installed):
```bash
npm install -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy to production**:
```bash
vercel --prod
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No** (for first deployment)
- Project name: **neurovault-website** (or your preferred name)
- Directory: **./** (current directory)
- Override settings? **No**

### Option 2: Deploy via Vercel Dashboard

1. **Push to GitHub** (if not already):
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

### Option 3: Deploy via Vercel CLI (One-time setup)

```bash
npx vercel --prod
```

## Build Verification

The project has been successfully built. Build output:
- ✅ TypeScript compilation: Passed
- ✅ Vite build: Successful
- ✅ Output directory: `dist/`
- ✅ All assets optimized

## Post-Deployment Checklist

After deployment, update:

1. **Update sitemap.xml** with your actual domain:
   - Edit `public/sitemap.xml`
   - Replace `https://neurovault.ai/` with your actual domain

2. **Update robots.txt** with your domain:
   - Edit `public/robots.txt`
   - Update sitemap URL

3. **Add Google Analytics** (if needed):
   - Edit `src/utils/analytics.ts`
   - Uncomment and add your GA Measurement ID

4. **Update social links**:
   - Edit `src/data/content.json`
   - Update all social media URLs

5. **Custom Domain** (optional):
   - In Vercel dashboard, go to Project Settings → Domains
   - Add your custom domain (e.g., neurovault.ai)

## Environment Variables (if needed)

If you add backend features later, add environment variables in:
- Vercel Dashboard → Project Settings → Environment Variables

## Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch = automatic production deployment
- Every push to other branches = preview deployment

## Build Settings (Already Configured)

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

All settings are in `vercel.json` and ready to go!

