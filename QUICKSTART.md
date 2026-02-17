# 🚀 Quick Start Guide - devNexus Portfolio

## Prerequisites

- Node.js 16+ and npm installed
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React 18.3.1
- TypeScript 5.8.3
- GSAP 3.14.2
- Tailwind CSS 3.4.17
- Vite 5.4.19
- And all other dependencies

### 2. Start Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

Production files will be in the `dist/` folder.

### 4. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
devNexus-Portfolio/
├── src/
│   ├── components/
│   │   ├── Hero.tsx           # 3D hero with Spline
│   │   ├── About.tsx          # About section
│   │   ├── Projects.tsx       # 5 project cards ✅
│   │   ├── Contact.tsx        # Contact form
│   │   ├── Navbar.tsx         # Navigation
│   │   ├── Footer.tsx         # Footer
│   │   └── Preloader.tsx      # Loading screen
│   ├── assets/                # Project images
│   ├── pages/
│   │   └── Index.tsx          # Main page
│   ├── index.css              # Global styles
│   └── main.tsx               # App entry
├── public/                    # Static assets
├── index.html                 # HTML template
└── package.json               # Dependencies

```

## ✨ Key Features Included

### ✅ Featured Projects Section

The portfolio includes **5 fully designed project cards**:

1. **AI SaaS Dashboard** - React, GSAP, Node.js
2. **Luxury E-Commerce Website** - Next.js, Stripe, Tailwind
3. **Crypto Landing Page** - Web3.js, GSAP
4. **3D Interactive Portfolio** - Three.js, GSAP
5. **Branding Agency Website** - HTML, CSS, JavaScript

Each card features:
- Project image with hover zoom
- Title and description
- Tech stack tags
- Call-to-action button
- Glassmorphic design
- Neon glow on hover
- GSAP scroll animations

### 🎨 Design System

- **Glassmorphism**: Frosted glass cards with backdrop blur
- **Neon Accents**: Violet and cyan gradients
- **Dark Theme**: Deep space background
- **Smooth Animations**: GSAP-powered scroll triggers
- **Responsive**: Mobile-first design

### 🎬 Animations

- Hero text entrance with blur effect
- Scroll-triggered section reveals
- Staggered project card animations
- Hover effects on all interactive elements
- Floating ambient glow orbs

## 🎯 Customization Guide

### Change Brand Name

Edit `src/components/Navbar.tsx` and `src/components/Hero.tsx`:

```tsx
// Change "devNexus" to your name
<span className="neon-text">YourName</span>
```

### Update Projects

Edit `src/components/Projects.tsx`:

```tsx
const projects = [
  {
    title: "Your Project",
    desc: "Your description",
    tech: ["Tech1", "Tech2"],
    img: yourImage,
    cta: "View Project",
  },
  // Add more projects...
];
```

### Modify Colors

Edit `src/index.css` CSS variables:

```css
:root {
  --neon-violet: 263 90% 65%;  /* Primary neon color */
  --neon-cyan: 190 100% 50%;   /* Secondary neon color */
  --background: 230 25% 3%;    /* Background color */
}
```

### Change 3D Scene

Edit `src/components/Hero.tsx`:

```tsx
<spline-viewer
  url="YOUR_SPLINE_URL_HERE"
/>
```

Get your Spline URL from [spline.design](https://spline.design)

### Update Contact Info

Edit `src/components/Contact.tsx` and `src/components/Footer.tsx`:

```tsx
// Update social links
{ icon: Github, href: "https://github.com/yourusername" }
{ icon: Linkedin, href: "https://linkedin.com/in/yourusername" }
{ icon: Mail, href: "mailto:your@email.com" }
```

## 🖼️ Adding Your Own Images

Replace images in `src/assets/`:

- `profile.jpg` - Your profile photo
- `project-1.jpg` through `project-6.jpg` - Project screenshots

Recommended image sizes:
- Profile: 400x400px (square)
- Projects: 800x600px (4:3 ratio)

## 🎨 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run test         # Run tests once
npm run test:watch   # Run tests in watch mode
```

## 🌐 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Deploy to Netlify

1. Push code to GitHub
2. Connect repo in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Deploy to GitHub Pages

```bash
npm run build
# Upload dist/ folder to gh-pages branch
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

### Dependencies Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Check for TypeScript errors
npm run lint
```

## 📚 Documentation

- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [GSAP Docs](https://greensock.com/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vitejs.dev/guide/)

## 💡 Tips

1. **Performance**: Images are lazy-loaded for better performance
2. **SEO**: Update meta tags in `index.html`
3. **Analytics**: Add Google Analytics in `index.html`
4. **Forms**: Connect contact form to backend or service like Formspree
5. **Testing**: Run `npm run test` before deploying

## 🎉 You're Ready!

Your futuristic premium portfolio is ready to go! The Featured Projects section is fully populated with 5 project cards, all animations are working, and the design is production-ready.

Run `npm run dev` and visit `http://localhost:5173` to see it in action!

---

**Need Help?** Check the main README.md or PORTFOLIO_FEATURES.md for detailed feature documentation.
