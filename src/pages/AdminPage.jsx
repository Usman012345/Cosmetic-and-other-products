import React, { useEffect, useState } from 'react';
import { adminApi } from '../services/api';
import { useNavigation } from '../context/NavigationContext';
import { AdminOverviewTab } from '../components/admin/AdminOverviewTab';
import { AdminSiteTab } from '../components/admin/AdminSiteTab';
import { AdminThemeTab } from '../components/admin/AdminThemeTab';
import { AdminNavigationTab } from '../components/admin/AdminNavigationTab';
import { AdminPagesTab } from '../components/admin/AdminPagesTab';
import { AdminProductsTab } from '../components/admin/AdminProductsTab';
import { AdminMonoPackTab } from '../components/admin/AdminMonoPackTab';
import { AdminLabelsTab } from '../components/admin/AdminLabelsTab';
import { AdminBackupTab } from '../components/admin/AdminBackupTab';
import { BRAND_TEMPLATE } from '../../shared/brandTemplate';
import './AdminPage.css';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function createBlankProduct(sortOrder = 11) {
  return {
    slug: `product_${Date.now()}`,
    category: 'marmelade_jams',
    categoryLabel: { en: 'Hydrosols & Elixirs', it: 'Idrolati ed Elisir' },
    name: { en: 'New Botanical Formula', it: 'Nuova Formula Botanica' },
    shortLabel: { en: 'NEW FORMULA', it: 'NUOVA FORMULA' },
    description: {
      en: 'Crafted in small batches in Lahore from cold-pressed botanicals.',
      it: 'Prodotto artigianalmente a Lahore con estratti botanici spremuti a freddo.',
    },
    ingredients: {
      en: 'Organic botanical distillate*, cold-pressed sweet almond oil*. *organic',
      it: 'Distillato botanico biologico*, olio di mandorle dolci spremuto a freddo*. *biologico',
    },
    usefulTips: {
      en: 'Apply onto clean damp skin morning and evening.',
      it: 'Applicare su pelle pulita e umida mattina e sera.',
    },
    availableWeights: ['100 ml'],
    pricePkr: 2450,
    shelfLife: { en: '24 months', it: '24 mesi' },
    jarBaseImage: '/assets/svg/jar-base.svg',
    jarLabelImage: '/assets/images/label-elixir.svg',
    cardImage: '/assets/images/card-preserve.svg',
    galleryImages: ['/assets/images/gallery-citrus-1.svg'],
    labelAccent: '#e94e1b',
    labelBg: '#fdf3eb',
    featuredInHomeMarquee: false,
    sortOrder,
  };
}

