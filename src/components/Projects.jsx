import { useLanguage } from '../context/LanguageContext.jsx';

const projects = [
  {
    name: 'Placeholder Project — Family Residence',
    location: 'Skopje, North Macedonia',
    system: 'Diamond SRK-ZSX multi-room installation',
    area: '140 m²',
    description: 'Placeholder entry. Replace with a real completed PowerTech installation and photography.',
  },
  {
    name: 'Placeholder Project — Office Fit-Out',
    location: 'Tetovo, North Macedonia',
    system: 'Ducted commercial system',
    area: '320 m²',
    description: 'Placeholder entry. Replace with a real completed PowerTech installation and photography.',
  },
  {
    name: 'Placeholder Project — Restaurant',
    location: 'Ohrid, North Macedonia',
    system: 'Ceiling cassette units',
    area: '210 m²',
    description: 'Placeholder entry. Replace with a real completed PowerTech installation and photography.',
  },
];

export default function Projects() {
  const { t } = useLanguage();
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 py-24">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('projects_eyebrow')}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance">
            {t('projects_heading')}
          </h2>
        </div>
        <p className="text-xs text-ash-300/50 max-w-xs">{t('projects_note')}</p>
      </div>

      <div className="divide-y divide-carbon-700 border-y border-carbon-700">
        {projects.map((p, i) => (
          <div key={p.name} className="py-8 grid md:grid-cols-[auto_1fr_auto] gap-6 items-start">
            <span className="font-display text-3xl font-semibold text-carbon-600">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
              <p className="text-sm text-ash-300/65 mt-2 max-w-lg leading-relaxed">{p.description}</p>
            </div>
            <div className="text-sm text-ash-300/70 md:text-right space-y-1 shrink-0">
              <p>{p.location}</p>
              <p>{p.system}</p>
              <p>{p.area}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
