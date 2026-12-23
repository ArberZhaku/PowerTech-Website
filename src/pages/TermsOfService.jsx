import { useLanguage } from '../context/LanguageContext.jsx';

function Section({ title, children }) {
  return (
    <div className="mt-8">
      <h2 className="font-display text-lg font-semibold text-white mb-3">{title}</h2>
      <div className="text-sm text-ash-300/75 leading-relaxed space-y-3">{children}</div>
    </div>
  );
}

export default function TermsOfService() {
  const { t } = useLanguage();
  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 md:px-8">
      <p className="text-xs uppercase tracking-wider text-power-redText font-semibold mb-3">Legal</p>
      <h1 className="font-display text-4xl font-semibold text-white">{t('legal_terms_title')}</h1>
      <p className="text-xs text-ash-300/50 mt-3">{t('legal_last_updated')}: Information to be confirmed</p>

      <div className="mt-6 rounded-xl border border-power-red/30 bg-power-red/5 p-5 text-sm text-ash-200 leading-relaxed">
        This page is a plain-language template, not legal advice. It should be reviewed by a qualified lawyer
        and filled in with PowerTech's confirmed business details before publishing.
      </div>

      <Section title="About these terms">
        <p>
          These terms cover use of this website. They do not, by themselves, form an installation or purchase
          contract — that is agreed separately once PowerTech provides a quote and the customer accepts it.
        </p>
      </Section>

      <Section title="Website content and pricing">
        <p>
          Equipment prices shown are indicative prices for the unit itself, in Macedonian denars, sourced from
          the manufacturer's regional distributor listing at the time of publishing and subject to change.
          Installation, materials and delivery are quoted separately after a site visit — there are no hidden
          fees added at a later stage without the customer's agreement. Specifications marked "Information to
          be confirmed" have not yet been verified and should not be relied on until confirmed by PowerTech.
        </p>
      </Section>

      <Section title="Quotes, deposits and cancellation">
        <p>
          Any deposit requirements, cancellation notice period, and refund conditions for a confirmed
          installation booking: information to be confirmed by PowerTech. Once provided, this section will
          state exactly when a deposit is required, under what circumstances it is refundable, and how a
          customer can cancel or reschedule.
        </p>
      </Section>

      <Section title="Warranty">
        <p>
          Equipment carries the manufacturer's warranty; PowerTech's own workmanship warranty terms, if any:
          information to be confirmed.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          To the extent permitted by North Macedonian law, PowerTech is not liable for indirect or consequential
          losses arising from use of this website. This does not limit any liability that cannot be excluded by
          law. Exact liability language should be finalized with legal counsel.
        </p>
      </Section>

      <Section title="Intellectual property">
        <p>
          Page layout, original text and the PowerTech brand belong to PowerTech. Product photography and
          specification data are used for identification purposes with reference to the manufacturer's
          published material.
        </p>
      </Section>

      <Section title="Governing law">
        <p>These terms are intended to be governed by the laws of North Macedonia — to be confirmed by legal counsel.</p>
      </Section>
    </div>
  );
}
