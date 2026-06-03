# Portfolio

A modern, visually stunning single-page landing site built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- ✨ **Liquid Glass Design** - Custom glass morphism effects with subtle gradients
- 🎬 **Video Background** - Smooth looping video with fade transitions
- 🎯 **Responsive Design** - Mobile-first approach with Tailwind CSS
- ⚡ **Smooth Animations** - Powered by Framer Motion for scroll triggers and interactions
- 🎨 **Typography** - Google Fonts Instrument Serif for elegant serif text
- 🎭 **Component-Based** - Modular, reusable React components

## Project Structure

```
src/
├── pages/
│   └── Index.tsx          # Hero section with navbar
├── components/
│   ├── AboutSection.tsx        # About section with animations
│   ├── FeaturedVideoSection.tsx # Featured video with overlay
│   ├── PhilosophySection.tsx    # Philosophy section with two-column layout
│   └── ServicesSection.tsx      # Services cards with hover effects
├── App.tsx                # Main application component
├── main.tsx               # React entry point
└── index.css              # Global styles and Tailwind imports
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This will start the Vite dev server at `http://localhost:3000`.

### Build

```bash
npm run build
```

Builds the project for production to the `dist` folder.

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Instrument Serif** - Google Font

## Design Highlights

### Sections

1. **Hero** - Full-screen section with video background, navbar, and CTA
2. **About** - Introduction section with scroll animations
3. **Featured Video** - Large video showcase with info overlay
4. **Philosophy** - Two-column layout with video and text content
5. **Services** - Grid of service cards with hover effects

### Custom Styles

- **Liquid Glass** - A reusable component class with backdrop blur and gradient borders
- **Responsive Typography** - Text scales appropriately across device sizes
- **Gradient Overlays** - Subtle radial and linear gradients for depth

## License

MIT
