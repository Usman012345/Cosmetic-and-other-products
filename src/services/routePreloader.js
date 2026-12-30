/**
 * Centralized lazy-route loaders and asset preloaders so route chunks and
 * hero images are warm BEFORE page transitions complete.
 */

const loadedChunks = new Map();
const preloadedImages = new Map();

function memoizeLoader(key, loader) {
  return () => {
    if (!loadedChunks.has(key)) {
      const promise = loader().catch((err) => {
        loadedChunks.delete(key);
        throw err;
      });
      loadedChunks.set(key, promise);
    }
    return loadedChunks.get(key);
  };
}

export const routeLoaders = {
  production: memoizeLoader('production', () =>
    import('../pages/ProductionPage').then((m) => ({ default: m.ProductionPage }))
  ),
  experience: memoizeLoader('experience', () =>
    import('../pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
  ),
  about: memoizeLoader('about', () =>
    import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }))
  ),
  contacts: memoizeLoader('contacts', () =>
    import('../pages/ContactsPage').then((m) => ({ default: m.ContactsPage }))
  ),
  privacy: memoizeLoader('privacy', () =>
    import('../pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
  ),
  admin: memoizeLoader('admin', () =>
    import('../pages/AdminPage').then((m) => ({ default: m.AdminPage }))
  ),
};

export function normalizeRoutePath(pathname = '') {
  const clean = pathname.split('#')[0].split('?')[0];
  const trimmed = clean.length > 1 ? clean.replace(/\/+$/, '') : clean;
  if (trimmed === '/en') return '/';
  return trimmed.replace(/^\/en(?=\/)/, '') || '/';
}

export function preloadRoute(pathname) {
  const normalized = normalizeRoutePath(pathname);

  if (normalized === '/' || normalized === '/dispensa' || normalized.startsWith('/dispensa/')) {
    return Promise.resolve();
  }
  if (normalized === '/produzione') return routeLoaders.production();
  if (normalized === '/experience') return routeLoaders.experience();
  if (normalized === '/chi-siamo') return routeLoaders.about();
  if (normalized === '/contatti') return routeLoaders.contacts();
  if (normalized === '/privacy') return routeLoaders.privacy();
  if (normalized === '/admin') return routeLoaders.admin();

  return Promise.resolve();
}

export function clearPreloadedImages() {
  preloadedImages.clear();
}

export function preloadImage(url) {
  if (!url || typeof window === 'undefined') return Promise.resolve(false);
  if (preloadedImages.has(url)) return preloadedImages.get(url);

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => resolve(true));
      } else {
        resolve(true);
      }
    };
    img.onerror = () => {
      preloadedImages.delete(url);
      resolve(false);
    };
    img.src = url;
  });

  preloadedImages.set(url, promise);
  return promise;
}

export function preloadIdleRoutes() {
  if (typeof window === 'undefined') return;
  const run = () => {
    routeLoaders.production().catch(() => {});
    routeLoaders.about().catch(() => {});
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(run, { timeout: 1500 });
  } else {
    setTimeout(run, 400);
  }
}
