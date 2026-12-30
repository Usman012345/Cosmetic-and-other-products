import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { setMetaDescription, useNavigation } from '../context/NavigationContext';
import { PageHero } from '../components/PageHero';
import { PageIntro } from '../components/PageIntro';
import { TextReveal } from '../components/TextReveal';
import './ExperiencePage.css';

export function ExperiencePage() {
  const { lang, configVersion } = useNavigation();
  const [pageData, setPageData] = useState(() => api.getCachedPage('experience', lang));

  useEffect(() => {
    let active = true;
    const cached = api.getCachedPage('experience', lang);
    if (cached) setPageData(cached);
    api
      .getPage('experience', lang)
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
      .catch((err) => console.error('Experience load error:', err));
    return () => {
      active = false;
    };
  }, [lang, configVersion]);

  const experiences = pageData?.sections?.experiences || [];

  return (
    <main className="experience-page">
      <PageHero
        title={pageData?.hero?.title || (lang === 'it' ? 'RITUALI' : 'RITUALS')}
        coverImage={pageData?.hero?.coverImage || '/assets/images/hero-experience.svg'}
      />

      <PageIntro
        text={
          pageData?.intro?.text ||
          (lang === 'it'
            ? 'Un’esperienza di frutteti e botanica'
            : 'An experience of orchards and botanicals')
        }
        subtext={pageData?.sections?.heading}
      />

      <section className="experience-list">
        <div className="grid-12">
          {experiences.map((exp) => (
            <article key={exp.number} className="experience-card">
              <div className="experience-card__meta">
                <span className="experience-card__num serif-heading">{exp.number}.</span>
                <span className="experience-card__duration">{exp.duration}</span>
              </div>

              <div className="experience-card__content">
                <TextReveal as="h2" className="experience-card__title serif-heading">
                  {exp.title}
                </TextReveal>

                <div className="experience-card__columns">
                  <div>
                    <h3 className="experience-card__sublabel">{exp.experienceLabel}</h3>
                    <p className="experience-card__desc">{exp.description}</p>
                  </div>

                  <div>
                    <h3 className="experience-card__sublabel">{exp.includedLabel}</h3>
                    <ul className="experience-card__included">
                      {exp.included?.map((item, idx) => (
                        <li key={idx}>◆ {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="experience-card__image-wrap">
                <img src={exp.image} alt={exp.title} className="experience-card__image" loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
