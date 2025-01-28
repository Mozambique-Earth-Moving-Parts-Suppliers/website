import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const ContactPage = () => {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: Phone,
      title: 'contact.info.phone',
      details: '+258 84 123 4567'
    },
    {
      icon: Mail,
      title: 'contact.info.email',
      details: 'info@meps.co.mz'
    },
    {
      icon: MapPin,
      title: 'contact.info.address',
      details: 'contact.info.addressDetails'
    },
    {
      icon: Clock,
      title: 'contact.info.hours',
      details: 'contact.info.hoursDetails'
    }
  ];

  return (
    <>
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-primary mb-6">
              {t('contact.title')}
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              {t('contact.subtitle')}
            </p>
          </div>
        </div>
      </section>
      <div className="min-h-screen bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-accent mb-6">
                {t('contact.form.title')}
              </h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    {t('contact.form.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                    {t('contact.form.subject')}
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-accent focus:ring focus:ring-accent/50"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-accent px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg"
                >
                  {t('contact.form.submit')}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div 
                    key={index} 
                    className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                  >
                    <info.icon className="h-8 w-8 text-accent flex-shrink-0" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {t(info.title)}
                      </h3>
                      <p className="text-gray-600">
                        {t(info.details)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Map Section */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-accent mb-6">
                  {t('contact.map.title')}
                </h2>
                <div className="h-64 bg-gray-200 rounded-lg">
                  {/* Add your map component here */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
