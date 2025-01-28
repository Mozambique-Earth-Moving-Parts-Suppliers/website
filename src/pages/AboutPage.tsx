import { useTranslation } from 'react-i18next';
import { Users, Target, History, Award } from 'lucide-react';

const AboutPage = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Target,
      title: 'about.values.quality.title',
      description: 'about.values.quality.description'
    },
    {
      icon: Users,
      title: 'about.values.customer.title',
      description: 'about.values.customer.description'
    },
    {
      icon: History,
      title: 'about.values.reliability.title',
      description: 'about.values.reliability.description'
    },
    {
      icon: Award,
      title: 'about.values.excellence.title',
      description: 'about.values.excellence.description'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-primary mb-6">
              {t('about.title')}
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-accent mb-6">
                {t('about.story.title')}
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  {t('about.story.part1')}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {t('about.story.part2')}
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src="/images/about-story.jpg"
                  alt="Our Story"
                  className="object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-background-alt py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-accent mb-6">
              {t('about.values.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('about.values.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-accent mb-4">
                    {t(value.title)}
                  </h3>
                  <p className="text-gray-600">
                    {t(value.description)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-accent mb-6">
              {t('about.team.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('about.team.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((member) => (
              <div key={member} className="text-center">
                <div className="aspect-w-1 aspect-h-1 mb-6">
                  <img
                    src={`/images/team-member-${member}.jpg`}
                    alt={t(`about.team.member${member}.name`)}
                    className="object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-semibold text-accent mb-2">
                  {t(`about.team.member${member}.name`)}
                </h3>
                <p className="text-primary font-medium mb-4">
                  {t(`about.team.member${member}.position`)}
                </p>
                <p className="text-gray-600">
                  {t(`about.team.member${member}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
