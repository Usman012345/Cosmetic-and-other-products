import React from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_TEMPLATE } from '../../shared/brandTemplate';
import './Footer.css';

export function Footer() {
  const { lang, siteConfig, prefetchRoute, navigateWithTransition } = useNavigation();
  const location = useLocation();

  const homePath = lang === 'en' ? '/en' : '/';
  const pantryPath = lang === 'en' ? '/en/dispensa' : '/dispensa';
  const productionPath = lang === 'en' ? '/en/produzione' : '/produzione';
  const experiencePath = lang === 'en' ? '/en/experience' : '/experience';
  const aboutPath = lang === 'en' ? '/en/chi-siamo' : '/chi-siamo';
  const contactsPath = lang === 'en' ? '/en/contatti' : '/contatti';
  const privacyPath = siteConfig?.navigation?.privacy?.path || (lang === 'en' ? '/en/privacy' : '/privacy');
  const privacyLabel = siteConfig?.navigation?.privacy?.label || (lang === 'it' ? 'Privacy & Cookie' : 'Privacy & Cookies');

  const brandName = siteConfig?.brandName || BRAND_TEMPLATE.brandName;
  const shopUrl = siteConfig?.externalShopUrl || BRAND_TEMPLATE.externalShopUrl;
  const instagramUrl = siteConfig?.instagramUrl || BRAND_TEMPLATE.instagramUrl;
  const email = siteConfig?.email || BRAND_TEMPLATE.email;
  const phone = siteConfig?.phone || BRAND_TEMPLATE.phone || '';

  const logotipoUrl = siteConfig?.footer?.logotipoUrl || BRAND_TEMPLATE.assets.logotipoUrl;
  const simboloUrl = siteConfig?.footer?.simboloUrl || BRAND_TEMPLATE.assets.simboloUrl;

  const fallbackPrimary = [
    { key: 'home', label: 'Home', path: homePath },
    { key: 'pantry', label: lang === 'it' ? 'Botanica' : 'Apothecary', path: pantryPath },
    { key: 'production', label: lang === 'it' ? 'Raccolto' : 'Harvest', path: productionPath },
    { key: 'experience', label: lang === 'it' ? 'Rituali' : 'Rituals', path: experiencePath },
  ];
  const fallbackSecondary = [
    { key: 'about', label: lang === 'it' ? 'Storia' : 'Heritage', path: aboutPath, external: false },
    { key: 'contacts', label: lang === 'it' ? 'Contatti' : 'Contacts', path: contactsPath, external: false },
    { key: 'shop', label: 'Shop', path: shopUrl, external: true },
  ];

  const primaryNav = siteConfig?.navigation?.primary?.length
    ? siteConfig.navigation.primary
    : fallbackPrimary;
  const secondaryNav = siteConfig?.navigation?.secondary?.length
    ? siteConfig.navigation.secondary
    : fallbackSecondary;

  const navList1 = primaryNav.map((item) => ({
    label: item.label,
    path: item.path,
  }));

  const isRouteActive = (targetPath) => {
    if (targetPath === '/' || targetPath === '/en') return location.pathname === targetPath;
    return location.pathname === targetPath || location.pathname.startsWith(`${targetPath}/`);
  };

  return (
    <footer className="site-footer">
      {/* Top right-aligned brand logotipo (cols 4-12) */}
      <div className="grid-12 site-footer__top">
        <div className="site-footer__logo">
          <img src={logotipoUrl} alt={brandName} width="1128" height="372" loading="lazy" />
        </div>
      </div>

      <div className="grid-12 site-footer__grid">
        <div className="site-footer__col site-footer__col--brand">
          <img
            className="site-footer__mark"
            src={simboloUrl}
            alt={brandName}
            width="99"
            height="104"
            loading="lazy"
          />
          <div className="site-footer__legal-lines">
            <p className="site-footer__meta site-footer__meta--orange">
              {siteConfig?.copyrightYear || BRAND_TEMPLATE.copyrightYear} | {brandName.toUpperCase()}
            </p>
            <p className="site-footer__meta">
              {siteConfig?.legalEntity || BRAND_TEMPLATE.legalEntity}
            </p>
            <p className="site-footer__meta">{siteConfig?.vatNumber || BRAND_TEMPLATE.taxId}</p>
          </div>
        </div>

        <div className="site-footer__col site-footer__col--nav">
          <ul className="site-footer__nav-list">
            {navList1.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  className={isRouteActive(item.path) ? 'is-active' : ''}
                  onPointerEnter={() => prefetchRoute(item.path)}
                  onFocus={() => prefetchRoute(item.path)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition(item.path);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="site-footer__nav-list site-footer__nav-list--secondary">
            {secondaryNav.map((item) => (
              <li key={item.key || item.path}>
                {item.external ? (
                  <a href={item.path} target="_blank" rel="noopener noreferrer">
                    {item.label} ↗
                  </a>
                ) : (
                  <a
                    href={item.path}
                    className={isRouteActive(item.path) ? 'is-active' : ''}
                    onPointerEnter={() => prefetchRoute(item.path)}
                    onFocus={() => prefetchRoute(item.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateWithTransition(item.path);
                    }}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col site-footer__col--offices">
          <div className="site-footer__office-block">
            <h4>
              {siteConfig?.offices?.registered?.label ||
                (lang === 'it'
                  ? BRAND_TEMPLATE.offices.registered.label.it
                  : BRAND_TEMPLATE.offices.registered.label.en)}
            </h4>
            <p>
              {siteConfig?.offices?.registered?.address || BRAND_TEMPLATE.offices.registered.address}
            </p>
          </div>
          <div className="site-footer__office-block">
            <h4>
              {siteConfig?.offices?.operational?.label ||
                (lang === 'it'
                  ? BRAND_TEMPLATE.offices.operational.label.it
                  : BRAND_TEMPLATE.offices.operational.label.en)}
            </h4>
            <p>
              {siteConfig?.offices?.operational?.address ||
                BRAND_TEMPLATE.offices.operational.address}
            </p>
          </div>
        </div>

        <div className="site-footer__col site-footer__col--contact">
          <div className="site-footer__office-block">
            <h4>{siteConfig?.footer?.followUsLabel || (lang === 'it' ? 'Seguici' : 'Follow us')}</h4>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__social"
            >
              {siteConfig?.instagramHandle || BRAND_TEMPLATE.instagramHandle}
            </a>
          </div>
          <div className="site-footer__office-block">
            <p className="site-footer__prompt">
              {siteConfig?.footer?.inquiryPrompt ||
                (lang === 'it'
                  ? `Hai domande o vuoi scoprire i nostri cosmetici botanici? Scrivici, saremo felici di raccontarti tutto su ${brandName}.`
                  : `Do you have a question or would you like to explore our botanicals? Drop us a line—we would be delighted to share the story of ${brandName}.`)}
            </p>
            <a href={`mailto:${email}`} className="site-footer__email">
              {email}
            </a>
            {phone && (
              <div style={{ marginTop: '8px' }}>
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="site-footer__email">
                  {phone}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid-12 site-footer__bottom">
        <div className="site-footer__bottom-inner">
          <a
            href={privacyPath}
            onPointerEnter={() => prefetchRoute(privacyPath)}
            onFocus={() => prefetchRoute(privacyPath)}
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition(privacyPath);
            }}
          >
            {privacyLabel}
          </a>

          <div className="site-footer__credits-group">
            <a
              href={siteConfig?.designerCredit?.url || BRAND_TEMPLATE.designerCredit.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig?.designerCredit?.label ||
                (lang === 'it'
                  ? BRAND_TEMPLATE.designerCredit.label.it
                  : BRAND_TEMPLATE.designerCredit.label.en)}{' '}
              {siteConfig?.designerCredit?.name || BRAND_TEMPLATE.designerCredit.name}
            </a>
            <a
              href="/admin"
              className="site-footer__admin-dot"
              aria-label="Site Administration"
              title="Admin CMS"
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition('/admin');
              }}
            >
              ◆
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
