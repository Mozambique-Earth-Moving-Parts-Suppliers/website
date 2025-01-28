import React from 'react';
import { useTranslation } from 'react-i18next';
import { Package, Wrench, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductsPage = () => {
  const { t } = useTranslation();

  const categories = [
    {
      title: 'products.categories.excavators.title',
      description: 'products.categories.excavators.description',
      items: [
        { name: 'Bucket Teeth', link: '/products/bucket-teeth' },
        { name: 'Track Groups', link: '/products/track-groups' },
        { name: 'Hydraulic Pumps', link: '/products/hydraulic-pumps' },
        { name: 'Final Drives', link: '/products/final-drives' }
      ],
      image: 'https://via.placeholder.com/400x300.png?text=Excavator+Parts'
    },
    {
      title: 'products.categories.bulldozers.title',
      description: 'products.categories.bulldozers.description',
      items: [
        { name: 'Track Chains', link: '/products/track-chains' },
        { name: 'Sprockets', link: '/products/sprockets' },
        { name: 'Blades', link: '/products/blades' },
        { name: 'Ripper Components', link: '/products/ripper-components' }
      ],
      image: 'https://via.placeholder.com/400x300.png?text=Bulldozer+Parts'
    },
    {
      title: 'products.categories.loaders.title',
      description: 'products.categories.loaders.description',
      items: [
        { name: 'Buckets', link: '/products/buckets' },
        { name: 'Tires', link: '/products/tires' },
        { name: 'Hydraulic Systems', link: '/products/hydraulic-systems' },
        { name: 'Quick Couplers', link: '/products/quick-couplers' }
      ],
      image: 'https://via.placeholder.com/400x300.png?text=Loader+Parts'
    }
  ];

  const features = [
    {
      title: 'products.features.quality.title',
      description: 'products.features.quality.description'
    },
    {
      title: 'products.features.availability.title',
      description: 'products.features.availability.description'
    },
    {
      title: 'products.features.warranty.title',
      description: 'products.features.warranty.description'
    }
  ];

  return (
    <>
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-primary mb-6">
              {t('products.title')}
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              {t('products.subtitle')}
            </p>
          </div>
        </div>
      </section>
      <div className="min-h-screen bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Product Categories */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {categories.map((category, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                <div className="relative mb-6 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={t(category.title)} 
                    className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-accent mb-4">
                    {t(category.title)}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {t(category.description)}
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center">
                        <Shield className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                        <Link 
                          to={item.link} 
                          className="hover:text-primary transition-colors"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Product Features */}
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <h2 className="text-3xl font-bold text-accent mb-8">
              {t('products.features.title')}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="space-y-4">
                  {index === 0 && <Package className="mx-auto h-12 w-12 text-accent" />}
                  {index === 1 && <Wrench className="mx-auto h-12 w-12 text-accent" />}
                  {index === 2 && <Shield className="mx-auto h-12 w-12 text-accent" />}
                  <h3 className="text-xl font-semibold text-gray-900">
                    {t(feature.title)}
                  </h3>
                  <p className="text-gray-600">
                    {t(feature.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductsPage;
