import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { api } from '../services/api';
import { setMetaDescription, useNavigation } from '../context/NavigationContext';
import { TextReveal } from '../components/TextReveal';
import { JarCanvasLabel } from '../components/JarCanvasLabel';
import { PhotoSlider } from '../components/PhotoSlider';
import { BRAND_TEMPLATE } from '../../shared/brandTemplate';
import { formatPKR } from '../utils/currency';
import './ProductDetailPage.css';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_HASH_MAP = {
  marmelade_jams: 'marmellate',
  spreadable_creams: 'creme',
  savoury: 'salati',
};

export function ProductDetailPage() {
  const { slug } = useParams();
  const { lang, siteConfig, configVersion, prefetchRoute, navigateWithTransition } = useNavigation();
  const brandName = siteConfig?.brandName || BRAND_TEMPLATE.brandName;
  const detailLabels = siteConfig?.uiLabels?.productDetail || {};

  const initialCache = api.getCachedProductDetail(slug, lang);
  const [fetchedState, setFetchedState] = useState(() => ({
    slug,
    lang,
    product: initialCache?.product || null,
    otherProducts: initialCache?.otherProducts || [],
  }));
  const [error, setError] = useState('');

  const heroRef = useRef(null);
  const jarLabelRef = useRef(null);

  const isStateCurrent = fetchedState.slug === slug && fetchedState.lang === lang;
  const product = isStateCurrent ? fetchedState.product : initialCache?.product || null;
  const otherProducts = isStateCurrent
    ? fetchedState.otherProducts
    : initialCache?.otherProducts || [];

  useEffect(() => {
    let active = true;
    setError('');

    const cached = api.getCachedProductDetail(slug, lang);
    if (cached?.product) {
      setFetchedState({
        slug,
        lang,
        product: cached.product,
        otherProducts: cached.otherProducts || [],
      });
      document.title = `${cached.product.name} | ${brandName}`;
      setMetaDescription(cached.product.description);
      if (cached.complete) {
        api.warmCatalogJarAssets(lang);
        return () => {
          active = false;
        };
      }
    }

    api
      .getProductBySlug(slug, lang)
      .then((res) => {
        if (!active) return;
        setFetchedState({
          slug,
          lang,
          product: res.product,
          otherProducts: res.otherProducts || [],
        });
        if (res.product?.name) {
          document.title = `${res.product.name} | ${brandName}`;
        }
        if (res.product?.description) {
          setMetaDescription(res.product.description);
        }
        api.warmCatalogJarAssets(lang);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });

    return () => {
      active = false;
    };
  }, [slug, lang, configVersion, brandName]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !product) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      hero.style.setProperty('--ph', '0');
      jarLabelRef.current?.setSpin(0);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          hero.style.setProperty('--ph', self.progress.toFixed(4));
          jarLabelRef.current?.setSpin(self.progress * 0.28);
        },
      });
      const initialProgress = st.progress || 0;
      hero.style.setProperty('--ph', initialProgress.toFixed(4));
      jarLabelRef.current?.setSpin(initialProgress * 0.28);
    }, heroRef);

    return () => ctx.revert();
  }, [product?.slug, lang]);

  if (error) {
    return (
      <main className="product-detail-error grid-12">
        <div className="product-detail-error__box">
          <h1 className="serif-heading">{error}</h1>
          <button
            type="button"
            className="cookie-btn cookie-btn--primary"
            onClick={() => navigateWithTransition(lang === 'en' ? '/en/dispensa' : '/dispensa')}
          >
            {detailLabels.backToPantryLabel || (lang === 'it' ? 'Torna alla Botanica' : 'Back to Apothecary')}
          </button>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="product-detail-loading" aria-busy="true">
        <div className="product-detail-loading__skeleton">
          <div className="product-detail-loading__bar" />
          <div className="product-detail-loading__jar" />
        </div>
      </main>
    );
  }

  const categoryHash = CATEGORY_HASH_MAP[product.category] || 'marmellate';
  const backPath = `${lang === 'en' ? '/en/dispensa' : '/dispensa'}#${categoryHash}`;

  return (
    <main className="product-detail">
      {/* Exact 100dvh Hero Stage with giant peeking jar */}
      <section ref={heroRef} className="product-hero">
        <div className="product-hero__stage">
          <TextReveal
            key={`${product.slug}-${lang}`}
            as="h1"
            className="product-hero__title serif-heading"
            mode="chars"
            immediate
          >
            {product.name}
          </TextReveal>

          <div className="grid-12 product-hero__meta">
            <div className="product-hero__meta-left">
              <a
                href={backPath}
                className="product-hero__category-link"
                onPointerEnter={() => prefetchRoute(backPath)}
                onFocus={() => prefetchRoute(backPath)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition(backPath);
                }}
              >
                {product.categoryLabel}
              </a>
            </div>
            <div className="product-hero__meta-right">
              <span>
                {detailLabels.originBadge ||
                  (lang === 'it' ? BRAND_TEMPLATE.originBadge.it : BRAND_TEMPLATE.originBadge.en)}
              </span>
            </div>
          </div>

          <div className="product-hero__jar">
            <img
              key={`base-${product.slug}`}
              src={product.jarBaseImage}
              alt={product.name}
              className="product-hero__jar-base"
              width="995"
              height="1600"
              decoding="async"
            />
            <JarCanvasLabel
              key={`label-${product.slug}`}
              ref={jarLabelRef}
              product={product}
              className="product-hero__jar-label"
              width={380}
              height={611}
            />
          </div>
        </div>
      </section>

      {/* Editorial Intro Bounded by Exact 13px Rotated Rhombus Dividers */}
      <section className="product-detail__intro">
        <div className="grid-12">
          <div className="product-detail__intro-col">
            <div className="page-intro__rhombus" aria-hidden="true" />
            <p className="product-detail__intro-text">
              {product.description} {detailLabels.ingredientsPrefix || (lang === 'it' ? 'Ingredienti:' : 'Ingredients:')} {product.ingredients}
            </p>
            <div className="page-intro__rhombus" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Exact 3-Column Bordered Meta Grid (4fr 2fr 1.1fr) */}
      <section className="product-meta">
        <div className="grid-12">
          <div className="product-meta__inner">
            <div className="product-meta__col">
              <h2 className="product-meta__label">{detailLabels.usefulTipsLabel || (lang === 'it' ? 'CONSIGLI UTILI' : 'USEFUL TIPS')}</h2>
              <p className="product-meta__value">{product.usefulTips}</p>
            </div>

            <div className="product-meta__col">
              <h2 className="product-meta__label">
                {detailLabels.availableWeightsLabel || (lang === 'it' ? 'FORMATI DISPONIBILI' : 'AVAILABLE SIZES')}
              </h2>
              <div className="product-meta__weights">
                {product.availableWeights?.map((w) => (
                  <span key={w} className="product-meta__weight-circle">
                    {w}
                  </span>
                ))}
              </div>
              {(() => {
                const pricedVariants = Array.isArray(product.variants)
                  ? product.variants.filter((v) => Number(v?.pricePkr) > 0)
                  : [];
                if (pricedVariants.length > 0) {
                  return (
                    <p className="product-meta__value" style={{ marginTop: '12px', fontWeight: 600 }}>
                      {pricedVariants
                        .map((v) =>
                          v.size
                            ? `${v.size} · ${formatPKR(v.pricePkr)}`
                            : formatPKR(v.pricePkr)
                        )
                        .join(' / ')}
                    </p>
                  );
                }
                if (product.pricePkr > 0) {
                  return (
                    <p className="product-meta__value" style={{ marginTop: '12px', fontWeight: 600 }}>
                      {formatPKR(product.pricePkr)}
                    </p>
                  );
                }
                return null;
              })()}
            </div>

            <div className="product-meta__col">
              <h2 className="product-meta__label">{detailLabels.shelfLifeLabel || (lang === 'it' ? 'CONSERVAZIONE' : 'SHELF LIFE')}</h2>
              <p className="product-meta__value">{product.shelfLife}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="product-gallery-sec">
        <div className="grid-12">
          <div className="product-gallery-sec__inner">
            <PhotoSlider
              key={`${product.slug}-${lang}`}
              images={product.galleryImages}
              title={detailLabels.galleryTitle || (lang === 'it' ? 'Galleria fotografica' : 'Photo gallery')}
            />
          </div>
        </div>
      </section>

      {/* The Other Products Horizontal Peach Cards */}
      <section className="other-products">
        <div className="grid-12">
          <h2 className="other-products__title serif-heading">
            {detailLabels.otherProductsTitle || (lang === 'it' ? 'Gli altri prodotti' : 'The other products')}
          </h2>
        </div>

        <div className="other-products__track">
          {otherProducts.map((item) => {
            const path = lang === 'en' ? `/en/dispensa/${item.slug}` : `/dispensa/${item.slug}`;
            const itemPrice = item.pricePkr > 0 ? formatPKR(item.pricePkr) : '';
            const itemAccessibleName = itemPrice ? `${item.name} (${itemPrice})` : item.name;
            return (
              <a
                key={item.slug}
                href={path}
                aria-label={itemAccessibleName}
                className="other-product-card"
                onPointerEnter={() => prefetchRoute(path, item)}
                onPointerDown={() => prefetchRoute(path, item)}
                onFocus={() => prefetchRoute(path, item)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition(path, item);
                }}
              >
                <div className="other-product-card__visual">
                  <img
                    src={item.cardImage || item.jarBaseImage}
                    alt={item.name}
                    className="other-product-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="other-product-card__touch-pill">
                    {itemPrice ? `${item.name} · ${itemPrice}` : item.name}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}
