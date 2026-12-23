import { useLanguage } from '../context/LanguageContext.jsx';

export default function WhyPowerTech() {
  const { t } = useLanguage();
  const reasons = [1, 2, 3, 4].map((n) => ({
    title: t(`why_${n}_title`),
    body: t(`why_${n}_body`),
  }));

  return (
    <section className="bg-carbon-900/60 border-y border-carbon-700">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-24">
        <div className="max-w-xl mb-14">
          <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('why_eyebrow')}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance">
            {t('why_heading')}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <div key={r.title}>
              <p className="font-display text-3xl font-semibold text-carbon-600">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="font-display text-base font-semibold text-white mt-3">{r.title}</h3>
              <p className="text-sm text-ash-300/65 mt-2 leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
