import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth Lenis scroll on desktop wheel devices while keeping native iOS/Android
 * momentum touch scrolling (`syncTouch: false`) for buttery mobile responsiveness.
 */
export function useLenis(disabled = false) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (disabled || prefersReduced) {
      document.documentElement.classList.remove('lenis');
      return undefined;
    }

    document.documentElement.classList.add('lenis');
    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);
    window.__lenisInstance = lenis;

    const rafTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      if (window.__lenisInstance === lenis) {
        delete window.__lenisInstance;
      }
      lenis.destroy();
      document.documentElement.classList.remove('lenis');
    };
  }, [disabled]);
}
