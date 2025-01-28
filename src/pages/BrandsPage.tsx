import React from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';

const BrandsPage = () => {
  const { t } = useTranslation();

  const brands = [
    {
      name: 'Costex Tractor Parts',
      logo: '/brands/costex.png',
      link: 'https://www.costex.com/'
    },
    {
      name: 'Black Cat Wear Parts',
      logo: '/brands/blackcat.png',
      link: 'https://www.blackcatwearparts.com/'
    },
    {
      name: 'ITR',
      logo: '/brands/itr.png',
      link: '#'
    },
    {
      name: 'Baldwin Filters',
      logo: '/brands/baldwin.png',
      link: '#'
    },
    {
      name: 'Berco',
      logo: '/brands/berco.png',
      link: '#'
    },
    {
      name: 'Titan',
      logo: '/brands/titan.png',
      link: '#'
    }
  ];

  return (
    <>
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-primary mb-6">
              {t('brands.title')}
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              {t('brands.subtitle')}
            </p>
          </div>
        </div>
      </section>
      <div className="min-h-screen bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Brands Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {brands.map((brand) => (
              <div 
                key={brand.name} 
                className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center justify-center hover:shadow-xl transition-shadow duration-300"
              >
                <img 
                  src={brand.logo} 
                  alt={`${brand.name} logo`} 
                  className="h-24 w-auto mb-4 object-contain"
                />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{brand.name}</h3>
                <a 
                  href={brand.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-accent hover:text-primary flex items-center"
                >
                  Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>

          {/* Partnership Section */}
          <div className="mt-24 text-center">
            <h2 className="text-3xl font-bold text-accent mb-6">
              {t('brands.partnership.title')}
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {t('brands.partnership.description')}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default BrandsPage;
