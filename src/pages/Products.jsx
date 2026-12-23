import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid.jsx';
import ProductComparison from '../components/ProductComparison.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Products() {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  const category = params.get('category') || 'all';

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 md:px-8">
      <div className="max-w-2xl mb-12">
        <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('products_page_eyebrow')}</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white text-balance">
          {t('products_page_heading')}
        </h1>
        <p className="text-ash-300/70 mt-4">{t('products_page_sub')}</p>
      </div>

      <ProductGrid defaultCategory={category} />

      <div id="compare" className="mt-24 scroll-mt-28">
        <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('compare_eyebrow')}</p>
        <h2 className="font-display text-3xl font-semibold text-white mb-8">{t('compare_title')}</h2>
        <ProductComparison />
      </div>
    </div>
  );
}
