import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  FileText, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  CheckCircle 
} from 'lucide-react';

interface QuoteRequestFormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  equipmentType: string;
  details: string;
}

const QuoteRequest = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<QuoteRequestFormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
    location: '',
    equipmentType: '',
    details: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual submission logic
    console.log('Quote Request Submitted:', formData);
    setSubmitted(true);
  };

  const equipmentTypes = [
    'excavator', 
    'dumptruck', 
    'loader', 
    'grader', 
    'other'
  ];

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <CheckCircle className="mx-auto w-24 h-24 text-green-500 mb-6" />
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          {t('quote.success_title')}
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          {t('quote.success_message')}
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-hover transition-colors"
        >
          {t('quote.submit_another')}
        </button>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-xl rounded-xl overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-12">
              <FileText className="mx-auto w-16 h-16 text-primary mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                {t('quote.page_title')}
              </h2>
              <p className="text-xl text-gray-600">
                {t('quote.subtitle')}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('quote.name_label')}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder={t('quote.name_placeholder')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('quote.email_label')}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder={t('quote.email_placeholder')}
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('quote.phone_label')}
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder={t('quote.phone_placeholder')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('quote.company_label')}
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder={t('quote.company_placeholder')}
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('quote.location_label')}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      id="location"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder={t('quote.location_placeholder')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="equipmentType" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('quote.equipment_type_label')}
                  </label>
                  <select
                    id="equipmentType"
                    name="equipmentType"
                    required
                    value={formData.equipmentType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">{t('quote.equipment_type_placeholder')}</option>
                    {equipmentTypes.map(type => (
                      <option key={type} value={type}>
                        {t(`marketplace.categories.${type}`)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="details" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('quote.details_label')}
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  value={formData.details}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder={t('quote.details_placeholder')}
                ></textarea>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary-hover transition-colors text-lg font-semibold"
                >
                  {t('quote.submit_button')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteRequest;
