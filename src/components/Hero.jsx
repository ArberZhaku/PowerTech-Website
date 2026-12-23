import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import heroRoom from '../assets/hero/hero-room.jpg';
import logoFull from '../assets/logo-full.png';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Soft navy-to-white fade behind the fixed transparent navbar, so the
          navbar's light text stays legible at the top of the page while the
          rest of the Hero uses the light brand palette below it. */}
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-hero-navy to-white pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-40 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <img
            src={logoFull}
            alt="PowerTech"
            className="h-11 w-auto mb-8"
          />

          <span className="inline-flex items-center gap-2 rounded-full border border-hero-muted/20 bg-hero-soft px-4 py-1.5 text-xs font-medium tracking-wide text-hero-muted mb-7">
            <span className="h-1.5 w-1.5 rounded-full bg-hero-blue" />
            {t('hero_kicker')}
          </span>

          <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.05] text-balance text-hero-navy">
            {t('hero_title_1')}
            <br />
            <span className="text-hero-red">{t('hero_title_2')}</span>
          </h1>

          <p className="mt-7 text-lg text-hero-muted max-w-lg leading-relaxed">{t('hero_body')}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/products"
              className="focus-ring inline-flex items-center rounded-full bg-hero-red px-7 py-3.5 text-sm font-semibold text-white hover:bg-hero-redHover transition-colors"
            >
              {t('cta_explore')}
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
            {[
              [t('hero_stat_a_value'), t('hero_stat_a_label')],
              [t('hero_stat_r32_value'), t('hero_stat_r32_label')],
              [t('hero_stat_mk_value'), t('hero_stat_mk_label')],
            ].map(([big, small]) => (
              <div key={big} className="border-l-2 border-hero-blue/30 pl-3.5">
                <p className="font-display text-2xl font-semibold text-hero-navy">{big}</p>
                <p className="text-xs text-hero-muted mt-1 leading-snug">{small}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(15,23,42,0.35)] aspect-[4/5] lg:aspect-[3/4]">
            <img
              src={heroRoom}
              alt="PowerTech Mitsubishi Heavy Industries wall-mounted inverter air conditioner installed in a modern living room"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-xl bg-white border border-hero-muted/15 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.25)] px-5 py-4">
            <span className="h-2 w-2 rounded-full bg-hero-blue shrink-0" />
            <div>
              <p className="text-sm font-semibold text-hero-navy leading-none">{t('hero_stat_a_value')}</p>
              <p className="text-[11px] text-hero-muted mt-1 leading-snug">{t('hero_stat_a_label')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col items-center gap-2 pb-10 text-hero-muted">
        <span className="text-[10px] uppercase tracking-[0.2em]">{t('hero_scroll')}</span>
        <div className="h-9 w-5 rounded-full border border-hero-muted/30 flex justify-center pt-1.5">
          <span className="h-1.5 w-1 rounded-full bg-hero-blue animate-bounce" />
        </div>
      </div>
    </section>
  );
}
