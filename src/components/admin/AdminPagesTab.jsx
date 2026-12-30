import React from 'react';
import { AdminImageField } from '../AdminImageField';

function moveItem(list, index, delta) {
  const target = index + delta;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function AdminPagesTab({
  pages,
  selectedPageKey,
  pageDraft,
  setPageDraft,
  onSelectPage,
  onSavePage,
  onJumpToTab,
  products,
  saving,
}) {
  const updateSection = (patch) => {
    setPageDraft({
      ...pageDraft,
      sections: { ...(pageDraft.sections || {}), ...patch },
    });
  };

  const featuredProducts = (products || []).filter((p) => p.featuredInHomeMarquee);

  return (
    <section className="admin-panel admin-split">
      <aside className="admin-sidebar">
        <div className="admin-list">
          {pages.map((pg) => (
            <button
              key={pg.pageKey}
              type="button"
              className={`admin-list-item ${selectedPageKey === pg.pageKey ? 'is-active' : ''}`}
              onClick={() => onSelectPage(pg.pageKey)}
            >
              <strong style={{ textTransform: 'uppercase' }}>{pg.pageKey}</strong>
              <span>{pg.hero?.title?.en || pg.seo?.title?.en}</span>
            </button>
          ))}
        </div>
      </aside>

      {pageDraft && (
        <div className="admin-editor">
          <div className="admin-panel__head">
            <h2 className="serif-heading">Page: {pageDraft.pageKey}</h2>
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              disabled={saving}
              onClick={onSavePage}
            >
              {saving ? 'Saving...' : 'Save Page Content'}
            </button>
          </div>

          <div className="admin-card">
            <h3>SEO, Hero &amp; Intro Copy</h3>
            <div className="admin-field-stack">
              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Browser SEO Title (EN)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.seo?.title?.en || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        seo: { ...pageDraft.seo, title: { ...pageDraft.seo?.title, en: e.target.value } },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Browser SEO Title (IT)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.seo?.title?.it || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        seo: { ...pageDraft.seo, title: { ...pageDraft.seo?.title, it: e.target.value } },
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">SEO Meta Description (EN)</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    value={pageDraft.seo?.description?.en || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        seo: {
                          ...pageDraft.seo,
                          description: { ...pageDraft.seo?.description, en: e.target.value },
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">SEO Meta Description (IT)</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    value={pageDraft.seo?.description?.it || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        seo: {
                          ...pageDraft.seo,
                          description: { ...pageDraft.seo?.description, it: e.target.value },
                        },
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Hero Title (EN)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.hero?.title?.en || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        hero: { ...pageDraft.hero, title: { ...pageDraft.hero?.title, en: e.target.value } },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Hero Title (IT)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.hero?.title?.it || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        hero: { ...pageDraft.hero, title: { ...pageDraft.hero?.title, it: e.target.value } },
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Hero Subtitle / Tagline (EN)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.hero?.subtitle?.en || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        hero: { ...pageDraft.hero, subtitle: { ...pageDraft.hero?.subtitle, en: e.target.value } },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Hero Subtitle / Tagline (IT)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.hero?.subtitle?.it || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        hero: { ...pageDraft.hero, subtitle: { ...pageDraft.hero?.subtitle, it: e.target.value } },
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Intro Headline (EN)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.intro?.text?.en || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        intro: { ...pageDraft.intro, text: { ...pageDraft.intro?.text, en: e.target.value } },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Intro Headline (IT)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.intro?.text?.it || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        intro: { ...pageDraft.intro, text: { ...pageDraft.intro?.text, it: e.target.value } },
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Intro Body Copy (EN)</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    value={pageDraft.intro?.subtext?.en || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        intro: { ...pageDraft.intro, subtext: { ...pageDraft.intro?.subtext, en: e.target.value } },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Intro Body Copy (IT)</label>
                  <textarea
                    className="admin-textarea"
                    rows={2}
                    value={pageDraft.intro?.subtext?.it || ''}
                    onChange={(e) =>
                      setPageDraft({
                        ...pageDraft,
                        intro: { ...pageDraft.intro, subtext: { ...pageDraft.intro?.subtext, it: e.target.value } },
                      })
                    }
                  />
                </div>
              </div>

              <AdminImageField
                label={pageDraft.pageKey === 'home' ? 'Homepage Backdrop Shape' : 'Page Hero Cover Image'}
                value={pageDraft.hero?.coverImage || ''}
                onChange={(url) =>
                  setPageDraft({ ...pageDraft, hero: { ...pageDraft.hero, coverImage: url } })
                }
              />
            </div>
          </div>

          {/* HOME */}
          {pageDraft.pageKey === 'home' && (
            <div className="admin-card">
              <h3>Homepage Marquee Prompt &amp; Rotating Badges</h3>
              <div className="admin-field-stack">
                <div className="admin-bilingual">
                  <div>
                    <label className="admin-label">Bottom Prompt (EN)</label>
                    <input
                      className="admin-input"
                      value={pageDraft.sections?.prompt?.en || ''}
                      onChange={(e) =>
                        updateSection({
                          prompt: { ...(pageDraft.sections?.prompt || {}), en: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="admin-label">Bottom Prompt (IT)</label>
                    <input
                      className="admin-input"
                      value={pageDraft.sections?.prompt?.it || ''}
                      onChange={(e) =>
                        updateSection({
                          prompt: { ...(pageDraft.sections?.prompt || {}), it: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
                <AdminImageField
                  label="Rotating Circle Badge (EN)"
                  value={pageDraft.sections?.circleBadgeEn || ''}
                  onChange={(url) => updateSection({ circleBadgeEn: url })}
                />
                <AdminImageField
                  label="Rotating Circle Badge (IT)"
                  value={pageDraft.sections?.circleBadgeIt || ''}
                  onChange={(url) => updateSection({ circleBadgeIt: url })}
                />

                <div className="admin-subcard">
                  <div className="admin-panel__head">
                    <div>
                      <strong>Featured Jars in Homepage Slider ({featuredProducts.length} / 9 max)</strong>
                      <p className="admin-muted">
                        {featuredProducts.map((p) => p.name?.en).join(', ') || 'None selected'}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="admin-btn admin-btn--secondary"
                      onClick={() => onJumpToTab('products')}
                    >
                      Manage Featured Jars →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PANTRY */}
          {pageDraft.pageKey === 'pantry' && (
            <div className="admin-card">
              <div className="admin-panel__head">
                <h3>Pantry Categories &amp; Outro Image</h3>
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => {
                    const cats = pageDraft.sections?.categories || [];
                    updateSection({
                      categories: [
                        ...cats,
                        {
                          id: `cat-${Date.now()}`,
                          navLabel: { en: 'New Category', it: 'Nuova Categoria' },
                          categoryKey: `cat_${Date.now()}`,
                          title: { en: 'New Category', it: 'Nuova Categoria' },
                          description: { en: '', it: '' },
                          coverImage: '',
                          bgImage: '',
                          frontImage: '',
                          weights: ['100 ml'],
                        },
                      ],
                    });
                  }}
                >
                  + Add Category
                </button>
              </div>

              <AdminImageField
                label="Pantry Bottom Outro Image"
                value={pageDraft.sections?.outroImage || ''}
                onChange={(url) => updateSection({ outroImage: url })}
              />

              {(pageDraft.sections?.categories || []).map((cat, idx) => {
                const cats = pageDraft.sections?.categories || [];
                const updateCat = (patch) => {
                  const next = [...cats];
                  next[idx] = { ...cat, ...patch };
                  updateSection({ categories: next });
                };

                return (
                  <div key={cat.id || idx} className="admin-subcard">
                    <div className="admin-panel__head">
                      <h4>Category #{idx + 1}: {cat.title?.en || cat.id}</h4>
                      <div className="admin-btn-group">
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost"
                          disabled={idx === 0}
                          onClick={() => updateSection({ categories: moveItem(cats, idx, -1) })}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost"
                          disabled={idx === cats.length - 1}
                          onClick={() => updateSection({ categories: moveItem(cats, idx, 1) })}
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger"
                          onClick={() =>
                            updateSection({ categories: cats.filter((_, i) => i !== idx) })
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="admin-bilingual">
                      <div>
                        <label className="admin-label">Anchor ID (URL Hash)</label>
                        <input
                          className="admin-input"
                          value={cat.id || ''}
                          onChange={(e) => updateCat({ id: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="admin-label">Category Key (matches Products)</label>
                        <input
                          className="admin-input"
                          value={cat.categoryKey || ''}
                          onChange={(e) => updateCat({ categoryKey: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="admin-bilingual">
                      <div>
                        <label className="admin-label">Sticky Pill Label (EN)</label>
                        <input
                          className="admin-input"
                          value={cat.navLabel?.en || ''}
                          onChange={(e) =>
                            updateCat({ navLabel: { ...(cat.navLabel || {}), en: e.target.value } })
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">Sticky Pill Label (IT)</label>
                        <input
                          className="admin-input"
                          value={cat.navLabel?.it || ''}
                          onChange={(e) =>
                            updateCat({ navLabel: { ...(cat.navLabel || {}), it: e.target.value } })
                          }
                        />
                      </div>
                    </div>

                    <div className="admin-bilingual">
                      <div>
                        <label className="admin-label">Section Title (EN)</label>
                        <input
                          className="admin-input"
                          value={cat.title?.en || ''}
                          onChange={(e) =>
                            updateCat({ title: { ...(cat.title || {}), en: e.target.value } })
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">Section Title (IT)</label>
                        <input
                          className="admin-input"
                          value={cat.title?.it || ''}
                          onChange={(e) =>
                            updateCat({ title: { ...(cat.title || {}), it: e.target.value } })
                          }
                        />
                      </div>
                    </div>

                    <div className="admin-bilingual">
                      <div>
                        <label className="admin-label">Description (EN)</label>
                        <textarea
                          className="admin-textarea"
                          rows={2}
                          value={cat.description?.en || ''}
                          onChange={(e) =>
                            updateCat({
                              description: { ...(cat.description || {}), en: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">Description (IT)</label>
                        <textarea
                          className="admin-textarea"
                          rows={2}
                          value={cat.description?.it || ''}
                          onChange={(e) =>
                            updateCat({
                              description: { ...(cat.description || {}), it: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className="admin-label">Available Weights (comma separated)</label>
                      <input
                        className="admin-input"
                        value={(cat.weights || []).join(', ')}
                        onChange={(e) =>
                          updateCat({
                            weights: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </div>

                    <AdminImageField
                      label="Single Cover Image (optional)"
                      value={cat.coverImage || ''}
                      onChange={(url) => updateCat({ coverImage: url })}
                    />
                    <AdminImageField
                      label="Layered Background Image (optional, e.g. Ubtan & Clay Masks)"
                      value={cat.bgImage || ''}
                      onChange={(url) => updateCat({ bgImage: url })}
                    />
                    <AdminImageField
                      label="Layered Foreground Image (optional, e.g. Ubtan & Clay Masks)"
                      value={cat.frontImage || ''}
                      onChange={(url) => updateCat({ frontImage: url })}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* PRODUCTION */}
          {pageDraft.pageKey === 'production' && (
            <div className="admin-card">
              <h3>Production Tables, Badges &amp; Galleries</h3>
              {['citrus', 'nuts'].map((secKey) => {
                const block = pageDraft.sections?.[secKey];
                if (!block) return null;
                const isCitrus = secKey === 'citrus';

                const updateBlock = (patch) => {
                  updateSection({ [secKey]: { ...block, ...patch } });
                };

                return (
                  <div key={secKey} className="admin-subcard">
                    <h4 style={{ textTransform: 'capitalize' }}>
                      {isCitrus ? 'Orchard Citrus & Petals Block' : 'Cold-Pressed Seeds & Nuts Block'}
                    </h4>
                    <div className="admin-bilingual">
                      <div>
                        <label className="admin-label">Block Title (EN)</label>
                        <input
                          className="admin-input"
                          value={block.title?.en || ''}
                          onChange={(e) =>
                            updateBlock({ title: { ...(block.title || {}), en: e.target.value } })
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">Block Title (IT)</label>
                        <input
                          className="admin-input"
                          value={block.title?.it || ''}
                          onChange={(e) =>
                            updateBlock({ title: { ...(block.title || {}), it: e.target.value } })
                          }
                        />
                      </div>
                    </div>

                    <div className="admin-bilingual">
                      <div>
                        <label className="admin-label">
                          {isCitrus ? 'Packaging Badge (EN)' : 'Availability Badge (EN)'}
                        </label>
                        <input
                          className="admin-input"
                          value={isCitrus ? block.packagingNote?.en || '' : block.badge?.en || ''}
                          onChange={(e) =>
                            updateBlock(
                              isCitrus
                                ? { packagingNote: { ...(block.packagingNote || {}), en: e.target.value } }
                                : { badge: { ...(block.badge || {}), en: e.target.value } }
                            )
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">
                          {isCitrus ? 'Packaging Badge (IT)' : 'Availability Badge (IT)'}
                        </label>
                        <input
                          className="admin-input"
                          value={isCitrus ? block.packagingNote?.it || '' : block.badge?.it || ''}
                          onChange={(e) =>
                            updateBlock(
                              isCitrus
                                ? { packagingNote: { ...(block.packagingNote || {}), it: e.target.value } }
                                : { badge: { ...(block.badge || {}), it: e.target.value } }
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="admin-panel__head" style={{ marginTop: '8px' }}>
                      <strong>Table Rows ({(block.rows || []).length})</strong>
                      <button
                        type="button"
                        className="admin-btn admin-btn--secondary"
                        onClick={() => {
                          const newRow = isCitrus
                            ? {
                                variety: { en: 'New Botanical Variety', it: 'Nuova Varietà Botanica' },
                                period: { en: 'Feb – May', it: 'Feb – Mag' },
                                format: '10Kg',
                              }
                            : {
                                variety: { en: 'New Botanical Oil / Clay', it: 'Nuovo Ingrediente Botanico' },
                                packaging: { en: 'Nitrogen-sealed amber glass', it: 'Vetro ambrato sigillato' },
                                format: '500 ml / 1 L',
                              };
                          updateBlock({ rows: [...(block.rows || []), newRow] });
                        }}
                      >
                        + Add Table Row
                      </button>
                    </div>

                    {(block.rows || []).map((row, rIdx) => {
                      const rows = block.rows || [];
                      const updateRow = (patch) => {
                        const next = [...rows];
                        next[rIdx] = { ...row, ...patch };
                        updateBlock({ rows: next });
                      };

                      return (
                        <div key={rIdx} className="admin-subcard">
                          <div className="admin-panel__head">
                            <strong>Row #{rIdx + 1}</strong>
                            <div className="admin-btn-group">
                              <button
                                type="button"
                                className="admin-btn admin-btn--ghost"
                                disabled={rIdx === 0}
                                onClick={() => updateBlock({ rows: moveItem(rows, rIdx, -1) })}
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                className="admin-btn admin-btn--ghost"
                                disabled={rIdx === rows.length - 1}
                                onClick={() => updateBlock({ rows: moveItem(rows, rIdx, 1) })}
                              >
                                ↓
                              </button>
                              <button
                                type="button"
                                className="admin-btn admin-btn--danger"
                                onClick={() =>
                                  updateBlock({ rows: rows.filter((_, i) => i !== rIdx) })
                                }
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                          <div className="admin-bilingual">
                            <input
                              className="admin-input"
                              placeholder="Variety / Product (EN)"
                              value={row.variety?.en || ''}
                              onChange={(e) =>
                                updateRow({ variety: { ...(row.variety || {}), en: e.target.value } })
                              }
                            />
                            <input
                              className="admin-input"
                              placeholder="Varietà / Prodotto (IT)"
                              value={row.variety?.it || ''}
                              onChange={(e) =>
                                updateRow({ variety: { ...(row.variety || {}), it: e.target.value } })
                              }
                            />
                          </div>
                          <div className="admin-bilingual">
                            {isCitrus ? (
                              <>
                                <input
                                  className="admin-input"
                                  placeholder="Availability (EN)"
                                  value={row.period?.en || ''}
                                  onChange={(e) =>
                                    updateRow({ period: { ...(row.period || {}), en: e.target.value } })
                                  }
                                />
                                <input
                                  className="admin-input"
                                  placeholder="Disponibilità (IT)"
                                  value={row.period?.it || ''}
                                  onChange={(e) =>
                                    updateRow({ period: { ...(row.period || {}), it: e.target.value } })
                                  }
                                />
                              </>
                            ) : (
                              <>
                                <input
                                  className="admin-input"
                                  placeholder="Packaging (EN)"
                                  value={row.packaging?.en || ''}
                                  onChange={(e) =>
                                    updateRow({
                                      packaging: { ...(row.packaging || {}), en: e.target.value },
                                    })
                                  }
                                />
                                <input
                                  className="admin-input"
                                  placeholder="Confezionamento (IT)"
                                  value={row.packaging?.it || ''}
                                  onChange={(e) =>
                                    updateRow({
                                      packaging: { ...(row.packaging || {}), it: e.target.value },
                                    })
                                  }
                                />
                              </>
                            )}
                          </div>
                          <input
                            className="admin-input"
                            placeholder="Format (e.g. 10Kg)"
                            value={row.format || ''}
                            onChange={(e) => updateRow({ format: e.target.value })}
                          />
                        </div>
                      );
                    })}

                    <div className="admin-panel__head" style={{ marginTop: '8px' }}>
                      <strong>Gallery Photos ({(block.gallery || []).length})</strong>
                      <button
                        type="button"
                        className="admin-btn admin-btn--secondary"
                        onClick={() =>
                          updateBlock({
                            gallery: [...(block.gallery || []), '/assets/images/gallery-citrus-1.svg'],
                          })
                        }
                      >
                        + Add Gallery Photo
                      </button>
                    </div>
                    {(block.gallery || []).map((gUrl, gIdx) => (
                      <div key={gIdx} className="admin-gallery-row">
                        <AdminImageField
                          label={`${secKey} Gallery #${gIdx + 1}`}
                          value={gUrl}
                          onChange={(url) => {
                            const nextGal = [...(block.gallery || [])];
                            nextGal[gIdx] = url;
                            updateBlock({ gallery: nextGal });
                          }}
                        />
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost"
                          onClick={() =>
                            updateBlock({
                              gallery: (block.gallery || []).filter((_, i) => i !== gIdx),
                            })
                          }
                        >
                          Remove Photo
                        </button>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}

          {/* EXPERIENCE */}
          {pageDraft.pageKey === 'experience' && (
            <div className="admin-card">
              <div className="admin-panel__head">
                <h3>Experiences &amp; Section Heading</h3>
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => {
                    const list = pageDraft.sections?.experiences || [];
                    const num = String(list.length + 1).padStart(2, '0');
                    updateSection({
                      experiences: [
                        ...list,
                        {
                          number: num,
                          title: { en: 'New Orchard Ritual', it: 'Nuovo Rituale Botanico' },
                          duration: { en: '1h 30m', it: '1h 30m' },
                          experienceLabel: { en: 'The Ritual', it: 'Il Rituale' },
                          description: { en: '', it: '' },
                          includedLabel: { en: "What's included", it: 'Cosa è incluso' },
                          included: { en: [], it: [] },
                          image: '/assets/images/gallery-citrus-1.svg',
                        },
                      ],
                    });
                  }}
                >
                  + Add Experience
                </button>
              </div>

              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Section Heading (EN)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.sections?.heading?.en || ''}
                    onChange={(e) =>
                      updateSection({
                        heading: { ...(pageDraft.sections?.heading || {}), en: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Section Heading (IT)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.sections?.heading?.it || ''}
                    onChange={(e) =>
                      updateSection({
                        heading: { ...(pageDraft.sections?.heading || {}), it: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              {(pageDraft.sections?.experiences || []).map((exp, idx) => {
                const list = pageDraft.sections?.experiences || [];
                const updateExp = (patch) => {
                  const next = [...list];
                  next[idx] = { ...exp, ...patch };
                  updateSection({ experiences: next });
                };

                return (
                  <div key={`${exp.number}-${idx}`} className="admin-subcard">
                    <div className="admin-panel__head">
                      <h4>Experience {exp.number}</h4>
                      <div className="admin-btn-group">
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost"
                          disabled={idx === 0}
                          onClick={() => updateSection({ experiences: moveItem(list, idx, -1) })}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost"
                          disabled={idx === list.length - 1}
                          onClick={() => updateSection({ experiences: moveItem(list, idx, 1) })}
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger"
                          onClick={() =>
                            updateSection({ experiences: list.filter((_, i) => i !== idx) })
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="admin-bilingual">
                      <div>
                        <label className="admin-label">Number</label>
                        <input
                          className="admin-input"
                          value={exp.number || ''}
                          onChange={(e) => updateExp({ number: e.target.value })}
                        />
                      </div>
                      <div className="admin-bilingual">
                        <div>
                          <label className="admin-label">Duration (EN)</label>
                          <input
                            className="admin-input"
                            value={exp.duration?.en || ''}
                            onChange={(e) =>
                              updateExp({ duration: { ...(exp.duration || {}), en: e.target.value } })
                            }
                          />
                        </div>
                        <div>
                          <label className="admin-label">Duration (IT)</label>
                          <input
                            className="admin-input"
                            value={exp.duration?.it || ''}
                            onChange={(e) =>
                              updateExp({ duration: { ...(exp.duration || {}), it: e.target.value } })
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="admin-bilingual">
                      <input
                        className="admin-input"
                        placeholder="Title EN"
                        value={exp.title?.en || ''}
                        onChange={(e) =>
                          updateExp({ title: { ...(exp.title || {}), en: e.target.value } })
                        }
                      />
                      <input
                        className="admin-input"
                        placeholder="Title IT"
                        value={exp.title?.it || ''}
                        onChange={(e) =>
                          updateExp({ title: { ...(exp.title || {}), it: e.target.value } })
                        }
                      />
                    </div>

                    <div className="admin-bilingual">
                      <input
                        className="admin-input"
                        placeholder="Sublabel EN (The Ritual)"
                        value={exp.experienceLabel?.en || ''}
                        onChange={(e) =>
                          updateExp({
                            experienceLabel: { ...(exp.experienceLabel || {}), en: e.target.value },
                          })
                        }
                      />
                      <input
                        className="admin-input"
                        placeholder="Sublabel IT (Il Rituale)"
                        value={exp.experienceLabel?.it || ''}
                        onChange={(e) =>
                          updateExp({
                            experienceLabel: { ...(exp.experienceLabel || {}), it: e.target.value },
                          })
                        }
                      />
                    </div>

                    <div className="admin-bilingual">
                      <textarea
                        className="admin-textarea"
                        rows={2}
                        placeholder="Description EN"
                        value={exp.description?.en || ''}
                        onChange={(e) =>
                          updateExp({
                            description: { ...(exp.description || {}), en: e.target.value },
                          })
                        }
                      />
                      <textarea
                        className="admin-textarea"
                        rows={2}
                        placeholder="Description IT"
                        value={exp.description?.it || ''}
                        onChange={(e) =>
                          updateExp({
                            description: { ...(exp.description || {}), it: e.target.value },
                          })
                        }
                      />
                    </div>

                    <div className="admin-bilingual">
                      <input
                        className="admin-input"
                        placeholder="Included Label EN"
                        value={exp.includedLabel?.en || ''}
                        onChange={(e) =>
                          updateExp({
                            includedLabel: { ...(exp.includedLabel || {}), en: e.target.value },
                          })
                        }
                      />
                      <input
                        className="admin-input"
                        placeholder="Included Label IT"
                        value={exp.includedLabel?.it || ''}
                        onChange={(e) =>
                          updateExp({
                            includedLabel: { ...(exp.includedLabel || {}), it: e.target.value },
                          })
                        }
                      />
                    </div>

                    <div className="admin-bilingual">
                      <div>
                        <label className="admin-label">Included Bullets (EN, one per line)</label>
                        <textarea
                          className="admin-textarea"
                          rows={3}
                          value={(exp.included?.en || []).join('\n')}
                          onChange={(e) =>
                            updateExp({
                              included: {
                                ...(exp.included || {}),
                                en: e.target.value.split('\n').filter(Boolean),
                              },
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="admin-label">Included Bullets (IT, one per line)</label>
                        <textarea
                          className="admin-textarea"
                          rows={3}
                          value={(exp.included?.it || []).join('\n')}
                          onChange={(e) =>
                            updateExp({
                              included: {
                                ...(exp.included || {}),
                                it: e.target.value.split('\n').filter(Boolean),
                              },
                            })
                          }
                        />
                      </div>
                    </div>

                    <AdminImageField
                      label={`Experience ${exp.number} Photo`}
                      value={exp.image || ''}
                      onChange={(url) => updateExp({ image: url })}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* ABOUT */}
          {pageDraft.pageKey === 'about' && (
            <div className="admin-card">
              <h3>Vision &amp; Story Sections</h3>
              {['vision', 'story'].map((secKey) => {
                const block = pageDraft.sections?.[secKey];
                if (!block) return null;
                return (
                  <div key={secKey} className="admin-subcard">
                    <h4 style={{ textTransform: 'capitalize' }}>{secKey}</h4>
                    <div className="admin-bilingual">
                      <input
                        className="admin-input"
                        placeholder="Title EN"
                        value={block.title?.en || ''}
                        onChange={(e) =>
                          updateSection({
                            [secKey]: { ...block, title: { ...(block.title || {}), en: e.target.value } },
                          })
                        }
                      />
                      <input
                        className="admin-input"
                        placeholder="Title IT"
                        value={block.title?.it || ''}
                        onChange={(e) =>
                          updateSection({
                            [secKey]: { ...block, title: { ...(block.title || {}), it: e.target.value } },
                          })
                        }
                      />
                    </div>
                    <div className="admin-bilingual">
                      <textarea
                        className="admin-textarea"
                        rows={4}
                        placeholder="Paragraphs EN (one per line)"
                        value={(block.paragraphs?.en || []).join('\n')}
                        onChange={(e) =>
                          updateSection({
                            [secKey]: {
                              ...block,
                              paragraphs: { ...(block.paragraphs || {}), en: e.target.value.split('\n') },
                            },
                          })
                        }
                      />
                      <textarea
                        className="admin-textarea"
                        rows={4}
                        placeholder="Paragraphs IT (one per line)"
                        value={(block.paragraphs?.it || []).join('\n')}
                        onChange={(e) =>
                          updateSection({
                            [secKey]: {
                              ...block,
                              paragraphs: { ...(block.paragraphs || {}), it: e.target.value.split('\n') },
                            },
                          })
                        }
                      />
                    </div>
                    {secKey === 'vision' && (
                      <AdminImageField
                        label="Vision Background Photo (parallax)"
                        value={block.bgImage || ''}
                        onChange={(url) => updateSection({ [secKey]: { ...block, bgImage: url } })}
                      />
                    )}
                    <AdminImageField
                      label={`${secKey} Foreground Photo`}
                      value={block.image || ''}
                      onChange={(url) => updateSection({ [secKey]: { ...block, image: url } })}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {/* CONTACTS */}
          {pageDraft.pageKey === 'contacts' && (
            <div className="admin-card">
              <div className="admin-panel__head">
                <h3>Contacts Page Labels</h3>
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => onJumpToTab('site')}
                >
                  Edit Offices, Email &amp; Phone →
                </button>
              </div>
              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Follow Us Heading (EN)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.sections?.followLabel?.en || ''}
                    onChange={(e) =>
                      updateSection({
                        followLabel: { ...(pageDraft.sections?.followLabel || {}), en: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Follow Us Heading (IT)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.sections?.followLabel?.it || ''}
                    onChange={(e) =>
                      updateSection({
                        followLabel: { ...(pageDraft.sections?.followLabel || {}), it: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Direct Inquiries Heading (EN)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.sections?.inquiryLabel?.en || ''}
                    onChange={(e) =>
                      updateSection({
                        inquiryLabel: { ...(pageDraft.sections?.inquiryLabel || {}), en: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Direct Inquiries Heading (IT)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.sections?.inquiryLabel?.it || ''}
                    onChange={(e) =>
                      updateSection({
                        inquiryLabel: { ...(pageDraft.sections?.inquiryLabel || {}), it: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* PRIVACY */}
          {pageDraft.pageKey === 'privacy' && (
            <div className="admin-card">
              <div className="admin-panel__head">
                <h3>Privacy &amp; Cookie Clauses</h3>
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => {
                    const clauses = pageDraft.sections?.clauses || [];
                    const num = String(clauses.length + 1).padStart(2, '0');
                    updateSection({
                      clauses: [
                        ...clauses,
                        {
                          number: num,
                          title: { en: 'New Clause', it: 'Nuova Clausola' },
                          body: { en: '', it: '' },
                        },
                      ],
                    });
                  }}
                >
                  + Add Clause
                </button>
              </div>

              <div className="admin-bilingual">
                <div>
                  <label className="admin-label">Last Updated Note (EN)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.sections?.lastUpdated?.en || ''}
                    onChange={(e) =>
                      updateSection({
                        lastUpdated: { ...(pageDraft.sections?.lastUpdated || {}), en: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className="admin-label">Last Updated Note (IT)</label>
                  <input
                    className="admin-input"
                    value={pageDraft.sections?.lastUpdated?.it || ''}
                    onChange={(e) =>
                      updateSection({
                        lastUpdated: { ...(pageDraft.sections?.lastUpdated || {}), it: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              {(pageDraft.sections?.clauses || []).map((cl, idx) => {
                const clauses = pageDraft.sections?.clauses || [];
                return (
                  <div key={`${cl.number}-${idx}`} className="admin-subcard">
                    <div className="admin-panel__head">
                      <h4>Clause {cl.number}</h4>
                      <div className="admin-btn-group">
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost"
                          disabled={idx === 0}
                          onClick={() => updateSection({ clauses: moveItem(clauses, idx, -1) })}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost"
                          disabled={idx === clauses.length - 1}
                          onClick={() => updateSection({ clauses: moveItem(clauses, idx, 1) })}
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger"
                          onClick={() =>
                            updateSection({ clauses: clauses.filter((_, i) => i !== idx) })
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="admin-bilingual">
                      <input
                        className="admin-input"
                        placeholder="Clause Title EN"
                        value={cl.title?.en || ''}
                        onChange={(e) => {
                          const next = [...clauses];
                          next[idx] = { ...cl, title: { ...cl.title, en: e.target.value } };
                          updateSection({ clauses: next });
                        }}
                      />
                      <input
                        className="admin-input"
                        placeholder="Clause Title IT"
                        value={cl.title?.it || ''}
                        onChange={(e) => {
                          const next = [...clauses];
                          next[idx] = { ...cl, title: { ...cl.title, it: e.target.value } };
                          updateSection({ clauses: next });
                        }}
                      />
                    </div>
                    <div className="admin-bilingual">
                      <textarea
                        className="admin-textarea"
                        rows={2}
                        placeholder="Body EN"
                        value={cl.body?.en || ''}
                        onChange={(e) => {
                          const next = [...clauses];
                          next[idx] = { ...cl, body: { ...cl.body, en: e.target.value } };
                          updateSection({ clauses: next });
                        }}
                      />
                      <textarea
                        className="admin-textarea"
                        rows={2}
                        placeholder="Body IT"
                        value={cl.body?.it || ''}
                        onChange={(e) => {
                          const next = [...clauses];
                          next[idx] = { ...cl, body: { ...cl.body, it: e.target.value } };
                          updateSection({ clauses: next });
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
