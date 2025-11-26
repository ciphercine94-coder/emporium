import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CategoryListingPage from './pages/CategoryListingPage';
import NotFoundPage from './pages/NotFoundPage';
import VisualizerPage from './pages/VisualizerPage'; // New
import TileCalculatorPage from './pages/TileCalculatorPage'; // New
import ShopTheLookPage from './pages/ShopTheLookPage'; // New
import AboutUsPage from './pages/AboutUsPage'; // New
import ContactPage from './pages/ContactPage'; // New
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'; // New
import TermsOfServicePage from './pages/TermsOfServicePage'; // New

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:categoryId" element={<CategoryListingPage />} />
            <Route path="/product/:productId" element={<ProductPage />} />
            {/* New Feature Pages */}
            <Route path="/visualizer" element={<VisualizerPage />} />
            <Route path="/calculator" element={<TileCalculatorPage />} />
            <Route path="/shop-the-look" element={<ShopTheLookPage />} />
            {/* Dedicated Static Pages */}
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsOfServicePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;