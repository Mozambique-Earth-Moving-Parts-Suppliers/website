import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { QuoteProvider } from './contexts/QuoteContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BrandsPage from './pages/BrandsPage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import QuotePage from './pages/QuotePage';
import BucketTeethCatalog from './pages/product-catalogs/BucketTeethCatalog';
import TrackGroupsCatalog from './pages/product-catalogs/TrackGroupsCatalog';
import HydraulicPumpsCatalog from './pages/product-catalogs/HydraulicPumpsCatalog';
import FinalDrivesCatalog from './pages/product-catalogs/FinalDrivesCatalog';
import SprocketsCatalog from './pages/product-catalogs/SprocketsCatalog';
import TiresCatalog from './pages/product-catalogs/TiresCatalog';
import TrackChainsCatalog from './pages/product-catalogs/TrackChainsCatalog';
import BucketsCatalog from './pages/product-catalogs/BucketsCatalog';
import BulldozerCatalog from './pages/product-catalogs/BulldozerCatalog';
import LoaderCatalog from './pages/product-catalogs/LoaderCatalog';
import './styles/theme.css';

const App = () => {
  return (
    <I18nextProvider i18n={i18n}>
      <QuoteProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/brands" element={<BrandsPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/bucket-teeth" element={<BucketTeethCatalog />} />
              <Route path="/products/track-groups" element={<TrackGroupsCatalog />} />
              <Route path="/products/hydraulic-pumps" element={<HydraulicPumpsCatalog />} />
              <Route path="/products/final-drives" element={<FinalDrivesCatalog />} />
              <Route path="/products/track-chains" element={<TrackChainsCatalog />} />
              <Route path="/products/sprockets" element={<SprocketsCatalog />} />
              <Route path="/products/buckets" element={<BucketsCatalog />} />
              <Route path="/products/tires" element={<TiresCatalog />} />
              <Route path="/products/bulldozer" element={<BulldozerCatalog />} />
              <Route path="/products/loader" element={<LoaderCatalog />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/quote" element={<QuotePage />} />
            </Routes>
          </Layout>
        </Router>
      </QuoteProvider>
    </I18nextProvider>
  );
};

export default App;
