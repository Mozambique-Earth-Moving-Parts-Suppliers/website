import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Package, Wrench, Users, ShieldCheck } from 'lucide-react';

const HomePage = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Users,
      title: t('home.featured.brands'),
      description: t('home.featured.brandsDesc'),
      link: '/brands'
    },
    {
      icon: Package,
      title: t('home.featured.products'),
      description: t('home.featured.productsDesc'),
      link: '/products'
    },
    {
      icon: Wrench,
      title: t('home.featured.services'),
      description: t('home.featured.servicesDesc'),
      link: '/services'
    }
  ];

  const featuredProducts = [
    {
      title: 'Excavator Bucket Teeth',
      description: 'High-performance replacement teeth for heavy-duty excavation',
      price: '$129.99',
      image: '/images/products/bucket-teeth.jpg',
      icon: Package,
      link: '/products/bucket-teeth'
    },
    {
      title: 'Bulldozer Track Chain',
      description: 'Durable and reliable track chains for maximum equipment performance',
      price: '$1,499.50',
      image: '/images/products/track-chain.webp',
      icon: Wrench,
      link: '/products/track-chains'
    },
    {
      title: 'Loader Hydraulic Pump',
      description: 'Precision-engineered hydraulic pump for optimal loader efficiency',
      price: '$879.99',
      image: '/images/products/hydraulic-pump.webp',
      icon: Users,
      link: '/products/hydraulic-pumps'
    }
  ];

  return (
    <>
      <section className="relative py-32 md:py-48 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ 
            backgroundImage: 'url(/images/home/hero-01.png)', 
            backgroundSize: 'cover',
            opacity: 0.6
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-extrabold text-accent mb-6 leading-tight tracking-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-accent max-w-4xl mx-auto mb-10 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="flex justify-center space-x-6">
              <Link
                to="/products"
                className="bg-primary text-accent px-10 py-4 rounded-full font-bold text-lg hover:bg-primary/90 transition-colors duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                {t('home.cta.primaryButton')}
              </Link>
              <Link
                to="/contact"
                className="bg-white text-accent px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                {t('home.cta.secondaryButton')}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="min-h-screen bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Sections */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <Link 
                to={feature.link} 
                key={index} 
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 block"
              >
                <div className="flex items-center mb-4">
                  <feature.icon className="h-10 w-10 text-accent mr-4" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    {feature.title}
                  </h2>
                </div>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>

          {/* Featured Products Section */}
          <div className="bg-white rounded-xl shadow-lg p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-accent mb-4">
                {t('products.title')}
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                {t('products.subtitle')}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {featuredProducts.map((product, index) => (
                <div 
                  key={index} 
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-xl transition-shadow duration-300 group"
                >
                  <div className="relative mb-6 overflow-hidden rounded-lg">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {product.title}
                    </h3>
                    <span className="text-xl font-semibold text-primary">
                      {product.price}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <Link 
                      to={product.link} 
                      className="text-accent hover:text-primary transition-colors flex items-center"
                    >
                      <product.icon className="mr-2" />
                      View Details
                    </Link>
                    <Link
                      to="/quote"
                      className="bg-primary text-accent px-4 py-2 rounded-full hover:bg-primary/90 transition-colors"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discover Our Solutions Section */}
          <section className="bg-gray-50 py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-bold text-accent mb-6">
                    Discover Our Solutions
                  </h2>
                  <p className="text-xl text-gray-600 mb-8">
                    We provide high-quality replacement parts for heavy machinery, 
                    ensuring optimal performance and reliability for your equipment.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <ShieldCheck className="h-8 w-8 text-primary mr-4 flex-shrink-0" />
                      <span className="text-gray-700">
                        Comprehensive range of parts for excavators, bulldozers, and loaders
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Package className="h-8 w-8 text-primary mr-4 flex-shrink-0" />
                      <span className="text-gray-700">
                        High-quality components from trusted manufacturers
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Wrench className="h-8 w-8 text-primary mr-4 flex-shrink-0" />
                      <span className="text-gray-700">
                        Expert support and quick delivery
                      </span>
                    </div>
                  </div>
                  <div className="mt-10">
                    <Link
                      to="/products"
                      className="bg-primary text-accent px-6 py-3 rounded-full text-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Browse Our Catalog
                    </Link>
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src="/images/solutions/solutions-overview.webp" 
                    alt="Mozambique Earthmoving Parts Solutions" 
                    className="w-full rounded-xl shadow-lg object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="relative">
                  <img 
                    src="/images/services/equipment-maintenance.jpg" 
                    alt="Comprehensive Equipment Maintenance Services" 
                    className="w-full rounded-xl shadow-lg object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-4xl font-bold text-accent mb-6">
                    Our Comprehensive Services
                  </h2>
                  <p className="text-xl text-gray-600 mb-8">
                    We offer more than just parts. Our expert team provides end-to-end solutions 
                    to keep your heavy machinery running at peak performance.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Wrench className="h-8 w-8 text-primary mr-4 flex-shrink-0" />
                      <span className="text-gray-700">
                        On-site Equipment Repair and Maintenance
                      </span>
                    </div>
                    <div className="flex items-center">
                      <ShieldCheck className="h-8 w-8 text-primary mr-4 flex-shrink-0" />
                      <span className="text-gray-700">
                        Preventive Maintenance Inspections
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Package className="h-8 w-8 text-primary mr-4 flex-shrink-0" />
                      <span className="text-gray-700">
                        Custom Parts Sourcing and Consultation
                      </span>
                    </div>
                  </div>
                  <div className="mt-10">
                    <Link
                      to="/services"
                      className="bg-primary text-accent px-6 py-3 rounded-full text-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Explore Our Services
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <div className="bg-white rounded-xl shadow-lg p-12 text-center mt-16">
            <h2 className="text-3xl font-bold text-accent mb-8">
              {t('home.cta.title')}
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {t('home.cta.description')}
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/products"
                className="bg-primary text-accent px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg"
              >
                {t('home.cta.primaryButton')}
              </Link>
              <Link
                to="/contact"
                className="bg-accent text-white px-8 py-3 rounded-full font-semibold hover:bg-accent/90 transition-colors shadow-lg"
              >
                {t('home.cta.secondaryButton')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
