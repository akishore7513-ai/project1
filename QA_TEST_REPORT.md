# QA & Production Audit Report — AK DESIGN STUDIO

**Project:** A. KISHORE | AK DESIGN STUDIO Portfolio  
**Repository:** `https://github.com/akishore7513-ai/project1`  
**Expected GitHub Pages URL:** `https://akishore7513-ai.github.io/project1/`  
**Audit Date:** 2026-12-31  
**Mode:** Static code audit + security/dependency audit + production build verification (no real form submissions, no Git commits/pushes performed).

---

## 1. Project Overview
React 18 + TypeScript + Vite 6 + Tailwind CSS 3.4 static portfolio with Three.js / React Three Fiber / Postprocessing 3D scene, GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion, and Lucide React icons. Deployed via GitHub Actions to GitHub Pages.

## 2. Files & Modules Audited
- **Root config:** `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `.gitignore`, `.env.example`, `README.md`
- **CI/CD:** `.github/workflows/deploy.yml`
- **Public assets:** `public/favicon.svg`, `public/robots.txt` *(added)*, `public/sitemap.xml` *(added)*, `public/404.html` *(added)*, `public/{images,videos,models,resume}/README.md`
- **Source modules (29 files):**
  - 20 components in `src/components/` (`About`, `AkMonogram`, `CameraRig`, `Contact`, `Education`, `Footer`, `Hero`, `HeroModel`, `Journey`, `LoadingScreen`, `MagneticButton`, `Manifesto`, `Navbar`, `ProjectModal`, `ProjectVisual`, `Resume`, `SceneCanvas`, `Services`, `Skills`, `WorkGallery`)
  - 5 data modules (`projectsData`, `servicesData`, `siteConfig`, `skillsData`, `socialLinks`)
  - 3 hooks (`useAmbientSound`, `useReducedMotion`, `useSmoothScroll`)
  - 1 utility (`utils/webgl.ts`), `src/styles/index.css`, `src/App.tsx`, `src/main.tsx`
- **Result:** **PASS** — Zero unused components, zero broken imports, zero merge conflict markers, zero `TODO`/`FIXME`/`console.log` statements.

## 3. Functional Audit Results (Static Verification)
| Feature | Status | Notes |
| :--- | :--- | :--- |
| Navigation menu, logo, scroll navigation, back-to-top | PASS (Static) | All 8 section IDs match `NAV_ITEMS` (`home`, `about`, `skills`, `services`, `projects`, `education`, `resume`, `contact`). Lenis + smooth-scroll fallback wired. |
| Hero showcase switcher & CTAs | PASS (Static) | Monogram / Avatar / Workspace tabs + Explore/Connect/Resume CTAs wired. |
| Skills category filters | PASS (Static) | `All`, `Programming`, `Web Development`, `Tools`, `Creative` filter logic verified. |
| Services cards & WhatsApp links | PASS (Static) | Uses `buildWhatsAppUrl` with encoded prefilled messages. |
| Projects gallery & modal carousel | PASS (Static) | Opens/closes on click & `Escape`; hides Live Demo / GitHub buttons when URLs are empty. |
| Resume preview, print & PDF export | PASS (Static) | `@media print` stylesheet targets `#printable-resume`; direct PDF activates once `resumePdfUrl` is set. |
| Sound toggle | PASS (Static) | Pure Web Audio API, defaults strictly to `false` (OFF), no autoplay. |
| Social / email / WhatsApp links | PASS (Static) | Email (`a.kishore7513@gmail.com`), WhatsApp (`+91 8148060421`), Instagram verified; LinkedIn & GitHub clearly marked as placeholders. |
| Contact form backend submission | WARNING | Form validation, honeypot, loading state, and honest error fallback work, but `SITE_CONFIG.formEndpoint` is empty until you add your Formspree endpoint. |
| Runtime click testing in live browser | NOT TESTED | Chrome remote debugging (`DevToolsActivePort`) was unavailable in this environment. |

## 4. UI/UX & Brand Consistency
- **Status:** PASS (Static)
- Palette (`#07080C` obsidian, `#101116` secondary, `#D4AF37` / `#F3D982` metallic gold, `#38BDF8` electric cyan, `#F4F4F6` ivory) and fonts (`Syne`, `Inter`, `JetBrains Mono`) are consistently applied across components and `tailwind.config.js`.
- Editable placeholders (profile photo, showreel video, project previews, resume PDF, LinkedIn/GitHub URLs) are clearly labeled — no fabricated testimonials, stats, clients, or achievements.

