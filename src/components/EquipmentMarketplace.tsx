import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Search, 
  Filter, 
  Truck, 
  Wrench, 
  DollarSign, 
  Clock, 
  MapPin 
} from 'lucide-react';

type EquipmentCondition = 'new' | 'used' | 'rebuilt';
type EquipmentCategory = 'excavator' | 'dumptruck' | 'loader' | 'grader';

interface Equipment {
  id: number;
  name: string;
  category: EquipmentCategory;
  condition: EquipmentCondition;
  manufacturer: string;
  year: number;
  hours: number;
  price: number;
  location: string;
  images: string[];
}

const mockEquipment: Equipment[] = [
  {
    id: 1,
    name: 'Caterpillar 320D Excavator',
    category: 'excavator',
    condition: 'used',
    manufacturer: 'Caterpillar',
    year: 2018,
    hours: 4500,
    price: 85000,
    location: 'Maputo, Mozambique',
    images: ['/images/products/excavator-parts.jpg']
  },
  {
    id: 2,
    name: 'Komatsu HD785 Dump Truck',
    category: 'dumptruck',
    condition: 'rebuilt',
    manufacturer: 'Komatsu',
    year: 2016,
    hours: 6200,
    price: 120000,
    location: 'Beira, Mozambique',
    images: ['/images/products/construction-machinery.jpg']
  }
];

const EquipmentMarketplace: React.FC = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EquipmentCategory | ''>('');
  const [selectedCondition, setSelectedCondition] = useState<EquipmentCondition | ''>('');

  const filteredEquipment = mockEquipment.filter(equipment => 
    equipment.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory ? equipment.category === selectedCategory : true) &&
    (selectedCondition ? equipment.condition === selectedCondition : true)
  );

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {t('marketplace.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('marketplace.subtitle')}
          </p>
        </div>

        <div className="mb-8 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative flex-grow">
            <input 
              type="text" 
              placeholder={t('marketplace.search_placeholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>

          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as EquipmentCategory)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">{t('marketplace.all_categories')}</option>
            <option value="excavator">{t('marketplace.categories.excavator')}</option>
            <option value="dumptruck">{t('marketplace.categories.dumptruck')}</option>
            <option value="loader">{t('marketplace.categories.loader')}</option>
            <option value="grader">{t('marketplace.categories.grader')}</option>
          </select>

          <select 
            value={selectedCondition}
            onChange={(e) => setSelectedCondition(e.target.value as EquipmentCondition)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">{t('marketplace.all_conditions')}</option>
            <option value="new">{t('marketplace.conditions.new')}</option>
            <option value="used">{t('marketplace.conditions.used')}</option>
            <option value="rebuilt">{t('marketplace.conditions.rebuilt')}</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEquipment.map(equipment => (
            <div 
              key={equipment.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={equipment.images[0]} 
                  alt={equipment.name} 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm">
                  {t(`marketplace.conditions.${equipment.condition}`)}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {equipment.name}
                </h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex items-center">
                    <Truck className="w-5 h-5 mr-2 text-primary" />
                    <span>{equipment.manufacturer}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-primary" />
                    <span>{t('marketplace.hours')}: {equipment.hours}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-primary" />
                    <span>{equipment.location}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-primary" />
                    <span>{t('marketplace.price')}: ${equipment.price.toLocaleString()}</span>
                  </div>
                </div>
                <div className="mt-6 flex space-x-4">
                  <button className="flex-grow bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors">
                    {t('marketplace.view_details')}
                  </button>
                  <button className="flex-grow border border-primary text-primary px-4 py-2 rounded-lg hover:bg-primary-hover hover:text-white transition-colors">
                    {t('marketplace.contact_seller')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredEquipment.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-xl text-gray-600">
              {t('marketplace.no_results')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default EquipmentMarketplace;
