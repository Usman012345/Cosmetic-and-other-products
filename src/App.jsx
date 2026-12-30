import React, { Suspense, lazy, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { NavigationProvider } from './context/NavigationContext';
import { useAppHeight } from './hooks/useAppHeight';
import { useLenis } from './hooks/useLenis';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { FullPageNav } from './components/FullPageNav';
import { PageTransitionCurtain } from './components/PageTransitionCurtain';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { AdminTrigger } from './components/AdminTrigger';
import { preloadIdleRoutes, routeLoaders } from './services/routePreloader';

import { HomePage } from './pages/HomePage';
import { PantryPage } from './pages/PantryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const ProductionPage = lazy(routeLoaders.production);
const ExperiencePage = lazy(routeLoaders.experience);
const AboutPage = lazy(routeLoaders.about);
const ContactsPage = lazy(routeLoaders.contacts);
const PrivacyPage = lazy(routeLoaders.privacy);
const AdminPage = lazy(routeLoaders.admin);

function AppShell() {
  const location = useLocation();
  useAppHeight();

  useEffect(() => {
    preloadIdleRoutes();
  }, []);

  const isHome = location.pathname === '/' || location.pathname === '/en';
  const isContacts =
    location.pathname === '/contatti' || location.pathname === '/en/contatti';
  const isAdmin =
    location.pathname === '/admin' || location.pathname === '/en/admin';

  // Lenis active on scrollable public pages; disabled on single-viewport Home & Admin
  useLenis(isHome || isAdmin);

  const showFooter = !isHome && !isContacts && !isAdmin;

  return (
    <div className="page-shell">
      {!isAdmin && <Preloader />}
      {!isAdmin && <Header />}
      {!isAdmin && <FullPageNav />}
      <PageTransitionCurtain />

      <Suspense fallback={<main style={{ minHeight: 'var(--app-height)' }} />}>
        <Routes>
          {/* English Routes */}
          <Route path="/en" element={<HomePage />} />
          <Route path="/en/dispensa" element={<PantryPage />} />
          <Route path="/en/dispensa/:slug" element={<ProductDetailPage />} />
          <Route path="/en/produzione" element={<ProductionPage />} />
          <Route path="/en/experience" element={<ExperiencePage />} />
          <Route path="/en/chi-siamo" element={<AboutPage />} />
          <Route path="/en/contatti" element={<ContactsPage />} />
          <Route path="/en/privacy" element={<PrivacyPage />} />
          <Route path="/en/admin" element={<AdminPage />} />

          {/* Italian Root Routes & Discrete Admin */}
          <Route path="/" element={<HomePage />} />
          <Route path="/dispensa" element={<PantryPage />} />
          <Route path="/dispensa/:slug" element={<ProductDetailPage />} />
          <Route path="/produzione" element={<ProductionPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/chi-siamo" element={<AboutPage />} />
          <Route path="/contatti" element={<ContactsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/admin" element={<AdminPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/en" replace />} />
        </Routes>
      </Suspense>

      {showFooter && <Footer />}
      {!isAdmin && <CookieConsent />}
      {!isAdmin && <AdminTrigger />}
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppShell />
    </NavigationProvider>
  );
}
