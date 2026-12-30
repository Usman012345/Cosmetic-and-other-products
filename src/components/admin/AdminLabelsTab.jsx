import React from 'react';

function BilingualPair({ label, value, onChange, multiline = false }) {
  return (
    <div className="admin-bilingual">
      <div>
        <label className="admin-label">{label} (EN)</label>
        {multiline ? (
          <textarea
            className="admin-textarea"
            rows={2}
            value={value?.en || ''}
            onChange={(e) => onChange({ ...(value || {}), en: e.target.value })}
          />
        ) : (
          <input
            className="admin-input"
            value={value?.en || ''}
            onChange={(e) => onChange({ ...(value || {}), en: e.target.value })}
          />
        )}
      </div>
      <div>
        <label className="admin-label">{label} (IT)</label>
        {multiline ? (
          <textarea
            className="admin-textarea"
            rows={2}
            value={value?.it || ''}
            onChange={(e) => onChange({ ...(value || {}), it: e.target.value })}
          />
        ) : (
          <input
            className="admin-input"
            value={value?.it || ''}
            onChange={(e) => onChange({ ...(value || {}), it: e.target.value })}
          />
        )}
      </div>
    </div>
  );
}

export function AdminLabelsTab({ config, setConfig, saving, onSave }) {
  if (!config) return null;

  const cookie = config.cookieConsent || {};
  const ui = config.uiLabels || {};
  const pantry = ui.pantry || {};
  const detail = ui.productDetail || {};
  const prod = ui.production || {};

  const setCookie = (key, val) => {
    setConfig({ ...config, cookieConsent: { ...cookie, [key]: val } });
  };

  const setUiSection = (secKey, key, val) => {
    setConfig({
      ...config,
      uiLabels: {
        ...ui,
        [secKey]: { ...(ui[secKey] || {}), [key]: val },
      },
    });
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2 className="serif-heading">UI Micro-Copy, Table Headers &amp; Cookie Banner</h2>
          <p className="admin-muted">Control every remaining interface label, table column header, product detail badge, and cookie consent prompt.</p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          disabled={saving}
          onClick={onSave}
        >
          {saving ? 'Saving...' : 'Save UI Labels'}
        </button>
      </div>

      <div className="admin-grid-2">
        <div className="admin-card">
          <h3>Cookie Consent Banner &amp; Modal</h3>
          <div className="admin-field-stack">
            <BilingualPair label="Bottom Pill Label" value={cookie.pillLabel} onChange={(v) => setCookie('pillLabel', v)} />
            <BilingualPair label="Modal Title" value={cookie.modalTitle} onChange={(v) => setCookie('modalTitle', v)} />
            <BilingualPair label="Modal Body" value={cookie.modalBody} onChange={(v) => setCookie('modalBody', v)} multiline />
            <BilingualPair label="Accept All Button" value={cookie.acceptAll} onChange={(v) => setCookie('acceptAll', v)} />
            <BilingualPair label="Essential Only Button" value={cookie.essentialOnly} onChange={(v) => setCookie('essentialOnly', v)} />
            <BilingualPair label="Saved Status Text" value={cookie.savedStatus} onChange={(v) => setCookie('savedStatus', v)} />
          </div>
        </div>

        <div className="admin-card">
          <h3>Apothecary (Pantry) Page Labels</h3>
          <div className="admin-field-stack">
            <BilingualPair label="Available Sizes Heading" value={pantry.weightsTitle} onChange={(v) => setUiSection('pantry', 'weightsTitle', v)} />
            <BilingualPair label="Hover Cursor Label" value={pantry.discoverText} onChange={(v) => setUiSection('pantry', 'discoverText', v)} />
            <BilingualPair label="Amenities Col 1 (Product)" value={pantry.monoPackColProduct} onChange={(v) => setUiSection('pantry', 'monoPackColProduct', v)} />
            <BilingualPair label="Amenities Col 2 (Shelf life)" value={pantry.monoPackColShelfLife} onChange={(v) => setUiSection('pantry', 'monoPackColShelfLife', v)} />
            <BilingualPair label="Amenities Col 3 (Size)" value={pantry.monoPackColWeight} onChange={(v) => setUiSection('pantry', 'monoPackColWeight', v)} />
          </div>
        </div>

        <div className="admin-card">
          <h3>Product Detail Page Labels</h3>
          <div className="admin-field-stack">
            <BilingualPair label="Origin Badge" value={detail.originBadge} onChange={(v) => setUiSection('productDetail', 'originBadge', v)} />
            <BilingualPair label="Ingredients Prefix" value={detail.ingredientsPrefix} onChange={(v) => setUiSection('productDetail', 'ingredientsPrefix', v)} />
            <BilingualPair label="Useful Tips Label" value={detail.usefulTipsLabel} onChange={(v) => setUiSection('productDetail', 'usefulTipsLabel', v)} />
            <BilingualPair label="Available Weights Label" value={detail.availableWeightsLabel} onChange={(v) => setUiSection('productDetail', 'availableWeightsLabel', v)} />
            <BilingualPair label="Shelf Life Label" value={detail.shelfLifeLabel} onChange={(v) => setUiSection('productDetail', 'shelfLifeLabel', v)} />
            <BilingualPair label="Gallery Heading" value={detail.galleryTitle} onChange={(v) => setUiSection('productDetail', 'galleryTitle', v)} />
            <BilingualPair label="Other Products Heading" value={detail.otherProductsTitle} onChange={(v) => setUiSection('productDetail', 'otherProductsTitle', v)} />
            <BilingualPair label="Back to Pantry Button" value={detail.backToPantryLabel} onChange={(v) => setUiSection('productDetail', 'backToPantryLabel', v)} />
          </div>
        </div>

        <div className="admin-card">
          <h3>Harvest (Production) Page Table Headers</h3>
          <div className="admin-field-stack">
            <BilingualPair label="Orchard Col 1 (Botanical)" value={prod.citrusColVariety} onChange={(v) => setUiSection('production', 'citrusColVariety', v)} />
            <BilingualPair label="Orchard Col 2 (Harvest Window)" value={prod.citrusColAvailability} onChange={(v) => setUiSection('production', 'citrusColAvailability', v)} />
            <BilingualPair label="Orchard Col 3 (Crate)" value={prod.citrusColFormat} onChange={(v) => setUiSection('production', 'citrusColFormat', v)} />
            <BilingualPair label="Orchard Gallery Title" value={prod.citrusGalleryTitle} onChange={(v) => setUiSection('production', 'citrusGalleryTitle', v)} />
            <BilingualPair label="Cold-Press Col 1 (Ingredient)" value={prod.nutsColProduct} onChange={(v) => setUiSection('production', 'nutsColProduct', v)} />
            <BilingualPair label="Cold-Press Col 2 (Packaging)" value={prod.nutsColPackaging} onChange={(v) => setUiSection('production', 'nutsColPackaging', v)} />
            <BilingualPair label="Cold-Press Col 3 (Format)" value={prod.nutsColFormat} onChange={(v) => setUiSection('production', 'nutsColFormat', v)} />
            <BilingualPair label="Cold-Press Gallery Title" value={prod.nutsGalleryTitle} onChange={(v) => setUiSection('production', 'nutsGalleryTitle', v)} />
          </div>
        </div>
      </div>
    </section>
  );
}
