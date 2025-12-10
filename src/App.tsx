import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { ArticlePage } from './pages/ArticlePage';
import { ServicesPage } from './pages/ServicesPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { CareersPage } from './pages/CareersPage';
import { CIJPage } from './pages/CIJPage';
import { LaserPage } from './pages/LaserPage';
import { TTOPage } from './pages/TTOPage';
import { DODPage } from './pages/DODPage';
import { TIJPage } from './pages/TIJPage';
import { ConsumablesPage } from './pages/ConsumablesPage';
import { SupportPage } from './pages/SupportPage';
import { MaintenancePage } from './pages/MaintenancePage';
import { DocumentationPage } from './pages/DocumentationPage';
import { FormationPage } from './pages/FormationPage';
import { MerciPage } from './pages/MerciPage';
import ScrollToTop from './components/ScrollToTop';
import './index.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          {/* French routes (primary) */}
          <Route path="/" element={<Navigate to="/fr/" replace />} />
          <Route path="/fr/" element={<HomePage />} />
          <Route path="/fr/produits" element={<ProductsPage />} />
          <Route path="/fr/produits/:productId" element={<ProductsPage />} />
          <Route path="/fr/produits/cij" element={<CIJPage />} />
          <Route path="/fr/produits/laser" element={<LaserPage />} />
          <Route path="/fr/produits/tto" element={<TTOPage />} />
          <Route path="/fr/produits/dod" element={<DODPage />} />
          <Route path="/fr/produits/tij" element={<TIJPage />} />
          <Route path="/fr/produits/consommables" element={<ConsumablesPage />} />
          <Route path="/fr/a-propos" element={<AboutPage />} />
          <Route path="/fr/services" element={<ServicesPage />} />
          <Route path="/fr/certifications" element={<CertificationsPage />} />
          <Route path="/fr/carrieres" element={<CareersPage />} />
          <Route path="/fr/contact" element={<ContactPage />} />
          <Route path="/fr/merci" element={<MerciPage />} />
          <Route path="/fr/support" element={<SupportPage />} />
          <Route path="/fr/maintenance" element={<MaintenancePage />} />
          <Route path="/fr/documentation" element={<DocumentationPage />} />
          <Route path="/fr/formation" element={<FormationPage />} />
          <Route path="/fr/blog" element={<BlogPage />} />
          <Route path="/fr/blog/:articleId" element={<ArticlePage />} />

          {/* English routes */}
          <Route path="/en/" element={<HomePage />} />
          <Route path="/en/products" element={<ProductsPage />} />
          <Route path="/en/products/:productId" element={<ProductsPage />} />
          <Route path="/en/about" element={<AboutPage />} />
          <Route path="/en/contact" element={<ContactPage />} />
          <Route path="/en/thank-you" element={<MerciPage />} />
          <Route path="/en/blog" element={<BlogPage />} />
          <Route path="/en/blog/:articleId" element={<ArticlePage />} />

          {/* Arabic routes */}
          <Route path="/ar/" element={<HomePage />} />
          <Route path="/ar/products" element={<ProductsPage />} />
          <Route path="/ar/products/:productId" element={<ProductsPage />} />
          <Route path="/ar/about" element={<AboutPage />} />
          <Route path="/ar/contact" element={<ContactPage />} />
          <Route path="/ar/shukran" element={<MerciPage />} />
          <Route path="/ar/blog" element={<BlogPage />} />
          <Route path="/ar/blog/:articleId" element={<ArticlePage />} />

          {/* Redirect old routes */}
          <Route path="/home" element={<Navigate to="/fr/" replace />} />
          <Route path="/products" element={<Navigate to="/fr/produits" replace />} />
          <Route path="/about" element={<Navigate to="/fr/a-propos" replace />} />
          <Route path="/contact" element={<Navigate to="/fr/contact" replace />} />
          <Route path="/blog" element={<Navigate to="/fr/blog" replace />} />

          {/* 404 Page */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

// Simple 404 component
function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-brand-cyan-600 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
          Page Non Trouvée
        </h2>
        <p className="text-neutral-600 mb-8">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <a 
          href="/fr/"
          className="btn btn-primary"
        >
          Retour à l'Accueil
        </a>
      </div>
    </div>
  );
}

export default App;