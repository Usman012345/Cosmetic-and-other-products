import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { setMetaDescription, useNavigation } from '../context/NavigationContext';
import { TextReveal } from '../components/TextReveal';
import { BRAND_TEMPLATE } from '../../shared/brandTemplate';
import './ContactsPage.css';

export function ContactsPage() {
  const { lang, siteConfig, configVersion } = useNavigation();
  const [pageData, setPageData] = useState(() => api.getCachedPage('contacts', lang));

  useEffect(() => {
    let active = true;
    const cached = api.getCachedPage('contacts', lang);
    if (cached) setPageData(cached);
    api
      .getPage('contacts', lang)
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
      .catch((err) => console.error('Contacts load error:', err));
    return () => {
      active = false;
    };
  }, [lang, configVersion]);

  const email = siteConfig?.email || BRAND_TEMPLATE.email;
  const phone = siteConfig?.phone || BRAND_TEMPLATE.phone || '';
  const instagramUrl = siteConfig?.instagramUrl || BRAND_TEMPLATE.instagramUrl;

  return (
    <main className="contacts-page">
      <div className="grid-12 contacts-page__grid">
        <div className="contacts-page__hero">
          <TextReveal as="h1" className="contacts-page__title serif-heading" mode="chars" immediate>
            {pageData?.hero?.title || (lang === 'it' ? 'Contatti' : 'Contact')}
          </TextReveal>
          <p className="contacts-page__tagline serif-heading">
            {pageData?.hero?.subtitle ||
              (lang === 'it'
                ? `${BRAND_TEMPLATE.shortName} nasce dalla terra di Lahore e cresce attraverso l’artigianato.`
                : `${BRAND_TEMPLATE.shortName} grows from Lahore’s soil and thrives through craft.`)}
          </p>
          <p className="contacts-page__subtext">{pageData?.intro?.subtext}</p>
        </div>

        <div className="contacts-page__block contacts-page__block--offices">
          <div className="contacts-card">
            <h2>
              {siteConfig?.offices?.registered?.label ||
                (lang === 'it'
                  ? BRAND_TEMPLATE.offices.registered.label.it
                  : BRAND_TEMPLATE.offices.registered.label.en)}
            </h2>
            <p>
              {siteConfig?.offices?.registered?.address || BRAND_TEMPLATE.offices.registered.address}
            </p>
          </div>
          <div className="contacts-card">
            <h2>
              {siteConfig?.offices?.operational?.label ||
                (lang === 'it'
                  ? BRAND_TEMPLATE.offices.operational.label.it
                  : BRAND_TEMPLATE.offices.operational.label.en)}
            </h2>
            <p>
              {siteConfig?.offices?.operational?.address ||
                BRAND_TEMPLATE.offices.operational.address}
            </p>
          </div>
        </div>

        <div className="contacts-page__block contacts-page__block--channels">
          <div className="contacts-card">
            <h2>{pageData?.sections?.followLabel || (lang === 'it' ? 'Seguici' : 'Follow us')}</h2>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contacts-link serif-heading"
            >
              {siteConfig?.instagramHandle || BRAND_TEMPLATE.instagramHandle} ↗
            </a>
          </div>
          <div className="contacts-card">
            <h2>{pageData?.sections?.inquiryLabel || (lang === 'it' ? 'Richieste dirette' : 'Direct inquiries')}</h2>
            <a href={`mailto:${email}`} className="contacts-link serif-heading">
              {email}
            </a>
            {phone && (
              <div style={{ marginTop: '10px' }}>
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="contacts-link serif-heading">
                  {phone}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
