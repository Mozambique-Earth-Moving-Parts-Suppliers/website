import React from 'react';
import { ShieldCheck } from 'lucide-react';

const BucketsCatalog = () => {
  const bucketProducts = [
    {
      id: 'LB001',
      title: 'Standard Loader Bucket',
      description: 'Versatile bucket for general-purpose loading and material handling',
      material: 'High-Strength Steel',
      compatibility: ['Caterpillar 950', 'John Deere 624K', 'Komatsu WA380'],
      price: '$2,199.99',
      image: 'https://via.placeholder.com/400x300.png?text=Standard+Loader+Bucket'
    },
    {
      id: 'LB002',
      title: 'Heavy-Duty Rock Bucket',
      description: 'Reinforced bucket for extreme loading conditions and rocky terrain',
      material: 'Abrasion-Resistant Steel',
      compatibility: ['Volvo L250H', 'Liebherr L586', 'Komatsu WA600'],
      price: '$3,499.50',
      image: 'https://via.placeholder.com/400x300.png?text=Heavy-Duty+Loader+Bucket'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-accent mb-6">
            Loader Buckets
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            High-performance loader buckets for maximum efficiency and durability
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {bucketProducts.map((product) => (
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
                  <span className="font-semibold text-gray-800">Compatible Models:</span>
                  <ul className="flex flex-wrap gap-2 mt-2">
                    {product.compatibility.map((model) => (
                      <li 
                        key={model} 
                        className="bg-gray-100 px-2 py-1 rounded-full text-sm text-gray-700"
                      >
                        {model}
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

export default BucketsCatalog;
