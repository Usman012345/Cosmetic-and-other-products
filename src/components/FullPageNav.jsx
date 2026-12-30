import React from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import { BRAND_TEMPLATE } from '../../shared/brandTemplate';
import './FullPageNav.css';

function RollLabel({ text }) {
  return (
    <span className="fp-nav__roll" aria-hidden="true">
      {text.split('').map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="fp-nav__roll-char"
          style={{ '--char-delay': `${idx * 18}ms` }}
        >
          <span className="fp-nav__roll-base">{char === ' ' ? '\u00A0' : char}</span>
          <span className="fp-nav__roll-clone">
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </span>
  );
}

export function FullPageNav() {
  const { lang, siteConfig, menuOpen, prefetchRoute, navigateWithTransition } = useNavigation();
  const location = useLocation();

  const fallbackPrimary = [
    { key: 'home', label: 'HOME', path: lang === 'en' ? '/en' : '/' },
    { key: 'pantry', label: lang === 'it' ? 'BOTANICA' : 'APOTHECARY', path: lang === 'en' ? '/en/dispensa' : '/dispensa' },
    { key: 'production', label: lang === 'it' ? 'RACCOLTO' : 'HARVEST', path: lang === 'en' ? '/en/produzione' : '/produzione' },
    { key: 'experience', label: lang === 'it' ? 'RITUALI' : 'RITUALS', path: lang === 'en' ? '/en/experience' : '/experience' },
  ];

  const fallbackSecondary = [
    { key: 'about', label: lang === 'it' ? 'Storia' : 'Heritage', path: lang === 'en' ? '/en/chi-siamo' : '/chi-siamo', external: false },
    { key: 'contacts', label: lang === 'it' ? 'Contatti' : 'Contacts', path: lang === 'en' ? '/en/contatti' : '/contatti', external: false },
    { key: 'shop', label: 'Shop', path: siteConfig?.externalShopUrl || BRAND_TEMPLATE.externalShopUrl, external: true },
  ];

  const primaryLinks = siteConfig?.navigation?.primary || fallbackPrimary;
  const secondaryLinks = siteConfig?.navigation?.secondary || fallbackSecondary;

  const isRouteActive = (targetPath) => {
    if (targetPath === '/' || targetPath === '/en') {
      return location.pathname === targetPath;
    }
    return location.pathname === targetPath || location.pathname.startsWith(`${targetPath}/`);
  };

  return (
    <aside
      id="site-full-page-nav"
      className={`site-full-page-nav ${menuOpen ? 'is-open' : ''}`}
      aria-hidden={!menuOpen}
    >
      <div className="site-full-page-nav__inner">
        <nav className="fp-nav__list" aria-label="Primary navigation">
          {primaryLinks.map((item, idx) => {
            const active = isRouteActive(item.path);
            const isLast = idx === primaryLinks.length - 1;

            return (
              <div
                key={item.key}
                className={`fp-nav__item ${isLast ? 'is-last' : ''}`}
                style={{ '--i': idx }}
              >
                <a
                  href={item.path}
                  aria-label={item.label}
                  className={`fp-nav__link ${active ? 'is-active' : ''}`}
                  onPointerEnter={() => prefetchRoute(item.path)}
                  onPointerDown={() => prefetchRoute(item.path)}
                  onFocus={() => prefetchRoute(item.path)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition(item.path);
                  }}
                >
                  <RollLabel text={item.label} />
                  {active && <span className="fp-nav__active-diamond" aria-hidden="true" />}
                </a>

                {isLast && (
                  <div className="fp-nav__secondary">
                    {secondaryLinks.map((sec) =>
                      sec.external ? (
                        <a
                          key={sec.key}
                          href={sec.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="fp-nav__secondary-link"
                        >
                          <span>{sec.label}</span>
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                            <path d="M1 10L10 1M10 1H2.5M10 1V8.5" stroke="currentColor" strokeWidth="1.5" />
                          </svg>
                        </a>
                      ) : (
                        <a
                          key={sec.key}
                          href={sec.path}
                          className={`fp-nav__secondary-link ${isRouteActive(sec.path) ? 'is-active' : ''}`}
                          onPointerEnter={() => prefetchRoute(sec.path)}
                          onPointerDown={() => prefetchRoute(sec.path)}
                          onFocus={() => prefetchRoute(sec.path)}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateWithTransition(sec.path);
                          }}
                        >
                          {sec.label}
                        </a>
                      )
                    )}
                    {/* Discrete Admin Portal access */}
                    <a
                      href="/admin"
                      className="fp-nav__admin-trigger"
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
                )}
              </div>
            );
          })}
        </nav>

        <div className="fp-nav__mobile-legal">
          <a
            href={lang === 'en' ? '/en/privacy' : '/privacy'}
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition(lang === 'en' ? '/en/privacy' : '/privacy');
            }}
          >
            {lang === 'it' ? 'Privacy e Cookie' : 'Privacy & Cookies'}
          </a>
        </div>
      </div>
    </aside>
  );
}
