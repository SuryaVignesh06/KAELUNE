import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { AccessPage } from './pages/AccessPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { CrmPage } from './pages/CrmPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductsPage } from './pages/ProductsPage';
import { ResponsibleAIPage } from './pages/ResponsibleAIPage';
import { SakhiPage } from './pages/SakhiPage';
import { SupportPage } from './pages/SupportPage';
import { TechnologyPage } from './pages/TechnologyPage';

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const movedWidget = pathname === '/' && /^#(widget-preview|sakhi-[012])$/.test(hash);

  useEffect(() => {
    if (movedWidget) return;
    if (hash) {
      const target = document.getElementById(pathname === '/' && hash === '#roadmap' ? 'products' : hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, key, movedWidget]);

  return movedWidget ? <Navigate to={'/products/sakhi' + hash} replace /> : null;
}

export function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/sakhi" element={<SakhiPage />} />
          <Route path="/products/finintel" element={<CrmPage />} />
          <Route path="/products/ca-crm" element={<Navigate replace to="/products/finintel" />} />
          <Route path="/innovation" element={<Navigate to="/innovation/technology" replace />} />
          <Route path="/innovation/technology" element={<TechnologyPage />} />
          <Route path="/innovation/labs" element={<Navigate to="/innovation/technology" replace />} />
          <Route path="/innovation/responsible-ai" element={<ResponsibleAIPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/story" element={<Navigate to="/about#story" replace />} />
          <Route path="/about/mission" element={<Navigate to="/about#mission" replace />} />
          <Route path="/about/people" element={<Navigate to="/about#team" replace />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/about/careers" element={<Navigate to="/careers" replace />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<ArticleDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/access" element={<AccessPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/legal/privacy" element={<LegalPage mode="privacy" />} />
          <Route path="/legal/terms" element={<LegalPage mode="terms" />} />
          <Route path="/legal/cookies" element={<Navigate to="/legal/privacy" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
