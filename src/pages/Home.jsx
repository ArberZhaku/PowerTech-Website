import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Services from '../components/Services.jsx';
import WhyPowerTech from '../components/WhyPowerTech.jsx';
import EnergySection from '../components/EnergySection.jsx';
import Projects from '../components/Projects.jsx';
import ProductFinder from '../components/ProductFinder.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('products_eyebrow')}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance">
              {t('products_heading')}
            </h2>
            <p className="text-ash-300/70 mt-4">{t('products_sub')}</p>
          </div>
          <Link to="/products" className="focus-ring text-sm font-medium text-power-redText hover:text-white transition-colors">
            {t('view_catalog')}
          </Link>
        </div>
        <ProductGrid />
      </section>

      <section className="bg-carbon-900/60 border-y border-carbon-700">
        <div className="max-w-4xl mx-auto px-5 md:px-8 py-24">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('finder_eyebrow')}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance">
              {t('finder_title')}
            </h2>
            <p className="text-ash-300/70 mt-4 max-w-lg">{t('finder_sub')}</p>
          </div>
          <ProductFinder />
        </div>
      </section>

      <Services />
      <WhyPowerTech />
      <EnergySection />
      <Projects />

      <section className="max-w-5xl mx-auto px-5 md:px-8 pb-24">
        <div className="rounded-3xl border border-carbon-700 bg-gradient-to-br from-carbon-900 to-carbon-950 p-10 sm:p-14 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance">
            {t('home_cta_heading')}
          </h2>
          <p className="text-ash-300/70 mt-4 max-w-md mx-auto">{t('home_cta_body')}</p>
          <Link
            to="/contact"
            className="focus-ring inline-flex mt-8 items-center rounded-full bg-power-red px-8 py-3.5 text-sm font-semibold text-white hover:bg-power-redDeep transition-colors shadow-glow"
          >
            {t('nav_contact')}
          </Link>
        </div>
      </section>
    </>
  );
}
