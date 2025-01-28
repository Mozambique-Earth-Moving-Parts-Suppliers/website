import React, { useState } from 'react';
import { useQuote } from '../../contexts/QuoteContext';
import { ShieldCheck } from 'lucide-react';

const SprocketsCatalog = () => {
  const { addToQuote } = useQuote();
  const [quantities, setQuantities] = useState<{[key: string]: number}>({});

  const sprocketProducts = [
    {
      id: 'SP001',
      title: 'Standard Bulldozer Drive Sprocket',
      description: 'Precision-engineered sprocket for standard bulldozer models',
      material: 'Hardened Steel',
      compatibility: ['Caterpillar D6', 'Komatsu D65', 'John Deere 850K'],
      price: '$799.99',
      image: 'https://via.placeholder.com/400x300.png?text=Drive+Sprocket'
    },
    {
      id: 'SP002',
      title: 'Heavy-Duty Mining Sprocket',
      description: 'Reinforced sprocket for extreme mining and quarry conditions',
      material: 'Tungsten Carbide Reinforced',
      compatibility: ['Liebherr PR 764', 'Komatsu D375', 'Caterpillar D11'],
      price: '$1,299.50',
      image: 'https://via.placeholder.com/400x300.png?text=Mining+Sprocket'
    }
  ];

  const handleQuantityChange = (productId: string, quantity: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(0, quantity)
    }));
  };

  const handleAddToQuote = (product: typeof sprocketProducts[0]) => {
    const quantity = quantities[product.id] || 1;
    addToQuote({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-accent mb-6">
            Bulldozer Sprockets
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            High-performance sprockets for maximum bulldozer drive system reliability
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {sprocketProducts.map((product) => (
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
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleQuantityChange(product.id, (quantities[product.id] || 1) - 1)}
                        className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full"
                      >
                        -
                      </button>
                      <span>{quantities[product.id] || 1}</span>
                      <button 
                        onClick={() => handleQuantityChange(product.id, (quantities[product.id] || 1) + 1)}
                        className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => handleAddToQuote(product)}
                      className="bg-accent text-white px-4 py-2 rounded-full hover:bg-accent/90 transition-colors"
                    >
                      Add to Quote
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SprocketsCatalog;
