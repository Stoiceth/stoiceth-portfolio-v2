# Stoiceth Portfolio — Version 2

Dual-path portfolio of **Stoiceth (Zeth Laurence Manalo)** — software developer and creative (video editing, motion graphics, pubmats).

Visitors first land on a split-screen **path chooser**, then enter either:

- **Software Dev** (`/software`) — projects, stack, services, case studies, contact
- **Creative Works** (`/creative`) — video editing, motion graphics, pubmats gallery, tools, contact

Each branch has its own accent theme, metadata, and a **Switch Path** button that returns to the chooser with a cinematic panel transition. This is **Version 2**, with its own repository and Vercel deployment, separate from Version 1.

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

## Routes

| Route       | Screen                                                        |
| ----------- | ------------------------------------------------------------- |
| `/`         | Split-screen path chooser (after the intro animation)         |
| `/software` | Software Development branch                                   |
| `/creative` | Creative Works branch                                         |

Routing uses the History API (no router dependency). `vercel.json` rewrites all paths to `index.html` so deep links work in production. Browser back/forward moves between the chooser and branches.

## Project Structure

```
public/
  images/         optimized WebP images + OG cover (dual-path split)
  logos/          editing software logos (incl. Canva, Photoshop)
  pubmats/        pubmat / poster gallery artwork
  software/       software project cover artwork
  previews/       compressed preview clips
  works/          portfolio card covers
  resume.pdf      downloadable resume (creative branch)
  favicon.png, apple-touch-icon.png, robots.txt, sitemap.xml
src/
  App.jsx         dual-path router + gate state machine, per-path accents, scrollspy, metadata
  theme.js        per-path accent palettes + storage helpers (CSS-variable driven)
  data/
    portfolio.js  creative branch content: services, works, pubmats, tools, stats, socials
    software.js   software branch content: projects, case studies, stack, services, profile
  components/
    Intro.jsx            once-per-session intro with skip + reduced-motion support
    Gate.jsx             split-screen path chooser + cinematic slide/expand/fade transitions
    BranchChrome.jsx     branch shell: skip link, scroll progress, atmosphere, accent picker, navbar
    Navbar.jsx           glass navbar, mobile menu, Switch Path button
    Hero.jsx             creative hero with spotlight/parallax portrait
    About.jsx            creative bio, stats, resume download
    Services.jsx         creative service cards + tools marquee
    Works.jsx            creative featured works, pubmats gallery + lightbox, project modal
    SoftwareHero.jsx     software hero with code-editor window + floating chips
    SoftwareAbout.jsx    terminal-style profile card
    SoftwareServices.jsx software service cards + tech stack marquee
    SoftwareProjects.jsx project cards + case-study modal
    Contact.jsx          contact form (Web3Forms) + socials; variants for both branches
    Atmosphere.jsx       background orbs, mouse glow, cursor follower
    AccentPicker.jsx     accent color switcher (persisted per path)
    ScrollProgress.jsx, ScrollToTop.jsx
    ui/LazyVideo.jsx     IntersectionObserver-based lazy video loading
```

## Notes

- **Per-path accents:** creative uses `stoicethAccent` (default red), software uses `stoicethAccentSoftware` (default blue). New accents only need an entry in `src/theme.js`.
- **Document metadata:** title, description, canonical, and Open Graph/Twitter tags are updated per route in `App.jsx` (`updateMeta`).
- **Placeholder artwork:** pubmat posters in `public/pubmats/`, software covers in `public/software/`, and `public/images/og-cover.jpg` were generated as placeholders — replace them with real work/screenshots whenever ready.
- **Videos** are lazy-loaded only when they approach the viewport; the large background video is never fetched on initial page load.
- **Reduced motion** is respected (CSS media query, `MotionConfig`, intro/gate transitions shortened).
- **Work projects** live in `src/data/portfolio.js` — currently the 5 preview clips are reused across categories; replace them with unique project clips as they become available.
- **Resume** at `public/resume.pdf` was generated from the portfolio content and is only offered on the creative branch.
