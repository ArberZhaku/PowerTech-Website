import Services from '../components/Services.jsx';
import WhyPowerTech from '../components/WhyPowerTech.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function ServicesPage() {
  const { t } = useLanguage();
  return (
    <div className="pt-32">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('services_eyebrow')}</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white text-balance">
          {t('services_heading')}
        </h1>
      </div>
      <Services />
      <WhyPowerTech />
    </div>
  );
}
