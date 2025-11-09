# Content Update Guide

This guide helps you update the website content easily through JSON files.

## 📝 Quick Updates

### Update Hero Section

Edit `src/data/content.json`:

```json
{
  "hero": {
    "tagline": "Your new tagline here",
    "intro": "Your intro paragraph",
    "ctaPrimary": "Button Text 1",
    "ctaSecondary": "Button Text 2"
  }
}
```

### Add a New Project

Edit `src/data/projects.json` and add:

```json
{
  "id": "unique-project-id",
  "name": "Project Name",
  "description": "Brief description (1-2 lines)",
  "category": "web",  // Options: web, poster, carousel, logo, video
  "tools": ["React", "TypeScript", "TailwindCSS"],
  "thumbnail": "/assets/projects/your-image.jpg",
  "liveLink": "https://your-live-site.com",  // Optional
  "demoLink": "https://your-demo.com"  // Optional
}
```

### Update Services

Edit `src/data/services.json`. Each service needs:

- `id`: Unique identifier
- `name`: Service name
- `category`: One of: development, ai-automation, design, video-media, consulting
- `description`: 2-3 sentence description
- `icon`: Icon identifier (code, mobile, cloud, chat, workflow, ai, design, logo, poster, carousel, video, motion, strategy, api)

### Update Skills

Edit `src/data/skills.json`. Structure:

```json
{
  "frontend": ["React", "TypeScript", ...],
  "backend": ["Node.js", "Python", ...],
  "design": ["Figma", "Photoshop", ...],
  "ai": ["OpenAI API", "LangChain", ...],
  "tools": ["Git", "Docker", ...]
}
```

### Update Contact Information

Edit `src/data/content.json`:

```json
{
  "contact": {
    "email": "your-email@example.com",
    "socialLinks": {
      "instagram": "https://instagram.com/yourhandle",
      "linkedin": "https://linkedin.com/company/yourcompany",
      "github": "https://github.com/yourhandle",
      "youtube": "https://youtube.com/@yourhandle"
    }
  }
}
```

### Update About Section

Edit `src/data/content.json`:

```json
{
  "about": {
    "brandStory": "Your brand story here...",
    "founderIntro": "Founder introduction here..."
  }
}
```

## 🖼️ Adding Images

1. Place project images in `public/assets/projects/`
2. Use descriptive filenames (e.g., `web-app-name.jpg`)
3. Optimize images before adding (recommended: under 500KB)
4. Recommended dimensions: 1200x800px (16:9 ratio)
5. Update the `thumbnail` path in `projects.json`

## 🎨 Brand Colors

Current brand colors are defined in `tailwind.config.js`:

- **Cyber Blue**: `#00D3C4`
- **Deep Navy**: `#031E2E`

To change colors, update the `tailwind.config.js` file and `src/styles/globals.css`.

## 🔄 After Making Changes

1. Save the JSON files
2. The dev server will auto-reload (if running)
3. For production, rebuild: `npm run build`

## 💡 Tips

- Keep descriptions concise and action-oriented
- Use consistent naming for project IDs
- Test the site after major content updates
- Backup JSON files before bulk changes

---

For technical changes, refer to the main README.md file.

