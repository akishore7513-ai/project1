# Production Readiness Checklist — AK DESIGN STUDIO

**Project:** A. KISHORE | AK DESIGN STUDIO  
**Repository:** `https://github.com/akishore7513-ai/project1`  
**Status Legend:** `PASS` | `WARNING` | `NOT TESTED`

## Build, Code Quality & Security
- [x] `PASS` — TypeScript strict check (`npm.cmd run typecheck`) passes with 0 errors
- [x] `PASS` — Production Vite build (`npm.cmd run build`) succeeds with clean code splitting
- [x] `PASS` — Zero production dependency vulnerabilities (`npm.cmd audit --omit=dev`)
- [x] `PASS` — Zero exposed API keys, secrets, XSS sinks, or merge conflict markers
- [x] `PASS` — All external `target="_blank"` links use `rel="noopener noreferrer"`
- [x] `PASS` — Single semantic `<h1>` on page; `LoadingScreen` uses `<p>`
- [x] `PASS` — Contact form validation, honeypot, ARIA error states, and duplicate-submit guard in place
- [x] `PASS` — `webglcontextlost`, `HeroModel` geometries, GSAP `ScrollTrigger`, and Lenis clean up properly
- [ ] `WARNING` — `@react-three/drei` in `package.json` is unused (safe, tree-shaken; remove only if unwanted)
- [ ] `WARNING` — `.env.example` lists unused empty `VITE_SUPABASE_*` variables

## SEO & GitHub Pages Deployment
- [x] `PASS` — Title, meta description, Open Graph, Twitter tags, SVG favicon present
- [x] `PASS` — `canonical` URL, `og:url`, and JSON-LD `Person` schema added
- [x] `PASS` — `public/robots.txt`, `public/sitemap.xml`, and brand-styled `public/404.html` copied to `dist/`
- [x] `PASS` — Relative base path (`./`) and `.github/workflows/deploy.yml` configured for GitHub Pages
- [ ] `WARNING` — Add a `1200x630` Open Graph image (`og:image` / `twitter:image`) when available
- [ ] `NOT TESTED` — GitHub Actions live deployment (waiting for your commit & push approval)

## Content Placeholders to Replace Before Launch
- [ ] `WARNING` — Upload portrait photo (`public/images/profile.webp`) and set `profileImageUrl` in `src/data/siteConfig.ts`
- [ ] `WARNING` — Upload project thumbnails and add real `liveDemoUrl` / `githubUrl` links in `src/data/projectsData.ts`
- [ ] `WARNING` — Upload `public/resume/A_Kishore_Resume.pdf` and set `resumePdfUrl` in `src/data/siteConfig.ts`
- [ ] `WARNING` — Add optional showreel video (`public/videos/showreel.mp4`) if desired
- [ ] `WARNING` — Set public Formspree `formEndpoint` in `src/data/siteConfig.ts` to activate live contact submissions
- [ ] `WARNING` — Add real LinkedIn and GitHub profile URLs in `src/data/socialLinks.ts`

## Live Browser & Performance Verification (Pending)
- [ ] `NOT TESTED` — Chrome / Edge / Firefox desktop & mobile rendering check
- [ ] `NOT TESTED` — Responsive check at `320px`–`1920px` in live browser
- [ ] `NOT TESTED` — Lighthouse audit (targets: Perf 90+, A11y 95+, Best Practices 95+, SEO 95+)
- [ ] `NOT TESTED` — Live contact form submission (test once Formspree endpoint is configured)
