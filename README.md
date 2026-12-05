# Dhanith Randula Portfolio

Personal developer portfolio built with **React 18**, **Vite 6**, **Tailwind CSS v4**, and **react-icons**, featuring a dark frosted-glass layout, neon accents, and a scroll-driven hero animation.

## Features

- **Hero Section**: Smooth scroll-scrubbed `<canvas>` frame animation (`public/animation video/`) with neon-bordered social links (`GitHub`, `LinkedIn`, `Email`).
- **Tech Marquee**: Continuous scrolling technology strip.
- **Services**: Overview of web, mobile, and UI/UX capabilities.
- **Projects**: Expandable project list (`Show more projects` / `Show less`) with an interactive preview modal, image carousel (auto-advances every 50s), and technology tags.
- **Career Timeline**: Reverse-chronological experience and education timeline.
- **Skills**: Categorized technical skills with icons.
- **Certifications**: Expandable list of credentials with external verification links.
- **Contact**: Direct links for Email, WhatsApp, LinkedIn, GitHub, and a **Download CV** button (`/Dhanith_CV_SE.pdf`).

## Getting Started

```bash
npm install
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build locally
```

## Customization

Edit profile details, tech stack, services, projects, career timeline, skills, and certifications in `src/data.js`.
Static assets (background image, CV PDF, project screenshots, and hero animation frames) live in `public/`.
