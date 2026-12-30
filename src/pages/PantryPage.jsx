import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { api } from '../services/api';
import { setMetaDescription, useNavigation } from '../context/NavigationContext';
import { PageHero } from '../components/PageHero';
import { PageIntro } from '../components/PageIntro';
import { TextReveal } from '../components/TextReveal';
import { BRAND_TEMPLATE } from '../../shared/brandTemplate';
import { formatPKR } from '../utils/currency';
import './PantryPage.css';

export function PantryPage() {
  const { lang, siteConfig, configVersion, prefetchRoute, navigateWithTransition } = useNavigation();
  const [pageData, setPageData] = useState(() => api.getCachedPage('pantry', lang));
  const [products, setProducts] = useState(() => api.getCachedProducts(lang) || []);
  const [monoPack, setMonoPack] = useState(() => api.getCachedMonoPack(lang) || []);
  const [activeCategory, setActiveCategory] = useState('marmellate');
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });

  const navRef = useRef(null);
  const btnRefs = useRef({});
  const cursorLabelRef = useRef(null);

  useEffect(() => {
    let active = true;
    const cachedPage = api.getCachedPage('pantry', lang);
    const cachedProds = api.getCachedProducts(lang);
    const cachedMono = api.getCachedMonoPack(lang);
    if (cachedPage) setPageData(cachedPage);
    if (cachedProds) setProducts(cachedProds);
    if (cachedMono) setMonoPack(cachedMono);

    Promise.all([
      api.getPage('pantry', lang),
      api.getProducts(lang),
      api.getMonoPack(lang),
    ])
      .then(([pageRes, prodRes, monoRes]) => {
        if (!active) return;
        setPageData(pageRes.page);
        setProducts(prodRes.products || []);
        setMonoPack(monoRes.items || []);
        if (pageRes.page?.seo?.title) {
          document.title = pageRes.page.seo.title;
        }
        if (pageRes.page?.seo?.description) {
          setMetaDescription(pageRes.page.seo.description);
        }
        api.warmCatalogJarAssets(lang);
      })
      .catch((err) => console.error('Pantry load error:', err));

    return () => {
      active = false;
    };
  }, [lang, configVersion]);

  const categories = useMemo(
    () =>
      pageData?.sections?.categories || [
        { id: 'marmellate', navLabel: lang === 'it' ? 'Elisir' : 'Elixirs', categoryKey: 'marmelade_jams', title: lang === 'it' ? 'Idrolati ed Elisir' : 'Hydrosols & Elixirs', weights: ['50 ml', '100 ml', '250 ml'] },
        { id: 'creme', navLabel: lang === 'it' ? 'Balsami' : 'Balms', categoryKey: 'spreadable_creams', title: lang === 'it' ? 'Creme Botaniche' : 'Botanical Creams', weights: ['100 g', '190 g', '500 g'] },
        { id: 'salati', navLabel: lang === 'it' ? 'Maschere' : 'Scrubs', categoryKey: 'savoury', title: lang === 'it' ? 'Ubtan e Maschere' : 'Ubtan & Clay Masks', weights: ['190 g', '500 g', '1 kg'] },
        { id: 'monoporzione', navLabel: lang === 'it' ? 'Miniature' : 'Amenities', categoryKey: 'mono_pack', title: lang === 'it' ? 'Miniature Ospitalità' : 'Hotel Miniatures', weights: ['30 ml', '30 g'] },
      ],
    [pageData, lang]
  );

  useEffect(() => {
    const ids = categories.map((c) => c.id);
    const onScroll = () => {
      const triggerY = window.innerHeight * 0.58;
      let nextId = ids[0];
      for (let i = ids.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(ids[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          nextId = ids[i];
          break;
        }
      }
      setActiveCategory((prev) => (prev === nextId ? prev : nextId));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [categories]);

  useLayoutEffect(() => {
    const measurePill = () => {
      const btn = btnRefs.current[activeCategory];
      if (!btn) return;
      const nextLeft = btn.offsetLeft;
      const nextWidth = btn.offsetWidth;
      if (nextWidth === 0) return;
      setPillStyle((prev) =>
        prev.left === nextLeft && prev.width === nextWidth
          ? prev
          : { left: nextLeft, width: nextWidth }
      );
    };

    measurePill();
    const rafId = requestAnimationFrame(measurePill);
    document.fonts?.ready?.then(measurePill);

    const nav = navRef.current;
    let ro;
    if (nav && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measurePill);
      ro.observe(nav);
    }

    window.addEventListener('resize', measurePill);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', measurePill);
    };
  }, [activeCategory, categories]);

  const scrollToCategory = (id) => {
    setActiveCategory(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenisInstance) {
      window.__lenisInstance.scrollTo(el, { offset: -90, duration: 0.75 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const pantryLabels = siteConfig?.uiLabels?.pantry || {};
  const weightsTitle = pantryLabels.weightsTitle || (lang === 'it' ? 'Formati disponibili' : 'Available sizes');
  const discoverText = pantryLabels.discoverText || (lang === 'it' ? '◆ SCOPRI LA FORMULA' : '◆ DISCOVER THE FORMULA');
  const monoColProduct = pantryLabels.monoPackColProduct || (lang === 'it' ? 'Prodotto' : 'Amenity');
  const monoColShelfLife = pantryLabels.monoPackColShelfLife || (lang === 'it' ? 'Conservazione' : 'Shelf life');
  const monoColWeight = pantryLabels.monoPackColWeight || (lang === 'it' ? 'Formato' : 'Size');

  const moveCursorLabel = (e, priceText = '') => {
    const el = cursorLabelRef.current;
    if (!el) return;
    const nextText = priceText ? `${discoverText} · ${priceText}` : discoverText;
    if (el.textContent !== nextText) {
      el.textContent = nextText;
    }
    el.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;
    el.classList.add('is-visible');
  };

  const hideCursorLabel = () => {
    cursorLabelRef.current?.classList.remove('is-visible');
  };

  return (
    <main className="pantry-page">
      <PageHero
        title={pageData?.hero?.title || (lang === 'it' ? 'BOTANICA' : 'APOTHECARY')}
        coverImage={pageData?.hero?.coverImage}
      />

      <PageIntro
        text={
          pageData?.intro?.text ||
          (lang === 'it'
            ? 'Dai frutteti di Lahore, un vasetto alla volta.'
            : 'From Lahore’s orchards, one jar at a time.')
        }
        subtext={pageData?.intro?.subtext}
      />

      <div className="pantry-sections">
        {categories.map((cat) => {
          const categoryProducts = products.filter((p) => p.category === cat.categoryKey);

          return (
            <section key={cat.id} id={cat.id} className="product-section">
              {/* Lifestyle Photography + Section Editorial Header */}
              <div className="grid-12 product-section__intro-grid">
                <div className="product-section__media-col">
                  {cat.coverImage && (
                    <div className="product-section__cover">
                      <img src={cat.coverImage} alt={cat.title} loading="lazy" decoding="async" />
                    </div>
                  )}
                  {cat.bgImage && (
                    <div className="product-section__layered">
                      <img src={cat.bgImage} alt="" className="product-section__layered-bg" loading="lazy" decoding="async" />
                      {cat.frontImage && (
                        <img
                          src={cat.frontImage}
                          alt={cat.title}
                          className="product-section__layered-front"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                    </div>
                  )}
                  {!cat.coverImage && !cat.bgImage && (
                    <div className="product-section__heading-only">
                      <TextReveal as="h2" className="product-section__title serif-heading">
                        {cat.title}
                      </TextReveal>
                    </div>
                  )}
                </div>

                <div className="product-section__info-col">
                  {(cat.coverImage || cat.bgImage) && (
                    <TextReveal as="h2" className="product-section__title serif-heading">
                      {cat.title}
                    </TextReveal>
                  )}
                  {cat.description && <p className="product-section__desc">{cat.description}</p>}

                  {cat.weights?.length > 0 && (
                    <div className="product-section__weights-block">
                      <span className="product-section__weights-label">{weightsTitle}</span>
                      <div className="product-section__weights-list">
                        {cat.weights.map((w) => (
                          <span key={w} className="product-section__weight">
                            {w}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Either 4-Col Peach Cutout Cards OR 10-Row Mono Pack Table */}
              {cat.categoryKey === 'mono_pack' ? (
                <div className="grid-12">
                  <div className="monopack-table-wrap">
                    <table className="monopack-table">
                      <thead>
                        <tr>
                          <th>{monoColProduct}</th>
                          <th>{monoColShelfLife}</th>
                          <th>{monoColWeight}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {monoPack.map((item) => {
                          const itemPrice = item.pricePkr > 0 ? formatPKR(item.pricePkr) : '';
                          const baseName = itemPrice
                            ? String(item.name || '').replace(/\s*\(PKR\s+[^)]+\)\s*$/i, '').trim()
                            : item.name;
                          const displayName = itemPrice ? `${baseName} (${itemPrice})` : baseName;
                          return (
                            <tr key={item.slug}>
                              <td>{displayName}</td>
                              <td>{item.shelfLife}</td>
                              <td>{item.weight}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="product-slider__track">
                  {categoryProducts.map((product) => {
                    const detailPath =
                      lang === 'en' ? `/en/dispensa/${product.slug}` : `/dispensa/${product.slug}`;
                    const priceText = product.pricePkr > 0 ? formatPKR(product.pricePkr) : '';
                    const accessibleName = priceText ? `${product.name} (${priceText})` : product.name;
                    return (
                      <div key={product.slug} className="product-slide">
                        <a
                          href={detailPath}
                          aria-label={accessibleName}
                          className="product-slide__link"
                          onPointerEnter={() => prefetchRoute(detailPath, product)}
                          onPointerDown={() => prefetchRoute(detailPath, product)}
                          onFocus={() => prefetchRoute(detailPath, product)}
                          onMouseMove={(e) => moveCursorLabel(e, priceText)}
                          onMouseLeave={hideCursorLabel}
                          onClick={(e) => {
                            e.preventDefault();
                            hideCursorLabel();
                            navigateWithTransition(detailPath, product);
                          }}
                        >
                          <img
                            src={product.cardImage || product.jarBaseImage}
                            alt={product.name}
                            width="367"
                            height="481"
                            className="product-slide__img"
                            loading="eager"
                            decoding="async"
                          />
                          <span className="product-slide__touch-pill">
                            {priceText ? `${product.name} · ${priceText}` : product.name}
                          </span>
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}

        {pageData?.sections?.outroImage && (
          <div className="grid-12 pantry-outro">
            <div className="pantry-outro__frame">
              <img
                src={pageData.sections.outroImage}
                alt={`${siteConfig?.brandName || BRAND_TEMPLATE.brandName} Apothecary`}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        )}
      </div>

      {/* Zero-rerender Floating Cursor Label on Desktop Card Hover */}
      <div ref={cursorLabelRef} className="cursor-label" aria-hidden="true">
        {discoverText}
      </div>

      {/* Sticky Bottom Glassmorphic Category Switcher */}
      <div className="product-nav-wrap">
        <nav ref={navRef} className="product-nav" aria-label="Apothecary categories">
          <span
            className="product-nav__pill"
            style={{
              transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              width: `${pillStyle.width}px`,
            }}
            aria-hidden="true"
          />
          {categories.map((cat) => (
            <button
              key={cat.id}
              ref={(el) => {
                btnRefs.current[cat.id] = el;
              }}
              type="button"
              className={`product-nav__link ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => scrollToCategory(cat.id)}
            >
              {cat.navLabel || cat.title}
            </button>
          ))}
        </nav>
      </div>
    </main>
  );
}
