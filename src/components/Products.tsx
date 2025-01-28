import React from 'react';
import { useTranslation } from 'react-i18next';
import { Wrench, Truck, Cog } from 'lucide-react';

const productData = [
  {
    id: 1,
    title: 'products.excavator.title',
    description: 'products.excavator.description',
    image: '/images/products/excavator-parts.jpg',
    icon: Wrench
  },
  {
    id: 2,
    title: 'products.mining.title',
    description: 'products.mining.description',
    image: '/images/products/mining-equipment.jpg',
    icon: Cog
  },
  {
    id: 3,
    title: 'products.construction.title',
    description: 'products.construction.description',
    image: '/images/products/construction-machinery.jpg',
    icon: Truck
  }
];

const Products: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {t('products.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('products.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productData.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={t(product.title)} 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <product.icon className="w-8 h-8 text-primary mr-4" />
                  <h3 className="text-xl font-semibold text-gray-800">
                    {t(product.title)}
                  </h3>
                </div>
                <p className="text-gray-600">
                  {t(product.description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
