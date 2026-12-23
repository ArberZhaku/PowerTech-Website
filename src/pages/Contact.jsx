import { useLanguage } from '../context/LanguageContext.jsx';

export default function Contact() {
  const { t } = useLanguage();

  const rows = [
    { label: t('contact_phone'), value: t('contact_tbc') },
    { label: t('contact_whatsapp'), value: t('contact_tbc') },
    { label: t('contact_email'), value: t('contact_tbc') },
    { label: t('contact_address'), value: t('contact_address_tbc') },
    { label: t('contact_hours'), value: t('contact_tbc') },
  ];

  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 md:px-8">
      <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('contact_eyebrow')}</p>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white text-balance">
        {t('contact_heading')}
      </h1>
      <p className="text-ash-300/70 mt-4 max-w-md">{t('contact_sub')}</p>

      <dl className="mt-10 rounded-2xl border border-carbon-700 bg-carbon-900 divide-y divide-carbon-700">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-6 px-6 py-5">
            <dt className="text-sm text-ash-300/60">{row.label}</dt>
            <dd className="text-sm font-medium text-ash-100 text-right">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
