# Stoiceth Portfolio — Version 2

Personal portfolio of **Stoiceth (Zeth Laurence Manalo)** — freelance video editor, storyteller, and motion graphics creator.

This is **Version 2**, with its own repository and its own Vercel deployment, separate from Version 1.

- **Repo:** https://github.com/Stoiceth/stoiceth-portfolio-v2
- **Live:** https://stoiceth-portfolio-v2.vercel.app

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- react-icons

## Development

```bash
npm install
npm run dev      # start local dev server
npm run build    # production build to dist/
npm run preview  # preview production build
```

## Project Structure

```
public/
  images/         optimized WebP images + OG cover
  logos/          editing software logos
  previews/       compressed preview clips
  works/          portfolio card covers
  resume.pdf      downloadable resume
  favicon.png, apple-touch-icon.png, robots.txt, sitemap.xml
src/
  App.jsx         app shell, theme state, scrollspy
  theme.js        accent palettes (CSS variable driven)
  data/
    portfolio.js  single source of truth for services, works, tools, stats
  components/
    Intro.jsx        once-per-session intro with skip + reduced-motion support
    Navbar.jsx       glass navbar + mobile menu
    Hero.jsx         hero with spotlight/parallax portrait
    About.jsx        bio, stats, resume download
    Services.jsx     service cards + tools marquee
    Works.jsx        featured works, quick links, project modal
    Contact.jsx      contact info, form (Web3Forms), socials, footer
    Atmosphere.jsx   background orbs, mouse glow, cursor follower
    AccentPicker.jsx accent color switcher (red / blue / purple / emerald)
    ScrollProgress.jsx, ScrollToTop.jsx
    ui/LazyVideo.jsx IntersectionObserver-based lazy video loading
```

## Notes

- **Accent colors** are driven by `--accent-rgb` / `--accent-strong-rgb` CSS variables set on the app root, so new accents only need an entry in `src/theme.js`.
- **Videos** are lazy-loaded only when they approach the viewport; the large background video is never fetched on initial page load.
- **Reduced motion** is respected (CSS media query, `MotionConfig`, intro skipped).
- **Work projects** live in `src/data/portfolio.js` — currently the 5 preview clips are reused across categories, so replace them with unique project clips as they become available.
- **Resume** at `public/resume.pdf` was generated from the portfolio content; replace it with your full resume whenever you like.
