import { useLanguage } from '../context/LanguageContext.jsx';

function Tile({ label, value, tbc, accent }) {
  return (
    <div className="rounded-xl border border-carbon-700 bg-carbon-900 p-5">
      <p className="text-[11px] uppercase tracking-wider text-ash-300/50">{label}</p>
      <p className={`mt-2 font-display text-xl font-semibold ${accent ? 'text-power-red' : 'text-white'}`}>
        {value || tbc}
      </p>
    </div>
  );
}

export default function Specifications({ model }) {
  const { t } = useLanguage();
  const specs = model?.specs;

  if (!specs) {
    return (
      <div className="rounded-xl border border-dashed border-carbon-600 bg-carbon-900/50 p-8 text-center">
        <p className="text-ash-300/70 text-sm">{t('spec_tbc_full')}</p>
      </div>
    );
  }

  const tbc = t('spec_tbc');

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <Tile label={t('spec_cooling')} value={specs.cooling} tbc={tbc} accent />
      <Tile label={t('spec_heating')} value={specs.heating} tbc={tbc} />
      <Tile label={t('spec_energy_class')} value={specs.energyClass} tbc={tbc} />
      <Tile label={t('spec_eer_cop')} value={specs.eerCop} tbc={tbc} />
      <Tile label={t('spec_seer_scop')} value={specs.seerScop} tbc={tbc} />
      <Tile label={t('spec_refrigerant')} value={specs.refrigerant} tbc={tbc} />
      <Tile label={t('spec_cooling_consumption')} value={specs.coolingConsumption} tbc={tbc} />
      <Tile label={t('spec_heating_consumption')} value={specs.heatingConsumption} tbc={tbc} />
      <Tile label={t('spec_noise_cooling')} value={specs.noiseCooling} tbc={tbc} />
      <Tile label={t('spec_noise_heating')} value={specs.noiseHeating} tbc={tbc} />
      <Tile label={t('spec_dim_indoor')} value={specs.dimensionsIndoor} tbc={tbc} />
      <Tile label={t('spec_dim_outdoor')} value={specs.dimensionsOutdoor} tbc={tbc} />
    </div>
  );
}
