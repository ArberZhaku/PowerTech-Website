import { useState } from 'react';
import ProductCard from './ProductCard.jsx';
import CategoryTabs from './CategoryTabs.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import {
  productLines,
  heatPumps,
  commercialSystems,
  multiSplitOutdoor,
  floorStanding,
  categories,
} from '../data/products.js';

export default function ProductGrid({ defaultCategory = 'all' }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(defaultCategory);

  const showResidential = active === 'all' || active === 'residential';
  const showHeatpump = active === 'all' || active === 'heatpump';
  const showCommercial = active === 'all' || active === 'commercial';

  return (
    <div>
      <CategoryTabs categories={categories} active={active} onChange={setActive} />

      {showResidential && (
        <>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productLines.map((line) => (
              <ProductCard key={line.id} line={line} />
            ))}
          </div>

          <div className="mt-14">
            <h3 className="font-display text-xl font-semibold text-white mb-1">{t('multisplit_heading')}</h3>
            <p className="text-sm text-ash-300/60 mb-5">{t('multisplit_sub')}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {multiSplitOutdoor.map((u) => (
                <div key={u.id} className="rounded-xl border border-carbon-700 bg-carbon-900 overflow-hidden">
                  <div className="aspect-[4/3] flex items-center justify-center bg-carbon-800 p-4">
                    <img src={u.image} alt={`${u.name} — Mitsubishi Heavy Industries`} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium text-white">{u.name}</p>
                    <p className="text-xs text-ash-300/60 mt-1">{u.note}</p>
                    <p className="text-xs text-ash-100 mt-3 font-medium">{t('price_on_request')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <h3 className="font-display text-xl font-semibold text-white mb-1">{t('floorstanding_heading')}</h3>
            <p className="text-sm text-ash-300/60 mb-5">{t('floorstanding_sub')}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {floorStanding.map((u) => (
                <div key={u.id} className="rounded-xl border border-carbon-700 bg-carbon-900 overflow-hidden">
                  <div className="aspect-[4/3] flex items-center justify-center bg-carbon-800 p-4">
                    <img src={u.image} alt={`${u.name} — Mitsubishi Heavy Industries`} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium text-white">{u.name}</p>
                    <p className="text-xs text-ash-100 mt-3 font-medium">{t('price_on_request')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {showHeatpump && (
        <div className="mt-14">
          <h3 className="font-display text-xl font-semibold text-white mb-1">{t('heatpump_heading')}</h3>
          <p className="text-sm text-ash-300/60 mb-5">{t('heatpump_sub')}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {heatPumps.map((hp) => (
              <div key={hp.id} className="rounded-xl border border-carbon-700 bg-carbon-900 overflow-hidden">
                <div className="aspect-[4/3] flex items-center justify-center bg-carbon-800 p-4">
                  <img src={hp.image} alt={`${hp.name} — Mitsubishi Heavy Industries heat pump`} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="p-4">
                  <p className="text-sm font-medium text-white leading-snug">{hp.name}</p>
                  <p className="text-xs text-ash-300/60 mt-2">{t('capacity_label')}: {hp.capacity}</p>
                  <p className="text-xs text-ash-100 mt-3 font-medium">{t('price_on_request')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showCommercial && (
        <div className="mt-14">
          <h3 className="font-display text-xl font-semibold text-white mb-1">{t('commercial_heading')}</h3>
          <p className="text-sm text-ash-300/60 mb-5">{t('commercial_sub')}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {commercialSystems.map((c) => (
              <div key={c.id} className="rounded-xl border border-carbon-700 bg-carbon-900 p-5">
                <p className="text-sm font-medium text-white">{c.name}</p>
                <p className="text-xs text-ash-300/65 mt-2 leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
