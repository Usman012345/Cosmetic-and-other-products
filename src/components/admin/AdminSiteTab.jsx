import React from 'react';
import { AdminImageField } from '../AdminImageField';

export function AdminSiteTab({ config, setConfig, saving, onSave }) {
  if (!config) return null;

  const updateOffice = (officeKey, field, val) => {
    setConfig({
      ...config,
      offices: {
        ...(config.offices || {}),
        [officeKey]: {
          ...(config.offices?.[officeKey] || {}),
          [field]: val,
        },
      },
    });
  };

  const updateOfficeLabel = (officeKey, langKey, val) => {
    setConfig({
      ...config,
      offices: {
        ...(config.offices || {}),
        [officeKey]: {
          ...(config.offices?.[officeKey] || {}),
          label: {
            ...(config.offices?.[officeKey]?.label || {}),
            [langKey]: val,
          },
        },
      },
    });
  };

  const updateBranding = (patch) => {
    setConfig({
      ...config,
      branding: { ...(config.branding || {}), ...patch },
    });
  };

  const updateDefaultSeo = (field, langKey, val) => {
    setConfig({
      ...config,
      branding: {
        ...(config.branding || {}),
        defaultSeo: {
          ...(config.branding?.defaultSeo || {}),
          [field]: {
            ...(config.branding?.defaultSeo?.[field] || {}),
            [langKey]: val,
          },
        },
      },
    });
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2 className="serif-heading">Brand, Offices, Logos &amp; Default SEO</h2>
          <p className="admin-muted">Global identity, legal entity, contact channels, footer artwork, and fallback SEO metadata.</p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          disabled={saving}
          onClick={onSave}
        >
          {saving ? 'Saving...' : 'Save Site & Brand'}
        </button>
      </div>

      <div className="admin-grid-2">
        <div className="admin-card">
          <h3>Identity &amp; Legal</h3>
          <div className="admin-field-stack">
            <label className="admin-label">Brand Name</label>
            <input
              className="admin-input"
              value={config.brandName || ''}
              onChange={(e) => setConfig({ ...config, brandName: e.target.value })}
            />
            <label className="admin-label">Legal Entity</label>
            <input
              className="admin-input"
              value={config.legalEntity || ''}
              onChange={(e) => setConfig({ ...config, legalEntity: e.target.value })}
            />
            <label className="admin-label">Tax ID / NTN</label>
            <input
              className="admin-input"
              value={config.vatNumber || ''}
              onChange={(e) => setConfig({ ...config, vatNumber: e.target.value })}
            />
            <label className="admin-label">Copyright Year</label>
            <input
              className="admin-input"
              value={config.copyrightYear || ''}
              onChange={(e) => setConfig({ ...config, copyrightYear: e.target.value })}
            />
          </div>
        </div>

        <div className="admin-card">
          <h3>Contact &amp; Channels</h3>
          <div className="admin-field-stack">
            <label className="admin-label">Contact Email</label>
            <input
              className="admin-input"
              value={config.email || ''}
              onChange={(e) => setConfig({ ...config, email: e.target.value })}
            />
            <label className="admin-label">Phone Number (optional)</label>
            <input
              className="admin-input"
              placeholder="+92 300 ..."
              value={config.phone || ''}
              onChange={(e) => setConfig({ ...config, phone: e.target.value })}
            />
            <label className="admin-label">External Shop URL</label>
            <input
              className="admin-input"
              value={config.externalShopUrl || ''}
              onChange={(e) => setConfig({ ...config, externalShopUrl: e.target.value })}
            />
            <label className="admin-label">Instagram URL</label>
            <input
              className="admin-input"
              value={config.instagramUrl || ''}
              onChange={(e) => setConfig({ ...config, instagramUrl: e.target.value })}
            />
            <label className="admin-label">Instagram Display Handle</label>
            <input
              className="admin-input"
              value={config.instagramHandle || ''}
              onChange={(e) => setConfig({ ...config, instagramHandle: e.target.value })}
            />
          </div>
        </div>

        <div className="admin-card">
          <h3>Offices (Labels &amp; Addresses)</h3>
          <div className="admin-field-stack">
            <div className="admin-bilingual">
              <div>
                <label className="admin-label">Registered Label (EN)</label>
                <input
                  className="admin-input"
                  value={config.offices?.registered?.label?.en || ''}
                  onChange={(e) => updateOfficeLabel('registered', 'en', e.target.value)}
                />
              </div>
              <div>
                <label className="admin-label">Registered Label (IT)</label>
                <input
                  className="admin-input"
                  value={config.offices?.registered?.label?.it || ''}
                  onChange={(e) => updateOfficeLabel('registered', 'it', e.target.value)}
                />
              </div>
            </div>
            <label className="admin-label">Registered Office Address</label>
            <input
              className="admin-input"
              value={config.offices?.registered?.address || ''}
              onChange={(e) => updateOffice('registered', 'address', e.target.value)}
            />

            <div className="admin-bilingual" style={{ marginTop: '8px' }}>
              <div>
                <label className="admin-label">Operational Label (EN)</label>
                <input
                  className="admin-input"
                  value={config.offices?.operational?.label?.en || ''}
                  onChange={(e) => updateOfficeLabel('operational', 'en', e.target.value)}
                />
              </div>
              <div>
                <label className="admin-label">Operational Label (IT)</label>
                <input
                  className="admin-input"
                  value={config.offices?.operational?.label?.it || ''}
                  onChange={(e) => updateOfficeLabel('operational', 'it', e.target.value)}
                />
              </div>
            </div>
            <label className="admin-label">Operational Office Address</label>
            <input
              className="admin-input"
              value={config.offices?.operational?.address || ''}
              onChange={(e) => updateOffice('operational', 'address', e.target.value)}
            />
          </div>
        </div>

        <div className="admin-card">
          <h3>Footer Copy &amp; Designer Credit</h3>
          <div className="admin-field-stack">
            <div className="admin-bilingual">
              <div>
                <label className="admin-label">Follow Us Label (EN)</label>
                <input
                  className="admin-input"
                  value={config.footer?.followUsLabel?.en || ''}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      footer: {
                        ...(config.footer || {}),
                        followUsLabel: { ...(config.footer?.followUsLabel || {}), en: e.target.value },
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className="admin-label">Follow Us Label (IT)</label>
                <input
                  className="admin-input"
                  value={config.footer?.followUsLabel?.it || ''}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      footer: {
                        ...(config.footer || {}),
                        followUsLabel: { ...(config.footer?.followUsLabel || {}), it: e.target.value },
                      },
                    })
                  }
                />
              </div>
            </div>
            <label className="admin-label">Inquiry Prompt (EN)</label>
            <textarea
              className="admin-textarea"
              rows={2}
              value={config.footer?.inquiryPrompt?.en || ''}
              onChange={(e) =>
                setConfig({
                  ...config,
                  footer: {
                    ...(config.footer || {}),
                    inquiryPrompt: { ...(config.footer?.inquiryPrompt || {}), en: e.target.value },
                  },
                })
              }
            />
            <label className="admin-label">Inquiry Prompt (IT)</label>
            <textarea
              className="admin-textarea"
              rows={2}
              value={config.footer?.inquiryPrompt?.it || ''}
              onChange={(e) =>
                setConfig({
                  ...config,
                  footer: {
                    ...(config.footer || {}),
                    inquiryPrompt: { ...(config.footer?.inquiryPrompt || {}), it: e.target.value },
                  },
                })
              }
            />

            <div className="admin-bilingual">
              <div>
                <label className="admin-label">Designer Credit Label (EN)</label>
                <input
                  className="admin-input"
                  value={config.designerCredit?.label?.en || ''}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      designerCredit: {
                        ...(config.designerCredit || {}),
                        label: { ...(config.designerCredit?.label || {}), en: e.target.value },
                      },
                    })
                  }
                />
              </div>
              <div>
                <label className="admin-label">Designer Credit Label (IT)</label>
                <input
                  className="admin-input"
                  value={config.designerCredit?.label?.it || ''}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      designerCredit: {
                        ...(config.designerCredit || {}),
                        label: { ...(config.designerCredit?.label || {}), it: e.target.value },
                      },
                    })
                  }
                />
              </div>
            </div>
            <div className="admin-bilingual">
              <div>
                <label className="admin-label">Designer Name</label>
                <input
                  className="admin-input"
                  value={config.designerCredit?.name || ''}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      designerCredit: { ...(config.designerCredit || {}), name: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className="admin-label">Designer URL</label>
                <input
                  className="admin-input"
                  value={config.designerCredit?.url || ''}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      designerCredit: { ...(config.designerCredit || {}), url: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3>Brand Logos &amp; Favicon</h3>
          <div className="admin-field-stack">
            <AdminImageField
              label="Custom Header Logo (leave empty for built-in SVG)"
              value={config.branding?.headerLogoUrl || ''}
              onChange={(url) => updateBranding({ headerLogoUrl: url })}
            />
            <AdminImageField
              label="Browser Favicon"
              value={config.branding?.faviconUrl || ''}
              onChange={(url) => updateBranding({ faviconUrl: url })}
            />
            <AdminImageField
              label="Footer Wordmark / Logotipo"
              value={config.footer?.logotipoUrl || ''}
              onChange={(url) =>
                setConfig({
                  ...config,
                  footer: { ...(config.footer || {}), logotipoUrl: url },
                })
              }
            />
            <AdminImageField
              label="Footer Symbol / Simbolo"
              value={config.footer?.simboloUrl || ''}
              onChange={(url) =>
                setConfig({
                  ...config,
                  footer: { ...(config.footer || {}), simboloUrl: url },
                })
              }
            />
          </div>
        </div>

        <div className="admin-card">
          <h3>Global Default SEO</h3>
          <div className="admin-field-stack">
            <label className="admin-label">Default Title (EN)</label>
            <input
              className="admin-input"
              value={config.branding?.defaultSeo?.title?.en || ''}
              onChange={(e) => updateDefaultSeo('title', 'en', e.target.value)}
            />
            <label className="admin-label">Default Title (IT)</label>
            <input
              className="admin-input"
              value={config.branding?.defaultSeo?.title?.it || ''}
              onChange={(e) => updateDefaultSeo('title', 'it', e.target.value)}
            />
            <label className="admin-label">Default Meta Description (EN)</label>
            <textarea
              className="admin-textarea"
              rows={3}
              value={config.branding?.defaultSeo?.description?.en || ''}
              onChange={(e) => updateDefaultSeo('description', 'en', e.target.value)}
            />
            <label className="admin-label">Default Meta Description (IT)</label>
            <textarea
              className="admin-textarea"
              rows={3}
              value={config.branding?.defaultSeo?.description?.it || ''}
              onChange={(e) => updateDefaultSeo('description', 'it', e.target.value)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
