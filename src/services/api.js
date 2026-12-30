import { clearPreloadedImages, normalizeRoutePath, preloadImage } from './routePreloader';
import { clearLabelCaches, preloadLabelTexture } from '../components/JarCanvasLabel';
import { STORAGE_KEYS } from '../../shared/brandTemplate';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

// In-memory public CMS caches & inflight deduplication
const responseCache = new Map();
const inflightRequests = new Map();
const productBySlugCache = new Map(); // lang -> Map<slug, product>
const fullCatalogCache = new Map(); // lang -> product[]

function getLangProductMap(lang) {
  let map = productBySlugCache.get(lang);
  if (!map) {
    map = new Map();
    productBySlugCache.set(lang, map);
  }
  return map;
}

function hydrateProducts(lang, products = [], isCompleteCatalog = false) {
  if (!Array.isArray(products) || products.length === 0) return;
  const map = getLangProductMap(lang);
  products.forEach((p) => {
    if (p?.slug) map.set(p.slug, p);
  });
  if (isCompleteCatalog) {
    fullCatalogCache.set(
      lang,
      [...products].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    );
  }
}

const warmedCatalogLangs = new Set();

function warmProductAssets(product) {
  if (!product) return Promise.resolve();
  return Promise.all([
    preloadImage(product.jarBaseImage),
    preloadLabelTexture(product.jarLabelImage),
  ]);
}

function clearPublicCache() {
  responseCache.clear();
  inflightRequests.clear();
  productBySlugCache.clear();
  fullCatalogCache.clear();
  warmedCatalogLangs.clear();
  clearPreloadedImages();
  clearLabelCaches();
}

async function fetchJson(endpoint, options = {}) {
  const token = (() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.adminToken) || '';
    } catch {
      return '';
    }
  })();

  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers,
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.message || `Request failed (${res.status})`);
  }
  return res.json();
}

function cachedGet(cacheKey, endpoint, onSuccess) {
  if (responseCache.has(cacheKey)) {
    return Promise.resolve(responseCache.get(cacheKey));
  }
  if (inflightRequests.has(cacheKey)) {
    return inflightRequests.get(cacheKey);
  }

  const req = fetchJson(endpoint)
    .then((data) => {
      responseCache.set(cacheKey, data);
      if (onSuccess) onSuccess(data);
      return data;
    })
    .finally(() => {
      inflightRequests.delete(cacheKey);
    });

  inflightRequests.set(cacheKey, req);
  return req;
}

function buildProductsKey(lang = 'en', params = {}) {
  const entries = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .sort(([a], [b]) => a.localeCompare(b));
  const search = new URLSearchParams([['lang', lang], ...entries]);
  return `/products?${search.toString()}`;
}

/**
 * Compresses an image file client-side via <canvas> so uploads stay well within
 * Vercel's 4.5 MB serverless function payload limit and load fast on mobile.
 */
export async function compressImageFile(file, maxDim = 1600, quality = 0.82) {
  if (file.type === 'image/svg+xml') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read SVG file'));
      reader.readAsDataURL(file);
    });
  }

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Invalid image file'));
      el.src = bitmapUrl;
    });

    const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);

    const webp = canvas.toDataURL('image/webp', quality);
    if (webp.startsWith('data:image/webp')) return webp;
    return canvas.toDataURL('image/jpeg', quality);
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

