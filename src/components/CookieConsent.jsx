import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { STORAGE_KEYS } from '../../shared/brandTemplate';
import './CookieConsent.css';

const STORAGE_KEY = STORAGE_KEYS.cookieConsent;

export function CookieConsent() {
  const { lang, siteConfig, navigateWithTransition } = useNavigation();
  const [modalOpen, setModalOpen] = useState(false);
  const [consentSaved, setConsentSaved] = useState(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const labels = {
    pillLabel: siteConfig?.cookieConsent?.pillLabel || (lang === 'it' ? 'Privacy & Cookie' : 'Privacy & Cookies'),
    modalTitle: siteConfig?.cookieConsent?.modalTitle || (lang === 'it' ? 'Preferenze Cookie' : 'Cookie Preferences'),
    modalBody:
      siteConfig?.cookieConsent?.modalBody ||
      (lang === 'it'
        ? 'Utilizziamo cookie tecnici essenziali per garantire una navigazione fluida e cookie analitici opzionali.'
        : 'We use essential technical cookies to ensure smooth browsing and optional analytics cookies to understand site performance.'),
    acceptAll: siteConfig?.cookieConsent?.acceptAll || (lang === 'it' ? 'Accetta tutti' : 'Accept all'),
    essentialOnly: siteConfig?.cookieConsent?.essentialOnly || (lang === 'it' ? 'Solo essenziali' : 'Essential only'),
    savedStatus: siteConfig?.cookieConsent?.savedStatus || (lang === 'it' ? 'Preferenza salvata' : 'Preference saved'),
  };

  const savePreference = (choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, savedAt: new Date().toISOString() }));
    } catch {
      // ignore storage quota errors
    }
    setConsentSaved(true);
    setModalOpen(false);
  };

  const privacyPath = lang === 'en' ? '/en/privacy' : '/privacy';

  return (
    <>
      <div className="site-shell__legal">
        <button
          type="button"
          className="site-legal__link"
          onClick={() => setModalOpen(true)}
        >
          {labels.pillLabel}
        </button>
      </div>

      {modalOpen && (
        <div className="cookie-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cookie-modal-title">
          <div className="cookie-modal">
            <div className="cookie-modal__head">
              <h3 id="cookie-modal-title" className="serif-heading">
                {labels.modalTitle}
              </h3>
              <button
                type="button"
                className="cookie-modal__close"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <p className="cookie-modal__body">{labels.modalBody}</p>
            <div className="cookie-modal__meta">
              <a
                href={privacyPath}
                onClick={(e) => {
                  e.preventDefault();
                  setModalOpen(false);
                  navigateWithTransition(privacyPath);
                }}
              >
                {labels.pillLabel} →
              </a>
              {consentSaved && (
                <span className="cookie-modal__status">
                  {labels.savedStatus}
                </span>
              )}
            </div>
            <div className="cookie-modal__actions">
              <button
                type="button"
                className="cookie-btn cookie-btn--ghost"
                onClick={() => savePreference('essential')}
              >
                {labels.essentialOnly}
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn--primary"
                onClick={() => savePreference('all')}
              >
                {labels.acceptAll}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
