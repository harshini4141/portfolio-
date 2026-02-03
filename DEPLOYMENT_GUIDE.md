# Deployment Guide

## Push to GitHub

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `harshini-portfolio` (or your preferred name)
3. Description: "Modern portfolio website with React & Tailwind CSS"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 2: Push Your Code

After creating the repository on GitHub, copy the repository URL (should look like: `https://github.com/YOUR_USERNAME/harshini-portfolio.git`)

Then run these commands:

```bash
cd "C:\Users\sruja\Classroom\Harshini Portfolio"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/harshini-portfolio.git

# Push to GitHub
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

### Step 3: Deploy to Vercel

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Import your `harshini-portfolio` repository
5. Vercel will auto-detect it's a Vite project
6. Click "Deploy"
7. Done! Your site will be live in 1-2 minutes

You'll get a URL like: `https://harshini-portfolio.vercel.app`

---

## What's NOT Pushed (Protected by .gitignore)

✅ These files are automatically excluded:
- `node_modules/` - Dependencies (too large, installed via npm)
- `dist/` - Build output
- `.env` - Environment variables (secrets)
- `.vscode/` - Editor settings (except extensions.json)
- `*.log` - Log files
- `.vercel/` - Vercel config

Your repository will be clean and only contain source code! 🎉

---

## Quick Commands Reference

```bash
# Check what's staged
git status

# Add new changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main
```

---

## Alternative: Use GitHub Desktop

If you prefer a GUI:
1. Download GitHub Desktop: https://desktop.github.com/
2. Sign in with your GitHub account
3. Add this repository
4. Publish to GitHub
5. All done!

---

Your portfolio is now ready to be shared with the world! 🚀
