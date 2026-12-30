import express from 'express';
import rateLimit from 'express-rate-limit';
import { put } from '@vercel/blob';
import { metric } from '@vercel/functions';
import { Product } from '../models/Product.js';
import { MonoPackItem } from '../models/MonoPackItem.js';
import { PageContent } from '../models/PageContent.js';
import { SiteConfig } from '../models/SiteConfig.js';
import { productsData, monoPackData, pagesData, siteConfigData } from '../data/seedData.js';
import {
  getMemoryStore,
  mergeSiteConfigDefaults,
  persistMemoryStore,
  resetMemoryStore,
} from '../db.js';
import {
  ADMIN_COOKIE_NAME,
  extractTokenFromReq,
  isAdminAuthConfigured,
  isProductionRuntime,
  requireAdmin,
  signAdminToken,
  verifyAdminKey,
  verifyAdminToken,
} from '../utils/auth.js';
import { STORAGE_KEYS } from '../../../shared/brandTemplate.js';

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again later.' },
});

function normalizePricePkr(value) {
  if (value === undefined || value === null || value === '') return 0;
  const num = Number(value);
  return Number.isFinite(num) ? Math.max(0, num) : 0;
}

function setAuthCookie(res, token) {
  const isProd = isProductionRuntime();
  const parts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${12 * 60 * 60}`,
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearAuthCookie(res) {
  const isProd = isProductionRuntime();
  const parts = [
    `${ADMIN_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

router.post('/login', loginLimiter, (req, res) => {
  if (!isAdminAuthConfigured()) {
    return res.status(503).json({
      message: 'Admin login is disabled until ADMIN_LOGIN_KEY and ADMIN_SESSION_SECRET are configured.',
    });
  }
  const { key } = req.body || {};
  if (!verifyAdminKey(key)) {
    metric('admin.auth_attempt', 1, { outcome: 'invalid' });
    return res.status(401).json({ message: 'Invalid admin login key.' });
  }

  const token = signAdminToken();
  setAuthCookie(res, token);
  metric('admin.auth_attempt', 1, { outcome: 'success' });

  return res.json({
    authenticated: true,
    token,
    storage: req.storageMode || 'memory-fallback',
    blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
  });
});

router.post('/logout', (_req, res) => {
  clearAuthCookie(res);
  res.json({ authenticated: false });
});

router.get('/session', (req, res) => {
  const token = extractTokenFromReq(req);
  const authenticated = verifyAdminToken(token);
  res.json({
    authenticated,
    storage: req.storageMode || 'memory-fallback',
    blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
  });
});

router.get('/all', requireAdmin, async (req, res, next) => {
  try {
    const useMemory = req.storageMode !== 'mongodb';

    if (useMemory) {
      const store = getMemoryStore();
      return res.json({
        storage: req.storageMode || 'memory-fallback',
        blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
        config: mergeSiteConfigDefaults(store.siteConfig),
        pages: store.pages,
        products: [...store.products].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
        monoPack: [...store.monoPack].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
      });
    }

    const [rawConfig, pages, products, monoPack] = await Promise.all([
      SiteConfig.findOne({ key: 'main' }).lean(),
      PageContent.find().lean(),
      Product.find().sort({ sortOrder: 1 }).lean(),
      MonoPackItem.find().sort({ sortOrder: 1 }).lean(),
    ]);

    return res.json({
      storage: 'mongodb',
      blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      config: mergeSiteConfigDefaults(rawConfig),
      pages,
      products,
      monoPack,
    });
  } catch (err) {
    return next(err);
  }
});

router.put('/config', requireAdmin, async (req, res, next) => {
  try {
    const payload = { ...req.body, key: 'main' };
    delete payload._id;
    delete payload.__v;

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      store.siteConfig = mergeSiteConfigDefaults({ ...store.siteConfig, ...payload });
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'config', outcome: 'success' });
      return res.json({ config: store.siteConfig });
    }

    const updated = await SiteConfig.findOneAndUpdate(
      { key: 'main' },
      { $set: payload },
      { upsert: true, new: true }
    ).lean();

    metric('cms.content_updated', 1, { resource: 'config', outcome: 'success' });
    return res.json({ config: mergeSiteConfigDefaults(updated) });
  } catch (err) {
    metric('cms.content_updated', 1, { resource: 'config', outcome: 'error' });
    return next(err);
  }
});

