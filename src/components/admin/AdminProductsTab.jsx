import React, { useMemo, useState } from 'react';
import { AdminImageField } from '../AdminImageField';

function moveItem(list, index, delta) {
  const target = index + delta;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function AdminProductsTab({
  products,
  pantryCategories,
  selectedProductSlug,
  productDraft,
  setProductDraft,
  isNewProduct,
  onNewProduct,
  onDuplicateProduct,
  onSelectProduct,
  onSaveProduct,
  onDeleteProduct,
  saving,
}) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');

  const categoryOptions = useMemo(() => {
    const defaults = [
      { key: 'marmelade_jams', en: 'Hydrosols & Elixirs', it: 'Idrolati ed Elisir' },
      { key: 'spreadable_creams', en: 'Botanical Creams', it: 'Creme Botaniche' },
      { key: 'savoury', en: 'Ubtan & Clay Masks', it: 'Ubtan e Maschere' },
    ];
    const fromPantry = (pantryCategories || [])
      .filter((c) => c.categoryKey && c.categoryKey !== 'mono_pack')
      .map((c) => ({
        key: c.categoryKey,
        en: c.title?.en || c.categoryKey,
        it: c.title?.it || c.categoryKey,
      }));
    const merged = [...fromPantry];
    defaults.forEach((d) => {
      if (!merged.some((m) => m.key === d.key)) merged.push(d);
    });
    return merged;
  }, [pantryCategories]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (!q) return true;
      return (
        p.name?.en?.toLowerCase().includes(q) ||
        p.name?.it?.toLowerCase().includes(q) ||
        p.slug?.toLowerCase().includes(q)
      );
    });
  }, [products, search, catFilter]);

  return (
    <section className="admin-panel admin-split">
      <aside className="admin-sidebar">
        <button
          type="button"
          className="admin-btn admin-btn--primary admin-btn--full"
          onClick={onNewProduct}
        >
          + New Product
        </button>

        <input
          className="admin-input"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="admin-input"
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          <option value="all">All Categories ({products.length})</option>
          {categoryOptions.map((c) => (
            <option key={c.key} value={c.key}>
              {c.en}
            </option>
          ))}
        </select>

        <div className="admin-list">
          {filteredProducts.map((p) => (
            <button
              key={p.slug}
              type="button"
              className={`admin-list-item ${selectedProductSlug === p.slug && !isNewProduct ? 'is-active' : ''}`}
              onClick={() => onSelectProduct(p.slug)}
            >
              <div className="admin-list-item__row">
                {p.cardImage && (
                  <img src={p.cardImage} alt="" className="admin-list-item__thumb" />
                )}
                <div className="admin-list-item__meta">
                  <strong>
                    {p.featuredInHomeMarquee ? '★ ' : ''}
                    {p.name?.en || p.slug}
                  </strong>
                  <span>#{p.sortOrder ?? 0} · {p.slug}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {productDraft && (
        <div className="admin-editor">
          <div className="admin-panel__head">
            <h2 className="serif-heading">
              {isNewProduct ? 'Create Product' : `Edit: ${productDraft.name?.en || productDraft.slug}`}
            </h2>
            <div className="admin-btn-group">
              {!isNewProduct && (
                <>
                  <button
                    type="button"
                    className="admin-btn admin-btn--ghost"
                    disabled={saving}
                    onClick={onDuplicateProduct}
                  >
                    Duplicate
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn--danger"
                    disabled={saving}
                    onClick={onDeleteProduct}
                  >
                    Delete
                  </button>
                </>
              )}
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                disabled={saving}
                onClick={onSaveProduct}
              >
                {saving ? 'Saving...' : isNewProduct ? 'Create Product' : 'Save Product'}
              </button>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field-stack">
              <label className="admin-label">URL Slug</label>
              <input
                className="admin-input"
                value={productDraft.slug || ''}
                onChange={(e) => setProductDraft({ ...productDraft, slug: e.target.value })}
              />

              <label className="admin-label">Category</label>
              <select
                className="admin-input"
                value={
                  categoryOptions.some((c) => c.key === productDraft.category)
                    ? productDraft.category
                    : '__custom__'
                }
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '__custom__') {
                    setProductDraft({ ...productDraft, category: 'custom_category' });
                    return;
                  }
                  const found = categoryOptions.find((c) => c.key === val);
                  setProductDraft({
                    ...productDraft,
                    category: val,
                    categoryLabel: found ? { en: found.en, it: found.it } : productDraft.categoryLabel,
                  });
                }}
              >
                {categoryOptions.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.en} ({c.key})
                  </option>
                ))}
                <option value="__custom__">Custom Category Key...</option>
              </select>

              {!categoryOptions.some((c) => c.key === productDraft.category) && (
                <div>
                  <label className="admin-label">Custom Category Key</label>
                  <input
                    className="admin-input"
                    value={productDraft.category || ''}
                    onChange={(e) => setProductDraft({ ...productDraft, category: e.target.value })}
                  />
                </div>
              )}

              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Category Display (EN)</label>
                  <input
                    className="admin-input"
                    value={productDraft.categoryLabel?.en || ''}
                    onChange={(e) =>
                      setProductDraft({
                        ...productDraft,
                        categoryLabel: { ...(productDraft.categoryLabel || {}), en: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Category Display (IT)</label>
                  <input
                    className="admin-input"
                    value={productDraft.categoryLabel?.it || ''}
                    onChange={(e) =>
                      setProductDraft({
                        ...productDraft,
                        categoryLabel: { ...(productDraft.categoryLabel || {}), it: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <label className="admin-label">Available Sizes (comma separated)</label>
              <input
                className="admin-input"
                value={(productDraft.availableWeights || []).join(', ')}
                onChange={(e) =>
                  setProductDraft({
                    ...productDraft,
                    availableWeights: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />

              <label className="admin-label">Base Retail Price (PKR)</label>
              <input
                type="number"
                min="0"
                step="50"
                className="admin-input"
                value={productDraft.pricePkr ?? 0}
                onChange={(e) =>
                  setProductDraft({
                    ...productDraft,
                    pricePkr: Math.max(0, Number(e.target.value) || 0),
                  })
                }
              />

              <div className="admin-inline-row">
                <div>
                  <label className="admin-label">Sort Order</label>
                  <input
                    type="number"
                    className="admin-input"
                    value={productDraft.sortOrder ?? 0}
                    onChange={(e) =>
                      setProductDraft({ ...productDraft, sortOrder: Number(e.target.value) })
                    }
                  />
                </div>
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={Boolean(productDraft.featuredInHomeMarquee)}
                    onChange={(e) =>
                      setProductDraft({
                        ...productDraft,
                        featuredInHomeMarquee: e.target.checked,
                      })
                    }
                  />
                  <span>Show in Homepage Jar Marquee</span>
                </label>
              </div>
            </div>

            <div className="admin-field-stack">
              <label className="admin-label">Label Accent Color</label>
              <div className="admin-color-row">
                <input
                  type="color"
                  value={productDraft.labelAccent || '#e94e1b'}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, labelAccent: e.target.value })
                  }
                />
                <input
                  className="admin-input"
                  value={productDraft.labelAccent || '#e94e1b'}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, labelAccent: e.target.value })
                  }
                />
              </div>

              <label className="admin-label">Label Paper Background</label>
              <div className="admin-color-row">
                <input
                  type="color"
                  value={productDraft.labelBg || '#fdf3eb'}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, labelBg: e.target.value })
                  }
                />
                <input
                  className="admin-input"
                  value={productDraft.labelBg || '#fdf3eb'}
                  onChange={(e) =>
                    setProductDraft({ ...productDraft, labelBg: e.target.value })
                  }
                />
              </div>

              <label className="admin-label">Shelf Life (EN / IT)</label>
              <div className="admin-bilingual">
                <input
                  className="admin-input"
                  placeholder="EN"
                  value={productDraft.shelfLife?.en || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      shelfLife: { ...(productDraft.shelfLife || {}), en: e.target.value },
                    })
                  }
                />
                <input
                  className="admin-input"
                  placeholder="IT"
                  value={productDraft.shelfLife?.it || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      shelfLife: { ...(productDraft.shelfLife || {}), it: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* Bilingual Text Fields */}
          <div className="admin-bilingual-grid">
            <div className="admin-card">
              <h3>English (EN)</h3>
              <div className="admin-field-stack">
                <label className="admin-label">Name (EN)</label>
                <input
                  className="admin-input"
                  value={productDraft.name?.en || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      name: { ...(productDraft.name || {}), en: e.target.value },
                    })
                  }
                />
                <label className="admin-label">Jar Label Short Text (EN)</label>
                <input
                  className="admin-input"
                  value={productDraft.shortLabel?.en || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      shortLabel: { ...(productDraft.shortLabel || {}), en: e.target.value },
                    })
                  }
                />
                <label className="admin-label">Description (EN)</label>
                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={productDraft.description?.en || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      description: { ...(productDraft.description || {}), en: e.target.value },
                    })
                  }
                />
                <label className="admin-label">Ingredients (EN)</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={productDraft.ingredients?.en || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      ingredients: { ...(productDraft.ingredients || {}), en: e.target.value },
                    })
                  }
                />
                <label className="admin-label">Useful Tips (EN)</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={productDraft.usefulTips?.en || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      usefulTips: { ...(productDraft.usefulTips || {}), en: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <div className="admin-card">
              <h3>Italiano (IT)</h3>
              <div className="admin-field-stack">
                <label className="admin-label">Nome (IT)</label>
                <input
                  className="admin-input"
                  value={productDraft.name?.it || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      name: { ...(productDraft.name || {}), it: e.target.value },
                    })
                  }
                />
                <label className="admin-label">Etichetta Vasetto (IT)</label>
                <input
                  className="admin-input"
                  value={productDraft.shortLabel?.it || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      shortLabel: { ...(productDraft.shortLabel || {}), it: e.target.value },
                    })
                  }
                />
                <label className="admin-label">Descrizione (IT)</label>
                <textarea
                  className="admin-textarea"
                  rows={3}
                  value={productDraft.description?.it || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      description: { ...(productDraft.description || {}), it: e.target.value },
                    })
                  }
                />
                <label className="admin-label">Ingredienti (IT)</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={productDraft.ingredients?.it || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      ingredients: { ...(productDraft.ingredients || {}), it: e.target.value },
                    })
                  }
                />
                <label className="admin-label">Consigli Utili (IT)</label>
                <textarea
                  className="admin-textarea"
                  rows={2}
                  value={productDraft.usefulTips?.it || ''}
                  onChange={(e) =>
                    setProductDraft({
                      ...productDraft,
                      usefulTips: { ...(productDraft.usefulTips || {}), it: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* All Product Images */}
          <div className="admin-card">
            <h3>Product Photography, 3D Jar Texture &amp; Gallery</h3>
            <div className="admin-field-stack">
              <AdminImageField
                label="Jar Base Image (Transparent Bottle / Jar Cutout)"
                value={productDraft.jarBaseImage || ''}
                onChange={(url) => setProductDraft({ ...productDraft, jarBaseImage: url })}
              />
              <AdminImageField
                label="3D Curved Jar Label Texture (WebGL Wrap)"
                value={productDraft.jarLabelImage || ''}
                onChange={(url) => setProductDraft({ ...productDraft, jarLabelImage: url })}
              />
              <AdminImageField
                label="Catalog & Related Card Image (Pantry Grid)"
                value={productDraft.cardImage || ''}
                onChange={(url) => setProductDraft({ ...productDraft, cardImage: url })}
              />

              {(productDraft.galleryImages || []).map((imgUrl, idx) => (
                <div key={idx} className="admin-gallery-row">
                  <AdminImageField
                    label={`Gallery Slide #${idx + 1}`}
                    value={imgUrl}
                    onChange={(url) => {
                      const nextGallery = [...(productDraft.galleryImages || [])];
                      nextGallery[idx] = url;
                      setProductDraft({ ...productDraft, galleryImages: nextGallery });
                    }}
                  />
                  <div className="admin-btn-group">
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost"
                      disabled={idx === 0}
                      onClick={() =>
                        setProductDraft({
                          ...productDraft,
                          galleryImages: moveItem(productDraft.galleryImages || [], idx, -1),
                        })
                      }
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost"
                      disabled={idx === (productDraft.galleryImages || []).length - 1}
                      onClick={() =>
                        setProductDraft({
                          ...productDraft,
                          galleryImages: moveItem(productDraft.galleryImages || [], idx, 1),
                        })
                      }
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost"
                      onClick={() => {
                        const nextGallery = (productDraft.galleryImages || []).filter(
                          (_, i) => i !== idx
                        );
                        setProductDraft({ ...productDraft, galleryImages: nextGallery });
                      }}
                    >
                      Remove Slide
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="admin-btn admin-btn--secondary"
                onClick={() =>
                  setProductDraft({
                    ...productDraft,
                    galleryImages: [
                      ...(productDraft.galleryImages || []),
                      '/assets/images/gallery-citrus-1.svg',
                    ],
                  })
                }
              >
                + Add Gallery Photo
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
