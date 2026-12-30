import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { BrandLogo } from './BrandLogo';
import { BRAND_TEMPLATE } from '../../shared/brandTemplate';
import './Header.css';

export function Header() {
  const {
    lang,
    siteConfig,
    menuOpen,
    toggleMenu,
    headerCompact,
    headerHidden,
    headerTheme,
    headerSolidBg,
    prefetchRoute,
    navigateWithTransition,
    switchLanguage,
  } = useNavigation();

  const homePath = lang === 'en' ? '/en' : '/';
  const brandName = siteConfig?.brandName || BRAND_TEMPLATE.brandName;
  const customLogoUrl = siteConfig?.branding?.headerLogoUrl;
  const menuLabel = menuOpen
    ? siteConfig?.navigation?.closeLabel || (lang === 'it' ? 'CHIUDI' : 'CLOSE')
    : siteConfig?.navigation?.menuLabel || 'MENU';

  const headerClasses = [
    'site-header',
    headerCompact && !menuOpen ? 'is-header-compact' : '',
    headerHidden && !menuOpen ? 'is-header-hidden' : '',
    headerSolidBg && !menuOpen ? 'site-header__solid-bg' : '',
    menuOpen ? 'is-nav-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClasses} data-header-theme={menuOpen ? 'dark' : headerTheme}>
      <div className="site-header__bar">
        <div className="site-header__side site-header__side--start">
          <nav className="site-lang-switcher" aria-label="Language switcher">
            <button
              type="button"
              className={`site-lang-switcher__item ${lang === 'it' ? 'is-active' : ''}`}
              onClick={() => switchLanguage('it')}
              aria-current={lang === 'it' ? 'true' : undefined}
            >
              IT
            </button>
            <button
              type="button"
              className={`site-lang-switcher__item ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => switchLanguage('en')}
              aria-current={lang === 'en' ? 'true' : undefined}
            >
              EN
            </button>
          </nav>
        </div>

        <div className="site-header__center">
          <div className="site-header__brand">
            <a
              href={homePath}
              aria-label={brandName}
              onPointerEnter={() => prefetchRoute(homePath)}
              onFocus={() => prefetchRoute(homePath)}
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition(homePath);
              }}
            >
              <span className="site-header__brand-track">
                {customLogoUrl ? (
                  <img
                    src={customLogoUrl}
                    alt={brandName}
                    className={`site-header__custom-logo ${headerCompact && !menuOpen ? 'is-compact' : ''}`}
                  />
                ) : (
                  <BrandLogo compact={headerCompact && !menuOpen} />
                )}
              </span>
            </a>
          </div>
        </div>

        <div className="site-header__side site-header__side--end">
          <button
            type="button"
            className={`site-menu-toggle ${menuOpen ? 'is-open' : ''}`}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="site-full-page-nav"
            aria-label={menuLabel}
          >
            <span className="site-menu-toggle__pill">{menuLabel}</span>
            <span className="site-menu-toggle__disc" aria-hidden="true">
              {menuOpen ? (
                <span className="site-menu-toggle__close-x">×</span>
              ) : (
                <span className="site-menu-toggle__diamond" />
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
