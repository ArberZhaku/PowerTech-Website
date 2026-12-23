import { useLanguage } from '../context/LanguageContext.jsx';

function Section({ title, children }) {
  return (
    <div className="mt-8">
      <h2 className="font-display text-lg font-semibold text-white mb-3">{title}</h2>
      <div className="text-sm text-ash-300/75 leading-relaxed space-y-3">{children}</div>
    </div>
  );
}

export default function CookiePolicy() {
  const { t } = useLanguage();
  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 md:px-8">
      <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">Legal</p>
      <h1 className="font-display text-4xl font-semibold text-white">{t('legal_cookie_title')}</h1>
      <p className="text-xs text-ash-300/50 mt-3">{t('legal_last_updated')}: Information to be confirmed</p>

      <div className="mt-6 rounded-xl border border-power-red/30 bg-power-red/5 p-5 text-sm text-ash-200 leading-relaxed">
        This page is a plain-language template, not legal advice, and should be reviewed by a qualified lawyer
        before the site goes live.
      </div>

      <Section title="Current use of cookies">
        <p>
          As built, this website does not set any tracking, advertising or analytics cookies. The language you
          select is held only in the browser's page memory for that visit — it is not saved to a cookie and
          resets when you reload the page.
        </p>
      </Section>

      <Section title="If that changes">
        <p>
          If PowerTech later adds analytics, a chat widget, or any tool that sets cookies or similar storage,
          this page must be updated to name each cookie, its purpose and how long it lasts, and a consent
          banner must be shown before any non-essential cookie is set — not after.
        </p>
      </Section>

      <Section title="Browser controls">
        <p>
          You can control or delete cookies at any time through your browser settings. Because this site does
          not currently set any, there is nothing to clear that PowerTech placed.
        </p>
      </Section>
    </div>
  );
}
