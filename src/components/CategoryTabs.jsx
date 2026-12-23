import { useLanguage } from '../context/LanguageContext.jsx';

export default function CategoryTabs({ categories, active, onChange }) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange('all')}
        className={`focus-ring rounded-full px-5 py-2 text-sm font-medium transition-colors ${
          active === 'all' ? 'bg-power-red text-white' : 'border border-carbon-600 text-ash-200 hover:border-ash-100'
        }`}
      >
        {t('tab_all')}
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          onClick={() => onChange(c.id)}
          className={`focus-ring rounded-full px-5 py-2 text-sm font-medium transition-colors ${
            active === c.id ? 'bg-power-red text-white' : 'border border-carbon-600 text-ash-200 hover:border-ash-100'
          }`}
        >
          {t(`cat_${c.id}`)}
        </button>
      ))}
    </div>
  );
}
