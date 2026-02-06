# Deployment Guide - ABC Company Website

## Quick Start Guide

### Step 1: Install Dependencies

```bash
cd win
npm install
npm install react-router-dom
```

### Step 2: Test Locally

```bash
npm run dev
```

Visit `http://localhost:5173` to see the application running.

### Step 3: Build for Production

```bash
npm run build
```

This creates a `dist` folder with the production build.

### Step 4: Push to GitHub

#### First Time Setup:
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: ABC Company website - Modern React & Tailwind CSS application"

# Rename branch to main
git branch -M main

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/abc-company-website.git

# Push to GitHub
git push -u origin main
```

#### Make repository PUBLIC:
1. Go to your GitHub repository
2. Click "Settings"
3. Under "Visibility", click "Change visibility"
4. Select "Public"
5. Confirm

### Step 5: Deploy to Vercel

#### Option A: Connect GitHub (Recommended)

1. Go to https://vercel.com
2. Click "Sign Up" → Select "Continue with GitHub"
3. Authorize Vercel to access your GitHub
4. On Vercel dashboard, click "New Project"
5. Select your `abc-company-website` repository
6. Configure settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `win`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
7. Click "Deploy"

#### Option B: Deploy from Terminal

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### Step 6: Verify Deployment

1. Visit your Vercel URL (e.g., `https://abc-company-website.vercel.app`)
2. Test all pages:
   - ✅ Home page loads
   - ✅ About page accessible
   - ✅ Services page works
   - ✅ Contact form functional
   - ✅ 404 page displays for invalid routes
3. Test responsiveness:
   - ✅ Mobile view (375px)
   - ✅ Tablet view (768px)
   - ✅ Desktop view (1440px)

---

## Submission Links Template

```
PROJECT SUBMISSION

Name: [Your Name]
Date: February 6, 2026
Module: SWDFA501 - Front-End App Development with React.JS

GitHub Repository Link:
https://github.com/YOUR_USERNAME/abc-company-website

Live Vercel Deployment Link:
https://abc-company-website.vercel.app

```

---

## Troubleshooting

### Issue: Port 5173 already in use
```bash
npm run dev -- --port 5174
```

### Issue: React Router errors
```bash
npm install react-router-dom@latest
```

### Issue: Build fails
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run build
```

### Issue: Vercel deployment fails
- Check that `win` folder is selected as root directory
- Ensure `package.json` exists in `win` folder
- Verify Node.js version compatibility
- Check build logs in Vercel dashboard

---

## Making Updates After Deployment

1. Make changes locally
2. Test with `npm run dev`
3. Commit changes:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```
4. Vercel automatically redeploys

---

## Need Help?

- **React Documentation**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **React Router**: https://reactrouter.com
- **Vite**: https://vite.dev
- **Vercel Docs**: https://vercel.com/docs

---

**Deployment Status**: Ready ✅
**Last Updated**: February 6, 2026
