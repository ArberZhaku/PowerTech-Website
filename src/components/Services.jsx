import { useLanguage } from '../context/LanguageContext.jsx';

export default function Services() {
  const { t } = useLanguage();
  const services = [1, 2, 3, 4, 5, 6].map((n) => ({
    title: t(`service_${n}_title`),
    body: t(`service_${n}_body`),
  }));

  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 py-24">
      <div className="max-w-xl mb-14">
        <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('services_eyebrow')}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance">
          {t('services_heading')}
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-carbon-700 rounded-2xl overflow-hidden border border-carbon-700">
        {services.map((s) => (
          <div key={s.title} className="bg-carbon-950 p-7 hover:bg-carbon-900 transition-colors">
            <h3 className="font-display text-lg font-semibold text-white">{s.title}</h3>
            <p className="text-sm text-ash-300/65 mt-3 leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
