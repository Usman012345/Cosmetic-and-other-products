import React, { useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../services/api';
import { setMetaDescription, useNavigation } from '../context/NavigationContext';
import { JarCanvasLabel } from '../components/JarCanvasLabel';
import './HomePage.css';

const SLOT_COUNT = 10;
const SLOT_TILTS = [0, 15.5885, -15.5885, 0, 15.5885, -15.5885, 0, 15.5885, -15.5885, 0];

export function HomePage() {
  const { lang, configVersion, isHomeFlyingOut, prefetchRoute, navigateWithTransition } =
    useNavigation();
  const [products, setProducts] = useState(() =>
    (api.getCachedProducts(lang) || [])
      .filter((p) => p.featuredInHomeMarquee)
      .slice(0, 9)
  );
  const [pageData, setPageData] = useState(() => api.getCachedPage('home', lang));

  const stageRef = useRef(null);
  const wrapperRef = useRef(null);
  const itemsRef = useRef([]);
  const scheduleTickRef = useRef(null);
  const suppressClickRef = useRef(false);
  const trackState = useRef({
    offset: 0,
    velocity: 0,
    dragging: false,
    pointerId: null,
    lastX: 0,
    dragDistance: 0,
    dirty: true,
    vw: 0,
    vh: 0,
    itemW: 200,
    spacing: 320,
    isCompactViewport: false,
  });

  useEffect(() => {
    document.body.classList.add('is-homepage-locked');
    return () => document.body.classList.remove('is-homepage-locked');
  }, []);

  useEffect(() => {
    let active = true;
    const cachedProds = api.getCachedProducts(lang);
    const cachedPage = api.getCachedPage('home', lang);
    if (cachedProds) {
      setProducts(cachedProds.filter((p) => p.featuredInHomeMarquee).slice(0, 9));
    }
    if (cachedPage) setPageData(cachedPage);

    Promise.all([api.getProducts(lang), api.getPage('home', lang)])
      .then(([prodRes, pageRes]) => {
        if (!active) return;
        const featured = (prodRes.products || [])
          .filter((p) => p.featuredInHomeMarquee)
          .slice(0, 9);
        setProducts(featured);
        setPageData(pageRes.page);
        if (pageRes.page?.seo?.title) {
          document.title = pageRes.page.seo.title;
        }
        if (pageRes.page?.seo?.description) {
          setMetaDescription(pageRes.page.seo.description);
        }
        api.warmCatalogJarAssets(lang);
      })
      .catch((err) => console.error('Home load error:', err));

    return () => {
      active = false;
    };
  }, [lang, configVersion]);

  const slots = useMemo(() => {
    const arr = [];
    for (let i = 0; i < SLOT_COUNT; i += 1) {
      arr.push(products[i] || null);
    }
    return arr;
  }, [products]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    let rafId = 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = trackState.current;

    const computeLayout = () => {
      const vw = window.innerWidth;
      const vh = window.visualViewport?.height || window.innerHeight;

      // Constrain jar size by BOTH viewport width and height so portrait/landscape phones never clip
      const widthBound = vw * (vw <= 480 ? 0.34 : vw <= 900 ? 0.22 : 0.154);
      const heightBound = vh * (vh <= 540 ? 0.25 : 0.34);
      const itemW = Math.min(240, Math.max(92, Math.min(widthBound, heightBound)));
      const itemH = itemW * (1600 / 995);
      const marqueeH = itemH * 1.35;
      const spacing =
        vw <= 480 ? itemW * 1.42 : vw <= 900 ? itemW * 1.65 : Math.max(itemW * 1.55, vw * 0.255);

      state.vw = vw;
      state.vh = vh;
      state.itemW = itemW;
      state.spacing = spacing;
      state.isCompactViewport = vw <= 768;
      state.dirty = true;

      stage.style.setProperty('--jar-item-w', `${itemW.toFixed(2)}px`);
      stage.style.setProperty('--jar-item-h', `${itemH.toFixed(2)}px`);
      stage.style.setProperty('--jar-marquee-h', `${marqueeH.toFixed(2)}px`);
    };

    const renderFrame = () => {
      const { vw, vh, itemW, spacing, isCompactViewport } = state;
      const totalWidth = SLOT_COUNT * spacing;
      const centerShift = spacing * 2;
      const maxBlur = isCompactViewport ? 2.2 : 3.8;

      itemsRef.current.forEach((el, idx) => {
        if (!el) return;
        let rel =
          (((idx * spacing - centerShift - state.offset) % totalWidth) + totalWidth) % totalWidth;
        if (rel > totalWidth / 2) rel -= totalWidth;

        // Focus weight (1.0 at center -> 0.0 at edges)
        const distNorm = Math.min(1, Math.abs(rel) / (spacing * 2.2));
        const focus = Math.cos(distNorm * (Math.PI / 2));

        const scale = 0.48 + focus * (isCompactViewport ? 0.64 : 0.72);
        const brightness = 0.74 + focus * 0.35;
        const blur = Math.max(0, (1 - focus) * maxBlur - 0.2);
        const yArc = (1 - focus) * (vh <= 680 ? 10 : 22) - focus * (vh <= 540 ? 6 : 14);
        const tilt = SLOT_TILTS[idx] || 0;

        const screenX = vw / 2 - itemW / 2 + rel;

        el.style.transform = `translate3d(${screenX.toFixed(2)}px, ${yArc.toFixed(2)}px, 0) rotate(${tilt}deg) scale(${scale.toFixed(4)})`;
        el.style.filter =
          blur > 0.18
            ? `brightness(${brightness.toFixed(3)}) blur(${blur.toFixed(2)}px)`
            : `brightness(${brightness.toFixed(3)})`;
        el.style.zIndex = String(Math.round(focus * 20) + 1);
      });

      const circleRotation = (state.offset * 0.08) % 360;
      stage.style.setProperty('--jar-circle-rotation', `${circleRotation.toFixed(2)}deg`);
    };

    const tick = () => {
      rafId = 0;

      if (!state.dragging && !prefersReduced && Math.abs(state.velocity) > 0) {
        state.offset += state.velocity;
        state.velocity *= 0.92;
        if (Math.abs(state.velocity) < 0.04) {
          state.velocity = 0;
        }
        state.dirty = true;
      }

      if (state.dirty) {
        renderFrame();
        state.dirty = false;
      }

      if (state.dragging || (!prefersReduced && Math.abs(state.velocity) > 0) || state.dirty) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      computeLayout();
      scheduleTick();
    };

    scheduleTickRef.current = scheduleTick;
    computeLayout();
    renderFrame();
    state.dirty = false;

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    window.visualViewport?.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      scheduleTickRef.current = null;
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      window.visualViewport?.removeEventListener('resize', handleResize);
    };
  }, [slots]);

  const handlePointerMove = (e) => {
    const stage = stageRef.current;
    if (!stage) return;

    if (e.pointerType === 'mouse') {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      stage.style.setProperty('--jar-parallax-x', `${nx.toFixed(4)}`);
      stage.style.setProperty('--jar-parallax-y', `${ny.toFixed(4)}`);
    }

    const state = trackState.current;
    if (state.dragging && (state.pointerId === null || state.pointerId === e.pointerId)) {
      const dx = e.clientX - state.lastX;
      state.lastX = e.clientX;
      state.dragDistance += Math.abs(dx);
      state.offset -= dx * 1.1;
      state.velocity = -dx * 0.32;
      state.dirty = true;
      scheduleTickRef.current?.();
    }
  };

  const handlePointerDown = (e) => {
    const state = trackState.current;
    state.dragging = true;
    state.pointerId = e.pointerId;
    state.lastX = e.clientX;
    state.dragDistance = 0;
    state.velocity = 0;
    suppressClickRef.current = false;
    wrapperRef.current?.classList.add('is-grabbing');
  };

  const handlePointerUp = () => {
    const state = trackState.current;
    if (state.dragDistance > 14) {
      suppressClickRef.current = true;
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
    state.dragging = false;
    state.pointerId = null;
    state.dragDistance = 0;
    wrapperRef.current?.classList.remove('is-grabbing');
    if (Math.abs(state.velocity) > 0) {
      scheduleTickRef.current?.();
    }
  };

  const handleWheel = (e) => {
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    trackState.current.velocity += delta * 0.032;
    trackState.current.dirty = true;
    scheduleTickRef.current?.();
  };

  const promptText =
    pageData?.sections?.prompt || (lang === 'it' ? 'SCORRI PER SCOPRIRE' : 'SCROLL TO DISCOVER');
  const bgShape = pageData?.hero?.coverImage || '/assets/svg/back-slider-home.svg';
  const circleSvg =
    lang === 'it'
      ? pageData?.sections?.circleBadgeIt || '/assets/svg/circle-text-it.svg'
      : pageData?.sections?.circleBadgeEn || '/assets/svg/circle-text-en.svg';

  return (
    <main className="home-main">
      <section
        ref={stageRef}
        className={`jar-slider ${isHomeFlyingOut ? 'is-flying-out' : ''}`}
        data-jar-slider=""
        data-anim="hero"
        onWheel={handleWheel}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div className="jar-slider__shape-layer" aria-hidden="true">
          <img src={bgShape} alt="" className="jar-slider__shape-image" width="1407" height="601" />
          <div className="jar-slider__badge jar-slider__badge--artwork">
            <img src={circleSvg} alt="" className="jar-slider__badge-artwork" />
          </div>
        </div>

        <div className="jar-slider__overlay" aria-hidden="true">
          <p className="jar-slider__prompt">{promptText}</p>
        </div>

        <div ref={wrapperRef} className="jar-slider__wrapper">
          <div className="jar-slider__marquee">
            <div className="jar-slider__track">
              {slots.map((product, idx) => {
                if (!product) {
                  return (
                    <div
                      key={`spacer-${idx}`}
                      ref={(el) => {
                        itemsRef.current[idx] = el;
                      }}
                      className="jar-slider__item jar-slider__item--spacer"
                      aria-hidden="true"
                    />
                  );
                }

                const detailPath =
                  lang === 'en' ? `/en/dispensa/${product.slug}` : `/dispensa/${product.slug}`;

                return (
                  <a
                    key={product.slug}
                    ref={(el) => {
                      itemsRef.current[idx] = el;
                    }}
                    href={detailPath}
                    aria-label={product.name}
                    className="jar-slider__item"
                    draggable={false}
                    onPointerEnter={() => prefetchRoute(detailPath, product)}
                    onPointerDown={() => prefetchRoute(detailPath, product)}
                    onFocus={() => prefetchRoute(detailPath, product)}
                    onClick={(e) => {
                      e.preventDefault();
                      if (e.detail !== 0 && (suppressClickRef.current || trackState.current.dragDistance > 14)) {
                        return;
                      }
                      navigateWithTransition(detailPath, product);
                    }}
                  >
                    <img
                      src={product.jarBaseImage}
                      alt={product.name}
                      className="jar-slider__base"
                      width="995"
                      height="1600"
                      decoding="async"
                      draggable={false}
                    />
                    <JarCanvasLabel
                      product={product}
                      className="jar-slider__label"
                      width={299}
                      height={481}
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
