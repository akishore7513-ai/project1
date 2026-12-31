# A. KISHORE | AK DESIGN STUDIO — 3D Cinematic Portfolio

An ultra-premium, interactive 3D cinematic personal portfolio built for **A. Kishore** (`AK DESIGN STUDIO`) using **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP + ScrollTrigger**, **Lenis Smooth Scroll**, **Framer Motion**, and **Lucide React**.

> **Tagline:** `CREATIVITY | DEVELOPMENT | TECHNOLOGY | AI`

---

## Features Implemented

- **Cinematic Opening Sequence (`LoadingScreen.tsx`)** — Short 00%–100% progress animation, converging particles, metallic AK monogram with golden light sweep, instant **Skip**, reduced-motion support, and graceful exit into the hero.
- **Persistent 3D Background (`SceneCanvas.tsx`, `HeroModel.tsx`, `CameraRig.tsx`)** — Procedural dark obsidian monolith, extruded metallic gold **AK** sculpture, holographic cyan/gold rings, orbiting holographic avatar & workspace nodes, floating dust particles, scroll-driven camera dolly/orbit, mouse parallax, DPR capped at `1.5`, mobile optimization, and CSS fallback when WebGL is unavailable.
- **Floating Glassmorphism Navbar (`Navbar.tsx`)** — Active section tracking, smooth scrolling via Lenis, responsive mobile drawer, and opt-in Web Audio ambient sound toggle (**defaults strictly to OFF**).
- **Hero, About & Manifesto Acts** — Animated role ticker, interactive showcase switcher (Monogram / Avatar / Workspace), editable portrait frame, and 16:9 Creative Manifesto showreel with chapter controls and replaceable video source.
- **Technical Skills Universe (`Skills.tsx`)** — Category filter tabs (`All`, `Programming`, `Web Development`, `Tools`, `Creative`), clearly marked `Learning` and `Practicing` stages, and mouse-tracking spotlight cards.
- **Services (`Services.tsx`)** — Four interactive 3D tilt service cards with pre-filled WhatsApp enquiry buttons.
- **Selected Works & Project Modal (`WorkGallery.tsx`, `ProjectModal.tsx`)** — Featured cards for **FitBuddy**, **Comic Craft**, **KISHORE AI**, and **AK Design Studio** with detail modal, gallery carousel, challenge/solution breakdown, genuine status badges, and conditional Live Demo / GitHub links (hidden until real URLs are added).
- **Education & Development Journey (`Education.tsx`, `Journey.tsx`)** — Academic timeline for BCA at Lakshmi Bangaru Arts & Science College and vertical learning/project journey clearly separated from employment.
- **Print-Ready Resume (`Resume.tsx`)** — Clean resume preview with `@media print` stylesheet and replaceable PDF download support.
- **Contact Form (`Contact.tsx`)** — Required-field & email validation, honeypot spam protection, configurable external Formspree endpoint (no exposed API keys), honest error/success messaging, one-click clipboard email copy toast, WhatsApp chat link, Instagram link, and placeholders for LinkedIn/GitHub.
- **GitHub Pages Deployment** — Relative Vite base path (`./`) and `.github/workflows/deploy.yml` for zero-config static deployment.

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD deployment
├── public/
│   ├── favicon.svg                # Metallic gold AK favicon
│   ├── images/                    # Drop real photos & project thumbnails here
│   ├── videos/                    # Drop optional showreel MP4/WebM here
│   ├── models/                    # Optional future GLB/GLTF models
│   └── resume/                    # Drop A_Kishore_Resume.pdf here
├── src/
│   ├── components/
│   │   ├── AkMonogram.tsx
│   │   ├── About.tsx
│   │   ├── CameraRig.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroModel.tsx
│   │   ├── Journey.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── Manifesto.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── Resume.tsx
│   │   ├── SceneCanvas.tsx
│   │   ├── Services.tsx
│   │   ├── Skills.tsx
│   │   └── WorkGallery.tsx
│   ├── data/
│   │   ├── projectsData.ts
│   │   ├── servicesData.ts
│   │   ├── siteConfig.ts
│   │   └── socialLinks.ts
│   ├── hooks/
│   │   ├── useAmbientSound.ts
│   │   ├── useReducedMotion.ts
│   │   └── useSmoothScroll.ts
│   ├── styles/index.css
│   ├── utils/webgl.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell where script execution policy restricts `npm.ps1`, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

Build & type-check for production:

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Customizing Content & Placeholders

All editable details are centralized inside `src/data/`:

1. **Portrait, Showreel, Resume PDF & Contact Form Endpoint** (`src/data/siteConfig.ts`):
   - `profileImageUrl`: set to `'./images/profile.webp'` after adding your portrait.
   - `showreelVideoUrl`: set to `'./videos/showreel.mp4'` after adding your video.
   - `resumePdfUrl`: set to `'./resume/A_Kishore_Resume.pdf'` after adding your PDF.
   - `formEndpoint`: paste your public Formspree endpoint (e.g., `'https://formspree.io/f/yourFormId'`). Never commit private keys.
2. **Social Links** (`src/data/socialLinks.ts`):
   - Fill in `linkedin` and `github` URLs when ready.
3. **Projects** (`src/data/projectsData.ts`):
   - Add `thumbnailUrl`, `liveDemoUrl`, and `githubUrl` as each project is published.
4. **Skills & Services** (`src/data/skillsData.ts`, `src/data/servicesData.ts`):
   - Update descriptions, levels, or optional proficiency values directly.

---

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as the default branch.
2. In your repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push any commit (or run the workflow manually via **Actions → Deploy Portfolio to GitHub Pages → Run workflow**).
5. Your site will be published automatically from the `dist/` artifact.
