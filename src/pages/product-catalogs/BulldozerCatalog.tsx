import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const BulldozerCatalog = () => {
  const bulldozerProducts = [
    {
      title: 'Track Chains',
      description: 'Durable track systems for bulldozers',
      link: '/products/track-chains'
    },
    {
      title: 'Sprockets',
      description: 'Precision-engineered drive sprockets',
      link: '/products/sprockets'
    },
    {
      title: 'Blades',
      description: 'High-performance bulldozer blades',
      link: '/products/blades'
    },
    {
      title: 'Ripper Components',
      description: 'Robust ripper attachments and parts',
      link: '/products/ripper-components'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-accent mb-6">
            Bulldozer Parts Catalog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive range of high-quality parts for bulldozers
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {bulldozerProducts.map((product, index) => (
            <Link 
              to={product.link}
              key={index} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="p-6 flex flex-col items-center text-center">
                <ShieldCheck className="h-16 w-16 text-accent mb-4 opacity-70" />
                <h2 className="text-2xl font-bold text-accent mb-4">
                  {product.title}
                </h2>
                <p className="text-gray-600 mb-4">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center text-primary hover:text-accent transition-colors">
                  View Catalog
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 ml-2" 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BulldozerCatalog;
