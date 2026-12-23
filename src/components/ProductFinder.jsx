import { useState } from 'react';
import { Link } from 'react-router-dom';
import { productLines } from '../data/products.js';
import { useLanguage } from '../context/LanguageContext.jsx';

// Steps use stable ids for the recommendation logic; only the displayed
// label is translated, so switching language never changes what an
// in-progress answer means.
const steps = [
  {
    key: 'space',
    questionKey: 'finder_q1',
    options: [
      { id: 'home', labelKey: 'finder_q1_opt1' },
      { id: 'apartment', labelKey: 'finder_q1_opt2' },
      { id: 'office', labelKey: 'finder_q1_opt3' },
      { id: 'restaurant', labelKey: 'finder_q1_opt4' },
      { id: 'gym', labelKey: 'finder_q1_opt5' },
      { id: 'commercial', labelKey: 'finder_q1_opt6' },
    ],
  },
  {
    key: 'size',
    questionKey: 'finder_q2',
    options: [
      { id: 'xs', labelKey: 'finder_q2_opt1' },
      { id: 's', labelKey: 'finder_q2_opt2' },
      { id: 'm', labelKey: 'finder_q2_opt3' },
      { id: 'l', labelKey: 'finder_q2_opt4' },
      { id: 'xl', labelKey: 'finder_q2_opt5' },
    ],
  },
  {
    key: 'priority',
    questionKey: 'finder_q3',
    options: [
      { id: 'price', labelKey: 'finder_q3_opt1' },
      { id: 'running_cost', labelKey: 'finder_q3_opt2' },
      { id: 'quiet', labelKey: 'finder_q3_opt3' },
      { id: 'cold_heating', labelKey: 'finder_q3_opt4' },
    ],
  },
];

function recommend(answers) {
  const { space, size, priority } = answers;
  const isLarge = size === 'l' || size === 'xl';
  const isCommercialSpace = ['office', 'restaurant', 'gym', 'commercial'].includes(space);

  if (isCommercialSpace && isLarge) {
    return { commercial: true };
  }
  if (priority === 'cold_heating' || size === 'm' || (isCommercialSpace && !isLarge)) {
    return { line: productLines.find((l) => l.id === 'diamond-zr-hyper') };
  }
  if (priority === 'running_cost') {
    return { line: productLines.find((l) => l.id === 'diamond-zsx') };
  }
  if (priority === 'price') {
    return { line: productLines.find((l) => l.id === 'standard-zsp') };
  }
  return { line: productLines.find((l) => l.id === 'premium-zs') };
}

export default function ProductFinder() {
  const { t } = useLanguage();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const select = (key, id) => {
    const next = { ...answers, [key]: id };
    setAnswers(next);
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setDone(false);
  };

  if (done) {
    const result = recommend(answers);
    return (
      <div className="rounded-2xl border border-carbon-700 bg-carbon-900 p-8">
        <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('finder_result_label')}</p>
        {result.line ? (
          <>
            <h3 className="font-display text-2xl font-semibold text-white">{result.line.name}</h3>
            <p className="text-sm text-ash-300/70 mt-2 max-w-md">{result.line.tagline}</p>
            <Link
              to={`/products/${result.line.id}`}
              className="focus-ring inline-flex mt-6 items-center rounded-full bg-power-red px-6 py-3 text-sm font-semibold text-white hover:bg-power-redDeep transition-colors"
            >
              {t('finder_view_range')}
            </Link>
          </>
        ) : (
          <>
            <h3 className="font-display text-2xl font-semibold text-white">{t('finder_result_commercial_title')}</h3>
            <p className="text-sm text-ash-300/70 mt-2 max-w-md">{t('finder_result_commercial_text')}</p>
            <Link
              to="/products?category=commercial"
              className="focus-ring inline-flex mt-6 items-center rounded-full bg-power-red px-6 py-3 text-sm font-semibold text-white hover:bg-power-redDeep transition-colors"
            >
              {t('finder_view_commercial')}
            </Link>
          </>
        )}
        <p className="text-xs text-ash-300/50 mt-6 max-w-md">{t('finder_disclaimer')}</p>
        <button onClick={restart} className="focus-ring block mt-4 text-xs text-ash-300/60 hover:text-power-red">
          {t('finder_restart')}
        </button>
      </div>
    );
  }

  const current = steps[step];

  return (
    <div className="rounded-2xl border border-carbon-700 bg-carbon-900 p-8">
      <div className="flex items-center gap-2 mb-6">
        {steps.map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-power-red' : 'bg-carbon-700'}`} />
        ))}
      </div>
      <p className="text-xs uppercase tracking-wider text-ash-300/50 mb-2">
        {t('finder_step_prefix')} {step + 1} {t('finder_step_of')} {steps.length}
      </p>
      <h3 className="font-display text-2xl font-semibold text-white mb-6">{t(current.questionKey)}</h3>
      <div className="grid sm:grid-cols-2 gap-3">
        {current.options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => select(current.key, opt.id)}
            className="focus-ring text-left rounded-xl border border-carbon-600 px-5 py-4 text-sm text-ash-100 hover:border-power-red hover:bg-carbon-800 transition-colors"
          >
            {t(opt.labelKey)}
          </button>
        ))}
      </div>
    </div>
  );
}
