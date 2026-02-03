# Nitturi Harshini - Portfolio Website

A modern, fully responsive portfolio website built with React.js, Tailwind CSS, Framer Motion, and React Router.

## 🚀 Features

- **Modern UI/UX** - Clean, professional design with glassmorphism effects
- **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- **Dark/Light Theme** - Toggle between dark and light modes
- **Smooth Animations** - Powered by Framer Motion with spring physics
- **Particle Background** - Interactive particle effects on the hero section
- **Smooth Scroll Navigation** - Single-page layout with intelligent section tracking
- **Scroll Spy** - Navigation automatically highlights current section
- **Scroll-to-Top Button** - Easy navigation back to home
- **Gradient Animations** - Beautiful multi-color gradient flows
- **Enhanced Components** - Shimmer effects, pulse animations, hover transforms
- **Custom Scrollbar** - Styled scrollbar matching brand colors
- **Reusable Components** - Clean, modular component architecture
- **Fast Performance** - Built with Vite for optimal speed

## 📋 Pages

- **Home** - Hero section with particle background, typing animation, and social links
- **About** - Career objective and education timeline with pulse animations
- **Skills** - Categorized skills with animated shimmer progress bars
- **Projects** - Project showcase with enhanced modals and spring animations
- **Experience** - Professional experience timeline with gradient line
- **Certifications** - Achievement cards with hover effects
- **Contact** - Contact information with gradient backgrounds

All sections are on a single page with smooth scroll navigation!

## 🛠️ Tech Stack

- **React.js** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library with spring physics
- **Vite** - Build tool and dev server
- **React Icons** - Icon library
- **TypeScript Particles** - Particle background effects
- **React Type Animation** - Typing animation component

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Harshini Portfolio"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will run at `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

   Or push to GitHub and connect your repository to Vercel for automatic deployments.

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to Netlify via their web interface or CLI

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Navigation bar with routing
│   ├── Footer.jsx              # Scroll-spy navigation bar
│   ├── Footer.jsx              # Footer with social links
│   ├── ThemeToggle.jsx         # Dark/light theme toggle
│   ├── ParticleBackground.jsx  # Particle animation
│   ├── ProjectCard.jsx         # Enhanced project card
│   ├── Modal.jsx               # Animated modal for projects
│   ├── SkillBar.jsx            # Shimmer skill progress bar
│   ├── Timeline.jsx            # Pulse timeline component
│   ├── ScrollToTop.jsx         # Scroll-to-top button
│   └── SectionDivider.jsx      # Decorative section divider
├── pages/
│   ├── Home.jsx                # Landing section
│   ├── About.jsx               # About section
│   ├── Skills.jsx              # Skills section
│   ├── Projects.jsx            # Projects section
│   ├── Experience.jsx          # Experience section
│   ├── Certifications.jsx      # Certifications section
│   └── Contact.jsx             # Contact section
├── data/
│   └── portfolioData.js        # Portfolio content data
├── context/
│   └── ThemeContext.jsx        # Theme context provider
├── App.jsx                     # Main app with sections
├── main.jsx                    # Entry point
└── index.css                   # Global styles & scrollbar

## 🎨 Customization

### Update Personal Information

Edit `src/data/portfolioData.js` to update:
- About section (objective, education)
- Skills and proficiency levels
- Projects and descriptions
- Experience details
- Certifications
- Contact information

### Change Theme Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    light: '#60a5fa',
    DEFAULT: '#3b82f6',
    dark: '#2563eb',
  },
  // ... add more colors
}
```

### Add Resume

Place your resume PDF in the `public` folder and name it `resume.pdf`, or update the link in [src/pages/Home.jsx](src/pages/Home.jsx).

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Mobile devices (320px - 767px)
- Tablets (768px - 1023px)
- Desktops (1024px and above)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Nitturi Harshini**
- LinkedIn: [harshini-nitturi](https://www.linkedin.com/in/harshini-nitturi)
- GitHub: [@harshini-nitturi](https://github.com/harshini-nitturi)

---

Made with ❤️ using React & Tailwind CSS