export const api = {
  clearCache: clearPublicCache,
  getHealth: () => fetchJson('/health'),

  getCachedConfig: (lang = 'en') => responseCache.get(`/config?lang=${lang}`)?.config || null,
  getConfig: (lang = 'en') => cachedGet(`/config?lang=${lang}`, `/config?lang=${lang}`),

  getCachedPage: (pageKey, lang = 'en') =>
    responseCache.get(`/pages/${pageKey}?lang=${lang}`)?.page || null,
  getPage: (pageKey, lang = 'en') =>
    cachedGet(`/pages/${pageKey}?lang=${lang}`, `/pages/${pageKey}?lang=${lang}`),

  getCachedProducts: (lang = 'en', params = {}) => {
    const key = buildProductsKey(lang, params);
    if (responseCache.has(key)) return responseCache.get(key)?.products || null;
    if (fullCatalogCache.has(lang)) {
      let list = fullCatalogCache.get(lang);
      if (params.category) list = list.filter((p) => p.category === params.category);
      if (params.featured === 'true') list = list.filter((p) => p.featuredInHomeMarquee);
      return list;
    }
    return null;
  },

  getProducts: (lang = 'en', params = {}) => {
    const endpoint = buildProductsKey(lang, params);
    const isComplete = !params.category && !params.featured;

    if (!responseCache.has(endpoint) && fullCatalogCache.has(lang)) {
      let list = fullCatalogCache.get(lang);
      if (params.category) list = list.filter((p) => p.category === params.category);
      if (params.featured === 'true') list = list.filter((p) => p.featuredInHomeMarquee);
      return Promise.resolve({ lang, products: list });
    }

    return cachedGet(endpoint, endpoint, (data) => {
      hydrateProducts(lang, data?.products, isComplete);
    });
  },

  getCachedProductDetail: (slug, lang = 'en') => {
    if (!slug) return null;
    const direct = responseCache.get(`/products/${slug}?lang=${lang}`);
    if (direct?.product) {
      return { product: direct.product, otherProducts: direct.otherProducts || [], complete: true };
    }

    const langMap = productBySlugCache.get(lang);
    const cachedProduct = langMap?.get(slug);
    if (!cachedProduct) return null;

    const fullCatalog = fullCatalogCache.get(lang);
    if (fullCatalog) {
      return {
        product: cachedProduct,
        otherProducts: fullCatalog.filter((p) => p.slug !== slug),
        complete: true,
      };
    }

    // Partial cache (e.g. from Home featured products): instant product render while full list hydrates
    const fallbackOthers = Array.from(langMap.values())
      .filter((p) => p.slug !== slug)
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

    return {
      product: cachedProduct,
      otherProducts: fallbackOthers,
      complete: false,
    };
  },

  getProductBySlug: (slug, lang = 'en') => {
    const endpoint = `/products/${slug}?lang=${lang}`;
    const cached = api.getCachedProductDetail(slug, lang);
    if (cached?.complete) {
      return Promise.resolve({
        lang,
        product: cached.product,
        otherProducts: cached.otherProducts,
      });
    }

    return cachedGet(endpoint, endpoint, (data) => {
      if (data?.product) {
        const all = [data.product, ...(data.otherProducts || [])];
        hydrateProducts(lang, all, true);
      }
    });
  },

  getCachedMonoPack: (lang = 'en') =>
    responseCache.get(`/monopack?lang=${lang}`)?.items || null,
  getMonoPack: (lang = 'en') =>
    cachedGet(`/monopack?lang=${lang}`, `/monopack?lang=${lang}`),

  /**
   * Pre-warms product detail JSON immediately (awaited by transitions) and kicks off
   * hero jar bitmap + curved label texture downloads in parallel without stalling route commit.
   */
  prefetchProduct: (slug, lang = 'en', productHint = null) => {
    if (!slug) return Promise.resolve();

    if (productHint) {
      hydrateProducts(lang, [productHint], false);
      warmProductAssets(productHint).catch(() => {});
    }

    const cached = api.getCachedProductDetail(slug, lang);
    if (cached?.product && !productHint) {
      warmProductAssets(cached.product).catch(() => {});
    }

    if (cached?.complete) {
      return Promise.resolve();
    }

    return api
      .getProductBySlug(slug, lang)
      .then((res) => {
        if (res?.product) {
          warmProductAssets(res.product).catch(() => {});
        }
      })
      .catch(() => {});
  },

  /**
   * Gently pre-warms hero jar base & label assets for the catalog during idle time
   * so tapping any bottle on mobile (with zero hover) opens with instant imagery.
   */
  warmCatalogJarAssets: (lang = 'en') => {
    if (typeof window === 'undefined' || warmedCatalogLangs.has(lang)) return;
    const products = api.getCachedProducts(lang);
    if (!products?.length) return;
    warmedCatalogLangs.add(lang);

    const queue = [...products];
    const schedule = (fn) => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(fn, { timeout: 2000 });
      } else {
        setTimeout(fn, 250);
      }
    };

    const runBatch = () => {
      if (!queue.length || !warmedCatalogLangs.has(lang)) return;
      const batch = queue.splice(0, 2);
      Promise.all(batch.map((p) => warmProductAssets(p).catch(() => {}))).finally(() => {
        if (queue.length) schedule(runBatch);
      });
    };

    schedule(runBatch);
  },

  /**
   * Prefetches the API payloads needed for any public route ahead of navigation.
   */
  prefetchRouteData: (pathname, lang = 'en') => {
    const normalized = normalizeRoutePath(pathname);

    if (normalized === '/') {
      return Promise.all([
        api.getProducts(lang).catch(() => {}),
        api.getPage('home', lang).catch(() => {}),
      ]);
    }
    if (normalized === '/dispensa') {
      return Promise.all([
        api.getPage('pantry', lang).catch(() => {}),
        api.getProducts(lang).catch(() => {}),
        api.getMonoPack(lang).catch(() => {}),
      ]);
    }
    if (normalized.startsWith('/dispensa/')) {
      const slug = decodeURIComponent(normalized.slice('/dispensa/'.length));
      return api.prefetchProduct(slug, lang);
    }
    if (normalized === '/produzione') {
      return api.getPage('production', lang).catch(() => {});
    }
    if (normalized === '/experience') {
      return api.getPage('experience', lang).catch(() => {});
    }
    if (normalized === '/chi-siamo') {
      return api.getPage('about', lang).catch(() => {});
    }
    if (normalized === '/contatti') {
      return api.getPage('contacts', lang).catch(() => {});
    }
    if (normalized === '/privacy') {
      return api.getPage('privacy', lang).catch(() => {});
    }

    return Promise.resolve();
  },
};

