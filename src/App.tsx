import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar, NAV_ITEMS } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Manifesto } from './components/Manifesto';
import { Skills } from './components/Skills';
import { Services } from './components/Services';
import { WorkGallery } from './components/WorkGallery';
import { Education } from './components/Education';
import { Journey } from './components/Journey';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSmoothScroll, scrollToSection } from './hooks/useSmoothScroll';
import { useAmbientSound } from './hooks/useAmbientSound';

// Lazy-load heavy Three.js canvas so initial DOM shell paints immediately
const SceneCanvas = lazy(() =>
  import('./components/SceneCanvas').then((mod) => ({ default: mod.SceneCanvas }))
);

export function App() {
  const reducedMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const { soundEnabled, toggleSound } = useAmbientSound();
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Enable Lenis smooth scrolling only after intro completes and when reduced motion is off
  const lenisRef = useSmoothScroll({ enabled: introDone && !reducedMotion });

  const handleNavigate = useCallback(
    (sectionId: string) => {
      setActiveSection(sectionId);
      scrollToSection(sectionId, lenisRef.current, reducedMotion);
    },
    [lenisRef, reducedMotion]
  );

  // Track active navigation section reliably via IntersectionObserver
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll only while the brief cinematic intro overlay is displayed
  useEffect(() => {
    if (!introDone) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone]);

  // GSAP ScrollTrigger cinematic reading-progress bar (respects reduced motion & cleans up)
  useEffect(() => {
    if (!introDone || reducedMotion || !progressBarRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#main-content',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07080C] text-[#F4F4F6]">
        {/* Persistent Three.js 3D Background with graceful CSS fallback */}
        <Suspense
          fallback={
            <div className="pointer-events-none fixed inset-0 z-0 bg-[#07080C]" aria-hidden="true" />
          }
        >
          <SceneCanvas reducedMotion={reducedMotion} />
        </Suspense>

        {/* Cinematic Opening Sequence */}
        {!introDone && (
          <LoadingScreen
            reducedMotion={reducedMotion}
            onComplete={() => setIntroDone(true)}
          />
        )}

        {/* Accessible Skip-to-Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#07080C]"
        >
          Skip to main content
        </a>

        {/* Scroll-linked GSAP Progress Rail */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#D4AF37] via-[#F3D982] to-[#38BDF8]"
        />

        {/* Floating Navigation */}
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />

        {/* Main Editorial & Interactive Acts */}
        <main id="main-content" className="relative z-10">
          <Hero onNavigate={handleNavigate} reducedMotion={reducedMotion} />
          <About onNavigate={handleNavigate} reducedMotion={reducedMotion} />
          <Manifesto reducedMotion={reducedMotion} />
          <Skills reducedMotion={reducedMotion} />
          <Services reducedMotion={reducedMotion} />
          <WorkGallery reducedMotion={reducedMotion} />
          <Education reducedMotion={reducedMotion} />
          <Journey reducedMotion={reducedMotion} />
          <Resume reducedMotion={reducedMotion} />
          <Contact reducedMotion={reducedMotion} />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

export default App;
