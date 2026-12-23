import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => entry.isIntersecting && setInView(true), { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Bar({ label, sub, percent, color, inView, delay = 0 }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-sm font-medium text-ash-100">{label}</span>
        <span className="text-xs text-ash-300/60">{sub}</span>
      </div>
      <div className="h-3 rounded-full bg-carbon-800 overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-[width] duration-1000 ease-out`}
          style={{ width: inView ? `${percent}%` : '0%', transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

export default function EnergySection() {
  const { t } = useLanguage();
  const [ref, inView] = useInView();

  return (
    <section ref={ref} className="max-w-7xl mx-auto px-5 md:px-8 py-24">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('energy_eyebrow')}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance">
            {t('energy_heading')}
          </h2>
          <p className="text-ash-300/70 mt-5 leading-relaxed max-w-md">{t('energy_body')}</p>
          <div className="mt-8 grid grid-cols-2 gap-5 max-w-sm">
            <div>
              <p className="font-display text-2xl font-semibold text-power-red">{t('energy_stat1_value')}</p>
              <p className="text-xs text-ash-300/60 mt-1">{t('energy_stat1_label')}</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-ash-100">{t('energy_stat2_value')}</p>
              <p className="text-xs text-ash-300/60 mt-1">{t('energy_stat2_label')}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-carbon-700 bg-carbon-900 p-8 space-y-7">
          <Bar label={t('energy_bar1_label')} sub={t('energy_bar1_sub')} percent={100} color="bg-carbon-500" inView={inView} />
          <Bar label={t('energy_bar2_label')} sub={t('energy_bar2_sub')} percent={68} color="bg-carbon-500" inView={inView} delay={150} />
          <Bar label={t('energy_bar3_label')} sub={t('energy_bar3_sub')} percent={45} color="bg-power-red" inView={inView} delay={300} />
          <p className="text-[11px] text-ash-300/45 pt-2">{t('energy_disclaimer')}</p>
        </div>
      </div>
    </section>
  );
}
