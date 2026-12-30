import React from 'react';

function moveItem(list, index, delta) {
  const target = index + delta;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy.map((m, idx) => ({ ...m, sortOrder: idx + 1 }));
}

export function AdminMonoPackTab({
  monoPack,
  setMonoPack,
  onSaveItem,
  onSaveAll,
  onDeleteItem,
  saving,
}) {
  return (
    <section className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2 className="serif-heading">Hotel Miniatures &amp; Amenities (30 ml / 30 g)</h2>
          <p className="admin-muted">Add, reorder, edit PKR pricing, and bulk-save all single-stay hospitality amenities.</p>
        </div>
        <div className="admin-btn-group">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() =>
              setMonoPack((prev) => [
                ...prev,
                {
                  slug: `mp-${Date.now()}`,
                  name: { en: 'New Botanical Amenity', it: 'Nuova Miniatura Botanica' },
                  shelfLife: { en: '24 months', it: '24 mesi' },
                  weight: '30 ml',
                  pricePkr: 450,
                  sortOrder: prev.length + 1,
                  _isNew: true,
                },
              ])
            }
          >
            + Add Row
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            disabled={saving}
            onClick={onSaveAll}
          >
            {saving ? 'Saving...' : 'Save All Rows'}
          </button>
        </div>
      </div>

      <div className="admin-mono-list">
        {monoPack.map((item, idx) => (
          <div key={item.slug} className="admin-card admin-mono-row">
            <div className="admin-panel__head">
              <strong>Row #{idx + 1} · {item.slug}</strong>
              <div className="admin-btn-group">
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  disabled={idx === 0}
                  onClick={() => setMonoPack(moveItem(monoPack, idx, -1))}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  disabled={idx === monoPack.length - 1}
                  onClick={() => setMonoPack(moveItem(monoPack, idx, 1))}
                >
                  ↓
                </button>
              </div>
            </div>

            <div className="admin-bilingual">
              <div>
                <label className="admin-label">Product Name (EN)</label>
                <input
                  className="admin-input"
                  value={item.name?.en || ''}
                  onChange={(e) => {
                    const next = [...monoPack];
                    next[idx] = { ...item, name: { ...(item.name || {}), en: e.target.value } };
                    setMonoPack(next);
                  }}
                />
              </div>
              <div>
                <label className="admin-label">Product Name (IT)</label>
                <input
                  className="admin-input"
                  value={item.name?.it || ''}
                  onChange={(e) => {
                    const next = [...monoPack];
                    next[idx] = { ...item, name: { ...(item.name || {}), it: e.target.value } };
                    setMonoPack(next);
                  }}
                />
              </div>
              <div>
                <label className="admin-label">Shelf Life (EN / IT)</label>
                <div className="admin-bilingual">
                  <input
                    className="admin-input"
                    value={item.shelfLife?.en || ''}
                    onChange={(e) => {
                      const next = [...monoPack];
                      next[idx] = {
                        ...item,
                        shelfLife: { ...(item.shelfLife || {}), en: e.target.value },
                      };
                      setMonoPack(next);
                    }}
                  />
                  <input
                    className="admin-input"
                    value={item.shelfLife?.it || ''}
                    onChange={(e) => {
                      const next = [...monoPack];
                      next[idx] = {
                        ...item,
                        shelfLife: { ...(item.shelfLife || {}), it: e.target.value },
                      };
                      setMonoPack(next);
                    }}
                  />
                </div>
              </div>
              <div className="admin-grid-3">
                <div>
                  <label className="admin-label">Size / Weight</label>
                  <input
                    className="admin-input"
                    value={item.weight || '30 ml'}
                    onChange={(e) => {
                      const next = [...monoPack];
                      next[idx] = { ...item, weight: e.target.value };
                      setMonoPack(next);
                    }}
                  />
                </div>
                <div>
                  <label className="admin-label">Price (PKR)</label>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    className="admin-input"
                    value={item.pricePkr ?? 0}
                    onChange={(e) => {
                      const next = [...monoPack];
                      next[idx] = { ...item, pricePkr: Math.max(0, Number(e.target.value) || 0) };
                      setMonoPack(next);
                    }}
                  />
                </div>
                <div>
                  <label className="admin-label">Sort Order</label>
                  <input
                    type="number"
                    className="admin-input"
                    value={item.sortOrder ?? idx + 1}
                    onChange={(e) => {
                      const next = [...monoPack];
                      next[idx] = { ...item, sortOrder: Number(e.target.value) };
                      setMonoPack(next);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="admin-btn-group">
              <button
                type="button"
                className="admin-btn admin-btn--secondary"
                disabled={saving}
                onClick={() => onSaveItem(item)}
              >
                Save Row
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--danger"
                disabled={saving}
                onClick={() => onDeleteItem(item.slug, item._isNew)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
