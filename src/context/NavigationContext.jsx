import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { preloadRoute } from '../services/routePreloader';
import { BRAND_TEMPLATE, STORAGE_KEYS } from '../../shared/brandTemplate';

const NavigationContext = createContext(null);

const COVER_DURATION_MS = 150;
const LIFT_DURATION_MS = 220;
const MAX_PRELOAD_WAIT_MS = 320;

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function nextPaint() {
  return new Promise((resolve) => {
    requestAnimationFrame(resolve);
  });
}

function resetScrollTop() {
  if (window.__lenisInstance) {
    window.__lenisInstance.scrollTo(0, { immediate: true, force: true });
    window.__lenisInstance.resize();
  }
  window.scrollTo(0, 0);
}

function scrollToHashElement(hash, immediate = false) {
  if (!hash) return false;
  const el = document.getElementById(hash);
  if (!el) return false;
  if (window.__lenisInstance) {
    window.__lenisInstance.resize();
    window.__lenisInstance.scrollTo(el, immediate ? { offset: -90, immediate: true, force: true } : { offset: -90, duration: 0.6 });
  } else {
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 90);
    window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
  }
  return true;
}

export function getLangFromPath(pathname) {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'it';
}

export function swapPathLanguage(pathname, targetLang) {
  const currentLang = getLangFromPath(pathname);
  if (currentLang === targetLang) return pathname;

  if (targetLang === 'en') {
    if (pathname === '/') return '/en';
    return `/en${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
  }

  if (pathname === '/en' || pathname === '/en/') return '/';
  return pathname.replace(/^\/en/, '') || '/';
}

export function applyThemeTokens(theme) {
  if (!theme) return;
  const root = document.documentElement;
  if (theme.colorOrange) root.style.setProperty('--color-orange', theme.colorOrange);
  if (theme.colorBorder) root.style.setProperty('--color-border', theme.colorBorder);
  if (theme.colorWhite) {
    root.style.setProperty('--color-white', theme.colorWhite);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme.colorWhite);
  }
  if (theme.colorYellow) root.style.setProperty('--color-yellow', theme.colorYellow);
  if (theme.colorCardPeach) root.style.setProperty('--color-card-peach', theme.colorCardPeach);
  if (theme.colorSurfaceSolid) root.style.setProperty('--color-surface-solid', theme.colorSurfaceSolid);
  if (theme.borderRadius) root.style.setProperty('--border-round', theme.borderRadius);
}

export function setMetaDescription(description) {
  if (!description || typeof document === 'undefined') return;
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', description);
}

function applySiteBranding(config) {
  if (!config || typeof document === 'undefined') return;
  const faviconUrl = config.branding?.faviconUrl;
  if (faviconUrl) {
    let link = document.querySelector('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'icon');
      document.head.appendChild(link);
    }
    if (faviconUrl.endsWith('.svg') || faviconUrl.startsWith('data:image/svg+xml')) {
      link.setAttribute('type', 'image/svg+xml');
    } else {
      link.removeAttribute('type');
    }
    link.setAttribute('href', faviconUrl);
  }
  const defaultDesc = config.branding?.defaultSeo?.description;
  if (defaultDesc) {
    setMetaDescription(defaultDesc);
  }
}

export function NavigationProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const lang = getLangFromPath(location.pathname);

  const [siteConfig, setSiteConfig] = useState(() => api.getCachedConfig(lang));
  const [configVersion, setConfigVersion] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerCompact, setHeaderCompact] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [headerTheme, setHeaderTheme] = useState('dark');
  const [headerSolidBg, setHeaderSolidBg] = useState(false);

  const [curtainPhase, setCurtainPhase] = useState('idle');
  const [isHomeFlyingOut, setIsHomeFlyingOut] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const navIdRef = useRef(0);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const refreshConfig = useCallback(() => {
    api.clearCache();
    setConfigVersion((v) => v + 1);
  }, []);

  const prefetchRoute = useCallback((to, productHint = null) => {
    if (!to || to.startsWith('http')) return Promise.resolve();
    const [targetPath] = to.split('#');
    const targetLang = getLangFromPath(targetPath);

    const chunkTask = preloadRoute(targetPath).catch(() => {});
    const dataTask = productHint?.slug
      ? api.prefetchProduct(productHint.slug, targetLang, productHint).catch(() => {})
      : api.prefetchRouteData(targetPath, targetLang).catch(() => {});

    return Promise.all([chunkTask, dataTask]);
  }, []);

  useEffect(() => {
    let active = true;
    api
      .getConfig(lang)
      .then((data) => {
        if (!active) return;
        setSiteConfig(data.config);
        applyThemeTokens(data.config?.theme);
        applySiteBranding(data.config);
      })
      .catch((err) => {
        console.error('Failed to load site config:', err);
      });
    return () => {
      active = false;
    };
  }, [lang, configVersion]);

  // Live-refresh public pages whenever Admin Panel saves in another tab
  useEffect(() => {
    let channel = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel(STORAGE_KEYS.cmsSyncChannel);
        channel.onmessage = () => refreshConfig();
      }
    } catch {
      // ignore
    }
    const onStorage = (e) => {
      if (e.key === STORAGE_KEYS.cmsUpdatedAt) refreshConfig();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      try {
        channel?.close();
      } catch {
        // ignore
      }
      window.removeEventListener('storage', onStorage);
    };
  }, [refreshConfig]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const brand = siteConfig?.brandName || BRAND_TEMPLATE.brandName;
    if (location.pathname.includes('/admin')) {
      document.title = `Admin CMS | ${brand}`;
      return;
    }
    if (!location.pathname.includes('/dispensa/')) {
      document.title =
        siteConfig?.branding?.defaultSeo?.title ||
        (lang === 'it'
          ? BRAND_TEMPLATE.seo.title.it
          : BRAND_TEMPLATE.seo.title.en);
    }
  }, [lang, location.pathname, siteConfig?.brandName, siteConfig?.branding?.defaultSeo?.title]);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('is-menu-open');
    } else {
      document.body.classList.remove('is-menu-open');
    }
  }, [menuOpen]);

  // Discrete keyboard shortcut Ctrl+Shift+A / Cmd+Shift+A to open Admin Panel
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setMenuOpen(false);
        navigate('/admin');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  useEffect(() => {
    const isHome = location.pathname === '/' || location.pathname === '/en';
    const isAdmin = location.pathname === '/admin' || location.pathname === '/en/admin';
    if (isHome || isAdmin) {
      setHeaderCompact(false);
      setHeaderHidden(false);
      setHeaderSolidBg(false);
      setHeaderTheme('dark');
      return undefined;
    }

    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHeaderCompact(y > 60);
      setHeaderSolidBg(y > 90);
      setHeaderHidden(y > 260 && y > lastY + 8);
      if (y < lastY - 4 || y <= 100) {
        setHeaderHidden(false);
      }
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Abort any in-flight SPA curtain transition immediately on browser Back/Forward
  useEffect(() => {
    const onPopState = () => {
      navIdRef.current += 1;
      clearTimers();
      setCurtainPhase('idle');
      setIsHomeFlyingOut(false);
      setMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => () => clearTimers(), []);

  const navigateWithTransition = useCallback(
    async (to, productHint = null) => {
      if (!to) return;
      if (to.startsWith('http')) {
        window.open(to, '_blank', 'noopener,noreferrer');
        return;
      }

      const [targetPath, hash] = to.split('#');
      if (targetPath === location.pathname && hash) {
        setMenuOpen(false);
        const el = document.getElementById(hash);
        if (el) {
          if (window.__lenisInstance) {
            window.__lenisInstance.scrollTo(el, { offset: -90, duration: 0.7 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
        return;
      }

      if (targetPath === location.pathname && !hash) {
        setMenuOpen(false);
        return;
      }

      if (targetPath.includes('/admin')) {
        setMenuOpen(false);
        preloadRoute(targetPath).catch(() => {});
        navigate(to);
        resetScrollTop();
        return;
      }

      // Increment navigation ID so any earlier in-flight transition cleanly yields
      const currentNavId = navIdRef.current + 1;
      navIdRef.current = currentNavId;
      clearTimers();
      setMenuOpen(false);

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isLeavingHome = location.pathname === '/' || location.pathname === '/en';

      // Kick off chunk + data + jar image preloading IMMEDIATELY at t=0
      const preloadTask = prefetchRoute(to, productHint);

      if (prefersReduced) {
        await Promise.race([preloadTask, wait(350)]);
        if (navIdRef.current !== currentNavId) return;
        navigate(to);
        resetScrollTop();
        return;
      }

      if (isLeavingHome) {
        setIsHomeFlyingOut(true);
      }
      setCurtainPhase('covering');

      // Wait for BOTH the crisp curtain cover AND target chunk/data/jar readiness
      await Promise.all([
        wait(COVER_DURATION_MS),
        Promise.race([preloadTask, wait(MAX_PRELOAD_WAIT_MS)]),
      ]);

      if (navIdRef.current !== currentNavId) return;

      navigate(to);
      resetScrollTop();
      setIsHomeFlyingOut(false);

      // Allow React to commit and paint the hydrated target page behind the curtain
      await nextPaint();
      if (navIdRef.current !== currentNavId) return;

      const scrolledHashEarly = hash ? scrollToHashElement(hash, true) : false;
      window.__lenisInstance?.resize();

      setCurtainPhase('lifting');

      const tDone = setTimeout(() => {
        if (navIdRef.current !== currentNavId) return;
        setCurtainPhase('idle');
        if (hash) {
          const el = document.getElementById(hash);
          const needsAdjust = !scrolledHashEarly || !el || Math.abs(el.getBoundingClientRect().top - 90) > 40;
          if (needsAdjust) {
            scrollToHashElement(hash, false);
          }
        }
      }, LIFT_DURATION_MS);

      timersRef.current.push(tDone);
    },
    [location.pathname, navigate, prefetchRoute]
  );

  const switchLanguage = useCallback(
    (targetLang) => {
      const nextPath = swapPathLanguage(location.pathname, targetLang) + location.hash;
      navigateWithTransition(nextPath);
    },
    [location.pathname, location.hash, navigateWithTransition]
  );

  const value = useMemo(
    () => ({
      lang,
      siteConfig,
      configVersion,
      refreshConfig,
      menuOpen,
      setMenuOpen,
      toggleMenu: () => setMenuOpen((prev) => !prev),
      headerCompact,
      headerHidden,
      headerTheme,
      setHeaderTheme,
      headerSolidBg,
      curtainPhase,
      isHomeFlyingOut,
      preloaderDone,
      setPreloaderDone,
      prefetchRoute,
      navigateWithTransition,
      switchLanguage,
    }),
    [
      lang,
      siteConfig,
      configVersion,
      refreshConfig,
      menuOpen,
      headerCompact,
      headerHidden,
      headerTheme,
      headerSolidBg,
      curtainPhase,
      isHomeFlyingOut,
      preloaderDone,
      prefetchRoute,
      navigateWithTransition,
      switchLanguage,
    ]
  );

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be used inside NavigationProvider');
  return ctx;
}
