import React from 'react';

function moveItem(list, index, delta) {
  const target = index + delta;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function AdminNavigationTab({ config, setConfig, saving, onSave }) {
  if (!config) return null;
  const nav = config.navigation || {};
  const primary = nav.primary || [];
  const secondary = nav.secondary || [];

  const setNav = (patch) => {
    setConfig({
      ...config,
      navigation: { ...nav, ...patch },
    });
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2 className="serif-heading">Header, Full-Page Menu &amp; Footer Links</h2>
          <p className="admin-muted">Control menu button labels, primary diagonal links, secondary links, and privacy routes in EN &amp; IT.</p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          disabled={saving}
          onClick={onSave}
        >
          {saving ? 'Saving...' : 'Save Navigation'}
        </button>
      </div>

      <div className="admin-card">
        <h3>Header Menu Button Labels</h3>
        <div className="admin-grid-2">
          <div className="admin-bilingual">
            <div>
              <label className="admin-label">Open Label (EN)</label>
              <input
                className="admin-input"
                value={nav.menuLabel?.en || ''}
                onChange={(e) =>
                  setNav({ menuLabel: { ...(nav.menuLabel || {}), en: e.target.value } })
                }
              />
            </div>
            <div>
              <label className="admin-label">Open Label (IT)</label>
              <input
                className="admin-input"
                value={nav.menuLabel?.it || ''}
                onChange={(e) =>
                  setNav({ menuLabel: { ...(nav.menuLabel || {}), it: e.target.value } })
                }
              />
            </div>
          </div>
          <div className="admin-bilingual">
            <div>
              <label className="admin-label">Close Label (EN)</label>
              <input
                className="admin-input"
                value={nav.closeLabel?.en || ''}
                onChange={(e) =>
                  setNav({ closeLabel: { ...(nav.closeLabel || {}), en: e.target.value } })
                }
              />
            </div>
            <div>
              <label className="admin-label">Close Label (IT)</label>
              <input
                className="admin-input"
                value={nav.closeLabel?.it || ''}
                onChange={(e) =>
                  setNav({ closeLabel: { ...(nav.closeLabel || {}), it: e.target.value } })
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-panel__head">
          <h3>Primary Navigation Links</h3>
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() =>
              setNav({
                primary: [
                  ...primary,
                  {
                    key: `nav-${Date.now()}`,
                    label: { en: 'NEW LINK', it: 'NUOVO LINK' },
                    path: { en: '/en', it: '/' },
                  },
                ],
              })
            }
          >
            + Add Primary Link
          </button>
        </div>

        {primary.map((item, idx) => (
          <div key={item.key || idx} className="admin-subcard">
            <div className="admin-panel__head">
              <strong>#{idx + 1} · {item.key || 'link'}</strong>
              <div className="admin-btn-group">
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  disabled={idx === 0}
                  onClick={() => setNav({ primary: moveItem(primary, idx, -1) })}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  disabled={idx === primary.length - 1}
                  onClick={() => setNav({ primary: moveItem(primary, idx, 1) })}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--danger"
                  onClick={() => setNav({ primary: primary.filter((_, i) => i !== idx) })}
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="admin-grid-2">
              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Label (EN)</label>
                  <input
                    className="admin-input"
                    value={item.label?.en || ''}
                    onChange={(e) => {
                      const next = [...primary];
                      next[idx] = { ...item, label: { ...(item.label || {}), en: e.target.value } };
                      setNav({ primary: next });
                    }}
                  />
                </div>
                <div>
                  <label className="admin-label">Label (IT)</label>
                  <input
                    className="admin-input"
                    value={item.label?.it || ''}
                    onChange={(e) => {
                      const next = [...primary];
                      next[idx] = { ...item, label: { ...(item.label || {}), it: e.target.value } };
                      setNav({ primary: next });
                    }}
                  />
                </div>
              </div>
              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Path (EN)</label>
                  <input
                    className="admin-input"
                    value={item.path?.en || ''}
                    onChange={(e) => {
                      const next = [...primary];
                      next[idx] = { ...item, path: { ...(item.path || {}), en: e.target.value } };
                      setNav({ primary: next });
                    }}
                  />
                </div>
                <div>
                  <label className="admin-label">Path (IT)</label>
                  <input
                    className="admin-input"
                    value={item.path?.it || ''}
                    onChange={(e) => {
                      const next = [...primary];
                      next[idx] = { ...item, path: { ...(item.path || {}), it: e.target.value } };
                      setNav({ primary: next });
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <div className="admin-panel__head">
          <h3>Secondary Navigation Links</h3>
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() =>
              setNav({
                secondary: [
                  ...secondary,
                  {
                    key: `sec-${Date.now()}`,
                    label: { en: 'New Link', it: 'Nuovo Link' },
                    path: { en: '/en/contatti', it: '/contatti' },
                    external: false,
                  },
                ],
              })
            }
          >
            + Add Secondary Link
          </button>
        </div>

        {secondary.map((item, idx) => (
          <div key={item.key || idx} className="admin-subcard">
            <div className="admin-panel__head">
              <div className="admin-inline-row">
                <strong>#{idx + 1} · {item.key || 'link'}</strong>
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={Boolean(item.external)}
                    onChange={(e) => {
                      const next = [...secondary];
                      next[idx] = { ...item, external: e.target.checked };
                      setNav({ secondary: next });
                    }}
                  />
                  <span>External Link (opens new tab)</span>
                </label>
              </div>
              <div className="admin-btn-group">
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  disabled={idx === 0}
                  onClick={() => setNav({ secondary: moveItem(secondary, idx, -1) })}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  disabled={idx === secondary.length - 1}
                  onClick={() => setNav({ secondary: moveItem(secondary, idx, 1) })}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--danger"
                  onClick={() => setNav({ secondary: secondary.filter((_, i) => i !== idx) })}
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="admin-grid-2">
              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Label (EN)</label>
                  <input
                    className="admin-input"
                    value={item.label?.en || ''}
                    onChange={(e) => {
                      const next = [...secondary];
                      next[idx] = { ...item, label: { ...(item.label || {}), en: e.target.value } };
                      setNav({ secondary: next });
                    }}
                  />
                </div>
                <div>
                  <label className="admin-label">Label (IT)</label>
                  <input
                    className="admin-input"
                    value={item.label?.it || ''}
                    onChange={(e) => {
                      const next = [...secondary];
                      next[idx] = { ...item, label: { ...(item.label || {}), it: e.target.value } };
                      setNav({ secondary: next });
                    }}
                  />
                </div>
              </div>
              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Path / URL (EN)</label>
                  <input
                    className="admin-input"
                    value={item.path?.en || ''}
                    onChange={(e) => {
                      const next = [...secondary];
                      next[idx] = { ...item, path: { ...(item.path || {}), en: e.target.value } };
                      setNav({ secondary: next });
                    }}
                  />
                </div>
                <div>
                  <label className="admin-label">Path / URL (IT)</label>
                  <input
                    className="admin-input"
                    value={item.path?.it || ''}
                    onChange={(e) => {
                      const next = [...secondary];
                      next[idx] = { ...item, path: { ...(item.path || {}), it: e.target.value } };
                      setNav({ secondary: next });
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h3>Privacy Link</h3>
        <div className="admin-grid-2">
          <div className="admin-bilingual">
            <div>
              <label className="admin-label">Label (EN)</label>
              <input
                className="admin-input"
                value={nav.privacy?.label?.en || ''}
                onChange={(e) =>
                  setNav({
                    privacy: {
                      ...(nav.privacy || {}),
                      label: { ...(nav.privacy?.label || {}), en: e.target.value },
                    },
                  })
                }
              />
            </div>
            <div>
              <label className="admin-label">Label (IT)</label>
              <input
                className="admin-input"
                value={nav.privacy?.label?.it || ''}
                onChange={(e) =>
                  setNav({
                    privacy: {
                      ...(nav.privacy || {}),
                      label: { ...(nav.privacy?.label || {}), it: e.target.value },
                    },
                  })
                }
              />
            </div>
          </div>
          <div className="admin-bilingual">
            <div>
              <label className="admin-label">Path (EN)</label>
              <input
                className="admin-input"
                value={nav.privacy?.path?.en || ''}
                onChange={(e) =>
                  setNav({
                    privacy: {
                      ...(nav.privacy || {}),
                      path: { ...(nav.privacy?.path || {}), en: e.target.value },
                    },
                  })
                }
              />
            </div>
            <div>
              <label className="admin-label">Path (IT)</label>
              <input
                className="admin-input"
                value={nav.privacy?.path?.it || ''}
                onChange={(e) =>
                  setNav({
                    privacy: {
                      ...(nav.privacy || {}),
                      path: { ...(nav.privacy?.path || {}), it: e.target.value },
                    },
                  })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
