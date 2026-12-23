import Projects from '../components/Projects.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function ProjectsPage() {
  const { t } = useLanguage();
  return (
    <div className="pt-32">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">{t('projects_eyebrow')}</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white text-balance">
          {t('projects_heading')}
        </h1>
        <p className="text-ash-300/70 mt-4">{t('projects_note')}</p>
      </div>
      <Projects />
    </div>
  );
}
