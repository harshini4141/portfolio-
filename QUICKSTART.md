# Quick Start Guide

## Getting Started in 3 Steps

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

### 3️⃣ Open in Browser
Navigate to `http://localhost:3000`

---

## Customization Checklist

### ✅ Update Personal Information
1. Open `src/data/portfolioData.js`
2. Update all sections with your information:
   - Career objective
   - Education details
   - Skills and levels
   - Projects
   - Experience
   - Certifications
   - Contact information (email, LinkedIn, GitHub, etc.)

### ✅ Add Your Resume
1. Place your resume PDF in the `public` folder
2. Name it `resume.pdf` or update the link in `src/pages/Home.jsx`

### ✅ Update Profile Photo
1. Replace the emoji in `src/pages/Home.jsx` with an actual image
2. Or use a custom illustration

### ✅ Update Social Links
- Edit GitHub username in footer and contact page
- Update LinkedIn profile URL
- Update any other social media links

---

## Deployment

### Deploy to Vercel (Easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy!

Vercel will automatically:
- Build your project
- Deploy it
- Give you a live URL
- Set up automatic deployments for future commits

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [netlify.com](https://netlify.com)

---

## Troubleshooting

### Port Already in Use
If port 3000 is busy, Vite will automatically use the next available port.

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Make sure all dependencies are installed:
```bash
npm install
```

---

## Need Help?

Check the main [README.md](README.md) for detailed documentation.

Happy coding! 🚀
