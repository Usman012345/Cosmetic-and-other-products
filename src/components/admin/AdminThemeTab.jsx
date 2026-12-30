import React from 'react';
import { AdminImageField } from '../AdminImageField';
import { BRAND_TEMPLATE } from '../../../shared/brandTemplate';

const DEFAULT_THEME = { ...BRAND_TEMPLATE.theme };

const COLOR_TOKENS = [
  { key: 'colorOrange', label: 'Accent Orange (--color-orange)' },
  { key: 'colorBorder', label: 'Burgundy Ink (--color-border)' },
  { key: 'colorWhite', label: 'Cream Canvas (--color-white)' },
  { key: 'colorYellow', label: 'Amber Gold (--color-yellow)' },
  { key: 'colorCardPeach', label: 'Product Card Peach (--color-card-peach)' },
  { key: 'colorSurfaceSolid', label: 'Solid Card Surface (--color-surface-solid)' },
];

export function AdminThemeTab({ config, setConfig, saving, onSave }) {
  if (!config) return null;
  const theme = { ...DEFAULT_THEME, ...(config.theme || {}) };
  const preloader = config.preloader || { enabled: true, images: [] };

  const setThemeKey = (key, val) => {
    setConfig({
      ...config,
      theme: { ...theme, [key]: val },
    });
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2 className="serif-heading">Theme Palette, Geometry &amp; Preloader</h2>
          <p className="admin-muted">Customize live CSS design tokens across the entire website and manage the opening botanical preloader.</p>
        </div>
        <div className="admin-btn-group">
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            onClick={() => setConfig({ ...config, theme: { ...DEFAULT_THEME } })}
          >
            Reset Palette Defaults
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            disabled={saving}
            onClick={onSave}
          >
            {saving ? 'Saving...' : 'Save Theme & Preloader'}
          </button>
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="admin-card">
          <h3>Color Tokens</h3>
          <div className="admin-color-grid">
            {COLOR_TOKENS.map((c) => (
              <div key={c.key} className="admin-color-item">
                <label className="admin-label">{c.label}</label>
                <div className="admin-color-row">
                  <input
                    type="color"
                    value={theme[c.key] || '#e94e1b'}
                    onChange={(e) => setThemeKey(c.key, e.target.value)}
                  />
                  <input
                    className="admin-input"
                    value={theme[c.key] || ''}
                    onChange={(e) => setThemeKey(c.key, e.target.value)}
                  />
                </div>
              </div>
            ))}

            <div>
              <label className="admin-label">Card Corner Radius (--border-round)</label>
              <input
                className="admin-input"
                placeholder="15px"
                value={theme.borderRadius || '15px'}
                onChange={(e) => setThemeKey('borderRadius', e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3>Live Palette Preview</h3>
          <div
            className="admin-theme-preview"
            style={{
              backgroundColor: theme.colorWhite,
              color: theme.colorBorder,
              borderColor: theme.colorBorder,
              borderRadius: theme.borderRadius || '15px',
            }}
          >
            <span
              className="admin-theme-preview__badge"
              style={{ backgroundColor: theme.colorYellow, color: theme.colorBorder }}
            >
              Lahori Botanical
            </span>
            <h4 className="serif-heading" style={{ color: theme.colorBorder }}>
              {config.brandName || BRAND_TEMPLATE.brandName}
            </h4>
            <p>
              Previewing live contrast between background canvas, ink color, peach card surface, and primary accent.
            </p>
            <div
              className="admin-theme-preview__card"
              style={{
                backgroundColor: theme.colorCardPeach,
                borderRadius: theme.borderRadius || '15px',
              }}
            >
              <span>Product Card Surface</span>
              <button
                type="button"
                style={{
                  backgroundColor: theme.colorOrange,
                  color: theme.colorWhite,
                  padding: '8px 16px',
                  borderRadius: '999px',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                }}
              >
                Accent CTA
              </button>
            </div>
          </div>

          <div className="admin-subcard" style={{ marginTop: '8px' }}>
            <h4>Opening Preloader Curtain</h4>
            <label className="admin-checkbox">
              <input
                type="checkbox"
                checked={preloader.enabled !== false}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    preloader: { ...preloader, enabled: e.target.checked },
                  })
                }
              />
              <span>Enable animated botanical preloader on initial page load</span>
            </label>

            {(preloader.images || []).map((imgUrl, idx) => (
              <div key={idx} className="admin-gallery-row">
                <AdminImageField
                  label={`Preloader Icon #${idx + 1}`}
                  value={imgUrl}
                  onChange={(url) => {
                    const next = [...(preloader.images || [])];
                    next[idx] = url;
                    setConfig({ ...config, preloader: { ...preloader, images: next } });
                  }}
                />
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  onClick={() => {
                    const next = (preloader.images || []).filter((_, i) => i !== idx);
                    setConfig({ ...config, preloader: { ...preloader, images: next } });
                  }}
                >
                  Remove Icon
                </button>
              </div>
            ))}

            <button
              type="button"
              className="admin-btn admin-btn--secondary"
              onClick={() =>
                setConfig({
                  ...config,
                  preloader: {
                    ...preloader,
                    images: [...(preloader.images || []), '/assets/svg/fruit-orange.svg'],
                  },
                })
              }
            >
              + Add Preloader Icon
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
