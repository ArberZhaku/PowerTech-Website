import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import ProductViewer from '../components/ProductViewer.jsx';
import Specifications from '../components/Specifications.jsx';
import { findLineById } from '../data/products.js';
import { useLanguage } from '../context/LanguageContext.jsx';

const fmt = (n) => (n ? new Intl.NumberFormat('mk-MK', { maximumFractionDigits: 0 }).format(n) + ' ден' : 'On request');

export default function ProductDetail() {
  const { t } = useLanguage();
  const { id } = useParams();
  const line = findLineById(id);
  const [selectedSize, setSelectedSize] = useState(
    line?.models.find((m) => m.specs)?.size || line?.models[0]?.size
  );

  if (!line) return <Navigate to="/products" replace />;

  const model = line.models.find((m) => m.size === selectedSize) || line.models[0];
  const displayImage = model.image || line.image;

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 md:px-8">
      <nav className="text-xs text-ash-300/50 mb-8">
        <Link to="/products" className="hover:text-power-red">{t('pd_breadcrumb_products')}</Link>
        <span className="mx-2">/</span>
        <span className="text-ash-300/80">{line.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-14 items-start">
        <div className="lg:sticky lg:top-28">
          <ProductViewer image={displayImage} name={line.name} />
        </div>

        <div>
          {line.badge && (
            <span className="inline-block rounded-full bg-power-red/15 text-power-redText text-xs font-semibold px-3 py-1 mb-4">
              {line.badge}
            </span>
          )}
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">{line.name}</h1>
          <p className="text-ash-300/70 mt-3 leading-relaxed">{line.description}</p>

          <div className="mt-7">
            <p className="text-xs uppercase tracking-wider text-ash-300/50 mb-2.5">{t('pd_size_label')}</p>
            <div className="flex flex-wrap gap-2">
              {line.models.map((m) => (
                <button
                  key={m.size}
                  onClick={() => setSelectedSize(m.size)}
                  disabled={!m.price}
                  className={`focus-ring rounded-full px-4 py-2 text-sm font-medium border transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                    model.size === m.size
                      ? 'bg-power-red border-power-red text-white'
                      : 'border-carbon-600 text-ash-200 hover:border-ash-100'
                  }`}
                >
                  {m.size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-carbon-700 bg-carbon-900 p-6 flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-ash-300/50">{t('pd_price_label')}</p>
              {model.price ? (
                <div className="flex items-baseline gap-3 mt-1">
                  <p className="font-display text-2xl font-semibold text-white">{fmt(model.priceSale ?? model.price)}</p>
                  {model.priceSale && (
                    <p className="text-sm text-ash-300/50 line-through">{fmt(model.price)}</p>
                  )}
                </div>
              ) : (
                <p className="font-display text-2xl font-semibold text-white mt-1">
                  {model.note || t('spec_tbc')}
                </p>
              )}
              <p className="text-[11px] text-ash-300/45 mt-1">{t('pd_model_label')}: {model.model || t('spec_tbc')}</p>
            </div>
          </div>
          <p className="text-[11px] text-ash-300/45 mt-3">{t('pd_pricing_note')}</p>
        </div>
      </div>

      <div className="mt-20">
        <h2 className="font-display text-2xl font-semibold text-white mb-6">{t('pd_specs_heading')}</h2>
        <Specifications model={model} />
        <p className="text-xs text-ash-300/45 mt-4">{t('pd_specs_disclaimer')}</p>
      </div>
    </div>
  );
}
