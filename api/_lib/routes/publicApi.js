import express from 'express';
import { metric } from '@vercel/functions';
import { Product } from '../models/Product.js';
import { MonoPackItem } from '../models/MonoPackItem.js';
import { PageContent } from '../models/PageContent.js';
import { SiteConfig } from '../models/SiteConfig.js';
import { getMemoryStore, mergeSiteConfigDefaults } from '../db.js';
import { localizeValue, parseLang } from '../utils/localize.js';

const router = express.Router();

router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'bagh-e-gul-apothecary-unified',
    storage: req.storageMode || 'memory-fallback',
    blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    timestamp: new Date().toISOString(),
  });
});

router.get('/config', async (req, res, next) => {
  const startedAt = performance.now();
  try {
    const lang = parseLang(req.query.lang);
    const useMemory = req.storageMode !== 'mongodb';

    const rawConfig = useMemory
      ? getMemoryStore().siteConfig
      : await SiteConfig.findOne({ key: 'main' }).lean();

    if (!rawConfig) {
      return res.status(404).json({ message: 'Site configuration not found.' });
    }

    const config = mergeSiteConfigDefaults(rawConfig);

    metric('cms.content_read', 1, { resource: 'config', outcome: 'success' });
    return res.json({ lang, config: localizeValue(config, lang) });
  } catch (err) {
    metric('cms.content_read', 1, { resource: 'config', outcome: 'error' });
    return next(err);
  } finally {
    metric('cms.db_latency_ms', performance.now() - startedAt, { resource: 'config' });
  }
});

router.get('/pages/:pageKey', async (req, res, next) => {
  const startedAt = performance.now();
  try {
    const lang = parseLang(req.query.lang);
    const { pageKey } = req.params;
    const useMemory = req.storageMode !== 'mongodb';

    const page = useMemory
      ? getMemoryStore().pages.find((p) => p.pageKey === pageKey)
      : await PageContent.findOne({ pageKey }).lean();

    if (!page) {
      return res.status(404).json({ message: `Page '${pageKey}' not found.` });
    }

    metric('cms.content_read', 1, { resource: 'page', outcome: 'success' });
    return res.json({ lang, page: localizeValue(page, lang) });
  } catch (err) {
    metric('cms.content_read', 1, { resource: 'page', outcome: 'error' });
    return next(err);
  } finally {
    metric('cms.db_latency_ms', performance.now() - startedAt, { resource: 'page' });
  }
});

router.get('/products', async (req, res, next) => {
  const startedAt = performance.now();
  try {
    const lang = parseLang(req.query.lang);
    const useMemory = req.storageMode !== 'mongodb';

    let products;
    if (useMemory) {
      products = [...getMemoryStore().products].sort((a, b) => a.sortOrder - b.sortOrder);
      if (req.query.category) {
        products = products.filter((p) => p.category === req.query.category);
      }
      if (req.query.featured === 'true') {
        products = products.filter((p) => p.featuredInHomeMarquee);
      }
    } else {
      const filter = {};
      if (req.query.category) filter.category = req.query.category;
      if (req.query.featured === 'true') filter.featuredInHomeMarquee = true;
      products = await Product.find(filter).sort({ sortOrder: 1 }).lean();
    }

    metric('cms.content_read', 1, { resource: 'products', outcome: 'success' });
    return res.json({ lang, products: localizeValue(products, lang) });
  } catch (err) {
    metric('cms.content_read', 1, { resource: 'products', outcome: 'error' });
    return next(err);
  } finally {
    metric('cms.db_latency_ms', performance.now() - startedAt, { resource: 'products' });
  }
});

router.get('/products/:slug', async (req, res, next) => {
  const startedAt = performance.now();
  try {
    const lang = parseLang(req.query.lang);
    const { slug } = req.params;
    const useMemory = req.storageMode !== 'mongodb';

    let product;
    let otherProducts;

    if (useMemory) {
      const list = getMemoryStore().products;
      product = list.find((p) => p.slug === slug);
      otherProducts = list
        .filter((p) => p.slug !== slug)
        .sort((a, b) => a.sortOrder - b.sortOrder);
    } else {
      [product, otherProducts] = await Promise.all([
        Product.findOne({ slug }).lean(),
        Product.find({ slug: { $ne: slug } }).sort({ sortOrder: 1 }).lean(),
      ]);
    }

    if (!product) {
      return res.status(404).json({ message: `Product '${slug}' not found.` });
    }

    metric('cms.content_read', 1, { resource: 'product_detail', outcome: 'success' });
    return res.json({
      lang,
      product: localizeValue(product, lang),
      otherProducts: localizeValue(otherProducts, lang),
    });
  } catch (err) {
    metric('cms.content_read', 1, { resource: 'product_detail', outcome: 'error' });
    return next(err);
  } finally {
    metric('cms.db_latency_ms', performance.now() - startedAt, { resource: 'product_detail' });
  }
});

router.get('/monopack', async (req, res, next) => {
  const startedAt = performance.now();
  try {
    const lang = parseLang(req.query.lang);
    const useMemory = req.storageMode !== 'mongodb';

    const items = useMemory
      ? [...getMemoryStore().monoPack].sort((a, b) => a.sortOrder - b.sortOrder)
      : await MonoPackItem.find().sort({ sortOrder: 1 }).lean();

    metric('cms.content_read', 1, { resource: 'monopack', outcome: 'success' });
    return res.json({ lang, items: localizeValue(items, lang) });
  } catch (err) {
    metric('cms.content_read', 1, { resource: 'monopack', outcome: 'error' });
    return next(err);
  } finally {
    metric('cms.db_latency_ms', performance.now() - startedAt, { resource: 'monopack' });
  }
});

export default router;
