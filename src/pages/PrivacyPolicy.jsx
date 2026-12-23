import { useLanguage } from '../context/LanguageContext.jsx';

function Section({ title, children }) {
  return (
    <div className="mt-8">
      <h2 className="font-display text-lg font-semibold text-white mb-3">{title}</h2>
      <div className="text-sm text-ash-300/75 leading-relaxed space-y-3">{children}</div>
    </div>
  );
}

export default function PrivacyPolicy() {
  const { t } = useLanguage();
  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 md:px-8">
      <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">Legal</p>
      <h1 className="font-display text-4xl font-semibold text-white">{t('legal_privacy_title')}</h1>
      <p className="text-xs text-ash-300/50 mt-3">{t('legal_last_updated')}: Information to be confirmed</p>

      <div className="mt-6 rounded-xl border border-power-red/30 bg-power-red/5 p-5 text-sm text-ash-200 leading-relaxed">
        This page is a plain-language template, not legal advice. It should be reviewed by a qualified lawyer
        familiar with North Macedonian and, where relevant, EU data protection law before this site goes live,
        and updated with PowerTech's confirmed business and contact details.
      </div>

      <Section title="Who we are">
        <p>
          This website is operated by PowerTech, a heating, cooling and climate technology business in North
          Macedonia. Company registration number, registered address and data protection contact:
          information to be confirmed.
        </p>
      </Section>

      <Section title="What data this website collects">
        <p>
          As currently built, this website does not include a contact form, account system, or checkout —
          so it does not automatically collect personal data such as your name, email or phone number through
          the site itself. If PowerTech later adds a contact form, newsletter signup or online quote request,
          this policy needs to be updated to describe exactly what is collected and why before that feature goes
          live.
        </p>
        <p>
          Standard web server logs (such as IP address and browser type) may be recorded by the hosting
          provider for security and reliability purposes. PowerTech does not currently use this data for
          marketing.
        </p>
      </Section>

      <Section title="Analytics and third-party tools">
        <p>
          No analytics, advertising or social media tracking scripts are included in this build. If PowerTech
          adds analytics (for example, to understand which pages are popular), that tool and its data practices
          must be listed here, and a cookie consent mechanism must be added before it loads — see the Cookie
          Policy.
        </p>
      </Section>

      <Section title="How information is used and shared">
        <p>
          Any information a visitor chooses to send PowerTech directly (by phone, email or messaging app) is
          used only to respond to that enquiry and to provide a quote or service. PowerTech does not sell
          personal data. Specific retention periods and any data processors (such as an email provider) used
          to communicate with customers: information to be confirmed.
        </p>
      </Section>

      <Section title="Your rights">
        <p>
          Depending on applicable law, you may have the right to ask what personal data is held about you, to
          request a copy of it, to ask for corrections, or to request deletion. To make such a request, contact
          PowerTech using the details on the Contact page once they are confirmed.
        </p>
      </Section>

      <Section title="Changes to this policy">
        <p>PowerTech may update this policy as the website's features change. The date above reflects the latest revision.</p>
      </Section>
    </div>
  );
}
