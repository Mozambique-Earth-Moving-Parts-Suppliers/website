import { useTranslation } from 'react-i18next';
import { Settings, Wrench, Truck, Clock, CheckCircle, PhoneCall } from 'lucide-react';

const ServicesPage = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Wrench,
      title: 'services.solutions.title',
      description: 'services.solutions.description'
    },
    {
      icon: Settings,
      title: 'services.support.title',
      description: 'services.support.description'
    },
    {
      icon: Truck,
      title: 'services.delivery.title',
      description: 'services.delivery.description'
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'services.benefits.speed.title',
      description: 'services.benefits.speed.description'
    },
    {
      icon: CheckCircle,
      title: 'services.benefits.quality.title',
      description: 'services.benefits.quality.description'
    },
    {
      icon: PhoneCall,
      title: 'services.benefits.support.title',
      description: 'services.benefits.support.description'
    }
  ];

  return (
    <>
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-primary mb-6">
              {t('services.title')}
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>
        </div>
      </section>
      <div className="min-h-screen bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  <service.icon className="h-10 w-10 text-accent mr-4" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    {t(service.title)}
                  </h2>
                </div>
                <p className="text-gray-600">
                  {t(service.description)}
                </p>
              </div>
            ))}
          </div>

          {/* Benefits Section */}
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <h2 className="text-3xl font-bold text-accent mb-8">
              {t('services.benefitsTitle')}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="space-y-4">
                  <benefit.icon className="mx-auto h-12 w-12 text-accent" />
                  <h3 className="text-xl font-semibold text-gray-900">
                    {t(benefit.title)}
                  </h3>
                  <p className="text-gray-600">
                    {t(benefit.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-accent mb-6">
              {t('services.cta.title')}
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {t('services.cta.description')}
            </p>
            <button className="bg-primary text-accent px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg">
              {t('services.cta.button')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServicesPage;
