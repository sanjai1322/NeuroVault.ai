# Assets Directory Structure

This directory contains all static assets for the NeuroVault website.

## Directory Structure

```
public/assets/
├── logos/
│   ├── logo-main.svg (or .png)
│   ├── logo-dark.svg (or .png)
│   └── logo-light.svg (or .png)
├── projects/
│   ├── web-1.jpg
│   ├── web-2.jpg
│   ├── poster-1.jpg
│   ├── carousel-1.jpg
│   ├── logo-1.jpg
│   └── video-1.jpg
├── icons/
│   └── (Service icons and other icons)
└── backgrounds/
    └── (Background textures, gradients, etc.)
```

## Asset Requirements

### Logos
- **Format**: SVG (preferred) or PNG
- **Dimensions**: 
  - Main logo: 200x60px (or scalable SVG)
  - Dark version: For light backgrounds
  - Light version: For dark backgrounds
- **Naming**: `logo-main.svg`, `logo-dark.svg`, `logo-light.svg`

### Project Images
- **Format**: JPG or PNG
- **Dimensions**: 1200x800px (16:9 ratio recommended)
- **File Size**: Optimized, under 500KB per image
- **Naming**: Descriptive names like `web-project-name.jpg`

### Icons
- **Format**: SVG (preferred) or PNG
- **Dimensions**: 64x64px or scalable SVG
- **Style**: Consistent with brand identity

### Backgrounds
- **Format**: JPG, PNG, or video (MP4/WebM)
- **Dimensions**: 1920x1080px or higher for full-screen backgrounds
- **File Size**: Optimized for web

## Image Optimization

Before adding images:
1. Compress images using tools like TinyPNG or ImageOptim
2. Use WebP format when possible for better compression
3. Provide responsive images for different screen sizes
4. Lazy load images in the code

## Placeholder Images

Currently using placeholder divs with gradients. Replace with actual images when available.

