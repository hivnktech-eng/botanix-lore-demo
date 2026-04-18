# Botanix Lore | Premium Organic Skincare

A premium e-commerce experience for Botanix Lore, built with React, TypeScript, and Vite.

## 🚀 Deployment Guide

This project is optimized and ready for deployment on any static hosting platform.

### 1. Vercel (Recommended)
The easiest way to deploy is using Vercel:
1. Push your code to a GitHub repository.
2. Import the project into [Vercel](https://vercel.com).
3. Vercel will automatically detect Vite and use the `vercel.json` for routing.

### 2. Netlify
1. Push your code to GitHub.
2. Create a new site on [Netlify](https://www.netlify.com) from your repo.
3. The `netlify.toml` file handles the build command (`npm run build`) and directory (`dist`).

### 3. GitHub Pages
1. Install the `gh-pages` package: `npm install gh-pages --save-dev`.
2. Add `"predeploy": "npm run build"` and `"deploy": "gh-pages -d dist"` to your `scripts` in `package.json`.
3. Run `npm run deploy`.

## 🛠️ Tech Stack
- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Styling:** Vanilla CSS (Modern CSS variables & Flexbox/Grid)

## 📦 Features
- ✅ Fully Responsive Design
- ✅ Smooth Scroll Animations
- ✅ Dynamic Shopping Cart
- ✅ SEO Optimized Meta Tags
- ✅ Open Graph & Twitter Card support
- ✅ SPA Routing Configuration

## 🔧 Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📄 License
MIT