router.put('/pages/:pageKey', requireAdmin, async (req, res, next) => {
  try {
    const { pageKey } = req.params;
    const payload = { ...req.body, pageKey };
    delete payload._id;
    delete payload.__v;

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      const idx = store.pages.findIndex((p) => p.pageKey === pageKey);
      if (idx === -1) {
        store.pages.push(payload);
        persistMemoryStore();
        metric('cms.content_updated', 1, { resource: 'page', outcome: 'success' });
        return res.json({ page: payload });
      }
      store.pages[idx] = { ...store.pages[idx], ...payload };
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'page', outcome: 'success' });
      return res.json({ page: store.pages[idx] });
    }

    const updated = await PageContent.findOneAndUpdate(
      { pageKey },
      { $set: payload },
      { upsert: true, new: true }
    ).lean();

    metric('cms.content_updated', 1, { resource: 'page', outcome: 'success' });
    return res.json({ page: updated });
  } catch (err) {
    metric('cms.content_updated', 1, { resource: 'page', outcome: 'error' });
    return next(err);
  }
});

router.post('/products', requireAdmin, async (req, res, next) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.__v;
    if (payload.pricePkr !== undefined) {
      payload.pricePkr = normalizePricePkr(payload.pricePkr);
    }

    if (!payload.slug) {
      return res.status(400).json({ message: 'Product slug is required.' });
    }

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      if (store.products.some((p) => p.slug === payload.slug)) {
        return res.status(409).json({ message: 'A product with this slug already exists.' });
      }
      store.products.push(payload);
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'product_create', outcome: 'success' });
      return res.status(201).json({ product: payload });
    }

    const created = await Product.create(payload);
    metric('cms.content_updated', 1, { resource: 'product_create', outcome: 'success' });
    return res.status(201).json({ product: created });
  } catch (err) {
    metric('cms.content_updated', 1, { resource: 'product_create', outcome: 'error' });
    return next(err);
  }
});

router.put('/products/:slug', requireAdmin, async (req, res, next) => {
  try {
    const { slug } = req.params;
    const payload = { ...req.body };
    delete payload._id;
    delete payload.__v;
    if (payload.pricePkr !== undefined) {
      payload.pricePkr = normalizePricePkr(payload.pricePkr);
    }

    const targetSlug = (payload.slug || slug).trim();
    payload.slug = targetSlug;

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      const idx = store.products.findIndex((p) => p.slug === slug);
      if (idx === -1) {
        return res.status(404).json({ message: `Product '${slug}' not found.` });
      }
      if (targetSlug !== slug && store.products.some((p) => p.slug === targetSlug)) {
        return res.status(409).json({ message: `A product with slug '${targetSlug}' already exists.` });
      }
      store.products[idx] = { ...store.products[idx], ...payload };
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'product_update', outcome: 'success' });
      return res.json({ product: store.products[idx] });
    }

    if (targetSlug !== slug) {
      const conflict = await Product.findOne({ slug: targetSlug }).lean();
      if (conflict) {
        return res.status(409).json({ message: `A product with slug '${targetSlug}' already exists.` });
      }
    }

    const updated = await Product.findOneAndUpdate(
      { slug },
      { $set: payload },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ message: `Product '${slug}' not found.` });
    }

    metric('cms.content_updated', 1, { resource: 'product_update', outcome: 'success' });
    return res.json({ product: updated });
  } catch (err) {
    metric('cms.content_updated', 1, { resource: 'product_update', outcome: 'error' });
    return next(err);
  }
});

router.delete('/products/:slug', requireAdmin, async (req, res, next) => {
  try {
    const { slug } = req.params;

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      const before = store.products.length;
      store.products = store.products.filter((p) => p.slug !== slug);
      if (store.products.length === before) {
        return res.status(404).json({ message: `Product '${slug}' not found.` });
      }
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'product_delete', outcome: 'success' });
      return res.json({ deleted: true, slug });
    }

    const deleted = await Product.findOneAndDelete({ slug }).lean();
    if (!deleted) {
      return res.status(404).json({ message: `Product '${slug}' not found.` });
    }
    metric('cms.content_updated', 1, { resource: 'product_delete', outcome: 'success' });
    return res.json({ deleted: true, slug });
  } catch (err) {
    return next(err);
  }
});

