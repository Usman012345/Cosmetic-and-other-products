import React, { useEffect, useRef, useState } from 'react';
import { BRAND_TEMPLATE, STORAGE_KEYS } from '../../../shared/brandTemplate';

export function AdminBackupTab({
  config,
  pages,
  products,
  monoPack,
  onImportBundle,
  onApplyRawConfig,
  onResetAll,
  saving,
  showToast,
}) {
  const fileInputRef = useRef(null);
  const [inspectTarget, setInspectTarget] = useState('config');
  const [rawJson, setRawJson] = useState('');

  useEffect(() => {
    const map = { config, pages, products, monoPack };
    setRawJson(JSON.stringify(map[inspectTarget] ?? null, null, 2));
  }, [inspectTarget, config, pages, products, monoPack]);

  const handleExport = () => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      config,
      pages,
      products,
      monoPack,
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${STORAGE_KEYS.backupFilePrefix}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON exported!');
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed.config || !Array.isArray(parsed.pages) || !Array.isArray(parsed.products) || !Array.isArray(parsed.monoPack)) {
        throw new Error('Invalid backup structure. Needs config, pages, products, and monoPack.');
      }
      if (!window.confirm('Overwrite the entire site with this backup file?')) return;
      await onImportBundle(parsed);
    } catch (err) {
      showToast(err.message || 'Failed to parse backup file', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const handleApplyRaw = async () => {
    try {
      const parsed = JSON.parse(rawJson);
      if (inspectTarget === 'config') {
        await onApplyRawConfig(parsed);
      } else {
        const bundle = {
          config,
          pages,
          products,
          monoPack,
          [inspectTarget]: parsed,
        };
        if (!window.confirm(`Apply raw JSON changes to "${inspectTarget}"?`)) return;
        await onImportBundle(bundle);
      }
    } catch (err) {
      showToast(err.message || 'Invalid JSON syntax', 'error');
    }
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2 className="serif-heading">Backup, Import, Raw JSON &amp; Reset</h2>
          <p className="admin-muted">Download a complete snapshot of your site, restore from JSON, edit raw CMS records directly, or reset to factory defaults.</p>
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="admin-card">
          <h3>Full Site Backup &amp; Restore</h3>
          <p className="admin-muted">
            Includes all global brand settings, theme tokens, navigation, all 7 pages, all products, and mono pack items.
          </p>
          <div className="admin-btn-group">
            <button type="button" className="admin-btn admin-btn--primary" onClick={handleExport}>
              Download Full JSON Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              onChange={handleImportFile}
            />
            <button
              type="button"
              className="admin-btn admin-btn--secondary"
              disabled={saving}
              onClick={() => fileInputRef.current?.click()}
            >
              Import Backup JSON
            </button>
          </div>
        </div>

        <div className="admin-card">
          <h3>Factory Reset</h3>
          <p className="admin-muted">
            Restores the original {BRAND_TEMPLATE.brandName} seed data across site config, theme, pages, products, and mono pack items.
          </p>
          <div className="admin-btn-group">
            <button
              type="button"
              className="admin-btn admin-btn--danger"
              disabled={saving}
              onClick={onResetAll}
            >
              Reset Everything to Factory Defaults
            </button>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-panel__head">
          <h3>Raw JSON Inspector &amp; Direct Editor</h3>
          <div className="admin-btn-group">
            <select
              className="admin-input"
              style={{ width: 'auto' }}
              value={inspectTarget}
              onChange={(e) => setInspectTarget(e.target.value)}
            >
              <option value="config">Site Config (config)</option>
              <option value="pages">All Pages (pages)</option>
              <option value="products">All Products (products)</option>
              <option value="monoPack">Mono Pack (monoPack)</option>
            </select>
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              disabled={saving}
              onClick={handleApplyRaw}
            >
              {saving ? 'Applying...' : `Save Raw ${inspectTarget}`}
            </button>
          </div>
        </div>
        <textarea
          className="admin-textarea admin-json-editor"
          rows={18}
          value={rawJson}
          onChange={(e) => setRawJson(e.target.value)}
          spellCheck={false}
        />
      </div>
    </section>
  );
}
