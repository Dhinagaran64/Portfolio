# Dhinagaran R — Portfolio

A premium, dark-mode developer portfolio built with React 19, Vite, Tailwind CSS v4, and Framer Motion.

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion
- lucide-react + react-icons

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    layout/        Navbar, Footer
    hero/           Hero section: API terminal, floating tech cards, stats, scroll indicator
    about/          About section: highlight timeline, info cards
    skills/         Technology showcase cards, grouped by category
    experience/      Vertical experience timeline
    caseStudies/    Enterprise case study spreads
    contact/        Contact info cards + client-side contact form
    ui/             Shared primitives: AuroraBackground, Loader, ScrollProgress,
                    ThemeToggle, BackToTop, Badge, SectionHeading
  data/             Content: profile, skills, experience, case studies, nav links
  hooks/            useScrollProgress, useActiveSection, useRotatingText, useCountUp
  utils/            Small helpers (classnames, scroll-to)
  index.css         Tailwind v4 theme tokens, global styles, custom animations
public/
  resume.pdf        Downloadable resume (edit content in the source, or replace this file)
  favicon.svg
```

## Customizing Content

All editable content lives in `src/data/`:

- `profile.js` — name, role, summary, stats, career highlights, info cards
- `skills.js` — technology groups and cards
- `experience.js` — work history timeline
- `caseStudies.js` — case study write-ups
- `nav.js` — navigation links

## Notes

- The contact form opens the visitor's email client via a `mailto:` link — no backend is required.
- Replace `public/resume.pdf` with your own resume file (keep the same filename, or update `resumeUrl` in `src/data/profile.js`).
- Update the GitHub and LinkedIn URLs in `src/data/profile.js`.
