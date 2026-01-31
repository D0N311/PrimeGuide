# PrimeGuide Partners Website

This is the official website for PrimeGuide Partners, an award-winning, M/WBE-certified marketing and consulting agency serving hospitality, wellness, and retail brands.

## Tech Stack

- **React 19** (with hooks and functional components)
- **Vite** (for fast development and builds)
- **Tailwind CSS v4** (utility-first styling)
- **Framer Motion** (animations and interactive UI)
- **React Router DOM** (client-side routing)

## Features

- Modern, responsive, and accessible design
- Animated hero, testimonials, and statistics
- Interactive service categories and detailed service descriptions
- About, Services, Blog, and Contact pages
- Scroll-to-top on navigation
- SEO meta tags for each page
- Netlify-ready SPA routing

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Deploying to Netlify

This project includes a `netlify.toml` for automatic configuration.

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Netlify will use the build command `npm run build` and publish from the `dist` directory
4. SPA routing is handled with a redirect rule

## Folder Structure

- `src/` — Main source code
  - `pages/` — Page components (Home, About, Services, Contact, Blog)
  - `components/` — Reusable UI components
  - `assets/` — Images and static assets
- `public/` — Static files
- `netlify.toml` — Netlify configuration

## License

This project is for PrimeGuide Partners. All rights reserved.
