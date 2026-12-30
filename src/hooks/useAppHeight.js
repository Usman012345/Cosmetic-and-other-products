import { useEffect } from 'react';

/**
 * Tracks `visualViewport?.height || innerHeight` on resize and orientation changes
 * for accurate full-viewport sizing across iPhone Safari, Android, and desktop.
 */
export function useAppHeight() {
  useEffect(() => {
    const updateHeight = () => {
      const vh = window.visualViewport?.height || window.innerHeight;
      document.documentElement.style.setProperty('--app-height', `${Math.round(vh)}px`);
    };

    updateHeight();
    window.addEventListener('resize', updateHeight, { passive: true });
    window.addEventListener('orientationchange', updateHeight, { passive: true });
    window.visualViewport?.addEventListener('resize', updateHeight, { passive: true });

    return () => {
      window.removeEventListener('resize', updateHeight);
      window.removeEventListener('orientationchange', updateHeight);
      window.visualViewport?.removeEventListener('resize', updateHeight);
    };
  }, []);
}
