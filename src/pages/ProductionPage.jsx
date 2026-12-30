import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { setMetaDescription, useNavigation } from '../context/NavigationContext';
import { PageHero } from '../components/PageHero';
import { PageIntro } from '../components/PageIntro';
import { TextReveal } from '../components/TextReveal';
import { PhotoSlider } from '../components/PhotoSlider';
import './ProductionPage.css';

export function ProductionPage() {
  const { lang, siteConfig, configVersion } = useNavigation();
  const [pageData, setPageData] = useState(() => api.getCachedPage('production', lang));

  useEffect(() => {
    let active = true;
    const cached = api.getCachedPage('production', lang);
    if (cached) setPageData(cached);
    api
      .getPage('production', lang)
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
      .catch((err) => console.error('Production load error:', err));
    return () => {
      active = false;
    };
  }, [lang, configVersion]);

  const citrus = pageData?.sections?.citrus;
  const nuts = pageData?.sections?.nuts;
  const prodLabels = siteConfig?.uiLabels?.production || {};

  return (
    <main className="production-page">
      <PageHero
        title={pageData?.hero?.title || (lang === 'it' ? 'RACCOLTO' : 'HARVEST')}
        coverImage={pageData?.hero?.coverImage || '/assets/images/hero-production.svg'}
      />

      <PageIntro
        text={
          pageData?.intro?.text ||
          (lang === 'it'
            ? 'Dalla terra di Bedian al vetro spremuto a freddo'
            : 'From Bedian’s soil to cold-pressed glass')
        }
        subtext={pageData?.intro?.subtext}
      />

      {citrus && (
        <section className="production-block">
          <div className="grid-12">
            <div className="production-block__header">
              <TextReveal as="h2" className="production-block__title serif-heading">
                {citrus.title}
              </TextReveal>
              <span className="production-block__badge">{citrus.packagingNote}</span>
            </div>

            <div className="production-block__table-col">
              <div className="production-table-scroll">
                <table className="production-table">
                  <thead>
                    <tr>
                      <th>{prodLabels.citrusColVariety || (lang === 'it' ? 'Varietà' : 'Variety')}</th>
                      <th>{prodLabels.citrusColAvailability || (lang === 'it' ? 'Disponibilità' : 'Availability')}</th>
                      <th>{prodLabels.citrusColFormat || (lang === 'it' ? 'Formato' : 'Format')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {citrus.rows?.map((row, idx) => (
                      <tr key={idx}>
                        <td>{row.variety}</td>
                        <td>{row.period}</td>
                        <td>{row.format}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="production-block__slider-col">
              <PhotoSlider
                images={citrus.gallery}
                title={prodLabels.citrusGalleryTitle || (lang === 'it' ? 'Galleria Frutteto' : 'Orchard gallery')}
              />
            </div>
          </div>
        </section>
      )}

      {nuts && (
        <section className="production-block">
          <div className="grid-12">
            <div className="production-block__header">
              <TextReveal as="h2" className="production-block__title serif-heading">
                {nuts.title}
              </TextReveal>
              <span className="production-block__badge production-block__badge--orange">
                {nuts.badge}
              </span>
            </div>

            <div className="production-block__table-col">
              <div className="production-table-scroll">
                <table className="production-table">
                  <thead>
                    <tr>
                      <th>{prodLabels.nutsColProduct || (lang === 'it' ? 'Prodotto' : 'Product')}</th>
                      <th>{prodLabels.nutsColPackaging || (lang === 'it' ? 'Confezionamento' : 'Packaging')}</th>
                      <th>{prodLabels.nutsColFormat || (lang === 'it' ? 'Formato' : 'Format')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nuts.rows?.map((row, idx) => (
                      <tr key={idx}>
                        <td>{row.variety}</td>
                        <td>{row.packaging}</td>
                        <td>{row.format}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="production-block__slider-col">
              <PhotoSlider
                images={nuts.gallery}
                title={prodLabels.nutsGalleryTitle || (lang === 'it' ? 'Galleria Spremitura' : 'Cold-press gallery')}
              />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
