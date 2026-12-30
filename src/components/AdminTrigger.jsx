import React, { useEffect, useState } from 'react';
import { adminApi } from '../services/api';
import { useNavigation } from '../context/NavigationContext';
import './AdminTrigger.css';

export function AdminTrigger() {
  const { lang, navigateWithTransition } = useNavigation();
  const [modalOpen, setModalOpen] = useState(false);
  const [adminKey, setAdminKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const adminPath = lang === 'en' ? '/en/admin' : '/admin';

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleTriggerClick = async () => {
    if (checking) return;
    setChecking(true);
    setError('');
    try {
      const session = await adminApi.getSession();
      if (session?.authenticated) {
        navigateWithTransition(adminPath);
        return;
      }
    } catch {
      // fall through to login modal
    } finally {
      setChecking(false);
    }
    setAdminKey('');
    setShowKey(false);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await adminApi.login(adminKey);
      setAdminKey('');
      setModalOpen(false);
      navigateWithTransition(adminPath);
    } catch (err) {
      setError(err.message || 'Invalid admin key.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="admin-discrete-trigger"
        onClick={handleTriggerClick}
        aria-label="Admin Panel"
        title="Admin Panel"
        disabled={checking}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="11" width="16" height="10" rx="2.5" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      </button>

      {modalOpen && (
        <div
          className="admin-login-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-trigger-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <form className="admin-login-modal" onSubmit={handleSubmit}>
            <div className="admin-login-modal__head">
              <div>
                <span className="admin-login-modal__badge">ADMIN CMS</span>
                <h2 id="admin-trigger-title" className="serif-heading">
                  Admin Login
                </h2>
              </div>
              <button
                type="button"
                className="admin-login-modal__close"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <p className="admin-login-modal__desc">
              Enter your environment admin key to unlock full site management.
            </p>

            <label className="admin-login-modal__label" htmlFor="discrete-admin-key">
              Admin Key
            </label>
            <div className="admin-login-modal__input-wrap">
              <input
                id="discrete-admin-key"
                type={showKey ? 'text' : 'password'}
                className="admin-login-modal__input"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Enter admin key"
                autoFocus
                required
              />
              <button
                type="button"
                className="admin-login-modal__toggle"
                onClick={() => setShowKey((v) => !v)}
                aria-label={showKey ? 'Hide admin key' : 'Show admin key'}
              >
                {showKey ? 'Hide' : 'Show'}
              </button>
            </div>

            {error && <p className="admin-login-modal__error">{error}</p>}

            <div className="admin-login-modal__actions">
              <button
                type="button"
                className="admin-login-modal__btn admin-login-modal__btn--ghost"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="admin-login-modal__btn admin-login-modal__btn--primary"
                disabled={submitting}
              >
                {submitting ? 'Verifying...' : 'Unlock Panel'}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
