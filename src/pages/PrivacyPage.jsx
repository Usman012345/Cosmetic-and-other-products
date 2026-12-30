import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { setMetaDescription, useNavigation } from '../context/NavigationContext';
import { TextReveal } from '../components/TextReveal';
import './PrivacyPage.css';

export function PrivacyPage() {
  const { lang, configVersion } = useNavigation();
  const [pageData, setPageData] = useState(() => api.getCachedPage('privacy', lang));

  useEffect(() => {
    let active = true;
    const cached = api.getCachedPage('privacy', lang);
    if (cached) setPageData(cached);
    api
      .getPage('privacy', lang)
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
      .catch((err) => console.error('Privacy load error:', err));
    return () => {
      active = false;
    };
  }, [lang, configVersion]);

  const clauses = pageData?.sections?.clauses || [];

  return (
    <main className="privacy-page">
      <div className="grid-12">
        <div className="privacy-page__header">
          <TextReveal as="h1" className="privacy-page__title serif-heading" mode="chars" immediate>
            {pageData?.hero?.title || 'Privacy & Cookie Policy'}
          </TextReveal>
          <p className="privacy-page__updated">
            {pageData?.sections?.lastUpdated ||
              (lang === 'it' ? 'Ultimo aggiornamento 15 Agosto 2026' : 'Last updated 15 August 2026')}
          </p>
        </div>

        <div className="privacy-page__clauses">
          {clauses.map((clause) => (
            <section key={clause.number} className="privacy-clause">
              <div className="privacy-clause__num serif-heading">{clause.number}.</div>
              <div className="privacy-clause__content">
                <h2 className="privacy-clause__title serif-heading">{clause.title}</h2>
                <p className="privacy-clause__body">{clause.body}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