router.put('/monopack', requireAdmin, async (req, res, next) => {
  try {
    const { items } = req.body || {};
    if (!Array.isArray(items)) {
      return res.status(400).json({ message: 'Expected an array of monoPack items.' });
    }

    const normalized = items.map((item, idx) => {
      const copy = { ...item };
      delete copy._id;
      delete copy.__v;
      delete copy._isNew;
      if (!copy.slug) copy.slug = `mp-${Date.now()}-${idx}`;
      copy.pricePkr = normalizePricePkr(copy.pricePkr);
      copy.sortOrder = Number.isFinite(Number(copy.sortOrder)) ? Number(copy.sortOrder) : idx + 1;
      return copy;
    });

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      store.monoPack = normalized;
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'monopack_bulk', outcome: 'success' });
      return res.json({ items: store.monoPack });
    }

    await MonoPackItem.deleteMany({});
    const saved = normalized.length ? await MonoPackItem.insertMany(normalized) : [];
    metric('cms.content_updated', 1, { resource: 'monopack_bulk', outcome: 'success' });
    return res.json({ items: saved });
  } catch (err) {
    metric('cms.content_updated', 1, { resource: 'monopack_bulk', outcome: 'error' });
    return next(err);
  }
});

router.post('/monopack', requireAdmin, async (req, res, next) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.__v;
    delete payload._isNew;
    if (!payload.slug) {
      payload.slug = `mp-${Date.now()}`;
    }
    payload.pricePkr = normalizePricePkr(payload.pricePkr);

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      store.monoPack.push(payload);
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'monopack_create', outcome: 'success' });
      return res.status(201).json({ item: payload });
    }

    const created = await MonoPackItem.create(payload);
    metric('cms.content_updated', 1, { resource: 'monopack_create', outcome: 'success' });
    return res.status(201).json({ item: created });
  } catch (err) {
    return next(err);
  }
});

router.put('/monopack/:slug', requireAdmin, async (req, res, next) => {
  try {
    const { slug } = req.params;
    const payload = { ...req.body };
    delete payload._id;
    delete payload.__v;
    delete payload._isNew;
    if (payload.pricePkr !== undefined) {
      payload.pricePkr = normalizePricePkr(payload.pricePkr);
    }

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      const idx = store.monoPack.findIndex((m) => m.slug === slug);
      if (idx === -1) {
        return res.status(404).json({ message: `MonoPack '${slug}' not found.` });
      }
      store.monoPack[idx] = { ...store.monoPack[idx], ...payload };
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'monopack_update', outcome: 'success' });
      return res.json({ item: store.monoPack[idx] });
    }

    const updated = await MonoPackItem.findOneAndUpdate(
      { slug },
      { $set: payload },
      { new: true }
    ).lean();
    if (!updated) {
      return res.status(404).json({ message: `MonoPack '${slug}' not found.` });
    }
    metric('cms.content_updated', 1, { resource: 'monopack_update', outcome: 'success' });
    return res.json({ item: updated });
  } catch (err) {
    return next(err);
  }
});

router.delete('/monopack/:slug', requireAdmin, async (req, res, next) => {
  try {
    const { slug } = req.params;
    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      const before = store.monoPack.length;
      store.monoPack = store.monoPack.filter((m) => m.slug !== slug);
      if (store.monoPack.length === before) {
        return res.status(404).json({ message: `MonoPack '${slug}' not found.` });
      }
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'monopack_delete', outcome: 'success' });
      return res.json({ deleted: true, slug });
    }

    const deleted = await MonoPackItem.findOneAndDelete({ slug }).lean();
    if (!deleted) {
      return res.status(404).json({ message: `MonoPack '${slug}' not found.` });
    }
    metric('cms.content_updated', 1, { resource: 'monopack_delete', outcome: 'success' });
    return res.json({ deleted: true, slug });
  } catch (err) {
    return next(err);
  }
});

router.post('/upload', requireAdmin, async (req, res, next) => {
  try {
    const { filename = 'upload.webp', dataUrl } = req.body || {};
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      return res.status(400).json({ message: 'Valid base64 image dataUrl is required.' });
    }

    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ message: 'Malformed image data URL.' });
    }

    const mimeType = match[1];
    const base64Body = match[2];
    const buffer = Buffer.from(base64Body, 'base64');
    if (buffer.byteLength > 2.8 * 1024 * 1024) {
      return res.status(413).json({
        message: 'Image exceeds 2.8 MB decoded upload limit (4 MB JSON / 4.5 MB serverless payload limit).',
      });
    }

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '-');
      const prefix = process.env.BLOB_PREFIX || STORAGE_KEYS.blobPrefix;
      const blob = await put(`${prefix}/${Date.now()}-${safeName}`, buffer, {
        access: 'public',
        contentType: mimeType,
      });
      metric('cms.content_updated', 1, { resource: 'media_blob', outcome: 'success' });
      return res.json({ url: blob.url, mode: 'vercel-blob' });
    }

    metric('cms.content_updated', 1, { resource: 'media_inline', outcome: 'success' });
    return res.json({ url: dataUrl, mode: 'inline-data-url' });
  } catch (err) {
    return next(err);
  }
});

