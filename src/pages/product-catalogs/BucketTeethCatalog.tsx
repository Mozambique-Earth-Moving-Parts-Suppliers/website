import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck } from 'lucide-react';

const BucketTeethCatalog = () => {
  const { t } = useTranslation();

  const bucketTeethProducts = [
    {
      id: 'BT001',
      title: 'Standard Excavator Bucket Tooth',
      description: 'Universal fit for most excavator models',
      material: 'Hardened Steel',
      compatibility: ['Komatsu', 'Caterpillar', 'Hitachi'],
      price: '$29.99',
      image: 'https://via.placeholder.com/400x300.png?text=Standard+Bucket+Tooth'
    },
    {
      id: 'BT002',
      title: 'Heavy-Duty Rock Bucket Tooth',
      description: 'Reinforced design for extreme conditions',
      material: 'Tungsten Carbide',
      compatibility: ['Volvo', 'John Deere', 'Liebherr'],
      price: '$49.99',
      image: 'https://via.placeholder.com/400x300.png?text=Heavy-Duty+Bucket+Tooth'
    },
    {
      id: 'BT003',
      title: 'Precision Welded Bucket Tooth',
      description: 'Advanced welding for superior strength',
      material: 'High-Carbon Steel',
      compatibility: ['Kobelco', 'Doosan', 'Case'],
      price: '$39.99',
      image: 'https://via.placeholder.com/400x300.png?text=Precision+Bucket+Tooth'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-accent mb-6">
            Bucket Teeth Catalog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            High-quality excavator bucket teeth for various equipment models and working conditions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {bucketTeethProducts.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-accent mb-4">
                  {product.title}
                </h2>
                <p className="text-gray-600 mb-4">
                  {product.description}
                </p>
                <div className="mb-4">
                  <span className="font-semibold text-gray-800">Material:</span>
                  <span className="ml-2 text-gray-600">{product.material}</span>
                </div>
                <div className="mb-4">
                  <span className="font-semibold text-gray-800">Compatible With:</span>
                  <ul className="flex flex-wrap gap-2 mt-2">
                    {product.compatibility.map((brand) => (
                      <li 
                        key={brand} 
                        className="bg-gray-100 px-2 py-1 rounded-full text-sm text-gray-700"
                      >
                        {brand}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-between items-center mt-6">
                  <span className="text-2xl font-bold text-primary">
                    {product.price}
                  </span>
                  <button 
                    className="bg-accent text-white px-4 py-2 rounded-full hover:bg-accent/90 transition-colors"
                  >
                    Add to Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BucketTeethCatalog;
