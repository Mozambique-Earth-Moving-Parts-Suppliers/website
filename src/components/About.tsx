import React from 'react';
import { useTranslation } from 'react-i18next';
import { Target, Users, Award } from 'lucide-react';

const About: React.FC = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Target,
      title: 'about.mission.title',
      description: 'about.mission.description'
    },
    {
      icon: Users,
      title: 'about.team.title',
      description: 'about.team.description'
    },
    {
      icon: Award,
      title: 'about.quality.title',
      description: 'about.quality.description'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {t('about.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="/images/team/team-meeting.jpg" 
              alt="MEPS Team" 
              className="rounded-xl shadow-lg object-cover w-full h-96"
            />
          </div>
          <div>
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="bg-primary/10 p-4 rounded-xl">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {t(feature.title)}
                    </h3>
                    <p className="text-gray-600">
                      {t(feature.description)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div 
            className="bg-cover bg-center rounded-xl overflow-hidden relative"
            style={{
              backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(/images/team/workshop.jpg)',
              height: '500px'
            }}
          >
            <div className="absolute inset-0 flex flex-col justify-center items-center text-white px-4">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                {t('about.workshop.title')}
              </h3>
              <p className="text-lg max-w-2xl mb-8 text-gray-200">
                {t('about.workshop.description')}
              </p>
              <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-hover transition-colors">
                {t('about.workshop.button')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
