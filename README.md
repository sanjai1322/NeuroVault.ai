# NeuroVault.ai Website

A modern, responsive portfolio website built with React, TypeScript, TailwindCSS, and Framer Motion.

## 🚀 Features

- **Fully Responsive** - Mobile-first design that works on all devices
- **Smooth Animations** - Scroll-triggered animations and transitions using Framer Motion
- **Dynamic Content** - Easy content management via JSON files
- **SEO Optimized** - Meta tags, sitemap, and structured content
- **Modern UI** - Futuristic design with glow effects and gradients
- **Contact Form** - Validated contact form with error handling
- **Project Showcase** - Filterable portfolio with category support

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Vercel** - Deployment platform (ready)

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 📁 Project Structure

```
neurovault.ai/
├── public/
│   ├── assets/          # Static assets (logos, images, icons)
│   ├── sitemap.xml      # SEO sitemap
│   └── robots.txt       # SEO robots file
├── src/
│   ├── components/      # React components
│   │   ├── Layout/      # Navigation, Footer, Layout
│   │   ├── Hero/        # Hero section
│   │   ├── Works/       # Portfolio section
│   │   ├── Services/    # Services section
│   │   ├── About/       # About section
│   │   └── Contact/     # Contact section
│   ├── data/            # JSON data files
│   │   ├── projects.json
│   │   ├── services.json
│   │   ├── content.json
│   │   └── skills.json
│   ├── styles/          # Global styles
│   ├── types/           # TypeScript interfaces
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── package.json
├── tailwind.config.js   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── vercel.json          # Vercel deployment config
```

## 🎨 Brand Colors

- **Primary (Cyber Blue)**: `#00D3C4`
- **Secondary (Deep Navy)**: `#031E2E`
- **Aqua Gradient**: Linear gradient from `#00D3C4` to `#0097A7`

## 📝 Content Management

All content is managed through JSON files in `src/data/`:

- **projects.json** - Portfolio projects
- **services.json** - Service offerings
- **content.json** - Site-wide text content
- **skills.json** - Skills and tools list

### Adding a New Project

Edit `src/data/projects.json`:

```json
{
  "id": "project-id",
  "name": "Project Name",
  "description": "Project description",
  "category": "web",
  "tools": ["React", "TypeScript"],
  "thumbnail": "/assets/projects/project.jpg",
  "liveLink": "https://example.com"
}
```

### Updating Services

Edit `src/data/services.json` to add or modify services.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Vercel will auto-detect the Vite configuration
4. Deploy!

The `vercel.json` file is already configured for optimal deployment.

### Other Platforms

The build output is in the `dist/` folder after running `npm run build`. You can deploy this to any static hosting service.

## 🔧 Configuration

### Analytics

To add Google Analytics, edit `src/utils/analytics.ts` and uncomment the code, then add your GA Measurement ID.

### SEO

- Update meta tags in `index.html`
- Update `public/sitemap.xml` with your actual domain
- Update `public/robots.txt` if needed

### Social Links

Update social media links in `src/data/content.json` under `contact.socialLinks`.

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎯 Future Enhancements

- [ ] CMS integration (Sanity/Firebase)
- [ ] Dark/Light theme toggle
- [ ] Newsletter subscription
- [ ] Client testimonials slider
- [ ] AI chatbot integration
- [ ] 3D motion sections (Three.js)

## 📄 License

All rights reserved © 2024 NeuroVault

## 🤝 Support

For questions or support, contact: hello@neurovault.ai

---

**Built by Code. Powered by AI.** 🚀

