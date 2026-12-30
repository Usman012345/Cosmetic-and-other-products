import React from 'react';
import { BRAND_TEMPLATE } from '../../../shared/brandTemplate';

export function AdminOverviewTab({
  config,
  pages,
  products,
  monoPack,
  storageMode,
  blobConfigured,
  onSelectTab,
}) {
  const featuredCount = products.filter((p) => p.featuredInHomeMarquee).length;
  const storageLabel =
    storageMode === 'mongodb'
      ? 'MongoDB Persistent'
      : storageMode === 'local-json'
      ? 'Local JSON File Persistent'
      : 'In-Memory Fallback';

  return (
    <section className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2 className="serif-heading">Site Control Overview</h2>
          <p className="admin-muted">
            Manage every text, image, product, page section, navigation link, theme token, and SEO tag across English &amp; Italian.
          </p>
        </div>
        <div className="admin-btn-group">
          <a href="/en" target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn--ghost">
            Open EN Site ↗
          </a>
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn--ghost">
            Open IT Site ↗
          </a>
        </div>
      </div>

      <div className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <span className="admin-kpi-card__label">Products Catalog</span>
          <strong className="admin-kpi-card__value serif-heading">{products.length}</strong>
          <span className="admin-kpi-card__sub">{featuredCount} featured on Home Marquee</span>
        </div>
        <div className="admin-kpi-card">
          <span className="admin-kpi-card__label">Editable Pages</span>
          <strong className="admin-kpi-card__value serif-heading">{pages.length}</strong>
          <span className="admin-kpi-card__sub">Bilingual EN + IT &amp; SEO</span>
        </div>
        <div className="admin-kpi-card">
          <span className="admin-kpi-card__label">Mono Pack Rows</span>
          <strong className="admin-kpi-card__value serif-heading">{monoPack.length}</strong>
          <span className="admin-kpi-card__sub">Hospitality 30 ml / 30 g catalog</span>
        </div>
        <div className="admin-kpi-card">
          <span className="admin-kpi-card__label">Storage &amp; Media</span>
          <strong className="admin-kpi-card__value admin-kpi-card__value--sm">{storageLabel}</strong>
          <span className="admin-kpi-card__sub">
            {blobConfigured ? 'Vercel Blob CDN active' : 'Compressed inline/URL media'}
          </span>
        </div>
      </div>

      <div className="admin-card">
        <h3>Quick Jump Controls</h3>
        <div className="admin-quick-grid">
          {[
            {
              tab: 'site',
              title: 'Brand, Offices & Footer',
              desc: `${config?.brandName || BRAND_TEMPLATE.brandName} • ${config?.email || 'email'} • logos & SEO`,
            },
            {
              tab: 'theme',
              title: 'Theme & Preloader',
              desc: 'Live CSS colors, corner radius, preloader toggle & botanical icons',
            },
            {
              tab: 'navigation',
              title: 'Navigation Menus',
              desc: `${config?.navigation?.primary?.length || 0} primary & ${config?.navigation?.secondary?.length || 0} secondary links`,
            },
            {
              tab: 'pages',
              title: 'All 7 Pages Content',
              desc: 'Home, Apothecary categories, Harvest tables, Rituals, Heritage, Contacts, Privacy',
            },
            {
              tab: 'products',
              title: 'Products & 3D Jar Labels',
              desc: 'Edit descriptions, ingredients, weights, jar textures, cards & galleries',
            },
            {
              tab: 'monopack',
              title: 'Mono Pack Table',
              desc: 'Manage hospitality single-serve items, shelf life & weights',
            },
            {
              tab: 'labels',
              title: 'UI Labels & Cookie Banner',
              desc: 'Control table headers, badges, buttons & cookie consent modal copy',
            },
            {
              tab: 'backup',
              title: 'Backup, Raw JSON & Reset',
              desc: 'Export full JSON snapshot, import backup, or inspect raw CMS data',
            },
          ].map((card) => (
            <button
              key={card.tab}
              type="button"
              className="admin-quick-card"
              onClick={() => onSelectTab(card.tab)}
            >
              <strong>{card.title}</strong>
              <span>{card.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
