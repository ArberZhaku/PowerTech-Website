import { useState } from 'react';
import { productLines } from '../data/products.js';
import { useLanguage } from '../context/LanguageContext.jsx';

const fmt = (n) => (n ? new Intl.NumberFormat('mk-MK', { maximumFractionDigits: 0 }).format(n) + ' ден' : null);
const flagshipOf = (line) => line.models.find((m) => m.specs) || line.models[0];

export default function ProductComparison() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState([productLines[0].id, productLines[2].id]);

  const rows = [
    { label: t('spec_price'), get: (m) => fmt(m.priceSale ?? m.price) ?? t('price_on_request') },
    { label: t('spec_cooling'), get: (m) => m.specs?.cooling ?? t('spec_tbc') },
    { label: t('spec_heating'), get: (m) => m.specs?.heating ?? t('spec_tbc') },
    { label: t('spec_energy_class'), get: (m) => m.specs?.energyClass ?? t('spec_tbc') },
    { label: t('spec_seer_scop'), get: (m) => m.specs?.seerScop ?? t('spec_tbc') },
    { label: t('spec_noise_cooling'), get: (m) => m.specs?.noiseCooling ?? t('spec_tbc') },
    { label: t('spec_refrigerant'), get: (m) => m.specs?.refrigerant ?? t('spec_tbc') },
  ];

  const toggle = (id) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((p) => p !== id);
      if (prev.length >= 3) return [prev[1], prev[2], id];
      return [...prev, id];
    });
  };

  const chosen = productLines.filter((l) => selected.includes(l.id));

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {productLines.map((line) => {
          const on = selected.includes(line.id);
          return (
            <button
              key={line.id}
              onClick={() => toggle(line.id)}
              className={`focus-ring rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                on ? 'bg-power-red border-power-red text-white' : 'border-carbon-600 text-ash-200 hover:border-ash-100'
              }`}
            >
              {line.name}
            </button>
          );
        })}
      </div>

      {chosen.length === 0 ? (
        <p className="text-sm text-ash-300/60">{t('compare_select_prompt')}</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-carbon-700">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="bg-carbon-800">
                <th className="text-left p-4 text-ash-300/60 font-medium w-40">{t('compare_spec_header')}</th>
                {chosen.map((line) => (
                  <th key={line.id} className="text-left p-4 text-white font-display font-semibold">
                    {line.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.label} className={i % 2 === 0 ? 'bg-carbon-900' : 'bg-carbon-900/50'}>
                  <td className="p-4 text-ash-300/60">{row.label}</td>
                  {chosen.map((line) => (
                    <td key={line.id} className="p-4 text-ash-100">
                      {row.get(flagshipOf(line))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