## 5. Responsive Audit (320px–1920px)
- **Code Status:** PASS (Static) — Mobile-first Tailwind breakpoints, `overflow-x: clip` on `html`/`body`, responsive navbar drawer below `lg`, fluid grids across `320px–1920px`, adaptive WebGL scale & particle counts on narrow viewports.
- **Visual Viewport Testing (`320, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440, 1920`):** NOT TESTED in a live browser (Chrome remote debugging unavailable).

## 6. 3D & Animation Audit
- **Status:** PASS (Static)
- `SceneCanvas` is lazy-loaded via `React.lazy` + `Suspense`, DPR capped at `1.5`, WebGL `ErrorBoundary` + CSS fallback included, `EffectComposer` (Bloom + Vignette, `multisampling={0}`) disabled on mobile/low-power devices and when `prefers-reduced-motion` is enabled.
- `HeroModel` disposes `geoA`, `geoK`, and `particleGeometry` on unmount.
- `SceneCanvas` now cleans up the `webglcontextlost` event listener on unmount *(fixed)*.
- `GSAP` `ScrollTrigger` reading-progress rail uses `gsap.context()` and reverts on unmount; Lenis unsubscribes and destroys cleanly.
- Live FPS / GPU frame-time profiling: NOT TESTED (browser unavailable).

## 7. Performance Audit
- **Production Bundle Sizes (`vite build`, 6.10s):**
  - `dist/index.html`: **3.37 kB** (gzip **1.27 kB**)
  - `dist/assets/index-*.css`: **45.05 kB** (gzip **8.42 kB**)
  - `dist/assets/SceneCanvas-*.js`: **10.87 kB** (gzip **3.80 kB**, lazy chunk)
  - `dist/assets/postfx-vendor-*.js`: **69.14 kB** (gzip **16.98 kB**)
  - `dist/assets/react-vendor-*.js`: **134.67 kB** (gzip **43.23 kB**)
  - `dist/assets/index-*.js`: **169.12 kB** (gzip **47.69 kB**)
  - `dist/assets/motion-vendor-*.js`: **219.98 kB** (gzip **75.59 kB**)
  - `dist/assets/three-vendor-*.js`: **817.52 kB** (gzip **219.89 kB**)
- **Assessment:** PASS on code splitting & lazy loading; WARNING on `three-vendor` weight (~220 kB gzipped, expected for full Three.js + R3F).
- **Lighthouse Scores (Performance / Accessibility / Best Practices / SEO):** NOT TESTED (no live browser / Lighthouse session available).

## 8. SEO Audit
- **Status:** PASS (Static) after fixes
- Page title, meta description, canonical URL, Open Graph tags, Twitter metadata, SVG favicon, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and `404.html` are all present and included in `dist/`.
- Fixed duplicate `<h1>` in `LoadingScreen.tsx` so the app now has **exactly 1 `<h1>`** (`Hero.tsx`).
- **Minor WARNING:** No `og:image` / `twitter:image` asset exists yet (add a real `1200x630` preview image in `public/images/` and reference it in `index.html`).

## 9. Security Audit
- **Production Dependencies (`npm audit --omit=dev`):** **PASS — 0 vulnerabilities found.**
- **Secret & XSS Scan:** **PASS** — Zero API keys, tokens, `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, or insecure `http://` links found in `src/`.
- **External Links:** **PASS** — All 14 `target="_blank"` anchors updated to explicit `rel="noopener noreferrer"`.
- **`.env.example`:** **WARNING** — Contains empty `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` template keys not used by this static app (no secrets exposed; safe to trim if unused).
- **Clipboard fallback:** `Contact.tsx` retains `document.execCommand('copy')` only as a fallback when `navigator.clipboard.writeText` is unavailable.

## 10. Accessibility Audit
- **Status:** PASS (Static) — Semantic landmarks, skip-to-content link, keyboard `Escape` handling for mobile drawer & modal, visible `:focus-visible` outlines, reduced-motion support, `aria-current`/`aria-pressed`/`aria-expanded`, single `<h1>`.
- **Fixed:** Added `aria-invalid`, `aria-describedby`, and `role="alert"` error announcements on Contact form inputs (`Contact.tsx`).
- **Automated Axe / Screen-Reader / Contrast Audit:** NOT TESTED (browser unavailable).