router.post('/import', requireAdmin, async (req, res, next) => {
  try {
    const { config, pages, products, monoPack } = req.body || {};
    if (!config || !Array.isArray(pages) || !Array.isArray(products) || !Array.isArray(monoPack)) {
      return res.status(400).json({
        message: 'Invalid backup bundle: expected { config, pages, products, monoPack }.',
      });
    }

    const cleanDoc = (doc) => {
      const copy = { ...doc };
      delete copy._id;
      delete copy.__v;
      return copy;
    };

    const nextConfig = mergeSiteConfigDefaults({ ...cleanDoc(config), key: 'main' });
    const nextPages = pages.map(cleanDoc);
    const nextProducts = products.map((doc) => {
      const copy = cleanDoc(doc);
      if (copy.pricePkr !== undefined) copy.pricePkr = normalizePricePkr(copy.pricePkr);
      if (Array.isArray(copy.variants)) {
        copy.variants = copy.variants.map((v) => ({
          ...v,
          pricePkr: normalizePricePkr(v?.pricePkr),
        }));
      }
      return copy;
    });
    const nextMonoPack = monoPack.map((doc) => {
      const copy = cleanDoc(doc);
      copy.pricePkr = normalizePricePkr(copy.pricePkr);
      return copy;
    });

    if (req.storageMode !== 'mongodb') {
      const store = getMemoryStore();
      store.siteConfig = nextConfig;
      store.pages = nextPages;
      store.products = nextProducts;
      store.monoPack = nextMonoPack;
      persistMemoryStore();
      metric('cms.content_updated', 1, { resource: 'import', outcome: 'success' });
      return res.json({
        imported: true,
        config: store.siteConfig,
        pages: store.pages,
        products: store.products,
        monoPack: store.monoPack,
      });
    }

    await Promise.all([
      Product.deleteMany({}),
      MonoPackItem.deleteMany({}),
      PageContent.deleteMany({}),
      SiteConfig.deleteMany({}),
    ]);

    await Promise.all([
      nextProducts.length ? Product.insertMany(nextProducts) : Promise.resolve(),
      nextMonoPack.length ? MonoPackItem.insertMany(nextMonoPack) : Promise.resolve(),
      nextPages.length ? PageContent.insertMany(nextPages) : Promise.resolve(),
      SiteConfig.create(nextConfig),
    ]);

    const [savedConfig, savedPages, savedProducts, savedMonoPack] = await Promise.all([
      SiteConfig.findOne({ key: 'main' }).lean(),
      PageContent.find().lean(),
      Product.find().sort({ sortOrder: 1 }).lean(),
      MonoPackItem.find().sort({ sortOrder: 1 }).lean(),
    ]);

    metric('cms.content_updated', 1, { resource: 'import', outcome: 'success' });
    return res.json({
      imported: true,
      config: mergeSiteConfigDefaults(savedConfig),
      pages: savedPages,
      products: savedProducts,
      monoPack: savedMonoPack,
    });
  } catch (err) {
    metric('cms.content_updated', 1, { resource: 'import', outcome: 'error' });
    return next(err);
  }
});

router.post('/reset', requireAdmin, async (req, res, next) => {
  try {
    if (req.storageMode !== 'mongodb') {
      const store = resetMemoryStore();
      metric('cms.content_updated', 1, { resource: 'reset', outcome: 'success' });
      return res.json({
        reset: true,
        config: store.siteConfig,
        pages: store.pages,
        products: store.products,
        monoPack: store.monoPack,
      });
    }

    await Promise.all([
      Product.deleteMany({}),
      MonoPackItem.deleteMany({}),
      PageContent.deleteMany({}),
      SiteConfig.deleteMany({}),
    ]);

    await Promise.all([
      Product.insertMany(productsData),
      MonoPackItem.insertMany(monoPackData),
      PageContent.insertMany(pagesData),
      SiteConfig.create(siteConfigData),
    ]);

    const [config, pages, products, monoPack] = await Promise.all([
      SiteConfig.findOne({ key: 'main' }).lean(),
      PageContent.find().lean(),
      Product.find().sort({ sortOrder: 1 }).lean(),
      MonoPackItem.find().sort({ sortOrder: 1 }).lean(),
    ]);

    metric('cms.content_updated', 1, { resource: 'reset', outcome: 'success' });
    return res.json({
      reset: true,
      config: mergeSiteConfigDefaults(config),
      pages,
      products,
      monoPack,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
