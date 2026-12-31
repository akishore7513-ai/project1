import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseSmoothScrollOptions {
  enabled: boolean;
}

/**
 * Initializes Lenis smooth scrolling and synchronizes it accurately with GSAP ScrollTrigger.
 * Exposes the active Lenis instance via ref for programmatic smooth navigation.
 */
export function useSmoothScroll({ enabled }: UseSmoothScrollOptions) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const handleScroll = () => ScrollTrigger.update();
    lenis.on('scroll', handleScroll);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', handleScroll);
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  return lenisRef;
}

export function scrollToSection(id: string, lenis?: Lenis | null, reducedMotion = false) {
  const cleanId = id.replace(/^#/, '');
  const target = document.getElementById(cleanId);
  if (!target) return;

  if (lenis && !reducedMotion) {
    lenis.scrollTo(target, { offset: -72, duration: 1.1 });
  } else {
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
}
