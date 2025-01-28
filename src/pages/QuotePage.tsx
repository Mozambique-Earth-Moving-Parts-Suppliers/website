import { useTranslation } from 'react-i18next';
import QuoteRequest from '../components/QuoteRequest';

const QuotePage = () => {
  const { t } = useTranslation();

  return (
    <>
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-primary mb-6">
              {t('quote.page_title')}
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              {t('quote.subtitle')}
            </p>
          </div>
        </div>
      </section>
      <QuoteRequest />
    </>
  );
};

export default QuotePage;