function broadcastCmsSync() {
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(STORAGE_KEYS.cmsSyncChannel);
      ch.postMessage({ type: 'cms-updated', ts: Date.now() });
      ch.close();
    }
    localStorage.setItem(STORAGE_KEYS.cmsUpdatedAt, String(Date.now()));
  } catch {
    // ignore storage/channel errors
  }
}

async function mutateAdmin(endpoint, options) {
  const res = await fetchJson(endpoint, options);
  clearPublicCache();
  broadcastCmsSync();
  return res;
}

export const adminApi = {
  getSession: () => fetchJson('/admin/session'),
  login: async (key) => {
    const res = await fetchJson('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ key }),
    });
    if (res.token) {
      try {
        sessionStorage.setItem(STORAGE_KEYS.adminToken, res.token);
      } catch {
        // ignore storage errors
      }
    }
    return res;
  },
  logout: async () => {
    try {
      sessionStorage.removeItem(STORAGE_KEYS.adminToken);
    } catch {
      // ignore
    }
    return fetchJson('/admin/logout', { method: 'POST' });
  },
  getAll: () => fetchJson('/admin/all'),
  updateConfig: (config) =>
    mutateAdmin('/admin/config', { method: 'PUT', body: JSON.stringify(config) }),
  updatePage: (pageKey, page) =>
    mutateAdmin(`/admin/pages/${pageKey}`, { method: 'PUT', body: JSON.stringify(page) }),
  createProduct: (product) =>
    mutateAdmin('/admin/products', { method: 'POST', body: JSON.stringify(product) }),
  updateProduct: (slug, product) =>
    mutateAdmin(`/admin/products/${slug}`, { method: 'PUT', body: JSON.stringify(product) }),
  deleteProduct: (slug) => mutateAdmin(`/admin/products/${slug}`, { method: 'DELETE' }),
  saveAllMonoPack: (items) =>
    mutateAdmin('/admin/monopack', { method: 'PUT', body: JSON.stringify({ items }) }),
  createMonoPack: (item) =>
    mutateAdmin('/admin/monopack', { method: 'POST', body: JSON.stringify(item) }),
  updateMonoPack: (slug, item) =>
    mutateAdmin(`/admin/monopack/${slug}`, { method: 'PUT', body: JSON.stringify(item) }),
  deleteMonoPack: (slug) => mutateAdmin(`/admin/monopack/${slug}`, { method: 'DELETE' }),
  importAll: (bundle) =>
    mutateAdmin('/admin/import', { method: 'POST', body: JSON.stringify(bundle) }),
  uploadImage: async (file) => {
    const dataUrl = await compressImageFile(file);
    return fetchJson('/admin/upload', {
      method: 'POST',
      body: JSON.stringify({ filename: file.name, dataUrl }),
    });
  },
  resetAll: () => mutateAdmin('/admin/reset', { method: 'POST' }),
};
