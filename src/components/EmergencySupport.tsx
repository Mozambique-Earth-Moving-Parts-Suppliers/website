import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  AlertTriangle, 
  Phone, 
  Clock, 
  MapPin, 
  Tool, 
  Send 
} from 'lucide-react';

interface EmergencySupportFormState {
  name: string;
  phone: string;
  location: string;
  equipmentModel: string;
  issueDescription: string;
}

const EmergencySupport: React.FC = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<EmergencySupportFormState>({
    name: '',
    phone: '',
    location: '',
    equipmentModel: '',
    issueDescription: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual emergency support submission logic
    console.log('Emergency Support Request:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <AlertTriangle className="mx-auto w-24 h-24 text-red-500 mb-6" />
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          {t('emergency.success_title')}
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          {t('emergency.success_message')}
        </p>
        <div className="flex justify-center space-x-4">
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-hover transition-colors"
          >
            {t('emergency.submit_another')}
          </button>
          <a 
            href="tel:+258000000000"
            className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors flex items-center"
          >
            <Phone className="mr-2 w-5 h-5" />
            {t('emergency.call_support')}
          </a>
        </div>
      </div>
    );
  }

  return (
    <section className="py-16 bg-red-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-xl rounded-xl overflow-hidden border-4 border-red-500">
          <div className="bg-red-500 text-white p-6 text-center">
            <AlertTriangle className="mx-auto w-16 h-16 mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              {t('emergency.title')}
            </h2>
            <p className="text-xl">
              {t('emergency.subtitle')}
            </p>
          </div>

          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('emergency.name_label')}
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
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder={t('emergency.name_placeholder')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('emergency.phone_label')}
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
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder={t('emergency.phone_placeholder')}
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('emergency.location_label')}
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
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder={t('emergency.location_placeholder')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="equipmentModel" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('emergency.equipment_model_label')}
                  </label>
                  <div className="relative">
                    <Tool className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      id="equipmentModel"
                      name="equipmentModel"
                      required
                      value={formData.equipmentModel}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder={t('emergency.equipment_model_placeholder')}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="issueDescription" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('emergency.issue_description_label')}
                </label>
                <textarea
                  id="issueDescription"
                  name="issueDescription"
                  rows={4}
                  required
                  value={formData.issueDescription}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder={t('emergency.issue_description_placeholder')}
                ></textarea>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-red-500 text-white px-8 py-3 rounded-lg hover:bg-red-600 transition-colors text-lg font-semibold flex items-center justify-center mx-auto"
                >
                  <Send className="mr-2 w-5 h-5" />
                  {t('emergency.submit_button')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySupport;
