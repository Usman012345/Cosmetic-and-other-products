import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { api } from '../services/api';
import { setMetaDescription, useNavigation } from '../context/NavigationContext';
import { PageHero } from '../components/PageHero';
import { PageIntro } from '../components/PageIntro';
import { TextReveal } from '../components/TextReveal';
import './AboutPage.css';

gsap.registerPlugin(ScrollTrigger);

export function AboutPage() {
  const { lang, configVersion } = useNavigation();
  const [pageData, setPageData] = useState(() => api.getCachedPage('about', lang));
  const pageRef = useRef(null);

  useEffect(() => {
    let active = true;
    const cached = api.getCachedPage('about', lang);
    if (cached) setPageData(cached);
    api
      .getPage('about', lang)
      .then((res) => {
        if (!active) return;
        setPageData(res.page);
        if (res.page?.seo?.title) {
          document.title = res.page.seo.title;
        }
        if (res.page?.seo?.description) {
          setMetaDescription(res.page.seo.description);
        }
      })
      .catch((err) => console.error('About load error:', err));
    return () => {
      active = false;
    };
  }, [lang, configVersion]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || !pageData) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.about-story__img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: 6 },
          {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [pageData]);

  const story = pageData?.sections?.story;
  const vision = pageData?.sections?.vision;

  return (
    <main ref={pageRef} className="about-page">
      <PageHero
        title={pageData?.hero?.title || (lang === 'it' ? 'STORIA' : 'HERITAGE')}
        coverImage={pageData?.hero?.coverImage}
      />

      <PageIntro
        text={
          pageData?.intro?.text ||
          (lang === 'it'
            ? 'Un’eredità botanica dal 1984'
            : 'A botanical craft tended since 1984')
        }
        subtext={pageData?.intro?.subtext}
      />

      {vision && (
        <section className="about-story about-story--vision">
          <div className="grid-12 about-story__grid">
            <div className="about-story__img-col">
              <div className="about-story__img-frame about-story__img-frame--layered">
                {vision.bgImage && (
                  <img
                    src={vision.bgImage}
                    alt=""
                    className="about-story__img about-story__bg"
                    loading="lazy"
                  />
                )}
                <img
                  src={vision.image}
                  alt={vision.title}
                  className="about-story__front-img"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="about-story__text-col">
              <TextReveal as="h2" className="about-story__title serif-heading">
                {vision.title}
              </TextReveal>
              {vision.paragraphs?.map((p, idx) => (
                <p key={idx} className="about-story__p">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {story && (
        <section className="about-story">
          <div className="grid-12 about-story__grid">
            <div className="about-story__text-col">
              <TextReveal as="h2" className="about-story__title serif-heading">
                {story.title}
              </TextReveal>
              {story.paragraphs?.map((p, idx) => (
                <p key={idx} className="about-story__p">
                  {p}
                </p>
              ))}
            </div>
            <div className="about-story__img-col">
              <div className="about-story__img-frame">
                <img src={story.image} alt={story.title} className="about-story__img" loading="lazy" />
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
