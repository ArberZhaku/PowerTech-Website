import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';

const fmt = (n) =>
  new Intl.NumberFormat('mk-MK', { maximumFractionDigits: 0 }).format(n) + ' ден';

export default function ProductCard({ line }) {
  const { t } = useLanguage();
  const flagship = line.models.find((m) => m.specs) || line.models.find((m) => m.price) || line.models[0];

  return (
    <Link
      to={`/products/${line.id}`}
      className="focus-ring group relative flex flex-col rounded-2xl border border-carbon-700 bg-carbon-900 overflow-hidden hover:border-power-red/60 transition-colors"
    >
      <div className="relative aspect-[4/3] flex items-center justify-center bg-gradient-to-b from-carbon-800 to-carbon-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
        <img
          src={line.image}
          alt={`${line.name} Mitsubishi Heavy Industries inverter unit`}
          className="relative w-[62%] group-hover:scale-[1.06] transition-transform duration-500 drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
        />
        {line.badge && (
          <span className="absolute top-4 left-4 rounded-full bg-power-red px-3 py-1 text-[11px] font-semibold text-white">
            {line.badge}
          </span>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display text-lg font-semibold text-white">{line.name}</h3>
        <p className="text-sm text-ash-300/70 mt-1.5 leading-relaxed flex-1">{line.tagline}</p>

        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ash-300/50">{t('card_energy_class')}</p>
            <p className="text-sm font-medium text-ash-100 mt-0.5">{line.energyClass}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wider text-ash-300/50">{t('card_from')}</p>
            <p className="text-sm font-semibold text-white mt-0.5">
              {flagship?.price ? fmt(flagship.price) : t('price_on_request')}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
