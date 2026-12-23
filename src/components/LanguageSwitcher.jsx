import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { languages } from '../data/translations';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const current = languages.find((l) => l.code === lang);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="focus-ring flex items-center gap-1.5 text-sm text-ash-200 hover:text-white transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{current.flag}</span>
        <span className="hidden sm:inline">{current.code.toUpperCase()}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <ul
            role="listbox"
            className="absolute right-0 mt-2 w-36 rounded-xl border border-carbon-600 bg-carbon-800 py-1 shadow-xl z-40"
          >
            {languages.map((l) => (
              <li key={l.code}>
                <button
                  onClick={() => {
                    setLang(l.code);
                    setOpen(false);
                  }}
                  className="focus-ring w-full flex items-center gap-2 px-3 py-2 text-sm text-left text-ash-200 hover:bg-carbon-700 hover:text-white transition-colors"
                >
                  <span>{l.flag}</span>
                  <span>{l.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
