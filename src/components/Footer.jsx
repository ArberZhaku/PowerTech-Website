import { Link } from 'react-router-dom';
import logo from '../assets/logo-full-white.png';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-carbon-950 border-t border-carbon-700">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <img src={logo} alt="PowerTech" className="h-10 w-auto mb-5" />
          <p className="text-sm text-ash-300/70 leading-relaxed max-w-xs">{t('footer_description')}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4 font-display">{t('footer_nav_heading')}</h4>
          <ul className="space-y-2.5 text-sm text-ash-300/70">
            <li><Link to="/" className="hover:text-power-red transition-colors">{t('nav_home')}</Link></li>
            <li><Link to="/products" className="hover:text-power-red transition-colors">{t('nav_products')}</Link></li>
            <li><Link to="/projects" className="hover:text-power-red transition-colors">{t('nav_projects')}</Link></li>
            <li><Link to="/about" className="hover:text-power-red transition-colors">{t('nav_about')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4 font-display">{t('footer_products_heading')}</h4>
          <ul className="space-y-2.5 text-sm text-ash-300/70">
            <li><Link to="/products?category=residential" className="hover:text-power-red transition-colors">{t('cat_residential')}</Link></li>
            <li><Link to="/products?category=heatpump" className="hover:text-power-red transition-colors">{t('cat_heatpump')}</Link></li>
            <li><Link to="/products?category=commercial" className="hover:text-power-red transition-colors">{t('cat_commercial')}</Link></li>
            <li><Link to="/products#compare" className="hover:text-power-red transition-colors">{t('footer_compare')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4 font-display">{t('footer_contact_heading')}</h4>
          <ul className="space-y-2.5 text-sm text-ash-300/70">
            <li>{t('contact_phone')}: <span className="text-ash-200">{t('contact_tbc')}</span></li>
            <li>{t('contact_email')}: <span className="text-ash-200">{t('contact_tbc')}</span></li>
            <li>{t('contact_address')}: <span className="text-ash-200">{t('contact_address_tbc')}</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-carbon-700">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ash-300/50">
          <p>© {new Date().getFullYear()} PowerTech. {t('footer_rights')}</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="focus-ring hover:text-power-red transition-colors">{t('footer_privacy')}</Link>
            <Link to="/cookie-policy" className="focus-ring hover:text-power-red transition-colors">{t('footer_cookies')}</Link>
            <Link to="/terms-of-service" className="focus-ring hover:text-power-red transition-colors">{t('footer_terms')}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