export function AdminPage() {
  const { refreshConfig, navigateWithTransition } = useNavigation();
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [loginKey, setLoginKey] = useState('');
  const [showLoginKey, setShowLoginKey] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [storageMode, setStorageMode] = useState('memory-fallback');
  const [blobConfigured, setBlobConfigured] = useState(false);

  const [activeTab, setActiveTab] = useState('overview');
  const [config, setConfig] = useState(null);
  const [pages, setPages] = useState([]);
  const [products, setProducts] = useState([]);
  const [monoPack, setMonoPack] = useState([]);

  const [selectedProductSlug, setSelectedProductSlug] = useState('');
  const [productDraft, setProductDraft] = useState(null);
  const [isNewProduct, setIsNewProduct] = useState(false);

  const [selectedPageKey, setSelectedPageKey] = useState('home');
  const [pageDraft, setPageDraft] = useState(null);

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (text, type = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  const applyLoadedPayload = (data) => {
    if (data.storage) setStorageMode(data.storage);
    if (data.blobConfigured !== undefined) setBlobConfigured(Boolean(data.blobConfigured));
    setConfig(clone(data.config));
    setPages(clone(data.pages || []));
    setProducts(clone(data.products || []));
    setMonoPack(clone(data.monoPack || []));

    if (data.products?.length) {
      const match =
        data.products.find((p) => p.slug === selectedProductSlug) || data.products[0];
      setSelectedProductSlug(match.slug);
      setProductDraft(clone(match));
      setIsNewProduct(false);
    } else {
      setSelectedProductSlug('');
      setProductDraft(null);
    }

    if (data.pages?.length) {
      const matchPg =
        data.pages.find((p) => p.pageKey === selectedPageKey) ||
        data.pages.find((p) => p.pageKey === 'home') ||
        data.pages[0];
      setSelectedPageKey(matchPg.pageKey);
      setPageDraft(clone(matchPg));
    }
  };

  const loadAllAdminData = async () => {
    const data = await adminApi.getAll();
    applyLoadedPayload(data);
  };

  useEffect(() => {
    adminApi
      .getSession()
      .then(async (res) => {
        setStorageMode(res.storage);
        setBlobConfigured(Boolean(res.blobConfigured));
        if (res.authenticated) {
          await loadAllAdminData();
          setAuthenticated(true);
        }
      })
      .catch(() => {})
      .finally(() => setCheckingSession(false));
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      await adminApi.login(loginKey);
      await loadAllAdminData();
      setLoginKey('');
      setAuthenticated(true);
    } catch (err) {
      setLoginError(err.message || 'Invalid login key');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await adminApi.logout().catch(() => {});
    setAuthenticated(false);
    setConfig(null);
  };

  const handleSaveConfig = async (overrideConfig = null) => {
    const payload = overrideConfig || config;
    if (!payload) return;
    setSaving(true);
    try {
      const res = await adminApi.updateConfig(payload);
      setConfig(clone(res.config));
      refreshConfig();
      showToast('Site configuration saved!');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSelectProduct = (slug) => {
    const found = products.find((p) => p.slug === slug);
    if (!found) return;
    setSelectedProductSlug(slug);
    setProductDraft(clone(found));
    setIsNewProduct(false);
  };

  const handleNewProduct = () => {
    const blank = createBlankProduct(products.length + 1);
    setProductDraft(blank);
    setSelectedProductSlug(blank.slug);
    setIsNewProduct(true);
  };

  const handleDuplicateProduct = () => {
    if (!productDraft) return;
    const copy = clone(productDraft);
    copy.slug = `${productDraft.slug}_copy_${Date.now().toString().slice(-4)}`;
    copy.name = {
      en: `${productDraft.name?.en || 'Product'} (Copy)`,
      it: `${productDraft.name?.it || 'Prodotto'} (Copia)`,
    };
    copy.sortOrder = products.length + 1;
    setProductDraft(copy);
    setSelectedProductSlug(copy.slug);
    setIsNewProduct(true);
    showToast('Draft duplicated — click Create Product to save.');
  };

  const handleSaveProduct = async () => {
    if (!productDraft) return;
    setSaving(true);
    try {
      if (isNewProduct) {
        const res = await adminApi.createProduct(productDraft);
        const nextList = [...products, res.product];
        setProducts(nextList);
        setSelectedProductSlug(res.product.slug);
        setProductDraft(clone(res.product));
        setIsNewProduct(false);
        showToast(`Created product "${res.product.name.en}"`);
      } else {
        const res = await adminApi.updateProduct(selectedProductSlug, productDraft);
        setProducts((prev) =>
          prev.map((p) => (p.slug === selectedProductSlug ? res.product : p))
        );
        setSelectedProductSlug(res.product.slug);
        setProductDraft(clone(res.product));
        showToast(`Saved "${res.product.name.en}"`);
      }
      refreshConfig();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async () => {
    if (!productDraft || isNewProduct) return;
    if (!window.confirm(`Delete "${productDraft.name.en}"?`)) return;
    setSaving(true);
    try {
      await adminApi.deleteProduct(selectedProductSlug);
      const remaining = products.filter((p) => p.slug !== selectedProductSlug);
      setProducts(remaining);
      if (remaining.length) {
        setSelectedProductSlug(remaining[0].slug);
        setProductDraft(clone(remaining[0]));
      } else {
        setSelectedProductSlug('');
        setProductDraft(null);
      }
      refreshConfig();
      showToast('Product deleted.');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSelectPage = (pageKey) => {
    const found = pages.find((p) => p.pageKey === pageKey);
    if (!found) return;
    setSelectedPageKey(pageKey);
    setPageDraft(clone(found));
  };

  const handleSavePage = async () => {
    if (!pageDraft) return;
    setSaving(true);
    try {
      const res = await adminApi.updatePage(selectedPageKey, pageDraft);
      setPages((prev) =>
        prev.map((pg) => (pg.pageKey === selectedPageKey ? res.page : pg))
      );
      setPageDraft(clone(res.page));
      refreshConfig();
      showToast(`Saved "${selectedPageKey}" page content!`);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveMonoPackItem = async (item) => {
    setSaving(true);
    try {
      if (item._isNew) {
        const payload = { ...item };
        delete payload._isNew;
        const res = await adminApi.createMonoPack(payload);
        setMonoPack((prev) =>
          prev.map((m) => (m.slug === item.slug ? res.item : m))
        );
      } else {
        const res = await adminApi.updateMonoPack(item.slug, item);
        setMonoPack((prev) =>
          prev.map((m) => (m.slug === item.slug ? res.item : m))
        );
      }
      refreshConfig();
      showToast('Mono Pack row saved!');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAllMonoPack = async () => {
    setSaving(true);
    try {
      const res = await adminApi.saveAllMonoPack(monoPack);
      setMonoPack(clone(res.items || []));
      refreshConfig();
      showToast('All Mono Pack rows saved!');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMonoPackItem = async (slug, isNew) => {
    if (isNew) {
      setMonoPack((prev) => prev.filter((m) => m.slug !== slug));
      return;
    }
    setSaving(true);
    try {
      await adminApi.deleteMonoPack(slug);
      setMonoPack((prev) => prev.filter((m) => m.slug !== slug));
      refreshConfig();
      showToast('Mono Pack row deleted.');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleImportBundle = async (bundle) => {
    setSaving(true);
    try {
      const res = await adminApi.importAll(bundle);
      applyLoadedPayload(res);
      refreshConfig();
      showToast('Backup bundle imported and applied!');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleResetAll = async () => {
    if (!window.confirm('Reset all site text, products, images, and theme back to factory defaults?')) {
      return;
    }
    setSaving(true);
    try {
      const data = await adminApi.resetAll();
      applyLoadedPayload(data);
      refreshConfig();
      showToast(`Restored default ${BRAND_TEMPLATE.brandName} content.`);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (checkingSession) {
    return (
      <main className="admin-auth-screen">
        <div className="admin-auth-card">
          <p className="serif-heading">Checking session...</p>
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="admin-auth-screen">
        <form className="admin-auth-card" onSubmit={handleLogin}>
          <span className="admin-badge">APOTHECARY STUDIO CMS</span>
          <h1 className="admin-auth-title serif-heading">Admin Access</h1>
          <p className="admin-auth-sub">
            Enter the <code>ADMIN_LOGIN_KEY</code> configured in your environment variables to manage all site content, products, pages, navigation, theme, and SEO.
          </p>

          <label className="admin-label" htmlFor="admin-key-input">
            Admin Login Key
          </label>
          <div className="admin-key-input-row">
            <input
              id="admin-key-input"
              type={showLoginKey ? 'text' : 'password'}
              className="admin-input"
              value={loginKey}
              onChange={(e) => setLoginKey(e.target.value)}
              placeholder="Enter admin key"
              autoFocus
              required
            />
            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={() => setShowLoginKey((v) => !v)}
            >
              {showLoginKey ? 'Hide' : 'Show'}
            </button>
          </div>

          {loginError && <p className="admin-inline-error">{loginError}</p>}

          <div className="admin-auth-actions">
            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={() => navigateWithTransition('/en')}
            >
              ← Back to Site
            </button>
            <button
              type="submit"
              className="admin-btn admin-btn--primary"
              disabled={loggingIn}
            >
              {loggingIn ? 'Verifying...' : 'Unlock CMS'}
            </button>
          </div>
        </form>
      </main>
    );
  }

  const pantryCategories =
    pages.find((p) => p.pageKey === 'pantry')?.sections?.categories || [];

  const storagePillClass =
    storageMode === 'mongodb' || storageMode === 'local-json' ? 'is-db' : 'is-mem';
  const storagePillText =
    storageMode === 'mongodb'
      ? '● MongoDB Persistent'
      : storageMode === 'local-json'
      ? '● Local JSON Persistent'
      : '● Memory Fallback (Set MONGODB_URI)';

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'site', label: 'Brand, Offices & SEO' },
    { id: 'theme', label: 'Theme & Preloader' },
    { id: 'navigation', label: 'Navigation Menus' },
    { id: 'pages', label: `Pages (${pages.length})` },
    { id: 'products', label: `Products (${products.length})` },
    { id: 'monopack', label: `Mono Pack (${monoPack.length})` },
    { id: 'labels', label: 'UI Labels & Cookies' },
    { id: 'backup', label: 'Backup & Raw JSON' },
  ];

  return (
    <main className="admin-dashboard">
      <header className="admin-topbar">
        <div className="admin-topbar__left">
          <h1 className="admin-topbar__title serif-heading">
            {config?.brandName || BRAND_TEMPLATE.shortName} Studio CMS
          </h1>
          <span className={`admin-status-pill ${storagePillClass}`}>{storagePillText}</span>
          {blobConfigured && <span className="admin-status-pill is-db">● Vercel Blob Active</span>}
        </div>

        <div className="admin-topbar__actions">
          <a href="/en" target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn--ghost">
            View Site ↗
          </a>
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            onClick={handleResetAll}
            disabled={saving}
          >
            Reset Defaults
          </button>
          <button type="button" className="admin-btn admin-btn--secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {toast && (
        <div className={`admin-toast ${toast.type === 'error' ? 'is-error' : ''}`}>
          {toast.text}
        </div>
      )}

      <div className="admin-workspace">
        <nav className="admin-rail" aria-label="CMS Sections">
          {navItems.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`admin-rail-btn ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="admin-body">
          {activeTab === 'overview' && (
            <AdminOverviewTab
              config={config}
              pages={pages}
              products={products}
              monoPack={monoPack}
              storageMode={storageMode}
              blobConfigured={blobConfigured}
              onSelectTab={setActiveTab}
            />
          )}

          {activeTab === 'site' && (
            <AdminSiteTab
              config={config}
              setConfig={setConfig}
              saving={saving}
              onSave={() => handleSaveConfig()}
            />
          )}

          {activeTab === 'theme' && (
            <AdminThemeTab
              config={config}
              setConfig={setConfig}
              saving={saving}
              onSave={() => handleSaveConfig()}
            />
          )}

          {activeTab === 'navigation' && (
            <AdminNavigationTab
              config={config}
              setConfig={setConfig}
              saving={saving}
              onSave={() => handleSaveConfig()}
            />
          )}

          {activeTab === 'pages' && (
            <AdminPagesTab
              pages={pages}
              selectedPageKey={selectedPageKey}
              pageDraft={pageDraft}
              setPageDraft={setPageDraft}
              onSelectPage={handleSelectPage}
              onSavePage={handleSavePage}
              onJumpToTab={setActiveTab}
              products={products}
              saving={saving}
            />
          )}

          {activeTab === 'products' && (
            <AdminProductsTab
              products={products}
              pantryCategories={pantryCategories}
              selectedProductSlug={selectedProductSlug}
              productDraft={productDraft}
              setProductDraft={setProductDraft}
              isNewProduct={isNewProduct}
              onNewProduct={handleNewProduct}
              onDuplicateProduct={handleDuplicateProduct}
              onSelectProduct={handleSelectProduct}
              onSaveProduct={handleSaveProduct}
              onDeleteProduct={handleDeleteProduct}
              saving={saving}
            />
          )}

          {activeTab === 'monopack' && (
            <AdminMonoPackTab
              monoPack={monoPack}
              setMonoPack={setMonoPack}
              onSaveItem={handleSaveMonoPackItem}
              onSaveAll={handleSaveAllMonoPack}
              onDeleteItem={handleDeleteMonoPackItem}
              saving={saving}
            />
          )}

          {activeTab === 'labels' && (
            <AdminLabelsTab
              config={config}
              setConfig={setConfig}
              saving={saving}
              onSave={() => handleSaveConfig()}
            />
          )}

          {activeTab === 'backup' && (
            <AdminBackupTab
              config={config}
              pages={pages}
              products={products}
              monoPack={monoPack}
              onImportBundle={handleImportBundle}
              onApplyRawConfig={(rawCfg) => handleSaveConfig(rawCfg)}
              onResetAll={handleResetAll}
              saving={saving}
              showToast={showToast}
            />
          )}
        </div>
      </div>
    </main>
  );
}

export default AdminPage;
