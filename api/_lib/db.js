import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import { productsData, monoPackData, pagesData, siteConfigData } from './data/seedData.js';
import { Product } from './models/Product.js';
import { MonoPackItem } from './models/MonoPackItem.js';
import { PageContent } from './models/PageContent.js';
import { SiteConfig } from './models/SiteConfig.js';

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function deepMergeDefaults(defaults, current) {
  if (!isPlainObject(defaults)) return current === undefined ? defaults : current;
  const base = isPlainObject(current) ? { ...current } : {};
  for (const [key, defVal] of Object.entries(defaults)) {
    const curVal = base[key];
    if (curVal === undefined || curVal === null) {
      base[key] = clone(defVal);
    } else if (isPlainObject(defVal) && isPlainObject(curVal)) {
      base[key] = deepMergeDefaults(defVal, curVal);
    }
  }
  return base;
}

export function mergeSiteConfigDefaults(savedConfig) {
  return deepMergeDefaults(siteConfigData, savedConfig || {});
}

const LOCAL_STORE_PATH = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  'data',
  '.local-cms-store.json'
);

function canUseLocalJsonStore() {
  return !process.env.VERCEL;
}

function loadInitialMemoryStore() {
  const defaults = {
    products: clone(productsData),
    monoPack: clone(monoPackData),
    pages: clone(pagesData),
    siteConfig: clone(siteConfigData),
  };

  if (!canUseLocalJsonStore()) return defaults;

  try {
    if (fs.existsSync(LOCAL_STORE_PATH)) {
      const raw = fs.readFileSync(LOCAL_STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw);
      return {
        products: Array.isArray(parsed.products) ? parsed.products : defaults.products,
        monoPack: Array.isArray(parsed.monoPack) ? parsed.monoPack : defaults.monoPack,
        pages: Array.isArray(parsed.pages) ? parsed.pages : defaults.pages,
        siteConfig: mergeSiteConfigDefaults(parsed.siteConfig),
      };
    }
  } catch (err) {
    console.warn('Could not load local CMS JSON store, using seed defaults:', err.message);
  }

  return defaults;
}

const globalCache = globalThis;

if (!globalCache.__apothecaryState) {
  globalCache.__apothecaryState = {
    conn: null,
    promise: null,
    mode: 'pending',
    seeded: false,
    listenersAttached: false,
    memoryStore: loadInitialMemoryStore(),
  };
}

export function getMemoryStore() {
  return globalCache.__apothecaryState.memoryStore;
}

export function persistMemoryStore() {
  if (!canUseLocalJsonStore()) return false;
  try {
    const store = globalCache.__apothecaryState.memoryStore;
    const tempPath = `${LOCAL_STORE_PATH}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tempPath, LOCAL_STORE_PATH);
    return true;
  } catch (err) {
    console.warn('Could not persist local CMS JSON store:', err.message);
    return false;
  }
}

export function resetMemoryStore() {
  globalCache.__apothecaryState.memoryStore = {
    products: clone(productsData),
    monoPack: clone(monoPackData),
    pages: clone(pagesData),
    siteConfig: clone(siteConfigData),
  };
  if (canUseLocalJsonStore()) {
    try {
      if (fs.existsSync(LOCAL_STORE_PATH)) {
        fs.unlinkSync(LOCAL_STORE_PATH);
      }
    } catch {
      persistMemoryStore();
    }
  }
  return globalCache.__apothecaryState.memoryStore;
}

function ignoreDuplicateKeyError(err) {
  if (err?.code === 11000) return null;
  throw err;
}

export async function seedMongoIfEmpty() {
  if (globalCache.__apothecaryState.seeded) return;
  const count = await SiteConfig.countDocuments({ key: 'main' });
  if (count === 0) {
    await Promise.all([
      ...productsData.map((p) =>
        Product.findOneAndUpdate({ slug: p.slug }, { $set: p }, { upsert: true }).catch(
          ignoreDuplicateKeyError
        )
      ),
      ...monoPackData.map((m) =>
        MonoPackItem.findOneAndUpdate({ slug: m.slug }, { $set: m }, { upsert: true }).catch(
          ignoreDuplicateKeyError
        )
      ),
      ...pagesData.map((pg) =>
        PageContent.findOneAndUpdate({ pageKey: pg.pageKey }, { $set: pg }, { upsert: true }).catch(
          ignoreDuplicateKeyError
        )
      ),
      SiteConfig.findOneAndUpdate(
        { key: siteConfigData.key },
        { $set: siteConfigData },
        { upsert: true }
      ).catch(ignoreDuplicateKeyError),
    ]);
  }
  globalCache.__apothecaryState.seeded = true;
}

function getConfiguredMongoUri() {
  const raw = typeof process.env.MONGODB_URI === 'string' ? process.env.MONGODB_URI.trim() : '';
  if (!raw || /<[^>]+>/.test(raw)) {
    return '';
  }
  return raw;
}

function attachConnectionListeners(state) {
  if (state.listenersAttached) return;
  state.listenersAttached = true;

  const resetConnectionState = () => {
    state.conn = null;
    state.promise = null;
    state.mode = canUseLocalJsonStore() ? 'local-json' : 'memory-fallback';
  };

  mongoose.connection.on('disconnected', resetConnectionState);
  mongoose.connection.on('error', resetConnectionState);
}

/**
 * Serverless-safe database connector with cached Mongoose connection
 * and graceful local JSON / in-memory fallback when MONGODB_URI is absent or unreachable.
 */
export async function ensureDb() {
  const state = globalCache.__apothecaryState;
  const uri = getConfiguredMongoUri();
  const fallbackMode = canUseLocalJsonStore() ? 'local-json' : 'memory-fallback';

  if (!uri) {
    state.conn = null;
    state.promise = null;
    state.mode = fallbackMode;
    return { mode: fallbackMode };
  }

  attachConnectionListeners(state);

  const readyState = mongoose.connection.readyState;
  if (readyState === 1) {
    state.conn = mongoose;
    state.mode = 'mongodb';
    return { mode: 'mongodb' };
  }

  if (readyState === 2 && state.promise) {
    return state.promise;
  }

  if (state.promise) {
    return state.promise;
  }

  state.conn = null;
  mongoose.set('strictQuery', true);
  mongoose.set('bufferTimeoutMS', 3000);

  const connectPromise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 3500,
      connectTimeoutMS: 3500,
      maxPoolSize: 5,
    })
    .then(async (m) => {
      state.conn = m;
      state.mode = 'mongodb';
      await seedMongoIfEmpty();
      if (state.promise === connectPromise) {
        state.promise = null;
      }
      return { mode: 'mongodb' };
    })
    .catch((err) => {
      if (state.promise === connectPromise) {
        state.promise = null;
      }
      state.conn = null;
      state.mode = fallbackMode;
      console.warn(`MongoDB unavailable (${err.message}). Using ${fallbackMode} store.`);
      return { mode: fallbackMode };
    });

  state.promise = connectPromise;
  return connectPromise;
}
