import { useLanguage } from '../context/LanguageContext.jsx';

export default function About() {
  const { t } = useLanguage();
  const cards = [1, 2, 3].map((n) => ({
    title: t(`about_card${n}_title`),
    body: t(`about_card${n}_body`),
  }));

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('about_eyebrow')}</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white text-balance">
          {t('about_heading')}
        </h1>

        <div className="mt-10 space-y-6 text-ash-300/80 leading-relaxed">
          <p>{t('about_p1')}</p>
          <p>{t('about_p2')}</p>
          <p>
            <em className="text-ash-300/50 not-italic">{t('about_placeholder_note')}</em>
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div key={c.title} className="rounded-xl border border-carbon-700 bg-carbon-900 p-6">
              <h3 className="font-display text-base font-semibold text-white">{c.title}</h3>
              <p className="text-sm text-ash-300/65 mt-2 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