## 11. Contact Form Testing
- **Static Checks:** **PASS** — Required-field validation, email regex check, honeypot anti-spam field, loading spinner + disabled button, honest error fallback with Email/WhatsApp shortcuts.
- **Fixed:** Added explicit `if (status === 'submitting') return;` guard inside `handleSubmit` to prevent rapid keyboard duplicate submissions.
- **Live Submission Test:** NOT TESTED (intentionally skipped — no real messages sent, and `formEndpoint` is not yet configured).

## 12. Browser Compatibility
- **Google Chrome / Microsoft Edge / Firefox (desktop & mobile):** NOT TESTED in this environment (Chrome DevTools remote debugging `DevToolsActivePort` not enabled).

## 13. Build & Scripts Results
`package.json` scripts present: `dev`, `build`, `preview`, `typecheck` (note: `lint` and `test` scripts do not exist).
- `npm.cmd run typecheck` (`tsc --noEmit`): **PASS** (0 errors)
- `npm.cmd run build` (`tsc --noEmit && vite build`): **PASS** (6.10s; all assets & SEO files present in `dist/`)
- `npm.cmd run lint`: NOT TESTED (script not configured)
- `npm.cmd run test`: NOT TESTED (script not configured)

## 14. Git & GitHub Pages Audit
- **Branch:** `main` (clean working tree prior to this audit's fixes)
- **Remote:** `origin -> https://github.com/akishore7513-ai/project1.git`
- **Latest commit:** `2125c17 Resolve GitHub merge conflicts`
- **Workflow:** `.github/workflows/deploy.yml` uses `actions/checkout@v4`, `setup-node@v4` (Node 20), `npm ci`, `npm run build` (`VITE_BASE_PATH: './'`), `upload-pages-artifact@v3`, and `deploy-pages@v4`.
- **GitHub Pages Live URL / Deployment Run:** NOT TESTED (no commits or pushes made during this audit, per instructions).
- **Fixed:** Added `public/404.html` matching brand design with `/project1/` home link.

## 15. Bugs Discovered & Fixed
| Severity | Issue | Fix Applied |
| :--- | :--- | :--- |
| HIGH (SEO/A11y) | Duplicate `<h1>` while `LoadingScreen` is mounted | Changed `LoadingScreen.tsx` brand heading from `<h1>` to `<p>` (single `<h1>` in `Hero.tsx`). |
| MEDIUM (SEO/GH Pages) | Missing `canonical`, `og:url`, JSON-LD, `robots.txt`, `sitemap.xml`, `404.html` | Added meta + `Person` schema in `index.html` and created `public/robots.txt`, `public/sitemap.xml`, and `public/404.html`. |
| MEDIUM (A11y/Form) | Contact form lacked `aria-invalid`/`aria-describedby`/`role="alert"` and in-handler double-submit guard | Added all ARIA attributes and `if (status === 'submitting') return;` in `Contact.tsx`. |
| LOW (Security) | External links used `rel="noreferrer"` without explicit `noopener` | Updated all 14 `target="_blank"` anchors across 6 components to `rel="noopener noreferrer"`. |
| LOW (Memory) | `webglcontextlost` listener in `SceneCanvas.tsx` not removed on unmount | Stored cleanup callback in `canvasCleanupRef` and invoked on unmount. |

## 16. Remaining Issues / Warnings
1. `@react-three/drei` (`^9.117.3`) is listed in `package.json` but currently unused in `src/` (tree-shaken out of `dist/`, 0 prod vulnerabilities). Keep if you plan to add `useGLTF`/`Environment` later, or remove to speed up `npm install`.
2. `.env.example` lists unused `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` placeholders (empty, no secret leak).
3. `SITE_CONFIG.formEndpoint` is empty — configure Formspree to enable live email delivery.
4. Placeholder media/links remain to be filled in with real assets (`profile.webp`, showreel MP4, project screenshots, `A_Kishore_Resume.pdf`, `og:image`, LinkedIn/GitHub URLs).
5. Live browser, responsive viewport, Lighthouse, and cross-browser tests require running locally or enabling Chrome remote debugging.

## 17. Recommendations
1. Run `npm.cmd run dev` locally and visually verify mobile (`390px`), tablet (`768px`), and desktop (`1280px`/`1440px`) + run Lighthouse in Chrome DevTools.
2. Add a `1200x630` `og-preview.jpg` in `public/images/` and wire `og:image` + `twitter:image` in `index.html`.
3. Configure your Formspree endpoint in `src/data/siteConfig.ts` and test one real submission.
4. When satisfied, review `git status` / `git diff`, commit, and push to `main` to trigger GitHub Pages deployment.
