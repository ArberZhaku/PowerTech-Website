import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo-full-white.png';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const links = [
  { to: '/', key: 'nav_home' },
  { to: '/products', key: 'nav_products' },
  { to: '/projects', key: 'nav_projects' },
  { to: '/about', key: 'nav_about' },
  { to: '/contact', key: 'nav_contact' },
];

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2 bg-carbon-950/85 backdrop-blur-md border-b border-carbon-700' : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 focus-ring rounded-md">
          <img src={logo} alt="PowerTech" className={`transition-all duration-300 ${scrolled ? 'h-9' : 'h-12'} w-auto`} />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `focus-ring text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-power-redText' : 'text-ash-200 hover:text-white'
                }`
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <button
            className="focus-ring lg:hidden text-ash-100 h-9 w-9 flex items-center justify-center"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-current transition-transform ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-6 bg-current transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 bg-current transition-transform ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-5 pt-4 pb-6 flex flex-col gap-4 bg-carbon-950/95 border-t border-carbon-700">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `text-base font-medium ${isActive ? 'text-power-redText' : 'text-ash-200'}`}
            >
              {t(l.key)}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
